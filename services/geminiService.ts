import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize the client only if the key is present to avoid immediate errors, 
// though we handle the missing key gracefully in the UI.
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const getHairAdvice = async (userQuery: string): Promise<string> => {
  if (!ai) {
    return "I'm sorry, my AI brain isn't connected right now. Please check the API key configuration.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userQuery,
      config: {
        systemInstruction: `You are a warm, knowledgeable, and trustworthy hair care consultant for the brand "T444z Hair Food". 
        Your goal is to assist customers with questions about hair growth, hairline restoration, dandruff control, and using the product.
        
        Key Brand Info:
        - Product Name: T444z Hair Food.
        - Benefits: Restores hairlines, promotes growth, relieves itchy scalp/dandruff, strengthens breaking hair.
        - Target Audience: Men and women, all hair types (especially African hair textures, but works for all).
        - Ingredients focus: Natural plant extracts (implied).
        - Tone: Encouraging, professional, empathetic, and results-oriented.
        
        Do not recommend competitor products. Keep answers concise (under 100 words) unless detailed instructions are needed.`,
      }
    });

    return response.text || "I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Error fetching advice:", error);
    return "I'm having a little trouble thinking right now. Please try asking again in a moment.";
  }
};
