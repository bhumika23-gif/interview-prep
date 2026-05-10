import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import CodingPractice from "./pages/CodingPractice";
import ResumeReview from "./pages/ResumeReview";
import HRPractice from "./pages/HRPractice";
import Quiz from "./pages/Quiz";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-900 text-white">
        <nav className="flex gap-6 p-5 bg-slate-800 shadow-lg sticky top-0">
          <Link className="hover:text-blue-400" to="/">
            Dashboard
          </Link>
          <Link className="hover:text-blue-400" to="/coding">
            Coding
          </Link>
          <Link className="hover:text-blue-400" to="/resume">
            Resume
          </Link>
          <Link className="hover:text-blue-400" to="/hr">
            HR
          </Link>
          <Link className="hover:text-blue-400" to="/quiz">
            Quiz
          </Link>
        </nav>

        <div className="p-10">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/coding" element={<CodingPractice />} />
            <Route path="/resume" element={<ResumeReview />} />
            <Route path="/hr" element={<HRPractice />} />
            <Route path="/quiz" element={<Quiz />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
