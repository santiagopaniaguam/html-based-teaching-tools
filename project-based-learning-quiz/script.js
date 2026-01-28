const questions = [
    {
        question: "What type of learning resources do you prefer when starting a new project?",
        answers: [
            { text: "Step-by-step tutorials and guided courses", type: "tutorial-driven" },
            { text: "Books, articles, and self-guided exploration", type: "reading-driven" },
            { text: "Video lessons and demonstrations", type: "video-guided" }
        ]
    },
    {
        question: "How do you stay motivated when learning alone?",
        answers: [
            { text: "Sharing my progress with others publicly", type: "public" },
            { text: "Setting personal goals and tracking them privately", type: "private" },
            { text: "Seeing quick, tangible results from my efforts", type: "results-driven" }
        ]
    },
    {
        question: "When you encounter a challenge or don't understand something, what do you do?",
        answers: [
            { text: "Research thoroughly until I understand it completely", type: "researcher" },
            { text: "Experiment with different approaches to figure it out", type: "experimenter" },
            { text: "Look for examples and model my work after them", type: "example-based" }
        ]
    },
    {
        question: "How do you prefer to plan your learning projects?",
        answers: [
            { text: "Create a detailed plan before starting", type: "planner" },
            { text: "Jump in and figure things out as I go", type: "action-taker" },
            { text: "Start with a rough outline and adapt along the way", type: "iterative" }
        ]
    },
    {
        question: "What project scope appeals to you most?",
        answers: [
            { text: "Small, focused projects that teach one skill well", type: "focused" },
            { text: "Large, ambitious projects that integrate many skills", type: "comprehensive" },
            { text: "Recreating existing work to understand how it's done", type: "reproduction-based" }
        ]
    },
    {
        question: "How do you prefer to learn new concepts?",
        answers: [
            { text: "Study the theory and fundamentals first", type: "theory-first" },
            { text: "Jump into practice and learn by doing", type: "practice-first" },
            { text: "Follow a structured curriculum or program", type: "curriculum-based" }
        ]
    },
    {
        question: "What matters most to you in your learning journey?",
        answers: [
            { text: "Creating impressive work to showcase my skills", type: "showcase-focused" },
            { text: "Achieving deep understanding and mastery", type: "mastery-focused" },
            { text: "Solving real problems or creating useful things", type: "utility-focused" }
        ]
    },
    {
        question: "How do you manage your time when working on learning projects?",
        answers: [
            { text: "Set dedicated time blocks with strict schedules", type: "scheduled" },
            { text: "Work whenever I have time or feel inspired", type: "flexible" },
            { text: "Make daily progress with consistent small sessions", type: "consistent" }
        ]
    }
];

const approaches = {
    "Structured Course Follower": {
        description: "You learn best by following comprehensive, structured courses and tutorials. You appreciate clear guidance and prefer having a defined path through your learning journey.",
        tips: [
            "Enroll in online courses on platforms like Coursera, Udemy, or Skillshare",
            "Complete one course fully before moving to the next topic",
            "Take detailed notes and create personal study guides",
            "Practice by recreating course examples with your own variations",
            "Join course communities to discuss concepts with fellow learners"
        ],
        keywords: ["tutorial-driven", "video-guided", "curriculum-based", "theory-first", "scheduled"]
    },
    "Independent Researcher": {
        description: "You thrive on reading extensively and piecing together knowledge from multiple sources. You enjoy the challenge of self-directed exploration and discovery.",
        tips: [
            "Read books, articles, and research papers on your topic",
            "Create your own concept maps and knowledge connections",
            "Keep a personal learning journal or digital notebook",
            "Build projects that test your understanding of concepts",
            "Gradually increase the complexity of what you tackle"
        ],
        keywords: ["reading-driven", "researcher", "theory-first", "mastery-focused", "planner"]
    },
    "Learn-in-Public Practitioner": {
        description: "You stay motivated by sharing your learning journey publicly. Social accountability and community engagement drive your progress and commitment.",
        tips: [
            "Share daily updates about what you're learning on social media",
            "Write blog posts or make videos documenting your projects",
            "Join online communities related to your learning topic",
            "Teach what you learn to reinforce your understanding",
            "Create projects that others can learn from or use"
        ],
        keywords: ["public", "showcase-focused", "results-driven", "consistent", "practice-first"]
    },
    "Action-First Learner": {
        description: "You learn by doing and prefer to jump into projects immediately. You figure things out through hands-on experimentation and aren't afraid to make mistakes.",
        tips: [
            "Start creating immediately, even before you feel ready",
            "Learn techniques and theory as you need them for your project",
            "Embrace mistakes as valuable learning opportunities",
            "Create multiple small projects rather than one large one",
            "Focus on finishing projects quickly, then improving them"
        ],
        keywords: ["action-taker", "practice-first", "experimenter", "results-driven", "iterative"]
    },
    "Master Copyist": {
        description: "You learn effectively by studying and recreating existing work. Understanding how experts do things helps you develop your own skills and style.",
        tips: [
            "Find excellent examples of what you want to create",
            "Recreate them step-by-step to understand the process",
            "Analyze why certain choices were made",
            "After copying, modify the work to make it your own",
            "Keep a reference collection of inspiring examples"
        ],
        keywords: ["reproduction-based", "example-based", "practice-first", "showcase-focused", "focused"]
    },
    "Deep Study Specialist": {
        description: "You focus on mastering your subject deeply rather than rushing through many topics. You value thorough understanding and expertise over quick results.",
        tips: [
            "Choose one area and commit to mastering it completely",
            "Study foundational concepts in depth before advancing",
            "Create increasingly complex projects with the same subject",
            "Read advanced materials and explore edge cases",
            "Take time to fully understand before moving forward"
        ],
        keywords: ["mastery-focused", "theory-first", "comprehensive", "planner", "private"]
    },
    "Problem Solver": {
        description: "You're motivated by solving real problems you personally face. Your learning is driven by practical needs and creating useful solutions.",
        tips: [
            "Identify problems or needs in your daily life",
            "Learn skills specifically to solve those problems",
            "Create practical solutions you'll actually use",
            "Start simple and add improvements as you learn more",
            "Let real-world constraints guide your learning"
        ],
        keywords: ["utility-focused", "practice-first", "action-taker", "iterative", "flexible"]
    },
    "Micro-Project Maven": {
        description: "You learn best through small, focused projects that teach specific skills. You prefer clarity and simplicity, building confidence through frequent completions.",
        tips: [
            "Break learning into tiny, achievable projects",
            "Complete projects in 1-3 days for quick wins",
            "Create a collection of many small, polished pieces",
            "Master basics thoroughly before advancing",
            "Use each project to practice one specific skill"
        ],
        keywords: ["focused", "results-driven", "consistent", "tutorial-driven", "scheduled"]
    },
    "Flexible Explorer": {
        description: "You learn at your own rhythm without strict schedules. You follow your curiosity and work when inspired, trusting your natural learning pace.",
        tips: [
            "Keep multiple interests active and switch based on mood",
            "Don't force yourself - learn when you feel motivated",
            "Explore related topics when they spark your curiosity",
            "Save interesting resources for when you're ready",
            "Trust that your unique path will lead to learning"
        ],
        keywords: ["flexible", "experimenter", "private", "reading-driven", "iterative"]
    },
    "Comprehensive Creator": {
        description: "You prefer building complete, ambitious projects that integrate multiple skills. You enjoy the complexity and depth of substantial learning challenges.",
        tips: [
            "Plan larger projects that take weeks or months to complete",
            "Combine multiple skills and techniques in one project",
            "Focus on creating high-quality, complete work",
            "Document your process and decisions throughout",
            "Build projects you can showcase and be proud of"
        ],
        keywords: ["comprehensive", "planner", "showcase-focused", "curriculum-based", "scheduled"]
    }
};

let currentQuestion = 0;
let answers = [];

const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progress = document.getElementById('progress');
const quizContainer = document.getElementById('quiz-container');
const resultContainer = document.getElementById('result-container');
const restartBtn = document.getElementById('restart-btn');

function loadQuestion() {
    const question = questions[currentQuestion];
    questionText.textContent = question.question;
    answersContainer.innerHTML = '';

    question.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer.text;

        if (answers[currentQuestion] === index) {
            button.classList.add('selected');
        }

        button.addEventListener('click', () => selectAnswer(index));
        answersContainer.appendChild(button);
    });

    updateProgress();
    updateNavigation();
}

function selectAnswer(index) {
    answers[currentQuestion] = index;

    const buttons = answersContainer.querySelectorAll('.answer-btn');
    buttons.forEach((btn, i) => {
        btn.classList.toggle('selected', i === index);
    });

    nextBtn.disabled = false;
}

function updateProgress() {
    const progressPercent = ((currentQuestion + 1) / questions.length) * 100;
    progress.style.width = progressPercent + '%';
}

function updateNavigation() {
    prevBtn.disabled = currentQuestion === 0;

    if (currentQuestion === questions.length - 1) {
        nextBtn.textContent = 'See Results';
    } else {
        nextBtn.textContent = 'Next';
    }

    nextBtn.disabled = answers[currentQuestion] === undefined;
}

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        showResults();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

function calculateResult() {
    const answerTypes = {};

    answers.forEach((answerIndex, questionIndex) => {
        const answerType = questions[questionIndex].answers[answerIndex].type;
        answerTypes[answerType] = (answerTypes[answerType] || 0) + 1;
    });

    let bestMatch = null;
    let highestScore = 0;

    for (const [approachName, approachData] of Object.entries(approaches)) {
        let score = 0;
        approachData.keywords.forEach(keyword => {
            score += answerTypes[keyword] || 0;
        });

        if (score > highestScore) {
            highestScore = score;
            bestMatch = approachName;
        }
    }

    return bestMatch || "Flexible Self-Pacer";
}

function showResults() {
    const result = calculateResult();
    const approach = approaches[result];

    document.getElementById('result-title').textContent = result;
    document.getElementById('result-description').textContent = approach.description;

    const tipsHtml = `
        <h3>Recommended Tips:</h3>
        <ul>
            ${approach.tips.map(tip => `<li>${tip}</li>`).join('')}
        </ul>
    `;
    document.getElementById('result-tips').innerHTML = tipsHtml;

    quizContainer.classList.add('hidden');
    resultContainer.classList.remove('hidden');
}

function restartQuiz() {
    currentQuestion = 0;
    answers = [];
    resultContainer.classList.add('hidden');
    quizContainer.classList.remove('hidden');
    loadQuestion();
}

prevBtn.addEventListener('click', previousQuestion);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

loadQuestion();
