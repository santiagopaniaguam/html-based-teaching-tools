// Quiz functionality
let score = 0;
let totalQuestions = 8;
let answeredQuestions = new Set();

// Initialize quiz
document.addEventListener('DOMContentLoaded', function() {
    const quizOptions = document.querySelectorAll('.quiz-option');
    const resetButton = document.getElementById('reset-quiz');

    // Hide results initially
    document.querySelector('.quiz-results').style.display = 'none';

    // Add click handlers to all quiz options
    quizOptions.forEach(option => {
        option.addEventListener('click', function() {
            handleAnswer(this);
        });
    });

    // Add reset button handler
    resetButton.addEventListener('click', function() {
        resetQuiz();
    });
});

function handleAnswer(selectedOption) {
    const questionDiv = selectedOption.closest('.quiz-question');
    const questionNum = questionDiv.getAttribute('data-question');
    const allOptions = questionDiv.querySelectorAll('.quiz-option');
    const feedbackDiv = questionDiv.querySelector('.quiz-feedback');
    const isCorrect = selectedOption.getAttribute('data-answer') === 'correct';

    // Check if this question was already answered
    if (answeredQuestions.has(questionNum)) {
        return; // Ignore clicks on already answered questions
    }

    // Mark question as answered
    answeredQuestions.add(questionNum);

    // Disable all options for this question
    allOptions.forEach(opt => {
        opt.disabled = true;
        opt.style.cursor = 'not-allowed';

        // Highlight correct and wrong answers
        if (opt.getAttribute('data-answer') === 'correct') {
            opt.classList.add('correct');
        } else if (opt === selectedOption) {
            opt.classList.add('wrong');
        }
    });

    // Show feedback
    if (isCorrect) {
        score++;
        feedbackDiv.innerHTML = '<p class="feedback-correct">✓ Correct!</p>';
        feedbackDiv.classList.add('show');
    } else {
        feedbackDiv.innerHTML = '<p class="feedback-wrong">✗ Incorrect. The correct answer is highlighted in green.</p>';
        feedbackDiv.classList.add('show');
    }

    // Update score display
    updateScore();

    // Check if all questions are answered
    if (answeredQuestions.size === totalQuestions) {
        showResults();
    }
}

function updateScore() {
    document.getElementById('score').textContent = score;
    document.getElementById('total').textContent = totalQuestions;
}

function showResults() {
    const resultsDiv = document.querySelector('.quiz-results');
    const scoreFill = document.getElementById('score-fill');
    const scoreMessage = document.getElementById('score-message');

    // Calculate percentage
    const percentage = (score / totalQuestions) * 100;

    // Show results section with animation
    setTimeout(() => {
        resultsDiv.style.display = 'block';
        resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Animate score bar
        setTimeout(() => {
            scoreFill.style.width = percentage + '%';
        }, 300);

        // Show message based on score
        let message = '';
        let messageClass = '';

        if (percentage === 100) {
            message = 'Perfect score! You\'re a cleaning science expert!';
            messageClass = 'excellent';
        } else if (percentage >= 75) {
            message = 'Great job! You have a solid understanding of cleaning science!';
            messageClass = 'good';
        } else if (percentage >= 50) {
            message = 'Not bad! Review the material and try again to improve your score.';
            messageClass = 'okay';
        } else {
            message = 'Keep studying! Review the concepts above and retake the quiz.';
            messageClass = 'needs-improvement';
        }

        scoreMessage.textContent = message;
        scoreMessage.className = 'score-message ' + messageClass;
    }, 500);
}

function resetQuiz() {
    // Reset score and answered questions
    score = 0;
    answeredQuestions.clear();

    // Reset UI
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.disabled = false;
        option.style.cursor = 'pointer';
        option.classList.remove('correct', 'wrong');
    });

    document.querySelectorAll('.quiz-feedback').forEach(feedback => {
        feedback.innerHTML = '';
        feedback.classList.remove('show');
    });

    // Hide results
    document.querySelector('.quiz-results').style.display = 'none';
    document.getElementById('score-fill').style.width = '0%';

    // Update score display
    updateScore();

    // Scroll to quiz section
    document.querySelector('.quiz-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}