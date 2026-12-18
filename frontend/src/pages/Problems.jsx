import React, { useMemo, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import problems from "../data/problems";
import { useTheme } from "../context/ThemeContext";
import "../styles/problems.css";

function Problems() {
  const navigate = useNavigate();
  const location = useLocation();
  const { themeName } = useTheme();

  // The route flag keeps Exam Mode ON between problems until manually switched off.
  const examMode = new URLSearchParams(location.search).get("exam") === "1";
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [topic, setTopic] = useState("All");
  const topics = useMemo(
    () => ["All", ...new Set(problems.map((p) => p.topic))],
    []
  );

  const filteredProblems = useMemo(() => {
    return problems.filter((problem) => {
      const searchText = search.toLowerCase();
      const matchesSearch =
        problem.title.toLowerCase().includes(searchText) ||
        String(problem.problemNumber).includes(search) ||
        problem.id.toLowerCase().includes(searchText);

      const matchesDifficulty =
        difficulty === "All" || problem.difficulty === difficulty;
      const matchesTopic = topic === "All" || problem.topic === topic;
      return matchesSearch && matchesDifficulty && matchesTopic;
    });
  }, [search, difficulty, topic]);

  const handleExamModeToggle = () => {
    navigate(examMode ? "/problems" : "/problems?exam=1", {
      replace: true,
    });
  };

  const handleProblemAction = (problem) => {
    navigate(
      `/coding/${problem.id}${examMode ? "?exam=1&restart=1" : ""}`
    );
  };

  return (
    <div
      className={`problems-page ${
        themeName === "light" ? "theme-light" : "theme-dark"
      }`}
    >

      <div className="problems-heading">
        <div>
          <h1>Practice Questions</h1>
          <p>
            {examMode
              ? "Exam Mode is ON. Choose a question to start a timed attempt."
              : "Choose a problem and start practising."}
          </p>
        </div>

 

        <div className="problems-heading-actions">
          <div className="problem-count">{problems.length} Questions</div>
          <button
            type="button"
            className={`exam-mode-toggle ${examMode ? "is-on" : "is-off"}`}
            onClick={handleExamModeToggle}
            aria-pressed={examMode}
          >
            Exam Mode: {examMode ? "ON" : "OFF"}
          </button>
        </div>
      </div>

 

      <div className="problem-filters">
        <input
          type="text"
          placeholder="Search by problem name or number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="All">All Difficulties</option>
         <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

        <select value={topic} onChange={(e) => setTopic(e.target.value)}>
          {topics.map((item) => (

            <option value={item} key={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="problems-table">
        <div className="problem-table-header">
          <span>Number</span>
          <span>Question</span>
          <span>Topic</span>
          <span>Difficulty</span>
          <span>Action</span>
        </div>

        {filteredProblems.map((problem, index) => (
          <div className="problem-row" key={problem.id}>
            <span>#{problem.problemNumber || index + 1}</span>
            <strong>{problem.title}</strong>
            <span>{problem.topic}</span>
            <span
              className={`problem-difficulty ${problem.difficulty.toLowerCase()}`}
            >
              {problem.difficulty}
            </span>
            <button
              type="button"
              className="problem-action-button"
              onClick={() => handleProblemAction(problem)}
            >

              {examMode ? "Start Exam" : "Solve"}
            </button>
          </div>
        ))}
        {filteredProblems.length === 0 && (
          <p className="no-problems">No matching problems found.</p>
        )}
      </div>
    </div>
  );
}

export default Problems;