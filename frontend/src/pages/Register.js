import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Register.css";

export default function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false);

    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();


    function registerHandler(e) {

        e.preventDefault();


        // EMPTY FIELD CHECK

        if (
            !name.trim() ||
            !email.trim() ||
            !password ||
            !confirmPassword
        ) {

            toast.error("Please fill all fields");

            return;
        }


        // NAME VALIDATION

        if (name.trim().length < 3) {

            toast.error(
                "Name must contain at least 3 characters"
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


        // PASSWORD MATCH

        if (password !== confirmPassword) {

            toast.error(
                "Passwords do not match"
            );

            return;
        }


        setLoading(true);


        fetch(
            process.env.REACT_APP_API_URL + "/register",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    name: name.trim(),

                    email: email.trim().toLowerCase(),

                    password: password

                })
            }
        )

            .then(async (res) => {

                const data = await res.json();

                if (!res.ok) {

                    throw new Error(
                        data.message ||
                        "Registration failed"
                    );

                }

                return data;

            })

            .then((res) => {

                if (res.success) {

                    toast.success(
                        "Registration successful! 🎉"
                    );

                    setName("");
                    setEmail("");
                    setPassword("");
                    setConfirmPassword("");

                    navigate("/login");

                } else {

                    toast.error(
                        res.message ||
                        "Registration failed"
                    );

                }

            })

            .catch((error) => {

                console.log(
                    "Register Error:",
                    error
                );

                toast.error(
                    error.message ||
                    "Unable to register"
                );

            })

            .finally(() => {

                setLoading(false);

            });
    }


    return (

        <div className="register-page">

            <div className="register-card">


                {/* LOGO */}

                <div className="register-logo">
                    🛍️
                </div>


                {/* TITLE */}

                <h1 className="register-title">
                    Create Account
                </h1>

                <p className="register-subtitle">
                    Join us and start shopping
                </p>


                {/* FORM */}

                <form
                    onSubmit={registerHandler}
                    className="register-form"
                >


                    {/* NAME */}

                    <div className="input-group">

                        <label>
                            Full Name
                        </label>

                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) =>
                                setName(e.target.value)
                            }
                            autoComplete="name"
                        />

                    </div>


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
                                setEmail(e.target.value)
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
                                placeholder="Create a password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(
                                        e.target.value
                                    )
                                }
                                autoComplete="new-password"
                            />

                            <button
                                type="button"
                                className="eye-btn"
                                onClick={() =>
                                    setShowPassword(
                                        !showPassword
                                    )
                                }
                            >
                                {showPassword
                                    ? "🙈"
                                    : "👁️"}
                            </button>

                        </div>

                    </div>


                    {/* CONFIRM PASSWORD */}

                    <div className="input-group">

                        <label>
                            Confirm Password
                        </label>

                        <div className="password-box">

                            <input
                                type={
                                    showConfirmPassword
                                        ? "text"
                                        : "password"
                                }
                                placeholder="Confirm your password"
                                value={confirmPassword}
                                onChange={(e) =>
                                    setConfirmPassword(
                                        e.target.value
                                    )
                                }
                                autoComplete="new-password"
                            />

                            <button
                                type="button"
                                className="eye-btn"
                                onClick={() =>
                                    setShowConfirmPassword(
                                        !showConfirmPassword
                                    )
                                }
                            >
                                {showConfirmPassword
                                    ? "🙈"
                                    : "👁️"}
                            </button>

                        </div>

                    </div>


                    {/* PASSWORD INFO */}

                    <small className="password-hint">
                        Password must contain at least 6 characters
                    </small>


                    {/* REGISTER BUTTON */}

                    <button
                        type="submit"
                        className="register-btn"
                        disabled={loading}
                    >

                        {loading
                            ? "Creating Account..."
                            : "Create Account"}

                    </button>

                </form>


                {/* FOOTER */}

                <div className="register-footer">

                    <p>
                        Already have an account?
                    </p>

                    <Link to="/login">
                        Login
                    </Link>

                </div>


            </div>

        </div>
    );
}