// Tab functionality
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.dataset.tab;

        // Remove active class from all tabs and contents
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));

        // Add active class to clicked tab and corresponding content
        btn.classList.add('active');
        document.getElementById(tabName).classList.add('active');
    });
});

// Layer completion tracking
const completedLayers = new Set();
const completeBtns = document.querySelectorAll('.complete-btn');

completeBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const layerNum = this.dataset.layer;
        const layerCard = this.closest('.layer-card');

        if (!completedLayers.has(layerNum)) {
            completedLayers.add(layerNum);
            layerCard.classList.add('completed');
            this.classList.add('completed');
            this.textContent = 'Completed';
            updateProgress();
        }
    });
});

function updateProgress() {
    const total = 5;
    const completed = completedLayers.size;
    const percentage = (completed / total) * 100;

    document.getElementById('progressFill').style.width = percentage + '%';
    document.getElementById('progressText').textContent = `${completed}/${total}`;
}

// Quiz Data
const questions = [
    // Layer 1: AI & ML
    {
        question: "Which learning method trains models on labeled data where the correct answer is provided?",
        options: [
            "Supervised Learning",
            "Unsupervised Learning",
            "Reinforcement Learning",
            "Transfer Learning"
        ],
        correct: 0,
        layer: "AI & ML",
        explanation: "Supervised learning uses labeled training data where each example includes the correct answer."
    },
    {
        question: "What type of learning involves an agent learning through trial and error with rewards or penalties?",
        options: [
            "Supervised Learning",
            "Deep Learning",
            "Reinforcement Learning",
            "Unsupervised Learning"
        ],
        correct: 2,
        layer: "AI & ML",
        explanation: "Reinforcement learning uses a reward-based system where agents learn optimal behaviors through trial and error."
    },
    {
        question: "What does NLP stand for in AI?",
        options: [
            "New Language Protocol",
            "Natural Language Processing",
            "Neural Learning Process",
            "Network Layer Programming"
        ],
        correct: 1,
        layer: "AI & ML",
        explanation: "NLP (Natural Language Processing) enables computers to understand, interpret, and generate human language."
    },

    // Layer 2: Deep Learning
    {
        question: "What architecture uses attention mechanisms and is the foundation of modern LLMs?",
        options: [
            "Recurrent Neural Networks",
            "Convolutional Neural Networks",
            "Transformers",
            "Deep Belief Networks"
        ],
        correct: 2,
        layer: "Deep Learning",
        explanation: "Transformers use attention mechanisms to process sequential data efficiently and are the foundation of models like GPT and BERT."
    },
    {
        question: "Which neural network architecture is specialized for processing image data?",
        options: [
            "Recurrent Neural Networks (RNNs)",
            "Convolutional Neural Networks (CNNs)",
            "Long Short-Term Memory (LSTM)",
            "Transformers"
        ],
        correct: 1,
        layer: "Deep Learning",
        explanation: "CNNs are specifically designed for grid-like data such as images, using convolutional layers to detect features."
    },
    {
        question: "What are LSTMs primarily used for?",
        options: [
            "Image classification",
            "Handling sequential data with long-term dependencies",
            "Generating random numbers",
            "Database management"
        ],
        correct: 1,
        layer: "Deep Learning",
        explanation: "LSTMs (Long Short-Term Memory networks) are designed to handle sequential data and remember long-term dependencies."
    },

    // Layer 3: Gen AI
    {
        question: "What is RAG in the context of Generative AI?",
        options: [
            "Random Algorithm Generation",
            "Retrieval Augmented Generation",
            "Rapid AI Growth",
            "Recursive Agent Gateway"
        ],
        correct: 1,
        layer: "Generative AI",
        explanation: "RAG (Retrieval Augmented Generation) enhances LLM outputs by retrieving relevant information from external knowledge bases."
    },
    {
        question: "What is the practice of crafting effective inputs to get desired outputs from AI models?",
        options: [
            "Model Training",
            "Data Engineering",
            "Prompt Engineering",
            "Neural Architecture"
        ],
        correct: 2,
        layer: "Generative AI",
        explanation: "Prompt Engineering is the art and science of designing effective prompts to get optimal responses from AI models."
    },
    {
        question: "What does TTS stand for in AI speech interfaces?",
        options: [
            "Text-to-Speech",
            "Time-to-Start",
            "Token-to-Sequence",
            "Training-to-Scale"
        ],
        correct: 0,
        layer: "Generative AI",
        explanation: "TTS (Text-to-Speech) converts written text into spoken audio, enabling voice-based AI interactions."
    },
    {
        question: "What is the term for AI generating false or nonsensical information?",
        options: [
            "Model drift",
            "Overfitting",
            "Hallucination",
            "Data poisoning"
        ],
        correct: 2,
        layer: "Generative AI",
        explanation: "Hallucination refers to when AI models generate plausible-sounding but false or nonsensical information."
    },

    // Layer 4: AI Agents
    {
        question: "What allows AI agents to access external tools and APIs beyond text generation?",
        options: [
            "Natural Language Processing",
            "Tool Use & Function Calling",
            "Deep Learning",
            "Supervised Learning"
        ],
        correct: 1,
        layer: "AI Agents",
        explanation: "Tool Use & Function Calling enables agents to interact with external systems, APIs, and tools to perform actions."
    },
    {
        question: "What is the process of breaking down complex objectives into smaller sub-tasks called?",
        options: [
            "Task Scheduling",
            "Goal Decomposition",
            "Agent Coordination",
            "Dynamic Tooling"
        ],
        correct: 1,
        layer: "AI Agents",
        explanation: "Goal Decomposition is the process of breaking complex goals into manageable, smaller sub-tasks."
    },
    {
        question: "What ensures human judgment is incorporated at critical decision points?",
        options: [
            "Autonomous Execution",
            "Tool Orchestration",
            "Human-in-the-Loop Oversight",
            "Agent Marketplaces"
        ],
        correct: 2,
        layer: "AI Agents",
        explanation: "Human-in-the-Loop Oversight ensures humans can review and approve critical decisions made by AI agents."
    },

    // Layer 5: Agentic AI
    {
        question: "What are ReAct, CoT, and ToT examples of in Agentic AI?",
        options: [
            "Programming languages",
            "Planning strategies",
            "Database systems",
            "Network protocols"
        ],
        correct: 1,
        layer: "Agentic AI",
        explanation: "ReAct (Reasoning and Acting), CoT (Chain of Thought), and ToT (Tree of Thoughts) are planning strategies used in Agentic AI."
    },
    {
        question: "What capability allows multiple AI agents to work together to solve complex problems?",
        options: [
            "Single-agent execution",
            "Multi-agent Collaboration",
            "Supervised Learning",
            "Function Calling"
        ],
        correct: 1,
        layer: "Agentic AI",
        explanation: "Multi-agent Collaboration enables multiple AI agents to coordinate and work together on complex problems."
    }
];

// Quiz State
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];
let quizActive = false;

// Quiz Elements
const startQuizBtn = document.getElementById('startQuiz');
const quizStart = document.getElementById('quizStart');
const quizQuestionsDiv = document.getElementById('quizQuestions');
const quizResults = document.getElementById('quizResults');
const questionContainer = document.getElementById('questionContainer');
const nextQuestionBtn = document.getElementById('nextQuestion');
const retakeQuizBtn = document.getElementById('retakeQuiz');
const reviewMaterialBtn = document.getElementById('reviewMaterial');

// Start Quiz
startQuizBtn.addEventListener('click', startQuiz);
retakeQuizBtn.addEventListener('click', startQuiz);

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    quizActive = true;

    quizStart.style.display = 'none';
    quizResults.style.display = 'none';
    quizQuestionsDiv.style.display = 'block';

    document.getElementById('totalQuestions').textContent = questions.length;
    document.getElementById('currentScore').textContent = '0';

    showQuestion();
}

function showQuestion() {
    const question = questions[currentQuestionIndex];
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;

    questionContainer.innerHTML = `
        <div class="question">${question.question}</div>
        <div class="options">
            ${question.options.map((option, index) => `
                <div class="option" data-index="${index}">
                    ${option}
                </div>
            `).join('')}
        </div>
    `;

    // Add click handlers to options
    const options = questionContainer.querySelectorAll('.option');
    options.forEach(option => {
        option.addEventListener('click', () => selectAnswer(option, question));
    });

    nextQuestionBtn.style.display = 'none';
}

function selectAnswer(selectedOption, question) {
    const options = questionContainer.querySelectorAll('.option');
    const selectedIndex = parseInt(selectedOption.dataset.index);
    const correctIndex = question.correct;

    // Disable all options
    options.forEach(opt => {
        opt.classList.add('disabled');
        opt.style.pointerEvents = 'none';
    });

    // Mark correct and incorrect answers
    options[correctIndex].classList.add('correct');

    if (selectedIndex === correctIndex) {
        score++;
        document.getElementById('currentScore').textContent = score;
        showFeedback(true, question.explanation);
    } else {
        selectedOption.classList.add('incorrect');
        showFeedback(false, question.explanation);
    }

    // Record answer
    userAnswers.push({
        question: question.question,
        selected: selectedIndex,
        correct: correctIndex,
        layer: question.layer,
        isCorrect: selectedIndex === correctIndex
    });

    // Show next button
    nextQuestionBtn.style.display = 'inline-block';
}

function showFeedback(isCorrect, explanation) {
    const feedbackDiv = document.createElement('div');
    feedbackDiv.className = `feedback ${isCorrect ? 'correct' : 'incorrect'}`;
    feedbackDiv.innerHTML = `
        <strong>${isCorrect ? '✓ Correct!' : '✗ Incorrect'}</strong><br>
        ${explanation}
    `;
    questionContainer.appendChild(feedbackDiv);
}

nextQuestionBtn.addEventListener('click', () => {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    quizQuestionsDiv.style.display = 'none';
    quizResults.style.display = 'block';

    const percentage = Math.round((score / questions.length) * 100);
    document.getElementById('finalScore').textContent = percentage;

    // Results message
    let message = '';
    if (percentage >= 90) {
        message = 'Outstanding! You have mastered Agentic AI concepts!';
    } else if (percentage >= 75) {
        message = 'Great job! You have a strong understanding of Agentic AI!';
    } else if (percentage >= 60) {
        message = 'Good effort! Review the material to strengthen your knowledge.';
    } else {
        message = 'Keep learning! Review the material and try again.';
    }
    document.getElementById('resultsMessage').textContent = message;

    // Layer breakdown
    showLayerBreakdown();
}

function showLayerBreakdown() {
    const layerStats = {};

    userAnswers.forEach(answer => {
        if (!layerStats[answer.layer]) {
            layerStats[answer.layer] = { correct: 0, total: 0 };
        }
        layerStats[answer.layer].total++;
        if (answer.isCorrect) {
            layerStats[answer.layer].correct++;
        }
    });

    const breakdownHTML = Object.entries(layerStats).map(([layer, stats]) => {
        const layerPercentage = Math.round((stats.correct / stats.total) * 100);
        let scoreClass = 'poor';
        if (layerPercentage >= 75) scoreClass = 'good';
        else if (layerPercentage >= 50) scoreClass = 'medium';

        return `
            <div class="layer-result">
                <span class="layer-result-name">${layer}</span>
                <span class="layer-result-score ${scoreClass}">${stats.correct}/${stats.total} (${layerPercentage}%)</span>
            </div>
        `;
    }).join('');

    document.getElementById('layerBreakdown').innerHTML = breakdownHTML;
}

reviewMaterialBtn.addEventListener('click', () => {
    // Switch to learn tab
    tabBtns.forEach(btn => {
        if (btn.dataset.tab === 'learn') {
            btn.click();
        }
    });
});

// Initialize progress
updateProgress();
