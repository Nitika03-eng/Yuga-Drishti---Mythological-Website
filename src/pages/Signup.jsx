// src/pages/SignUp.jsx (UPDATED with Name and Confirm Password fields)

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Auth.css";

export default function SignUp({ onSignUp }) { 
    // --- UPDATED STATE: Added name and confirmPassword ---
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // --- UPDATED VALIDATION LOGIC ---
        if (!name.trim()) {
            alert("Please enter your name.");
            return;
        }
        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }
        if (email.length > 5 && password.length >= 6) {
            // If validation passes, use the collected name and email to sign in
            onSignUp(email, name); // Pass both email and name to the handler
            navigate("/"); // Redirect to home page
        } else {
            alert("Email must be valid and password must be at least 6 characters.");
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <h1 className="auth-title">Create Account</h1>
                <p className="auth-subtitle">Join Yuga Drishti to unlock all features.</p>
                <form className="auth-form" onSubmit={handleSubmit}>
                    
                    {/* --- NEW FIELD: Name --- */}
                    <input
                        type="text"
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password (min 6 chars)"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    
                    {/* --- NEW FIELD: Confirm Password --- */}
                    <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                    />
                    
                    <button type="submit" className="auth-btn">
                        Sign Up
                    </button>
                </form>
                
                <div className="auth-footer">
                    Already have an account? <Link to="/signin">Sign In</Link>
                </div>
            </div>
        </div>
    );
}