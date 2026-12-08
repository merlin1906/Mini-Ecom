const User = require('../models/userModel');
const bcrypt = require('bcryptjs');


// ===============================
// REGISTER USER
// ===============================

exports.registerUser = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.status(400).json({
                success: false,
                message: 'User already exists'
            });

        }

        const hashedPassword =
            await bcrypt.hash(password, 10);

        const user = await User.create({

            name,
            email,
            password: hashedPassword,
            cartItems: []

        });

        res.status(201).json({

            success: true,

            message: 'Registration successful',

            user: {
                _id: user._id,
                name: user.name,
                email: user.email
            }

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ===============================
// LOGIN USER
// ===============================

exports.loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(401).json({

                success: false,
                message: 'Invalid email or password'

            });

        }


        let isPasswordMatch = false;


        const isBcryptPassword =
            user.password.startsWith('$2a$') ||
            user.password.startsWith('$2b$') ||
            user.password.startsWith('$2y$');


        if (isBcryptPassword) {

            isPasswordMatch =
                await bcrypt.compare(
                    password,
                    user.password
                );

        } else {

            isPasswordMatch =
                password === user.password;


            if (isPasswordMatch) {

                user.password =
                    await bcrypt.hash(
                        password,
                        10
                    );

                await user.save();

            }

        }


        if (!isPasswordMatch) {

            return res.status(401).json({

                success: false,
                message: 'Invalid email or password'

            });

        }


        res.json({

            success: true,

            message: 'Login successful',

            user: {

                _id: user._id,
                name: user.name,
                email: user.email

            }

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ===============================
// UPDATE PROFILE
// ===============================

exports.updateProfile = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        const user =
            await User.findById(req.params.id);


        if (!user) {

            return res.status(404).json({

                success: false,
                message: 'User not found'

            });

        }


        user.name = name;
        user.email = email;


        if (
            password &&
            password.trim() !== ''
        ) {

            user.password =
                await bcrypt.hash(
                    password,
                    10
                );

        }


        await user.save();


        res.json({

            success: true,

            message:
                'Profile updated successfully',

            user: {

                _id: user._id,
                name: user.name,
                email: user.email

            }

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ==================================================
// GET CART
// ==================================================

exports.getCart = async (req, res) => {

    try {

        const user =
            await User.findById(req.params.id)
                .populate('cartItems.product');


        if (!user) {

            return res.status(404).json({

                success: false,
                message: 'User not found'

            });

        }


        res.json({

            success: true,

            cartItems:
                user.cartItems || []

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ==================================================
// ADD TO CART
// ==================================================

exports.addToCart = async (req, res) => {

    try {

        const {
            user,
            product,
            qty
        } = req.body;


        const userData =
            await User.findById(user);


        if (!userData) {

            return res.status(404).json({

                success: false,
                message: 'User not found'

            });

        }


        // Check product already exists

        const existingItem =
            userData.cartItems.find(

                item =>
                    item.product.toString() ===
                    product.toString()

            );


        if (existingItem) {

            return res.status(400).json({

                success: false,

                message:
                    'Product already exists in cart'

            });

        }


        userData.cartItems.push({

            product: product,
            qty: qty

        });


        await userData.save();


        const updatedUser =
            await User.findById(user)
                .populate('cartItems.product');


        res.json({

            success: true,

            message:
                'Product added to cart',

            cartItems:
                updatedUser.cartItems

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ==================================================
// UPDATE CART QUANTITY
// ==================================================

exports.updateCart = async (req, res) => {

    try {

        const {
            userId,
            productId,
            qty
        } = req.body;


        const user =
            await User.findById(userId);


        if (!user) {

            return res.status(404).json({

                success: false,
                message: 'User not found'

            });

        }


        const item =
            user.cartItems.find(

                item =>
                    item.product.toString() ===
                    productId.toString()

            );


        if (!item) {

            return res.status(404).json({

                success: false,

                message:
                    'Product not found in cart'

            });

        }


        item.qty = qty;


        await user.save();


        const updatedUser =
            await User.findById(userId)
                .populate('cartItems.product');


        res.json({

            success: true,

            message:
                'Cart updated successfully',

            cartItems:
                updatedUser.cartItems

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ==================================================
// REMOVE ITEM FROM CART
// ==================================================

exports.removeFromCart = async (req, res) => {

    try {

        const {
            userId,
            productId
        } = req.body;


        const user =
            await User.findById(userId);


        if (!user) {

            return res.status(404).json({

                success: false,
                message: 'User not found'

            });

        }


        user.cartItems =
            user.cartItems.filter(

                item =>
                    item.product.toString() !==
                    productId.toString()

            );


        await user.save();


        const updatedUser =
            await User.findById(userId)
                .populate('cartItems.product');


        res.json({

            success: true,

            message:
                'Item removed from cart',

            cartItems:
                updatedUser.cartItems

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ==================================================
// CLEAR CART
// ==================================================

exports.clearCart = async (req, res) => {

    try {

        const user =
            await User.findById(req.params.id);


        if (!user) {

            return res.status(404).json({

                success: false,
                message: 'User not found'

            });

        }


        user.cartItems = [];


        await user.save();


        res.json({

            success: true,

            message:
                'Cart cleared successfully',

            cartItems: []

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};