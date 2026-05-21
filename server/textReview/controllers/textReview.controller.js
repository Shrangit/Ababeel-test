const textRviewModel = require("../models/textReview.model");

const textReviewControllers = {
  // addTextReview: async (req, res) => {
  //   try {
  //     const { title, description, customer_id } = req.body;

  //     // Validation
  //     if (!title || !description || !customer_id) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "All fields (title, description, customer_id) are required.",
  //       });
  //     }

  //     const result = await textRviewModel.addTextReview(
  //       title,
  //       description,
  //       customer_id
  //     );

  //     res.status(201).json({
  //       success: true,
  //       message: "Review added successfully.",
  //       review_id: result.insertId,
  //     });
  //   } catch (error) {
  //     console.error("Error adding review:", error);
  //     res.status(500).json({
  //       success: false,
  //       message: "Internal server error.",
  //     });
  //   }
  // },

  // list all the reviews
  // getAllTextReviews: async (req, res) => {
  //   try {
  //     let { page, limit, is_approved } = req.query;

  //     page = parseInt(page) || 1;
  //     limit = parseInt(limit) || 10;

  //     // Convert string "1"/"0" to number or null
  //     if (is_approved === "1" || is_approved === "0") {
  //       is_approved = parseInt(is_approved);
  //     } else {
  //       is_approved = null;
  //     }

  //     const result = await textRviewModel.getAllTextReviews(
  //       page,
  //       limit,
  //       is_approved
  //     );

  //     res.status(200).json({
  //       success: true,
  //       message: "Text reviews fetched successfully.",
  //       pagination: {
  //         totalItems: result.totalItems,
  //         totalPages: result.totalPages,
  //         currentPage: result.currentPage,
  //       },
  //       data: result.data,
  //     });
  //   } catch (error) {
  //     console.error("Error fetching text reviews:", error);
  //     res.status(500).json({
  //       success: false,
  //       message: "Internal server error.",
  //     });
  //   }
  // },

  addTextReview: async (req, res) => {
    try {
      const { title, description, customer_id, property_id, user_property_id } =
        req.body;

      // Basic validation (only required fields)
      if (!description || !customer_id) {
        return res.status(400).json({
          success: false,
          message: "Fields title, description, and customer_id are required.",
        });
      }

      // property_id and user_property_id are optional (can be null)
      const result = await textRviewModel.addTextReview(
        title,
        description,
        customer_id,
        property_id || null,
        user_property_id || null
      );

      res.status(201).json({
        success: true,
        message: "Review added successfully.",
        review_id: result.insertId,
      });
    } catch (error) {
      console.error("Error adding review:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error.",
      });
    }
  },

  // getAllTextReviews: async (req, res) => {
  //   try {
  //     let { page, limit, is_approved, searchValue } = req.query;

  //     page = parseInt(page) || 1;
  //     limit = parseInt(limit) || 10;

  //     // Convert string "1"/"0" to number or null
  //     if (is_approved === "1" || is_approved === "0") {
  //       is_approved = parseInt(is_approved);
  //     } else {
  //       is_approved = null;
  //     }

  //     const result = await textRviewModel.getAllTextReviews(
  //       page,
  //       limit,
  //       is_approved,
  //       searchValue // pass searchValue to model
  //     );

  //     res.status(200).json({
  //       success: true,
  //       message: "Text reviews fetched successfully.",
  //       pagination: {
  //         totalItems: result.totalItems,
  //         totalPages: result.totalPages,
  //         currentPage: result.currentPage,
  //       },
  //       data: result.data,
  //     });
  //   } catch (error) {
  //     console.error("Error fetching text reviews:", error);
  //     res.status(500).json({
  //       success: false,
  //       message: "Internal server error.",
  //     });
  //   }
  // },

  // Toggle is_approved

  getAllTextReviews: async (req, res) => {
    try {
      let { page, limit, is_approved, searchValue } = req.query;

      page = parseInt(page) || 1;
      limit = parseInt(limit) || 1000;

      if (is_approved === "1" || is_approved === "0") {
        is_approved = parseInt(is_approved);
      } else {
        is_approved = null;
      }

      const result = await textRviewModel.getAllTextReviews(
        page,
        limit,
        is_approved,
        searchValue
      );

      res.status(200).json({
        success: true,
        message: "Text reviews fetched successfully.",
        pagination: {
          totalItems: result.totalItems,
          totalPages: result.totalPages,
          currentPage: result.currentPage,
        },
        data: result.data,
      });
    } catch (error) {
      console.error("Error fetching text reviews:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error.",
      });
    }
  },

  toggleIsApproved: async (req, res) => {
    try {
      const { textReview_id, is_approved } = req.body;

      if (!textReview_id || (is_approved !== 0 && is_approved !== 1)) {
        return res.status(400).json({
          success: false,
          message: "textReview_id and is_approved (0 or 1) are required.",
        });
      }

      const result = await textRviewModel.toggleIsApproved(
        textReview_id,
        is_approved
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Review not found.",
        });
      }

      res.status(200).json({
        success: true,
        message: "Review approval status updated successfully.",
        is_approved,
      });
    } catch (error) {
      console.error("Error updating review approval:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error.",
      });
    }
  },

  // Delete review
  deleteReview: async (req, res) => {
    try {
      const { textReview_id } = req.params;

      if (!textReview_id) {
        return res.status(400).json({
          success: false,
          message: "textReview_id is required.",
        });
      }

      const result = await textRviewModel.deleteReview(textReview_id);

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Review not found.",
        });
      }

      res.status(200).json({
        success: true,
        message: "Review deleted successfully.",
      });
    } catch (error) {
      console.error("Error deleting review:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error.",
      });
    }
  },

  getReviewsByPropertyOrUserProperty: async (req, res) => {
    try {
      const { property_id, user_property_id } = req.query;

      if (!property_id && !user_property_id) {
        return res.status(400).json({
          success: false,
          message: "Either property_id or user_property_id is required.",
        });
      }

      const result = await textRviewModel.getReviewsByPropertyOrUserProperty(
        property_id,
        user_property_id
      );

      if (result.length === 0) {
        return res.status(404).json({
          success: false,
          message: "No reviews found for the given ID.",
          data: [],
        });
      }

      res.status(200).json({
        success: true,
        message: "Reviews fetched successfully.",
        totalReviews: result.length,
        data: result,
      });
    } catch (error) {
      console.error("Error fetching reviews by property/user property:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error.",
      });
    }
  },
};

module.exports = textReviewControllers;
