// routes/houseRoutes.js

const express = require('express');
const router = express.Router();

const {
    getAllHouses,
    getHouseById,
    createHouse,
    updateHouse,
    getUserHouses,
    searchHouses,
    getHousesNearbyByLocation
} = require('../controllers/houseController');

const authMiddleware = require('../middleware/authMiddleware');
const { validateHouse, runValidation } = require('../validations/houseValidation');

// Public Routes
router.route('/')
    .get(getAllHouses)
    .post(authMiddleware, validateHouse, runValidation, createHouse);

router.route('/:id')
    .get(getHouseById)
    .put(authMiddleware, validateHouse, runValidation, updateHouse);

router.get('/search', searchHouses); // Search houses
router.get('/user/:userId', getUserHouses); // Get user houses
router.get('/nearby', getHousesNearbyByLocation); // Nearby houses by location name

module.exports = router;