// controllers/authController.js

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const sendResponse = require('../utils/response');
require('dotenv').config();

// Login
exports.login = async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username }).select('+password');

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return sendResponse(res, false, 400, 'Invalid credentials', null);
        }

        const payload = { user: { id: user.id } };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

        const userData = {
            username: user.username,
            phoneNumber: user.phoneNumber,
            balance: user.balance,
            jwtToken: token
        };

        return sendResponse(res, true, 200, 'User logged in successfully', userData);

    } catch (error) {
        console.error(error.message);
        return sendResponse(res, false, 500, 'Server error', null);
    }
};

// Signup
exports.signup = async (req, res) => {
    const { username, phoneNumber, password } = req.body;

    try {
        // Check if username or phone already exists
        let user = await User.findOne({ $or: [{ username }, { phoneNumber }] });
        if (user) {
            return sendResponse(res, false, 400, 'Username or phone number already exists', null);
        }

        // Create new user
        user = new User({ username, phoneNumber, password });
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
        await user.save();

        // Generate JWT
        const payload = { user: { id: user.id } };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

        const userData = {
            username: user.username,
            phoneNumber: user.phoneNumber,
            balance: user.balance,
            jwtToken: token
        };

        return sendResponse(res, true, 201, 'User created successfully', userData);

    } catch (error) {
        console.error('Signup error:', error.message);
        return sendResponse(res, false, 500, 'Server error', null);
    }
};

// Google Sign-in (mock)
exports.googleLogin = async (req, res) => {
    const { idToken } = req.body;

    if (!idToken) {
        return sendResponse(res, false, 400, 'Missing ID token', null);
    }

    let user = await User.findOne({ googleId: idToken });

    if (!user) {
        user = new User({
            username: "marwan",
            phoneNumber: "+971501234567",
            googleId: idToken,
            balance: 500
        });
        await user.save();
    }

    const payload = { user: { id: user.id } };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

    const userData = {
        username: user.username,
        phoneNumber: user.phoneNumber,
        balance: user.balance,
        jwtToken: token
    };

    return sendResponse(res, true, 200, 'User logged in successfully via Google', userData);
};

// Get Current User Profile
exports.getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        return sendResponse(res, true, 200, 'Profile fetched successfully', user);
    } catch (err) {
        return sendResponse(res, false, 500, 'Server error', null);
    }
};

// Update User Profile
exports.updateProfile = async (req, res) => {
    const { username, photo } = req.body;
    const updates = {};
    if (username) updates.username = username;
    if (photo) updates.imageUrl = photo;

    try {
        let user = await User.findById(req.user.id);
        if (!user) {
            return sendResponse(res, false, 404, 'User not found', null);
        }

        user = await User.findByIdAndUpdate(req.user.id, updates, {
            new: true,
            runValidators: true
        });

        return sendResponse(res, true, 200, 'Profile updated successfully', user);
    } catch (err) {
        return sendResponse(res, false, 500, 'Server error', null);
    }
};