const db = require("../../config/db");

const categoryModel = {
  createCategory: async (category_title, description) => {
    const query = `
      INSERT INTO category_table (category_title, description)
      VALUES (?, ?)
    `;
    const [result] = await db.execute(query, [category_title, description]);
    return result;
  },

  // getAllCategories: async (page, limit, dateFrom, dateTo, searchValue) => {
  //   const offset = (page - 1) * limit;

  //   let query = `SELECT * FROM category_table`;
  //   let countQuery = `SELECT COUNT(*) as total FROM category_table`;
  //   let conditions = [];
  //   let queryParams = [];
  //   let countParams = [];

  //   // Handle date range
  //   if (dateFrom && dateTo) {
  //     conditions.push(`DATE(created_at) BETWEEN ? AND ?`);
  //     queryParams.push(dateFrom, dateTo);
  //     countParams.push(dateFrom, dateTo);
  //   }

  //   //  Handle searchValue (search by category title)
  //   if (searchValue) {
  //     conditions.push(`LOWER(category_title) LIKE ?`);
  //     queryParams.push(`%${searchValue.toLowerCase()}%`);
  //     countParams.push(`%${searchValue.toLowerCase()}%`);
  //   }

  //   // Add conditions if they exist
  //   if (conditions.length > 0) {
  //     query += ` WHERE ` + conditions.join(" AND ");
  //     countQuery += ` WHERE ` + conditions.join(" AND ");
  //   }

  //   // Get total count first
  //   const [countResult] = await db.execute(countQuery, countParams);
  //   const totalItems = countResult[0].total;
  //   const totalPages = Math.ceil(totalItems / limit);

  //   // Apply pagination (LIMIT and OFFSET must be numbers, not prepared params)
  //   query += ` ORDER BY created_at DESC LIMIT ${limit} OFFSET ${offset}`;

  //   // Execute the final query (no params for LIMIT/OFFSET)
  //   const [rows] = await db.execute(query, queryParams);

  //   return {
  //     data: rows,
  //     pagination: {
  //       totalItems,
  //       totalPages,
  //       currentPage: page,
  //     },
  //   };
  // },

  getAllCategories: async (
    page,
    limit,
    dateFrom,
    dateTo,
    searchValue,
    login_user_id = null,
    role = "STAFF"
  ) => {
    const offset = (page - 1) * limit;

    let query = `SELECT * FROM category_table`;
    let countQuery = `SELECT COUNT(*) as total FROM category_table`;
    let conditions = [];
    let queryParams = [];
    let countParams = [];

    // Handle date range
    if (dateFrom && dateTo) {
      conditions.push(`DATE(created_at) BETWEEN ? AND ?`);
      queryParams.push(dateFrom, dateTo);
      countParams.push(dateFrom, dateTo);
    }

    // Handle searchValue (search by category title)
    if (searchValue) {
      conditions.push(`LOWER(category_title) LIKE ?`);
      queryParams.push(`%${searchValue.toLowerCase()}%`);
      countParams.push(`%${searchValue.toLowerCase()}%`);
    }

    // 🔹 NEW: ROLE + CREATED_BY LOGIC (EXACTLY LIKE SERVICES)
    // ROOT → see all categories
    // STAFF → only own categories (created_by = login_user_id)
    if (role === "STAFF" && login_user_id) {
      conditions.push(`created_by = ?`);
      queryParams.push(login_user_id);
      countParams.push(login_user_id);
    }

    // Add conditions if they exist
    if (conditions.length > 0) {
      query += ` WHERE ` + conditions.join(" AND ");
      countQuery += ` WHERE ` + conditions.join(" AND ");
    }

    // Get total count first
    const [countResult] = await db.execute(countQuery, countParams);
    const totalItems = countResult[0].total;
    const totalPages = Math.ceil(totalItems / limit);

    // Apply pagination (LIMIT and OFFSET must be numbers, not prepared params)
    query += ` ORDER BY created_at DESC LIMIT ${limit} OFFSET ${offset}`;

    // Execute the final query (no params for LIMIT/OFFSET)
    const [rows] = await db.execute(query, queryParams);

    return {
      data: rows,
      pagination: {
        totalItems,
        totalPages,
        currentPage: page,
      },
    };
  },

  deleteCategory: async (categoryId) => {
    // First, check if the category exists
    const checkQuery = `SELECT * FROM category_table WHERE category_id = ?`;
    const [category] = await db.execute(checkQuery, [categoryId]);

    if (category.length === 0) {
      throw new Error("Category not found");
    }

    // If it exists, proceed with deletion
    const deleteQuery = `DELETE FROM category_table WHERE category_id = ?`;
    const [result] = await db.execute(deleteQuery, [categoryId]);

    return result.affectedRows > 0; // Returns true if deleted successfully
  },

  updateCategory: async (categoryId, category_title, description) => {
    // Check if the category exists
    const checkQuery = `SELECT * FROM category_table WHERE category_id = ?`;
    const [category] = await db.execute(checkQuery, [categoryId]);

    if (category.length === 0) {
      throw new Error("Category not found");
    }

    // Update the category
    const updateQuery = `
      UPDATE category_table 
      SET 
        category_title = ?, 
        description = ?
      WHERE category_id = ?
    `;
    const [result] = await db.execute(updateQuery, [
      category_title,
      description,
      categoryId,
    ]);

    return result.affectedRows > 0;
  },

  // single category details model
  getSingleCategory: async (categoryId) => {
    const query = `SELECT * FROM category_table WHERE category_id = ?`;
    const [category] = await db.execute(query, [categoryId]);

    if (category.length === 0) {
      throw new Error("Category not found");
    }

    return category[0]; // Return the first (and only) matching category
  },

  // complete the getCategories to take array of category title only
  getCategories: async () => {
    const query = `SELECT category_title FROM category_table ORDER BY created_at DESC`;
    const [categories] = await db.execute(query);
    return categories;
  },
};

module.exports = categoryModel;
