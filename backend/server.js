const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const sendResponse = require('./utils/response');
const houseRoutes = require('./routes/houseRoutes');

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/houses', houseRoutes);

// Protected Route Example
app.get('/api/user/profile', require('./middleware/authMiddleware'), (req, res) => {
    const userData = {
        username: "marwan",
        email: "marwanobied@gmail.com",
        balance: 500
    };
    return sendResponse(res, true, 200, 'Profile fetched successfully', userData);
});

// DB Connection
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB connected');
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch(err => console.error(err));