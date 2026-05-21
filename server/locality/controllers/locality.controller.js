const apiResponse = require("../../src/utils/ApiResponse");
const localityModel = require("../models/locality.model");

const localityController = {

  // createLocality: async (req, res) => {
  //   try {
  //     const {
  //       city_id,
  //       name,
  //       zipcode,
  //       description,
  //       features,
  //       image_urls, // Changed to array
  //       video_url,
  //       category,
  //       min_price,
  //       max_price,
  //     } = req.body;

  //     // Validation - check for image_urls as array, not image_url
  //     if (
  //       !city_id ||
  //       !name ||
  //       !zipcode ||
  //       !description ||
  //       !Array.isArray(features)
  //     ) {
  //       return apiResponse.successResponse(
  //         res,
  //         400,
  //         "Required fields: city_id, name, zipcode, description, features (array)"
  //       );
  //     }

  //     // Optional: Validate image_urls is an array if provided
  //     if (image_urls && !Array.isArray(image_urls)) {
  //       return apiResponse.successResponse(
  //         res,
  //         400,
  //         "image_urls must be an array"
  //       );
  //     }

  //     const result = await localityModel.createLocality({
  //       city_id,
  //       name,
  //       zipcode,
  //       description,
  //       features,
  //       image_urls, // Pass the array
  //       video_url,
  //       category,
  //       min_price,
  //       max_price,
  //     });

  //     if (!result.success) {
  //       return apiResponse.errorResponse(res, 400, result.message);
  //     }

  //     return apiResponse.successResponse(
  //       res,
  //       200,
  //       "Locality created successfully",
  //       { localityId: result.localityId }
  //     );
  //   } catch (error) {
  //     console.log(error);
  //     return apiResponse.errorResponse(res, 500, "Error creating locality");
  //   }
  // },

  createLocality: async (req, res) => {
  try {
    const {
      city_id,
      name,
      zipcode,
      description,
      features,
      image_urls, // array
      video_url,
      category,
      min_price,
      max_price,
      created_by, // ✅ added
    } = req.body;

    if (!city_id || !name || !zipcode || !description || !Array.isArray(features)) {
      return apiResponse.successResponse(
        res,
        400,
        "Required fields: city_id, name, zipcode, description, features (array)"
      );
    }

    if (image_urls && !Array.isArray(image_urls)) {
      return apiResponse.successResponse(res, 400, "image_urls must be an array");
    }

    const result = await localityModel.createLocality({
      city_id,
      name,
      zipcode,
      description,
      features,
      image_urls,
      video_url,
      category,
      min_price,
      max_price,
      created_by: created_by ?? null, // ✅ pass along (nullable)
    });

    if (!result.success) {
      return apiResponse.errorResponse(res, 400, result.message);
    }

    return apiResponse.successResponse(
      res,
      200,
      "Locality created successfully",
      { localityId: result.localityId }
    );
  } catch (error) {
    console.log(error);
    return apiResponse.errorResponse(res, 500, "Error creating locality");
  }
},


  async uploadAssets(req, res) {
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

  // get all created locality.
  getAllLocalities: async (req, res) => {
    try {
      const {
        isActive,
        dateFrom,
        dateTo,
        orderBy,
        searchValue,
        propertyTypes,
        page = 1,
        limit = 10,
      } = req.query;

      const hasFilters =
        isActive !== undefined ||
        dateFrom ||
        dateTo ||
        orderBy ||
        propertyTypes;

      const result = await localityModel.filterLocalities({
        isActive: isActive !== undefined ? Number(isActive) : undefined,
        dateFrom,
        dateTo,
        orderBy,
        propertyTypes: propertyTypes ? propertyTypes.split(",") : undefined,
        searchValue,
        page: Number(page),
        limit: Number(limit),
      });

      return res.status(200).json({
        success: true,
        message: "Localities fetched successfully",
        data: result.data,
        pagination: result.pagination,
      });
    } catch (error) {
      console.error("Fetch Error:", error);
      return res.status(500).json({
        success: false,
        message: "Server error while fetching localities",
        error: error.message,
      });
    }
  },

  // get single locality details
  async getSingleLocalityDetail(req, res) {
    const { locality_id } = req.body;

    if (!locality_id) {
      return apiResponse.errorResponse(res, 400, "Locality Id is reqired");
    }

    try {
      const locality = await localityModel.getSingleLocalityDetailById(
        locality_id
      );

      if (!locality) {
        return apiResponse.errorResponse(res, 404, "Locality not found");
      }

      return apiResponse.successResponse(
        res,
        200,
        "Locality detail fetched successfully",
        locality
      );
    } catch (error) {
      console.log("Error while fetching locality detail", error.message);
      return apiResponse.errorResponse(
        res,
        500,
        "Error fetching single locality detail"
      );
    }
  },

  async toggleSwitchLocality(req, res) {
    const { locality_id, is_active } = req.body;

    if (!locality_id || typeof is_active === "undefined") {
      return apiResponse.errorResponse(
        res,
        400,
        "Both 'locality_id' and 'is_active' are required"
      );
    }

    try {
      const result = await localityModel.toggleLocalitySwitch(
        locality_id,
        is_active
      );

      if (result.success) {
        return res.status(200).json({
          success: true,
          message: "Locality status updated successfully",
          data: result.data,
        });
      } else {
        return apiResponse.errorResponse(res, 500, result.message);
      }
    } catch (error) {
      console.error("Error toggling locality status:", error.message);
      return apiResponse.errorResponse(res, 500, "Server error");
    }
  },

  // delete locality
  async deleteLocality(req, res) {
    const { locality_id } = req.body;

    if (!locality_id) {
      return apiResponse.errorResponse(res, 400, "Locality ID is required");
    }

    try {
      const result = await localityModel.deleteLocalityById(locality_id);

      if (result.success) {
        return res.status(200).json({
          success: true,
          message: result.message,
        });
      } else {
        return apiResponse.errorResponse(res, 404, result.message);
      }
    } catch (error) {
      console.error("Delete Locality Error:", error.message);
      return apiResponse.errorResponse(res, 500, "Failed to delete locality");
    }
  },

  // inside localityController object

  // async updateLocality(req, res) {
  //   try {
  //     const {
  //       locality_id,
  //       city_id,
  //       name,
  //       zipcode,
  //       description,
  //       features,
  //       image_url,
  //       video_url,
  //       category,
  //       min_price,
  //       max_price,
  //     } = req.body;

  //     if (!locality_id) {
  //       return apiResponse.errorResponse(res, 400, "Locality ID is required");
  //     }

  //     const result = await localityModel.updateLocality({
  //       locality_id,
  //       city_id,
  //       name,
  //       zipcode,
  //       description,
  //       features,
  //       image_url,
  //       video_url,
  //       category,
  //       min_price,
  //       max_price,
  //     });

  //     if (result.success) {
  //       return apiResponse.successResponse(
  //         res,
  //         200,
  //         "Locality updated successfully",
  //         result.data
  //       );
  //     } else {
  //       return apiResponse.errorResponse(res, 400, result.message);
  //     }
  //   } catch (error) {
  //     console.error("Error updating locality:", error);
  //     return apiResponse.errorResponse(
  //       res,
  //       500,
  //       "Server error while updating locality"
  //     );
  //   }
  // },
  async updateLocality(req, res) {
    try {
      const {
        locality_id,
        city_id,
        name,
        zipcode,
        description,
        features,
        image_urls, // Changed from image_url to image_urls
        video_url,
        category,
        min_price,
        max_price,
      } = req.body;

      if (!locality_id) {
        return apiResponse.errorResponse(res, 400, "Locality ID is required");
      }

      const result = await localityModel.updateLocality({
        locality_id,
        city_id,
        name,
        zipcode,
        description,
        features,
        image_urls, // Changed to match model expectation
        video_url,
        category,
        min_price,
        max_price,
      });

      if (result.success) {
        return apiResponse.successResponse(
          res,
          200,
          "Locality updated successfully",
          result.data
        );
      } else {
        return apiResponse.errorResponse(res, 400, result.message);
      }
    } catch (error) {
      console.error("Error updating locality:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Server error while updating locality"
      );
    }
  },

  // get all localities with only id and name
  async getLocalityIdNameList(req, res) {
    try {
      const localities = await localityModel.getLocalityIdNameList();

      return res.status(200).json({
        success: true,
        message: "Locality id-name list fetched successfully",
        data: localities, // array like [{locality_id: 1, name: "abc"}, ...]
      });
    } catch (error) {
      console.error("Error fetching locality id-name list:", error.message);
      return apiResponse.errorResponse(
        res,
        500,
        "Error fetching locality id-name list"
      );
    }
  },

  // i want to get the list of locality_id and name where city_id matches
  async getLocalitiesByCityId(req, res) {
    try {
      const { city_id } = req.body;

      if (!city_id) {
        return apiResponse.errorResponse(res, 400, "City ID is required");
      }

      const localities = await localityModel.getLocalitiesByCityId(city_id);

      return res.status(200).json({
        success: true,
        message: "Localities fetched successfully",
        data: localities,
      });
    } catch (error) {
      console.error("Error fetching localities by city ID:", error.message);
      return apiResponse.errorResponse(
        res,
        500,
        "Error fetching localities by city ID"
      );
    }
  },

  
};

module.exports = localityController;
