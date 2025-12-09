// src/pages/SignIn.jsx (UPDATED with Sign Up link)

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Auth.css";

export default function SignIn({ onSignIn }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // --- Mock Authentication Logic ---
        if (email && password) {
            // For a real app, you'd verify credentials. Here we just mock success.
            onSignIn(email); // Call the function passed from App.jsx
            navigate("/"); // Navigate to home page
        } else {
            alert("Please enter both email and password.");
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <h1 className="auth-title">Welcome Back</h1>
                <p className="auth-subtitle">Sign in to access your saved progress.</p>
                <form className="auth-form" onSubmit={handleSubmit}>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit" className="auth-btn">
                        Sign In
                    </button>
                </form>
                
                {/* --- ADDED: Link to Sign Up Page --- */}
                <div className="auth-footer">
                    New to Yuga Drishti? <Link to="/signup">Create Account</Link>
                </div>
            </div>
        </div>
    );
}