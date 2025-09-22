export const sampleQuizes = [
    {
        id: 1,
        title: "JavaScript Fundamentals",
        description: "Test your knowledge of JavaScript basics",
        category: "Programming",
        difficulty: "Beginner",
        timeLimit: 300, // 5 minutes
        questions: [
            {
                id: 1,
                type: "multiple-choice",
                question: "What is the correct way to declare a variable in JavaScript?",
                options: ["var myVar;", "variable myVar;", "v myVar;", "declare myVar;"],
                correctAnswer: 0
            },
            {
                id: 2,
                type: "multiple-choice",
                question: "Which method is used to add an element to the end of an array?",
                options: ["push()", "add()", "append()", "insert()"],
                correctAnswer: 0
            },
            {
                id: 3,
                type: "true-false",
                question: "JavaScript is a statically typed language.",
                correctAnswer: false
            },
            {
                id: 4,
                type: "text",
                question: "What does 'DOM' stand for?",
                correctAnswer: "Document Object Model"
            }
        ]
    },
    {
        id: 2,
        title: "React Basics",
        description: "Fundamental concepts of React development",
        category: "Programming",
        difficulty: "Intermediate",
        timeLimit: 480, // 8 minutes
        questions: [
            {
                id: 1,
                type: "multiple-choice",
                question: "What is JSX?",
                options: ["JavaScript XML", "Java Syntax Extension", "JSON XML", "Just Simple XML"],
                correctAnswer: 0
            },
            {
                id: 2,
                type: "multiple-choice",
                question: "Which hook is used for state management in functional components?",
                options: ["useEffect", "useState", "useContext", "useReducer"],
                correctAnswer: 1
            }
        ]
    },
    {
        id: 3,
        title: "General Knowledge",
        description: "Test your general knowledge across various topics",
        category: "General",
        difficulty: "Mixed",
        timeLimit: 600, // 10 minutes
        questions: [
            {
                id: 1,
                type: "multiple-choice",
                question: "What is the capital of Australia?",
                options: ["Sydney", "Melbourne", "Canberra", "Perth"],
                correctAnswer: 2
            },
            {
                id: 2,
                type: "true-false",
                question: "The Great Wall of China is visible from space with the naked eye.",
                correctAnswer: false
            }
        ]
    }
];

