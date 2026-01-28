// Comprehensive data for all 16 MBTI personality types
const typesData = {
    INTJ: {
        name: "The Architect",
        nickname: "The Mastermind",
        description: "INTJs are strategic, analytical thinkers who excel at creating long-term plans and systems. They are independent, skeptical, and driven by their vision of how things could be improved. Known for their competence and high standards, they prefer working alone or with equally capable individuals.",
        characteristics: [
            "Highly independent and self-confident",
            "Strategic and long-term thinkers",
            "Value competence and intelligence",
            "Skeptical and analytical by nature",
            "Prefer structure in their ideas, not necessarily their environment"
        ],
        strengths: [
            "Excellent strategic planning abilities",
            "Independent and self-motivated",
            "High standards and commitment to quality",
            "Strong analytical and problem-solving skills",
            "Original and creative thinking"
        ],
        weaknesses: [
            "Can be overly critical or judgmental",
            "May struggle with expressing emotions",
            "Sometimes dismissive of others' feelings",
            "Can be perfectionistic to a fault",
            "May appear arrogant or condescending"
        ]
    },
    INTP: {
        name: "The Logician",
        nickname: "The Thinker",
        description: "INTPs are innovative, curious thinkers who love exploring abstract concepts and theoretical possibilities. They excel at analysis and logical reasoning, often questioning conventional wisdom. While they may seem detached, they are deeply engaged with ideas and intellectual pursuits.",
        characteristics: [
            "Highly logical and analytical",
            "Love theoretical and abstract thinking",
            "Curious and always seeking to understand",
            "Value precision in thought and communication",
            "Independent and unconventional"
        ],
        strengths: [
            "Exceptional analytical abilities",
            "Original and creative problem-solvers",
            "Open-minded and curious",
            "Objective and fair-minded",
            "Enthusiastic about ideas and theories"
        ],
        weaknesses: [
            "May overthink and get lost in analysis",
            "Can be insensitive to others' emotions",
            "Sometimes struggle with follow-through",
            "May appear absent-minded or detached",
            "Can be overly critical or skeptical"
        ]
    },
    ENTJ: {
        name: "The Commander",
        nickname: "The Executive",
        description: "ENTJs are natural-born leaders who excel at organizing people and resources to achieve goals. They are strategic, decisive, and direct, with a talent for seeing inefficiency and conceptualizing new solutions. Their confidence and charisma make them effective at motivating others.",
        characteristics: [
            "Natural leaders and organizers",
            "Strategic and long-term oriented",
            "Direct and decisive in communication",
            "Highly ambitious and driven",
            "Efficient and results-focused"
        ],
        strengths: [
            "Excellent leadership and management skills",
            "Strategic thinking and planning",
            "Decisive and confident",
            "Efficient and goal-oriented",
            "Strong communication abilities"
        ],
        weaknesses: [
            "Can be overly dominant or controlling",
            "May be insensitive or blunt",
            "Sometimes impatient with inefficiency",
            "Can neglect emotional considerations",
            "May appear intimidating to others"
        ]
    },
    ENTP: {
        name: "The Debater",
        nickname: "The Visionary",
        description: "ENTPs are quick-witted, clever individuals who love intellectual challenges and debating ideas. They are innovative thinkers who enjoy exploring possibilities and questioning the status quo. Their enthusiasm and charisma make them engaging conversationalists.",
        characteristics: [
            "Quick-witted and intellectually curious",
            "Love debating and challenging ideas",
            "Innovative and creative thinkers",
            "Enthusiastic and energetic",
            "Adaptable and resourceful"
        ],
        strengths: [
            "Excellent brainstorming and innovation",
            "Quick thinking and articulate",
            "Enthusiastic and charismatic",
            "Adaptable and resourceful",
            "Good at seeing multiple perspectives"
        ],
        weaknesses: [
            "May argue for the sake of arguing",
            "Can be insensitive to others' feelings",
            "Sometimes lack follow-through",
            "May get bored with routine tasks",
            "Can be overly critical or confrontational"
        ]
    },
    INFJ: {
        name: "The Advocate",
        nickname: "The Counselor",
        description: "INFJs are insightful, principled individuals who seek meaning and authenticity in their relationships and work. They have a unique ability to understand others' emotions and motivations. Driven by their values, they work to help others and make a positive impact on the world.",
        characteristics: [
            "Deeply insightful about people",
            "Idealistic and value-driven",
            "Seek meaning and authenticity",
            "Private but caring",
            "Strong sense of purpose"
        ],
        strengths: [
            "Deep understanding of others",
            "Strong values and integrity",
            "Creative and insightful",
            "Dedicated to helping others",
            "Excellent at reading between the lines"
        ],
        weaknesses: [
            "Can be overly idealistic",
            "May struggle with criticism",
            "Sometimes neglect their own needs",
            "Can be perfectionistic",
            "May withdraw when overwhelmed"
        ]
    },
    INFP: {
        name: "The Mediator",
        nickname: "The Healer",
        description: "INFPs are empathetic, creative individuals guided by their strong personal values. They are idealistic dreamers who seek to understand themselves and others at a deep level. While they may appear reserved, they are passionate about their beliefs and the causes they care about.",
        characteristics: [
            "Deeply empathetic and compassionate",
            "Guided by strong personal values",
            "Creative and imaginative",
            "Idealistic and optimistic",
            "Seek authenticity and meaning"
        ],
        strengths: [
            "Deep empathy and understanding",
            "Strong creative abilities",
            "Passionate about their values",
            "Open-minded and flexible",
            "Excellent at mediation and harmony"
        ],
        weaknesses: [
            "Can be overly idealistic",
            "May take criticism personally",
            "Sometimes struggle with practical matters",
            "Can be indecisive",
            "May neglect details for the big picture"
        ]
    },
    ENFJ: {
        name: "The Protagonist",
        nickname: "The Teacher",
        description: "ENFJs are charismatic, inspiring leaders who are passionate about helping others reach their potential. They have excellent people skills and a natural ability to bring out the best in those around them. Their warmth and enthusiasm make them effective mentors and motivators.",
        characteristics: [
            "Charismatic and inspiring",
            "Natural mentors and teachers",
            "Highly empathetic and caring",
            "Strong communicators",
            "Driven to help others grow"
        ],
        strengths: [
            "Excellent communication and people skills",
            "Natural leadership abilities",
            "Empathetic and supportive",
            "Inspiring and motivating",
            "Strong organizational skills"
        ],
        weaknesses: [
            "Can be overly idealistic about people",
            "May struggle with conflict",
            "Sometimes neglect their own needs",
            "Can be overly sensitive to criticism",
            "May be too selfless"
        ]
    },
    ENFP: {
        name: "The Campaigner",
        nickname: "The Champion",
        description: "ENFPs are enthusiastic, creative spirits who see life as full of possibilities. They are warm, energetic individuals who love connecting with others and exploring new ideas. Their curiosity and passion make them engaging and inspiring to be around.",
        characteristics: [
            "Enthusiastic and energetic",
            "Highly creative and imaginative",
            "Warm and empathetic",
            "Curious and open-minded",
            "Spontaneous and flexible"
        ],
        strengths: [
            "Excellent communication and social skills",
            "Creative and innovative thinking",
            "Enthusiastic and inspiring",
            "Empathetic and understanding",
            "Adaptable and spontaneous"
        ],
        weaknesses: [
            "Can be overly idealistic",
            "May struggle with follow-through",
            "Sometimes disorganized",
            "Can be overly emotional",
            "May have difficulty with routine"
        ]
    },
    ISTJ: {
        name: "The Logistician",
        nickname: "The Inspector",
        description: "ISTJs are practical, fact-minded individuals who value tradition, order, and reliability. They take their responsibilities seriously and work methodically to get things done. Their attention to detail and strong work ethic make them dependable in any situation.",
        characteristics: [
            "Practical and fact-minded",
            "Highly responsible and reliable",
            "Value tradition and order",
            "Detail-oriented and thorough",
            "Logical and methodical"
        ],
        strengths: [
            "Highly reliable and responsible",
            "Excellent attention to detail",
            "Strong work ethic",
            "Logical and practical",
            "Good at planning and organizing"
        ],
        weaknesses: [
            "Can be inflexible or stubborn",
            "May struggle with change",
            "Sometimes overly critical",
            "Can be insensitive to emotions",
            "May resist new or unconventional ideas"
        ]
    },
    ISFJ: {
        name: "The Defender",
        nickname: "The Protector",
        description: "ISFJs are caring, loyal individuals who are dedicated to protecting and supporting their loved ones. They are meticulous and responsible, with a strong sense of duty. Their warmth and attention to detail make them excellent at caring for others' needs.",
        characteristics: [
            "Caring and loyal",
            "Highly responsible and dutiful",
            "Detail-oriented and meticulous",
            "Traditional and values-oriented",
            "Warm and supportive"
        ],
        strengths: [
            "Highly supportive and caring",
            "Reliable and responsible",
            "Excellent attention to detail",
            "Practical and organized",
            "Patient and hardworking"
        ],
        weaknesses: [
            "Can be too selfless",
            "May struggle with change",
            "Sometimes take criticism too personally",
            "Can be overly humble",
            "May have difficulty saying no"
        ]
    },
    ESTJ: {
        name: "The Executive",
        nickname: "The Supervisor",
        description: "ESTJs are efficient, organized individuals who excel at managing people and resources. They value tradition, order, and clear standards. Their direct communication style and strong leadership make them effective administrators and decision-makers.",
        characteristics: [
            "Organized and efficient",
            "Natural administrators",
            "Value tradition and order",
            "Direct and honest",
            "Results-oriented"
        ],
        strengths: [
            "Excellent organizational skills",
            "Strong leadership abilities",
            "Practical and efficient",
            "Dedicated and hardworking",
            "Direct and clear communication"
        ],
        weaknesses: [
            "Can be inflexible or rigid",
            "May be insensitive to emotions",
            "Sometimes overly controlling",
            "Can resist change or new ideas",
            "May be too focused on rules"
        ]
    },
    ESFJ: {
        name: "The Consul",
        nickname: "The Provider",
        description: "ESFJs are warm, conscientious individuals who love bringing people together and helping others. They are highly attuned to others' needs and feelings, and they work hard to create harmony in their communities. Their loyalty and dedication make them valuable friends and colleagues.",
        characteristics: [
            "Warm and caring",
            "Highly social and outgoing",
            "Organized and responsible",
            "Loyal and cooperative",
            "Sensitive to others' needs"
        ],
        strengths: [
            "Excellent social and people skills",
            "Caring and supportive",
            "Organized and responsible",
            "Loyal and dedicated",
            "Good at creating harmony"
        ],
        weaknesses: [
            "Can be overly concerned with others' opinions",
            "May struggle with criticism",
            "Sometimes inflexible",
            "Can be too selfless",
            "May avoid conflict too much"
        ]
    },
    ISTP: {
        name: "The Virtuoso",
        nickname: "The Craftsman",
        description: "ISTPs are practical, hands-on individuals who love understanding how things work. They are adaptable problem-solvers who prefer action to words. Their calm demeanor and technical expertise make them excellent in crisis situations.",
        characteristics: [
            "Practical and hands-on",
            "Adaptable and flexible",
            "Logical and analytical",
            "Independent and self-reliant",
            "Calm under pressure"
        ],
        strengths: [
            "Excellent troubleshooting skills",
            "Practical and efficient",
            "Adaptable and flexible",
            "Calm in crisis situations",
            "Good with tools and technology"
        ],
        weaknesses: [
            "Can be insensitive to emotions",
            "May be risk-seeking",
            "Sometimes struggle with long-term planning",
            "Can be reserved or private",
            "May resist rules or structure"
        ]
    },
    ISFP: {
        name: "The Adventurer",
        nickname: "The Composer",
        description: "ISFPs are gentle, artistic individuals who live in the present moment and appreciate beauty in all its forms. They are warm and caring, but also value their independence. Their creativity and spontaneity make them unique and authentic.",
        characteristics: [
            "Artistic and creative",
            "Warm and caring",
            "Live in the present moment",
            "Value authenticity",
            "Flexible and spontaneous"
        ],
        strengths: [
            "Creative and artistic",
            "Warm and empathetic",
            "Open-minded and flexible",
            "Passionate about their values",
            "Good at noticing details"
        ],
        weaknesses: [
            "Can be overly competitive",
            "May struggle with planning",
            "Sometimes too independent",
            "Can be overly sensitive",
            "May have difficulty with conflict"
        ]
    },
    ESTP: {
        name: "The Entrepreneur",
        nickname: "The Dynamo",
        description: "ESTPs are energetic, perceptive individuals who love living on the edge and taking risks. They are action-oriented problem-solvers who prefer to learn by doing. Their boldness and adaptability make them excellent in dynamic, fast-paced environments.",
        characteristics: [
            "Energetic and action-oriented",
            "Bold and risk-taking",
            "Perceptive and observant",
            "Direct and straightforward",
            "Adaptable and spontaneous"
        ],
        strengths: [
            "Excellent at thinking on their feet",
            "Energetic and enthusiastic",
            "Practical problem-solvers",
            "Perceptive and observant",
            "Bold and courageous"
        ],
        weaknesses: [
            "Can be impulsive or reckless",
            "May be insensitive to emotions",
            "Sometimes struggle with long-term planning",
            "Can be impatient",
            "May resist rules or structure"
        ]
    },
    ESFP: {
        name: "The Entertainer",
        nickname: "The Performer",
        description: "ESFPs are spontaneous, enthusiastic individuals who love being in the spotlight and bringing joy to others. They live in the moment and embrace new experiences with open arms. Their warmth and energy make them natural entertainers.",
        characteristics: [
            "Spontaneous and fun-loving",
            "Enthusiastic and energetic",
            "Warm and friendly",
            "Live in the present",
            "Love being the center of attention"
        ],
        strengths: [
            "Excellent social skills",
            "Enthusiastic and fun to be around",
            "Practical and observant",
            "Warm and caring",
            "Adaptable and spontaneous"
        ],
        weaknesses: [
            "Can be easily bored",
            "May struggle with long-term planning",
            "Sometimes avoid conflict",
            "Can be overly focused on image",
            "May have difficulty with criticism"
        ]
    }
};
