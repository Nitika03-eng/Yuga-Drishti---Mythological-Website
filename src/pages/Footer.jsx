import React from "react";
import "../styles/Footer.css";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer-container">

      {/* Useful Links */}
      <div className="footer-links">
        <Link to="/characters">Characters</Link>
        <Link to="/timeline">Timeline</Link>
        <Link to="/map">Map</Link>
        <Link to="/quizzes">Quizzes</Link>
        <Link to="/premium">Premium</Link>
      </div>

      {/* Info Section */}
      <div className="footer-info-box">
        <h3>Yuga Drishti</h3>
        <p>
          Discover the depths of Indian mythology through characters, timelines,  
          maps, stories, quizzes, and premium interactive experiences.
        </p>
      </div>

      {/* Social Icons */}
      <div className="footer-social">
        <a href="#"><FaFacebook /></a>
        <a href="#"><FaInstagram /></a>
        <a href="#"><FaYoutube /></a>
      </div>

      {/* Divider */}
      <div className="footer-divider"></div>

      {/* Bottom Text */}
      <p className="footer-text">
        © 2024 Mythology Explorer — Preserving ancient legends for modern explorers.
      </p>
    </footer>
  );
}
