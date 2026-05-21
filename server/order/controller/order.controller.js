

// controller/order.controller.js
const orderModel = require("../model/order.model");
const cloudinary = require("../../config/cloudinary");
const fs = require("fs");
const { promisify } = require("util");

const unlinkAsync = promisify(fs.unlink);

const uploadSingleAsset = async (req, res) => {
  try {
    // Prefer type from body (if user sends type text field),
    // otherwise use the file field name from middleware
    const docType =
      req.body.type ||
      req.body.doc_type ||
      req.uploadedFieldname || //  pick up "Aadhaar", "Saif", etc.
      null;

    if (!req.uploadedUrl) {
      return res
        .status(500)
        .json({ success: false, message: "No uploaded URL found" });
    }

    console.log('req in controller -> ',req)
    

    return res.status(200).json({
      success: true,
      message: "File uploaded",
      data: {
        url: req.uploadedUrl,
        type: docType, //  will now return "Aadhaar" or "Saif"
        resource_type: req.uploadedResourceType || "image",
      },
    });
  } catch (err) {
    console.error("uploadSingleAsset error:", err);
    return res.status(500).json({
      success: false,
      message: "Upload failed",
      error: err.message || err,
    });
  }
};

const addOrder = async (req, res) => {
  try {
    const {
      customer_name,
      contact,
      service,
      link_category,
      amount,
      amount_status,
      expire,
      engineer_ids = [],
      construction_items = [],
      documents = [],
    } = req.body;

    // Basic validation for required order fields
    if (
      !customer_name ||
      !contact ||
      !service ||
      !link_category ||
      amount === undefined ||
      !amount_status ||
      expire === undefined
    ) {
      return res
        .status(400)
        .json({ success: false, message: "Missing required order fields." });
    }

    // validate amount_status
    const validStatuses = ["paid", "unpaid", "done"];
    if (!validStatuses.includes(amount_status)) {
      return res
        .status(400)
        .json({
          success: false,
          message: "Invalid amount status. Must be 'paid','unpaid','done'.",
        });
    }

    // Normalize and prepare data
    const normalizedEngineers = Array.isArray(engineer_ids)
      ? engineer_ids.map((v) => parseInt(v)).filter(Boolean)
      : [];
    const normalizedConstruction = Array.isArray(construction_items)
      ? construction_items
      : [];
    const normalizedDocs = Array.isArray(documents)
      ? documents.map((d) => ({ type: d.type || null, url: d.url || null }))
      : [];

    const orderData = {
      customer_name,
      contact,
      service,
      link_category,
      amount,
      amount_status,
      expire,
    };

    // Call transactional model function
    const result = await orderModel.addOrderFull({
      orderData,
      documents: normalizedDocs,
      engineerIds: normalizedEngineers,
      constructionItems: normalizedConstruction,
    });

    return res.status(201).json({
      success: true,
      message: "Order and related records created successfully",
      orderId: result.orderId,
      created: result,
    });
  } catch (err) {
    console.error("addOrder error:", err);

    // If missing engineers, return 400 with missing ids
    if (err && err.code === "MISSING_ENGINEERS") {
      return res.status(400).json({
        success: false,
        message: "One or more engineer_ids do not exist in engineers_table.",
        missing_engineer_ids: err.missing || [],
      });
    }

    return res.status(500).json({
      success: false,
      message: "Server error while creating order",
      error: err.message || err,
    });
  }
};

// Keep your existing uploadAssets (uses cloudinaryUpload middleware which sets req.image, req.video, req.pdfs)
const uploadAssets = async (req, res) => {
  try {
    console.log("req", req.pdfs);

    const pdfUrls = req.pdfs;

    return res.status(200).json({
      success: true,
      message: "Assets uploaded successfully",
      data: {
        imageUrl: req.image || null,
        videoUrl: req.video || null,
        pdfUrls,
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
};

const getAllOrders = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const filters = {
      amount_status: req.query.amount_status,
      expire: req.query.expire,
      link_category: req.query.link_category,
      from_date: req.query.from_date,
      to_date: req.query.to_date,
      searchValue: req.query.searchValue,
    };

    const { orders, totalItems } = await orderModel.getAllOrders(
      page,
      limit,
      filters
    );
    const totalPages = Math.ceil(totalItems / limit);

    res.status(200).json({
      success: true,
      orders,
      pagination: {
        totalItems,
        currentPage: page,
        totalPages,
      },
    });
  } catch (error) {
    console.error("Get orders error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Order ID is required",
      });
    }

    const result = await orderModel.deleteOrderById(id);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Order deleted successfully",
    });
  } catch (error) {
    console.error("Delete order error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Order ID is required",
      });
    }

    const order = await orderModel.getOrderById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    console.error("Get order error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const toggleAmountStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount_status } = req.body;

    if (!id || !amount_status) {
      return res.status(400).json({
        success: false,
        message: "Order ID and amount status are required",
      });
    }

    const validStatuses = ["paid", "unpaid", "done"];
    if (!validStatuses.includes(amount_status)) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid amount status value. Must be 'paid', 'unpaid' or 'done'.",
      });
    }

    const result = await orderModel.toggleAmountStatus(id, amount_status);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      message: `Order amount status updated to ${amount_status}`,
    });
  } catch (error) {
    console.error("Toggle amount status error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = {
  addOrder,
  uploadSingleAsset,
  uploadAssets,
  getAllOrders,
  deleteOrder,
  getOrderById,
  toggleAmountStatus,
};
