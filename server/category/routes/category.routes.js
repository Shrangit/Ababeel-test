const express = require('express');
const router = express.Router();

const categoryController = require('../controller/category.controller');

router.post('/create-category', categoryController.createCategory);

router.get('/list-all-category', categoryController.getAllCategories);

router.delete("/delete-category/:id", categoryController.deleteCategory);

router.put("/update-category/:id", categoryController.updateCategory);

router.get("/getSingleCategoryDeatil/:id", categoryController.getSingleCategoryDetail);

router.get("/list-all-categories", categoryController.getCategories);

module.exports = router