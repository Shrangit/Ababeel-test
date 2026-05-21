const jwt = require("jsonwebtoken");
const authModel = require("../../auth/modal/auth.modal");
const bcrypt = require("bcrypt");
const apiResponse = require("../../src/utils/ApiResponse");
const dotenv = require("dotenv");

const createActivityLog = require("../../log/log.modal");
const path = require("path");
const mailService = require("../../src/utils/mailService");
const crypto = require("crypto");
dotenv.config();

const authController = {

  async adminUserLogin(req, res) {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return apiResponse.errorResponse(res, 400, "All fields are required");
    }

    try {
      const user = await authModel.getByEmail(email);
      let isMatch;

      if (!user[0]) {
        return apiResponse.errorResponse(res, 404, "Invalid credentials");
      }

      const currentUser = user[0];

      // Ensure role matches
      if (currentUser.role !== role) {
        return apiResponse.errorResponse(res, 401, "Invalid credentials");
      }

      // Only allow staff login if is_active is 1
      if (role === "STAFF" && currentUser.is_active !== 1) {
        return apiResponse.errorResponse(
          res,
          403,
          "Your account is inactive. Please contact admin."
        );
      }

      // Password match check
      isMatch = await bcrypt.compare(password, currentUser.password_hash);
      if (!isMatch) {
        return apiResponse.errorResponse(res, 401, "Invalid credentials");
      }

      // Generate JWT token
      const token = jwt.sign(
        {
          id: currentUser.admin_id,
          role: currentUser.role,
          permissions: currentUser.permission_key
            ? JSON.parse(currentUser.permission_key)
            : [],
        },
        process.env.JWT_SECRET,
        { expiresIn: "3d" }
      );

        // res.cookie("token", token, { httpOnly: false });
         res.cookie("token", token, {
          httpOnly: false,
          secure: true,
          sameSite: "None",
          path: "/",
          domain: ".ababeelbuilders.com", // --> put here dot (.ababeelbuilders.com)
        });

      // Create userData object to send in response
      const userData = {
        id: currentUser.admin_id,
        name: currentUser.name,
        email: currentUser.email,
        image_url: currentUser.image_url || null, // default null if not present
        role: currentUser.role,
        permissions: currentUser.permission_key
          ? JSON.parse(currentUser.permission_key)
          : [],
      };

      // Audit log
      await createActivityLog.createLog(
        currentUser.admin_id,
        "ROOT_LOGIN",
        `${currentUser.name} performs login activity`
      );

      // Send response with token and userData
      return apiResponse.successResponse(res, 200, "Login successful", {
        token,
        userData,
      });
    } catch (error) {
      console.error("Login error:", error);
      return apiResponse.errorResponse(res, 500, "Root login error", error);
    }
  },

  async forgetPassword(req, res) {
    const { email } = req.body;

    try {
      if (!email) {
        return apiResponse.errorResponse(res, 400, "Email is required");
      }

      const user = await authModel.getByEmail(email);


      if (!user) {
        return apiResponse.successResponse(
          res,
          200,
          "If the email exists, a reset link will be sent."
        );
      }

      const resetToken = jwt.sign(
        {
          id: user[0].admin_id,
          email: user[0].email,
          role: user[0].role,
        },
        process.env.JWT_SECRET,
        { expiresIn: "15m" }
      );

      // const resetUrl = `http://localhost:3000/resetPassword/` + resetToken;

      // production:
      const resetUrl = `https://staging.ababeelbuilders.com/resetPassword/` + resetToken;

      // MARK:- Send email

      const templatePath = path.join(
        __dirname,
        "../../" + "src/utils/templates/template.forgotPassword.html"
      );

      await mailService.forgetPasswordMail(
        user[0].email,
        user[0].name,
        templatePath,
        resetUrl
      );

      // Log the event
      await createActivityLog.createLog(
        user[0].admin_id,
        "FORGOT_PASSWORD",
        `Password reset requested by ${user[0].email}`
      );

      return apiResponse.successResponse(
        res,
        200,
        "If the email exists, a reset link will be sent."
      );
    } catch (error) {
      return apiResponse.errorResponse(res, 500, error.message);
    }
  },

  async resetPassword(req, res) {
    const { token, newPassword } = req.body;


    try {
      const TokenValid = jwt.verify(token, process.env.JWT_SECRET);

      //  return

      if (!TokenValid) {
        return res.json({ msg: "Token is expired" });
      }

      const hashedPassword = await bcrypt.hash(newPassword, 10);

      await authModel.resetPassword(TokenValid.id, hashedPassword);

      return res.json({
        message: "password updated successfully",
        success: true,
      });
    } catch (error) {
      return res.json({ message: error.message, success: false });
    }
  },

  async createStaff(req, res) {
    const {
      name,
      email,
      role_id,
      permissions,
      contact_email,
      phone_no,
      linked_in,
      whatsapp_no,
    } = req.body;

    try {
      // --- Secure password generation ---
      const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
      const numberChars = "0123456789";
      const specialChars = "!@#$%^&*";
      const allChars =
        uppercaseChars + lowercaseChars + numberChars + specialChars;

      // Ensure at least one of each required type
      const upper =
        uppercaseChars[Math.floor(Math.random() * uppercaseChars.length)];
      const number =
        numberChars[Math.floor(Math.random() * numberChars.length)];
      const special =
        specialChars[Math.floor(Math.random() * specialChars.length)];
      const lower =
        lowercaseChars[Math.floor(Math.random() * lowercaseChars.length)];

      // Generate remaining characters
      let remaining = "";
      while (remaining.length < 6) {
        const byte = crypto.randomBytes(1)[0];
        const char = allChars[byte % allChars.length];
        remaining += char;
      }

      // Combine and shuffle
      const plainPassword = (upper + number + special + lower + remaining)
        .split("")
        .sort(() => 0.5 - Math.random())
        .join("");

      const passwordHash = await bcrypt.hash(plainPassword, 10);

      // -----------------------------------

      const imageUrl = req.image || null;

      const contact_info = {
        contact_email: contact_email || null,
        phone_no: phone_no || null,
        linked_in: linked_in || null,
        whatsapp_no: whatsapp_no || null,
      };

      const staffData = {
        name,
        email,
        role_id,
        password_hash: passwordHash,
        image_url: imageUrl,
        permissions,
        contact_info,
      };

      const result = await authModel.createStaff(staffData);

      const templatePath = path.join(
        __dirname,
        "../../src/utils/templates/template.staffPassword.html"
      );

      await mailService.sendStaffPasswordEmail(
        email,
        name,
        templatePath,
        plainPassword
      );

      return apiResponse.successResponse(
        res,
        201,
        "Staff created successfully",
        result
      );
    } catch (error) {
      console.error("Create staff error:", error);

      // Duplicate email error handling
      if (error.code === "ER_DUP_ENTRY" && error.message.includes("email")) {
        return apiResponse.errorResponse(
          res,
          409,
          "Staff with this email already exists"
        );
      }

      return apiResponse.errorResponse(res, 500, "Failed to create staff");
    }
  },

  async listAllStaff(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const is_active =
        req.query.is_active !== undefined
          ? Number(req.query.is_active)
          : undefined;
      const from = req.query.from;
      const to = req.query.to;
      const search = req.query.search?.trim() || undefined;

      const { data: staffList, totalItems } = await authModel.getAllStaff({
        page,
        limit,
        is_active,
        from,
        to,
        search,
      });

      const formattedList = staffList.map((staff) => ({
        admin_id: staff.admin_id,
        name: staff.name,
        email: staff.email,
        role: staff.role,
        created_at: staff.created_at,
        is_active: staff.is_active,
        image_url: staff.image_url,
        permissions: staff.permission_key
          ? JSON.parse(staff.permission_key)
          : [],
        contact_info: {
          contact_email: staff.contact_email,
          phone_no: staff.phone_no,
          linked_in: staff.linked_in,
          whatsapp_no: staff.whatsapp_no,
        },
      }));

      const totalPages = Math.ceil(totalItems / limit);

      return res.status(200).json({
        status: true,
        message: "Staff list fetched successfully",
        data: formattedList,
        pagination: {
          totalItems,
          totalPages,
          currentPage: page,
        },
      });
    } catch (error) {
      console.error("Error fetching staff list:", error);
      return apiResponse.errorResponse(res, 500, "Failed to fetch staff list");
    }
  },

  async deleteStaff(req, res) {
    const { staff_id } = req.body;
    try {
      await authModel.deleteStaff(staff_id);
      return apiResponse.successResponse(
        res,
        200,
        "Staff deleted successfully."
      );
    } catch (error) {
      console.error(error.message);
      return apiResponse.errorResponse(res, 500, error.message);
    }
  },

  async updateStaff(req, res) {
    try {
      const {
        staff_id,
        name,
        email,
        permissions,
        role_id,
        contact_email,
        phone_no,
        linked_in,
        whatsapp_no,
      } = req.body;

      if (!staff_id || !name || !email) {
        return apiResponse.errorResponse(res, 400, "All fields are required");
      }

      const newImageUrl = req.image || null;

      const contact_info = {
        contact_email: contact_email || null,
        phone_no: phone_no || null,
        linked_in: linked_in || null,
        whatsapp_no: whatsapp_no || null,
      };


      const result = await authModel.updateStaff({
        staff_id,
        name,
        email,
        permissions,
        role_id,
        image_url: newImageUrl,
        contact_info,
      });

      return apiResponse.successResponse(
        res,
        200,
        "Staff updated successfully",
        result
      );
    } catch (error) {
      console.error("Error updating staff:", error);
      return apiResponse.errorResponse(res, 500, "Failed to update staff");
    }
  },

  async toggleStaffSwitch(req, res) {
    const { admin_id, is_active } = req.body;

    if (typeof admin_id === "undefined" || typeof is_active === "undefined") {
      return apiResponse.errorResponse(
        res,
        400,
        "Staff ID and status are required"
      );
    }

    try {
      const isUpdated = await authModel.toggleStaffStatus(admin_id, is_active);

      if (!isUpdated) {
        return apiResponse.errorResponse(
          res,
          404,
          "Staff not found or status unchanged"
        );
      }

      const msg = is_active == 0 ? "Staff Deactivated" : "Staff Active";

      return apiResponse.successResponse(res, 200, msg, {
        admin_id,
        is_active,
      });
    } catch (error) {
      console.error("Error toggling staff status:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Failed to update staff status"
      );
    }
  },

  async getSingleStaffDetail(req, res) {
    const { staff_id } = req.params;

    if (!staff_id) {
      return apiResponse.errorResponse(res, 400, "Staff ID is required");
    }

    try {
      const staff = await authModel.getStaffDetailById(staff_id);

      if (!staff) {
        return apiResponse.errorResponse(res, 404, "Staff not found");
      }

      const formatted = {
        admin_id: staff.admin_id,
        name: staff.name,
        email: staff.email,
        role: staff.role,
        image_url: staff.image_url,
        created_at: staff.created_at,
        is_active: staff.is_active,
        permissions: staff.permission_key
          ? JSON.parse(staff.permission_key)
          : [],
        contact_info: {
          contact_email: staff.contact_email,
          phone_no: staff.phone_no,
          linked_in: staff.linked_in,
          whatsapp_no: staff.whatsapp_no,
        },
      };

      return apiResponse.successResponse(
        res,
        200,
        "Staff detail fetched",
        formatted
      );
    } catch (error) {
      console.error("Error getting staff detail:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Failed to fetch staff detail"
      );
    }
  },
  
};

module.exports = authController;
