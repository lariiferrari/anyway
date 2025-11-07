import { GoogleGenAI } from "@google/genai";

const getPizzaFact = async (): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY is not configured.");
  }
  
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: 'Me diga um fato divertido e curto sobre pizza, em português. Seja criativo e surpreendente.',
    });
    
    return response.text;
  } catch (error) {
    console.error("Error fetching pizza fact from Gemini API:", error);
    throw new Error("Failed to generate pizza fact.");
  }
};

export { getPizzaFact };