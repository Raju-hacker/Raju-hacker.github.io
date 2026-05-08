import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateExamQuestions(prompt: string) {
  const fullPrompt = `
    You are an expert academic test creator. 
    Based on the following request, generate a list of exam questions.
    
    Request: ${prompt}
    
    Ensure questions are appropriate for the specified class and difficulty.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: fullPrompt,
      config: {
        responseMimeType: "application/json",
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING },
              options: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctAnswer: { type: Type.STRING },
              type: { type: Type.STRING, enum: ["mcq", "short-answer"] },
              marks: { type: Type.NUMBER }
            },
            required: ["text", "correctAnswer", "type", "marks"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from AI");
    
    return JSON.parse(text);
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw new Error("Failed to generate questions. Please try again.");
  }
}
