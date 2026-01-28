// Comprehensive persuasion techniques database
const techniques = [
    // Cialdini's 7 Principles
    {
        name: "Reciprocity",
        category: "cialdini",
        description: "People feel obligated to return favors and repay debts. When someone does something for you, you naturally want to do something in return.",
        example: "Free samples at a grocery store make customers more likely to purchase the product.",
        application: "Offer value first before asking for something. Provide free trials, helpful content, or small gifts to create a sense of obligation."
    },
    {
        name: "Commitment and Consistency",
        category: "cialdini",
        description: "Once people commit to something, especially in writing or publicly, they're more likely to follow through to appear consistent with their stated position.",
        example: "Signing a petition makes people more likely to donate to that cause later.",
        application: "Get small initial commitments that lead to larger ones. Use written agreements, public declarations, or incremental steps."
    },
    {
        name: "Social Proof",
        category: "cialdini",
        description: "People look to others' behavior to determine what is correct or appropriate, especially in uncertain situations.",
        example: "Restaurants displaying 'Most Popular' menu items or showing customer reviews and ratings.",
        application: "Show testimonials, user counts, ratings, reviews, or highlight what similar people are doing."
    },
    {
        name: "Authority",
        category: "cialdini",
        description: "People tend to obey and trust figures of authority, expertise, or those with credentials and symbols of authority.",
        example: "Doctors in white coats, expert endorsements, or credentials displayed prominently.",
        application: "Display credentials, certifications, awards, expert endorsements, or cite authoritative sources."
    },
    {
        name: "Liking",
        category: "cialdini",
        description: "We are more easily persuaded by people we like, find attractive, or share similarities with.",
        example: "Salespeople who mirror body language, find common ground, or give genuine compliments.",
        application: "Build rapport, find common interests, give sincere compliments, and be physically attractive or personable."
    },
    {
        name: "Scarcity",
        category: "cialdini",
        description: "Things become more desirable when they appear rare, limited, or in short supply. Fear of missing out drives action.",
        example: "Limited time offers, 'Only 3 seats left', countdown timers, or exclusive access.",
        application: "Highlight limited quantities, time constraints, exclusive opportunities, or potential losses from inaction."
    },
    {
        name: "Unity",
        category: "cialdini",
        description: "We are influenced by those we consider part of our in-group or shared identity. We trust and say yes to 'people like us'.",
        example: "Using 'we' language, highlighting shared backgrounds, or emphasizing community membership.",
        application: "Create shared identity, use inclusive language, highlight common backgrounds, or build community."
    },

    // Classical Rhetoric (Aristotelian)
    {
        name: "Ethos",
        category: "classical",
        description: "Persuasion through credibility, character, and trustworthiness. Establishing yourself as reliable and knowledgeable.",
        example: "A climate scientist discussing climate change carries more weight than a random person.",
        application: "Build your reputation, demonstrate expertise, show integrity, and establish credibility before presenting arguments."
    },
    {
        name: "Pathos",
        category: "classical",
        description: "Persuasion through emotional appeal. Evoking feelings like fear, joy, pride, or compassion to influence decisions.",
        example: "Charity advertisements showing suffering children to evoke compassion and donations.",
        application: "Use storytelling, vivid imagery, emotional language, and connect to values and feelings."
    },
    {
        name: "Logos",
        category: "classical",
        description: "Persuasion through logic, reason, and evidence. Using facts, statistics, and rational arguments.",
        example: "Presenting scientific studies, data charts, and logical reasoning to support a position.",
        application: "Use statistics, research findings, logical structures, cause-and-effect reasoning, and evidence."
    },
    {
        name: "Kairos",
        category: "classical",
        description: "The art of timing and context. Delivering the right message at the right moment for maximum impact.",
        example: "Proposing a solution immediately after a problem becomes urgent or visible.",
        application: "Wait for the opportune moment, understand your audience's current state, and adapt to context."
    },

    // Behavioral/Sequential Techniques
    {
        name: "Foot-in-the-Door",
        category: "behavioral",
        description: "Starting with a small request increases compliance with a larger subsequent request.",
        example: "Asking someone to sign a petition before asking them to donate money.",
        application: "Begin with minimal commitments that are easy to agree to, then progressively increase requests."
    },
    {
        name: "Door-in-the-Face",
        category: "behavioral",
        description: "Making an unreasonably large request that gets rejected, then following with a smaller, reasonable request.",
        example: "Asking for $100 donation, then settling for $20 when refused.",
        application: "Start with an extreme request you expect to be rejected, then present your actual goal as a compromise."
    },
    {
        name: "Low-Ball",
        category: "behavioral",
        description: "Securing commitment with favorable terms, then revealing additional costs or less favorable conditions.",
        example: "Car dealerships offering a great price, then adding fees during the purchase process.",
        application: "Get initial agreement before revealing full costs. Use carefully as it can damage trust."
    },
    {
        name: "Bait-and-Switch",
        category: "behavioral",
        description: "Advertising one thing to attract attention, then offering something different once engaged.",
        example: "Advertised sale item is 'sold out' but similar, more expensive items are available.",
        application: "Draw attention with an attractive offer, then redirect to alternatives. Can be deceptive if misused."
    },
    {
        name: "That's-Not-All",
        category: "behavioral",
        description: "Presenting an offer and then immediately improving it before the person can respond.",
        example: "Infomercials: 'But wait, there's more! Order now and also receive...'",
        application: "Present your offer, then sweeten the deal with bonuses or extras before they can decline."
    },

    // Cognitive Biases as Persuasion
    {
        name: "Anchoring",
        category: "cognitive",
        description: "The first piece of information presented heavily influences subsequent judgments and decisions.",
        example: "Showing a $500 item first makes a $200 item seem reasonably priced.",
        application: "Present the highest price or most extreme option first to make other options seem more reasonable."
    },
    {
        name: "Framing Effect",
        category: "cognitive",
        description: "How information is presented (framed) affects how it's perceived and decisions made about it.",
        example: "'90% fat-free' sounds better than '10% fat' even though they're identical.",
        application: "Frame information positively, emphasize gains over losses, or highlight benefits over features."
    },
    {
        name: "Confirmation Bias",
        category: "cognitive",
        description: "People seek and favor information that confirms their existing beliefs while ignoring contradictory evidence.",
        example: "Presenting evidence that aligns with someone's political views to gain agreement.",
        application: "Identify existing beliefs and present your case in a way that confirms rather than challenges them."
    },
    {
        name: "Availability Heuristic",
        category: "cognitive",
        description: "People overestimate the likelihood of events that are easy to recall or imagine.",
        example: "Vivid stories of plane crashes make flying seem more dangerous than statistics suggest.",
        application: "Use vivid examples, recent events, or emotionally powerful stories to make your point memorable."
    },
    {
        name: "Loss Aversion",
        category: "cognitive",
        description: "People feel the pain of losing something more strongly than the pleasure of gaining something of equal value.",
        example: "'Don't miss out on this opportunity' is more effective than 'Gain this opportunity'.",
        application: "Frame your message in terms of what people stand to lose rather than what they'll gain."
    },
    {
        name: "Sunk Cost Fallacy",
        category: "cognitive",
        description: "People continue investing in something because they've already invested time, money, or effort.",
        example: "Staying in a long movie you're not enjoying because you already paid for the ticket.",
        application: "Remind people of their past investments to encourage continued commitment."
    },
    {
        name: "Bandwagon Effect",
        category: "cognitive",
        description: "People adopt beliefs or behaviors because many others are doing so, regardless of evidence.",
        example: "'Join millions of satisfied customers' or 'Bestselling product'.",
        application: "Emphasize popularity, trending status, or that many people are already participating."
    },
    {
        name: "Halo Effect",
        category: "cognitive",
        description: "A positive impression in one area influences opinion in other areas.",
        example: "Attractive people are often perceived as more competent and trustworthy.",
        application: "Build strong positive associations in one area to create favorable impressions overall."
    },
    {
        name: "Mere Exposure Effect",
        category: "cognitive",
        description: "Repeated exposure to something increases liking and preference for it over time.",
        example: "Hearing a song repeatedly on the radio makes you like it more.",
        application: "Increase visibility and frequency of exposure through consistent presence and repetition."
    },
    {
        name: "Default Effect",
        category: "cognitive",
        description: "People tend to stick with pre-selected default options rather than making active choices.",
        example: "Organ donation rates are higher in countries where it's the default option.",
        application: "Make your desired outcome the default choice that requires no action to accept."
    },

    // Social Techniques
    {
        name: "Ingratiation",
        category: "social",
        description: "Using flattery, conformity, and favors to make yourself more likable and increase influence.",
        example: "Complimenting your boss before asking for time off.",
        application: "Give genuine compliments, agree with opinions, do small favors, and show interest in others."
    },
    {
        name: "Compliance",
        category: "social",
        description: "Getting people to agree to requests through various tactical approaches.",
        example: "Asking for a favor when someone is busy or distracted increases compliance.",
        application: "Time requests strategically, use polite language, provide reasons, and make requests easy to fulfill."
    },
    {
        name: "Norm of Reciprocity",
        category: "social",
        description: "Social obligation to return favors and maintain balance in relationships.",
        example: "Receiving a holiday card makes you feel obligated to send one back.",
        application: "Give first without strings attached, then make requests after establishing goodwill."
    },
    {
        name: "Social Validation",
        category: "social",
        description: "Demonstrating that others approve of or engage in a behavior to encourage adoption.",
        example: "Hotels saying 'Most guests reuse their towels' to encourage conservation.",
        application: "Show what similar others are doing, use testimonials, and highlight approval from peers."
    },
    {
        name: "Group Polarization",
        category: "social",
        description: "Group discussions tend to strengthen the initial inclinations of group members.",
        example: "Like-minded people in online forums develop more extreme versions of their views.",
        application: "Facilitate group discussions among those already leaning toward your position."
    },
    {
        name: "Peer Pressure",
        category: "social",
        description: "Direct or indirect influence from peers to conform to group norms or behaviors.",
        example: "Teenagers trying smoking because their friends do it.",
        application: "Create situations where group members encourage desired behaviors in newcomers."
    },

    // Emotional Techniques
    {
        name: "Fear Appeal",
        category: "emotional",
        description: "Using fear to motivate behavior change by highlighting threats and negative consequences.",
        example: "Anti-smoking campaigns showing diseased lungs to discourage smoking.",
        application: "Present credible threats, show severity and likelihood, but also provide clear solutions."
    },
    {
        name: "Emotional Contagion",
        category: "emotional",
        description: "Emotions spread from person to person, influencing mood and behavior.",
        example: "A speaker's enthusiasm energizing the audience.",
        application: "Display the emotions you want others to feel. Energy, confidence, and passion are contagious."
    },
    {
        name: "Guilt",
        category: "emotional",
        description: "Inducing feelings of guilt to motivate corrective action or behavior change.",
        example: "Charity appeals showing how little effort could save lives.",
        application: "Highlight discrepancies between values and actions, but provide clear paths to redemption."
    },
    {
        name: "Pride",
        category: "emotional",
        description: "Appealing to self-esteem and desire for positive self-image to influence behavior.",
        example: "'Be the person who makes a difference' in volunteer recruitment.",
        application: "Connect actions to identity, highlight admirable qualities, and frame choices as expressions of character."
    },
    {
        name: "Nostalgia",
        category: "emotional",
        description: "Evoking sentimental longing for the past to create positive associations.",
        example: "Brands using retro packaging or referencing 'the good old days'.",
        application: "Reference shared positive memories, use familiar imagery, or evoke simpler times."
    },
    {
        name: "Hope",
        category: "emotional",
        description: "Inspiring optimism about positive future outcomes to motivate action.",
        example: "Political campaigns centered on aspirational visions of the future.",
        application: "Paint vivid pictures of positive possibilities and show clear paths to achieving them."
    },
    {
        name: "Humor",
        category: "emotional",
        description: "Using comedy to disarm resistance, create positive associations, and make messages memorable.",
        example: "Funny advertisements that make brands more likable and memorable.",
        application: "Use appropriate humor to reduce tension, increase likability, and make messages stick."
    },

    // Additional Classical and Historical Techniques
    {
        name: "Flattery",
        category: "emotional",
        description: "Excessive or insincere praise used to gain favor and influence.",
        example: "Complimenting someone's intelligence before asking them to solve a difficult problem.",
        application: "Use genuine compliments strategically, but avoid obvious insincerity which can backfire."
    },
    {
        name: "Apologue",
        category: "classical",
        description: "A moral fable or allegorical narrative used to convey persuasive lessons.",
        example: "Aesop's fables teaching moral lessons through animal stories.",
        application: "Use stories with clear morals that relate to your message without being preachy."
    },
    {
        name: "Parable",
        category: "classical",
        description: "A simple story illustrating a moral or spiritual lesson.",
        example: "Religious parables used to teach ethical principles.",
        application: "Craft relatable stories that illuminate your point through analogy."
    },
    {
        name: "Fable",
        category: "classical",
        description: "A short story with animals or inanimate objects as characters, conveying a moral.",
        example: "The Tortoise and the Hare teaching persistence over natural talent.",
        application: "Use simple, memorable stories with clear lessons applicable to your argument."
    },

    // Behavioral Patterns
    {
        name: "Sleeper Effect",
        category: "cognitive",
        description: "A message from a low-credibility source can become more persuasive over time as people forget the source.",
        example: "Tabloid stories that initially seem dubious but are later remembered as facts.",
        application: "Even if credibility is low now, the message may become more accepted with time."
    },
    {
        name: "Precedent",
        category: "behavioral",
        description: "Using past examples or established patterns to justify current decisions or actions.",
        example: "Legal arguments citing previous court decisions to support a case.",
        application: "Reference historical examples, past successes, or established patterns to justify your position."
    },
    {
        name: "Monroe's Motivated Sequence",
        category: "behavioral",
        description: "A five-step persuasive structure: Attention, Need, Satisfaction, Visualization, Action.",
        example: "Presentations that grab attention, establish a problem, offer a solution, show results, and call to action.",
        application: "Structure persuasive messages: get attention, show the need, present your solution, visualize benefits, request action."
    },
    {
        name: "Moral Suasion",
        category: "emotional",
        description: "Persuading through appeals to ethics, morality, and what is right.",
        example: "Environmental campaigns appealing to responsibility toward future generations.",
        application: "Connect your message to shared moral values and ethical principles."
    },
    {
        name: "Superficial Charm",
        category: "social",
        description: "Using charisma and likability to influence others, sometimes masking true intentions.",
        example: "Charismatic leaders who gain trust through personality rather than substance.",
        application: "Develop interpersonal warmth and engaging presence, but ensure substance backs it up."
    },

    // Modern Digital Persuasion
    {
        name: "Personalization",
        category: "behavioral",
        description: "Tailoring messages to individual preferences, history, or characteristics to increase relevance.",
        example: "Amazon recommendations based on your browsing and purchase history.",
        application: "Use data to customize messages, offers, and experiences for each individual."
    },
    {
        name: "Gamification",
        category: "behavioral",
        description: "Applying game elements like points, badges, and competition to non-game contexts.",
        example: "Fitness apps with achievement badges and leaderboards.",
        application: "Add progress tracking, rewards, challenges, and social competition to drive engagement."
    },
    {
        name: "Urgency",
        category: "behavioral",
        description: "Creating time pressure to accelerate decision-making and overcome procrastination.",
        example: "Countdown timers on checkout pages or 'Sale ends tonight' messages.",
        application: "Set deadlines, use countdown timers, or emphasize time-sensitive opportunities."
    },
    {
        name: "Storytelling",
        category: "emotional",
        description: "Using narrative structure to make messages more engaging, memorable, and persuasive.",
        example: "Brand stories about founders overcoming challenges to create their products.",
        application: "Structure your message as a story with characters, conflict, and resolution."
    },
    {
        name: "Transparency",
        category: "social",
        description: "Openly sharing information and processes to build trust and credibility.",
        example: "Companies sharing their sustainability practices and supply chain details.",
        application: "Be open about methods, costs, limitations, and processes to build trust."
    },
    {
        name: "Simplification",
        category: "cognitive",
        description: "Reducing complexity to make decisions easier and reduce cognitive load.",
        example: "Apple's product line simplicity compared to competitors with dozens of options.",
        application: "Minimize choices, simplify language, and make desired actions obvious and easy."
    },
    {
        name: "Contrast Principle",
        category: "cognitive",
        description: "Perception is affected by what is presented before it. Differences seem greater when shown sequentially.",
        example: "Showing expensive items before moderately priced ones makes the latter seem cheaper.",
        application: "Present options in strategic order to make your desired choice appear more favorable by comparison."
    },
    {
        name: "Decoy Effect",
        category: "cognitive",
        description: "Introducing a third option designed to make one of the other options more attractive.",
        example: "Movie theaters offering small, large, and medium (overpriced) to make large seem like better value.",
        application: "Create an asymmetrically dominated option that makes your target option look superior."
    },
    {
        name: "Priming",
        category: "cognitive",
        description: "Exposure to one stimulus influences response to a subsequent stimulus.",
        example: "Exposing people to words related to elderly makes them walk slower afterward.",
        application: "Use environmental cues, word choices, or images that activate desired associations or behaviors."
    },
    {
        name: "Endowment Effect",
        category: "cognitive",
        description: "People value things more highly once they own them.",
        example: "Free trials that let people use products before purchasing increase conversion.",
        application: "Let people experience ownership or possession before asking them to commit."
    },
    {
        name: "Liking Similarity",
        category: "social",
        description: "We like and trust people who are similar to us in background, interests, or appearance.",
        example: "Salespeople mentioning shared hobbies or hometowns to build rapport.",
        application: "Identify and emphasize commonalities, shared experiences, or similar characteristics."
    },
    {
        name: "Authority Symbols",
        category: "social",
        description: "Using titles, uniforms, or trappings of authority to increase compliance.",
        example: "Doctors wearing white coats, lawyers in suits, or displaying diplomas and certifications.",
        application: "Display credentials, use professional titles, dress the part, or show symbols of expertise."
    },
    {
        name: "Liking Attractiveness",
        category: "social",
        description: "Physically attractive people are more persuasive and influential.",
        example: "Attractive models or spokespersons in advertising.",
        application: "Use attractive imagery, presenters, or design. Invest in aesthetics and polish."
    },
    {
        name: "Association",
        category: "cognitive",
        description: "Connecting your message to positive things people already like or value.",
        example: "Celebrities endorsing products to transfer their positive image to the brand.",
        application: "Link your message to beloved symbols, celebrities, causes, or positive experiences."
    },
    {
        name: "Repetition",
        category: "cognitive",
        description: "Repeating a message increases familiarity, acceptance, and recall.",
        example: "Advertising slogans repeated across multiple channels until they're memorable.",
        application: "Repeat key messages consistently across touchpoints, but vary presentation to avoid annoyance."
    },
    {
        name: "Specificity",
        category: "cognitive",
        description: "Specific details and numbers are more credible and persuasive than vague claims.",
        example: "'Lose 7.3 pounds in 2 weeks' is more believable than 'lose weight fast'.",
        application: "Use precise numbers, specific details, and concrete examples rather than generalizations."
    },
    {
        name: "Reason-Why",
        category: "cognitive",
        description: "Providing a reason, even a weak one, significantly increases compliance.",
        example: "Excuse me, may I use the copier because I need to make copies' works nearly as well as a good reason.",
        application: "Always provide a 'because' statement when making requests, even if the reason is obvious."
    },
    {
        name: "Future Pacing",
        category: "emotional",
        description: "Encouraging people to imagine themselves in a future scenario where they've accepted your proposal.",
        example: "'Imagine yourself relaxing on that beach vacation...'",
        application: "Guide people to mentally experience the future benefits of accepting your proposal."
    },
    {
        name: "Social Identity",
        category: "social",
        description: "Appealing to someone's sense of group membership or desired identity.",
        example: "'Smart shoppers choose...', 'Leaders in your field use...'",
        application: "Frame your message as aligned with their self-concept or aspirational identity."
    },
    {
        name: "Reactance Reduction",
        category: "behavioral",
        description: "Minimizing psychological resistance by preserving sense of choice and autonomy.",
        example: "'It's completely up to you, but here's what I recommend...'",
        application: "Emphasize freedom to choose, avoid pressure, and present options rather than demands."
    },
    {
        name: "Inoculation",
        category: "cognitive",
        description: "Preemptively addressing counter-arguments to make your position more resistant to future persuasion attempts.",
        example: "Mentioning and refuting likely objections before they're raised.",
        application: "Anticipate objections and address them proactively in your message."
    },
    {
        name: "Foot-in-the-Mouth",
        category: "behavioral",
        description: "Asking 'How are you feeling?' before making a request increases compliance.",
        example: "Starting a sales call by asking how someone's day is going.",
        application: "Begin interactions with genuine questions about wellbeing before making requests."
    },
    {
        name: "Legitimacy",
        category: "social",
        description: "Requests from legitimate authorities or within proper channels receive higher compliance.",
        example: "Official letterhead, uniforms, or formal procedures increase perceived legitimacy.",
        application: "Use proper channels, official formats, and procedural correctness to increase acceptance."
    },
    {
        name: "Self-Prophecy",
        category: "behavioral",
        description: "Asking people to predict their future behavior makes them more likely to follow through.",
        example: "'Do you think you'll vote in the next election?' increases actual voting.",
        application: "Ask people to predict their behavior regarding your desired outcome."
    }
];

// DOM Elements
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const techniquesGrid = document.getElementById('techniquesGrid');
const techniqueCount = document.getElementById('techniqueCount');
const modal = document.getElementById('modal');
const closeModal = document.querySelector('.close');

// State
let currentFilter = 'all';
let searchTerm = '';

// Initialize
function init() {
    renderTechniques();
    attachEventListeners();
}

// Attach event listeners
function attachEventListeners() {
    searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value.toLowerCase();
        renderTechniques();
    });

    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.dataset.category;
            renderTechniques();
        });
    });

    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            modal.style.display = 'none';
        }
    });
}

// Filter and search techniques
function getFilteredTechniques() {
    return techniques.filter(technique => {
        const matchesFilter = currentFilter === 'all' || technique.category === currentFilter;
        const matchesSearch = searchTerm === '' ||
            technique.name.toLowerCase().includes(searchTerm) ||
            technique.description.toLowerCase().includes(searchTerm) ||
            technique.category.toLowerCase().includes(searchTerm);
        return matchesFilter && matchesSearch;
    });
}

// Render techniques
function renderTechniques() {
    const filteredTechniques = getFilteredTechniques();
    techniqueCount.textContent = filteredTechniques.length;

    if (filteredTechniques.length === 0) {
        techniquesGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary);">No techniques found matching your criteria.</p>';
        return;
    }

    techniquesGrid.innerHTML = filteredTechniques.map(technique => `
        <div class="technique-card" onclick="showModal('${technique.name}')">
            <h3>${technique.name}</h3>
            <span class="category">${getCategoryLabel(technique.category)}</span>
            <p class="description">${technique.description}</p>
        </div>
    `).join('');
}

// Get category label
function getCategoryLabel(category) {
    const labels = {
        'cialdini': "Cialdini's Principles",
        'classical': 'Classical Rhetoric',
        'cognitive': 'Cognitive',
        'social': 'Social',
        'behavioral': 'Behavioral',
        'emotional': 'Emotional'
    };
    return labels[category] || category;
}

// Show modal with technique details
function showModal(techniqueName) {
    const technique = techniques.find(t => t.name === techniqueName);
    if (!technique) return;

    document.getElementById('modalTitle').textContent = technique.name;
    document.getElementById('modalCategory').innerHTML = `<span class="category">${getCategoryLabel(technique.category)}</span>`;
    document.getElementById('modalDescription').textContent = technique.description;
    document.getElementById('modalExample').innerHTML = `<h4>Example</h4><p>${technique.example}</p>`;
    document.getElementById('modalApplication').innerHTML = `<h4>How to Apply</h4><p>${technique.application}</p>`;

    modal.style.display = 'block';
}

// Initialize app
init();
