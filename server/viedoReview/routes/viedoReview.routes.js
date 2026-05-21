const express = require("express");
const router = express.Router();
const viedoReviewController = require("../controllers/viedoReview.controller");
const cloudinaryUpload = require("../../middlewares/upload.middleware");

// POST: Add new video review
router.post("/add-viedo-review", viedoReviewController.addViedoReview);

// Route to upload video only
router.post(
  "/upload-assets",
  cloudinaryUpload([
    { name: "image", maxCount: 1 },
    { name: "video", maxCount: 1 },
  ]),
  viedoReviewController.uploadAssets
);

// GET: List all video reviews with pagination and filters
router.get("/list-viedo-reviews", viedoReviewController.getAllViedoReviews);

// GET: Get all reviews by property ID
// router.get(
//   "/get-reviews/:property_id",
//   viedoReviewController.getReviewsByPropertyId
// );

router.get(
  "/get-reviews-by-property",
  viedoReviewController.getReviewsByPropertyOrUserProperty
);

// DELETE: Delete review by ID
router.delete("/delete-review/:id", viedoReviewController.deleteReviewById);

// PATCH: Toggle approval (0 ↔ 1)
router.patch("/toggle-approval", viedoReviewController.toggleReviewApproval);

module.exports = router;
