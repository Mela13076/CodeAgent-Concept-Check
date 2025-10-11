// utils/openai.ts
import OpenAI from "openai";

// Create and export a single OpenAI client
export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // safe to use only on server
});
