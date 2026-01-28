// Quiz Questions Database
const quizQuestions = [
    {
        question: "What does BATNA stand for?",
        options: [
            "Best Alternative To a Negotiated Agreement",
            "Basic Approach To Negotiation Analysis",
            "Bargaining And Trading Negotiation Approach",
            "Best Available Trade Negotiation Asset"
        ],
        correct: 0,
        explanation: "BATNA stands for Best Alternative To a Negotiated Agreement. It represents your fallback option if negotiations fail and helps determine your negotiating power."
    },
    {
        question: "What is ZOPA in negotiation?",
        options: [
            "Zone of Primary Agreement",
            "Zero-sum Optimal Pricing Approach",
            "Zone of Possible Agreement",
            "Zero-based Outcome Planning Analysis"
        ],
        correct: 2,
        explanation: "ZOPA is the Zone of Possible Agreement - the range where both parties' acceptable terms overlap. If there's no ZOPA, a deal cannot be reached."
    },
    {
        question: "Which negotiation strategy focuses on expanding value so both parties can gain?",
        options: [
            "Distributive negotiation",
            "Competitive bargaining",
            "Zero-sum approach",
            "Integrative (Win-Win) negotiation"
        ],
        correct: 3,
        explanation: "Integrative or Win-Win negotiation focuses on expanding the pie so both parties can gain value, rather than fighting over a fixed amount."
    },
    {
        question: "What is the purpose of 'anchoring' in negotiation?",
        options: [
            "To secure the location of the meeting",
            "To set a reference point that influences the final outcome",
            "To tie down the other party to their initial position",
            "To stabilize your emotional state"
        ],
        correct: 1,
        explanation: "Anchoring involves making the first offer to set a reference point. Research shows the final outcome often correlates strongly with the opening anchor."
    },
    {
        question: "In principled negotiation, what should you focus on instead of positions?",
        options: [
            "Personalities",
            "Power dynamics",
            "Interests",
            "Past agreements"
        ],
        correct: 2,
        explanation: "Principled negotiation, from the Harvard Negotiation Project, teaches us to focus on underlying interests rather than stated positions. This opens up more creative solutions."
    },
    {
        question: "What is 'logrolling' in negotiation?",
        options: [
            "Recording all negotiations in a log",
            "Trading concessions on low-priority issues for gains on high-priority ones",
            "Rolling back previous agreements",
            "A manipulative tactic to confuse the other party"
        ],
        correct: 1,
        explanation: "Logrolling is trading concessions on issues you value less for gains on issues you value more. This allows both parties to 'win' on their priorities."
    },
    {
        question: "What is a 'reservation price' in negotiation?",
        options: [
            "The price you reserve for special customers",
            "Your opening offer",
            "The absolute minimum/maximum you're willing to accept",
            "The industry standard price"
        ],
        correct: 2,
        explanation: "Your reservation price is the point beyond which you'd be better off with your BATNA. It's your walk-away point that you should keep confidential."
    },
    {
        question: "How should you counter the 'Good Cop/Bad Cop' tactic?",
        options: [
            "Play your own good cop/bad cop",
            "Walk away immediately",
            "Negotiate only with decision-makers",
            "Agree with the good cop quickly"
        ],
        correct: 2,
        explanation: "The best counter to Good Cop/Bad Cop is to recognize the tactic and insist on negotiating only with actual decision-makers, not letting the dynamic manipulate you."
    },
    {
        question: "What is the benefit of 'strategic silence' after making an offer?",
        options: [
            "It shows you're a strong silent type",
            "It creates pressure and often leads to concessions from the other party",
            "It saves your voice for important points",
            "It indicates the negotiation is over"
        ],
        correct: 1,
        explanation: "Strategic silence creates psychological pressure. People are uncomfortable with silence and often fill it by making concessions or revealing valuable information."
    },
    {
        question: "Which of these is NOT one of the five stages of negotiation?",
        options: [
            "Preparation",
            "Intimidation",
            "Exploration",
            "Closing"
        ],
        correct: 1,
        explanation: "The five stages are: Preparation, Opening, Exploration, Bargaining, and Closing. Intimidation is not a legitimate negotiation stage and is counterproductive to reaching good agreements."
    },
    {
        question: "What is 'framing' in negotiation?",
        options: [
            "Putting agreements in picture frames",
            "Presenting proposals in terms of gains rather than losses",
            "Setting up the physical negotiation space",
            "Creating legal frameworks for agreements"
        ],
        correct: 1,
        explanation: "Framing is how you present information. Presenting options as gains ('save $5,000') rather than losses ('pay $15,000') is more persuasive due to loss aversion psychology."
    },
    {
        question: "What does 'nibbling' refer to in negotiation tactics?",
        options: [
            "Taking small bites during lunch negotiations",
            "Asking for small extras after an agreement is reached",
            "Breaking down large requests into smaller ones upfront",
            "Slowly revealing information throughout negotiation"
        ],
        correct: 1,
        explanation: "Nibbling is asking for small additional concessions after the main agreement is reached. Counter it by bundling all terms together and treating the deal as complete."
    },
    {
        question: "When should you reveal your BATNA?",
        options: [
            "Always at the start to show strength",
            "Never reveal it",
            "Only if it's strong and you're being underestimated",
            "Only after the deal is closed"
        ],
        correct: 2,
        explanation: "Reveal your BATNA only if it's strong and you're being underestimated. A weak BATNA should be kept confidential, while a strong one can increase your leverage."
    },
    {
        question: "What is the 'flinch' technique used for?",
        options: [
            "Showing physical discomfort to end negotiations early",
            "Reacting visibly to unreasonable offers to signal they're unacceptable",
            "Pretending to be surprised by good offers",
            "A form of body language to build rapport"
        ],
        correct: 1,
        explanation: "The flinch is a visible (but not theatrical) reaction to unreasonable offers. It signals that their position is far from acceptable and often prompts them to reconsider."
    },
    {
        question: "According to principled negotiation, what should you use to evaluate proposals?",
        options: [
            "Your gut feeling",
            "The other party's reputation",
            "Objective criteria",
            "Industry gossip"
        ],
        correct: 2,
        explanation: "Principled negotiation recommends using objective criteria - market value, precedent, expert opinion, or legal standards - to evaluate proposals fairly and reduce conflict."
    }
];

// Quiz State
let currentQuestion = 0;
let score = 0;
let selectedQuestions = [];
let answered = false;

// DOM Elements
const startQuizBtn = document.getElementById('start-quiz');
const quizIntro = document.getElementById('quiz-intro');
const quizContent = document.getElementById('quiz-content');
const quizResults = document.getElementById('quiz-results');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
const feedback = document.getElementById('feedback');
const feedbackContent = document.getElementById('feedback-content');
const nextBtn = document.getElementById('next-btn');
const scoreText = document.getElementById('score-text');
const resultsMessage = document.getElementById('results-message');
const resultsDetail = document.getElementById('results-detail');
const retryQuizBtn = document.getElementById('retry-quiz');
const reviewMaterialBtn = document.getElementById('review-material');

// Navigation highlight on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Shuffle array helper
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Initialize Quiz
function initQuiz() {
    currentQuestion = 0;
    score = 0;
    answered = false;

    // Select 10 random questions
    selectedQuestions = shuffleArray(quizQuestions).slice(0, 10);

    quizIntro.classList.add('hidden');
    quizResults.classList.add('hidden');
    quizContent.classList.remove('hidden');

    showQuestion();
}

// Show Question
function showQuestion() {
    answered = false;
    feedback.classList.add('hidden');

    const question = selectedQuestions[currentQuestion];
    questionText.textContent = question.question;

    // Update progress
    progressFill.style.width = `${((currentQuestion) / selectedQuestions.length) * 100}%`;
    progressText.textContent = `Question ${currentQuestion + 1} of ${selectedQuestions.length}`;

    // Create option buttons
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(button);
    });
}

// Select Option
function selectOption(index) {
    if (answered) return;
    answered = true;

    const question = selectedQuestions[currentQuestion];
    const buttons = optionsContainer.querySelectorAll('.option-btn');

    buttons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === question.correct) {
            btn.classList.add('correct');
        } else if (i === index) {
            btn.classList.add('incorrect');
        }
    });

    // Update score and show feedback
    if (index === question.correct) {
        score++;
        feedbackContent.className = 'correct';
        feedbackContent.innerHTML = `<strong>Correct!</strong><br>${question.explanation}`;
    } else {
        feedbackContent.className = 'incorrect';
        feedbackContent.innerHTML = `<strong>Not quite.</strong><br>${question.explanation}`;
    }

    feedback.classList.remove('hidden');

    // Update button text for last question
    if (currentQuestion === selectedQuestions.length - 1) {
        nextBtn.textContent = 'See Results';
    } else {
        nextBtn.textContent = 'Next Question';
    }
}

// Next Question
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion >= selectedQuestions.length) {
        showResults();
    } else {
        showQuestion();
    }
}

// Show Results
function showResults() {
    quizContent.classList.add('hidden');
    quizResults.classList.remove('hidden');

    const percentage = Math.round((score / selectedQuestions.length) * 100);
    scoreText.textContent = `${percentage}%`;

    if (percentage >= 90) {
        resultsMessage.textContent = 'Excellent! You\'re a negotiation expert!';
        resultsDetail.textContent = `You got ${score} out of ${selectedQuestions.length} questions correct. Outstanding mastery of negotiation concepts!`;
    } else if (percentage >= 70) {
        resultsMessage.textContent = 'Great job! You have solid negotiation knowledge.';
        resultsDetail.textContent = `You got ${score} out of ${selectedQuestions.length} questions correct. A few more reviews and you'll be an expert!`;
    } else if (percentage >= 50) {
        resultsMessage.textContent = 'Good start! Keep learning.';
        resultsDetail.textContent = `You got ${score} out of ${selectedQuestions.length} questions correct. Review the material and try again!`;
    } else {
        resultsMessage.textContent = 'Time to hit the books!';
        resultsDetail.textContent = `You got ${score} out of ${selectedQuestions.length} questions correct. Don't worry - review the sections above and try again.`;
    }
}

// Reset Quiz
function resetQuiz() {
    quizResults.classList.add('hidden');
    quizIntro.classList.remove('hidden');
}

// Event Listeners
startQuizBtn.addEventListener('click', initQuiz);
nextBtn.addEventListener('click', nextQuestion);
retryQuizBtn.addEventListener('click', initQuiz);
reviewMaterialBtn.addEventListener('click', () => {
    resetQuiz();
    document.getElementById('fundamentals').scrollIntoView({ behavior: 'smooth' });
});

// Smooth scroll for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
    });
});
