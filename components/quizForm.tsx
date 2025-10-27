"use client";
import { useState } from "react";
import { categories } from "@/lib/categories";
export default function QuizForm() {
  const [category, setCategory] = useState("");
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [numQuestions, setNumQuestions] = useState(10);
  const [questionType, setQuestionType] = useState("Multiple Choice");


  //Build Form UI: Topic input, Difficulty dropdown, # Questions slider, Question Type selector, Conditional Language dropdown.
  return (
    

    <div >
      <form className="flex flex-col gap-4 max-w-md mx-auto p-4 border rounded-lg shadow">

        <h2 className="text-xl font-semibold mb-4">Create Your Quiz</h2>
        
        
        <select>
          {categories.map((category) => (
            <optgroup key={category.name} label={category.name}>
              {category.subtopics.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        

        <label className="flex flex-col">
          Topic:
          <input type="text" className="mt-1 p-2 border rounded" placeholder="Enter quiz topic" />
        </label>

        <label className="flex flex-col">
          Difficulty:
          <select className="mt-1 p-2 border rounded">
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </label>

        <label className="flex flex-col">
          Number of Questions:
          <input type="range" min="1" max="20" defaultValue="10" className="mt-1" />
        </label>
        
        <label className="flex flex-col">
          Question Type:
          <select className="mt-1 p-2 border rounded">
            <option>Multiple Choice</option>
            <option>True/False</option>
            <option>Short Answer</option>
          </select>
        </label>

      </form>
    </div>
  )
}

