import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateArtImage(prompt: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Act as a creative prompt engineer. Expand this simple art prompt into a highly detailed artistic description for a futuristic digital masterpiece. Prompt: ${prompt}`
  });
  return response.text;
}

export async function getSmartPalette(description: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Based on this description of an artwork, suggest a hex-coded color palette of 5 harmonious colors in JSON format. Description: ${description}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
      },
    }
  });
  
  try {
    const text = response.text;
    return JSON.parse(text || "[]");
  } catch (e) {
    return ["#6366f1", "#a855f7", "#ec4899", "#f43f5e", "#f59e0b"];
  }
}

export async function enhanceSketch(sketchDescription: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Enhance this simple sketch concept into a professional artistic vision. Concept: ${sketchDescription}`
  });
  return response.text;
}
