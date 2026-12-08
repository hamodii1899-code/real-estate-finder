// validations/houseValidation.js

const { body, validationResult } = require('express-validator');

// Updated house validation to include bedrooms and bathrooms
exports.validateHouse = [
    body('title').notEmpty().withMessage('Title is required'),
    body('price').isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
    body('location').notEmpty().withMessage('Location is required'),
    body('listingType').isIn(['for-sale', 'for-rent']).withMessage('Invalid listing type'),
    body('bedrooms').optional().isInt({ min: 0 }).withMessage('Bedrooms must be a positive integer'),
    body('bathrooms').optional().isInt({ min: 0 }).withMessage('Bathrooms must be a positive integer')
];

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