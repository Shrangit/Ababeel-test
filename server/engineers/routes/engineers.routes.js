const express = require("express");
const router = express.Router();
const engineersController = require("../controllers/engineers.controller");
const cloudinaryUpload = require("../../middlewares/upload.middleware");
// const { default: upload } = require("../../middlewares/pdfUpload");

router.post("/add-engineer", engineersController.createEngineer);

router.put("/update-engineer/:engineerId", engineersController.updateEngineer);

router.post(
  "/upload-assets",
  cloudinaryUpload([
    { name: "image", maxCount: 1 },
    { name: "video", maxCount: 1 },
    {name:"pdf", maxCount:5}
    // upload.single("pdf"),
  ]),
  engineersController.uploadAssets
);


router.post("/all-engineers", engineersController.getAllEngineers);

router.get("/engineer/:id", engineersController.getSingleEngineer);

router.post("/toggle-active-engineer", engineersController.toggleActiveEngineer);

router.delete('/engineer/:engineerId', engineersController.deleteEngineer);

// router.put('/update-engineer/:engineerId', engineersController.updateEngineer);


// List engineers by specialization
router.get("/civil", engineersController.getCivilEngineers);
router.get("/architecture", engineersController.getArchitectureEngineers);
router.get("/interior-designer", engineersController.getInteriorDesigners);
router.get("/lawyer", engineersController.getLawyer);

// experiance list route
router.get("/experiance-list", engineersController.getExperianceList);
// Add this to your routes
router.get("/price-range", engineersController.getPriceRange);

// Get site category count by engineer_id
router.get("/engineer-site-category-count/:engineer_id", engineersController.getSiteCategoryCount);

module.exports = router;
