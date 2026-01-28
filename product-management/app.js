// Tab Navigation
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');

        // Remove active class from all buttons and contents
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));

        // Add active class to clicked button and corresponding content
        button.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
    });
});

// Quiz Data
const questions = [
    {
        question: "Which approach emphasizes iterative development in short cycles called sprints?",
        options: ["Waterfall", "Agile", "Design Thinking", "OKRs"],
        correct: 1
    },
    {
        question: "What does MVP stand for in Lean Product Management?",
        options: ["Most Valuable Player", "Minimum Viable Product", "Maximum Value Proposition", "Managed Value Process"],
        correct: 1
    },
    {
        question: "Which methodology follows a sequential, linear approach where each phase must be completed before the next begins?",
        options: ["Agile", "Lean", "Waterfall", "Scrum"],
        correct: 2
    },
    {
        question: "What is the first phase of Design Thinking?",
        options: ["Define", "Ideate", "Empathize", "Prototype"],
        correct: 2
    },
    {
        question: "In OKRs, what does 'KR' stand for?",
        options: ["Key Resources", "Key Results", "Knowledge Requirements", "Key Revisions"],
        correct: 1
    },
    {
        question: "Which Lean principle focuses on rapid iteration through testing and learning?",
        options: ["Eliminate Waste", "Build-Measure-Learn", "Pivot or Persevere", "Validated Learning"],
        correct: 1
    },
    {
        question: "What is a common Agile framework that uses a visual workflow management approach?",
        options: ["Scrum", "Kanban", "XP", "Waterfall"],
        correct: 1
    },
    {
        question: "Which approach is best suited for projects with well-defined requirements and regulatory constraints?",
        options: ["Agile", "Waterfall", "Lean", "Design Thinking"],
        correct: 1
    },
    {
        question: "How many phases are there in the Design Thinking process?",
        options: ["Three", "Four", "Five", "Six"],
        correct: 2
    },
    {
        question: "Which methodology emphasizes maximizing customer value while minimizing waste?",
        options: ["Waterfall", "OKRs", "Lean", "Scrum"],
        correct: 2
    }
];

// Quiz State
let currentQuestion = 0;
let score = 0;
let userAnswers = [];

// Quiz Elements
const quizStart = document.getElementById('quiz-start');
const quizQuestions = document.getElementById('quiz-questions');
const quizResults = document.getElementById('quiz-results');
const startQuizBtn = document.getElementById('start-quiz-btn');
const questionContainer = document.getElementById('question-container');
const nextBtn = document.getElementById('next-btn');
const retakeBtn = document.getElementById('retake-btn');
const questionNumber = document.getElementById('question-number');
const progressFill = document.getElementById('progress-fill');

// Start Quiz
startQuizBtn.addEventListener('click', startQuiz);
retakeBtn.addEventListener('click', resetQuiz);
nextBtn.addEventListener('click', nextQuestion);

function startQuiz() {
    quizStart.style.display = 'none';
    quizQuestions.style.display = 'block';
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    showQuestion();
}

function showQuestion() {
    const question = questions[currentQuestion];

    // Update progress
    questionNumber.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
    progressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;

    // Build question HTML
    questionContainer.innerHTML = `
        <div class="question-text">${question.question}</div>
        <div class="answer-options">
            ${question.options.map((option, index) => `
                <button class="answer-btn" data-index="${index}">
                    ${option}
                </button>
            `).join('')}
        </div>
    `;

    // Add event listeners to answer buttons
    const answerBtns = questionContainer.querySelectorAll('.answer-btn');
    answerBtns.forEach(btn => {
        btn.addEventListener('click', () => selectAnswer(btn, answerBtns));
    });

    nextBtn.style.display = 'none';
}

function selectAnswer(selectedBtn, allBtns) {
    const answerIndex = parseInt(selectedBtn.getAttribute('data-index'));
    const question = questions[currentQuestion];

    // Disable all buttons
    allBtns.forEach(btn => btn.disabled = true);

    // Check if answer is correct
    if (answerIndex === question.correct) {
        selectedBtn.classList.add('correct');
        score++;
        userAnswers.push(true);
    } else {
        selectedBtn.classList.add('incorrect');
        allBtns[question.correct].classList.add('correct');
        userAnswers.push(false);
    }

    // Show next button
    nextBtn.style.display = 'inline-block';
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizQuestions.style.display = 'none';
    quizResults.style.display = 'block';

    const percentage = Math.round((score / questions.length) * 100);

    document.getElementById('score-percentage').textContent = `${percentage}%`;
    document.getElementById('correct-answers').textContent = score;
    document.getElementById('total-questions').textContent = questions.length;

    // Get feedback message
    const scoreMessage = document.getElementById('score-message');
    if (percentage >= 90) {
        scoreMessage.innerHTML = `<strong>Outstanding!</strong> You have an excellent understanding of product management approaches. You're ready to apply these methodologies in real-world scenarios!`;
        scoreMessage.style.borderLeft = '4px solid var(--success-color)';
    } else if (percentage >= 70) {
        scoreMessage.innerHTML = `<strong>Great job!</strong> You have a solid grasp of different product management methodologies. Review the areas you missed to strengthen your knowledge further.`;
        scoreMessage.style.borderLeft = '4px solid var(--primary-color)';
    } else if (percentage >= 50) {
        scoreMessage.innerHTML = `<strong>Good effort!</strong> You understand the basics, but there's room for improvement. Review the content and try again to master these concepts.`;
        scoreMessage.style.borderLeft = '4px solid var(--warning-color)';
    } else {
        scoreMessage.innerHTML = `<strong>Keep learning!</strong> Take some time to review the different product management approaches. Each methodology has unique strengths and use cases worth understanding.`;
        scoreMessage.style.borderLeft = '4px solid var(--danger-color)';
    }
}

function resetQuiz() {
    quizResults.style.display = 'none';
    quizStart.style.display = 'block';
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
}

// Smooth scrolling to top when changing tabs
tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
