const express = require("express");
const router = express.Router();
const viewPropertyController = require("../controller/viewProperty.controller");

router.get("/getAllCreatedProperties", viewPropertyController.getAllProperties);

// Get category counts (Plot, Flat, House, Commercial Shop)
router.get("/getCategoryCounts", viewPropertyController.getCategoryCounts);

router.get(
  "/list-property-id-and-name",
  viewPropertyController.getPropertyIdAndName
);

// List property addresses
router.get(
  "/list-property-addresses",
  viewPropertyController.getPropertyAddresses
);

router.get(
  "/approved-category-counts",
  viewPropertyController.getApprovedCategoryCounts
);

// Get absolute min and max price range
router.get("/getPriceRange", viewPropertyController.getPriceRange);

// Get like-count of all properties (admin + user)
router.get(
  "/getAllPropertyLikeCounts",
  viewPropertyController.getAllPropertyLikeCounts
);

module.exports = router;
