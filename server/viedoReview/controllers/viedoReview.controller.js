const viedoReviewModel = require("../models/viedoReview.model");
const apiResponse = require("../../src/utils/ApiResponse");

const viedoReviewController = {
  // now here is add new review controller.
  async addViedoReview(req, res) {
    try {
      const {
        star_rating,
        video_url,
        customer_id,
        property_id,
        user_property_id,
      } = req.body;

      // Basic validation
      if (!star_rating || !video_url) {
        return res.status(400).json({
          success: false,
          message: "Star rating and video URL are required",
        });
      }

      // Validate rating range
      const validRatings = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0];
      if (!validRatings.includes(parseFloat(star_rating))) {
        return res.status(400).json({
          success: false,
          message: "Invalid star rating",
        });
      }

      // Insert review into DB
      const insertId = await viedoReviewModel.addViedoReview({
        star_rating,
        video_url,
        customer_id,
        property_id,
        user_property_id,
      });

      return res.status(200).json({
        success: true,
        message: "Video review added successfully",
        data: {
          videoReview_id: insertId,
        },
      });
    } catch (error) {
      console.error("Controller Error (addViedoReview):", error);
      return res.status(500).json({
        success: false,
        message: "Server error while adding review",
        error: error.message,
      });
    }
  },

  async uploadAssets(req, res) {
    try {
      // MARK:- fix response.
      if (!req.video) {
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

  // Get all video reviews with pagination + filters
  async getAllViedoReviews(req, res) {
    try {
      let { page, limit, is_approved, searchValue } = req.query;

      page = parseInt(page) || 1;
      limit = parseInt(limit) || 10;

      const result = await viedoReviewModel.getAllViedoReviews({
        page,
        limit,
        is_approved,
        searchValue,
      });

      return res.status(200).json({
        success: true,
        message: "Video reviews fetched successfully",
        data: result.reviews,
        pagination: result.pagination,
      });
    } catch (error) {
      console.error("Controller Error (getAllViedoReviews):", error);
      return res.status(500).json({
        success: false,
        message: "Server error while fetching video reviews",
        error: error.message,
      });
    }
  },

  // Get reviews by property_id
  // async getReviewsByPropertyId(req, res) {
  //   try {
  //     const { property_id } = req.params;

  //     if (!property_id) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Property ID is required",
  //       });
  //     }

  //     const reviews = await viedoReviewModel.getReviewsByPropertyId(
  //       property_id
  //     );

  //     if (reviews.length === 0) {
  //       return res.status(200).json({
  //         success: true,
  //         message: "No reviews found for this property",
  //         data: [],
  //       });
  //     }

  //     return res.status(200).json({
  //       success: true,
  //       message: "Reviews fetched successfully",
  //       data: reviews,
  //     });
  //   } catch (error) {
  //     console.error("Controller Error (getReviewsByPropertyId):", error);
  //     return res.status(500).json({
  //       success: false,
  //       message: "Server error while fetching property reviews",
  //       error: error.message,
  //     });
  //   }
  // },

  async getReviewsByPropertyOrUserProperty(req, res) {
    try {
      const { property_id, user_property_id } = req.query;

      if (!property_id && !user_property_id) {
        return res.status(400).json({
          success: false,
          message: "Either property_id or user_property_id is required.",
        });
      }

      const reviews = await viedoReviewModel.getReviewsByPropertyOrUserProperty(
        property_id,
        user_property_id
      );

      if (reviews.length === 0) {
        return res.status(200).json({
          success: true,
          message: "No reviews found for the given ID.",
          data: [],
        });
      }

      return res.status(200).json({
        success: true,
        message: "Video reviews fetched successfully",
        totalReviews: reviews.length,
        data: reviews,
      });
    } catch (error) {
      console.error(
        "Controller Error (getReviewsByPropertyOrUserProperty):",
        error
      );
      return res.status(500).json({
        success: false,
        message: "Server error while fetching video reviews",
        error: error.message,
      });
    }
  },

  // Delete review by ID
  async deleteReviewById(req, res) {
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({
          success: false,
          message: "Review ID is required",
        });
      }

      const deletedRows = await viedoReviewModel.deleteReviewById(id);

      if (deletedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Review not found or already deleted",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Review deleted successfully",
      });
    } catch (error) {
      console.error("Controller Error (deleteReviewById):", error);
      return res.status(500).json({
        success: false,
        message: "Server error while deleting review",
        error: error.message,
      });
    }
  },

  // Toggle is_approved (0 ↔ 1)
  async toggleReviewApproval(req, res) {
    try {
      const { viedoReview_id, is_approved } = req.body;

      if (viedoReview_id === undefined || is_approved === undefined) {
        return res.status(400).json({
          success: false,
          message: "viedoReview_id and is_approved are required",
        });
      }

      const result = await viedoReviewModel.toggleReviewApproval(
        viedoReview_id,
        Number(is_approved)
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Review not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: `Review approval status updated successfully`,
        data: {
          viedoReview_id,
          new_is_approved: result.newStatus,
        },
      });
    } catch (error) {
      console.error("Controller Error (toggleReviewApproval):", error);
      return res.status(500).json({
        success: false,
        message: "Server error while toggling review approval",
        error: error.message,
      });
    }
  },
};

module.exports = viedoReviewController;
