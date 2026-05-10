import { useState } from "react";

const questions = [
  {
    question: "Which hook manages state in React?",
    options: ["useRef", "useState", "useEffect", "useMemo"],
    answer: "useState",
  },
  {
    question: "Which CSS property changes text color?",
    options: ["font-style", "text-color", "color", "background"],
    answer: "color",
  },
  {
    question: "Which keyword declares variable in JS?",
    options: ["let", "define", "varr", "int"],
    answer: "let",
  },
];

function Quiz() {
  const [selected, setSelected] = useState({});
  const [score, setScore] = useState(null);

  const calculateScore = () => {
    let total = 0;

    questions.forEach((q, i) => {
      if (selected[i] === q.answer) total++;
    });

    setScore(total);
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">
        Frontend Quiz
      </h1>

      {questions.map((q, i) => (
        <div
          key={i}
          className="bg-slate-800 p-6 rounded-xl mb-6"
        >
          <h2 className="text-xl mb-4">
            {q.question}
          </h2>

          {q.options.map((option) => (
            <label
              key={option}
              className="block mb-2"
            >
              <input
                type="radio"
                name={i}
                value={option}
                onChange={() =>
                  setSelected({
                    ...selected,
                    [i]: option,
                  })
                }
              />{" "}
              {option}
            </label>
          ))}
        </div>
      ))}

      <button
        onClick={calculateScore}
        className="bg-green-600 px-6 py-3 rounded"
      >
        Submit Quiz
      </button>

      {score !== null && (
        <div className="mt-6 text-2xl font-bold">
          Score: {score}/{questions.length}
        </div>
      )}
    </div>
  );
}

export default Quiz;