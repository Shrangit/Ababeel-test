const db = require("../../config/db");

const brandModels = {
  addBrand: async ({ brand_name, image_url, link_item }) => {
    const query = `
      INSERT INTO brand_table (brand_name, image_url, link_item)
      VALUES (?, ?, ?)
    `;
    const [result] = await db.execute(query, [
      brand_name,
      image_url,
      link_item,
    ]);
    return result;
  },

  // getAllBrands: async (page = 1, limit = 10, filters = {}) => {
  //   const pageInt = parseInt(page, 10) || 1;
  //   const limitInt = parseInt(limit, 10) || 10;
  //   const offset = (pageInt - 1) * limitInt;

  //   const whereConditions = [];
  //   const params = [];

  //   // Date range filter
  //   if (filters.from_date && filters.to_date) {
  //     whereConditions.push(`DATE(created_at) BETWEEN ? AND ?`);
  //     params.push(filters.from_date, filters.to_date);
  //   }

  //   // Construction item filter
  //   if (filters.construction_item) {
  //     whereConditions.push(`link_item = ?`);
  //     params.push(filters.construction_item);
  //   }

  //   // Search filter for brand_name or link_item
  //   if (filters.searchValue) {
  //     whereConditions.push(`(brand_name LIKE ? OR link_item LIKE ?)`);
  //     const searchTerm = `%${filters.searchValue}%`;
  //     params.push(searchTerm, searchTerm);
  //   }

  //   const whereClause =
  //     whereConditions.length > 0
  //       ? `WHERE ${whereConditions.join(" AND ")}`
  //       : "";

  //   const [data] = await db.query(
  //     `SELECT * FROM brand_table ${whereClause} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
  //     [...params, limitInt, offset]
  //   );

  //   const [[{ total }]] = await db.query(
  //     `SELECT COUNT(*) AS total FROM brand_table ${whereClause}`,
  //     params
  //   );

  //   return {
  //     brands: data,
  //     pagination: {
  //       totalItems: total,
  //       currentPage: pageInt,
  //       totalPages: Math.ceil(total / limitInt),
  //     },
  //   };
  // },

  getAllBrands: async (
    page = 1,
    limit = 10,
    filters = {},
    login_user_id = null,
    role = "STAFF"
  ) => {
    const pageInt = parseInt(page, 10) || 1;
    const limitInt = parseInt(limit, 10) || 10;
    const offset = (pageInt - 1) * limitInt;

    const whereConditions = [];
    const params = [];

    // Date range filter
    if (filters.from_date && filters.to_date) {
      whereConditions.push(`DATE(created_at) BETWEEN ? AND ?`);
      params.push(filters.from_date, filters.to_date);
    }

    // Construction item filter
    if (filters.construction_item) {
      whereConditions.push(`link_item = ?`);
      params.push(filters.construction_item);
    }

    // Search filter for brand_name or link_item
    if (filters.searchValue) {
      whereConditions.push(`(brand_name LIKE ? OR link_item LIKE ?)`);
      const searchTerm = `%${filters.searchValue}%`;
      params.push(searchTerm, searchTerm);
    }

    // 🔹 ROLE + CREATED_BY LOGIC (ONLY ADDITION)
    // ROOT → see all brands
    // STAFF → only own brands
    if (role === "STAFF" && login_user_id) {
      whereConditions.push(`created_by = ?`);
      params.push(login_user_id);
    }

    const whereClause =
      whereConditions.length > 0
        ? `WHERE ${whereConditions.join(" AND ")}`
        : "";

    const [data] = await db.query(
      `SELECT * FROM brand_table ${whereClause} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
      [...params, limitInt, offset]
    );

    const [[{ total }]] = await db.query(
      `SELECT COUNT(*) AS total FROM brand_table ${whereClause}`,
      params
    );

    return {
      brands: data,
      pagination: {
        totalItems: total,
        currentPage: pageInt,
        totalPages: Math.ceil(total / limitInt),
      },
    };
  },

  async deleteBrandItemById(id) {
    const query = `DELETE FROM brand_table WHERE brand_id = ?`;
    const [result] = await db.execute(query, [id]);
    return result;
  },

  updateBrandById: async (id, { brand_name, image_url, link_item }) => {
    // First, fetch current brand to preserve existing image_url if not passed
    const [[existingBrand]] = await db.execute(
      `SELECT * FROM brand_table WHERE brand_id = ?`,
      [id]
    );

    if (!existingBrand) {
      return null; // brand not found
    }

    // Preserve existing image_url if not provided
    const updatedImageUrl = image_url || existingBrand.image_url;

    const updateQuery = `
    UPDATE brand_table
    SET brand_name = ?, image_url = ?, link_item = ?
    WHERE brand_id = ?
  `;

    const [result] = await db.execute(updateQuery, [
      brand_name,
      updatedImageUrl,
      link_item,
      id,
    ]);

    return result;
  },

  getBrandById: async (id) => {
    const query = `SELECT * FROM brand_table WHERE brand_id = ?`;
    const [rows] = await db.execute(query, [id]);
    return rows[0];
  },

  // here i want getBrandNames model
  getBrandNames: async () => {
    const [rows] = await db.query("SELECT brand_name FROM brand_table");
    return rows.map((row) => row.brand_name);
  },
};

module.exports = brandModels;
