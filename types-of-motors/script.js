// Enhanced quiz questions covering all engine types, parts, and subtypes
const quizQuestions = [
    {
        question: "Which component in an internal combustion engine converts reciprocating motion into rotational power?",
        options: ["Piston", "Crankshaft", "Camshaft", "Connecting Rod"],
        correct: 1
    },
    {
        question: "What is the main difference between gasoline and diesel engines?",
        options: ["Number of cylinders", "Ignition method", "Fuel type only", "Power output"],
        correct: 1
    },
    {
        question: "In a four-stroke engine, what is the correct order of the cycle?",
        options: ["Power, Intake, Compression, Exhaust", "Intake, Compression, Power, Exhaust", "Compression, Power, Exhaust, Intake", "Intake, Power, Compression, Exhaust"],
        correct: 1
    },
    {
        question: "What component in an electric motor remains stationary?",
        options: ["Rotor", "Armature", "Stator", "Commutator"],
        correct: 2
    },
    {
        question: "Which electric motor type does NOT use brushes?",
        options: ["DC Brushed Motor", "BLDC Motor", "Universal Motor", "Series Wound Motor"],
        correct: 1
    },
    {
        question: "What is the primary advantage of a stepper motor?",
        options: ["High speed", "Precise position control", "Low cost", "High power output"],
        correct: 1
    },
    {
        question: "In a steam engine, what component stores rotational energy and smooths power delivery?",
        options: ["Piston", "Boiler", "Flywheel", "Condenser"],
        correct: 2
    },
    {
        question: "Which steam engine type is used in modern power plants generating 80% of world's electricity?",
        options: ["Reciprocating Steam Engine", "Steam Turbine", "Compound Engine", "Uniflow Engine"],
        correct: 1
    },
    {
        question: "What is the compression ratio range for diesel engines?",
        options: ["4:1 to 8:1", "8:1 to 12:1", "14:1 to 25:1", "30:1 to 40:1"],
        correct: 2
    },
    {
        question: "In a jet engine, which component extracts energy from hot gases to drive the compressor?",
        options: ["Fan", "Combustion Chamber", "Turbine", "Nozzle"],
        correct: 2
    },
    {
        question: "What is the main advantage of a turbofan engine over a turbojet?",
        options: ["Simpler design", "Higher top speed", "Better fuel efficiency and quieter operation", "Lighter weight"],
        correct: 2
    },
    {
        question: "Which jet engine type has NO moving parts?",
        options: ["Turbojet", "Turbofan", "Ramjet", "Turboprop"],
        correct: 2
    },
    {
        question: "Why do rocket engines carry their own oxidizer?",
        options: ["For better efficiency", "To operate in vacuum/space where there's no air", "To increase thrust", "To reduce weight"],
        correct: 1
    },
    {
        question: "What is the narrowest point in a rocket nozzle called, where gases reach Mach 1?",
        options: ["Combustion chamber", "Throat", "Divergent section", "Injector"],
        correct: 1
    },
    {
        question: "Which rocket engine type cannot be shut down once ignited?",
        options: ["Liquid Fuel Rocket", "Hybrid Rocket", "Solid Fuel Rocket", "Ion Engine"],
        correct: 2
    },
    {
        question: "What component in a Stirling engine stores and returns heat for efficiency?",
        options: ["Power Piston", "Displacer Piston", "Regenerator", "Flywheel"],
        correct: 2
    },
    {
        question: "What does a Stirling engine require to operate?",
        options: ["High pressure fuel", "Electrical input", "Temperature difference", "Oxygen supply"],
        correct: 2
    },
    {
        question: "Which Stirling engine configuration has two power pistons in separate cylinders?",
        options: ["Alpha", "Beta", "Gamma", "Delta"],
        correct: 0
    },
    {
        question: "In an internal combustion engine, what opens and closes the valves at precise timing?",
        options: ["Crankshaft", "Piston", "Camshaft", "Flywheel"],
        correct: 2
    },
    {
        question: "What is the typical temperature in a rocket engine combustion chamber?",
        options: ["500°C", "1000°C", "2000°C", "3000°C+"],
        correct: 3
    },
    {
        question: "Which motor type is commonly used in 3D printers and CNC machines?",
        options: ["AC Induction Motor", "Stepper Motor", "Servo Motor", "Brushed DC Motor"],
        correct: 1
    },
    {
        question: "What thermodynamic cycle does a jet engine operate on?",
        options: ["Otto Cycle", "Diesel Cycle", "Brayton Cycle", "Rankine Cycle"],
        correct: 2
    },
    {
        question: "In a two-stroke engine, how many crankshaft revolutions complete one power cycle?",
        options: ["Half revolution", "One revolution", "Two revolutions", "Four revolutions"],
        correct: 1
    },
    {
        question: "What is the primary function of the displacer piston in a Stirling engine?",
        options: ["Extract work from pressure", "Move gas between hot and cold spaces", "Compress the fuel", "Generate electricity"],
        correct: 1
    },
    {
        question: "Which component in an electric motor conducts current to the rotating commutator in DC motors?",
        options: ["Stator", "Brushes", "Bearings", "Windings"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let userAnswers = [];

// Toggle engine card details
function toggleDetails(card) {
    card.classList.toggle('expanded');
}

// Tab switching
function showTab(tabName) {
    const sections = document.querySelectorAll('.section');
    const tabs = document.querySelectorAll('.tab-btn');

    sections.forEach(section => section.classList.remove('active'));
    tabs.forEach(tab => tab.classList.remove('active'));

    if (tabName === 'learn') {
        document.getElementById('learn-section').classList.add('active');
        event.target.classList.add('active');
    } else if (tabName === 'quiz') {
        document.getElementById('quiz-section').classList.add('active');
        event.target.classList.add('active');
        startQuiz();
    }
}

// Quiz functions
function startQuiz() {
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    document.getElementById('question-container').style.display = 'block';
    document.getElementById('result-container').style.display = 'none';
    updateProgress();
    showQuestion();
}

function updateProgress() {
    const progress = ((currentQuestion) / quizQuestions.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    document.getElementById('question-counter').textContent =
        `${currentQuestion}/${quizQuestions.length}`;
}

function showQuestion() {
    if (currentQuestion >= quizQuestions.length) {
        showResults();
        return;
    }

    const question = quizQuestions[currentQuestion];
    document.getElementById('question-text').textContent = question.question;

    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(button);
    });

    updateProgress();
}

function selectAnswer(selectedIndex) {
    const question = quizQuestions[currentQuestion];
    const buttons = document.querySelectorAll('.option-btn');

    buttons.forEach(btn => btn.disabled = true);

    buttons[question.correct].classList.add('correct');

    const isCorrect = selectedIndex === question.correct;
    if (isCorrect) {
        score++;
    } else {
        buttons[selectedIndex].classList.add('incorrect');
    }

    userAnswers.push({
        question: question.question,
        correct: isCorrect,
        userAnswer: question.options[selectedIndex],
        correctAnswer: question.options[question.correct]
    });

    setTimeout(() => {
        currentQuestion++;
        showQuestion();
    }, 1500);
}

function showResults() {
    document.getElementById('question-container').style.display = 'none';
    document.getElementById('result-container').style.display = 'block';

    const percentage = Math.round((score / quizQuestions.length) * 100);
    let message = '';
    let badge = '';
    let title = '';

    if (percentage >= 90) {
        title = 'MASTER MECHANIC';
        badge = '🏆';
        message = 'Outstanding! You have mastered engine mechanics!';
    } else if (percentage >= 75) {
        title = 'SENIOR ENGINEER';
        badge = '⚙️';
        message = 'Excellent work! You have strong knowledge of engine systems!';
    } else if (percentage >= 60) {
        title = 'TECHNICIAN';
        badge = '🔧';
        message = 'Good job! You understand the fundamentals well!';
    } else if (percentage >= 40) {
        title = 'APPRENTICE';
        badge = '📚';
        message = 'Fair performance. Review the schematics to improve!';
    } else {
        title = 'TRAINEE';
        badge = '🔰';
        message = 'Keep studying! Review all engine types and try again.';
    }

    document.getElementById('result-title').textContent = title;
    document.getElementById('badge-icon').textContent = badge;
    document.getElementById('score-text').innerHTML =
        `SCORE: ${score}/${quizQuestions.length} (${percentage}%)<br><br>${message}`;

    // Show detailed results
    let detailsHTML = '<h3 style="color: #ff9800; margin-bottom: 15px;">PERFORMANCE BREAKDOWN:</h3>';
    const wrong = userAnswers.filter(a => !a.correct);

    if (wrong.length > 0) {
        detailsHTML += '<div style="margin-bottom: 15px;"><strong>Review these questions:</strong></div>';
        wrong.forEach((answer, index) => {
            detailsHTML += `
                <div style="margin-bottom: 15px; padding: 10px; background: #1a1a1a; border-left: 3px solid #e74c3c;">
                    <div style="color: #ccc; margin-bottom: 5px;"><strong>Q:</strong> ${answer.question}</div>
                    <div style="color: #ffcdd2;">Your answer: ${answer.userAnswer}</div>
                    <div style="color: #a5d6a7;">Correct answer: ${answer.correctAnswer}</div>
                </div>
            `;
        });
    } else {
        detailsHTML += '<div style="color: #4caf50; font-size: 1.2em;">Perfect score! All answers correct!</div>';
    }

    document.getElementById('result-details').innerHTML = detailsHTML;

    // Update progress to 100%
    document.getElementById('progress-fill').style.width = '100%';
    document.getElementById('question-counter').textContent = `${quizQuestions.length}/${quizQuestions.length}`;
}

function restartQuiz() {
    startQuiz();
}

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('learn-section').classList.add('active');
});
