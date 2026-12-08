// controllers/houseController.js

const House = require('../models/House');
const sendResponse = require('../utils/response');
const axios = require('axios'); // For geocoding
require('dotenv').config();

// Get All Houses
exports.getAllHouses = async (req, res) => {
    try {
        const houses = await House.find();
        return sendResponse(res, true, 200, 'Houses fetched successfully', houses);
    } catch (err) {
        return sendResponse(res, false, 500, 'Server error', null);
    }
};

// Get House by ID
exports.getHouseById = async (req, res) => {
    try {
        const house = await House.findById(req.params.id);
        if (!house) {
            return sendResponse(res, false, 404, 'House not found', null);
        }
        return sendResponse(res, true, 200, 'House fetched successfully', house);
    } catch (err) {
        return sendResponse(res, false, 500, 'Server error', null);
    }
};

// Create House with Bedrooms & Bathrooms
exports.createHouse = async (req, res) => {
    try {
        const { title, description, price, location, bedrooms, bathrooms, listingType } = req.body;
        const ownerId = req.user.id;

        // Validate listingType
        if (!['for-sale', 'for-rent'].includes(listingType)) {
            return sendResponse(res, false, 400, 'Invalid listingType. Use "for-sale" or "for-rent"', null);
        }

        // Validate bedrooms and bathrooms
        if (bedrooms < 0 || bathrooms < 0) {
            return sendResponse(res, false, 400, 'Bedrooms and Bathrooms must be positive numbers', null);
        }

        // Use default values if not provided
        const finalBedrooms = bedrooms || 0;
        const finalBathrooms = bathrooms || 0;

        const house = new House({
            title,
            description,
            price,
            location,
            ownerId,
            bedrooms: finalBedrooms,
            bathrooms: finalBathrooms,
            listingType
        });

        await house.save();
        return sendResponse(res, true, 201, 'House created successfully', house);
    } catch (err) {
        console.error(err.message);
        return sendResponse(res, false, 500, 'Server error', null);
    }
};

// Update House
exports.updateHouse = async (req, res) => {
    try {
        let house = await House.findById(req.params.id);
        if (!house) {
            return sendResponse(res, false, 404, 'House not found', null);
        }

        if (house.ownerId.toString() !== req.user.id) {
            return sendResponse(res, false, 403, 'Not authorized', null);
        }

        house = await House.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        return sendResponse(res, true, 200, 'House updated successfully', house);
    } catch (err) {
        return sendResponse(res, false, 500, 'Server error', null);
    }
};

// Get Houses by User ID
exports.getUserHouses = async (req, res) => {
    try {
        const userId = req.params.userId;
        const houses = await House.find({ ownerId: userId });
        return sendResponse(res, true, 200, 'User houses fetched successfully', houses);
    } catch (err) {
        return sendResponse(res, false, 500, 'Server error', null);
    }
};

// Search Houses
exports.searchHouses = async (req, res) => {
    try {
        const { q, minPrice, maxPrice, location, listingType } = req.query;
        const filter = {};

        if (q) filter.title = { $regex: q, $options: 'i' };
        if (minPrice) filter.price = { ...filter.price, $gte: parseFloat(minPrice) };
        if (maxPrice) filter.price = { ...filter.price, $lte: parseFloat(maxPrice) };
        if (location) filter.location = { $regex: location, $options: 'i' };
        if (['for-sale', 'for-rent'].includes(listingType)) {
            filter.listingType = listingType;
        }

        const houses = await House.find(filter);
        return sendResponse(res, true, 200, 'Search results', houses);
    } catch (err) {
        return sendResponse(res, false, 500, 'Server error', null);
    }
};

// Get Houses Nearby Using Location Name (e.g., Dubai)
exports.getHousesNearbyByLocation = async (req, res) => {
    const { location, radius } = req.query;

    if (!location || !radius) {
        return sendResponse(res, false, 400, 'Location and radius are required', null);
    }

    try {
        // Step 1: Geocode location to get lat/lng
        const geocodeUrl = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(location)}&key=${process.env.GOOGLE_MAPS_API_KEY}`;
        const response = await axios.get(geocodeUrl);

        if (response.data.status !== 'OK') {
            return sendResponse(res, false, 404, 'Location not found', null);
        }

        const { lat, lng } = response.data.results[0].geometry.location;
        const searchRadius = parseFloat(radius) * 1000; // Convert km to meters

        // Step 2: Query MongoDB for nearby houses
        const houses = await House.find({
            locationGeo: {
                $geoWithin: {
                    $centerSphere: [
                        [lng, lat],
                        searchRadius / 6378100 // Radius in radians
                    ]
                }
            }
        });

        return sendResponse(res, true, 200, 'Houses nearby fetched successfully', houses);
    } catch (err) {
        console.error('Geocoding or search error:', err.message);
        return sendResponse(res, false, 500, 'Server error', null);
    }
};