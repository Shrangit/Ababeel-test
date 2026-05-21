const express = require('express')
const router = express.Router()
const servicesController = require('../controller/service.controller');

router.post('/add-service', servicesController.createService);

router.get('/list-all-service', servicesController.getAllServices);

router.delete('/delete-service/:id', servicesController.deleteService);

router.put('/update-services/:id', servicesController.updateService);

router.get('/get-single-service/:id', servicesController.getSingleService);

// add near other GET routes
router.get('/list-service-titles', servicesController.listServiceTitles);

router.get("/filter-services", servicesController.filterServices);

module.exports = router