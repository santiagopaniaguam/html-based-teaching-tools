// Emotions tree data structure based on the feelings wheel
const emotionsTree = {
    feelings: {
        happy: {
            joyful: ['elated', 'enthusiastic', 'excited', 'playful'],
            content: ['peaceful', 'satisfied', 'pleased', 'comfortable'],
            proud: ['accomplished', 'confident', 'successful', 'worthy'],
            optimistic: ['hopeful', 'encouraged', 'inspired', 'eager']
        },
        sad: {
            lonely: ['isolated', 'abandoned', 'rejected', 'forgotten'],
            depressed: ['empty', 'hopeless', 'despair', 'miserable'],
            guilty: ['ashamed', 'regretful', 'remorseful', 'embarrassed'],
            vulnerable: ['fragile', 'sensitive', 'hurt', 'victimized']
        },
        angry: {
            frustrated: ['annoyed', 'irritated', 'impatient', 'exasperated'],
            furious: ['enraged', 'outraged', 'hostile', 'bitter'],
            critical: ['judgmental', 'disapproving', 'resentful', 'contemptuous'],
            humiliated: ['disrespected', 'ridiculed', 'invalidated', 'mocked']
        },
        fearful: {
            anxious: ['worried', 'nervous', 'stressed', 'overwhelmed'],
            scared: ['terrified', 'panicked', 'threatened', 'alarmed'],
            insecure: ['inadequate', 'inferior', 'unworthy', 'doubtful'],
            rejected: ['excluded', 'unwanted', 'unaccepted', 'dismissed']
        },
        surprised: {
            amazed: ['astonished', 'awed', 'wonderstruck', 'impressed'],
            confused: ['perplexed', 'bewildered', 'puzzled', 'disoriented'],
            shocked: ['stunned', 'dismayed', 'appalled', 'horrified'],
            excited: ['energized', 'thrilled', 'invigorated', 'stimulated']
        },
        disgusted: {
            repulsed: ['revolted', 'sickened', 'nauseated', 'appalled'],
            disapproving: ['judgmental', 'critical', 'disappointed', 'disdainful'],
            horrified: ['mortified', 'aghast', 'shocked', 'scandalized'],
            avoidant: ['withdrawn', 'detached', 'hesitant', 'reluctant']
        }
    }
};

// Descriptions for emotions
const emotionDescriptions = {
    feelings: 'The complete spectrum of human emotional experiences',
    happy: 'A positive emotional state characterized by contentment and well-being',
    sad: 'A natural response to loss, disappointment, or difficult circumstances',
    angry: 'An intense emotional response to perceived injustice or frustration',
    fearful: 'An emotional response to perceived threat or uncertainty',
    surprised: 'A brief emotional state triggered by unexpected events',
    disgusted: 'A strong aversion or rejection response to something unpleasant',
    joyful: 'Experiencing intense happiness and delight',
    content: 'Feeling satisfied and at peace with your current state',
    proud: 'Satisfaction from personal achievements or values',
    optimistic: 'Hopeful and confident about the future',
    lonely: 'Feeling isolated or disconnected from others',
    depressed: 'Experiencing persistent sadness and low energy',
    guilty: 'Feeling responsible for wrongdoing or mistakes',
    vulnerable: 'Feeling exposed or emotionally unprotected',
    frustrated: 'Annoyed by obstacles preventing desired outcomes',
    furious: 'Experiencing intense, overwhelming anger',
    critical: 'Disapproving or finding fault in situations or people',
    humiliated: 'Feeling degraded or shamed publicly',
    anxious: 'Experiencing worry or unease about uncertain outcomes',
    scared: 'Feeling intense fear or alarm about immediate threats',
    insecure: 'Lacking confidence in oneself or one\'s abilities',
    rejected: 'Feeling unwanted or dismissed by others',
    amazed: 'Experiencing wonder and positive surprise',
    confused: 'Unable to understand or make sense of something',
    shocked: 'Experiencing sudden distress from unexpected events',
    excited: 'Feeling enthusiastic and energized anticipation',
    repulsed: 'Experiencing strong disgust or revulsion',
    disapproving: 'Expressing moral or personal objection',
    horrified: 'Feeling shock and disgust combined',
    avoidant: 'Wanting to withdraw or escape from situations',
    elated: 'Extremely happy and excited',
    enthusiastic: 'Showing intense and eager enjoyment',
    playful: 'Light-hearted and fun-loving',
    peaceful: 'Calm and free from disturbance',
    satisfied: 'Fulfilled and pleased with outcomes',
    pleased: 'Feeling happy about something',
    comfortable: 'At ease and relaxed',
    accomplished: 'Feeling successful after completing goals',
    confident: 'Self-assured and believing in your abilities',
    successful: 'Having achieved desired aims',
    worthy: 'Deserving of respect and value',
    hopeful: 'Expecting positive outcomes',
    encouraged: 'Given confidence or support',
    inspired: 'Filled with creative motivation',
    eager: 'Keen and enthusiastic',
    isolated: 'Separated from others',
    abandoned: 'Left behind or deserted',
    forgotten: 'Feeling overlooked or ignored',
    empty: 'Feeling hollow and devoid of emotion',
    hopeless: 'Feeling without hope for improvement',
    despair: 'Complete loss of hope',
    miserable: 'Extremely unhappy or uncomfortable',
    ashamed: 'Embarrassed by one\'s actions',
    regretful: 'Feeling sorry about past actions',
    remorseful: 'Deep regret for wrongdoing',
    embarrassed: 'Self-conscious and uncomfortable',
    fragile: 'Feeling delicate and easily hurt',
    sensitive: 'Easily affected by emotions',
    hurt: 'Suffering emotional pain',
    victimized: 'Feeling wronged or taken advantage of',
    annoyed: 'Slightly angry or irritated',
    irritated: 'Showing slight anger',
    impatient: 'Restless due to delays',
    exasperated: 'Intensely frustrated',
    enraged: 'Extremely angry',
    outraged: 'Shocked and angered',
    hostile: 'Unfriendly and aggressive',
    bitter: 'Resentful and angry',
    judgmental: 'Critically evaluating others',
    disapproving: 'Expressing disapproval',
    resentful: 'Feeling bitter about treatment',
    contemptuous: 'Showing disdain or scorn',
    disrespected: 'Not given proper respect',
    ridiculed: 'Made fun of',
    invalidated: 'Made to feel unimportant',
    mocked: 'Subject to ridicule',
    worried: 'Anxious about potential problems',
    nervous: 'Easily agitated or alarmed',
    stressed: 'Under mental or emotional pressure',
    overwhelmed: 'Unable to cope with demands',
    terrified: 'Extremely frightened',
    panicked: 'Feeling sudden uncontrollable fear',
    threatened: 'Feeling in danger',
    alarmed: 'Suddenly frightened',
    inadequate: 'Feeling insufficient or lacking',
    inferior: 'Lower in quality or status',
    unworthy: 'Not deserving respect or attention',
    doubtful: 'Feeling uncertain',
    excluded: 'Left out or not included',
    unwanted: 'Not desired',
    unaccepted: 'Not welcomed or approved',
    dismissed: 'Treated as unworthy of consideration',
    astonished: 'Greatly surprised',
    awed: 'Filled with wonder',
    wonderstruck: 'Overcome with amazement',
    impressed: 'Favorably affected',
    perplexed: 'Completely puzzled',
    bewildered: 'Confused and uncertain',
    puzzled: 'Unable to understand',
    disoriented: 'Confused about position or direction',
    stunned: 'Shocked into silence',
    dismayed: 'Distressed by something unexpected',
    appalled: 'Greatly shocked',
    horrified: 'Filled with horror',
    energized: 'Feeling full of energy',
    thrilled: 'Extremely pleased',
    invigorated: 'Filled with vitality',
    stimulated: 'Encouraged or aroused interest',
    revolted: 'Filled with disgust',
    sickened: 'Made to feel disgust',
    nauseated: 'Feeling sick with disgust',
    critical: 'Expressing disapproval',
    disappointed: 'Sad from unmet expectations',
    disdainful: 'Showing contempt or scorn',
    mortified: 'Extremely embarrassed',
    aghast: 'Filled with shock or horror',
    scandalized: 'Shocked by impropriety',
    withdrawn: 'Removed from social interaction',
    detached: 'Emotionally disconnected',
    hesitant: 'Tentative or unsure',
    reluctant: 'Unwilling or hesitant'
};

function buildTree(data, name, level = 0) {
    const node = document.createElement('div');
    node.className = 'tree-node';

    // Create the button for this node
    const btn = document.createElement('button');
    btn.className = `emotion-btn level-${level}`;
    if (level === 0) btn.classList.add('root');
    btn.textContent = name;

    // Add tooltip if description exists
    if (emotionDescriptions[name]) {
        btn.setAttribute('data-tooltip', emotionDescriptions[name]);
    }

    // Check if this node has children
    const hasChildren = data && typeof data === 'object' && !Array.isArray(data);

    if (hasChildren) {
        node.classList.add('has-children');

        // Create children container
        const childrenContainer = document.createElement('div');
        childrenContainer.className = 'children-container';

        // Build children nodes
        const children = Array.isArray(data) ? data : Object.keys(data);
        children.forEach(childName => {
            const childData = Array.isArray(data) ? null : data[childName];
            const childNode = buildTree(childData, childName, level + 1);
            childrenContainer.appendChild(childNode);
        });

        // Toggle children on click
        btn.addEventListener('click', () => {
            const isExpanded = btn.classList.contains('expanded');
            btn.classList.toggle('expanded');
            childrenContainer.classList.toggle('visible');

            // Collapse all children when collapsing parent
            if (isExpanded) {
                collapseAllChildren(childrenContainer);
            }
        });

        node.appendChild(btn);
        node.appendChild(childrenContainer);
    } else if (Array.isArray(data)) {
        // Leaf nodes with array of emotions
        node.classList.add('has-children');

        const childrenContainer = document.createElement('div');
        childrenContainer.className = 'children-container';

        data.forEach(emotion => {
            const leafNode = document.createElement('div');
            leafNode.className = 'tree-node';
            const leafBtn = document.createElement('button');
            leafBtn.className = `emotion-btn level-${level + 1}`;
            leafBtn.textContent = emotion;

            // Add tooltip for leaf emotions
            if (emotionDescriptions[emotion]) {
                leafBtn.setAttribute('data-tooltip', emotionDescriptions[emotion]);
            }

            leafNode.appendChild(leafBtn);
            childrenContainer.appendChild(leafNode);
        });

        btn.addEventListener('click', () => {
            btn.classList.toggle('expanded');
            childrenContainer.classList.toggle('visible');
        });

        node.appendChild(btn);
        node.appendChild(childrenContainer);
    } else {
        // Leaf node without children
        node.appendChild(btn);
    }

    return node;
}

function collapseAllChildren(container) {
    const buttons = container.querySelectorAll('.emotion-btn.expanded');
    buttons.forEach(btn => {
        btn.classList.remove('expanded');
    });
    const childContainers = container.querySelectorAll('.children-container.visible');
    childContainers.forEach(cont => {
        cont.classList.remove('visible');
    });
}

function init() {
    const treeContainer = document.getElementById('emotions-tree');
    treeContainer.innerHTML = '';

    // Build the entire tree
    const rootNode = buildTree(emotionsTree.feelings, 'feelings', 0);
    treeContainer.appendChild(rootNode);

    // Setup tooltips
    setupTooltips();
}

function setupTooltips() {
    // Create tooltip element
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    document.body.appendChild(tooltip);

    // Add event listeners to all buttons with tooltips (desktop)
    document.addEventListener('mouseover', (e) => {
        if (e.target.classList.contains('emotion-btn') && e.target.dataset.tooltip) {
            showTooltip(e.target, tooltip);
        }
    });

    document.addEventListener('mouseout', (e) => {
        if (e.target.classList.contains('emotion-btn')) {
            hideTooltip(tooltip);
        }
    });

    // Add touch support for mobile
    document.addEventListener('touchstart', (e) => {
        if (e.target.classList.contains('emotion-btn') && e.target.dataset.tooltip) {
            e.preventDefault();
            showTooltip(e.target, tooltip);
        } else {
            // Tapping outside closes tooltip
            hideTooltip(tooltip);
        }
    });
}

function showTooltip(element, tooltip) {
    const rect = element.getBoundingClientRect();
    const tooltipText = element.dataset.tooltip;

    tooltip.textContent = tooltipText;
    tooltip.classList.add('visible');

    // Calculate position
    const tooltipRect = tooltip.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - tooltipRect.width / 2;
    let top = rect.top - tooltipRect.height - 12;

    // Check if tooltip goes off left edge
    if (left < 10) {
        left = 10;
    }

    // Check if tooltip goes off right edge
    if (left + tooltipRect.width > window.innerWidth - 10) {
        left = window.innerWidth - tooltipRect.width - 10;
    }

    // Check if tooltip goes off top edge
    if (top < 10) {
        // Position below the button instead
        top = rect.bottom + 12;
        tooltip.style.top = top + 'px';
        tooltip.style.left = left + 'px';

        // Flip the arrow to point up
        tooltip.style.setProperty('--arrow-position', 'top');
    } else {
        tooltip.style.top = top + 'px';
        tooltip.style.left = left + 'px';
        tooltip.style.setProperty('--arrow-position', 'bottom');
    }
}

function hideTooltip(tooltip) {
    tooltip.classList.remove('visible');
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
