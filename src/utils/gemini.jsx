import { GoogleGenAI } from "@google/genai";

const genai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_KEY,
  dangerouslyAllowBrowser: true,
});

export default genai;