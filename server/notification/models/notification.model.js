const db = require("../../config/db");

const notificationModel = {
  async addNotification(data) {
    const { image_url, title, notification_link, body } = data;

    const query = `
      INSERT INTO notifications (image_url, title, notification_link, body)
      VALUES (?, ?, ?, ?)
    `;

    const [result] = await db.execute(query, [
      image_url,
      title,
      notification_link,
      body,
    ]);

    return result.insertId; // return new notification_id
  },

  // deleteNotification.
  async deleteNotification(notification_id) {
    const query = `
      DELETE FROM notifications
      WHERE notification_id = ?
    `;
    const [result] = await db.query(query, [notification_id]);
    return result;
  },

  // async getAllNotifications({ page = 1, limit = 10, search = "" }) {
  //   const offset = (page - 1) * limit;

  //   let query = `SELECT * FROM notifications`;
  //   let countQuery = `SELECT COUNT(*) as total FROM notifications`;
  //   let params = [];

  //   if (search) {
  //     query += ` WHERE title LIKE ?`;
  //     countQuery += ` WHERE title LIKE ?`;
  //     params.push(`%${search}%`);
  //   }

  //   query += ` ORDER BY created_at DESC LIMIT ? OFFSET ?`;
  //   params.push(Number(limit), Number(offset));

  //   const [rows] = await db.query(query, params);

  //   const [countResult] = await db.query(
  //     countQuery,
  //     search ? [`%${search}%`] : []
  //   );
  //   const totalItems = countResult[0].total;
  //   const totalPages = Math.ceil(totalItems / limit);

  //   return {
  //     notifications: rows,
  //     pagination: {
  //       page: Number(page),
  //       limit: Number(limit),
  //       totalItems,
  //       totalPages,
  //     },
  //   };
  // },

  // update notification

  async getAllNotifications({
    page = 1,
    limit = 10,
    search = "",
    login_user_id = null, // 🔹 NEW
    role = "STAFF", // 🔹 NEW
  }) {
    const offset = (page - 1) * limit;

    let query = `SELECT * FROM notifications`;
    let countQuery = `SELECT COUNT(*) as total FROM notifications`;
    let params = [];

    let whereConditions = [];

    // Search filter
    if (search) {
      whereConditions.push(`title LIKE ?`);
      params.push(`%${search}%`);
    }

   
    // ROOT → see all notifications
    // STAFF → only own notifications (if there's a created_by column)
    if (role === "STAFF" && login_user_id) {
      // Assuming notifications table has created_by column like brand_table
      whereConditions.push(`created_by = ?`);
      params.push(login_user_id);
    }

    // Build WHERE clause if there are any conditions
    if (whereConditions.length > 0) {
      const whereClause = ` WHERE ${whereConditions.join(" AND ")}`;
      query += whereClause;
      countQuery += whereClause;
    }

    query += ` ORDER BY created_at DESC LIMIT ? OFFSET ?`;
    params.push(Number(limit), Number(offset));

    const [rows] = await db.query(query, params);

    // For count query, remove limit and offset from params
    const countParams = params.slice(0, params.length - 2); // Remove last 2 elements (limit, offset)

    const [countResult] = await db.query(
      countQuery,
      countParams.length > 0 ? countParams : []
    );

    const totalItems = countResult[0].total;
    const totalPages = Math.ceil(totalItems / limit);

    return {
      notifications: rows,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        totalItems,
        totalPages,
      },
    };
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

  // updateNotification (only update fields provided)
  async updateNotification(notification_id, data) {
    const fields = [];
    const values = [];

    if (data.title) {
      fields.push("title = ?");
      values.push(data.title);
    }
    if (data.body) {
      fields.push("body = ?");
      values.push(data.body);
    }
    if (data.image_url) {
      fields.push("image_url = ?");
      values.push(data.image_url);
    }
    if (data.notification_link) {
      fields.push("notification_link = ?");
      values.push(data.notification_link);
    }

    if (fields.length === 0) {
      return { affectedRows: 0 }; // nothing to update
    }

    const query = `
      UPDATE notifications
      SET ${fields.join(", ")}, updated_at = CURRENT_TIMESTAMP
      WHERE notification_id = ?
    `;

    values.push(notification_id);

    const [result] = await db.query(query, values);
    return result;
  },

  // get single notification by id
  async getNotificationById(notification_id) {
    const query = `
    SELECT * FROM notifications
    WHERE notification_id = ?
    LIMIT 1
  `;
    const [rows] = await db.query(query, [notification_id]);
    return rows.length > 0 ? rows[0] : null;
  },
};

module.exports = notificationModel;
