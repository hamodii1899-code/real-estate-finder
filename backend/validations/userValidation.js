const { body, validationResult } = require('express-validator');

// Signup Validator
exports.validateSignup = [
    body('username')
        .notEmpty().withMessage('Username is required'),
    body('phoneNumber')
        .notEmpty().withMessage('Phone number is required')
        .matches(/^\+?[0-9]{7,15}$/)
        .withMessage('Phone number is invalid'),
    body('password')
        .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];

// Login Validator
exports.validateLogin = [
    body('username')
        .notEmpty().withMessage('Username is required'),
    body('password')
        .notEmpty().withMessage('Password is required')
];

// Run validation
exports.runValidation = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            status: 400,
            message: errors.array()[0].msg,
            data: null
        });
    }
    next();
};