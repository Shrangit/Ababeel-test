const AllCitiesModel = require("../allCitiesModel/allCities.model");

const AllCitiesController = {
  async listCities(req, res) {
    try {
      const cities = await AllCitiesModel.getAllCities();
      return res.status(200).json({
        success: true,
        count: cities.length,
        data: cities,
      });
    } catch (error) {
      console.error("Error fetching cities:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to fetch cities",
      });
    }
  },
};

module.exports = AllCitiesController;
