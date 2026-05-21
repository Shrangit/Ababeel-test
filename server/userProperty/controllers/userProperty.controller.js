const apiResponse = require("../../src/utils/ApiResponse");
const userPropertyModel = require("../models/userProperty.model");

const userPropertyController = {
  // createUserProperty: async (req, res) => {
  //   try {
  //     const {
  //       property_name,
  //       property_type,
  //       category,
  //       property_address,
  //       site_id,
  //       site_name,
  //       site_status,
  //       bathrooms,
  //       bedrooms,
  //       floor,
  //       max_rooms,
  //       facing,
  //       square_foot,
  //       price,
  //       additional_features,
  //       image_url,
  //       video_url,
  //       created_by,
  //     } = req.body;

  //     if (!property_name || !property_type || !category) {
  //       return apiResponse.successResponse(res, 400, "Required fields missing");
  //     }

  //     if (additional_features && !Array.isArray(additional_features)) {
  //       return apiResponse.successResponse(
  //         res,
  //         400,
  //         "Additional features must be an array"
  //       );
  //     }

  //     const result = await userPropertyModel.createUserProperty({
  //       property_name,
  //       property_type,
  //       category,
  //       site_id,
  //       site_name,
  //       site_status,
  //       property_address,
  //       bathrooms,
  //       bedrooms,
  //       floor,
  //       max_rooms,
  //       facing,
  //       square_foot,
  //       price,
  //       additional_features,
  //       image_url,
  //       video_url,
  //       created_by,
  //     });

  //     return apiResponse.successResponse(
  //       res,
  //       200,
  //       "User property created successfully",
  //       result
  //     );
  //   } catch (error) {
  //     console.error("UserProperty Create Error:", error);
  //     return apiResponse.errorResponse(
  //       res,
  //       500,
  //       "Error creating user property"
  //     );
  //   }
  // },

  createUserProperty: async (req, res) => {
    try {
      const {
        property_name,
        property_type,
        category,
        property_address,
        site_id,
        site_name,
        site_status,
        bathrooms,
        bedrooms,
        floor,
        max_rooms,
        facing,
        square_foot,
        price,
        additional_features,
        image_urls, // Changed from image_url to image_urls
        video_url,
        created_by,
      } = req.body;

      if (!property_name || !property_type || !category) {
        return apiResponse.successResponse(res, 400, "Required fields missing");
      }

      if (additional_features && !Array.isArray(additional_features)) {
        return apiResponse.successResponse(
          res,
          400,
          "Additional features must be an array"
        );
      }

      // Validate image_urls is an array if provided
      if (image_urls && !Array.isArray(image_urls)) {
        return apiResponse.successResponse(
          res,
          400,
          "Image URLs must be an array"
        );
      }

      const result = await userPropertyModel.createUserProperty({
        property_name,
        property_type,
        category,
        site_id,
        site_name,
        site_status,
        property_address,
        bathrooms,
        bedrooms,
        floor,
        max_rooms,
        facing,
        square_foot,
        price,
        additional_features,
        image_urls, // Pass as array
        video_url,
        created_by,
      });

      return apiResponse.successResponse(
        res,
        200,
        "User property created successfully",
        result
      );
    } catch (error) {
      console.error("UserProperty Create Error:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Error creating user property"
      );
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

  getAllUserProperties: async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      // filters from frontend
      const { sortBy, propertyTypes, dateFrom, dateTo, searchValue } =
        req.query;

      const result = await userPropertyModel.getAllUserProperties(
        page,
        limit,
        sortBy,
        propertyTypes ? JSON.parse(propertyTypes) : [],
        dateFrom,
        dateTo,
        searchValue
      );

      if (!result.success) {
        return apiResponse.errorResponse(res, 500, result.message);
      }

      return res.status(200).json({
        success: true,
        message: "User properties fetched successfully",
        data: result.properties,
        pagination: {
          totalItems: result.totalItems,
          totalPages: result.totalPages,
          currentPage: page,
        },
      });
    } catch (error) {
      console.error("Error fetching user properties:", error);
      return apiResponse.errorResponse(res, 500, "Internal server error");
    }
  },

  // toggle is_approved controller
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

      const result = await userPropertyModel.updateApprovalStatus(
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

  // delete property controller
  deleteUserProperty: async (req, res) => {
    try {
      const { property_id } = req.params;

      if (!property_id) {
        return apiResponse.errorResponse(res, 400, "Property ID is required");
      }

      const result = await userPropertyModel.deleteUserProperty(property_id);

      if (!result.success) {
        return apiResponse.errorResponse(res, 500, result.message);
      }

      return apiResponse.successResponse(
        res,
        200,
        "Property and its assets deleted successfully",
        result
      );
    } catch (error) {
      console.error("Delete Property Error:", error);
      return apiResponse.errorResponse(res, 500, "Error deleting property");
    }
  },

  // Get single property details
  getUserPropertyById: async (req, res) => {
    try {
      const { property_id } = req.params;

      if (!property_id) {
        return apiResponse.errorResponse(res, 400, "Property ID is required");
      }

      const result = await userPropertyModel.getUserPropertyById(property_id);

      if (!result.success) {
        return apiResponse.errorResponse(res, 404, result.message);
      }

      return apiResponse.successResponse(
        res,
        200,
        "Property fetched successfully",
        result.property
      );
    } catch (error) {
      console.error("Get Single Property Error:", error);
      return apiResponse.errorResponse(res, 500, "Error fetching property");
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

      const result = await userPropertyModel.updateSaleStatus(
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

  // related property controller
  getRelatedUserProperties: async (req, res) => {
    try {
      const { property_id } = req.params;

      if (!property_id) {
        return apiResponse.errorResponse(res, 400, "Property ID is required");
      }

      const result = await userPropertyModel.getRelatedUserProperties(
        property_id
      );

      if (!result.success) {
        return apiResponse.errorResponse(res, 404, result.message);
      }

      return apiResponse.successResponse(
        res,
        200,
        "Related user properties fetched successfully",
        result.data
      );
    } catch (error) {
      console.error("Get Related User Properties Error:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Error fetching related user properties"
      );
    }
  },
};

module.exports = userPropertyController;
