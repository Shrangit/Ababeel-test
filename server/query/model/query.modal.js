const db = require("../../config/db");
const mailService = require("../../src/utils/mailService");

const queryModal = {
  createQuery: async (user_id, query, status = 1) => {
    const sql = `
      INSERT INTO queries (customer_id, query_text,  is_resolved)
      VALUES (?, ?, ?)
    `;
    const values = [user_id, query, status];

    try {
      const [result] = await db.execute(sql, values);
      return result.insertId;
    } catch (error) {
      throw new Error("Error creating query: " + error.message);
    }
  },

  listAllQuery: async (
    search = "",
    status = "",
    dateFilter = "",
    fromDate = "",
    toDate = ""
  ) => {
    let sql = `
    SELECT
      q.query_id,
      q.query_text,
      q.is_resolved,
      q.created_at,
      u.first_name,
      u.last_name,
      u.email,
      u.username
    FROM queries q
    JOIN customers u ON q.customer_id = u.customer_id
    WHERE 1 = 1
  `;

    const params = [];
    const normalizedDateFilter = dateFilter.trim().toLowerCase();

    if (search) {
      sql += ` AND (LOWER(u.username) LIKE ? OR q.query_id LIKE ?)`;
      params.push(`%${search.toLowerCase()}%`, `%${search}%`);
    }

    if (status !== "") {
      sql += ` AND q.is_resolved = ?`;
      params.push(status);
    }

    if (fromDate && toDate) {
      sql += ` AND DATE(q.created_at) BETWEEN ? AND ?`;
      params.push(fromDate, toDate);
    } else if (dateFilter) {
      switch (normalizedDateFilter) {
        case "last 15 days":
          sql += ` AND q.created_at < CURDATE() - INTERVAL 15 DAY`;
          break;
        case "last month":
          sql += ` AND q.created_at < CURDATE() - INTERVAL 1 MONTH`;
          break;
        case "last year":
          sql += ` AND q.created_at < CURDATE() - INTERVAL 1 YEAR`;
          break;
        default:
          sql += ` ORDER BY q.created_at DESC`;
          break;
      }
    }

    try {
      const [rows] = await db.execute(sql, params);
      return rows;
    } catch (error) {
      throw new Error("Error fetching queries: " + error.message);
    }
  },

  deleteQuery: async (id) => {
    const sql = `
   Delete from queries  where query_id = ?

  `;
    const values = [id];

    const [result] = await db.execute(sql, values);
    return result.affectedRows;
  },

  queryStatus: async (id, status) => {
    const sql = `UPDATE queries SET is_resolved = ? 
    WHERE query_id = ?
    `;
    const values = [status, id];
    const [result] = await db.execute(sql, values);
    return result.affectedRows;
  },

  // mail reply
  // async logReply(email, subject, query, reply, query_id) {
  //   const sql = `
  //   INSERT INTO queryLog (email, subject, query, reply, query_id)
  //   VALUES (?, ?, ?, ?, ?)
  // `;
  //   await db.query(sql, [email, subject, query, reply, query_id]);
  // },

  async logReply(query_id, query_text, channel, reply_text, admin_id) {
    const sql = `
    INSERT INTO query_logs (query_id, query_text, channel, reply_text, admin_id)
    VALUES (?, ?, ?, ?, ?)
  `;
    await db.query(sql, [query_id, query_text, channel, reply_text, admin_id]);
  },

  async getRepliesByQueryId(query_id) {
    const sql = `Select q.query_id, ql.sent_at, ql.reply_text
      from queries q join  query_logs ql on q.query_id = ql.query_id where ql.query_id = ?
  `;
    try {
      const [rows] = await db.execute(sql, [query_id]);
      return rows;
    } catch (error) {
      throw new Error("Error fetching replies: " + error.message);
    }
  },

  async getSingleQuery(id) {
    const sql = `SELECT q.*, c.*, qr.log_id, qr.channel, qr.reply_text, qr.sent_at, qr.admin_id 
               FROM queries q 
               JOIN customers c ON q.customer_id = c.customer_id 
               LEFT JOIN query_logs qr ON q.query_id = qr.query_id
               WHERE q.query_id = ?`;

    const [results] = await db.execute(sql, [id]);

    if (results.length === 0) {
      return {
        success: false,
        message: "Query not found",
        data: null,
      };
    }

    // Extract common query and customer details from the first result
    const firstResult = results[0];
    const response = {
      success: true,
      message: "Query details fetched successfully",
      data: {
        query_id: firstResult.query_id,
        query_text: firstResult.query_text,
        is_resolved: firstResult.is_resolved,
        customer_id: firstResult.customer_id,
        created_at: firstResult.created_at,
        updated_at: firstResult.updated_at,
        customer: {
          username: firstResult.username,
          phone_number: firstResult.phone_number,
          email: firstResult.email,
          first_name: firstResult.first_name,
          last_name: firstResult.last_name,
          is_active: firstResult.is_active,
        },
        replies: results
          .filter((reply) => reply.log_id !== null)
          .map((reply) => ({
            log_id: reply.log_id,
            channel: reply.channel,
            reply_text: reply.reply_text,
            sent_at: reply.sent_at,
            admin_id: reply.admin_id,
          })),
      },
    };

    // If no replies exist, ensure replies is an empty array
    if (!response.data.replies.length && results[0].log_id === null) {
      response.data.replies = [];
    }

    return response;
  },

  // send mail with pdf model
  async sendQueryPDFEmail(toEmail, subject, pdfBuffer, queryId) {
    try {
      await mailService.sendQueryPDFMail(toEmail, subject, pdfBuffer, queryId);
      return true;
    } catch (error) {
      throw new Error("Failed to send query PDF email: " + error.message);
    }
  },
};

module.exports = queryModal;
