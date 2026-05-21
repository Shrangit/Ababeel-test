const brandModels = require("../model/brand.model");

const brandController = {
  // add brand controller
  addBrand: async (req, res) => {
    try {
      const { brand_name, image_url, link_item } = req.body;

      if (!brand_name || !image_url || !link_item) {
        return res
          .status(400)
          .json({ success: false, message: "All fields are required" });
      }

      const result = await brandModels.addBrand({
        brand_name,
        image_url,
        link_item,
      });

      return res.status(201).json({
        success: true,
        message: "Brand added successfully",
        data: {
          brand_id: result.insertId,
          brand_name,
          image_url,
          link_item,
        },
      });
    } catch (error) {
      console.error("Add Brand Error:", error);
      return res.status(500).json({
        success: false,
        message: "Server error while adding brand",
        error: error.message,
      });
    }
  },

  // upload assets
  uploadAsset: async (req, res) => {
    try {
      const imageUrl = req.image || null;

      if (!imageUrl) {
        return res.status(400).json({
          success: false,
          message: "Image upload failed",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Image uploaded successfully",
        data: {
          imageUrl,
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

  // getAllBrands: async (req, res) => {
  //   try {
  //     const page = parseInt(req.query.page) || 1;
  //     const limit = parseInt(req.query.limit) || 10;

  //     if (isNaN(page) || page < 1) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Invalid page number. Page must be a positive integer.",
  //       });
  //     }
  //     if (isNaN(limit) || limit < 1) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Invalid limit. Limit must be a positive integer.",
  //       });
  //     }

  //     const filters = {};
  //     if (req.query.from_date && req.query.to_date) {
  //       filters.from_date = req.query.from_date;
  //       filters.to_date = req.query.to_date;
  //     }

  //     if (req.query.construction_item) {
  //       filters.construction_item = req.query.construction_item;
  //     }

  //     if (req.query.searchValue) {
  //       filters.searchValue = req.query.searchValue;
  //     }

  //     const result = await brandModels.getAllBrands(page, limit, filters);

  //     return res.status(200).json({
  //       success: true,
  //       message: "Brands fetched successfully",
  //       data: result.brands,
  //       pagination: result.pagination,
  //     });
  //   } catch (error) {
  //     console.error("Get Brands Error:", error);
  //     return res.status(500).json({
  //       success: false,
  //       message: "Server error while fetching brands",
  //       error: error.message,
  //     });
  //   }
  // },

  getAllBrands: async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      if (isNaN(page) || page < 1) {
        return res.status(400).json({
          success: false,
          message: "Invalid page number. Page must be a positive integer.",
        });
      }
      if (isNaN(limit) || limit < 1) {
        return res.status(400).json({
          success: false,
          message: "Invalid limit. Limit must be a positive integer.",
        });
      }

      const filters = {};
      if (req.query.from_date && req.query.to_date) {
        filters.from_date = req.query.from_date;
        filters.to_date = req.query.to_date;
      }

      if (req.query.construction_item) {
        filters.construction_item = req.query.construction_item;
      }

      if (req.query.searchValue) {
        filters.searchValue = req.query.searchValue;
      }

      // 🔹 NEW: Add login_user_id and role from query parameters
      const login_user_id = req.query.login_user_id
        ? Number(req.query.login_user_id)
        : null;
      const role = req.query.role || "STAFF";

      const result = await brandModels.getAllBrands(
        page,
        limit,
        filters,
        login_user_id, // 🔹 NEW
        role // 🔹 NEW
      );

      return res.status(200).json({
        success: true,
        message: "Brands fetched successfully",
        data: result.brands,
        pagination: result.pagination,
      });
    } catch (error) {
      console.error("Get Brands Error:", error);
      return res.status(500).json({
        success: false,
        message: "Server error while fetching brands",
        error: error.message,
      });
    }
  },

  deleteBrandsItem: async (req, res) => {
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({ message: "Item ID is required" });
      }

      const result = await brandModels.deleteBrandItemById(id);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Brand item not found" });
      }

      res.status(200).json({ message: "Brand item deleted successfully" });
    } catch (error) {
      console.error("Error deleting brand item:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  },

  updateBrand: async (req, res) => {
    try {
      const { id } = req.params;
      const { brand_name, image_url, link_item } = req.body;

      if (!id || !brand_name || !link_item) {
        return res.status(400).json({
          success: false,
          message: "Brand ID, brand name, and link item are required",
        });
      }

      const result = await brandModels.updateBrandById(id, {
        brand_name,
        image_url, // can be undefined or null
        link_item,
      });

      if (!result) {
        return res.status(404).json({
          success: false,
          message: "Brand not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Brand updated successfully",
      });
    } catch (error) {
      console.error("Update Brand Error:", error);
      return res.status(500).json({
        success: false,
        message: "Server error while updating brand",
        error: error.message,
      });
    }
  },

  getSingleBrand: async (req, res) => {
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({
          success: false,
          message: "Brand ID is required",
        });
      }

      const brand = await brandModels.getBrandById(id);

      if (!brand) {
        return res.status(404).json({
          success: false,
          message: "Brand not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Brand fetched successfully",
        data: brand,
      });
    } catch (error) {
      console.error("Get Single Brand Error:", error);
      return res.status(500).json({
        success: false,
        message: "Server error while fetching brand",
        error: error.message,
      });
    }
  },

  // create controller to get brand_name list.
  getBrandNames: async (req, res) => {
    try {
      const brandNames = await brandModels.getBrandNames();
      return res.status(200).json({ data: brandNames });
    } catch (error) {
      console.error("Error fetching brand names:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  },
};

module.exports = brandController;
