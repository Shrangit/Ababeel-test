const db = require("../config/db");

const activityLog = {
    async createLog(userId, event, eventDescription) {

      const sql = `INSERT INTO ababeel_user_log (userId, event, eventDescription) VALUES (?, ?, ?)`;
      const result = db.query(sql, [userId, event, eventDescription])
      return result[0]
     

  }
}
module.exports = activityLog;