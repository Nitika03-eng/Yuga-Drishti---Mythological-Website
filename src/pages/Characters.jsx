// src/components/Characters.jsx (UPDATED with 3 New Cards)

import React from "react";
import { Link } from "react-router-dom";
import "../styles/Characters.css";

export default function Characters() {
  const characters = [
    { name: "Arjuna", urlName: "arjuna", epic: "Mahabharata", desc: "The greatest archer and central hero of the Bhagavad Gita", icon: "⚔️" },
    { name: "Krishna", urlName: "krishna", epic: "Both", desc: "Supreme deity who guided Arjuna and embodied divine wisdom", icon: "✨" },
    { name: "Rama", urlName: "rama", epic: "Ramayana", desc: "The ideal king and avatar of Vishnu, embodiment of virtue", icon: "👑" },
    { name: "Sita", urlName: "sita", epic: "Ramayana", desc: "Princess and devoted wife, symbol of sacrifice and virtue", icon: "🌸" },
    { name: "Duryodhana", urlName: "duryodhana", epic: "Mahabharata", desc: "The antagonist driven by jealousy and ambition", icon: "⚡" },
    { name: "Draupadi", urlName: "draupadi", epic: "Mahabharata", desc: "Princess who catalyzed the great Kurukshetra War", icon: "💎" },
    
    // --- NEW CHARACTERS ADDED ---
    { name: "Karna", urlName: "karna", epic: "Mahabharata", desc: "The tragic hero, son of Surya and unparalleled donor, bound by fate", icon: "☀️" },
    { name: "Bhishma", urlName: "bhishma", epic: "Mahabharata", desc: "The Grandfather, bound by a terrible vow of celibacy and loyalty", icon: "🛡️" },
    { name: "Hanuman", urlName: "hanuman", epic: "Ramayana", desc: "The ultimate devotee and son of the Wind God, known for immense strength", icon: "🐒" },
  ];

  return (
    <div className="characters-page">

      <Link to="/" className="back-btn">← Back to Home</Link>

      <h1 className="characters-title">Legendary Characters</h1>
      <p className="characters-subtitle">
        Meet the divine beings, heroes, and warriors who shaped the destinies of kingdoms
      </p>

      <div className="characters-grid">
        {characters.map((char) => (
          <Link to={`/characters/${char.urlName}`} className="character-card-link" key={char.urlName}>
            <div className="character-card">
              {/* Note: The icon is still used here for the card grid display */}
              <div className="character-icon">{char.icon}</div> 
              <h2 className="character-name">{char.name}</h2>
              <p className="character-epic">{char.epic}</p>
              <p className="character-desc">{char.desc}</p>

              <span className="view-btn">
                View Profile →
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="bottom-info">
        Click on characters to explore their detailed stories, audio narrations, and character relationships.
      </div>
    </div>
  );
}