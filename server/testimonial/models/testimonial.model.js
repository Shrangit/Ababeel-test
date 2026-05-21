const db = require("../../config/db");

const testimonialModel = {
  async createTestimonial(data) {
    const {
      id,
      property_name,
      customer_name,
      property_id,
      rating,
      description,
      image_url, // this may be null or undefined
      is_approved,
      created_by,
    } = data;

    let result;

    if (id) {
      // Build dynamic update query
      let updateQuery = `
      UPDATE testimonials SET
        property_name = ?,
        customer_name = ?,
        property_id = ?,
        rating = ?,
        description = ?,
        is_approved = ?,
        created_by = ?
    `;

      const updateValues = [
        property_name,
        customer_name,
        property_id,
        rating,
        description,
        is_approved,
        created_by,
      ];

      if (image_url) {
        updateQuery += `, image_url = ?`;
        updateValues.push(image_url);
      }

      updateQuery += ` WHERE id = ?`;
      updateValues.push(id);

      [result] = await db.execute(updateQuery, updateValues);
    } else {
      // Insert new testimonial
      const insertQuery = `
      INSERT INTO testimonials 
      (property_name, customer_name, property_id, rating, description, image_url, is_approved, created_by)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

      const insertValues = [
        property_name,
        customer_name,
        property_id,
        rating,
        description,
        image_url || null,
        is_approved,
        created_by,
      ];

      [result] = await db.execute(insertQuery, insertValues);
    }

    return result;
  },

  // async getAllTestimonials({
  //   page = 1,
  //   limit = 10,
  //   is_approved,
  //   from,
  //   to,
  //   ratings,
  //   searchValue,
  // }) {
  //   const offset = (page - 1) * limit;
  //   const whereClauses = [];
  //   const params = [];

  //   if (is_approved !== undefined) {
  //     whereClauses.push(`is_approved = ?`);
  //     params.push(is_approved);
  //   }

  //   if (from && to) {
  //     whereClauses.push(`DATE(created_at) BETWEEN ? AND ?`);
  //     params.push(from, to);
  //   }

  //   if (ratings && ratings.length > 0) {
  //     const placeholders = ratings.map(() => "?").join(",");
  //     whereClauses.push(`rating IN (${placeholders})`);
  //     params.push(...ratings);
  //   }

  //   if (searchValue) {
  //     whereClauses.push(`customer_name LIKE ?`);
  //     params.push(`%${searchValue}%`);
  //   }

  //   const whereSQL =
  //     whereClauses.length > 0 ? `WHERE ${whereClauses.join(" AND ")}` : "";

  //   const listQuery = `
  //   SELECT
  //     id,
  //     customer_name,
  //     property_name,
  //     property_id,
  //     rating,
  //     description,
  //     image_url,
  //     is_approved,
  //     created_at
  //   FROM testimonials
  //   ${whereSQL}
  //   ORDER BY created_at DESC
  //   LIMIT ? OFFSET ?
  // `;

  //   const countQuery = `
  //   SELECT COUNT(*) AS count
  //   FROM testimonials
  //   ${whereSQL}
  // `;

  //   const [rows] = await db.query(listQuery, [...params, limit, offset]);
  //   const [[{ count }]] = await db.query(countQuery, params);

  //   return {
  //     data: rows,
  //     totalItems: count,
  //   };
  // },

  async getAllTestimonials({
    page = 1,
    limit = 10,
    is_approved,
    from,
    to,
    ratings,
    searchValue,
  }) {
    const offset = (page - 1) * limit;
    const whereClauses = [];
    const params = [];

    if (is_approved !== undefined) {
      whereClauses.push(`is_approved = ?`);
      params.push(is_approved);
    }

    // ✅ FIXED: Proper date range filtering
    if (from && to) {
      const fromDate = `${from} 00:00:00`;
      const toDate = `${to} 23:59:59`;
      whereClauses.push(`created_at BETWEEN ? AND ?`);
      params.push(fromDate, toDate);
    }

    if (ratings && ratings.length > 0) {
      const placeholders = ratings.map(() => "?").join(",");
      whereClauses.push(`rating IN (${placeholders})`);
      params.push(...ratings);
    }

    if (searchValue) {
      whereClauses.push(`customer_name LIKE ?`);
      params.push(`%${searchValue}%`);
    }

    const whereSQL =
      whereClauses.length > 0 ? `WHERE ${whereClauses.join(" AND ")}` : "";

    const listQuery = `
    SELECT 
      id,
      customer_name,
      property_name,
      property_id,
      rating,
      description,
      image_url,
      is_approved,
      created_at,
      created_by
    FROM testimonials
    ${whereSQL}
    ORDER BY created_at DESC
    LIMIT ? OFFSET ?
  `;

    const countQuery = `
    SELECT COUNT(*) AS count
    FROM testimonials
    ${whereSQL}
  `;

    const [rows] = await db.query(listQuery, [...params, limit, offset]);
    const [[{ count }]] = await db.query(countQuery, params);

    return {
      data: rows,
      totalItems: count,
    };
  },
  
  async deleteTestimonial(id) {
    const query = `DELETE FROM testimonials WHERE id = ?`;
    const [result] = await db.execute(query, [id]);
    return result;
  },

  async toggleIsApproved(id, is_approved) {
    const sql = `UPDATE testimonials SET is_approved = ? WHERE id = ?`;

    try {
      const [result] = await db.query(sql, [is_approved, id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw new Error("Error toggling city status: " + error.message);
    }
  },

  async updateTestimonial(id, data) {
    const fields = [];
    const values = [];

    if (data.property_name !== null) {
      fields.push("property_name = ?");
      values.push(data.property_name);
    }
    if (data.customer_name !== null) {
      fields.push("customer_name = ?");
      values.push(data.customer_name);
    }
    if (data.property_id !== null) {
      fields.push("property_id = ?");
      values.push(data.property_id);
    }
    if (data.rating !== null) {
      fields.push("rating = ?");
      values.push(data.rating);
    }
    if (data.description !== null) {
      fields.push("description = ?");
      values.push(data.description);
    }
    if (data.image_url !== null) {
      fields.push("image_url = ?");
      values.push(data.image_url);
    }
    if (data.is_approved !== null) {
      fields.push("is_approved = ?");
      values.push(data.is_approved);
    }

    if (fields.length === 0) {
      throw new Error("No fields to update");
    }

    const sql = `
    UPDATE testimonials
    SET ${fields.join(", ")}
    WHERE id = ?
  `;

    values.push(id);

    const [result] = await db.execute(sql, values);
    return result;
  },
  async fetchSingleTesttimoianl(id) {
    let sql = "select *  FROM testimonials WHERE id = ?";
    const [result] = await db.execute(sql, [id]);
    return result;
  },

  // fetch tetstimonial whos is_approved = 1
  async fetchApprovedTestimonials() {
    const sql = `SELECT * FROM testimonials WHERE is_approved = 1`;
    const [result] = await db.execute(sql);
    return result;
  },
};

module.exports = testimonialModel;
