// src/components/QuizPage.jsx

import React from 'react';
import { useParams, Link } from 'react-router-dom';
import '../styles/QuizPage.css'; 

// --- EXPANDED MOCK DATA FOR ALL QUIZZES (10 QUESTIONS EACH) ---
const quizDataMock = {
    'mahabharata-basics': {
        name: "Mahabharata Basics",
        difficulty: "Beginner",
        questions: [
            { id: 1, text: "How many Pandava brothers are there?", options: ["3", "5", "7", "10"], correct: "5", explanation: "The five Pandava brothers are Yudhisthira, Bhima, Arjuna, Nakula, and Sahadeva." },
            { id: 2, text: "Who was the charioteer of Arjuna?", options: ["Bhishma", "Krishna", "Karna", "Drona"], correct: "Krishna", explanation: "Lord Krishna was Arjuna's guide and charioteer." },
            { id: 3, text: "What is the name of Arjuna's bow?", options: ["Vijaya", "Pashupatastra", "Gandiva", "Agneyastra"], correct: "Gandiva", explanation: "Gandiva was the celestial bow of Arjuna." },
            { id: 4, text: "Who was the mother of the Pandavas?", options: ["Gandhari", "Kunti", "Satyavati", "Draupadi"], correct: "Kunti", explanation: "Kunti was the mother of three of the five Pandavas (Yudhisthira, Bhima, Arjuna) and Karna." },
            { id: 5, text: "Which celestial river goddess was the mother of Bhishma?", options: ["Ganga", "Yamuna", "Saraswati", "Narmada"], correct: "Ganga", explanation: "Devavrata (Bhishma) was the son of Shantanu and the Goddess Ganga." },
            { id: 6, text: "The Kurukshetra War lasted for how many days?", options: ["12", "18", "24", "30"], correct: "18", explanation: "The epic war lasted for eighteen days." },
            { id: 7, text: "Draupadi was the daughter of which king?", options: ["Dhritarashtra", "Pandu", "Drupada", "Shalya"], correct: "Drupada", explanation: "Drupada was the King of Panchala." },
            { id: 8, text: "The discourse between Krishna and Arjuna before the war is known as?", options: ["Ramcharitmanas", "Upanishads", "Bhagavad Gita", "Vedas"], correct: "Bhagavad Gita", explanation: "The Bhagavad Gita is the core philosophical teaching of the Mahabharata." },
            { id: 9, text: "Who wrote the Mahabharata?", options: ["Valmiki", "Vyasa", "Tulsidas", "Kalidasa"], correct: "Vyasa", explanation: "The sage Vyasa dictated the epic to Ganesha." },
            { id: 10, text: "What did Ekalavya give to Dronacharya as Guru Dakshina (fee)?", options: ["His wealth", "His kingdom", "His right thumb", "His bow"], correct: "His right thumb", explanation: "This act ensured Ekalavya could not rival Arjuna." },
        ]
    },
    'ramayana-journey': {
        name: "Ramayana Journey",
        difficulty: "Beginner",
        questions: [
            { id: 1, text: "How many cantos (Kandas) are in the Ramayana?", options: ["5", "7", "9", "11"], correct: "7", explanation: "The Ramayana is traditionally divided into seven Kandas (books)." },
            { id: 2, text: "What is the capital of Rama's kingdom?", options: ["Lanka", "Kishkindha", "Ayodhya", "Mithila"], correct: "Ayodhya", explanation: "Rama was the prince of Ayodhya." },
            { id: 3, text: "Who abducted Sita?", options: ["Kumbhakarna", "Indrajit", "Ravana", "Maricha"], correct: "Ravana", explanation: "Ravana was the king of Lanka and abducted Sita." },
            { id: 4, text: "Who gave the ring to Sita in Ashok Vatika?", options: ["Sugriva", "Lakshmana", "Hanuman", "Jatayu"], correct: "Hanuman", explanation: "Hanuman delivered Rama's ring to Sita as a sign of recognition." },
            { id: 5, text: "Who built the bridge (Setu) to Lanka?", options: ["Hanuman", "Vishwakarma", "Nala and Nila", "Jambavan"], correct: "Nala and Nila", explanation: "The divine architects among the Vanara army." },
            { id: 6, text: "What was the name of Rama's father?", options: ["Janaka", "Dasharatha", "Shantanu", "Valmiki"], correct: "Dasharatha", explanation: "Dasharatha was the King of Ayodhya." },
            { id: 7, text: "Who was Lakshmana's mother?", options: ["Kausalya", "Sumitra", "Kaikeyi", "Mandavi"], correct: "Sumitra", explanation: "Sumitra was the second wife of King Dasharatha." },
            { id: 8, text: "How long did Rama's exile last?", options: ["7 years", "10 years", "14 years", "18 years"], correct: "14 years", explanation: "Rama was exiled for fourteen years." },
            { id: 9, text: "Which sage protected Rama and Lakshmana during their youth?", options: ["Vashistha", "Vishwamitra", "Agastya", "Bharadvaja"], correct: "Vishwamitra", explanation: "Vishwamitra took the young princes to protect his yagna." },
            { id: 10, text: "What was the name of Ravana's Vimana (flying chariot)?", options: ["Pushpaka", "Garuda", "Vayu", "Megha"], correct: "Pushpaka", explanation: "The Pushpaka Vimana was originally owned by Kubera." },
        ]
    },
    'character-relationships': {
        name: "Character Relationships",
        difficulty: "Intermediate",
        questions: [
            { id: 1, text: "Who was the wife of Krishna?", options: ["Sita", "Radha", "Rukmini", "Draupadi"], correct: "Rukmini", explanation: "Rukmini is considered the principal queen of Krishna." },
            { id: 2, text: "Karna was the son of which God?", options: ["Indra", "Surya", "Vayu", "Yama"], correct: "Surya", explanation: "Karna was the son of Surya (the Sun God) and Kunti." },
            { id: 3, text: "Who were the twin Pandava brothers?", options: ["Yudhisthira & Bhima", "Arjuna & Sahadeva", "Nakula & Sahadeva", "Arjuna & Bhima"], correct: "Nakula & Sahadeva", explanation: "They were the sons of Madri." },
            { id: 4, text: "Ghatotkacha was the son of which Pandava?", options: ["Arjuna", "Bhima", "Yudhisthira", "Nakula"], correct: "Bhima", explanation: "Ghatotkacha was the son of Bhima and Hidimbi." },
            { id: 5, text: "Indrajit was the son of whom?", options: ["Kumbhakarna", "Ravana", "Vibhishana", "Maricha"], correct: "Ravana", explanation: "Indrajit, conqueror of Indra, was Ravana's son." },
            { id: 6, text: "Vibhishana, Ravana, and Kumbhakarna were brothers. Who was their father?", options: ["Vishrava", "Pulastya", "Kubera", "Shukra"], correct: "Vishrava", explanation: "They were the sons of the sage Vishrava." },
            { id: 7, text: "Subhadra, the wife of Arjuna, was the sister of whom?", options: ["Yudhisthira", "Duryodhana", "Krishna", "Bhishma"], correct: "Krishna", explanation: "Subhadra was the sister of Krishna and Balarama." },
            { id: 8, text: "Who was the spiritual guru/preceptor (Acharya) of the Pandavas and Kauravas?", options: ["Kripa", "Bhishma", "Drona", "Shakuni"], correct: "Drona", explanation: "Dronacharya taught martial arts to both sets of cousins." },
            { id: 9, text: "Who was the father of Sita?", options: ["Dasharatha", "Janaka", "Vishwamitra", "Agastya"], correct: "Janaka", explanation: "King Janaka was the foster father of Sita." },
            { id: 10, text: "Lord Shiva is the husband of which Goddess?", options: ["Lakshmi", "Saraswati", "Parvati", "Durga"], correct: "Parvati", explanation: "Parvati is Shiva's consort." },
        ]
    },
    'divine-weapons-powers': {
        name: "Divine Weapons & Powers",
        difficulty: "Advanced",
        questions: [
            { id: 1, text: "Which weapon did Arjuna obtain from Lord Shiva?", options: ["Brahmastra", "Vajra", "Pashupatastra", "Narayana Astra"], correct: "Pashupatastra", explanation: "Arjuna performed severe penance to obtain the deadly Pashupatastra." },
            { id: 2, text: "The Sudarshana Chakra is the principal weapon of which deity?", options: ["Indra", "Vishnu", "Agni", "Surya"], correct: "Vishnu", explanation: "The Sudarshana Chakra is a spinning, disk-like weapon used by Lord Vishnu/Krishna." },
            { id: 3, text: "What power did Hanuman possess that allowed him to fly?", options: ["Siddhi", "Anima", "Garima", "Laghima"], correct: "Laghima", explanation: "Laghima is the power to become incredibly light." },
            { id: 4, text: "The weapon used by Indra that caused the oceans to part was?", options: ["Pinaka", "Vajra", "Kaumodaki", "Trishula"], correct: "Vajra", explanation: "The Vajra (Thunderbolt) is Indra's celestial weapon." },
            { id: 5, text: "What is the name of Lord Shiva's trident?", options: ["Chakra", "Trishula", "Gada", "Khadga"], correct: "Trishula", explanation: "The Trishula is the three-pronged spear of Shiva." },
            { id: 6, text: "Who was invulnerable due to his Kavacha (armor) and Kundala (earrings)?", options: ["Arjuna", "Bhishma", "Duryodhana", "Karna"], correct: "Karna", explanation: "His divine Kavacha and Kundala were given by his father, the Sun God." },
            { id: 7, text: "Which of the following is NOT an Astra (missile) named after a deity?", options: ["Brahmastra", "Agneyastra", "Varunastra", "Pashupatastra"], correct: "Pashupatastra", explanation: "While all are divine, the others are commonly categorized by the deity/element they invoke." },
            { id: 8, text: "The Gada (mace) is the primary weapon of which God?", options: ["Indra", "Agni", "Vayu", "Hanuman"], correct: "Hanuman", explanation: "Hanuman carries the Gada, as does Bhima." },
            { id: 9, text: "Which power allowed Indrajit to become invisible?", options: ["Vayu-shakti", "Maya-shakti", "Jala-shakti", "Agni-shakti"], correct: "Maya-shakti", explanation: "Indrajit possessed immense powers of illusion (Maya)." },
            { id: 10, text: "What divine power did Satyaki possess that allowed him to defeat multiple armies?", options: ["Akshaya-shakti", "Yoga-shakti", "Divya-drishti", "Ati-ratha"], correct: "Ati-ratha", explanation: "Satyaki was classified as an Ati-ratha (great chariot warrior)." },
        ]
    },
    'moral-dilemmas': {
        name: "Moral Dilemmas",
        difficulty: "Advanced",
        questions: [
            { id: 1, text: "Which hero was forced to kill his own son, Iravan, to uphold his dharma?", options: ["Arjuna", "Bhishma", "Krishna", "Karna"], correct: "Arjuna", explanation: "This is not widely known, but Iravan, son of Arjuna and Uloopi, sacrificed himself." },
            { id: 2, text: "Which principle did Bhishma break by fighting for the Kauravas, despite knowing their evil?", options: ["Satya (Truth)", "Ahimsa (Non-violence)", "Dharma (Righteous Duty)", "Tapas (Penance)"], correct: "Dharma (Righteous Duty)", explanation: "His vow to protect the throne of Hastinapura conflicted with his duty to righteousness." },
            { id: 3, text: "The killing of which warrior was achieved through a deceptive lie about an elephant's death?", options: ["Drona", "Bhishma", "Karna", "Shalya"], correct: "Drona", explanation: "Yudhisthira's half-truth about Ashwatthama." },
            { id: 4, text: "In the Ramayana, what was Rama's dilemma when he had to banish Sita?", options: ["Political pressure", "Personal jealousy", "War fatigue", "Brother's request"], correct: "Political pressure", explanation: "He did it to uphold Raj Dharma (duty of the king) and satisfy the public." },
            { id: 5, text: "Karna's greatest moral conflict stemmed from his loyalty to Duryodhana vs. his kinship with whom?", options: ["Drona", "Bhishma", "Pandavas", "Kripa"], correct: "Pandavas", explanation: "He had to choose between loyalty and his true brothers." },
            { id: 6, text: "Which character in the Mahabharata committed the greatest moral lapse by accepting a challenge of dice?", options: ["Yudhisthira", "Arjuna", "Bhima", "Duryodhana"], correct: "Yudhisthira", explanation: "He wagered his kingdom, brothers, and wife." },
            { id: 7, text: "When Hanuman met Sita, she refused to ride on his back to escape. Why?", options: ["Fear of flying", "Lack of trust", "Dharma - A woman must not touch a man other than her husband", "Loyalty to Ravana"], correct: "Dharma - A woman must not touch a man other than her husband", explanation: "She wished to preserve her chastity and honor." },
            { id: 8, text: "The killing of Ravana was ethically complex because he was a devotee of whom?", options: ["Brahma", "Vishnu", "Shiva", "Indra"], correct: "Shiva", explanation: "Killing a great devotee carries moral weight." },
            { id: 9, text: "In the Bhagavad Gita, Krishna advises Arjuna to fight, overcoming which emotion?", options: ["Greed", "Lust", "Despair/Sorrow", "Anger"], correct: "Despair/Sorrow", explanation: "Arjuna was overwhelmed by grief at the thought of killing his family." },
            { id: 10, text: "Who took a vow of lifelong celibacy to ensure his father's marriage?", options: ["Dasharatha", "Bhishma", "Drona", "Vidura"], correct: "Bhishma", explanation: "His terrible vow was taken for his father, Shantanu." },
        ]
    },
    'prophecies-destinies': {
        name: "Prophecies & Destinies",
        difficulty: "Advanced",
        questions: [
            { id: 1, text: "Which sage prophesied that the Kauravas would be the ruin of the Kuru clan?", options: ["Drona", "Vyasa", "Vidura", "Kripa"], correct: "Vyasa", explanation: "Vyasa, the author and grandfather, warned Dhritarashtra repeatedly." },
            { id: 2, text: "The curse on the Yadava clan (Krishna's family) that led to their self-destruction was delivered by whom?", options: ["Gandhari", "Kunti", "Duryodhana", "Shalya"], correct: "Gandhari", explanation: "She cursed Krishna because he allowed the war to happen." },
            { id: 3, text: "How did a divine prophecy seal the fate of Ravana's death?", options: ["He was cursed to die by a human", "He was cursed to be killed by his own son", "He was destined to drown", "He was cursed to lose his weapons"], correct: "He was cursed to die by a human", explanation: "Due to a boon, only a human or animal could kill him, not a god." },
            { id: 4, text: "The birth of the Pandavas was destined due to a curse placed on which king?", options: ["Dhritarashtra", "Pandu", "Shantanu", "Janaka"], correct: "Pandu", explanation: "The sage Kindama cursed Pandu, preventing him from having children naturally." },
            { id: 5, text: "Which future incarnation was prophesied to save humanity from Kali Yuga's worst aspects?", options: ["Buddha", "Parashurama", "Kalki", "Balarama"], correct: "Kalki", explanation: "The 10th and final Avatar of Vishnu." },
            { id: 6, text: "What was the destiny of Bhishma as foretold by the Ashta Vasus?", options: ["To become king", "To never be defeated", "To live a long life filled with sorrow", "To die in battle immediately"], correct: "To live a long life filled with sorrow", explanation: "He was cursed for stealing Vashistha's cow." },
            { id: 7, text: "Before the war, who prophesied the death of Drona on the tenth day of battle?", options: ["Bhishma", "Krishna", "Sanjaya", "The gods"], correct: "Krishna", explanation: "Krishna knew the only way Drona could be defeated was through deception." },
            { id: 8, text: "The prophecy that a child born of water would destroy the Rakshasa race referred to whom?", options: ["Rama", "Hanuman", "Lakshmana", "Vibhishana"], correct: "Rama", explanation: "Rama's destiny to end the reign of the Rakshasas." },
            { id: 9, text: "What was the prophecy concerning Karna's knowledge of the Brahmastra?", options: ["He would never be able to use it", "He would forget it when needed most", "He would only use it once", "He would teach it to his brothers"], correct: "He would forget it when needed most", explanation: "Due to a curse from Parashurama." },
            { id: 10, text: "Who was foretold to be the reason for Bhishma's death in battle?", options: ["Arjuna", "Shikhandi", "Dhrishtadyumna", "Yudhisthira"], correct: "Shikhandi", explanation: "Shikhandi was Amba reborn, destined to cause Bhishma's downfall." },
        ]
    },
};

export default function QuizPage() {
    
    // 1. CALL ALL HOOKS UNCONDITIONALLY AT THE TOP
    const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
    const [selectedOption, setSelectedOption] = React.useState(null);
    const [isAnswered, setIsAnswered] = React.useState(false);
    const [score, setScore] = React.useState(0);
    
    // 2. Logic to determine which quiz to display
    const { quizId } = useParams();
    const quiz = quizDataMock[quizId];

    // 3. Early return after hooks are called
    if (!quiz) {
        return <div className="quiz-not-found">Quiz not found for ID: {quizId}</div>;
    }
    
    const currentQuestion = quiz.questions[currentQuestionIndex];
    const isCorrect = selectedOption === currentQuestion.correct;
    
    const handleOptionClick = (option) => {
        if (!isAnswered) {
            setSelectedOption(option);
            setIsAnswered(true);
            if (option === currentQuestion.correct) {
                setScore(s => s + 1);
            }
        }
    };

    const handleNextQuestion = () => {
        if (currentQuestionIndex < quiz.questions.length - 1) {
            // Move to next question
            setCurrentQuestionIndex(prev => prev + 1);
            setSelectedOption(null);
            setIsAnswered(false);
        } else {
            // Quiz finished
            alert(`Quiz Finished! Your final score is ${score}/${quiz.questions.length}`);
            // In a real app, you would use useNavigate here to go back to the list
        }
    }
    
    const progressPercentage = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;
    
    return (
        <div className="quiz-screen-container">
            <Link to="/quizzes" className="back-quizzes-link">
                ← Back to Quizzes
            </Link>
            
            <header className="quiz-screen-header">
                <h2>{quiz.name}</h2>
                <div className="header-meta">
                    <span className="question-count">Question {currentQuestionIndex + 1} of {quiz.questions.length}</span>
                    <span className={`difficulty-tag ${quiz.difficulty.toLowerCase()}`}>{quiz.difficulty}</span>
                </div>
            </header>

            <div className="progress-bar-container">
                <div 
                    className="progress-bar" 
                    style={{ width: `${progressPercentage}%` }}
                ></div>
            </div>

            <div className="question-area">
                <h3 className="question-text">{currentQuestion.text}</h3>
                
                <div className="options-container">
                    {currentQuestion.options.map((option) => (
                        <div 
                            key={option} 
                            className={`option-card 
                                ${isAnswered 
                                    ? (option === currentQuestion.correct ? 'correct' : (selectedOption === option ? 'incorrect' : ''))
                                    : ''
                                } 
                                ${selectedOption === option && !isAnswered ? 'selected-pending' : ''}
                            `}
                            onClick={() => handleOptionClick(option)}
                        >
                            {option}
                            {/* Display the checkmark/star icon as in your screenshot */}
                            {isAnswered && option === currentQuestion.correct && (
                                <span className="answer-icon-right">⭐</span>
                            )}
                            {isAnswered && selectedOption === option && (
                                <span className="answer-icon-right">{isCorrect ? '✅' : '❌'}</span>
                            )}
                        </div>
                    ))}
                </div>

                {/* Feedback Box & Next Button */}
                {isAnswered && (
                    <>
                        <div className={`feedback-box ${isCorrect ? 'correct-feedback' : 'incorrect-feedback'}`}>
                            {isCorrect ? '✅ Correct!' : '❌ Incorrect!'}
                            <p>{currentQuestion.explanation}</p>
                        </div>
                        <button className="next-question-btn" onClick={handleNextQuestion}>
                            {currentQuestionIndex < quiz.questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                        </button>
                    </>
                )}
            </div>

            <footer className="quiz-stats-footer">
                <div className="stat-box">
                    <strong>Current Score</strong>
                    <span>{score}/{quiz.questions.length}</span>
                </div>
                <div className="stat-box">
                    <strong>Accuracy</strong>
                    <span>{quiz.questions.length > 0 ? Math.round((score / (currentQuestionIndex + 1)) * 100) : 0}%</span>
                </div>
            </footer>
        </div>
    );
}