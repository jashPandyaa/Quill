import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey : process.env.GEMINI_API });

async function main(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
  });
  return response.text;
}

export default main;