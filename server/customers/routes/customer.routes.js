const express = require("express");
const customerController = require("../controller/customer.controller");
const authMiddleware = require("../../middlewares/authMiddleware");
const router = express.Router();

router.get("/list", authMiddleware, customerController.allCustomerList);
router.post(
  "/create-customer",
  authMiddleware,
  customerController.createCustomer
);
router.delete(
  "/delete-customer",
  authMiddleware,
  customerController.deleteCustomer
);
router.post(
  "/customer-active",
  authMiddleware,
  customerController.toggleStwitch
);
router.post(
  "/customer-details",
  authMiddleware,
  customerController.getCustomerDetail
);
router.post(
  "/filter-customers",
  authMiddleware,
  customerController.filterCustomers
);

// Toggle like/unlike (single endpoint for both)
router.post("/toggle-like", customerController.toggleLike);

// check if liked (for UI on login/property page)
router.post("/is-liked", customerController.isLiked);

// get like count for a property
router.post("/likes-count", customerController.likesCount);

// get all liked properties by a customer
router.get(
  "/liked-properties/:customer_id",
  customerController.getLikedProperties
);

module.exports = router;
