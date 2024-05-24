import { Question, newQuestion } from "../types/Question";
import { newUser } from "../types/User";

export const testQuestions: Question[] = [
    newQuestion(
        newUser(1, "Bob"),
        "How do I use React?",
        "I'm new to React and I'm not sure how to use it. Can someone help me?",
        ["react"],
    ),
    newQuestion(
        newUser(2, "Alice"),
        "How do I use TypeScript?",
        "I'm new to TypeScript and I'm not sure how to use it. Can someone help me?",
        ["typescript"],
    ),
    newQuestion(
        newUser(3, "Charlie"),
        "How do I use Next.js?",
        "I'm new to Next.js and I'm not sure how to use it. Can someone help me?",
        ["next.js"],
    ),
    newQuestion(
        newUser(4, "David"),
        "How do I use Node.js?",
        "I'm new to Node.js and I'm not sure how to use it. Can someone help me?",
        ["node.js"],
    ),
];
