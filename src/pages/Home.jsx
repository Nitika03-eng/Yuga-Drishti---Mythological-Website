import React from "react";
import "../styles/Home.css";
import { Link } from "react-router-dom";
import Experience from "./Experience";
import ExploreSection from "./ExploreSection";
import About from "./About";
import Faqs from "./Faqs";
export default function Home() {
  return (
    <div className="home-container">

      {/* Hero Section */}
      <div className="hero-section">
        <h1 className="hero-title">Explore the Legends</h1>
        <p className="hero-subtitle">
          Journey through the epic worlds of the Mahabharata and Ramayana
        </p>

        {/* Buttons */}
        <div className="hero-buttons">
          <Link to="/characters" className="hero-btn">
            Begin Your Journey
          </Link>

          <Link to="/premium" className="hero-btn">
            Unlock Premium
          </Link>
        </div>

        {/* Stars */}
        <div className="stars">
          <span>★</span>
          <span>★</span>
          <span>★</span>
        </div>
      </div>

      <Experience />
      <ExploreSection />
      <About/>
      <Faqs/>
    </div>
  );
}
