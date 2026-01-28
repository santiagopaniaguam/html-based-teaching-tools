// Comprehensive database of esoteric practices
const practices = [
    {
        id: 1,
        title: "Tarot Reading",
        category: "divination",
        icon: "🎴",
        shortDesc: "Ancient divination system using symbolic cards to gain insight into past, present, and future.",
        fullDesc: "Tarot is a profound divination tool consisting of 78 cards divided into Major and Minor Arcana. It has been used for centuries to access the subconscious mind and receive guidance.",
        history: "The Tarot originated in 15th century Europe, initially as playing cards. By the 18th century, it became associated with mysticism and the occult. The Rider-Waite deck, created in 1909, became the most influential standard.",
        practices: [
            "Learn the meaning of each card in the Major Arcana (22 cards)",
            "Study the four suits of the Minor Arcana: Cups, Wands, Swords, and Pentacles",
            "Practice daily one-card pulls for guidance",
            "Learn traditional spreads like the Celtic Cross",
            "Develop intuitive interpretation skills",
            "Meditate with individual cards to deepen understanding"
        ],
        benefits: "Enhances intuition, provides clarity in decision-making, facilitates self-reflection, and offers spiritual guidance."
    },
    {
        id: 2,
        title: "Astrology",
        category: "divination",
        icon: "⭐",
        shortDesc: "Study of celestial bodies and their influence on human affairs and natural phenomena.",
        fullDesc: "Astrology is the ancient practice of interpreting the positions and movements of celestial bodies to understand personality traits, predict events, and gain cosmic insight.",
        history: "Astrology dates back to at least the 2nd millennium BCE in Babylonia. It spread to Greece, Rome, and eventually throughout the world, developing various traditions including Western, Vedic, and Chinese astrology.",
        practices: [
            "Learn your Sun, Moon, and Rising signs",
            "Study the 12 zodiac signs and their characteristics",
            "Understand the 12 houses and their meanings",
            "Learn about planetary aspects and their influences",
            "Track lunar phases and their effects",
            "Create and interpret natal charts",
            "Follow planetary transits and retrogrades"
        ],
        benefits: "Self-awareness, understanding life patterns, timing decisions, compatibility insights, and spiritual growth."
    },
    {
        id: 3,
        title: "Meditation",
        category: "meditation",
        icon: "🧘",
        shortDesc: "Ancient practice of training the mind to achieve heightened awareness and inner peace.",
        fullDesc: "Meditation is a contemplative practice that involves focusing the mind to achieve mental clarity, emotional calm, and heightened awareness. It is central to many spiritual traditions.",
        history: "Meditation practices date back over 5,000 years, with roots in ancient Indian traditions. Buddhism, Hinduism, and Taoism all developed sophisticated meditation techniques that have spread worldwide.",
        practices: [
            "Mindfulness meditation: Focus on present moment awareness",
            "Breath meditation: Concentrate on the natural rhythm of breathing",
            "Mantra meditation: Repeat sacred words or sounds",
            "Visualization: Create mental images for healing or manifestation",
            "Body scan: Progressive awareness of physical sensations",
            "Loving-kindness meditation: Cultivate compassion for self and others",
            "Transcendental meditation: Use specific mantras to transcend thought"
        ],
        benefits: "Reduces stress and anxiety, improves focus, enhances emotional health, increases self-awareness, and promotes spiritual growth."
    },
    {
        id: 4,
        title: "Alchemy",
        category: "alchemy",
        icon: "⚗️",
        shortDesc: "Ancient philosophical and proto-scientific tradition aimed at spiritual and material transformation.",
        fullDesc: "Alchemy combines elements of chemistry, philosophy, and spirituality, seeking to transform base metals into gold while simultaneously achieving spiritual enlightenment.",
        history: "Alchemy emerged in Greco-Roman Egypt around the 1st-3rd centuries CE, blending Greek philosophy with Egyptian metallurgy. It later flourished in Islamic civilization and medieval Europe.",
        practices: [
            "Study the four classical elements: Earth, Water, Air, and Fire",
            "Learn the three essential substances: Salt, Sulfur, and Mercury",
            "Understand the principle of 'As above, so below'",
            "Practice the seven stages of alchemical transformation",
            "Study symbolic imagery in alchemical texts",
            "Engage in inner alchemy for personal transformation",
            "Create tinctures and elixirs for healing"
        ],
        benefits: "Personal transformation, spiritual enlightenment, understanding of natural cycles, and holistic healing practices."
    },
    {
        id: 5,
        title: "Kabbalah",
        category: "mysticism",
        icon: "🕎",
        shortDesc: "Jewish mystical tradition exploring the nature of divinity and the structure of the universe.",
        fullDesc: "Kabbalah is an esoteric method of interpreting scripture and understanding the divine. It uses the Tree of Life diagram to map the process of creation and spiritual ascent.",
        history: "Kabbalah emerged in 12th-13th century Provence and Spain, though its adherents trace it back to ancient times. The Zohar, written in the 13th century, became its foundational text.",
        practices: [
            "Study the Tree of Life and its 10 Sephiroth",
            "Learn the 22 paths connecting the Sephiroth",
            "Meditate on Hebrew letters and their mystical meanings",
            "Practice Gematria (numerical value of words)",
            "Contemplate the Four Worlds of creation",
            "Study sacred texts like the Zohar and Sefer Yetzirah",
            "Engage in prayer and meditation for divine union"
        ],
        benefits: "Deep spiritual understanding, connection to divine wisdom, personal transformation, and insight into cosmic structures."
    },
    {
        id: 6,
        title: "I Ching",
        category: "divination",
        icon: "☯️",
        shortDesc: "Ancient Chinese divination text and philosophical framework based on 64 hexagrams.",
        fullDesc: "The I Ching (Book of Changes) is one of the oldest Chinese classical texts, using a system of 64 hexagrams to provide wisdom and guidance through divination.",
        history: "The I Ching dates back over 3,000 years to the Western Zhou period. It has been used for divination, philosophy, and understanding the principles of change and transformation.",
        practices: [
            "Learn to cast hexagrams using coins or yarrow stalks",
            "Study the meanings of the 64 hexagrams",
            "Understand the concept of yin and yang",
            "Contemplate changing lines and their significance",
            "Apply I Ching wisdom to daily decisions",
            "Meditate on the hexagrams for deeper insight",
            "Study commentaries and interpretations"
        ],
        benefits: "Guidance in uncertain times, understanding of change and cycles, philosophical wisdom, and enhanced decision-making."
    },
    {
        id: 7,
        title: "Hermeticism",
        category: "mysticism",
        icon: "☿",
        shortDesc: "Philosophical and religious tradition based on writings attributed to Hermes Trismegistus.",
        fullDesc: "Hermeticism encompasses philosophical, religious, and esoteric traditions based on the Hermetic Corpus, focusing on spiritual ascent and gnosis.",
        history: "Hermetic texts emerged in Greco-Roman Egypt (2nd-3rd centuries CE), attributed to the mythical Hermes Trismegistus. They influenced Renaissance thought and Western esotericism.",
        practices: [
            "Study the Seven Hermetic Principles",
            "Contemplate the Kybalion teachings",
            "Practice the principle of Mentalism: All is Mind",
            "Understand Correspondence: As above, so below",
            "Apply the law of Vibration in daily life",
            "Work with the principle of Polarity",
            "Master Rhythm and cycles in nature",
            "Study Cause and Effect relationships",
            "Balance Gender (masculine/feminine energies)"
        ],
        benefits: "Universal understanding, mastery of natural laws, spiritual transformation, and practical wisdom for living."
    },
    {
        id: 8,
        title: "Runes",
        category: "divination",
        icon: "ᚱ",
        shortDesc: "Ancient Germanic alphabet used for writing, magic, and divination.",
        fullDesc: "Runes are ancient symbols used by Germanic and Nordic peoples for writing, magic, and divination. The Elder Futhark consists of 24 runes, each with symbolic meaning.",
        history: "Runes were used from approximately 150-800 CE by Germanic peoples. They served both practical and mystical purposes, appearing in inscriptions and magical contexts.",
        practices: [
            "Learn the 24 runes of the Elder Futhark",
            "Study the meaning and symbolism of each rune",
            "Practice rune casting for divination",
            "Create your own set of runes",
            "Meditate on individual runes for guidance",
            "Use runes for protection and blessing",
            "Study runic poems and lore"
        ],
        benefits: "Ancestral connection, divination guidance, personal empowerment, and understanding of Norse wisdom."
    },
    {
        id: 9,
        title: "Crystal Healing",
        category: "alchemy",
        icon: "💎",
        shortDesc: "Using crystals and gemstones for healing, energy work, and spiritual practices.",
        fullDesc: "Crystal healing is based on the belief that crystals and gemstones have energetic properties that can promote healing, balance energy fields, and support spiritual growth.",
        history: "Crystal healing has ancient roots in Egyptian, Chinese, and Indian traditions. Different cultures have used stones for protection, healing, and spiritual purposes for millennia.",
        practices: [
            "Learn properties of common healing crystals",
            "Cleanse and charge your crystals regularly",
            "Place crystals on chakra points for energy work",
            "Create crystal grids for manifestation",
            "Carry crystals for specific intentions",
            "Meditate with crystals to amplify energy",
            "Use crystal elixirs (indirect method only for safety)",
            "Study crystal formations and their meanings"
        ],
        benefits: "Energy balancing, emotional healing, spiritual connection, and enhanced meditation practices."
    },
    {
        id: 10,
        title: "Chakra Work",
        category: "meditation",
        icon: "🌈",
        shortDesc: "Working with the seven energy centers in the body for healing and spiritual development.",
        fullDesc: "Chakras are energy centers aligned along the spine, from the base to the crown. Balancing these centers promotes physical health, emotional well-being, and spiritual growth.",
        history: "The chakra system originates in ancient Indian spiritual traditions, first mentioned in the Vedas (1500-500 BCE) and elaborated in yogic texts.",
        practices: [
            "Learn the seven main chakras and their locations",
            "Practice chakra meditation and visualization",
            "Use specific colors associated with each chakra",
            "Apply sound healing with chakra frequencies",
            "Practice yoga poses that activate specific chakras",
            "Use affirmations for each energy center",
            "Balance chakras with crystals and aromatherapy"
        ],
        benefits: "Energetic balance, emotional healing, physical wellness, spiritual awakening, and enhanced vitality."
    },
    {
        id: 11,
        title: "Shamanism",
        category: "mysticism",
        icon: "🪶",
        shortDesc: "Ancient practice of communicating with the spirit world for healing and guidance.",
        fullDesc: "Shamanism is one of humanity's oldest spiritual practices, involving journeying to other realms of consciousness to gain wisdom, healing, and power from spirit helpers.",
        history: "Shamanic practices date back at least 30,000 years and appear in indigenous cultures worldwide. Core shamanism identifies universal elements across different traditions.",
        practices: [
            "Learn shamanic journeying techniques",
            "Meet and work with spirit animals and guides",
            "Practice drumming for altered states of consciousness",
            "Perform soul retrieval and extraction work",
            "Honor the four directions and elements",
            "Create sacred space and altars",
            "Work with plant spirits and nature",
            "Practice energy healing techniques"
        ],
        benefits: "Spiritual guidance, deep healing, connection to nature, accessing ancient wisdom, and personal empowerment."
    },
    {
        id: 12,
        title: "Numerology",
        category: "divination",
        icon: "🔢",
        shortDesc: "Divination system based on the mystical significance of numbers and their influence.",
        fullDesc: "Numerology is the study of numbers and their symbolic meanings. It analyzes names and birth dates to reveal personality traits, life path, and destiny.",
        history: "Numerology has roots in ancient Babylonian, Egyptian, and Greek traditions. Pythagoras (6th century BCE) is often credited with developing the Western numerological system.",
        practices: [
            "Calculate your Life Path Number from birth date",
            "Determine your Expression Number from your name",
            "Find your Soul Urge and Personality Numbers",
            "Study the meanings of numbers 1-9 and master numbers",
            "Analyze important dates using numerology",
            "Understand personal year cycles",
            "Use numerology for name analysis and compatibility"
        ],
        benefits: "Self-understanding, timing of events, relationship compatibility, and insight into life purpose."
    },
    {
        id: 13,
        title: "Qigong",
        category: "meditation",
        icon: "🐉",
        shortDesc: "Chinese practice combining movement, meditation, and breath work to cultivate life energy.",
        fullDesc: "Qigong is a holistic system of coordinated body posture, movement, breathing, and meditation used for health, spirituality, and martial arts training.",
        history: "Qigong practices have been part of Chinese culture for over 4,000 years, with roots in Daoist, Buddhist, and Confucian traditions.",
        practices: [
            "Practice basic standing meditation postures",
            "Learn fundamental Qigong movements",
            "Coordinate breath with movement",
            "Cultivate and circulate Qi (life energy)",
            "Practice the Microcosmic Orbit meditation",
            "Learn the Eight Brocades (Ba Duan Jin)",
            "Study Five Animals play",
            "Develop sensitivity to energy flow"
        ],
        benefits: "Improved health, stress reduction, increased vitality, enhanced mental clarity, and spiritual development."
    },
    {
        id: 14,
        title: "Sacred Geometry",
        category: "mysticism",
        icon: "🔯",
        shortDesc: "Study of geometric patterns and shapes that appear throughout nature and the cosmos.",
        fullDesc: "Sacred Geometry is the study of geometric forms and their metaphysical properties. These patterns are believed to be the fundamental building blocks of the universe.",
        history: "Sacred geometry has been used across ancient civilizations including Egypt, Greece, India, and China. It appears in religious architecture, art, and spiritual symbolism.",
        practices: [
            "Study the Flower of Life pattern",
            "Meditate on the Seed of Life",
            "Understand Metatron's Cube and the Platonic Solids",
            "Work with the Golden Ratio and Fibonacci sequence",
            "Create mandalas and sacred art",
            "Study the Sri Yantra",
            "Apply sacred geometry in meditation and visualization",
            "Observe geometric patterns in nature"
        ],
        benefits: "Understanding universal patterns, enhanced meditation, creative inspiration, and connection to cosmic order."
    },
    {
        id: 15,
        title: "Astral Projection",
        category: "mysticism",
        icon: "🌙",
        shortDesc: "Practice of consciously leaving the physical body to explore non-physical realms.",
        fullDesc: "Astral projection is an out-of-body experience where consciousness separates from the physical body to travel in the astral plane.",
        history: "References to astral projection appear in ancient Egyptian, Greek, and Indian texts. Modern Western interest surged in the 19th and 20th centuries.",
        practices: [
            "Practice deep relaxation techniques",
            "Learn the vibrational state method",
            "Use the rope technique for separation",
            "Keep a dream journal to enhance awareness",
            "Practice lucid dreaming as a gateway",
            "Set clear intentions before attempting projection",
            "Protect your energy before and after",
            "Record and analyze your experiences"
        ],
        benefits: "Expanded consciousness, spiritual exploration, overcoming fear of death, and accessing non-physical information."
    },
    {
        id: 16,
        title: "Dowsing",
        category: "divination",
        icon: "🔮",
        shortDesc: "Using tools like pendulums or rods to locate water, energy, or receive answers.",
        fullDesc: "Dowsing is a divination practice using tools such as pendulums, rods, or Y-shaped branches to locate underground water, minerals, energy lines, or to answer questions.",
        history: "Dowsing has been practiced for thousands of years across many cultures. Medieval Europeans used it extensively for finding water and mineral deposits.",
        practices: [
            "Learn to use a pendulum for divination",
            "Practice with dowsing rods",
            "Establish your yes/no signals",
            "Dowse for water and energy lines",
            "Create dowsing charts for detailed questions",
            "Practice map dowsing",
            "Clear your mind and set intentions",
            "Develop your dowsing sensitivity"
        ],
        benefits: "Accessing intuition, finding resources, energy work, and receiving guidance on questions."
    },
    {
        id: 17,
        title: "Dream Work",
        category: "divination",
        icon: "💭",
        shortDesc: "Interpreting and working with dreams for insight, healing, and spiritual growth.",
        fullDesc: "Dream work involves recording, analyzing, and working with dreams to access the subconscious mind, receive guidance, and promote psychological and spiritual growth.",
        history: "Dream interpretation has been practiced since ancient times in Egypt, Greece, China, and indigenous cultures worldwide. Freud and Jung developed modern psychological approaches.",
        practices: [
            "Keep a detailed dream journal",
            "Practice dream recall techniques",
            "Learn common dream symbols and archetypes",
            "Engage in active imagination with dream content",
            "Practice lucid dreaming",
            "Use dreams for problem-solving",
            "Incubate dreams with specific questions",
            "Share dreams in dream circles"
        ],
        benefits: "Self-understanding, problem-solving, creative inspiration, spiritual messages, and psychological healing."
    },
    {
        id: 18,
        title: "Sigil Magic",
        category: "alchemy",
        icon: "✨",
        shortDesc: "Creating and charging symbolic designs to manifest intentions and desires.",
        fullDesc: "Sigil magic involves creating personalized symbols that represent specific intentions, then charging them with energy to manifest desired outcomes.",
        history: "While symbols have been used magically for millennia, modern sigil magic was popularized by Austin Osman Spare in the early 20th century.",
        practices: [
            "Write a clear, positive intention statement",
            "Remove vowels and duplicate letters",
            "Combine remaining letters into a unique symbol",
            "Refine the sigil artistically",
            "Charge the sigil through meditation, visualization, or ritual",
            "Release attachment to the outcome",
            "Destroy or forget the sigil after charging",
            "Create sigils for protection, manifestation, and healing"
        ],
        benefits: "Manifestation of goals, personal empowerment, creative expression, and focused intention-setting."
    }
];

// DOM Elements
const practicesGrid = document.getElementById('practicesGrid');
const searchInput = document.getElementById('searchInput');
const navButtons = document.querySelectorAll('.nav-btn');
const modal = document.getElementById('practiceModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close-btn');

// Current filter
let currentCategory = 'all';
let searchTerm = '';

// Initialize the app
function init() {
    renderPractices();
    setupEventListeners();
}

// Render practice cards
function renderPractices() {
    const filteredPractices = practices.filter(practice => {
        const matchesCategory = currentCategory === 'all' || practice.category === currentCategory;
        const matchesSearch = practice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            practice.shortDesc.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    practicesGrid.innerHTML = filteredPractices.map(practice => `
        <div class="practice-card" data-id="${practice.id}">
            <span class="practice-icon">${practice.icon}</span>
            <h3 class="practice-title">${practice.title}</h3>
            <span class="practice-category">${practice.category}</span>
            <p class="practice-description">${practice.shortDesc}</p>
        </div>
    `).join('');

    // Add click listeners to cards
    document.querySelectorAll('.practice-card').forEach(card => {
        card.addEventListener('click', () => {
            const practiceId = parseInt(card.dataset.id);
            showPracticeDetails(practiceId);
        });
    });
}

// Show practice details in modal
function showPracticeDetails(id) {
    const practice = practices.find(p => p.id === id);
    if (!practice) return;

    modalBody.innerHTML = `
        <span class="modal-icon">${practice.icon}</span>
        <h2 class="modal-title">${practice.title}</h2>

        <div class="modal-section">
            <h3>Overview</h3>
            <p>${practice.fullDesc}</p>
        </div>

        <div class="modal-section">
            <h3>Historical Background</h3>
            <p>${practice.history}</p>
        </div>

        <div class="modal-section">
            <h3>How to Practice</h3>
            <ul>
                ${practice.practices.map(p => `<li>${p}</li>`).join('')}
            </ul>
        </div>

        <div class="modal-section">
            <h3>Benefits</h3>
            <p>${practice.benefits}</p>
        </div>
    `;

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Setup event listeners
function setupEventListeners() {
    // Navigation buttons
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderPractices();
        });
    });

    // Search input
    searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value;
        renderPractices();
    });

    // Modal close button
    closeBtn.addEventListener('click', closeModal);

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
}

// Close modal
function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
