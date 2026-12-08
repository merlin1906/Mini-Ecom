import './App.css';

import Home from './pages/Home';
import Header from './components/Header';
import Footer from './components/Footer';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Orders from './pages/Orders';
import Profile from './pages/Profile';

import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate
} from 'react-router-dom';

import {
    useState,
    useEffect
} from 'react';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function App() {

    const [cartItems, setCartItems] = useState([]);


    // =========================
    // LOAD CART FROM MONGODB
    // =========================

    useEffect(() => {

        const user = JSON.parse(
            localStorage.getItem('user')
        );


        if (!user) {

            setCartItems([]);

            return;

        }


        fetch(
            process.env.REACT_APP_API_URL +
            '/user/cart/' +
            user._id
        )

            .then(res => res.json())

            .then(res => {

                console.log(
                    "MongoDB Cart:",
                    res
                );


                if (res.success) {

                    setCartItems(
                        res.cartItems || []
                    );

                }

            })

            .catch(error => {

                console.log(
                    "Cart loading error:",
                    error
                );

            });

    }, []);


    const user = JSON.parse(
        localStorage.getItem('user')
    );


    return (

        <div className="App">

            <Router>

                <ToastContainer
                    theme="dark"
                    position="top-center"
                />


                <Header
                    cartItems={cartItems}
                />


                <Routes>


                    {/* LOGIN */}

                    <Route
                        path="/login"
                        element={<Login />}
                    />


                    {/* REGISTER */}

                    <Route
                        path="/register"
                        element={<Register />}
                    />


                    {/* HOME */}

                    <Route
                        path="/"
                        element={
                            user
                                ? <Home />
                                : <Navigate to="/login" />
                        }
                    />


                    {/* SEARCH */}

                    <Route
                        path="/search"
                        element={
                            user
                                ? <Home />
                                : <Navigate to="/login" />
                        }
                    />


                    {/* PRODUCT */}

                    <Route
                        path="/product/:id"
                        element={
                            user ? (

                                <ProductDetail
                                    cartItems={cartItems}
                                    setCartItems={
                                        setCartItems
                                    }
                                />

                            ) : (

                                <Navigate to="/login" />

                            )
                        }
                    />


                    {/* CART */}

                    <Route
                        path="/cart"
                        element={
                            user ? (

                                <Cart
                                    cartItems={cartItems}
                                    setCartItems={
                                        setCartItems
                                    }
                                />

                            ) : (

                                <Navigate to="/login" />

                            )
                        }
                    />


                    {/* MY ORDERS */}

                    <Route
                        path="/orders"
                        element={
                            user
                                ? <Orders />
                                : <Navigate to="/login" />
                        }
                    />
                    <Route
                      path="/profile"
                      element={
                      user
                      ? <Profile />
                     : <Navigate to="/login" />
                   }
                 />


                </Routes>


                <Footer />

            </Router>

        </div>

    );

}


export default App;