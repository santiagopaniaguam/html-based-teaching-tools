// Translations / Traducciones
const translations = {
    en: {
        title: "Learning Concepts",
        subtitle: "Pick a card to explore a learning concept",
        shuffleBtn: "Shuffle Deck",
        prevBtn: "← Previous",
        nextBtn: "Next →",
        tapToReveal: "Tap to reveal",
        todayConcept: "Today's learning concept",
        loading: "Loading...",
        example: "Example:",
        tip: "💡 Tip:"
    },
    es: {
        title: "Conceptos de Aprendizaje",
        subtitle: "Escoge una carta para explorar un concepto de aprendizaje",
        shuffleBtn: "Barajar Mazo",
        prevBtn: "← Anterior",
        nextBtn: "Siguiente →",
        tapToReveal: "Toca para revelar",
        todayConcept: "Concepto de aprendizaje de hoy",
        loading: "Cargando...",
        example: "Ejemplo:",
        tip: "💡 Consejo:"
    }
};

// Learning concepts database / Base de datos de conceptos de aprendizaje
const learningConcepts = {
    en: [
        {
            icon: "🧠",
            title: "Spaced Repetition",
            description: "Review information at increasing intervals to maximize long-term retention. Each time you successfully recall something, the interval before the next review increases.",
            example: "Review new vocabulary today, then in 1 day, 3 days, 1 week, 2 weeks, and 1 month.",
            tip: "Apps like Anki use this principle automatically. Focus on what you're about to forget."
        },
        {
            icon: "🎯",
            title: "Active Recall",
            description: "Test yourself actively instead of passively re-reading. Force your brain to retrieve information rather than simply recognizing it.",
            example: "Close your book and write down everything you remember, then check what you missed.",
            tip: "The harder it is to recall, the more you're strengthening that memory pathway."
        },
        {
            icon: "🔗",
            title: "Interleaving",
            description: "Mix different topics or problem types during study sessions rather than blocking them. This improves discrimination and transfer of knowledge.",
            example: "Instead of doing 20 algebra problems, alternate between algebra, geometry, and calculus.",
            tip: "It feels harder but leads to better long-term understanding and flexibility."
        },
        {
            icon: "📝",
            title: "Elaborative Interrogation",
            description: "Ask yourself 'why' and 'how' questions about the material. Connect new information to what you already know.",
            example: "Why does photosynthesis require sunlight? How does this relate to the energy needs of plants?",
            tip: "Create your own explanations as if teaching someone who knows nothing about the topic."
        },
        {
            icon: "🗺️",
            title: "Dual Coding",
            description: "Combine verbal and visual information to create multiple memory pathways. Words and images together are more memorable than either alone.",
            example: "Draw diagrams, mind maps, or sketches alongside your written notes.",
            tip: "Even simple stick figures and arrows can dramatically improve retention."
        },
        {
            icon: "🎪",
            title: "The Feynman Technique",
            description: "Explain concepts in simple terms as if teaching a child. Identify gaps in your understanding when you struggle to simplify.",
            example: "Try explaining quantum mechanics using only common words - where do you get stuck?",
            tip: "Named after physicist Richard Feynman, who believed true understanding means explaining simply."
        },
        {
            icon: "🔄",
            title: "Metacognition",
            description: "Think about your own thinking. Monitor what you know, what you don't know, and which strategies work best for you.",
            example: "After a study session, rate your confidence on each topic and identify why some were harder.",
            tip: "The better you understand how you learn, the more efficiently you can study."
        },
        {
            icon: "🌱",
            title: "Growth Mindset",
            description: "Believe that abilities can be developed through effort and learning. Embrace challenges as opportunities rather than threats.",
            example: "Replace 'I'm bad at math' with 'I haven't mastered this math concept yet.'",
            tip: "Research by Carol Dweck shows mindset dramatically affects achievement."
        },
        {
            icon: "🧩",
            title: "Chunking",
            description: "Group related pieces of information into meaningful units. Your working memory can hold about 7 chunks, but each chunk can contain multiple items.",
            example: "Remember phone number 5558675309 as three chunks: 555-867-5309",
            tip: "Expert chess players see entire board patterns as single chunks."
        },
        {
            icon: "🏗️",
            title: "Building Mental Models",
            description: "Create internal frameworks that represent how things work. Good models let you predict outcomes and understand relationships.",
            example: "Understanding electricity as water flowing through pipes helps predict circuit behavior.",
            tip: "The best learners constantly refine and connect their mental models."
        },
        {
            icon: "💤",
            title: "Sleep and Learning",
            description: "Sleep consolidates memories and makes connections between ideas. Both learning before sleep and getting quality sleep are crucial.",
            example: "Review key concepts right before bed to enhance overnight consolidation.",
            tip: "A 10-20 minute nap after learning can significantly boost retention."
        },
        {
            icon: "🎲",
            title: "Desirable Difficulties",
            description: "Learning that feels harder often leads to better retention. Challenges during practice strengthen memory more than easy success.",
            example: "Solving problems without looking at examples first creates stronger learning than copying worked solutions.",
            tip: "If studying feels too easy, you're probably not learning as much as you think."
        },
        {
            icon: "🔍",
            title: "Deliberate Practice",
            description: "Focus on specific weaknesses with immediate feedback. Random practice maintains skills, but targeted practice improves them.",
            example: "A pianist works specifically on difficult measures rather than playing through entire pieces.",
            tip: "True experts spend most practice time on their weakest areas, not their strengths."
        },
        {
            icon: "📚",
            title: "The Testing Effect",
            description: "Taking tests improves learning more than spending equivalent time restudying. Testing strengthens retrieval pathways.",
            example: "Use practice quizzes even when you're still learning, not just for final review.",
            tip: "Even getting answers wrong during practice tests helps you learn if you review the correct answers."
        },
        {
            icon: "🌊",
            title: "Distributed Practice",
            description: "Spread learning over multiple sessions rather than cramming. Same total time yields much better long-term retention.",
            example: "Study 30 minutes per day for 6 days instead of 3 hours in one day.",
            tip: "Cramming works for immediate tests but fails for lasting understanding."
        },
        {
            icon: "🎭",
            title: "Generation Effect",
            description: "Information is better remembered if you generate it yourself rather than passively receiving it.",
            example: "Create your own practice questions instead of only answering provided ones.",
            tip: "Even generating wrong answers and then correcting them strengthens memory."
        },
        {
            icon: "🎨",
            title: "The Method of Loci",
            description: "Associate information with physical locations in a familiar place. Walk through the location mentally to recall items.",
            example: "Place vocabulary words around your house - 'audacious' on the bold red couch.",
            tip: "Memory champions use this ancient technique to memorize thousands of items."
        },
        {
            icon: "⚡",
            title: "Cognitive Load Theory",
            description: "Working memory is limited. Reduce unnecessary complexity so cognitive resources focus on learning, not processing.",
            example: "Learn guitar chords before attempting complex songs - don't overload working memory.",
            tip: "Break complex skills into smaller sub-skills and master them sequentially."
        },
        {
            icon: "🔬",
            title: "Concrete Examples First",
            description: "Start with specific examples before abstract principles. Your brain finds patterns more easily from concrete to abstract.",
            example: "Learn what dogs, cats, and birds are before discussing the abstract concept of 'animals.'",
            tip: "Even in advanced topics, ground abstract ideas in real-world examples."
        },
        {
            icon: "🌟",
            title: "The Protégé Effect",
            description: "Teaching others is one of the most effective learning strategies. Preparing to teach and explaining concepts deepens understanding.",
            example: "Form study groups where you take turns teaching different topics to each other.",
            tip: "You don't need to teach an expert - explain concepts to friends, family, or even a rubber duck."
        }
    ],
    es: [
    {
        icon: "🧠",
        title: "Repetición Espaciada",
        description: "Repasa la información en intervalos cada vez mayores para maximizar la retención a largo plazo. Cada vez que recuerdas algo exitosamente, el intervalo antes del próximo repaso aumenta.",
        example: "Repasa vocabulario nuevo hoy, luego en 1 día, 3 días, 1 semana, 2 semanas y 1 mes.",
        tip: "Aplicaciones como Anki usan este principio automáticamente. Enfócate en lo que estás a punto de olvidar."
    },
    {
        icon: "🎯",
        title: "Evocación Activa",
        description: "Ponte a prueba activamente en lugar de solo releer pasivamente. Fuerza a tu cerebro a recuperar información en lugar de simplemente reconocerla.",
        example: "Cierra tu libro y escribe todo lo que recuerdas, luego verifica lo que te faltó.",
        tip: "Cuanto más difícil es recordar, más estás fortaleciendo esa vía de memoria."
    },
    {
        icon: "🔗",
        title: "Entrelazado",
        description: "Mezcla diferentes temas o tipos de problemas durante las sesiones de estudio en lugar de bloquearlos. Esto mejora la discriminación y transferencia del conocimiento.",
        example: "En lugar de hacer 20 problemas de álgebra, alterna entre álgebra, geometría y cálculo.",
        tip: "Se siente más difícil pero conduce a una mejor comprensión y flexibilidad a largo plazo."
    },
    {
        icon: "📝",
        title: "Interrogación Elaborativa",
        description: "Hazte preguntas de 'por qué' y 'cómo' sobre el material. Conecta la nueva información con lo que ya sabes.",
        example: "¿Por qué la fotosíntesis requiere luz solar? ¿Cómo se relaciona esto con las necesidades energéticas de las plantas?",
        tip: "Crea tus propias explicaciones como si enseñaras a alguien que no sabe nada del tema."
    },
    {
        icon: "🗺️",
        title: "Codificación Dual",
        description: "Combina información verbal y visual para crear múltiples vías de memoria. Las palabras e imágenes juntas son más memorables que cualquiera por separado.",
        example: "Dibuja diagramas, mapas mentales o esquemas junto con tus notas escritas.",
        tip: "Incluso simples figuras de palo y flechas pueden mejorar dramáticamente la retención."
    },
    {
        icon: "🎪",
        title: "La Técnica de Feynman",
        description: "Explica conceptos en términos simples como si enseñaras a un niño. Identifica lagunas en tu comprensión cuando te cuesta simplificar.",
        example: "Intenta explicar la mecánica cuántica usando solo palabras comunes - ¿dónde te atascas?",
        tip: "Nombrada por el físico Richard Feynman, quien creía que la verdadera comprensión significa explicar simplemente."
    },
    {
        icon: "🔄",
        title: "Metacognición",
        description: "Piensa sobre tu propio pensamiento. Monitorea qué sabes, qué no sabes y qué estrategias funcionan mejor para ti.",
        example: "Después de una sesión de estudio, califica tu confianza en cada tema e identifica por qué algunos fueron más difíciles.",
        tip: "Cuanto mejor entiendas cómo aprendes, más eficientemente podrás estudiar."
    },
    {
        icon: "🌱",
        title: "Mentalidad de Crecimiento",
        description: "Cree que las habilidades pueden desarrollarse a través del esfuerzo y el aprendizaje. Acepta los desafíos como oportunidades en lugar de amenazas.",
        example: "Reemplaza 'soy malo en matemáticas' con 'aún no he dominado este concepto matemático'.",
        tip: "La investigación de Carol Dweck muestra que la mentalidad afecta dramáticamente el logro."
    },
    {
        icon: "🧩",
        title: "Fragmentación",
        description: "Agrupa piezas relacionadas de información en unidades significativas. Tu memoria de trabajo puede contener unos 7 fragmentos, pero cada fragmento puede contener múltiples elementos.",
        example: "Recuerda el número de teléfono 5558675309 como tres fragmentos: 555-867-5309",
        tip: "Los jugadores expertos de ajedrez ven patrones enteros del tablero como fragmentos únicos."
    },
    {
        icon: "🏗️",
        title: "Construcción de Modelos Mentales",
        description: "Crea marcos internos que representen cómo funcionan las cosas. Los buenos modelos te permiten predecir resultados y entender relaciones.",
        example: "Entender la electricidad como agua que fluye por tuberías ayuda a predecir el comportamiento de circuitos.",
        tip: "Los mejores aprendices refinan y conectan constantemente sus modelos mentales."
    },
    {
        icon: "💤",
        title: "Sueño y Aprendizaje",
        description: "El sueño consolida recuerdos y hace conexiones entre ideas. Tanto aprender antes de dormir como obtener un sueño de calidad son cruciales.",
        example: "Repasa conceptos clave justo antes de acostarte para mejorar la consolidación nocturna.",
        tip: "Una siesta de 10-20 minutos después de aprender puede mejorar significativamente la retención."
    },
    {
        icon: "🎲",
        title: "Dificultades Deseables",
        description: "El aprendizaje que se siente más difícil a menudo conduce a una mejor retención. Los desafíos durante la práctica fortalecen la memoria más que el éxito fácil.",
        example: "Resolver problemas sin mirar ejemplos primero crea un aprendizaje más fuerte que copiar soluciones trabajadas.",
        tip: "Si estudiar se siente demasiado fácil, probablemente no estés aprendiendo tanto como crees."
    },
    {
        icon: "🔍",
        title: "Práctica Deliberada",
        description: "Enfócate en debilidades específicas con retroalimentación inmediata. La práctica aleatoria mantiene habilidades, pero la práctica dirigida las mejora.",
        example: "Un pianista trabaja específicamente en medidas difíciles en lugar de tocar piezas completas.",
        tip: "Los verdaderos expertos pasan la mayor parte del tiempo de práctica en sus áreas más débiles, no en sus fortalezas."
    },
    {
        icon: "📚",
        title: "El Efecto de Prueba",
        description: "Hacer pruebas mejora el aprendizaje más que pasar el tiempo equivalente reestudiando. Las pruebas fortalecen las vías de recuperación.",
        example: "Usa cuestionarios de práctica incluso cuando aún estés aprendiendo, no solo para el repaso final.",
        tip: "Incluso obtener respuestas incorrectas en las pruebas de práctica te ayuda a aprender si revisas las respuestas correctas."
    },
    {
        icon: "🌊",
        title: "Práctica Distribuida",
        description: "Distribuye el aprendizaje en múltiples sesiones en lugar de estudiar todo de una vez. El mismo tiempo total produce una retención a largo plazo mucho mejor.",
        example: "Estudia 30 minutos al día durante 6 días en lugar de 3 horas en un día.",
        tip: "Estudiar todo de una vez funciona para exámenes inmediatos pero falla para la comprensión duradera."
    },
    {
        icon: "🎭",
        title: "Efecto de Generación",
        description: "La información se recuerda mejor si la generas tú mismo en lugar de recibirla pasivamente.",
        example: "Crea tus propias preguntas de práctica en lugar de solo responder las proporcionadas.",
        tip: "Incluso generar respuestas incorrectas y luego corregirlas fortalece la memoria."
    },
    {
        icon: "🎨",
        title: "El Método de Loci",
        description: "Asocia información con ubicaciones físicas en un lugar familiar. Recorre la ubicación mentalmente para recordar elementos.",
        example: "Coloca palabras de vocabulario alrededor de tu casa - 'audaz' en el sofá rojo llamativo.",
        tip: "Los campeones de memoria usan esta técnica antigua para memorizar miles de elementos."
    },
    {
        icon: "⚡",
        title: "Teoría de la Carga Cognitiva",
        description: "La memoria de trabajo es limitada. Reduce la complejidad innecesaria para que los recursos cognitivos se enfoquen en aprender, no en procesar.",
        example: "Aprende acordes de guitarra antes de intentar canciones complejas - no sobrecargues la memoria de trabajo.",
        tip: "Divide habilidades complejas en sub-habilidades más pequeñas y domínalas secuencialmente."
    },
    {
        icon: "🔬",
        title: "Ejemplos Concretos Primero",
        description: "Comienza con ejemplos específicos antes de los principios abstractos. Tu cerebro encuentra patrones más fácilmente de lo concreto a lo abstracto.",
        example: "Aprende qué son los perros, gatos y pájaros antes de discutir el concepto abstracto de 'animales'.",
        tip: "Incluso en temas avanzados, fundamenta las ideas abstractas en ejemplos del mundo real."
    },
    {
        icon: "🌟",
        title: "El Efecto Protégé",
        description: "Enseñar a otros es una de las estrategias de aprendizaje más efectivas. Prepararse para enseñar y explicar conceptos profundiza la comprensión.",
        example: "Forma grupos de estudio donde se turnen enseñando diferentes temas entre sí.",
        tip: "No necesitas enseñar a un experto - explica conceptos a amigos, familia o incluso a un patito de goma."
    }
]
};

// State management
let currentIndex = 0;
let cardOrder = [];
let currentLanguage = 'es';

// Initialize
function init() {
    loadLanguagePreference();
    cardOrder = Array.from({length: learningConcepts[currentLanguage].length}, (_, i) => i);
    shuffleDeck();
    updateCard();
    createProgressDots();
    loadThemePreference();
    updateLanguageUI();

    // Event listeners
    document.getElementById('card').addEventListener('click', toggleCard);
    document.getElementById('prevBtn').addEventListener('click', previousCard);
    document.getElementById('nextBtn').addEventListener('click', nextCard);
    document.getElementById('shuffleBtn').addEventListener('click', shuffleDeck);
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    document.getElementById('langToggle').addEventListener('click', toggleLanguage);
}

// Toggle card flip
function toggleCard() {
    const card = document.getElementById('card');
    card.classList.toggle('flipped');
}

// Update card content
function updateCard() {
    const concepts = learningConcepts[currentLanguage];
    const concept = concepts[cardOrder[currentIndex]];
    const card = document.getElementById('card');
    const t = translations[currentLanguage];

    // Reset flip
    card.classList.remove('flipped');

    // Update content
    document.getElementById('conceptIcon').textContent = concept.icon;
    document.getElementById('conceptTitle').textContent = concept.title;
    document.getElementById('conceptDescription').textContent = concept.description;
    document.getElementById('conceptExample').innerHTML = `<strong>${t.example}</strong> ${concept.example}`;
    document.getElementById('conceptTip').innerHTML = `<strong>${t.tip}</strong> ${concept.tip}`;

    // Update counter
    document.getElementById('current-card').textContent = currentIndex + 1;
    document.getElementById('total-cards').textContent = concepts.length;

    // Update progress dots
    updateProgressDots();
}

// Navigation
function nextCard() {
    const concepts = learningConcepts[currentLanguage];
    currentIndex = (currentIndex + 1) % concepts.length;
    updateCard();
}

function previousCard() {
    const concepts = learningConcepts[currentLanguage];
    currentIndex = (currentIndex - 1 + concepts.length) % concepts.length;
    updateCard();
}

// Shuffle deck
function shuffleDeck() {
    // Fisher-Yates shuffle
    for (let i = cardOrder.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cardOrder[i], cardOrder[j]] = [cardOrder[j], cardOrder[i]];
    }
    currentIndex = 0;
    updateCard();
}

// Progress dots
function createProgressDots() {
    const concepts = learningConcepts[currentLanguage];
    const container = document.getElementById('progressDots');
    container.innerHTML = '';

    for (let i = 0; i < concepts.length; i++) {
        const dot = document.createElement('div');
        dot.className = 'progress-dot';
        dot.addEventListener('click', () => {
            currentIndex = i;
            updateCard();
        });
        container.appendChild(dot);
    }
}

function updateProgressDots() {
    const dots = document.querySelectorAll('.progress-dot');
    dots.forEach((dot, index) => {
        if (index === currentIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// Language management
function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'es' : 'en';
    localStorage.setItem('language', currentLanguage);

    // Reset card order for new language
    cardOrder = Array.from({length: learningConcepts[currentLanguage].length}, (_, i) => i);
    currentIndex = 0;

    updateLanguageUI();
    updateCard();
    createProgressDots();
}

function loadLanguagePreference() {
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'es')) {
        currentLanguage = savedLanguage;
    }
}

function updateLanguageUI() {
    const t = translations[currentLanguage];

    // Update all UI text elements
    document.querySelector('header h1').textContent = t.title;
    document.querySelector('.subtitle').textContent = t.subtitle;
    document.getElementById('shuffleBtn').textContent = t.shuffleBtn;
    document.getElementById('prevBtn').innerHTML = t.prevBtn;
    document.getElementById('nextBtn').innerHTML = t.nextBtn;
    document.querySelector('.card-title').textContent = t.tapToReveal;
    document.querySelector('.card-hint').textContent = t.todayConcept;
    document.getElementById('conceptTitle').textContent = t.loading;

    // Update language toggle button text
    document.getElementById('langToggle').textContent = currentLanguage === 'en' ? 'ES' : 'EN';

    // Update HTML lang attribute
    document.documentElement.lang = currentLanguage;

    // Update page title
    document.title = currentLanguage === 'en' ?
        'Learning Concepts - Daily Card' :
        'Conceptos de Aprendizaje - Carta Diaria';
}

// Theme management
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
}

function loadThemePreference() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.body.classList.add('dark-mode');
    }
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
        nextCard();
    } else if (e.key === 'ArrowLeft') {
        previousCard();
    } else if (e.key === ' ') {
        e.preventDefault();
        toggleCard();
    }
});

// Start the app
init();
