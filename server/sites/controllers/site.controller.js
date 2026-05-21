const apiResponse = require("../../src/utils/ApiResponse");
const siteModel = require("../models/site.model");

const siteControllers = {
  createSites: async (req, res) => {
    try {
      const {
        locality_id,
        locality_name,
        name,
        category,
        description,
        additional_features,
        police_station_coords,
        hospital_coords,
        school_coords,
        railway_station_coords,
        status,
        image_urls, // MULTIPLE IMAGES: Changed from image_url to image_urls (array)
        video_url,
        members_id,
        min_price, //  NEW
        max_price, //  NEW
        created_by,
      } = req.body;

      // Basic validation
      if (
        !locality_id ||
        !name ||
        !category ||
        !description ||
        !Array.isArray(additional_features)
      ) {
        return apiResponse.errorResponse(
          res,
          400,
          "Required fields missing or invalid. 'additional_features' must be an array."
        );
      }

      // MULTIPLE IMAGES: Validate image_urls is an array if provided
      if (image_urls && !Array.isArray(image_urls)) {
        return apiResponse.errorResponse(
          res,
          400,
          "image_urls must be an array"
        );
      }

      const result = await siteModel.createSites({
        locality_id,
        locality_name,
        name,
        category,
        description,
        additional_features,
        police_station_coords,
        hospital_coords,
        school_coords,
        railway_station_coords,
        status,
        image_urls, // MULTIPLE IMAGES: Pass the array
        video_url,
        members_id,
        min_price, //  NEW
        max_price,
        created_by,
      });

      return apiResponse.successResponse(
        res,
        200,
        "Site created successfully",
        result.siteId
      );
    } catch (error) {
      console.error(error);
      return apiResponse.errorResponse(res, 500, "Error creating site");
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

  // getAllSites: async (req, res) => {
  //   try {
  //     const filters = {
  //       isActive: req.query.isActive ? Number(req.query.isActive) : null,
  //       dateFrom: req.query.dateFrom || null,
  //       dateTo: req.query.dateTo || null,
  //       orderBy: req.query.orderBy || null,
  //       siteTypes: req.query.siteTypes ? req.query.siteTypes.split(",") : [],
  //       siteStatus: req.query.siteStatus ? req.query.siteStatus.split(",") : [],
  //       page: req.query.page ? parseInt(req.query.page) : 1,
  //       limit: req.query.limit ? parseInt(req.query.limit) : 10,
  //       searchValue: req.query.searchValue || null,

  //       // NEW FILTERS
  //       siteLocation: req.query.siteLocation || null,
  //       minPrice: req.query.minPrice ? Number(req.query.minPrice) : null,
  //       maxPrice: req.query.maxPrice ? Number(req.query.maxPrice) : null,
  //       siteType: req.query.siteType,

  //       singleSiteStatus: req.query.singleSiteStatus,
  //     };

  //     const { data, totalItems, totalPages, currentPage } =
  //       await siteModel.getFilteredSites(filters);

  //     return res.status(200).json({
  //       success: true,
  //       message: "Sites fetched successfully",
  //       data,
  //       pagination: {
  //         totalItems,
  //         totalPages,
  //         currentPage,
  //       },
  //     });
  //   } catch (error) {
  //     console.error("Fetch Error:", error);
  //     return res.status(500).json({
  //       success: false,
  //       message: "Server error while fetching sites",
  //       error: error.message,
  //     });
  //   }
  // },

  // controllers/siteControllers.js (or wherever your controller lives)
  // controllers/site.controller.js (replace your existing getAllSites with this)
  getAllSites: async (req, res) => {
    try {
      // safe check: ensure req.body is an object before calling Object.keys
      const source =
        req.body && typeof req.body === "object" && Object.keys(req.body).length
          ? req.body
          : req.query || {};

      const filters = {
        isActive: source.isActive ? Number(source.isActive) : null,
        dateFrom: source.dateFrom || null,
        dateTo: source.dateTo || null,
        orderBy: source.orderBy || null,
        siteTypes: source.siteTypes
          ? typeof source.siteTypes === "string"
            ? source.siteTypes.split(",")
            : source.siteTypes
          : [],
        siteStatus: source.siteStatus
          ? typeof source.siteStatus === "string"
            ? source.siteStatus.split(",")
            : source.siteStatus
          : [],
        page: source.page ? parseInt(source.page, 10) : 1,
        limit: source.limit ? parseInt(source.limit, 10) : 10,
        searchValue: source.searchValue || null,

        // NEW FILTERS
        siteLocation: source.siteLocation || null,
        minPrice: source.minPrice ? Number(source.minPrice) : null,
        maxPrice: source.maxPrice ? Number(source.maxPrice) : null,
        siteType: source.siteType || null,
        singleSiteStatus: source.singleSiteStatus || null,
        login_user_id: source.login_user_id
          ? Number(source.login_user_id)
          : null, // <-- added
      };

      const { data, totalItems, totalPages, currentPage } =
        await siteModel.getFilteredSites(filters);

      return res.status(200).json({
        success: true,
        message: "Sites fetched successfully",
        data,
        pagination: {
          totalItems,
          totalPages,
          currentPage,
        },
      });
    } catch (error) {
      console.error("Fetch Error:", error);
      return res.status(500).json({
        success: false,
        message: "Server error while fetching sites",
        error: error.message,
      });
    }
  },

  getSingleSiteDetail: async (req, res) => {
    const { site_id } = req.body;

    if (!site_id) {
      return apiResponse.errorResponse(res, 400, "Site ID is required");
    }

    try {
      const site = await siteModel.getSingleSiteDetailById(site_id);

      if (!site) {
        return apiResponse.errorResponse(res, 404, "Site not found");
      }

      return apiResponse.successResponse(
        res,
        200,
        "Site detail fetched successfully",
        site
      );
    } catch (error) {
      console.error("Error while fetching site detail:", error.message);
      return apiResponse.errorResponse(
        res,
        500,
        "Error fetching single site detail"
      );
    }
  },

  async deleteSite(req, res) {
    const { site_id } = req.body;

    if (!site_id) {
      return apiResponse.errorResponse(res, 400, "Site ID is required");
    }

    try {
      const deleted = await siteModel.deleteSiteById(site_id);

      if (!deleted) {
        return apiResponse.errorResponse(
          res,
          404,
          "Site not found or already deleted"
        );
      }

      return apiResponse.successResponse(res, 200, "Site deleted successfully");
    } catch (error) {
      console.error("Error deleting site:", error);
      return apiResponse.errorResponse(res, 500, "Error deleting site");
    }
  },

  toggleSwitchActive: async (req, res) => {
    const { site_id, is_active } = req.body;

    // Validate input
    if (typeof site_id !== "number" || (is_active !== 0 && is_active !== 1)) {
      return apiResponse.errorResponse(
        res,
        400,
        "Invalid input. 'site_id' must be a number and 'is_active' must be 0 or 1"
      );
    }

    try {
      const result = await siteModel.toggleSwitchStatusById(site_id, is_active);

      if (result.success) {
        return apiResponse.successResponse(
          res,
          200,
          "Site activation status updated successfully",
          result.data
        );
      } else {
        return apiResponse.errorResponse(res, 404, result.message);
      }
    } catch (error) {
      console.error("Error toggling site is_active:", error.message);
      return apiResponse.errorResponse(res, 500, "Error updating site status");
    }
  },

  getAllSiteNames: async (req, res) => {
    try {
      const siteNames = await siteModel.getAllSiteNames();

      return apiResponse.successResponse(
        res,
        200,
        "Site names fetched successfully",
        siteNames
      );
    } catch (error) {
      console.error("Error fetching site names:", error.message);
      return apiResponse.errorResponse(res, 500, "Error fetching site names");
    }
  },

  editSite: async (req, res) => {
    try {
      const {
        site_id,
        locality_id,
        locality_name,
        name,
        category,
        min_price,
        max_price,
        description,
        additional_features,
        police_station_coords,
        hospital_coords,
        school_coords,
        railway_station_coords,
        status,
        image_urls, // MULTIPLE IMAGES: Changed from image_url to image_urls
        video_url,
        members_id, // optional
      } = req.body;

      if (!site_id) {
        return apiResponse.errorResponse(res, 400, "Site ID is required");
      }

      // MULTIPLE IMAGES: Validate image_urls is an array if provided
      if (image_urls && !Array.isArray(image_urls)) {
        return apiResponse.errorResponse(
          res,
          400,
          "image_urls must be an array"
        );
      }

      const result = await siteModel.editSite({
        site_id,
        locality_id,
        locality_name,
        name,
        category,
        min_price,
        max_price,
        description,
        additional_features,
        police_station_coords,
        hospital_coords,
        school_coords,
        railway_station_coords,
        status,
        image_urls, // MULTIPLE IMAGES: Pass the array
        video_url,
        members_id,
      });

      if (result.success) {
        return apiResponse.successResponse(
          res,
          200,
          "Site updated successfully",
          result.data
        );
      } else {
        return apiResponse.errorResponse(res, 400, result.message);
      }
    } catch (error) {
      console.error("Error updating site:", error);
      return apiResponse.errorResponse(res, 500, "Error updating site");
    }
  },

  // i want to get the site_id and name where locality_id matches
  async getSitesByLocalityId(req, res) {
    try {
      const { locality_id } = req.body;

      if (!locality_id) {
        return apiResponse.errorResponse(res, 400, "Locality ID is required");
      }

      const sites = await siteModel.getSitesByLocalityId(locality_id);

      return apiResponse.successResponse(
        res,
        200,
        "Sites fetched successfully",
        sites
      );
    } catch (error) {
      console.error("Error fetching sites by locality ID:", error.message);
      return apiResponse.errorResponse(
        res,
        500,
        "Error fetching sites by locality ID"
      );
    }
  },

  // related sites based on the localityId
  getSitesByLocalityIdWithDetails: async (req, res) => {
    try {
      const { locality_id } = req.body;

      if (!locality_id) {
        return apiResponse.errorResponse(res, 400, "Locality ID is required");
      }

      const sites = await siteModel.getSitesByLocalityIdWithDetails(
        locality_id
      );

      return apiResponse.successResponse(
        res,
        200,
        "Related sites fetched successfully",
        sites
      );
    } catch (error) {
      console.error(
        "Error fetching related sites by locality ID:",
        error.message
      );
      return apiResponse.errorResponse(
        res,
        500,
        "Error fetching related sites by locality ID"
      );
    }
  },

  // count of category based on localit_id
  getCategoryCountsByLocalityId: async (req, res) => {
    try {
      const { locality_id } = req.query;

      // Validate input
      if (!locality_id) {
        return apiResponse.errorResponse(res, 400, "Locality ID is required");
      }

      // Convert to number
      const localityId = parseInt(locality_id);
      if (isNaN(localityId)) {
        return apiResponse.errorResponse(res, 400, "Invalid Locality ID");
      }

      const categoryCounts = await siteModel.getCategoryCountsByLocalityId(
        localityId
      );

      return apiResponse.successResponse(
        res,
        200,
        "Category counts fetched successfully",
        categoryCounts
      );
    } catch (error) {
      console.error("Error fetching category counts:", error.message);
      return apiResponse.errorResponse(
        res,
        500,
        "Error fetching category counts"
      );
    }
  },
};

module.exports = siteControllers;
