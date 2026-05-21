const apiResponse = require("../../src/utils/ApiResponse");
const customersModel = require("../model/customer.model");
const bcrypt = require("bcrypt");

const customersController = {
  // create customer.
  async createCustomer(req, res) {
    const { first_name, last_name, email, phone_number, username, password } =
      req.body;

    // Basic validation
    if (!first_name || !last_name || !email || !username || !password) {
      return apiResponse.errorResponse(res, 400, "All fields are required!");
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    try {
      const customerId = await customersModel.createCustomer({
        first_name,
        last_name,
        email,
        phone_number,
        username,
        password: hashedPassword,
      });

      return apiResponse.successResponse(
        res,
        200,
        "Customer created successfully",
        { id: customerId }
      );
    } catch (error) {
      console.error("Error creating customer:", error.message);

      // Handle specific error cases
      if (error.message.includes("ER_DUP_ENTRY")) {
        if (error.message.includes("email")) {
          return apiResponse.errorResponse(res, 409, "Email already exists");
        }
        if (error.message.includes("username")) {
          return apiResponse.errorResponse(res, 409, "Username already exists");
        }
      }

      return apiResponse.errorResponse(res, 500, error.message);
    }
  },

  // get all customer with pagination
  async allCustomerList(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      const { customers, totalCount } = await customersModel.customerList(
        page,
        limit
      );

      return apiResponse.successResponse(
        res,
        200,
        "All customers fetched successfully",
        {
          customers,
          currentPage: page,
          totalPages: Math.ceil(totalCount / limit),
          totalItems: totalCount,
          limit,
        }
      );
    } catch (error) {
      console.error("Error fetching customers:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Failed to retrieve customers"
      );
    }
  },

  // delete customer.
  async deleteCustomer(req, res) {
    const { id } = req.body;

    if (!id) {
      return apiResponse.errorResponse(res, 400, "Customer ID is required");
    }

    try {
      const isDeleted = await customersModel.deleteCustmerThroughId(id);

      if (!isDeleted) {
        return apiResponse.errorResponse(res, 404, "Customer not found");
      }

      return apiResponse.successResponse(
        res,
        200,
        "Customer deleted successfully"
      );
    } catch (error) {
      console.error("Error deleting customer:", error);
      return apiResponse.errorResponse(res, 500, "Failed to delete customer");
    }
  },

  // handleToggleSwitch
  async toggleStwitch(req, res) {
    const { id, isActive } = req.body;

    try {
      const isUpdated = await customersModel.handleToggleSwitch(id, isActive);

      if (!isUpdated) {
        return apiResponse.errorResponse(res, 404, "Customer not found");
      }

      let msg = isActive == 0 ? "Customer Disabled" : "Active Customer";

      return apiResponse.successResponse(res, 200, msg, { id, isActive });
    } catch (error) {
      console.error("Error toggling customer status:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Failed to update customer status"
      );
    }
  },

  async getCustomerDetail(req, res) {
    const { id } = req.body;

    try {
      const customerData = await customersModel.getSingleCustomerDetail(id);

      if (!customerData) {
        return apiResponse.errorResponse(res, 404, "Customer not found");
      }

      return apiResponse.successResponse(
        res,
        200,
        "Customer detail fetched successfully",
        customerData
      );
    } catch (error) {
      console.error("Error fetching customer details:", error);
      return apiResponse.errorResponse(
        res,
        500,
        "Failed to retrieve customer details"
      );
    }
  },

  // filter api to filter the customer based on the filter data user send
  async filterCustomers(req, res) {
    try {
      const {
        sortBy,
        status,
        fromDate,
        toDate,
        username,
        page = 1,
        limit = 10,
      } = req.body;

      // Convert status: 'Enable' / 'Disable' to is_active
      let isActive = null;
      if (status === "Enable") isActive = 1;
      else if (status === "Disable") isActive = 0;

      // Initialize date variables
      let dateFrom = fromDate || null;
      let dateTo = toDate || null;

      // Handle date ranges based on sortBy selection
      if (sortBy && sortBy !== "Newest" && sortBy !== "Oldest") {
        const today = new Date();

        if (sortBy === "Last 15 Days") {
          dateFrom = new Date(today.setDate(today.getDate() - 15))
            .toISOString()
            .split("T")[0];
          dateTo = new Date().toISOString().split("T")[0];
        } else if (sortBy === "Last Month") {
          dateFrom = new Date(today.getFullYear(), today.getMonth() - 1, 1)
            .toISOString()
            .split("T")[0];
          dateTo = new Date(today.getFullYear(), today.getMonth(), 0)
            .toISOString()
            .split("T")[0];
        } else if (sortBy === "Last Year") {
          dateFrom = new Date(today.getFullYear() - 1, 0, 1)
            .toISOString()
            .split("T")[0];
          dateTo = new Date(today.getFullYear() - 1, 11, 31)
            .toISOString()
            .split("T")[0];
        }
      }

      // Only apply orderBy if explicitly selected
      let orderBy = null;
      if (sortBy === "Newest") orderBy = "created_at DESC";
      else if (sortBy === "Oldest") orderBy = "created_at ASC";

      const filters = {
        isActive,
        dateFrom,
        dateTo,
        orderBy,
        username: username?.trim() || null,
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
      };

      const result = await customersModel.filterCustomers(filters);

      return apiResponse.successResponse(
        res,
        200,
        "Customers filtered successfully",
        {
          customers: result.customers,
          currentPage: parseInt(page, 10),
          totalPages: result.totalPages,
          totalItems: result.totalItems,
        }
      );
    } catch (error) {
      console.error("Filter error:", error);
      return apiResponse.errorResponse(res, 500, "Internal Server Error");
    }
  },

  // POST /toggle-like
  // Single endpoint for both like and unlike
  async toggleLike(req, res) {
    try {
      const { customer_id, property_id, user_property_id } = req.body;

      if (!customer_id) {
        return apiResponse.errorResponse(res, 400, "customer_id is required");
      }

      if (!property_id && !user_property_id) {
        return apiResponse.errorResponse(
          res,
          400,
          "Either property_id or user_property_id is required"
        );
      }

      const result = await customersModel.toggleLikeProperty({
        customer_id,
        property_id: property_id || null,
        user_property_id: user_property_id || null,
      });

      const message = result.liked
        ? "Property liked successfully"
        : "Property unliked successfully";

      return apiResponse.successResponse(res, 200, message, {
        liked: result.liked,
        action: result.action,
        id: result.id,
      });
    } catch (error) {
      console.error("Error toggling like:", error);
      return apiResponse.errorResponse(
        res,
        500,
        error.message || "Failed to toggle like"
      );
    }
  },

  // POST /is-liked
  // used on website to check if this customer liked this property
  async isLiked(req, res) {
    try {
      const { customer_id, property_id, user_property_id } = req.body;

      if (!customer_id) {
        return apiResponse.errorResponse(res, 400, "customer_id is required");
      }

      if (!property_id && !user_property_id) {
        return apiResponse.errorResponse(
          res,
          400,
          "Either property_id or user_property_id is required"
        );
      }

      const isLiked = await customersModel.isPropertyLiked({
        customer_id,
        property_id: property_id || null,
        user_property_id: user_property_id || null,
      });

      return apiResponse.successResponse(res, 200, "Like status fetched", {
        liked: isLiked,
      });
    } catch (error) {
      console.error("Error checking like status:", error);
      return apiResponse.errorResponse(
        res,
        500,
        error.message || "Failed to fetch like status"
      );
    }
  },

  // POST /likes-count
  // used to show: "X likes" on property detail page
  async likesCount(req, res) {
    try {
      const { property_id, user_property_id } = req.body;

      if (!property_id && !user_property_id) {
        return apiResponse.errorResponse(
          res,
          400,
          "Either property_id or user_property_id is required"
        );
      }

      const count = await customersModel.getLikesCount({
        property_id: property_id || null,
        user_property_id: user_property_id || null,
      });

      return apiResponse.successResponse(res, 200, "Likes count fetched", {
        count,
      });
    } catch (error) {
      console.error("Error getting likes count:", error);
      return apiResponse.errorResponse(
        res,
        500,
        error.message || "Failed to fetch likes count"
      );
    }
  },

  // GET /liked-properties/:customer_id
  // Get all properties liked by a customer
  async getLikedProperties(req, res) {
    try {
      const { customer_id } = req.params;

      if (!customer_id) {
        return apiResponse.errorResponse(res, 400, "customer_id is required");
      }

      const likedProperties = await customersModel.getCustomerLikedProperties(
        customer_id
      );

      return apiResponse.successResponse(res, 200, "Liked properties fetched", {
        properties: likedProperties,
        count: likedProperties.length,
      });
    } catch (error) {
      console.error("Error getting liked properties:", error);
      return apiResponse.errorResponse(
        res,
        500,
        error.message || "Failed to fetch liked properties"
      );
    }
  },
};

module.exports = customersController;
