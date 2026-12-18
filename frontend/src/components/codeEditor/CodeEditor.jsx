import React, { useRef, useState } from "react";
import Editor, { loader } from "@monaco-editor/react";
import * as monaco from "monaco-editor";
import "../../styles/editor.css";

// Load Monaco from the locally installed package instead of a CDN.
loader.config({ monaco });

const LANGUAGES = [
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "cpp", label: "C++" },
  { value: "javascript", label: "JavaScript" }
];

const MONACO_LANGUAGES = {
  python: "python",
  java: "java",
  cpp: "cpp",
  javascript: "javascript"
};

function CodeEditor({
  initialCode = "",
  language = "",
  onCodeChange,
  onLanguageChange,
  onRun,
  isRunning = false,
  readOnly = false,
  appTheme = "dark"
}) {
  const [code, setCode] = useState(initialCode || "");
  const editorRef = useRef(null);

  const handleChange = (value) => {
    const nextCode = value ?? "";

    setCode(nextCode);
    onCodeChange?.(nextCode);
  };

  const handleLanguageChange = (event) => {
    const nextLanguage = event.target.value;

    if (LANGUAGES.some((item) => item.value === nextLanguage)) {
      onLanguageChange?.(nextLanguage);
    }
  };

  const handleReset = () => {
    setCode(initialCode || "");
    onCodeChange?.(initialCode || "");
    editorRef.current?.focus();
  };

  const handleEditorMount = (editor) => {
    editorRef.current = editor;
  };

  return (
    <div
      className={`code-editor monaco-code-editor ${
        appTheme === "light" ? "editor-light" : "editor-dark"
      }`}
    >
      <div className="editor-topbar">
        <div className="editor-heading">
          <span className="editor-code-icon">&lt;/&gt;</span>
          <strong>Code</strong>
        </div>

        <span className="editor-collapse-icon">⌃</span>
      </div>

      <div className="editor-toolbar">
        <div className="editor-language-controls">
          <select
            className="language-select"
            value={language || ""}
            onChange={handleLanguageChange}
            aria-label="Programming language"
          >
            <option value="" disabled>
              Choose Programming Language
            </option>

            {LANGUAGES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

          <span className="editor-lock">Auto</span>
        </div>

        <div className="editor-toolbar-actions">
          <button
            type="button"
            onClick={handleReset}
            title="Reset code"
          >
            ↶
          </button>

          <button
            type="button"
            className="editor-run-icon"
            disabled={isRunning || !language}
            onClick={() => onRun?.()}
            title="Run code"
          >
            {isRunning ? "..." : "▶"}
          </button>
        </div>
      </div>

      <div className="monaco-editor-container">
        <Editor
          height="520px"
          language={MONACO_LANGUAGES[language] || "plaintext"}
          theme={appTheme === "light" ? "vs" : "vs-dark"}
          value={code}
          onChange={handleChange}
          onMount={handleEditorMount}
          options={{
            readOnly,
            automaticLayout: true,
            minimap: { enabled: false },
            fontSize: 14,
            lineHeight: 24,
            fontFamily: 'Consolas, "Courier New", monospace',
            lineNumbers: "on",
            lineNumbersMinChars: 3,
            glyphMargin: false,
            folding: true,
            scrollBeyondLastLine: false,
            wordWrap: "off",
            tabSize: 4,
            insertSpaces: true,
            autoIndent: "full",
            formatOnPaste: true,
            formatOnType: true,
            cursorBlinking: "blink",
            cursorStyle: "line",
            cursorWidth: 2,
            renderLineHighlight: "line",
            guides: {
              indentation: true,
              bracketPairs: true
            },
            padding: {
              top: 12,
              bottom: 12
            },
            scrollbar: {
              verticalScrollbarSize: 10,
              horizontalScrollbarSize: 10
            }
          }}
        />
      </div>

      <div className="editor-footer">
        <span>{readOnly ? "Read only" : "Ready"}</span>
        <span>{code.split("\n").length} lines</span>
      </div>
    </div>
  );
}

export default CodeEditor;