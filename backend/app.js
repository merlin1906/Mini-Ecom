
const express = require('express');
const app = express();
const dotenv = require('dotenv');
const path = require('path');
const cors = require('cors');

const connectDatabase = require('./config/connectDatabase');

dotenv.config({
    path: path.join(__dirname, 'config', 'config.env')
});

const products = require('./routes/product');
const orders = require('./routes/order');
const userRoutes = require('./routes/user');

// Connect MongoDB Atlas
connectDatabase();

// Middleware
app.use(express.json());
app.use(cors());

// API Routes
app.use('/api/v1', products);
app.use('/api/v1', orders);
app.use('/api/v1', userRoutes);

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(
        `Server listening to port ${PORT} in ${process.env.NODE_ENV}`
    );
});
