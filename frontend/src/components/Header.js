import Search from "./Search";
import { Link } from "react-router-dom";

export default function Header({ cartItems = [] }) {

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    // User login pannala na
    if (!user) {
        return (
            <nav className="navbar login-header">

                <div className="navbar-brand">

                    <Link to="/login">

                        <img
                            width="150"
                            src="/images/logo.png"
                            alt="JVL Logo"
                        />

                    </Link>

                </div>

            </nav>
        );
    }

    // User login pannita
    return (
        <nav className="navbar main-header">

            <div className="container-fluid">

                {/* LOGO */}

                <div className="navbar-brand">

                    <Link to="/">

                        <img
                            width="150"
                            src="/images/logo.png"
                            alt="JVL Logo"
                        />

                    </Link>

                </div>


                {/* SEARCH */}

                <div className="header-search">

                    <Search />

                </div>


                {/* MENU */}

                <div className="header-menu">

                    {/* CART */}

                    <Link
                        to="/cart"
                        className="header-link"
                    >
                        🛒 Cart

                        <span id="cart_count">
                            {cartItems.length}
                        </span>

                    </Link>


                    {/* MY ORDERS */}

                    <Link
                        to="/orders"
                        className="header-link"
                    >
                        📦 My Orders
                    </Link>


                    {/* PROFILE */}

                    <Link
                        to="/profile"
                        className="header-link profile-link"
                    >
                        👤 {user.name}
                    </Link>


                    {/* LOGOUT */}

                    <button
                        className="btn btn-danger logout-btn"
                        onClick={() => {

                            localStorage.removeItem("user");

                            window.location.href = "/login";

                        }}
                    >
                        Logout
                    </button>

                </div>

            </div>

        </nav>
    );
}