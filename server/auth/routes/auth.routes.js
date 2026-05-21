const authController = require("../controller/auth.controller");
const express = require("express");
const router = express.Router();
const cloudinaryUpload = require("../../middlewares/upload.middleware");

//MARK:- root -user login.
router.post("/login", authController.adminUserLogin);

router.post("/forgot-password", authController.forgetPassword);

router.post("/reset-password", authController.resetPassword);

// staff
router.post(
  "/add-staff",
  cloudinaryUpload([{ name: "image", maxCount: 1 }]),
  authController.createStaff
);

router.get("/staff-list", authController.listAllStaff);

router.post("/staff-delete", authController.deleteStaff);

router.post(
  "/staff/edit",
  cloudinaryUpload([{ name: "image", maxCount: 1 }]),
  authController.updateStaff
);

router.post('/update-status', authController.toggleStaffSwitch);

router.get("/staff/:staff_id", authController.getSingleStaffDetail);

module.exports = router;
