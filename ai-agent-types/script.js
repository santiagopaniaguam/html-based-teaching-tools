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

        // Reset quiz if switching away from quiz tab
        if (targetTab !== 'quiz' && currentQuestion !== 1) {
            // Only reset if quiz was started
        }
    });
});

// Quiz Functionality
const questions = document.querySelectorAll('.question');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const questionCounter = document.getElementById('question-counter');
const quizResult = document.getElementById('quiz-result');
const scoreDisplay = document.getElementById('score');
const feedbackDisplay = document.getElementById('feedback');
const restartBtn = document.getElementById('restart-btn');
const quizContainer = document.getElementById('quiz-container');

let currentQuestion = 1;
let score = 0;
let answers = {};
const totalQuestions = questions.length;

// Initialize quiz
function initQuiz() {
    currentQuestion = 1;
    score = 0;
    answers = {};

    questions.forEach((question, index) => {
        question.classList.remove('active');
        if (index === 0) {
            question.classList.add('active');
        }

        // Reset all options
        const options = question.querySelectorAll('.option');
        options.forEach(option => {
            option.classList.remove('selected', 'correct', 'wrong');
            option.disabled = false;
        });
    });

    updateQuizNavigation();
    quizContainer.classList.remove('hidden');
    quizResult.classList.add('hidden');
}

// Update navigation buttons and counter
function updateQuizNavigation() {
    questionCounter.textContent = `${currentQuestion} / ${totalQuestions}`;

    // Update previous button
    prevBtn.disabled = currentQuestion === 1;

    // Update next button
    if (currentQuestion === totalQuestions && answers[currentQuestion]) {
        nextBtn.textContent = 'Finish';
    } else {
        nextBtn.textContent = 'Next';
    }

    // Disable next if current question not answered
    nextBtn.disabled = !answers[currentQuestion];
}

// Show specific question
function showQuestion(questionNum) {
    questions.forEach((question, index) => {
        question.classList.remove('active');
        if (index === questionNum - 1) {
            question.classList.add('active');
        }
    });

    currentQuestion = questionNum;
    updateQuizNavigation();
}

// Handle option selection
questions.forEach((question, qIndex) => {
    const options = question.querySelectorAll('.option');
    const questionNum = qIndex + 1;

    options.forEach(option => {
        option.addEventListener('click', function() {
            // Don't allow changing answer if already answered
            if (answers[questionNum]) {
                return;
            }

            // Remove selected class from all options in this question
            options.forEach(opt => opt.classList.remove('selected'));

            // Add selected class to clicked option
            this.classList.add('selected');

            // Store answer
            const isCorrect = this.getAttribute('data-answer') === 'correct';
            answers[questionNum] = {
                correct: isCorrect,
                element: this
            };

            // Show visual feedback
            setTimeout(() => {
                if (isCorrect) {
                    this.classList.add('correct');
                    this.classList.remove('selected');
                } else {
                    this.classList.add('wrong');
                    this.classList.remove('selected');

                    // Also highlight the correct answer
                    options.forEach(opt => {
                        if (opt.getAttribute('data-answer') === 'correct') {
                            opt.classList.add('correct');
                        }
                    });
                }

                // Disable all options for this question
                options.forEach(opt => opt.disabled = true);

                // Update score
                if (isCorrect) {
                    score++;
                }

                // Enable next button
                updateQuizNavigation();
            }, 200);
        });
    });
});

// Previous button
prevBtn.addEventListener('click', () => {
    if (currentQuestion > 1) {
        showQuestion(currentQuestion - 1);
    }
});

// Next button
nextBtn.addEventListener('click', () => {
    if (currentQuestion < totalQuestions) {
        showQuestion(currentQuestion + 1);
    } else {
        // Show results
        showResults();
    }
});

// Show quiz results
function showResults() {
    quizContainer.classList.add('hidden');
    quizResult.classList.remove('hidden');

    scoreDisplay.textContent = score;

    // Generate feedback based on score
    let feedback = '';
    const percentage = (score / totalQuestions) * 100;

    if (percentage === 100) {
        feedback = 'Perfect score! You\'re an AI agents expert!';
    } else if (percentage >= 80) {
        feedback = 'Great job! You have a strong understanding of AI agents.';
    } else if (percentage >= 60) {
        feedback = 'Good effort! Review the materials to improve your knowledge.';
    } else if (percentage >= 40) {
        feedback = 'Not bad! Spend more time learning about the different agent types.';
    } else {
        feedback = 'Keep learning! Review the content and try again.';
    }

    feedbackDisplay.textContent = feedback;
}

// Restart quiz
restartBtn.addEventListener('click', () => {
    initQuiz();
});

// Initialize quiz on page load
initQuiz();

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll (optional enhancement)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe cards for animation
document.querySelectorAll('.agent-card, .tool-card, .info-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
});

console.log('AI Agents Learning Hub initialized successfully!');
