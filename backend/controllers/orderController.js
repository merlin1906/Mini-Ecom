const Order = require('../models/orderModel');


// Create Order
exports.createOrder = async (req, res) => {
    try {

        const cartItems = req.body.cartItems;
        const amount = req.body.amount;
        const user = req.body.user;

        if (!cartItems || cartItems.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Cart is empty"
            });
        }

        const order = await Order.create({
            user: user,
            cartItems: cartItems,
            amount: amount,
            status: "Processing"
        });

        res.status(201).json({
            success: true,
            message: "Order placed successfully",
            order: order
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// Get My Orders
exports.getMyOrders = async (req, res) => {
    try {

        const userId = req.params.userId;

        const orders = await Order.find({
            user: userId
        }).sort({
            createdAt: -1
        });

        res.json({
            success: true,
            orders: orders
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};