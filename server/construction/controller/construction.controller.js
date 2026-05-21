const constructionModel = require("../model/construction.model");

const contsructionCotroller = {
  addConstructionItem: async (req, res) => {
    try {
      const {
        construction_item,
        title,
        description,
        brand_selection,
        percentage,
      } = req.body;

      if (!construction_item || !title || !percentage || !brand_selection) {
        return res.status(400).json({ message: "Required fields are missing" });
      }

      const result = await constructionModel.addConstructionItem({
        construction_item,
        title,
        description,
        brand_selection,
        percentage,
      });

      res.status(201).json({
        message: "Construction item added successfully",
        item_id: result.insertId,
      });
    } catch (error) {
      console.error("Error adding construction item:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  },

  getAllConstructionItems: async (req, res) => {
    try {
      const page = parseInt(req.query.page, 10) || 1;
      const limit = parseInt(req.query.limit, 10) || 10;
      const offset = (page - 1) * limit;

      const {
        searchValue,
        dateFrom,
        dateTo,
        percentage, // expected: 'default' | 'percentage'
        construction_item, // e.g., 'Painting'
      } = req.query;

      const result = await constructionModel.getAllConstructionItems(
        limit,
        offset,
        searchValue,
        dateFrom,
        dateTo,
        percentage,
        construction_item
      );

      res.status(200).json({
        items: result.data,
        pagination: {
          totalItems: result.totalItems,
          totalPages: Math.ceil(result.totalItems / limit),
          currentPage: page,
        },
      });
    } catch (error) {
      console.error("Error fetching construction items:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  },

  deleteConstructionItem: async (req, res) => {
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({ message: "Item ID is required" });
      }

      const result = await constructionModel.deleteConstructionItemById(id);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Construction item not found" });
      }

      res
        .status(200)
        .json({ message: "Construction item deleted successfully" });
    } catch (error) {
      console.error("Error deleting construction item:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  },

  getSingleConstructionItem: async (req, res) => {
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({ message: "Item ID is required" });
      }

      const item = await constructionModel.getConstructionItemById(id);

      if (!item) {
        return res.status(404).json({ message: "Construction item not found" });
      }

      res.status(200).json({ item });
    } catch (error) {
      console.error("Error fetching construction item:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  },

  editConstructionItem: async (req, res) => {
    try {
      const { id } = req.params;
      const {
        construction_item,
        title,
        description,
        brand_selection,
        percentage,
      } = req.body;

      if (
        !id ||
        !construction_item ||
        !title ||
        !brand_selection ||
        percentage === undefined
      ) {
        return res.status(400).json({ message: "Required fields are missing" });
      }

      const result = await constructionModel.updateConstructionItemById(id, {
        construction_item,
        title,
        description,
        brand_selection,
        percentage,
      });

      if (result.affectedRows === 0) {
        return res
          .status(404)
          .json({ message: "Construction item not found or not updated" });
      }

      res
        .status(200)
        .json({ message: "Construction item updated successfully" });
    } catch (error) {
      console.error("Error updating construction item:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  },

  // get construction_item like this ['item1', 'item2',...] array of string
  getConstructionItemNames: async (req, res) => {
    try {
      const items = await constructionModel.getUniqueConstructionItems();

      res.status(200).json({ items });
    } catch (error) {
      console.error("Error fetching construction item names:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  },

  // Add this method to your existing contsructionCotroller object
  getItemsByConstructionType: async (req, res) => {
    try {
      const { construction_item } = req.query;

      if (!construction_item) {
        return res.status(400).json({
          message: "Construction item type is required",
        });
      }

      const items = await constructionModel.getItemsByConstructionType(
        construction_item
      );

      res.status(200).json({
        construction_item,
        items,
      });
    } catch (error) {
      console.error("Error fetching items by construction type:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  },
};

module.exports = contsructionCotroller;
