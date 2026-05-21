const apiResponse = require("../../src/utils/ApiResponse");
const engineersModels = require("../models/engineers.model");

const engineersController = {
  createEngineer: async (req, res) => {
    try {
      const {
        site_id,
        property_id,
        site_status,
        engineer_name,
        specialization,
        description,
        location,
        experiance,
        is_active = 1,
        email = null,
        phone = null,
        linkedIn = null,
        whatsapp_no = null,
        image_url,
        video_url,
        pdf_url = [],
        min_price,
        max_price,
        created_by,
      } = req.body;

      const result = await engineersModels.createEngineer({
        site_id,
        property_id,
        site_status,
        engineer_name,
        specialization,
        description,
        location,
        experiance,
        is_active,
        email,
        phone,
        linkedIn,
        whatsapp_no,
        image_url,
        video_url,
        pdf_url,
        min_price,
        max_price,
        created_by,
      });

      return apiResponse.successResponse(
        res,
        200,
        "Engineer created successfully",
        result.engineerId
      );
    } catch (error) {
      console.error(error);
      return apiResponse.errorResponse(res, 500, "Error creating engineer");
    }
  },

  uploadAssets: async (req, res) => {
    try {
      console.log("req", req.pdfs);

      const pdfUrls = req.pdfs;

      return res.status(200).json({
        success: true,
        message: "Assets uploaded successfully",
        data: {
          imageUrl: req.image || null,
          videoUrl: req.video || null,
          pdfUrls,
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

  // getAllEngineers: async (req, res) => {
  //   try {
  //     const {
  //       page = 1,
  //       limit = 10,
  //       searchValue = "",
  //       orderBy = "Newest",
  //       specialization = "All",
  //       status = "All",
  //       min_price, // new
  //       max_price,
  //       location,
  //       experience,
  //     } = req.query;

  //     const offset = (page - 1) * limit;

  //     const result = await engineersModels.getAllEngineers({
  //       limit: parseInt(limit),
  //       offset: parseInt(offset),
  //       searchValue,
  //       orderBy,
  //       specialization,
  //       status,
  //       min_price,
  //       max_price,
  //       location,
  //       experience,
  //     });

  //     return apiResponse.successResponse(
  //       res,
  //       200,
  //       "Engineers fetched successfully",
  //       result
  //     );
  //   } catch (error) {
  //     console.error("Error fetching engineers:", error);
  //     return apiResponse.errorResponse(res, 500, "Error fetching engineers");
  //   }
  // },

  getAllEngineers: async (req, res) => {
    try {
      // prefer body for POST, fallback to query
      const source = Object.keys(req.body || {}).length ? req.body : req.query;

      const {
        page = 1,
        limit = 10,
        searchValue = "",
        orderBy = "Newest",
        specialization = "All",
        status = "All",
        min_price,
        max_price,
        location,
        experience,
        login_user_id, // 🔹 NEW
      } = source;

      const result = await engineersModels.getAllEngineers({
        page: Number(page),
        limit: Number(limit),
        searchValue,
        orderBy,
        specialization,
        status,
        min_price,
        max_price,
        location,
        experience,
        createdBy: login_user_id ? Number(login_user_id) : null, // 🔹 PASS TO MODEL
      });

      return apiResponse.successResponse(
        res,
        200,
        "Engineers fetched successfully",
        result
      );
    } catch (error) {
      console.error("Error fetching engineers:", error);
      return apiResponse.errorResponse(res, 500, "Error fetching engineers");
    }
  },

  getSingleEngineer: async (req, res) => {
    try {
      const { id } = req.params;

      if (!id) {
        return apiResponse.errorResponse(res, 400, "Engineer ID is required");
      }

      const engineer = await engineersModels.getSingleEngineer(id);

      if (!engineer) {
        return apiResponse.errorResponse(res, 404, "Engineer not found");
      }

      return apiResponse.successResponse(
        res,
        200,
        "Engineer details fetched successfully",
        engineer
      );
    } catch (error) {
      console.error("Error fetching single engineer:", error);
      return apiResponse.errorResponse(res, 500, "Server error");
    }
  },

  async toggleActiveEngineer(req, res) {
    const { engineer_id, is_active } = req.body;

    if (!engineer_id || typeof is_active === "undefined") {
      return apiResponse.errorResponse(
        res,
        400,
        "Both 'engineer_id' and 'is_active' are required"
      );
    }

    try {
      const result = await engineersModels.toggleActiveEngineer(
        engineer_id,
        is_active
      );

      if (result.success) {
        return res.status(200).json({
          success: true,
          message: "Engineer status updated successfully",
          data: result.data,
        });
      } else {
        return apiResponse.errorResponse(res, 500, result.message);
      }
    } catch (error) {
      console.error("Error toggling engineer status:", error.message);
      return apiResponse.errorResponse(res, 500, "Server error");
    }
  },

  deleteEngineer: async (req, res) => {
    try {
      const { engineerId } = req.params;

      if (!engineerId) {
        return apiResponse.errorResponse(res, 400, "Engineer ID is required");
      }

      const result = await engineersModels.deleteEngineer(engineerId);

      if (!result.success) {
        return apiResponse.errorResponse(res, 404, "Engineer not found");
      }

      return apiResponse.successResponse(
        res,
        200,
        "Engineer deleted successfully"
      );
    } catch (error) {
      console.error("Error deleting engineer:", error);
      return apiResponse.errorResponse(res, 500, "Server error");
    }
  },

  updateEngineer: async (req, res) => {
    try {
      const { engineerId } = req.params;
      const {
        site_id, // Make sure to include site_id in the request body
        property_id, // Make sure to include property_id in the request body
        site_status,
        engineer_name,
        specialization,
        description,
        location,
        experiance,
        is_active = 1,
        email = null,
        phone = null,
        linkedIn = null,
        whatsapp_no = null,
        image_url,
        video_url,
        pdf_url = [],
        min_price, // Add these if needed
        max_price, // Add these if needed
      } = req.body;

      const result = await engineersModels.updateEngineer(engineerId, {
        site_id, // Pass site_id to the model
        property_id, // Pass property_id to the model
        site_status,
        engineer_name,
        specialization,
        description,
        location,
        experiance,
        is_active,
        email,
        phone,
        linkedIn,
        whatsapp_no,
        image_url,
        video_url,
        pdf_url,
        min_price, // Pass these if needed
        max_price, // Pass these if needed
      });

      if (result.success) {
        return apiResponse.successResponse(
          res,
          200,
          "Engineer updated successfully"
        );
      } else {
        return apiResponse.errorResponse(res, 500, "Failed to update engineer");
      }
    } catch (error) {
      console.error("Error updating engineer:", error);
      return apiResponse.errorResponse(res, 500, "Server error");
    }
  },

  getCivilEngineers: async (req, res) => {
    try {
      const result = await engineersModels.getEngineersBySpecialization(
        "Civil"
      );
      return apiResponse.successResponse(
        res,
        200,
        "Civil engineers fetched successfully",
        result
      );
    } catch (error) {
      console.error("Error fetching Civil engineers:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Error fetching Civil engineers"
      );
    }
  },

  getArchitectureEngineers: async (req, res) => {
    try {
      const result = await engineersModels.getEngineersBySpecialization(
        "Architecture"
      );
      return apiResponse.successResponse(
        res,
        200,
        "Architecture engineers fetched successfully",
        result
      );
    } catch (error) {
      console.error("Error fetching Architecture engineers:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Error fetching Architecture engineers"
      );
    }
  },

  getInteriorDesigners: async (req, res) => {
    try {
      const result = await engineersModels.getEngineersBySpecialization(
        "Interior Designer"
      );
      return apiResponse.successResponse(
        res,
        200,
        "Interior Designers fetched successfully",
        result
      );
    } catch (error) {
      console.error("Error fetching Interior Designers:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Error fetching Interior Designers"
      );
    }
  },

  getLawyer: async (req, res) => {
    try {
      const result = await engineersModels.getEngineersBySpecialization(
        "Lawyer"
      );
      return apiResponse.successResponse(
        res,
        200,
        "Lawyers fetched successfully",
        result
      );
    } catch (error) {
      console.error("Error fetching Lawyers:", error);
      return apiResponse.errorResponse(res, 500, "Error fetching Lawyers");
    }
  },

  // controller of experiance list
  getExperianceList: async (req, res) => {
    try {
      const result = await engineersModels.getExperianceList();
      return apiResponse.successResponse(
        res,
        200,
        "Experiance List fetched successfully",
        result
      );
    } catch (error) {
      console.error("Error fetching Experiance List:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Error fetching Experiance List"
      );
    }
  },

  // get price range
  getPriceRange: async (req, res) => {
    try {
      const result = await engineersModels.getPriceRange();
      return apiResponse.successResponse(
        res,
        200,
        "Price range fetched successfully",
        result
      );
    } catch (error) {
      console.error("Error fetching price range:", error);
      return apiResponse.errorResponse(res, 500, "Error fetching price range");
    }
  },

  // get category count
  // Get category count for sites by engineer_id
  getSiteCategoryCount: async (req, res) => {
    try {
      const { engineer_id } = req.params;

      if (!engineer_id) {
        return apiResponse.errorResponse(res, 400, "Engineer ID is required");
      }

      const result = await engineersModels.getSiteCategoryCount(engineer_id);

      return apiResponse.successResponse(
        res,
        200,
        "Site category count fetched successfully",
        result
      );
    } catch (error) {
      console.error("Error fetching site category count:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Error fetching site category count"
      );
    }
  },
};

module.exports = engineersController;
