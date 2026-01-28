// Quiz answers (correct answers)
const correctAnswers = {
    q1: 'b', // Freemium Model
    q2: 'c', // Marketplace Model
    q3: 'b', // Displaying ads to users
    q4: 'b', // Razor and Blades Model
    q5: 'a', // Subscription Model
    q6: 'b', // Cloud-based software accessed via subscription
    q7: 'c', // Marketplace Model
    q8: 'c'  // Franchise Model
};

// Tab Navigation
function initTabNavigation() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');

            // Scroll to top smoothly
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
}

// Quiz functionality
function initQuiz() {
    const submitButton = document.getElementById('submit-quiz');
    const retakeButton = document.getElementById('retake-quiz');
    const quizResults = document.getElementById('quiz-results');
    const quizQuestions = document.getElementById('quiz-questions');

    submitButton.addEventListener('click', submitQuiz);
    retakeButton.addEventListener('click', retakeQuiz);
}

function submitQuiz() {
    const userAnswers = {};
    let allAnswered = true;

    // Collect user answers
    for (let question in correctAnswers) {
        const selectedOption = document.querySelector(`input[name="${question}"]:checked`);
        if (selectedOption) {
            userAnswers[question] = selectedOption.value;
        } else {
            allAnswered = false;
        }
    }

    // Check if all questions are answered
    if (!allAnswered) {
        alert('Please answer all questions before submitting!');
        return;
    }

    // Calculate score
    let score = 0;
    for (let question in correctAnswers) {
        if (userAnswers[question] === correctAnswers[question]) {
            score++;
        }
    }

    // Show visual feedback for each question
    highlightAnswers(userAnswers);

    // Display results
    displayResults(score);

    // Disable all radio buttons
    const allRadios = document.querySelectorAll('input[type="radio"]');
    allRadios.forEach(radio => radio.disabled = true);

    // Hide submit button
    document.getElementById('submit-quiz').style.display = 'none';

    // Scroll to results
    setTimeout(() => {
        document.getElementById('quiz-results').scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }, 300);
}

function highlightAnswers(userAnswers) {
    for (let question in correctAnswers) {
        const correctAnswer = correctAnswers[question];
        const userAnswer = userAnswers[question];

        // Get all options for this question
        const options = document.querySelectorAll(`input[name="${question}"]`);

        options.forEach(option => {
            const optionLabel = option.parentElement;

            // Highlight correct answer
            if (option.value === correctAnswer) {
                optionLabel.classList.add('correct');
            }

            // Highlight incorrect user answer
            if (option.value === userAnswer && userAnswer !== correctAnswer) {
                optionLabel.classList.add('incorrect');
            }
        });
    }
}

function displayResults(score) {
    const quizResults = document.getElementById('quiz-results');
    const scoreElement = document.getElementById('score');
    const scoreMessage = document.getElementById('score-message');

    const totalQuestions = Object.keys(correctAnswers).length;
    const percentage = (score / totalQuestions) * 100;

    // Update score
    scoreElement.textContent = score;

    // Determine message and style based on score
    let message = '';
    let messageClass = '';

    if (percentage === 100) {
        message = 'Perfect! You have mastered business models!';
        messageClass = 'excellent';
    } else if (percentage >= 75) {
        message = 'Great job! You have a strong understanding of business models.';
        messageClass = 'excellent';
    } else if (percentage >= 50) {
        message = 'Good effort! Review the material to improve your understanding.';
        messageClass = 'good';
    } else {
        message = 'Keep learning! Review the business models and try again.';
        messageClass = 'needs-improvement';
    }

    scoreMessage.textContent = message;
    scoreMessage.className = `score-message ${messageClass}`;

    // Show results
    quizResults.classList.remove('hidden');
}

function retakeQuiz() {
    // Reset all visual feedback
    const allOptions = document.querySelectorAll('.option');
    allOptions.forEach(option => {
        option.classList.remove('correct', 'incorrect');
    });

    // Clear all radio selections
    const allRadios = document.querySelectorAll('input[type="radio"]');
    allRadios.forEach(radio => {
        radio.checked = false;
        radio.disabled = false;
    });

    // Hide results
    document.getElementById('quiz-results').classList.add('hidden');

    // Show submit button
    document.getElementById('submit-quiz').style.display = 'block';

    // Scroll to top of quiz
    document.getElementById('quiz-questions').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Survey functionality
const businessModels = {
    subscription: {
        name: 'Subscription Model',
        icon: '🔄',
        description: 'Customers pay a recurring fee (monthly/yearly) for continuous access to your product or service.',
        reasons: [],
        steps: [
            'Define your core value proposition that justifies recurring payments',
            'Determine pricing tiers (monthly vs. yearly, different feature levels)',
            'Build retention features to reduce churn',
            'Set up payment infrastructure for recurring billing',
            'Create onboarding flows to demonstrate value quickly'
        ],
        examples: 'Netflix, Spotify, Adobe Creative Cloud, Microsoft 365'
    },
    freemium: {
        name: 'Freemium Model',
        icon: '🎁',
        description: 'Offer basic services for free while charging for premium features, allowing users to experience value before committing.',
        reasons: [],
        steps: [
            'Identify which features should be free vs. premium',
            'Build a compelling free tier that demonstrates value',
            'Create upgrade triggers and conversion funnels',
            'Implement usage analytics to optimize conversion',
            'Design premium features that solve user pain points'
        ],
        examples: 'Dropbox, LinkedIn, Slack, Canva'
    },
    marketplace: {
        name: 'Marketplace Model',
        icon: '🏪',
        description: 'Connect buyers and sellers on your platform, earning commission on transactions while creating network effects.',
        reasons: [],
        steps: [
            'Build both sides of the marketplace (supply and demand)',
            'Solve the chicken-and-egg problem (which side to focus on first)',
            'Implement trust and safety features (ratings, reviews, verification)',
            'Determine commission structure and payment processing',
            'Create mechanisms to handle disputes and ensure quality'
        ],
        examples: 'Airbnb, Uber, eBay, Etsy'
    },
    ecommerce: {
        name: 'E-commerce Model',
        icon: '🛒',
        description: 'Sell products directly to consumers online with full control over inventory and customer experience.',
        reasons: [],
        steps: [
            'Source or manufacture your products',
            'Set up e-commerce platform and payment processing',
            'Build inventory management and fulfillment systems',
            'Develop marketing and customer acquisition strategies',
            'Optimize for conversion and customer lifetime value'
        ],
        examples: 'Amazon, Warby Parker, Casper, Allbirds'
    },
    advertising: {
        name: 'Advertising Model',
        icon: '📢',
        description: 'Provide free services to users while generating revenue by displaying targeted advertisements.',
        reasons: [],
        steps: [
            'Build a product that attracts a large user base',
            'Focus on user engagement and time spent in your product',
            'Implement ad serving infrastructure',
            'Collect user data ethically for targeting (with consent)',
            'Balance user experience with monetization'
        ],
        examples: 'Google Search, Facebook, YouTube, Twitter'
    },
    saas: {
        name: 'SaaS (Software as a Service)',
        icon: '☁️',
        description: 'Deliver cloud-based software via subscription, typically targeting businesses with scalable infrastructure.',
        reasons: [],
        steps: [
            'Develop your software solution with a specific use case',
            'Build cloud infrastructure for hosting and scaling',
            'Implement user authentication and data security',
            'Create onboarding and customer success programs',
            'Establish pricing based on value delivered (per user, per feature, etc.)'
        ],
        examples: 'Salesforce, Shopify, HubSpot, Zoom'
    },
    razorblades: {
        name: 'Razor and Blades Model',
        icon: '🪒',
        description: 'Sell the base product at low margins while profiting from high-margin recurring consumables.',
        reasons: [],
        steps: [
            'Design a durable base product with consumable components',
            'Price the base product competitively (potentially at a loss)',
            'Create consumables with strong margins',
            'Build in lock-in mechanisms (proprietary formats)',
            'Ensure reliable supply of consumables'
        ],
        examples: 'Gillette razors, Nespresso, printers and ink cartridges'
    },
    franchise: {
        name: 'Franchise Model',
        icon: '🏢',
        description: 'License your brand and business system to independent operators, enabling rapid geographic expansion.',
        reasons: [],
        steps: [
            'Standardize and document your business operations',
            'Create franchise agreements and legal structure',
            'Develop comprehensive training programs',
            'Build support systems for franchisees',
            'Establish brand standards and quality control'
        ],
        examples: 'McDonald\'s, Subway, 7-Eleven, Anytime Fitness'
    }
};

function initSurvey() {
    const surveyForm = document.getElementById('survey-form');
    const retakeSurveyButton = document.getElementById('retake-survey');

    surveyForm.addEventListener('submit', submitSurvey);
    retakeSurveyButton.addEventListener('click', retakeSurvey);
}

function submitSurvey(e) {
    e.preventDefault();

    // Collect survey answers
    const answers = {
        productType: document.querySelector('input[name="productType"]:checked')?.value,
        revenue: document.querySelector('input[name="revenue"]:checked')?.value,
        acquisition: document.querySelector('input[name="acquisition"]:checked')?.value,
        freeAccess: document.querySelector('input[name="freeAccess"]:checked')?.value,
        growth: document.querySelector('input[name="growth"]:checked')?.value
    };

    // Check if all questions are answered
    if (Object.values(answers).some(val => !val)) {
        alert('Please answer all questions to get your recommendation!');
        return;
    }

    // Determine best business model
    const recommendation = determineBusinessModel(answers);

    // Display recommendation
    displayRecommendation(recommendation, answers);

    // Hide form and show results
    document.getElementById('survey-form').style.display = 'none';
    document.getElementById('survey-results').classList.remove('hidden');

    // Scroll to results
    setTimeout(() => {
        document.getElementById('survey-results').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }, 300);
}

function determineBusinessModel(answers) {
    const scores = {
        subscription: 0,
        freemium: 0,
        marketplace: 0,
        ecommerce: 0,
        advertising: 0,
        saas: 0,
        razorblades: 0,
        franchise: 0
    };

    const reasons = {
        subscription: [],
        freemium: [],
        marketplace: [],
        ecommerce: [],
        advertising: [],
        saas: [],
        razorblades: [],
        franchise: []
    };

    // Product Type scoring
    if (answers.productType === 'physical') {
        scores.ecommerce += 3;
        scores.razorblades += 2;
        scores.franchise += 1;
        reasons.ecommerce.push('You\'re offering physical products');
    } else if (answers.productType === 'digital') {
        scores.subscription += 2;
        scores.saas += 3;
        scores.freemium += 2;
        reasons.saas.push('Digital products work well with cloud-based delivery');
        reasons.subscription.push('Digital content suits recurring access models');
    } else if (answers.productType === 'service') {
        scores.subscription += 2;
        scores.marketplace += 2;
        scores.franchise += 1;
        reasons.marketplace.push('Services can be facilitated through platforms');
    } else if (answers.productType === 'platform') {
        scores.marketplace += 3;
        scores.advertising += 2;
        reasons.marketplace.push('You\'re building a platform to connect people');
    }

    // Revenue preference scoring
    if (answers.revenue === 'recurring') {
        scores.subscription += 3;
        scores.saas += 3;
        scores.razorblades += 1;
        reasons.subscription.push('You prefer predictable recurring revenue');
        reasons.saas.push('Recurring payments align with subscription software');
    } else if (answers.revenue === 'onetime') {
        scores.ecommerce += 3;
        scores.franchise += 1;
        reasons.ecommerce.push('One-time purchases fit traditional e-commerce');
    } else if (answers.revenue === 'commission') {
        scores.marketplace += 3;
        reasons.marketplace.push('Transaction fees are perfect for marketplace models');
    } else if (answers.revenue === 'ads') {
        scores.advertising += 3;
        scores.freemium += 1;
        reasons.advertising.push('Ad revenue works when you have large user bases');
    }

    // Acquisition strategy scoring
    if (answers.acquisition === 'viral') {
        scores.freemium += 3;
        scores.marketplace += 2;
        scores.advertising += 2;
        reasons.freemium.push('Free tiers drive viral adoption');
    } else if (answers.acquisition === 'direct') {
        scores.saas += 2;
        scores.ecommerce += 2;
        scores.subscription += 1;
        reasons.saas.push('Direct sales work well for B2B software');
    } else if (answers.acquisition === 'partnerships') {
        scores.franchise += 3;
        scores.marketplace += 1;
        reasons.franchise.push('Partnerships align with franchising strategy');
    } else if (answers.acquisition === 'organic') {
        scores.subscription += 1;
        scores.freemium += 2;
        scores.saas += 1;
    }

    // Free access preference scoring
    if (answers.freeAccess === 'yes') {
        scores.freemium += 3;
        scores.advertising += 2;
        reasons.freemium.push('Free tier with premium upsells matches your strategy');
        reasons.advertising.push('Free access enables ad-supported models');
    } else if (answers.freeAccess === 'trial') {
        scores.subscription += 2;
        scores.saas += 2;
        reasons.subscription.push('Free trials help convert to paid subscriptions');
    } else if (answers.freeAccess === 'no') {
        scores.ecommerce += 2;
        scores.razorblades += 1;
        scores.subscription += 1;
        reasons.ecommerce.push('Immediate payment aligns with product sales');
    }

    // Growth priority scoring
    if (answers.growth === 'userbase') {
        scores.freemium += 2;
        scores.advertising += 3;
        scores.marketplace += 2;
        reasons.advertising.push('Massive user base is essential for ad revenue');
        reasons.marketplace.push('Network effects require large user bases');
    } else if (answers.growth === 'revenue') {
        scores.ecommerce += 2;
        scores.subscription += 2;
        scores.saas += 2;
        reasons.subscription.push('Subscriptions provide immediate recurring revenue');
    } else if (answers.growth === 'geographic') {
        scores.franchise += 3;
        scores.ecommerce += 1;
        reasons.franchise.push('Franchising enables rapid geographic expansion');
    } else if (answers.growth === 'retention') {
        scores.subscription += 3;
        scores.saas += 2;
        scores.razorblades += 2;
        reasons.subscription.push('Focus on retention suits subscription models');
        reasons.razorblades.push('Consumables create natural customer retention');
    }

    // Find the model with highest score
    let maxScore = 0;
    let recommendedModel = 'subscription';

    for (const [model, score] of Object.entries(scores)) {
        if (score > maxScore) {
            maxScore = score;
            recommendedModel = model;
        }
    }

    // Get the model data and add reasons
    const modelData = { ...businessModels[recommendedModel] };
    modelData.reasons = reasons[recommendedModel].length > 0
        ? reasons[recommendedModel]
        : ['This model aligns well with your overall business strategy'];

    return modelData;
}

function displayRecommendation(model, answers) {
    document.getElementById('rec-icon').textContent = model.icon;
    document.getElementById('rec-model-name').textContent = model.name;
    document.getElementById('rec-description').textContent = model.description;

    // Display reasons
    const reasonsList = document.getElementById('rec-reasons');
    reasonsList.innerHTML = '';
    model.reasons.forEach(reason => {
        const li = document.createElement('li');
        li.textContent = reason;
        reasonsList.appendChild(li);
    });

    // Display next steps
    const stepsList = document.getElementById('rec-steps');
    stepsList.innerHTML = '';
    model.steps.forEach(step => {
        const li = document.createElement('li');
        li.textContent = step;
        stepsList.appendChild(li);
    });

    // Display examples
    document.getElementById('rec-examples-text').textContent = model.examples;
}

function retakeSurvey() {
    // Clear all radio selections
    const allRadios = document.querySelectorAll('#survey-form input[type="radio"]');
    allRadios.forEach(radio => {
        radio.checked = false;
    });

    // Hide results and show form
    document.getElementById('survey-results').classList.add('hidden');
    document.getElementById('survey-form').style.display = 'block';

    // Scroll to top of survey
    document.getElementById('survey-form').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initTabNavigation();
    initQuiz();
    initSurvey();
});

// Add smooth scrolling for better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
