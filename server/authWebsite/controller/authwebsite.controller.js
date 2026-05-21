const {
  sendOtpMail,
  forgetPasswordMail,
} = require("../../src/utils/mailService");
const authWebsiteModel = require("../model/authWebsite.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const path = require("path");
const { OAuth2Client } = require("google-auth-library");

// Initialize Google OAuth client
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const apiResponse = {
  successResponse: (res, status, message, data = {}) =>
    res.status(status).json({ success: true, message, data }),
  errorResponse: (res, status, message) =>
    res.status(status).json({ success: false, message }),
};

const JWT_SECRET = process.env.JWT_SECRET || "ababeelbuilders";
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:3001";

// In-memory store for pending sign-ups
const pendingSignups = {};

/** Generates a 4-digit OTP. */
const generateOTP = () => Math.floor(1000 + Math.random() * 9000).toString();

// --- Controller Functions ---

const authWebsiteController = {
  //  Step 1: Receives user data, checks for duplicates, generates OTP, and sends email.

  async initiateSignup(req, res) {
    const { first_name, last_name, email, phone_number, username, password } =
      req.body;

    // Basic validation
    if (
      !first_name ||
      !last_name ||
      !email ||
      !username ||
      !password ||
      !phone_number
    ) {
      return apiResponse.errorResponse(res, 400, "All fields are required!");
    }

    try {
      // Check if user already exists in permanent storage
      const existingUser = await authWebsiteModel.checkExistingUser(
        email,
        username
      );

      if (existingUser) {
        if (existingUser.emailExists) {
          return apiResponse.errorResponse(
            res,
            409,
            "Email already registered."
          );
        }
        if (existingUser.usernameExists) {
          return apiResponse.errorResponse(res, 409, "Username already taken.");
        }
      }
      // 1. Generate OTP
      const otp = generateOTP();

      // 2. Store data temporarily (with an expiration time)
      const expirationTime = Date.now() + 5 * 60 * 1000; // 5 minutes validity
      pendingSignups[email] = {
        ...req.body, // Store all submitted data
        otp,
        expiresAt: expirationTime,
      };

      // 3. Send OTP to email
      sendOtpMail(email, username, otp);

      return apiResponse.successResponse(
        res,
        202, // 202 Accepted, awaiting further processing (verification)
        "OTP sent successfully. Please check your email to verify your account.",
        { email } // Return email so client knows which account is pending
      );
    } catch (error) {
      console.error("Error initiating signup:", error.message);
      return apiResponse.errorResponse(
        res,
        500,
        "Server error during signup initiation."
      );
    }
  },

  //   Step 2: Receives OTP, verifies it, hashes password, and stores data permanently.

  async verifyOTPAndCreateCustomer(req, res) {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return apiResponse.errorResponse(
        res,
        400,
        "Email and OTP are required for verification."
      );
    }

    const pendingUser = pendingSignups[email];

    // 1. Check if signup process was initiated
    if (!pendingUser) {
      return apiResponse.errorResponse(
        res,
        404,
        "Signup session not found or has expired. Please initiate signup again."
      );
    }

    // 2. Check for OTP expiration
    if (Date.now() > pendingUser.expiresAt) {
      delete pendingSignups[email]; // Clear expired data
      return apiResponse.errorResponse(
        res,
        410,
        "OTP expired. Please initiate signup again."
      );
    }

    // 3. Verify OTP match
    if (String(pendingUser.otp) !== String(otp)) {
      return apiResponse.errorResponse(res, 401, "Invalid OTP provided.");
    }

    // --- OTP is valid, proceed to final storage ---

    try {
      // Get data from temporary storage
      const {
        first_name,
        last_name,
        phone_number,
        username,
        password,
        is_active,
      } = pendingUser;

      // Hash the password before saving
      const hashedPassword = await bcrypt.hash(password, 10);

      // Call the model function to store the user permanently
      const customerId = await authWebsiteModel.createCustomer({
        first_name,
        last_name,
        email,
        phone_number,
        username,
        password: hashedPassword,
        is_active,
      });

      // 4. Clean up temporary storage
      delete pendingSignups[email];

      return apiResponse.successResponse(
        res,
        201, // 201 Created
        "Account verified and created successfully!",
        { id: customerId }
      );
    } catch (error) {
      // Handle database-specific errors (e.g., duplicate key if a race condition occurred)
      console.error("Error finalizing customer creation:", error.message);
      return apiResponse.errorResponse(res, 500, error.message);
    }
  },

  // Placeholder for login function (to be added next)
  async login(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
      return apiResponse.errorResponse(
        res,
        400,
        "Email and password are required."
      );
    }

    try {
      // 1. Find user
      const customer = await authWebsiteModel.findCustomerByEmail(email);
      if (!customer) {
        return apiResponse.errorResponse(
          res,
          404,
          "No account found with this email."
        );
      }

      // 2. Check if account is active
      if (customer.is_active !== 1) {
        return apiResponse.errorResponse(
          res,
          403,
          "Your account is currently inactive. Please contact the admin."
        );
      }

      // 3. Compare password
      const isMatch = await bcrypt.compare(password, customer.password);
      if (!isMatch) {
        return apiResponse.errorResponse(
          res,
          401,
          "Invalid credentials. Please try again."
        );
      }

      // 3. Create JWT
      const token = jwt.sign(
        { id: customer.customer_id },
        JWT_SECRET,
        { expiresIn: "7d" } // expiry
      );

      // 4. Success response
      return apiResponse.successResponse(res, 200, "Login successfull!", {
        token,
        customer: {
          id: customer.customer_id,
          first_name: customer.first_name,
          last_name: customer.last_name,
          email: customer.email,
          username: customer.username,
          phone_number: customer.phone_number,
        },
      });
    } catch (error) {
      console.error("Error during login:", error.message);
      return apiResponse.errorResponse(res, 500, "Server error during login.");
    }
  },

  // forget password
  async forgotPassword(req, res) {
    const { email } = req.body;

    if (!email) {
      return apiResponse.errorResponse(res, 400, "Email is required.");
    }

    try {
      const customer = await authWebsiteModel.findCustomerByEmail(email);
      if (!customer) {
        return apiResponse.errorResponse(
          res,
          404,
          "No account found with this email."
        );
      }

      // 1. Generate a short-lived reset token (valid for 10 minutes)
      const resetToken = jwt.sign({ email }, JWT_SECRET, {
        expiresIn: "10m",
      });

      // 2. Create a password reset link
      const resetLink = `${FRONTEND_URL}/auth/reset-password?token=${resetToken}`;

      // 3. Send the reset email using your mailService
      const templatePath = path.join(
        __dirname,
        "../../" + "src/utils/templates/template.forgotPassword.html"
      );

      await forgetPasswordMail(
        customer.email,
        customer.username,
        templatePath,
        resetLink
      );

      return apiResponse.successResponse(
        res,
        200,
        "Password reset link sent successfully to your email."
      );
    } catch (error) {
      console.error("Error in forgotPassword:", error.message);
      return apiResponse.errorResponse(
        res,
        500,
        "Server error while sending password reset email."
      );
    }
  },

  // reset password
  async resetPassword(req, res) {
    const { token, newPassword, confirmPassword } = req.body;

    if (!token || !newPassword || !confirmPassword) {
      return apiResponse.errorResponse(
        res,
        400,
        "Token, new password, and confirm password are required."
      );
    }

    if (newPassword !== confirmPassword) {
      return apiResponse.errorResponse(res, 400, "Passwords do not match.");
    }

    try {
      // 1. Verify token
      const decoded = jwt.verify(token, JWT_SECRET);
      const email = decoded.email;

      // 2. Find customer
      const customer = await authWebsiteModel.findCustomerByEmail(email);
      if (!customer) {
        return apiResponse.errorResponse(
          res,
          404,
          "Invalid token or user not found."
        );
      }

      // 3. Hash the new password
      const hashedPassword = await bcrypt.hash(newPassword, 10);

      // 4. Update password in DB
      await authWebsiteModel.updateCustomerPassword(email, hashedPassword);

      return apiResponse.successResponse(
        res,
        200,
        "Password reset successfully!"
      );
    } catch (error) {
      console.error("Error in resetPassword:", error.message);

      if (error.name === "TokenExpiredError") {
        return apiResponse.errorResponse(
          res,
          410,
          "Reset link expired. Please request a new one."
        );
      }

      return apiResponse.errorResponse(res, 400, "Invalid or expired token.");
    }
  },

  // google login
  async googleLogin(req, res) {
    const { token } = req.body;

    if (!token) {
      return apiResponse.errorResponse(res, 400, "Google token is required.");
    }

    try {
      // 1. Verify the Google token
      const ticket = await googleClient.verifyIdToken({
        idToken: token,
        audience: process.env.GOOGLE_CLIENT_ID,
      });

      const payload = ticket.getPayload();
      const { email, given_name, family_name, sub: googleId } = payload;

      // 2. Check if user exists in database
      const customer = await authWebsiteModel.findCustomerByEmail(email);

      if (!customer) {
        return apiResponse.errorResponse(
          res,
          404,
          "No account found with this email. Please sign up first."
        );
      }

      // 3. Check if account is active
      if (customer.is_active !== 1) {
        return apiResponse.errorResponse(
          res,
          403,
          "Your account is currently inactive. Please contact the admin."
        );
      }

      // 4. Create JWT token (same as regular login)
      const jwtToken = jwt.sign({ id: customer.customer_id }, JWT_SECRET, {
        expiresIn: "7d",
      });

      // 5. Set CORS headers
      res.setHeader(
        "Access-Control-Allow-Origin",
        process.env.FRONTEND_URL || "http://localhost:3001"
      );
      res.setHeader("Access-Control-Allow-Credentials", "true");
      res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
      res.setHeader(
        "Access-Control-Allow-Headers",
        "Content-Type, Authorization"
      );

      // 6. Success response
      return apiResponse.successResponse(res, 200, "Login successfull!", {
        token: jwtToken,
        customer: {
          id: customer.customer_id,
          first_name: customer.first_name,
          last_name: customer.last_name,
          email: customer.email,
          username: customer.username,
          phone_number: customer.phone_number,
        },
      });
    } catch (error) {
      console.error("Error during Google login:", error.message);

      // Set CORS headers for error responses too
      res.setHeader(
        "Access-Control-Allow-Origin",
        process.env.FRONTEND_URL || "http://localhost:3001"
      );
      res.setHeader("Access-Control-Allow-Credentials", "true");

      if (error.message.includes("Token used too late")) {
        return apiResponse.errorResponse(
          res,
          401,
          "Google token has expired. Please try again."
        );
      }

      return apiResponse.errorResponse(res, 401, "Invalid Google token.");
    }
  },

  // async googleLogin(req, res) {
  //   // ✅ ADD EXPLICIT CORS HEADERS
  //   res.header('Access-Control-Allow-Origin', 'http://localhost:3001');
  //   res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  //   res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  //   res.header('Access-Control-Allow-Credentials', 'true');

  //   const { token } = req.body;

  //   if (!token) {
  //     return apiResponse.errorResponse(res, 400, "Google token is required.");
  //   }

  //   try {
  //     // 1. Verify the Google token
  //     const ticket = await googleClient.verifyIdToken({
  //       idToken: token,
  //       audience: process.env.GOOGLE_CLIENT_ID,
  //     });

  //     const payload = ticket.getPayload();
  //     const { email, given_name, family_name, sub: googleId } = payload;

  //     console.log('Google login attempt for email:', email);

  //     // 2. Check if user exists in database
  //     const customer = await authWebsiteModel.findCustomerByEmail(email);

  //     if (!customer) {
  //       return apiResponse.errorResponse(
  //         res,
  //         404,
  //         "No account found with this email. Please sign up first."
  //       );
  //     }

  //     // 3. Check if account is active
  //     if (customer.is_active !== 1) {
  //       return apiResponse.errorResponse(
  //         res,
  //         403,
  //         "Your account is currently inactive. Please contact the admin."
  //       );
  //     }

  //     // 4. Create JWT token (same as regular login)
  //     const jwtToken = jwt.sign({ id: customer.customer_id }, JWT_SECRET, {
  //       expiresIn: "7d",
  //     });

  //     // 5. Success response
  //     return apiResponse.successResponse(res, 200, "Google login successful!", {
  //       token: jwtToken,
  //       customer: {
  //         id: customer.customer_id,
  //         first_name: customer.first_name,
  //         last_name: customer.last_name,
  //         email: customer.email,
  //         username: customer.username,
  //         phone_number: customer.phone_number,
  //       },
  //     });
  //   } catch (error) {
  //     console.error("Error during Google login:", error.message);

  //     if (error.message.includes("Token used too late")) {
  //       return apiResponse.errorResponse(
  //         res,
  //         401,
  //         "Google token has expired. Please try again."
  //       );
  //     }

  //     return apiResponse.errorResponse(res, 401, "Invalid Google token.");
  //   }
  // }
};

module.exports = authWebsiteController;
