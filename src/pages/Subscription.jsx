import React from "react";
import { Link } from "react-router-dom";
import "../styles/Subscription.css";

export default function Subscription() {
  return (
    <div className="subscription-page">

      {/* Back Button */}
      <div className="back-btn">
        <Link to="/">← Back to Home</Link>
      </div>

      {/* Header Section */}
      <div className="premium-header">
        <h1>Premium Membership</h1>
        <p>
          Unlock the complete legends with exclusive stories, narrations, and expert insights
        </p>
      </div>

      {/* PLANS SECTION */}
      <div className="plans-container">

        {/* Explorer Plan */}
        <div className="plan-card">
          <h2>Explorer</h2>
          <p className="plan-subtitle">Start your journey</p>

          <h3 className="price">Free <span>Forever</span></h3>

          <button className="btn-outline">Current Plan</button>

          <ul className="features-list">
            <li>✔ Access to character bios</li>
            <li>✔ Basic timeline events</li>
            <li>✔ Location directory</li>
            <li>✔ Beginner quizzes</li>
            <li>✔ Community theories</li>
          </ul>
        </div>

        {/* Scholar Plan (Highlighted) */}
        <div className="plan-card popular">
          <span className="popular-tag">MOST POPULAR</span>

          <h2>Scholar</h2>
          <p className="plan-subtitle">Deepen your knowledge</p>

          <h3 className="price">$9.99 <span>Per Month</span></h3>

          <button className="btn-filled">Upgrade Now</button>

          <ul className="features-list">
            <li>✔ Complete character stories</li>
            <li>✔ Full timeline with narration</li>
            <li>✔ Interactive maps</li>
            <li>✔ All quizzes & challenges</li>
            <li>✔ Ad-free experience</li>
            <li>✔ Download episodes</li>
            <li>✔ Exclusive articles</li>
          </ul>
        </div>

        {/* Master Plan */}
        <div className="plan-card">
          <h2>Master</h2>
          <p className="plan-subtitle">Ultimate legendary access</p>

          <h3 className="price">$19.99 <span>Per Month</span></h3>

          <button className="btn-outline">Unlock Master</button>

          <ul className="features-list">
            <li>✔ Everything in Scholar</li>
            <li>✔ Detailed storyline editions</li>
            <li>✔ Behind-the-scenes content</li>
            <li>✔ Author’s notes & analysis</li>
            <li>✔ Premium fan theory forums</li>
            <li>✔ Early access to new content</li>
            <li>✔ 1-on-1 expert sessions</li>
            <li>✔ Physical copies available</li>
          </ul>
        </div>

      </div>

      {/* What You Get Section */}
      <h2 className="section-title">What You Get with Premium</h2>

      <div className="premium-grid">

        <div className="premium-box">
          <span className="emoji">📘</span>
          <h3>Complete Storylines</h3>
          <p>Access full detailed narratives of both epics with deep analysis</p>
        </div>

        <div className="premium-box">
          <span className="emoji">🎧</span>
          <h3>Audio Narrations</h3>
          <p>Professional narrations with multiple voice actors and immersive sound</p>
        </div>

        <div className="premium-box">
          <span className="emoji">✨</span>
          <h3>Animations & Visual Effects</h3>
          <p>Watch scenes come alive with stunning animations and visual storytelling</p>
        </div>

        <div className="premium-box">
          <span className="emoji">🎮</span>
          <h3>Interactive Elements</h3>
          <p>Timelines, character maps, and interactive tools</p>
        </div>

        <div className="premium-box">
          <span className="emoji">🎓</span>
          <h3>Expert Commentary</h3>
          <p>Insights from scholars and mythology experts</p>
        </div>

        <div className="premium-box">
          <span className="emoji">👥</span>
          <h3>Community Access</h3>
          <p>Join discussions with mythology enthusiasts worldwide</p>
        </div>

      </div>
    </div>
  );
}
