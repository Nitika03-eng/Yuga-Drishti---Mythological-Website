import React from "react";
import "../styles/About.css";

export default function About() {
  return (
    <div className="about-container">

      {/* Header Section */}
      <div className="about-header">
        <h1 className="about-title">About Us</h1>
        <p className="about-subtitle">Preserving Indian Epics for the Modern World</p>
      </div>

      {/* Content Cards */}
      <div className="about-cards">

        <div className="about-card">
          <h2 className="section-heading">Who We Are</h2>
          <p className="section-text">
            We are a passionate team dedicated to bringing the knowledge, values, 
            and timeless stories of the <strong>Ramayana</strong> and <strong>Mahabharata</strong> 
            into the digital era.  
            Our mission is to make ancient wisdom accessible, engaging, and inspiring 
            for today’s generation.
          </p>
        </div>

        <div className="about-card">
          <h2 className="section-heading">What We Do</h2>
          <p className="section-text">
            From character insights to epic timelines, from immersive storytelling 
            to interactive quizzes — our platform transforms ancient mythology into a 
            visually modern and interactive journey.
          </p>
        </div>

        <div className="about-card">
          <h2 className="section-heading">Our Mission</h2>
          <p className="section-text">
            To build a <strong>digital gateway</strong> that celebrates India’s cultural 
            heritage and helps people understand the deeper meanings of our epics.  
            We blend <strong>technology + tradition</strong> to create a learning 
            experience for all ages.
          </p>
        </div>

        <div className="about-card">
          <h2 className="section-heading">Why This Website?</h2>
          <p className="section-text">
            In the fast-moving modern world, ancient wisdom is often forgotten.  
            Our platform revives these stories in a clean, modern, and interactive way —  
            making mythology enjoyable, meaningful, and easy to learn for everyone.
          </p>
        </div>

      </div>
    </div>
  );
}
