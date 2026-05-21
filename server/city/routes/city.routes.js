const express = require("express");
const router = express.Router();
const cityController = require("../controllers/city.controller");
const cloudinaryUpload = require("../../middlewares/upload.middleware")

router.post("/add-city",   cityController.createCity);
router.post("/upload-assets",   cloudinaryUpload([
    { name: 'image', maxCount: 1 },
    { name: 'video', maxCount: 1 }
  ]), cityController.uploadAssets)
  
router.post('/all-cities', cityController.getAllCities)

router.post('/single-city-detail', cityController.getSingleCityDetail)
router.post('/active-city', cityController.toggleCitySwitch)
router.post('/delete-city', cityController.deleteCity)
router.get('/list-citieswithid', cityController.listCityAndCityId)


// In your routes file
router.put('/update-city/:city_id', cityController.updateCity); // Changed from POST to PUT

// get top 6 cities route
router.get("/top-cities", cityController.getTopCities);

// Get sites count by city_id
router.post("/cities-sites-count", cityController.getSiteCountByCities);


module.exports = router;
