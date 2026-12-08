import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Orders() {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);


    useEffect(() => {

        const user = JSON.parse(
            localStorage.getItem("user")
        );

        if (!user) {
            setLoading(false);
            return;
        }


        fetch(
            process.env.REACT_APP_API_URL +
            "/orders/" +
            user._id
        )

            .then(res => res.json())

            .then(res => {

                console.log("Orders response:", res);

                if (res.success) {
                    setOrders(res.orders);
                }

                setLoading(false);

            })

            .catch(error => {

                console.log(error);

                setLoading(false);

            });

    }, []);


    // LOADING

    if (loading) {

        return (
            <div className="container text-center mt-5">

                <h2>
                    Loading your orders...
                </h2>

            </div>
        );

    }


    // NOT LOGGED IN

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    if (!user) {

        return (

            <div className="container text-center mt-5">

                <h2>
                    Please login to view your orders
                </h2>

                <Link
                    to="/login"
                    className="btn btn-primary mt-3"
                >
                    Login
                </Link>

            </div>

        );

    }


    return (

        <div className="container orders-page mt-5">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2 className="orders-title">
                    📦 My Orders
                </h2>

                <Link
                    to="/"
                    className="btn btn-primary"
                >
                    Continue Shopping
                </Link>

            </div>


            {/* NO ORDERS */}

            {orders.length === 0 ? (

                <div className="text-center mt-5">

                    <h3>
                        🛍️ No orders yet
                    </h3>

                    <p>
                        Your placed orders will appear here.
                    </p>

                    <Link
                        to="/"
                        className="btn btn-primary"
                    >
                        Start Shopping
                    </Link>

                </div>

            ) : (


                /* ORDERS */

                orders.map((order) => (

                    <div
                        className="card shadow-sm mb-4 p-4"
                        key={order._id}
                    >


                        {/* ORDER HEADER */}

                        <div className="row">

                            <div className="col-md-6">

                                <h5>
                                    Order ID
                                </h5>

                                <p className="text-muted">
                                    {order._id}
                                </p>

                            </div>


                            <div className="col-md-3">

                                <h5>
                                    Status
                                </h5>

                                <span
                                    className={
                                        order.status === "Delivered"
                                            ? "badge badge-success"
                                            : "badge badge-warning"
                                    }
                                >
                                    {order.status}
                                </span>

                            </div>


                            <div className="col-md-3">

                                <h5>
                                    Total
                                </h5>

                                <strong>
                                    ${Number(order.amount).toFixed(2)}
                                </strong>

                            </div>

                        </div>


                        <hr />


                        {/* PRODUCTS */}

                        <h5 className="mb-3">
                            Products
                        </h5>


                        {order.cartItems?.map(
                            (item, index) => (

                                <div
                                    className="row align-items-center border-bottom py-3"
                                    key={index}
                                >


                                    {/* IMAGE */}

                                    <div className="col-3 col-md-2">

                                        <img
                                            src={
                                                item.product?.images?.[0]?.image ||
                                                ""
                                            }
                                            alt={
                                                item.product?.name ||
                                                "Product"
                                            }
                                            width="90"
                                            height="90"
                                            style={{
                                                objectFit: "contain"
                                            }}
                                        />

                                    </div>


                                    {/* PRODUCT NAME */}

                                    <div className="col-5 col-md-4">

                                        <Link
                                            to={
                                                "/product/" +
                                                item.product?._id
                                            }
                                        >

                                            <h6>
                                                {item.product?.name}
                                            </h6>

                                        </Link>

                                    </div>


                                    {/* QUANTITY */}

                                    <div className="col-2">

                                        <p className="mb-0">

                                            Qty:

                                            <strong>
                                                {" "}{item.qty}
                                            </strong>

                                        </p>

                                    </div>


                                    {/* PRICE */}

                                    <div className="col-2">

                                        <strong>
                                            ${item.product?.price}
                                        </strong>

                                    </div>

                                </div>

                            )
                        )}


                        {/* ORDER TOTAL */}

                        <div className="text-right mt-4">

                            <h5>

                                Order Total:

                                <strong className="ml-2">

                                    $
                                    {Number(
                                        order.amount
                                    ).toFixed(2)}

                                </strong>

                            </h5>

                        </div>

                    </div>

                ))

            )}

        </div>

    );
}