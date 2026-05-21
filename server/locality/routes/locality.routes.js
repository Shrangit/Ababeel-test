const express = require("express");
const router = express.Router();
const localityController = require("../controllers/locality.controller");
const cloudinaryUpload = require("../../middlewares/upload.middleware");

router.post(
  "/add-locality",
  localityController.createLocality
);

router.post(
  "/upload-assets",
  cloudinaryUpload([
    { name: "image", maxCount: 1 },
    { name: "video", maxCount: 1 },
  ]),
  localityController.uploadAssets
);

// get all created locality.
router.get('/all-localities', localityController.getAllLocalities)

router.post('/sinlge-locality-detail', localityController.getSingleLocalityDetail)

router.post('/toggle-locality-switch', localityController.toggleSwitchLocality)

router.post('/delete-locality', localityController.deleteLocality)

// update locality

router.post('/update-locality', localityController.updateLocality);

router.get('/locality-id-name-list', localityController.getLocalityIdNameList);

//  getLocalitiesByCityId give route

router.post('/get-localities-by-city-id', localityController.getLocalitiesByCityId);

module.exports = router;
