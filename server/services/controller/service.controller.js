const ApiResponse = require("../../src/utils/ApiResponse");
const serviceModel = require("../model/services.model");

const servicesController = {
  createService: async (req, res) => {
    try {
      const {
        purchase,
        category,
        title,
        tags,
        description,
        people_requirement,
        cunstruction,
        stamp_duty,
        register,
        document_requirement,
        service_price,
        service_expiry,
      } = req.body;

      // ADD DEBUGGING
      console.log("=== REQUEST BODY ===");
      console.log("Construction:", cunstruction);
      console.log("Construction type:", typeof cunstruction);
      console.log("Is array?", Array.isArray(cunstruction));
      console.log("====================");

      const service_id = await serviceModel.createService(
        {
          purchase,
          category,
          title,
          tags,
          description,
          people_requirement,
          cunstruction,
          stamp_duty,
          register,
          document_requirement,
          service_expiry,
        },
        service_price
      );

      res
        .status(201)
        .json({ message: "Service created successfully", service_id });
    } catch (error) {
      console.error("Error creating service:", error);
      res.status(500).json({ error: "Failed to create service" });
    }
  },

  // getAllServices: async (req, res) => {
  //   try {
  //     const page = parseInt(req.query.page) || 1;
  //     const limit = parseInt(req.query.limit) || 10;
  //     const searchValue = req.query.searchValue || "";
  //     const dateFrom = req.query.dateFrom || null;
  //     const dateTo = req.query.dateTo || null;
  //     const categoryValue = req.query.categoryValue || "";

  //     const result = await serviceModel.getAllServices(
  //       page,
  //       limit,
  //       searchValue,
  //       dateFrom,
  //       dateTo,
  //       categoryValue
  //     );

  //     res.status(200).json({
  //       services: result.data,
  //       pagination: result.pagination,
  //     });
  //   } catch (error) {
  //     console.error("Error fetching services:", error);
  //     res.status(500).json({ error: "Failed to fetch services" });
  //   }
  // },

  getAllServices: async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const searchValue = req.query.searchValue || "";
      const dateFrom = req.query.dateFrom || null;
      const dateTo = req.query.dateTo || null;
      const categoryValue = req.query.categoryValue || "";

      // 🔹 NEW
      const login_user_id = req.query.login_user_id
        ? Number(req.query.login_user_id)
        : null;
      const role = req.query.role || "ROOT";

      const result = await serviceModel.getAllServices(
        page,
        limit,
        searchValue,
        dateFrom,
        dateTo,
        categoryValue,
        login_user_id,
        role
      );

      res.status(200).json({
        services: result.data,
        pagination: result.pagination,
      });
    } catch (error) {
      console.error("Error fetching services:", error);
      res.status(500).json({ error: "Failed to fetch services" });
    }
  },

  deleteService: async (req, res) => {
    try {
      const { id } = req.params;

      // Check existence
      const exists = await serviceModel.serviceExists(id);
      if (!exists) {
        return res.status(404).json({ error: "Service not found" });
      }

      // Delete
      await serviceModel.deleteService(id);

      res.status(200).json({ message: "Service deleted successfully" });
    } catch (error) {
      console.error("Error deleting service:", error);
      res.status(500).json({ error: "Failed to delete service" });
    }
  },

  updateService: async (req, res) => {
    try {
      const { id } = req.params;
      const {
        purchase,
        category,
        title,
        tags,
        description,
        people_requirement,
        cunstruction,
        stamp_duty,
        register,
        document_requirement,
        service_price,
      } = req.body;

      const exists = await serviceModel.serviceExists(id);
      if (!exists) {
        return res.status(404).json({ error: "Service not found" });
      }

      await serviceModel.updateService(
        id,
        {
          purchase,
          category,
          title,
          tags,
          description,
          people_requirement,
          cunstruction,
          stamp_duty,
          register,
          document_requirement,
        },
        service_price
      );

      res.status(200).json({ message: "Service updated successfully" });
    } catch (error) {
      console.error("Error updating service:", error);
      res.status(500).json({ error: "Failed to update service" });
    }
  },

  getSingleService: async (req, res) => {
    try {
      const { id } = req.params;

      const service = await serviceModel.getSingleService(id);

      if (!service) {
        return res.status(404).json({ error: "Service not found" });
      }

      res.status(200).json({ service });
    } catch (error) {
      console.error("Error fetching service detail:", error);
      res.status(500).json({ error: "Failed to fetch service detail" });
    }
  },

  listServiceTitles: async (req, res) => {
    try {
      const titles = await serviceModel.getAllServiceTitles();
      // Return JSON array of strings
      return res.status(200).json(titles);
    } catch (error) {
      console.error("Error fetching service titles:", error);
      return res.status(500).json({ error: "Failed to fetch service titles" });
    }
  },

  filterServices: async (req, res) => {
    try {
      const purchase = req.query.purchase || "";
      const category = req.query.category || "";
      const available_service = req.query.available_service || "";

      const services = await serviceModel.getFilteredServices(
        purchase,
        category,
        available_service
      );

      res.status(200).json({ services });
    } catch (error) {
      console.error("Error fetching filtered services:", error);
      res.status(500).json({ error: "Failed to fetch filtered services" });
    }
  },
};

module.exports = servicesController;
