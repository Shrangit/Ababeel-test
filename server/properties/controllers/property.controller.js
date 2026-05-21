const apiResponse = require("../../src/utils/ApiResponse");
const propertyModel = require("../models/property.model");

const propertyController = {
  createProperty: async (req, res) => {
    try {
      const {
        site_id,
        site_name,
        site_status,
        name,
        category,
        price,
        square_foot,
        floors,
        bathrooms,
        bedrooms,
        max_rooms,
        property_facing,
        property_address,
        property_type,
        additional_features,
        created_by, // new change
        image_urls,
        video_url,
      } = req.body;

      if (!site_id || !site_status || !name || !category) {
        return apiResponse.successResponse(res, 400, "Required fields missing");
      }

      if (additional_features && !Array.isArray(additional_features)) {
        return apiResponse.successResponse(
          res,
          400,
          "Additional features must be an array"
        );
      }

      const result = await propertyModel.createProperty({
        site_id,
        site_name,
        site_status,
        name,
        category,
        price,
        square_foot,
        floors,
        bathrooms,
        bedrooms,
        max_rooms,
        property_facing,
        property_type,
        property_address,
        additional_features,
        created_by, // new
        image_urls,
        video_url,
      });

      return apiResponse.successResponse(
        res,
        200,
        "Property created successfully",
        result
      );
    } catch (error) {
      console.error("Property Create Error:", error);
      return apiResponse.errorResponse(res, 500, "Error creating property");
    }
  },

  uploadAssets: async (req, res) => {
    try {
      if (!req.image && !req.video) {
        return res.status(400).json({
          success: false,
          message: "No assets uploaded",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Assets uploaded successfully",
        data: {
          imageUrl: req.image || null,
          videoUrl: req.video || null,
        },
      });
    } catch (error) {
      console.error("Upload Error:", error);
      return res.status(500).json({
        success: false,
        message: "Server error while uploading asset",
        error: error.message,
      });
    }
  },

  getAllProperties: async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      // collect filters from query params
      const filters = {
        searchValue: req.query.searchValue || null,
        sortBy: req.query.sortBy || null, // newest, last15days, lastmonth, lastyear
        propertyTypes: req.query.propertyTypes
          ? req.query.propertyTypes.split(",")
          : [],
        dateFrom: req.query.dateFrom || null,
        dateTo: req.query.dateTo || null,
      };

      const result = await propertyModel.getAllProperties(page, limit, filters);

      if (!result.success) {
        return apiResponse.errorResponse(res, 500, result.message);
      }

      return res.status(200).json({
        success: true,
        message: "Properties fetched successfully",
        data: result.properties,
        pagination: {
          totalItems: result.totalItems,
          totalPages: result.totalPages,
          currentPage: page,
        },
      });
    } catch (error) {
      console.error("Error fetching properties:", error);
      return apiResponse.errorResponse(res, 500, "Internal server error");
    }
  },

  deleteProperty: async (req, res) => {
    try {
      const { property_id } = req.params;

      if (!property_id) {
        return apiResponse.errorResponse(res, 400, "Property ID is required");
      }

      const result = await propertyModel.deleteProperty(property_id);

      if (!result.success) {
        return apiResponse.errorResponse(res, 500, result.message);
      }

      return apiResponse.successResponse(
        res,
        200,
        "Property deleted successfully",
        { propertyId: property_id }
      );
    } catch (error) {
      console.error("Delete Property Error:", error);
      return apiResponse.errorResponse(res, 500, "Error deleting property");
    }
  },

  getPropertyById: async (req, res) => {
    try {
      const { property_id } = req.params;

      if (!property_id) {
        return apiResponse.errorResponse(res, 400, "Property ID is required");
      }

      const result = await propertyModel.getPropertyById(property_id);

      if (!result.success) {
        return apiResponse.errorResponse(res, 404, result.message);
      }

      return apiResponse.successResponse(
        res,
        200,
        "Property fetched successfully",
        result.data
      );
    } catch (error) {
      console.error("Get Property Error:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Error fetching property details"
      );
    }
  },

  updateApprovalStatus: async (req, res) => {
    try {
      const { property_id, is_approved } = req.body;

      if (property_id === undefined || is_approved === undefined) {
        return apiResponse.errorResponse(
          res,
          400,
          "property_id and is_approved are required"
        );
      }

      if (![0, 1].includes(is_approved)) {
        return apiResponse.errorResponse(
          res,
          400,
          "is_approved must be 0 or 1"
        );
      }

      const result = await propertyModel.updateApprovalStatus(
        property_id,
        is_approved
      );

      if (!result.success) {
        return apiResponse.errorResponse(res, 404, result.message);
      }

      return apiResponse.successResponse(
        res,
        200,
        "Approval status updated successfully",
        result.data
      );
    } catch (error) {
      console.error("Update Approval Error:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Error updating approval status"
      );
    }
  },

  updateSaleStatus: async (req, res) => {
    try {
      const { property_id, sale_status } = req.body;

      if (property_id === undefined || sale_status === undefined) {
        return apiResponse.errorResponse(
          res,
          400,
          "property_id and sale_status are required"
        );
      }

      if (![0, 1].includes(sale_status)) {
        return apiResponse.errorResponse(
          res,
          400,
          "sale_status must be 0 or 1"
        );
      }

      const result = await propertyModel.updateSaleStatus(
        property_id,
        sale_status
      );

      if (!result.success) {
        return apiResponse.errorResponse(res, 404, result.message);
      }

      return apiResponse.successResponse(
        res,
        200,
        "Sale status updated successfully",
        result.data
      );
    } catch (error) {
      console.error("Update Sale Status Error:", error);
      return apiResponse.errorResponse(res, 500, "Error updating sale status");
    }
  },

  // related property
  getRelatedProperties: async (req, res) => {
    try {
      const { property_id } = req.params;

      if (!property_id) {
        return apiResponse.errorResponse(res, 400, "Property ID is required");
      }

      const result = await propertyModel.getRelatedProperties(property_id);

      if (!result.success) {
        return apiResponse.errorResponse(res, 404, result.message);
      }

      return apiResponse.successResponse(
        res,
        200,
        "Related properties fetched successfully",
        result.data
      );
    } catch (error) {
      console.error("Get Related Properties Error:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Error fetching related properties"
      );
    }
  },

  // category count by site_id

  getPropertyCategoryCountsBySite: async (req, res) => {
    try {
      const { site_id } = req.params;

      if (!site_id) {
        return apiResponse.errorResponse(res, 400, "Site ID is required");
      }

      const result = await propertyModel.getPropertyCategoryCountsBySite(
        site_id
      );

      if (!result.success) {
        return apiResponse.errorResponse(res, 404, result.message);
      }

      return apiResponse.successResponse(
        res,
        200,
        "Property category counts fetched successfully",
        result.data
      );
    } catch (error) {
      console.error("Get Property Category Counts Error:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Error fetching property category counts"
      );
    }
  },

  // properties based on site_id
  getPropertiesBySiteId: async (req, res) => {
    try {
      const { site_id } = req.params;

      if (!site_id) {
        return apiResponse.errorResponse(res, 400, "Site ID is required");
      }

      const result = await propertyModel.getPropertiesBySiteId(site_id);

      if (!result.success) {
        return apiResponse.errorResponse(res, 404, result.message);
      }

      return apiResponse.successResponse(
        res,
        200,
        "Properties fetched successfully by site ID",
        result.data
      );
    } catch (error) {
      console.error("Get Properties by Site ID Error:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Error fetching properties by site ID"
      );
    }
  },

  // Add this to your propertyController
  getPropertyDetailsBySiteId: async (req, res) => {
    try {
      const { site_id } = req.params;

      if (!site_id) {
        return apiResponse.errorResponse(res, 400, "Site ID is required");
      }

      const result = await propertyModel.getPropertyDetailsBySiteId(site_id);

      if (!result.success) {
        return apiResponse.errorResponse(res, 404, result.message);
      }

      return apiResponse.successResponse(
        res,
        200,
        "Property details fetched successfully by site ID",
        result.data
      );
    } catch (error) {
      console.error("Get Property Details by Site ID Error:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Error fetching property details by site ID"
      );
    }
  },

  // get properties based on city_id
  // Add this method inside propertyController
  getPropertiesByCityId: async (req, res) => {
    try {
      const { city_id } = req.params;

      if (!city_id) {
        return apiResponse.errorResponse(res, 400, "City ID is required");
      }

      const result = await propertyModel.getPropertiesByCityId(city_id);

      if (!result.success) {
        return apiResponse.errorResponse(res, 404, result.message);
      }

      return apiResponse.successResponse(
        res,
        200,
        "Properties fetched successfully by city ID",
        result.data
      );
    } catch (error) {
      console.error("Get Properties by City ID Error:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Error fetching properties by city ID"
      );
    }
  },
};

module.exports = propertyController;
