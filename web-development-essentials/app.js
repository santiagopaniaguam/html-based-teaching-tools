// Lesson Data
const lessons = {
    intro: {
        title: "Welcome to Web Development Essentials",
        description: `
            <p>Welcome to your journey into web development! This interactive course will teach you the three fundamental technologies that power every website:</p>
            <ul>
                <li><strong>HTML (HyperText Markup Language):</strong> The structure and content of web pages</li>
                <li><strong>CSS (Cascading Style Sheets):</strong> The visual styling and layout</li>
                <li><strong>JavaScript:</strong> The interactivity and dynamic behavior</li>
            </ul>
            <p>By the end of this course, you'll be able to build beautiful, interactive websites from scratch!</p>
            <h3>How to Use This App</h3>
            <ul>
                <li>Navigate through topics using the sidebar on the left</li>
                <li>Read the lesson content and study the code examples</li>
                <li>Click "Try It Yourself" buttons to experiment with code</li>
                <li>Complete quizzes to test your knowledge</li>
                <li>Use the Next/Previous buttons to move between lessons</li>
            </ul>
        `,
        codeExample: null,
        quiz: null
    },

    "html-basics": {
        title: "HTML Basics",
        description: `
            <p>HTML is the foundation of every web page. It defines the structure and content using elements called "tags".</p>
            <h3>HTML Document Structure</h3>
            <p>Every HTML document follows this basic structure:</p>
        `,
        codeExample: {
            code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First Web Page</title>
</head>
<body>
    <h1>Hello, World!</h1>
    <p>This is my first web page.</p>
</body>
</html>`,
            language: "html",
            explanation: `
                <ul>
                    <li><code>&lt;!DOCTYPE html&gt;</code> - Declares this is an HTML5 document</li>
                    <li><code>&lt;html&gt;</code> - Root element that contains all content</li>
                    <li><code>&lt;head&gt;</code> - Contains metadata (not visible on page)</li>
                    <li><code>&lt;body&gt;</code> - Contains visible content</li>
                </ul>
            `,
            tryIt: true
        },
        quiz: {
            question: "What is the correct HTML element for the largest heading?",
            options: [
                { text: "<heading>", correct: false },
                { text: "<h1>", correct: true },
                { text: "<head>", correct: false },
                { text: "<h6>", correct: false }
            ],
            feedback: {
                correct: "Correct! <h1> is the largest heading, and <h6> is the smallest.",
                incorrect: "<h1> is the correct answer. HTML has 6 heading levels: <h1> (largest) to <h6> (smallest)."
            }
        }
    },

    "html-advanced": {
        title: "HTML Advanced Elements",
        description: `
            <p>Let's explore more HTML elements for creating rich content.</p>
            <h3>Common HTML Elements</h3>
        `,
        codeExample: {
            code: `<!-- Links -->
<a href="https://example.com">Visit Example</a>

<!-- Images -->
<img src="photo.jpg" alt="Description">

<!-- Lists -->
<ul>
    <li>Unordered item 1</li>
    <li>Unordered item 2</li>
</ul>

<ol>
    <li>Ordered item 1</li>
    <li>Ordered item 2</li>
</ol>

<!-- Forms -->
<form>
    <label for="name">Name:</label>
    <input type="text" id="name" name="name">
    <button type="submit">Submit</button>
</form>

<!-- Semantic Elements -->
<header>Page Header</header>
<nav>Navigation</nav>
<main>Main Content</main>
<footer>Page Footer</footer>`,
            language: "html",
            explanation: `
                <h4>Key Elements:</h4>
                <ul>
                    <li><strong>Links:</strong> Use <code>&lt;a&gt;</code> with href attribute</li>
                    <li><strong>Images:</strong> Use <code>&lt;img&gt;</code> with src and alt attributes</li>
                    <li><strong>Lists:</strong> <code>&lt;ul&gt;</code> for unordered, <code>&lt;ol&gt;</code> for ordered</li>
                    <li><strong>Forms:</strong> Collect user input with various input types</li>
                    <li><strong>Semantic Elements:</strong> Describe the meaning of content (header, nav, main, footer)</li>
                </ul>
            `,
            tryIt: true
        },
        quiz: {
            question: "Which attribute is required for the <img> tag?",
            options: [
                { text: "alt", correct: false },
                { text: "src", correct: true },
                { text: "title", correct: false },
                { text: "width", correct: false }
            ],
            feedback: {
                correct: "Correct! The src attribute specifies the image source/path.",
                incorrect: "The src attribute is required as it tells the browser which image to display."
            }
        }
    },

    "css-basics": {
        title: "CSS Basics",
        description: `
            <p>CSS (Cascading Style Sheets) makes web pages beautiful by controlling colors, fonts, spacing, and more.</p>
            <h3>CSS Syntax</h3>
            <p>CSS consists of selectors and declarations:</p>
        `,
        codeExample: {
            code: `/* CSS Syntax */
selector {
    property: value;
}

/* Examples */
h1 {
    color: blue;
    font-size: 32px;
    text-align: center;
}

p {
    color: #333;
    line-height: 1.6;
    margin: 20px 0;
}

/* Class selector */
.highlight {
    background-color: yellow;
    padding: 10px;
}

/* ID selector */
#header {
    background-color: navy;
    color: white;
}`,
            language: "css",
            explanation: `
                <h4>CSS Selectors:</h4>
                <ul>
                    <li><strong>Element selector:</strong> <code>h1</code> - targets all h1 elements</li>
                    <li><strong>Class selector:</strong> <code>.highlight</code> - targets elements with class="highlight"</li>
                    <li><strong>ID selector:</strong> <code>#header</code> - targets element with id="header"</li>
                </ul>
                <h4>Common Properties:</h4>
                <ul>
                    <li><code>color</code> - text color</li>
                    <li><code>background-color</code> - background color</li>
                    <li><code>font-size</code> - size of text</li>
                    <li><code>margin</code> - space outside element</li>
                    <li><code>padding</code> - space inside element</li>
                </ul>
            `,
            tryIt: true
        },
        quiz: {
            question: "How do you select an element with class='container' in CSS?",
            options: [
                { text: "#container", correct: false },
                { text: ".container", correct: true },
                { text: "container", correct: false },
                { text: "*container", correct: false }
            ],
            feedback: {
                correct: "Correct! The dot (.) is used for class selectors in CSS.",
                incorrect: "Use a dot (.) before the class name. The # symbol is for IDs."
            }
        }
    },

    "css-layout": {
        title: "CSS Layout",
        description: `
            <p>CSS provides powerful tools for creating layouts and positioning elements.</p>
            <h3>Display and Position</h3>
        `,
        codeExample: {
            code: `/* Flexbox - Modern 1D Layout */
.container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
}

/* Grid - Modern 2D Layout */
.grid-container {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 20px;
}

/* Positioning */
.relative {
    position: relative;
    top: 10px;
    left: 10px;
}

.absolute {
    position: absolute;
    top: 0;
    right: 0;
}

.fixed {
    position: fixed;
    bottom: 20px;
    right: 20px;
}`,
            language: "css",
            explanation: `
                <h4>Layout Methods:</h4>
                <ul>
                    <li><strong>Flexbox:</strong> One-dimensional layouts (rows or columns)</li>
                    <li><strong>Grid:</strong> Two-dimensional layouts (rows and columns)</li>
                    <li><strong>Position:</strong> Control exact placement of elements</li>
                </ul>
                <h4>Position Values:</h4>
                <ul>
                    <li><code>relative</code> - positioned relative to normal position</li>
                    <li><code>absolute</code> - positioned relative to nearest positioned ancestor</li>
                    <li><code>fixed</code> - positioned relative to viewport (stays in place when scrolling)</li>
                </ul>
            `,
            tryIt: true
        },
        quiz: {
            question: "Which CSS property is used for creating flexible layouts?",
            options: [
                { text: "display: flex", correct: true },
                { text: "position: flex", correct: false },
                { text: "layout: flex", correct: false },
                { text: "flex: display", correct: false }
            ],
            feedback: {
                correct: "Correct! display: flex activates flexbox layout on a container.",
                incorrect: "Use display: flex to create flexible, responsive layouts."
            }
        }
    },

    "css-advanced": {
        title: "CSS Advanced Techniques",
        description: `
            <p>Advanced CSS features make your websites more dynamic and beautiful.</p>
            <h3>Transitions, Animations, and More</h3>
        `,
        codeExample: {
            code: `/* Transitions */
.button {
    background: blue;
    transition: all 0.3s ease;
}

.button:hover {
    background: darkblue;
    transform: scale(1.1);
}

/* Animations */
@keyframes slide-in {
    from {
        transform: translateX(-100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

.animated {
    animation: slide-in 0.5s ease;
}

/* Gradients */
.gradient {
    background: linear-gradient(135deg, #667eea, #764ba2);
}

/* Box Shadow */
.card {
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

/* Media Queries - Responsive Design */
@media (max-width: 768px) {
    .container {
        flex-direction: column;
    }
}`,
            language: "css",
            explanation: `
                <h4>Advanced Features:</h4>
                <ul>
                    <li><strong>Transitions:</strong> Smooth changes between states</li>
                    <li><strong>Animations:</strong> Complex, multi-step animations</li>
                    <li><strong>Transforms:</strong> Rotate, scale, translate elements</li>
                    <li><strong>Gradients:</strong> Color transitions</li>
                    <li><strong>Media Queries:</strong> Responsive design for different screen sizes</li>
                </ul>
            `,
            tryIt: true
        },
        quiz: {
            question: "What CSS property creates smooth changes between property values?",
            options: [
                { text: "animation", correct: false },
                { text: "transition", correct: true },
                { text: "transform", correct: false },
                { text: "change", correct: false }
            ],
            feedback: {
                correct: "Correct! The transition property creates smooth animations between property changes.",
                incorrect: "The transition property is used for smooth state changes, like hover effects."
            }
        }
    },

    "js-basics": {
        title: "JavaScript Basics",
        description: `
            <p>JavaScript brings interactivity to web pages. It's a programming language that runs in the browser.</p>
            <h3>Variables and Data Types</h3>
        `,
        codeExample: {
            code: `// Variables
let name = "Alice";           // String
const age = 25;               // Number
let isStudent = true;         // Boolean
let hobbies = ["reading", "coding"];  // Array
let person = {                // Object
    name: "Bob",
    age: 30
};

// Functions
function greet(name) {
    return "Hello, " + name + "!";
}

// Arrow function (modern syntax)
const add = (a, b) => a + b;

// Conditionals
if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}

// Loops
for (let i = 0; i < 5; i++) {
    console.log(i);
}

hobbies.forEach(hobby => {
    console.log(hobby);
});`,
            language: "javascript",
            explanation: `
                <h4>Key Concepts:</h4>
                <ul>
                    <li><strong>Variables:</strong> <code>let</code> for changeable, <code>const</code> for constant</li>
                    <li><strong>Data Types:</strong> String, Number, Boolean, Array, Object</li>
                    <li><strong>Functions:</strong> Reusable blocks of code</li>
                    <li><strong>Conditionals:</strong> Make decisions with if/else</li>
                    <li><strong>Loops:</strong> Repeat actions multiple times</li>
                </ul>
            `,
            tryIt: true
        },
        quiz: {
            question: "Which keyword is used to declare a constant variable in JavaScript?",
            options: [
                { text: "var", correct: false },
                { text: "let", correct: false },
                { text: "const", correct: true },
                { text: "constant", correct: false }
            ],
            feedback: {
                correct: "Correct! const declares a constant variable that cannot be reassigned.",
                incorrect: "Use const for variables that won't be reassigned. Use let for variables that will change."
            }
        }
    },

    "js-dom": {
        title: "DOM Manipulation",
        description: `
            <p>The DOM (Document Object Model) represents the HTML document as a tree of objects. JavaScript can manipulate it to change the page dynamically.</p>
            <h3>Selecting and Modifying Elements</h3>
        `,
        codeExample: {
            code: `// Selecting elements
const heading = document.getElementById('title');
const buttons = document.querySelectorAll('.btn');
const firstParagraph = document.querySelector('p');

// Changing content
heading.textContent = "New Title";
heading.innerHTML = "<strong>Bold Title</strong>";

// Changing styles
heading.style.color = "blue";
heading.style.fontSize = "32px";

// Adding/removing classes
heading.classList.add('highlight');
heading.classList.remove('old-class');
heading.classList.toggle('active');

// Creating new elements
const newDiv = document.createElement('div');
newDiv.textContent = "I'm a new div!";
newDiv.className = "box";
document.body.appendChild(newDiv);

// Removing elements
const oldElement = document.getElementById('remove-me');
oldElement.remove();`,
            language: "javascript",
            explanation: `
                <h4>DOM Methods:</h4>
                <ul>
                    <li><strong>getElementById:</strong> Select by ID</li>
                    <li><strong>querySelector:</strong> Select using CSS selector (first match)</li>
                    <li><strong>querySelectorAll:</strong> Select all matching elements</li>
                    <li><strong>textContent:</strong> Change text content</li>
                    <li><strong>innerHTML:</strong> Change HTML content</li>
                    <li><strong>classList:</strong> Manage CSS classes</li>
                    <li><strong>createElement:</strong> Create new elements</li>
                </ul>
            `,
            tryIt: true
        },
        quiz: {
            question: "Which method selects an element by its ID?",
            options: [
                { text: "document.querySelector('#id')", correct: false },
                { text: "document.getElementById('id')", correct: true },
                { text: "document.getElementByClass('id')", correct: false },
                { text: "document.selectById('id')", correct: false }
            ],
            feedback: {
                correct: "Correct! getElementById is the most direct way to select an element by ID.",
                incorrect: "Use document.getElementById('id') - don't include the # symbol."
            }
        }
    },

    "js-events": {
        title: "Events and Interactivity",
        description: `
            <p>Events make web pages interactive by responding to user actions like clicks, typing, and mouse movements.</p>
            <h3>Event Listeners</h3>
        `,
        codeExample: {
            code: `// Click event
const button = document.querySelector('button');
button.addEventListener('click', function() {
    alert('Button clicked!');
});

// Modern arrow function syntax
button.addEventListener('click', () => {
    console.log('Clicked!');
});

// Event with parameter
button.addEventListener('click', (event) => {
    console.log('Clicked at:', event.clientX, event.clientY);
});

// Input event
const input = document.querySelector('input');
input.addEventListener('input', (e) => {
    console.log('Current value:', e.target.value);
});

// Form submit
const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
    e.preventDefault();  // Prevent page reload
    console.log('Form submitted!');
});

// Mouse events
element.addEventListener('mouseover', () => {
    element.style.backgroundColor = 'yellow';
});

element.addEventListener('mouseout', () => {
    element.style.backgroundColor = 'white';
});

// Keyboard events
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        console.log('Enter pressed!');
    }
});`,
            language: "javascript",
            explanation: `
                <h4>Common Events:</h4>
                <ul>
                    <li><strong>click:</strong> Mouse click on element</li>
                    <li><strong>input:</strong> Input value changes</li>
                    <li><strong>submit:</strong> Form submission</li>
                    <li><strong>mouseover/mouseout:</strong> Mouse enters/leaves element</li>
                    <li><strong>keydown/keyup:</strong> Keyboard keys pressed/released</li>
                </ul>
                <h4>Event Object:</h4>
                <ul>
                    <li><code>event.target</code> - Element that triggered the event</li>
                    <li><code>event.preventDefault()</code> - Stop default behavior</li>
                    <li><code>event.key</code> - Which key was pressed</li>
                </ul>
            `,
            tryIt: true
        },
        quiz: {
            question: "Which method is used to attach an event handler to an element?",
            options: [
                { text: "element.onClick()", correct: false },
                { text: "element.addEventListener()", correct: true },
                { text: "element.attachEvent()", correct: false },
                { text: "element.on()", correct: false }
            ],
            feedback: {
                correct: "Correct! addEventListener is the modern way to handle events.",
                incorrect: "Use addEventListener('event', handler) to attach event handlers."
            }
        }
    }
};

// Application State
let currentTopic = 'intro';
let completedTopics = new Set();
const topicOrder = ['intro', 'html-basics', 'html-advanced', 'css-basics', 'css-layout', 'css-advanced', 'js-basics', 'js-dom', 'js-events'];

// DOM Elements
const topicList = document.getElementById('topicList');
const lessonContent = document.getElementById('lessonContent');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const codeEditorModal = document.getElementById('codeEditorModal');
const closeModal = document.getElementById('closeModal');
const htmlInput = document.getElementById('htmlInput');
const cssInput = document.getElementById('cssInput');
const jsInput = document.getElementById('jsInput');
const preview = document.getElementById('preview');
const runCodeBtn = document.getElementById('runCode');

// Initialize App
function init() {
    loadProgress();
    renderLesson(currentTopic);
    updateProgress();
    attachEventListeners();
}

// Event Listeners
function attachEventListeners() {
    // Topic navigation
    const topicItems = document.querySelectorAll('.topic-item');
    topicItems.forEach(item => {
        item.addEventListener('click', () => {
            const topic = item.dataset.topic;
            navigateToTopic(topic);
        });
    });

    // Next/Previous buttons
    nextBtn.addEventListener('click', () => navigateNext());
    prevBtn.addEventListener('click', () => navigatePrevious());

    // Code editor modal
    closeModal.addEventListener('click', () => {
        codeEditorModal.classList.remove('active');
    });

    codeEditorModal.addEventListener('click', (e) => {
        if (e.target === codeEditorModal) {
            codeEditorModal.classList.remove('active');
        }
    });

    // Editor tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            switchTab(tab);
        });
    });

    // Run code button
    runCodeBtn.addEventListener('click', runCode);
}

// Navigation
function navigateToTopic(topic) {
    currentTopic = topic;
    renderLesson(topic);
    updateActiveTopicInSidebar();
    updateNavigationButtons();
    window.scrollTo(0, 0);
}

function navigateNext() {
    const currentIndex = topicOrder.indexOf(currentTopic);
    if (currentIndex < topicOrder.length - 1) {
        completedTopics.add(currentTopic);
        saveProgress();
        navigateToTopic(topicOrder[currentIndex + 1]);
        updateProgress();
    }
}

function navigatePrevious() {
    const currentIndex = topicOrder.indexOf(currentTopic);
    if (currentIndex > 0) {
        navigateToTopic(topicOrder[currentIndex - 1]);
    }
}

function updateNavigationButtons() {
    const currentIndex = topicOrder.indexOf(currentTopic);
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === topicOrder.length - 1;
}

function updateActiveTopicInSidebar() {
    document.querySelectorAll('.topic-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.topic === currentTopic) {
            item.classList.add('active');
        }
        if (completedTopics.has(item.dataset.topic)) {
            item.classList.add('completed');
        }
    });
}

// Render Lesson
function renderLesson(topic) {
    const lesson = lessons[topic];
    if (!lesson) return;

    let html = `
        <h2 class="lesson-title">${lesson.title}</h2>
        <div class="lesson-description">${lesson.description}</div>
    `;

    if (lesson.codeExample) {
        html += renderCodeExample(lesson.codeExample);
    }

    if (lesson.quiz) {
        html += renderQuiz(lesson.quiz);
    }

    lessonContent.innerHTML = html;

    // Attach event listeners for interactive elements
    attachLessonEventListeners();
}

function renderCodeExample(example) {
    let html = `
        <div class="code-example">
            <div class="code-block" data-lang="${example.language}">
                <pre>${escapeHtml(example.code)}</pre>
            </div>
            ${example.explanation}
    `;

    if (example.tryIt) {
        html += `<button class="btn btn-primary try-it-btn" onclick="openCodeEditor('${example.language}', \`${escapeBackticks(example.code)}\`)">✨ Try It Yourself</button>`;
    }

    html += `</div>`;
    return html;
}

function renderQuiz(quiz) {
    return `
        <div class="quiz-section">
            <h3 class="quiz-title">Test Your Knowledge</h3>
            <div class="quiz-question">
                <h4>${quiz.question}</h4>
                <ul class="quiz-options">
                    ${quiz.options.map((option, index) => `
                        <li class="quiz-option" data-correct="${option.correct}" data-index="${index}">
                            ${option.text}
                        </li>
                    `).join('')}
                </ul>
                <div class="quiz-feedback" style="display: none;"></div>
            </div>
        </div>
    `;
}

function attachLessonEventListeners() {
    // Quiz options
    const quizOptions = document.querySelectorAll('.quiz-option');
    quizOptions.forEach(option => {
        option.addEventListener('click', function() {
            handleQuizAnswer(this);
        });
    });
}

function handleQuizAnswer(selectedOption) {
    const quizOptions = selectedOption.parentElement.querySelectorAll('.quiz-option');
    const feedback = selectedOption.parentElement.nextElementSibling;
    const isCorrect = selectedOption.dataset.correct === 'true';

    // Remove previous selections
    quizOptions.forEach(opt => {
        opt.classList.remove('selected', 'correct', 'incorrect');
    });

    // Mark selected
    selectedOption.classList.add('selected');

    if (isCorrect) {
        selectedOption.classList.add('correct');
        feedback.className = 'quiz-feedback correct';
        feedback.textContent = lessons[currentTopic].quiz.feedback.correct;
        completedTopics.add(currentTopic);
        saveProgress();
        updateProgress();
        updateActiveTopicInSidebar();
    } else {
        selectedOption.classList.add('incorrect');
        feedback.className = 'quiz-feedback incorrect';
        feedback.textContent = lessons[currentTopic].quiz.feedback.incorrect;
    }

    feedback.style.display = 'block';
}

// Code Editor
function openCodeEditor(language, code) {
    codeEditorModal.classList.add('active');

    // Set initial code based on language
    if (language === 'html') {
        htmlInput.value = code;
        cssInput.value = '/* Add your CSS here */\nbody {\n    font-family: Arial, sans-serif;\n    padding: 20px;\n}';
        jsInput.value = '// Add your JavaScript here\nconsole.log("Ready!");';
        switchTab('html');
    } else if (language === 'css') {
        htmlInput.value = '<div class="box">Style me!</div>\n<p>Try changing the styles!</p>';
        cssInput.value = code;
        jsInput.value = '// Add your JavaScript here';
        switchTab('css');
    } else if (language === 'javascript') {
        htmlInput.value = '<button id="myBtn">Click me!</button>\n<div id="output"></div>';
        cssInput.value = 'body { font-family: Arial; padding: 20px; }';
        jsInput.value = code;
        switchTab('js');
    }

    runCode();
}

function switchTab(tab) {
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.tab === tab) {
            btn.classList.add('active');
        }
    });

    // Update code inputs
    document.querySelectorAll('.code-input').forEach(input => {
        input.classList.remove('active');
    });
    document.getElementById(tab + 'Input').classList.add('active');
}

function runCode() {
    const html = htmlInput.value;
    const css = cssInput.value;
    const js = jsInput.value;

    const content = `
        <!DOCTYPE html>
        <html>
        <head>
            <style>${css}</style>
        </head>
        <body>
            ${html}
            <script>${js}<\/script>
        </body>
        </html>
    `;

    const blob = new Blob([content], { type: 'text/html' });
    preview.src = URL.createObjectURL(blob);
}

// Progress Tracking
function updateProgress() {
    const progress = (completedTopics.size / topicOrder.length) * 100;
    progressFill.style.width = progress + '%';
    progressText.textContent = Math.round(progress) + '% Complete';
}

function saveProgress() {
    localStorage.setItem('completedTopics', JSON.stringify([...completedTopics]));
    localStorage.setItem('currentTopic', currentTopic);
}

function loadProgress() {
    const saved = localStorage.getItem('completedTopics');
    if (saved) {
        completedTopics = new Set(JSON.parse(saved));
    }

    const savedTopic = localStorage.getItem('currentTopic');
    if (savedTopic) {
        currentTopic = savedTopic;
    }
}

// Utility Functions
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function escapeBackticks(text) {
    return text.replace(/`/g, '\\`').replace(/\$/g, '\\$');
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
