// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.icon');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to 'light'
const currentTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

// Theme toggle event listener
themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

// Update theme icon based on current theme
function updateThemeIcon(theme) {
    if (theme === 'dark') {
        themeIcon.textContent = '☀️';
    } else {
        themeIcon.textContent = '🌙';
    }
}

// Tab Switching Functionality
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// Function to switch tabs
function switchTab(tabName) {
    // Remove active class from all buttons and contents
    tabButtons.forEach(btn => btn.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));

    // Add active class to selected tab
    const selectedButton = document.querySelector(`[data-tab="${tabName}"]`);
    const selectedContent = document.getElementById(`${tabName}Tab`);

    if (selectedButton && selectedContent) {
        selectedButton.classList.add('active');
        selectedContent.classList.add('active');

        // Save tab preference
        localStorage.setItem('activeTab', tabName);

        // Scroll to top of new tab content
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}

// Add click listeners to tab buttons
tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tabName = button.getAttribute('data-tab');
        switchTab(tabName);
    });
});

// Load saved tab preference or default to 'study' - will be initialized in main DOMContentLoaded below

// Quiz Functionality
const quizData = [
    {
        question: "According to Dual-Process Theory, which system is responsible for fast, automatic, intuitive judgments?",
        options: ["System 1", "System 2", "System 3", "Prefrontal System"],
        correct: 0
    },
    {
        question: "In Kohlberg's Moral Development theory, at which stage is discernment based on universal principles and personal ethics?",
        options: ["Pre-conventional", "Conventional", "Post-conventional", "Trans-conventional"],
        correct: 2
    },
    {
        question: "Which component is NOT part of Goleman's Emotional Intelligence Framework?",
        options: ["Self-awareness", "Empathy", "Logical reasoning", "Self-regulation"],
        correct: 2
    },
    {
        question: "What cognitive bias causes us to judge others by character but ourselves by situation?",
        options: ["Confirmation Bias", "Self-serving Bias", "Fundamental Attribution Error", "Anchoring Bias"],
        correct: 2
    },
    {
        question: "In Rogers' Person-Centered Approach, what term describes alignment between values and actions?",
        options: ["Congruence", "Empathy", "Authenticity", "Harmony"],
        correct: 0
    },
    {
        question: "Which mindfulness concept involves approaching situations with a fresh perspective?",
        options: ["Non-reactive observation", "Beginner's mind", "Acceptance", "Present-moment awareness"],
        correct: 1
    },
    {
        question: "According to Psychoanalytic Theory, what Jungian concept refers to unacknowledged aspects we project onto others?",
        options: ["The Ego", "Defense Mechanisms", "Shadow Self", "Archetypes"],
        correct: 2
    },
    {
        question: "In Behavioral Psychology, which type of learning involves modeling discernment from observing others?",
        options: ["Classical Conditioning", "Operant Conditioning", "Observational Learning", "Habit Formation"],
        correct: 2
    },
    {
        question: "Which brain structure is primarily responsible for executive function, impulse control, and planning in decision-making?",
        options: ["Amygdala", "Hippocampus", "Prefrontal Cortex", "Cerebellum"],
        correct: 2
    },
    {
        question: "In Cultural Psychology, what describes recognizing the limits of one's own perspective?",
        options: ["Cultural Schemas", "Power Distance", "Cultural Humility", "Collectivism"],
        correct: 2
    }
];

let currentQuestionIndex = 0;
let userAnswers = [];
let quizCompleted = false;

// DOM Elements
const questionContainer = document.getElementById('questionContainer');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const submitBtn = document.getElementById('submitBtn');
const progressFill = document.getElementById('progressFill');
const currentQuestionSpan = document.getElementById('currentQuestion');
const totalQuestionsSpan = document.getElementById('totalQuestions');
const quizContainer = document.getElementById('quizContainer');
const resultsContainer = document.getElementById('resultsContainer');
const retakeBtn = document.getElementById('retakeBtn');

// Initialize Quiz
function initQuiz() {
    totalQuestionsSpan.textContent = quizData.length;
    userAnswers = new Array(quizData.length).fill(null);
    currentQuestionIndex = 0;
    quizCompleted = false;

    quizContainer.classList.remove('hidden');
    resultsContainer.classList.add('hidden');

    displayQuestion();
}

// Display current question
function displayQuestion() {
    const question = quizData[currentQuestionIndex];

    questionContainer.innerHTML = `
        <div class="question">
            <h3>${question.question}</h3>
            <div class="options">
                ${question.options.map((option, index) => `
                    <div class="option ${userAnswers[currentQuestionIndex] === index ? 'selected' : ''}" data-index="${index}">
                        <input type="radio"
                               id="option${index}"
                               name="question${currentQuestionIndex}"
                               value="${index}"
                               ${userAnswers[currentQuestionIndex] === index ? 'checked' : ''}>
                        <label for="option${index}">${option}</label>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    // Add click listeners to options
    document.querySelectorAll('.option').forEach(option => {
        option.addEventListener('click', () => {
            const index = parseInt(option.dataset.index);
            selectAnswer(index);
        });
    });

    // Update progress
    updateProgress();
    updateButtons();
}

// Select answer
function selectAnswer(index) {
    userAnswers[currentQuestionIndex] = index;
    displayQuestion();
}

// Update progress bar
function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / quizData.length) * 100;
    progressFill.style.width = `${progress}%`;
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
}

// Update button states
function updateButtons() {
    prevBtn.disabled = currentQuestionIndex === 0;

    if (currentQuestionIndex === quizData.length - 1) {
        nextBtn.classList.add('hidden');
        submitBtn.classList.remove('hidden');
    } else {
        nextBtn.classList.remove('hidden');
        submitBtn.classList.add('hidden');
    }
}

// Navigation
prevBtn.addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
    }
});

nextBtn.addEventListener('click', () => {
    if (currentQuestionIndex < quizData.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    }
});

submitBtn.addEventListener('click', () => {
    showResults();
});

retakeBtn.addEventListener('click', () => {
    initQuiz();
});

// Calculate and show results
function showResults() {
    let correctCount = 0;

    quizData.forEach((question, index) => {
        if (userAnswers[index] === question.correct) {
            correctCount++;
        }
    });

    const percentage = Math.round((correctCount / quizData.length) * 100);

    // Show results container
    quizContainer.classList.add('hidden');
    resultsContainer.classList.remove('hidden');

    // Update score display
    document.getElementById('scorePercentage').textContent = `${percentage}%`;
    document.getElementById('scoreCount').textContent = correctCount;
    document.getElementById('scoretotal').textContent = quizData.length;

    // Show personalized message
    const scoreMessage = document.getElementById('scoreMessage');
    if (percentage === 100) {
        scoreMessage.textContent = "Perfect score! You have an excellent understanding of discernment across psychological theories. Your wisdom shines through!";
    } else if (percentage >= 80) {
        scoreMessage.textContent = "Great job! You have a strong grasp of discernment principles. Keep cultivating your understanding.";
    } else if (percentage >= 60) {
        scoreMessage.textContent = "Good effort! You understand the basics well. Review the theories to deepen your knowledge.";
    } else {
        scoreMessage.textContent = "Keep learning! Discernment is a skill that develops with study and practice. Review the content and try again.";
    }

    // Show answer review
    displayReview(correctCount);
}

// Display answer review
function displayReview(correctCount) {
    const reviewSection = document.getElementById('reviewAnswers');

    let reviewHTML = '<h4 style="margin-bottom: 1rem; color: var(--text-primary);">Review Your Answers:</h4>';

    quizData.forEach((question, index) => {
        const isCorrect = userAnswers[index] === question.correct;
        const userAnswer = userAnswers[index] !== null ? question.options[userAnswers[index]] : "Not answered";
        const correctAnswer = question.options[question.correct];

        reviewHTML += `
            <div class="review-item ${isCorrect ? 'correct' : 'incorrect'}">
                <p class="review-question">${index + 1}. ${question.question}</p>
                <p class="review-answer ${isCorrect ? 'correct-answer' : 'user-answer'}">
                    Your answer: ${userAnswer}
                </p>
                ${!isCorrect ? `<p class="review-answer correct-answer">Correct answer: ${correctAnswer}</p>` : ''}
            </div>
        `;
    });

    reviewSection.innerHTML = reviewHTML;
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', () => {
    // Initialize quiz
    initQuiz();

    // Load saved tab preference or default to 'study'
    const savedTab = localStorage.getItem('activeTab') || 'study';
    switchTab(savedTab);
});

// Add smooth scroll animation for theory cards
const theoryCards = document.querySelectorAll('.theory-card');

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(20px)';

            setTimeout(() => {
                entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);

            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

theoryCards.forEach(card => {
    observer.observe(card);
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + D to toggle theme
    if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        themeToggle.click();
    }
});

// Add peaceful breathing animation to header on hover
const header = document.querySelector('header');
let breatheAnimation;

header.addEventListener('mouseenter', () => {
    breatheAnimation = setInterval(() => {
        header.style.transform = 'scale(1.01)';
        setTimeout(() => {
            header.style.transform = 'scale(1)';
        }, 1000);
    }, 2000);
});

header.addEventListener('mouseleave', () => {
    clearInterval(breatheAnimation);
    header.style.transform = 'scale(1)';
});

// Add focus state management for accessibility
const focusableElements = document.querySelectorAll('button, input[type="radio"], a');
focusableElements.forEach(element => {
    element.addEventListener('focus', () => {
        element.style.outline = `2px solid var(--accent-primary)`;
        element.style.outlineOffset = '2px';
    });

    element.addEventListener('blur', () => {
        element.style.outline = 'none';
    });
});

// Console message for developers
console.log('%c🧠 Welcome to Discernment Learning', 'color: #667eea; font-size: 16px; font-weight: bold;');
console.log('%cKeyboard shortcuts:\n- Ctrl/Cmd + D: Toggle theme', 'color: #718096; font-size: 12px;');
