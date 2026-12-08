const express = require('express');

const router = express.Router();

const {
    createOrder,
    getMyOrders
} = require('../controllers/orderController');


// Place Order
router.post('/order', createOrder);


// Get My Orders
router.get('/orders/:userId', getMyOrders);


module.exports = router;