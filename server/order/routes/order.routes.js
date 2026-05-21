const express = require('express')
const router = express.Router()
const orderController = require('../controller/order.controller');
// const cloudinaryUpload = require('../../middlewares/upload.middleware');
const uploadSingleMiddleware = require('../../middlewares/uploadSingle.middleware');


router.post('/upload-asset-single', uploadSingleMiddleware, orderController.uploadSingleAsset);

// 2) Create order (accepts JSON body containing documents array, engineering ids & construction items)
router.post('/add-order', orderController.addOrder);

router.get("/list-all-orders", orderController.getAllOrders);

router.delete("/delete-order/:id", orderController.deleteOrder);

router.get("/order-detail/:id", orderController.getOrderById);

router.put("/toggle-status/:id", orderController.toggleAmountStatus);



module.exports = router;