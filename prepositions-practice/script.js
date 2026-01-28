// Comprehensive preposition questions database
const questions = {
    verbs: [
        { question: "I apologize ___ being late.", answer: ["for"], hint: "Expression of regret" },
        { question: "She believes ___ hard work.", answer: ["in"], hint: "Having faith in something" },
        { question: "He depends ___ his family.", answer: ["on", "upon"], hint: "Relying on someone" },
        { question: "They arrived ___ the station.", answer: ["at"], hint: "Reaching a destination" },
        { question: "I'm looking forward ___ the weekend.", answer: ["to"], hint: "Anticipating something" },
        { question: "She succeeded ___ passing the exam.", answer: ["in"], hint: "Achieving something" },
        { question: "He insisted ___ paying the bill.", answer: ["on"], hint: "Demanding firmly" },
        { question: "I agree ___ your opinion.", answer: ["with"], hint: "Having the same view" },
        { question: "She complained ___ the noise.", answer: ["about"], hint: "Expressing dissatisfaction" },
        { question: "He specializes ___ criminal law.", answer: ["in"], hint: "Area of expertise" },
        { question: "I'm thinking ___ changing jobs.", answer: ["about", "of"], hint: "Considering something" },
        { question: "She blamed him ___ the accident.", answer: ["for"], hint: "Holding responsible" },
        { question: "He congratulated her ___ her success.", answer: ["on"], hint: "Expressing praise" },
        { question: "I dream ___ traveling the world.", answer: ["about", "of"], hint: "Imagining something" },
        { question: "She consists ___ flour, eggs, and milk.", answer: ["of"], hint: "Made up of" },
        { question: "He suffers ___ allergies.", answer: ["from"], hint: "Experiencing pain or difficulty" },
        { question: "I'm afraid ___ spiders.", answer: ["of"], hint: "Feeling fear" },
        { question: "She participated ___ the competition.", answer: ["in"], hint: "Taking part" },
        { question: "He belongs ___ a chess club.", answer: ["to"], hint: "Being a member" },
        { question: "I'll wait ___ you here.", answer: ["for"], hint: "Staying until someone arrives" },
        { question: "She laughed ___ the joke.", answer: ["at"], hint: "Finding something funny" },
        { question: "He applied ___ the job.", answer: ["for"], hint: "Making a formal request" },
        { question: "I care ___ the environment.", answer: ["about"], hint: "Being concerned" },
        { question: "She graduated ___ Harvard.", answer: ["from"], hint: "Completing studies" },
        { question: "He married ___ his girlfriend.", answer: ["to", "with"], hint: "Getting wed" },
    ],
    time: [
        { question: "I'll see you ___ Monday.", answer: ["on"], hint: "Specific day" },
        { question: "The meeting is ___ 3 PM.", answer: ["at"], hint: "Specific time" },
        { question: "She was born ___ 1995.", answer: ["in"], hint: "Year" },
        { question: "They arrived ___ the morning.", answer: ["in"], hint: "Part of day" },
        { question: "I'll finish ___ two hours.", answer: ["in"], hint: "Duration from now" },
        { question: "He's been waiting ___ noon.", answer: ["since"], hint: "Starting point in time" },
        { question: "I've lived here ___ five years.", answer: ["for"], hint: "Period of time" },
        { question: "She'll return ___ Friday.", answer: ["on"], hint: "Specific day" },
        { question: "We eat dinner ___ 7 PM.", answer: ["at"], hint: "Clock time" },
        { question: "It happened ___ the 1960s.", answer: ["in"], hint: "Decade" },
        { question: "I'll call you ___ the evening.", answer: ["in"], hint: "Part of day" },
        { question: "He was born ___ May 15th.", answer: ["on"], hint: "Specific date" },
        { question: "We'll meet ___ Christmas.", answer: ["at"], hint: "Holiday/Festival" },
        { question: "She studied ___ night.", answer: ["at"], hint: "Specific time of day" },
        { question: "I've known her ___ 2010.", answer: ["since"], hint: "Starting point" },
        { question: "They'll arrive ___ a week.", answer: ["in"], hint: "Future time span" },
        { question: "The shop closes ___ midnight.", answer: ["at"], hint: "Exact time" },
        { question: "I was born ___ Tuesday.", answer: ["on"], hint: "Day of the week" },
        { question: "She'll graduate ___ June.", answer: ["in"], hint: "Month" },
        { question: "We've been friends ___ years.", answer: ["for"], hint: "Duration" },
    ],
    place: [
        { question: "I live ___ New York.", answer: ["in"], hint: "City/Country" },
        { question: "She's waiting ___ the bus stop.", answer: ["at"], hint: "Specific location" },
        { question: "The cat is ___ the table.", answer: ["on"], hint: "Surface contact" },
        { question: "He works ___ a hospital.", answer: ["at", "in"], hint: "Building/Institution" },
        { question: "They're sitting ___ the park.", answer: ["in"], hint: "Enclosed area" },
        { question: "The book is ___ the shelf.", answer: ["on"], hint: "Surface" },
        { question: "I'll meet you ___ the corner.", answer: ["at", "on"], hint: "Intersection point" },
        { question: "She lives ___ Main Street.", answer: ["on"], hint: "Street name" },
        { question: "There's a bridge ___ the river.", answer: ["over"], hint: "Above and across" },
        { question: "He's standing ___ the door.", answer: ["at", "by"], hint: "Near entrance" },
        { question: "The plane flew ___ the clouds.", answer: ["above", "over"], hint: "Higher than" },
        { question: "She walked ___ the tunnel.", answer: ["through"], hint: "From one end to the other" },
        { question: "The mouse ran ___ the hole.", answer: ["into"], hint: "Entering" },
        { question: "I'll wait ___ the car.", answer: ["in"], hint: "Inside vehicle" },
        { question: "He sat ___ me.", answer: ["beside", "next to"], hint: "At the side of" },
        { question: "The office is ___ the third floor.", answer: ["on"], hint: "Floor level" },
        { question: "She's traveling ___ Europe.", answer: ["in", "around"], hint: "Within region" },
        { question: "The dog is hiding ___ the bed.", answer: ["under"], hint: "Below" },
        { question: "They live ___ the city center.", answer: ["in"], hint: "Area of city" },
        { question: "I'll see you ___ home.", answer: ["at"], hint: "Location (home)" },
        { question: "The restaurant is ___ the bank.", answer: ["opposite", "across from"], hint: "On the other side" },
        { question: "He jumped ___ the pool.", answer: ["into"], hint: "Movement inside" },
        { question: "She's walking ___ the street.", answer: ["along", "down"], hint: "Following the path" },
        { question: "The picture hangs ___ the wall.", answer: ["on"], hint: "Attached to surface" },
        { question: "They live ___ the sea.", answer: ["by", "near"], hint: "Close to" },
    ],
    adjectives: [
        { question: "I'm interested ___ photography.", answer: ["in"], hint: "Curious about" },
        { question: "She's good ___ math.", answer: ["at"], hint: "Skilled in" },
        { question: "He's afraid ___ heights.", answer: ["of"], hint: "Scared of" },
        { question: "I'm proud ___ my achievements.", answer: ["of"], hint: "Taking satisfaction" },
        { question: "She's responsible ___ the project.", answer: ["for"], hint: "In charge of" },
        { question: "He's famous ___ his inventions.", answer: ["for"], hint: "Well-known because of" },
        { question: "I'm tired ___ waiting.", answer: ["of"], hint: "Weary of" },
        { question: "She's married ___ a doctor.", answer: ["to"], hint: "Spouse relationship" },
        { question: "He's angry ___ his brother.", answer: ["with", "at"], hint: "Upset with someone" },
        { question: "I'm worried ___ the exam.", answer: ["about"], hint: "Concerned about" },
        { question: "She's different ___ her sister.", answer: ["from"], hint: "Not the same as" },
        { question: "He's similar ___ his father.", answer: ["to"], hint: "Like someone" },
        { question: "I'm bad ___ cooking.", answer: ["at"], hint: "Not skilled in" },
        { question: "She's capable ___ great things.", answer: ["of"], hint: "Able to do" },
        { question: "He's jealous ___ his colleague.", answer: ["of"], hint: "Envious of" },
        { question: "I'm satisfied ___ the results.", answer: ["with"], hint: "Content with" },
        { question: "She's aware ___ the problem.", answer: ["of"], hint: "Conscious of" },
        { question: "He's angry ___ the situation.", answer: ["about"], hint: "Upset about something" },
        { question: "I'm excited ___ the trip.", answer: ["about"], hint: "Enthusiastic about" },
        { question: "She's fond ___ chocolate.", answer: ["of"], hint: "Liking something" },
        { question: "He's suitable ___ the job.", answer: ["for"], hint: "Right for" },
        { question: "I'm surprised ___ the news.", answer: ["at", "by"], hint: "Astonished by" },
        { question: "She's curious ___ other cultures.", answer: ["about"], hint: "Wanting to know" },
        { question: "He's familiar ___ the area.", answer: ["with"], hint: "Knowing well" },
        { question: "I'm grateful ___ your help.", answer: ["for"], hint: "Thankful for" },
    ],
    common: [
        { question: "She's ___ charge of the department.", answer: ["in"], hint: "Leading/Managing" },
        { question: "He arrived ___ time.", answer: ["on"], hint: "Punctual" },
        { question: "I'm ___ a hurry.", answer: ["in"], hint: "Rushing" },
        { question: "She's ___ vacation.", answer: ["on"], hint: "Taking time off" },
        { question: "___ my opinion, it's correct.", answer: ["in"], hint: "According to my view" },
        { question: "He did it ___ purpose.", answer: ["on"], hint: "Intentionally" },
        { question: "She's ___ love with him.", answer: ["in"], hint: "Romantic feelings" },
        { question: "I'm ___ doubt.", answer: ["in"], hint: "Uncertain" },
        { question: "He's ___ trouble.", answer: ["in"], hint: "Having problems" },
        { question: "___ the way, how are you?", answer: ["by"], hint: "Incidentally" },
        { question: "She succeeded ___ all odds.", answer: ["against"], hint: "Despite difficulties" },
        { question: "I learned it ___ heart.", answer: ["by"], hint: "Memorized" },
        { question: "He's ___ danger.", answer: ["in"], hint: "At risk" },
        { question: "She's ___ sale today.", answer: ["on"], hint: "Discounted" },
        { question: "___ general, I agree.", answer: ["in"], hint: "Usually/Overall" },
        { question: "He's ___ debt.", answer: ["in"], hint: "Owing money" },
        { question: "She arrived ___ foot.", answer: ["on"], hint: "Walking" },
        { question: "I'll do it ___ once.", answer: ["at"], hint: "Immediately" },
        { question: "He's ___ business.", answer: ["on"], hint: "Work-related trip" },
        { question: "___ least try it.", answer: ["at"], hint: "Minimum expectation" },
        { question: "She's ___ person.", answer: ["in"], hint: "Physically present" },
        { question: "I did it ___ mistake.", answer: ["by"], hint: "Accidentally" },
        { question: "He's ___ shape.", answer: ["in"], hint: "Physical condition" },
        { question: "___ the end, we won.", answer: ["in"], hint: "Finally" },
        { question: "She's ___ strike.", answer: ["on"], hint: "Work protest" },
    ]
};

// Game state
let currentQuestion = null;
let correctCount = 0;
let wrongCount = 0;
let streakCount = 0;
let selectedCategory = 'all';

// DOM elements
const questionText = document.getElementById('question-text');
const categoryBadge = document.getElementById('category-badge');
const hintText = document.getElementById('hint');
const answerInput = document.getElementById('answer-input');
const submitBtn = document.getElementById('submit-btn');
const skipBtn = document.getElementById('skip-btn');
const nextBtn = document.getElementById('next-btn');
const feedback = document.getElementById('feedback');
const correctCountEl = document.getElementById('correct-count');
const wrongCountEl = document.getElementById('wrong-count');
const streakCountEl = document.getElementById('streak-count');
const categorySelect = document.getElementById('category-select');

// Dark mode functionality
const themeToggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('theme');

// Apply saved theme on load
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
});

// Initialize
loadNewQuestion();

// Event listeners
submitBtn.addEventListener('click', checkAnswer);
skipBtn.addEventListener('click', skipQuestion);
nextBtn.addEventListener('click', loadNewQuestion);
categorySelect.addEventListener('change', (e) => {
    selectedCategory = e.target.value;
    loadNewQuestion();
});

answerInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !submitBtn.disabled) {
        checkAnswer();
    }
});

function getRandomQuestion() {
    let availableQuestions = [];

    if (selectedCategory === 'all') {
        // Combine all categories
        Object.keys(questions).forEach(category => {
            questions[category].forEach(q => {
                availableQuestions.push({ ...q, category });
            });
        });
    } else {
        // Get questions from selected category
        questions[selectedCategory].forEach(q => {
            availableQuestions.push({ ...q, category: selectedCategory });
        });
    }

    const randomIndex = Math.floor(Math.random() * availableQuestions.length);
    return availableQuestions[randomIndex];
}

function loadNewQuestion() {
    currentQuestion = getRandomQuestion();

    questionText.textContent = currentQuestion.question;
    categoryBadge.textContent = currentQuestion.category;
    hintText.textContent = currentQuestion.hint ? `Hint: ${currentQuestion.hint}` : '';

    answerInput.value = '';
    answerInput.disabled = false;
    answerInput.focus();

    submitBtn.disabled = false;
    submitBtn.style.display = 'inline-block';
    skipBtn.style.display = 'inline-block';
    nextBtn.style.display = 'none';

    feedback.className = 'feedback';
    feedback.style.display = 'none';
}

function checkAnswer() {
    const userAnswer = answerInput.value.trim().toLowerCase();

    if (!userAnswer) {
        return;
    }

    const correctAnswers = currentQuestion.answer.map(a => a.toLowerCase());
    const isCorrect = correctAnswers.includes(userAnswer);

    answerInput.disabled = true;
    submitBtn.disabled = true;
    submitBtn.style.display = 'none';
    skipBtn.style.display = 'none';
    nextBtn.style.display = 'block';

    if (isCorrect) {
        correctCount++;
        streakCount++;
        feedback.className = 'feedback correct';
        feedback.innerHTML = `
            <div>✓ Correct!</div>
            <div class="explanation">${currentQuestion.question.replace('___', '<strong>' + userAnswer + '</strong>')}</div>
        `;
    } else {
        wrongCount++;
        streakCount = 0;
        feedback.className = 'feedback wrong';

        const correctAnswersStr = currentQuestion.answer.length > 1
            ? currentQuestion.answer.slice(0, -1).join(', ') + ' or ' + currentQuestion.answer.slice(-1)
            : currentQuestion.answer[0];

        feedback.innerHTML = `
            <div>✗ Not quite right</div>
            <div class="explanation">The correct answer${currentQuestion.answer.length > 1 ? 's are' : ' is'}: <strong>${correctAnswersStr}</strong></div>
            <div class="explanation">${currentQuestion.question.replace('___', '<strong>' + correctAnswersStr + '</strong>')}</div>
        `;
    }

    feedback.style.display = 'block';
    updateStats();
    nextBtn.focus();
}

function skipQuestion() {
    const correctAnswersStr = currentQuestion.answer.length > 1
        ? currentQuestion.answer.slice(0, -1).join(', ') + ' or ' + currentQuestion.answer.slice(-1)
        : currentQuestion.answer[0];

    feedback.className = 'feedback wrong';
    feedback.innerHTML = `
        <div>Question skipped</div>
        <div class="explanation">The correct answer${currentQuestion.answer.length > 1 ? 's are' : ' is'}: <strong>${correctAnswersStr}</strong></div>
        <div class="explanation">${currentQuestion.question.replace('___', '<strong>' + correctAnswersStr + '</strong>')}</div>
    `;
    feedback.style.display = 'block';

    answerInput.disabled = true;
    submitBtn.disabled = true;
    submitBtn.style.display = 'none';
    skipBtn.style.display = 'none';
    nextBtn.style.display = 'block';

    streakCount = 0;
    updateStats();
    nextBtn.focus();
}

function updateStats() {
    correctCountEl.textContent = correctCount;
    wrongCountEl.textContent = wrongCount;
    streakCountEl.textContent = streakCount;
}
