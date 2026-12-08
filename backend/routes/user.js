const express = require('express');

const router = express.Router();


const {

    registerUser,
    loginUser,
    updateProfile,

    getCart,
    addToCart,
    updateCart,
    removeFromCart,
    clearCart

} = require('../controllers/userController');


// ===============================
// REGISTER
// ===============================

router.post(
    '/register',
    registerUser
);


// ===============================
// LOGIN
// ===============================

router.post(
    '/login',
    loginUser
);


// ===============================
// UPDATE PROFILE
// ===============================

router.put(
    '/user/:id',
    updateProfile
);


// ===============================
// GET CART
// ===============================

router.get(
    '/user/cart/:id',
    getCart
);


// ===============================
// ADD CART
// ===============================

router.post(
    '/user/cart',
    addToCart
);


// ===============================
// UPDATE CART QUANTITY
// ===============================

router.put(
    '/user/cart',
    updateCart
);


// ===============================
// REMOVE CART ITEM
// ===============================

router.delete(
    '/user/cart',
    removeFromCart
);


// ===============================
// CLEAR CART
// ===============================

router.delete(
    '/user/cart/clear/:id',
    clearCart
);


module.exports = router;