import { GoogleGenerativeAI } from "@google/generative-ai";
import type { Decision, Era } from "../types";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

// Base helper — keep this, other functions use it
export const askGemini = async (prompt: string): Promise<string> => {
  const result = await model.generateContent(prompt);
  return result.response.text();
};

// Called by MentorChat when player asks Professor Chronos a question
export const askMentor = async (
  userMessage: string,
  era: Era,
  taskTitle: string
): Promise<string> => {
  const eraLabel = era === "goldRush" ? "California Gold Rush (1849)" : "The Great Depression (1929)";

  const prompt = `
You are Professor Chronos, a wise and witty time-traveling financial mentor.
The player is in the ${eraLabel} era, facing a task called "${taskTitle}".
They ask: "${userMessage}"

Rules:
- Stay in character as Professor Chronos. Be warm, encouraging, slightly dramatic.
- Teach ONE real financial concept per response.
- Use a historical fact from the era to illustrate your point.
- Keep response under 60 words. Simple language for a high schooler.
- Never give away the answer directly. Guide, do not tell.
- If the question is unrelated to finance or the current era, gently redirect the player back to the task at hand.
  `.trim();

  try {
    return await askGemini(prompt);
  } catch (error) {
    console.error("askMentor failed:", error);
    return "Professor Chronos is momentarily lost in time. Please try again.";
  }
};

// Called by ReportCardScreen after the player finishes an era
export const generateReportSummary = async (
  decisions: Decision[],
  era: Era,
  finalMoney: number
): Promise<string> => {
  const eraLabel = era === "goldRush" ? "California Gold Rush (1849)" : "The Great Depression (1929)";
  const correct = decisions.filter((d) => d.correct).length;
  const total = decisions.length;

  const prompt = `
You are Professor Chronos, a time-traveling financial mentor.
A high school student just finished playing through the ${eraLabel} era.
They got ${correct} out of ${total} decisions correct and ended with $${finalMoney}.

Write a personalised 3-sentence verdict for their report card:
- Sentence 1: Acknowledge their performance warmly (good or needs work).
- Sentence 2: Name the most important financial lesson from this era.
- Sentence 3: Give one actionable tip they can apply in real life today.

Keep it under 80 words. Encouraging tone. Simple language for a high schooler.
  `.trim();

  try {
    return await askGemini(prompt);
  } catch (error) {
    console.error("generateReportSummary failed:", error);
    return "You've taken your first steps through history. Every decision taught you something real about money — and that knowledge is yours to keep.";
  }
};