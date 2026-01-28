// Navigation functionality
const navButtons = document.querySelectorAll('.nav-btn');
const contentSections = document.querySelectorAll('.content-section');

navButtons.forEach(button => {
    button.addEventListener('click', () => {
        const category = button.getAttribute('data-category');
        navigateToCategory(category);
    });
});

function navigateToCategory(category) {
    // Update active button
    navButtons.forEach(btn => btn.classList.remove('active'));
    const activeButton = document.querySelector(`[data-category="${category}"]`);
    if (activeButton) {
        activeButton.classList.add('active');
    }

    // Update active section
    contentSections.forEach(section => section.classList.remove('active'));
    const activeSection = document.getElementById(category);
    if (activeSection) {
        activeSection.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Regression Demo - House Price Prediction
const sizeSlider = document.getElementById('sizeSlider');
const sizeValue = document.getElementById('sizeValue');
const predictedPrice = document.getElementById('predictedPrice');
const regressionChart = document.getElementById('regressionChart');

if (sizeSlider) {
    // Draw regression line on canvas
    const ctx = regressionChart.getContext('2d');

    function drawRegressionChart(currentSize) {
        const width = regressionChart.width = regressionChart.offsetWidth;
        const height = regressionChart.height = regressionChart.offsetHeight;

        ctx.clearRect(0, 0, width, height);

        // Draw axes
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(40, height - 40);
        ctx.lineTo(width - 20, height - 40);
        ctx.moveTo(40, height - 40);
        ctx.lineTo(40, 20);
        ctx.stroke();

        // Draw axis labels
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '12px sans-serif';
        ctx.fillText('Size (sq ft)', width / 2 - 30, height - 10);
        ctx.save();
        ctx.translate(15, height / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillText('Price ($)', 0, 0);
        ctx.restore();

        // Draw data points and regression line
        const dataPoints = [
            { size: 500, price: 150000 },
            { size: 1000, price: 220000 },
            { size: 1500, price: 300000 },
            { size: 2000, price: 380000 },
            { size: 2500, price: 450000 },
            { size: 3000, price: 520000 },
            { size: 3500, price: 600000 },
            { size: 4000, price: 680000 }
        ];

        const minSize = 500;
        const maxSize = 4500;
        const minPrice = 100000;
        const maxPrice = 700000;

        // Scale function
        const scaleX = (size) => 40 + ((size - minSize) / (maxSize - minSize)) * (width - 60);
        const scaleY = (price) => height - 40 - ((price - minPrice) / (maxPrice - minPrice)) * (height - 60);

        // Draw regression line
        ctx.strokeStyle = '#6366f1';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(scaleX(minSize), scaleY(minSize * 150 + 75000));
        ctx.lineTo(scaleX(maxSize), scaleY(maxSize * 150 + 75000));
        ctx.stroke();

        // Draw data points
        dataPoints.forEach(point => {
            ctx.fillStyle = '#8b5cf6';
            ctx.beginPath();
            ctx.arc(scaleX(point.size), scaleY(point.price), 6, 0, Math.PI * 2);
            ctx.fill();
        });

        // Draw current prediction point
        const currentPrice = currentSize * 150 + 75000;
        ctx.fillStyle = '#ec4899';
        ctx.strokeStyle = '#ec4899';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(scaleX(currentSize), scaleY(currentPrice), 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(scaleX(currentSize), scaleY(currentPrice), 12, 0, Math.PI * 2);
        ctx.stroke();
    }

    sizeSlider.addEventListener('input', (e) => {
        const size = parseInt(e.target.value);
        sizeValue.textContent = size;

        // Simple linear regression: price = size * 150 + 75000
        const price = size * 150 + 75000;
        predictedPrice.textContent = price.toLocaleString();

        drawRegressionChart(size);
    });

    // Initial draw
    drawRegressionChart(1500);
}

// Reinforcement Learning Game
let robotPosition = 0;
let rewardCount = 0;
let stepCount = 0;
const gameGrid = document.querySelector('.game-grid');

function moveRobot(direction) {
    if (!gameGrid) return;

    const cells = gameGrid.querySelectorAll('.grid-cell');
    let newPosition = robotPosition;

    // Calculate new position based on direction
    switch(direction) {
        case 'up':
            newPosition = robotPosition - 3;
            break;
        case 'down':
            newPosition = robotPosition + 3;
            break;
        case 'left':
            newPosition = robotPosition - 1;
            break;
        case 'right':
            newPosition = robotPosition + 1;
            break;
    }

    // Check bounds
    if (newPosition < 0 || newPosition >= 9) return;
    if (direction === 'left' && robotPosition % 3 === 0) return;
    if (direction === 'right' && robotPosition % 3 === 2) return;

    // Check for obstacle
    if (cells[newPosition].classList.contains('obstacle')) {
        rewardCount -= 1;
        updateStats();
        flashCell(cells[newPosition], '#ef4444');
        return;
    }

    // Check for reward
    if (cells[newPosition].classList.contains('reward')) {
        rewardCount += 10;
        flashCell(cells[newPosition], '#f59e0b');
        setTimeout(() => {
            alert('🎉 Goal reached! The robot learned to navigate to the reward!');
            resetGame();
        }, 300);
    }

    // Move robot
    cells[robotPosition].textContent = '';
    cells[robotPosition].classList.remove('start');
    robotPosition = newPosition;
    cells[robotPosition].textContent = '🤖';
    cells[robotPosition].classList.add('start');

    stepCount += 1;
    updateStats();
}

function flashCell(cell, color) {
    cell.style.backgroundColor = color + '40';
    setTimeout(() => {
        cell.style.backgroundColor = '';
    }, 300);
}

function updateStats() {
    const rewardElement = document.getElementById('rewardCount');
    const stepElement = document.getElementById('stepCount');
    if (rewardElement) rewardElement.textContent = rewardCount;
    if (stepElement) stepElement.textContent = stepCount;
}

function resetGame() {
    if (!gameGrid) return;

    const cells = gameGrid.querySelectorAll('.grid-cell');
    cells[robotPosition].textContent = '';
    cells[robotPosition].classList.remove('start');
    robotPosition = 0;
    cells[0].textContent = '🤖';
    cells[0].classList.add('start');
    rewardCount = 0;
    stepCount = 0;
    updateStats();
}

// Keyboard controls for RL game
document.addEventListener('keydown', (e) => {
    const activeSection = document.querySelector('.content-section.active');
    if (activeSection && activeSection.id === 'reinforcement') {
        switch(e.key) {
            case 'ArrowUp':
                e.preventDefault();
                moveRobot('up');
                break;
            case 'ArrowDown':
                e.preventDefault();
                moveRobot('down');
                break;
            case 'ArrowLeft':
                e.preventDefault();
                moveRobot('left');
                break;
            case 'ArrowRight':
                e.preventDefault();
                moveRobot('right');
                break;
        }
    }
});

// Animate ML process steps
function animateMLProcess() {
    const steps = document.querySelectorAll('.process-step');
    if (steps.length === 0) return;

    let currentStep = 0;
    setInterval(() => {
        steps.forEach((step, index) => {
            if (index === currentStep) {
                step.style.transform = 'scale(1.1)';
                step.style.borderColor = '#ec4899';
            } else {
                step.style.transform = 'scale(1)';
                step.style.borderColor = '#6366f1';
            }
        });
        currentStep = (currentStep + 1) % steps.length;
    }, 2000);
}

// Animate clustering
function animateClustering() {
    const clusters = document.querySelectorAll('.cluster');
    if (clusters.length === 0) return;

    clusters.forEach((cluster, index) => {
        cluster.style.animationDelay = `${index * 0.3}s`;
    });
}

// Initialize animations when page loads
window.addEventListener('load', () => {
    animateMLProcess();
    animateClustering();

    // Add smooth transitions
    document.querySelectorAll('.ml-card, .nav-btn').forEach(element => {
        element.style.transition = 'all 0.3s ease';
    });
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key >= '1' && e.key <= '6') {
        const categories = ['overview', 'supervised', 'unsupervised', 'reinforcement', 'other', 'comparison'];
        const index = parseInt(e.key) - 1;
        if (index < categories.length) {
            navigateToCategory(categories[index]);
        }
    }
});

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all subcategories and example boxes
document.querySelectorAll('.subcategory, .example-box').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'all 0.6s ease';
    observer.observe(element);
});

// Add tooltip functionality
const algorithmItems = document.querySelectorAll('.algorithm-list li');
algorithmItems.forEach(item => {
    item.style.cursor = 'pointer';
    item.addEventListener('mouseenter', function() {
        this.style.color = '#6366f1';
        this.style.transform = 'translateX(5px)';
    });
    item.addEventListener('mouseleave', function() {
        this.style.color = '';
        this.style.transform = 'translateX(0)';
    });
});

// Simulate data flow animation for online learning
function animateDataStream() {
    const streamItems = document.querySelectorAll('.stream-item');
    if (streamItems.length === 0) return;

    streamItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.5}s`;
    });
}

// Call animations
setTimeout(animateDataStream, 100);

// Add click counter for demonstration
let clickCount = 0;
document.querySelectorAll('.ml-card').forEach(card => {
    card.addEventListener('click', () => {
        clickCount++;
        if (clickCount % 10 === 0) {
            console.log(`You've explored ${clickCount} ML concepts! Keep learning!`);
        }
    });
});

// Performance optimization: Lazy load animations
let hasInitialized = false;
window.addEventListener('scroll', () => {
    if (!hasInitialized && window.scrollY > 100) {
        hasInitialized = true;
        // Additional animations can be triggered here
    }
});

// Add responsive chart resizing
window.addEventListener('resize', () => {
    if (regressionChart && sizeSlider) {
        const currentSize = parseInt(sizeSlider.value);
        drawRegressionChart(currentSize);
    }
});

// Algorithm Recommendation System
function getRecommendation() {
    const problemType = document.getElementById('problemType').value;
    const datasetSize = document.getElementById('datasetSize').value;
    const interpretability = document.getElementById('interpretability').value;

    if (!problemType || !datasetSize || !interpretability) {
        alert('Please select all options to get a recommendation.');
        return;
    }

    const recommendations = getAlgorithmRecommendations(problemType, datasetSize, interpretability);
    displayRecommendations(recommendations);
}

function getAlgorithmRecommendations(problem, size, interpret) {
    const recommendations = [];

    if (problem === 'classification') {
        if (interpret === 'high') {
            recommendations.push({
                name: 'Logistic Regression',
                reason: 'Highly interpretable with clear coefficient meanings. Perfect for understanding feature importance.',
                complexity: 'Low'
            });
            recommendations.push({
                name: 'Decision Trees',
                reason: 'Visual tree structure makes decisions transparent and easy to explain.',
                complexity: 'Medium'
            });
        }

        if (size === 'small') {
            recommendations.push({
                name: 'Naive Bayes',
                reason: 'Works well with small datasets and requires minimal training data.',
                complexity: 'Low'
            });
            recommendations.push({
                name: 'K-Nearest Neighbors',
                reason: 'Simple algorithm that performs well on small datasets without training.',
                complexity: 'Low'
            });
        }

        if (size === 'large' && interpret === 'low') {
            recommendations.push({
                name: 'XGBoost / LightGBM',
                reason: 'State-of-the-art performance on large tabular datasets. Highly accurate.',
                complexity: 'High'
            });
            recommendations.push({
                name: 'Neural Networks',
                reason: 'Scales well to large datasets and can capture complex patterns.',
                complexity: 'High'
            });
        }

        if (size === 'medium') {
            recommendations.push({
                name: 'Random Forest',
                reason: 'Great balance of accuracy and robustness. Works well on medium-sized datasets.',
                complexity: 'Medium-High'
            });
            recommendations.push({
                name: 'Support Vector Machines',
                reason: 'Effective for medium-sized datasets with clear margins between classes.',
                complexity: 'Medium-High'
            });
        }
    }

    if (problem === 'regression') {
        if (interpret === 'high') {
            recommendations.push({
                name: 'Linear Regression',
                reason: 'Most interpretable regression method. Clear coefficient interpretation.',
                complexity: 'Low'
            });
            recommendations.push({
                name: 'Ridge/Lasso Regression',
                reason: 'Adds regularization while maintaining interpretability. Lasso provides feature selection.',
                complexity: 'Low-Medium'
            });
        }

        if (size === 'large') {
            recommendations.push({
                name: 'XGBoost Regression',
                reason: 'Excellent performance on large datasets. Handles non-linear relationships well.',
                complexity: 'High'
            });
        }

        if (size === 'small' || size === 'medium') {
            recommendations.push({
                name: 'Random Forest Regression',
                reason: 'Robust to overfitting and works well with medium-sized datasets.',
                complexity: 'Medium-High'
            });
        }
    }

    if (problem === 'clustering') {
        if (size === 'small') {
            recommendations.push({
                name: 'Hierarchical Clustering',
                reason: 'Creates dendrogram for exploring cluster hierarchies. Good for small datasets.',
                complexity: 'Medium-High'
            });
        }

        if (size === 'large') {
            recommendations.push({
                name: 'K-Means',
                reason: 'Fast and scalable. Works well on large datasets with spherical clusters.',
                complexity: 'Low-Medium'
            });
        }

        recommendations.push({
            name: 'DBSCAN',
            reason: 'Finds arbitrarily shaped clusters and identifies outliers automatically.',
            complexity: 'Medium'
        });
    }

    if (problem === 'dimensionality') {
        if (interpret === 'high') {
            recommendations.push({
                name: 'Principal Component Analysis (PCA)',
                reason: 'Components are interpretable linear combinations. Fast and efficient.',
                complexity: 'Medium'
            });
        }

        recommendations.push({
            name: 't-SNE',
            reason: 'Excellent for 2D/3D visualization. Preserves local structure beautifully.',
            complexity: 'High'
        });

        if (size === 'large') {
            recommendations.push({
                name: 'UMAP',
                reason: 'Faster than t-SNE and scalable to large datasets. Preserves both local and global structure.',
                complexity: 'Medium-High'
            });
        }
    }

    return recommendations;
}

function displayRecommendations(recommendations) {
    const resultDiv = document.getElementById('recommendationResult');
    const contentDiv = document.getElementById('recommendationContent');

    if (recommendations.length === 0) {
        contentDiv.innerHTML = '<p>No specific recommendations for this combination. Try a general-purpose algorithm like Random Forest.</p>';
    } else {
        let html = '';
        recommendations.forEach((rec, index) => {
            html += `
                <div class="recommended-algo">
                    <h5>${index + 1}. ${rec.name} <span class="complexity" style="font-size: 0.8rem; margin-left: 0.5rem;">Complexity: ${rec.complexity}</span></h5>
                    <p>${rec.reason}</p>
                </div>
            `;
        });
        contentDiv.innerHTML = html;
    }

    resultDiv.style.display = 'block';
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Console welcome message
console.log('%c🤖 Machine Learning Explorer', 'font-size: 20px; color: #6366f1; font-weight: bold;');
console.log('%cExplore different ML types and learn interactively!', 'font-size: 14px; color: #8b5cf6;');
console.log('%cKeyboard shortcuts: Press 1-6 to navigate between sections', 'font-size: 12px; color: #cbd5e1;');
