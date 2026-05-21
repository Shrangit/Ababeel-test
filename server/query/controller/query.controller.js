const queryModal = require("../model/query.modal");
const apiResponse = require("../../src/utils/ApiResponse");
const mailService = require("../../src/utils/mailService");
const whatsAppReply = require("../../src/utils/whatsappReply");
const fs = require("fs");
const path = require("path");

const queryController = {
  async createQuery(req, res) {
    const { user_id, query, status } = req.body;

    if (!query) {
      return apiResponse.successResponse(res, 400, "All fields are required");
    }

    try {
      const insertId = await queryModal.createQuery(user_id, query, status);

      return apiResponse.successResponse(
        res,
        201,
        "Query created successfully",
        insertId
      );
    } catch (error) {
      // MARK:- fix api response
      res
        .status(500)
        .json({ message: "Failed to create query", error: error.message });
    }
  },

  async getAllQuery(req, res) {
    try {
      const {
        search = "",
        status = "",
        dateFilter = "",
        fromDate = "",
        toDate = "",
      } = req.query;

      const queries = await queryModal.listAllQuery(
        search,
        status,
        dateFilter,
        fromDate,
        toDate
      );

      return apiResponse.successResponse(
        res,
        200,
        "All queries fetched successfully",
        queries
      );
    } catch (error) {
      return res.status(500).json({
        message: "Failed to fetch queries",
        error: error.message,
      });
    }
  },

  async deleteQuery(req, res) {
    const { id } = req.body;

    if (!id) {
      return res.status(400).json({ message: "ID parameter is required" });
    }

    try {
      const affectedRows = await queryModal.deleteQuery(id);
      // MARK:- FIX response

      if (affectedRows === 0) {
        return res
          .status(404)
          .json({ message: "Query not found or already deleted" });
      }

      return apiResponse.successResponse(
        res,
        200,
        "Query deleted successfully"
      );
    } catch (error) {
      return res
        .status(500)
        .json({ message: "Failed to delete query", error: error.message });
    }
  },

  async updateStatus(req, res) {
    const { id, status } = req.body;

    try {
      const response = await queryModal.queryStatus(id, status);

      if (response.affectedRows <= 0) {
        return apiResponse.errorResponse(
          res,
          400,
          "Error while updating status"
        );
      }

      let msg = status == 0 ? "Query Closed" : "Query Open";

      return apiResponse.successResponse(res, 200, msg);
    } catch (error) {
      console.error(error);
      return apiResponse.errorResponse(res, 500, "Error while updating status");
    }
  },

  // query reply controller
  // async replyToQuery(req, res) {
  //   const { email, subject, query, reply, query_id, type } = req.body;

  //   if (!email || !subject || !reply) {
  //     return res
  //       .status(400)
  //       .json({ error: "Email, subject, and reply are required." });
  //   }

  //   try {
  //     // Send reply email
  //     if (type === "EMAIL") {
  //       await mailService.replyToQueryMail(email, subject, query, reply);
  //     }
  //     if (type === "WHATSAPP") {
  //       await whatsAppReply(req, res, reply);
  //     }

  //     // Save reply to DB
  //     await queryModal.logReply(email, subject, query, reply, query_id);

  //     return res
  //       .status(200)
  //       .json({ message: "Reply sent and logged successfully." });
  //   } catch (error) {
  //     console.error("Failed to send or log reply:", error);
  //     return res.status(500).json({ error: "Failed to send or log reply." });
  //   }
  // },

  async replyToQuery(req, res) {
    const { email, subject, query, reply, query_id, type } = req.body;

    if (!email || !subject || !reply || !query || !query_id || !type) {
      return res.status(400).json({
        error: "Email, subject, query, reply, query_id, and type are required.",
      });
    }

    try {
      // Send reply through chosen channel
      if (type === "EMAIL") {
        await mailService.replyToQueryMail(email, subject, query, reply);
      } else if (type === "WHATSAPP") {
        await whatsAppReply(req, res, reply);
      }

      // Log reply to DB
      const adminId = req.user?.id || 1; // fallback to 1 if no logged-in user
      await queryModal.logReply(query_id, query, type, reply, adminId);

      return res
        .status(200)
        .json({ message: "Reply sent and logged successfully." });
    } catch (error) {
      console.error("Failed to send or log reply:", error);
      return res.status(500).json({ error: "Failed to send or log reply." });
    }
  },

  async getRepliesByQueryId(req, res) {
    const { query_id } = req.body;

    if (!query_id) {
      return res.status(400).json({ error: "Query ID is required." });
    }

    try {
      const replies = await queryModal.getRepliesByQueryId(query_id);

      return apiResponse.successResponse(
        res,
        200,
        "Replies fetched successfully.",
        replies
      );
    } catch (error) {
      console.error("Error fetching replies:", error);
      return res.status(500).json({ error: "Failed to fetch replies." });
    }
  },

  async getQueryDetails(req, res) {
    const { id } = req.body;
    try {
      const singleQuery = await queryModal.getSingleQuery(id);

      return apiResponse.successResponse(
        res,
        200,
        "Query details fetched successfully",
        singleQuery
      );
    } catch (error) {
      return apiResponse.errorResponse(res, 500, error.message);
    }
  },

  // send mail with pdf controller

  async sendQueryPDF(req, res) {
    const { email, queryId, subject } = req.body;

    if (!email || !queryId) {
      return res.status(400).json({ error: "Email and queryId are required." });
    }

    try {
      if (!req.file) {
        return res.status(400).json({ error: "PDF file is required." });
      }

      const pdfBuffer = req.file.buffer; 

      await queryModal.sendQueryPDFEmail(email, subject, pdfBuffer, queryId);

      return apiResponse.successResponse(
        res,
        200,
        "Query PDF sent successfully"
      );
    } catch (error) {
      console.error("Error sending PDF:", error);
      return res
        .status(500)
        .json({ error: "Failed to send PDF: " + error.message });
    }
  },
};

module.exports = queryController;
