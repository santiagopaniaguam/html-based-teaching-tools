document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const contentSections = document.querySelectorAll('.content-section');
    const maWindowInput = document.getElementById('ma-window');
    const runSimulationBtn = document.getElementById('run-simulation');
    const simulationResultEl = document.getElementById('simulation-result');
    const quizForm = document.getElementById('quiz-form');
    const quizResultsEl = document.getElementById('quiz-results');

    let movingAverageChart, linearRegressionChart, monteCarloChart;
    let chartsInitialized = false;

    // --- Navigation ---
    function showSection(targetId) {
        contentSections.forEach(section => {
            section.classList.remove('active');
            if (section.id === targetId) {
                section.classList.add('active');
            }
        });

        if (targetId === 'models' && !chartsInitialized) {
            initializeCharts();
            chartsInitialized = true;
        }
    }

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);

            navLinks.forEach(navLink => navLink.classList.remove('active'));
            this.classList.add('active');

            showSection(targetId);
            window.history.pushState({}, '', `#${targetId}`);
        });
    });

    const initialSectionId = window.location.hash ? window.location.hash.substring(1) : 'home';
    showSection(initialSectionId);

    const activeNavLink = document.querySelector(`.nav-link[href="#${initialSectionId}"]`);
    if (activeNavLink) {
        navLinks.forEach(navLink => navLink.classList.remove('active'));
        activeNavLink.classList.add('active');
    }

    // --- Quiz Logic ---
    const correctAnswers = {
        q1: 'stock',
        q2: 'bull',
        q3: 'limit'
    };

    quizForm.addEventListener('submit', function(e) {
        e.preventDefault();
        let score = 0;
        const totalQuestions = Object.keys(correctAnswers).length;

        for (const question in correctAnswers) {
            const formData = new FormData(quizForm);
            const userAnswer = formData.get(question);
            const questionEl = document.querySelector(`input[name="${question}"]`).closest('.quiz-question');
            const resultEl = questionEl.querySelector('.question-result');

            if (userAnswer === correctAnswers[question]) {
                score++;
                resultEl.textContent = 'Correct!';
                resultEl.className = 'question-result correct';
            } else {
                resultEl.textContent = `Incorrect. The correct answer is ${correctAnswers[question]}.`;
                resultEl.className = 'question-result incorrect';
            }
        }

        quizResultsEl.textContent = `You scored ${score} out of ${totalQuestions}!`;
    });


    // --- Charting Logic ---

    function initializeCharts() {
        createMovingAverageChart();
        createLinearRegressionChart();
        createMonteCarloChart();
    }
    
    function updateMovingAverageChart() {
        const windowSize = parseInt(maWindowInput.value, 10);
        const stockPrices = movingAverageChart.data.datasets[0].data;
        
        const maData = calculateMA(stockPrices, windowSize);
        
        movingAverageChart.data.datasets[1].data = maData;
        movingAverageChart.data.datasets[1].label = `MA (${windowSize} days)`;
        movingAverageChart.update();
    }

    function calculateMA(data, window) {
        let result = [];
        for (let i = 0; i < data.length; i++) {
            if (i < window - 1) {
                result.push(null);
            } else {
                let sum = 0;
                for (let j = 0; j < window; j++) {
                    sum += data[i - j];
                }
                result.push(sum / window);
            }
        }
        return result;
    }

    function createMovingAverageChart() {
        const ctx = document.getElementById('movingAverageChart').getContext('2d');
        const stockPrices = [150, 152, 155, 153, 158, 160, 162, 161, 165, 163, 168, 170, 172, 171, 169, 175, 178, 176, 180, 182, 185, 183, 188, 190, 187, 192, 195, 193, 198, 200];
        const labels = Array.from({ length: stockPrices.length }, (_, i) => `Day ${i + 1}`);
        const initialWindowSize = parseInt(maWindowInput.value, 10);
        const maData = calculateMA(stockPrices, initialWindowSize);

        movingAverageChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Stock Price',
                        data: stockPrices,
                        borderColor: 'rgba(32, 129, 195, 1)',
                        backgroundColor: 'rgba(32, 129, 195, 0.2)',
                        fill: false,
                        tension: 0.1
                    },
                    {
                        label: `MA (${initialWindowSize} days)`,
                        data: maData,
                        borderColor: 'rgba(255, 99, 132, 1)',
                        backgroundColor: 'rgba(255, 99, 132, 0.2)',
                        fill: false,
                        tension: 0.1
                    }
                ]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'Stock Price and Moving Average'
                    }
                }
            }
        });
    }

    function createLinearRegressionChart() {
        if (linearRegressionChart) return;

        const ctx = document.getElementById('linearRegressionChart').getContext('2d');
        const data = [
            { x: 1, y: 10 }, { x: 2, y: 22 }, { x: 3, y: 28 }, { x: 4, y: 45 },
            { x: 5, y: 53 }, { x: 6, y: 60 }, { x: 7, y: 68 }, { x: 8, y: 82 },
            { x: 9, y: 90 }, { x: 10, y: 105 }
        ];

        let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
        const n = data.length;
        data.forEach(({ x, y }) => {
            sumX += x;
            sumY += y;
            sumXY += x * y;
            sumXX += x * x;
        });

        const m = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
        const c = (sumY - m * sumX) / n;

        const regressionLine = data.map(({ x }) => m * x + c);

        linearRegressionChart = new Chart(ctx, {
            type: 'scatter',
            data: {
                datasets: [
                    {
                        label: 'Market vs. Stock',
                        data: data,
                        backgroundColor: 'rgba(32, 129, 195, 1)'
                    },
                    {
                        label: 'Regression Line',
                        data: data.map((d, i) => ({ x: d.x, y: regressionLine[i] })),
                        type: 'line',
                        borderColor: 'rgba(255, 99, 132, 1)',
                        fill: false,
                        tension: 0.1,
                        pointRadius: 0
                    }
                ]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'Linear Regression Model'
                    }
                },
                scales: {
                    x: {
                        title: { display: true, text: 'Market Performance' }
                    },

                    y: {
                        title: { display: true, text: 'Stock Price' }
                    }
                }
            }
        });
    }

    function createMonteCarloChart() {
        const ctx = document.getElementById('monteCarloChart').getContext('2d');
        monteCarloChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [{
                    label: 'Frequency',
                    data: [],
                    backgroundColor: 'rgba(75, 192, 192, 0.6)'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false },
                    title: {
                        display: true,
                        text: 'Distribution of Portfolio Outcomes'
                    }
                },
                scales: {
                    x: { title: { display: true, text: 'Final Portfolio Value' } },
                    y: { title: { display: true, text: 'Frequency' } }
                }
            }
        });
    }

    function runMonteCarloSimulation() {
        const initialValue = 10000;
        const years = 10;
        const simulations = 10000;
        const meanReturn = 0.08;
        const volatility = 0.15;

        let finalValues = [];
        for (let i = 0; i < simulations; i++) {
            let value = initialValue;
            for (let j = 0; j < years; j++) {
                const randomValue = Math.sqrt(-2 * Math.log(Math.random())) * Math.cos(2 * Math.PI * Math.random());
                const growth = Math.exp(meanReturn - (volatility * volatility) / 2 + volatility * randomValue);
                value *= growth;
            }
            finalValues.push(value);
        }

        const sum = finalValues.reduce((a, b) => a + b, 0);
        const avg = (sum / finalValues.length) || 0;
        simulationResultEl.textContent = `Average outcome after ${years} years: $${avg.toFixed(2)}`;
        
        // Update chart with histogram data
        const bins = 20;
        const min = Math.min(...finalValues);
        const max = Math.max(...finalValues);
        const binWidth = (max - min) / bins;
        
        let histogram = Array(bins).fill(0);
        let labels = [];

        for (let i = 0; i < bins; i++) {
            const binStart = min + i * binWidth;
            labels.push(`$${binStart.toFixed(0)}`);
            const binEnd = binStart + binWidth;
            finalValues.forEach(val => {
                if (val >= binStart && val < binEnd) {
                    histogram[i]++;
                }
            });
        }
        
        monteCarloChart.data.labels = labels;
        monteCarloChart.data.datasets[0].data = histogram;
        monteCarloChart.update();
    }

    maWindowInput.addEventListener('change', updateMovingAverageChart);
    if (runSimulationBtn) {
        runSimulationBtn.addEventListener('click', runMonteCarloSimulation);
    }

});