const viewPropertyModel = require("../model/viewProperty.model");

const ViewPropertyController = {
  
  // inside your ViewPropertyController
  getAllProperties: async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      // support query name cityId or city_id
      const cityIdFromQuery = req.query.cityId || req.query.city_id || null;

      const filters = {
        city_id: cityIdFromQuery || null,
        locality_id: req.query.locality_id || null,
        site_id: req.query.site_id || null,
        minPrice: req.query.minPrice || null,
        maxPrice: req.query.maxPrice || null,
        categories: req.query.categories ? req.query.categories.split(",") : [],
        sale_status: req.query.sale_status || null, // "all" | "1" | "0"
        site_status: req.query.site_status || null,
        searchValue: req.query.searchValue || req.query.searchValue || null,
        orderBy: req.query.orderBy || "New to Old",
      };

      const { data, pagination } =
        await viewPropertyModel.getAllPropertiesAndUserProperties(
          page,
          limit,
          filters
        );

      return res.status(200).json({
        properties: data,
        pagination,
      });
    } catch (error) {
      console.error("Error fetching properties:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  },

  getCategoryCounts: async (req, res) => {
    try {
      const counts = await viewPropertyModel.getCategoryCounts();
      return res.status(200).json({
        success: true,
        counts,
      });
    } catch (error) {
      console.error("Error fetching category counts:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  },

  // controller of propety id and name
  getPropertyIdAndName: async (req, res) => {
    try {
      const property = await viewPropertyModel.getPropertyIdAndName();
      if (!property) {
        return res.status(404).json({ message: "Property not found" });
      }
      return res.status(200).json({ property });
    } catch (error) {
      console.error("Error fetching property:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  },

  
  // list all property addresses
  getPropertyAddresses: async (req, res) => {
    try {
      const addresses = await viewPropertyModel.getPropertyAddresses();

      if (!addresses || addresses.length === 0) {
        return res.status(404).json({ message: "No property addresses found" });
      }

      return res.status(200).json({
        success: true,
        addresses,
      });
    } catch (error) {
      console.error("Error fetching property addresses:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  },

  // get approved category counts as [{}]
  getApprovedCategoryCounts: async (req, res) => {
    try {
      const counts = await viewPropertyModel.getApprovedCategoryCounts();
      return res.status(200).json({
        success: true,
        data: counts,
      });
    } catch (error) {
      console.error("Error fetching approved category counts:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  },

  // Get absolute min and max price range from both properties and user_properties
  getPriceRange: async (req, res) => {
    try {
      const priceRange = await viewPropertyModel.getPriceRange();

      return res.status(200).json({
        success: true,
        message: "Price range fetched successfully",
        data: {
          min_price: priceRange.min_price
            ? priceRange.min_price.toString()
            : "0.00",
          max_price: priceRange.max_price
            ? priceRange.max_price.toString()
            : "0.00",
        },
      });
    } catch (error) {
      console.error("Error fetching price range:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

    // Get like-count for all properties (admin + user)
  getAllPropertyLikeCounts: async (req, res) => {
    try {
      const data = await viewPropertyModel.getAllPropertyLikeCounts();

      return res.status(200).json({
        success: true,
        message: "Property like counts fetched successfully",
        data,
      });
    } catch (error) {
      console.error("Error fetching property like counts:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

};

module.exports = ViewPropertyController;
