const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    cartItems: {
        type: Array,
        required: true
    },

    amount: {
        type: String,
        required: true
    },

    status: {
        type: String,
        default: 'Processing'
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model('Order', orderSchema);