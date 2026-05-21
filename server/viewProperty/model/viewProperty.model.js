const db = require("../../config/db");

const viewPropertyModel = {
  // Combined + pagination
  getAllPropertiesRaw: async () => {
    let connection;
    try {
      connection = await db.getConnection();

      // First, get all properties
      const propertiesSql = `
        SELECT p.*
        FROM properties p
        WHERE p.is_approved = 1
        ORDER BY p.created_at DESC
      `;

      const [propertyRows] = await connection.query(propertiesSql);

      // Then, get all assets for these properties
      const assetsSql = `
        SELECT pa.*
        FROM property_assets pa
        WHERE pa.property_id IN (SELECT property_id FROM properties WHERE is_approved = 1)
      `;

      const [assetRows] = await connection.query(assetsSql);

      // Group assets by property_id
      const assetsByProperty = {};
      assetRows.forEach((asset) => {
        if (!assetsByProperty[asset.property_id]) {
          assetsByProperty[asset.property_id] = {
            images: [],
            videos: [],
          };
        }

        if (asset.type === "image") {
          assetsByProperty[asset.property_id].images.push(asset.s3_url);
        } else if (asset.type === "video") {
          assetsByProperty[asset.property_id].videos.push(asset.s3_url);
        }
      });

      // Combine properties with their assets
      const properties = propertyRows.map((row) => {
        let features = [];
        try {
          features = JSON.parse(row.additional_features || "[]");
        } catch (e) {
          features = [];
        }

        const propertyAssets = assetsByProperty[row.property_id] || {
          images: [],
          videos: [],
        };

        return {
          ...row,
          source: "admin",
          additional_features: features,
          image_urls: propertyAssets.images, // array of image URLs
          video_url:
            propertyAssets.videos.length > 0 ? propertyAssets.videos[0] : null, // single video URL (first video)
        };
      });

      await connection.release();
      return properties;
    } catch (error) {
      if (connection) await connection.release();
      console.error("Error fetching properties:", error);
      throw error;
    }
  },

  getAllUserPropertiesRaw: async () => {
    let connection;
    try {
      connection = await db.getConnection();

      // First, get all user properties
      const propertiesSql = `
        SELECT up.*
        FROM user_properties up
        WHERE up.is_approved = 1
        ORDER BY up.created_at DESC
      `;

      const [propertyRows] = await connection.query(propertiesSql);

      // Then, get all assets for these properties
      const assetsSql = `
        SELECT upa.*
        FROM user_property_assets upa
        WHERE upa.property_id IN (SELECT property_id FROM user_properties WHERE is_approved = 1)
      `;

      const [assetRows] = await connection.query(assetsSql);

      // Group assets by property_id
      const assetsByProperty = {};
      assetRows.forEach((asset) => {
        if (!assetsByProperty[asset.property_id]) {
          assetsByProperty[asset.property_id] = {
            images: [],
            videos: [],
          };
        }

        if (asset.type === "image") {
          assetsByProperty[asset.property_id].images.push(asset.s3_url);
        } else if (asset.type === "video") {
          assetsByProperty[asset.property_id].videos.push(asset.s3_url);
        }
      });

      // Combine properties with their assets
      const userProperties = propertyRows.map((row) => {
        let features = [];
        try {
          features = JSON.parse(row.additional_features || "[]");
        } catch (e) {
          features = [];
        }

        const propertyAssets = assetsByProperty[row.property_id] || {
          images: [],
          videos: [],
        };

        return {
          ...row,
          source: "user",
          additional_features: features,
          image_urls: propertyAssets.images, // array of image URLs
          video_url:
            propertyAssets.videos.length > 0 ? propertyAssets.videos[0] : null, // single video URL (first video)
        };
      });

      await connection.release();
      return userProperties;
    } catch (error) {
      if (connection) await connection.release();
      console.error("Error fetching user properties:", error);
      throw error;
    }
  },

  // getAllPropertiesAndUserProperties: async (
  //   page = 1,
  //   limit = 10,
  //   filters = {}
  // ) => {
  //   let connection;
  //   try {
  //     connection = await db.getConnection();

  //     // If city_id present -> use optimized CTE approach
  //     if (filters.city_id) {
  //       const cityId = filters.city_id;

  //       // Build WHERE conditions for additional filters
  //       let whereConditions = ["cp.is_approved = 1"];
  //       let queryParams = [cityId, cityId];

  //       // Base CTE to get all relevant property IDs with their source
  //       let baseQuery = `
  //       WITH city_properties AS (
  //         SELECT
  //           p.property_id,
  //           p.site_id,
  //           p.site_name,
  //           p.site_status,
  //           p.name,
  //           p.category,
  //           p.property_type,
  //           p.price,
  //           p.square_foot,
  //           p.floor,
  //           p.bathrooms,
  //           p.bedrooms,
  //           p.max_rooms,
  //           p.facing,
  //           p.is_approved,
  //           p.sale_status,
  //           p.additional_features,
  //           p.property_address,
  //           p.created_at,
  //           'admin' as source
  //         FROM properties p
  //         INNER JOIN sites s ON p.site_id = s.site_id
  //         INNER JOIN localities l ON s.locality_id = l.locality_id
  //         WHERE l.city_id = ? AND p.is_approved = 1

  //         UNION ALL

  //         SELECT
  //           up.property_id,
  //           up.site_id,
  //           up.site_name,
  //           up.site_status,
  //           up.property_name as name,
  //           up.category,
  //           up.property_type,
  //           up.price,
  //           up.square_foot,
  //           up.floor,
  //           up.bathrooms,
  //           up.bedrooms,
  //           up.max_rooms,
  //           up.facing,
  //           up.is_approved,
  //           up.sale_status,
  //           up.additional_features,
  //           up.property_address,
  //           up.created_at,
  //           'user' as source
  //         FROM user_properties up
  //         INNER JOIN sites s ON up.site_id = s.site_id
  //         INNER JOIN localities l ON s.locality_id = l.locality_id
  //         WHERE l.city_id = ? AND up.is_approved = 1
  //       )
  //     `;

  //       // Apply additional filters in SQL
  //       if (filters.site_id) {
  //         whereConditions.push("cp.site_id = ?");
  //         queryParams.push(filters.site_id);
  //       }

  //       if (filters.site_status !== null && filters.site_status !== undefined) {
  //         whereConditions.push("cp.site_status = ?");
  //         queryParams.push(filters.site_status);
  //       }

  //       if (filters.minPrice && filters.maxPrice) {
  //         let min = Number(filters.minPrice);
  //         let max = Number(filters.maxPrice);
  //         if (min > max) [min, max] = [max, min];
  //         whereConditions.push("cp.price BETWEEN ? AND ?");
  //         queryParams.push(min, max);
  //       }

  //       if (
  //         filters.categories &&
  //         filters.categories.length > 0 &&
  //         !filters.categories.includes("All Properties")
  //       ) {
  //         const placeholders = filters.categories.map(() => "?").join(",");
  //         whereConditions.push(`cp.category IN (${placeholders})`);
  //         queryParams.push(...filters.categories);
  //       }

  //       if (
  //         filters.sale_status !== null &&
  //         filters.sale_status !== undefined &&
  //         filters.sale_status !== "all"
  //       ) {
  //         whereConditions.push("cp.sale_status = ?");
  //         queryParams.push(filters.sale_status);
  //       }

  //       if (filters.searchValue && filters.searchValue.trim() !== "") {
  //         const search = `%${filters.searchValue.toLowerCase()}%`;
  //         whereConditions.push(`
  //         (LOWER(cp.name) LIKE ? OR
  //          LOWER(cp.property_address) LIKE ? OR
  //          LOWER(cp.category) LIKE ? OR
  //          LOWER(cp.property_type) LIKE ? OR
  //          CAST(cp.price AS CHAR) LIKE ?)
  //       `);
  //         queryParams.push(
  //           search,
  //           search,
  //           search,
  //           search,
  //           `%${filters.searchValue}%`
  //         );
  //       }

  //       // Build the final query
  //       let finalQuery =
  //         baseQuery +
  //         `
  //       SELECT
  //         cp.*
  //       FROM city_properties cp
  //     `;

  //       // Add WHERE conditions if any
  //       if (whereConditions.length > 0) {
  //         finalQuery += ` WHERE ` + whereConditions.join(" AND ");
  //       }

  //       // Add ordering
  //       if (filters.orderBy) {
  //         switch (filters.orderBy) {
  //           case "Old to New":
  //             finalQuery += ` ORDER BY cp.created_at ASC`;
  //             break;
  //           case "New to Old":
  //           default:
  //             finalQuery += ` ORDER BY cp.created_at DESC`;
  //             break;
  //         }
  //       } else {
  //         finalQuery += ` ORDER BY cp.created_at DESC`;
  //       }

  //       // Add pagination
  //       finalQuery += ` LIMIT ? OFFSET ?`;
  //       const offset = (page - 1) * limit;
  //       queryParams.push(limit, offset);

  //       // Execute the main query
  //       const [propertyRows] = await connection.query(finalQuery, queryParams);

  //       // Get total count for pagination
  //       let countQuery =
  //         baseQuery + `SELECT COUNT(*) as total FROM city_properties cp`;
  //       if (whereConditions.length > 0) {
  //         countQuery += ` WHERE ` + whereConditions.join(" AND ");
  //       }

  //       const countParams = queryParams.slice(0, -2);
  //       const [countRows] = await connection.query(countQuery, countParams);
  //       const totalItems = countRows[0]?.total || 0;

  //       // If no properties found, return empty
  //       if (propertyRows.length === 0) {
  //         await connection.release();
  //         return {
  //           data: [],
  //           pagination: { totalItems: 0, totalPages: 0, currentPage: page },
  //         };
  //       }

  //       // Get all property IDs for asset fetching
  //       const allPropertyIds = propertyRows.map((row) => row.property_id);
  //       const adminPropertyIds = propertyRows
  //         .filter((row) => row.source === "admin")
  //         .map((row) => row.property_id);
  //       const userPropertyIds = propertyRows
  //         .filter((row) => row.source === "user")
  //         .map((row) => row.property_id);

  //       // Fetch assets
  //       let assetRows = [];
  //       let userAssetRows = [];

  //       if (adminPropertyIds.length > 0) {
  //         const [adminAssets] = await connection.query(
  //           `SELECT s3_url, property_id, type FROM property_assets WHERE property_id IN (?)`,
  //           [adminPropertyIds]
  //         );
  //         assetRows = adminAssets;
  //       }

  //       if (userPropertyIds.length > 0) {
  //         const [userAssets] = await connection.query(
  //           `SELECT s3_url, property_id, type FROM user_property_assets WHERE property_id IN (?)`,
  //           [userPropertyIds]
  //         );
  //         userAssetRows = userAssets;
  //       }

  //       // Merge assets into a single map by property_id
  //       const assetsByProperty = {};

  //       assetRows.forEach((a) => {
  //         if (!assetsByProperty[a.property_id])
  //           assetsByProperty[a.property_id] = { images: [], videos: [] };
  //         if (a.type === "image")
  //           assetsByProperty[a.property_id].images.push(a.s3_url);
  //         else if (a.type === "video")
  //           assetsByProperty[a.property_id].videos.push(a.s3_url);
  //       });

  //       userAssetRows.forEach((a) => {
  //         if (!assetsByProperty[a.property_id])
  //           assetsByProperty[a.property_id] = { images: [], videos: [] };
  //         if (a.type === "image")
  //           assetsByProperty[a.property_id].images.push(a.s3_url);
  //         else if (a.type === "video")
  //           assetsByProperty[a.property_id].videos.push(a.s3_url);
  //       });

  //       // Process the results
  //       const properties = propertyRows.map((row) => {
  //         let features = [];
  //         try {
  //           features = JSON.parse(row.additional_features || "[]");
  //         } catch (e) {
  //           features = [];
  //         }

  //         const assetData = assetsByProperty[row.property_id] || {
  //           images: [],
  //           videos: [],
  //         };

  //         return {
  //           property_id: row.property_id,
  //           site_id: row.site_id,
  //           site_name: row.site_name,
  //           site_status: row.site_status,
  //           name: row.name,
  //           category: row.category,
  //           property_type: row.property_type,
  //           price: row.price,
  //           square_foot: row.square_foot,
  //           floor: row.floor,
  //           bathrooms: row.bathrooms,
  //           bedrooms: row.bedrooms,
  //           max_rooms: row.max_rooms,
  //           facing: row.facing,
  //           is_approved: row.is_approved,
  //           sale_status: row.sale_status,
  //           additional_features: features,
  //           property_address: row.property_address,
  //           created_at: row.created_at,
  //           source: row.source,
  //           image_urls: assetData.images,
  //           video_url: assetData.videos.length > 0 ? assetData.videos[0] : null,
  //         };
  //       });

  //       // Apply date filters in application logic
  //       let filteredProperties = properties;
  //       const now = new Date();

  //       if (filters.orderBy) {
  //         switch (filters.orderBy) {
  //           case "Last 15 Days":
  //             const cutoff15 = new Date();
  //             cutoff15.setDate(now.getDate() - 15);
  //             filteredProperties = filteredProperties.filter(
  //               (p) => new Date(p.created_at) >= cutoff15
  //             );
  //             filteredProperties = filteredProperties.sort(
  //               (a, b) => new Date(b.created_at) - new Date(a.created_at)
  //             );
  //             break;
  //           case "Last Month":
  //             const cutoff30 = new Date();
  //             cutoff30.setDate(now.getDate() - 30);
  //             filteredProperties = filteredProperties.filter(
  //               (p) => new Date(p.created_at) >= cutoff30
  //             );
  //             filteredProperties = filteredProperties.sort(
  //               (a, b) => new Date(b.created_at) - new Date(a.created_at)
  //             );
  //             break;
  //         }
  //       }

  //       await connection.release();
  //       return {
  //         data: filteredProperties,
  //         pagination: {
  //           totalItems: filteredProperties.length,
  //           totalPages: Math.ceil(filteredProperties.length / limit),
  //           currentPage: page,
  //         },
  //       };
  //     }

  //     // ---------- NO city_id: Don't use connection, call raw methods directly ----------
  //     await connection.release(); // Release the connection immediately

  //     const properties = await viewPropertyModel.getAllPropertiesRaw();
  //     const userProperties = await viewPropertyModel.getAllUserPropertiesRaw();

  //     // Merge both
  //     let combinedAll = [...properties, ...userProperties];

  //     // Apply filters
  //     let combined = combinedAll;

  //     if (filters.locality_id) {
  //       combined = combined.filter((p) => p.locality_id == filters.locality_id);
  //     }

  //     if (filters.site_id) {
  //       combined = combined.filter((p) => p.site_id == filters.site_id);
  //     }

  //     if (filters.site_status !== null && filters.site_status !== undefined) {
  //       combined = combined.filter(
  //         (p) => String(p.site_status) === String(filters.site_status)
  //       );
  //     }

  //     if (filters.minPrice && filters.maxPrice) {
  //       let min = Number(filters.minPrice);
  //       let max = Number(filters.maxPrice);
  //       if (min > max) [min, max] = [max, min];

  //       combined = combined.filter(
  //         (p) => Number(p.price) >= min && Number(p.price) <= max
  //       );
  //     }

  //     if (filters.categories && filters.categories.length > 0) {
  //       if (!filters.categories.includes("All Properties")) {
  //         combined = combined.filter((p) =>
  //           filters.categories.includes(p.category || p.property_type)
  //         );
  //       }
  //     }

  //     if (
  //       filters.sale_status !== null &&
  //       filters.sale_status !== undefined &&
  //       filters.sale_status !== "all"
  //     ) {
  //       combined = combined.filter(
  //         (p) => String(p.sale_status) === String(filters.sale_status)
  //       );
  //     }

  //     if (filters.searchValue && filters.searchValue.trim() !== "") {
  //       const search = filters.searchValue.toLowerCase();
  //       combined = combined.filter((p) => {
  //         const nameMatch = (p.name || "").toLowerCase().includes(search);
  //         const propertyNameMatch = (p.property_name || "")
  //           .toLowerCase()
  //           .includes(search);
  //         const addressMatch = (p.property_address || "")
  //           .toLowerCase()
  //           .includes(search);
  //         const categoryMatch = (p.category || "")
  //           .toLowerCase()
  //           .includes(search);
  //         const propertyTypeMatch = (p.property_type || "")
  //           .toLowerCase()
  //           .includes(search);
  //         const priceMatch = String(p.price || "").includes(search);
  //         return (
  //           nameMatch ||
  //           propertyNameMatch ||
  //           addressMatch ||
  //           categoryMatch ||
  //           propertyTypeMatch ||
  //           priceMatch
  //         );
  //       });
  //     }

  //     // Ordering
  //     const now = new Date();
  //     if (filters.orderBy) {
  //       switch (filters.orderBy) {
  //         case "Old to New":
  //           combined = combined.sort(
  //             (a, b) => new Date(a.created_at) - new Date(b.created_at)
  //           );
  //           break;
  //         case "Last 15 Days":
  //           const cutoff15 = new Date();
  //           cutoff15.setDate(now.getDate() - 15);
  //           combined = combined.filter(
  //             (p) => new Date(p.created_at) >= cutoff15
  //           );
  //           combined = combined.sort(
  //             (a, b) => new Date(b.created_at) - new Date(a.created_at)
  //           );
  //           break;
  //         case "Last Month":
  //           const cutoff30 = new Date();
  //           cutoff30.setDate(now.getDate() - 30);
  //           combined = combined.filter(
  //             (p) => new Date(p.created_at) >= cutoff30
  //           );
  //           combined = combined.sort(
  //             (a, b) => new Date(b.created_at) - new Date(a.created_at)
  //           );
  //           break;
  //         case "New to Old":
  //         default:
  //           combined = combined.sort(
  //             (a, b) => new Date(b.created_at) - new Date(a.created_at)
  //           );
  //           break;
  //       }
  //     } else {
  //       combined = combined.sort(
  //         (a, b) => new Date(b.created_at) - new Date(a.created_at)
  //       );
  //     }

  //     // Pagination
  //     const totalItems = combined.length;
  //     const totalPages = Math.ceil(totalItems / limit);
  //     const offset = (page - 1) * limit;
  //     const paginatedData = combined.slice(offset, offset + limit);

  //     return {
  //       data: paginatedData,
  //       pagination: {
  //         totalItems,
  //         totalPages,
  //         currentPage: page,
  //       },
  //     };
  //   } catch (error) {
  //     if (connection) await connection.release();
  //     console.error("Error fetching all properties:", error);
  //     throw error;
  //   }
  // },

  getAllPropertiesAndUserProperties: async (
    page = 1,
    limit = 10,
    filters = {}
  ) => {
    let connection;
    try {
      connection = await db.getConnection();

      // If city_id present -> use optimized CTE approach
      if (filters.city_id) {
        const cityId = filters.city_id;

        // Build WHERE conditions for additional filters
        let whereConditions = ["cp.is_approved = 1"];
        let queryParams = [cityId, cityId];

        // Base CTE to get all relevant property IDs with their source
        let baseQuery = `
        WITH city_properties AS (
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
            p.created_at,
            'admin' as source
          FROM properties p
          INNER JOIN sites s ON p.site_id = s.site_id
          INNER JOIN localities l ON s.locality_id = l.locality_id
          WHERE l.city_id = ? AND p.is_approved = 1
          
          UNION ALL
          
          SELECT 
            up.property_id,
            up.site_id,
            up.site_name,
            up.site_status,
            up.property_name as name,
            up.category,
            up.property_type,
            up.price,
            up.square_foot,
            up.floor,
            up.bathrooms,
            up.bedrooms,
            up.max_rooms,
            up.facing,
            up.is_approved,
            up.sale_status,
            up.additional_features,
            up.property_address,
            up.created_at,
            'user' as source
          FROM user_properties up
          INNER JOIN sites s ON up.site_id = s.site_id
          INNER JOIN localities l ON s.locality_id = l.locality_id
          WHERE l.city_id = ? AND up.is_approved = 1
        )
      `;

        // Apply additional filters in SQL
        if (filters.site_id) {
          whereConditions.push("cp.site_id = ?");
          queryParams.push(filters.site_id);
        }

        if (filters.site_status !== null && filters.site_status !== undefined) {
          whereConditions.push("cp.site_status = ?");
          queryParams.push(filters.site_status);
        }

        if (filters.minPrice && filters.maxPrice) {
          let min = Number(filters.minPrice);
          let max = Number(filters.maxPrice);
          if (min > max) [min, max] = [max, min];
          whereConditions.push("cp.price BETWEEN ? AND ?");
          queryParams.push(min, max);
        }

        if (
          filters.categories &&
          filters.categories.length > 0 &&
          !filters.categories.includes("All Properties")
        ) {
          const placeholders = filters.categories.map(() => "?").join(",");
          whereConditions.push(`cp.category IN (${placeholders})`);
          queryParams.push(...filters.categories);
        }

        if (
          filters.sale_status !== null &&
          filters.sale_status !== undefined &&
          filters.sale_status !== "all"
        ) {
          whereConditions.push("cp.sale_status = ?");
          queryParams.push(filters.sale_status);
        }

        if (filters.searchValue && filters.searchValue.trim() !== "") {
          const search = `%${filters.searchValue.toLowerCase()}%`;
          whereConditions.push(`
          (LOWER(cp.name) LIKE ? OR 
           LOWER(cp.property_address) LIKE ? OR 
           LOWER(cp.category) LIKE ? OR 
           LOWER(cp.property_type) LIKE ? OR 
           CAST(cp.price AS CHAR) LIKE ?)
        `);
          queryParams.push(
            search,
            search,
            search,
            search,
            `%${filters.searchValue}%`
          );
        }

        // Build the final query
        let finalQuery =
          baseQuery +
          `
        SELECT 
          cp.*
        FROM city_properties cp
      `;

        // Add WHERE conditions if any
        if (whereConditions.length > 0) {
          finalQuery += ` WHERE ` + whereConditions.join(" AND ");
        }

        // Add ordering
        if (filters.orderBy) {
          switch (filters.orderBy) {
            case "Old to New":
              finalQuery += ` ORDER BY cp.created_at ASC`;
              break;
            case "New to Old":
            default:
              finalQuery += ` ORDER BY cp.created_at DESC`;
              break;
          }
        } else {
          finalQuery += ` ORDER BY cp.created_at DESC`;
        }

        // Add pagination
        finalQuery += ` LIMIT ? OFFSET ?`;
        const offset = (page - 1) * limit;
        queryParams.push(limit, offset);

        // Execute the main query
        const [propertyRows] = await connection.query(finalQuery, queryParams);

        // Get total count for pagination
        let countQuery =
          baseQuery + `SELECT COUNT(*) as total FROM city_properties cp`;
        if (whereConditions.length > 0) {
          countQuery += ` WHERE ` + whereConditions.join(" AND ");
        }

        const countParams = queryParams.slice(0, -2);
        const [countRows] = await connection.query(countQuery, countParams);
        const totalItems = countRows[0]?.total || 0;

        // If no properties found, return empty
        if (propertyRows.length === 0) {
          await connection.release();
          return {
            data: [],
            pagination: { totalItems: 0, totalPages: 0, currentPage: page },
          };
        }

        // Get all property IDs for asset fetching
        const allPropertyIds = propertyRows.map((row) => row.property_id);
        const adminPropertyIds = propertyRows
          .filter((row) => row.source === "admin")
          .map((row) => row.property_id);
        const userPropertyIds = propertyRows
          .filter((row) => row.source === "user")
          .map((row) => row.property_id);

        // Fetch assets
        let assetRows = [];
        let userAssetRows = [];

        if (adminPropertyIds.length > 0) {
          const [adminAssets] = await connection.query(
            `SELECT s3_url, property_id, type FROM property_assets WHERE property_id IN (?)`,
            [adminPropertyIds]
          );
          assetRows = adminAssets;
        }

        if (userPropertyIds.length > 0) {
          const [userAssets] = await connection.query(
            `SELECT s3_url, property_id, type FROM user_property_assets WHERE property_id IN (?)`,
            [userPropertyIds]
          );
          userAssetRows = userAssets;
        }

        // Get like counts for all properties
        let likeCounts = {};

        if (adminPropertyIds.length > 0) {
          const [adminLikes] = await connection.query(
            `SELECT property_id, COUNT(*) as like_count 
             FROM customer_liked_properties 
             WHERE property_id IN (?) AND user_property_id IS NULL
             GROUP BY property_id`,
            [adminPropertyIds]
          );

          adminLikes.forEach((like) => {
            likeCounts[`admin_${like.property_id}`] = like.like_count;
          });
        }

        if (userPropertyIds.length > 0) {
          const [userLikes] = await connection.query(
            `SELECT user_property_id, COUNT(*) as like_count 
             FROM customer_liked_properties 
             WHERE user_property_id IN (?) AND property_id IS NULL
             GROUP BY user_property_id`,
            [userPropertyIds]
          );

          userLikes.forEach((like) => {
            likeCounts[`user_${like.user_property_id}`] = like.like_count;
          });
        }

        // Merge assets into a single map by property_id
        const assetsByProperty = {};

        assetRows.forEach((a) => {
          if (!assetsByProperty[a.property_id])
            assetsByProperty[a.property_id] = { images: [], videos: [] };
          if (a.type === "image")
            assetsByProperty[a.property_id].images.push(a.s3_url);
          else if (a.type === "video")
            assetsByProperty[a.property_id].videos.push(a.s3_url);
        });

        userAssetRows.forEach((a) => {
          if (!assetsByProperty[a.property_id])
            assetsByProperty[a.property_id] = { images: [], videos: [] };
          if (a.type === "image")
            assetsByProperty[a.property_id].images.push(a.s3_url);
          else if (a.type === "video")
            assetsByProperty[a.property_id].videos.push(a.s3_url);
        });

        // Process the results
        const properties = propertyRows.map((row) => {
          let features = [];
          try {
            features = JSON.parse(row.additional_features || "[]");
          } catch (e) {
            features = [];
          }

          const assetData = assetsByProperty[row.property_id] || {
            images: [],
            videos: [],
          };

          // Get like count for this property
          const likeKey = `${row.source}_${row.property_id}`;
          const likeCount = likeCounts[likeKey] || 0;

          return {
            property_id: row.property_id,
            site_id: row.site_id,
            site_name: row.site_name,
            site_status: row.site_status,
            name: row.name,
            category: row.category,
            property_type: row.property_type,
            price: row.price,
            square_foot: row.square_foot,
            floor: row.floor,
            bathrooms: row.bathrooms,
            bedrooms: row.bedrooms,
            max_rooms: row.max_rooms,
            facing: row.facing,
            is_approved: row.is_approved,
            sale_status: row.sale_status,
            additional_features: features,
            property_address: row.property_address,
            created_at: row.created_at,
            source: row.source,
            image_urls: assetData.images,
            video_url: assetData.videos.length > 0 ? assetData.videos[0] : null,
            like_count: likeCount, // Add like count here
          };
        });

        // Apply date filters in application logic
        let filteredProperties = properties;
        const now = new Date();

        if (filters.orderBy) {
          switch (filters.orderBy) {
            case "Last 15 Days":
              const cutoff15 = new Date();
              cutoff15.setDate(now.getDate() - 15);
              filteredProperties = filteredProperties.filter(
                (p) => new Date(p.created_at) >= cutoff15
              );
              filteredProperties = filteredProperties.sort(
                (a, b) => new Date(b.created_at) - new Date(a.created_at)
              );
              break;
            case "Last Month":
              const cutoff30 = new Date();
              cutoff30.setDate(now.getDate() - 30);
              filteredProperties = filteredProperties.filter(
                (p) => new Date(p.created_at) >= cutoff30
              );
              filteredProperties = filteredProperties.sort(
                (a, b) => new Date(b.created_at) - new Date(a.created_at)
              );
              break;
          }
        }

        await connection.release();
        return {
          data: filteredProperties,
          pagination: {
            totalItems: filteredProperties.length,
            totalPages: Math.ceil(filteredProperties.length / limit),
            currentPage: page,
          },
        };
      }

      // ---------- NO city_id: Fetch data and add like counts ----------
      await connection.release(); // Release the connection immediately

      const properties = await viewPropertyModel.getAllPropertiesRaw();
      const userProperties = await viewPropertyModel.getAllUserPropertiesRaw();

      // Get like counts for all properties
      const allAdminIds = properties.map((p) => p.property_id);
      const allUserIds = userProperties.map((p) => p.property_id);

      let allLikeCounts = {};

      if (allAdminIds.length > 0) {
        const connection2 = await db.getConnection();
        const [adminLikes] = await connection2.query(
          `SELECT property_id, COUNT(*) as like_count 
           FROM customer_liked_properties 
           WHERE property_id IN (?) AND user_property_id IS NULL
           GROUP BY property_id`,
          [allAdminIds]
        );

        adminLikes.forEach((like) => {
          allLikeCounts[`admin_${like.property_id}`] = like.like_count;
        });
        await connection2.release();
      }

      if (allUserIds.length > 0) {
        const connection3 = await db.getConnection();
        const [userLikes] = await connection3.query(
          `SELECT user_property_id, COUNT(*) as like_count 
           FROM customer_liked_properties 
           WHERE user_property_id IN (?) AND property_id IS NULL
           GROUP BY user_property_id`,
          [allUserIds]
        );

        userLikes.forEach((like) => {
          allLikeCounts[`user_${like.user_property_id}`] = like.like_count;
        });
        await connection3.release();
      }

      // Merge both property lists and add like counts
      let combinedAll = [...properties, ...userProperties].map((prop) => {
        const likeKey = `${prop.source}_${prop.property_id}`;
        return {
          ...prop,
          like_count: allLikeCounts[likeKey] || 0,
        };
      });

      // Apply filters (same as before)
      let combined = combinedAll;

      if (filters.locality_id) {
        combined = combined.filter((p) => p.locality_id == filters.locality_id);
      }

      if (filters.site_id) {
        combined = combined.filter((p) => p.site_id == filters.site_id);
      }

      if (filters.site_status !== null && filters.site_status !== undefined) {
        combined = combined.filter(
          (p) => String(p.site_status) === String(filters.site_status)
        );
      }

      if (filters.minPrice && filters.maxPrice) {
        let min = Number(filters.minPrice);
        let max = Number(filters.maxPrice);
        if (min > max) [min, max] = [max, min];

        combined = combined.filter(
          (p) => Number(p.price) >= min && Number(p.price) <= max
        );
      }

      if (filters.categories && filters.categories.length > 0) {
        if (!filters.categories.includes("All Properties")) {
          combined = combined.filter((p) =>
            filters.categories.includes(p.category || p.property_type)
          );
        }
      }

      if (
        filters.sale_status !== null &&
        filters.sale_status !== undefined &&
        filters.sale_status !== "all"
      ) {
        combined = combined.filter(
          (p) => String(p.sale_status) === String(filters.sale_status)
        );
      }

      if (filters.searchValue && filters.searchValue.trim() !== "") {
        const search = filters.searchValue.toLowerCase();
        combined = combined.filter((p) => {
          const nameMatch = (p.name || "").toLowerCase().includes(search);
          const propertyNameMatch = (p.property_name || "")
            .toLowerCase()
            .includes(search);
          const addressMatch = (p.property_address || "")
            .toLowerCase()
            .includes(search);
          const categoryMatch = (p.category || "")
            .toLowerCase()
            .includes(search);
          const propertyTypeMatch = (p.property_type || "")
            .toLowerCase()
            .includes(search);
          const priceMatch = String(p.price || "").includes(search);
          return (
            nameMatch ||
            propertyNameMatch ||
            addressMatch ||
            categoryMatch ||
            propertyTypeMatch ||
            priceMatch
          );
        });
      }

      // Ordering
      const now = new Date();
      if (filters.orderBy) {
        switch (filters.orderBy) {
          case "Old to New":
            combined = combined.sort(
              (a, b) => new Date(a.created_at) - new Date(b.created_at)
            );
            break;
          case "Last 15 Days":
            const cutoff15 = new Date();
            cutoff15.setDate(now.getDate() - 15);
            combined = combined.filter(
              (p) => new Date(p.created_at) >= cutoff15
            );
            combined = combined.sort(
              (a, b) => new Date(b.created_at) - new Date(a.created_at)
            );
            break;
          case "Last Month":
            const cutoff30 = new Date();
            cutoff30.setDate(now.getDate() - 30);
            combined = combined.filter(
              (p) => new Date(p.created_at) >= cutoff30
            );
            combined = combined.sort(
              (a, b) => new Date(b.created_at) - new Date(a.created_at)
            );
            break;
          case "New to Old":
          default:
            combined = combined.sort(
              (a, b) => new Date(b.created_at) - new Date(a.created_at)
            );
            break;
        }
      } else {
        combined = combined.sort(
          (a, b) => new Date(b.created_at) - new Date(a.created_at)
        );
      }

      // Pagination
      const totalItems = combined.length;
      const totalPages = Math.ceil(totalItems / limit);
      const offset = (page - 1) * limit;
      const paginatedData = combined.slice(offset, offset + limit);

      return {
        data: paginatedData,
        pagination: {
          totalItems,
          totalPages,
          currentPage: page,
        },
      };
    } catch (error) {
      if (connection) await connection.release();
      console.error("Error fetching all properties:", error);
      throw error;
    }
  },

  // ... keep all your other methods exactly the same (getCategoryCounts, getPropertyIdAndName, etc.)
  getCategoryCounts: async () => {
    try {
      const properties = await viewPropertyModel.getAllPropertiesRaw();
      const userProperties = await viewPropertyModel.getAllUserPropertiesRaw();

      // Merge both
      const combined = [...properties, ...userProperties];

      // Define categories
      const categories = [
        "Plot",
        "Flat",
        "Constructed House",
        "Commercial Shop",
      ];

      // Initialize count object
      const counts = {};
      categories.forEach((cat) => {
        counts[cat] = 0;
      });

      // Count from combined data
      combined.forEach((prop) => {
        const category = prop.category || prop.property_type;
        if (categories.includes(category)) {
          counts[category] += 1;
        }
      });

      return counts;
    } catch (error) {
      console.error("Error fetching category counts:", error);
      throw error;
    }
  },

  getPropertyIdAndName: async () => {
    try {
      const properties = await viewPropertyModel.getAllPropertiesRaw();
      const userProperties = await viewPropertyModel.getAllUserPropertiesRaw();

      // Merge both
      const combined = [...properties, ...userProperties];

      return combined.map((prop) => ({
        property_id: prop.property_id,
        name: prop.name || prop.property_name,
      }));
    } catch (error) {
      console.error("Error fetching property IDs:", error);
      throw error;
    }
  },

  getPropertyAddresses: async () => {
    try {
      const properties = await viewPropertyModel.getAllPropertiesRaw();
      const userProperties = await viewPropertyModel.getAllUserPropertiesRaw();

      // Merge both
      const combined = [...properties, ...userProperties];

      // Return property_id + property_address
      return combined.map((prop) => ({
        property_id: prop.property_id,
        property_address: prop.property_address || null,
      }));
    } catch (error) {
      console.error("Error fetching property addresses:", error);
      throw error;
    }
  },

  getApprovedCategoryCounts: async () => {
    try {
      const properties = await viewPropertyModel.getAllPropertiesRaw();
      const userProperties = await viewPropertyModel.getAllUserPropertiesRaw();

      // Merge both
      const combined = [...properties, ...userProperties];

      // Only approved
      const approved = combined.filter(
        (prop) => String(prop.is_approved) === "1"
      );

      // Define categories
      const categories = [
        "Plot",
        "Flat",
        "Constructed House",
        "Constructed Shop",
      ];

      // Initialize counts
      const counts = {};
      categories.forEach((cat) => {
        counts[cat] = 0;
      });

      // Count only approved
      approved.forEach((prop) => {
        const category = prop.category || prop.property_type;
        if (categories.includes(category)) {
          counts[category] += 1;
        }
      });

      // Return as [{}]
      return [counts];
    } catch (error) {
      console.error("Error fetching approved category counts:", error);
      throw error;
    }
  },

  // Get absolute min and max price from both properties and user_properties tables
  getPriceRange: async () => {
    let connection;
    try {
      connection = await db.getConnection();

      // Fetch min & max price from both properties and user_properties tables
      const sql = `
      SELECT 
        MIN(price) AS min_price, 
        MAX(price) AS max_price 
      FROM (
        SELECT price FROM properties WHERE is_approved = 1
        UNION ALL
        SELECT price FROM user_properties WHERE is_approved = 1
      ) AS all_prices
    `;

      const [rows] = await connection.query(sql);
      await connection.release();

      const result = rows[0] || { min_price: null, max_price: null };
      return result;
    } catch (error) {
      if (connection) await connection.release();
      console.error("Error fetching price range:", error);
      throw error;
    }
  },

  // Get like-count for ALL properties (admin + user) using JOIN
  // getAllPropertyLikeCounts: async () => {
  //   try {
  //     const sql = `
  //       -- Admin properties + unka like count
  //       SELECT
  //         'admin' AS source,
  //         p.property_id,
  //         p.name,
  //         p.site_id,
  //         p.site_name,
  //         p.site_status,
  //         p.category,
  //         p.price,
  //         p.square_foot,
  //         p.bedrooms,
  //         p.bathrooms,
  //         p.floor,
  //         p.max_rooms,
  //         p.facing,
  //         p.sale_status,
  //         p.is_approved,
  //         COUNT(clp.id) AS like_count
  //       FROM properties p
  //       LEFT JOIN customer_liked_properties clp
  //         ON clp.property_id = p.property_id
  //         AND clp.user_property_id IS NULL
  //       WHERE p.is_approved = 1
  //       GROUP BY p.property_id

  //       UNION ALL

  //       -- User properties + unka like count
  //       SELECT
  //         'user' AS source,
  //         up.property_id,
  //         up.property_name AS name,
  //         up.site_id,
  //         up.site_name,
  //         up.site_status,
  //         up.category,
  //         up.price,
  //         up.square_foot,
  //         up.bedrooms,
  //         up.bathrooms,
  //         up.floor,
  //         up.max_rooms,
  //         up.facing,
  //         up.sale_status,
  //         up.is_approved,
  //         COUNT(clp2.id) AS like_count
  //       FROM user_properties up
  //       LEFT JOIN customer_liked_properties clp2
  //         ON clp2.user_property_id = up.property_id
  //         AND clp2.property_id IS NULL
  //       WHERE up.is_approved = 1
  //       GROUP BY up.property_id
  //     `;

  //     const [rows] = await db.query(sql);
  //     return rows;
  //   } catch (error) {
  //     console.error("Error fetching property like counts:", error);
  //     throw error;
  //   }
  // },
  getAllPropertyLikeCounts: async () => {
    try {
      const sql = `
      -- Get all approved admin properties with their like counts
      SELECT 
        'admin' AS source,
        p.property_id,
        p.name,
        p.site_id,
        p.site_name, 
        p.site_status,
        p.category,
        p.price,
        p.square_foot,
        p.bedrooms,
        p.bathrooms,
        p.floor,
        p.max_rooms,
        p.facing,
        p.sale_status,
        p.is_approved,
        (SELECT COUNT(*) FROM customer_liked_properties WHERE property_id = p.property_id AND user_property_id IS NULL) AS like_count
      FROM properties p
      WHERE p.is_approved = 1

      UNION ALL

      -- Get all approved user properties with their like counts  
      SELECT 
        'user' AS source,
        up.property_id,
        up.property_name AS name,
        up.site_id,
        up.site_name,
        up.site_status,
        up.category, 
        up.price,
        up.square_foot,
        up.bedrooms,
        up.bathrooms,
        up.floor,
        up.max_rooms,
        up.facing,
        up.sale_status,
        up.is_approved,
        (SELECT COUNT(*) FROM customer_liked_properties WHERE user_property_id = up.property_id AND property_id IS NULL) AS like_count
      FROM user_properties up
      WHERE up.is_approved = 1
      
      ORDER BY property_id
    `;

      const [rows] = await db.query(sql);
      return rows;
    } catch (error) {
      console.error("Error fetching property like counts:", error);
      throw error;
    }
  },
};

module.exports = viewPropertyModel;
