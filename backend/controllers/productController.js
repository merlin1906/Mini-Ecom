const ProductModel = require('../models/productModel');


// ===============================
// GET ALL PRODUCTS
// /api/v1/products
// ===============================

exports.getProducts = async (req, res, next) => {

    try {

        let query = req.query.keyword
            ? {
                name: {
                    $regex: req.query.keyword,
                    $options: 'i'
                }
            }
            : {};


        const products = await ProductModel.find(query);


        res.status(200).json({

            success: true,

            products

        });


    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Unable to fetch the products"

        });

    }

};



// ===============================
// GET SINGLE PRODUCT
// /api/v1/products/:id
// ===============================

exports.getSingleProduct = async (req, res, next) => {

    try {

        console.log("Product ID received:", req.params.id);


        const product =
            await ProductModel.findById(req.params.id);


        // Product not found

        if (!product) {

            return res.status(404).json({

                success: false,

                message: "Product unavailable"

            });

        }


        res.status(200).json({

            success: true,

            product

        });


    } catch (error) {

        console.log("Single Product Error:", error);


        res.status(500).json({

            success: false,

            message: "Unable to fetch the product"

        });

    }

};