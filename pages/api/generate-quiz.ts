import type { NextApiRequest, NextApiResponse } from "next";
import { openai } from "../../utils/openai";


export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { topic, difficulty, type, numQuestions } = req.body;

    // Build the prompt
    const prompt = `Generate ${numQuestions} ${difficulty} difficulty ${type} computer science quiz questions about ${topic}.
    Return them in JSON format like this:
    [
      { "question": "string", "options": ["A","B","C","D"], "answer": "string", "explanation": "string" }
    ]`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    // Send back the result
    const content = completion.choices[0].message?.content;
    res.status(200).json({ quiz: content });
  } catch (error: any) {
    console.error("Error generating quiz:", error);
    res.status(500).json({ error: "Failed to generate quiz" });
  }
}



// Generate 5 medium difficulty multiple-choice questions about Binary Search.
// Return them in JSON format like this:
// [
//   {
//     "question": "string",
//     "options": ["A", "B", "C", "D"],
//     "answer": "string",
//     "explanation": "string"
//   }
// ]




