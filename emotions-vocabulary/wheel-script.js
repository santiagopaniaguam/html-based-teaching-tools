// Plutchik's 8 primary emotions with their intensities and colors
const emotionData = {
    joy: {
        angle: 0,
        color: '#FFD93D',
        intensities: ['serenity', 'joy', 'ecstasy'],
        opposite: 'sadness',
        description: 'A feeling of great pleasure and happiness'
    },
    trust: {
        angle: 45,
        color: '#6BCB77',
        intensities: ['acceptance', 'trust', 'admiration'],
        opposite: 'disgust',
        description: 'Firm belief in the reliability or truth of someone or something'
    },
    fear: {
        angle: 90,
        color: '#4D96FF',
        intensities: ['apprehension', 'fear', 'terror'],
        opposite: 'anger',
        description: 'An unpleasant emotion caused by threat or danger'
    },
    surprise: {
        angle: 135,
        color: '#9D84B7',
        intensities: ['distraction', 'surprise', 'amazement'],
        opposite: 'anticipation',
        description: 'A feeling of mild astonishment caused by something unexpected'
    },
    sadness: {
        angle: 180,
        color: '#6C757D',
        intensities: ['pensiveness', 'sadness', 'grief'],
        opposite: 'joy',
        description: 'Feeling of sorrow or unhappiness'
    },
    disgust: {
        angle: 225,
        color: '#9B59B6',
        intensities: ['boredom', 'disgust', 'loathing'],
        opposite: 'trust',
        description: 'Strong feeling of dislike or revulsion'
    },
    anger: {
        angle: 270,
        color: '#E74C3C',
        intensities: ['annoyance', 'anger', 'rage'],
        opposite: 'fear',
        description: 'Strong feeling of displeasure or hostility'
    },
    anticipation: {
        angle: 315,
        color: '#F39C12',
        intensities: ['interest', 'anticipation', 'vigilance'],
        opposite: 'surprise',
        description: 'Expectation or prediction of future events'
    }
};

// Compound emotions (dyads) - emotions created by combining adjacent primary emotions
const compoundEmotions = {
    'joy-trust': { name: 'love', description: 'Combination of joy and trust' },
    'trust-fear': { name: 'submission', description: 'Combination of trust and fear' },
    'fear-surprise': { name: 'awe', description: 'Combination of fear and surprise' },
    'surprise-sadness': { name: 'disapproval', description: 'Combination of surprise and sadness' },
    'sadness-disgust': { name: 'remorse', description: 'Combination of sadness and disgust' },
    'disgust-anger': { name: 'contempt', description: 'Combination of disgust and anger' },
    'anger-anticipation': { name: 'aggressiveness', description: 'Combination of anger and anticipation' },
    'anticipation-joy': { name: 'optimism', description: 'Combination of anticipation and joy' }
};

// Individual emotion descriptions
const emotionDescriptions = {
    // Joy intensities
    'serenity': 'Calm, peaceful state of being',
    'joy': 'A feeling of great pleasure and happiness',
    'ecstasy': 'Overwhelming feeling of great happiness or joyful excitement',

    // Trust intensities
    'acceptance': 'Willingness to tolerate a situation or person',
    'trust': 'Firm belief in the reliability or truth of someone or something',
    'admiration': 'Respect and warm approval',

    // Fear intensities
    'apprehension': 'Anxiety or fear that something bad might happen',
    'fear': 'An unpleasant emotion caused by threat or danger',
    'terror': 'Extreme fear',

    // Surprise intensities
    'distraction': 'Being drawn away from focused attention',
    'surprise': 'Feeling of mild astonishment caused by something unexpected',
    'amazement': 'Overwhelming wonder or surprise',

    // Sadness intensities
    'pensiveness': 'Deep or serious thoughtfulness',
    'sadness': 'Feeling of sorrow or unhappiness',
    'grief': 'Deep sorrow, especially caused by loss',

    // Disgust intensities
    'boredom': 'State of being weary and uninterested',
    'disgust': 'Strong feeling of dislike or revulsion',
    'loathing': 'Intense feeling of hatred or disgust',

    // Anger intensities
    'annoyance': 'Slight anger or irritation',
    'anger': 'Strong feeling of displeasure or hostility',
    'rage': 'Violent, uncontrollable anger',

    // Anticipation intensities
    'interest': 'Feeling of wanting to learn or know more',
    'anticipation': 'Expectation or prediction of future events',
    'vigilance': 'State of being watchful for danger or difficulties',

    // Compound emotions
    'love': 'Deep affection and care (joy + trust)',
    'submission': 'Acceptance of authority (trust + fear)',
    'awe': 'Overwhelming wonder with fear (fear + surprise)',
    'disapproval': 'Negative judgment (surprise + sadness)',
    'remorse': 'Deep regret or guilt (sadness + disgust)',
    'contempt': 'Feeling that someone is worthless (disgust + anger)',
    'aggressiveness': 'Hostile or violent behavior (anger + anticipation)',
    'optimism': 'Hopefulness about the future (anticipation + joy)'
};

let tooltip;

function init() {
    const svg = document.getElementById('emotion-wheel');

    // Create tooltip
    tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    document.body.appendChild(tooltip);

    drawWheel(svg);

    // Add global touch handler to close tooltip when tapping outside
    document.addEventListener('touchstart', (e) => {
        // If tapping outside a petal or compound box, hide tooltip
        if (!e.target.classList.contains('petal') &&
            !e.target.classList.contains('compound-box')) {
            hideTooltip();
        }
    });
}

function drawWheel(svg) {
    const emotions = Object.keys(emotionData);
    const numEmotions = emotions.length;
    const angleStep = 360 / numEmotions;

    // Draw petals for each emotion with 3 intensity levels
    emotions.forEach((emotion, index) => {
        const data = emotionData[emotion];
        const startAngle = data.angle;
        const endAngle = data.angle + angleStep;

        // Draw 3 intensity levels (from outside to inside)
        for (let intensity = 0; intensity < 3; intensity++) {
            const innerRadius = 80 + (intensity * 80);
            const outerRadius = 80 + ((intensity + 1) * 80);
            const opacity = 1 - (intensity * 0.25);

            const petal = createPetal(
                startAngle,
                endAngle,
                innerRadius,
                outerRadius,
                data.color,
                opacity,
                data.intensities[2 - intensity], // Reverse order: mild, moderate, strong
                emotion
            );

            svg.appendChild(petal);
        }
    });

    // Draw compound emotion labels outside the wheel
    emotions.forEach((emotion, index) => {
        const nextEmotion = emotions[(index + 1) % numEmotions];
        const compoundKey = `${emotion}-${nextEmotion}`;
        const compound = compoundEmotions[compoundKey];

        if (compound) {
            const angle1 = emotionData[emotion].angle;
            const midAngle = angle1 + angleStep / 2;

            const compoundElement = createCompoundLabel(midAngle, compound);
            svg.appendChild(compoundElement);
        }
    });
}

function createPetal(startAngle, endAngle, innerRadius, outerRadius, color, opacity, label, emotion) {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'petal-group');

    // Create petal path
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const d = createPetalPath(startAngle, endAngle, innerRadius, outerRadius);

    path.setAttribute('d', d);
    path.setAttribute('class', 'petal');
    path.setAttribute('fill', color);
    path.setAttribute('fill-opacity', opacity);
    path.setAttribute('data-emotion', label);

    // Add hover events for desktop
    path.addEventListener('mouseenter', (e) => showTooltip(e, label));
    path.addEventListener('mouseleave', hideTooltip);

    // Add touch events for mobile
    path.addEventListener('touchstart', (e) => {
        e.preventDefault();
        showTooltip(e, label);
    });

    g.appendChild(path);

    // Add text label in the middle of the petal
    const midAngle = (startAngle + endAngle) / 2;
    const midRadius = (innerRadius + outerRadius) / 2;
    const textPos = polarToCartesian(0, 0, midRadius, midAngle);

    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', textPos.x);
    text.setAttribute('y', textPos.y);
    text.setAttribute('class', 'petal-text');
    text.textContent = label;

    // Rotate text to align with petal
    const rotation = midAngle > 90 && midAngle < 270 ? midAngle + 180 : midAngle;
    text.setAttribute('transform', `rotate(${rotation} ${textPos.x} ${textPos.y})`);

    g.appendChild(text);

    return g;
}

function createCompoundLabel(angle, compound) {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'compound-label-group');

    // Position outside the main wheel
    const labelRadius = 360;
    const labelPos = polarToCartesian(0, 0, labelRadius, angle);

    // Connection line start (edge of wheel)
    const wheelEdgeRadius = 320;
    const wheelEdgePos = polarToCartesian(0, 0, wheelEdgeRadius, angle);

    // Create connection line from wheel edge to label
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', wheelEdgePos.x);
    line.setAttribute('y1', wheelEdgePos.y);
    line.setAttribute('x2', labelPos.x);
    line.setAttribute('y2', labelPos.y);
    line.setAttribute('stroke', 'rgba(255, 255, 255, 0.2)');
    line.setAttribute('stroke-width', '1.5');
    line.setAttribute('stroke-dasharray', '3,3');
    line.setAttribute('class', 'compound-connector');

    g.appendChild(line);

    // Create background box
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    const boxWidth = 100;
    const boxHeight = 32;

    rect.setAttribute('x', labelPos.x - boxWidth / 2);
    rect.setAttribute('y', labelPos.y - boxHeight / 2);
    rect.setAttribute('width', boxWidth);
    rect.setAttribute('height', boxHeight);
    rect.setAttribute('rx', 6);
    rect.setAttribute('fill', 'rgba(30, 35, 50, 0.95)');
    rect.setAttribute('stroke', 'rgba(255, 255, 255, 0.3)');
    rect.setAttribute('stroke-width', '1.5');
    rect.setAttribute('class', 'compound-box');
    rect.setAttribute('data-emotion', compound.name);

    rect.addEventListener('mouseenter', (e) => {
        showTooltip(e, compound.name);
        line.setAttribute('stroke', 'rgba(255, 255, 255, 0.5)');
        line.setAttribute('stroke-width', '2');
    });
    rect.addEventListener('mouseleave', () => {
        hideTooltip();
        line.setAttribute('stroke', 'rgba(255, 255, 255, 0.2)');
        line.setAttribute('stroke-width', '1.5');
    });

    // Add touch support for mobile
    rect.addEventListener('touchstart', (e) => {
        e.preventDefault();
        showTooltip(e, compound.name);
        line.setAttribute('stroke', 'rgba(255, 255, 255, 0.5)');
        line.setAttribute('stroke-width', '2');
    });

    g.appendChild(rect);

    // Create text
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', labelPos.x);
    text.setAttribute('y', labelPos.y);
    text.setAttribute('class', 'compound-emotion-label');
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('dominant-baseline', 'middle');
    text.textContent = compound.name.toUpperCase();

    g.appendChild(text);

    return g;
}

function createPetalPath(startAngle, endAngle, innerRadius, outerRadius) {
    const outerStart = polarToCartesian(0, 0, outerRadius, startAngle);
    const outerEnd = polarToCartesian(0, 0, outerRadius, endAngle);
    const innerStart = polarToCartesian(0, 0, innerRadius, startAngle);
    const innerEnd = polarToCartesian(0, 0, innerRadius, endAngle);

    const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1;

    return [
        `M ${outerStart.x} ${outerStart.y}`,
        `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${outerEnd.x} ${outerEnd.y}`,
        `L ${innerEnd.x} ${innerEnd.y}`,
        `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${innerStart.x} ${innerStart.y}`,
        'Z'
    ].join(' ');
}

function polarToCartesian(centerX, centerY, radius, angleInDegrees) {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
    return {
        x: centerX + (radius * Math.cos(angleInRadians)),
        y: centerY + (radius * Math.sin(angleInRadians))
    };
}

function showTooltip(event, emotionName) {
    const description = emotionDescriptions[emotionName] || 'An emotion';
    tooltip.textContent = `${emotionName.charAt(0).toUpperCase() + emotionName.slice(1)}: ${description}`;
    tooltip.classList.add('visible');

    const rect = event.target.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();

    let left = rect.left + rect.width / 2 - tooltipRect.width / 2;
    let top = rect.top - tooltipRect.height - 12;

    if (left < 10) left = 10;
    if (left + tooltipRect.width > window.innerWidth - 10) {
        left = window.innerWidth - tooltipRect.width - 10;
    }
    if (top < 10) {
        top = rect.bottom + 12;
    }

    tooltip.style.top = top + 'px';
    tooltip.style.left = left + 'px';
}

function hideTooltip() {
    tooltip.classList.remove('visible');
}

document.addEventListener('DOMContentLoaded', init);
