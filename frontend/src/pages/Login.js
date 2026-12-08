import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Login.css";

export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] =
        useState(false);

    const [loading, setLoading] =
        useState(false);

    const navigate = useNavigate();


    // ===============================
    // LOGIN HANDLER
    // ===============================

    function loginHandler(e) {

        e.preventDefault();


        // EMPTY FIELD CHECK

        if (!email.trim() || !password.trim()) {

            toast.error(
                "Please enter email and password"
            );

            return;
        }


        // EMAIL VALIDATION

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (!emailPattern.test(email.trim())) {

            toast.error(
                "Please enter a valid email address"
            );

            return;
        }


        // PASSWORD LENGTH

        if (password.length < 6) {

            toast.error(
                "Password must contain at least 6 characters"
            );

            return;
        }


        setLoading(true);


        // ===============================
        // LOGIN API
        // ===============================

        fetch(
            process.env.REACT_APP_API_URL + "/login",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    email:
                        email.trim().toLowerCase(),

                    password: password

                })
            }
        )

            .then(async (res) => {

                const data = await res.json();


                if (!res.ok) {

                    throw new Error(
                        data.message ||
                        "Invalid email or password"
                    );

                }


                return data;

            })


            .then((res) => {

                if (res.success) {


                    // SAVE USER

                    localStorage.setItem(
                        "user",
                        JSON.stringify(res.user)
                    );


                    toast.success(
                        "Login successful! 🎉"
                    );


                    navigate("/");


                    // Refresh so Header updates

                    window.location.reload();

                } else {

                    toast.error(
                        res.message ||
                        "Login failed"
                    );

                }

            })


            .catch((error) => {

                console.log(
                    "Login Error:",
                    error
                );


                toast.error(
                    error.message ||
                    "Unable to login"
                );

            })


            .finally(() => {

                setLoading(false);

            });

    }


    return (

        <div className="login-page">

            <div className="login-card">


                {/* ===============================
                    LOGO
                =============================== */}

                <div className="login-logo">
                    🛍️
                </div>


                {/* ===============================
                    TITLE
                =============================== */}

                <h1 className="login-title">
                    Welcome Back
                </h1>


                <p className="login-subtitle">
                    Login to continue shopping
                </p>


                {/* ===============================
                    FORM
                =============================== */}

                <form
                    onSubmit={loginHandler}
                    className="login-form"
                >


                    {/* EMAIL */}

                    <div className="input-group">

                        <label>
                            Email Address
                        </label>


                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) =>
                                setEmail(
                                    e.target.value
                                )
                            }
                            autoComplete="email"
                        />

                    </div>


                    {/* PASSWORD */}

                    <div className="input-group">

                        <label>
                            Password
                        </label>


                        <div className="password-box">

                            <input
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(
                                        e.target.value
                                    )
                                }
                                autoComplete="current-password"
                            />


                            {/* EYE BUTTON */}

                            <button
                                type="button"
                                className="eye-btn"
                                onClick={() =>
                                    setShowPassword(
                                        !showPassword
                                    )
                                }
                                aria-label={
                                    showPassword
                                        ? "Hide password"
                                        : "Show password"
                                }
                            >

                                {showPassword
                                    ? "🙈"
                                    : "👁️"}

                            </button>

                        </div>

                    </div>


                    {/* PASSWORD HINT */}

                    <small className="password-hint">
                        Password must contain at least 6 characters
                    </small>


                    {/* LOGIN BUTTON */}

                    <button
                        type="submit"
                        className="login-btn"
                        disabled={loading}
                    >

                        {loading
                            ? "Logging in..."
                            : "Login"}

                    </button>

                </form>


                {/* ===============================
                    FOOTER
                =============================== */}

                <div className="login-footer">

                    <p>
                        Don't have an account?
                    </p>


                    <Link to="/register">
                        Create Account
                    </Link>

                </div>


            </div>

        </div>

    );

}