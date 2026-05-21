const categoryModel = require("../model/category.model");

const categoryController = {
  createCategory: async (req, res) => {
    try {
      const { category_title, description } = req.body;

      if (!category_title) {
        return res.status(400).json({ message: "Category title is required" });
      }

      const result = await categoryModel.createCategory(
        category_title,
        description || null
      );

      res.status(201).json({
        message: "Category created successfully",
        category_id: result.insertId,
      });
    } catch (error) {
      console.error("Error creating category:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  },

  // getAllCategories: async (req, res) => {
  //   try {
  //     const page = parseInt(req.query.page, 10) || 1;
  //     const limit = parseInt(req.query.limit, 10) || 10;
  //     const dateFrom = req.query.dateFrom || null;
  //     const dateTo = req.query.dateTo || null;
  //     const searchValue = req.query.searchValue || null;

  //     // Validate pagination
  //     if (isNaN(page) || isNaN(limit)) {
  //       return res.status(400).json({ message: "Invalid pagination values" });
  //     }

  //     // Validate date range (both or none)
  //     if ((dateFrom && !dateTo) || (!dateFrom && dateTo)) {
  //       return res
  //         .status(400)
  //         .json({ message: "Both dateFrom and dateTo must be provided" });
  //     }

  //     const result = await categoryModel.getAllCategories(
  //       page,
  //       limit,
  //       dateFrom,
  //       dateTo,
  //       searchValue
  //     );

  //     res.status(200).json({
  //       data: result.data,
  //       pagination: result.pagination,
  //     });
  //   } catch (error) {
  //     console.error("Error fetching categories:", error);
  //     res.status(500).json({ message: "Internal server error" });
  //   }
  // },

  getAllCategories: async (req, res) => {
    try {
      const page = parseInt(req.query.page, 10) || 1;
      const limit = parseInt(req.query.limit, 10) || 10;
      const dateFrom = req.query.dateFrom || null;
      const dateTo = req.query.dateTo || null;
      const searchValue = req.query.searchValue || null;

      // 🔹 NEW: Add login_user_id and role parameters
      const login_user_id = req.query.login_user_id
        ? Number(req.query.login_user_id)
        : null;
      const role = req.query.role || "STAFF";

      // Validate pagination
      if (isNaN(page) || isNaN(limit)) {
        return res.status(400).json({ message: "Invalid pagination values" });
      }

      // Validate date range (both or none)
      if ((dateFrom && !dateTo) || (!dateFrom && dateTo)) {
        return res
          .status(400)
          .json({ message: "Both dateFrom and dateTo must be provided" });
      }

      // 🔹 UPDATED: Pass login_user_id and role to model
      const result = await categoryModel.getAllCategories(
        page,
        limit,
        dateFrom,
        dateTo,
        searchValue,
        login_user_id, // 🔹 NEW
        role // 🔹 NEW
      );

      res.status(200).json({
        data: result.data,
        pagination: result.pagination,
      });
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  },

  deleteCategory: async (req, res) => {
    try {
      const { id } = req.params;

      if (!id || isNaN(parseInt(id, 10))) {
        return res.status(400).json({ message: "Invalid category ID" });
      }

      const deleted = await categoryModel.deleteCategory(parseInt(id, 10));

      if (!deleted) {
        return res.status(404).json({ message: "Category not found" });
      }

      res.status(200).json({ message: "Category deleted successfully" });
    } catch (error) {
      console.error("Error deleting category:", error);
      res
        .status(500)
        .json({ message: error.message || "Internal server error" });
    }
  },

  updateCategory: async (req, res) => {
    try {
      const { id } = req.params;
      const { category_title, description } = req.body;

      // Validate ID
      if (!id || isNaN(parseInt(id, 10))) {
        return res.status(400).json({ message: "Invalid category ID" });
      }

      // Validate required fields
      if (!category_title) {
        return res.status(400).json({ message: "Category title is required" });
      }

      const updated = await categoryModel.updateCategory(
        parseInt(id, 10),
        category_title,
        description || null
      );

      if (!updated) {
        return res.status(404).json({ message: "Category not found" });
      }

      res.status(200).json({ message: "Category updated successfully" });
    } catch (error) {
      console.error("Error updating category:", error);
      res
        .status(500)
        .json({ message: error.message || "Internal server error" });
    }
  },

  // get single category details based on id
  getSingleCategoryDetail: async (req, res) => {
    try {
      const { id } = req.params;

      // Validate ID
      if (!id || isNaN(parseInt(id, 10))) {
        return res.status(400).json({ message: "Invalid category ID" });
      }

      const category = await categoryModel.getSingleCategory(parseInt(id, 10));

      res.status(200).json({
        data: category,
      });
    } catch (error) {
      console.error("Error fetching category details:", error);
      res.status(404).json({ message: error.message || "Category not found" });
    }
  },

  // get aaray of only category title create controller
  getCategories: async (req, res) => {
    try {
      const categories = await categoryModel.getCategories();

      // Map to only category titles
      const categoryTitles = categories.map((cat) => cat.category_title);

      res.status(200).json(categoryTitles);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  },
};

module.exports = categoryController;
