// src/components/CharacterDetails.jsx (UPDATED with UNIQUE Narration Links)

import React from "react";
import { useParams, Link } from "react-router-dom";
import "../styles/CharacterDetails.css";

// --- EXPANDED MOCK DATA FOR CHARACTER DETAILS (9 TOTAL) ---
const charactersDetailsData = {
  arjuna: {
    name: "Arjuna",
    epic: "Mahabharata",
    imageSrc:
      "https://i.pinimg.com/736x/be/fe/e6/befee657b1dede6f35fd5c7173c726b7.jpg",
    tagline: "The greatest archer and central hero of the Bhagavad Gita",
    bio: "Arjuna is the third of the five Pandava brothers and one of the greatest warriors in Hindu mythology. Born to King Pandu and Kunti, he is the son of Indra (the king of gods). Arjuna is renowned for his exceptional archery skills, earning him the titles 'Savyasachi' (ambidextrous archer) and 'Phalgun' (the golden archer). He is the central figure in the Bhagavad Gita, where Lord Krishna imparts divine wisdom to him on the eve of the Kurukshetra War. His journey from doubt and moral confusion to enlightenment and purpose is the emotional heart of the Mahabharata.",
    powers: [
      "Celestial Archery",
      "Divine Weapons Mastery",
      "Pashupata Astra (Ultimate weapon)",
    ],
    abilities: [
      "Perfect aim and accuracy",
      "Ambidextrous fighting",
      "Celestial chariot combat",
    ],
    relationships: [
      { name: "Krishna", role: "Dearest friend and spiritual guide" },
      { name: "Draupadi", role: "Mutual respect and loyalty" },
      { name: "Bhima", role: "Brother" },
      { name: "Subhadra", role: "Wife" },
    ],
    keyEvents: [
      {
        name: "The Swayamvara of Draupadi",
        desc: "Won Draupadi by successfully completing the archery challenge",
      },
      {
        name: "The Bhagavad Gita",
        desc: "Received divine wisdom from Krishna on the battlefield of Kurukshetra",
      },
      {
        name: "Kurukshetra War",
        desc: "Led the Pandava forces to victory in the greatest battle of all time",
      },
    ],
    narrationLink: "https://gemini.google.com/share/77ecd77e9eae", // <--- UNIQUE LINK
  },
  krishna: {
    name: "Krishna",
    epic: "Both",
    imageSrc:
      "https://i.pinimg.com/1200x/8f/a6/1f/8fa61fd96a8128d98c546cd01e33c3db.jpg",
    tagline: "Supreme deity who guided Arjuna and embodied divine wisdom",
    bio: "Lord Krishna is the eighth avatar of Vishnu and a central figure in Hinduism. In the Mahabharata, he acts as a diplomat, strategist, and Arjuna's charioteer. He is the ultimate source of spiritual knowledge, delivering the Bhagavad Gita. His life exemplifies divine love, duty (Dharma), and effortless detachment.",
    powers: [
      "Omniscience and Omnipresence",
      "Sudarshana Chakra",
      "Universal Form (Vishwaroopa)",
    ],
    abilities: [
      "Master strategist",
      "Flute playing (Venu Vada)",
      "Divine guidance",
    ],
    relationships: [
      { name: "Arjuna", role: "Disciple and closest friend" },
      { name: "Rukmini", role: "Principal consort" },
      { name: "Yashoda", role: "Foster Mother" },
    ],
    keyEvents: [
      {
        name: "Birth in Mathura",
        desc: "Born to Devaki and Vasudeva in a prison cell",
      },
      {
        name: "Goverdhan Lifting",
        desc: "Lifted the hill to protect the villagers from Indra's wrath",
      },
      {
        name: "Bhagavad Gita Discourse",
        desc: "Imparted spiritual wisdom to Arjuna",
      },
    ],
    narrationLink: "https://gemini.google.com/share/053ffa8cbe7a", // <--- UNIQUE LINK
  },
  rama: {
    name: "Rama",
    epic: "Ramayana",
    imageSrc:
      "https://i.pinimg.com/1200x/5e/4d/97/5e4d97caa244db321c3cc360059edf52.jpg",
    tagline:
      "The ideal king and seventh avatar of Vishnu, embodiment of virtue",
    bio: "Rama is the seventh avatar of the God Vishnu, born to King Dasharatha of Ayodhya. He is the epitome of Dharma (righteousness) and is revered for his unwavering adherence to duty, even during his fourteen years of exile. His story, chronicled in the Ramayana, is a guide to moral and ethical living.",
    powers: [
      "Divine strength and endurance",
      "Mastery of archery",
      "Ability to invoke celestial weapons",
    ],
    abilities: [
      "Unwavering adherence to Dharma",
      "Exceptional leadership",
      "Incredible valor",
    ],
    relationships: [
      { name: "Sita", role: "Devoted wife" },
      { name: "Lakshmana", role: "Loyal Brother" },
      { name: "Hanuman", role: "Ultimate devotee" },
    ],
    keyEvents: [
      {
        name: "Breaking Shiva's Bow",
        desc: "Proved his strength and won Sita's hand in marriage",
      },
      {
        name: "Fourteen Year Exile",
        desc: "Exiled due to Kaikeyi's boon, upholding his father's word",
      },
      { name: "Battle of Lanka", desc: "Defeated Ravana to rescue Sita" },
    ],
    narrationLink: "https://gemini.google.com/share/7eccb0cdd08e", // <--- UNIQUE LINK
  },
  sita: {
    name: "Sita",
    epic: "Ramayana",
    imageSrc:
      "https://i.pinimg.com/1200x/2f/8c/02/2f8c021f764a8623eea3f27f5e219875.jpg",
    tagline: "Princess and devoted wife, symbol of sacrifice and virtue",
    bio: "Sita is the central female figure of the Ramayana and the consort of Lord Rama. She is the incarnation of Goddess Lakshmi. Known for her unwavering devotion, courage, and purity, she endured captivity in Lanka by the demon king Ravana, forever setting the standard for spousal loyalty and sacrifice.",
    powers: ["Divine purity (Agni Pariksha)", "Inner strength and resilience"],
    abilities: ["Unshakable devotion (Patrivrata)", "Patience and forbearance"],
    relationships: [
      { name: "Rama", role: "Husband and God" },
      { name: "Janaka", role: "Foster Father" },
      { name: "Lakshmana", role: "Protector during exile" },
    ],
    keyEvents: [
      { name: "Swayamvara", desc: "Found by King Janaka, later married Rama" },
      {
        name: "Abduction by Ravana",
        desc: "Kidnapped and held in Ashok Vatika",
      },
      {
        name: "Return to Ayodhya",
        desc: "Returned after Rama's victory, but faced moral challenge",
      },
    ],
    narrationLink: "https://gemini.google.com/share/1c527599e666", // <--- UNIQUE LINK
  },
  duryodhana: {
    name: "Duryodhana",
    epic: "Mahabharata",
    imageSrc:
      "https://i.pinimg.com/1200x/f0/ba/b6/f0bab6b86f4a22ca7012a8b33093118d.jpg",
    tagline:
      "The antagonist driven by jealousy and ambition, King of Hastinapura",
    bio: "Duryodhana was the eldest of the hundred Kaurava brothers and the primary antagonist of the Mahabharata. His jealousy of the Pandavas and his relentless desire for the throne led to the devastating Kurukshetra War. While often cruel, he was known for his fierce loyalty to his friend Karna.",
    powers: ["Immense physical strength", "Mastery of the mace (Gada)"],
    abilities: [
      "Unwavering resolve (albeit negative)",
      "Leadership of the Kaurava army",
    ],
    relationships: [
      { name: "Karna", role: "Unconditional friend" },
      { name: "Dhritarashtra", role: "Blindly supportive father" },
      { name: "Dushasana", role: "Loyal younger brother" },
    ],
    keyEvents: [
      {
        name: "The Wax House Plot",
        desc: "Attempted to assassinate the Pandavas",
      },
      {
        name: "The Dice Game",
        desc: "Won the kingdom and humiliated Draupadi",
      },
      {
        name: "Duel with Bhima",
        desc: "Defeated by Bhima in the final mace duel",
      },
    ],
    narrationLink: "https://gemini.google.com/share/d1f0a6fc1b09", // <--- UNIQUE LINK
  },
  draupadi: {
    name: "Draupadi",
    epic: "Mahabharata",
    imageSrc:
      "https://i.pinimg.com/736x/1d/4b/f2/1d4bf25f16d62ebfc91263c7402a4dfe.jpg",
    tagline:
      "Princess who catalyzed the great Kurukshetra War, wife of the Pandavas",
    bio: "Draupadi, or Panchali, was the daughter of King Drupada and the common wife of the five Pandava brothers. Her public humiliation by the Kauravas during the dice game served as the final spark that ignited the Kurukshetra War. She is a figure of fiery spirit, justice, and resilience.",
    powers: ["Was born from a sacrificial fire (Yajna)"],
    abilities: [
      "Exceptional beauty and presence",
      "Unbending sense of justice",
    ],
    relationships: [
      { name: "Kunti", role: "Mother-in-law" },
      { name: "Krishna", role: "Spiritual Brother/Protector" },
      { name: "Arjuna", role: "Husband (won her hand)" },
    ],
    keyEvents: [
      {
        name: "Birth from Fire",
        desc: "Emerged from the sacrificial fire with Dhrishtadyumna",
      },
      {
        name: "Vastraharan",
        desc: "Publicly disrobed by Dushasana (protected by Krishna)",
      },
      { name: "Coronation", desc: "Served as Empress of Indraprastha" },
    ],
    narrationLink: "https://gemini.google.com/share/54ab0b1297d4", // <--- UNIQUE LINK
  },

  // --- NEW CHARACTER 7: KARNA ---
  karna: {
    name: "Karna",
    epic: "Mahabharata",
    imageSrc:
      "https://i.pinimg.com/1200x/e2/ec/7e/e2ec7e5e1cae9777d7e2d552f09ccee3.jpg",
    tagline:
      "The tragic hero, son of Surya and unparalleled donor, bound by fate",
    bio: "Karna was the son of the Sun God Surya and Kunti, but was raised by a charioteer. His life was defined by misfortune, injustice, and extreme generosity. Despite being the Pandavas' elder brother, his loyalty to Duryodhana led him to fight against his kin in the Kurukshetra War, where he was revered as one of the greatest warriors.",
    powers: [
      "Born with Kavacha (armor) and Kundala (earrings)",
      "Mastery of celestial weapons",
    ],
    abilities: [
      "Unparalleled archer and warrior",
      "Extreme generosity (Daanveer)",
    ],
    relationships: [
      { name: "Duryodhana", role: "Lifelong friend and patron" },
      { name: "Kunti", role: "Biological Mother" },
      { name: "Shalya", role: "Charioteer (reluctant)" },
    ],
    keyEvents: [
      {
        name: "Disowning by Kunti",
        desc: "Was floated down the river as a baby",
      },
      {
        name: "Sacrifice of Armor",
        desc: "Gave away his celestial armor and earrings to Indra",
      },
      {
        name: "Death in Kurukshetra",
        desc: "Fell due to multiple curses and deceitful actions",
      },
    ],
    narrationLink: "https://gemini.google.com/share/6174f1aadd9c", // <--- UNIQUE LINK
  },

  // --- NEW CHARACTER 8: BHISHMA ---
  bhishma: {
    name: "Bhishma",
    epic: "Mahabharata",
    imageSrc:
      "https://i.pinimg.com/1200x/10/77/35/107735324c250557c46fbb6e94034243.jpg",
    tagline:
      "The Grandfather, bound by a terrible vow of celibacy and loyalty to the throne",
    bio: "Bhishma, originally Devavrata, was the son of King Shantanu and the river goddess Ganga. He took a terrible vow (Bhishma Pratigya) of lifelong celibacy and service to the throne of Hastinapura, which gave him the boon of choosing the time of his own death (Ichcha Mrityu). This vow forced him to fight for the morally compromised Kauravas.",
    powers: [
      "Ichcha Mrityu (control over death)",
      "Unmatched knowledge and wisdom",
    ],
    abilities: [
      "Invincible warrior and commander",
      "Adherence to self-imposed vows",
    ],
    relationships: [
      { name: "Ganga", role: "Divine Mother" },
      { name: "Shantanu", role: "Father" },
      { name: "Dhritarashtra", role: "Grand-nephew and King" },
    ],
    keyEvents: [
      {
        name: "The Terrible Vow",
        desc: "Renounced kingship and marriage for his father's happiness",
      },
      {
        name: "Protection of Hastinapura",
        desc: "Served as the guardian and regent for generations",
      },
      {
        name: "Lying on the Bed of Arrows",
        desc: "Fell in battle, choosing the auspicious time for his death",
      },
    ],
    narrationLink: "https://gemini.google.com/share/c834094ae2dc", // <--- UNIQUE LINK
  },

  // --- NEW CHARACTER 9: HANUMAN ---
  hanuman: {
    name: "Hanuman",
    epic: "Ramayana",
    imageSrc:
      "https://i.pinimg.com/1200x/22/d5/4e/22d54ef8a225fe9414857c0ccb942f06.jpg",
    tagline:
      "The ultimate devotee and son of the Wind God, known for immense strength and loyalty",
    bio: "Hanuman is a Vanara (forest dweller/monkey) companion of Rama and is one of the central figures of the Ramayana. He is the son of Vayu (the Wind God). He is celebrated for his profound devotion, incredible physical strength, aerial travel, and ability to change size. His loyalty and selfless service to Rama are legendary.",
    powers: [
      "Aṣṭa Siddhi (eight supernatural powers)",
      "Immense strength and speed",
    ],
    abilities: [
      "Shape-shifting",
      "Flight",
      "Mountain-carrying (Sanjivani Parvat)",
    ],
    relationships: [
      { name: "Rama", role: "God and Master" },
      { name: "Vayu", role: "Spiritual Father" },
      { name: "Sugriva", role: "King and Friend" },
    ],
    keyEvents: [
      {
        name: "Leap to Lanka",
        desc: "Crossed the ocean in a single bound to find Sita",
      },
      {
        name: "Burning of Lanka",
        desc: "Used his tail to set Ravana's city ablaze",
      },
      {
        name: "Sanjivani Mission",
        desc: "Carried an entire mountain to save Lakshmana's life",
      },
    ],
    narrationLink: "https://narration.example.com/hanuman-power", // <--- UNIQUE LINK
  },
};

export default function CharacterDetails() {
  const { charName } = useParams();
  const character = charactersDetailsData[charName];

  if (!character) {
    return (
      <div className="details-not-found">
        Character profile not found for: {charName}
      </div>
    );
  }
  
  // NOTE: The narration link is now pulled directly from the character object: character.narrationLink
  
  return (
    <div className="character-details-page">
      <Link to="/characters" className="back-btn">
        ← Back to Characters
      </Link>

      {/* --- Header Section --- */}
      <header className="details-header">
        {/* Image Container */}
        <div className="image-container">
          <img
            src={character.imageSrc}
            alt={character.name}
            className="char-image"
          />
        </div>

        <div className="info-box">
          <span className="epic-tag">{character.epic}</span>
          <h1 className="char-name-title">{character.name}</h1>
          <p className="char-tagline">{character.tagline}</p>

          <div className="audio-box">
            <p className="audio-note">🎶 Audio Narration</p>
            {/* --- FIX: Using the UNIQUE character.narrationLink for the href --- */}
            <a
              href={character.narrationLink} // <-- This is now DYNAMIC
              target="_blank" // Opens the link in a new tab
              rel="noopener noreferrer"
              className="play-btn-link" // Keeps the button styling
            >
              ▶ Play Narration
            </a>
            <p className="premium-note">
              Professional narration with immersive sound design available for
              premium members
            </p>
          </div>
        </div>
      </header>

      {/* --- Full Biography Section --- */}
      <section className="bio-section">
        <h2 className="section-title-gold">Full Biography</h2>
        <div className="bio-content-box">
          <p>{character.bio}</p>
        </div>
      </section>

      {/* --- Divine Powers & Abilities Section --- */}
      <section className="powers-section">
        <h2 className="section-title-gold">Divine Powers & Abilities</h2>
        <div className="powers-grid">
          <div className="power-card">
            <h3 className="card-heading">Powers</h3>
            <ul>
              {character.powers.map((p, i) => (
                <li key={i}>⚡ {p}</li>
              ))}
            </ul>
          </div>
          <div className="power-card">
            <h3 className="card-heading">Abilities</h3>
            <ul>
              {character.abilities.map((a, i) => (
                <li key={i}>🔥 {a}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* --- Relationships & Connections Section --- */}
      <section className="relationships-section">
        <h2 className="section-title-gold">Relationships & Connections</h2>
        <div className="relationships-grid">
          {character.relationships.map((rel, i) => (
            <div key={i} className="relationship-card">
              <h3 className="rel-name">{rel.name}</h3>
              <p className="rel-role">{rel.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- Key Events & Moments Section --- */}
      <section className="events-section">
        <h2 className="section-title-gold">Key Events & Moments</h2>
        <div className="events-list">
          {character.keyEvents.map((event, i) => (
            <div key={i} className="event-card">
              <h3 className="event-name">{event.name}</h3>
              <p className="event-desc">{event.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}