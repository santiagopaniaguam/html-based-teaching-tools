// Comprehensive collection of time expressions
const timeExpressions = [
    // Immediate/Present Time
    {
        expression: "right now",
        meaning: "At this exact moment; immediately",
        example: "I need you to come here right now!",
        category: "immediate"
    },
    {
        expression: "at the moment",
        meaning: "Currently; at this present time",
        example: "I'm busy at the moment, can I call you back?",
        category: "immediate"
    },
    {
        expression: "in a jiffy",
        meaning: "Very quickly; in a short moment",
        example: "I'll be ready in a jiffy!",
        category: "immediate"
    },
    {
        expression: "in no time",
        meaning: "Very quickly; almost instantly",
        example: "Don't worry, we'll fix this in no time.",
        category: "immediate"
    },
    {
        expression: "in the blink of an eye",
        meaning: "Extremely quickly; almost instantaneously",
        example: "The summer vacation passed in the blink of an eye.",
        category: "immediate"
    },
    {
        expression: "in a flash",
        meaning: "Very quickly; suddenly",
        example: "She got dressed and left in a flash.",
        category: "immediate"
    },
    {
        expression: "in a heartbeat",
        meaning: "Immediately; without hesitation",
        example: "I would help you in a heartbeat if you needed me.",
        category: "immediate"
    },
    {
        expression: "on the spot",
        meaning: "Immediately; at that very moment",
        example: "They offered me the job on the spot.",
        category: "immediate"
    },
    {
        expression: "here and now",
        meaning: "At this very moment; in the present",
        example: "We need to make a decision here and now.",
        category: "immediate"
    },
    {
        expression: "as we speak",
        meaning: "Right now; at this very moment",
        example: "The package is being delivered as we speak.",
        category: "immediate"
    },

    // Future Time
    {
        expression: "in the near future",
        meaning: "Soon; in a short time from now",
        example: "We plan to expand our business in the near future.",
        category: "future"
    },
    {
        expression: "down the road",
        meaning: "In the future; at a later time",
        example: "This investment will pay off down the road.",
        category: "future"
    },
    {
        expression: "sooner or later",
        meaning: "Eventually; at some point in the future",
        example: "Sooner or later, the truth will come out.",
        category: "future"
    },
    {
        expression: "in due time",
        meaning: "At the appropriate time; eventually",
        example: "All your questions will be answered in due time.",
        category: "future"
    },
    {
        expression: "in the long run",
        meaning: "Over a long period of time; eventually",
        example: "Eating healthy will benefit you in the long run.",
        category: "future"
    },
    {
        expression: "one of these days",
        meaning: "At some unspecified time in the future",
        example: "One of these days, I'll learn to play the guitar.",
        category: "future"
    },
    {
        expression: "before long",
        meaning: "Soon; in a short time",
        example: "Before long, everyone will know about this.",
        category: "future"
    },
    {
        expression: "any day now",
        meaning: "Very soon; in the near future",
        example: "The baby could arrive any day now.",
        category: "future"
    },
    {
        expression: "in the foreseeable future",
        meaning: "As far ahead as one can predict",
        example: "We don't expect any changes in the foreseeable future.",
        category: "future"
    },
    {
        expression: "around the corner",
        meaning: "Very near in time; coming soon",
        example: "Summer vacation is just around the corner.",
        category: "future"
    },

    // Past Time
    {
        expression: "once upon a time",
        meaning: "Long ago; in the distant past",
        example: "Once upon a time, this area was covered in forest.",
        category: "past"
    },
    {
        expression: "back in the day",
        meaning: "In the past; in earlier times",
        example: "Back in the day, we didn't have smartphones.",
        category: "past"
    },
    {
        expression: "ages ago",
        meaning: "A very long time ago",
        example: "I haven't seen her in ages ago.",
        category: "past"
    },
    {
        expression: "in the old days",
        meaning: "In the past; in earlier times",
        example: "In the old days, people wrote letters instead of emails.",
        category: "past"
    },
    {
        expression: "a while back",
        meaning: "Some time ago; in the recent past",
        example: "We visited that restaurant a while back.",
        category: "past"
    },
    {
        expression: "the other day",
        meaning: "Recently; a few days ago",
        example: "I ran into your brother the other day.",
        category: "past"
    },
    {
        expression: "not long ago",
        meaning: "Recently; in the recent past",
        example: "Not long ago, this technology didn't exist.",
        category: "past"
    },
    {
        expression: "way back when",
        meaning: "A long time ago",
        example: "Way back when, we used to walk to school together.",
        category: "past"
    },
    {
        expression: "in the good old days",
        meaning: "In earlier, often idealized times",
        example: "In the good old days, life was simpler.",
        category: "past"
    },
    {
        expression: "in those days",
        meaning: "At that time in the past",
        example: "In those days, few people owned cars.",
        category: "past"
    },

    // Duration
    {
        expression: "around the clock",
        meaning: "All day and all night; continuously",
        example: "The hospital staff works around the clock.",
        category: "duration"
    },
    {
        expression: "24/7",
        meaning: "Twenty-four hours a day, seven days a week",
        example: "This convenience store is open 24/7.",
        category: "duration"
    },
    {
        expression: "day in, day out",
        meaning: "Every day; continuously",
        example: "She practices piano day in, day out.",
        category: "duration"
    },
    {
        expression: "for the time being",
        meaning: "Temporarily; for now",
        example: "For the time being, we'll use the old system.",
        category: "duration"
    },
    {
        expression: "for good",
        meaning: "Permanently; forever",
        example: "After the argument, she left town for good.",
        category: "duration"
    },
    {
        expression: "all year round",
        meaning: "Throughout the entire year",
        example: "The pool is heated and open all year round.",
        category: "duration"
    },
    {
        expression: "from time to time",
        meaning: "Occasionally; sometimes",
        example: "We still meet up from time to time.",
        category: "duration"
    },
    {
        expression: "time after time",
        meaning: "Repeatedly; again and again",
        example: "Time after time, she proved her dedication.",
        category: "duration"
    },
    {
        expression: "over and over",
        meaning: "Repeatedly; many times",
        example: "I've told you over and over to clean your room!",
        category: "duration"
    },
    {
        expression: "once in a while",
        meaning: "Occasionally; not very often",
        example: "Once in a while, I like to treat myself to dessert.",
        category: "duration"
    },

    // Frequency
    {
        expression: "once in a blue moon",
        meaning: "Very rarely; almost never",
        example: "He only visits his hometown once in a blue moon.",
        category: "frequency"
    },
    {
        expression: "every now and then",
        meaning: "Sometimes; occasionally",
        example: "Every now and then, I like to go hiking.",
        category: "frequency"
    },
    {
        expression: "nine times out of ten",
        meaning: "Almost always; usually",
        example: "Nine times out of ten, he's late for meetings.",
        category: "frequency"
    },
    {
        expression: "more often than not",
        meaning: "Usually; in most cases",
        example: "More often than not, she's right about these things.",
        category: "frequency"
    },
    {
        expression: "every so often",
        meaning: "Occasionally; from time to time",
        example: "Every so often, we have a team barbecue.",
        category: "frequency"
    },
    {
        expression: "on a regular basis",
        meaning: "Frequently; regularly",
        example: "We update our software on a regular basis.",
        category: "frequency"
    },
    {
        expression: "day after day",
        meaning: "Every day; continuously for many days",
        example: "Day after day, the weather remained perfect.",
        category: "frequency"
    },
    {
        expression: "year after year",
        meaning: "Every year; continuously for many years",
        example: "Year after year, they returned to the same vacation spot.",
        category: "frequency"
    },

    // Timing/Punctuality
    {
        expression: "ahead of time",
        meaning: "Earlier than scheduled; in advance",
        example: "Try to arrive ahead of time for your interview.",
        category: "timing"
    },
    {
        expression: "in the nick of time",
        meaning: "Just in time; at the last possible moment",
        example: "The firefighters arrived in the nick of time.",
        category: "timing"
    },
    {
        expression: "on time",
        meaning: "Punctual; at the scheduled time",
        example: "The train arrived on time.",
        category: "timing"
    },
    {
        expression: "behind schedule",
        meaning: "Later than planned; delayed",
        example: "The construction project is behind schedule.",
        category: "timing"
    },
    {
        expression: "ahead of schedule",
        meaning: "Earlier than planned; in advance of the deadline",
        example: "We finished the project ahead of schedule.",
        category: "timing"
    },
    {
        expression: "at the eleventh hour",
        meaning: "At the last possible moment",
        example: "They reached an agreement at the eleventh hour.",
        category: "timing"
    },
    {
        expression: "better late than never",
        meaning: "It's better to do something late than not at all",
        example: "You finally submitted your assignment? Well, better late than never!",
        category: "timing"
    },
    {
        expression: "in good time",
        meaning: "With time to spare; early enough",
        example: "We arrived at the airport in good time.",
        category: "timing"
    },
    {
        expression: "against the clock",
        meaning: "In a hurry to finish before a deadline",
        example: "We're working against the clock to complete this.",
        category: "timing"
    },
    {
        expression: "pressed for time",
        meaning: "In a hurry; not having enough time",
        example: "I'm pressed for time, can we make this quick?",
        category: "timing"
    },

    // Time Passage
    {
        expression: "time flies",
        meaning: "Time passes very quickly",
        example: "Time flies when you're having fun!",
        category: "passage"
    },
    {
        expression: "time drags",
        meaning: "Time passes very slowly",
        example: "When you're bored, time drags.",
        category: "passage"
    },
    {
        expression: "the time has come",
        meaning: "The appropriate moment has arrived",
        example: "The time has come to make a decision.",
        category: "passage"
    },
    {
        expression: "in the fullness of time",
        meaning: "Eventually; when enough time has passed",
        example: "In the fullness of time, you'll understand why this happened.",
        category: "passage"
    },
    {
        expression: "with the passage of time",
        meaning: "As time goes by",
        example: "With the passage of time, the pain will fade.",
        category: "passage"
    },
    {
        expression: "time stands still",
        meaning: "Everything seems to stop; time seems not to pass",
        example: "In that moment of shock, time stood still.",
        category: "passage"
    },
    {
        expression: "as time goes by",
        meaning: "As time passes; over time",
        example: "As time goes by, you'll become more confident.",
        category: "passage"
    },
    {
        expression: "time will tell",
        meaning: "The truth will be revealed in the future",
        example: "Is this the right decision? Time will tell.",
        category: "passage"
    },

    // Specific Times
    {
        expression: "at the crack of dawn",
        meaning: "Very early in the morning",
        example: "Farmers wake up at the crack of dawn.",
        category: "specific"
    },
    {
        expression: "bright and early",
        meaning: "Very early in the morning",
        example: "We'll start working bright and early tomorrow.",
        category: "specific"
    },
    {
        expression: "at the break of day",
        meaning: "At dawn; when the sun rises",
        example: "The soldiers attacked at the break of day.",
        category: "specific"
    },
    {
        expression: "in broad daylight",
        meaning: "During the day; openly",
        example: "The robbery happened in broad daylight!",
        category: "specific"
    },
    {
        expression: "at midnight",
        meaning: "At 12:00 AM; in the middle of the night",
        example: "The new year begins at midnight.",
        category: "specific"
    },
    {
        expression: "in the dead of night",
        meaning: "In the middle of the night; very late",
        example: "Strange noises woke me in the dead of night.",
        category: "specific"
    },
    {
        expression: "at noon",
        meaning: "At 12:00 PM; midday",
        example: "Let's meet for lunch at noon.",
        category: "specific"
    },
    {
        expression: "in the wee hours",
        meaning: "Very early in the morning (1-3 AM)",
        example: "He finally went to bed in the wee hours.",
        category: "specific"
    },
    {
        expression: "high noon",
        meaning: "Exactly noon; midday",
        example: "The duel was set for high noon.",
        category: "specific"
    },
    {
        expression: "twilight hours",
        meaning: "The time around sunset; dusk",
        example: "The garden looks beautiful during the twilight hours.",
        category: "specific"
    },

    // Opportunities & Decisions
    {
        expression: "now or never",
        meaning: "This is the only opportunity; must decide immediately",
        example: "It's now or never—make your choice!",
        category: "opportunity"
    },
    {
        expression: "when the time is right",
        meaning: "At the most appropriate moment",
        example: "I'll tell her when the time is right.",
        category: "opportunity"
    },
    {
        expression: "in the meantime",
        meaning: "During the intervening period; meanwhile",
        example: "Dinner will be ready soon. In the meantime, relax.",
        category: "opportunity"
    },
    {
        expression: "for the moment",
        meaning: "Temporarily; right now",
        example: "For the moment, we're staying at a hotel.",
        category: "opportunity"
    },
    {
        expression: "make time for",
        meaning: "To set aside time for something",
        example: "You should make time for your hobbies.",
        category: "opportunity"
    },
    {
        expression: "in one's own time",
        meaning: "At one's own pace; when one chooses",
        example: "You can complete the course in your own time.",
        category: "opportunity"
    },
    {
        expression: "buy time",
        meaning: "To delay in order to gain more time",
        example: "We need to buy time while we find a solution.",
        category: "opportunity"
    },
    {
        expression: "kill time",
        meaning: "To pass time doing something unimportant",
        example: "I played games on my phone to kill time.",
        category: "opportunity"
    },
    {
        expression: "waste time",
        meaning: "To use time ineffectively",
        example: "Stop wasting time and get to work!",
        category: "opportunity"
    },
    {
        expression: "take one's time",
        meaning: "To not hurry; to do something slowly",
        example: "Take your time—there's no rush.",
        category: "opportunity"
    },

    // Historical/Traditional
    {
        expression: "since time immemorial",
        meaning: "For an extremely long time; as far back as can be remembered",
        example: "This tradition has existed since time immemorial.",
        category: "historical"
    },
    {
        expression: "from the dawn of time",
        meaning: "Since the beginning of existence",
        example: "Humans have told stories from the dawn of time.",
        category: "historical"
    },
    {
        expression: "in this day and age",
        meaning: "In modern times; nowadays",
        example: "In this day and age, everyone has a smartphone.",
        category: "historical"
    },
    {
        expression: "through the ages",
        meaning: "Throughout history; over a very long period",
        example: "Great art endures through the ages.",
        category: "historical"
    },
    {
        expression: "stand the test of time",
        meaning: "To remain valuable or popular for a long time",
        example: "Classic literature stands the test of time.",
        category: "historical"
    },
    {
        expression: "ahead of one's time",
        meaning: "Having ideas too advanced for the current period",
        example: "The inventor was ahead of his time.",
        category: "historical"
    },
    {
        expression: "behind the times",
        meaning: "Old-fashioned; not modern",
        example: "His views on technology are behind the times.",
        category: "historical"
    },
    {
        expression: "sign of the times",
        meaning: "Something that shows what the current period is like",
        example: "Remote work is a sign of the times.",
        category: "historical"
    },

    // Urgency
    {
        expression: "at a moment's notice",
        meaning: "With very little warning; immediately when asked",
        example: "Emergency responders must be ready at a moment's notice.",
        category: "urgency"
    },
    {
        expression: "lose no time",
        meaning: "To act immediately; to hurry",
        example: "We must lose no time in addressing this issue.",
        category: "urgency"
    },
    {
        expression: "there's no time to lose",
        meaning: "We must hurry; it's urgent",
        example: "There's no time to lose—the bus leaves in five minutes!",
        category: "urgency"
    },
    {
        expression: "running out of time",
        meaning: "Having very little time left",
        example: "We're running out of time to finish this project.",
        category: "urgency"
    },
    {
        expression: "time is of the essence",
        meaning: "Speed is very important; must be done quickly",
        example: "Time is of the essence in medical emergencies.",
        category: "urgency"
    },
    {
        expression: "not have a minute to spare",
        meaning: "To be extremely busy; to have no free time",
        example: "I don't have a minute to spare today.",
        category: "urgency"
    },
    {
        expression: "at the drop of a hat",
        meaning: "Immediately; without hesitation",
        example: "He would travel anywhere at the drop of a hat.",
        category: "urgency"
    },

    // Additional Common Expressions
    {
        expression: "call it a day",
        meaning: "To stop working for the day",
        example: "We've done enough work—let's call it a day.",
        category: "routine"
    },
    {
        expression: "in a timely manner",
        meaning: "Done at the appropriate time; punctually",
        example: "Please submit your reports in a timely manner.",
        category: "timing"
    },
    {
        expression: "from dawn to dusk",
        meaning: "All day long; from morning to evening",
        example: "Farmers work from dawn to dusk.",
        category: "duration"
    },
    {
        expression: "have the time of one's life",
        meaning: "To have an extremely enjoyable experience",
        example: "We had the time of our lives at the concert!",
        category: "experience"
    },
    {
        expression: "in one's spare time",
        meaning: "During free time; when not working",
        example: "She paints in her spare time.",
        category: "routine"
    },
    {
        expression: "turn back the clock",
        meaning: "To return to an earlier time; to make things like before",
        example: "If I could turn back the clock, I'd study harder.",
        category: "passage"
    },
    {
        expression: "beat the clock",
        meaning: "To finish before the deadline",
        example: "We managed to beat the clock and submit on time!",
        category: "timing"
    },
    {
        expression: "at all times",
        meaning: "Always; constantly",
        example: "Safety goggles must be worn at all times.",
        category: "duration"
    },
    {
        expression: "behind the times",
        meaning: "Old-fashioned; not keeping up with modern trends",
        example: "Their business practices are behind the times.",
        category: "historical"
    },
    {
        expression: "living on borrowed time",
        meaning: "Surviving longer than expected; time is running out",
        example: "After his diagnosis, he felt like he was living on borrowed time.",
        category: "passage"
    },
    {
        expression: "only time will tell",
        meaning: "The answer will become clear in the future",
        example: "Will the new strategy work? Only time will tell.",
        category: "passage"
    },
    {
        expression: "in the twinkling of an eye",
        meaning: "Very quickly; instantly",
        example: "The magician made the rabbit disappear in the twinkling of an eye.",
        category: "immediate"
    },
    {
        expression: "at this point in time",
        meaning: "Now; at the present moment",
        example: "At this point in time, we don't have enough information.",
        category: "immediate"
    },
    {
        expression: "time is money",
        meaning: "Time is valuable and shouldn't be wasted",
        example: "Don't delay the meeting—time is money!",
        category: "opportunity"
    },
    {
        expression: "mark time",
        meaning: "To wait without making progress",
        example: "We're just marking time until the manager returns.",
        category: "passage"
    }
];

// Category information
const categories = {
    immediate: { name: "Immediate/Present", icon: "⚡", color: "#ef4444" },
    future: { name: "Future", icon: "🔮", color: "#3b82f6" },
    past: { name: "Past", icon: "📜", color: "#8b5cf6" },
    duration: { name: "Duration", icon: "⏱️", color: "#10b981" },
    frequency: { name: "Frequency", icon: "🔄", color: "#f59e0b" },
    timing: { name: "Timing/Punctuality", icon: "⏰", color: "#ec4899" },
    passage: { name: "Time Passage", icon: "⌛", color: "#6366f1" },
    specific: { name: "Specific Times", icon: "🌅", color: "#14b8a6" },
    opportunity: { name: "Opportunities", icon: "🎯", color: "#a855f7" },
    historical: { name: "Historical", icon: "🏛️", color: "#84cc16" },
    urgency: { name: "Urgency", icon: "🚨", color: "#dc2626" },
    routine: { name: "Routine", icon: "📅", color: "#06b6d4" },
    experience: { name: "Experience", icon: "🎊", color: "#f97316" }
};

// State management
let currentFilter = 'all';
let currentSearch = '';
let learnedExpressions = new Set(JSON.parse(localStorage.getItem('learnedExpressions') || '[]'));
let currentFlashcardIndex = 0;
let flashcardDeck = [...timeExpressions];
let quizQuestions = [];
let currentQuizIndex = 0;
let quizScore = 0;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
});

function initializeApp() {
    updateStats();
    renderExpressions();
    renderCategories();
    populateCategoryFilter();
    initializeFlashcards();
}

function setupEventListeners() {
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Search and filter
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    document.getElementById('categoryFilter').addEventListener('change', handleFilter);

    // Flashcard controls
    document.getElementById('flashcard').addEventListener('click', flipFlashcard);
    document.getElementById('prevCard').addEventListener('click', previousFlashcard);
    document.getElementById('nextCard').addEventListener('click', nextFlashcard);
    document.getElementById('shuffleCards').addEventListener('click', shuffleFlashcards);

    // Quiz controls
    document.getElementById('startQuiz').addEventListener('click', startQuiz);
    document.getElementById('retakeQuiz').addEventListener('click', startQuiz);
    document.getElementById('backToBrowse').addEventListener('click', () => switchTab('browse'));
}

function switchTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    // Update tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.toggle('active', content.id === tabName);
    });

    // Special handling for flashcards tab
    if (tabName === 'flashcards') {
        updateFlashcard();
    }
}

function handleSearch(e) {
    currentSearch = e.target.value.toLowerCase();
    renderExpressions();
}

function handleFilter(e) {
    currentFilter = e.target.value;
    renderExpressions();
}

function getFilteredExpressions() {
    return timeExpressions.filter(expr => {
        const matchesSearch = expr.expression.toLowerCase().includes(currentSearch) ||
                            expr.meaning.toLowerCase().includes(currentSearch) ||
                            expr.example.toLowerCase().includes(currentSearch);
        const matchesCategory = currentFilter === 'all' || expr.category === currentFilter;
        return matchesSearch && matchesCategory;
    });
}

function renderExpressions() {
    const container = document.getElementById('expressionsList');
    const filtered = getFilteredExpressions();

    if (filtered.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 40px;">No expressions found. Try a different search or filter.</p>';
        return;
    }

    container.innerHTML = filtered.map(expr => {
        const isLearned = learnedExpressions.has(expr.expression);
        return `
            <div class="expression-card ${isLearned ? 'learned' : ''}">
                <span class="expression-category" style="background: ${categories[expr.category].color}">
                    ${categories[expr.category].icon} ${categories[expr.category].name}
                </span>
                <h3 class="expression-title">${expr.expression}</h3>
                <p class="expression-meaning">${expr.meaning}</p>
                <p class="expression-example">"${expr.example}"</p>
                <button class="mark-learned ${isLearned ? 'learned' : ''}"
                        onclick="toggleLearned('${expr.expression.replace(/'/g, "\\'")}')">
                    ${isLearned ? '✓ Learned' : 'Mark as Learned'}
                </button>
            </div>
        `;
    }).join('');
}

function renderCategories() {
    const container = document.getElementById('categoriesGrid');
    const categoryCounts = {};

    // Count expressions per category
    timeExpressions.forEach(expr => {
        categoryCounts[expr.category] = (categoryCounts[expr.category] || 0) + 1;
    });

    container.innerHTML = Object.entries(categories).map(([key, cat]) => `
        <div class="category-card" onclick="filterByCategory('${key}')">
            <div class="category-icon">${cat.icon}</div>
            <h3 class="category-name">${cat.name}</h3>
            <p class="category-count">${categoryCounts[key] || 0} expressions</p>
        </div>
    `).join('');
}

function populateCategoryFilter() {
    const select = document.getElementById('categoryFilter');
    select.innerHTML = '<option value="all">All Categories</option>' +
        Object.entries(categories).map(([key, cat]) =>
            `<option value="${key}">${cat.icon} ${cat.name}</option>`
        ).join('');
}

function filterByCategory(category) {
    currentFilter = category;
    document.getElementById('categoryFilter').value = category;
    switchTab('browse');
    renderExpressions();
}

function toggleLearned(expression) {
    if (learnedExpressions.has(expression)) {
        learnedExpressions.delete(expression);
    } else {
        learnedExpressions.add(expression);
    }
    localStorage.setItem('learnedExpressions', JSON.stringify([...learnedExpressions]));
    updateStats();
    renderExpressions();
}

function updateStats() {
    document.getElementById('totalExpressions').textContent = timeExpressions.length;
    document.getElementById('learned').textContent = learnedExpressions.size;
    const progress = Math.round((learnedExpressions.size / timeExpressions.length) * 100);
    document.getElementById('progress').textContent = progress + '%';
}

// Flashcard functionality
function initializeFlashcards() {
    updateFlashcard();
}

function updateFlashcard() {
    if (flashcardDeck.length === 0) return;

    const expr = flashcardDeck[currentFlashcardIndex];
    document.getElementById('flashcardExpression').textContent = expr.expression;
    document.getElementById('flashcardMeaning').textContent = expr.meaning;
    document.getElementById('flashcardExample').textContent = `"${expr.example}"`;
    document.getElementById('cardCounter').textContent =
        `${currentFlashcardIndex + 1} / ${flashcardDeck.length}`;

    // Remove flip
    document.getElementById('flashcard').classList.remove('flipped');
}

function flipFlashcard() {
    document.getElementById('flashcard').classList.toggle('flipped');
}

function previousFlashcard() {
    currentFlashcardIndex = (currentFlashcardIndex - 1 + flashcardDeck.length) % flashcardDeck.length;
    updateFlashcard();
}

function nextFlashcard() {
    currentFlashcardIndex = (currentFlashcardIndex + 1) % flashcardDeck.length;
    updateFlashcard();
}

function shuffleFlashcards() {
    flashcardDeck = [...timeExpressions].sort(() => Math.random() - 0.5);
    currentFlashcardIndex = 0;
    updateFlashcard();
}

// Quiz functionality
function startQuiz() {
    // Generate 10 random questions
    quizQuestions = [...timeExpressions]
        .sort(() => Math.random() - 0.5)
        .slice(0, 10);

    currentQuizIndex = 0;
    quizScore = 0;

    document.getElementById('quizStart').classList.add('hidden');
    document.getElementById('quizResults').classList.add('hidden');
    document.getElementById('quizQuestion').classList.remove('hidden');

    showQuizQuestion();
}

function showQuizQuestion() {
    if (currentQuizIndex >= quizQuestions.length) {
        showQuizResults();
        return;
    }

    const question = quizQuestions[currentQuizIndex];
    document.getElementById('questionExpression').textContent = question.expression;
    document.getElementById('quizProgress').textContent =
        `Question ${currentQuizIndex + 1}/${quizQuestions.length}`;
    document.getElementById('quizScore').textContent =
        `Score: ${quizScore}/${currentQuizIndex}`;

    // Generate wrong answers
    const wrongAnswers = timeExpressions
        .filter(e => e.expression !== question.expression)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(e => e.meaning);

    // Combine and shuffle
    const allAnswers = [question.meaning, ...wrongAnswers]
        .sort(() => Math.random() - 0.5);

    // Render options
    const optionsContainer = document.getElementById('quizOptions');
    optionsContainer.innerHTML = allAnswers.map(answer => `
        <button class="quiz-option" onclick="checkAnswer('${answer.replace(/'/g, "\\'")}', '${question.meaning.replace(/'/g, "\\'")}')">
            ${answer}
        </button>
    `).join('');
}

function checkAnswer(selected, correct) {
    const options = document.querySelectorAll('.quiz-option');

    options.forEach(option => {
        option.classList.add('disabled');
        const optionText = option.textContent.trim();

        if (optionText === correct) {
            option.classList.add('correct');
        } else if (optionText === selected && selected !== correct) {
            option.classList.add('incorrect');
        }
    });

    if (selected === correct) {
        quizScore++;
    }

    // Move to next question after a delay
    setTimeout(() => {
        currentQuizIndex++;
        showQuizQuestion();
    }, 1500);
}

function showQuizResults() {
    document.getElementById('quizQuestion').classList.add('hidden');
    document.getElementById('quizResults').classList.remove('hidden');
    document.getElementById('finalScore').textContent =
        `${quizScore}/${quizQuestions.length} (${Math.round((quizScore/quizQuestions.length) * 100)}%)`;
}
