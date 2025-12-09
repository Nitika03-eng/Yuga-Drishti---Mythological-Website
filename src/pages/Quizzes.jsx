// src/components/Quizzes.jsx

import React from "react";
import { Link } from "react-router-dom";
import "../styles/Quizzes.css";
const STAR_ICON = '⭐'; 

// --- EXPANDED DATA MODEL FOR ALL SIX QUIZZES ---
const quizData = [
  {
    id: "mahabharata-basics",
    name: "Mahabharata Basics",
    desc: "Test your knowledge of the Great War and its heroes",
    difficulty: "Beginner",
    questions: 10,
    epic: "Mahabharata",
    // Simulating user progress/reward state
    reward: 1, 
  },
  {
    id: "ramayana-journey",
    name: "Ramayana Journey",
    desc: "Explore Rama's fourteen-year exile and return",
    difficulty: "Beginner",
    questions: 10, // Updated to 10
    epic: "Ramayana",
    reward: 2,
  },
  {
    id: "character-relationships",
    name: "Character Relationships",
    desc: "Understand the complex bonds between mythological beings",
    difficulty: "Intermediate",
    questions: 10, // Updated to 10
    epic: "Both",
    reward: 0,
  },
  {
    id: "divine-weapons-powers",
    name: "Divine Weapons & Powers",
    desc: "Master the celestial weapons and divine abilities",
    difficulty: "Advanced",
    questions: 10, // Updated to 10
    epic: "Both",
    reward: 0,
  },
  {
    id: "moral-dilemmas",
    name: "Moral Dilemmas",
    desc: "Examine the ethical choices faced by legendary heroes",
    difficulty: "Advanced",
    questions: 10, // Updated to 10
    epic: "Both",
    reward: 0,
  },
  {
    id: "prophecies-destinies",
    name: "Prophecies & Destinies",
    desc: "Uncover the fates foretold and how they unfolded",
    difficulty: "Advanced",
    questions: 10, // Updated to 10
    epic: "Both",
    reward: 0,
  },
];


const renderReward = (rewardStatus) => {
    if (rewardStatus === 1) {
        return <div className="quiz-reward one-star">{STAR_ICON}</div>;
    }
    if (rewardStatus === 2) {
        return <div className="quiz-reward two-star">{STAR_ICON}{STAR_ICON}</div>;
    }
    return null; 
};

export default function Quizzes() {
  return (
    <div className="quiz-page">

      <Link to="/" className="back-home">
        ← Back to Home
      </Link>

      <div className="quiz-header">
        <h1 className="quiz-title">Knowledge Tests</h1>
        <p className="quiz-subtitle">
          Test your understanding of the epics and engage in thoughtful discussions
        </p>
      </div>

      <h2 className="section-heading">Available Quizzes</h2>

      <div className="quiz-card-container">
        {quizData.map((quiz) => (
          <Link to={`/quiz/${quiz.id}`} key={quiz.id} className="quiz-card-link">
            <div className={`quiz-card ${quiz.reward > 0 ? 'completed' : ''}`}>
              
              {renderReward(quiz.reward)}

              <span className={`difficulty ${quiz.difficulty.toLowerCase()}`}>
                {quiz.difficulty}
              </span>
              <h3 className="quiz-name">{quiz.name}</h3>
              <p className="quiz-desc">{quiz.desc}</p>
              <div className="quiz-meta">
                <span>{quiz.questions} questions</span>
                <span className="epic-tag">{quiz.epic}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}