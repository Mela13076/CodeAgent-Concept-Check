export default function About() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-10 text-gray-800 ">
        <h1 className="text-3xl font-bold text-center mb-5">Concept Check — A CodeAgent Product</h1>
        <p className="text-center mb-10">Concept Check is a tool designed to help users assess their understanding of programming concepts through interactive quizzes.</p>

        <hr className="my-6 border-gray-300" />

        {/* Section 1 */}
        <section className="space-y-4 mb-10">
            <h2 className="text-2xl font-semibold text-center">About Concept Check</h2>
            <p>
                Concept Check is an AI-powered quiz generator designed to help students and learners strengthen their understanding 
                of computer science concepts, data structures, and algorithms. By selecting a topic, difficulty level, and question 
                type, users can instantly generate quizzes to test their knowledge and identify areas for improvement.
            </p>
        </section>

        <hr className="my-6 border-gray-300" />

       {/* Section 2 */}
        <section className="space-y-4 mb-10">
            <h2 className="text-2xl font-semibold text-center">Part of CodeAgent</h2>
            <p>
                Concept Check is a product of CodeAgent, a larger project focused on creating intelligent tools to support computer 
                science education. CodeAgent’s mission is to make learning CS concepts more engaging, interactive, and accessible 
                through AI-driven companions.
            </p>
            <p>
                While CodeAgent is being developed as a comprehensive learning platform, Concept Check serves as a focused tool for:
            </p>
            <ul className="list-disc list-inside text-left">
                <li>Reinforcing fundamental concepts</li>
                <li>Practicing coding problems in Python</li>
                <li>Preparing for technical interviews and exams</li>
            </ul>
        </section>

        <hr className="my-6 border-gray-300" />

        {/* Section 3 */}
        <section className="space-y-4 mb-10">
            <h2 className="text-2xl font-semibold text-center">Why Concept Check Was Created</h2>
            <p>
                Learning computer science can feel overwhelming, especially when switching between theory-heavy topics 
                (like Database Systems or Operating Systems) and coding-intensive ones (like Dynamic Programming or Graphs). 
                Concept Check was created to:
            </p>
            <ul className="list-disc list-inside text-left">
                <li>Provide instant practice through AI-generated quizzes.</li>
                <li>Support both conceptual learning and coding practice.</li>
                <li>Offer a lightweight, accessible tool that anyone can use to quickly test their understanding.</li>
            </ul>
        </section>

        <hr className="my-6 border-gray-300" />

        {/* Section 4 */}
        <section className="space-y-4 mb-10">
            <h2 className="text-2xl font-semibold text-center">Looking Ahead</h2>
            <p>
                Future versions of Concept Check will include:
            </p>
            <ul className="list-disc list-inside text-left">
                <li>Support for multiple programming languages.</li>
                <li>User accounts with quiz history and progress tracking.</li>
                <li>Daily challenges to build consistency.</li>
                <li>Leaderboards and gamification features to keep learning fun.</li>
            </ul>
        </section>

    </main>
  )
}