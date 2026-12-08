// models/House.js

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const houseSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    location: { type: String, required: true },
    ownerId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    bedrooms: { type: Number, required: true },
    bathrooms: { type: Number, required: true },
    listingType: {
        type: String,
        enum: ['for-sale', 'for-rent'],
        required: true
    },
    photos: [{ 
        type: String
    }],
    locationGeo: {
        type: {
            type: String,
            enum: ['Point'],
            required: true
        },
        coordinates: {
            type: [Number],
            required: true,
            index: '2dsphere'
        }
    }
});

houseSchema.index({ locationGeo: '2dsphere' });

module.exports = mongoose.model('House', houseSchema);