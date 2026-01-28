// Tab Navigation
document.addEventListener('DOMContentLoaded', () => {
    initTabNavigation();
    initQuiz();
});

function initTabNavigation() {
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
}

// Quiz Functionality
let currentQuestion = 0;
let score = 0;
let answers = [];

function initQuiz() {
    const quizQuestions = document.querySelectorAll('.quiz-question');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');
    const restartBtn = document.getElementById('restart-btn');

    // Initialize question counter
    updateQuestionCounter();

    // Quiz option click handlers
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.addEventListener('click', handleOptionClick);
    });

    // Navigation buttons
    prevBtn.addEventListener('click', previousQuestion);
    nextBtn.addEventListener('click', nextQuestion);
    submitBtn.addEventListener('click', submitQuiz);
    restartBtn.addEventListener('click', restartQuiz);
}

function handleOptionClick(e) {
    const button = e.target;
    const questionDiv = button.closest('.quiz-question');
    const questionIndex = Array.from(document.querySelectorAll('.quiz-question')).indexOf(questionDiv);
    const options = questionDiv.querySelectorAll('.quiz-option');
    const isCorrect = button.getAttribute('data-correct') === 'true';

    // Disable all options in this question
    options.forEach(opt => {
        opt.disabled = true;
        if (opt.getAttribute('data-correct') === 'true') {
            opt.classList.add('correct');
        }
    });

    // Mark the clicked option
    if (!isCorrect) {
        button.classList.add('incorrect');
    }

    // Store answer
    answers[questionIndex] = isCorrect;

    // Enable next button or show submit
    if (currentQuestion === document.querySelectorAll('.quiz-question').length - 1) {
        document.getElementById('submit-btn').style.display = 'inline-block';
        document.getElementById('next-btn').style.display = 'none';
    } else {
        document.getElementById('next-btn').disabled = false;
    }
}

function nextQuestion() {
    const questions = document.querySelectorAll('.quiz-question');
    if (currentQuestion < questions.length - 1) {
        questions[currentQuestion].classList.remove('active');
        currentQuestion++;
        questions[currentQuestion].classList.add('active');
        updateNavigationButtons();
        updateQuestionCounter();
    }
}

function previousQuestion() {
    const questions = document.querySelectorAll('.quiz-question');
    if (currentQuestion > 0) {
        questions[currentQuestion].classList.remove('active');
        currentQuestion--;
        questions[currentQuestion].classList.add('active');
        updateNavigationButtons();
        updateQuestionCounter();
    }
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');
    const questions = document.querySelectorAll('.quiz-question');

    // Update previous button
    prevBtn.disabled = currentQuestion === 0;

    // Update next/submit buttons
    const currentQuestionDiv = questions[currentQuestion];
    const hasAnswered = answers[currentQuestion] !== undefined;

    if (currentQuestion === questions.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = hasAnswered ? 'inline-block' : 'none';
    } else {
        nextBtn.style.display = 'inline-block';
        nextBtn.disabled = !hasAnswered;
        submitBtn.style.display = 'none';
    }
}

function updateQuestionCounter() {
    document.getElementById('current-q').textContent = currentQuestion + 1;
    document.getElementById('total-q').textContent = document.querySelectorAll('.quiz-question').length;
}

function submitQuiz() {
    // Calculate score
    score = answers.filter(answer => answer === true).length;
    const totalQuestions = document.querySelectorAll('.quiz-question').length;
    const percentage = Math.round((score / totalQuestions) * 100);

    // Hide quiz container
    document.getElementById('quiz-container').querySelectorAll('.quiz-question').forEach(q => q.style.display = 'none');
    document.querySelector('.quiz-navigation').style.display = 'none';

    // Show results
    const resultsDiv = document.getElementById('quiz-results');
    resultsDiv.style.display = 'block';

    document.getElementById('score-text').textContent = percentage + '%';

    const resultMessage = document.getElementById('result-message');
    if (percentage === 100) {
        resultMessage.textContent = 'Perfect! You have mastered usability theory!';
        resultMessage.style.color = '#10b981';
    } else if (percentage >= 80) {
        resultMessage.textContent = 'Excellent work! You have a strong understanding of usability principles.';
        resultMessage.style.color = '#10b981';
    } else if (percentage >= 60) {
        resultMessage.textContent = 'Good job! Review the material to strengthen your knowledge.';
        resultMessage.style.color = '#f59e0b';
    } else {
        resultMessage.textContent = 'Keep learning! Review the lessons and try again.';
        resultMessage.style.color = '#ef4444';
    }
}

function restartQuiz() {
    // Reset variables
    currentQuestion = 0;
    score = 0;
    answers = [];

    // Reset all questions
    const questions = document.querySelectorAll('.quiz-question');
    questions.forEach((question, index) => {
        question.style.display = 'block';
        question.classList.remove('active');

        // Reset options
        const options = question.querySelectorAll('.quiz-option');
        options.forEach(option => {
            option.disabled = false;
            option.classList.remove('correct', 'incorrect');
        });
    });

    // Show first question
    questions[0].classList.add('active');

    // Reset navigation
    document.querySelector('.quiz-navigation').style.display = 'flex';
    document.getElementById('prev-btn').disabled = true;
    document.getElementById('next-btn').disabled = true;
    document.getElementById('next-btn').style.display = 'inline-block';
    document.getElementById('submit-btn').style.display = 'none';

    // Hide results
    document.getElementById('quiz-results').style.display = 'none';

    // Update counter
    updateQuestionCounter();
}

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

// Add parallax effect to header
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    const scrolled = window.pageYOffset;
    if (header) {
        header.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add hover effect animations
document.querySelectorAll('.principle-item, .method-card, .heuristic-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
});
