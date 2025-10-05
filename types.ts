import type { LanguageCode } from './lib/translations';

export const TOPIC_KEYS = ['ADDITION', 'SUBTRACTION', 'MULTIPLICATION', 'DIVISION', 'PUZZLE', 'FRACTION', 'DECIMAL'] as const;
export type TopicKey = (typeof TOPIC_KEYS)[number];

export interface MathProblem {
  question: string;
  answer: number;
}

export interface QuizProblem extends MathProblem {
    userAnswer?: string;
    isCorrect?: boolean;
    explanation?: string;
}

export type Feedback = 'correct' | 'incorrect' | null;

export interface User {
  name: string;
  email: string;
}

export interface TestResult {
  id: string;
  date: string; // ISO string
  score: number;
  total: number;
  topics: string[];
  isExam: boolean;
}