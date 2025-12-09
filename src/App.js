// src/App.jsx (UPDATED to conditionally hide Navbar on Auth pages)

import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom"; // <-- NOTE: useLocation needs to be imported if you move this logic outside App
import "../src/styles/Home.css";

// Pages
import Home from "./pages/Home";
import Experience from "./pages/Experience";
import Characters from "./pages/Characters";
import CharacterDetails from "./pages/CharacterDetails";
import Timeline from "./pages/Timeline";
import Map from "./pages/Map";
import Quizzes from "./pages/Quizzes";
import QuizPage from "./pages/QuizPage";
import Subscription from "./pages/Subscription";
import SignUp from "./pages/Signup"; 
import SignIn from "./pages/SignIn"; 

// Components
import Navbar from "./pages/Navbar"; 
import Footer from "./pages/Footer";

// --- GLOBAL CONFIGURATION ---
const DEFAULT_AVATAR_URL = "https://cdn-icons-png.flaticon.com/512/6170/6170256.png"; 
// ----------------------------

// A custom component that includes the conditional logic for the Navbar
function Root() {
    const [user, setUser] = useState(null); 
    const location = useLocation(); // Hook to get the current URL path

    // Function to handle successful sign-up/login
    const handleSignIn = (email, name = null) => {
        const userName = name || email.split('@')[0];
        setUser({ 
            name: userName, 
            avatarUrl: DEFAULT_AVATAR_URL
        }); 
    };

    // Function to handle sign-out
    const handleSignOut = () => {
        setUser(null);
    };

    // Define paths where the Navbar and Footer should be hidden
    const noNavFooterPaths = [
        '/login', 
        '/signup', 
        '/signin'
    ];

    // Check if the current path is one of the hidden paths
    const shouldHideNavFooter = noNavFooterPaths.includes(location.pathname);

    return (
        <>
            {/* Conditional Rendering: Only show Navbar if not on an Auth page */}
            {!shouldHideNavFooter && <Navbar user={user} onSignOut={handleSignOut} />}

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/experience" element={<Experience />} />
                <Route path="/characters" element={<Characters />} />
                <Route path="/characters/:charName" element={<CharacterDetails />} />
                <Route path="/timeline" element={<Timeline />} />
                <Route path="/map" element={<Map/>} />
                <Route path="/quizzes" element={<Quizzes />} />
                <Route path="/quiz/:quizId" element={<QuizPage />} />
                <Route path="/premium" element={<Subscription />} />
                
                {/* Auth Routes */}
                <Route 
                    path="/login" 
                    element={<SignUp onSignUp={handleSignIn} />} 
                />
                <Route 
                    path="/signup" 
                    element={<SignUp onSignUp={handleSignIn} />} 
                />
                <Route 
                    path="/signin" 
                    element={<SignIn onSignIn={handleSignIn} />} 
                />
            </Routes>

            {/* Conditional Rendering: Only show Footer if not on an Auth page */}
            {!shouldHideNavFooter && <Footer />}
        </>
    );
}


function App() {
    return (
        <Router>
            {/* The Root component handles state and conditional rendering */}
            <Root />
        </Router>
    );
}

export default App;