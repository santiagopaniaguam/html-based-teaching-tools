// Tab Navigation
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');

        // Remove active class from all tabs
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));

        // Add active class to clicked tab
        button.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
    });
});

// Timeline Scenarios Data
const timelineScenarios = {
    travel: {
        title: 'Travel Experiences',
        examples: [
            {
                type: 'past',
                text: 'I went to Japan in 2019.',
                explanation: 'Specific time mentioned (2019) - the trip is finished and disconnected from now.'
            },
            {
                type: 'perfect',
                text: 'I have been to Japan three times.',
                explanation: 'Experience up to now - the exact times are not important, focus is on life experience.'
            },
            {
                type: 'past',
                text: 'We visited the Eiffel Tower last summer.',
                explanation: 'Finished action at a specific past time (last summer).'
            },
            {
                type: 'perfect',
                text: 'I have never visited Australia.',
                explanation: 'Life experience up to now - the focus is on what hasn\'t happened in my life.'
            }
        ]
    },
    work: {
        title: 'Work & Career',
        examples: [
            {
                type: 'past',
                text: 'I worked at Google from 2018 to 2020.',
                explanation: 'Completed period with specific dates - no longer working there.'
            },
            {
                type: 'perfect',
                text: 'I have worked in tech for 10 years.',
                explanation: 'Experience that continues to now or affects the present - still relevant.'
            },
            {
                type: 'past',
                text: 'She finished the project yesterday.',
                explanation: 'Completed action at a specific time (yesterday).'
            },
            {
                type: 'perfect',
                text: 'I have just completed the report.',
                explanation: 'Recent action with present relevance - the report is now ready.'
            }
        ]
    },
    study: {
        title: 'Learning & Education',
        examples: [
            {
                type: 'past',
                text: 'I studied Spanish in college.',
                explanation: 'Finished period in the past (college is over).'
            },
            {
                type: 'perfect',
                text: 'I have studied Spanish for 5 years.',
                explanation: 'Experience up to now - may still be studying, focus on the duration.'
            },
            {
                type: 'past',
                text: 'We learned about photosynthesis last week.',
                explanation: 'Specific past time (last week) - that lesson is finished.'
            },
            {
                type: 'perfect',
                text: 'I have already read that book.',
                explanation: 'Completed action with present relevance - I now know the content.'
            }
        ]
    }
};

// Timeline Scenario Switching
const scenarioButtons = document.querySelectorAll('.scenario-btn');
const timelineContent = document.getElementById('timeline-content');

function loadTimeline(scenario) {
    const data = timelineScenarios[scenario];
    let html = `<h3>${data.title}</h3><div class="timeline-examples">`;

    data.examples.forEach(example => {
        html += `
            <div class="timeline-example">
                <div class="timeline-badge ${example.type}">${example.type === 'past' ? 'Simple Past' : 'Present Perfect'}</div>
                <div class="timeline-text">
                    <p><strong>${example.text}</strong></p>
                    <p style="color: var(--text-secondary); margin-top: 8px; font-size: 0.95rem;">${example.explanation}</p>
                </div>
            </div>
        `;
    });

    html += '</div>';
    timelineContent.innerHTML = html;
}

scenarioButtons.forEach(button => {
    button.addEventListener('click', () => {
        scenarioButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        loadTimeline(button.getAttribute('data-scenario'));
    });
});

// Initialize with first scenario
loadTimeline('travel');

// Interactive Examples Data
const interactiveExamples = [
    {
        question: 'Which sentence describes a finished action at a specific time?',
        options: [
            {
                text: 'I have eaten sushi.',
                correct: false,
                explanation: 'This is Present Perfect. It talks about experience without mentioning when.'
            },
            {
                text: 'I ate sushi last night.',
                correct: true,
                explanation: 'Correct! Simple Past with a specific time marker (last night). The action is complete and we know when it happened.'
            }
        ]
    },
    {
        question: 'Which sentence shows an action that affects the present?',
        options: [
            {
                text: 'She lost her keys.',
                correct: false,
                explanation: 'Simple Past - just states that it happened. No clear connection to now.'
            },
            {
                text: 'She has lost her keys.',
                correct: true,
                explanation: 'Correct! Present Perfect shows the result matters now - she still doesn\'t have her keys.'
            }
        ]
    },
    {
        question: 'You want to ask about someone\'s life experience. Which is correct?',
        options: [
            {
                text: 'Did you ever visit Paris?',
                correct: false,
                explanation: 'Grammatically awkward. "Ever" is typically used with Present Perfect for life experiences.'
            },
            {
                text: 'Have you ever visited Paris?',
                correct: true,
                explanation: 'Correct! Present Perfect with "ever" asks about life experience up to now.'
            }
        ]
    },
    {
        question: 'Which sentence is about a completed time period?',
        options: [
            {
                text: 'I have lived in New York for 3 years.',
                correct: false,
                explanation: 'Present Perfect suggests you still live there or the experience is relevant now.'
            },
            {
                text: 'I lived in New York for 3 years.',
                correct: true,
                explanation: 'Correct! Simple Past indicates the period is finished - you no longer live there.'
            }
        ]
    },
    {
        question: 'Something happened recently and is still relevant. Which do you use?',
        options: [
            {
                text: 'The train just arrived.',
                correct: false,
                explanation: 'Simple Past is possible, but doesn\'t emphasize the present relevance.'
            },
            {
                text: 'The train has just arrived.',
                correct: true,
                explanation: 'Correct! Present Perfect with "just" emphasizes recent action with present relevance - the train is here now.'
            }
        ]
    },
    {
        question: 'Which sentence needs a specific time reference?',
        options: [
            {
                text: 'I have seen that movie.',
                correct: false,
                explanation: 'Present Perfect doesn\'t require (and often avoids) specific time references.'
            },
            {
                text: 'I saw that movie.',
                correct: true,
                explanation: 'Correct! Simple Past usually needs context about when - otherwise Present Perfect is more natural.'
            }
        ]
    },
    {
        question: 'Which talks about an unfinished time period?',
        options: [
            {
                text: 'I wrote three emails today.',
                correct: false,
                explanation: 'Simple Past treats "today" as finished - you won\'t write more emails today.'
            },
            {
                text: 'I have written three emails today.',
                correct: true,
                explanation: 'Correct! Present Perfect treats "today" as unfinished - you might write more emails.'
            }
        ]
    },
    {
        question: 'Which emphasizes the experience rather than when?',
        options: [
            {
                text: 'I met a celebrity.',
                correct: false,
                explanation: 'Simple Past without time context sounds incomplete - we want to know when.'
            },
            {
                text: 'I have met a celebrity.',
                correct: true,
                explanation: 'Correct! Present Perfect focuses on the experience itself - when it happened is less important.'
            }
        ]
    }
];

let currentExampleIndex = 0;

function loadExample(index) {
    const example = interactiveExamples[index];
    const container = document.querySelector('.example-interactive');

    let html = `
        <div class="example-question">
            <p>${example.question}</p>
        </div>
        <div class="example-options" id="example-options">
    `;

    example.options.forEach((option, optionIndex) => {
        html += `
            <button class="option-btn" data-correct="${option.correct}" data-explanation="${option.explanation}" data-index="${optionIndex}">
                ${option.text}
            </button>
        `;
    });

    html += '</div>';
    container.innerHTML = html;

    // Add click handlers to options
    const optionButtons = document.querySelectorAll('.option-btn');
    optionButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.classList.contains('disabled')) return;

            const isCorrect = this.getAttribute('data-correct') === 'true';
            const explanation = this.getAttribute('data-explanation');

            // Disable all buttons
            optionButtons.forEach(b => b.classList.add('disabled'));

            // Show correct/incorrect
            if (isCorrect) {
                this.classList.add('correct');
            } else {
                this.classList.add('incorrect');
                // Show the correct answer
                optionButtons.forEach(b => {
                    if (b.getAttribute('data-correct') === 'true') {
                        b.classList.add('correct');
                    }
                });
            }

            // Show explanation
            const explanationDiv = document.createElement('div');
            explanationDiv.className = 'explanation';
            explanationDiv.innerHTML = `<strong>${isCorrect ? '✓ Correct!' : '✗ Incorrect'}</strong><br>${explanation}`;
            document.getElementById('example-options').appendChild(explanationDiv);
        });
    });

    // Update counter
    document.getElementById('currentExample').textContent = index + 1;
    document.getElementById('totalExamples').textContent = interactiveExamples.length;

    // Update button states
    document.getElementById('prevExample').disabled = index === 0;
    document.getElementById('nextExample').disabled = index === interactiveExamples.length - 1;
}

// Example navigation
document.getElementById('prevExample').addEventListener('click', () => {
    if (currentExampleIndex > 0) {
        currentExampleIndex--;
        loadExample(currentExampleIndex);
    }
});

document.getElementById('nextExample').addEventListener('click', () => {
    if (currentExampleIndex < interactiveExamples.length - 1) {
        currentExampleIndex++;
        loadExample(currentExampleIndex);
    }
});

// Initialize first example
loadExample(0);

// Quiz Data
const quizQuestions = [
    {
        question: 'I ___ to London twice.',
        context: 'Talking about life experience',
        options: ['went', 'have been', 'have gone', 'was'],
        correct: 1,
        explanation: '"Have been" is correct because we\'re talking about life experience without specifying when. The number of times indicates experience up to now.'
    },
    {
        question: 'She ___ her homework an hour ago.',
        context: 'Specific time in the past',
        options: ['has finished', 'finished', 'have finished', 'finishes'],
        correct: 1,
        explanation: '"Finished" (Simple Past) is correct because we have a specific time marker "an hour ago".'
    },
    {
        question: 'We ___ each other since 2010.',
        context: 'Action continuing from past to present',
        options: ['knew', 'know', 'have known', 'are knowing'],
        correct: 2,
        explanation: '"Have known" is correct. "Since 2010" indicates a period from the past until now, requiring Present Perfect.'
    },
    {
        question: '___ you ever ___ sushi?',
        context: 'Asking about life experience',
        options: ['Did / eat', 'Have / eaten', 'Do / eat', 'Have / ate'],
        correct: 1,
        explanation: '"Have you ever eaten" is correct. "Ever" with Present Perfect asks about life experience.'
    },
    {
        question: 'I ___ my keys! I can\'t find them anywhere.',
        context: 'Recent action affecting the present',
        options: ['lost', 'have lost', 'am losing', 'lose'],
        correct: 1,
        explanation: '"Have lost" is correct. The result (can\'t find them) is affecting the present moment.'
    },
    {
        question: 'He ___ in Paris from 2015 to 2018.',
        context: 'Completed period in the past',
        options: ['has lived', 'have lived', 'lived', 'lives'],
        correct: 2,
        explanation: '"Lived" (Simple Past) is correct. The period from 2015 to 2018 is finished - he no longer lives there.'
    },
    {
        question: '___ you ___ the news? The president resigned!',
        context: 'Recent news with present relevance',
        options: ['Did / hear', 'Have / heard', 'Do / hear', 'Are / hearing'],
        correct: 1,
        explanation: '"Have you heard" is correct. Recent news that\'s still relevant now uses Present Perfect.'
    },
    {
        question: 'They ___ three films this month.',
        context: 'This month is not finished yet',
        options: ['watched', 'have watched', 'watch', 'are watching'],
        correct: 1,
        explanation: '"Have watched" is correct. "This month" is an unfinished time period (the month isn\'t over), so we use Present Perfect.'
    },
    {
        question: 'I ___ coffee this morning before work.',
        context: 'Morning is finished (it\'s now afternoon)',
        options: ['have drunk', 'drank', 'have drank', 'drink'],
        correct: 1,
        explanation: '"Drank" is correct. If the morning is finished (it\'s now afternoon/evening), we use Simple Past.'
    },
    {
        question: 'She ___ just ___ home.',
        context: 'Very recent action',
        options: ['has / arrived', 'have / arrived', 'did / arrive', 'is / arriving'],
        correct: 0,
        explanation: '"Has just arrived" is correct. "Just" with Present Perfect emphasizes very recent completion with present relevance.'
    }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

function loadQuizQuestion(index) {
    const question = quizQuestions[index];
    const quizContent = document.getElementById('quiz-content');

    let html = `
        <div class="question-container">
            <div class="question-text">${index + 1}. ${question.question}</div>
            <div class="question-context">${question.context}</div>
            <div class="quiz-options">
    `;

    question.options.forEach((option, optionIndex) => {
        html += `
            <label class="quiz-option">
                <input type="radio" name="quiz-answer" value="${optionIndex}">
                <span>${option}</span>
            </label>
        `;
    });

    html += `
            </div>
        </div>
    `;

    quizContent.innerHTML = html;

    // Add change handlers to radio buttons
    const radioButtons = document.querySelectorAll('input[name="quiz-answer"]');
    radioButtons.forEach(radio => {
        radio.addEventListener('change', function() {
            selectedAnswer = parseInt(this.value);
            // Remove selected class from all options
            document.querySelectorAll('.quiz-option').forEach(opt => opt.classList.remove('selected'));
            // Add selected class to chosen option
            this.closest('.quiz-option').classList.add('selected');
        });
    });

    // Reset button states
    document.getElementById('checkAnswer').style.display = 'inline-block';
    document.getElementById('nextQuestion').style.display = 'none';
    document.getElementById('feedback').innerHTML = '';
    document.getElementById('feedback').className = 'quiz-feedback';
    selectedAnswer = null;
}

function checkAnswer() {
    if (selectedAnswer === null) {
        alert('Please select an answer!');
        return;
    }

    const question = quizQuestions[currentQuestionIndex];
    const isCorrect = selectedAnswer === question.correct;
    const feedback = document.getElementById('feedback');
    const options = document.querySelectorAll('.quiz-option');

    // Disable all options
    document.querySelectorAll('input[name="quiz-answer"]').forEach(radio => {
        radio.disabled = true;
    });

    // Show correct and wrong answers
    options[selectedAnswer].classList.add(isCorrect ? 'correct-answer' : 'wrong-answer');
    if (!isCorrect) {
        options[question.correct].classList.add('correct-answer');
    }

    // Update score
    if (isCorrect) {
        score++;
        document.getElementById('score').textContent = score;
    }

    // Update total
    document.getElementById('total').textContent = currentQuestionIndex + 1;

    // Show feedback
    feedback.className = `quiz-feedback ${isCorrect ? 'correct' : 'incorrect'}`;
    feedback.innerHTML = `
        <strong>${isCorrect ? '✓ Correct!' : '✗ Incorrect'}</strong><br>
        ${question.explanation}
    `;

    // Toggle buttons
    document.getElementById('checkAnswer').style.display = 'none';
    if (currentQuestionIndex < quizQuestions.length - 1) {
        document.getElementById('nextQuestion').style.display = 'inline-block';
    } else {
        showQuizComplete();
    }
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
        loadQuizQuestion(currentQuestionIndex);
    }
}

function showQuizComplete() {
    const quizContent = document.getElementById('quiz-content');
    const percentage = Math.round((score / quizQuestions.length) * 100);

    let message = '';
    if (percentage >= 90) {
        message = 'Outstanding! You\'ve mastered these tenses!';
    } else if (percentage >= 70) {
        message = 'Great job! You have a solid understanding!';
    } else if (percentage >= 50) {
        message = 'Good effort! Review the examples and try again.';
    } else {
        message = 'Keep practicing! Review the explanation tab.';
    }

    quizContent.innerHTML = `
        <div class="quiz-complete">
            <h3>Quiz Complete!</h3>
            <p>Your score: ${score} out of ${quizQuestions.length} (${percentage}%)</p>
            <p>${message}</p>
        </div>
    `;

    document.getElementById('checkAnswer').style.display = 'none';
    document.getElementById('nextQuestion').style.display = 'none';
    document.getElementById('restartQuiz').style.display = 'inline-block';
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;
    document.getElementById('score').textContent = '0';
    document.getElementById('total').textContent = '0';
    document.getElementById('restartQuiz').style.display = 'none';
    loadQuizQuestion(0);
}

// Quiz event listeners
document.getElementById('checkAnswer').addEventListener('click', checkAnswer);
document.getElementById('nextQuestion').addEventListener('click', nextQuestion);
document.getElementById('restartQuiz').addEventListener('click', restartQuiz);

// Initialize quiz
loadQuizQuestion(0);
