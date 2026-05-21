const db = require("../../config/db");

const localityModel = {
  // createLocality: async (data) => {
  //   const {
  //     city_id,
  //     name,
  //     zipcode,
  //     description,
  //     features,
  //     image_urls, // Changed to array
  //     video_url,
  //     category,
  //     min_price,
  //     max_price,
  //   } = data;

  //   let connection;
  //   try {
  //     connection = await db.getConnection();
  //     await connection.beginTransaction();

  //     const localitySql = `
  //     INSERT INTO localities(city_id, name, zipcode, description, features, category, min_price, max_price)
  //     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  //   `;
  //     const localityValues = [
  //       city_id,
  //       name,
  //       zipcode,
  //       description,
  //       JSON.stringify(features),
  //       category,
  //       min_price,
  //       max_price,
  //     ];
  //     const [localityResult] = await connection.query(
  //       localitySql,
  //       localityValues
  //     );
  //     const localityId = localityResult.insertId;

  //     // Insert multiple images
  //     if (image_urls && image_urls.length > 0) {
  //       for (const image_url of image_urls) {
  //         await connection.query(
  //           `INSERT INTO locality_assets(s3_url, locality_id, type) VALUES (?, ?, 'image')`,
  //           [image_url, localityId]
  //         );
  //       }
  //     }

  //     // Insert video (single)
  //     if (video_url) {
  //       await connection.query(
  //         `INSERT INTO locality_assets(s3_url, locality_id, type) VALUES (?, ?, 'video')`,
  //         [video_url, localityId]
  //       );
  //     }

  //     await connection.commit();
  //     connection.release();

  //     return {
  //       success: true,
  //       message: "Locality and assets created successfully",
  //       localityId: localityId,
  //     };
  //   } catch (error) {
  //     if (connection) {
  //       await connection.rollback();
  //       connection.release();
  //     }
  //     console.error("Error creating locality:", error);
  //     return {
  //       success: false,
  //       message: "Failed to create locality and assets",
  //       error: error.message,
  //     };
  //   }
  // },

  createLocality: async (data) => {
    const {
      city_id,
      name,
      zipcode,
      description,
      features,
      image_urls, // array
      video_url,
      category,
      min_price,
      max_price,
      created_by, // ✅ added
    } = data;

    let connection;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      const localitySql = `
      INSERT INTO localities
        (city_id, name, zipcode, description, features, category, min_price, max_price, created_by)
      VALUES
        (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
      const localityValues = [
        city_id,
        name,
        zipcode,
        description,
        JSON.stringify(features || []),
        category,
        min_price,
        max_price,
        created_by ?? null, // ✅ nullable
      ];

      const [localityResult] = await connection.query(
        localitySql,
        localityValues
      );
      const localityId = localityResult.insertId;

      // images
      if (image_urls && image_urls.length > 0) {
        for (const image_url of image_urls) {
          await connection.query(
            `INSERT INTO locality_assets(s3_url, locality_id, type) VALUES (?, ?, 'image')`,
            [image_url, localityId]
          );
        }
      }

      // video
      if (video_url) {
        await connection.query(
          `INSERT INTO locality_assets(s3_url, locality_id, type) VALUES (?, ?, 'video')`,
          [video_url, localityId]
        );
      }

      await connection.commit();
      connection.release();

      return {
        success: true,
        message: "Locality and assets created successfully",
        localityId,
      };
    } catch (error) {
      if (connection) {
        await connection.rollback();
        connection.release();
      }
      console.error("Error creating locality:", error);
      return {
        success: false,
        message: "Failed to create locality and assets",
        error: error.message,
      };
    }
  },

  filterLocalities: async ({
    isActive,
    dateFrom,
    dateTo,
    orderBy,
    searchValue,
    propertyTypes,
    page = 1,
    limit = 10,
  } = {}) => {
    try {
      let query = `
      SELECT 
        SQL_CALC_FOUND_ROWS
        l.locality_id, l.city_id, l.name, l.zipcode, l.description, l.features,
        l.created_at, l.category, l.is_active, l.min_price, l.max_price, l.created_by,
        a.s3_url, a.type
      FROM localities l
      LEFT JOIN locality_assets a ON l.locality_id = a.locality_id
      WHERE 1=1
    `;
      const params = [];

      // Filters
      if (typeof isActive === "number" && (isActive === 0 || isActive === 1)) {
        query += ` AND l.is_active = ?`;
        params.push(isActive);
      }

      if (
        Array.isArray(propertyTypes) &&
        propertyTypes.length &&
        !propertyTypes.includes("All")
      ) {
        const placeholders = propertyTypes.map(() => "?").join(", ");
        query += ` AND l.category IN (${placeholders})`;
        params.push(...propertyTypes);
      }

      if (dateFrom && dateTo) {
        query += ` AND DATE(l.created_at) BETWEEN ? AND ?`;
        params.push(dateFrom, dateTo);
      }

      //  Correct placement of searchValue filter
      if (searchValue && searchValue.trim() !== "") {
        query += ` AND (
        l.name LIKE ? OR
        l.category LIKE ? OR
        l.zipcode LIKE ?
      )`;
        const likeValue = `%${searchValue}%`;
        params.push(likeValue, likeValue, likeValue);
      }

      // Sorting
      if (orderBy === "Newest") {
        query += ` ORDER BY l.created_at DESC`;
      } else if (orderBy === "Last 15 Days") {
        query += ` AND DATE(l.created_at) >= CURDATE() - INTERVAL 15 DAY ORDER BY l.created_at DESC`;
      } else if (orderBy === "Last Month") {
        query += ` AND MONTH(l.created_at) = MONTH(CURRENT_DATE - INTERVAL 1 MONTH)
             AND YEAR(l.created_at) = YEAR(CURRENT_DATE - INTERVAL 1 MONTH)
             ORDER BY l.created_at DESC`;
      } else if (orderBy === "Last Year") {
        query += ` AND YEAR(l.created_at) = YEAR(CURRENT_DATE - INTERVAL 1 YEAR)
             ORDER BY l.created_at DESC`;
      } else {
        query += ` ORDER BY l.created_at DESC`;
      }

      // Pagination
      const offset = (page - 1) * limit;
      query += ` LIMIT ? OFFSET ?`;
      params.push(Number(limit), Number(offset));

      const connection = await db.getConnection();
      const [rows] = await connection.query(query, params);
      const [countResult] = await connection.query(
        `SELECT FOUND_ROWS() as total`
      );
      connection.release();

      // Format results - changed to support multiple images
      const localityMap = new Map();
      for (const row of rows) {
        if (!localityMap.has(row.locality_id)) {
          localityMap.set(row.locality_id, {
            locality_id: row.locality_id,
            city_id: row.city_id,
            name: row.name,
            zipcode: row.zipcode,
            description: row.description,
            features: JSON.parse(row.features || "[]"),
            created_at: row.created_at,
            category: row.category,
            is_active: row.is_active,
            min_price: row.min_price,
            max_price: row.max_price,
            created_by: row.created_by,
            image_urls: [], // Changed to array
            video_url: null,
          });
        }

        const locality = localityMap.get(row.locality_id);
        if (row.type === "image") {
          locality.image_urls.push(row.s3_url); // Push to array
        } else if (row.type === "video") {
          locality.video_url = row.s3_url;
        }
      }

      const totalItems = countResult[0].total;
      const totalPages = Math.ceil(totalItems / limit);

      return {
        data: Array.from(localityMap.values()),
        pagination: {
          totalItems,
          totalPages,
          currentPage: page,
        },
      };
    } catch (error) {
      console.error("Error filtering localities:", error);
      throw error;
    }
  },

  // getSingleLocalityDetailById: async (locality_id) => {
  //   try {
  //     const sql = `
  //     SELECT
  //       l.locality_id,
  //       l.name,
  //       l.zipcode,
  //       l.category,
  //       l.features,
  //       l.city_id,
  //       l.description,
  //       l.min_price,
  //       l.max_price,
  //       l.created_at,
  //       a.s3_url,
  //       a.type,
  //       c.name as city_name

  //     FROM localities l
  //     LEFT JOIN locality_assets a ON l.locality_id = a.locality_id
  //     LEFT  JOIN cities c  on l.city_id =  c.city_id
  //     WHERE l.locality_id = ?
  //   `;

  //     const [rows] = await db.query(sql, [locality_id]);

  //     if (rows.length === 0) {
  //       return null;
  //     }

  //     const locality = {
  //       locality_id: rows[0].locality_id,
  //       name: rows[0].name,
  //       zipcode: rows[0].zipcode,
  //       category: rows[0].category,
  //       features: JSON.parse(rows[0].features),
  //       image_url: null,
  //       video_url: null,
  //       city_id: rows[0].city_id,
  //       city_name: rows[0].city_name,
  //       description: rows[0].description,
  //       created_at: rows[0].created_at,
  //       min_price: rows[0].min_price,
  //       max_price: rows[0].max_price,
  //     };

  //     for (const row of rows) {
  //       if (row.type === "image") {
  //         locality.image_url = row.s3_url;
  //       } else if (row.type === "video") {
  //         locality.video_url = row.s3_url;
  //       }
  //     }

  //     return locality;
  //   } catch (error) {
  //     console.error("Error fetching locality detail:", error);
  //     throw error;
  //   }
  // },

  getSingleLocalityDetailById: async (locality_id) => {
    try {
      const sql = `
      SELECT 
        l.locality_id,
        l.name,
        l.zipcode,
        l.category,
        l.features,
        l.city_id,
        l.description,
        l.min_price,
        l.max_price,
        l.created_by,
        l.created_at,
        a.s3_url,
        a.type,
        c.name as city_name 
      FROM localities l
      LEFT JOIN locality_assets a ON l.locality_id = a.locality_id
      LEFT JOIN cities c ON l.city_id = c.city_id
      WHERE l.locality_id = ?
    `;

      const [rows] = await db.query(sql, [locality_id]);

      if (rows.length === 0) {
        return null;
      }

      const locality = {
        locality_id: rows[0].locality_id,
        name: rows[0].name,
        zipcode: rows[0].zipcode,
        category: rows[0].category,
        features: JSON.parse(rows[0].features),
        image_urls: [], // Changed to array
        video_url: null,
        city_id: rows[0].city_id,
        city_name: rows[0].city_name,
        description: rows[0].description,
        created_at: rows[0].created_at,
        created_by: rows[0].created_by,
        min_price: rows[0].min_price,
        max_price: rows[0].max_price,
      };

      for (const row of rows) {
        if (row.type === "image") {
          locality.image_urls.push(row.s3_url); // Push to array
        } else if (row.type === "video") {
          locality.video_url = row.s3_url;
        }
      }

      return locality;
    } catch (error) {
      console.error("Error fetching locality detail:", error);
      throw error;
    }
  },

  toggleLocalitySwitch: async (locality_id, is_active) => {
    let connection;
    try {
      connection = await db.getConnection();
      const updateSql = `UPDATE localities SET is_active = ? WHERE locality_id = ?`;
      await connection.query(updateSql, [is_active, locality_id]);

      connection.release();
      return {
        success: true,
        data: {
          locality_id,
          is_active,
        },
      };
    } catch (error) {
      if (connection) connection.release();
      console.error("Error updating locality is_active:", error);
      return {
        success: false,
        message: "Failed to update locality status",
        error: error.message,
      };
    }
  },

  deleteLocalityById: async (locality_id) => {
    let connection;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      // Delete from assets table first due to FK constraint
      await connection.query(
        `DELETE FROM locality_assets WHERE locality_id = ?`,
        [locality_id]
      );

      // Then delete from localities table
      const [result] = await connection.query(
        `DELETE FROM localities WHERE locality_id = ?`,
        [locality_id]
      );

      await connection.commit();
      connection.release();

      if (result.affectedRows === 0) {
        return {
          success: false,
          message: "Locality not found or already deleted",
        };
      }

      return {
        success: true,
        message: "Locality deleted successfully",
      };
    } catch (error) {
      if (connection) {
        await connection.rollback();
        connection.release();
      }
      console.error("Error deleting locality:", error);
      return {
        success: false,
        message: "Failed to delete locality",
        error: error.message,
      };
    }
  },

  updateLocality: async (data) => {
    const {
      locality_id,
      city_id,
      name,
      zipcode,
      description,
      features,
      image_urls, // Changed to array
      video_url,
      category,
      min_price,
      max_price,
    } = data;

    let connection;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      // Build dynamic update query
      const updateFields = [];
      const params = [];

      if (city_id !== undefined) {
        updateFields.push("city_id = ?");
        params.push(city_id);
      }
      if (name !== undefined) {
        updateFields.push("name = ?");
        params.push(name);
      }
      if (zipcode !== undefined) {
        updateFields.push("zipcode = ?");
        params.push(zipcode);
      }
      if (description !== undefined) {
        updateFields.push("description = ?");
        params.push(description);
      }
      if (features !== undefined) {
        updateFields.push("features = ?");
        params.push(JSON.stringify(features));
      }
      if (category !== undefined) {
        updateFields.push("category = ?");
        params.push(category);
      }
      if (min_price !== undefined) {
        updateFields.push("min_price = ?");
        params.push(min_price);
      }
      if (max_price !== undefined) {
        updateFields.push("max_price = ?");
        params.push(max_price);
      }

      if (updateFields.length > 0) {
        const sql = `UPDATE localities SET ${updateFields.join(
          ", "
        )} WHERE locality_id = ?`;
        params.push(locality_id);
        await connection.query(sql, params);
      }

      // Handle multiple image updates
      if (image_urls !== undefined) {
        // Delete all existing images
        await connection.query(
          `DELETE FROM locality_assets WHERE locality_id = ? AND type = 'image'`,
          [locality_id]
        );

        // Insert new images
        if (image_urls.length > 0) {
          for (const image_url of image_urls) {
            await connection.query(
              `INSERT INTO locality_assets(s3_url, locality_id, type) VALUES (?, ?, 'image')`,
              [image_url, locality_id]
            );
          }
        }
      }

      // Handle video update
      if (video_url !== undefined) {
        // Check if video asset already exists
        const [existingVideo] = await connection.query(
          `SELECT * FROM locality_assets WHERE locality_id = ? AND type = 'video'`,
          [locality_id]
        );

        if (existingVideo.length > 0) {
          // Update existing video
          await connection.query(
            `UPDATE locality_assets SET s3_url = ? WHERE locality_id = ? AND type = 'video'`,
            [video_url, locality_id]
          );
        } else {
          // Insert new video
          await connection.query(
            `INSERT INTO locality_assets(s3_url, locality_id, type) VALUES (?, ?, 'video')`,
            [video_url, locality_id]
          );
        }
      }

      await connection.commit();
      connection.release();

      return {
        success: true,
        data: { locality_id },
      };
    } catch (error) {
      if (connection) {
        await connection.rollback();
        connection.release();
      }
      console.error("Error updating locality:", error);
      return {
        success: false,
        message: "Failed to update locality",
        error: error.message,
      };
    }
  },

  // get all localities (only id + name)
  getLocalityIdNameList: async () => {
    try {
      const sql = `SELECT locality_id, name FROM localities ORDER BY name ASC`;
      const [rows] = await db.query(sql);
      return rows;
    } catch (error) {
      console.error("Error fetching locality id-name list:", error);
      throw error;
    }
  },

  // getLocalitiesByCityId
  // getLocalitiesByCityId: async (city_id) => {
  //   try {
  //     const sql = `SELECT locality_id, name FROM localities WHERE city_id = ? ORDER BY name ASC`;
  //     const [rows] = await db.query(sql, [city_id]);
  //     return rows;
  //   } catch (error) {
  //     console.error("Error fetching localities by city ID:", error);
  //     throw error;
  //   }
  // },

  getLocalitiesByCityId: async (city_id) => {
    try {
      const connection = await db.getConnection();

      const sql = `
      SELECT 
        l.locality_id,
        l.city_id,
        l.name,
        l.zipcode,
        l.description,
        l.features,
        l.category,
        l.min_price,
        l.max_price,
        l.is_active,
        l.created_at,
        a.s3_url,
        a.type
      FROM localities l
      LEFT JOIN locality_assets a ON l.locality_id = a.locality_id
      WHERE l.city_id = ?
      ORDER BY l.created_at DESC
    `;

      const [rows] = await connection.query(sql, [city_id]);
      connection.release();

      if (!rows.length) return [];

      const localityMap = new Map();

      for (const row of rows) {
        if (!localityMap.has(row.locality_id)) {
          localityMap.set(row.locality_id, {
            locality_id: row.locality_id,
            city_id: row.city_id,
            name: row.name,
            zipcode: row.zipcode,
            description: row.description,
            features: JSON.parse(row.features || "[]"),
            category: row.category,
            min_price: row.min_price,
            max_price: row.max_price,
            is_active: row.is_active,
            created_at: row.created_at,
            image_urls: [],
            video_url: null,
          });
        }

        const locality = localityMap.get(row.locality_id);

        if (row.type === "image") {
          locality.image_urls.push(row.s3_url);
        } else if (row.type === "video") {
          locality.video_url = row.s3_url;
        }
      }

      return Array.from(localityMap.values());
    } catch (error) {
      console.error("Error in getLocalitiesByCityId:", error);
      throw error;
    }
  },
};

module.exports = localityModel;
