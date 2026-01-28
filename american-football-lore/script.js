// Navigation System
const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');

navButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetSection = button.getAttribute('data-section');
        navigateTo(targetSection);
    });
});

function navigateTo(sectionId) {
    // Update sections
    sections.forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');

    // Update nav buttons
    navButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-section') === sectionId) {
            btn.classList.add('active');
        }
    });

    // Reset quiz if navigating away
    if (sectionId !== 'quiz') {
        resetQuiz();
    }

    // Hide topic detail if navigating away from learn
    if (sectionId !== 'learn') {
        hideTopic();
    }
}

// American Football Lore Content
const topicsData = {
    origins: {
        title: "Origins of the Game",
        icon: "📜",
        content: `
            <h3>Origins of American Football</h3>
            <p>American football evolved from rugby and association football (soccer) in the late 19th century. The first game resembling modern football was played between Rutgers and Princeton on November 6, 1869.</p>
            <p>Key milestones in football's evolution:</p>
            <ul>
                <li><strong>1869:</strong> First college football game between Rutgers and Princeton</li>
                <li><strong>1876:</strong> Walter Camp, the "Father of American Football," begins implementing rule changes</li>
                <li><strong>1880s:</strong> Introduction of the line of scrimmage and downs system</li>
                <li><strong>1882:</strong> Down-and-distance rules established (3 downs to gain 5 yards)</li>
                <li><strong>1906:</strong> Forward pass legalized to reduce injuries and open up the game</li>
                <li><strong>1920:</strong> American Professional Football Association formed (later became NFL)</li>
                <li><strong>1922:</strong> NFL officially adopts its name</li>
            </ul>
            <p>The game transformed from a rugby-like scrum into the strategic, forward-passing game we know today through numerous rule changes aimed at improving safety and entertainment value.</p>
        `
    },
    superbowl: {
        title: "Super Bowl History",
        icon: "🏆",
        content: `
            <h3>The Super Bowl: America's Biggest Game</h3>
            <p>The Super Bowl is the championship game of the National Football League (NFL) and has become an unofficial American holiday watched by over 100 million viewers annually.</p>
            <p>Historic Super Bowl moments:</p>
            <ul>
                <li><strong>Super Bowl I (1967):</strong> Green Bay Packers defeat Kansas City Chiefs 35-10</li>
                <li><strong>Super Bowl III (1969):</strong> Joe Namath guarantees and delivers Jets victory over Colts</li>
                <li><strong>Super Bowl XIII (1979):</strong> Steelers beat Cowboys 35-31 in classic matchup</li>
                <li><strong>Super Bowl XXV (1991):</strong> Bills miss game-winning field goal by inches, Giants win 20-19</li>
                <li><strong>Super Bowl XLII (2008):</strong> Giants upset undefeated Patriots 17-14 with helmet catch</li>
                <li><strong>Super Bowl XLIX (2015):</strong> Patriots intercept at goal line to beat Seahawks 28-24</li>
                <li><strong>Super Bowl LI (2017):</strong> Patriots overcome 28-3 deficit to beat Falcons in OT</li>
            </ul>
            <p>Most Super Bowl victories: New England Patriots and Pittsburgh Steelers (6 each). Tom Brady holds the record for most Super Bowl wins by a player (7).</p>
            <p>The Super Bowl has grown beyond sports into a cultural phenomenon, with the halftime show and commercials becoming major entertainment events.</p>
        `
    },
    legends: {
        title: "Legendary Players",
        icon: "⭐",
        content: `
            <h3>Icons Who Shaped the Game</h3>
            <p>American football has been defined by extraordinary athletes whose talent, leadership, and impact transcended the sport.</p>
            <ul>
                <li><strong>Jim Brown (RB):</strong> Dominated 1950s-60s, retired as all-time leading rusher despite only 9 seasons</li>
                <li><strong>Johnny Unitas (QB):</strong> Revolutionized quarterback play in 1950s-60s, 47-game touchdown streak</li>
                <li><strong>Joe Montana (QB):</strong> "Joe Cool" won 4 Super Bowls, never threw interception in Super Bowl</li>
                <li><strong>Jerry Rice (WR):</strong> Greatest receiver ever, holds records for receptions, yards, and touchdowns</li>
                <li><strong>Lawrence Taylor (LB):</strong> Redefined linebacker position, revolutionized pass rushing</li>
                <li><strong>Barry Sanders (RB):</strong> Most elusive runner ever, retired early while still in prime</li>
                <li><strong>Reggie White (DE):</strong> "Minister of Defense," one of greatest defensive players ever</li>
                <li><strong>Peyton Manning (QB):</strong> 5x MVP, revolutionized offense with pre-snap adjustments</li>
                <li><strong>Tom Brady (QB):</strong> 7x Super Bowl champion, greatest winner in NFL history</li>
                <li><strong>Walter Payton (RB):</strong> "Sweetness," combined grace, power, and durability</li>
            </ul>
            <p>These legends didn't just excel statistically—they changed how the game was played and inspired generations of players.</p>
        `
    },
    positions: {
        title: "Positions & Roles",
        icon: "🎯",
        content: `
            <h3>Understanding Football Positions</h3>
            <p>Football is the ultimate team game, with 11 players per side each having specialized roles.</p>

            <p><strong>Offensive Positions:</strong></p>
            <ul>
                <li><strong>Quarterback (QB):</strong> Field general who throws passes and calls plays</li>
                <li><strong>Running Back (RB):</strong> Carries the ball, catches passes, blocks for QB</li>
                <li><strong>Wide Receiver (WR):</strong> Speed and hands specialist who catches passes</li>
                <li><strong>Tight End (TE):</strong> Hybrid blocker and receiver</li>
                <li><strong>Offensive Line:</strong> Five players (center, guards, tackles) who protect QB and create running lanes</li>
            </ul>

            <p><strong>Defensive Positions:</strong></p>
            <ul>
                <li><strong>Defensive Line (DE/DT):</strong> Rush the passer and stop the run</li>
                <li><strong>Linebacker (LB):</strong> Versatile defenders who stop runs, rush passer, cover receivers</li>
                <li><strong>Cornerback (CB):</strong> Cover wide receivers, prevent deep passes</li>
                <li><strong>Safety (S):</strong> Last line of defense, versatile coverage defenders</li>
            </ul>

            <p><strong>Special Teams:</strong></p>
            <ul>
                <li><strong>Kicker (K):</strong> Field goals and kickoffs</li>
                <li><strong>Punter (P):</strong> Punts on fourth down</li>
                <li><strong>Long Snapper:</strong> Specialized center for punts and field goals</li>
            </ul>

            <p>Modern football features specialized roles within positions, with nickel and dime packages on defense, and various receiver and back formations on offense.</p>
        `
    },
    rivalries: {
        title: "Historic Rivalries",
        icon: "⚔️",
        content: `
            <h3>The Greatest Team Rivalries</h3>
            <p>Some of the most intense and enduring rivalries in sports exist in the NFL, spanning decades of competition.</p>
            <ul>
                <li><strong>Green Bay Packers vs Chicago Bears:</strong> The NFL's oldest rivalry (since 1921), over 200 meetings</li>
                <li><strong>Dallas Cowboys vs Washington Commanders:</strong> NFC East blood feud since 1960s</li>
                <li><strong>Pittsburgh Steelers vs Baltimore Ravens:</strong> Hard-hitting AFC North battles</li>
                <li><strong>San Francisco 49ers vs Dallas Cowboys:</strong> 1980s-90s NFC Championship showdowns</li>
                <li><strong>Oakland/Las Vegas Raiders vs Kansas City Chiefs:</strong> AFC West hatred since 1960s</li>
                <li><strong>New York Giants vs Philadelphia Eagles:</strong> NFC East intensity</li>
                <li><strong>New England Patriots vs New York Jets:</strong> AFC East rivalry with Jets' guarantee</li>
                <li><strong>Cleveland Browns vs Pittsburgh Steelers:</strong> Blue-collar AFC North battle</li>
            </ul>
            <p>These rivalries feature geographical proximity, playoff history, controversial moments, and decades of competitive games that create intense fan passion and memorable moments.</p>
            <p>Rivalry games often transcend regular season records, with teams elevating their play when facing their hated opponents.</p>
        `
    },
    moments: {
        title: "Iconic Moments",
        icon: "⚡",
        content: `
            <h3>Unforgettable Plays and Games</h3>
            <p>Certain moments in football history have become legendary, replayed and discussed for generations.</p>
            <ul>
                <li><strong>The Immaculate Reception (1972):</strong> Franco Harris's miraculous catch for Steelers beats Raiders in playoffs</li>
                <li><strong>The Catch (1982):</strong> Dwight Clark's leaping TD catch gives 49ers NFC Championship</li>
                <li><strong>The Music City Miracle (2000):</strong> Titans' lateral kickoff return beats Bills in playoffs</li>
                <li><strong>The Helmet Catch (2008):</strong> David Tyree's incredible catch helps Giants upset undefeated Patriots</li>
                <li><strong>The Fail Mary (2012):</strong> Controversial Hail Mary touchdown by Seahawks over Packers</li>
                <li><strong>28-3 Comeback (2017):</strong> Patriots overcome largest Super Bowl deficit to beat Falcons in OT</li>
                <li><strong>Minneapolis Miracle (2018):</strong> Stefon Diggs's walk-off touchdown catch beats Saints</li>
                <li><strong>Philly Special (2018):</strong> Eagles' trick play TD to QB in Super Bowl LII</li>
                <li><strong>The Drive (1987):</strong> John Elway leads 98-yard TD drive to tie AFC Championship</li>
                <li><strong>The Ice Bowl (1967):</strong> Packers beat Cowboys -13°F for NFL Championship</li>
            </ul>
            <p>These moments combine skill, luck, drama, and stakes to create unforgettable memories that define football history.</p>
        `
    }
};

// Topic Navigation
function showTopic(topicKey) {
    const topic = topicsData[topicKey];
    const topicDetail = document.getElementById('topic-detail');
    const topicContent = document.getElementById('topic-content');
    const topicsGrid = document.querySelector('.topics-grid');

    topicContent.innerHTML = topic.content;
    topicsGrid.style.display = 'none';
    topicDetail.style.display = 'block';
}

function hideTopic() {
    const topicDetail = document.getElementById('topic-detail');
    const topicsGrid = document.querySelector('.topics-grid');

    topicsGrid.style.display = 'grid';
    topicDetail.style.display = 'none';
}

// Quiz System
const quizQuestions = [
    {
        question: "When was the first college football game played?",
        answers: ["1869", "1876", "1882", "1920"],
        correct: 0
    },
    {
        question: "Who is known as the 'Father of American Football'?",
        answers: ["Jim Brown", "Walter Camp", "Johnny Unitas", "Vince Lombardi"],
        correct: 1
    },
    {
        question: "In what year was the first Super Bowl played?",
        answers: ["1960", "1967", "1970", "1975"],
        correct: 1
    },
    {
        question: "Which team won Super Bowl I?",
        answers: ["Kansas City Chiefs", "Dallas Cowboys", "Green Bay Packers", "New York Jets"],
        correct: 2
    },
    {
        question: "Who holds the record for most Super Bowl wins by a player?",
        answers: ["Joe Montana", "Terry Bradshaw", "Tom Brady", "Peyton Manning"],
        correct: 2
    },
    {
        question: "What position does the QB stand for?",
        answers: ["Quick Back", "Quarterback", "Quarter Blocker", "Quicker Base"],
        correct: 1
    },
    {
        question: "Which legendary receiver holds the all-time records for receptions, yards, and touchdowns?",
        answers: ["Randy Moss", "Jerry Rice", "Terrell Owens", "Calvin Johnson"],
        correct: 1
    },
    {
        question: "What is the oldest rivalry in the NFL?",
        answers: ["Cowboys vs Washington", "Steelers vs Ravens", "Packers vs Bears", "49ers vs Cowboys"],
        correct: 2
    },
    {
        question: "When was the forward pass legalized in football?",
        answers: ["1882", "1895", "1906", "1920"],
        correct: 2
    },
    {
        question: "Which famous play is known as 'The Immaculate Reception'?",
        answers: ["Franco Harris's catch in 1972", "The Catch by Dwight Clark", "Helmet Catch", "Philly Special"],
        correct: 0
    },
    {
        question: "How many Super Bowl championships did Tom Brady win?",
        answers: ["5", "6", "7", "8"],
        correct: 2
    },
    {
        question: "What defensive position is known as the 'last line of defense'?",
        answers: ["Linebacker", "Cornerback", "Safety", "Defensive End"],
        correct: 2
    },
    {
        question: "In Super Bowl LI, the Patriots overcame what deficit to beat the Falcons?",
        answers: ["21-3", "24-3", "28-3", "31-3"],
        correct: 2
    },
    {
        question: "Which player was known as 'Sweetness'?",
        answers: ["Barry Sanders", "Walter Payton", "Jim Brown", "Emmitt Smith"],
        correct: 1
    },
    {
        question: "What year did the NFL officially adopt its name?",
        answers: ["1920", "1922", "1925", "1930"],
        correct: 1
    }
];

let currentQuestion = 0;
let userAnswers = [];
let score = 0;

function startQuiz() {
    currentQuestion = 0;
    userAnswers = [];
    score = 0;

    document.getElementById('quiz-start').style.display = 'none';
    document.getElementById('quiz-results').style.display = 'none';
    document.getElementById('quiz-container').style.display = 'block';

    loadQuestion();
}

function loadQuestion() {
    const question = quizQuestions[currentQuestion];

    document.getElementById('question-number').textContent = `Question ${currentQuestion + 1} of ${quizQuestions.length}`;
    document.getElementById('question-text').textContent = question.question;

    const progressPercent = ((currentQuestion) / quizQuestions.length) * 100;
    document.getElementById('progress-fill').style.width = progressPercent + '%';

    const answersContainer = document.getElementById('answers-container');
    answersContainer.innerHTML = '';

    question.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer;
        button.onclick = () => selectAnswer(index);
        answersContainer.appendChild(button);
    });

    document.getElementById('next-btn').disabled = true;
}

function selectAnswer(answerIndex) {
    const buttons = document.querySelectorAll('.answer-btn');
    buttons.forEach(btn => btn.classList.remove('selected'));
    buttons[answerIndex].classList.add('selected');

    userAnswers[currentQuestion] = answerIndex;
    document.getElementById('next-btn').disabled = false;
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    score = 0;
    quizQuestions.forEach((question, index) => {
        if (userAnswers[index] === question.correct) {
            score++;
        }
    });

    const percentage = Math.round((score / quizQuestions.length) * 100);
    const passed = percentage >= 70;

    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('quiz-results').style.display = 'block';

    const resultsIcon = document.getElementById('results-icon');
    const resultsTitle = document.getElementById('results-title');
    const scoreText = document.getElementById('score-text');
    const resultsMessage = document.getElementById('results-message');

    if (passed) {
        resultsIcon.textContent = '🏆';
        resultsTitle.textContent = 'Congratulations!';
        scoreText.textContent = `${percentage}%`;
        scoreText.className = 'score-display pass';
        resultsMessage.textContent = `You scored ${score} out of ${quizQuestions.length} correct! You've mastered American football lore!`;
    } else {
        resultsIcon.textContent = '📚';
        resultsTitle.textContent = 'Keep Learning!';
        scoreText.textContent = `${percentage}%`;
        scoreText.className = 'score-display fail';
        resultsMessage.textContent = `You scored ${score} out of ${quizQuestions.length}. Review the learning materials and try again to improve your score!`;
    }
}

function resetQuiz() {
    document.getElementById('quiz-start').style.display = 'block';
    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('quiz-results').style.display = 'none';
}
