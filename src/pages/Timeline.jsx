import React from "react";
import { Link } from "react-router-dom";
import "../styles/Timeline.css";

export default function Timeline() {
  const timelineData = [
    {
      era: "Ancient Times",
      title: "The Celestial Planning",
      description:
        "The gods devise a plan to restore balance on Earth.",
      category: "Both",
    },
    {
      era: "Age of Kings",
      title: "Birth of Rama",
      description:
        "The avatar of Vishnu is born to King Dasharatha.",
      category: "Ramayana",
    },
    {
      era: "Age of Kings",
      title: "The Kaurava-Pandava Dynasty",
      description:
        "Two branches of the royal family grow with ancient rivalry.",
      category: "Mahabharata",
    },
    {
      era: "Rama’s Exile",
      title: "Rama, Sita & Lakshmana Leave Ayodhya",
      description:
        "The three begin their life-changing journey into the forest.",
      category: "Ramayana",
    },
    {
      era: "Rise of Evil",
      title: "Ravana’s Growing Power",
      description:
        "The king of Lanka expands his influence across realms.",
      category: "Ramayana",
    },
    {
      era: "Mahabharata",
      title: "Draupadi’s Swayamvara",
      description:
        "Arjuna wins Draupadi in the archery contest.",
      category: "Mahabharata",
    },
    {
      era: "Mahabharata",
      title: "The Dice Game",
      description:
        "Yudhishthira loses everything, leading to Draupadi’s humiliation.",
      category: "Mahabharata",
    },
    {
      era: "Mahabharata",
      title: "Exile of the Pandavas",
      description:
        "The Pandavas spend 13 years in exile after the dice game.",
      category: "Mahabharata",
    },
    {
      era: "Ramayana",
      title: "Abduction of Sita",
      description:
        "Ravana kidnaps Sita, leading to the great war.",
      category: "Ramayana",
    },
    {
      era: "Climactic Wars",
      title: "The Kurukshetra War",
      description:
        "The greatest war in history begins between Kauravas and Pandavas.",
      category: "Mahabharata",
    },
    {
      era: "Climactic Wars",
      title: "The Battle of Lanka",
      description:
        "Rama leads the Vanara army to defeat Ravana.",
      category: "Ramayana",
    },
    {
      era: "Aftermaths",
      title: "Return of Rama to Ayodhya",
      description:
        "Rama returns victorious and begins his reign.",
      category: "Ramayana",
    },
    {
      era: "Aftermaths",
      title: "Yudhishthira Becomes King",
      description:
        "The Pandavas rule Hastinapura with justice and dharma.",
      category: "Mahabharata",
    },
  ];

  return (
    <div className="timeline-page">

      {/* Back Button */}
      <Link to="/" className="back-btn">
        ← Back to Home
      </Link>

      <h1 className="timeline-title">Epic Timeline</h1>
      <p className="timeline-subtitle">
        Explore the flow of events that shaped the Ramayana & Mahabharata.
      </p>

      <div className="timeline-container">
        <div className="timeline-line"></div>

        {timelineData.map((event, index) => (
          <div key={index} className="timeline-card">
            <span className="timeline-era">{event.era}</span>
            <h2 className="timeline-event">{event.title}</h2>
            <p className="timeline-description">{event.description}</p>
            <span className="timeline-category">{event.category}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
