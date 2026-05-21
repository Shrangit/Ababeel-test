const db = require("../../config/db");

const engineersModels = {
  createEngineer: async (data) => {
    const {
      site_id,
      property_id,
      site_status,
      engineer_name,
      specialization,
      description,
      location,
      experiance,
      is_active,
      email,
      phone,
      linkedIn,
      whatsapp_no,
      image_url,
      video_url,
      pdf_url,
      min_price,
      max_price,
      created_by,
    } = data;

    let connection;

    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      // Convert empty strings to NULL for unique fields
      const processedEmail = email === "" ? null : email;
      const processedPhone = phone === "" ? null : phone;

      // 1. Insert engineer
      const [engineerResult] = await connection.query(
        `INSERT INTO engineers_table (
        site_status, engineer_name, specialization, description,
        location, experiance, is_active, email, phone_no, 
        linkedIn, whatsapp_no, min_price, max_price, created_by
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          site_status,
          engineer_name,
          specialization,
          description,
          location,
          experiance,
          is_active,
          processedEmail, // Use processed email (NULL if empty)
          processedPhone, // Use processed phone (NULL if empty)
          linkedIn,
          whatsapp_no,
          min_price,
          max_price,
          created_by,
        ]
      );

      const engineerId = engineerResult.insertId;

      // 2. Insert assets (image, video, pdfs)
      const assetQueries = [];

      if (image_url) {
        assetQueries.push(
          connection.query(
            `INSERT INTO engineer_assets (s3_url, engineer_id, type) VALUES (?, ?, 'image')`,
            [image_url, engineerId]
          )
        );
      }

      if (video_url) {
        assetQueries.push(
          connection.query(
            `INSERT INTO engineer_assets (s3_url, engineer_id, type) VALUES (?, ?, 'video')`,
            [video_url, engineerId]
          )
        );
      }

      if (pdf_url && Array.isArray(pdf_url)) {
        for (const url of pdf_url) {
          assetQueries.push(
            connection.query(
              `INSERT INTO engineer_assets (s3_url, engineer_id, type) VALUES (?, ?, 'pdf')`,
              [url, engineerId]
            )
          );
        }
      }

      await Promise.all(assetQueries);

      // 3. Insert into engineer_site (no duplicates allowed)
      await connection.query(
        `INSERT INTO engineer_site (site_id, property_id, engineer_id)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE site_id = VALUES(site_id), property_id = VALUES(property_id)`,
        [site_id, property_id, engineerId]
      );

      await connection.commit();
      connection.release();

      return {
        success: true,
        engineerId,
        message: "New engineer created",
      };
    } catch (error) {
      if (connection) {
        await connection.rollback();
        connection.release();
      }
      console.error("Error creating engineer:", error);
      throw error;
    }
  },

  // getAllEngineers: async ({
  //   limit,
  //   offset,
  //   searchValue,
  //   orderBy,
  //   specialization,
  //   status,
  //   min_price,
  //   max_price,
  //   location,
  //   experience,
  // }) => {
  //   try {
  //     let values = [];
  //     let baseQuery = `
  //     FROM engineers_table e
  //     LEFT JOIN engineer_assets ea ON e.engineer_id = ea.engineer_id
  //     WHERE 1 = 1
  //   `;

  //     // Search (now also checks specialization)
  //     if (searchValue) {
  //       baseQuery += ` AND (e.engineer_name LIKE ? OR e.phone_no LIKE ? OR e.specialization LIKE ?)`;
  //       values.push(`%${searchValue}%`, `%${searchValue}%`, `%${searchValue}%`);
  //     }

  //     // Specialization
  //     if (specialization && specialization !== "All") {
  //       baseQuery += ` AND e.specialization = ?`;
  //       values.push(specialization);
  //     }

  //     // Location filter
  //     if (location && location.trim() !== "") {
  //       baseQuery += ` AND e.location LIKE ?`;
  //       values.push(`%${location}%`);
  //     }

  //     // Experience filter
  //     if (experience && experience !== "All") {
  //       baseQuery += ` AND e.experiance = ?`;
  //       values.push(experience);
  //     }

  //     // Price Range filter — require engineer range to be inside requested range (inclusive)
  //     if (
  //       typeof min_price !== "undefined" &&
  //       min_price !== null &&
  //       min_price !== "" &&
  //       typeof max_price !== "undefined" &&
  //       max_price !== null &&
  //       max_price !== ""
  //     ) {
  //       // both min and max provided: include only engineers where
  //       // engineer.min_price >= filter_min AND engineer.max_price <= filter_max
  //       baseQuery += ` AND e.min_price >= ? AND e.max_price <= ?`;
  //       values.push(min_price, max_price);
  //     }

  //     // Status
  //     if (status === "Active") {
  //       baseQuery += ` AND e.is_active = 1`;
  //     } else if (status === "Inactive") {
  //       baseQuery += ` AND e.is_active = 0`;
  //     }

  //     // OrderBy / Date Range
  //     if (orderBy === "Last 15 Days") {
  //       baseQuery += ` AND DATE(e.created_at) >= CURDATE() - INTERVAL 15 DAY`;
  //     } else if (orderBy === "Last Month") {
  //       baseQuery += ` AND MONTH(e.created_at) = MONTH(CURRENT_DATE - INTERVAL 1 MONTH)
  //                    AND YEAR(e.created_at) = YEAR(CURRENT_DATE - INTERVAL 1 MONTH)`;
  //     } else if (orderBy === "Last Year") {
  //       baseQuery += ` AND YEAR(e.created_at) = YEAR(CURRENT_DATE - INTERVAL 1 YEAR)`;
  //     }

  //     // --- Count query ---
  //     const countSql = `SELECT COUNT(DISTINCT e.engineer_id) as total ${baseQuery}`;
  //     const [countResult] = await db.query(countSql, values);
  //     const totalItems = countResult[0].total;
  //     const totalPages = Math.ceil(totalItems / limit);

  //     // --- Data query ---
  //     const dataSql = `
  //     SELECT 
  //       e.engineer_id,
  //       e.site_status,
  //       e.engineer_name,
  //       e.specialization,
  //       e.description,
  //       e.location,
  //       e.experiance,
  //       e.is_active,
  //       e.email,
  //       e.phone_no,
  //       e.linkedIn,
  //       e.whatsapp_no,
  //       e.created_at,
  //       e.min_price,
  //       e.max_price,
  //       e.created_by,
  //       MAX(CASE WHEN ea.type = 'image' THEN ea.s3_url END) AS image_url,
  //       MAX(CASE WHEN ea.type = 'video' THEN ea.s3_url END) AS video_url
  //     ${baseQuery}
  //     GROUP BY e.engineer_id
  //     ORDER BY e.created_at DESC
  //     LIMIT ? OFFSET ?
  //   `;
  //     const dataValues = [...values, limit, offset];
  //     const [rows] = await db.query(dataSql, dataValues);

  //     return {
  //       engineers: rows,
  //       totalItems,
  //       totalPages,
  //       currentPage: parseInt(offset / limit) + 1,
  //     };
  //   } catch (error) {
  //     console.error("Error in getAllEngineers model:", error);
  //     throw error;
  //   }
  // },

 getAllEngineers: async ({
  page = 1,
  limit = 10,
  searchValue,
  orderBy,
  specialization,
  status,
  min_price,
  max_price,
  location,
  experience,
  createdBy = null, // 🔹 NEW
}) => {
  try {
    const offset = (page - 1) * limit;

    let values = [];
    let baseQuery = `
      FROM engineers_table e
      LEFT JOIN engineer_assets ea ON e.engineer_id = ea.engineer_id
      WHERE 1 = 1
    `;

    // 🔹 SEARCH
    if (searchValue && searchValue.trim() !== "") {
      baseQuery += `
        AND (
          e.engineer_name LIKE ?
          OR e.phone_no LIKE ?
          OR e.specialization LIKE ?
        )
      `;
      values.push(
        `%${searchValue}%`,
        `%${searchValue}%`,
        `%${searchValue}%`
      );
    }

    // 🔹 SPECIALIZATION
    if (specialization && specialization !== "All") {
      baseQuery += ` AND e.specialization = ?`;
      values.push(specialization);
    }

    // 🔹 LOCATION
    if (location && location.trim() !== "") {
      baseQuery += ` AND e.location LIKE ?`;
      values.push(`%${location}%`);
    }

    // 🔹 EXPERIENCE
    if (experience && experience !== "All") {
      baseQuery += ` AND e.experiance = ?`;
      values.push(experience);
    }

    // 🔹 PRICE RANGE
    if (
      min_price !== undefined &&
      min_price !== null &&
      min_price !== "" &&
      max_price !== undefined &&
      max_price !== null &&
      max_price !== ""
    ) {
      baseQuery += ` AND e.min_price >= ? AND e.max_price <= ?`;
      values.push(min_price, max_price);
    }

    // 🔹 STATUS
    if (status === "Active") {
      baseQuery += ` AND e.is_active = 1`;
    } else if (status === "Inactive") {
      baseQuery += ` AND e.is_active = 0`;
    }

    // 🔹 DATE FILTER (OrderBy)
    if (orderBy === "Last 15 Days") {
      baseQuery += ` AND DATE(e.created_at) >= CURDATE() - INTERVAL 15 DAY`;
    } else if (orderBy === "Last Month") {
      baseQuery += `
        AND MONTH(e.created_at) = MONTH(CURRENT_DATE - INTERVAL 1 MONTH)
        AND YEAR(e.created_at) = YEAR(CURRENT_DATE - INTERVAL 1 MONTH)
      `;
    } else if (orderBy === "Last Year") {
      baseQuery += `
        AND YEAR(e.created_at) = YEAR(CURRENT_DATE - INTERVAL 1 YEAR)
      `;
    }

    // 🔹 LOGIN USER LOGIC (ADMIN vs STAFF)
    // ADMIN (id = 1) → all engineers
    // STAFF → only own engineers
    if (
      createdBy !== null &&
      createdBy !== undefined &&
      Number(createdBy) !== 1
    ) {
      baseQuery += ` AND e.created_by = ?`;
      values.push(Number(createdBy));
    }

    // 🔹 COUNT QUERY
    const countSql = `
      SELECT COUNT(DISTINCT e.engineer_id) AS total
      ${baseQuery}
    `;
    const [countResult] = await db.query(countSql, values);
    const totalItems = countResult[0].total;
    const totalPages = Math.ceil(totalItems / limit);

    // 🔹 DATA QUERY (IMAGE + VIDEO preserved)
    const dataSql = `
      SELECT 
        e.engineer_id,
        e.site_status,
        e.engineer_name,
        e.specialization,
        e.description,
        e.location,
        e.experiance,
        e.is_active,
        e.email,
        e.phone_no,
        e.linkedIn,
        e.whatsapp_no,
        e.created_at,
        e.min_price,
        e.max_price,
        e.created_by,
        MAX(CASE WHEN ea.type = 'image' THEN ea.s3_url END) AS image_url,
        MAX(CASE WHEN ea.type = 'video' THEN ea.s3_url END) AS video_url
      ${baseQuery}
      GROUP BY e.engineer_id
      ORDER BY e.created_at DESC
      LIMIT ? OFFSET ?
    `;

    const dataValues = [...values, Number(limit), Number(offset)];
    const [rows] = await db.query(dataSql, dataValues);

    return {
      engineers: rows,
      totalItems,
      totalPages,
      currentPage: page,
    };
  } catch (error) {
    console.error("Error in getAllEngineers model:", error);
    throw error;
  }
},


  getSingleEngineer: async (engineer_id) => {
    try {
      // 1. Fetch engineer basic info
      const [engineerRows] = await db.query(
        `SELECT * FROM engineers_table WHERE engineer_id = ?`,
        [engineer_id]
      );

      if (engineerRows.length === 0) return null;

      const engineer = engineerRows[0];

      // 2. Fetch engineer assets (image/video/pdf)
      const [engineerAssets] = await db.query(
        `SELECT s3_url, type FROM engineer_assets WHERE engineer_id = ?`,
        [engineer_id]
      );

      engineer.image_url =
        engineerAssets.find((a) => a.type === "image")?.s3_url || null;
      engineer.video_url =
        engineerAssets.find((a) => a.type === "video")?.s3_url || null;
      engineer.pdfUrls = engineerAssets
        .filter((a) => a.type === "pdf")
        .map((a) => a.s3_url);

      // 3. Fetch site and property mapping + site details + site assets
      const [siteRows] = await db.query(
        `
      SELECT 
        es.site_id,
        es.property_id,
        s.*,
        MAX(CASE WHEN sa.type = 'image' THEN sa.s3_url END) AS image_url,
        MAX(CASE WHEN sa.type = 'video' THEN sa.s3_url END) AS video_url
      FROM engineer_site es
      JOIN sites s ON es.site_id = s.site_id
      LEFT JOIN site_assets sa ON sa.site_id = s.site_id
      WHERE es.engineer_id = ?
      GROUP BY es.site_id, es.property_id
      `,
        [engineer_id]
      );

      return {
        ...engineer,
        sites: siteRows || [],
      };
    } catch (error) {
      console.error("Error in getSingleEngineer model:", error);
      throw error;
    }
  },

  toggleActiveEngineer: async (engineer_id, is_active) => {
    let connection;
    try {
      connection = await db.getConnection();
      const updateSql = `UPDATE engineers_table SET is_active = ? WHERE engineer_id = ?`;
      await connection.query(updateSql, [is_active, engineer_id]);

      connection.release();
      return {
        success: true,
        data: {
          engineer_id,
          is_active,
        },
      };
    } catch (error) {
      if (connection) connection.release();
      console.error("Error updating engineer is_active:", error);
      return {
        success: false,
        message: "Failed to update engineer status",
        error: error.message,
      };
    }
  },

  deleteEngineer: async (engineerId) => {
    let connection;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      // Delete from engineer_assets table first
      await connection.query(
        `DELETE FROM engineer_assets WHERE engineer_id = ?`,
        [engineerId]
      );

      // Then delete from engineers_table
      const [result] = await connection.query(
        `DELETE FROM engineers_table WHERE engineer_id = ?`,
        [engineerId]
      );

      await connection.commit();
      connection.release();

      return {
        success: result.affectedRows > 0,
      };
    } catch (error) {
      if (connection) {
        await connection.rollback();
        connection.release();
      }
      console.error("Error deleting engineer:", error);
      throw error;
    }
  },

  updateEngineer: async (engineerId, data) => {
    const {
      site_id,
      site_status,
      engineer_name,
      specialization,
      description,
      location,
      experiance,
      is_active,
      email,
      phone,
      linkedIn,
      whatsapp_no,
      image_url,
      video_url,
      pdf_url,
    } = data;

    let connection;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      // Update engineer data
      const updateSql = `
        UPDATE engineers_table
        SET site_status = ?, engineer_name = ?, specialization = ?, 
            description = ?, location = ?, experiance = ?, is_active = ?, 
            email = ?, phone_no = ?, linkedIn = ?, whatsapp_no = ?
        WHERE engineer_id = ?
      `;
      await connection.query(updateSql, [
        site_status,
        engineer_name,
        specialization,
        description,
        location,
        experiance,
        is_active,
        email,
        phone,
        linkedIn,
        whatsapp_no,
        engineerId,
      ]);

      // Handle assets update
      await connection.query(
        `DELETE FROM engineer_assets WHERE engineer_id = ?`,
        [engineerId]
      );

      const assetQueries = [];
      if (image_url) {
        assetQueries.push(
          connection.query(
            `INSERT INTO engineer_assets (s3_url, engineer_id, type) VALUES (?, ?, 'image')`,
            [image_url, engineerId]
          )
        );
      }

      if (video_url) {
        assetQueries.push(
          connection.query(
            `INSERT INTO engineer_assets (s3_url, engineer_id, type) VALUES (?, ?, 'video')`,
            [video_url, engineerId]
          )
        );
      }

      if (pdf_url && Array.isArray(pdf_url)) {
        for (const url of pdf_url) {
          assetQueries.push(
            connection.query(
              `INSERT INTO engineer_assets (s3_url, engineer_id, type) VALUES (?, ?, 'pdf')`,
              [url, engineerId]
            )
          );
        }
      }

      await Promise.all(assetQueries);
      await connection.commit();
      connection.release();

      return { success: true };
    } catch (error) {
      if (connection) {
        await connection.rollback();
        connection.release();
      }
      console.error("Error updating engineer:", error);
      throw error;
    }
  },

  updateEngineer: async (engineerId, data) => {
    const {
      site_id, // Add site_id parameter
      property_id, // Add property_id parameter
      site_status,
      engineer_name,
      specialization,
      description,
      location,
      experiance,
      is_active,
      email,
      phone,
      linkedIn,
      whatsapp_no,
      image_url,
      video_url,
      pdf_url,
      min_price, // Add these if needed
      max_price, // Add these if needed
    } = data;

    let connection;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      // Convert empty strings to NULL for unique fields
      const processedEmail = email === "" ? null : email;
      const processedPhone = phone === "" ? null : phone;

      // Update engineer data
      const updateSql = `
      UPDATE engineers_table
      SET site_status = ?, engineer_name = ?, specialization = ?, 
          description = ?, location = ?, experiance = ?, is_active = ?, 
          email = ?, phone_no = ?, linkedIn = ?, whatsapp_no = ?,
          min_price = ?, max_price = ?
      WHERE engineer_id = ?
    `;
      await connection.query(updateSql, [
        site_status,
        engineer_name,
        specialization,
        description,
        location,
        experiance,
        is_active,
        processedEmail,
        processedPhone,
        linkedIn,
        whatsapp_no,
        min_price || 0, // Add these if needed
        max_price || 0, // Add these if needed
        engineerId,
      ]);

      // Update engineer_site relationship
      if (site_id && property_id) {
        await connection.query(
          `INSERT INTO engineer_site (site_id, property_id, engineer_id)
         VALUES (?, ?, ?)
         ON DUPLICATE KEY UPDATE site_id = VALUES(site_id), property_id = VALUES(property_id)`,
          [site_id, property_id, engineerId]
        );
      }

      // Handle assets update
      await connection.query(
        `DELETE FROM engineer_assets WHERE engineer_id = ?`,
        [engineerId]
      );

      const assetQueries = [];
      if (image_url) {
        assetQueries.push(
          connection.query(
            `INSERT INTO engineer_assets (s3_url, engineer_id, type) VALUES (?, ?, 'image')`,
            [image_url, engineerId]
          )
        );
      }

      if (video_url) {
        assetQueries.push(
          connection.query(
            `INSERT INTO engineer_assets (s3_url, engineer_id, type) VALUES (?, ?, 'video')`,
            [video_url, engineerId]
          )
        );
      }

      if (pdf_url && Array.isArray(pdf_url)) {
        for (const url of pdf_url) {
          assetQueries.push(
            connection.query(
              `INSERT INTO engineer_assets (s3_url, engineer_id, type) VALUES (?, ?, 'pdf')`,
              [url, engineerId]
            )
          );
        }
      }

      await Promise.all(assetQueries);
      await connection.commit();
      connection.release();

      return { success: true };
    } catch (error) {
      if (connection) {
        await connection.rollback();
        connection.release();
      }
      console.error("Error updating engineer:", error);
      throw error;
    }
  },

  getEngineersBySpecialization: async (specialization) => {
    try {
      const [rows] = await db.query(
        `SELECT engineer_id, engineer_name, min_price, max_price
       FROM engineers_table 
       WHERE specialization = ? AND is_active = 1
       ORDER BY engineer_name ASC`,
        [specialization]
      );
      return rows;
    } catch (error) {
      console.error("Error in getEngineersBySpecialization:", error);
      throw error;
    }
  },

  // want experience list like [2, 4, 5, 6]
  getExperianceList: async () => {
    try {
      const [rows] = await db.query(
        `SELECT DISTINCT CAST(TRIM(experiance) AS UNSIGNED) AS experiance
       FROM engineers_table 
       ORDER BY experiance ASC`
      );
      return rows;
    } catch (error) {
      console.error("Error in getExperianceList:", error);
      throw error;
    }
  },

  // get min and max price
  getPriceRange: async () => {
    try {
      const [rows] = await db.query(
        `SELECT 
        MIN(min_price) as min_price,
        MAX(max_price) as max_price
       FROM engineers_table 
       WHERE is_active = 1`
      );
      return rows[0];
    } catch (error) {
      console.error("Error in getPriceRange:", error);
      throw error;
    }
  },

 
  // Get site category count by engineer_id with unique sites
  getSiteCategoryCount: async (engineer_id) => {
    try {
      // First, get unique site IDs for this engineer
      const [siteRows] = await db.query(
        `SELECT DISTINCT site_id 
       FROM engineer_site 
       WHERE engineer_id = ?`,
        [engineer_id]
      );

      // Extract unique site IDs
      const uniqueSiteIds = siteRows.map((row) => row.site_id);

      // If no sites found, return empty categories
      if (uniqueSiteIds.length === 0) {
        return [
          { type: "Commercial Shop", count: 0 },
          { type: "Constructed House", count: 0 },
          { type: "Flat", count: 0 },
          { type: "Plot", count: 0 },
        ];
      }

      // Now get category counts for these unique site IDs
      const [rows] = await db.query(
        `SELECT 
        category as type,
        COUNT(site_id) as count
       FROM sites 
       WHERE site_id IN (?)
       GROUP BY category
       ORDER BY 
         CASE category
           WHEN 'Commercial Shop' THEN 1
           WHEN 'Constructed House' THEN 2
           WHEN 'Flat' THEN 3
           WHEN 'Plot' THEN 4
           ELSE 5
         END`,
        [uniqueSiteIds]
      );

      // Define all possible categories
      const allCategories = [
        { type: "Commercial Shop", count: 0 },
        { type: "Constructed House", count: 0 },
        { type: "Flat", count: 0 },
        { type: "Plot", count: 0 },
      ];

      // Merge results with all categories to ensure all are present
      const result = allCategories.map((category) => {
        const found = rows.find((row) => row.type === category.type);
        return found || category;
      });

      return result;
    } catch (error) {
      console.error("Error in getSiteCategoryCount:", error);
      throw error;
    }
  },
};

module.exports = engineersModels;
