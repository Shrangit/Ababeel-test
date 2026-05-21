const express = require("express");
const router = express.Router();
const siteControllers = require("../controllers/site.controller");
const cloudinaryUpload = require("../../middlewares/upload.middleware");

router.post("/add-site", siteControllers.createSites);

router.post(
  "/upload-assets",
  cloudinaryUpload([
    { name: "image", maxCount: 1 },
    { name: "video", maxCount: 1 },
  ]),
  siteControllers.uploadAssets
);

router.get("/all-sites", siteControllers.getAllSites);

router.post("/single-site-detail", siteControllers.getSingleSiteDetail);

router.post("/delete-site", siteControllers.deleteSite);

router.post("/toggle-site-switch", siteControllers.toggleSwitchActive)

router.get("/list-site-name", siteControllers.getAllSiteNames)

router.post("/edit-site", siteControllers.editSite);

// getSitesByLocalityId routes
router.post("/get-sites-by-locality-id", siteControllers.getSitesByLocalityId);

router.post('/get-related-sites-by-locality', siteControllers.getSitesByLocalityIdWithDetails);

router.get("/category-counts", siteControllers.getCategoryCountsByLocalityId);

module.exports = router;
