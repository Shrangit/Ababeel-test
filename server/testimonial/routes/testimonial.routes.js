const express = require("express");
const router = express.Router();
const testimonialController = require("../controllers/testimonial.controller");
const cloudinaryUpload = require("../../middlewares/upload.middleware");

router.post(
  "/add-testimonial",
  cloudinaryUpload([{ name: "image", maxCount: 1 }]),
  testimonialController.createTestimonial
);

router.post("/list-testimonial", testimonialController.listAllTestimonials);

router.delete(
  "/delete-testimonial/:id",
  testimonialController.deleteTestimonial
);

router.post("/update-status", testimonialController.toggleSwitchIsApproved);

router.put(
  "/update-testimonial/:id",
  cloudinaryUpload([{ name: "image", maxCount: 1 }]),
  testimonialController.updateTestimonial
);

router.post("/get-single-testimoianl", testimonialController.getSingleTestimonail);

// get approved testimonial
router.get("/get-approved-testimonial", testimonialController.getApprovedTestimonials);

module.exports = router;
