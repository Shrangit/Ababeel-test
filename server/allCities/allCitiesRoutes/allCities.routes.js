const express = require("express");

const router = express.Router();
const CityController = require("../allCitesController/allCities.controller");

// GET all cities
router.get("/get-all-cities", CityController.listCities);

module.exports = router;
