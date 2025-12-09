import React from "react";
import "../styles/Experience.css";

export default function Experience() {
  const features = [
    {
      icon: "👤",
      title: "Clickable Characters",
      desc: "Discover the stories, powers, and relationships of legendary heroes and divine beings",
    },
    {
      icon: "⭐",
      title: "Epic Timeline",
      desc: "Follow dramatic events chronologically through intricate story arcs and key moments",
    },
    {
      icon: "📍",
      title: "Sacred Locations",
      desc: "Explore the kingdoms and battlefields where legendary events unfolded",
    },
    {
      icon: "🔊",
      title: "Audio Narration",
      desc: "Listen to enchanting narrations with immersive animations",
    },
    {
      icon: "🧠",
      title: "Test Your Knowledge",
      desc: "Engage with quizzes and explore fan theories about mythological events",
    },
  ];

  return (
    <div className="experience-container">
      <h1 className="experience-title">Immersive Experience</h1>

      <div className="experience-grid">
        {/* normal features */}
        {features.map((f, index) => (
          <div key={index} className="experience-card">
            <div className="icon">{f.icon}</div>
            <h2>{f.title}</h2>
            <p>{f.desc}</p>
          </div>
        ))}

        {/* Premium card */}
        <div className="experience-card premium">
          <div className="icon">👑</div>
          <h2>Premium Access</h2>
          <p>Unlock complete storylines, exclusive content, and deep dives</p>
        </div>
      </div>
    </div>
  );
}
