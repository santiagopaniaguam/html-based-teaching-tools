// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initQuiz();
    drawBellCurve();
});

// Smooth navigation between sections
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);

            // Hide all sections
            sections.forEach(section => {
                section.classList.remove('active');
            });

            // Show target section
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');

                // Scroll to top smoothly
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }

            // Update active nav link
            navLinks.forEach(l => l.style.opacity = '0.8');
            this.style.opacity = '1';
        });
    });
}

// Draw bell curve for IQ distribution
function drawBellCurve() {
    const canvas = document.getElementById('bellCurve');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width = canvas.offsetWidth;
    const height = canvas.height = 300;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Set up parameters
    const mean = width / 2;
    const stdDev = width / 6;
    const amplitude = height * 0.6;
    const baseline = height * 0.8;

    // Draw axes
    ctx.strokeStyle = '#2c3e50';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(50, baseline);
    ctx.lineTo(width - 50, baseline);
    ctx.stroke();

    // Draw bell curve
    ctx.strokeStyle = '#3498db';
    ctx.lineWidth = 3;
    ctx.beginPath();

    for (let x = 50; x < width - 50; x++) {
        const xNorm = x - mean;
        const y = baseline - amplitude * Math.exp(-(xNorm * xNorm) / (2 * stdDev * stdDev));

        if (x === 50) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.stroke();

    // Fill area under curve
    ctx.fillStyle = 'rgba(52, 152, 219, 0.2)';
    ctx.lineTo(width - 50, baseline);
    ctx.lineTo(50, baseline);
    ctx.closePath();
    ctx.fill();

    // Add labels
    ctx.fillStyle = '#2c3e50';
    ctx.font = 'bold 14px Segoe UI';
    ctx.textAlign = 'center';

    // IQ score labels
    const scores = [70, 85, 100, 115, 130];
    const positions = [
        50 + (width - 100) * 0,
        50 + (width - 100) * 0.25,
        50 + (width - 100) * 0.5,
        50 + (width - 100) * 0.75,
        50 + (width - 100) * 1
    ];

    scores.forEach((score, index) => {
        const x = positions[index];
        ctx.fillText(score, x, baseline + 25);

        // Draw tick marks
        ctx.beginPath();
        ctx.moveTo(x, baseline);
        ctx.lineTo(x, baseline + 5);
        ctx.strokeStyle = '#2c3e50';
        ctx.lineWidth = 2;
        ctx.stroke();
    });

    // Add percentage labels for standard deviations
    ctx.font = '12px Segoe UI';
    ctx.fillStyle = '#7f8c8d';

    // Center label (68% within 1 SD)
    ctx.fillText('68%', mean, baseline - amplitude * 0.3);

    // Add mean line
    ctx.strokeStyle = '#e74c3c';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(mean, baseline);
    ctx.lineTo(mean, baseline - amplitude * 0.95);
    ctx.stroke();
    ctx.setLineDash([]);

    // Mean label
    ctx.fillStyle = '#e74c3c';
    ctx.font = 'bold 14px Segoe UI';
    ctx.fillText('Mean (100)', mean, baseline - amplitude * 1.05);
}

// Quiz functionality
let currentQuestion = 0;
const totalQuestions = 12;

function initQuiz() {
    const options = document.querySelectorAll('.option');
    const prevBtn = document.getElementById('prevQuestion');
    const nextBtn = document.getElementById('nextQuestion');
    const questionCounter = document.getElementById('questionCounter');

    // Handle option clicks
    options.forEach(option => {
        option.addEventListener('click', function() {
            if (this.disabled) return;

            const question = this.closest('.quiz-question');
            const allOptions = question.querySelectorAll('.option');
            const feedback = question.querySelector('.feedback');
            const isCorrect = this.dataset.answer === 'correct';

            // Disable all options
            allOptions.forEach(opt => {
                opt.disabled = true;
                if (opt.dataset.answer === 'correct') {
                    opt.classList.add('correct');
                }
            });

            // Mark selected option
            if (!isCorrect) {
                this.classList.add('incorrect');
            }

            // Show feedback
            feedback.classList.add('show');
            if (isCorrect) {
                feedback.classList.add('correct');
                feedback.textContent = '✓ Correct! Well done.';
            } else {
                feedback.classList.add('incorrect');
                feedback.textContent = '✗ Not quite. The correct answer is highlighted in green.';
            }
        });
    });

    // Previous button
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            if (currentQuestion > 0) {
                changeQuestion(currentQuestion - 1);
            }
        });
    }

    // Next button
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            if (currentQuestion < totalQuestions - 1) {
                changeQuestion(currentQuestion + 1);
            }
        });
    }

    updateQuizNavigation();
}

function changeQuestion(newIndex) {
    const questions = document.querySelectorAll('.quiz-question');

    // Hide current question
    questions[currentQuestion].classList.remove('active');

    // Show new question
    currentQuestion = newIndex;
    questions[currentQuestion].classList.add('active');

    updateQuizNavigation();

    // Scroll to quiz section
    document.getElementById('quizContainer').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

function updateQuizNavigation() {
    const prevBtn = document.getElementById('prevQuestion');
    const nextBtn = document.getElementById('nextQuestion');
    const questionCounter = document.getElementById('questionCounter');

    if (prevBtn) {
        prevBtn.disabled = currentQuestion === 0;
    }

    if (nextBtn) {
        nextBtn.disabled = currentQuestion === totalQuestions - 1;
    }

    if (questionCounter) {
        questionCounter.textContent = `${currentQuestion + 1} of ${totalQuestions}`;
    }
}

// Redraw bell curve on window resize
window.addEventListener('resize', function() {
    drawBellCurve();
});

// Add interactive hover effects for score ranges
document.addEventListener('DOMContentLoaded', function() {
    const rangeItems = document.querySelectorAll('.range-item');

    rangeItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
        });

        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
});

// Add scroll reveal animation for bias cards
function revealOnScroll() {
    const cards = document.querySelectorAll('.bias-card, .takeaway-card');

    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (cardTop < windowHeight - 50) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
}

// Initialize cards with hidden state
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.bias-card, .takeaway-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Check initial state
});

// Add pulse animation to warning card
document.addEventListener('DOMContentLoaded', function() {
    const warningCard = document.querySelector('.warning-card');
    if (warningCard) {
        setInterval(() => {
            warningCard.style.transform = 'scale(1.02)';
            setTimeout(() => {
                warningCard.style.transform = 'scale(1)';
            }, 200);
        }, 5000);

        warningCard.style.transition = 'transform 0.3s ease';
    }
});
