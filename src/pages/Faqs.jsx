import React, { useState } from "react";
import "../styles/Faqs.css";

export default function Faqs() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "What is this website about?",
      answer:
        "This website is a digital platform focused on Indian epics like the Ramayana and Mahabharata. It provides stories, quizzes, characters, timelines, and more in a modern, interactive format.",
    },
    {
      question: "Is the content suitable for students?",
      answer:
        "Yes, all content is written in a simple and informative way, making it perfect for students, learners, and mythology lovers.",
    },
    {
      question: "Do you provide premium content?",
      answer:
        "Yes, users can subscribe to access premium storytelling, deep character analysis, exclusive quizzes, and early updates.",
    },
    {
      question: "Are the stories accurate?",
      answer:
        "We follow widely accepted interpretations of Indian epics and present them in structured, easy-to-understand language.",
    },
    {
      question: "Is this platform free to use?",
      answer:
        "Most sections are free. Premium features offer additional content and enhanced experience.",
    },
  ];

  return (
    <div className="faq-container">

      {/* Header */}
      <div className="faq-header">
        <h1 className="faq-title">Frequently Asked Questions</h1>
        <p className="faq-subtitle">All your doubts—answered in one place</p>
      </div>

      {/* FAQ List */}
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div className="faq-item" key={index}>
            <div
              className="faq-question"
              onClick={() => toggleFAQ(index)}
            >
              <h3>{faq.question}</h3>
              <span className="faq-icon">
                {activeIndex === index ? "−" : "+"}
              </span>
            </div>

            <div
              className={`faq-answer ${
                activeIndex === index ? "open" : ""
              }`}
            >
              <p>{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
