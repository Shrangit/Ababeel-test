const db = require("../../config/db");

const customersModel = {
  // Create new customer
  async createCustomer(customerData) {
    const sql = `
      INSERT INTO customers (
        first_name,
        last_name,
        email,
        phone_number,
        username,
        password
      )
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    const values = [
      customerData.first_name,
      customerData.last_name,
      customerData.email,
      customerData.phone_number,
      customerData.username,
      customerData.password,
    ];

    try {
      const [result] = await db.query(sql, values);
      return result.insertId;
    } catch (error) {
      throw new Error("Error creating query: " + error.message);
    }
  },

  // customersModel.js
  async customerList(page = 1, limit = 10) {
    const offset = (page - 1) * limit;

    // DEBUG: Log the actual query being executed
    console.log(
      `Executing query: SELECT * FROM customers LIMIT ${limit} OFFSET ${offset}`
    );

    const [results] = await db.query(
      "SELECT * FROM customers LIMIT ? OFFSET ?",
      [limit, offset]
    );

    const [[{ total }]] = await db.query(
      "SELECT COUNT(*) as total FROM customers"
    );

    return {
      customers: results,
      totalCount: total,
    };
  },

  // async deleteCustmerThroughId(id) {
  //   const connection = await db.getConnection();

  //   try {
  //     await connection.beginTransaction();

  //     // Delete from customer_liked_properties
  //     await connection.query(
  //       "DELETE FROM customer_liked_properties WHERE customer_id = ?",
  //       [id]
  //     );

  //     // Delete from customer_purchased_properties
  //     await connection.query(
  //       "DELETE FROM customer_purchased_properties WHERE customer_id = ?",
  //       [id]
  //     );

  //     // Finally delete the customer
  //     const [result] = await connection.query(
  //       "DELETE FROM customers WHERE customer_id = ?",
  //       [id]
  //     );

  //     await connection.commit();
  //     return result.affectedRows > 0;
  //   } catch (error) {
  //     await connection.rollback();
  //     throw new Error("Error deleting customer: " + error.message);
  //   } finally {
  //     connection.release();
  //   }
  // },

  // Toggle Switch.

  async deleteCustmerThroughId(id) {
    const connection = await db.getConnection();

    try {
      await connection.beginTransaction();

      // Delete from customer_liked_properties
      await connection.query(
        "DELETE FROM customer_liked_properties WHERE customer_id = ?",
        [id]
      );

      // Delete from customer_purchased_properties
      await connection.query(
        "DELETE FROM customer_purchased_properties WHERE customer_id = ?",
        [id]
      );

      // Delete from text_review (child table causing your error)
      await connection.query("DELETE FROM text_review WHERE customer_id = ?", [
        id,
      ]);

      // Delete from video_review as you said it also references customer
      await connection.query("DELETE FROM video_review WHERE customer_id = ?", [
        id,
      ]);

      // If there are other tables referencing customers, delete them here too.

      // Finally delete the customer
      const [result] = await connection.query(
        "DELETE FROM customers WHERE customer_id = ?",
        [id]
      );

      await connection.commit();
      return result.affectedRows > 0;
    } catch (error) {
      await connection.rollback();
      throw new Error("Error deleting customer: " + error.message);
    } finally {
      connection.release();
    }
  },

  async handleToggleSwitch(id, tSwitch) {
    const sql = "UPDATE customers SET is_active = ? WHERE customer_id = ?";

    try {
      const [result] = await db.query(sql, [tSwitch, id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw new Error("Error toggling customer status: " + error.message);
    }
  },

  async getSingleCustomerDetail(customerId) {
    const sql = `
    WITH
    query_data AS (
      SELECT customer_id, 
        JSON_ARRAYAGG(JSON_OBJECT(
          'query_text', query_text,
           'query_id', query_id,
           'created_at', created_at
          
        )) AS queries
      FROM queries
      WHERE customer_id = ?
      GROUP BY customer_id
    ),
    
    liked_data AS (
      SELECT cl.customer_id,
        JSON_ARRAYAGG(JSON_OBJECT(
          'property_id', p.property_id,
          'name', p.name,
          'category', p.category,
          'price', p.price,
          'square_foot', p.square_foot,
          'bathrooms', p.bathrooms,
          'bedrooms', p.bedrooms,
          'floor', p.floor,
          'max_rooms', p.max_rooms,
          'facing', p.facing,
          'site_id', p.site_id,
          'site_name', p.site_name,
          'site_status', p.site_status,
          'sale_status', p.sale_status,
          's3_url', (
            SELECT pas.s3_url 
            FROM property_assets pas 
            WHERE pas.property_id = p.property_id
            LIMIT 1
          )
        )) AS liked_properties
      FROM customer_liked_properties cl
      JOIN properties p ON cl.property_id = p.property_id
      WHERE cl.customer_id = ?
      GROUP BY cl.customer_id
    ),

    purchased_data AS (
      SELECT cp.customer_id,
        JSON_ARRAYAGG(JSON_OBJECT(
          'property_id', cp.property_id,
          's3_url', (
            SELECT pas.s3_url 
            FROM property_assets pas 
            WHERE pas.property_id = cp.property_id
            LIMIT 1
          ),
          'site_id', ps.site_id,
          'site_name', ps.site_name,
          'site_status', ps.site_status,
          'name', ps.name,
          'category', ps.category,
          'price', ps.price,
          'square_foot', ps.square_foot,
          'bathrooms', ps.bathrooms,
          'bedrooms', ps.bedrooms,
          'floor', ps.floor,
          'max_rooms', ps.max_rooms,
          'facing', ps.facing,
          'additional_features', ps.additional_features
        )) AS purchased_properties
      FROM customer_purchased_properties cp
      JOIN properties ps ON cp.property_id = ps.property_id
      WHERE cp.customer_id = ?
      GROUP BY cp.customer_id
    )

    SELECT 
      c.phone_number, 
      c.username, 
      c.email, 
      c.created_at,
      COALESCE(qd.queries, JSON_ARRAY()) AS queries,
      COALESCE(ld.liked_properties, JSON_ARRAY()) AS liked_properties,
      COALESCE(pd.purchased_properties, JSON_ARRAY()) AS purchased_properties
    FROM customers c
    LEFT JOIN query_data qd ON c.customer_id = qd.customer_id
    LEFT JOIN liked_data ld ON c.customer_id = ld.customer_id
    LEFT JOIN purchased_data pd ON c.customer_id = pd.customer_id
    WHERE c.customer_id = ?;
  `;

    try {
      // for queries , liked , purchased, customer match

      const [results] = await db.query(sql, [
        customerId,
        customerId,
        customerId,
        customerId,
      ]);
      return results[0];
    } catch (error) {
      throw new Error("Error fetching customer details: " + error.message);
    }
  },

  // filter model
  async filterCustomers({
    isActive,
    dateFrom,
    dateTo,
    orderBy,
    username,
    page = 1,
    limit = 10,
  }) {
    let query = `SELECT * FROM customers WHERE 1 = 1`;
    let countQuery = `SELECT COUNT(*) as totalItems FROM customers WHERE 1 = 1`;
    const params = [];
    const countParams = [];

    // Apply filters
    if (isActive !== null) {
      query += ` AND is_active = ?`;
      countQuery += ` AND is_active = ?`;
      params.push(isActive);
      countParams.push(isActive);
    }

    if (dateFrom && dateTo) {
      query += ` AND DATE(created_at) BETWEEN ? AND ?`;
      countQuery += ` AND DATE(created_at) BETWEEN ? AND ?`;
      params.push(dateFrom, dateTo);
      countParams.push(dateFrom, dateTo);
    }

    if (username) {
      query += ` AND (username LIKE ? OR phone_number LIKE ? OR email LIKE ?)`;
      countQuery += ` AND (username LIKE ? OR phone_number LIKE ? OR email LIKE ?)`;
      params.push(`%${username}%`, `%${username}%`, `%${username}%`);
      countParams.push(`%${username}%`, `%${username}%`, `%${username}%`);
    }

    // Only add ORDER BY if specified
    if (orderBy) {
      query += ` ORDER BY ${orderBy}`;
    }

    // Add pagination
    const offset = (page - 1) * limit;
    query += ` LIMIT ? OFFSET ?`;
    params.push(limit, offset);

    try {
      // Execute queries
      const [rows] = await db.query(query, params);
      const [[{ totalItems }]] = await db.query(countQuery, countParams);
      const totalPages = Math.ceil(totalItems / limit);

      return {
        customers: rows,
        totalItems,
        totalPages,
      };
    } catch (error) {
      console.error("MySQL filter error:", error);
      throw new Error("Database query failed");
    }
  },

  async toggleLikeProperty({
    customer_id,
    property_id = null,
    user_property_id = null,
  }) {
    if (!customer_id) {
      throw new Error("customer_id is required");
    }

    if (!property_id && !user_property_id) {
      throw new Error("Either property_id or user_property_id is required");
    }

    let checkSql = "";
    let checkParams = [];

    if (property_id) {
      checkSql = `
      SELECT id FROM customer_liked_properties
      WHERE customer_id = ? AND property_id = ? AND user_property_id IS NULL
      LIMIT 1
    `;
      checkParams = [customer_id, property_id];
    } else {
      checkSql = `
      SELECT id FROM customer_liked_properties
      WHERE customer_id = ? AND user_property_id = ? AND property_id IS NULL
      LIMIT 1
    `;
      checkParams = [customer_id, user_property_id];
    }

    // Check if already liked
    const [rows] = await db.query(checkSql, checkParams);

    if (rows.length > 0) {
      // Unlike - remove the like
      let deleteSql = "";
      let deleteParams = [];

      if (property_id) {
        deleteSql = `
        DELETE FROM customer_liked_properties
        WHERE customer_id = ? AND property_id = ? AND user_property_id IS NULL
        LIMIT 1
      `;
        deleteParams = [customer_id, property_id];
      } else {
        deleteSql = `
        DELETE FROM customer_liked_properties
        WHERE customer_id = ? AND user_property_id = ? AND property_id IS NULL
        LIMIT 1
      `;
        deleteParams = [customer_id, user_property_id];
      }

      const [deleteResult] = await db.query(deleteSql, deleteParams);
      return {
        liked: false,
        action: "unliked",
        id: rows[0].id,
      };
    } else {
      // Like - add the like
      const insertSql = `
      INSERT INTO customer_liked_properties (customer_id, property_id, user_property_id)
      VALUES (?, ?, ?)
    `;
      const insertParams = [
        customer_id,
        property_id || null,
        user_property_id || null,
      ];

      const [insertResult] = await db.query(insertSql, insertParams);
      return {
        liked: true,
        action: "liked",
        id: insertResult.insertId,
      };
    }
  },

  // Check if specific property is liked by this customer
  async isPropertyLiked({
    customer_id,
    property_id = null,
    user_property_id = null,
  }) {
    if (!customer_id) {
      throw new Error("customer_id is required");
    }

    if (!property_id && !user_property_id) {
      throw new Error("Either property_id or user_property_id is required");
    }

    let sql = "";
    let params = [];

    if (property_id) {
      sql = `
      SELECT 1 FROM customer_liked_properties
      WHERE customer_id = ? AND property_id = ? AND user_property_id IS NULL
      LIMIT 1
    `;
      params = [customer_id, property_id];
    } else {
      sql = `
      SELECT 1 FROM customer_liked_properties
      WHERE customer_id = ? AND user_property_id = ? AND property_id IS NULL
      LIMIT 1
    `;
      params = [customer_id, user_property_id];
    }

    const [rows] = await db.query(sql, params);
    return rows.length > 0;
  },

  // Get total likes count for a property
  async getLikesCount({ property_id = null, user_property_id = null }) {
    if (!property_id && !user_property_id) {
      throw new Error("Either property_id or user_property_id is required");
    }

    let sql = "";
    let params = [];

    if (property_id) {
      sql = `
      SELECT COUNT(*) AS total
      FROM customer_liked_properties
      WHERE property_id = ? AND user_property_id IS NULL
    `;
      params = [property_id];
    } else {
      sql = `
      SELECT COUNT(*) AS total
      FROM customer_liked_properties
      WHERE user_property_id = ? AND property_id IS NULL
    `;
      params = [user_property_id];
    }

    const [[row]] = await db.query(sql, params);
    return row.total || 0;
  },

  // Get all liked properties by a customer
  async getCustomerLikedProperties(customer_id) {
    if (!customer_id) {
      throw new Error("customer_id is required");
    }

    const sql = `
    SELECT 
      id,
      property_id,
      user_property_id,
      liked_at
    FROM customer_liked_properties 
    WHERE customer_id = ?
    ORDER BY liked_at DESC
  `;

    const [rows] = await db.query(sql, [customer_id]);
    return rows;
  },
};

module.exports = customersModel;
