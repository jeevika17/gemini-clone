import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

const MODEL_NAME = "gemini-2.5-flash";

async function runChat(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });
    console.log("Response:", response.text);
    return response.text;
  } catch (error) {
    console.error("Error:", error);
    return "Something went wrong!";
  }
}

export default runChat;
