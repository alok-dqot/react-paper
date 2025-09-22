export type QuestionType = "multiple-choice" | "true-false" | "text";

export interface Question {
    id: number;
    type: QuestionType;
    question: string;
    options?: string[];
    correctAnswer: string | number | boolean;
}

export interface Quiz {
    id: number;
    title: string;
    description: string;
    category: string;
    difficulty: "Beginner" | "Intermediate" | "Mixed";
    timeLimit: number; // seconds
    questions: Question[];
}
