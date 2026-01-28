document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('aside nav ul li a');
    const contentSections = document.querySelectorAll('.content');
    const quizContainer = document.getElementById('quiz-container');

    // Show the introduction content by default
    const introductionContent = document.getElementById('introduction');
    if (introductionContent) {
        introductionContent.classList.add('active');
    }
    const introductionLink = document.querySelector('a[data-target="introduction"]');
    if (introductionLink) {
        introductionLink.classList.add('active');
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            const targetId = link.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);

            navLinks.forEach(link => {
                link.classList.remove('active');
            });

            contentSections.forEach(section => {
                section.classList.remove('active');
            });

            link.classList.add('active');
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    const quizData = [
        {
            question: "What is cardiovascular exercise?",
            answers: {
                a: "Any activity that raises your heart rate",
                b: "Lifting heavy weights",
                c: "Stretching your muscles"
            },
            correctAnswer: "a"
        },
        {
            question: "What is the main benefit of strength training?",
            answers: {
                a: "Improved flexibility",
                b: "Increased muscle mass",
                c: "Better balance"
            },
            correctAnswer: "b"
        },
        {
            question: "What is the purpose of flexibility exercises?",
            answers: {
                a: "To build muscle",
                b: "To improve range of motion",
                c: "To lose weight"
            },
            correctAnswer: "b"
        },
        {
            question: "What is a full-body workout?",
            answers: {
                a: "A workout that targets all the major muscle groups in a single session",
                b: "A workout that focuses on a different muscle group each day",
                c: "A workout that involves short bursts of intense exercise"
            },
            correctAnswer: "a"
        },
        {
            question: "What is a split routine?",
            answers: {
                a: "A workout that targets all the major muscle groups in a single session",
                b: "A workout that focuses on a different muscle group each day",
                c: "A workout that involves short bursts of intense exercise"
            },
            correctAnswer: "b"
        },
        {
            question: "What is High-Intensity Interval Training (HIIT)?",
            answers: {
                a: "A workout that targets all the major muscle groups in a single session",
                b: "A workout that focuses on a different muscle group each day",
                c: "A workout that involves short bursts of intense exercise followed by brief periods of rest"
            },
            correctAnswer: "c"
        }
    ];

    function buildQuiz() {
        const output = [];

        quizData.forEach((currentQuestion, questionNumber) => {
            const answers = [];

            for (letter in currentQuestion.answers) {
                answers.push(
                    `<label>
                        <input type="radio" name="question${questionNumber}" value="${letter}">
                        ${letter} :
                        ${currentQuestion.answers[letter]}
                    </label>`
                );
            }

            output.push(
                `<div class="question"> ${currentQuestion.question} </div>
                <div class="answers"> ${answers.join('')} </div>`
            );
        });

        quizContainer.innerHTML = output.join('');
    }

    function showResults() {
        const answerContainers = quizContainer.querySelectorAll('.answers');
        let numCorrect = 0;

        quizData.forEach((currentQuestion, questionNumber) => {
            const answerContainer = answerContainers[questionNumber];
            const selector = `input[name=question${questionNumber}]:checked`;
            const userAnswer = (answerContainer.querySelector(selector) || {}).value;

            if (userAnswer === currentQuestion.correctAnswer) {
                numCorrect++;
                answerContainers[questionNumber].style.color = 'lightgreen';
            } else {
                answerContainers[questionNumber].style.color = 'red';
            }
        });

        const resultsContainer = document.createElement('div');
        resultsContainer.innerHTML = `${numCorrect} out of ${quizData.length}`;
        quizContainer.appendChild(resultsContainer);
    }

    buildQuiz();

    const submitButton = document.createElement('button');
    submitButton.innerText = 'Submit';
    submitButton.addEventListener('click', showResults);
    quizContainer.appendChild(submitButton);

});