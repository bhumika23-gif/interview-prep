import { useState } from "react";

function ResumeReview() {
  const [resume, setResume] = useState("");
  const [feedback, setFeedback] = useState("");

  const analyzeResume = () => {
    if (!resume.trim()) {
      setFeedback("Please paste your resume first.");
      return;
    }

    setFeedback(`
• Add more measurable achievements

• Use stronger action verbs

• Mention technical skills clearly

• Improve ATS-friendly formatting

• Highlight projects with technologies used
    `);
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">
        Resume Review
      </h1>

      <textarea
        rows="10"
        value={resume}
        onChange={(e) => setResume(e.target.value)}
        placeholder="Paste your resume here..."
        className="w-full p-4 rounded bg-slate-800 mb-4"
      />

      <button
        onClick={analyzeResume}
        className="bg-blue-600 px-6 py-3 rounded"
      >
        Analyze Resume
      </button>

      {feedback && (
        <div className="bg-slate-800 p-6 rounded-xl mt-6 whitespace-pre-line">
          <h2 className="text-2xl mb-4">Feedback</h2>
          <p>{feedback}</p>
        </div>
      )}
    </div>
  );
}

export default ResumeReview;