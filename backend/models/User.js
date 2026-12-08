const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
    username: { type: String, required: true, unique: true },
    phoneNumber: {
        type: String,
        required: true,
        unique: true,
        match: [/^\+?[0-9]{7,15}$/, 'Phone number is invalid']
    },
    password: {
        type: String,
        required: true // ✅ Now required
    },
    googleId: { type: String },
    balance: { type: Number, default: 0 }
});

module.exports = mongoose.model('User', userSchema);