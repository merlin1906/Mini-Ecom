import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Profile() {

    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    const [editMode, setEditMode] = useState(false);

    const [name, setName] = useState(
        user?.name || ""
    );

    const [email, setEmail] = useState(
        user?.email || ""
    );

    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] =
        useState(false);


    if (!user) {
        navigate("/login");
        return null;
    }


    // UPDATE PROFILE
    function updateProfile(e) {

        e.preventDefault();

        const updateData = {
            name: name,
            email: email
        };

        // Password entered pannina mattum send pannum
        if (password.trim() !== "") {
            updateData.password = password;
        }


        fetch(
            process.env.REACT_APP_API_URL +
            "/profile/" +
            user._id,
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(updateData)
            }
        )
            .then(async (res) => {

                const data = await res.json();

                if (!res.ok) {
                    throw new Error(
                        data.message || "Profile update failed"
                    );
                }

                return data;
            })

            .then(res => {

                if (res.success) {

                    // Updated user details localStorage-la save
                    localStorage.setItem(
                        "user",
                        JSON.stringify(res.user)
                    );

                    toast.success(
                        "Profile updated successfully!"
                    );

                    setEditMode(false);
                    setPassword("");

                    // Page refresh
                    setTimeout(() => {
                        window.location.reload();
                    }, 800);

                } else {

                    toast.error(
                        res.message || "Unable to update profile"
                    );

                }

            })
            .catch(error => {

                console.log("Profile Update Error:", error);

                toast.error(
                    error.message || "Unable to update profile"
                );

            });
    }


    return (

        <div className="container profile-page">

            <div className="profile-card">

                {/* PROFILE ICON */}

                <div className="profile-icon">
                    👤
                </div>


                {/* TITLE */}

                <h2 className="profile-title">
                    My Profile
                </h2>


                {/* VIEW MODE */}

                {!editMode ? (

                    <>

                        <div className="profile-info">

                            {/* NAME */}

                            <div className="profile-field">

                                <label>
                                    Name
                                </label>

                                <p>
                                    {user.name}
                                </p>

                            </div>


                            {/* EMAIL */}

                            <div className="profile-field">

                                <label>
                                    Email
                                </label>

                                <p>
                                    {user.email}
                                </p>

                            </div>

                        </div>


                        {/* BUTTONS */}

                        <div className="profile-buttons">

                            <button
                                type="button"
                                className="btn btn-primary profile-edit-btn"
                                onClick={() =>
                                    setEditMode(true)
                                }
                            >
                                ✏️ Edit Profile
                            </button>


                            <button
                                type="button"
                                className="btn btn-outline-primary profile-home-btn"
                                onClick={() =>
                                    navigate("/")
                                }
                            >
                                ← Back to Home
                            </button>

                        </div>

                    </>

                ) : (

                    /* EDIT MODE */

                    <form onSubmit={updateProfile}>

                        {/* NAME */}

                        <div className="form-group mb-3 text-left">

                            <label>
                                <strong>
                                    Name
                                </strong>
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                value={name}
                                onChange={(e) =>
                                    setName(e.target.value)
                                }
                                required
                            />

                        </div>


                        {/* EMAIL */}

                        <div className="form-group mb-3 text-left">

                            <label>
                                <strong>
                                    Email
                                </strong>
                            </label>

                            <input
                                type="email"
                                className="form-control"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                required
                            />

                        </div>


                        {/* PASSWORD */}

                        <div className="form-group mb-3 text-left">

                            <label>
                                <strong>
                                    New Password
                                </strong>
                            </label>


                            <div
                                className="password-box"
                                style={{
                                    position: "relative"
                                }}
                            >

                                <input
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    className="form-control"
                                    placeholder="Enter new password (optional)"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(
                                            e.target.value
                                        )
                                    }
                                />


                                <span
                                    className="password-eye"
                                    onClick={() =>
                                        setShowPassword(
                                            !showPassword
                                        )
                                    }
                                    style={{
                                        position: "absolute",
                                        right: "12px",
                                        top: "8px",
                                        cursor: "pointer",
                                        fontSize: "20px"
                                    }}
                                >
                                    {showPassword
                                        ? "🙈"
                                        : "👁️"}
                                </span>

                            </div>

                        </div>


                        {/* BUTTONS */}

                        <div className="profile-buttons">

                            <button
                                type="submit"
                                className="btn btn-success profile-edit-btn"
                            >
                                💾 Save Changes
                            </button>


                            <button
                                type="button"
                                className="btn btn-secondary profile-home-btn"
                                onClick={() => {

                                    setEditMode(false);

                                    setName(user.name);

                                    setEmail(user.email);

                                    setPassword("");

                                }}
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                )}

            </div>

        </div>
    );
}