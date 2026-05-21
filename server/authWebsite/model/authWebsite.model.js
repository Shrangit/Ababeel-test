const db = require("../../config/db");

const authWebsiteModel = {
  /**
   * Checks if a user with the given email or username already exists.
   * @param {string} email
   * @param {string} username
   * @returns {Promise<boolean>} True if user exists, false otherwise.
   */
  async checkExistingUser(email, username) {
    const sql = `
        SELECT email, username
        FROM customers 
        WHERE email = ? OR username = ?
        LIMIT 1
    `;

    try {
      const [rows] = await db.query(sql, [email, username]);

      if (rows.length === 0) return null; // No match found

      const existing = rows[0];
      return {
        emailExists: existing.email === email,
        usernameExists: existing.username === username,
      };
    } catch (error) {
      throw new Error("Database error during user check: " + error.message);
    }
  },
  // NOTE: This is the function exactly as you provided for final database insertion.
  async createCustomer(customerData) {
    const sql = `
            INSERT INTO customers (
                first_name,
                last_name,
                email,
                phone_number,
                username,
                password,
                is_active
            )
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

    const values = [
      customerData.first_name,
      customerData.last_name,
      customerData.email,
      customerData.phone_number,
      customerData.username,
      customerData.password, // This MUST be the already hashed password
      1,
    ];

    try {
      const [result] = await db.query(sql, values);
      return result.insertId;
    } catch (error) {
      // Check for specific duplicate entry errors from MySQL
      if (error.message.includes("ER_DUP_ENTRY")) {
        let field = "Unknown field";
        if (error.message.includes("email")) {
          field = "email";
        } else if (error.message.includes("username")) {
          field = "username";
        }
        throw new Error(`Duplicate entry error: ${field} already exists.`);
      }
      throw new Error("Error creating query: " + error.message);
    }
  },

  async findCustomerByEmail(email) {
    const sql = `SELECT * FROM customers WHERE email = ? LIMIT 1`;
    try {
      const [rows] = await db.query(sql, [email]);
      return rows.length > 0 ? rows[0] : null;
    } catch (error) {
      throw new Error(
        "Database error during findCustomerByEmail: " + error.message
      );
    }
  },

  // reset password
  async updateCustomerPassword(email, hashedPassword) {
    const sql = `UPDATE customers SET password = ? WHERE email = ?`;
    try {
      const [result] = await db.query(sql, [hashedPassword, email]);
      return result.affectedRows > 0;
    } catch (error) {
      throw new Error(
        "Database error during password update: " + error.message
      );
    }
  },
};

module.exports = authWebsiteModel;
