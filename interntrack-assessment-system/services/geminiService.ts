
import { GoogleGenAI, Type } from "@google/genai";
import { Question } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const gradeShortAnswer = async (
  question: Question,
  userAnswer: string
): Promise<{ score: number; feedback: string }> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        Question: ${question.text}
        Ideal Answer: ${question.correctAnswer}
        Intern's Answer: ${userAnswer}
        Weight: ${question.weight}
      `,
      config: {
        systemInstruction: "You are an expert internship mentor. Grade the intern's short answer based on the ideal answer. Be fair but rigorous. Return a score from 0 to the weight, and provide constructive feedback.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER, description: "The score given to the intern." },
            feedback: { type: Type.STRING, description: "Constructive feedback for the intern." }
          },
          required: ["score", "feedback"]
        }
      }
    });

    return JSON.parse(response.text || '{"score": 0, "feedback": "Error grading"}');
  } catch (error) {
    console.error("Grading error:", error);
    return { score: 0, feedback: "AI grading service unavailable." };
  }
};
