# 🧠 Concept Check  
*A product of CodeAgent – AI-powered quizzes for computer science learners*

---

## 📖 Overview  
**Concept Check** is an AI-powered quiz generator designed to help students, developers, and interview preppers practice and reinforce their knowledge of **computer science concepts**, **data structures & algorithms (DSA)**, and **programming fundamentals**.  

This project is a sub-tool of **CodeAgent**, a broader initiative aimed at building intelligent, AI-driven companions for computer science education. While CodeAgent focuses on providing a full learning ecosystem, **Concept Check** delivers a focused and interactive way to:  
- Test your knowledge.  
- Reinforce theory.  
- Practice coding problems.  
- Prepare for technical interviews.  

---

## 🚀 Features  
- **Custom Quiz Generator** – Select a topic, difficulty, and number of questions.  
- **Supports Multiple Question Types:**  
  - *Multiple Choice Questions (MCQ)* – With instant correct/incorrect feedback.  
  - *Coding Questions (Python)* – With short-answer reveal.  
- **Dynamic Form:** Programming language option only appears when coding questions are selected.  
- **AI-Powered Generation:** Uses the OpenAI API to create custom, high-quality questions.  
- **Answer Explanations:** Each question includes reasoning behind the correct answer.  
- **Clean UI/UX:** Built with TailwindCSS for a simple, modern design.  
- **Extensible:** Built with scalability in mind to integrate into the larger CodeAgent ecosystem.  

---

## 📂 Project Structure  
```bash
concept-check/
 ├── app/
 │   ├── layout.tsx            # global layout (header/nav)
 │   ├── page.tsx              # landing page
 │   ├── quiz-form/
 │   │   └── page.tsx          # quiz form page
 │   ├── quiz-display/
 │   │   └── page.tsx          # quiz results page
 │   └── globals.css           # Tailwind styles
 │
 ├── components/
 │   ├── QuizForm.tsx          # form UI
 │   ├── QuestionCard.tsx      # display questions
 │   ├── Layout.tsx            # optional wrapper
 │   └── Header.tsx            # navigation bar
 │
 ├── utils/
 │   └── openai.ts             # OpenAI SDK connection
 │
 ├── pages/api/
 │   └── generate-quiz.ts      # API route to generate quiz
 │
 ├── public/                   # static assets (logos, etc.)
 ├── .env.local                # API keys (ignored by Git)
 ├── package.json
 ├── tsconfig.json
 ├── tailwind.config.js
 └── README.md
```



## 🛠️ Tech Stack

* **Frontend:** Next.js (App Router), React, TypeScript, TailwindCSS
* **Backend API Routes:** Next.js (Pages Router under `/pages/api`)
* **AI Integration:** OpenAI Node SDK (`gpt-4o-mini`)
* **Utilities:**

  * `utils/openai.ts` – central OpenAI client setup
  * Environment variables stored in `.env.local`

---

## 📖 How It Works

1. User fills out the **quiz form** (topic, difficulty, # of questions, type of question).
2. The frontend sends the request to `/api/generate-quiz`.
3. The API route calls **OpenAI API** with a structured prompt.
4. OpenAI generates questions in JSON format.
5. The app parses and renders questions as interactive quiz cards.
6. User selects answers → app checks correctness → explanation is shown.

---

## 🔮 Roadmap / Future Improvements

* [ ] **Authentication (Supabase)** – Save quiz history per user.
* [ ] **Daily Quiz Mode** – Automatically generate a new quiz each day.
* [ ] **Multi-language Support** – Coding questions in Python, Java, C++, etc.
* [ ] **Gamification** – Streaks, leaderboards, achievements.
* [ ] **Integration into CodeAgent** – Fully embed Concept Check into the CodeAgent ecosystem.

---

## ⚙️ Setup & Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/concept-check.git
cd concept-check
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add environment variables

Create a `.env.local` file in the root:

```bash
OPENAI_API_KEY=your_api_key_here
```

### 4. Run the development server

```bash
npm run dev
```

App will be running at:

```
http://localhost:3000
```

---

## 📌 Motivation

Concept Check was created to solve a common problem for CS students and interview preppers:

* Switching between **theory-heavy subjects** (like Database Systems, Operating Systems) and **coding-heavy topics** (like Dynamic Programming, Graphs) often leaves learners unsure of what they actually know.
* Concept Check provides **instant practice** and **explanations**, bridging the gap between passive study and active recall.

This project is both a **portfolio-ready demo** and a **real learning tool**, showcasing how AI can be used to personalize and accelerate computer science education.

---

## 👩‍💻 Author

**Amelia Trevino**

* 🎓 MSCS, Texas A\&M University–Kingsville
* 💼 Full-Stack Developer & Tech Fellow @ CodePath
* 🌐 [LinkedIn](https://linkedin.com/in/Mela13076) | [GitHub](https://github.com/Mela13076)



