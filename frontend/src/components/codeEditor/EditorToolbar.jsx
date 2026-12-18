
import React from "react";

const LANGUAGES = [
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "cpp", label: "C++" },
  { value: "javascript", label: "JavaScript" }
];

function EditorToolbar({
  language,
  onLanguageChange,
  onRun,
  onReset,
  isRunning = false,
  theme = "dark",
  onThemeChange
}) {
  return (
    <div className="editor-toolbar">
      <div className="toolbar-left">
        <span className="toolbar-title">Code Editor</span>

        <div className="language-selector-wrapper">
          <label htmlFor="editor-language">Language</label>

          <select
            id="editor-language"
            className="language-select"
            value={language}
            onChange={(event) =>
              onLanguageChange(event.target.value)
            }
          >
            {LANGUAGES.map((item) => (
              <option value={item.value} key={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        {onThemeChange && (
          <button
            type="button"
            className="toolbar-button"
            onClick={onThemeChange}
          >
            {theme === "dark" ? "Light theme" : "Dark theme"}
          </button>
        )}
      </div>

      <div className="toolbar-right">
        <button
          type="button"
          className="toolbar-button"
          onClick={onReset}
        >
          Reset
        </button>

        <button
          type="button"
          className="run-button"
          onClick={onRun}
          disabled={isRunning}
        >
          {isRunning ? "Running..." : "▶ Run Code"}
        </button>
      </div>
    </div>
  );
}

export default EditorToolbar;
