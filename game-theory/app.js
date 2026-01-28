// Game Theory Concepts Database
const gameTheoryConcepts = {
    // Core Concepts
    gameTheory: {
        id: 'gameTheory',
        label: 'Game Theory',
        category: 'core',
        description: 'The study of mathematical models of strategic interaction among rational decision-makers. It provides tools for analyzing situations in which parties make decisions that are interdependent.',
        examples: [
            'Used in economics, political science, psychology, and biology',
            'Analyzes competitive situations where outcomes depend on actions of multiple agents',
            'Applications range from business strategy to evolutionary biology'
        ]
    },
    rationality: {
        id: 'rationality',
        label: 'Rationality',
        category: 'core',
        description: 'The assumption that players aim to maximize their own payoff or utility. Each player is assumed to have preferences and chooses actions that best serve those preferences given their beliefs.',
        examples: [
            'Players choose strategies that maximize expected utility',
            'Assumes players have well-defined preferences',
            'Players can calculate the consequences of their actions'
        ]
    },
    commonKnowledge: {
        id: 'commonKnowledge',
        label: 'Common Knowledge',
        category: 'core',
        description: 'Information that all players know, all players know that all players know, and so on indefinitely. Essential for predicting rational behavior in games.',
        examples: [
            'The rules of the game are common knowledge',
            'Players\' rationality is often assumed to be common knowledge',
            'Required for certain equilibrium concepts to hold'
        ]
    },
    payoff: {
        id: 'payoff',
        label: 'Payoff',
        category: 'core',
        description: 'The utility or benefit that a player receives as a result of a particular combination of strategies chosen by all players. Represents what players are trying to maximize.',
        examples: [
            'In business: profit or market share',
            'In elections: votes or probability of winning',
            'Can be monetary or non-monetary (reputation, survival, etc.)'
        ]
    },
    player: {
        id: 'player',
        label: 'Player',
        category: 'core',
        description: 'A decision-maker in a game. Players choose strategies and receive payoffs based on the combination of all players\' choices.',
        examples: [
            'Can be individuals, firms, countries, or any decision-making entity',
            'May have complete or incomplete information',
            'Can be human, animal, or even automated agents'
        ]
    },

    // Solution Concepts
    nashEquilibrium: {
        id: 'nashEquilibrium',
        label: 'Nash Equilibrium',
        category: 'solution',
        description: 'A set of strategies, one for each player, where no player can improve their payoff by unilaterally changing their strategy. Each player\'s strategy is a best response to the others\' strategies.',
        examples: [
            'In Prisoner\'s Dilemma, both confessing is a Nash equilibrium',
            'There may be multiple Nash equilibria in a game',
            'Not all Nash equilibria are equally desirable or stable'
        ]
    },
    dominantStrategy: {
        id: 'dominantStrategy',
        label: 'Dominant Strategy',
        category: 'solution',
        description: 'A strategy that yields a higher payoff than any other strategy, regardless of what other players do. If all players have dominant strategies, the outcome is a dominant strategy equilibrium.',
        examples: [
            'In Prisoner\'s Dilemma, confessing dominates staying silent',
            'Simplifies decision-making: always choose the dominant strategy',
            'Not all games have dominant strategies'
        ]
    },
    subgamePerfect: {
        id: 'subgamePerfect',
        label: 'Subgame Perfect Equilibrium',
        category: 'solution',
        description: 'A Nash equilibrium that represents a credible strategy profile for every subgame of the original game. Rules out non-credible threats by requiring optimal play in every contingency.',
        examples: [
            'Found using backward induction in finite games',
            'In sequential games, threats must be credible',
            'Example: Ultimatum game has a subgame perfect equilibrium where proposer takes almost everything'
        ]
    },
    paretoEfficiency: {
        id: 'paretoEfficiency',
        label: 'Pareto Efficiency',
        category: 'solution',
        description: 'An outcome where no player can be made better off without making at least one player worse off. A Pareto efficient outcome is not necessarily fair or equitable.',
        examples: [
            'In Prisoner\'s Dilemma, mutual cooperation is Pareto efficient but not a Nash equilibrium',
            'Used to evaluate social welfare',
            'Multiple outcomes can be Pareto efficient'
        ]
    },

    // Strategy Types
    pureStrategy: {
        id: 'pureStrategy',
        label: 'Pure Strategy',
        category: 'strategy',
        description: 'A deterministic plan of action. The player chooses a specific action with certainty rather than randomizing.',
        examples: [
            'Always cooperate in repeated games',
            'Always bid your true value in an auction',
            'Simpler to analyze than mixed strategies'
        ]
    },
    mixedStrategy: {
        id: 'mixedStrategy',
        label: 'Mixed Strategy',
        category: 'strategy',
        description: 'A probabilistic strategy where a player randomizes over possible actions. Each action is chosen with a specific probability.',
        examples: [
            'In Rock-Paper-Scissors, playing each option with probability 1/3',
            'Used when no pure strategy Nash equilibrium exists',
            'Makes the player unpredictable to opponents'
        ]
    },
    bestResponse: {
        id: 'bestResponse',
        label: 'Best Response',
        category: 'strategy',
        description: 'The strategy that yields the highest payoff for a player, given the strategies chosen by other players. Nash equilibrium occurs when all players are playing best responses.',
        examples: [
            'If opponent plays Rock, your best response is Paper',
            'May not be unique: multiple strategies can be best responses',
            'Core concept in finding Nash equilibria'
        ]
    },
    strategy: {
        id: 'strategy',
        label: 'Strategy',
        category: 'strategy',
        description: 'A complete plan of action for a player, specifying what action to take in every possible situation. Can be pure (deterministic) or mixed (probabilistic).',
        examples: [
            'In chess, a strategy covers all possible board positions',
            'In sequential games, strategies are more complex than in simultaneous games',
            'A strategy profile is a set of strategies, one for each player'
        ]
    },

    // Game Types
    zeroSum: {
        id: 'zeroSum',
        label: 'Zero-Sum Game',
        category: 'gameType',
        description: 'A game where one player\'s gain is exactly balanced by another player\'s loss. The total payoff to all players sums to zero in any outcome.',
        examples: [
            'Poker: money won by one player is lost by others',
            'Two-player zero-sum games have a minimax solution',
            'Purely competitive with no potential for cooperation'
        ]
    },
    cooperativeGame: {
        id: 'cooperativeGame',
        label: 'Cooperative Game',
        category: 'gameType',
        description: 'Games where players can form binding commitments and coalitions. Focus is on how groups of players coordinate their strategies and divide payoffs.',
        examples: [
            'Business partnerships and joint ventures',
            'International treaties and alliances',
            'Analyzes coalition formation and payoff distribution'
        ]
    },
    nonCooperativeGame: {
        id: 'nonCooperativeGame',
        label: 'Non-Cooperative Game',
        category: 'gameType',
        description: 'Games where players make decisions independently without binding agreements. Each player acts in their own self-interest.',
        examples: [
            'Most classic game theory games (Prisoner\'s Dilemma, etc.)',
            'Players cannot make enforceable commitments',
            'Nash equilibrium is the primary solution concept'
        ]
    },
    simultaneousGame: {
        id: 'simultaneousGame',
        label: 'Simultaneous Game',
        category: 'gameType',
        description: 'Games where players choose their strategies at the same time without knowing others\' choices. Represented using normal form (payoff matrices).',
        examples: [
            'Rock-Paper-Scissors',
            'Sealed-bid auctions',
            'Players must anticipate others\' actions without observing them'
        ]
    },
    sequentialGame: {
        id: 'sequentialGame',
        label: 'Sequential Game',
        category: 'gameType',
        description: 'Games where players move in sequence, with later players observing earlier actions. Represented using extensive form (game trees).',
        examples: [
            'Chess and checkers',
            'Bargaining and negotiation',
            'Analyzed using backward induction'
        ]
    },
    repeatedGame: {
        id: 'repeatedGame',
        label: 'Repeated Game',
        category: 'gameType',
        description: 'A game played multiple times by the same players. Cooperation can emerge through reputation and reciprocity, even in games like Prisoner\'s Dilemma.',
        examples: [
            'Can be finitely or infinitely repeated',
            'Strategies can condition on history (Tit-for-Tat)',
            'Folk theorem: many outcomes can be sustained as equilibria'
        ]
    },
    symmetricGame: {
        id: 'symmetricGame',
        label: 'Symmetric Game',
        category: 'gameType',
        description: 'A game where players have identical strategy sets and payoffs depend only on strategies chosen, not on who chooses them. If players switch positions, payoffs swap.',
        examples: [
            'Prisoner\'s Dilemma is symmetric',
            'Rock-Paper-Scissors is symmetric',
            'Simplifies analysis due to symmetry'
        ]
    },

    // Classic Examples
    prisonersDilemma: {
        id: 'prisonersDilemma',
        label: 'Prisoner\'s Dilemma',
        category: 'example',
        description: 'Two criminals are interrogated separately. Each can confess or stay silent. Confessing is the dominant strategy, but mutual cooperation yields better payoffs.',
        examples: [
            'Nash equilibrium: both confess (defect)',
            'Pareto efficient outcome: both stay silent (cooperate)',
            'Illustrates conflict between individual and collective rationality'
        ]
    },
    battleOfSexes: {
        id: 'battleOfSexes',
        label: 'Battle of the Sexes',
        category: 'example',
        description: 'Two players want to coordinate but have different preferences over coordination points. Multiple Nash equilibria exist.',
        examples: [
            'Couple choosing between opera and football game',
            'Both prefer being together to being apart',
            'Has two pure strategy Nash equilibria and one mixed strategy equilibrium'
        ]
    },
    chickenGame: {
        id: 'chickenGame',
        label: 'Chicken Game',
        category: 'example',
        description: 'Two players drive toward each other. Each can swerve or go straight. Going straight when opponent swerves is best, but both going straight is worst.',
        examples: [
            'Models brinkmanship and conflict escalation',
            'Two pure strategy Nash equilibria (one swerves, other goes straight)',
            'Used to analyze Cold War nuclear standoffs'
        ]
    },
    staghunt: {
        id: 'staghunt',
        label: 'Stag Hunt',
        category: 'example',
        description: 'Hunters can cooperate to catch a stag (higher payoff) or individually hunt hare (lower but guaranteed payoff). Coordination problem with risk.',
        examples: [
            'Two Nash equilibria: both hunt stag or both hunt hare',
            'Illustrates coordination problems and trust',
            'Hunting stag Pareto dominates hunting hare'
        ]
    },
    matchingPennies: {
        id: 'matchingPennies',
        label: 'Matching Pennies',
        category: 'example',
        description: 'Zero-sum game where players simultaneously show heads or tails. Matcher wins if they match, mismatcher wins if they differ.',
        examples: [
            'No pure strategy Nash equilibrium',
            'Mixed strategy equilibrium: randomize 50-50',
            'Example of strictly competitive game'
        ]
    },

    // Additional Concepts
    backwardInduction: {
        id: 'backwardInduction',
        label: 'Backward Induction',
        category: 'solution',
        description: 'Solution method for sequential games. Start at the end of the game tree and work backwards, determining optimal choices at each decision node.',
        examples: [
            'Used to find subgame perfect equilibria',
            'Solves finite sequential games',
            'Example: solving tic-tac-toe or chess (in principle)'
        ]
    },
    gameTree: {
        id: 'gameTree',
        label: 'Game Tree',
        category: 'core',
        description: 'Extensive form representation showing the sequential structure of a game. Nodes represent decision points, branches represent actions, and terminal nodes show payoffs.',
        examples: [
            'Visualizes sequential games',
            'Shows information sets and decision points',
            'Used for backward induction'
        ]
    },
    payoffMatrix: {
        id: 'payoffMatrix',
        label: 'Payoff Matrix',
        category: 'core',
        description: 'Normal form representation of a game. A table showing payoffs for each combination of strategies in a simultaneous game.',
        examples: [
            'Rows and columns represent player strategies',
            'Each cell contains payoffs for all players',
            'Standard representation for 2-player simultaneous games'
        ]
    },
    informationSet: {
        id: 'informationSet',
        label: 'Information Set',
        category: 'core',
        description: 'Collection of decision nodes that a player cannot distinguish between. Represents what the player knows when making a decision.',
        examples: [
            'In perfect information games, each information set has one node',
            'In poker, you don\'t know opponents\' cards (large information sets)',
            'Crucial for analyzing games with incomplete information'
        ]
    },
    evolutionaryStable: {
        id: 'evolutionaryStable',
        label: 'Evolutionary Stable Strategy',
        category: 'solution',
        description: 'A strategy that, if adopted by a population, cannot be invaded by any alternative mutant strategy. Used in evolutionary game theory.',
        examples: [
            'Applied to biological evolution',
            'More robust than Nash equilibrium',
            'Explains animal behavior and conflict resolution'
        ]
    },
    correlated: {
        id: 'correlated',
        label: 'Correlated Equilibrium',
        category: 'solution',
        description: 'Generalization of Nash equilibrium where players can condition their strategies on signals from a correlation device (like a randomizing mechanism).',
        examples: [
            'Traffic lights serve as correlation device',
            'Can achieve better outcomes than Nash equilibrium',
            'All Nash equilibria are correlated equilibria'
        ]
    }
};

// Define relationships between concepts
const relationships = [
    // Core concept connections
    { from: 'gameTheory', to: 'rationality' },
    { from: 'gameTheory', to: 'player' },
    { from: 'gameTheory', to: 'payoff' },
    { from: 'gameTheory', to: 'strategy' },
    { from: 'rationality', to: 'bestResponse' },
    { from: 'commonKnowledge', to: 'rationality' },
    { from: 'player', to: 'strategy' },
    { from: 'strategy', to: 'payoff' },

    // Strategy connections
    { from: 'strategy', to: 'pureStrategy' },
    { from: 'strategy', to: 'mixedStrategy' },
    { from: 'pureStrategy', to: 'dominantStrategy' },
    { from: 'bestResponse', to: 'nashEquilibrium' },
    { from: 'dominantStrategy', to: 'nashEquilibrium' },

    // Solution concept connections
    { from: 'nashEquilibrium', to: 'subgamePerfect' },
    { from: 'nashEquilibrium', to: 'paretoEfficiency' },
    { from: 'nashEquilibrium', to: 'correlated' },
    { from: 'nashEquilibrium', to: 'evolutionaryStable' },
    { from: 'backwardInduction', to: 'subgamePerfect' },

    // Game type connections
    { from: 'gameTheory', to: 'cooperativeGame' },
    { from: 'gameTheory', to: 'nonCooperativeGame' },
    { from: 'nonCooperativeGame', to: 'simultaneousGame' },
    { from: 'nonCooperativeGame', to: 'sequentialGame' },
    { from: 'nonCooperativeGame', to: 'repeatedGame' },
    { from: 'zeroSum', to: 'nonCooperativeGame' },
    { from: 'simultaneousGame', to: 'payoffMatrix' },
    { from: 'sequentialGame', to: 'gameTree' },
    { from: 'sequentialGame', to: 'backwardInduction' },
    { from: 'gameTree', to: 'informationSet' },

    // Example connections
    { from: 'prisonersDilemma', to: 'simultaneousGame' },
    { from: 'prisonersDilemma', to: 'dominantStrategy' },
    { from: 'prisonersDilemma', to: 'paretoEfficiency' },
    { from: 'prisonersDilemma', to: 'symmetricGame' },
    { from: 'battleOfSexes', to: 'simultaneousGame' },
    { from: 'battleOfSexes', to: 'nashEquilibrium' },
    { from: 'chickenGame', to: 'simultaneousGame' },
    { from: 'chickenGame', to: 'nashEquilibrium' },
    { from: 'staghunt', to: 'simultaneousGame' },
    { from: 'staghunt', to: 'nashEquilibrium' },
    { from: 'matchingPennies', to: 'zeroSum' },
    { from: 'matchingPennies', to: 'mixedStrategy' },
    { from: 'matchingPennies', to: 'simultaneousGame' }
];

// Color scheme for categories
const categoryColors = {
    core: '#6366f1',
    solution: '#ec4899',
    gameType: '#f59e0b',
    strategy: '#10b981',
    example: '#8b5cf6'
};

const categoryLabels = {
    core: 'Core Concepts',
    solution: 'Solution Concepts',
    gameType: 'Game Types',
    strategy: 'Strategies',
    example: 'Classic Examples'
};

// Prepare data for vis-network
const nodes = Object.values(gameTheoryConcepts).map(concept => ({
    id: concept.id,
    label: concept.label,
    color: {
        background: categoryColors[concept.category],
        border: categoryColors[concept.category],
        highlight: {
            background: categoryColors[concept.category],
            border: '#1e293b'
        }
    },
    font: {
        color: '#ffffff',
        size: 14,
        face: 'Arial'
    },
    shape: 'box',
    margin: 10,
    chosen: {
        node: function(values) {
            values.borderWidth = 3;
        }
    }
}));

const edges = relationships.map((rel, index) => ({
    id: index,
    from: rel.from,
    to: rel.to,
    arrows: 'to',
    color: {
        color: '#cbd5e1',
        highlight: '#6366f1'
    },
    width: 2,
    smooth: {
        type: 'cubicBezier',
        forceDirection: 'none',
        roundness: 0.5
    }
}));

// Initialize the network
let network = null;
let physicsEnabled = true;

function initNetwork() {
    const container = document.getElementById('network');
    const data = { nodes, edges };

    const options = {
        physics: {
            enabled: true,
            stabilization: {
                iterations: 200,
                updateInterval: 25
            },
            barnesHut: {
                gravitationalConstant: -8000,
                centralGravity: 0.3,
                springLength: 150,
                springConstant: 0.04,
                damping: 0.09
            }
        },
        interaction: {
            hover: true,
            tooltipDelay: 200,
            zoomView: true,
            dragView: true
        },
        layout: {
            improvedLayout: true,
            hierarchical: false
        }
    };

    network = new vis.Network(container, data, options);

    // Event handlers
    network.on('click', function(params) {
        if (params.nodes.length > 0) {
            const nodeId = params.nodes[0];
            showConceptDetails(nodeId);
        } else {
            hideConceptDetails();
        }
    });

    network.on('stabilized', function() {
        network.setOptions({ physics: { enabled: false } });
        physicsEnabled = false;
    });
}

// Show concept details in the info panel
function showConceptDetails(conceptId) {
    const concept = gameTheoryConcepts[conceptId];
    if (!concept) return;

    const panel = document.getElementById('info-panel');
    const title = document.getElementById('concept-title');
    const category = document.getElementById('concept-category');
    const description = document.getElementById('concept-description');
    const examplesSection = document.getElementById('concept-examples');
    const relatedSection = document.getElementById('concept-related');

    // Set content
    title.textContent = concept.label;
    description.textContent = concept.description;

    // Set category badge
    category.textContent = categoryLabels[concept.category];
    category.style.background = categoryColors[concept.category];
    category.style.color = '#ffffff';

    // Set examples
    if (concept.examples && concept.examples.length > 0) {
        examplesSection.innerHTML = '<h3>Key Points</h3><ul>' +
            concept.examples.map(ex => `<li>${ex}</li>`).join('') +
            '</ul>';
    } else {
        examplesSection.innerHTML = '';
    }

    // Find related concepts
    const relatedConcepts = new Set();
    relationships.forEach(rel => {
        if (rel.from === conceptId) {
            relatedConcepts.add(rel.to);
        }
        if (rel.to === conceptId) {
            relatedConcepts.add(rel.from);
        }
    });

    if (relatedConcepts.size > 0) {
        relatedSection.innerHTML = '<h3>Related Concepts</h3><ul>' +
            Array.from(relatedConcepts)
                .map(id => `<li onclick="selectConcept('${id}')">${gameTheoryConcepts[id].label}</li>`)
                .join('') +
            '</ul>';
    } else {
        relatedSection.innerHTML = '';
    }

    // Show panel
    panel.classList.remove('hidden');
}

function hideConceptDetails() {
    const panel = document.getElementById('info-panel');
    panel.classList.add('hidden');
}

function selectConcept(conceptId) {
    network.selectNodes([conceptId]);
    network.focus(conceptId, {
        scale: 1.5,
        animation: {
            duration: 500,
            easingFunction: 'easeInOutQuad'
        }
    });
    showConceptDetails(conceptId);
}

// Control buttons
document.getElementById('reset-btn').addEventListener('click', function() {
    network.fit({
        animation: {
            duration: 1000,
            easingFunction: 'easeInOutQuad'
        }
    });
});

document.getElementById('toggle-physics').addEventListener('click', function() {
    physicsEnabled = !physicsEnabled;
    network.setOptions({ physics: { enabled: physicsEnabled } });
});

document.getElementById('close-btn').addEventListener('click', hideConceptDetails);

// Initialize on page load
window.addEventListener('DOMContentLoaded', function() {
    initNetwork();
});
