const express = require("express");
const router = express.Router();
const textReviewControllers = require("../controllers/textReview.controller");

// add new review
router.post("/add-text-review", textReviewControllers.addTextReview);

// Get all reviews with customer details
router.get("/list-all-text-reviews", textReviewControllers.getAllTextReviews);

// Toggle is_approved
router.patch("/toggle-approved/", textReviewControllers.toggleIsApproved);

// Delete review
router.delete("/delete-text-review/:textReview_id", textReviewControllers.deleteReview);


// Get reviews by property_id or user_property_id
router.get(
  "/get-reviews-by-property",
  textReviewControllers.getReviewsByPropertyOrUserProperty
);



module.exports = router;
