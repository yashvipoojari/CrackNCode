
import React, { useEffect, useMemo, useState } from "react";
import { supabase } from "../supabase";
import { useTheme } from "../context/ThemeContext";
import "../styles/Analytics.css";

function getScore(report) {
  if (!report) return null;

  const value = Number(
    report.overallScore ??
    report.overall_score ??
    report.score
  );

  return Number.isFinite(value) ? value : null;
}

function getAnswers(record) {
  if (Array.isArray(record.answers)) return record.answers;

  if (typeof record.answers === "string") {
    try {
      const parsed = JSON.parse(record.answers);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  return [];
}

function getReport(record) {
  if (!record.report) return null;
  if (typeof record.report === "object") return record.report;

  try {
    return JSON.parse(record.report);
  } catch {
    return null;
  }
}

function getQuestion(item) {
  return (
    item.question ||
    item.questionText ||
    item.question_text ||
    "Question"
  );
}

function getAnswer(item) {
  return (
    item.answer ||
    item.transcript ||
    item.userAnswer ||
    item.user_answer ||
    item.response ||
    "No saved answer."
  );
}

function getEvaluation(item) {
  return item.evaluation || item.feedback || item;
}

function formatDate(value) {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return date.toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/* ---------------- PERFORMANCE GRAPH ---------------- */

function ProgressChart({
  records,
  textColor,
  mutedColor,
  borderColor,
  accent,
}) {
  const scores = records
    .map((record) => ({
      score: getScore(getReport(record)),
      date: record.created_at,
    }))
    .filter((item) => item.score !== null)
    .reverse();

  if (scores.length === 0) {
    return (
      <div className="analytics-empty-chart">
        Complete a resume-based interview to see your progress graph.
      </div>
    );
  }

  const width = 760;
  const height = 300;

  const left = 48;
  const right = 25;
  const top = 25;
  const bottom = 48;

  const chartWidth = width - left - right;
  const chartHeight = height - top - bottom;

  const x = (index) =>
    scores.length === 1
      ? left + chartWidth / 2
      : left + (index / (scores.length - 1)) * chartWidth;

  const y = (score) =>
    top +
    chartHeight -
    (Math.max(0, Math.min(100, score)) / 100) * chartHeight;

  const points = scores
    .map((item, index) => `${x(index)},${y(item.score)}`)
    .join(" ");

  return (
    <div className="analytics-chart-wrap">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="analytics-chart"
        role="img"
        aria-label="Interview score progress graph"
      >
        {[0, 25, 50, 75, 100].map((value) => (
          <g key={value}>
            <line
              x1={left}
              x2={width - right}
              y1={y(value)}
              y2={y(value)}
              stroke={borderColor}
              strokeDasharray="5 5"
            />

            <text
              x={left - 12}
              y={y(value) + 4}
              textAnchor="end"
              fill={mutedColor}
              fontSize="12"
            >
              {value}
            </text>
          </g>
        ))}

        {scores.length > 1 && (
          <polyline
            points={points}
            fill="none"
            stroke={accent}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {scores.map((item, index) => (
          <g key={`${item.date}-${index}`}>
            <circle
              cx={x(index)}
              cy={y(item.score)}
              r="6"
              fill={accent}
              stroke={textColor}
              strokeWidth="2"
            />

            <text
              x={x(index)}
              y={height - 18}
              textAnchor="middle"
              fill={mutedColor}
              fontSize="12"
            >
              {index + 1}
            </text>

            <text
              x={x(index)}
              y={y(item.score) - 13}
              textAnchor="middle"
              fill={textColor}
              fontSize="12"
              fontWeight="600"
            >
              {item.score}%
            </text>
          </g>
        ))}
      </svg>

      <div className="analytics-chart-legend">
        <span>Interview number</span>
        <span>Score out of 100</span>
      </div>
    </div>
  );
}

/* ---------------- STAT CARD ---------------- */

function StatCard({ label, value, color, theme }) {
  return (
    <div
      className="analytics-stat-card"
      style={{
        background: theme.cardBg,
        borderColor: theme.border,
      }}
    >
      <span>{label}</span>
      <strong style={{ color: color || theme.text }}>
        {value}
      </strong>
    </div>
  );
}

/* ---------------- SCORE DISPLAY ---------------- */

function ScoreValue({ label, value, color }) {
  if (value === undefined || value === null || value === "") {
    return null;
  }

  return (
    <div className="analytics-score-item">
      <span>{label}</span>
      <strong style={{ color }}>{value}/100</strong>
    </div>
  );
}

/* ---------------- INTERVIEW HISTORY CARD ---------------- */

function InterviewCard({ record, index, theme }) {
  const [expanded, setExpanded] = useState(false);

  const report = getReport(record);
  const answers = getAnswers(record);
  const score = getScore(report);

  const completed = Boolean(report) && answers.length > 0;

  const scoreColor =
    score === null
      ? theme.subtext
      : score >= 75
      ? "#22a06b"
      : score >= 50
      ? "#d69e36"
      : "#dc6464";

  return (
    <section
      className="analytics-interview-card"
      style={{
        background: theme.cardBg,
        borderColor: theme.border,
        color: theme.text,
      }}
    >
      <div className="analytics-interview-heading">
        <div>
          <div className="analytics-interview-title">
            Resume Interview #{index}
          </div>

          <div className="analytics-muted">
            {record.resume_name || "Resume interview"} ·{" "}
            {formatDate(record.created_at)}
          </div>
        </div>

        <span
          className={`analytics-status ${
            completed ? "completed" : "incomplete"
          }`}
        >
          {completed ? "Completed" : "Incomplete"}
        </span>
      </div>

      <div className="analytics-interview-summary">
        <div>
          <div className="analytics-muted">Overall score</div>
          <div
            className="analytics-interview-score"
            style={{ color: scoreColor }}
          >
            {score === null ? "—" : `${score}/100`}
          </div>
        </div>

        <div>
          <div className="analytics-muted">Questions answered</div>
          <div className="analytics-summary-value">
            {answers.length}
          </div>
        </div>

        <button
          type="button"
          className="analytics-view-button"
          onClick={() => setExpanded((current) => !current)}
          style={{
            background: theme.accent,
            color: "#ffffff",
          }}
        >
          {expanded ? "Hide details" : "View details"}
        </button>
      </div>

      {expanded && (
        <div className="analytics-details">
          {report && (
            <>
              <h3>Overall AI assessment</h3>

              {report.summary && (
                <p className="analytics-report-summary">
                  {report.summary}
                </p>
              )}

              <div className="analytics-score-grid">
                <ScoreValue
                  label="Correctness"
                  value={report.correctness}
                  color={scoreColor}
                />

                <ScoreValue
                  label="Concept understanding"
                  value={report.conceptUnderstanding}
                  color={scoreColor}
                />

                <ScoreValue
                  label="Clarity"
                  value={report.clarity}
                  color={scoreColor}
                />

                <ScoreValue
                  label="Communication"
                  value={report.communication}
                  color={scoreColor}
                />

                <ScoreValue
                  label="Confidence indicators"
                  value={
                    typeof report.confidenceIndicators === "object"
                      ? report.confidenceIndicators?.score
                      : report.confidenceIndicators
                  }
                  color={scoreColor}
                />
              </div>

              {Array.isArray(report.strengths) &&
                report.strengths.length > 0 && (
                  <div className="analytics-feedback-block">
                    <h4>Strengths</h4>
                    <ul>
                      {report.strengths.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

              {Array.isArray(report.areasToImprove) &&
                report.areasToImprove.length > 0 && (
                  <div className="analytics-feedback-block">
                    <h4>Areas to improve</h4>
                    <ul>
                      {report.areasToImprove.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
            </>
          )}

          <h3>Questions and answers</h3>

          {answers.length === 0 ? (
            <p className="analytics-muted">
              No saved question-and-answer details were found.
            </p>
          ) : (
            answers.map((item, questionIndex) => {
              const evaluation = getEvaluation(item);
              const answer = getAnswer(item);

              return (
                <div
                  className="analytics-question-card"
                  key={questionIndex}
                >
                  <div className="analytics-question-number">
                    QUESTION {questionIndex + 1}
                  </div>

                  <h4>{getQuestion(item)}</h4>

                  <div className="analytics-answer-label">
                    Your answer
                  </div>

                  <p className="analytics-answer-text">
                    {answer}
                  </p>

                  {evaluation && (
                    <div className="analytics-evaluation">
                      <div className="analytics-evaluation-heading">
                        AI evaluation
                      </div>

                      <div className="analytics-score-grid">
                        <ScoreValue
                          label="Correctness"
                          value={evaluation.correctness}
                          color={scoreColor}
                        />

                        <ScoreValue
                          label="Relevance"
                          value={evaluation.relevance}
                          color={scoreColor}
                        />

                        <ScoreValue
                          label="Concept understanding"
                          value={evaluation.conceptUnderstanding}
                          color={scoreColor}
                        />

                        <ScoreValue
                          label="Clarity"
                          value={evaluation.clarity}
                          color={scoreColor}
                        />

                        <ScoreValue
                          label="Communication"
                          value={evaluation.communication}
                          color={scoreColor}
                        />

                        <ScoreValue
                          label="Confidence indicators"
                          value={
                            evaluation.confidenceIndicators?.score
                          }
                          color={scoreColor}
                        />
                      </div>

                      {evaluation.verdict && (
                        <p>
                          <strong>Verdict: </strong>
                          {evaluation.verdict}
                        </p>
                      )}

                      {evaluation.feedback && (
                        <p>
                          <strong>Feedback: </strong>
                          {evaluation.feedback}
                        </p>
                      )}

                      {evaluation.suggestedAnswer && (
                        <div className="analytics-suggested-answer">
                          <strong>Suggested answer</strong>
                          <p>{evaluation.suggestedAnswer}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}
    </section>
  );
}

/* ---------------- MAIN ANALYTICS PAGE ---------------- */

export default function Analytics() {
  const { theme: t } = useTheme();

  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadAnalytics() {
    setLoading(true);
    setError("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user) {
        throw new Error("Please sign in to view your analytics.");
      }

      const { data, error: queryError } = await supabase
        .from("resume_interviews")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (queryError) throw queryError;

      setRecords(data || []);
    } catch (err) {
      console.error("Analytics loading error:", err);
      setError(err.message || "Could not load interview analytics.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAnalytics();
  }, []);

  const completedRecords = useMemo(() => {
    return records.filter((record) => {
      const report = getReport(record);
      const answers = getAnswers(record);
      return Boolean(report) && answers.length > 0;
    });
  }, [records]);

  const averageScore = useMemo(() => {
    const scores = completedRecords
      .map((record) => getScore(getReport(record)))
      .filter((score) => score !== null);

    if (!scores.length) return null;

    return Math.round(
      scores.reduce((sum, score) => sum + score, 0) /
        scores.length
    );
  }, [completedRecords]);

  const improvement = useMemo(() => {
    const chronological = [...completedRecords].reverse();

    const scored = chronological
      .map((record) => getScore(getReport(record)))
      .filter((score) => score !== null);

    if (scored.length < 2) return null;

    return scored[scored.length - 1] - scored[0];
  }, [completedRecords]);

  return (
    <div
      className="analytics-page"
      style={{
        background: t.bg,
        color: t.text,
      }}
    >
      <div className="analytics-page-header">
        <div>
          <h1>Interview Analytics</h1>
          <p>
            Track your resume-based interview performance and review
            your previous answers.
          </p>
        </div>

        <button
          type="button"
          className="analytics-refresh-button"
          onClick={loadAnalytics}
          disabled={loading}
          style={{
            background: t.cardBg,
            color: t.text,
            borderColor: t.border,
          }}
        >
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {loading ? (
        <div className="analytics-message" style={{ color: t.subtext }}>
          Loading your interview analytics...
        </div>
      ) : error ? (
        <div className="analytics-error">{error}</div>
      ) : (
        <>
          {/* LEFT STATS + RIGHT GRAPH */}
          <div className="analytics-overview">
            <div className="analytics-stats-grid">
              <StatCard
                label="Completed interviews"
                value={completedRecords.length}
                theme={t}
              />

              <StatCard
                label="Average score"
                value={averageScore === null ? "—" : `${averageScore}%`}
                theme={t}
              />

              <StatCard
                label="Score improvement"
                value={
                  improvement === null
                    ? "—"
                    : `${improvement > 0 ? "+" : ""}${improvement}%`
                }
                color={
                  improvement === null
                    ? t.text
                    : improvement >= 0
                    ? "#22a06b"
                    : "#dc6464"
                }
                theme={t}
              />
            </div>

            <section
              className="analytics-panel"
              style={{
                background: t.cardBg,
                borderColor: t.border,
              }}
            >
              <div className="analytics-section-heading">
                <div>
                  <h2>Performance progress</h2>
                  <p style={{ color: t.subtext }}>
                    Your overall score across completed interviews
                  </p>
                </div>
              </div>

              <ProgressChart
                records={completedRecords}
                textColor={t.text}
                mutedColor={t.subtext}
                borderColor={t.border}
                accent={t.accent}
              />
            </section>
          </div>

          {/* INTERVIEW HISTORY */}
          <section className="analytics-history-section">
            <div className="analytics-section-heading">
              <div>
                <h2>Interview history</h2>
                <p style={{ color: t.subtext }}>
                  Select an interview to view its questions, answers,
                  scores and AI feedback.
                </p>
              </div>
            </div>

            {records.length === 0 ? (
              <div
                className="analytics-empty"
                style={{
                  background: t.cardBg,
                  borderColor: t.border,
                  color: t.subtext,
                }}
              >
                No resume-based interviews have been saved yet.
                Complete an interview to see your analytics here.
              </div>
            ) : (
              records.map((record, index) => (
                <InterviewCard
                  key={record.id || `${record.created_at}-${index}`}
                  record={record}
                  index={records.length - index}
                  theme={t}
                />
              ))
            )}
          </section>
        </>
      )}
    </div>
  );
}
