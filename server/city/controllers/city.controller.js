const apiResponse = require("../../src/utils/ApiResponse");
const cityModel = require("../model/city.model");
const cloudinary = require("../../config/cloudinary");
const streamifier = require("streamifier");

const cityController = {

  // My first Jenkins Pipcleeline test - createCity method with enhanced error handling and response structure.
  // createCity: async (req, res) => {
  //   try {
  //     const {
  //       name,
  //       category,
  //       description,
  //       features,
  //       image_urls,
  //       video_url,
  //       created_by,
  //     } = req.body;

  //     if (!name || !category || !description || !Array.isArray(features)) {
  //       return apiResponse.successResponse(
  //         res,
  //         400,
  //         "All fields are required and features must be an array."
  //       );
  //     }

  //     const result = await cityModel.createCity({
  //       name,
  //       category,
  //       description,
  //       features,
  //       image_urls,
  //       video_url,
  //       created_by, // ✅ Added
  //     });

  //     return apiResponse.successResponse(
  //       res,
  //       200,
  //       "City created successfully",
  //       result.cityId
  //     );
  //   } catch (error) {
  //     console.log(error);
  //     return apiResponse.errorResponse(res, 500, "Error creating city");
  //   }
  // },

  createCity: async (req, res) => {
    try {
      const {
        name,
        category,
        description,
        features,
        image_urls,
        video_url,
        created_by,
      } = req.body;

      if (!name || !category || !description || !Array.isArray(features)) {
        return apiResponse.successResponse(
          res,
          400,
          "All fields are required and features must be an array."
        );
      }

      // Call the model function
      const result = await cityModel.createCity({
        name,
        category,
        description,
        features,
        image_urls,
        video_url,
        created_by,
      });

      // Check the result from model
      if (result.success) {
        return apiResponse.successResponse(
          res,
          200,
          result.message || "City created successfully",
          result.cityId
        );
      } else {
        // If city already exists or other error
        return apiResponse.successResponse(
          res,
          409, // 409 Conflict for duplicate
          result.message || "City creation failed"
        );
      }
    } catch (error) {
      console.log(error);
      return apiResponse.errorResponse(res, 500, "Error creating city");
    }
  },

  async uploadAssets(req, res) {
    try {
      // MARK:- fix response.
      if (!req.image && !req.video) {
        return apiResponse.successResponse(res, 400, "No assets uploaded");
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

  // controller
  async getAllCities(req, res) {
    try {
      // prefer body for POST, fallback to query (keeps compatibility)
      const source = Object.keys(req.body).length ? req.body : req.query;

      const {
        isActive,
        dateFrom,
        dateTo,
        orderBy,
        propertyTypes,
        searchValue,
        page = 1,
        limit = 10,
        login_user_id,
      } = source;

      const filterOptions = {
        isActive: isActive !== undefined ? Number(isActive) : null,
        dateFrom: dateFrom || null,
        dateTo: dateTo || null,
        orderBy: orderBy || null,
        propertyTypes: propertyTypes
          ? typeof propertyTypes === "string"
            ? JSON.parse(propertyTypes)
            : propertyTypes
          : [],
        searchValue: searchValue || null,
        page: Number(page) || 1,
        limit: Number(limit) || 10,
        createdBy: login_user_id ? Number(login_user_id) : null,
      };

      const result = await cityModel.getAllCitiesWithAssets(filterOptions);

      return res.status(200).json({
        success: true,
        message: "Cities fetched successfully",
        data: result.cities,
        pagination: {
          totalItems: result.totalItems,
          totalPages: result.totalPages,
          currentPage: result.currentPage,
        },
      });
    } catch (error) {
      console.error("Fetch Error:", error);
      return res.status(500).json({
        success: false,
        message: "Server error",
        error: error.message,
      });
    }
  },
  // get single city detail.
  getSingleCityDetail: async (req, res) => {
    const { city_id } = req.body;
    if (!city_id) {
      return apiResponse.successResponse(res, 400, "City Id is required");
    }

    try {
      const city = await cityModel.getSingleDetailById(city_id);

      if (!city) {
        return apiResponse.errorResponse(res, 404, "City Not Found");
      }

      return apiResponse.successResponse(
        res,
        200,
        "City detail fetched successfully",
        city
      );
    } catch (error) {
      console.error("Fetch Single City Error:", error);
      return apiResponse.errorResponse(res, 500, "Error fetching city detail");
    }
  },

  // Inside cityController
  async toggleCitySwitch(req, res) {
    const { city_id, is_active } = req.body;

    if (typeof city_id === "undefined" || typeof is_active === "undefined") {
      return apiResponse.errorResponse(
        res,
        400,
        "City ID and status are required"
      );
    }

    try {
      const isUpdated = await cityModel.toggleCityStatus(city_id, is_active);

      if (!isUpdated) {
        return apiResponse.errorResponse(
          res,
          404,
          "City not found or status unchanged"
        );
      }

      const msg = is_active == 0 ? "City Deactivated" : "City Activated";

      return apiResponse.successResponse(res, 200, msg, { city_id, is_active });
    } catch (error) {
      console.error("Error toggling city status:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Failed to update city status"
      );
    }
  },

  // delete city
  async deleteCity(req, res) {
    const { city_id } = req.body;

    if (!city_id) {
      return apiResponse.errorResponse(res, 400, "City ID is required");
    }

    try {
      const deleted = await cityModel.deleteCityById(city_id);

      if (!deleted) {
        return apiResponse.errorResponse(
          res,
          404,
          "City not found or already deleted"
        );
      }

      return apiResponse.successResponse(res, 200, "City deleted successfully");
    } catch (error) {
      console.error("Delete City Error:", error);
      return apiResponse.errorResponse(res, 500, "Failed to delete city");
    }
  },

  // Inside cityController
  async listCityAndCityId(req, res) {
    try {
      const cities = await cityModel.listCityNamesAndIds();

      return apiResponse.successResponse(
        res,
        200,
        "City list fetched successfully",
        cities
      );
    } catch (error) {
      console.error("List City Name/ID Error:", error);
      return apiResponse.errorResponse(res, 500, "Failed to fetch city list");
    }
  },

  // update city
  async updateCity(req, res) {
    try {
      const {
        city_id,
        name,
        category,
        description,
        features,
        image_urls, // Changed from image_url to image_urls
        video_url,
      } = req.body;

      if (!city_id) {
        return apiResponse.errorResponse(res, 400, "City ID is required");
      }

      // Check if city exists
      const existingCity = await cityModel.getSingleDetailById(city_id);
      if (!existingCity) {
        return apiResponse.errorResponse(res, 404, "City not found");
      }

      // Prepare update data (only include fields that are provided)
      const updateData = { city_id };

      if (name !== undefined) updateData.name = name;
      if (category !== undefined) updateData.category = category;
      if (description !== undefined) updateData.description = description;
      if (features !== undefined) updateData.features = features;
      if (image_urls !== undefined) updateData.image_urls = image_urls; // Changed from image_url to image_urls
      if (video_url !== undefined) updateData.video_url = video_url;

      // Update the city
      const result = await cityModel.updateCity(updateData);

      if (!result.success) {
        return apiResponse.errorResponse(res, 500, result.message);
      }

      return apiResponse.successResponse(
        res,
        200,
        "City updated successfully",
        { city_id }
      );
    } catch (error) {
      console.error("Update City Error:", error);
      return apiResponse.errorResponse(res, 500, "Error updating city");
    }
  },

  // Get top 6 cities (Tier 1 first, then Tier 2 to complete the count)
  async getTopCities(req, res) {
    try {
      const topCities = await cityModel.getTopCities();

      return apiResponse.successResponse(
        res,
        200,
        "Top cities fetched successfully",
        topCities
      );
    } catch (error) {
      console.error("Get Top Cities Error:", error);
      return apiResponse.errorResponse(res, 500, "Error fetching top cities");
    }
  },

  // Add this method inside cityController
  async getSiteCountByCities(req, res) {
    try {
      const { city_ids } = req.body;

      if (!Array.isArray(city_ids) || city_ids.length === 0) {
        return apiResponse.errorResponse(
          res,
          400,
          "city_ids array is required"
        );
      }

      const result = await cityModel.getSiteCountByCities(city_ids);

      return apiResponse.successResponse(
        res,
        200,
        "Site counts fetched successfully",
        result
      );
    } catch (error) {
      console.error("Controller: getSiteCountByCities error:", error);
      return apiResponse.errorResponse(res, 500, "Failed to fetch site counts");
    }
  },
};

module.exports = cityController;
