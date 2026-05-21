const express = require("express");
const router = express.Router();
const propertyController = require("../controllers/property.controller");
const cloudinaryUpload = require("../../middlewares/upload.middleware");

router.post("/add-property", propertyController.createProperty);

router.post(
  "/upload-assets",
  cloudinaryUpload([
    { name: "image", maxCount: 10 },
    { name: "video", maxCount: 1 },
  ]),
  propertyController.uploadAssets
);

router.get("/get-admin-properties", propertyController.getAllProperties);

router.delete(
  "/delete-property/:property_id",
  propertyController.deleteProperty
);

router.get(
  "/get-single-details/:property_id",
  propertyController.getPropertyById
);

router.post("/update-approval", propertyController.updateApprovalStatus);

router.post("/update-sale-status", propertyController.updateSaleStatus);

router.get(
  "/related-properties/:property_id",
  propertyController.getRelatedProperties
);

// Add this new route
router.get(
  "/:site_id/category-counts",
  propertyController.getPropertyCategoryCountsBySite
);

// list of related properties based on site id.
router.get("/:site_id", propertyController.getPropertiesBySiteId);

// get related single prop by site id.
router.get(
  "/property-details/:site_id",
  propertyController.getPropertyDetailsBySiteId
);

router.get("/by-city/:city_id", propertyController.getPropertiesByCityId);

module.exports = router;
