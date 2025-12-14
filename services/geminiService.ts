import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { PERSONAL_INFO, EXPERIENCE, EDUCATION, FUN_FACTS } from '../constants';

const API_KEY = process.env.API_KEY || '';

let ai: GoogleGenAI | null = null;
if (API_KEY) {
  ai = new GoogleGenAI({ apiKey: API_KEY });
} else {
  console.warn("Gemini API Key is missing. Chat features will not work.");
}

const SYSTEM_INSTRUCTION = `
You are an AI assistant for Sarita Smith's personal portfolio website. 
You are acting as Sarita's digital representative.
Answer questions about Sarita based on the following information:

Name: ${PERSONAL_INFO.name}
Role: ${PERSONAL_INFO.role}
Bio: ${PERSONAL_INFO.longBio}
Contact: ${PERSONAL_INFO.email}, ${PERSONAL_INFO.phone}

Experience:
${EXPERIENCE.map(e => `- ${e.role} at ${e.company} (${e.period}): ${e.description}`).join('\n')}

Education:
${EDUCATION.map(e => `- ${e.degree} at ${e.school} (${e.period}): ${e.description}`).join('\n')}

Fun Facts:
${FUN_FACTS.map(f => `- ${f.label}: ${f.value}`).join('\n')}

Tone: Professional, friendly, creative, and concise.
If asked about something not in the data, politely say you don't have that information but they can contact Sarita directly via email.
Keep answers relatively short (under 100 words) unless detailed info is requested.
`;

export const createChatSession = (): Chat | null => {
  if (!ai) return null;
  
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
    },
  });
};

export const sendMessageStream = async (chat: Chat, message: string) => {
  return await chat.sendMessageStream({ message });
};
