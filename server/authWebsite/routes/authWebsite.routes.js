const express = require("express");
const authWebsiteController = require("../controller/authwebsite.controller");
const router = express.Router();

// Route to initiate the sign-up process (send OTP)
router.post("/signup/initiate", authWebsiteController.initiateSignup);

router.post("/signup/verify", authWebsiteController.verifyOTPAndCreateCustomer);

router.post("/login", authWebsiteController.login);

// Forgot and Reset Password Routes
router.post("/forgot-password", authWebsiteController.forgotPassword);
router.post("/reset-password", authWebsiteController.resetPassword);

// Google login
router.post('/google-login', authWebsiteController.googleLogin);

// Handle OPTIONS preflight for Google login
// router.options('/google-login', (req, res) => {
//   res.header('Access-Control-Allow-Origin', 'http://localhost:3001');
//   res.header('Access-Control-Allow-Methods', 'POST, OPTIONS');
//   res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
//   res.header('Access-Control-Allow-Credentials', 'true');
//   res.status(200).send();
// });

module.exports = router;
