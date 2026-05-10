import { useState } from "react";
import questions from "../data/questions";

function CodingPractice() {
  const [solved, setSolved] = useState([]);

  const markSolved = (title) => {
    if (!solved.includes(title)) {
      setSolved([...solved, title]);
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">
        Coding Practice
      </h1>

      <div className="space-y-6">
        {questions.map((q, index) => (
          <div
            key={index}
            className="bg-slate-800 p-6 rounded-xl"
          >
            <h2 className="text-2xl font-bold">{q.title}</h2>

            <p className="text-sm text-gray-400 mb-2">
              {q.topic} • {q.difficulty}
            </p>

            <p className="mb-4">{q.problem}</p>

            <textarea
              placeholder="Write your approach here..."
              className="w-full p-3 rounded bg-slate-700 mb-4"
              rows="4"
            />

            <button
              onClick={() => markSolved(q.title)}
              className="bg-green-600 px-4 py-2 rounded"
            >
              Mark Solved
            </button>

            {solved.includes(q.title) && (
              <p className="mt-3 text-green-400">
                Solved ✓
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CodingPractice;