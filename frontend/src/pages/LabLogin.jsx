import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function LabLogin() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const change = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const login = async (e) => {
        e.preventDefault();

        try {
            // Axios will automatically look at http://localhost:5000/api/auth/login
            const res = await API.post("/auth/login", form);

            console.log("Server Response:", res.data);

            if (res.data.success) {
                const user = res.data.user;
                localStorage.setItem("user", JSON.stringify(user));

                // Normalize role string (e.g., "lab_assistant ")
                const role = user.role
                    .toLowerCase()
                    .trim()
                    .replace(/\s+/g, "_");

                const allowedRoles = ["admin", "doctor", "nurse", "lab", "lab_assistant"];

                if (allowedRoles.includes(role)) {
                    navigate("/laboratory-dashboard");
                } else {
                    alert("Access denied: Invalid Role");
                }
            }
        } catch (error) {
            console.error("Login submission failed:", error);
            
            // Extract the message sent by the backend node server if available
            const errorMessage = error.response?.data?.message || "Login failed. Connection error.";
            alert(errorMessage);
        }
    };

    return (
        <div className="container mt-5">
            <div className="card shadow mx-auto" style={{ maxWidth: "400px" }}>
                <div className="card-body">
                    <h3 className="mb-4 text-center">Laboratory Login</h3>
                    <form onSubmit={login}>
                        <div className="mb-3">
                            <input
                                className="form-control"
                                type="email"
                                name="email"
                                placeholder="Email"
                                value={form.email}
                                onChange={change}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <input
                                className="form-control"
                                type="password"
                                name="password"
                                placeholder="Password"
                                value={form.password}
                                onChange={change}
                                required
                            />
                        </div>
                        <button className="btn btn-primary w-100" type="submit">
                            Login
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default LabLogin;