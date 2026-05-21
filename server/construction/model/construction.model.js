const db = require("../../config/db");

const constructionModel = {
  async addConstructionItem({
    construction_item,
    title,
    description,
    brand_selection,
    percentage,
  }) {
    const query = `
      INSERT INTO construction_items (construction_item, title, description, brand_selection, percentage)
      VALUES (?, ?, ?, ?, ?)
    `;
    const [result] = await db.execute(query, [
      construction_item,
      title,
      description,
      brand_selection,
      percentage,
    ]);
    return result;
  },

  async getAllConstructionItems(
    limit,
    offset,
    searchValue,
    dateFrom,
    dateTo,
    priceFilter,
    constructionItemFilter
  ) {
    const numLimit = parseInt(limit, 10);
    const numOffset = parseInt(offset, 10);

    let whereClauses = [];
    let params = [];

    // 1. Search filter
    if (searchValue) {
      whereClauses.push(
        `(construction_item LIKE ? OR title LIKE ? OR brand_selection LIKE ?)`
      );
      const searchParam = `%${searchValue}%`;
      params.push(searchParam, searchParam, searchParam);
    }

    // 2. Date range filter
    if (dateFrom && dateTo) {
      whereClauses.push(`DATE(created_at) BETWEEN ? AND ?`);
      params.push(dateFrom, dateTo);
    }

    // 3. Price filter
    if (priceFilter === "default") {
      whereClauses.push(`price = 0`);
    } else if (priceFilter === "price") {
      whereClauses.push(`price > 0`);
    }

    // 4. Construction item filter
    if (constructionItemFilter) {
      whereClauses.push(`construction_item = ?`);
      params.push(constructionItemFilter);
    }

    const whereClause =
      whereClauses.length > 0 ? `WHERE ${whereClauses.join(" AND ")}` : "";

    // Data query
    const dataQuery = `
    SELECT * FROM construction_items
    ${whereClause}
    ORDER BY created_at DESC
    LIMIT ? OFFSET ?
  `;
    const dataParams = [...params, numLimit, numOffset];
    const [data] = await db.query(dataQuery, dataParams);

    // Count query
    const countQuery = `
    SELECT COUNT(*) as total FROM construction_items
    ${whereClause}
  `;
    const [countResult] = await db.query(countQuery, params);

    return {
      data,
      totalItems: countResult[0].total,
    };
  },

  async deleteConstructionItemById(id) {
    const query = `DELETE FROM construction_items WHERE item_id = ?`;
    const [result] = await db.execute(query, [id]);
    return result;
  },

  async getConstructionItemById(id) {
    const query = `SELECT * FROM construction_items WHERE item_id = ?`;
    const [rows] = await db.execute(query, [id]);
    return rows[0]; // Return the first row if found
  },

  async updateConstructionItemById(
    id,
    { construction_item, title, description, brand_selection, percentage }
  ) {
    const query = `
    UPDATE construction_items
    SET construction_item = ?, title = ?, description = ?, brand_selection = ?, percentage = ?
    WHERE item_id = ?
  `;

    const [result] = await db.execute(query, [
      construction_item,
      title,
      description,
      brand_selection,
      percentage,
      id,
    ]);

    return result;
  },

  // getConstructionItem
  async getUniqueConstructionItems() {
    const query = `
    SELECT DISTINCT construction_item 
    FROM construction_items
    ORDER BY construction_item ASC
  `;
    const [rows] = await db.query(query);

    // Map to array of strings
    return rows.map((row) => row.construction_item);
  },

  // NEW METHOD - Get items by construction type
  async getItemsByConstructionType(construction_item) {
    const query = `
      SELECT item_id, title, brand_selection 
      FROM construction_items 
      WHERE construction_item = ?
      ORDER BY title ASC
    `;
    const [rows] = await db.execute(query, [construction_item]);
    return rows;
  },
};

module.exports = constructionModel;
