const testimonialModel = require("../models/testimonial.model");
const apiResponse = require("../../src/utils/ApiResponse");

const testimonialController = {
  async createTestimonial(req, res) {
    try {
      const {
        property_name = null,
        customer_name = null,
        property_id = null,
        rating = null,
        description = null,
        is_approved = null,
        id ,
        created_by //--> newly added 
      } = req.body;

      const image = req.image || null;

      const result = await testimonialModel.createTestimonial({
        id ,
        property_name,
        customer_name,
        property_id,
        rating,
        description,
        image_url: image,
        is_approved,
        created_by
      });

      return apiResponse.successResponse(
        res,
        200,
        "Testimonial created successfully",
        result
      );
    } catch (error) {
      console.error("Error creating testimonial:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Failed to create testimonial"
      );
    }
  },

  async listAllTestimonials(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      const is_approved =
        req.query.is_approved !== undefined
          ? Number(req.query.is_approved)
          : undefined;

      const from = req.query.from;
      const to = req.query.to;

      const ratingFilter =
        req.query.rating && req.query.rating !== "All"
          ? req.query.rating.split(",").map(Number)
          : undefined;

      const searchValue = req.query.searchValue || null; // corrected spelling

      const { data: testimonials, totalItems } =
        await testimonialModel.getAllTestimonials({
          page,
          limit,
          is_approved,
          from,
          to,
          ratings: ratingFilter,
          searchValue, // ✅ pass to model
        });

      const totalPages = Math.ceil(totalItems / limit);

      return res.status(200).json({
        status: true,
        message: "Testimonials fetched successfully",
        data: testimonials,
        pagination: {
          totalItems,
          totalPages,
          currentPage: page,
        },
      });
    } catch (error) {
      console.error("Error fetching testimonials:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Failed to fetch testimonials"
      );
    }
  },
  
  async deleteTestimonial(req, res) {
    try {
      const testimonialId = req.params.id;

      if (!testimonialId) {
        return apiResponse.errorResponse(
          res,
          400,
          "Testimonial ID is required"
        );
      }

      const result = await testimonialModel.deleteTestimonial(testimonialId);

      if (result.affectedRows === 0) {
        return apiResponse.errorResponse(res, 404, "Testimonial not found");
      }

      return apiResponse.successResponse(
        res,
        200,
        "Testimonial deleted successfully"
      );
    } catch (error) {
      console.error("Error deleting testimonial:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Failed to delete testimonial"
      );
    }
  },

  async toggleSwitchIsApproved(req, res) {
    const { id, is_approved } = req.body;

    if (typeof id === "undefined" || typeof is_approved === "undefined") {
      return apiResponse.errorResponse(
        res,
        400,
        "Testimonial ID and status are required"
      );
    }

    try {
      const isUpdated = await testimonialModel.toggleIsApproved(
        id,
        is_approved
      );

      if (!isUpdated) {
        return apiResponse.errorResponse(
          res,
          404,
          "Testimonial not found or status unchanged"
        );
      }

      const msg = is_approved == 0 ? "Not approved" : "Approved";

      return apiResponse.successResponse(res, 200, msg, {
        id,
        is_approved,
      });
    } catch (error) {
      console.error("Error changing testimonial status:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Failed to update testimonial status"
      );
    }
  },

  async updateTestimonial(req, res) {
    try {
      const testimonialId = req.params.id;

      if (!testimonialId) {
        return apiResponse.errorResponse(
          res,
          400,
          "Testimonial ID is required"
        );
      }

      const {
        property_name = null,
        customer_name = null,
        property_id = null,
        rating = null,
        description = null,
        is_approved = null,
      } = req.body;

      const image_url = req.image || null;

      const result = await testimonialModel.updateTestimonial(testimonialId, {
        property_name,
        customer_name,
        property_id,
        rating,
        description,
        image_url,
        is_approved,
      });

      if (result.affectedRows === 0) {
        return apiResponse.errorResponse(res, 404, "Testimonial not found");
      }

      return apiResponse.successResponse(
        res,
        200,
        "Testimonial updated successfully"
      );
    } catch (error) {
      console.error("Error updating testimonial:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Failed to update testimonial"
      );
    }
  },
  async getSingleTestimonail(req, res){
    const {id} = req.body
    console.log("req.body", req.body)
    try {

      const result = await testimonialModel.fetchSingleTesttimoianl(id)
      return  res.json({messge:"testimonail fetched", data : result})
      
    } catch (error) {

       console.error("Error changing testimonial status:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Failed to update testimonial status"
      );
      
    }
  }
,
  // controller for approved testimonial
  async getApprovedTestimonials(req, res) {
    try {
      const testimonials = await testimonialModel.fetchApprovedTestimonials();
      return apiResponse.successResponse(
        res,
        200,
        "Approved testimonials fetched successfully",
        testimonials
      );
    } catch (error) {
      console.error("Error fetching approved testimonials:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Failed to fetch approved testimonials"
      );
    }
  },
};

module.exports = testimonialController;
