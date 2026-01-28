// MBTI Test Questions - 5 questions per dimension (20 total)
const questions = [
    // Extraversion (E) vs Introversion (I) - Questions 1-5
    {
        id: 1,
        dimension: 'EI',
        question: "At a party, you typically:",
        options: [
            { text: "Interact with many people, including strangers", value: 'E', weight: 2 },
            { text: "Interact with a few close friends", value: 'I', weight: 2 }
        ]
    },
    {
        id: 2,
        dimension: 'EI',
        question: "After a long day, you feel recharged by:",
        options: [
            { text: "Spending time with friends or going out", value: 'E', weight: 2 },
            { text: "Having time alone to relax and reflect", value: 'I', weight: 2 }
        ]
    },
    {
        id: 3,
        dimension: 'EI',
        question: "When working on a project, you prefer to:",
        options: [
            { text: "Brainstorm ideas with others in a group", value: 'E', weight: 2 },
            { text: "Think things through quietly on your own", value: 'I', weight: 2 }
        ]
    },
    {
        id: 4,
        dimension: 'EI',
        question: "You tend to:",
        options: [
            { text: "Think out loud and talk through your ideas", value: 'E', weight: 2 },
            { text: "Think things through before sharing your thoughts", value: 'I', weight: 2 }
        ]
    },
    {
        id: 5,
        dimension: 'EI',
        question: "In social situations, you usually:",
        options: [
            { text: "Feel energized and enthusiastic", value: 'E', weight: 2 },
            { text: "Feel drained after a while and need a break", value: 'I', weight: 2 }
        ]
    },

    // Sensing (S) vs Intuition (N) - Questions 6-10
    {
        id: 6,
        dimension: 'SN',
        question: "When learning something new, you prefer:",
        options: [
            { text: "Practical, hands-on examples and step-by-step instructions", value: 'S', weight: 2 },
            { text: "Understanding the big picture and theoretical concepts", value: 'N', weight: 2 }
        ]
    },
    {
        id: 7,
        dimension: 'SN',
        question: "You are more interested in:",
        options: [
            { text: "What is actual and real in the present", value: 'S', weight: 2 },
            { text: "What is possible and what could be in the future", value: 'N', weight: 2 }
        ]
    },
    {
        id: 8,
        dimension: 'SN',
        question: "When describing an experience, you tend to:",
        options: [
            { text: "Focus on specific details and facts", value: 'S', weight: 2 },
            { text: "Focus on the overall impression and meaning", value: 'N', weight: 2 }
        ]
    },
    {
        id: 9,
        dimension: 'SN',
        question: "You trust:",
        options: [
            { text: "Experience and proven methods", value: 'S', weight: 2 },
            { text: "Hunches and new possibilities", value: 'N', weight: 2 }
        ]
    },
    {
        id: 10,
        dimension: 'SN',
        question: "When solving problems, you rely more on:",
        options: [
            { text: "Concrete facts and practical solutions", value: 'S', weight: 2 },
            { text: "Patterns, connections, and innovative approaches", value: 'N', weight: 2 }
        ]
    },

    // Thinking (T) vs Feeling (F) - Questions 11-15
    {
        id: 11,
        dimension: 'TF',
        question: "When making decisions, you typically:",
        options: [
            { text: "Use logical analysis and objective criteria", value: 'T', weight: 2 },
            { text: "Consider how it affects people and their feelings", value: 'F', weight: 2 }
        ]
    },
    {
        id: 12,
        dimension: 'TF',
        question: "You are more convinced by:",
        options: [
            { text: "Rational arguments and logic", value: 'T', weight: 2 },
            { text: "Emotional appeals and personal values", value: 'F', weight: 2 }
        ]
    },
    {
        id: 13,
        dimension: 'TF',
        question: "When giving feedback, you tend to be:",
        options: [
            { text: "Frank and straightforward, even if it's critical", value: 'T', weight: 2 },
            { text: "Tactful and considerate of people's feelings", value: 'F', weight: 2 }
        ]
    },
    {
        id: 14,
        dimension: 'TF',
        question: "You value more:",
        options: [
            { text: "Justice and fairness based on principles", value: 'T', weight: 2 },
            { text: "Compassion and harmony in relationships", value: 'F', weight: 2 }
        ]
    },
    {
        id: 15,
        dimension: 'TF',
        question: "When someone has a problem, you first:",
        options: [
            { text: "Try to find a logical solution", value: 'T', weight: 2 },
            { text: "Offer emotional support and empathy", value: 'F', weight: 2 }
        ]
    },

    // Judging (J) vs Perceiving (P) - Questions 16-20
    {
        id: 16,
        dimension: 'JP',
        question: "You prefer to:",
        options: [
            { text: "Have things decided and settled", value: 'J', weight: 2 },
            { text: "Keep your options open and flexible", value: 'P', weight: 2 }
        ]
    },
    {
        id: 17,
        dimension: 'JP',
        question: "Your workspace is typically:",
        options: [
            { text: "Organized and structured", value: 'J', weight: 2 },
            { text: "Flexible and spontaneous", value: 'P', weight: 2 }
        ]
    },
    {
        id: 18,
        dimension: 'JP',
        question: "When starting a project, you:",
        options: [
            { text: "Like to plan it out before beginning", value: 'J', weight: 2 },
            { text: "Prefer to jump in and see where it goes", value: 'P', weight: 2 }
        ]
    },
    {
        id: 19,
        dimension: 'JP',
        question: "You feel better when:",
        options: [
            { text: "Things are scheduled and planned ahead", value: 'J', weight: 2 },
            { text: "You can be spontaneous and adapt as you go", value: 'P', weight: 2 }
        ]
    },
    {
        id: 20,
        dimension: 'JP',
        question: "Regarding deadlines, you typically:",
        options: [
            { text: "Work steadily and finish well before the deadline", value: 'J', weight: 2 },
            { text: "Work best under pressure close to the deadline", value: 'P', weight: 2 }
        ]
    }
];
