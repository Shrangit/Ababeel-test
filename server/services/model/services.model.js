const db = require("../../config/db");

const serviceModel = {
  async createService(serviceData, priceDataArray) {
    const {
      purchase,
      category,
      title,
      tags,
      description,
      people_requirement,
      cunstruction,
      stamp_duty,
      register,
      document_requirement,
      service_expiry,
    } = serviceData;

    const insertServiceQuery = `
      INSERT INTO services (
        purchase, category, title, tags, description,
        people_requirement, cunstruction, stamp_duty, register,
        document_requirement, service_expiry
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    console.log("Construction data before stringify:", cunstruction);
    console.log("Construction type:", typeof cunstruction);

    // FIX: Properly stringify the construction array
    const constructionJson = JSON.stringify(cunstruction || []);

    console.log("Construction after stringify:", constructionJson);

    const [result] = await db.query(insertServiceQuery, [
      purchase,
      category,
      title,
      JSON.stringify(tags || []),
      description,
      JSON.stringify(people_requirement || []),
      constructionJson, // This should now be a proper JSON string
      stamp_duty,
      register,
      JSON.stringify(document_requirement || []),
      service_expiry,
    ]);

    const service_id = result.insertId;

    // Insert into service_price table
    const insertPriceQuery = `
      INSERT INTO service_price (value, service_id, type)
      VALUES ?
    `;

    const values = priceDataArray.map(({ value, type }) => [
      value,
      service_id,
      type,
    ]);

    await db.query(insertPriceQuery, [values]);

    return service_id;
  },

  // async getAllServices(
  //   page = 1,
  //   limit = 10,
  //   searchValue = "",
  //   dateFrom = null,
  //   dateTo = null,
  //   categoryValue = ""
  // ) {
  //   const offset = (page - 1) * limit;

  //   let whereClause = " WHERE 1 ";
  //   const whereParams = [];

  //   if (searchValue) {
  //     whereClause += ` AND (LOWER(s.title) LIKE LOWER(?) OR LOWER(s.category) LIKE LOWER(?))`;
  //     const searchQuery = `%${searchValue}%`;
  //     whereParams.push(searchQuery, searchQuery);
  //   }

  //   if (dateFrom && dateTo) {
  //     whereClause += ` AND DATE(s.created_at) BETWEEN ? AND ?`;
  //     whereParams.push(dateFrom, dateTo);
  //   } else if (dateFrom) {
  //     whereClause += ` AND DATE(s.created_at) >= ?`;
  //     whereParams.push(dateFrom);
  //   } else if (dateTo) {
  //     whereClause += ` AND DATE(s.created_at) <= ?`;
  //     whereParams.push(dateTo);
  //   }

  //   if (categoryValue) {
  //     whereClause += ` AND s.category = ?`;
  //     whereParams.push(categoryValue);
  //   }

  //   const countSql = `SELECT COUNT(*) AS total FROM services s ${whereClause}`;

  //   const dataSql = `
  //   SELECT
  //     s.*,
  //     JSON_ARRAYAGG(
  //       JSON_OBJECT(
  //         'price_id', sp.price_id,
  //         'value', sp.value,
  //         'type', sp.type
  //       )
  //     ) AS service_prices
  //   FROM services s
  //   LEFT JOIN service_price sp ON s.service_id = sp.service_id
  //   ${whereClause}
  //   GROUP BY s.service_id
  //   ORDER BY s.created_at DESC
  //   LIMIT ? OFFSET ?
  // `;

  //   const dataParams = [...whereParams, limit, offset];

  //   const [countResult] = await db.query(countSql, whereParams);
  //   const totalItems = countResult[0]?.total || 0;
  //   const totalPages = Math.ceil(totalItems / limit);

  //   const [services] = await db.query(dataSql, dataParams);

  //   return {
  //     data: services.map((service) => ({
  //       ...service,
  //       tags: service.tags || "[]",
  //       people_requirement: service.people_requirement || "[]",
  //       cunstruction: service.cunstruction || "[]",
  //       document_requirement: service.document_requirement || "[]",
  //       service_prices: service.service_prices || "[]",
  //     })),
  //     pagination: {
  //       totalItems,
  //       totalPages,
  //       currentPage: page,
  //     },
  //   };
  // },

  async getAllServices(
    page = 1,
    limit = 10,
    searchValue = "",
    dateFrom = null,
    dateTo = null,
    categoryValue = "",
    login_user_id = null, // 🔹 NEW
    role = "STAFF" // 🔹 NEW
  ) {
    const offset = (page - 1) * limit;

    let whereClause = " WHERE 1 ";
    const whereParams = [];

    // 🔹 SEARCH
    if (searchValue) {
      whereClause += `
      AND (LOWER(s.title) LIKE LOWER(?) OR LOWER(s.category) LIKE LOWER(?))
    `;
      const searchQuery = `%${searchValue}%`;
      whereParams.push(searchQuery, searchQuery);
    }

    // 🔹 DATE FILTER
    if (dateFrom && dateTo) {
      whereClause += ` AND DATE(s.created_at) BETWEEN ? AND ?`;
      whereParams.push(dateFrom, dateTo);
    } else if (dateFrom) {
      whereClause += ` AND DATE(s.created_at) >= ?`;
      whereParams.push(dateFrom);
    } else if (dateTo) {
      whereClause += ` AND DATE(s.created_at) <= ?`;
      whereParams.push(dateTo);
    }

    // 🔹 CATEGORY
    if (categoryValue) {
      whereClause += ` AND s.category = ?`;
      whereParams.push(categoryValue);
    }

    // 🔹 ROLE + CREATED_BY LOGIC (ONLY ADDITION)
    // ROOT → see all
    // STAFF → only own services
    if (role === "STAFF" && login_user_id) {
      whereClause += ` AND s.created_by = ?`;
      whereParams.push(login_user_id);
    }

    // 🔹 COUNT
    const countSql = `
    SELECT COUNT(*) AS total
    FROM services s
    ${whereClause}
  `;

    // 🔹 DATA
    const dataSql = `
    SELECT
      s.*,
      JSON_ARRAYAGG(
        JSON_OBJECT(
          'price_id', sp.price_id,
          'value', sp.value,
          'type', sp.type
        )
      ) AS service_prices
    FROM services s
    LEFT JOIN service_price sp ON s.service_id = sp.service_id
    ${whereClause}
    GROUP BY s.service_id
    ORDER BY s.created_at DESC
    LIMIT ? OFFSET ?
  `;

    const dataParams = [...whereParams, limit, offset];

    const [countResult] = await db.query(countSql, whereParams);
    const totalItems = countResult[0]?.total || 0;
    const totalPages = Math.ceil(totalItems / limit);

    const [services] = await db.query(dataSql, dataParams);

    return {
      data: services.map((service) => ({
        ...service,
        tags: service.tags || "[]",
        people_requirement: service.people_requirement || "[]",
        cunstruction: service.cunstruction || "[]",
        document_requirement: service.document_requirement || "[]",
        service_prices: service.service_prices || "[]",
      })),
      pagination: {
        totalItems,
        totalPages,
        currentPage: page,
      },
    };
  },
  
  async serviceExists(serviceId) {
    const [rows] = await db.query(
      "SELECT * FROM services WHERE service_id = ?",
      [serviceId]
    );
    return rows.length > 0;
  },

  // Delete service and related prices in a transaction
  async deleteService(serviceId) {
    await db.query("START TRANSACTION");
    try {
      await db.query("DELETE FROM service_price WHERE service_id = ?", [
        serviceId,
      ]);
      await db.query("DELETE FROM services WHERE service_id = ?", [serviceId]);
      await db.query("COMMIT");
    } catch (error) {
      await db.query("ROLLBACK");
      throw error;
    }
  },

  async updateService(serviceId, serviceData, priceDataArray) {
    const {
      purchase,
      category,
      title,
      tags,
      description,
      people_requirement,
      cunstruction,
      stamp_duty,
      register,
      document_requirement,
    } = serviceData;

    await db.query("START TRANSACTION");
    try {
      const updateServiceQuery = `
      UPDATE services SET
        purchase = ?,
        category = ?,
        title = ?,
        tags = ?,
        description = ?,
        people_requirement = ?,
        cunstruction = ?,
        stamp_duty = ?,
        register = ?,
        document_requirement = ?
      WHERE service_id = ?
    `;

      await db.query(updateServiceQuery, [
        purchase,
        category,
        title,
        JSON.stringify(tags),
        description,
        JSON.stringify(people_requirement),
        JSON.stringify(cunstruction),
        stamp_duty,
        register,
        JSON.stringify(document_requirement),
        serviceId,
      ]);

      // Remove existing prices
      await db.query("DELETE FROM service_price WHERE service_id = ?", [
        serviceId,
      ]);

      // Insert new prices
      const insertPriceQuery = `
      INSERT INTO service_price (value, service_id, type)
      VALUES ?
    `;

      const values = priceDataArray.map(({ value, type }) => [
        value,
        serviceId,
        type,
      ]);

      await db.query(insertPriceQuery, [values]);

      await db.query("COMMIT");
    } catch (error) {
      await db.query("ROLLBACK");
      throw error;
    }
  },

  async getSingleService(serviceId) {
    const sql = `
    SELECT 
      s.*,
      JSON_ARRAYAGG(
        JSON_OBJECT(
          'price_id', sp.price_id,
          'value', sp.value,
          'type', sp.type
        )
      ) AS service_prices
    FROM services s
    LEFT JOIN service_price sp ON s.service_id = sp.service_id
    WHERE s.service_id = ?
    GROUP BY s.service_id
  `;

    const [rows] = await db.query(sql, [serviceId]);

    if (rows.length === 0) return null;

    const service = rows[0];

    return {
      ...service,
      tags: service.tags || "[]",
      people_requirement: service.people_requirement || "[]",
      cunstruction: service.cunstruction || "[]",
      document_requirement: service.document_requirement || "[]",
      service_prices: service.service_prices || "[]",
    };
  },

  //  Simple and safe version
  async getAllServiceTitles() {
    const sql = `SELECT title FROM services`;
    const [rows] = await db.query(sql);
    return rows.map((r) => r.title);
  },

  async getFilteredServices(
    purchase = "",
    category = "",
    available_service = ""
  ) {
    // Build dynamic WHERE clause
    let whereClause = " WHERE 1 ";
    const params = [];

    if (purchase) {
      whereClause += " AND s.purchase = ? ";
      params.push(purchase);
    }

    if (category) {
      whereClause += " AND s.category = ? ";
      params.push(category);
    }

    if (available_service) {
      // Use case-insensitive partial match on title
      whereClause += " AND LOWER(s.title) LIKE LOWER(?) ";
      params.push(`%${available_service}%`);
    }

    // Data query (no pagination)
    const sql = `
    SELECT
      s.*,
      JSON_ARRAYAGG(
        JSON_OBJECT(
          'price_id', sp.price_id,
          'value', sp.value,
          'type', sp.type
        )
      ) AS service_prices
    FROM services s
    LEFT JOIN service_price sp ON s.service_id = sp.service_id
    ${whereClause}
    GROUP BY s.service_id
    ORDER BY s.created_at DESC
  `;

    const [services] = await db.query(sql, params);

    // Normalize JSON-like fields
    return services.map((service) => ({
      ...service,
      tags: service.tags || "[]",
      people_requirement: service.people_requirement || "[]",
      cunstruction: service.cunstruction || "[]",
      document_requirement: service.document_requirement || "[]",
      service_prices: service.service_prices || "[]",
    }));
  },
};

module.exports = serviceModel;
