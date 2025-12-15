import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateConceptArt = async (prompt: string, aspectRatio: string = "16:9"): Promise<string | null> => {
  if (!process.env.API_KEY) {
    console.error("API Key is missing");
    return null;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview', // High quality model for "World Class" art team
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio,
          imageSize: "1K"
        }
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};

export const expandLore = async (query: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "API Key is missing. Please configure your environment.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are the Lead Writer for the game "Lumina - The Christmas Glass". 
      Context: The game is a 3D platformer set in "The Forgotten Shelf". 
      Protagonist: Lumina, a spark from a match.
      Atmosphere: Melancholy but hopeful. 
      
      Answer the following question or expand on the lore based on the user's request: "${query}"`,
    });
    return response.text || "No response generated.";
  } catch (error) {
    console.error("Error generating text:", error);
    return "Failed to contact the Narrative Engine.";
  }
};