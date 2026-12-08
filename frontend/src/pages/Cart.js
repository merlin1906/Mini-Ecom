import { Fragment } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';


export default function Cart({
    cartItems,
    setCartItems
}) {

    const navigate = useNavigate();


    // =========================
    // GET USER
    // =========================

    const user = JSON.parse(
        localStorage.getItem('user')
    );


    // =========================
    // UPDATE QUANTITY
    // =========================

    function updateQuantity(item, newQty) {

        if (!user) {

            toast.error(
                "Please login first"
            );

            navigate('/login');

            return;

        }


        if (newQty < 1) {

            return;

        }


        if (
            newQty >
            item.product.stock
        ) {

            toast.info(
                "Maximum stock reached"
            );

            return;

        }


        fetch(
            process.env.REACT_APP_API_URL +
            '/user/cart',
            {

                method: 'PUT',

                headers: {
                    'Content-Type':
                        'application/json'
                },

                body: JSON.stringify({

                    userId: user._id,

                    productId:
                        item.product._id,

                    qty: newQty

                })

            }
        )

            .then(res =>
                res.json()
            )

            .then(res => {

                if (res.success) {

                    setCartItems(
                        res.cartItems
                    );

                } else {

                    toast.error(
                        res.message
                    );

                }

            })

            .catch(error => {

                console.log(error);

                toast.error(
                    "Unable to update cart"
                );

            });

    }


    // =========================
    // INCREASE
    // =========================

    function increaseQty(item) {

        updateQuantity(
            item,
            item.qty + 1
        );

    }


    // =========================
    // DECREASE
    // =========================

    function decreaseQty(item) {

        updateQuantity(
            item,
            item.qty - 1
        );

    }


    // =========================
    // REMOVE ITEM
    // =========================

    function removeItem(item) {

        if (!user) {

            toast.error(
                "Please login first"
            );

            return;

        }


        fetch(
            process.env.REACT_APP_API_URL +
            '/user/cart',
            {

                method: 'DELETE',

                headers: {
                    'Content-Type':
                        'application/json'
                },

                body: JSON.stringify({

                    userId: user._id,

                    productId:
                        item.product._id

                })

            }
        )

            .then(res =>
                res.json()
            )

            .then(res => {

                if (res.success) {

                    setCartItems(
                        res.cartItems
                    );

                    toast.success(
                        "Item removed from cart"
                    );

                } else {

                    toast.error(
                        res.message
                    );

                }

            })

            .catch(error => {

                console.log(error);

                toast.error(
                    "Unable to remove item"
                );

            });

    }


    // =========================
    // PLACE ORDER
    // =========================

    function placeOrderHandler() {

        if (!user) {

            toast.error(
                "Please login first"
            );

            navigate('/login');

            return;

        }


        if (cartItems.length === 0) {

            toast.error(
                "Your cart is empty"
            );

            return;

        }


        const totalAmount =
            cartItems.reduce(

                (acc, item) =>

                    acc +
                    item.product.price *
                    item.qty,

                0

            );


        const orderData = {

            user: user._id,

            cartItems: cartItems,

            amount:
                totalAmount.toFixed(2)

        };


        fetch(

            process.env.REACT_APP_API_URL +
            '/order',

            {

                method: 'POST',

                headers: {

                    'Content-Type':
                        'application/json'

                },

                body:
                    JSON.stringify(orderData)

            }

        )

            .then(res =>
                res.json()
            )

            .then(res => {

                console.log(
                    "Order response:",
                    res
                );


                if (res.success) {

                    // Clear MongoDB cart

                    fetch(

                        process.env.REACT_APP_API_URL +
                        '/user/cart/clear/' +
                        user._id,

                        {
                            method: 'DELETE'
                        }

                    )

                        .then(() => {

                            setCartItems([]);

                        });


                    toast.success(
                        "Order placed successfully!"
                    );


                    navigate(
                        '/orders'
                    );

                } else {

                    toast.error(
                        res.message
                    );

                }

            })

            .catch(error => {

                console.log(error);

                toast.error(
                    "Unable to place order"
                );

            });

    }


    // =========================
    // EMPTY CART
    // =========================

    if (cartItems.length === 0) {

        return (

            <div className="container text-center mt-5">

                <h2>
                    Your Cart is Empty! 🛒
                </h2>


                <Link
                    to="/"
                    className="btn btn-primary mt-3"
                >
                    Continue Shopping
                </Link>

            </div>

        );

    }


    // =========================
    // TOTALS
    // =========================

    const totalUnits =
        cartItems.reduce(

            (acc, item) =>
                acc + item.qty,

            0

        );


    const totalAmount =
        cartItems.reduce(

            (acc, item) =>

                acc +
                item.product.price *
                item.qty,

            0

        );


    // =========================
    // UI
    // =========================

    return (

        <div className="container mt-5">


            <h2 className="mb-4">

                Your Cart:

                <b>
                    {' '}
                    {cartItems.length}
                    {' '}
                    items
                </b>

            </h2>


            <div className="row">


                {/* CART ITEMS */}

                <div className="col-12 col-lg-8">


                    {cartItems.map(
                        (item) => (

                            <Fragment
                                key={
                                    item.product._id
                                }
                            >

                                <div
                                    className="card mb-3 p-3"
                                >

                                    <div className="row align-items-center">


                                        {/* IMAGE */}

                                        <div className="col-4 col-lg-2">

                                            <img
                                                src={
                                                    item.product.images?.[0]?.image ||
                                                    ""
                                                }
                                                alt={
                                                    item.product.name
                                                }
                                                height="90"
                                                width="90"
                                                style={{
                                                    objectFit:
                                                        "contain"
                                                }}
                                            />

                                        </div>


                                        {/* NAME */}

                                        <div className="col-8 col-lg-3">

                                            <Link
                                                to={
                                                    "/product/" +
                                                    item.product._id
                                                }
                                            >

                                                {
                                                    item.product.name
                                                }

                                            </Link>

                                        </div>


                                        {/* PRICE */}

                                        <div className="col-4 col-lg-2 mt-3">

                                            <strong>

                                                $
                                                {
                                                    item.product.price
                                                }

                                            </strong>

                                        </div>


                                        {/* QUANTITY */}

                                        <div className="col-5 col-lg-3 mt-3">

                                            <div className="stockCounter">


                                                <button
                                                    className="btn btn-danger"
                                                    onClick={() =>
                                                        decreaseQty(
                                                            item
                                                        )
                                                    }
                                                >

                                                    -

                                                </button>


                                                <input
                                                    type="number"
                                                    className="form-control d-inline text-center"
                                                    value={
                                                        item.qty
                                                    }
                                                    readOnly
                                                    style={{
                                                        width:
                                                            "55px"
                                                    }}
                                                />


                                                <button
                                                    className="btn btn-primary"
                                                    onClick={() =>
                                                        increaseQty(
                                                            item
                                                        )
                                                    }
                                                >

                                                    +

                                                </button>


                                            </div>

                                        </div>


                                        {/* DELETE */}

                                        <div className="col-3 col-lg-2 mt-3">

                                            <button
                                                className="btn btn-danger"
                                                onClick={() =>
                                                    removeItem(
                                                        item
                                                    )
                                                }
                                            >

                                                🗑️

                                            </button>

                                        </div>


                                    </div>

                                </div>

                            </Fragment>

                        )
                    )}

                </div>
                {/* ORDER SUMMARY */}

                <div className="col-12 col-lg-4">


                    <div
                        className="card p-4 shadow"
                    >

                        <h4>
                            Order Summary
                        </h4>
                        <hr />
                        <p>
                            Total Units:
                            <strong className="float-right">
                                {totalUnits}
                            </strong>
                        </p>
                        <p>
                            Total Amount:
                            <strong className="float-right">
                                $
                                {totalAmount.toFixed(2)}

                            </strong>

                        </p>
                        <hr />
                        <button
                            className="btn btn-success btn-block"
                            onClick={
                                placeOrderHandler
                            }
                        >
                            Place Order

                        </button>
                    </div>
                </div>
            </div>

        </div>
    );
}