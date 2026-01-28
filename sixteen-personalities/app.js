// Main application logic for MBTI test
let currentQuestion = 0;
let answers = {
    E: 0, I: 0,  // Extraversion vs Introversion
    S: 0, N: 0,  // Sensing vs Intuition
    T: 0, F: 0,  // Thinking vs Feeling
    J: 0, P: 0   // Judging vs Perceiving
};
let userAnswers = [];

function startTest() {
    document.getElementById('welcomeScreen').classList.add('hidden');
    document.getElementById('quizScreen').classList.remove('hidden');
    currentQuestion = 0;
    answers = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    userAnswers = [];
    displayQuestion();
}

function displayQuestion() {
    const question = questions[currentQuestion];
    document.getElementById('questionText').textContent = question.question;

    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const optionButton = document.createElement('button');
        optionButton.className = 'option-button';
        optionButton.textContent = option.text;
        optionButton.onclick = () => selectOption(index);

        // Highlight if this option was previously selected
        if (userAnswers[currentQuestion] === index) {
            optionButton.classList.add('selected');
        }

        optionsContainer.appendChild(optionButton);
    });

    updateProgress();
    updateNavigationButtons();
}

function selectOption(optionIndex) {
    // Store the answer
    userAnswers[currentQuestion] = optionIndex;

    // Visual feedback
    const buttons = document.querySelectorAll('.option-button');
    buttons.forEach((btn, idx) => {
        if (idx === optionIndex) {
            btn.classList.add('selected');
        } else {
            btn.classList.remove('selected');
        }
    });

    // Enable next button
    document.getElementById('nextBtn').disabled = false;
}

function nextQuestion() {
    if (userAnswers[currentQuestion] === undefined) {
        return; // Don't proceed if no answer selected
    }

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        displayQuestion();
    } else {
        // Test completed, calculate results
        calculateResults();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
    }
}

function updateProgress() {
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('questionCounter').textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;
}

function updateNavigationButtons() {
    document.getElementById('prevBtn').disabled = currentQuestion === 0;
    document.getElementById('nextBtn').disabled = userAnswers[currentQuestion] === undefined;

    // Change "Next" to "Finish" on last question
    if (currentQuestion === questions.length - 1) {
        document.getElementById('nextBtn').textContent = 'Finish';
    } else {
        document.getElementById('nextBtn').textContent = 'Next';
    }
}

function calculateResults() {
    // Reset scores
    answers = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

    // Calculate scores based on answers
    userAnswers.forEach((answerIndex, questionIndex) => {
        const question = questions[questionIndex];
        const selectedOption = question.options[answerIndex];
        answers[selectedOption.value] += selectedOption.weight;
    });

    // Determine personality type
    const type =
        (answers.E > answers.I ? 'E' : 'I') +
        (answers.S > answers.N ? 'S' : 'N') +
        (answers.T > answers.F ? 'T' : 'F') +
        (answers.J > answers.P ? 'J' : 'P');

    // Store results in sessionStorage
    sessionStorage.setItem('mbtiType', type);
    sessionStorage.setItem('mbtiScores', JSON.stringify(answers));

    // Redirect to results page
    window.location.href = 'results.html';
}
