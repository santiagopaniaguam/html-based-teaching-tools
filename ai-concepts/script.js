const topics = {
    intro: {
        title: "Introduction: What You'll Learn",
        content: `
            <p>Welcome! This guide will help you understand what AI actually is, cutting through the marketing hype and focusing on the real technology.</p>

            <div class="highlight-box">
                <h3>Key Takeaway</h3>
                <p><strong>AI is primarily Machine Learning</strong> - algorithms that learn patterns from data. It's not sentient, it doesn't "think" like humans, and it's not magic.</p>
            </div>

            <h3>What You'll Discover</h3>
            <ul>
                <li>The real definition of AI vs marketing buzzwords</li>
                <li>How machine learning actually works</li>
                <li>Different types of ML algorithms</li>
                <li>What neural networks really are</li>
                <li>The training process demystified</li>
                <li>Real limitations of current AI</li>
                <li>Common myths debunked</li>
            </ul>

            <p>Let's start with the fundamental question: What is AI?</p>
        `
    },

    "what-is-ai": {
        title: "What is AI?",
        content: `
            <h3>The Marketing Version</h3>
            <p>Marketing often portrays AI as intelligent machines that think, reason, and understand like humans. This creates unrealistic expectations.</p>

            <h3>The Reality</h3>
            <p><strong>Artificial Intelligence</strong> is the broader field of creating systems that can perform tasks typically requiring human intelligence. But in practice, modern "AI" is almost entirely <strong>Machine Learning</strong>.</p>

            <div class="highlight-box">
                <h3>Machine Learning = Pattern Recognition</h3>
                <p>At its core, ML is about finding patterns in data and using those patterns to make predictions or decisions. That's it. No consciousness, no understanding, just sophisticated pattern matching.</p>
            </div>

            <h3>The AI Hierarchy</h3>
            <ol>
                <li><strong>Artificial Intelligence (Broad)</strong> - Any system mimicking intelligent behavior</li>
                <li><strong>Machine Learning (Subset of AI)</strong> - Systems that learn from data</li>
                <li><strong>Deep Learning (Subset of ML)</strong> - ML using neural networks with many layers</li>
            </ol>

            <h3>What Modern "AI" Actually Does</h3>
            <ul>
                <li><strong>Classification:</strong> "Is this email spam or not?"</li>
                <li><strong>Prediction:</strong> "What will the stock price be tomorrow?"</li>
                <li><strong>Generation:</strong> "Create text/images that match patterns in training data"</li>
                <li><strong>Clustering:</strong> "Group similar customers together"</li>
            </ul>

            <p>All of these are pattern recognition tasks, not genuine intelligence.</p>
        `
    },

    "machine-learning": {
        title: "Machine Learning Explained",
        content: `
            <h3>The Simple Definition</h3>
            <p>Machine Learning is programming computers to learn from examples instead of writing explicit rules.</p>

            <div class="highlight-box">
                <h3>Traditional Programming vs Machine Learning</h3>
                <p><strong>Traditional:</strong> You write rules → Computer follows rules → Output</p>
                <p><strong>Machine Learning:</strong> You provide examples → Computer finds patterns → Computer applies patterns to new data</p>
            </div>

            <h3>A Simple Example: Email Spam Filter</h3>

            <h4>Traditional Approach (Hard)</h4>
            <ul>
                <li>Write rules: "If email contains 'FREE MONEY' → spam"</li>
                <li>Problem: Need thousands of rules, easy to bypass</li>
            </ul>

            <h4>Machine Learning Approach</h4>
            <ul>
                <li>Show the computer 10,000 emails labeled "spam" or "not spam"</li>
                <li>Algorithm finds patterns (certain words, sender patterns, etc.)</li>
                <li>Uses these patterns to classify new emails</li>
                <li>Adapts as it sees more examples</li>
            </ul>

            <h3>The Core Process</h3>
            <ol>
                <li><strong>Collect Data:</strong> Gather examples (images, text, numbers)</li>
                <li><strong>Train Model:</strong> Algorithm finds patterns in the data</li>
                <li><strong>Validate:</strong> Test on new data to see if patterns work</li>
                <li><strong>Deploy:</strong> Use the model to make predictions</li>
            </ol>

            <div class="warning-box">
                <h3>Critical Understanding</h3>
                <p>ML models don't "understand" anything. They're mathematical functions that map inputs to outputs based on statistical patterns. An image classifier doesn't "see" - it finds pixel patterns correlated with labels.</p>
            </div>

            <h3>What Makes It "Learn"?</h3>
            <p>The "learning" is mathematical optimization. The algorithm adjusts internal parameters to minimize prediction errors on training data. It's sophisticated curve-fitting, not understanding.</p>
        `
    },

    "neural-networks": {
        title: "Neural Networks Demystified",
        content: `
            <h3>What They Are (Really)</h3>
            <p>Neural networks are <strong>not</strong> electronic brains. They're mathematical models inspired by a simplified view of biological neurons, but they work completely differently.</p>

            <div class="highlight-box">
                <h3>Simple Explanation</h3>
                <p>A neural network is layers of mathematical functions that transform input data into output predictions through weighted connections.</p>
            </div>

            <h3>The Basic Structure</h3>
            <ul>
                <li><strong>Input Layer:</strong> Receives raw data (pixels, words, numbers)</li>
                <li><strong>Hidden Layers:</strong> Perform mathematical transformations</li>
                <li><strong>Output Layer:</strong> Produces the final prediction</li>
            </ul>

            <h3>How They Work (Simplified)</h3>
            <ol>
                <li>Input data enters as numbers</li>
                <li>Each layer multiplies inputs by weights and adds biases</li>
                <li>Non-linear functions (activations) are applied</li>
                <li>Process repeats through layers</li>
                <li>Final layer outputs prediction</li>
            </ol>

            <h3>What Makes Them "Deep"?</h3>
            <p><strong>Deep Learning</strong> just means using neural networks with many layers (often 10-100+). More layers can learn more complex patterns, but require more data and computation.</p>

            <h3>Common Types</h3>
            <ul>
                <li><strong>Feedforward:</strong> Basic type, data flows one direction</li>
                <li><strong>Convolutional (CNN):</strong> Good for images, detects visual patterns</li>
                <li><strong>Recurrent (RNN):</strong> Good for sequences (text, time series)</li>
                <li><strong>Transformers:</strong> Modern architecture for language (GPT, BERT)</li>
            </ul>

            <div class="warning-box">
                <h3>Reality Check</h3>
                <p>Neural networks are just function approximators. They find mathematical relationships between inputs and outputs. There's no consciousness, no understanding, no reasoning - just pattern matching with calculus.</p>
            </div>

            <h3>Why They're Powerful</h3>
            <p>They can learn extremely complex patterns that humans couldn't easily program. But they're only as good as their training data and can fail in unexpected ways.</p>
        `
    },

    "training": {
        title: "Training Machine Learning Models",
        content: `
            <h3>What is "Training"?</h3>
            <p>Training is the process of adjusting a model's internal parameters so it makes accurate predictions on your data.</p>

            <div class="highlight-box">
                <h3>The Training Loop</h3>
                <ol>
                    <li><strong>Initialize:</strong> Start with random parameters</li>
                    <li><strong>Predict:</strong> Run data through the model</li>
                    <li><strong>Compare:</strong> Calculate how wrong the predictions are (loss)</li>
                    <li><strong>Adjust:</strong> Update parameters to reduce error</li>
                    <li><strong>Repeat:</strong> Do this thousands of times</li>
                </ol>
            </div>

            <h3>Key Concepts</h3>

            <h4>Loss Function</h4>
            <p>A mathematical measure of how wrong the model's predictions are. Training aims to minimize this.</p>

            <h4>Gradient Descent</h4>
            <p>The optimization algorithm that figures out how to adjust parameters to reduce loss. Think of it like rolling downhill to find the lowest point.</p>

            <h4>Backpropagation</h4>
            <p>The method for calculating how each parameter contributed to the error, so we know how to adjust them.</p>

            <h3>What You Need for Training</h3>
            <ul>
                <li><strong>Data:</strong> Lots of it (thousands to millions of examples)</li>
                <li><strong>Labels:</strong> Correct answers for supervised learning</li>
                <li><strong>Compute Power:</strong> GPUs for parallel processing</li>
                <li><strong>Time:</strong> Can take hours to weeks for large models</li>
            </ul>

            <h3>Common Challenges</h3>

            <h4>Overfitting</h4>
            <p>Model memorizes training data instead of learning general patterns. Works great on training data, fails on new data.</p>

            <h4>Underfitting</h4>
            <p>Model is too simple to capture patterns in the data.</p>

            <h4>Data Quality</h4>
            <p>Garbage in, garbage out. Biased or incorrect training data leads to biased or incorrect models.</p>

            <div class="warning-box">
                <h3>Important Reality</h3>
                <p>Models only learn what's in the training data. They can't truly generalize beyond it or understand context like humans. They're sophisticated pattern copiers, not thinkers.</p>
            </div>

            <h3>Training vs Inference</h3>
            <p><strong>Training:</strong> The expensive learning process (once)</p>
            <p><strong>Inference:</strong> Using the trained model to make predictions (many times)</p>
        `
    },

    "types": {
        title: "Types of Machine Learning",
        content: `
            <h3>Three Main Categories</h3>

            <div class="highlight-box">
                <h4>1. Supervised Learning</h4>
                <p><strong>What it is:</strong> Learning from labeled examples</p>
                <p><strong>Process:</strong> You provide input-output pairs, model learns the mapping</p>
                <p><strong>Examples:</strong></p>
                <ul>
                    <li>Email spam detection (email → spam/not spam)</li>
                    <li>Image classification (image → cat/dog/bird)</li>
                    <li>Price prediction (features → price)</li>
                </ul>
                <p><strong>Most common type</strong> - used for most practical applications</p>
            </div>

            <div class="highlight-box">
                <h4>2. Unsupervised Learning</h4>
                <p><strong>What it is:</strong> Finding patterns without labels</p>
                <p><strong>Process:</strong> Model discovers structure in data on its own</p>
                <p><strong>Examples:</strong></p>
                <ul>
                    <li>Customer segmentation (group similar customers)</li>
                    <li>Anomaly detection (find unusual patterns)</li>
                    <li>Dimensionality reduction (compress data)</li>
                </ul>
                <p><strong>Harder but useful</strong> when you don't have labels</p>
            </div>

            <div class="highlight-box">
                <h4>3. Reinforcement Learning</h4>
                <p><strong>What it is:</strong> Learning through trial and error with rewards</p>
                <p><strong>Process:</strong> Agent takes actions, gets rewards/penalties, learns optimal behavior</p>
                <p><strong>Examples:</strong></p>
                <ul>
                    <li>Game playing (AlphaGo, chess engines)</li>
                    <li>Robot control</li>
                    <li>Autonomous vehicles</li>
                </ul>
                <p><strong>Complex but powerful</strong> for sequential decision-making</p>
            </div>

            <h3>Common Algorithms</h3>

            <h4>Supervised Learning</h4>
            <ul>
                <li><strong>Linear/Logistic Regression:</strong> Simple, interpretable</li>
                <li><strong>Decision Trees:</strong> Rules-based, easy to understand</li>
                <li><strong>Random Forests:</strong> Many trees voting together</li>
                <li><strong>Support Vector Machines:</strong> Finding optimal boundaries</li>
                <li><strong>Neural Networks:</strong> Complex pattern learning</li>
            </ul>

            <h4>Unsupervised Learning</h4>
            <ul>
                <li><strong>K-Means:</strong> Clustering data into groups</li>
                <li><strong>PCA:</strong> Reducing dimensions</li>
                <li><strong>Autoencoders:</strong> Learning compressed representations</li>
            </ul>

            <div class="warning-box">
                <h3>Choosing the Right Type</h3>
                <p>Use supervised learning when you have labeled data. Use unsupervised when you don't. Use reinforcement learning for sequential decision tasks. Start simple - complex models aren't always better.</p>
            </div>
        `
    },

    limitations: {
        title: "Limitations of Current AI",
        content: `
            <h3>What AI Cannot Do</h3>

            <div class="warning-box">
                <p><strong>Critical Understanding:</strong> Current AI has NO general intelligence, understanding, or consciousness. It's pattern matching, not thinking.</p>
            </div>

            <h3>Fundamental Limitations</h3>

            <h4>1. No True Understanding</h4>
            <ul>
                <li>AI doesn't comprehend meaning or context</li>
                <li>It matches statistical patterns in training data</li>
                <li>Can produce correct-looking but nonsensical outputs</li>
            </ul>

            <h4>2. Data Dependent</h4>
            <ul>
                <li>Only works on data similar to training data</li>
                <li>Fails on edge cases not in training set</li>
                <li>Cannot reason beyond memorized patterns</li>
            </ul>

            <h4>3. Brittle and Fragile</h4>
            <ul>
                <li>Small input changes can cause complete failures</li>
                <li>No common sense reasoning</li>
                <li>Can't explain its decisions reliably</li>
            </ul>

            <h4>4. Bias Amplification</h4>
            <ul>
                <li>Learns and amplifies biases in training data</li>
                <li>Can discriminate without intent</li>
                <li>Reflects historical inequities in data</li>
            </ul>

            <h4>5. No Causality</h4>
            <ul>
                <li>Finds correlations, not causal relationships</li>
                <li>Can't distinguish cause from effect</li>
                <li>Makes predictions, not explanations</li>
            </ul>

            <h3>Practical Limitations</h3>

            <h4>Resource Requirements</h4>
            <ul>
                <li>Massive computational power needed</li>
                <li>Huge energy consumption</li>
                <li>Expensive to train large models</li>
            </ul>

            <h4>Data Requirements</h4>
            <ul>
                <li>Need thousands to millions of examples</li>
                <li>Labeling data is expensive and time-consuming</li>
                <li>Privacy concerns with data collection</li>
            </ul>

            <h4>Maintenance</h4>
            <ul>
                <li>Models degrade as world changes</li>
                <li>Need retraining to stay current</li>
                <li>Difficult to update specific knowledge</li>
            </ul>

            <div class="highlight-box">
                <h3>What This Means</h3>
                <p>AI is a powerful tool for specific pattern recognition tasks, but it's not a general solution to all problems. It works best when:</p>
                <ul>
                    <li>You have lots of high-quality data</li>
                    <li>The task is well-defined and repetitive</li>
                    <li>Mistakes are acceptable or can be caught</li>
                    <li>The environment doesn't change rapidly</li>
                </ul>
            </div>

            <h3>The "Black Box" Problem</h3>
            <p>Complex models (especially deep neural networks) are hard to interpret. We often can't explain why they made a specific decision, which is problematic for:</p>
            <ul>
                <li>Medical diagnosis</li>
                <li>Legal decisions</li>
                <li>Financial lending</li>
                <li>Any high-stakes application</li>
            </ul>
        `
    },

    "myth-vs-reality": {
        title: "Myth vs Reality",
        content: `
            <h3>Common Myths Debunked</h3>

            <div class="myth-reality">
                <div class="myth-card">
                    <h4>❌ MYTH</h4>
                    <p>AI is intelligent like humans</p>
                </div>
                <div class="reality-card">
                    <h4>✓ REALITY</h4>
                    <p>AI is sophisticated pattern matching. No consciousness, understanding, or general intelligence exists in current systems.</p>
                </div>
            </div>

            <div class="myth-reality">
                <div class="myth-card">
                    <h4>❌ MYTH</h4>
                    <p>AI can think and reason</p>
                </div>
                <div class="reality-card">
                    <h4>✓ REALITY</h4>
                    <p>AI applies statistical patterns learned from data. It doesn't reason - it interpolates based on training examples.</p>
                </div>
            </div>

            <div class="myth-reality">
                <div class="myth-card">
                    <h4>❌ MYTH</h4>
                    <p>AI will soon be smarter than humans</p>
                </div>
                <div class="reality-card">
                    <h4>✓ REALITY</h4>
                    <p>Current AI is narrow - great at specific tasks, but has no general intelligence. We're nowhere near human-level general AI.</p>
                </div>
            </div>

            <div class="myth-reality">
                <div class="myth-card">
                    <h4>❌ MYTH</h4>
                    <p>AI understands language</p>
                </div>
                <div class="reality-card">
                    <h4>✓ REALITY</h4>
                    <p>Language models predict likely word sequences based on patterns. They don't comprehend meaning - they're very sophisticated autocomplete.</p>
                </div>
            </div>

            <div class="myth-reality">
                <div class="myth-card">
                    <h4>❌ MYTH</h4>
                    <p>AI is objective and unbiased</p>
                </div>
                <div class="reality-card">
                    <h4>✓ REALITY</h4>
                    <p>AI learns from human-generated data containing human biases. It often amplifies these biases rather than eliminating them.</p>
                </div>
            </div>

            <div class="myth-reality">
                <div class="myth-card">
                    <h4>❌ MYTH</h4>
                    <p>AI can solve any problem</p>
                </div>
                <div class="reality-card">
                    <h4>✓ REALITY</h4>
                    <p>AI works well for specific, narrow tasks with abundant data. It fails at common sense reasoning and novel situations.</p>
                </div>
            </div>

            <div class="myth-reality">
                <div class="myth-card">
                    <h4>❌ MYTH</h4>
                    <p>AI learns like humans do</p>
                </div>
                <div class="reality-card">
                    <h4>✓ REALITY</h4>
                    <p>AI requires millions of examples to learn what a child learns from a few. It uses statistical optimization, not understanding.</p>
                </div>
            </div>

            <div class="myth-reality">
                <div class="myth-card">
                    <h4>❌ MYTH</h4>
                    <p>AI can be creative</p>
                </div>
                <div class="reality-card">
                    <h4>✓ REALITY</h4>
                    <p>AI recombines patterns from training data. It's interpolation and remix, not true creativity or original thought.</p>
                </div>
            </div>

            <h3>The Marketing Problem</h3>
            <p>Companies use "AI" as a buzzword to sell products. Many "AI-powered" features are:</p>
            <ul>
                <li>Simple rules-based systems</li>
                <li>Basic statistical analysis</li>
                <li>Traditional algorithms rebranded</li>
                <li>Human workers labeled as "AI"</li>
            </ul>

            <div class="highlight-box">
                <h3>The Truth About "AI"</h3>
                <p>What we call AI today is <strong>Machine Learning</strong> - powerful statistical tools for pattern recognition. It's incredibly useful for specific tasks, but it's not intelligent, doesn't understand, and shouldn't be anthropomorphized.</p>

                <p><strong>Use AI responsibly:</strong></p>
                <ul>
                    <li>Understand its limitations</li>
                    <li>Don't trust it blindly</li>
                    <li>Verify outputs for critical decisions</li>
                    <li>Be aware of biases</li>
                    <li>Keep humans in the loop for important decisions</li>
                </ul>
            </div>

            <h3>Bottom Line</h3>
            <p>AI/Machine Learning is a powerful technology that excels at automating pattern recognition tasks. But it's a tool, not a thinking entity. Understanding this distinction helps us use it effectively and avoid disappointment or misuse.</p>
        `
    }
};

// Theme Toggle functionality
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Load saved theme or default to dark
const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// Navigation functionality
const navButtons = document.querySelectorAll('.nav-btn');
const contentDiv = document.getElementById('content');

function showTopic(topicKey) {
    const topic = topics[topicKey];
    if (!topic) return;

    // Update active button
    navButtons.forEach(btn => {
        if (btn.dataset.topic === topicKey) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Update content
    contentDiv.innerHTML = `
        <div class="topic-section active">
            <h2>${topic.title}</h2>
            ${topic.content}
        </div>
    `;

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Add click handlers to nav buttons
navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        showTopic(btn.dataset.topic);
    });
});

// Show intro by default
showTopic('intro');
