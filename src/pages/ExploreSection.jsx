import React from "react";
import "../styles/ExploreSection.css";
import { Link } from "react-router-dom";

export default function ExploreSection() {
  return (
    <div className="explore-wrapper">
      <div className="explore-box">
        <h2 className="explore-title">Ready to Explore the Legends?</h2>
        <p className="explore-subtitle">
          Step into a world of ancient wisdom, epic battles, and divine interventions
        </p>

        <Link to="/characters" className="explore-btn">
          Start Exploring Now
        </Link>
      </div>
    </div>
  );
}
