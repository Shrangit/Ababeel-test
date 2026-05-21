
const express = require('express')
const queryController = require('../controller/query.controller')
const router = express.Router()
const upload = require("../../middlewares/upload")
const authMiddleware = require('../../middlewares/authMiddleware')

router.post('/create', authMiddleware, queryController.createQuery)
router.get('/query-list', authMiddleware, queryController.getAllQuery)
router.post('/delete-query', authMiddleware, queryController.deleteQuery)
router.post("/update-status", authMiddleware, queryController.updateStatus)

// mail reply route
router.post('/reply', authMiddleware, queryController.replyToQuery)
router.post('/get-replies',authMiddleware, queryController.getRepliesByQueryId)
router.post("/query-details",authMiddleware, queryController.getQueryDetails)


// route for detail share with pdf
router.post('/send-query-pdf',authMiddleware ,upload.single('pdf'), queryController.sendQueryPDF);


module.exports = router