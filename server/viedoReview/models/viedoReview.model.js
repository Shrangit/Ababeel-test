const db = require("../../config/db");

const viedoReviewModel = {
  // Add new video review
  async addViedoReview({
    star_rating,
    video_url,
    customer_id = null,
    property_id = null,
    user_property_id = null,
  }) {
    try {
      const [result] = await db.execute(
        `INSERT INTO video_review (star_rating, video_url, customer_id, property_id, user_property_id)
         VALUES (?, ?, ?, ?, ?)`,
        [star_rating, video_url, customer_id, property_id, user_property_id]
      );

      return result.insertId; // return the new record ID
    } catch (error) {
      console.error("DB Error (addViedoReview):", error);
      throw error;
    }
  },

  // Get all video reviews with pagination + filters
  async getAllViedoReviews({
    page = 1,
    limit = 10,
    is_approved = null,
    searchValue = "",
  }) {
    try {
      const offset = (page - 1) * limit;

      // Base query
      let query = `
      SELECT 
        vr.videoReview_id,
        vr.star_rating,
        vr.video_url,
        vr.is_approved,
        vr.created_at,
        vr.modified_at,
        c.customer_id,
        c.first_name,
        c.last_name,
        c.username,
        c.email
      FROM video_review vr
      LEFT JOIN customers c ON vr.customer_id = c.customer_id
      WHERE 1=1
    `;

      const queryParams = [];

      // Filter by approval status
      if (is_approved === "0" || is_approved === "1") {
        query += " AND vr.is_approved = ? ";
        queryParams.push(Number(is_approved));
      }

      // Search filter by customer name
      if (searchValue && searchValue.trim() !== "") {
        query +=
          " AND (c.username LIKE ? OR c.last_name LIKE ? OR c.email LIKE ?)";
        const likeValue = `%${searchValue}%`;
        queryParams.push(likeValue, likeValue, likeValue);
      }

      // Count query for pagination
      const [countRows] = await db.query(
        `SELECT COUNT(*) AS total FROM (${query}) AS countTable`,
        queryParams
      );
      const totalItems = countRows[0].total;
      const totalPages = Math.ceil(totalItems / limit);

      // Add pagination and sorting
      query += " ORDER BY vr.created_at DESC LIMIT ? OFFSET ?";
      queryParams.push(Number(limit), Number(offset));

      // Fetch paginated results
      const [rows] = await db.query(query, queryParams);

      return {
        reviews: rows,
        pagination: {
          totalItems,
          totalPages,
          currentPage: Number(page),
        },
      };
    } catch (error) {
      console.error("DB Error (getAllViedoReviews):", error);
      throw error;
    }
  },

  // Get all reviews for a specific property_id
  // async getReviewsByPropertyId(property_id) {
  //   try {
  //     const [rows] = await db.query(
  //       `
  //     SELECT
  //       vr.videoReview_id,
  //       vr.star_rating,
  //       vr.video_url,
  //       vr.is_approved,
  //       vr.created_at,
  //       vr.modified_at,
  //       c.customer_id,
  //       c.first_name,
  //       c.last_name,
  //       c.email
  //     FROM video_review vr
  //     LEFT JOIN customers c ON vr.customer_id = c.customer_id
  //     WHERE vr.property_id = ?
  //     ORDER BY vr.created_at DESC
  //     `,
  //       [property_id]
  //     );

  //     return rows;
  //   } catch (error) {
  //     console.error("DB Error (getReviewsByPropertyId):", error);
  //     throw error;
  //   }
  // },

  async getReviewsByPropertyOrUserProperty(
    property_id = null,
    user_property_id = null
  ) {
    try {
      let query = `
      SELECT 
        vr.videoReview_id,
        vr.star_rating,
        vr.video_url,
        vr.is_approved,
        vr.created_at,
        vr.modified_at,
        vr.property_id,
        vr.user_property_id,
        c.customer_id,
        c.first_name,
        c.last_name,
        c.email,
        c.username
      FROM video_review vr
      LEFT JOIN customers c ON vr.customer_id = c.customer_id
      WHERE vr.is_approved = 1
      `;

      const params = [];

      if (property_id) {
        query += ` AND vr.property_id = ?`;
        params.push(property_id);
      } else if (user_property_id) {
        query += ` AND vr.user_property_id = ?`;
        params.push(user_property_id);
      }

      query += ` ORDER BY vr.created_at DESC`;

      const [rows] = await db.query(query, params);
      return rows;
    } catch (error) {
      console.error("DB Error (getReviewsByPropertyOrUserProperty):", error);
      throw error;
    }
  },

  // Delete review by ID
  async deleteReviewById(videoReview_id) {
    try {
      const [result] = await db.query(
        `DELETE FROM video_review WHERE videoReview_id = ?`,
        [videoReview_id]
      );
      return result.affectedRows; // returns 1 if deleted, 0 if not found
    } catch (error) {
      console.error("DB Error (deleteReviewById):", error);
      throw error;
    }
  },

  // Toggle is_approved field
  async toggleReviewApproval(viedoReview_id, is_approved) {
    try {
      // Calculate toggled value
      const newStatus = is_approved === 1 ? 0 : 1;

      const [result] = await db.query(
        `UPDATE video_review SET is_approved = ? WHERE videoReview_id = ?`,
        [newStatus, viedoReview_id]
      );

      return {
        affectedRows: result.affectedRows,
        newStatus,
      };
    } catch (error) {
      console.error("DB Error (toggleReviewApproval):", error);
      throw error;
    }
  },
};

module.exports = viedoReviewModel;
