const db = require("../../config/db");

const cityModel = {
  // createCity: async (data) => {
  //   const {
  //     name,
  //     category,
  //     description,
  //     features,
  //     image_urls,
  //     video_url,
  //     created_by, // newly Added
  //   } = data;

  //   let connection;
  //   try {
  //     connection = await db.getConnection();
  //     await connection.beginTransaction();

  //     //  Insert into cities (now includes created_by)
  //     const citySql = `
  //     INSERT INTO cities (name, category, description, features, created_by)
  //     VALUES (?, ?, ?, ?, ?)
  //   `;
  //     const cityValues = [
  //       name,
  //       category,
  //       description,
  //       JSON.stringify(features || []),
  //       created_by || null, // Allow null if not provided
  //     ];

  //     const [cityResult] = await connection.query(citySql, cityValues);
  //     const cityId = cityResult.insertId;

  //     if (!cityId) throw new Error("City insert failed, no ID returned");

  //     // Insert multiple images
  //     if (image_urls && image_urls.length > 0) {
  //       for (const image_url of image_urls) {
  //         await connection.query(
  //           `INSERT INTO city_assets(s3_url, city_id, type) VALUES (?, ?, 'image')`,
  //           [image_url, cityId]
  //         );
  //       }
  //     }

  //     // Insert video (single)
  //     if (video_url) {
  //       await connection.query(
  //         `INSERT INTO city_assets(s3_url, city_id, type) VALUES (?, ?, 'video')`,
  //         [video_url, cityId]
  //       );
  //     }

  //     await connection.commit();
  //     connection.release();

  //     return {
  //       success: true,
  //       message: "City and assets created successfully",
  //       cityId,
  //     };
  //   } catch (error) {
  //     console.error("Error creating city:", error);

  //     if (connection) {
  //       try {
  //         await connection.rollback();
  //         connection.release();
  //       } catch (rollbackErr) {
  //         console.error("Rollback failed:", rollbackErr);
  //       }
  //     }

  //     return {
  //       success: false,
  //       message: "Failed to create city and assets",
  //       error: error.message,
  //     };
  //   }
  // },

  // getAllCitiesWithAssets: async ({
  //   isActive = null,
  //   dateFrom = null,
  //   dateTo = null,
  //   orderBy = null,
  //   propertyTypes = [],
  //   searchValue,
  //   page = 1,
  //   limit = 10,
  // } = {}) => {
  //   // First get the paginated city IDs
  //   let cityQuery = `
  //   SELECT SQL_CALC_FOUND_ROWS c.city_id
  //   FROM cities c
  //   WHERE 1 = 1
  // `;

  //   const params = [];
  //   const countParams = [];

  //   // Filters
  //   if (isActive !== null) {
  //     cityQuery += ` AND c.is_active = ?`;
  //     params.push(isActive);
  //     countParams.push(isActive);
  //   }

  //   if (dateFrom && dateTo) {
  //     cityQuery += ` AND DATE(c.created_at) BETWEEN ? AND ?`;
  //     params.push(dateFrom, dateTo);
  //     countParams.push(dateFrom, dateTo);
  //   }

  //   if (propertyTypes.length > 0 && !propertyTypes.includes("All")) {
  //     const placeholders = propertyTypes.map(() => "?").join(", ");
  //     cityQuery += ` AND c.category IN (${placeholders})`;
  //     params.push(...propertyTypes);
  //     countParams.push(...propertyTypes);
  //   }

  //   if (searchValue && searchValue.trim() !== "") {
  //     cityQuery += ` AND (c.name LIKE ?)`;
  //     const likeValue = `%${searchValue}%`;
  //     params.push(likeValue);
  //     countParams.push(likeValue);
  //   }

  //   // Ordering
  //   const today = new Date();
  //   const formatDate = (d) => d.toISOString().split("T")[0];
  //   let orderClause = "c.created_at DESC";

  //   if (orderBy === "Newest" || orderBy === "New to Old") {
  //     orderClause = "c.created_at DESC";
  //   } else if (orderBy === "Oldest" || orderBy === "Old to New") {
  //     orderClause = "c.created_at ASC";
  //   } else if (orderBy === "Last 15 Days") {
  //     const from = new Date(today);
  //     from.setDate(today.getDate() - 15);
  //     const fromStr = formatDate(from);
  //     const toStr = formatDate(today);
  //     cityQuery += ` AND DATE(c.created_at) BETWEEN ? AND ?`;
  //     params.push(fromStr, toStr);
  //     countParams.push(fromStr, toStr);
  //   } else if (orderBy === "Last Month") {
  //     const from = new Date(today.getFullYear(), today.getMonth() - 1, 1);
  //     const to = new Date(today.getFullYear(), today.getMonth(), 0);
  //     to.setHours(23, 59, 59, 999); // include full last day
  //     cityQuery += ` AND c.created_at BETWEEN ? AND ?`;
  //     params.push(from, to);
  //     countParams.push(from, to);
  //   } else if (orderBy === "Last Year") {
  //     const from = new Date(today.getFullYear() - 1, 0, 1);
  //     const to = new Date(today.getFullYear() - 1, 11, 31);
  //     cityQuery += ` AND DATE(c.created_at) BETWEEN ? AND ?`;
  //     params.push(formatDate(from), formatDate(to));
  //     countParams.push(formatDate(from), formatDate(to));
  //   }

  //   cityQuery += ` ORDER BY ${orderClause}`;

  //   // Add pagination to city query
  //   const offset = (page - 1) * limit;
  //   cityQuery += ` LIMIT ? OFFSET ?`;
  //   params.push(Number(limit), Number(offset));

  //   try {
  //     const connection = await db.getConnection();

  //     // First get the paginated city IDs
  //     const [cityRows] = await connection.query(cityQuery, params);
  //     const [countResult] = await connection.query(
  //       `SELECT FOUND_ROWS() as total`
  //     );

  //     if (cityRows.length === 0) {
  //       connection.release();
  //       return {
  //         cities: [],
  //         totalItems: 0,
  //         totalPages: 0,
  //         currentPage: page,
  //       };
  //     }

  //     // Get full data for these cities
  //     const cityIds = cityRows.map((row) => row.city_id);
  //     const dataQuery = `
  //     SELECT
  //       c.city_id,
  //       c.name,
  //       c.category,
  //       c.description,
  //       c.features,
  //       c.is_active,
  //       c.created_by,
  //       c.created_at,
  //       a.s3_url,
  //       a.type
  //     FROM cities c
  //     LEFT JOIN city_assets a ON c.city_id = a.city_id
  //     WHERE c.city_id IN (?)
  //     ORDER BY ${orderClause}
  //   `;

  //     const [dataRows] = await connection.query(dataQuery, [cityIds]);
  //     connection.release();

  //     const cityMap = new Map();
  //     for (const row of dataRows) {
  //       if (!cityMap.has(row.city_id)) {
  //         cityMap.set(row.city_id, {
  //           city_id: row.city_id,
  //           name: row.name,
  //           category: row.category,
  //           description: row.description,
  //           features: JSON.parse(row.features || "[]"),
  //           is_active: row.is_active,
  //           created_by: row.created_by,
  //           created_at: row.created_at,
  //           image_urls: [], // Changed to array
  //           video_url: null,
  //         });
  //       }

  //       const city = cityMap.get(row.city_id);
  //       if (row.type === "image") {
  //         city.image_urls.push(row.s3_url); // Push to array instead of single value
  //       }
  //       if (row.type === "video") city.video_url = row.s3_url;
  //     }

  //     const totalItems = countResult[0].total;
  //     const totalPages = Math.ceil(totalItems / limit);

  //     return {
  //       cities: Array.from(cityMap.values()),
  //       totalItems,
  //       totalPages,
  //       currentPage: page,
  //     };
  //   } catch (error) {
  //     console.error("Error fetching cities:", error);
  //     throw error;
  //   }
  // },

  // getAllCitiesWithAssets: async ({
  //   isActive = null,
  //   dateFrom = null,
  //   dateTo = null,
  //   orderBy = null,
  //   propertyTypes = [],
  //   searchValue,
  //   page = 1,
  //   limit = 10,
  //   createdBy = null, // <-- new
  // } = {}) => {
  //   // First get the paginated city IDs
  //   let cityQuery = `
  //   SELECT SQL_CALC_FOUND_ROWS c.city_id
  //   FROM cities c
  //   WHERE 1 = 1
  // `;

  //   const params = [];
  //   const countParams = [];

  //   // Filters
  //   if (isActive !== null) {
  //     cityQuery += ` AND c.is_active = ?`;
  //     params.push(isActive);
  //     countParams.push(isActive);
  //   }

  //   if (dateFrom && dateTo) {
  //     cityQuery += ` AND DATE(c.created_at) BETWEEN ? AND ?`;
  //     params.push(dateFrom, dateTo);
  //     countParams.push(dateFrom, dateTo);
  //   }

  //   if (propertyTypes.length > 0 && !propertyTypes.includes("All")) {
  //     const placeholders = propertyTypes.map(() => "?").join(", ");
  //     cityQuery += ` AND c.category IN (${placeholders})`;
  //     params.push(...propertyTypes);
  //     countParams.push(...propertyTypes);
  //   }

  //   if (searchValue && searchValue.trim() !== "") {
  //     cityQuery += ` AND (c.name LIKE ?)`;
  //     const likeValue = `%${searchValue}%`;
  //     params.push(likeValue);
  //     countParams.push(likeValue);
  //   }

  //   // NEW: filter by created_by if provided
  //   if (createdBy !== null && createdBy !== undefined) {
  //     cityQuery += ` AND c.created_by = ?`;
  //     params.push(createdBy);
  //     countParams.push(createdBy);
  //   }

  //   // Ordering (existing logic)
  //   const today = new Date();
  //   const formatDate = (d) => d.toISOString().split("T")[0];
  //   let orderClause = "c.created_at DESC";

  //   if (orderBy === "Newest" || orderBy === "New to Old") {
  //     orderClause = "c.created_at DESC";
  //   } else if (orderBy === "Oldest" || orderBy === "Old to New") {
  //     orderClause = "c.created_at ASC";
  //   } else if (orderBy === "Last 15 Days") {
  //     const from = new Date(today);
  //     from.setDate(today.getDate() - 15);
  //     const fromStr = formatDate(from);
  //     const toStr = formatDate(today);
  //     cityQuery += ` AND DATE(c.created_at) BETWEEN ? AND ?`;
  //     params.push(fromStr, toStr);
  //     countParams.push(fromStr, toStr);
  //   } else if (orderBy === "Last Month") {
  //     const from = new Date(today.getFullYear(), today.getMonth() - 1, 1);
  //     const to = new Date(today.getFullYear(), today.getMonth(), 0);
  //     to.setHours(23, 59, 59, 999);
  //     cityQuery += ` AND c.created_at BETWEEN ? AND ?`;
  //     params.push(from, to);
  //     countParams.push(from, to);
  //   } else if (orderBy === "Last Year") {
  //     const from = new Date(today.getFullYear() - 1, 0, 1);
  //     const to = new Date(today.getFullYear() - 1, 11, 31);
  //     cityQuery += ` AND DATE(c.created_at) BETWEEN ? AND ?`;
  //     params.push(formatDate(from), formatDate(to));
  //     countParams.push(formatDate(from), formatDate(to));
  //   }

  //   cityQuery += ` ORDER BY ${orderClause}`;

  //   // Add pagination
  //   const offset = (page - 1) * limit;
  //   cityQuery += ` LIMIT ? OFFSET ?`;
  //   params.push(Number(limit), Number(offset));

  //   try {
  //     const connection = await db.getConnection();

  //     const [cityRows] = await connection.query(cityQuery, params);
  //     const [countResult] = await connection.query(
  //       `SELECT FOUND_ROWS() as total`
  //     );

  //     if (cityRows.length === 0) {
  //       connection.release();
  //       return {
  //         cities: [],
  //         totalItems: 0,
  //         totalPages: 0,
  //         currentPage: page,
  //       };
  //     }

  //     const cityIds = cityRows.map((row) => row.city_id);
  //     const dataQuery = `
  //     SELECT
  //       c.city_id,
  //       c.name,
  //       c.category,
  //       c.description,
  //       c.features,
  //       c.is_active,
  //       c.created_by,
  //       c.created_at,
  //       a.s3_url,
  //       a.type
  //     FROM cities c
  //     LEFT JOIN city_assets a ON c.city_id = a.city_id
  //     WHERE c.city_id IN (?)
  //     ORDER BY ${orderClause}
  //   `;

  //     const [dataRows] = await connection.query(dataQuery, [cityIds]);
  //     connection.release();

  //     const cityMap = new Map();
  //     for (const row of dataRows) {
  //       if (!cityMap.has(row.city_id)) {
  //         cityMap.set(row.city_id, {
  //           city_id: row.city_id,
  //           name: row.name,
  //           category: row.category,
  //           description: row.description,
  //           features: JSON.parse(row.features || "[]"),
  //           is_active: row.is_active,
  //           created_by: row.created_by,
  //           created_at: row.created_at,
  //           image_urls: [],
  //           video_url: null,
  //         });
  //       }

  //       const city = cityMap.get(row.city_id);
  //       if (row.type === "image") {
  //         city.image_urls.push(row.s3_url);
  //       }
  //       if (row.type === "video") city.video_url = row.s3_url;
  //     }

  //     const totalItems = countResult[0].total;
  //     const totalPages = Math.ceil(totalItems / limit);

  //     return {
  //       cities: Array.from(cityMap.values()),
  //       totalItems,
  //       totalPages,
  //       currentPage: page,
  //     };
  //   } catch (error) {
  //     console.error("Error fetching cities:", error);
  //     throw error;
  //   }
  // },

  createCity: async (data) => {
    const {
      name,
      category,
      description,
      features,
      image_urls,
      video_url,
      created_by,
    } = data;

    let connection;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      // FIRST: Check if city name already exists
      const checkSql = `SELECT city_id FROM cities WHERE name = ?`;
      const [existingCities] = await connection.query(checkSql, [name]);

      if (existingCities.length > 0) {
        await connection.rollback();
        connection.release();
        return {
          success: false,
          message: "City already exists with this name.",
          exists: true,
        };
      }

      // ✅ If no duplicate found, proceed with insertion
      const citySql = `
      INSERT INTO cities (name, category, description, features, created_by)
      VALUES (?, ?, ?, ?, ?)
    `;
      const cityValues = [
        name,
        category,
        description,
        JSON.stringify(features || []),
        created_by || null,
      ];

      const [cityResult] = await connection.query(citySql, cityValues);
      const cityId = cityResult.insertId;

      if (!cityId) throw new Error("City insert failed, no ID returned");

      // Insert multiple images
      if (image_urls && image_urls.length > 0) {
        for (const image_url of image_urls) {
          await connection.query(
            `INSERT INTO city_assets(s3_url, city_id, type) VALUES (?, ?, 'image')`,
            [image_url, cityId]
          );
        }
      }

      // Insert video (single)
      if (video_url) {
        await connection.query(
          `INSERT INTO city_assets(s3_url, city_id, type) VALUES (?, ?, 'video')`,
          [video_url, cityId]
        );
      }

      await connection.commit();
      connection.release();

      return {
        success: true,
        message: "City and assets created successfully",
        cityId,
      };
    } catch (error) {
      console.error("Error creating city:", error);

      if (connection) {
        try {
          await connection.rollback();
          connection.release();
        } catch (rollbackErr) {
          console.error("Rollback failed:", rollbackErr);
        }
      }

      // Handle MySQL duplicate entry error (1062)
      if (error.code === "ER_DUP_ENTRY" || error.errno === 1062) {
        return {
          success: false,
          message: "City already exists with this name.",
          exists: true,
        };
      }

      return {
        success: false,
        message: "Failed to create city and assets",
        error: error.message,
      };
    }
  },

  getAllCitiesWithAssets: async ({
    isActive = null,
    dateFrom = null,
    dateTo = null,
    orderBy = null,
    propertyTypes = [],
    searchValue,
    page = 1,
    limit = 10,
    createdBy = null, // <-- new
  } = {}) => {
    // First get the paginated city IDs
    let cityQuery = `
    SELECT SQL_CALC_FOUND_ROWS c.city_id
    FROM cities c
    WHERE 1 = 1
  `;

    const params = [];
    const countParams = [];

    // Filters
    if (isActive !== null && isActive !== undefined) {
      cityQuery += ` AND c.is_active = ?`;
      params.push(Number(isActive));
      countParams.push(Number(isActive));
    }

    if (dateFrom && dateTo) {
      cityQuery += ` AND DATE(c.created_at) BETWEEN ? AND ?`;
      params.push(dateFrom, dateTo);
      countParams.push(dateFrom, dateTo);
    }

    if (
      Array.isArray(propertyTypes) &&
      propertyTypes.length > 0 &&
      !propertyTypes.includes("All")
    ) {
      const placeholders = propertyTypes.map(() => "?").join(", ");
      cityQuery += ` AND c.category IN (${placeholders})`;
      params.push(...propertyTypes);
      countParams.push(...propertyTypes);
    }

    if (searchValue && String(searchValue).trim() !== "") {
      cityQuery += ` AND (c.name LIKE ?)`;
      const likeValue = `%${String(searchValue).trim()}%`;
      params.push(likeValue);
      countParams.push(likeValue);
    }

    // NEW: filter by created_by if provided AND not admin (assuming admin id === 1)
    // If you have an isAdmin flag, prefer that over hardcoding `1`.
    if (
      createdBy !== null &&
      createdBy !== undefined &&
      Number(createdBy) !== 1
    ) {
      cityQuery += ` AND c.created_by = ?`;
      params.push(Number(createdBy));
      countParams.push(Number(createdBy));
    }

    // Ordering (existing logic)
    const today = new Date();
    const formatDate = (d) => d.toISOString().split("T")[0];
    let orderClause = "c.created_at DESC";

    if (orderBy === "Newest" || orderBy === "New to Old") {
      orderClause = "c.created_at DESC";
    } else if (orderBy === "Oldest" || orderBy === "Old to New") {
      orderClause = "c.created_at ASC";
    } else if (orderBy === "Last 15 Days") {
      const from = new Date(today);
      from.setDate(today.getDate() - 15);
      const fromStr = formatDate(from);
      const toStr = formatDate(today);
      cityQuery += ` AND DATE(c.created_at) BETWEEN ? AND ?`;
      params.push(fromStr, toStr);
      countParams.push(fromStr, toStr);
    } else if (orderBy === "Last Month") {
      const from = new Date(today.getFullYear(), today.getMonth() - 1, 1);
      const to = new Date(today.getFullYear(), today.getMonth(), 0);
      // use date strings to be safe
      cityQuery += ` AND DATE(c.created_at) BETWEEN ? AND ?`;
      params.push(formatDate(from), formatDate(to));
      countParams.push(formatDate(from), formatDate(to));
    } else if (orderBy === "Last Year") {
      const from = new Date(today.getFullYear() - 1, 0, 1);
      const to = new Date(today.getFullYear() - 1, 11, 31);
      cityQuery += ` AND DATE(c.created_at) BETWEEN ? AND ?`;
      params.push(formatDate(from), formatDate(to));
      countParams.push(formatDate(from), formatDate(to));
    }

    cityQuery += ` ORDER BY ${orderClause}`;

    // Add pagination
    const offset = (Number(page) - 1) * Number(limit);
    cityQuery += ` LIMIT ? OFFSET ?`;
    params.push(Number(limit), Number(offset));

    try {
      const connection = await db.getConnection();

      const [cityRows] = await connection.query(cityQuery, params);
      const [countResult] = await connection.query(
        `SELECT FOUND_ROWS() as total`
      );

      if (cityRows.length === 0) {
        connection.release();
        return {
          cities: [],
          totalItems: 0,
          totalPages: 0,
          currentPage: Number(page),
        };
      }

      const cityIds = cityRows.map((row) => row.city_id);

      const dataQuery = `
      SELECT 
        c.city_id,
        c.name,
        c.category,
        c.description,
        c.features,
        c.is_active,
        c.created_by,
        c.created_at,
        a.s3_url,
        a.type
      FROM cities c
      LEFT JOIN city_assets a ON c.city_id = a.city_id
      WHERE c.city_id IN (?)
      ORDER BY ${orderClause}
    `;

      const [dataRows] = await connection.query(dataQuery, [cityIds]);
      connection.release();

      const cityMap = new Map();
      for (const row of dataRows) {
        if (!cityMap.has(row.city_id)) {
          cityMap.set(row.city_id, {
            city_id: row.city_id,
            name: row.name,
            category: row.category,
            description: row.description,
            features: JSON.parse(row.features || "[]"),
            is_active: row.is_active,
            created_by: row.created_by,
            created_at: row.created_at,
            image_urls: [],
            video_url: null,
          });
        }

        const city = cityMap.get(row.city_id);
        if (row.type === "image") {
          city.image_urls.push(row.s3_url);
        }
        if (row.type === "video") city.video_url = row.s3_url;
      }

      const totalItems = countResult[0].total;
      const totalPages = Math.ceil(totalItems / Number(limit));

      return {
        cities: Array.from(cityMap.values()),
        totalItems,
        totalPages,
        currentPage: Number(page),
      };
    } catch (error) {
      console.error("Error fetching cities:", error);
      throw error;
    }
  },

  getSingleDetailById: async (city_id) => {
    try {
      const sql = ` SELECT 
      c.city_id,
      c.name,
      c.category,
      c.description,
      c.features,
      c.created_by,
      c.created_at,
      a.s3_url,
      a.type
    FROM cities c
    LEFT JOIN city_assets a ON c.city_id = a.city_id
    WHERE c.city_id = ?`;

      const [rows] = await db.query(sql, [city_id]);

      if (rows.length === 0) {
        return null;
      }

      const city = {
        city_id: rows[0].city_id,
        name: rows[0].name,
        category: rows[0].category,
        description: rows[0].description,
        features: JSON.parse(rows[0].features),
        created_by: rows[0].created_by,
        created_at: rows[0].created_at,
        image_urls: [], // Changed to array
        video_url: null,
      };

      for (const row of rows) {
        if (row.type === "image") {
          city.image_urls.push(row.s3_url); // Push to array
        } else if (row.type === "video") {
          city.video_url = row.s3_url;
        }
      }

      return city;
    } catch (error) {
      console.error("Error fetching city detail:", error);
      throw error;
    }
  },

  // Inside cityModel
  toggleCityStatus: async (city_id, is_active) => {
    const sql = `UPDATE cities SET is_active = ? WHERE city_id = ?`;

    try {
      const [result] = await db.query(sql, [is_active, city_id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw new Error("Error toggling city status: " + error.message);
    }
  },

  async deleteCityById(city_id) {
    let connection;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      // First delete from city_assets (child table)
      await connection.query(`DELETE FROM city_assets WHERE city_id = ?`, [
        city_id,
      ]);

      // Then delete from cities (parent table)
      const [result] = await connection.query(
        `DELETE FROM cities WHERE city_id = ?`,
        [city_id]
      );

      await connection.commit();
      connection.release();

      return result.affectedRows > 0;
    } catch (error) {
      if (connection) {
        await connection.rollback();
        connection.release();
      }
      console.error("Error deleting city:", error);
      throw new Error("Failed to delete city");
    }
  },

  // list all city id and name
  listCityNamesAndIds: async () => {
    try {
      const sql = `SELECT city_id, name FROM cities ORDER BY name ASC`;
      const [rows] = await db.query(sql);
      return rows; // array of { city_id, name }
    } catch (error) {
      console.error("Error fetching city name and id list:", error);
      throw new Error("Failed to fetch city names and ids");
    }
  },

  // update city info by city_id
  updateCity: async (data) => {
    const {
      city_id,
      name,
      category,
      description,
      features,
      image_urls,
      video_url,
    } = data;

    let connection;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      // Build the update query dynamically based on provided fields
      let updateFields = [];
      let updateValues = [];

      if (name !== undefined) {
        updateFields.push("name = ?");
        updateValues.push(name);
      }

      if (category !== undefined) {
        updateFields.push("category = ?");
        updateValues.push(category);
      }

      if (description !== undefined) {
        updateFields.push("description = ?");
        updateValues.push(description);
      }

      if (features !== undefined) {
        updateFields.push("features = ?");
        updateValues.push(JSON.stringify(features || []));
      }

      // Only update if there are fields to update
      if (updateFields.length > 0) {
        updateValues.push(city_id);
        const updateSql = `UPDATE cities SET ${updateFields.join(
          ", "
        )} WHERE city_id = ?`;
        await connection.query(updateSql, updateValues);
      }

      // Handle multiple image updates
      if (image_urls !== undefined) {
        // Delete all existing images
        await connection.query(
          `DELETE FROM city_assets WHERE city_id = ? AND type = 'image'`,
          [city_id]
        );

        // Insert new images
        if (image_urls.length > 0) {
          for (const image_url of image_urls) {
            await connection.query(
              `INSERT INTO city_assets(s3_url, city_id, type) VALUES (?, ?, 'image')`,
              [image_url, city_id]
            );
          }
        }
      }

      if (video_url !== undefined) {
        // Check if video asset already exists
        const [existingVideo] = await connection.query(
          `SELECT * FROM city_assets WHERE city_id = ? AND type = 'video'`,
          [city_id]
        );

        if (existingVideo.length > 0) {
          // Update existing video
          await connection.query(
            `UPDATE city_assets SET s3_url = ? WHERE city_id = ? AND type = 'video'`,
            [video_url, city_id]
          );
        } else {
          // Insert new video
          await connection.query(
            `INSERT INTO city_assets(s3_url, city_id, type) VALUES (?, ?, 'video')`,
            [video_url, city_id]
          );
        }
      }

      await connection.commit();
      connection.release();

      return {
        success: true,
        message: "City updated successfully",
        cityId: city_id,
      };
    } catch (error) {
      console.error("Error updating city:", error);

      if (connection) {
        try {
          await connection.rollback();
          connection.release();
        } catch (rollbackErr) {
          console.error("Rollback failed:", rollbackErr);
        }
      }

      return {
        success: false,
        message: error.message,
        error: error.message,
      };
    }
  },

  getTopCities: async () => {
    try {
      const connection = await db.getConnection();

      // First get Tier 1 cities (up to 6)
      const [tier1Cities] = await connection.query(
        `SELECT city_id FROM cities 
       WHERE category = 'Tier 1' AND is_active = 1 
       ORDER BY created_at DESC 
       LIMIT 6`
      );

      let cityIds = tier1Cities.map((row) => row.city_id);

      // If we have less than 6 Tier 1 cities, get Tier 2 cities to complete the count
      if (cityIds.length < 6) {
        const remaining = 6 - cityIds.length;
        const [tier2Cities] = await connection.query(
          `SELECT city_id FROM cities 
         WHERE category = 'Tier 2' AND is_active = 1 
         ORDER BY created_at DESC 
         LIMIT ?`,
          [remaining]
        );

        const tier2CityIds = tier2Cities.map((row) => row.city_id);
        cityIds = [...cityIds, ...tier2CityIds];
      }

      // If no cities found
      if (cityIds.length === 0) {
        connection.release();
        return [];
      }

      // Get full data for these cities
      const dataQuery = `
      SELECT 
        c.city_id,
        c.name,
        c.category,
        c.description,
        c.features,
        c.created_at,
        a.s3_url,
        a.type
      FROM cities c
      LEFT JOIN city_assets a ON c.city_id = a.city_id
      WHERE c.city_id IN (?)
      ORDER BY c.category DESC, c.created_at DESC
    `;

      const [dataRows] = await connection.query(dataQuery, [cityIds]);
      connection.release();

      // Process the data
      const cityMap = new Map();
      for (const row of dataRows) {
        if (!cityMap.has(row.city_id)) {
          cityMap.set(row.city_id, {
            city_id: row.city_id,
            name: row.name,
            category: row.category,
            description: row.description,
            features: JSON.parse(row.features || "[]"),
            created_at: row.created_at,
            image_urls: [],
            video_url: null,
          });
        }

        const city = cityMap.get(row.city_id);
        if (row.type === "image") {
          city.image_urls.push(row.s3_url);
        } else if (row.type === "video") {
          city.video_url = row.s3_url;
        }
      }

      // Return as array, maintaining order (Tier 1 first, then Tier 2)
      return Array.from(cityMap.values());
    } catch (error) {
      console.error("Error fetching top cities:", error);
      throw error;
    }
  },

  // site count by city id
  getSiteCountByCities: async (cityIds = []) => {
    let connection;
    try {
      if (!Array.isArray(cityIds) || cityIds.length === 0) {
        return [];
      }

      connection = await db.getConnection();

      // Fetch all site_ids grouped by city_id
      const [rows] = await connection.query(
        `SELECT l.city_id, s.site_id
       FROM localities l
       INNER JOIN sites s ON s.locality_id = l.locality_id
       WHERE l.city_id IN (?)
       ORDER BY l.city_id`,
        [cityIds]
      );

      connection.release();

      // Group siteIds by city_id
      const grouped = {};
      rows.forEach((row) => {
        if (!grouped[row.city_id]) {
          grouped[row.city_id] = [];
        }
        grouped[row.city_id].push(row.site_id);
      });

      // Convert grouped object into array of {city_id, siteCount, siteIds}
      return cityIds.map((id) => ({
        city_id: id,
        siteCount: grouped[id]?.length || 0,
        siteIds: grouped[id] || [],
      }));
    } catch (error) {
      if (connection) {
        try {
          connection.release();
        } catch (e) {}
      }
      console.error("Error in getSiteCountByCities:", error);
      throw error;
    }
  },
};

module.exports = cityModel;
