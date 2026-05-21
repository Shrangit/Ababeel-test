const db = require("../../config/db");

const userPropertyModel = {
  // createUserProperty: async (data) => {
  //   const {
  //     property_name,
  //     property_type,
  //     category,
  //     property_address,
  //     site_id = null,
  //     site_name = null,
  //     site_status = null,
  //     bathrooms = null,
  //     bedrooms = null,
  //     floor = null,
  //     max_rooms = null,
  //     facing = null,
  //     square_foot = null,
  //     price = null,
  //     additional_features = [],
  //     image_url = null,
  //     video_url = null,
  //     created_by,
  //   } = data;

  //   let connection;

  //   try {
  //     connection = await db.getConnection();
  //     await connection.beginTransaction();

  //     const insertSql = `
  //     INSERT INTO user_properties (
  //       property_name,
  //       property_type,
  //       category,
  //       property_address,
  //       site_id,
  //       site_name,
  //       site_status,
  //       bathrooms,
  //       bedrooms,
  //       floor,
  //       max_rooms,
  //       facing,
  //       square_foot,
  //       price,
  //       additional_features,
  //       created_at
  //      created_by
  //     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  //   `;

  //     const values = [
  //       property_name,
  //       property_type,
  //       category,
  //       property_address,
  //       site_id,
  //       site_name,
  //       site_status,
  //       bathrooms,
  //       bedrooms,
  //       floor,
  //       max_rooms,
  //       facing,
  //       square_foot,
  //       price,
  //       JSON.stringify(additional_features),
  //       created_by,
  //       new Date(),
  //     ];

  //     const [propertyResult] = await connection.query(insertSql, values);

  //     const propertyId = propertyResult.insertId;

  //     const assetsToInsert = [];

  //     if (image_url) {
  //       assetsToInsert.push({
  //         sql: `INSERT INTO user_property_assets(s3_url, property_id, property_type, type) VALUES (?, ?, ?, 'image')`,
  //         values: [image_url, propertyId, property_type],
  //       });
  //     }

  //     if (video_url) {
  //       assetsToInsert.push({
  //         sql: `INSERT INTO user_property_assets(s3_url, property_id, property_type, type) VALUES (?, ?, ?, 'video')`,
  //         values: [video_url, propertyId, property_type],
  //       });
  //     }

  //     for (const asset of assetsToInsert) {
  //       await connection.query(asset.sql, asset.values);
  //     }

  //     await connection.commit();
  //     connection.release();

  //     return {
  //       success: true,
  //       message: "User property and assets created successfully",
  //       propertyId,
  //     };
  //   } catch (error) {
  //     if (connection) {
  //       await connection.rollback();
  //       connection.release();
  //     }
  //     console.error("Error creating user property:", error);
  //     return {
  //       success: false,
  //       message: "Failed to create user property and assets",
  //       error: error.message,
  //     };
  //   }
  // },

  createUserProperty: async (data) => {
    const {
      property_name,
      property_type,
      category,
      property_address,
      site_id = null,
      site_name = null,
      site_status = null,
      bathrooms = null,
      bedrooms = null,
      floor = null,
      max_rooms = null,
      facing = null,
      square_foot = null,
      price = null,
      additional_features = [],
      image_urls = [], // Changed from image_url to image_urls
      video_url = null,
      created_by,
    } = data;

    let connection;

    // if (property_type == "Commercial Shop") {
    //   property_type = "Constructed Shop";
    // }

    console.log('USER Facing ---> ', facing)

    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      const insertSql = `
    INSERT INTO user_properties (
      property_name,
      property_type,
      category,
      property_address,
      site_id,
      site_name,
      site_status,
      bathrooms,
      bedrooms,
      floor,
      max_rooms,
      facing,
      square_foot,
      price,
      additional_features,
      created_at,
      created_by
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

      const values = [
        property_name,
        property_type,
        category,
        property_address,
        site_id,
        site_name,
        site_status,
        bathrooms,
        bedrooms,
        floor,
        max_rooms,
        facing,
        square_foot,
        price,
        JSON.stringify(additional_features),
        new Date(),
        created_by,
      ];

      const [propertyResult] = await connection.query(insertSql, values);

      const propertyId = propertyResult.insertId;

      const assetsToInsert = [];

      // Handle multiple images
      if (image_urls && image_urls.length > 0) {
        for (const image_url of image_urls) {
          assetsToInsert.push({
            sql: `INSERT INTO user_property_assets(s3_url, property_id, property_type, type) VALUES (?, ?, ?, 'image')`,
            values: [image_url, propertyId, property_type],
          });
        }
      }

      if (video_url) {
        assetsToInsert.push({
          sql: `INSERT INTO user_property_assets(s3_url, property_id, property_type, type) VALUES (?, ?, ?, 'video')`,
          values: [video_url, propertyId, property_type],
        });
      }

      for (const asset of assetsToInsert) {
        await connection.query(asset.sql, asset.values);
      }

      await connection.commit();
      connection.release();

      return {
        success: true,
        message: "User property and assets created successfully",
        propertyId,
      };
    } catch (error) {
      if (connection) {
        await connection.rollback();
        connection.release();
      }
      console.error("Error creating user property:", error);
      return {
        success: false,
        message: "Failed to create user property and assets",
        error: error.message,
      };
    }
  },

  getAllUserProperties: async (
    page = 1,
    limit = 10,
    sortBy,
    propertyTypes = [],
    dateFrom,
    dateTo,
    searchValue
  ) => {
    let connection;
    const offset = (page - 1) * limit;

    try {
      connection = await db.getConnection();

      // dynamic conditions
      let conditions = [];
      let values = [];

      // apply search value filter as value matches the property_name, property_category, price.
      if (searchValue) {
        conditions.push(
          `property_name LIKE ? OR category LIKE ? OR price LIKE ?`
        );
        values.push(`%${searchValue}%`, `%${searchValue}%`, `%${searchValue}%`);
      }

      // 1️ sortBy filter (newest, last 15 days, last month, last year)
      if (sortBy) {
        if (sortBy === "Last 15 Days") {
          conditions.push("created_at >= DATE_SUB(CURDATE(), INTERVAL 15 DAY)");
        } else if (sortBy === "Last Month") {
          // Previous calendar month
          conditions.push(`
      created_at >= DATE_FORMAT(DATE_SUB(CURDATE(), INTERVAL 1 MONTH), '%Y-%m-01')
      AND created_at < DATE_FORMAT(CURDATE(), '%Y-%m-01')
    `);
        } else if (sortBy === "Last Year") {
          // Previous calendar year
          conditions.push(`
      YEAR(created_at) = YEAR(CURDATE()) - 1
    `);
        }
        // "Newest" → no filter, just order by created_at DESC
      }

      // 2️ propertyTypes filter
      if (propertyTypes.length > 0 && !propertyTypes.includes("All")) {
        conditions.push(`property_type IN (?)`);
        values.push(propertyTypes);
      }

      // 3date range filter
      if (dateFrom && dateTo) {
        conditions.push("DATE(created_at) BETWEEN ? AND ?");
        values.push(dateFrom, dateTo);
      }

      // build where clause
      const whereClause =
        conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

      // count query
      const [countRows] = await connection.query(
        `SELECT COUNT(*) AS total FROM user_properties ${whereClause}`,
        values
      );
      const totalItems = countRows[0].total;
      const totalPages = Math.ceil(totalItems / limit);

      // fetch properties
      let orderBy = "ORDER BY created_at DESC"; // default newest
      const [properties] = await connection.query(
        `
      SELECT 
        property_id,
        property_name,
        property_type,
        category,
        site_id,
        site_name,
        site_status,
        bathrooms,
        bedrooms,
        floor,
        max_rooms,
        facing,
        square_foot,
        price,
        additional_features,
        created_at,
        sale_status,
        is_approved
      FROM user_properties
      ${whereClause}
      ${orderBy}
      LIMIT ? OFFSET ?
      `,
        [...values, limit, offset]
      );

      const propertyIds = properties.map((p) => p.property_id);
      let assets = [];

      if (propertyIds.length > 0) {
        const [assetRows] = await connection.query(
          `
        SELECT s3_url, property_id, type
        FROM user_property_assets
        WHERE property_id IN (?)
      `,
          [propertyIds]
        );
        assets = assetRows;
      }

      const propertyList = properties.map((prop) => {
        const imageAssets = assets.filter(
          (a) => a.property_id === prop.property_id && a.type === "image"
        );
        const videoAsset = assets.find(
          (a) => a.property_id === prop.property_id && a.type === "video"
        );

        return {
          ...prop,
          image_urls: imageAssets.map((asset) => asset.s3_url), // Changed to image_urls array
          video_url: videoAsset?.s3_url || null,
          additional_features: prop.additional_features
            ? JSON.parse(prop.additional_features)
            : [],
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
      console.error("Error fetching user properties:", error);
      return {
        success: false,
        message: "Failed to fetch user properties",
        error: error.message,
      };
    }
  },

  // toggle is_approved controller
  toggleApproval: async (req, res) => {
    try {
      const { property_id } = req.params;

      if (!property_id) {
        return apiResponse.errorResponse(res, 400, "Property ID is required");
      }

      const result = await userPropertyModel.toggleApproval(property_id);

      if (!result.success) {
        return apiResponse.errorResponse(res, 500, result.message);
      }

      return apiResponse.successResponse(
        res,
        200,
        "Property approval status toggled successfully",
        result
      );
    } catch (error) {
      console.error("Toggle Approval Error:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Error toggling property approval"
      );
    }
  },

  // delete property controller
  deleteUserProperty: async (req, res) => {
    try {
      const { property_id } = req.params;

      if (!property_id) {
        return apiResponse.errorResponse(res, 400, "Property ID is required");
      }

      const result = await userPropertyModel.deleteUserProperty(property_id);

      if (!result.success) {
        return apiResponse.errorResponse(res, 500, result.message);
      }

      return apiResponse.successResponse(
        res,
        200,
        "Property and its assets deleted successfully",
        result
      );
    } catch (error) {
      console.error("Delete Property Error:", error);
      return apiResponse.errorResponse(res, 500, "Error deleting property");
    }
  },

  updateApprovalStatus: async (propertyId, isApproved) => {
    let connection;

    try {
      connection = await db.getConnection();

      const [result] = await connection.query(
        `UPDATE user_properties SET is_approved = ? WHERE property_id = ?`,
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

  // delete property + assets
  deleteUserProperty: async (property_id) => {
    let connection;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      // delete assets first
      await connection.query(
        `DELETE FROM user_property_assets WHERE property_id = ?`,
        [property_id]
      );

      // delete property
      const [result] = await connection.query(
        `DELETE FROM user_properties WHERE property_id = ?`,
        [property_id]
      );

      await connection.commit();
      connection.release();

      if (result.affectedRows === 0) {
        return { success: false, message: "Property not found" };
      }

      return { success: true, message: "Property deleted", property_id };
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

  // inside userPropertyModel
  // getUserPropertyById: async (propertyId) => {
  //   let connection;
  //   try {
  //     connection = await db.getConnection();

  //     // Fetch property
  //     const [properties] = await connection.query(
  //       `
  //     SELECT
  //       property_id,
  //       property_name,
  //       property_type,
  //       category,
  //       site_id,
  //       site_name,
  //       site_status,
  //       bathrooms,
  //       bedrooms,
  //       floor,
  //       max_rooms,
  //       facing,
  //       square_foot,
  //       price,
  //       additional_features,
  //       created_at,
  //       is_approved,
  //       property_address
  //     FROM user_properties
  //     WHERE property_id = ?
  //     `,
  //       [propertyId]
  //     );

  //     if (properties.length === 0) {
  //       connection.release();
  //       return { success: false, message: "Property not found" };
  //     }

  //     const property = properties[0];

  //     // Fetch assets (image/video)
  //     const [assets] = await connection.query(
  //       `
  //     SELECT s3_url, type
  //     FROM user_property_assets
  //     WHERE property_id = ?
  //     `,
  //       [propertyId]
  //     );

  //     connection.release();

  //     const imageAsset = assets.find((a) => a.type === "image");
  //     const videoAsset = assets.find((a) => a.type === "video");

  //     return {
  //       success: true,
  //       property: {
  //         ...property,
  //         image_url: imageAsset?.s3_url || null,
  //         video_url: videoAsset?.s3_url || null,
  //         additional_features: property.additional_features
  //           ? JSON.parse(property.additional_features)
  //           : [],
  //       },
  //     };
  //   } catch (error) {
  //     if (connection) connection.release();
  //     console.error("Error fetching single user property:", error);
  //     return {
  //       success: false,
  //       message: "Failed to fetch property",
  //       error: error.message,
  //     };
  //   }
  // },

  getUserPropertyById: async (propertyId) => {
    let connection;
    try {
      connection = await db.getConnection();

      // Fetch property
      const [properties] = await connection.query(
        `
    SELECT 
      property_id,
      property_name,
      property_type,
      category,
      site_id,
      site_name,
      site_status,
      bathrooms,
      bedrooms,
      floor,
      max_rooms,
      facing,
      square_foot,
      price,
      additional_features,
      created_at,
      is_approved,
      property_address
    FROM user_properties
    WHERE property_id = ?
    `,
        [propertyId]
      );

      if (properties.length === 0) {
        connection.release();
        return { success: false, message: "Property not found" };
      }

      const property = properties[0];

      // Fetch assets (image/video)
      const [assets] = await connection.query(
        `
    SELECT s3_url, type
    FROM user_property_assets
    WHERE property_id = ?
    `,
        [propertyId]
      );

      connection.release();

      const imageAssets = assets.filter((a) => a.type === "image");
      const videoAsset = assets.find((a) => a.type === "video");

      return {
        success: true,
        property: {
          ...property,
          image_urls: imageAssets.map((asset) => asset.s3_url), // Changed to image_urls array
          video_url: videoAsset?.s3_url || null,
          additional_features: property.additional_features
            ? JSON.parse(property.additional_features)
            : [],
        },
      };
    } catch (error) {
      if (connection) connection.release();
      console.error("Error fetching single user property:", error);
      return {
        success: false,
        message: "Failed to fetch property",
        error: error.message,
      };
    }
  },

  updateSaleStatus: async (propertyId, saleStatus) => {
    let connection;

    try {
      connection = await db.getConnection();

      const [result] = await connection.query(
        `UPDATE user_properties SET sale_status = ? WHERE property_id = ?`,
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

  // related properties
  getRelatedUserProperties: async (propertyId) => {
    let connection;
    try {
      connection = await db.getConnection();

      // Step 1: Get site_id of the given user property
      const [propertyRows] = await connection.query(
        `SELECT site_id FROM user_properties WHERE property_id = ?`,
        [propertyId]
      );

      if (propertyRows.length === 0) {
        connection.release();
        return { success: false, message: "User property not found" };
      }

      const siteId = propertyRows[0].site_id;

      // Step 2: Get all user properties with this site_id
      const [relatedProperties] = await connection.query(
        `
      SELECT 
        property_id,
        property_name,
        property_type,
        category,
        site_id,
        site_name,
        site_status,
        bathrooms,
        bedrooms,
        floor,
        max_rooms,
        facing,
        square_foot,
        price,
        additional_features,
        property_address,
        is_approved,
        sale_status,
        created_at
      FROM user_properties
      WHERE site_id = ?
      ORDER BY created_at DESC
      `,
        [siteId]
      );

      // Step 3: Fetch assets for these properties
      const relatedIds = relatedProperties.map((p) => p.property_id);
      let assets = [];
      if (relatedIds.length > 0) {
        const [assetRows] = await connection.query(
          `SELECT s3_url, property_id, type FROM user_property_assets WHERE property_id IN (?)`,
          [relatedIds]
        );
        assets = assetRows;
      }

      // Step 4: Map assets to properties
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
      console.error("Error fetching related user properties:", error);
      return {
        success: false,
        message: "Failed to fetch related user properties",
        error: error.message,
      };
    }
  },
};

module.exports = userPropertyModel;
