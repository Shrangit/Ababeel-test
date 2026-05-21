const db = require("../../config/db");
const siteModel = require("../../sites/models/site.model");

const propertyModel = {
  // createProperty: async (data) => {
  //   const {
  //     site_id = null,
  //     site_name = null,
  //     site_status = null,
  //     name = null,
  //     category = null,
  //     price = null,
  //     square_foot = null,
  //     floors = null,
  //     bathrooms = null,
  //     bedrooms = null,
  //     max_rooms = null,
  //     property_facing = null,
  //     property_address = null,
  //     property_type = null,
  //     additional_features = [],
  //     created_by = null, // new
  //     image_urls = [],
  //     video_url = null,
  //   } = data;

  //   let connection;

  //   try {
  //     connection = await db.getConnection();
  //     await connection.beginTransaction();

  //     const propertySql = `
  //     INSERT INTO properties(
  //       site_id, site_name, site_status, name, category, price,
  //       square_foot, floor, bathrooms, bedrooms, max_rooms, facing,
  //       additional_features, property_type, property_address, created_by
  //     )
  //     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  //   `;

  //     const propertyValues = [
  //       site_id,
  //       site_name,
  //       site_status,
  //       name,
  //       category,
  //       price,
  //       square_foot,
  //       floors,
  //       bathrooms,
  //       bedrooms,
  //       max_rooms,
  //       property_facing,
  //       JSON.stringify(additional_features),
  //       created_by, // new
  //       property_type,
  //       property_address,
  //     ];

  //     const [propertyResult] = await connection.query(
  //       propertySql,
  //       propertyValues
  //     );

  //     const propertyId = propertyResult.insertId;

  //     const assetsToInsert = [];

  //     // if (image_url) {
  //     //   assetsToInsert.push({
  //     //     sql: `INSERT INTO property_assets(s3_url, property_id, property_type, type) VALUES (?, ?, ?, 'image')`,
  //     //     values: [image_url, propertyId, category],
  //     //   });
  //     // }

  //     // Handle multiple images
  //     if (image_urls && image_urls.length > 0) {
  //       for (const image_url of image_urls) {
  //         await connection.query(
  //           `INSERT INTO property_assets(s3_url, property_id, property_type, type) VALUES (?, ?, ?, 'image')`,
  //           [image_url, propertyId, category]
  //         );
  //       }
  //     }

  //     if (video_url) {
  //       assetsToInsert.push({
  //         sql: `INSERT INTO property_assets(s3_url, property_id, property_type, type) VALUES (?, ?, ?, 'video')`,
  //         values: [video_url, propertyId, category],
  //       });
  //     }

  //     for (const asset of assetsToInsert) {
  //       await connection.query(asset.sql, asset.values);
  //     }

  //     await connection.commit();
  //     connection.release();

  //     return {
  //       success: true,
  //       message: "Property and assets created successfully",
  //       propertyId,
  //     };
  //   } catch (error) {
  //     if (connection) {
  //       await connection.rollback();
  //       connection.release();
  //     }
  //     console.error("Error creating property:", error);
  //     return {
  //       success: false,
  //       message: "Failed to create property and assets",
  //       error: error.message,
  //     };
  //   }
  // },

  createProperty: async (data) => {
    let {
      site_id = null,
      site_name = null,
      site_status = null,
      name = null,
      category = null,
      price = null,
      square_foot = null,
      floors = null,
      bathrooms = null,
      bedrooms = null,
      max_rooms = null,
      property_facing = null,
      property_address = null,
      property_type = null,
      additional_features = [],
      created_by = null,
      image_urls = [],
      video_url = null,
    } = data;

    let connection;

    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      console.log('category', category);
      if(category === 'Commercial Shop'){
        category = 'Constructed Shop';
        console.log(category)
      }

      const propertySql = `
      INSERT INTO properties(
        site_id, site_name, site_status, name, category, price,
        square_foot, floor, bathrooms, bedrooms, max_rooms, facing,
        additional_features, property_type, property_address, created_by
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

      // CORRECTED ORDER - matches the SQL column order
      const propertyValues = [
        site_id,
        site_name,
        site_status,
        name,
        category,
        price,
        square_foot,
        floors,
        bathrooms,
        bedrooms,
        max_rooms,
        property_facing,
        JSON.stringify(additional_features),
        property_type, // This should be at position 13
        property_address, // This should be at position 14
        created_by, // This should be at position 15
      ];

      const [propertyResult] = await connection.query(
        propertySql,
        propertyValues
      );

      const propertyId = propertyResult.insertId;

      // Handle multiple images
      if (image_urls && image_urls.length > 0) {
        for (const image_url of image_urls) {
          await connection.query(
            `INSERT INTO property_assets(s3_url, property_id, property_type, type) VALUES (?, ?, ?, 'image')`,
            [image_url, propertyId, category]
          );
        }
      }

      if (video_url) {
        await connection.query(
          `INSERT INTO property_assets(s3_url, property_id, property_type, type) VALUES (?, ?, ?, 'video')`,
          [video_url, propertyId, category]
        );
      }

      await connection.commit();
      connection.release();

      return {
        success: true,
        message: "Property and assets created successfully",
        propertyId,
      };
    } catch (error) {
      if (connection) {
        await connection.rollback();
        connection.release();
      }
      console.error("Error creating property:", error);
      return {
        success: false,
        message: "Failed to create property and assets",
        error: error.message,
      };
    }
  },

  // inside propertyController
  // add this method to propertyModel
  // getAllProperties: async (page = 1, limit = 10, filters = {}) => {
  //   let connection;
  //   try {
  //     page = Number(page) || 1;
  //     limit = Number(limit) || 10;
  //     const offset = (page - 1) * limit;

  //     console.log("model.getAllProperties called with", {
  //       page,
  //       limit,
  //       filters,
  //     });

  //     connection = await db.getConnection();

  //     const whereClauses = [];
  //     const values = [];

  //     // searchValue => name or address match
  //     if (filters.searchValue) {
  //       whereClauses.push("(p.name LIKE ? OR p.property_address LIKE ?)");
  //       const sv = `%${filters.searchValue}%`;
  //       values.push(sv, sv);
  //     }

  //     // propertyTypes => IN (...)
  //     if (
  //       filters.propertyTypes &&
  //       Array.isArray(filters.propertyTypes) &&
  //       filters.propertyTypes.length
  //     ) {
  //       const placeholders = filters.propertyTypes.map(() => "?").join(",");
  //       whereClauses.push(`p.category IN (${placeholders})`); // use p.property_type or p.category depending on your column
  //       values.push(...filters.propertyTypes);
  //     }

  //     // dateFrom/dateTo filter
  //     if (filters.dateFrom) {
  //       whereClauses.push("p.created_at >= ?");
  //       values.push(filters.dateFrom);
  //     }
  //     if (filters.dateTo) {
  //       whereClauses.push("p.created_at <= ?");
  //       values.push(filters.dateTo);
  //     }

  //     // cityId -> find sites for city -> filter by site_id
  //     if (filters.cityId) {
  //       // this subquery assumes sites table has locality_id and localities has city_id as in your other model methods
  //       whereClauses.push(`p.site_id IN (
  //       SELECT s.site_id FROM sites s
  //       WHERE s.locality_id IN (
  //         SELECT l.locality_id FROM localities l WHERE l.city_id = ?
  //       )
  //     )`);
  //       values.push(filters.cityId);
  //     }

  //     // sortBy handling
  //     let orderBy = "ORDER BY p.created_at DESC";
  //     if (filters.sortBy === "oldest") orderBy = "ORDER BY p.created_at ASC";
  //     else if (filters.sortBy === "last15days") {
  //       whereClauses.push("p.created_at >= DATE_SUB(NOW(), INTERVAL 15 DAY)");
  //     } else if (filters.sortBy === "lastmonth") {
  //       whereClauses.push("p.created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)");
  //     } else if (filters.sortBy === "lastyear") {
  //       whereClauses.push("p.created_at >= DATE_SUB(NOW(), INTERVAL 365 DAY)");
  //     }

  //     const whereSql = whereClauses.length
  //       ? `WHERE ${whereClauses.join(" AND ")}`
  //       : "";

  //     // TOTAL COUNT
  //     const countSql = `SELECT COUNT(*) AS total FROM properties p ${whereSql}`;
  //     const [countRows] = await connection.query(countSql, values);
  //     const totalItems =
  //       countRows && countRows[0] ? Number(countRows[0].total) : 0;
  //     const totalPages = Math.max(Math.ceil(totalItems / limit), 1);

  //     // DATA QUERY (select required columns; adapt column names if needed)
  //     const dataSql = `
  //     SELECT
  //       p.property_id,
  //       p.site_id,
  //       p.site_name,
  //       p.site_status,
  //       p.name,
  //       p.category,
  //       p.property_type,
  //       p.price,
  //       p.square_foot,
  //       p.floor,
  //       p.bathrooms,
  //       p.bedrooms,
  //       p.max_rooms,
  //       p.facing,
  //       p.is_approved,
  //       p.sale_status,
  //       p.additional_features,
  //       p.property_address,
  //       p.created_at
  //     FROM properties p
  //     ${whereSql}
  //     ${orderBy}
  //     LIMIT ? OFFSET ?
  //   `;

  //     const dataValues = [...values, limit, offset];
  //     const [propertyRows] = await connection.query(dataSql, dataValues);

  //     // Fetch assets for listed properties (if any) and attach image_urls & video_url
  //     const propertyIds = propertyRows.map((r) => r.property_id);
  //     let assetsMap = {};
  //     if (propertyIds.length > 0) {
  //       const [assetRows] = await connection.query(
  //         `SELECT property_id, s3_url, type FROM property_assets WHERE property_id IN (?)`,
  //         [propertyIds]
  //       );

  //       assetsMap = propertyIds.reduce((acc, id) => {
  //         acc[id] = { images: [], video: null };
  //         return acc;
  //       }, {});

  //       for (const a of assetRows) {
  //         if (!assetsMap[a.property_id])
  //           assetsMap[a.property_id] = { images: [], video: null };
  //         if (a.type === "image")
  //           assetsMap[a.property_id].images.push(a.s3_url);
  //         else if (a.type === "video")
  //           assetsMap[a.property_id].video = a.s3_url;
  //       }
  //     }

  //     // map additional_features JSON and assets
  //     const properties = propertyRows.map((p) => ({
  //       ...p,
  //       additional_features: (() => {
  //         try {
  //           return JSON.parse(p.additional_features || "[]");
  //         } catch (e) {
  //           return [];
  //         }
  //       })(),
  //       image_urls:
  //         (assetsMap[p.property_id] && assetsMap[p.property_id].images) || [],
  //       video_url:
  //         (assetsMap[p.property_id] && assetsMap[p.property_id].video) || null,
  //     }));

  //     connection.release();

  //     return { success: true, properties, totalItems, totalPages };
  //   } catch (error) {
  //     if (connection) {
  //       try {
  //         await connection.release();
  //       } catch (e) {}
  //     }
  //     console.error("Error in propertyModel.getAllProperties:", error);
  //     return {
  //       success: false,
  //       message: error.message || "Failed to fetch properties",
  //       properties: [],
  //       totalItems: 0,
  //       totalPages: 0,
  //     };
  //   }
  // },

  // paste/replace this method inside propertyModel (remove any older getAllProperties)
  // getAllProperties: async (page = 1, limit = 10, filters = {}) => {
  //   let connection;
  //   const offset = (page - 1) * limit;

  //   try {
  //     connection = await db.getConnection();

  //     // -------------------------
  //     // BUILD WHERE CONDITIONS
  //     // -------------------------
  //     let whereClauses = [];
  //     let values = [];

  //     // 1. Search Filter
  //     if (filters.searchValue) {
  //       whereClauses.push(
  //         `(p.name LIKE ? OR p.category LIKE ? OR p.property_type LIKE ?)`
  //       );
  //       const searchTerm = `%${filters.searchValue}%`;
  //       values.push(searchTerm, searchTerm, searchTerm);
  //     }

  //     // 2. SortBy -> last 15 days, month, year
  //     if (filters.sortBy === "last15days") {
  //       whereClauses.push(`p.created_at >= DATE_SUB(NOW(), INTERVAL 15 DAY)`);
  //     } else if (filters.sortBy === "lastmonth") {
  //       whereClauses.push(`p.created_at >= DATE_SUB(NOW(), INTERVAL 1 MONTH)`);
  //     } else if (filters.sortBy === "lastyear") {
  //       whereClauses.push(`p.created_at >= DATE_SUB(NOW(), INTERVAL 1 YEAR)`);
  //     }

  //     // 3. Property Type (multiple checkboxes)
  //     if (filters.propertyTypes && filters.propertyTypes.length > 0) {
  //       const placeholders = filters.propertyTypes.map(() => "?").join(", ");
  //       whereClauses.push(`p.category IN (${placeholders})`);
  //       values.push(...filters.propertyTypes);
  //     }

  //     // 4. Date range (from - to)
  //     if (filters.dateFrom && filters.dateTo) {
  //       whereClauses.push(`DATE(p.created_at) BETWEEN ? AND ?`);
  //       values.push(filters.dateFrom, filters.dateTo);
  //     } else if (filters.dateFrom) {
  //       whereClauses.push(`DATE(p.created_at) >= ?`);
  //       values.push(filters.dateFrom);
  //     } else if (filters.dateTo) {
  //       whereClauses.push(`DATE(p.created_at) <= ?`);
  //       values.push(filters.dateTo);
  //     }

  //     // Final WHERE
  //     const whereSQL =
  //       whereClauses.length > 0 ? `WHERE ${whereClauses.join(" AND ")}` : "";

  //     // -------------------------
  //     // COUNT QUERY
  //     // -------------------------
  //     const [countRows] = await connection.query(
  //       `
  //       SELECT COUNT(*) AS total
  //       FROM properties p
  //       LEFT JOIN sites s ON p.site_id = s.site_id
  //       ${whereSQL}
  //     `,
  //       values
  //     );
  //     const totalItems = countRows[0].total;
  //     const totalPages = Math.ceil(totalItems / limit);

  //     // -------------------------
  //     // DATA QUERY
  //     // -------------------------
  //     let orderBySQL = "ORDER BY p.created_at DESC"; // default newest
  //     if (filters.sortBy === "newest") {
  //       orderBySQL = "ORDER BY p.created_at DESC";
  //     }

  //     const [properties] = await connection.query(
  //       `
  //       SELECT
  //         p.property_id,
  //         p.site_id,
  //         s.name AS site_name,
  //         s.status AS site_status,
  //         p.name,
  //         p.category,
  //         p.property_type,
  //         p.price,
  //         p.square_foot,
  //         p.floor,
  //         p.bathrooms,
  //         p.bedrooms,
  //         p.max_rooms,
  //         p.facing,
  //         p.is_approved,
  //         p.additional_features,
  //         p.sale_status,
  //         p.created_at,
  //       FROM properties p
  //       LEFT JOIN sites s ON p.site_id = s.site_id
  //       ${whereSQL}
  //       ${orderBySQL}
  //       LIMIT ? OFFSET ?
  //     `,
  //       [...values, limit, offset]
  //     );

  //     // -------------------------
  //     // GET ASSETS
  //     // -------------------------
  //     const propertyIds = properties.map((p) => p.property_id);
  //     let assets = [];
  //     if (propertyIds.length > 0) {
  //       const [assetRows] = await connection.query(
  //         `
  //         SELECT s3_url, property_id, type
  //         FROM property_assets
  //         WHERE property_id IN (?)
  //       `,
  //         [propertyIds]
  //       );
  //       assets = assetRows;
  //     }

  //     // const propertyList = properties.map((prop) => {
  //     //   const imageAsset = assets.find(
  //     //     (a) => a.property_id === prop.property_id && a.type === "image"
  //     //   );
  //     //   const videoAsset = assets.find(
  //     //     (a) => a.property_id === prop.property_id && a.type === "video"
  //     //   );

  //     //   return {
  //     //     ...prop,
  //     //     additional_features: JSON.parse(prop.additional_features || "[]"),
  //     //     image_url: imageAsset?.s3_url || null,
  //     //     video_url: videoAsset?.s3_url || null,
  //     //   };
  //     // });
  //     const propertyList = properties.map((prop) => {
  //       const imageAssets = assets.filter(
  //         (a) => a.property_id === prop.property_id && a.type === "image"
  //       );
  //       const videoAsset = assets.find(
  //         (a) => a.property_id === prop.property_id && a.type === "video"
  //       );

  //       return {
  //         ...prop,
  //         additional_features: JSON.parse(prop.additional_features || "[]"),
  //         image_urls: imageAssets.map((asset) => asset.s3_url), // Changed to array
  //         video_url: videoAsset?.s3_url || null,
  //       };
  //     });

  //     connection.release();

  //     return {
  //       success: true,
  //       properties: propertyList,
  //       totalItems,
  //       totalPages,
  //     };
  //   } catch (error) {
  //     if (connection) connection.release();
  //     console.error("Error fetching properties:", error);
  //     return {
  //       success: false,
  //       message: "Failed to fetch properties",
  //       error: error.message,
  //     };
  //   }
  // },

  getAllProperties: async (page = 1, limit = 100000000, filters = {}) => {
    let connection;
    const offset = (page - 1) * limit;

    try {
      connection = await db.getConnection();

      // -------------------------
      // BUILD WHERE CONDITIONS
      // -------------------------
      let whereClauses = [];
      let values = [];

      // 1. Search Filter
      if (filters.searchValue) {
        whereClauses.push(
          `(p.name LIKE ? OR p.category LIKE ? OR p.property_type LIKE ?)`
        );
        const searchTerm = `%${filters.searchValue}%`;
        values.push(searchTerm, searchTerm, searchTerm);
      }

      // 2. SortBy -> last 15 days, month, year
      if (filters.sortBy === "last15days") {
        whereClauses.push(`p.created_at >= DATE_SUB(NOW(), INTERVAL 15 DAY)`);
      } else if (filters.sortBy === "lastmonth") {
        whereClauses.push(`p.created_at >= DATE_SUB(NOW(), INTERVAL 1 MONTH)`);
      } else if (filters.sortBy === "lastyear") {
        whereClauses.push(`p.created_at >= DATE_SUB(NOW(), INTERVAL 1 YEAR)`);
      }

      // 3. Property Type (multiple checkboxes)
      if (filters.propertyTypes && filters.propertyTypes.length > 0) {
        const placeholders = filters.propertyTypes.map(() => "?").join(", ");
        whereClauses.push(`p.category IN (${placeholders})`);
        values.push(...filters.propertyTypes);
      }

      // 4. Date range (from - to)
      if (filters.dateFrom && filters.dateTo) {
        whereClauses.push(`DATE(p.created_at) BETWEEN ? AND ?`);
        values.push(filters.dateFrom, filters.dateTo);
      } else if (filters.dateFrom) {
        whereClauses.push(`DATE(p.created_at) >= ?`);
        values.push(filters.dateFrom);
      } else if (filters.dateTo) {
        whereClauses.push(`DATE(p.created_at) <= ?`);
        values.push(filters.dateTo);
      }

      // Final WHERE clause
      const whereSQL =
        whereClauses.length > 0 ? `WHERE ${whereClauses.join(" AND ")}` : "";

      // -------------------------
      // COUNT QUERY
      // -------------------------
      const [countRows] = await connection.query(
        `
      SELECT COUNT(*) AS total
      FROM properties p
      LEFT JOIN sites s ON p.site_id = s.site_id
      ${whereSQL}
    `,
        values
      );
      const totalItems = countRows[0].total;
      const totalPages = Math.ceil(totalItems / limit);

      // -------------------------
      // DATA QUERY (includes created_by)
      // -------------------------
      let orderBySQL = "ORDER BY p.created_at DESC"; // default newest
      if (filters.sortBy === "newest") {
        orderBySQL = "ORDER BY p.created_at DESC";
      }

      const [properties] = await connection.query(
        `
      SELECT 
        p.property_id,
        p.site_id,
        s.name AS site_name,
        s.status AS site_status,
        p.name,
        p.category,
        p.property_type,
        p.price,
        p.square_foot,
        p.floor,
        p.bathrooms,
        p.bedrooms,
        p.max_rooms,
        p.facing,
        p.is_approved,
        p.additional_features,
        p.sale_status,
        p.created_at,
        p.created_by          -- ✅ Added here
      FROM properties p
      LEFT JOIN sites s ON p.site_id = s.site_id
      ${whereSQL}
      ${orderBySQL}
      LIMIT ? OFFSET ?
    `,
        [...values, limit, offset]
      );

      console.log(
        "MODEL DEBUG: raw properties sample =>",
        properties.slice(0, 2)
      );

      // -------------------------
      // GET ASSETS
      // -------------------------
      const propertyIds = properties.map((p) => p.property_id);
      let assets = [];
      if (propertyIds.length > 0) {
        const [assetRows] = await connection.query(
          `
        SELECT s3_url, property_id, type
        FROM property_assets
        WHERE property_id IN (?)
      `,
          [propertyIds]
        );
        assets = assetRows;
      }

      // -------------------------
      // MAP PROPERTIES
      // -------------------------
      const propertyList = properties.map((prop) => {
        const imageAssets = assets.filter(
          (a) => a.property_id === prop.property_id && a.type === "image"
        );
        const videoAsset = assets.find(
          (a) => a.property_id === prop.property_id && a.type === "video"
        );

        return {
          property_id: prop.property_id,
          site_id: prop.site_id,
          site_name: prop.site_name,
          site_status: prop.site_status,
          name: prop.name,
          category: prop.category,
          property_type: prop.property_type,
          price: prop.price,
          square_foot: prop.square_foot,
          floor: prop.floor,
          bathrooms: prop.bathrooms,
          bedrooms: prop.bedrooms,
          max_rooms: prop.max_rooms,
          facing: prop.facing,
          is_approved: prop.is_approved,
          sale_status: prop.sale_status,
          additional_features: (() => {
            try {
              return JSON.parse(prop.additional_features || "[]");
            } catch (e) {
              return [];
            }
          })(),
          created_at: prop.created_at,
          created_by: prop.created_by ?? null, // ✅ explicitly return created_by
          image_urls: imageAssets.map((asset) => asset.s3_url),
          video_url: videoAsset?.s3_url || null,
        };
      });

      connection.release();

      return {
        success: true,
        properties: propertyList,
        totalItems,
        totalPages,
      };
    } catch (error) {
      if (connection) connection.release();
      console.error("Error fetching properties:", error);
      return {
        success: false,
        message: "Failed to fetch properties",
        error: error.message,
      };
    }
  },

  deleteProperty: async (propertyId) => {
    let connection;

    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      // First, delete assets
      await connection.query(
        `DELETE FROM property_assets WHERE property_id = ?`,
        [propertyId]
      );

      // Then, delete property
      const [result] = await connection.query(
        `DELETE FROM properties WHERE property_id = ?`,
        [propertyId]
      );

      await connection.commit();
      connection.release();

      if (result.affectedRows === 0) {
        return {
          success: false,
          message: "No property found with the given ID",
        };
      }

      return {
        success: true,
        message: "Property and related assets deleted successfully",
      };
    } catch (error) {
      if (connection) {
        await connection.rollback();
        connection.release();
      }
      console.error("Error deleting property:", error);
      return {
        success: false,
        message: "Failed to delete property",
        error: error.message,
      };
    }
  },

  getPropertyById: async (propertyId) => {
    let connection;
    try {
      connection = await db.getConnection();

      // First get property itself
      const [propertyRows] = await connection.query(
        `
      SELECT 
        p.property_id,
        p.site_id,
        p.name,
        p.category,
        p.property_type,
        p.price,
        p.square_foot,
        p.floor,
        p.bathrooms,
        p.bedrooms,
        p.max_rooms,
        p.facing,
        p.additional_features,
        p.property_address,
        p.created_at
      FROM properties p
      WHERE p.property_id = ?
      `,
        [propertyId]
      );

      if (propertyRows.length === 0) {
        connection.release();
        return { success: false, message: "Property not found" };
      }

      const property = propertyRows[0];

      // Get property assets
      const [assets] = await connection.query(
        `SELECT s3_url, type FROM property_assets WHERE property_id = ?`,
        [propertyId]
      );

      const images = assets.filter((a) => a.type === "image");
      const video = assets.find((a) => a.type === "video");

      // Call siteModel to fetch site details (with assets + team members)
      const siteDetail = await siteModel.getSingleSiteDetailById(
        property.site_id
      );

      const fullProperty = {
        ...property,
        additional_features: JSON.parse(property.additional_features || "[]"),
        image_urls: images.map((img) => img.s3_url),
        video_url: video?.s3_url || null,
        site_detail: siteDetail || null, // ✅ Embed site detail here
      };

      connection.release();

      return { success: true, data: fullProperty };
    } catch (error) {
      if (connection) connection.release();
      console.error("Error fetching property by ID:", error);
      return {
        success: false,
        message: "Failed to fetch property",
        error: error.message,
      };
    }
  },

  updateApprovalStatus: async (propertyId, isApproved) => {
    let connection;

    try {
      connection = await db.getConnection();

      const [result] = await connection.query(
        `UPDATE properties SET is_approved = ? WHERE property_id = ?`,
        [isApproved, propertyId]
      );

      connection.release();

      if (result.affectedRows === 0) {
        return {
          success: false,
          message: "Property not found",
        };
      }

      return {
        success: true,
        data: {
          property_id: propertyId,
          is_approved: isApproved,
        },
      };
    } catch (error) {
      if (connection) connection.release();
      console.error("Error updating approval status:", error);
      return {
        success: false,
        message: "Failed to update approval status",
        error: error.message,
      };
    }
  },

  updateSaleStatus: async (propertyId, saleStatus) => {
    let connection;

    try {
      connection = await db.getConnection();

      const [result] = await connection.query(
        `UPDATE properties SET sale_status = ? WHERE property_id = ?`,
        [saleStatus, propertyId]
      );

      connection.release();

      if (result.affectedRows === 0) {
        return {
          success: false,
          message: "Property not found",
        };
      }

      return {
        success: true,
        data: {
          property_id: propertyId,
          sale_status: saleStatus,
        },
      };
    } catch (error) {
      if (connection) connection.release();
      console.error("Error updating sale status:", error);
      return {
        success: false,
        message: "Failed to update sale status",
        error: error.message,
      };
    }
  },

  // related property
  getRelatedProperties: async (propertyId) => {
    let connection;
    try {
      connection = await db.getConnection();

      // Step 1: Get site_id of the given property
      const [propertyRows] = await connection.query(
        `SELECT site_id FROM properties WHERE property_id = ?`,
        [propertyId]
      );

      if (propertyRows.length === 0) {
        connection.release();
        return { success: false, message: "Property not found" };
      }

      const siteId = propertyRows[0].site_id;

      // Step 2: Get ALL properties with this site_id
      const [relatedProperties] = await connection.query(
        `
      SELECT 
        p.property_id,
        p.site_id,
        p.name,
        p.category,
        p.property_type,
        p.price,
        p.square_foot,
        p.floor,
        p.bathrooms,
        p.site_status,
        p.bedrooms,
        p.max_rooms,
        p.facing,
        p.is_approved,
        p.sale_status,
        p.additional_features,
        p.property_address,
        p.created_at
      FROM properties p
      WHERE p.site_id = ?
      ORDER BY p.created_at DESC
      `,
        [siteId]
      );

      // Step 3: Fetch assets for these properties
      const relatedIds = relatedProperties.map((p) => p.property_id);
      let assets = [];
      if (relatedIds.length > 0) {
        const [assetRows] = await connection.query(
          `SELECT s3_url, property_id, type FROM property_assets WHERE property_id IN (?)`,
          [relatedIds]
        );
        assets = assetRows;
      }

      const propertyList = relatedProperties.map((prop) => {
        const imageAssets = assets.filter(
          (a) => a.property_id === prop.property_id && a.type === "image"
        );
        const videoAsset = assets.find(
          (a) => a.property_id === prop.property_id && a.type === "video"
        );

        return {
          ...prop,
          additional_features: JSON.parse(prop.additional_features || "[]"),
          image_urls: imageAssets.map((asset) => asset.s3_url),
          video_url: videoAsset?.s3_url || null,
        };
      });

      connection.release();

      return { success: true, data: propertyList };
    } catch (error) {
      if (connection) connection.release();
      console.error("Error fetching related properties:", error);
      return {
        success: false,
        message: "Failed to fetch related properties",
        error: error.message,
      };
    }
  },

  // Add this to your propertyModel
  getPropertyCategoryCountsBySite: async (siteId) => {
    let connection;

    try {
      connection = await db.getConnection();

      // First, verify the site exists
      const [siteRows] = await connection.query(
        `SELECT site_id FROM sites WHERE site_id = ?`,
        [siteId]
      );

      if (siteRows.length === 0) {
        connection.release();
        return { success: false, message: "Site not found" };
      }

      // Define all possible categories
      const allCategories = [
        "Commercial Shop",
        "Constructed House",
        "Flat",
        "Plot",
      ];

      // Create placeholders for the categories
      const placeholders = allCategories.map(() => "?").join(", ");

      // Query to get counts for each category for the given site
      const [categoryCounts] = await connection.query(
        `SELECT 
        category as type,
        COUNT(*) as count
      FROM properties 
      WHERE site_id = ? 
      AND category IN (${placeholders})
      AND is_approved = 1
      GROUP BY category`,
        [siteId, ...allCategories]
      );

      // Convert the result to a map for easy lookup
      const countsMap = {};
      categoryCounts.forEach((item) => {
        countsMap[item.type] = item.count;
      });

      // Create the final result with all categories, including those with zero count
      const result = allCategories.map((category) => ({
        type: category,
        count: countsMap[category] || 0,
      }));

      connection.release();

      return {
        success: true,
        data: result,
      };
    } catch (error) {
      if (connection) connection.release();
      console.error("Error fetching property category counts:", error);
      return {
        success: false,
        message: "Failed to fetch property category counts",
        error: error.message,
      };
    }
  },

  // get properties by site id
  getPropertiesBySiteId: async (siteId) => {
    let connection;

    try {
      connection = await db.getConnection();

      // First, verify the site exists
      const [siteRows] = await connection.query(
        `SELECT site_id, name FROM sites WHERE site_id = ?`,
        [siteId]
      );

      if (siteRows.length === 0) {
        connection.release();
        return { success: false, message: "Site not found" };
      }

      const site = siteRows[0];

      // Get all properties for this site
      const [properties] = await connection.query(
        `
      SELECT 
        p.property_id,
        p.site_id,
        p.site_name,
        p.site_status,
        p.name,
        p.category,
        p.property_type,
        p.price,
        p.square_foot,
        p.floor,
        p.bathrooms,
        p.bedrooms,
        p.max_rooms,
        p.facing,
        p.is_approved,
        p.sale_status,
        p.additional_features,
        p.property_address,
        p.created_at
      FROM properties p
      WHERE p.site_id = ?
      ORDER BY p.created_at DESC
      `,
        [siteId]
      );

      // Get assets for these properties
      const propertyIds = properties.map((p) => p.property_id);
      let assets = [];

      if (propertyIds.length > 0) {
        const [assetRows] = await connection.query(
          `SELECT s3_url, property_id, type FROM property_assets WHERE property_id IN (?)`,
          [propertyIds]
        );
        assets = assetRows;
      }

      // Combine properties with their assets
      const propertyList = properties.map((prop) => {
        const imageAssets = assets.filter(
          (a) => a.property_id === prop.property_id && a.type === "image"
        );
        const videoAsset = assets.find(
          (a) => a.property_id === prop.property_id && a.type === "video"
        );

        return {
          ...prop,
          additional_features: JSON.parse(prop.additional_features || "[]"),
          image_urls: imageAssets.map((asset) => asset.s3_url),
          video_url: videoAsset?.s3_url || null,
          site_info: {
            site_id: site.site_id,
            site_name: site.name,
          },
        };
      });

      connection.release();

      return {
        success: true,
        data: {
          properties: propertyList,
          site_info: {
            site_id: site.site_id,
            site_name: site.name,
            total_properties: properties.length,
          },
        },
      };
    } catch (error) {
      if (connection) connection.release();
      console.error("Error fetching properties by site ID:", error);
      return {
        success: false,
        message: "Failed to fetch properties by site ID",
        error: error.message,
      };
    }
  },

  // Add this to your propertyModel
  getPropertyDetailsBySiteId: async (siteId) => {
    let connection;

    try {
      connection = await db.getConnection();

      // First, verify the site exists
      const [siteRows] = await connection.query(
        `SELECT site_id, name FROM sites WHERE site_id = ?`,
        [siteId]
      );

      if (siteRows.length === 0) {
        connection.release();
        return { success: false, message: "Site not found" };
      }

      const site = siteRows[0];

      // Get all properties for this site with complete details
      const [properties] = await connection.query(
        `
      SELECT 
        p.property_id,
        p.site_id,
        p.site_name,
        p.site_status,
        p.name,
        p.category,
        p.property_type,
        p.price,
        p.square_foot,
        p.floor,
        p.bathrooms,
        p.bedrooms,
        p.max_rooms,
        p.facing,
        p.is_approved,
        p.sale_status,
        p.additional_features,
        p.property_address,
        p.property_type,
        p.created_at
      FROM properties p
      WHERE p.site_id = ?
      ORDER BY p.created_at DESC
      `,
        [siteId]
      );

      // Get assets for these properties
      const propertyIds = properties.map((p) => p.property_id);
      let assets = [];

      if (propertyIds.length > 0) {
        const [assetRows] = await connection.query(
          `SELECT s3_url, property_id, type FROM property_assets WHERE property_id IN (?)`,
          [propertyIds]
        );
        assets = assetRows;
      }

      // Combine properties with their assets
      const propertyDetails = properties.map((prop) => {
        const imageAssets = assets.filter(
          (a) => a.property_id === prop.property_id && a.type === "image"
        );
        const videoAsset = assets.find(
          (a) => a.property_id === prop.property_id && a.type === "video"
        );

        return {
          property_id: prop.property_id,
          site_id: prop.site_id,
          site_name: prop.site_name,
          site_status: prop.site_status,
          name: prop.name,
          category: prop.category,
          property_type: prop.property_type,
          price: prop.price,
          square_foot: prop.square_foot,
          floor: prop.floor,
          bathrooms: prop.bathrooms,
          bedrooms: prop.bedrooms,
          max_rooms: prop.max_rooms,
          facing: prop.facing,
          is_approved: prop.is_approved,
          sale_status: prop.sale_status,
          additional_features: JSON.parse(prop.additional_features || "[]"),
          property_address: prop.property_address,
          created_at: prop.created_at,
          image_urls: imageAssets.map((asset) => asset.s3_url),
          video_url: videoAsset?.s3_url || null,
        };
      });

      connection.release();

      return {
        success: true,
        data: {
          site_info: {
            site_id: site.site_id,
            site_name: site.name,
            total_properties: properties.length,
          },
          properties: propertyDetails,
        },
      };
    } catch (error) {
      if (connection) connection.release();
      console.error("Error fetching property details by site ID:", error);
      return {
        success: false,
        message: "Failed to fetch property details by site ID",
        error: error.message,
      };
    }
  },

  // Add this method inside propertyModel
  getPropertiesByCityId: async (cityId) => {
    let connection;
    try {
      connection = await db.getConnection();

      // 1) Get localities for the city
      const [localityRows] = await connection.query(
        `SELECT locality_id FROM localities WHERE city_id = ?`,
        [cityId]
      );
      const localityIds = localityRows.map((r) => r.locality_id);

      if (localityIds.length === 0) {
        connection.release();
        return {
          success: true,
          data: {
            properties: [],
            site_info: {
              total_sites: 0,
              total_properties: 0,
            },
          },
        };
      }

      // 2) Get sites for those localities
      const [siteRows] = await connection.query(
        `SELECT site_id, name FROM sites WHERE locality_id IN (?)`,
        [localityIds]
      );
      const siteIds = siteRows.map((s) => s.site_id);

      if (siteIds.length === 0) {
        connection.release();
        return {
          success: true,
          data: {
            properties: [],
            site_info: {
              total_sites: 0,
              total_properties: 0,
            },
          },
        };
      }

      // 3) Gather property ids from properties table which belong to these sites
      const [propRows] = await connection.query(
        `SELECT property_id FROM properties WHERE site_id IN (?)`,
        [siteIds]
      );
      const propIdsFromProperties = propRows.map((p) => p.property_id);

      // 4) Also check user_properties table (if it stores property-site relation or user-owned properties)
      //    — adapt column names if your table differs
      const [userPropRows] = await connection.query(
        `SELECT DISTINCT property_id FROM user_properties WHERE site_id IN (?)`,
        [siteIds]
      );
      const propIdsFromUserProps = userPropRows.map((p) => p.property_id);

      // 5) Unique property ids (union)
      const allPropertyIdsSet = new Set([
        ...propIdsFromProperties,
        ...propIdsFromUserProps,
      ]);
      const allPropertyIds = Array.from(allPropertyIdsSet);

      if (allPropertyIds.length === 0) {
        connection.release();
        return {
          success: true,
          data: {
            properties: [],
            site_info: {
              total_sites: siteIds.length,
              total_properties: 0,
            },
          },
        };
      }

      // 6) Fetch property rows for these property ids (detailed fields)
      const [properties] = await connection.query(
        `
      SELECT 
        p.property_id,
        p.site_id,
        p.site_name,
        p.site_status,
        p.name,
        p.category,
        p.property_type,
        p.price,
        p.square_foot,
        p.floor,
        p.bathrooms,
        p.bedrooms,
        p.max_rooms,
        p.facing,
        p.is_approved,
        p.sale_status,
        p.additional_features,
        p.property_address,
        p.created_at
      FROM properties p
      WHERE p.property_id IN (?)
      ORDER BY p.created_at DESC
      `,
        [allPropertyIds]
      );

      // 7) Fetch assets for these properties
      const [assetRows] = await connection.query(
        `SELECT s3_url, property_id, type FROM property_assets WHERE property_id IN (?)`,
        [allPropertyIds]
      );

      // 8) Map assets to properties
      const propertyDetails = properties.map((prop) => {
        const imageAssets = assetRows.filter(
          (a) => a.property_id === prop.property_id && a.type === "image"
        );
        const videoAsset = assetRows.find(
          (a) => a.property_id === prop.property_id && a.type === "video"
        );

        return {
          property_id: prop.property_id,
          site_id: prop.site_id,
          site_name: prop.site_name,
          site_status: prop.site_status,
          name: prop.name,
          category: prop.category,
          property_type: prop.property_type,
          price: prop.price,
          square_foot: prop.square_foot,
          floor: prop.floor,
          bathrooms: prop.bathrooms,
          bedrooms: prop.bedrooms,
          max_rooms: prop.max_rooms,
          facing: prop.facing,
          is_approved: prop.is_approved,
          sale_status: prop.sale_status,
          additional_features: JSON.parse(prop.additional_features || "[]"),
          property_address: prop.property_address,
          created_at: prop.created_at,
          image_urls: imageAssets.map((asset) => asset.s3_url),
          video_url: videoAsset?.s3_url || null,
        };
      });

      connection.release();

      return {
        success: true,
        data: {
          site_info: {
            total_sites: siteIds.length,
            site_ids: siteIds,
            total_properties: propertyDetails.length,
          },
          properties: propertyDetails,
        },
      };
    } catch (error) {
      if (connection) connection.release();
      console.error("Error fetching properties by city ID:", error);
      return {
        success: false,
        message: "Failed to fetch properties by city ID",
        error: error.message,
      };
    }
  },
};

module.exports = propertyModel;
