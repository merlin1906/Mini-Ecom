import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function ProductDetail({ cartItems, setCartItems }) {

    const [product, setProduct] = useState(null);
    const [qty, setQty] = useState(1);

    const { id } = useParams();
    const navigate = useNavigate();


    // ===============================
    // GET PRODUCT
    // ===============================

    useEffect(() => {

        fetch(
            process.env.REACT_APP_API_URL +
            "/products/" +
            id
        )

            .then(res => res.json())

            .then(res => {

                console.log(
                    "Product Response:",
                    res
                );

                if (res.Success || res.success) {

                    setProduct(res.product);

                } else {

                    toast.error(
                        "Product not found"
                    );

                }

            })

            .catch(error => {

                console.log(
                    "Product Error:",
                    error
                );

                toast.error(
                    "Unable to load product"
                );

            });

    }, [id]);


    // ===============================
    // ADD TO CART
    // ===============================

    function addToCart() {

        const user = JSON.parse(
            localStorage.getItem("user")
        );


        if (!user) {

            toast.error(
                "Please login first"
            );

            navigate("/login");

            return;
        }


        if (!product) {

            toast.error(
                "Product not available"
            );

            return;
        }


        if (product.stock <= 0) {

            toast.error(
                "Product is out of stock"
            );

            return;
        }


        const existingItem =
            cartItems.find(
                item =>
                    item.product._id ===
                    product._id
            );


        if (existingItem) {

            toast.info(
                "Product already exists in cart"
            );

            return;
        }


        const cartData = {

            user: user._id,

            product: product._id,

            qty: qty

        };


        fetch(
            process.env.REACT_APP_API_URL +
            "/user/cart",
            {

                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body:
                    JSON.stringify(cartData)

            }
        )

            .then(res => res.json())

            .then(res => {

                console.log(
                    "Add Cart Response:",
                    res
                );


                if (res.success) {

                    setCartItems(
                        res.cartItems || []
                    );


                    toast.success(
                        "Product added to cart!"
                    );

                } else {

                    toast.error(
                        res.message ||
                        "Unable to add to cart"
                    );

                }

            })

            .catch(error => {

                console.log(
                    "Cart Error:",
                    error
                );

                toast.error(
                    "Unable to add to cart"
                );

            });

    }


    // ===============================
    // INCREASE QUANTITY
    // ===============================

    function increaseQty() {

        if (
            !product ||
            qty >= product.stock
        ) {

            toast.info(
                `Only ${product?.stock || 0} items available`
            );

            return;
        }


        setQty(
            prevQty =>
                prevQty + 1
        );

    }


    // ===============================
    // DECREASE QUANTITY
    // ===============================

    function decreaseQty() {

        if (qty > 1) {

            setQty(
                prevQty =>
                    prevQty - 1
            );

        }

    }


    // ===============================
    // DIRECT PLACE ORDER
    // ===============================

    function placeOrderHandler() {

        const user = JSON.parse(
            localStorage.getItem("user")
        );


        if (!user) {

            toast.error(
                "Please login first"
            );

            navigate("/login");

            return;
        }


        if (!product) {

            toast.error(
                "Product not available"
            );

            return;
        }


        const orderData = {

            user: user._id,

            cartItems: [

                {

                    product: product,

                    qty: qty

                }

            ],

            amount: (
                product.price * qty
            ).toFixed(2)

        };


        fetch(
            process.env.REACT_APP_API_URL +
            "/order",
            {

                method: "POST",

                headers: {

                    "Content-Type":
                        "application/json"

                },

                body:
                    JSON.stringify(orderData)

            }
        )

            .then(res => res.json())

            .then(res => {

                console.log(
                    "Order Response:",
                    res
                );


                if (res.success) {

                    toast.success(
                        "Order placed successfully!"
                    );

                    navigate("/orders");

                } else {

                    toast.error(
                        res.message ||
                        "Unable to place order"
                    );

                }

            })

            .catch(error => {

                console.log(
                    "Order Error:",
                    error
                );

                toast.error(
                    "Unable to place order"
                );

            });

    }


    // ===============================
    // LOADING
    // ===============================

    if (!product) {

        return (

            <h2 className="text-center mt-5">

                Loading...

            </h2>

        );

    }


    // ===============================
    // UI
    // ===============================

    return (

        <div className="container container-fluid">

            <div className="row f-flex justify-content-around">


                {/* PRODUCT IMAGE */}

                <div
                    className="col-12 col-lg-5 img-fluid"
                    id="product_image"
                >

                    <img
                        src={
                            product.images?.[0]?.image ||
                            ""
                        }

                        alt={product.name}

                        height="500"

                        width="500"
                    />

                </div>


                {/* PRODUCT DETAILS */}

                <div className="col-12 col-lg-5 mt-5">


                    <h3>

                        {product.name}

                    </h3>


                    <p id="product_id">

                        Product # {product._id}

                    </p>


                    <hr />


                    {/* RATING */}

                    <div className="rating-outer">

                        <div
                            className="rating-inner"

                            style={{
                                width:
                                    `${(
                                        product.ratings /
                                        5
                                    ) * 100}%`
                            }}
                        >

                        </div>

                    </div>


                    <hr />


                    {/* PRICE */}

                    <p id="product_price">

                        ${product.price}

                    </p>


                    {/* QUANTITY */}

                    <div className="stockCounter d-inline">


                        <button
                            className="btn btn-danger minus"

                            onClick={
                                decreaseQty
                            }
                        >

                            -

                        </button>


                        <input
                            type="number"

                            className="form-control count d-inline"

                            value={qty}

                            readOnly
                        />


                        <button
                            className="btn btn-primary plus"

                            onClick={
                                increaseQty
                            }
                        >

                            +

                        </button>


                    </div>


                    {/* BUTTONS */}

                    <div className="mt-3">


                        <button
                            type="button"

                            onClick={
                                addToCart
                            }

                            disabled={
                                product.stock === 0
                            }

                            className="btn btn-primary mr-2"
                        >

                            🛒 Add to Cart

                        </button>


                        <button
                            type="button"

                            onClick={
                                placeOrderHandler
                            }

                            disabled={
                                product.stock === 0
                            }

                            className="btn btn-success"
                        >

                            ⚡ Place Order

                        </button>


                    </div>


                    <hr />


                    {/* STOCK */}

                    <p>

                        Status:

                        <span
                            id="stock_status"

                            className={
                                product.stock > 0
                                    ? "text-success"
                                    : "text-danger"
                            }
                        >

                            {product.stock > 0

                                ? " In Stock"

                                : " Out of Stock"

                            }

                        </span>

                    </p>


                    <hr />


                    {/* DESCRIPTION */}

                    <h4 className="mt-2">

                        Description:

                    </h4>


                    <p>

                        {product.description}

                    </p>


                    <hr />


                    {/* SELLER */}

                    <p id="product_seller">

                        Sold by:

                        <strong>

                            {" "}
                            {product.seller}

                        </strong>

                    </p>


                </div>

            </div>

        </div>

    );

}