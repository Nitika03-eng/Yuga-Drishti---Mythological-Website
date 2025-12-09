// src/components/Navbar.jsx (UPDATED for single Login button)

import React from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar({ user, onSignOut }) {
    
    // Function to handle the sign-out action
    const handleSignOut = () => {
        onSignOut();
    };

    return (
        <nav className="navbar">
            <div className="nav-left">
                <img 
                    src="https://cdn-icons-png.flaticon.com/512/993/993515.png" 
                    alt="logo" 
                    className="nav-icon"
                />
                <div className="nav-logo">Yuga Drishti</div>
            </div>

            <ul className="nav-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/characters">Characters</Link></li>
                <li><Link to="/timeline">Timeline</Link></li>
                <li><Link to="/map">Map</Link></li>
                <li><Link to="/quizzes">Quizzes</Link></li>
                <li><Link to="/premium">Premium</Link></li>
                
                {/* --- CONDITIONAL RENDERING --- */}
                {user ? (
                    // IF USER IS LOGGED IN: Show Avatar and Sign Out
                    <>
                        <li className="user-profile">
                            <img 
                                src={user.avatarUrl} 
                                alt={user.name} 
                                className="user-avatar"
                                title={`Logged in as ${user.name}`}
                            />
                        </li>
                        <li>
                            <button onClick={handleSignOut} className="signout-btn">
                                Sign Out
                            </button>
                        </li>
                    </>
                ) : (
                    // IF USER IS LOGGED OUT: Show only ONE "Login" button
                    <li>
                        {/* The "Login" button links directly to the Sign Up page */}
                        <Link to="/signup" className="auth-link login-btn">
                            Login
                        </Link>
                    </li>
                )}
            </ul>
        </nav>
    );
}