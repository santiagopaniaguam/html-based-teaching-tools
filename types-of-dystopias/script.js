const dystopias = [
    {
        title: "Totalitarian Dystopia",
        category: "government",
        description: "A society controlled by an all-powerful authoritarian government that monitors and controls every aspect of citizens' lives.",
        examples: "1984 by George Orwell, V for Vendetta, The Handmaid's Tale",
        details: `
            <h3>Key Characteristics:</h3>
            <ul>
                <li>Omnipresent surveillance state</li>
                <li>Strict control of information and propaganda</li>
                <li>Suppression of individual freedoms and thought</li>
                <li>Secret police and informants</li>
                <li>Cult of personality around leaders</li>
                <li>Punishment for dissent and non-conformity</li>
            </ul>
            <h3>Historical Context:</h3>
            <p>Inspired by 20th-century totalitarian regimes, this type explores the dangers of unchecked governmental power and the loss of individual liberty.</p>
        `
    },
    {
        title: "Corporate Dystopia",
        category: "government",
        description: "A world where mega-corporations have replaced governments and control society for profit, with citizens as consumers or commodities.",
        examples: "Neuromancer by William Gibson, Blade Runner, Jennifer Government, RoboCop",
        details: `
            <h3>Key Characteristics:</h3>
            <ul>
                <li>Corporate entities hold governmental power</li>
                <li>Citizens are valued only as consumers or workers</li>
                <li>Extreme wealth inequality</li>
                <li>Privatization of all public services</li>
                <li>Brand loyalty replacing national identity</li>
                <li>Legal systems serving corporate interests</li>
            </ul>
            <h3>Themes:</h3>
            <p>Explores unchecked capitalism, commodification of human life, and the erosion of democratic institutions in favor of corporate power.</p>
        `
    },
    {
        title: "Technological Dystopia",
        category: "technology",
        description: "A future where advanced technology controls, monitors, or has replaced human agency and authentic experience.",
        examples: "The Matrix, Black Mirror, Do Androids Dream of Electric Sheep?",
        details: `
            <h3>Key Characteristics:</h3>
            <ul>
                <li>Technology mediates all human experience</li>
                <li>Loss of privacy through digital surveillance</li>
                <li>Addiction to virtual realities or devices</li>
                <li>AI or algorithms making critical decisions</li>
                <li>Dehumanization through technological dependence</li>
                <li>Blurring lines between human and machine</li>
            </ul>
            <h3>Contemporary Relevance:</h3>
            <p>Increasingly relevant with concerns about social media, AI, surveillance capitalism, and digital privacy in modern society.</p>
        `
    },
    {
        title: "Post-Apocalyptic Dystopia",
        category: "environmental",
        description: "A world devastated by catastrophic events where survivors struggle in the ruins of civilization.",
        examples: "The Road by Cormac McCarthy, Mad Max, The Last of Us, Station Eleven",
        details: `
            <h3>Key Characteristics:</h3>
            <ul>
                <li>Collapse of civilization and infrastructure</li>
                <li>Scarce resources and survival struggles</li>
                <li>Lawlessness and tribal warfare</li>
                <li>Environmental devastation</li>
                <li>Loss of knowledge and technology</li>
                <li>Moral degradation and ethical challenges</li>
            </ul>
            <h3>Common Causes:</h3>
            <p>Nuclear war, pandemic, climate disaster, asteroid impact, zombie outbreak, or other catastrophic events that end modern civilization.</p>
        `
    },
    {
        title: "Environmental Dystopia",
        category: "environmental",
        description: "A future where environmental collapse has created uninhabitable conditions and resource scarcity.",
        examples: "The Water Knife, Snowpiercer, Interstellar, Wall-E",
        details: `
            <h3>Key Characteristics:</h3>
            <ul>
                <li>Climate catastrophe and extreme weather</li>
                <li>Resource depletion (water, food, clean air)</li>
                <li>Mass extinction and ecological collapse</li>
                <li>Environmental refugees and conflict</li>
                <li>Toxic or uninhabitable environments</li>
                <li>Stratified access to clean resources</li>
            </ul>
            <h3>Warning Signs:</h3>
            <p>Serves as cautionary tales about climate change, pollution, overconsumption, and environmental negligence.</p>
        `
    },
    {
        title: "Surveillance Dystopia",
        category: "technology",
        description: "A society where constant monitoring eliminates privacy and freedom, with technology tracking every movement and thought.",
        examples: "1984, The Circle by Dave Eggers, Person of Interest, Minority Report",
        details: `
            <h3>Key Characteristics:</h3>
            <ul>
                <li>Ubiquitous cameras and monitoring devices</li>
                <li>Data collection on all citizens</li>
                <li>Predictive policing and pre-crime</li>
                <li>Social credit systems</li>
                <li>Complete elimination of privacy</li>
                <li>Self-censorship due to constant observation</li>
            </ul>
            <h3>Modern Parallels:</h3>
            <p>Reflects real concerns about mass surveillance, data mining, facial recognition, and the security state in contemporary society.</p>
        `
    },
    {
        title: "Biological/Genetic Dystopia",
        category: "technology",
        description: "A world where genetic engineering, eugenics, or biological manipulation creates rigid hierarchies and ethical horrors.",
        examples: "Gattaca, Brave New World by Aldous Huxley, Never Let Me Go, Orphan Black",
        details: `
            <h3>Key Characteristics:</h3>
            <ul>
                <li>Genetic discrimination and designer babies</li>
                <li>Engineered social castes</li>
                <li>Human cloning and organ harvesting</li>
                <li>Loss of genetic diversity</li>
                <li>Biological determinism</li>
                <li>Eugenics programs</li>
            </ul>
            <h3>Ethical Questions:</h3>
            <p>Explores the dangers of genetic modification, bioethics, playing god, and creating biological underclasses.</p>
        `
    },
    {
        title: "Class-Based Dystopia",
        category: "social",
        description: "A stratified society with extreme inequality where social mobility is impossible and the poor are oppressed.",
        examples: "The Hunger Games, Elysium, Snowpiercer, Metropolis",
        details: `
            <h3>Key Characteristics:</h3>
            <ul>
                <li>Rigid class hierarchies</li>
                <li>Extreme wealth inequality</li>
                <li>Spatial segregation of classes</li>
                <li>Exploitation of lower classes</li>
                <li>No social mobility</li>
                <li>Entertainment as control mechanism</li>
            </ul>
            <h3>Social Commentary:</h3>
            <p>Critiques wealth inequality, class oppression, and systems that maintain power imbalances between rich and poor.</p>
        `
    },
    {
        title: "Patriarchal/Matriarchal Dystopia",
        category: "social",
        description: "A society where one gender dominates completely, suppressing and controlling the other.",
        examples: "The Handmaid's Tale by Margaret Atwood, The Power by Naomi Alderman, Vox",
        details: `
            <h3>Key Characteristics:</h3>
            <ul>
                <li>Extreme gender-based oppression</li>
                <li>Restricted rights for one gender</li>
                <li>Forced reproductive control</li>
                <li>Gender-based violence and subjugation</li>
                <li>Elimination of gender equality</li>
                <li>Religious or ideological justification</li>
            </ul>
            <h3>Purpose:</h3>
            <p>Examines gender politics, reproductive rights, and the dangers of extreme gender-based power structures.</p>
        `
    },
    {
        title: "Hedonistic Dystopia",
        category: "social",
        description: "A society focused on pleasure and entertainment where citizens are pacified and controlled through constant gratification.",
        examples: "Brave New World, Fahrenheit 451, Ready Player One",
        details: `
            <h3>Key Characteristics:</h3>
            <ul>
                <li>Constant entertainment and distraction</li>
                <li>Drug-induced happiness and compliance</li>
                <li>Suppression of deep thought and art</li>
                <li>Instant gratification culture</li>
                <li>Emotional and intellectual shallowness</li>
                <li>Control through pleasure, not pain</li>
            </ul>
            <h3>Philosophy:</h3>
            <p>Warns that tyranny through pleasure can be more effective than tyranny through fear, exploring the "amusing ourselves to death" concept.</p>
        `
    },
    {
        title: "Medical/Pharmaceutical Dystopia",
        category: "technology",
        description: "A world where medicine and drugs are used for social control, creating dependence and compliance.",
        examples: "Brave New World, Equilibrium, THX 1138",
        details: `
            <h3>Key Characteristics:</h3>
            <ul>
                <li>Mandatory medication for social control</li>
                <li>Suppression of emotions through drugs</li>
                <li>Medical experimentation on citizens</li>
                <li>Pharmaceutical industry control</li>
                <li>Criminalization of sobriety or natural emotions</li>
                <li>Dependency on medication for functioning</li>
            </ul>
            <h3>Concerns:</h3>
            <p>Explores pharmaceutical industry power, over-medication, and using medical technology for control rather than healing.</p>
        `
    },
    {
        title: "Military Dystopia",
        category: "government",
        description: "A militarized state where martial law prevails, violence is glorified, and society is organized around warfare.",
        examples: "Starship Troopers, The Forever War, Ender's Game",
        details: `
            <h3>Key Characteristics:</h3>
            <ul>
                <li>Perpetual state of war</li>
                <li>Militarized government and society</li>
                <li>Citizenship through military service</li>
                <li>Propaganda glorifying war</li>
                <li>Suppression of pacifism</li>
                <li>Military hierarchy in civilian life</li>
            </ul>
            <h3>Themes:</h3>
            <p>Critiques militarism, fascism, endless war, and the military-industrial complex.</p>
        `
    },
    {
        title: "Theocratic Dystopia",
        category: "government",
        description: "A society ruled by religious authority where religious law is absolute and enforced through violence.",
        examples: "The Handmaid's Tale, A Canticle for Leibowitz, The Parable series",
        details: `
            <h3>Key Characteristics:</h3>
            <ul>
                <li>Religious law as state law</li>
                <li>Punishment for heresy and blasphemy</li>
                <li>Suppression of science and reason</li>
                <li>Religious leaders as political leaders</li>
                <li>Strict moral codes enforced violently</li>
                <li>Persecution of non-believers</li>
            </ul>
            <h3>Historical Basis:</h3>
            <p>Draws from theocratic states throughout history and examines the dangers of mixing absolute religious authority with governmental power.</p>
        `
    },
    {
        title: "Psychological/Mind Control Dystopia",
        category: "technology",
        description: "A world where thoughts and memories are controlled, manipulated, or erased by those in power.",
        examples: "1984, Total Recall, Eternal Sunshine of the Spotless Mind, Inception",
        details: `
            <h3>Key Characteristics:</h3>
            <ul>
                <li>Memory manipulation and erasure</li>
                <li>Thought control and reprogramming</li>
                <li>Reality manipulation</li>
                <li>Psychological conditioning</li>
                <li>Loss of authentic self</li>
                <li>Uncertainty about what is real</li>
            </ul>
            <h3>Philosophical Questions:</h3>
            <p>Explores identity, reality, consciousness, and the nature of self when thoughts and memories can be altered.</p>
        `
    },
    {
        title: "Overpopulation Dystopia",
        category: "environmental",
        description: "A world where extreme overpopulation has led to resource scarcity, cramped living, and social collapse.",
        examples: "Soylent Green, Make Room! Make Room!, Inferno",
        details: `
            <h3>Key Characteristics:</h3>
            <ul>
                <li>Extreme population density</li>
                <li>Severe resource scarcity</li>
                <li>Mandatory birth control or euthanasia</li>
                <li>Food and water rationing</li>
                <li>Social breakdown due to crowding</li>
                <li>Diminished quality of life</li>
            </ul>
            <h3>Malthusian Concerns:</h3>
            <p>Based on fears about population growth outpacing resources, exploring ethical dilemmas around population control.</p>
        `
    },
    {
        title: "Cyberpunk Dystopia",
        category: "technology",
        description: "A high-tech, low-life future combining advanced technology with social breakdown, corporate control, and urban decay.",
        examples: "Neuromancer, Cyberpunk 2077, Ghost in the Shell, Altered Carbon",
        details: `
            <h3>Key Characteristics:</h3>
            <ul>
                <li>Advanced technology with social decay</li>
                <li>Cybernetic enhancement and transhumanism</li>
                <li>Corporate megastructures and slums</li>
                <li>Digital/virtual realities</li>
                <li>Hacker subcultures</li>
                <li>Neon-lit urban nightscapes</li>
            </ul>
            <h3>Cultural Impact:</h3>
            <p>Influential subgenre exploring the intersection of technology, capitalism, and counterculture in dystopian urban futures.</p>
        `
    },
    {
        title: "Isolationist Dystopia",
        category: "social",
        description: "A society that has cut itself off from the outside world, maintaining control through isolation and ignorance.",
        examples: "The Village, Anthem by Ayn Rand, The Giver",
        details: `
            <h3>Key Characteristics:</h3>
            <ul>
                <li>Complete isolation from outside world</li>
                <li>Ignorance of history and other societies</li>
                <li>Strict borders and barriers</li>
                <li>Control through limited knowledge</li>
                <li>Fear of the outside</li>
                <li>Static, unchanging society</li>
            </ul>
            <h3>Control Mechanism:</h3>
            <p>Shows how isolation and limiting information can be used to maintain control and prevent change.</p>
        `
    },
    {
        title: "Bureaucratic Dystopia",
        category: "government",
        description: "A world paralyzed by endless bureaucracy, regulations, and red tape where nothing functions efficiently.",
        examples: "Brazil by Terry Gilliam, Catch-22, The Trial by Franz Kafka",
        details: `
            <h3>Key Characteristics:</h3>
            <ul>
                <li>Overwhelming bureaucracy and paperwork</li>
                <li>Incompetent administrative systems</li>
                <li>Circular logic and contradictory rules</li>
                <li>Dehumanizing procedures</li>
                <li>Kafka-esque absurdity</li>
                <li>Individual powerlessness</li>
            </ul>
            <h3>Satire:</h3>
            <p>Often satirizes modern administrative states, showing how bureaucracy can become oppressive through incompetence and complexity.</p>
        `
    }
];

let currentFilter = 'all';

function createDystopiaCard(dystopia) {
    const card = document.createElement('div');
    card.className = 'dystopia-card';
    card.dataset.category = dystopia.category;

    card.innerHTML = `
        <span class="card-category">${dystopia.category}</span>
        <h3 class="card-title">${dystopia.title}</h3>
        <p class="card-description">${dystopia.description}</p>
        <p class="card-examples"><strong>Examples:</strong> ${dystopia.examples}</p>
    `;

    card.addEventListener('click', () => openModal(dystopia));

    return card;
}

function renderDystopias(dystopiasToRender = dystopias) {
    const grid = document.getElementById('dystopiaGrid');
    grid.innerHTML = '';

    dystopiasToRender.forEach(dystopia => {
        const card = createDystopiaCard(dystopia);
        grid.appendChild(card);
    });
}

function filterDystopias(category) {
    currentFilter = category;
    const cards = document.querySelectorAll('.dystopia-card');

    cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

function searchDystopias(searchTerm) {
    const cards = document.querySelectorAll('.dystopia-card');
    const term = searchTerm.toLowerCase();

    cards.forEach(card => {
        const title = card.querySelector('.card-title').textContent.toLowerCase();
        const description = card.querySelector('.card-description').textContent.toLowerCase();
        const examples = card.querySelector('.card-examples').textContent.toLowerCase();

        const matches = title.includes(term) || description.includes(term) || examples.includes(term);
        const categoryMatch = currentFilter === 'all' || card.dataset.category === currentFilter;

        if (matches && categoryMatch) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

function openModal(dystopia) {
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');

    modalTitle.textContent = dystopia.title;
    modalBody.innerHTML = `
        <p><strong>Description:</strong> ${dystopia.description}</p>
        <p><strong>Notable Examples:</strong> ${dystopia.examples}</p>
        ${dystopia.details}
    `;

    modal.style.display = 'block';
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.style.display = 'none';
}

document.addEventListener('DOMContentLoaded', () => {
    renderDystopias();

    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterDystopias(btn.dataset.filter);
        });
    });

    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        searchDystopias(e.target.value);
    });

    const closeBtn = document.querySelector('.close');
    closeBtn.addEventListener('click', closeModal);

    window.addEventListener('click', (e) => {
        const modal = document.getElementById('modal');
        if (e.target === modal) {
            closeModal();
        }
    });
});
