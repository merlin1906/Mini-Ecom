const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema(
    {
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
            required: true
        },

        qty: {
            type: Number,
            required: true,
            min: 1
        }
    },
    {
        _id: false
    }
);

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true
    },

    cartItems: {
        type: [cartItemSchema],
        default: []
    }

});

module.exports = mongoose.model('User', userSchema);