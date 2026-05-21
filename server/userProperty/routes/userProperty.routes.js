const express = require("express");
const router = express.Router();
const userPropertyController = require("../controllers/userProperty.controller");
const cloudinaryUpload = require("../../middlewares/upload.middleware");

// Create a new user property
router.post("/add-user-property", userPropertyController.createUserProperty);

// Upload image and/or video assets for user properties
router.post(
  "/upload-assets",
  cloudinaryUpload([
    { name: "image", maxCount: 1 },
    { name: "video", maxCount: 1 },
  ]),
  userPropertyController.uploadAssets
);

// Get paginated list of all user properties
router.get("/get-user-properties", userPropertyController.getAllUserProperties);

// Toggle approval status
router.post("/update-approval", userPropertyController.updateApprovalStatus);

// Delete property and its assets
router.delete(
  "/delete-user-property/:property_id",
  userPropertyController.deleteUserProperty
);

router.get(
  "/get-user-property/:property_id",
  userPropertyController.getUserPropertyById
);

router.post("/update-sale-status", userPropertyController.updateSaleStatus);

router.get(
  "/related-user-properties/:property_id",
  userPropertyController.getRelatedUserProperties
);

module.exports = router;
