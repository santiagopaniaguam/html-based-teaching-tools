// Skill information database
const skillData = {
    // Foundation
    "Foundation": {
        title: "Prenatal and Nutritional Conditions",
        description: "The foundation of all learning begins before birth and continues with proper nutrition.",
        causes: [
            "Prenatal care and maternal health during pregnancy",
            "Adequate nutrition during pregnancy and early childhood",
            "Environmental factors affecting fetal development",
            "Genetic factors and hereditary conditions",
            "Access to proper healthcare and nutritional resources"
        ]
    },

    // Neuro Reflexes
    "Tactile": {
        title: "Tactile Reflexes",
        description: "The ability to process touch and tactile sensations.",
        causes: [
            "Underdeveloped sensory processing",
            "Inadequate tactile stimulation in infancy",
            "Neurological developmental delays",
            "Sensory processing disorders"
        ]
    },
    "Muscle Tone": {
        title: "Muscle Tone",
        description: "The continuous and passive partial contraction of muscles.",
        causes: [
            "Neurological conditions affecting muscle control",
            "Lack of physical activity or movement",
            "Developmental delays",
            "Nutritional deficiencies"
        ]
    },
    "Motor": {
        title: "Motor Reflexes",
        description: "Automatic motor responses to stimuli.",
        causes: [
            "Incomplete primitive reflex integration",
            "Neurological development issues",
            "Limited movement opportunities in early development"
        ]
    },
    "Survival Reflexes": {
        title: "Survival Reflexes",
        description: "Basic reflexes essential for survival like sucking and swallowing.",
        causes: [
            "Neurological impairments",
            "Premature birth",
            "Birth complications",
            "Developmental disorders"
        ]
    },
    "Reflex Control": {
        title: "Reflex Control",
        description: "The ability to control and integrate primitive reflexes.",
        causes: [
            "Retained primitive reflexes",
            "Neurological developmental delays",
            "Inadequate sensory-motor experiences"
        ]
    },
    "Behavioral Response": {
        title: "Behavioral Response",
        description: "Automatic behavioral reactions to environmental stimuli.",
        causes: [
            "Sensory processing difficulties",
            "Emotional regulation challenges",
            "Neurological factors"
        ]
    },
    "Rocking Reflex": {
        title: "Rocking Reflex",
        description: "Natural rhythmic movement patterns.",
        causes: [
            "Vestibular system underdevelopment",
            "Limited movement experiences",
            "Self-soothing mechanism issues"
        ]
    },

    // Sensory
    "Touch": {
        title: "Touch Sense",
        description: "The ability to process tactile information from the environment.",
        causes: [
            "Underdeveloped tactile receptors",
            "Sensory processing disorders",
            "Tactile defensiveness",
            "Neurological conditions"
        ]
    },
    "Visual": {
        title: "Visual Sense",
        description: "The ability to process visual information.",
        causes: [
            "Visual processing deficits",
            "Eye tracking problems",
            "Visual acuity issues",
            "Neurological conditions affecting vision"
        ]
    },
    "Vestibular": {
        title: "Vestibular Sense",
        description: "The sense of balance and spatial orientation.",
        causes: [
            "Inner ear problems",
            "Vestibular system dysfunction",
            "Limited movement experiences",
            "Neurological issues"
        ]
    },
    "Auditory": {
        title: "Auditory Sense",
        description: "The ability to process sound and auditory information.",
        causes: [
            "Auditory processing disorders",
            "Hearing impairments",
            "Environmental factors",
            "Neurological conditions"
        ]
    },
    "Taste": {
        title: "Taste Sense",
        description: "The ability to process taste sensations.",
        causes: [
            "Oral sensory issues",
            "Limited exposure to varied tastes",
            "Neurological conditions",
            "Nutritional factors"
        ]
    },
    "Smell": {
        title: "Smell Sense",
        description: "The ability to process olfactory information.",
        causes: [
            "Olfactory system dysfunction",
            "Nasal or sinus issues",
            "Neurological conditions",
            "Environmental exposures"
        ]
    },

    // Motor Skills
    "Crawling": {
        title: "Crawling",
        description: "The foundational movement pattern of crawling on hands and knees.",
        causes: [
            "Limited floor time opportunities",
            "Muscle weakness or low tone",
            "Skipped developmental stages",
            "Neurological delays"
        ]
    },
    "Balancing": {
        title: "Balancing",
        description: "The ability to maintain equilibrium and balance.",
        causes: [
            "Vestibular dysfunction",
            "Core muscle weakness",
            "Limited movement experiences",
            "Neurological conditions"
        ]
    },
    "Eating": {
        title: "Eating Skills",
        description: "The motor skills required for eating and self-feeding.",
        causes: [
            "Oral motor delays",
            "Sensory issues with food",
            "Fine motor difficulties",
            "Developmental delays"
        ]
    },
    "Control of Eye Movement": {
        title: "Control of Eye Movement",
        description: "The ability to control and coordinate eye movements.",
        causes: [
            "Visual tracking deficits",
            "Oculomotor dysfunction",
            "Neurological issues",
            "Lack of visual stimulation"
        ]
    },
    "Sitting": {
        title: "Sitting",
        description: "The ability to maintain a sitting position independently.",
        causes: [
            "Core muscle weakness",
            "Postural control issues",
            "Developmental delays",
            "Neurological conditions"
        ]
    },
    "Walking": {
        title: "Walking",
        description: "The gross motor skill of independent walking.",
        causes: [
            "Gross motor delays",
            "Balance issues",
            "Muscle weakness",
            "Neurological conditions"
        ]
    },

    // Sensory/Perceptual Motor
    "Auditory Language": {
        title: "Auditory Language Processing",
        description: "The ability to process and understand spoken language.",
        causes: [
            "Auditory processing deficits",
            "Language exposure limitations",
            "Hearing impairments",
            "Neurological factors"
        ]
    },
    "Reaching for Objects": {
        title: "Reaching for Objects",
        description: "The coordinated ability to reach and grasp objects.",
        causes: [
            "Visual-motor integration issues",
            "Depth perception problems",
            "Fine motor delays",
            "Hand-eye coordination difficulties"
        ]
    },
    "Speech": {
        title: "Speech Development",
        description: "The ability to produce speech sounds and words.",
        causes: [
            "Oral motor difficulties",
            "Apraxia",
            "Limited language exposure",
            "Neurological conditions"
        ]
    },
    "Ocular Motor Control": {
        title: "Ocular Motor Control",
        description: "Precise control of eye movements for tracking and focusing.",
        causes: [
            "Visual processing deficits",
            "Eye muscle weakness",
            "Neurological issues",
            "Developmental delays"
        ]
    },
    "Hand Motor Control": {
        title: "Hand Motor Control",
        description: "Fine motor control of hand movements.",
        causes: [
            "Fine motor delays",
            "Proprioceptive difficulties",
            "Muscle tone issues",
            "Limited practice opportunities"
        ]
    },

    // Processing Skills
    "Working Memory": {
        title: "Working Memory",
        description: "The ability to hold and manipulate information in mind.",
        causes: [
            "Executive function deficits",
            "Attention difficulties",
            "Neurological conditions",
            "Cognitive processing issues"
        ]
    },
    "Visualization": {
        title: "Visualization",
        description: "The ability to create and manipulate mental images.",
        causes: [
            "Visual processing deficits",
            "Limited visual-spatial experiences",
            "Neurological factors",
            "Cognitive developmental delays"
        ]
    },
    "Processing Speed": {
        title: "Processing Speed",
        description: "The rate at which information is processed.",
        causes: [
            "Neurological factors",
            "Attention deficits",
            "Cognitive processing delays",
            "Executive function issues"
        ]
    },
    "Attention Focus": {
        title: "Attention Focus",
        description: "The ability to sustain attention on tasks.",
        causes: [
            "ADHD",
            "Executive function deficits",
            "Environmental distractions",
            "Neurological conditions"
        ]
    },

    // Communication Skills
    "Oral Memory": {
        title: "Oral Memory",
        description: "Memory for spoken information.",
        causes: [
            "Auditory processing difficulties",
            "Working memory deficits",
            "Language processing issues",
            "Attention difficulties"
        ]
    },

    // Life Management
    "Oral Motor": {
        title: "Oral Motor Skills",
        description: "Motor skills involving the mouth and facial muscles.",
        causes: [
            "Oral motor delays",
            "Muscle tone issues",
            "Sensory processing difficulties",
            "Limited oral experiences"
        ]
    },
    "Body Image": {
        title: "Body Image",
        description: "Awareness and understanding of one's own body.",
        causes: [
            "Proprioceptive difficulties",
            "Body awareness deficits",
            "Sensory processing issues",
            "Limited movement experiences"
        ]
    },
    "Mental Finding": {
        title: "Mental Finding",
        description: "The ability to mentally locate and retrieve information.",
        causes: [
            "Executive function deficits",
            "Memory difficulties",
            "Cognitive processing issues",
            "Attention problems"
        ]
    },

    // Academics
    "Math": {
        title: "Mathematics",
        description: "Mathematical thinking and computation skills.",
        causes: [
            "Dyscalculia",
            "Visual-spatial difficulties",
            "Working memory deficits",
            "Processing speed issues",
            "Underlying skill deficits in lower pyramid levels"
        ]
    },
    "Science": {
        title: "Science",
        description: "Scientific reasoning and knowledge acquisition.",
        causes: [
            "Reading comprehension difficulties",
            "Processing deficits",
            "Attention issues",
            "Underlying skill deficits in lower pyramid levels"
        ]
    },
    "Social Studies": {
        title: "Social Studies",
        description: "Understanding of social concepts and history.",
        causes: [
            "Reading difficulties",
            "Memory deficits",
            "Processing issues",
            "Underlying skill deficits in lower pyramid levels"
        ]
    },
    "Arts": {
        title: "Arts",
        description: "Creative and artistic expression.",
        causes: [
            "Fine motor difficulties",
            "Visual-spatial challenges",
            "Sensory processing issues",
            "Underlying skill deficits in lower pyramid levels"
        ]
    },

    // Top
    "Help": {
        title: "Academic Help",
        description: "The need for additional academic support and intervention.",
        causes: [
            "Accumulation of skill deficits from lower levels",
            "Unaddressed foundational skill gaps",
            "Learning disabilities",
            "Environmental factors",
            "Lack of early intervention"
        ]
    }
};

// Get modal elements
const modal = document.getElementById('skillModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close');

// Add click event listeners to all skill items
document.querySelectorAll('.skill-item').forEach(item => {
    item.addEventListener('click', function() {
        const skillName = this.getAttribute('data-skill');
        showSkillInfo(skillName);
    });
});

// Add click event listeners to level titles
document.querySelectorAll('.level').forEach(level => {
    level.addEventListener('click', function(e) {
        // Only trigger if clicking the level itself, not a skill item
        if (e.target === this || e.target.classList.contains('level-title')) {
            const levelName = this.getAttribute('data-level');
            showLevelInfo(levelName);
        }
    });
});

// Function to show skill information
function showSkillInfo(skillName) {
    const skill = skillData[skillName];

    if (skill) {
        modalTitle.textContent = skill.title;

        let causesHTML = '<h3>Possible causes of deficits:</h3><ul>';
        skill.causes.forEach(cause => {
            causesHTML += `<li>${cause}</li>`;
        });
        causesHTML += '</ul>';

        modalBody.innerHTML = `
            <p>${skill.description}</p>
            ${causesHTML}
        `;

        modal.style.display = 'block';

        // Add animation
        setTimeout(() => {
            modal.querySelector('.modal-content').style.transform = 'scale(1)';
        }, 10);
    }
}

// Function to show level information
function showLevelInfo(levelName) {
    const levelDescriptions = {
        "Foundation": {
            title: "Prenatal and Nutritional Conditions",
            description: "This foundational level represents the most basic requirements for healthy development. Everything built on top depends on this foundation.",
            importance: "Without proper prenatal care and nutrition, all higher-level skills may be compromised. This level emphasizes the critical importance of early health and nutrition."
        },
        "Neuro Reflexes": {
            title: "Neuro Reflexes",
            description: "Primitive and postural reflexes that should develop and integrate in early infancy.",
            importance: "These reflexes form the foundation for all voluntary movement and higher-level learning. Retained primitive reflexes can interfere with development of higher skills."
        },
        "Sensory": {
            title: "Sensory Processing",
            description: "The basic senses through which we receive information about the world.",
            importance: "All learning depends on accurate sensory input. Problems at this level affect everything built on top."
        },
        "Motor": {
            title: "Motor Skills",
            description: "Gross motor skills that develop in sequence during early childhood.",
            importance: "Motor development is closely linked to cognitive development. Movement experiences build neural pathways essential for learning."
        },
        "Sensory/Perceptual Motor": {
            title: "Sensory/Perceptual Motor Integration",
            description: "The integration of sensory information with motor output.",
            importance: "This level represents the beginning of purposeful, coordinated actions based on sensory feedback."
        },
        "Processing Skills": {
            title: "Processing Skills",
            description: "Higher-level cognitive processing abilities.",
            importance: "These skills allow us to work with information efficiently and are crucial for academic success."
        },
        "Communication Skills": {
            title: "Communication Skills",
            description: "The ability to express and receive information in various forms.",
            importance: "Communication skills are essential for learning and social interaction."
        },
        "Life Management": {
            title: "Life Management",
            description: "Skills needed to manage daily life and self-care.",
            importance: "These skills contribute to independence and quality of life."
        },
        "Academics": {
            title: "Academics",
            description: "Formal academic subjects taught in school.",
            importance: "Academic success depends on all the foundational skills below this level being well-developed."
        },
        "Help": {
            title: "Need for Help",
            description: "When deficits accumulate through the levels, additional help becomes necessary.",
            importance: "Addressing foundational deficits is often more effective than simply providing academic tutoring."
        }
    };

    const levelInfo = levelDescriptions[levelName];

    if (levelInfo) {
        modalTitle.textContent = levelInfo.title;
        modalBody.innerHTML = `
            <p><strong>${levelInfo.description}</strong></p>
            <br>
            <h3>Why This Level Matters:</h3>
            <p>${levelInfo.importance}</p>
        `;
        modal.style.display = 'block';
    }
}

// Close modal when clicking X
closeBtn.addEventListener('click', function() {
    modal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
    }
});

// Add keyboard navigation
document.addEventListener('keydown', function(event) {
    if (event.key === 'Tab' && modal.style.display === 'block') {
        // Keep focus within modal when it's open
        event.preventDefault();
    }
});

// Add a subtle parallax effect on mouse move
document.addEventListener('mousemove', function(e) {
    const pyramid = document.querySelector('.pyramid');
    const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 50;

    pyramid.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

// Initialize - add entrance animation class
document.addEventListener('DOMContentLoaded', function() {
    const levels = document.querySelectorAll('.level');
    levels.forEach((level, index) => {
        setTimeout(() => {
            level.classList.add('visible');
        }, index * 100);
    });
});
