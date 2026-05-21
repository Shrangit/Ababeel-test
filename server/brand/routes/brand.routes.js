const express = require('express');
const router = express.Router();
const brandController = require('../controller/brand.controller');
const cloudinaryUpload = require('../../middlewares/upload.middleware');


router.post("/add-brand", brandController.addBrand);

router.post(
  '/upload-image',
  cloudinaryUpload([{ name: 'image', maxCount: 1 }]),
  brandController.uploadAsset
);

router.get("/list-all-brands", brandController.getAllBrands);

router.delete("/delete-brand/:id", brandController.deleteBrandsItem);

router.put("/edit-brand/:id", brandController.updateBrand);

router.get("/single-brand-detail/:id", brandController.getSingleBrand);

router.get('/get-all-brand-name', brandController.getBrandNames)



module.exports = router;