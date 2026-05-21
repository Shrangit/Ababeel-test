const express = require("express");
const router = express.Router();

const notificationController = require("../controllers/notification.controller");
const cloudinaryUpload = require("../../middlewares/upload.middleware");

router.post("/add-notification", notificationController.addNotification);

router.post(
  "/upload-assets",
  cloudinaryUpload([
    { name: "image", maxCount: 1 },
    { name: "video", maxCount: 1 },
  ]),
  notificationController.uploadAssets
);

// delete notification
router.delete(
  "/delete-notification",
  notificationController.deleteNotification
);

// get all notifications
router.get(
  "/get-all-notifications",
  notificationController.getAllNotifications
);

// Update notification
router.put("/update", notificationController.updateNotification);

// get single notification
router.get("/get-single-notification/:notification_id", notificationController.getNotificationById);

module.exports = router;
