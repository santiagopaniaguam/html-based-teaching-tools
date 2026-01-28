// Comprehensive bias data organized by categories
const biasData = {
    core: {
        id: 'core',
        name: 'BIASES',
        type: 'core'
    },
    categories: [
        {
            id: 'memory',
            name: 'Memory Biases',
            color: '#FF6B6B',
            biases: [
                {
                    name: 'Hindsight Bias',
                    description: 'The tendency to perceive past events as having been more predictable than they actually were. After an event occurs, people often believe they "knew it all along."',
                    example: 'After a political election, claiming you predicted the outcome when you actually had doubts beforehand.'
                },
                {
                    name: 'Rosy Retrospection',
                    description: 'The tendency to remember past events as more positive than they actually were, filtering out negative aspects.',
                    example: 'Remembering a difficult vacation as wonderful because you forgot about the travel delays and bad weather.'
                },
                {
                    name: 'Consistency Bias',
                    description: 'The tendency to falsely remember one\'s past attitudes and behavior as more similar to one\'s current attitudes than they actually were.',
                    example: 'Believing you always supported a social cause when you only recently changed your views.'
                },
                {
                    name: 'Fading Affect Bias',
                    description: 'The tendency for emotions associated with negative memories to fade faster than those associated with positive memories.',
                    example: 'The embarrassment from a past mistake fades, but the pride from an achievement remains strong.'
                }
            ]
        },
        {
            id: 'decision',
            name: 'Decision-Making Biases',
            color: '#4ECDC4',
            biases: [
                {
                    name: 'Anchoring Bias',
                    description: 'The tendency to rely too heavily on the first piece of information offered (the "anchor") when making decisions.',
                    example: 'A store shows an original price of $1000, then offers 50% off. You think $500 is a great deal, even if the item isn\'t worth that much.'
                },
                {
                    name: 'Sunk Cost Fallacy',
                    description: 'The tendency to continue investing in something because of previously invested resources, rather than evaluating current circumstances.',
                    example: 'Continuing to watch a boring movie because you\'ve already watched 90 minutes of it.'
                },
                {
                    name: 'Analysis Paralysis',
                    description: 'Overthinking a decision so much that no decision is ever made, fearing making the wrong choice.',
                    example: 'Spending weeks researching laptops and never buying one because you can\'t decide which is "perfect."'
                },
                {
                    name: 'Status Quo Bias',
                    description: 'The tendency to prefer things to stay the same and resist change, even when change might be beneficial.',
                    example: 'Staying with an expensive phone plan rather than switching to a cheaper one because it feels like too much effort.'
                }
            ]
        },
        {
            id: 'social',
            name: 'Social Biases',
            color: '#95E1D3',
            biases: [
                {
                    name: 'In-Group Bias',
                    description: 'The tendency to favor people who belong to one\'s own group over those in other groups.',
                    example: 'Sports fans believing their team plays more fairly than rival teams.'
                },
                {
                    name: 'Halo Effect',
                    description: 'The tendency to let one positive trait influence overall judgment of a person.',
                    example: 'Assuming an attractive person is also intelligent and kind without evidence.'
                },
                {
                    name: 'Fundamental Attribution Error',
                    description: 'The tendency to overemphasize personality-based explanations for others\' behaviors while underestimating situational factors.',
                    example: 'Thinking someone who cut you off in traffic is rude, rather than considering they might be rushing to an emergency.'
                },
                {
                    name: 'Bandwagon Effect',
                    description: 'The tendency to do or believe things because many other people do or believe the same.',
                    example: 'Buying a product because "everyone else is buying it" rather than evaluating if you need it.'
                }
            ]
        },
        {
            id: 'belief',
            name: 'Belief Biases',
            color: '#F38181',
            biases: [
                {
                    name: 'Confirmation Bias',
                    description: 'The tendency to search for, interpret, and recall information in a way that confirms one\'s pre-existing beliefs.',
                    example: 'Only reading news sources that align with your political views and dismissing contradictory information.'
                },
                {
                    name: 'Availability Heuristic',
                    description: 'The tendency to overestimate the likelihood of events that are easily recalled, often due to their vividness or recentness.',
                    example: 'Fearing plane crashes more than car accidents after watching news coverage of a plane crash, despite cars being more dangerous.'
                },
                {
                    name: 'Dunning-Kruger Effect',
                    description: 'The tendency for people with limited knowledge or competence to overestimate their abilities.',
                    example: 'A beginner guitar player thinking they\'re ready to perform professionally after a few weeks of practice.'
                },
                {
                    name: 'Belief Perseverance',
                    description: 'The tendency to maintain beliefs even after they\'ve been proven wrong.',
                    example: 'Continuing to believe a false rumor about a public figure even after seeing credible evidence disproving it.'
                }
            ]
        },
        {
            id: 'attention',
            name: 'Attention & Perception Biases',
            color: '#A8E6CF',
            biases: [
                {
                    name: 'Selective Attention',
                    description: 'The tendency to focus on certain aspects of the environment while ignoring others.',
                    example: 'Not noticing a person in a gorilla suit walk through a basketball game when counting passes (famous psychology experiment).'
                },
                {
                    name: 'Frequency Illusion',
                    description: 'The tendency to notice something more frequently after becoming aware of it, making it seem more common than it is (Baader-Meinhof phenomenon).',
                    example: 'Learning a new word and suddenly seeing it everywhere, even though its usage hasn\'t actually increased.'
                },
                {
                    name: 'Focusing Effect',
                    description: 'The tendency to place too much importance on one aspect of an event while ignoring other factors.',
                    example: 'Believing a higher salary will make you happy while ignoring work-life balance, commute time, and job satisfaction.'
                },
                {
                    name: 'Attentional Bias',
                    description: 'The tendency to pay attention to emotionally dominant stimuli and neglect relevant data.',
                    example: 'Someone with anxiety focusing on threatening information while missing neutral or positive cues.'
                }
            ]
        },
        {
            id: 'probability',
            name: 'Probability & Statistics Biases',
            color: '#FFD93D',
            biases: [
                {
                    name: 'Gambler\'s Fallacy',
                    description: 'The mistaken belief that past random events affect the probability of future random events.',
                    example: 'Believing that after a coin lands on heads five times, it\'s "due" to land on tails, when the probability remains 50/50.'
                },
                {
                    name: 'Regression to the Mean',
                    description: 'The failure to account for natural variation, attributing extreme events to specific causes.',
                    example: 'A sports player has an amazing game, then performs normally the next game. Fans blame the coach rather than recognizing natural variation.'
                },
                {
                    name: 'Base Rate Fallacy',
                    description: 'The tendency to ignore general statistical information in favor of specific information.',
                    example: 'Worrying about rare diseases after reading symptoms online, ignoring that these diseases affect very few people.'
                },
                {
                    name: 'Clustering Illusion',
                    description: 'The tendency to see patterns in random data.',
                    example: 'Believing a basketball player has a "hot hand" when their successful shots are actually randomly distributed.'
                }
            ]
        },
        {
            id: 'self',
            name: 'Self-Perception Biases',
            color: '#C7CEEA',
            biases: [
                {
                    name: 'Overconfidence Bias',
                    description: 'The tendency to overestimate one\'s own abilities, knowledge, or predictions.',
                    example: 'Believing you\'re an above-average driver when statistically most people can\'t be above average.'
                },
                {
                    name: 'Self-Serving Bias',
                    description: 'The tendency to attribute successes to internal factors but failures to external factors.',
                    example: 'Getting a promotion because "I worked hard" but failing an exam because "the test was unfair."'
                },
                {
                    name: 'Illusory Superiority',
                    description: 'The tendency to overestimate one\'s positive qualities and abilities relative to others.',
                    example: 'Most people rating themselves as having better-than-average social skills.'
                },
                {
                    name: 'Impostor Syndrome',
                    description: 'Persistent self-doubt and feeling like a fraud despite evident success and competence.',
                    example: 'A successful professional believing they don\'t deserve their achievements and will be "found out" as incompetent.'
                }
            ]
        },
        {
            id: 'action',
            name: 'Action & Motivation Biases',
            color: '#FFEAA7',
            biases: [
                {
                    name: 'Present Bias',
                    description: 'The tendency to prioritize immediate rewards over larger future rewards.',
                    example: 'Choosing to watch TV instead of studying, even though better grades would provide long-term benefits.'
                },
                {
                    name: 'Optimism Bias',
                    description: 'The tendency to believe one is less likely to experience negative events compared to others.',
                    example: 'Thinking "accidents happen to other people" and not wearing a seatbelt.'
                },
                {
                    name: 'Planning Fallacy',
                    description: 'The tendency to underestimate the time, costs, and risks of future actions while overestimating the benefits.',
                    example: 'Believing a home renovation will take 2 weeks when it actually takes 3 months.'
                },
                {
                    name: 'Action Bias',
                    description: 'The tendency to favor action over inaction, even when there\'s no indication that it will lead to better outcomes.',
                    example: 'Soccer goalkeepers diving left or right during penalty kicks, even though staying center is statistically better.'
                }
            ]
        }
    ]
};

// Initialize the knowledge map
class KnowledgeMap {
    constructor() {
        this.svg = document.getElementById('map-svg');
        this.infoPanel = document.getElementById('info-panel');
        this.backdrop = document.getElementById('modal-backdrop');
        this.nodes = [];
        this.links = [];
        this.width = this.svg.clientWidth;
        this.height = this.svg.clientHeight;
        this.centerX = this.width / 2;
        this.centerY = this.height / 2;

        this.init();
        this.setupEventListeners();
        this.handleResize();
    }

    init() {
        // Create core node
        const coreNode = {
            ...biasData.core,
            x: this.centerX,
            y: this.centerY,
            radius: 60,
            color: '#1E40AF'
        };
        this.nodes.push(coreNode);

        // Create category nodes in a circle around core
        const categoryCount = biasData.categories.length;
        const categoryRadius = Math.min(this.width, this.height) * 0.25;

        biasData.categories.forEach((category, i) => {
            const angle = (i / categoryCount) * Math.PI * 2 - Math.PI / 2;
            const categoryNode = {
                id: category.id,
                name: category.name,
                type: 'category',
                x: this.centerX + Math.cos(angle) * categoryRadius,
                y: this.centerY + Math.sin(angle) * categoryRadius,
                radius: 45,
                color: category.color,
                biases: category.biases
            };
            this.nodes.push(categoryNode);

            // Link category to core
            this.links.push({
                source: coreNode,
                target: categoryNode,
                type: 'category'
            });

            // Create individual bias nodes
            const biasCount = category.biases.length;
            const biasRadius = 140;

            category.biases.forEach((bias, j) => {
                const biasAngle = angle + (j - (biasCount - 1) / 2) * (Math.PI / (categoryCount * 1.5));
                const biasNode = {
                    id: `${category.id}-${j}`,
                    name: bias.name,
                    description: bias.description,
                    example: bias.example,
                    category: category.name,
                    type: 'bias',
                    x: categoryNode.x + Math.cos(biasAngle) * biasRadius,
                    y: categoryNode.y + Math.sin(biasAngle) * biasRadius,
                    radius: 25,
                    color: category.color
                };
                this.nodes.push(biasNode);

                // Link bias to category
                this.links.push({
                    source: categoryNode,
                    target: biasNode,
                    type: 'bias'
                });
            });
        });

        this.render();
    }

    render() {
        const svgNS = 'http://www.w3.org/2000/svg';

        // Clear SVG
        this.svg.innerHTML = '';

        // Create gradient definitions
        const defs = document.createElementNS(svgNS, 'defs');
        this.nodes.forEach((node, i) => {
            if (node.type !== 'bias') {
                const gradient = document.createElementNS(svgNS, 'radialGradient');
                gradient.setAttribute('id', `gradient-${i}`);

                const stop1 = document.createElementNS(svgNS, 'stop');
                stop1.setAttribute('offset', '0%');
                stop1.setAttribute('stop-color', node.color);
                stop1.setAttribute('stop-opacity', '1');

                const stop2 = document.createElementNS(svgNS, 'stop');
                stop2.setAttribute('offset', '100%');
                stop2.setAttribute('stop-color', node.color);
                stop2.setAttribute('stop-opacity', '0.7');

                gradient.appendChild(stop1);
                gradient.appendChild(stop2);
                defs.appendChild(gradient);
            }
        });
        this.svg.appendChild(defs);

        // Draw links
        this.links.forEach(link => {
            const line = document.createElementNS(svgNS, 'line');
            line.setAttribute('x1', link.source.x);
            line.setAttribute('y1', link.source.y);
            line.setAttribute('x2', link.target.x);
            line.setAttribute('y2', link.target.y);
            line.setAttribute('class', `link ${link.type}-link`);
            this.svg.appendChild(line);
        });

        // Draw nodes
        this.nodes.forEach((node, i) => {
            const group = document.createElementNS(svgNS, 'g');
            group.setAttribute('class', `node ${node.type}-node`);
            group.setAttribute('data-node-id', node.id || `node-${i}`);

            const circle = document.createElementNS(svgNS, 'circle');
            circle.setAttribute('cx', node.x);
            circle.setAttribute('cy', node.y);
            circle.setAttribute('r', node.radius);

            if (node.type !== 'bias') {
                circle.setAttribute('fill', `url(#gradient-${i})`);
            } else {
                circle.setAttribute('fill', node.color);
                circle.setAttribute('opacity', '0.85');
            }

            group.appendChild(circle);

            // Add text labels
            const text = document.createElementNS(svgNS, 'text');
            text.setAttribute('x', node.x);
            text.setAttribute('y', node.y);
            text.setAttribute('dy', '0.35em');
            text.textContent = node.name;

            // Wrap text for bias nodes
            if (node.type === 'bias') {
                const words = node.name.split(' ');
                text.innerHTML = '';

                if (words.length > 2) {
                    const tspan1 = document.createElementNS(svgNS, 'tspan');
                    tspan1.setAttribute('x', node.x);
                    tspan1.setAttribute('dy', '-0.4em');
                    tspan1.textContent = words.slice(0, Math.ceil(words.length / 2)).join(' ');

                    const tspan2 = document.createElementNS(svgNS, 'tspan');
                    tspan2.setAttribute('x', node.x);
                    tspan2.setAttribute('dy', '1.2em');
                    tspan2.textContent = words.slice(Math.ceil(words.length / 2)).join(' ');

                    text.appendChild(tspan1);
                    text.appendChild(tspan2);
                } else {
                    text.textContent = node.name;
                }
            }

            group.appendChild(text);

            // Add click/hover handlers for nodes with details
            if (node.type === 'bias' || node.type === 'category') {
                group.style.cursor = 'pointer';
                group.addEventListener('click', () => this.showInfo(node));
                group.addEventListener('mouseenter', (e) => this.handleNodeHover(e, node));
            }

            this.svg.appendChild(group);
        });
    }

    showInfo(node) {
        const title = document.getElementById('bias-title');
        const category = document.getElementById('bias-category');
        const description = document.getElementById('bias-description');
        const example = document.getElementById('bias-example');

        if (node.type === 'bias') {
            title.textContent = node.name;
            category.textContent = node.category;
            description.textContent = node.description;
            example.innerHTML = `
                <h3>Example</h3>
                <p>${node.example}</p>
            `;
        } else if (node.type === 'category') {
            title.textContent = node.name;
            category.textContent = `${node.biases.length} biases in this category`;
            description.textContent = `This category contains various cognitive biases related to ${node.name.toLowerCase()}. Click on individual biases to learn more about each one.`;

            const biasesList = node.biases.map(b => `<li><strong>${b.name}</strong></li>`).join('');
            example.innerHTML = `
                <h3>Biases in this category</h3>
                <ul style="margin-left: 20px; line-height: 1.8;">${biasesList}</ul>
            `;
        }

        this.backdrop.classList.add('visible');
        this.infoPanel.classList.remove('hidden');
        this.infoPanel.classList.add('visible');
    }

    hideInfo() {
        this.backdrop.classList.remove('visible');
        this.infoPanel.classList.remove('visible');
        setTimeout(() => {
            this.infoPanel.classList.add('hidden');
        }, 300);
    }

    handleNodeHover(event, node) {
        // Visual feedback on hover
        event.currentTarget.style.transform = 'scale(1.1)';
        event.currentTarget.style.transformOrigin = `${node.x}px ${node.y}px`;
    }

    setupEventListeners() {
        // Close panel button
        document.getElementById('close-panel').addEventListener('click', () => {
            this.hideInfo();
        });

        // Close panel when clicking backdrop
        this.backdrop.addEventListener('click', () => {
            this.hideInfo();
        });

        // Reset node scale on mouse leave
        this.svg.addEventListener('mouseleave', () => {
            document.querySelectorAll('.node').forEach(node => {
                node.style.transform = '';
            });
        });
    }

    handleResize() {
        window.addEventListener('resize', () => {
            this.width = this.svg.clientWidth;
            this.height = this.svg.clientHeight;
            this.centerX = this.width / 2;
            this.centerY = this.height / 2;

            // Recalculate positions
            this.nodes = [];
            this.links = [];
            this.init();
        });
    }
}

// Initialize the map when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new KnowledgeMap();
});
