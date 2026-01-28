const expressions = [
    // Basic Directions
    { text: "Turn left", example: "Turn left at the traffic light.", category: "basic-directions" },
    { text: "Turn right", example: "Turn right at the corner.", category: "basic-directions" },
    { text: "Go straight", example: "Go straight for two blocks.", category: "basic-directions" },
    { text: "Go straight ahead", example: "Go straight ahead until you see the park.", category: "basic-directions" },
    { text: "Continue straight", example: "Continue straight for about a mile.", category: "basic-directions" },
    { text: "Keep going straight", example: "Keep going straight until you reach the intersection.", category: "basic-directions" },
    { text: "Make a left", example: "Make a left at the next street.", category: "basic-directions" },
    { text: "Make a right", example: "Make a right after the bridge.", category: "basic-directions" },
    { text: "Take a left", example: "Take a left at the stop sign.", category: "basic-directions" },
    { text: "Take a right", example: "Take a right onto Main Street.", category: "basic-directions" },
    { text: "Bear left", example: "Bear left when the road forks.", category: "basic-directions" },
    { text: "Bear right", example: "Bear right at the Y intersection.", category: "basic-directions" },
    { text: "Veer left", example: "Veer left after the gas station.", category: "basic-directions" },
    { text: "Veer right", example: "Veer right when you see two roads.", category: "basic-directions" },
    { text: "Turn around", example: "You passed it, turn around.", category: "basic-directions" },
    { text: "Make a U-turn", example: "Make a U-turn at the next light.", category: "basic-directions" },
    { text: "Go back", example: "Go back the way you came.", category: "basic-directions" },
    { text: "Head north", example: "Head north on Highway 101.", category: "basic-directions" },
    { text: "Head south", example: "Head south for about 5 miles.", category: "basic-directions" },
    { text: "Head east", example: "Head east on Main Street.", category: "basic-directions" },
    { text: "Head west", example: "Head west toward the ocean.", category: "basic-directions" },
    { text: "Follow the road", example: "Follow the road until it ends.", category: "basic-directions" },
    { text: "Stay on this road", example: "Stay on this road for 3 miles.", category: "basic-directions" },
    { text: "Take the first left", example: "Take the first left after the school.", category: "basic-directions" },
    { text: "Take the second right", example: "Take the second right past the church.", category: "basic-directions" },
    { text: "Take the third exit", example: "Take the third exit at the roundabout.", category: "basic-directions" },

    // Position
    { text: "Next to", example: "The bank is next to the post office.", category: "position" },
    { text: "Beside", example: "The cafe is beside the bookstore.", category: "position" },
    { text: "Adjacent to", example: "The parking lot is adjacent to the mall.", category: "position" },
    { text: "Across from", example: "The library is across from the park.", category: "position" },
    { text: "Opposite", example: "The hotel is opposite the train station.", category: "position" },
    { text: "In front of", example: "There's a fountain in front of the building.", category: "position" },
    { text: "Behind", example: "The parking is behind the restaurant.", category: "position" },
    { text: "Between", example: "It's between the drugstore and the bakery.", category: "position" },
    { text: "Among", example: "It's among the tall buildings downtown.", category: "position" },
    { text: "Near", example: "The hotel is near the airport.", category: "position" },
    { text: "Close to", example: "We're close to the destination.", category: "position" },
    { text: "Far from", example: "It's far from the city center.", category: "position" },
    { text: "At the corner of", example: "The shop is at the corner of 5th and Main.", category: "position" },
    { text: "On the corner", example: "There's a coffee shop on the corner.", category: "position" },
    { text: "Around the corner", example: "The bakery is around the corner.", category: "position" },
    { text: "Just around the corner", example: "You're close, it's just around the corner.", category: "position" },
    { text: "Down the street", example: "The pharmacy is down the street.", category: "position" },
    { text: "Up the street", example: "Go up the street about 100 meters.", category: "position" },
    { text: "Along the street", example: "There are shops along the street.", category: "position" },
    { text: "On the left", example: "You'll see it on the left.", category: "position" },
    { text: "On the right", example: "The entrance is on the right.", category: "position" },
    { text: "On your left", example: "The museum will be on your left.", category: "position" },
    { text: "On your right", example: "Look for the sign on your right.", category: "position" },
    { text: "To the left", example: "Move to the left side of the road.", category: "position" },
    { text: "To the right", example: "The exit is to the right.", category: "position" },
    { text: "On both sides", example: "There are trees on both sides of the path.", category: "position" },
    { text: "On either side", example: "There's parking on either side of the street.", category: "position" },
    { text: "At the end of", example: "The office is at the end of the hallway.", category: "position" },
    { text: "At the beginning of", example: "Park at the beginning of the street.", category: "position" },
    { text: "In the middle of", example: "The fountain is in the middle of the square.", category: "position" },
    { text: "Halfway down", example: "It's halfway down the block.", category: "position" },
    { text: "Straight across", example: "The store is straight across the street.", category: "position" },
    { text: "Directly opposite", example: "It's directly opposite the church.", category: "position" },
    { text: "Right next door", example: "The cafe is right next door.", category: "position" },
    { text: "A few doors down", example: "The salon is a few doors down.", category: "position" },
    { text: "Above", example: "The apartment is above the restaurant.", category: "position" },
    { text: "Below", example: "The garage is below street level.", category: "position" },
    { text: "Upstairs", example: "The office is upstairs.", category: "position" },
    { text: "Downstairs", example: "The gym is downstairs.", category: "position" },
    { text: "On the ground floor", example: "The reception is on the ground floor.", category: "position" },
    { text: "On the second floor", example: "The meeting room is on the second floor.", category: "position" },
    { text: "Inside", example: "Wait inside the lobby.", category: "position" },
    { text: "Outside", example: "There's seating outside.", category: "position" },
    { text: "Within", example: "It's within the shopping center.", category: "position" },
    { text: "Beyond", example: "Keep going beyond the bridge.", category: "position" },
    { text: "Past", example: "It's just past the gas station.", category: "position" },
    { text: "Before", example: "It's before you reach the highway.", category: "position" },
    { text: "After", example: "Turn after the second light.", category: "position" },

    // Distance
    { text: "A block away", example: "The post office is a block away.", category: "distance" },
    { text: "Two blocks down", example: "The bank is two blocks down.", category: "distance" },
    { text: "A few blocks from here", example: "The theater is a few blocks from here.", category: "distance" },
    { text: "A short distance", example: "It's a short distance from the station.", category: "distance" },
    { text: "A long way", example: "It's a long way to the beach.", category: "distance" },
    { text: "About a mile", example: "The park is about a mile away.", category: "distance" },
    { text: "Approximately 2 kilometers", example: "The airport is approximately 2 kilometers away.", category: "distance" },
    { text: "Within walking distance", example: "The hotel is within walking distance.", category: "distance" },
    { text: "Walking distance", example: "Everything is walking distance from here.", category: "distance" },
    { text: "Not far", example: "Don't worry, it's not far.", category: "distance" },
    { text: "Pretty far", example: "It's pretty far from here.", category: "distance" },
    { text: "Quite a distance", example: "It's quite a distance to the next town.", category: "distance" },
    { text: "Just a stone's throw away", example: "The cafe is just a stone's throw away.", category: "distance" },
    { text: "Right here", example: "The bus stop is right here.", category: "distance" },
    { text: "Right there", example: "Look, the sign is right there.", category: "distance" },
    { text: "Over there", example: "The building is over there.", category: "distance" },
    { text: "A couple of minutes away", example: "It's a couple of minutes away.", category: "distance" },
    { text: "Five minutes on foot", example: "The station is five minutes on foot.", category: "distance" },
    { text: "Ten minutes by car", example: "The mall is ten minutes by car.", category: "distance" },
    { text: "A short walk", example: "The beach is a short walk from here.", category: "distance" },
    { text: "A long walk", example: "It's a long walk to the museum.", category: "distance" },
    { text: "Around the block", example: "The parking is around the block.", category: "distance" },
    { text: "Nearby", example: "There's a gas station nearby.", category: "distance" },
    { text: "In the vicinity", example: "There are restaurants in the vicinity.", category: "distance" },
    { text: "In the neighborhood", example: "There's a park in the neighborhood.", category: "distance" },
    { text: "Close by", example: "The pharmacy is close by.", category: "distance" },
    { text: "Not too far", example: "The hotel is not too far.", category: "distance" },
    { text: "Just up ahead", example: "The exit is just up ahead.", category: "distance" },
    { text: "A little further", example: "Keep going a little further.", category: "distance" },
    { text: "Much further", example: "The next town is much further.", category: "distance" },

    // Landmarks
    { text: "At the traffic light", example: "Turn left at the traffic light.", category: "landmarks" },
    { text: "At the intersection", example: "Go straight through the intersection.", category: "landmarks" },
    { text: "At the crossroads", example: "Turn right at the crossroads.", category: "landmarks" },
    { text: "At the roundabout", example: "Take the second exit at the roundabout.", category: "landmarks" },
    { text: "At the stop sign", example: "Make a left at the stop sign.", category: "landmarks" },
    { text: "At the yield sign", example: "Slow down at the yield sign.", category: "landmarks" },
    { text: "Past the church", example: "It's just past the church.", category: "landmarks" },
    { text: "Near the park", example: "The cafe is near the park.", category: "landmarks" },
    { text: "By the river", example: "Walk by the river until you see the bridge.", category: "landmarks" },
    { text: "Across the bridge", example: "The hotel is across the bridge.", category: "landmarks" },
    { text: "Under the bridge", example: "There's parking under the bridge.", category: "landmarks" },
    { text: "Over the bridge", example: "Go over the bridge and turn right.", category: "landmarks" },
    { text: "Through the tunnel", example: "Drive through the tunnel.", category: "landmarks" },
    { text: "Past the mall", example: "Continue past the mall.", category: "landmarks" },
    { text: "Behind the supermarket", example: "The pharmacy is behind the supermarket.", category: "landmarks" },
    { text: "Next to the bank", example: "Park next to the bank.", category: "landmarks" },
    { text: "Opposite the school", example: "The library is opposite the school.", category: "landmarks" },
    { text: "Near the hospital", example: "Turn left near the hospital.", category: "landmarks" },
    { text: "By the town hall", example: "Meet me by the town hall.", category: "landmarks" },
    { text: "At the gas station", example: "Turn right at the gas station.", category: "landmarks" },
    { text: "Past the railway station", example: "Keep going past the railway station.", category: "landmarks" },
    { text: "Near the subway entrance", example: "It's near the subway entrance.", category: "landmarks" },
    { text: "By the fountain", example: "There's a bench by the fountain.", category: "landmarks" },
    { text: "At the statue", example: "Meet me at the statue in the square.", category: "landmarks" },
    { text: "Near the monument", example: "The museum is near the monument.", category: "landmarks" },
    { text: "At the plaza", example: "There's a market at the plaza.", category: "landmarks" },
    { text: "In the square", example: "The cafe is in the square.", category: "landmarks" },
    { text: "At the marketplace", example: "Turn left at the marketplace.", category: "landmarks" },
    { text: "By the waterfront", example: "Walk by the waterfront.", category: "landmarks" },
    { text: "Along the beach", example: "There are restaurants along the beach.", category: "landmarks" },
    { text: "At the pier", example: "The boat departs at the pier.", category: "landmarks" },
    { text: "Near the stadium", example: "Park near the stadium.", category: "landmarks" },
    { text: "By the theater", example: "There's a restaurant by the theater.", category: "landmarks" },
    { text: "At the library", example: "Meet me at the library.", category: "landmarks" },
    { text: "Behind the post office", example: "There's parking behind the post office.", category: "landmarks" },

    // Movement
    { text: "Walk along", example: "Walk along the river path.", category: "movement" },
    { text: "Drive down", example: "Drive down Main Street.", category: "movement" },
    { text: "Head towards", example: "Head towards the mountains.", category: "movement" },
    { text: "Proceed to", example: "Proceed to the next intersection.", category: "movement" },
    { text: "Continue on", example: "Continue on this road.", category: "movement" },
    { text: "Keep walking", example: "Keep walking until you see the sign.", category: "movement" },
    { text: "Keep driving", example: "Keep driving for another mile.", category: "movement" },
    { text: "Follow the signs", example: "Follow the signs to the airport.", category: "movement" },
    { text: "Take the highway", example: "Take the highway north.", category: "movement" },
    { text: "Get on the freeway", example: "Get on the freeway at exit 12.", category: "movement" },
    { text: "Exit the highway", example: "Exit the highway at the next off-ramp.", category: "movement" },
    { text: "Merge onto", example: "Merge onto Interstate 95.", category: "movement" },
    { text: "Cross the street", example: "Cross the street at the crosswalk.", category: "movement" },
    { text: "Cross over", example: "Cross over to the other side.", category: "movement" },
    { text: "Go through", example: "Go through the park.", category: "movement" },
    { text: "Pass by", example: "You'll pass by a big oak tree.", category: "movement" },
    { text: "Pass through", example: "Pass through the main gate.", category: "movement" },
    { text: "Go around", example: "Go around the block.", category: "movement" },
    { text: "Circle around", example: "Circle around the plaza.", category: "movement" },
    { text: "Cut through", example: "Cut through the parking lot.", category: "movement" },
    { text: "Go up", example: "Go up the hill.", category: "movement" },
    { text: "Go down", example: "Go down the stairs.", category: "movement" },
    { text: "Climb up", example: "Climb up to the viewpoint.", category: "movement" },
    { text: "Head back", example: "Head back to the main road.", category: "movement" },
    { text: "Return to", example: "Return to the starting point.", category: "movement" },
    { text: "Backtrack", example: "You need to backtrack a bit.", category: "movement" },
    { text: "Double back", example: "Double back to the fork in the road.", category: "movement" },
    { text: "Loop around", example: "Loop around the building.", category: "movement" },

    // Orientation
    { text: "Look for", example: "Look for a red building.", category: "orientation" },
    { text: "Watch for", example: "Watch for the exit sign.", category: "orientation" },
    { text: "Keep an eye out for", example: "Keep an eye out for the landmark.", category: "orientation" },
    { text: "You'll see", example: "You'll see a large sign.", category: "orientation" },
    { text: "You can't miss it", example: "There's a huge tower, you can't miss it.", category: "orientation" },
    { text: "It's hard to miss", example: "The building is bright blue, it's hard to miss.", category: "orientation" },
    { text: "Face", example: "Face the ocean and turn left.", category: "orientation" },
    { text: "With your back to", example: "With your back to the station, go right.", category: "orientation" },
    { text: "Looking at", example: "Looking at the church, it's on the left.", category: "orientation" },
    { text: "From", example: "From the park, head north.", category: "orientation" },
    { text: "Starting from", example: "Starting from the hotel, walk east.", category: "orientation" },
    { text: "If you're coming from", example: "If you're coming from downtown, turn left.", category: "orientation" },
    { text: "On the same side as", example: "It's on the same side as the post office.", category: "orientation" },
    { text: "On the opposite side", example: "It's on the opposite side of the road.", category: "orientation" },
    { text: "Facing north", example: "Facing north, it's on your right.", category: "orientation" },
    { text: "Going towards", example: "Going towards the beach, it's on the left.", category: "orientation" },
    { text: "Coming from", example: "Coming from the station, you'll see it.", category: "orientation" },
    { text: "You'll notice", example: "You'll notice a large clock tower.", category: "orientation" },
    { text: "You'll come to", example: "You'll come to a fork in the road.", category: "orientation" },
    { text: "You'll reach", example: "You'll reach a T-intersection.", category: "orientation" },
    { text: "You'll arrive at", example: "You'll arrive at the main square.", category: "orientation" },
    { text: "Look out for", example: "Look out for the blue awning.", category: "orientation" },
    { text: "It's marked by", example: "It's marked by a tall flag.", category: "orientation" },
    { text: "It's indicated by", example: "It's indicated by a wooden sign.", category: "orientation" },
    { text: "There's a sign for", example: "There's a sign for the museum.", category: "orientation" },
];

// State
let currentFilter = 'all';
let searchTerm = '';
let currentMode = 'browse';

// Progress tracking
let studiedCards = new Set();
let masteredCards = new Set();
let bestScore = 0;

// Flashcard state
let flashcardDeck = [];
let currentCardIndex = 0;
let flashcardCategory = 'all';

// Quiz state
let quizQuestions = [];
let currentQuestionIndex = 0;
let quizScore = 0;
let userAnswers = [];

// Load saved progress
function loadProgress() {
    const saved = localStorage.getItem('directionsProgress');
    if (saved) {
        const data = JSON.parse(saved);
        studiedCards = new Set(data.studiedCards || []);
        masteredCards = new Set(data.masteredCards || []);
        bestScore = data.bestScore || 0;
        updateProgressStats();
    }
}

// Save progress
function saveProgress() {
    const data = {
        studiedCards: Array.from(studiedCards),
        masteredCards: Array.from(masteredCards),
        bestScore: bestScore
    };
    localStorage.setItem('directionsProgress', JSON.stringify(data));
    updateProgressStats();
}

// Update progress stats
function updateProgressStats() {
    document.getElementById('studiedCount').textContent = studiedCards.size;
    document.getElementById('masteredCount').textContent = masteredCards.size;
    document.getElementById('quizScore').textContent = bestScore + '%';
}

// ===== BROWSE MODE =====
function renderExpressions() {
    const container = document.getElementById('expressionsContainer');
    const displayCountEl = document.getElementById('displayCount');
    const totalCountEl = document.getElementById('totalCount');

    const filtered = expressions.filter(expr => {
        const matchesCategory = currentFilter === 'all' || expr.category === currentFilter;
        const matchesSearch = expr.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            expr.example.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    totalCountEl.textContent = expressions.length;
    displayCountEl.textContent = filtered.length;

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <h2>No expressions found</h2>
                <p>Try adjusting your search or filter.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map(expr => `
        <div class="expression-card" data-category="${expr.category}">
            <div class="expression-text">${expr.text}</div>
            <div class="expression-example">"${expr.example}"</div>
            <span class="expression-category" data-category="${expr.category}">${expr.category.replace(/-/g, ' ')}</span>
        </div>
    `).join('');
}

// ===== FLASHCARDS MODE =====
function initFlashcards() {
    updateFlashcardDeck();
    renderFlashcard();
}

function updateFlashcardDeck() {
    flashcardDeck = flashcardCategory === 'all'
        ? [...expressions]
        : expressions.filter(e => e.category === flashcardCategory);
    currentCardIndex = 0;
    document.getElementById('totalCards').textContent = flashcardDeck.length;
}

function renderFlashcard() {
    if (flashcardDeck.length === 0) return;

    const card = flashcardDeck[currentCardIndex];
    const flashcardEl = document.getElementById('flashcard');

    // Set category for color theming
    flashcardEl.setAttribute('data-category', card.category);

    document.getElementById('flashcardText').textContent = card.text;
    document.getElementById('flashcardExample').textContent = card.example;
    document.getElementById('flashcardTextBack').textContent = card.text;

    const categoryBadge = document.getElementById('flashcardCategory');
    categoryBadge.textContent = card.category.replace(/-/g, ' ');
    categoryBadge.setAttribute('data-category', card.category);

    document.getElementById('currentCard').textContent = currentCardIndex + 1;

    // Mark as studied
    studiedCards.add(card.text);
    saveProgress();

    // Reset flip
    flashcardEl.classList.remove('flipped');
}

function shuffleDeck() {
    for (let i = flashcardDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [flashcardDeck[i], flashcardDeck[j]] = [flashcardDeck[j], flashcardDeck[i]];
    }
    currentCardIndex = 0;
    renderFlashcard();
}

function nextCard() {
    currentCardIndex = (currentCardIndex + 1) % flashcardDeck.length;
    renderFlashcard();
}

function prevCard() {
    currentCardIndex = (currentCardIndex - 1 + flashcardDeck.length) % flashcardDeck.length;
    renderFlashcard();
}

function markKnown() {
    const card = flashcardDeck[currentCardIndex];
    masteredCards.add(card.text);
    saveProgress();
    nextCard();
}

// ===== QUIZ MODE =====
function startQuiz() {
    const category = document.getElementById('quizCategory').value;
    const length = parseInt(document.getElementById('quizLength').value);

    // Filter and select questions
    let pool = category === 'all'
        ? [...expressions]
        : expressions.filter(e => e.category === category);

    // Shuffle and select
    pool = pool.sort(() => Math.random() - 0.5);
    quizQuestions = pool.slice(0, Math.min(length, pool.length));

    currentQuestionIndex = 0;
    quizScore = 0;
    userAnswers = [];

    // Update UI
    document.getElementById('quizSetup').style.display = 'none';
    document.getElementById('quizActive').style.display = 'block';
    document.getElementById('quizTotalQuestions').textContent = quizQuestions.length;
    document.getElementById('quizScoreTotal').textContent = quizQuestions.length;

    renderQuizQuestion();
}

function renderQuizQuestion() {
    const question = quizQuestions[currentQuestionIndex];

    // Randomly choose: show expression or example
    const showExpression = Math.random() > 0.5;

    if (showExpression) {
        document.getElementById('quizQuestion').textContent =
            `Which example matches: "${question.text}"?`;
    } else {
        document.getElementById('quizQuestion').textContent =
            `Which expression matches: "${question.example}"?`;
    }

    // Generate answer options
    const correctAnswer = showExpression ? question.example : question.text;
    const wrongAnswers = expressions
        .filter(e => e !== question)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(e => showExpression ? e.example : e.text);

    const allAnswers = [correctAnswer, ...wrongAnswers].sort(() => Math.random() - 0.5);

    // Render answers
    const answersContainer = document.getElementById('quizAnswers');
    answersContainer.innerHTML = allAnswers.map((answer, index) => `
        <div class="answer-option" data-answer="${answer}" data-correct="${answer === correctAnswer}">
            ${answer}
        </div>
    `).join('');

    // Update progress
    document.getElementById('quizCurrentQuestion').textContent = currentQuestionIndex + 1;
    document.getElementById('quizScoreLive').textContent = quizScore;

    // Add click handlers
    document.querySelectorAll('.answer-option').forEach(option => {
        option.addEventListener('click', () => selectAnswer(option));
    });

    document.getElementById('nextQuestion').style.display = 'none';
}

function selectAnswer(selectedOption) {
    const isCorrect = selectedOption.dataset.correct === 'true';
    const allOptions = document.querySelectorAll('.answer-option');

    // Disable all options
    allOptions.forEach(opt => {
        opt.classList.add('disabled');
        if (opt.dataset.correct === 'true') {
            opt.classList.add('correct');
        }
    });

    if (isCorrect) {
        selectedOption.classList.add('correct');
        quizScore++;
    } else {
        selectedOption.classList.add('incorrect');
    }

    // Save answer
    userAnswers.push({
        question: quizQuestions[currentQuestionIndex],
        userAnswer: selectedOption.dataset.answer,
        correctAnswer: Array.from(allOptions).find(opt => opt.dataset.correct === 'true').dataset.answer,
        isCorrect: isCorrect
    });

    // Update score display
    document.getElementById('quizScoreLive').textContent = quizScore;

    // Show next button or finish
    if (currentQuestionIndex < quizQuestions.length - 1) {
        document.getElementById('nextQuestion').style.display = 'block';
    } else {
        setTimeout(showQuizResults, 1500);
    }
}

function nextQuestion() {
    currentQuestionIndex++;
    renderQuizQuestion();
}

function showQuizResults() {
    const percentage = Math.round((quizScore / quizQuestions.length) * 100);

    // Update best score
    if (percentage > bestScore) {
        bestScore = percentage;
        saveProgress();
    }

    // Show results
    document.getElementById('quizActive').style.display = 'none';
    document.getElementById('quizResults').style.display = 'block';

    document.getElementById('finalScore').textContent = quizScore;
    document.getElementById('finalTotal').textContent = quizQuestions.length;
    document.getElementById('scorePercentage').textContent = percentage + '%';

    // Score message
    let message = '';
    if (percentage === 100) message = 'Perfect! You\'re a navigation expert!';
    else if (percentage >= 80) message = 'Excellent work! You know your directions well!';
    else if (percentage >= 60) message = 'Good job! Keep practicing to improve!';
    else if (percentage >= 40) message = 'Not bad! Review the flashcards for better results.';
    else message = 'Keep learning! The flashcards will help you improve.';

    document.getElementById('scoreMessage').textContent = message;
}

function retakeQuiz() {
    document.getElementById('quizResults').style.display = 'none';
    document.getElementById('quizSetup').style.display = 'block';
}

function reviewAnswers() {
    document.getElementById('quizResults').style.display = 'none';
    document.getElementById('quizReview').style.display = 'block';

    const reviewContainer = document.getElementById('reviewContainer');
    reviewContainer.innerHTML = userAnswers.map((answer, index) => `
        <div class="review-item ${answer.isCorrect ? 'correct' : 'incorrect'}">
            <div class="review-question">
                Question ${index + 1}: ${answer.question.text}
            </div>
            <div class="review-answers">
                ${!answer.isCorrect ? `
                    <div class="review-answer user-answer">
                        Your answer: ${answer.userAnswer}
                    </div>
                ` : ''}
                <div class="review-answer correct-answer">
                    Correct: ${answer.correctAnswer}
                </div>
            </div>
        </div>
    `).join('');
}

function backToQuizSetup() {
    document.getElementById('quizReview').style.display = 'none';
    document.getElementById('quizSetup').style.display = 'block';
}

// ===== MODE SWITCHING =====
function switchMode(mode) {
    currentMode = mode;

    // Update buttons
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === mode);
    });

    // Update content
    document.querySelectorAll('.mode-content').forEach(content => {
        content.classList.remove('active');
    });

    const modeMap = {
        'browse': 'browseMode',
        'flashcards': 'flashcardsMode',
        'quiz': 'quizMode'
    };

    document.getElementById(modeMap[mode]).classList.add('active');

    // Initialize mode
    if (mode === 'flashcards') {
        initFlashcards();
    } else if (mode === 'quiz') {
        document.getElementById('quizSetup').style.display = 'block';
        document.getElementById('quizActive').style.display = 'none';
        document.getElementById('quizResults').style.display = 'none';
        document.getElementById('quizReview').style.display = 'none';
    }
}

// ===== EVENT LISTENERS =====

// Mode switching
document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => switchMode(btn.dataset.mode));
});

// Browse mode
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.category;
        renderExpressions();
    });
});

document.getElementById('searchInput').addEventListener('input', (e) => {
    searchTerm = e.target.value;
    renderExpressions();
});

// Flashcards
document.getElementById('flashcard').addEventListener('click', () => {
    document.getElementById('flashcard').classList.toggle('flipped');
});

document.getElementById('prevCard').addEventListener('click', prevCard);
document.getElementById('nextCard').addEventListener('click', nextCard);
document.getElementById('markKnown').addEventListener('click', markKnown);
document.getElementById('shuffleBtn').addEventListener('click', shuffleDeck);

document.getElementById('flashcardCategory').addEventListener('change', (e) => {
    flashcardCategory = e.target.value;
    updateFlashcardDeck();
    renderFlashcard();
});

// Quiz
document.getElementById('startQuiz').addEventListener('click', startQuiz);
document.getElementById('nextQuestion').addEventListener('click', nextQuestion);
document.getElementById('retakeQuiz').addEventListener('click', retakeQuiz);
document.getElementById('reviewAnswers').addEventListener('click', reviewAnswers);
document.getElementById('backToSetup').addEventListener('click', backToQuizSetup);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (currentMode === 'flashcards') {
        if (e.key === 'ArrowLeft') prevCard();
        if (e.key === 'ArrowRight') nextCard();
        if (e.key === ' ') {
            e.preventDefault();
            document.getElementById('flashcard').classList.toggle('flipped');
        }
    }
});

// ===== INITIALIZATION =====
loadProgress();
renderExpressions();
