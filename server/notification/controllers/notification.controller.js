const notificationModel = require("../models/notification.model");

const notificationController = {
  // createNotification.
  async addNotification(req, res) {
    try {
      const { image_url, title, notification_link, body } = req.body;

      if (!title || !body) {
        return res.status(400).json({ message: "Title and Body are required" });
      }

      const newId = await notificationModel.addNotification({
        image_url,
        title,
        notification_link,
        body,
      });

      res.status(201).json({
        message: "Notification created successfully",
        notification_id: newId,
      });
    } catch (error) {
      console.error("Error adding notification:", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  },

  async uploadAssets(req, res) {
    try {
      if (!req.image && !req.video) {
        return res.status(400).json({
          success: false,
          message: "No assets uploaded",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Assets uploaded successfully",
        data: {
          imageUrl: req.image || null,
          videoUrl: req.video || null,
        },
      });
    } catch (error) {
      console.error("Upload Error:", error);
      return res.status(500).json({
        success: false,
        message: "Server error while uploading asset",
        error: error.message,
      });
    }
  },

  // delete notification based on id.
  async deleteNotification(req, res) {
    try {
      const { notification_id } = req.body;

      if (!notification_id) {
        return res.status(400).json({ message: "Notification ID is required" });
      }

      const result = await notificationModel.deleteNotification(
        notification_id
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Notification not found" });
      }

      res.status(200).json({ message: "Notification deleted successfully" });
    } catch (error) {
      console.error("Error deleting notification:", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  },

  // async getAllNotifications(req, res) {
  //   try {
  //     const { page = 1, limit = 10, search = "" } = req.query;

  //     const data = await notificationModel.getAllNotifications({
  //       page: Number(page),
  //       limit: Number(limit),
  //       search,
  //     });

  //     res.status(200).json({
  //       success: true,
  //       message: "Notifications fetched successfully",
  //       ...data,
  //     });
  //   } catch (error) {
  //     console.error("Error fetching notifications:", error);
  //     res.status(500).json({ message: "Internal Server Error" });
  //   }
  // },

  // update notification

  async getAllNotifications(req, res) {
    try {
      const { page = 1, limit = 10, search = "" } = req.query;

      // 🔹 NEW: Add login_user_id and role from query parameters
      const login_user_id = req.query.login_user_id
        ? Number(req.query.login_user_id)
        : null;
      const role = req.query.role || "STAFF";

      const data = await notificationModel.getAllNotifications({
        page: Number(page),
        limit: Number(limit),
        search,
        login_user_id, // 🔹 NEW
        role, // 🔹 NEW
      });

      res.status(200).json({
        success: true,
        message: "Notifications fetched successfully",
        ...data,
      });
    } catch (error) {
      console.error("Error fetching notifications:", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  },

  async updateNotification(req, res) {
    try {
      const { notification_id, title, body, image_url, notification_link } =
        req.body;

      if (!notification_id) {
        return res.status(400).json({ message: "Notification ID is required" });
      }

      const result = await notificationModel.updateNotification(
        notification_id,
        {
          title,
          body,
          image_url,
          notification_link,
        }
      );

      if (result.affectedRows === 0) {
        return res
          .status(404)
          .json({ message: "Notification not found or nothing to update" });
      }

      res.status(200).json({ message: "Notification updated successfully" });
    } catch (error) {
      console.error("Error updating notification:", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  },

  // get single notification by id
  async getNotificationById(req, res) {
    try {
      const { notification_id } = req.params;

      if (!notification_id) {
        return res.status(400).json({ message: "Notification ID is required" });
      }

      const notification = await notificationModel.getNotificationById(
        notification_id
      );

      if (!notification) {
        return res.status(404).json({ message: "Notification not found" });
      }

      res.status(200).json({
        success: true,
        message: "Notification fetched successfully",
        data: notification,
      });
    } catch (error) {
      console.error("Error fetching notification:", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  },
};

module.exports = notificationController;
