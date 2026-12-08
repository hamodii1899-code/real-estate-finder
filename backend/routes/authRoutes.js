const express = require('express');
const router = express.Router();

const {
    login,
    signup,
    googleLogin,
    getProfile,
    updateProfile
} = require('../controllers/authController');

const authMiddleware = require('../middleware/authMiddleware');
const {
    validateLogin,
    validateSignup,
    runValidation
} = require('../validations/userValidation');

// Auth routes
router.post('/login', validateLogin, runValidation, login);
router.post('/signup', validateSignup, runValidation, signup);
router.post('/google', googleLogin);

// Profile routes
router.get('/profile', authMiddleware, getProfile);
router.put('/profile', authMiddleware, updateProfile);

module.exports = router;