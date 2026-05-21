const db = require("../../config/db");

const textRviewModel = {
  // addTextReview: async (title, description, customer_id) => {
  //   const query = `
  //     INSERT INTO text_review (title, description, customer_id)
  //     VALUES (?, ?, ?)
  //   `;
  //   const [result] = await db.execute(query, [title, description, customer_id]);
  //   return result;
  // },

  // list all the reviews
  // getAllTextReviews: async (page = 1, limit = 10, is_approved = null) => {
  //   const offset = (page - 1) * limit;

  //   let whereClause = "";
  //   const params = [];

  //   if (is_approved !== null) {
  //     whereClause = "WHERE tr.is_approved = ?";
  //     params.push(is_approved);
  //   }

  //   // Get total count
  //   const countQuery = `SELECT COUNT(*) as total FROM text_review tr ${whereClause}`;
  //   const [countResult] = await db.execute(countQuery, params);
  //   const totalItems = countResult[0].total;
  //   const totalPages = Math.ceil(totalItems / limit);

  //   // Prepare params for main query
  //   const queryParams = [...params, limit, offset]; // Spread previous params and append limit & offset

  //   // Get paginated data
  //   const query = `
  //   SELECT
  //     tr.textReview_id,
  //     tr.title,
  //     tr.description,
  //     tr.is_approved,
  //     tr.created_at,
  //     tr.modified_at,
  //     c.customer_id,
  //     c.first_name,
  //     c.last_name,
  //     c.username,
  //     c.email,
  //     c.is_active
  //   FROM text_review AS tr
  //   INNER JOIN customers AS c
  //     ON tr.customer_id = c.customer_id
  //   ${whereClause}
  //   ORDER BY tr.created_at DESC
  //   LIMIT ? OFFSET ?
  // `;

  //   const [rows] = await db.query(query, queryParams);

  //   return {
  //     totalItems,
  //     totalPages,
  //     currentPage: page,
  //     data: rows,
  //   };
  // },

  addTextReview: async (
    title,
    description,
    customer_id,
    property_id = null,
    user_property_id = null
  ) => {
    const query = `
      INSERT INTO text_review (title, description, customer_id, property_id, user_property_id)
      VALUES (?, ?, ?, ?, ?)
    `;
    const [result] = await db.execute(query, [
      title,
      description,
      customer_id,
      property_id,
      user_property_id,
    ]);
    return result;
  },

  // getAllTextReviews: async (
  //   page = 1,
  //   limit = 10,
  //   is_approved = null,
  //   searchValue = ""
  // ) => {
  //   const offset = (page - 1) * limit;

  //   let whereClause = [];
  //   const params = [];

  //   if (is_approved !== null) {
  //     whereClause.push("tr.is_approved = ?");
  //     params.push(is_approved);
  //   }

  //   if (searchValue) {
  //     whereClause.push(
  //       "(c.first_name LIKE ? OR c.last_name LIKE ? OR c.username LIKE ?)"
  //     );
  //     params.push(`%${searchValue}%`, `%${searchValue}%`, `%${searchValue}%`);
  //   }

  //   const whereSQL = whereClause.length
  //     ? "WHERE " + whereClause.join(" AND ")
  //     : "";

  //   // Get total count
  //   const countQuery = `SELECT COUNT(*) as total FROM text_review tr INNER JOIN customers c ON tr.customer_id = c.customer_id ${whereSQL}`;
  //   const [countResult] = await db.execute(countQuery, params);
  //   const totalItems = countResult[0].total;
  //   const totalPages = Math.ceil(totalItems / limit);

  //   // Get paginated data
  //   const queryParams = [...params, limit, offset];

  //   const query = `
  //   SELECT
  //     tr.textReview_id,
  //     tr.title,
  //     tr.description,
  //     tr.is_approved,
  //     tr.created_at,
  //     tr.modified_at,
  //     c.customer_id,
  //     c.first_name,
  //     c.last_name,
  //     c.username,
  //     c.email,
  //     c.is_active
  //   FROM text_review AS tr
  //   INNER JOIN customers AS c
  //     ON tr.customer_id = c.customer_id
  //   ${whereSQL}
  //   ORDER BY tr.created_at DESC
  //   LIMIT ? OFFSET ?
  // `;

  //   const [rows] = await db.query(query, queryParams);

  //   return {
  //     totalItems,
  //     totalPages,
  //     currentPage: page,
  //     data: rows,
  //   };
  // },

  // Toggle is_approved

  getAllTextReviews: async (
    page = 1,
    limit = 10,
    is_approved = null,
    searchValue = ""
  ) => {
    const offset = (page - 1) * limit;

    let whereClause = [];
    const params = [];

    if (is_approved !== null) {
      whereClause.push("tr.is_approved = ?");
      params.push(is_approved);
    }

    if (searchValue) {
      whereClause.push(
        "(c.first_name LIKE ? OR c.last_name LIKE ? OR c.username LIKE ? OR c.email LIKE ?)"
      );
      params.push(`%${searchValue}%`, `%${searchValue}%`, `%${searchValue}% `, `%${searchValue}%`);
    }

    const whereSQL = whereClause.length
      ? "WHERE " + whereClause.join(" AND ")
      : "";

    // Total count
    const countQuery = `
      SELECT COUNT(*) as total
      FROM text_review tr
      INNER JOIN customers c ON tr.customer_id = c.customer_id
      ${whereSQL}
    `;
    const [countResult] = await db.execute(countQuery, params);
    const totalItems = countResult[0].total;
    const totalPages = Math.ceil(totalItems / limit);

    // Paginated data
    const queryParams = [...params, limit, offset];
    const query = `
      SELECT 
        tr.textReview_id,
        tr.title,
        tr.description,
        tr.is_approved,
        tr.created_at,
        tr.modified_at,
        tr.property_id,
        tr.user_property_id,
        c.customer_id,
        c.first_name,
        c.last_name,
        c.username,
        c.email,
        c.is_active
      FROM text_review AS tr
      INNER JOIN customers AS c
        ON tr.customer_id = c.customer_id
      ${whereSQL}
      ORDER BY tr.created_at DESC
      LIMIT ? OFFSET ?
    `;

    const [rows] = await db.query(query, queryParams);

    return {
      totalItems,
      totalPages,
      currentPage: page,
      data: rows,
    };
  },

  toggleIsApproved: async (textReview_id, is_approved) => {
    const query = `
    UPDATE text_review
    SET is_approved = ?
    WHERE textReview_id = ?
  `;
    const [result] = await db.execute(query, [is_approved, textReview_id]);
    return result;
  },

  // Delete review
  deleteReview: async (textReview_id) => {
    const query = `
      DELETE FROM text_review
      WHERE textReview_id = ?
    `;
    const [result] = await db.execute(query, [textReview_id]);
    return result;
  },

  getReviewsByPropertyOrUserProperty: async (
    property_id = null,
    user_property_id = null
  ) => {
    let query = `
    SELECT 
      tr.textReview_id,
      tr.title,
      tr.description,
      tr.is_approved,
      tr.created_at,
      tr.property_id,
      tr.user_property_id,
      c.customer_id,
      c.first_name,
      c.last_name,
      c.username,
      c.email,
      c.is_active
    FROM text_review AS tr
    INNER JOIN customers AS c
      ON tr.customer_id = c.customer_id
  `;

    const params = [];

    if (property_id) {
      query += ` WHERE tr.property_id = ?`;
      params.push(property_id);
    } else if (user_property_id) {
      query += ` WHERE tr.user_property_id = ?`;
      params.push(user_property_id);
    }

    query += ` ORDER BY tr.created_at DESC`;

    const [rows] = await db.execute(query, params);
    return rows;
  },
};

module.exports = textRviewModel;
