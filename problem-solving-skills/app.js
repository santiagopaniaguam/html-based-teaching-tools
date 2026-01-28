// Knowledge Map Data
const knowledgeData = {
    nodes: [
        {
            id: 'problem-solving',
            label: 'Problem Solving',
            category: 'core',
            description: 'The systematic process of identifying, analyzing, and resolving issues or challenges. It involves breaking down complex problems into manageable parts and applying appropriate strategies.',
            examples: [
                'Software debugging: Identifying the root cause of a bug and implementing a fix',
                'Business optimization: Streamlining workflow to reduce costs by 30%',
                'Customer complaints: Analyzing feedback patterns to improve product design',
                'Project delays: Identifying bottlenecks and reallocating resources'
            ]
        },
        {
            id: 'critical-thinking',
            label: 'Critical Thinking',
            category: 'foundation',
            description: 'The objective analysis and evaluation of an issue to form a judgment. It requires questioning assumptions, evaluating evidence, and considering alternative perspectives.',
            examples: [
                'Evaluating news sources for bias and credibility before sharing information',
                'Assessing whether correlation implies causation in a research study',
                'Questioning the validity of marketing claims before making a purchase',
                'Analyzing team proposals by examining underlying assumptions and potential risks'
            ]
        },
        {
            id: 'analytical-skills',
            label: 'Analytical Skills',
            category: 'foundation',
            description: 'The ability to collect and analyze information, solve problems, and make decisions. It involves breaking down complex information into smaller components for better understanding.',
            examples: [
                'Financial analysis: Breaking down quarterly reports to identify profit trends',
                'Market research: Segmenting customer data to identify target demographics',
                'Performance metrics: Analyzing KPIs to determine team productivity',
                'Competitive analysis: Comparing feature sets across competing products'
            ]
        },
        {
            id: 'creative-thinking',
            label: 'Creative Thinking',
            category: 'foundation',
            description: 'The ability to look at problems from different perspectives and develop innovative solutions. It involves thinking beyond conventional approaches and generating novel ideas.',
            examples: [
                'Product innovation: Repurposing packaging waste into new product line',
                'Process improvement: Gamifying employee training to increase engagement',
                'Marketing campaign: Using viral social media challenges to reach younger audience',
                'Space optimization: Converting unused office space into collaborative pods'
            ]
        },
        {
            id: 'decision-making',
            label: 'Decision Making',
            category: 'process',
            description: 'The cognitive process of selecting a course of action among multiple alternatives. Effective decision-making balances data, intuition, and stakeholder considerations.',
            examples: [
                'Technology stack selection: Choosing between frameworks based on scalability needs',
                'Hiring decisions: Evaluating candidates using structured interview criteria',
                'Budget allocation: Prioritizing projects based on ROI and strategic alignment',
                'Crisis response: Deciding whether to recall a product with potential defects'
            ]
        },
        {
            id: 'root-cause',
            label: 'Root Cause Analysis',
            category: 'technique',
            description: 'A method of problem-solving used to identify the underlying causes of issues rather than treating symptoms. It helps prevent recurring problems.',
            examples: [
                'Manufacturing defects: Tracing quality issues to a calibration problem in equipment',
                'Website downtime: Discovering server crashes stem from memory leak in code',
                'High employee turnover: Identifying lack of growth opportunities as core issue',
                'Customer churn: Finding that poor onboarding experience drives cancellations'
            ]
        },
        {
            id: 'brainstorming',
            label: 'Brainstorming',
            category: 'technique',
            description: 'A group creativity technique designed to generate a large number of ideas for solving a problem. It emphasizes quantity over quality initially and defers judgment.',
            examples: [
                'Product naming: Team generating 100+ name options without initial filtering',
                'Feature ideation: Cross-functional team proposing ways to increase user engagement',
                'Cost reduction: Department brainstorming ways to cut expenses by 15%',
                'Marketing slogans: Agency team rapidly generating campaign taglines'
            ]
        },
        {
            id: 'swot',
            label: 'SWOT Analysis',
            category: 'technique',
            description: 'Strategic planning technique identifying Strengths, Weaknesses, Opportunities, and Threats. It provides a framework for strategic decision-making.',
            examples: [
                'Startup planning: Identifying strong tech team (S), limited capital (W), growing market (O), established competitors (T)',
                'Product launch: Analyzing brand reputation (S), production capacity (W), new regulations (O), economic downturn (T)',
                'Career planning: Evaluating skills (S), experience gaps (W), industry growth (O), automation (T)',
                'Market entry: Assessing partnerships (S), cultural knowledge (W), untapped segment (O), trade barriers (T)'
            ]
        },
        {
            id: '5-whys',
            label: '5 Whys',
            category: 'technique',
            description: 'An iterative interrogative technique that explores cause-and-effect relationships by asking "Why?" five times. Each answer forms the basis for the next question.',
            examples: [
                'Production halt: Why? Machine stopped → Why? Overloaded → Why? Poor maintenance → Why? No schedule → Why? Budget cuts',
                'Missed deadline: Why? Late testing → Why? Bugs found → Why? Rushed development → Why? Unclear requirements → Why? Poor planning',
                'Low sales: Why? Few customers → Why? Little traffic → Why? No marketing → Why? No budget → Why? Poor sales forecast',
                'Data loss: Why? No backup → Why? System failure → Why? Old hardware → Why? Deferred upgrades → Why? Cost concerns'
            ]
        },
        {
            id: 'fishbone',
            label: 'Fishbone Diagram',
            category: 'technique',
            description: 'A cause-and-effect diagram that helps identify potential factors causing an overall effect. Also known as Ishikawa diagram, it organizes causes into categories.',
            examples: [
                'Quality issues: Categorizing causes into People, Process, Materials, Equipment, Environment, Management',
                'Service delays: Mapping contributing factors across staffing, technology, procedures, and resources',
                'Customer dissatisfaction: Organizing causes by product, service, delivery, communication, and pricing',
                'Safety incidents: Analyzing factors across training, equipment, procedures, environment, and supervision'
            ]
        },
        {
            id: 'lateral-thinking',
            label: 'Lateral Thinking',
            category: 'approach',
            description: 'Solving problems through an indirect and creative approach, using reasoning not immediately obvious. It challenges assumptions and explores unconventional solutions.',
            examples: [
                'Traffic congestion: Instead of building more roads, incentivize remote work and flexible hours',
                'Library theft: Rather than security guards, remove checkout process and make all books free',
                'Long queues: Instead of adding counters, create self-service kiosks and mobile ordering',
                'Water shortage: Rather than restricting use, capture and recycle gray water from buildings'
            ]
        },
        {
            id: 'logical-reasoning',
            label: 'Logical Reasoning',
            category: 'approach',
            description: 'The process of using rational, systematic steps to arrive at a conclusion. It involves deductive and inductive reasoning to build sound arguments.',
            examples: [
                'Deductive: All developers use version control → Sarah is a developer → Therefore, Sarah uses version control',
                'Inductive: Data shows customers who try demo convert 80% → New lead requested demo → Likely to convert',
                'Troubleshooting: If network down, can\'t access server → Can access server → Therefore, network is up',
                'Planning: Project needs 3 months → 1 month elapsed → Therefore, 2 months remaining'
            ]
        },
        {
            id: 'data-analysis',
            label: 'Data Analysis',
            category: 'skill',
            description: 'Inspecting, cleansing, and modeling data to discover useful information and support decision-making. It transforms raw data into actionable insights.',
            examples: [
                'Sales trends: Analyzing 3 years of data to forecast next quarter and adjust inventory',
                'A/B testing: Comparing click-through rates between two email subject lines',
                'User behavior: Tracking session recordings to identify where users drop off in checkout',
                'Operational efficiency: Mining production data to identify optimal machine settings'
            ]
        },
        {
            id: 'pattern-recognition',
            label: 'Pattern Recognition',
            category: 'skill',
            description: 'The ability to identify patterns and regularities in data or situations. It helps predict outcomes and identify anomalies.',
            examples: [
                'Fraud detection: Noticing unusual transaction patterns that indicate stolen credit cards',
                'Market cycles: Recognizing seasonal buying patterns to optimize inventory levels',
                'Bug patterns: Identifying that crashes always occur after specific user actions',
                'Team dynamics: Observing that productivity drops before holidays and planning accordingly'
            ]
        },
        {
            id: 'systems-thinking',
            label: 'Systems Thinking',
            category: 'skill',
            description: 'Understanding how things influence one another within a complete system. It considers interconnections and feedback loops rather than isolated events.',
            examples: [
                'Healthcare: Recognizing that preventive care reduces emergency room visits and long-term costs',
                'Supply chain: Understanding how supplier delays affect production, inventory, and customer satisfaction',
                'Organizational change: Seeing how new policy affects culture, productivity, retention, and morale',
                'Environmental impact: Analyzing how deforestation affects climate, wildlife, water supply, and communities'
            ]
        },
        {
            id: 'collaboration',
            label: 'Collaboration',
            category: 'skill',
            description: 'Working effectively with others to achieve a common goal. It involves communication, trust-building, and leveraging diverse perspectives.',
            examples: [
                'Cross-functional project: Developers, designers, and marketers working together on product launch',
                'Pair programming: Two developers working together to solve complex coding challenges',
                'Workshop facilitation: Leading diverse stakeholders through design thinking exercises',
                'Crisis management: Coordinating between departments to respond to security breach'
            ]
        },
        {
            id: 'communication',
            label: 'Communication',
            category: 'skill',
            description: 'The exchange of information and ideas in problem-solving contexts. Clear communication ensures alignment and prevents misunderstandings.',
            examples: [
                'Technical documentation: Writing clear API documentation for external developers',
                'Stakeholder updates: Presenting project status to executives with clear metrics and visuals',
                'Conflict resolution: Facilitating discussion between team members with opposing views',
                'User feedback: Conducting interviews to understand customer pain points'
            ]
        },
        {
            id: 'research',
            label: 'Research Skills',
            category: 'skill',
            description: 'The ability to gather, evaluate, and synthesize information from various sources. Effective research provides the foundation for informed decisions.',
            examples: [
                'Market research: Surveying 1000 users to validate product-market fit before development',
                'Competitive analysis: Studying competitor features, pricing, and customer reviews',
                'Literature review: Reading academic papers to understand current best practices',
                'User research: Conducting ethnographic studies to understand customer workflows'
            ]
        }
    ],
    links: [
        { source: 'problem-solving', target: 'critical-thinking' },
        { source: 'problem-solving', target: 'analytical-skills' },
        { source: 'problem-solving', target: 'creative-thinking' },
        { source: 'problem-solving', target: 'decision-making' },
        { source: 'critical-thinking', target: 'logical-reasoning' },
        { source: 'critical-thinking', target: 'analytical-skills' },
        { source: 'analytical-skills', target: 'data-analysis' },
        { source: 'analytical-skills', target: 'root-cause' },
        { source: 'analytical-skills', target: 'pattern-recognition' },
        { source: 'creative-thinking', target: 'brainstorming' },
        { source: 'creative-thinking', target: 'lateral-thinking' },
        { source: 'decision-making', target: 'swot' },
        { source: 'decision-making', target: 'critical-thinking' },
        { source: 'root-cause', target: '5-whys' },
        { source: 'root-cause', target: 'fishbone' },
        { source: 'brainstorming', target: 'collaboration' },
        { source: 'swot', target: 'data-analysis' },
        { source: 'logical-reasoning', target: 'pattern-recognition' },
        { source: 'systems-thinking', target: 'analytical-skills' },
        { source: 'systems-thinking', target: 'pattern-recognition' },
        { source: 'collaboration', target: 'communication' },
        { source: 'research', target: 'data-analysis' },
        { source: 'research', target: 'critical-thinking' },
        { source: 'communication', target: 'problem-solving' }
    ]
};

// Category colors - shades of blue
const categoryColors = {
    core: '#1e3c72',      // Deep navy blue
    foundation: '#2a5298', // Rich blue
    process: '#4a90e2',    // Bright blue
    technique: '#63b3ed',  // Sky blue
    approach: '#5ba3f5',   // Light blue
    skill: '#7db8e8'       // Pale blue
};

// SVG and simulation variables
let svg, width, height, nodes, links;
let simulation;
let zoomLevel = 1;
let panX = 0, panY = 0;
let isDragging = false;
let dragStart = { x: 0, y: 0 };

// Initialize the app
function init() {
    svg = document.getElementById('knowledgeMap');
    updateDimensions();

    // Create a deep copy of the data
    nodes = knowledgeData.nodes.map(n => ({ ...n }));
    links = knowledgeData.links.map(l => ({ ...l }));

    // Initialize positions
    initializePositions();

    // Render the map
    render();

    // Event listeners
    document.getElementById('resetBtn').addEventListener('click', resetView);
    document.getElementById('expandBtn').addEventListener('click', expandAll);
    document.getElementById('collapseBtn').addEventListener('click', collapseAll);

    svg.addEventListener('mousedown', handlePanStart);
    svg.addEventListener('mousemove', handlePanMove);
    svg.addEventListener('mouseup', handlePanEnd);
    svg.addEventListener('mouseleave', handlePanEnd);
    svg.addEventListener('wheel', handleZoom);

    window.addEventListener('resize', handleResize);

    // Start force simulation
    startSimulation();
}

function updateDimensions() {
    const rect = svg.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
}

function initializePositions() {
    // Initialize nodes in a radial layout
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 3;

    nodes.forEach((node, i) => {
        if (node.id === 'problem-solving') {
            node.x = centerX;
            node.y = centerY;
        } else {
            const angle = (i / (nodes.length - 1)) * 2 * Math.PI;
            node.x = centerX + radius * Math.cos(angle);
            node.y = centerY + radius * Math.sin(angle);
        }
        node.vx = 0;
        node.vy = 0;
    });
}

function startSimulation() {
    // Simple force simulation
    const alpha = 0.3;
    const iterations = 300;

    for (let i = 0; i < iterations; i++) {
        // Link force
        links.forEach(link => {
            const source = nodes.find(n => n.id === link.source);
            const target = nodes.find(n => n.id === link.target);

            if (source && target) {
                const dx = target.x - source.x;
                const dy = target.y - source.y;
                const distance = Math.sqrt(dx * dx + dy * dy) || 1;
                const targetDistance = 120;
                const force = (distance - targetDistance) * alpha * 0.5;

                const fx = (dx / distance) * force;
                const fy = (dy / distance) * force;

                source.vx += fx;
                source.vy += fy;
                target.vx -= fx;
                target.vy -= fy;
            }
        });

        // Repulsion force
        for (let j = 0; j < nodes.length; j++) {
            for (let k = j + 1; k < nodes.length; k++) {
                const nodeA = nodes[j];
                const nodeB = nodes[k];

                const dx = nodeB.x - nodeA.x;
                const dy = nodeB.y - nodeA.y;
                const distance = Math.sqrt(dx * dx + dy * dy) || 1;

                if (distance < 150) {
                    const force = (150 - distance) * alpha * 0.3;
                    const fx = (dx / distance) * force;
                    const fy = (dy / distance) * force;

                    nodeA.vx -= fx;
                    nodeA.vy -= fy;
                    nodeB.vx += fx;
                    nodeB.vy += fy;
                }
            }
        }

        // Apply velocities and damping
        nodes.forEach(node => {
            node.x += node.vx;
            node.y += node.vy;
            node.vx *= 0.85;
            node.vy *= 0.85;

            // Keep nodes within bounds with padding
            const padding = 50;
            node.x = Math.max(padding, Math.min(width - padding, node.x));
            node.y = Math.max(padding, Math.min(height - padding, node.y));
        });
    }
}

function render() {
    svg.innerHTML = '';

    // Create a group for panning and zooming
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('transform', `translate(${panX}, ${panY}) scale(${zoomLevel})`);
    svg.appendChild(g);

    // Draw links
    links.forEach(link => {
        const source = nodes.find(n => n.id === link.source);
        const target = nodes.find(n => n.id === link.target);

        if (source && target) {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('class', 'link');
            line.setAttribute('x1', source.x);
            line.setAttribute('y1', source.y);
            line.setAttribute('x2', target.x);
            line.setAttribute('y2', target.y);
            line.dataset.source = link.source;
            line.dataset.target = link.target;
            g.appendChild(line);
        }
    });

    // Draw nodes
    nodes.forEach(node => {
        const nodeGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        nodeGroup.setAttribute('class', 'node');
        nodeGroup.setAttribute('transform', `translate(${node.x}, ${node.y})`);
        nodeGroup.dataset.id = node.id;

        // Circle
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('r', node.id === 'problem-solving' ? 30 : 20);
        circle.setAttribute('fill', categoryColors[node.category] || '#999');
        circle.setAttribute('stroke', '#fff');
        circle.setAttribute('stroke-width', '2');

        // Text
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('dy', node.id === 'problem-solving' ? 45 : 35);
        text.setAttribute('fill', '#333');
        text.textContent = node.label;

        nodeGroup.appendChild(circle);
        nodeGroup.appendChild(text);
        nodeGroup.addEventListener('click', () => selectNode(node));

        g.appendChild(nodeGroup);
    });
}

function selectNode(node) {
    // Update info panel
    document.getElementById('infoTitle').textContent = node.label;
    document.getElementById('infoDescription').textContent = node.description;

    // Display examples
    const examplesDiv = document.getElementById('infoExamples');
    if (node.examples && node.examples.length > 0) {
        examplesDiv.innerHTML = '<div class="examples-section"><h3>Practical Examples:</h3><ul>' +
            node.examples.map(ex => `<li>${ex}</li>`).join('') +
            '</ul></div>';
    } else {
        examplesDiv.innerHTML = '';
    }

    // Find connected nodes
    const connections = [];
    links.forEach(link => {
        if (link.source === node.id) {
            const target = nodes.find(n => n.id === link.target);
            if (target) connections.push(target.label);
        }
        if (link.target === node.id) {
            const source = nodes.find(n => n.id === link.source);
            if (source) connections.push(source.label);
        }
    });

    const connectionsDiv = document.getElementById('infoConnections');
    if (connections.length > 0) {
        connectionsDiv.innerHTML = '<h3>Connected Concepts:</h3><ul>' +
            connections.map(c => `<li>${c}</li>`).join('') +
            '</ul>';
    } else {
        connectionsDiv.innerHTML = '';
    }

    // Highlight node and connections
    highlightNode(node.id);
}

function highlightNode(nodeId) {
    // Remove previous highlights
    svg.querySelectorAll('.node').forEach(n => n.classList.remove('highlighted'));
    svg.querySelectorAll('.link').forEach(l => l.classList.remove('highlighted'));

    // Highlight selected node
    const selectedNode = svg.querySelector(`.node[data-id="${nodeId}"]`);
    if (selectedNode) {
        selectedNode.classList.add('highlighted');
    }

    // Highlight connected links and nodes
    svg.querySelectorAll('.link').forEach(link => {
        if (link.dataset.source === nodeId || link.dataset.target === nodeId) {
            link.classList.add('highlighted');

            const connectedId = link.dataset.source === nodeId ? link.dataset.target : link.dataset.source;
            const connectedNode = svg.querySelector(`.node[data-id="${connectedId}"]`);
            if (connectedNode) {
                connectedNode.classList.add('highlighted');
            }
        }
    });
}

function handlePanStart(e) {
    if (e.target === svg || e.target.tagName === 'g') {
        isDragging = true;
        dragStart = { x: e.clientX - panX, y: e.clientY - panY };
    }
}

function handlePanMove(e) {
    if (isDragging) {
        panX = e.clientX - dragStart.x;
        panY = e.clientY - dragStart.y;
        render();
    }
}

function handlePanEnd() {
    isDragging = false;
}

function handleZoom(e) {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    zoomLevel = Math.max(0.3, Math.min(3, zoomLevel * delta));
    render();
}

function resetView() {
    zoomLevel = 1;
    panX = 0;
    panY = 0;
    render();
}

function expandAll() {
    // Increase spacing between nodes
    const centerX = width / 2;
    const centerY = height / 2;

    nodes.forEach(node => {
        if (node.id !== 'problem-solving') {
            const dx = node.x - centerX;
            const dy = node.y - centerY;
            node.x = centerX + dx * 1.3;
            node.y = centerY + dy * 1.3;
        }
    });

    render();
}

function collapseAll() {
    // Decrease spacing between nodes
    const centerX = width / 2;
    const centerY = height / 2;

    nodes.forEach(node => {
        if (node.id !== 'problem-solving') {
            const dx = node.x - centerX;
            const dy = node.y - centerY;
            node.x = centerX + dx * 0.7;
            node.y = centerY + dy * 0.7;
        }
    });

    render();
}

function handleResize() {
    updateDimensions();
    initializePositions();
    startSimulation();
    render();
}

// Initialize on load
window.addEventListener('DOMContentLoaded', init);
