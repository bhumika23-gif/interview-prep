import { useState } from "react";

function HRPractice() {
  const question =
    "Tell me about yourself.";

  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");

  const evaluateAnswer = () => {
    if (!answer.trim()) {
      setFeedback("Please write your answer first.");
      return;
    }

    setFeedback(`
Confidence: Good

Clarity: Strong

Suggestions:
• Add more specific achievements
• Be concise
• Mention career goals clearly
• Sound more confident
    `);
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">
        HR Interview Practice
      </h1>

      <div className="bg-slate-800 p-6 rounded-xl mb-6">
        <h2 className="text-2xl mb-2">Question</h2>
        <p>{question}</p>
      </div>

      <textarea
        rows="8"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Write your answer..."
        className="w-full p-4 rounded bg-slate-800 mb-4"
      />

      <button
        onClick={evaluateAnswer}
        className="bg-purple-600 px-6 py-3 rounded"
      >
        Evaluate Answer
      </button>

      {feedback && (
        <div className="bg-slate-800 p-6 rounded-xl mt-6 whitespace-pre-line">
          <h2 className="text-2xl mb-4">Evaluation</h2>
          <p>{feedback}</p>
        </div>
      )}
    </div>
  );
}

export default HRPractice;