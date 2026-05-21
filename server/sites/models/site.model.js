const db = require("../../config/db");

const siteModel = {
  createSites: async (data) => {
    const {
      locality_id,
      locality_name,
      name,
      category,
      min_price,
      max_price,
      description,
      additional_features,
      police_station_coords,
      hospital_coords,
      school_coords,
      railway_station_coords,
      status,
      image_urls, // MULTIPLE IMAGES: Changed to array
      video_url,
      members_id,
      created_by,
    } = data;

    let connection;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      const siteSql = `
        INSERT INTO sites (
          locality_id,
          locality_name,
          name,
          category,
           min_price,
      max_price,
          description,
          additional_features,
          police_station_coords,
          hospital_coords,
          school_coords,
          railway_station_coords,
          status,
          created_by
        )
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
      const siteValues = [
        locality_id,
        locality_name || null,
        name,
        category,
        min_price || null, // NEW
        max_price || null,
        description,
        JSON.stringify(additional_features),
        police_station_coords || null,
        hospital_coords || null,
        school_coords || null,
        railway_station_coords || null,
        status || 1,
        created_by,
      ];

      const [siteResult] = await connection.query(siteSql, siteValues);
      const siteId = siteResult.insertId;

      const assetsToInsert = [];

      // if (image_url) {
      //   assetsToInsert.push({
      //     sql: `INSERT INTO site_assets(s3_url, site_id, type) VALUES (?, ?, 'image')`,
      //     values: [image_url, siteId],
      //   });
      // }

      // MULTIPLE IMAGES: Insert multiple images
      if (image_urls && image_urls.length > 0) {
        for (const image_url of image_urls) {
          await connection.query(
            `INSERT INTO site_assets(s3_url, site_id, type) VALUES (?, ?, 'image')`,
            [image_url, siteId]
          );
        }
      }

      if (video_url) {
        assetsToInsert.push({
          sql: `INSERT INTO site_assets(s3_url, site_id, type) VALUES (?, ?, 'video')`,
          values: [video_url, siteId],
        });
      }

      for (const asset of assetsToInsert) {
        await connection.query(asset.sql, asset.values);
      }

      console.log("members", members_id);
      // members
      if (members_id.length > 0) {
        for (const member of members_id) {
          const memberSql = `INSERT INTO site_team_members(site_id, member_id) VALUES (?, ?)`;
          const memberValues = [siteId, member];
          await connection.query(memberSql, memberValues);
        }
      }

      await connection.commit();
      connection.release();

      return {
        success: true,
        siteId,
      };
    } catch (error) {
      if (connection) {
        await connection.rollback();
        connection.release();
      }
      console.error("Error creating site:", error);
      return {
        success: false,
        message: "Failed to create site and assets",
        error: error.message,
      };
    }
  },

  // list all created sites
  // getFilteredSites: async (filters) => {
  //   try {
  //     const {
  //       isActive,
  //       dateFrom,
  //       dateTo,
  //       orderBy,
  //       siteTypes = [],
  //       siteStatus = [],
  //       searchValue = null,
  //       siteLocation = null,

  //       minPrice = null,
  //       maxPrice = null,
  //       page = 1,
  //       limit = 10,
  //       siteType = null,
  //       singleSiteStatus = null,
  //     } = filters;

  //     console.log("site type outside -> ", siteType);

  //     const offset = (page - 1) * limit;
  //     const whereClauses = ["1 = 1"];
  //     const params = [];

  //     // Filter: is_active
  //     if (isActive !== null) {
  //       whereClauses.push("s.is_active = ?");
  //       params.push(isActive);
  //     }

  //     // Filter: Date Range (custom)
  //     if (dateFrom && dateTo) {
  //       whereClauses.push("DATE(s.created_at) BETWEEN ? AND ?");
  //       params.push(dateFrom, dateTo);
  //     }

  //     // Filter: Category (siteTypes → category column)
  //     const validSiteTypes = Array.isArray(siteTypes)
  //       ? siteTypes.filter((type) => type !== "All")
  //       : [];

  //     if (validSiteTypes.length > 0) {
  //       whereClauses.push(
  //         `s.category IN (${validSiteTypes.map(() => "?").join(", ")})`
  //       );
  //       params.push(...validSiteTypes);
  //     }

  //     // Filter: Status (siteStatus → status column)
  //     const validSiteStatus = Array.isArray(siteStatus)
  //       ? siteStatus.filter((status) => status !== "All")
  //       : [];

  //     if (validSiteStatus.length > 0) {
  //       whereClauses.push(
  //         `s.status IN (${validSiteStatus.map(() => "?").join(", ")})`
  //       );
  //       params.push(...validSiteStatus);
  //     }

  //     // Filter: Single Site Status (exact match)
  //     if (singleSiteStatus && singleSiteStatus.trim() !== "") {
  //       whereClauses.push("LOWER(TRIM(s.status)) = ?");
  //       params.push(singleSiteStatus.trim().toLowerCase());
  //     }
  //     let orderClause = "ORDER BY s.created_at DESC";

  //     // Filter: Order by
  //     if (orderBy === "Newest" || orderBy === "New to Old") {
  //       console.log("inside orderby newest");
  //       orderClause = "ORDER BY s.created_at DESC";
  //     } else if (orderBy === "Oldest" || orderBy === "Old to New") {
  //       orderClause = "ORDER BY s.created_at ASC";
  //     } else if (orderBy === "Last 15 Days") {
  //       whereClauses.push(
  //         "DATE(s.created_at) >= DATE_SUB(CURDATE(), INTERVAL 15 DAY)"
  //       );
  //       orderClause = "ORDER BY s.created_at DESC";
  //     } else if (orderBy === "Last Month") {
  //       whereClauses.push(`
  //       DATE(s.created_at) BETWEEN
  //       DATE_SUB(DATE_FORMAT(CURDATE(), '%Y-%m-01'), INTERVAL 1 MONTH)
  //       AND LAST_DAY(DATE_SUB(CURDATE(), INTERVAL 1 MONTH))
  //     `);
  //       orderClause = "ORDER BY s.created_at DESC";
  //     } else if (orderBy === "Last Year") {
  //       whereClauses.push("YEAR(s.created_at) = YEAR(CURDATE()) - 1");
  //       orderClause = "ORDER BY s.created_at DESC";
  //     } else {
  //       orderClause = "ORDER BY s.created_at DESC"; // default
  //     }

  //     // Filter: Search by name or category
  //     if (searchValue && searchValue.trim() !== "") {
  //       whereClauses.push("(LOWER(s.name) LIKE ? OR LOWER(s.category) LIKE ?)");
  //       const likeValue = `%${searchValue.toLowerCase()}%`;
  //       params.push(likeValue, likeValue);
  //     }

  //     // Filter: Location (locality_name)
  //     if (siteLocation && siteLocation.trim() !== "") {
  //       const location = siteLocation.trim().toLowerCase();
  //       whereClauses.push("LOWER(s.locality_name) LIKE ?");
  //       params.push(`%${location}%`);
  //     }

  //     // Filter: Single Site Type (exact match)
  //     if (siteType && siteType.trim() !== "") {
  //       console.log("single site value ->", siteType);
  //       whereClauses.push("LOWER(TRIM(s.category)) = ?");
  //       params.push(siteType.trim().toLowerCase());
  //     }

  //     // Filter: Price Range (min_price & max_price)
  //     if (minPrice !== null && maxPrice !== null) {
  //       whereClauses.push("s.min_price >= ? AND s.max_price <= ?");
  //       params.push(minPrice, maxPrice);
  //     } else if (minPrice !== null) {
  //       whereClauses.push("s.min_price >= ?");
  //       params.push(minPrice);
  //     } else if (maxPrice !== null) {
  //       whereClauses.push("s.max_price <= ?");
  //       params.push(maxPrice);
  //     }

  //     // Count total items for pagination
  //     const countQuery = `
  //     SELECT COUNT(*) as total
  //     FROM sites s
  //     WHERE ${whereClauses.join(" AND ")}
  //   `;
  //     const [countResult] = await db.query(countQuery, params);
  //     const totalItems = countResult[0].total;
  //     const totalPages = Math.ceil(totalItems / limit);

  //     // Step 1: Paginated site_ids
  //     const siteIdQuery = `
  //     SELECT s.site_id
  //     FROM sites s
  //     WHERE ${whereClauses.join(" AND ")}
  //     ${orderClause}
  //     LIMIT ? OFFSET ?
  //   `;
  //     const siteIdParams = [...params, limit, offset];
  //     const [siteIdRows] = await db.query(siteIdQuery, siteIdParams);
  //     const siteIds = siteIdRows.map((row) => row.site_id);

  //     if (siteIds.length === 0) {
  //       return {
  //         data: [],
  //         totalItems,
  //         totalPages,
  //         currentPage: page,
  //       };
  //     }

  //     // Step 2: Full site + asset data
  //     const placeholders = siteIds.map(() => "?").join(", ");
  //     const finalQuery = `
  //     SELECT
  //       s.site_id,
  //       s.locality_id,
  //       s.locality_name,
  //       s.name,
  //       s.category,
  //       s.min_price,
  //       s.max_price,
  //       s.description,
  //       s.additional_features,
  //       s.police_station_coords,
  //       s.hospital_coords,
  //       s.school_coords,
  //       s.railway_station_coords,
  //       s.status,
  //       s.is_active,
  //       s.created_at,
  //       s.created_by,
  //       a.s3_url,
  //       a.type
  //     FROM sites s
  //     LEFT JOIN site_assets a ON s.site_id = a.site_id
  //     WHERE s.site_id IN (${placeholders})
  //   `;
  //     const [rows] = await db.query(finalQuery, siteIds);

  //     // MULTIPLE IMAGES: Grouping result by site_id with image_urls array
  //     const siteMap = new Map();

  //     for (const row of rows) {
  //       if (!siteMap.has(row.site_id)) {
  //         let parsedFeatures = [];
  //         try {
  //           parsedFeatures = JSON.parse(row.additional_features || "[]");
  //         } catch (err) {
  //           console.error(
  //             "Invalid JSON in additional_features for site_id:",
  //             row.site_id,
  //             row.additional_features
  //           );
  //           parsedFeatures = [];
  //         }

  //         siteMap.set(row.site_id, {
  //           site_id: row.site_id,
  //           locality_id: row.locality_id,
  //           locality_name: row.locality_name,
  //           name: row.name,
  //           category: row.category,
  //           description: row.description,
  //           min_price: row.min_price,
  //           max_price: row.max_price,
  //           additional_features: parsedFeatures,
  //           police_station_coords: row.police_station_coords,
  //           hospital_coords: row.hospital_coords,
  //           school_coords: row.school_coords,
  //           railway_station_coords: row.railway_station_coords,
  //           status: row.status,
  //           is_active: row.is_active,
  //           created_at: row.created_at,
  //           created_by: row.created_by,
  //           image_urls: [], // MULTIPLE IMAGES: Changed to array
  //           video_url: null,
  //         });
  //       }

  //       const site = siteMap.get(row.site_id);
  //       // MULTIPLE IMAGES: Push images to array instead of single assignment
  //       if (row.type === "image") {
  //         site.image_urls.push(row.s3_url);
  //       }
  //       if (row.type === "video" && !site.video_url) {
  //         site.video_url = row.s3_url;
  //       }
  //     }

  //     return {
  //       data: Array.from(siteMap.values()),
  //       totalItems,
  //       totalPages,
  //       currentPage: page,
  //     };
  //   } catch (error) {
  //     console.error("Error filtering sites:", error);
  //     throw error;
  //   }
  // },

  // models/siteModel.js (or wherever your model lives)
  // models/site.model.js (replace or update your existing getFilteredSites)
  getFilteredSites: async (filters) => {
    try {
      const {
        isActive,
        dateFrom,
        dateTo,
        orderBy,
        siteTypes = [],
        siteStatus = [],
        searchValue = null,
        siteLocation = null,
        minPrice = null,
        maxPrice = null,
        page = 1,
        limit = 10,
        siteType = null,
        singleSiteStatus = null,
        login_user_id = null, // <-- added
      } = filters;

      const offset = (page - 1) * limit;
      const whereClauses = ["1 = 1"];
      const params = [];

      // USER-BASED FILTER:
      // If login_user_id is provided and not 1, restrict to created_by = login_user_id.
      if (
        login_user_id !== null &&
        login_user_id !== undefined &&
        Number(login_user_id) !== 1
      ) {
        whereClauses.push("s.created_by = ?");
        params.push(Number(login_user_id));
      }

      // Filter: is_active
      if (isActive !== null && isActive !== undefined) {
        whereClauses.push("s.is_active = ?");
        params.push(isActive);
      }

      // Filter: Date Range (custom)
      if (dateFrom && dateTo) {
        whereClauses.push("DATE(s.created_at) BETWEEN ? AND ?");
        params.push(dateFrom, dateTo);
      }

      // Filter: Category (siteTypes → category column)
      const validSiteTypes = Array.isArray(siteTypes)
        ? siteTypes.filter((type) => type !== "All")
        : [];

      if (validSiteTypes.length > 0) {
        whereClauses.push(
          `s.category IN (${validSiteTypes.map(() => "?").join(", ")})`
        );
        params.push(...validSiteTypes);
      }

      // Filter: Status (siteStatus → status column)
      const validSiteStatus = Array.isArray(siteStatus)
        ? siteStatus.filter((status) => status !== "All")
        : [];

      if (validSiteStatus.length > 0) {
        whereClauses.push(
          `s.status IN (${validSiteStatus.map(() => "?").join(", ")})`
        );
        params.push(...validSiteStatus);
      }

      // Filter: Single Site Status (exact match)
      if (singleSiteStatus && singleSiteStatus.trim() !== "") {
        whereClauses.push("LOWER(TRIM(s.status)) = ?");
        params.push(singleSiteStatus.trim().toLowerCase());
      }

      let orderClause = "ORDER BY s.created_at DESC";

      // Filter: Order by
      if (orderBy === "Newest" || orderBy === "New to Old") {
        orderClause = "ORDER BY s.created_at DESC";
      } else if (orderBy === "Oldest" || orderBy === "Old to New") {
        orderClause = "ORDER BY s.created_at ASC";
      } else if (orderBy === "Last 15 Days") {
        whereClauses.push(
          "DATE(s.created_at) >= DATE_SUB(CURDATE(), INTERVAL 15 DAY)"
        );
        orderClause = "ORDER BY s.created_at DESC";
      } else if (orderBy === "Last Month") {
        whereClauses.push(`
        DATE(s.created_at) BETWEEN 
        DATE_SUB(DATE_FORMAT(CURDATE(), '%Y-%m-01'), INTERVAL 1 MONTH) 
        AND LAST_DAY(DATE_SUB(CURDATE(), INTERVAL 1 MONTH))
      `);
        orderClause = "ORDER BY s.created_at DESC";
      } else if (orderBy === "Last Year") {
        whereClauses.push("YEAR(s.created_at) = YEAR(CURDATE()) - 1");
        orderClause = "ORDER BY s.created_at DESC";
      } else {
        orderClause = "ORDER BY s.created_at DESC"; // default
      }

      // Filter: Search by name or category
      if (searchValue && searchValue.trim() !== "") {
        whereClauses.push("(LOWER(s.name) LIKE ? OR LOWER(s.category) LIKE ?)");
        const likeValue = `%${searchValue.toLowerCase()}%`;
        params.push(likeValue, likeValue);
      }

      // Filter: Location (locality_name)
      if (siteLocation && siteLocation.trim() !== "") {
        const location = siteLocation.trim().toLowerCase();
        whereClauses.push("LOWER(s.locality_name) LIKE ?");
        params.push(`%${location}%`);
      }

      // Filter: Single Site Type (exact match)
      if (siteType && siteType.trim() !== "") {
        whereClauses.push("LOWER(TRIM(s.category)) = ?");
        params.push(siteType.trim().toLowerCase());
      }

      // Filter: Price Range (min_price & max_price)
      if (minPrice !== null && maxPrice !== null) {
        whereClauses.push("s.min_price >= ? AND s.max_price <= ?");
        params.push(minPrice, maxPrice);
      } else if (minPrice !== null) {
        whereClauses.push("s.min_price >= ?");
        params.push(minPrice);
      } else if (maxPrice !== null) {
        whereClauses.push("s.max_price <= ?");
        params.push(maxPrice);
      }

      // Count total items for pagination
      const countQuery = `
      SELECT COUNT(*) as total
      FROM sites s
      WHERE ${whereClauses.join(" AND ")}
    `;
      const [countResult] = await db.query(countQuery, params);
      const totalItems = countResult[0].total;
      const totalPages = Math.ceil(totalItems / limit);

      // Step 1: Paginated site_ids
      const siteIdQuery = `
      SELECT s.site_id
      FROM sites s
      WHERE ${whereClauses.join(" AND ")}
      ${orderClause}
      LIMIT ? OFFSET ?
    `;
      const siteIdParams = [...params, limit, offset];
      const [siteIdRows] = await db.query(siteIdQuery, siteIdParams);
      const siteIds = siteIdRows.map((row) => row.site_id);

      if (siteIds.length === 0) {
        return {
          data: [],
          totalItems,
          totalPages,
          currentPage: page,
        };
      }

      // Step 2: Full site + asset data
      const placeholders = siteIds.map(() => "?").join(", ");
      const finalQuery = `
      SELECT 
        s.site_id,
        s.locality_id,
        s.locality_name,
        s.name,
        s.category,
        s.min_price,
        s.max_price,
        s.description,
        s.additional_features,
        s.police_station_coords,
        s.hospital_coords,
        s.school_coords,
        s.railway_station_coords,
        s.status,
        s.is_active,
        s.created_at,
        s.created_by,
        a.s3_url,
        a.type
      FROM sites s
      LEFT JOIN site_assets a ON s.site_id = a.site_id
      WHERE s.site_id IN (${placeholders})
    `;
      const [rows] = await db.query(finalQuery, siteIds);

      // MULTIPLE IMAGES: Grouping result by site_id with image_urls array
      const siteMap = new Map();

      for (const row of rows) {
        if (!siteMap.has(row.site_id)) {
          let parsedFeatures = [];
          try {
            parsedFeatures = JSON.parse(row.additional_features || "[]");
          } catch (err) {
            console.error(
              "Invalid JSON in additional_features for site_id:",
              row.site_id,
              row.additional_features
            );
            parsedFeatures = [];
          }

          siteMap.set(row.site_id, {
            site_id: row.site_id,
            locality_id: row.locality_id,
            locality_name: row.locality_name,
            name: row.name,
            category: row.category,
            description: row.description,
            min_price: row.min_price,
            max_price: row.max_price,
            additional_features: parsedFeatures,
            police_station_coords: row.police_station_coords,
            hospital_coords: row.hospital_coords,
            school_coords: row.school_coords,
            railway_station_coords: row.railway_station_coords,
            status: row.status,
            is_active: row.is_active,
            created_at: row.created_at,
            created_by: row.created_by,
            image_urls: [],
            video_url: null,
          });
        }

        const site = siteMap.get(row.site_id);
        if (row.type === "image") {
          site.image_urls.push(row.s3_url);
        }
        if (row.type === "video" && !site.video_url) {
          site.video_url = row.s3_url;
        }
      }

      return {
        data: Array.from(siteMap.values()),
        totalItems,
        totalPages,
        currentPage: page,
      };
    } catch (error) {
      console.error("Error filtering sites:", error);
      throw error;
    }
  },

  getSingleSiteDetailById: async (site_id) => {
    try {
      const sql = `
    SELECT 
      s.site_id,
      s.locality_id,
      s.locality_name,
      s.name,
      s.category,
      s.min_price,
      s.max_price,
      s.description,
      s.additional_features,
      s.police_station_coords,
      s.hospital_coords,
      s.school_coords,
      s.railway_station_coords,
      s.status,
      s.created_at,
      s.created_by,
      a.s3_url,
      a.type,
     COALESCE(
  JSON_ARRAYAGG(
    JSON_OBJECT(
      'member_id', et.engineer_id,
      'member_name', et.engineer_name,
      'specialization', et.specialization,
      'phone_no', et.phone_no,
      'location', et.location,
      'experiance', et.experiance,
      's3_url', ea.s3_url
    )
  ), 
  JSON_ARRAY()
) AS team_members
FROM sites s
LEFT JOIN site_assets a ON s.site_id = a.site_id
LEFT JOIN site_team_members st ON s.site_id = st.site_id
LEFT JOIN engineers_table et ON st.member_id = et.engineer_id
LEFT JOIN engineer_assets ea 
  ON ea.engineer_id = et.engineer_id AND ea.type = 'image'
WHERE s.site_id = ?

    GROUP BY 
      s.site_id, s.locality_id, s.locality_name, s.name, s.category, 
      s.description, s.additional_features, s.police_station_coords, 
      s.hospital_coords, s.school_coords, s.railway_station_coords, 
      s.status, s.created_at, a.s3_url, a.type;
  `;

      const [rows] = await db.query(sql, [site_id]);

      if (rows.length === 0) {
        return null;
      }

      // Handle team_members parsing safely
      let teamMembers = [];
      try {
        // If team_members is already a JavaScript array, use it directly
        // If it's a string, parse it as JSON
        teamMembers =
          typeof rows[0].team_members === "string"
            ? JSON.parse(rows[0].team_members || "[]")
            : rows[0].team_members || [];
      } catch (error) {
        console.error("Error parsing team_members:", error);
        teamMembers = [];
      }

      // Filter out any null or invalid entries
      teamMembers = teamMembers.filter(
        (member) => member && typeof member === "object" && member.member_id
      );

      const site = {
        site_id: rows[0].site_id,
        locality_id: rows[0].locality_id,
        locality_name: rows[0].locality_name,
        name: rows[0].name,
        category: rows[0].category,
        min_price: rows[0].min_price,
        max_price: rows[0].max_price,
        description: rows[0].description,
        additional_features: JSON.parse(rows[0].additional_features || "[]"),
        police_station_coords: rows[0].police_station_coords,
        hospital_coords: rows[0].hospital_coords,
        school_coords: rows[0].school_coords,
        railway_station_coords: rows[0].railway_station_coords,
        status: rows[0].status,
        created_at: rows[0].created_at,
        created_by: rows[0].created_by,
        image_urls: [], // MULTIPLE IMAGES: Changed to array
        video_url: null,
        team_members: teamMembers,
      };

      // MULTIPLE IMAGES: Handle assets - push images to array
      for (const row of rows) {
        if (row.type === "image") {
          site.image_urls.push(row.s3_url);
        } else if (row.type === "video") {
          site.video_url = row.s3_url;
        }
      }

      return site;
    } catch (error) {
      console.error("Error fetching site detail:", error);
      throw error;
    }
  },

  // deleteSiteById in site.model.js
  deleteSiteById: async (site_id) => {
    let connection;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      // 4. Delete from site_assets
      await connection.query(`DELETE FROM site_assets WHERE site_id = ?`, [
        site_id,
      ]);

      // 6. Finally, delete from sites
      const [result] = await connection.query(
        `DELETE FROM sites WHERE site_id = ?`,
        [site_id]
      );

      await connection.commit();
      return result.affectedRows > 0;
    } catch (error) {
      if (connection) await connection.rollback();
      throw error;
    } finally {
      if (connection) connection.release();
    }
  },

  toggleSwitchStatusById: async (site_id, is_active) => {
    try {
      const sql = `UPDATE sites SET is_active = ? WHERE site_id = ?`;
      const [result] = await db.query(sql, [is_active, site_id]);

      if (result.affectedRows === 0) {
        return { success: false, message: "Site not found or update failed" };
      }
      // changes
      return {
        success: true,
        message: "Site status updated",
        data: { site_id, is_active },
      };
    } catch (error) {
      console.error("Error toggling is_active:", error);
      return {
        success: false,
        message: "Database error",
        error: error.message,
      };
    }
  },

  getAllSiteNames: async () => {
    try {
      const [rows] = await db.query(
        `SELECT site_id, name FROM sites ORDER BY name ASC`
      );
      return rows;
    } catch (error) {
      console.error("Error in getAllSiteNames:", error);
      throw error;
    }
  },

  editSite: async (data) => {
    const {
      site_id,
      locality_id,
      locality_name,
      name,
      category,
      min_price,
      max_price,
      description,
      additional_features,
      police_station_coords,
      hospital_coords,
      school_coords,
      railway_station_coords,
      status,
      image_urls, // MULTIPLE IMAGES: Changed from image_url to image_urls
      video_url,
      members_id,
    } = data;

    let connection;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      // 1. Update main site table (skip undefined fields)
      const updateFields = [];
      const updateValues = [];

      if (locality_id !== undefined) {
        updateFields.push("locality_id = ?");
        updateValues.push(locality_id);
      }
      if (locality_name !== undefined) {
        updateFields.push("locality_name = ?");
        updateValues.push(locality_name);
      }
      if (name !== undefined) {
        updateFields.push("name = ?");
        updateValues.push(name);
      }
      if (category !== undefined) {
        updateFields.push("category = ?");
        updateValues.push(category);
      }
      if (min_price !== undefined) {
        updateFields.push("min_price = ?");
        updateValues.push(min_price);
      }
      if (max_price !== undefined) {
        updateFields.push("max_price = ?");
        updateValues.push(max_price);
      }

      if (description !== undefined) {
        updateFields.push("description = ?");
        updateValues.push(description);
      }
      if (additional_features !== undefined) {
        updateFields.push("additional_features = ?");
        updateValues.push(JSON.stringify(additional_features));
      }
      if (police_station_coords !== undefined) {
        updateFields.push("police_station_coords = ?");
        updateValues.push(police_station_coords);
      }
      if (hospital_coords !== undefined) {
        updateFields.push("hospital_coords = ?");
        updateValues.push(hospital_coords);
      }
      if (school_coords !== undefined) {
        updateFields.push("school_coords = ?");
        updateValues.push(school_coords);
      }
      if (railway_station_coords !== undefined) {
        updateFields.push("railway_station_coords = ?");
        updateValues.push(railway_station_coords);
      }
      if (status !== undefined) {
        updateFields.push("status = ?");
        updateValues.push(status);
      }

      if (updateFields.length > 0) {
        const sql = `UPDATE sites SET ${updateFields.join(
          ", "
        )} WHERE site_id = ?`;
        await connection.query(sql, [...updateValues, site_id]);
      }

      // // 2. Update assets only if new ones provided
      // if (image_url) {
      //   await connection.query(
      //     `DELETE FROM site_assets WHERE site_id = ? AND type = 'image'`,
      //     [site_id]
      //   );
      //   await connection.query(
      //     `INSERT INTO site_assets(s3_url, site_id, type) VALUES (?, ?, 'image')`,
      //     [image_url, site_id]
      //   );
      // }

      // MULTIPLE IMAGES: Handle multiple image updates
      if (image_urls !== undefined) {
        // Delete all existing images
        await connection.query(
          `DELETE FROM site_assets WHERE site_id = ? AND type = 'image'`,
          [site_id]
        );

        // Insert new images
        if (image_urls.length > 0) {
          for (const image_url of image_urls) {
            await connection.query(
              `INSERT INTO site_assets(s3_url, site_id, type) VALUES (?, ?, 'image')`,
              [image_url, site_id]
            );
          }
        }
      }

      if (video_url) {
        await connection.query(
          `DELETE FROM site_assets WHERE site_id = ? AND type = 'video'`,
          [site_id]
        );
        await connection.query(
          `INSERT INTO site_assets(s3_url, site_id, type) VALUES (?, ?, 'video')`,
          [video_url, site_id]
        );
      }

      // 3. Update team members only if provided
      if (Array.isArray(members_id)) {
        await connection.query(
          `DELETE FROM site_team_members WHERE site_id = ?`,
          [site_id]
        );
        for (const member of members_id) {
          await connection.query(
            `INSERT INTO site_team_members(site_id, member_id) VALUES (?, ?)`,
            [site_id, member]
          );
        }
      }

      await connection.commit();
      connection.release();

      return {
        success: true,
        message: "Site updated successfully",
        data: { site_id },
      };
    } catch (error) {
      if (connection) {
        await connection.rollback();
        connection.release();
      }
      console.error("Error editing site:", error);
      return {
        success: false,
        message: "Failed to edit site",
        error: error.message,
      };
    }
  },

  // getSitesByLocalityId
  getSitesByLocalityId: async (locality_id) => {
    try {
      const [rows] = await db.query(
        `SELECT site_id, name FROM sites WHERE locality_id = ?`,
        [locality_id]
      );
      return rows;
    } catch (error) {
      console.error("Error fetching sites by locality ID:", error);
      throw error;
    }
  },

  // get related sites with complet details
  getSitesByLocalityIdWithDetails: async (locality_id) => {
    try {
      const sql = `
      SELECT 
        s.site_id,
        s.locality_id,
        s.locality_name,
        s.name,
        s.category,
        s.min_price,
        s.max_price,
        s.description,
        s.additional_features,
        s.police_station_coords,
        s.hospital_coords,
        s.school_coords,
        s.railway_station_coords,
        s.status,
        s.created_at,
        a.s3_url,
        a.type,
        COALESCE(
          JSON_ARRAYAGG(
            JSON_OBJECT(
              'member_id', et.engineer_id,
              'member_name', et.engineer_name,
              'specialization', et.specialization,
              'phone_no', et.phone_no
            )
          ), 
          JSON_ARRAY()
        ) AS team_members
      FROM sites s
      LEFT JOIN site_assets a ON s.site_id = a.site_id
      LEFT JOIN site_team_members st ON s.site_id = st.site_id
      LEFT JOIN engineers_table et ON st.member_id = et.engineer_id
      WHERE s.locality_id = ?
      GROUP BY 
        s.site_id, s.locality_id, s.locality_name, s.name, s.category, 
        s.min_price, s.max_price, s.description, s.additional_features, 
        s.police_station_coords, s.hospital_coords, s.school_coords, 
        s.railway_station_coords, s.status, s.created_at, a.s3_url, a.type
      ORDER BY s.created_at DESC
    `;

      const [rows] = await db.query(sql, [locality_id]);

      if (rows.length === 0) {
        return [];
      }

      // Group sites by site_id to handle multiple assets
      const siteMap = new Map();

      for (const row of rows) {
        if (!siteMap.has(row.site_id)) {
          // Parse team_members safely
          let teamMembers = [];
          try {
            teamMembers =
              typeof row.team_members === "string"
                ? JSON.parse(row.team_members || "[]")
                : row.team_members || [];
          } catch (error) {
            console.error(
              "Error parsing team_members for site:",
              row.site_id,
              error
            );
            teamMembers = [];
          }

          // Filter out any null or invalid entries
          teamMembers = teamMembers.filter(
            (member) => member && typeof member === "object" && member.member_id
          );

          // Parse additional_features safely
          let parsedFeatures = [];
          try {
            parsedFeatures = JSON.parse(row.additional_features || "[]");
          } catch (error) {
            console.error(
              "Error parsing additional_features for site:",
              row.site_id,
              error
            );
            parsedFeatures = [];
          }

          siteMap.set(row.site_id, {
            site_id: row.site_id,
            locality_id: row.locality_id,
            locality_name: row.locality_name,
            name: row.name,
            category: row.category,
            min_price: row.min_price,
            max_price: row.max_price,
            description: row.description,
            additional_features: parsedFeatures,
            police_station_coords: row.police_station_coords,
            hospital_coords: row.hospital_coords,
            school_coords: row.school_coords,
            railway_station_coords: row.railway_station_coords,
            status: row.status,
            created_at: row.created_at,
            image_url: null,
            video_url: null,
            team_members: teamMembers,
          });
        }

        const site = siteMap.get(row.site_id);

        // Handle assets
        if (row.type === "image" && !site.image_url) {
          site.image_url = row.s3_url;
        }
        if (row.type === "video" && !site.video_url) {
          site.video_url = row.s3_url;
        }
      }

      return Array.from(siteMap.values());
    } catch (error) {
      console.error("Error fetching sites by locality ID with details:", error);
      throw error;
    }
  },

  getCategoryCountsByLocalityId: async (locality_id) => {
    try {
      const sql = `
        SELECT 
          category,
          COUNT(*) as count
        FROM sites 
        WHERE locality_id = ? 
          AND category IN ('Commercial Shop', 'Constructed House', 'Flat', 'Plot')
        GROUP BY category
        ORDER BY 
          CASE category
            WHEN 'Commercial Shop' THEN 1
            WHEN 'Constructed House' THEN 2
            WHEN 'Flat' THEN 3
            WHEN 'Plot' THEN 4
          END
      `;

      const [rows] = await db.query(sql, [locality_id]);

      // Define all expected categories
      const allCategories = [
        { type: "Commercial Shop", count: 0 },
        { type: "Constructed House", count: 0 },
        { type: "Flat", count: 0 },
        { type: "Plot", count: 0 },
      ];

      // Create a map for easy lookup
      const categoryMap = new Map();
      rows.forEach((row) => {
        categoryMap.set(row.category, row.count);
      });

      // Merge results with all categories
      const result = allCategories.map((category) => ({
        type: category.type,
        count: categoryMap.get(category.type) || 0,
      }));

      return result;
    } catch (error) {
      console.error("Error fetching category counts:", error);
      throw error;
    }
  },
};

module.exports = siteModel;
