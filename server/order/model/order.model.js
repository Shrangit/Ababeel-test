// model/order.model.js
const db = require("../../config/db");

const orderModel = {
  // Simple add order (keeps existing behavior)
  addOrderFull: async ({
    orderData,
    documents = [],
    engineerIds = [],
    constructionItems = [],
  }) => {
    const conn = await db.getConnection();
    try {
      await conn.beginTransaction();

      // 1) Insert into order_table
      const insertOrderSQL = `INSERT INTO order_table
      (customer_name, contact, service, link_category, amount, amount_status, expire)
      VALUES (?, ?, ?, ?, ?, ?, ?)`;
      const [orderRes] = await conn.execute(insertOrderSQL, [
        orderData.customer_name,
        orderData.contact,
        orderData.service,
        orderData.link_category,
        orderData.amount,
        orderData.amount_status,
        orderData.expire,
      ]);
      const orderId = orderRes.insertId;

      // 2) Insert documents into order_document (if any)
      const insertedDocs = [];
      if (Array.isArray(documents) && documents.length > 0) {
        const insertDocSQL = `INSERT INTO order_document (doc_url, type, order_id) VALUES (?, ?, ?)`;
        for (const doc of documents) {
          if (!doc || !doc.url) continue;
          const [dRes] = await conn.execute(insertDocSQL, [
            doc.url,
            doc.type || null,
            orderId,
          ]);
          insertedDocs.push({
            doc_id: dRes.insertId,
            url: doc.url,
            type: doc.type || null,
          });
        }
      }

      // 3) Validate engineer IDs exist BEFORE inserting into order_people
      const insertedPeople = [];
      if (Array.isArray(engineerIds) && engineerIds.length > 0) {
        const normalizedEngIds = Array.from(
          new Set(engineerIds.map((x) => parseInt(x)).filter(Boolean))
        );
        if (normalizedEngIds.length > 0) {
          const placeholders = normalizedEngIds.map(() => "?").join(",");
          const [existingRows] = await conn.execute(
            `SELECT engineer_id FROM engineers_table WHERE engineer_id IN (${placeholders})`,
            normalizedEngIds
          );
          const existingIds = existingRows.map((r) => r.engineer_id);
          const missing = normalizedEngIds.filter(
            (id) => !existingIds.includes(id)
          );

          if (missing.length > 0) {
            const err = new Error("Some engineer_ids do not exist");
            err.code = "MISSING_ENGINEERS";
            err.missing = missing;
            throw err;
          }

          // Insert into order_people
          const insertPeopleSQL = `INSERT INTO order_people (engineer_id, order_id) VALUES (?, ?)`;
          for (const engId of normalizedEngIds) {
            const [pRes] = await conn.execute(insertPeopleSQL, [
              engId,
              orderId,
            ]);
            insertedPeople.push({
              people_id: pRes.insertId,
              engineer_id: engId,
            });
          }
        }
      }

      // 4) Construction items: for each block create construction_items_order row and subtype rows
      const insertedConstruction = [];
      const categoryTableMap = {
        painting: "painting",
        wiring: "wiring",
        flooring: "flooring",
        sanitary: "sanitary",
        kitchen: "kitchen",
        outdoor: "outdoor",
      };

      if (Array.isArray(constructionItems)) {
        for (const block of constructionItems) {
          // create construction_items_order entry (linked to order_id)
          const [consRes] = await conn.execute(
            `INSERT INTO construction_items_order (order_id) VALUES (?)`,
            [orderId]
          );
          const cons_item_id = consRes.insertId;

          const category =
            block && block.category ? String(block.category).toLowerCase() : "";
          const items = Array.isArray(block.items) ? block.items : [];

          const subtypeInserts = [];

          if (categoryTableMap[category]) {
            const table = categoryTableMap[category];
            const insertSubSQL = `INSERT INTO ${table} (item_id, construction_items_id) VALUES (?, ?)`;
            for (const it of items) {
              const item_id =
                typeof it === "number"
                  ? it
                  : it && it.item_id
                  ? parseInt(it.item_id)
                  : null;
              if (!item_id) continue;
              const [subRes] = await conn.execute(insertSubSQL, [
                item_id,
                cons_item_id,
              ]);
              subtypeInserts.push({
                table,
                inserted_id: subRes.insertId,
                item_id,
              });
            }
          }
          insertedConstruction.push({ cons_item_id, category, subtypeInserts });
        }
      }

      await conn.commit();
      conn.release();

      return {
        orderId,
        documents: insertedDocs,
        people: insertedPeople,
        construction: insertedConstruction,
      };
    } catch (err) {
      await conn.rollback();
      conn.release();
      throw err;
    }
  },

  // Transactional full insert: order + documents + people + construction items + subtype rows
  // addOrderFull: async ({
  //   orderData,
  //   documents = [],
  //   engineerIds = [],
  //   constructionItems = [],
  // }) => {
  //   const conn = await db.getConnection();
  //   try {
  //     await conn.beginTransaction();

  //     // 1) Insert into order_table
  //     const insertOrderSQL = `INSERT INTO order_table
  //       (customer_name, contact, service, link_category, amount, amount_status, expire)
  //       VALUES (?, ?, ?, ?, ?, ?, ?)`;
  //     const [orderRes] = await conn.execute(insertOrderSQL, [
  //       orderData.customer_name,
  //       orderData.contact,
  //       orderData.service,
  //       orderData.link_category,
  //       orderData.amount,
  //       orderData.amount_status,
  //       orderData.expire,
  //     ]);
  //     const orderId = orderRes.insertId;

  //     // 2) Insert documents into order_document
  //     const insertedDocs = [];
  //     if (documents && documents.length) {
  //       const insertDocSQL = `INSERT INTO order_document (doc_url, type, order_id) VALUES (?, ?, ?)`;
  //       for (const doc of documents) {
  //         if (!doc || !doc.url) continue;
  //         const [dRes] = await conn.execute(insertDocSQL, [
  //           doc.url,
  //           doc.type || null,
  //           orderId,
  //         ]);
  //         insertedDocs.push({
  //           doc_id: dRes.insertId,
  //           url: doc.url,
  //           type: doc.type || null,
  //         });
  //       }
  //     }

  //     // 3) Insert order_people (engineers)
  //     const insertedPeople = [];
  //     if (engineerIds && engineerIds.length) {
  //       const insertPeopleSQL = `INSERT INTO order_people (engineer_id, order_id) VALUES (?, ?)`;
  //       for (const eng of engineerIds) {
  //         // ensure integer
  //         const engId = parseInt(eng);
  //         if (!engId) continue;
  //         const [pRes] = await conn.execute(insertPeopleSQL, [engId, orderId]);
  //         insertedPeople.push({ people_id: pRes.insertId, engineer_id: engId });
  //       }
  //     }

  //     // 4) Construction items and subtype inserts
  //     const insertedConstruction = [];
  //     const categoryTableMap = {
  //       painting: "painting",
  //       wiring: "wiring",
  //       flooring: "flooring",
  //       sanitary: "sanitary",
  //       kitchen: "kitchen",
  //       outdoor: "outdoor",
  //     };

  //     for (const block of constructionItems) {
  //       // Create a construction_items_order row for this block (link to order)
  //       const [consRes] = await conn.execute(
  //         `INSERT INTO construction_items_order (order_id) VALUES (?)`,
  //         [orderId]
  //       );
  //       const cons_item_id = consRes.insertId;

  //       const category =
  //         block && block.category ? String(block.category).toLowerCase() : "";
  //       const items = Array.isArray(block.items) ? block.items : [];

  //       const subtypeInserts = [];

  //       if (categoryTableMap[category]) {
  //         const table = categoryTableMap[category];
  //         const insertSubSQL = `INSERT INTO ${table} (item_id, construction_items_id) VALUES (?, ?)`;

  //         for (const it of items) {
  //           const item_id =
  //             typeof it === "number"
  //               ? it
  //               : it && it.item_id
  //               ? parseInt(it.item_id)
  //               : null;
  //           if (!item_id) continue;
  //           const [subRes] = await conn.execute(insertSubSQL, [
  //             item_id,
  //             cons_item_id,
  //           ]);
  //           subtypeInserts.push({
  //             table,
  //             inserted_id: subRes.insertId,
  //             item_id,
  //           });
  //         }
  //       } else {
  //         // unknown category — we still inserted construction_items_order (cons_item_id)
  //       }

  //       insertedConstruction.push({ cons_item_id, category, subtypeInserts });
  //     }

  //     await conn.commit();
  //     conn.release();

  //     return {
  //       orderId,
  //       documents: insertedDocs,
  //       people: insertedPeople,
  //       construction: insertedConstruction,
  //     };
  //   } catch (err) {
  //     await conn.rollback();
  //     conn.release();
  //     throw err;
  //   }
  // },

  // Pagination + filtering
  getAllOrders: async (page = 1, limit = 10, filters = {}) => {
    const offset = (page - 1) * limit;
    const whereConditions = [];
    const params = [];

    // Amount status filter
    if (filters.amount_status) {
      whereConditions.push("amount_status = ?");
      params.push(filters.amount_status);
    }

    // Expire filter
    if (filters.expire) {
      if (filters.expire === "more_than_10") {
        whereConditions.push("expire > 10");
      } else {
        whereConditions.push("expire = ?");
        params.push(parseInt(filters.expire));
      }
    }

    // Link category filter
    if (filters.link_category) {
      whereConditions.push("link_category = ?");
      params.push(filters.link_category);
    }

    // Date range filter
    if (filters.from_date && filters.to_date) {
      whereConditions.push("DATE(order_date) BETWEEN ? AND ?");
      params.push(filters.from_date, filters.to_date);
    }

    // Search value filter
    if (filters.searchValue) {
      whereConditions.push(
        "(customer_name LIKE ? OR contact LIKE ? OR service LIKE ?)"
      );
      const search = `%${filters.searchValue}%`;
      params.push(search, search, search);
    }

    const whereSQL =
      whereConditions.length > 0
        ? "WHERE " + whereConditions.join(" AND ")
        : "";

    const [data] = await db.query(
      `SELECT * FROM order_table ${whereSQL} ORDER BY order_date DESC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    const [[{ total }]] = await db.query(
      `SELECT COUNT(*) AS total FROM order_table ${whereSQL}`,
      params
    );

    return {
      orders: data,
      totalItems: total,
    };
  },

  // delete order
  deleteOrderById: async (orderId) => {
    const [result] = await db.query(
      `DELETE FROM order_table WHERE order_id = ?`,
      [orderId]
    );
    return result;
  },

  // get single order detail
  // getOrderById: async (orderId) => {
  //   const [rows] = await db.query(
  //     `SELECT * FROM order_table WHERE order_id = ?`,
  //     [orderId]
  //   );

  //   return rows[0];
  // },
  getOrderById: async (orderId) => {
    const [orderRows] = await db.query(
      `SELECT * FROM order_table WHERE order_id = ?`,
      [orderId]
    );
    const order = orderRows && orderRows.length ? orderRows[0] : null;
    if (!order) return null;

    const [docRows] = await db.query(
      `SELECT doc_id, doc_url, type, order_id FROM order_document WHERE order_id = ? ORDER BY doc_id ASC`,
      [orderId]
    );

    // <-- UPDATED engineers query: select e.* to avoid unknown column errors
    const [engineerRows] = await db.query(
      `SELECT op.people_id, op.engineer_id, e.*
     FROM order_people op
     LEFT JOIN engineers_table e ON op.engineer_id = e.engineer_id
     WHERE op.order_id = ?`,
      [orderId]
    );

    const [consRows] = await db.query(
      `SELECT cons_item_id FROM construction_items_order WHERE order_id = ?`,
      [orderId]
    );
    const consIds = consRows.map((r) => r.cons_item_id);

    const construction = [];

    if (consIds.length > 0) {
      const placeholders = consIds.map(() => "?").join(",");

      // subtype rows (unchanged) - they contain item_id and construction_items_id
      const [paintingRows] = await db.query(
        `SELECT painting_id, item_id, construction_items_id FROM painting WHERE construction_items_id IN (${placeholders})`,
        consIds
      );
      const [wiringRows] = await db.query(
        `SELECT wiring_id, item_id, construction_items_id FROM wiring WHERE construction_items_id IN (${placeholders})`,
        consIds
      );
      const [flooringRows] = await db.query(
        `SELECT flooring_id, item_id, construction_items_id FROM flooring WHERE construction_items_id IN (${placeholders})`,
        consIds
      );
      const [sanitaryRows] = await db.query(
        `SELECT sanitary_id, item_id, construction_items_id FROM sanitary WHERE construction_items_id IN (${placeholders})`,
        consIds
      );
      const [kitchenRows] = await db.query(
        `SELECT kitchen_id, item_id, construction_items_id FROM kitchen WHERE construction_items_id IN (${placeholders})`,
        consIds
      );
      const [outdoorRows] = await db.query(
        `SELECT outdoor_id, item_id, construction_items_id FROM outdoor WHERE construction_items_id IN (${placeholders})`,
        consIds
      );

      // group by construction_items_id helper
      const groupByCons = (rows) => {
        const map = {};
        for (const r of rows) {
          const cid = r.construction_items_id;
          if (!map[cid]) map[cid] = [];
          map[cid].push(r);
        }
        return map;
      };

      const paintingMap = groupByCons(paintingRows);
      const wiringMap = groupByCons(wiringRows);
      const flooringMap = groupByCons(flooringRows);
      const sanitaryMap = groupByCons(sanitaryRows);
      const kitchenMap = groupByCons(kitchenRows);
      const outdoorMap = groupByCons(outdoorRows);

      // collect all unique item_ids referenced across all subtypes
      const allItemIdsSet = new Set();
      const pushItemIds = (rows) =>
        rows.forEach((r) => {
          if (r && r.item_id) allItemIdsSet.add(r.item_id);
        });

      pushItemIds(paintingRows);
      pushItemIds(wiringRows);
      pushItemIds(flooringRows);
      pushItemIds(sanitaryRows);
      pushItemIds(kitchenRows);
      pushItemIds(outdoorRows);

      const allItemIds = Array.from(allItemIdsSet);

      // fetch all construction_items details in one go
      let constructionItemsMap = {};
      if (allItemIds.length > 0) {
        const itemPlaceholders = allItemIds.map(() => "?").join(",");
        const [ciRows] = await db.query(
          `SELECT item_id, construction_item, title, description, brand_selection, percentage
         FROM construction_items
         WHERE item_id IN (${itemPlaceholders})`,
          allItemIds
        );
        for (const ci of ciRows) {
          constructionItemsMap[ci.item_id] = ci;
        }
      }

      // build construction blocks and attach details for each item
      for (const cid of consIds) {
        const block = { cons_item_id: cid, category: null, items: [] };

        if (paintingMap[cid] && paintingMap[cid].length) {
          block.category = "painting";
          block.items = paintingMap[cid].map((r) => ({
            subtype_id: r.painting_id,
            item_id: r.item_id,
            details: constructionItemsMap[r.item_id] || null,
            raw: r,
          }));
        } else if (wiringMap[cid] && wiringMap[cid].length) {
          block.category = "wiring";
          block.items = wiringMap[cid].map((r) => ({
            subtype_id: r.wiring_id,
            item_id: r.item_id,
            details: constructionItemsMap[r.item_id] || null,
            raw: r,
          }));
        } else if (flooringMap[cid] && flooringMap[cid].length) {
          block.category = "flooring";
          block.items = flooringMap[cid].map((r) => ({
            subtype_id: r.flooring_id,
            item_id: r.item_id,
            details: constructionItemsMap[r.item_id] || null,
            raw: r,
          }));
        } else if (sanitaryMap[cid] && sanitaryMap[cid].length) {
          block.category = "sanitary";
          block.items = sanitaryMap[cid].map((r) => ({
            subtype_id: r.sanitary_id,
            item_id: r.item_id,
            details: constructionItemsMap[r.item_id] || null,
            raw: r,
          }));
        } else if (kitchenMap[cid] && kitchenMap[cid].length) {
          block.category = "kitchen";
          block.items = kitchenMap[cid].map((r) => ({
            subtype_id: r.kitchen_id,
            item_id: r.item_id,
            details: constructionItemsMap[r.item_id] || null,
            raw: r,
          }));
        } else if (outdoorMap[cid] && outdoorMap[cid].length) {
          block.category = "outdoor";
          block.items = outdoorMap[cid].map((r) => ({
            subtype_id: r.outdoor_id,
            item_id: r.item_id,
            details: constructionItemsMap[r.item_id] || null,
            raw: r,
          }));
        }

        construction.push(block);
      }
    }

    return {
      order,
      documents: docRows || [],
      engineers: engineerRows || [],
      construction,
    };
  },

  // toggle amount status
  toggleAmountStatus: async (orderId, status) => {
    const [result] = await db.query(
      `UPDATE order_table SET amount_status = ? WHERE order_id = ?`,
      [status, orderId]
    );
    return result;
  },
};

module.exports = orderModel;
