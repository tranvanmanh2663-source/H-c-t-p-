import { GoogleGenAI, Type } from "@google/genai";
import type { MathProblem, TopicKey } from "../types";
import { translations, LanguageCode, LANGUAGES } from "../lib/translations";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const problemSchema = {
  type: Type.OBJECT,
  properties: {
    question: {
      type: Type.STRING,
      description: "The math problem question, e.g., '123 + 456 = ?'",
    },
    answer: {
      type: Type.NUMBER,
      description: "The correct numerical answer to the question",
    },
  },
  required: ["question", "answer"],
};

const quizSchema = {
    type: Type.OBJECT,
    properties: {
        problems: {
            type: Type.ARRAY,
            description: "A list of math problems",
            items: problemSchema,
        }
    },
    required: ["problems"],
}

function getPromptForTopic(topicKey: TopicKey, language: LanguageCode): string {
    const langName = LANGUAGES[language];
    switch(topicKey) {
        case 'ADDITION':
            return `Generate a simple addition problem with 2 or 3 digit numbers for a 4th grader. Use the format 'number + number = ?'. The language of the problem must be ${langName}.`;
        case 'SUBTRACTION':
            return `Generate a simple subtraction problem with 2 or 3 digit numbers (minuend greater than subtrahend) for a 4th grader. Use the format 'number - number = ?'. The language of the problem must be ${langName}.`;
        case 'MULTIPLICATION':
            return `Generate a multiplication problem between a 2-digit number and a 1 or 2-digit number for a 5th grader. Use the format 'number × number = ?'. The language of the problem must be ${langName}.`;
        case 'DIVISION':
            return `Generate a division problem with no remainder for a 5th grader. The dividend should be 3 digits and the divisor 1 or 2 digits. Use the format 'number ÷ number = ?'. The language of the problem must be ${langName}.`;
        case 'PUZZLE':
            return `Generate a simple word puzzle involving addition, subtraction, multiplication, or division for a 4th or 5th grader. The problem must have a single numerical answer. The language of the problem must be ${langName}.`;
        case 'FRACTION':
            return `Generate a problem about adding or subtracting two simple fractions for a 5th grader. Use mathematical symbols like '+' or '-'. Common denominators should be less than 50. The final answer should be a decimal number. The language of the problem must be ${langName}.`;
        case 'DECIMAL':
            return `Generate a problem involving addition, subtraction, multiplication, or division of decimal numbers for a 5th grader. Use mathematical symbols (+, -, ×, ÷). The numbers should have at most two decimal places. The language of the problem must be ${langName}.`;
    }
}


export const generateProblem = async (topicKey: TopicKey, language: LanguageCode): Promise<MathProblem> => {
  const prompt = getPromptForTopic(topicKey, language);

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: problemSchema,
      temperature: 1,
      topP: 0.95,
    },
  });

  try {
    const jsonText = (response.text || '').trim();
    if (!jsonText) {
        throw new Error("Empty response from AI model.");
    }
    const data = JSON.parse(jsonText);
    return data as MathProblem;
  } catch (error) {
    console.error("Failed to parse Gemini response:", response.text, error);
    throw new Error("Invalid response from AI model.");
  }
};

export const generateQuizProblems = async (topicKeys: TopicKey[], count: number, language: LanguageCode): Promise<MathProblem[]> => {
    const langName = LANGUAGES[language];
    const topicList = topicKeys.map(key => translations[language]?.[`topic_${key}`] || translations['en'][`topic_${key}`]).join(', ');
    const prompt = `Create a math quiz with ${count} questions for a 10-11 year old student in the ${langName} language.
    The questions should cover the following topics: ${topicList}.
    For calculation problems (addition, subtraction, multiplication, division, fractions, decimals), use mathematical symbols (+, -, ×, ÷) instead of words, for example '123 + 456 = ?'. For word puzzles, use text.
    Ensure the questions are varied and appropriate in difficulty.`;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: quizSchema,
            temperature: 0.8,
        },
    });

    try {
        const jsonText = (response.text || '').trim();
        if (!jsonText) {
            throw new Error("Empty response from AI model.");
        }
        const data = JSON.parse(jsonText);
        if (data.problems && Array.isArray(data.problems)) {
            return data.problems as MathProblem[];
        }
        throw new Error("Response is not in the expected format.");
    } catch (error) {
        console.error("Failed to parse Gemini quiz response:", response.text, error);
        throw new Error("Invalid quiz response from AI model.");
    }
};

export const generateExamProblems = async (count: number, language: LanguageCode): Promise<MathProblem[]> => {
    const langName = LANGUAGES[language];
    const prompt = `Create a comprehensive math exam for a 5th grader, consisting of ${count} questions, in the ${langName} language.
    The exam should include problems on addition, subtraction, multiplication, division, fractions, decimals, and word puzzles.
    For calculation problems, use mathematical symbols (+, -, ×, ÷) instead of words, for example '123 + 456 = ?'. For word puzzles, use text.
    The difficulty should be equivalent to a final exam, varied and challenging.`;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: quizSchema,
            temperature: 0.9,
        },
    });

    try {
        const jsonText = (response.text || '').trim();
        if (!jsonText) {
            throw new Error("Empty response from AI model.");
        }
        const data = JSON.parse(jsonText);
        if (data.problems && Array.isArray(data.problems)) {
            return data.problems as MathProblem[];
        }
        throw new Error("Response is not in the expected format.");
    } catch (error) {
        console.error("Failed to parse Gemini exam response:", response.text, error);
        throw new Error("Invalid exam response from AI model.");
    }
};

export const generateHint = async (question: string, language: LanguageCode): Promise<string> => {
    const langName = LANGUAGES[language];
    const prompt = `Provide a short, helpful hint for the following math problem without giving away the answer. The hint should guide the user on how to solve it. The hint must be in ${langName}. Problem: "${question}"`;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            temperature: 0.7,
            maxOutputTokens: 100,
        }
    });

    return (response.text || '').trim();
};

export const generateExplanation = async (question: string, userAnswer: string, correctAnswer: number, language: LanguageCode): Promise<string> => {
    const langName = LANGUAGES[language];
    const prompt = `A student answered a math problem incorrectly.
    Problem: "${question}"
    Their answer: "${userAnswer}"
    Correct answer: "${correctAnswer}"
    Explain in a simple and encouraging way for a 10-year-old why their answer is incorrect and how to get the correct answer. The explanation must be in ${langName}. Keep it concise.`;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            temperature: 0.5,
        }
    });

    return (response.text || '').trim();
};