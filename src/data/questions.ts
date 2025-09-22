import type { Question } from "../types/questions";

export const questions: Question[] = [
    {
        id: 1,
        type: "mcq",
        question: "What is the capital of India?",
        options: ["Mumbai", "Delhi", "Kolkata", "Chennai"],
        answer: "Delhi"
    },
    {
        id: 2,
        type: "input",
        question: "Who is the CEO of Tesla?",
        answer: "Elon Musk"
    },
    {
        id: 3,
        type: "multi",
        question: "Which of these are JavaScript frameworks?",
        options: ["React", "Angular", "Python", "Vue"],
        answer: ["React", "Angular", "Vue"]
    },
    {
        id: 4,
        type: "numeric",
        question: "Solve: 12 + 8",
        answer: "20"
    }
];
