const db = require("../../config/db");

const AllCitiesModel = {
  async getAllCities() {
    const query = `SELECT city_name FROM city_list ORDER BY city_name ASC`;
    const [rows] = await db.execute(query);
    return rows;
  },
};

module.exports = AllCitiesModel;
