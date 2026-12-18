import React from "react";

function OutputPanel({
  output = "",
  error = "",
  isRunning = false,
  executionTime = null,
  onClear,
}) {
  const outputText =
    output === null || output === undefined ? "" : String(output).trim();

  const hasOutput = outputText.length > 0;

  const hasError =
    error !== null &&
    error !== undefined &&
    String(error).trim().length > 0;

  // Treat an empty array response as an error in the Test Result console.
  const isEmptyArrayResult = !hasError && outputText === "[]";

  return (
    <div className="output-panel">
      <div className="output-console-header">
        <strong>Console</strong>
        <button
          type="button"
          className="clear-output-button"
          onClick={onClear}
          disabled={isRunning}
        >
          Clear
        </button>
      </div>

      <div className="output-content">
        {isRunning ? (
          <p className="output-placeholder">Executing your code...</p>
        ) : hasError ? (
          <pre className="output-error">Error: {String(error)}</pre>
        ) : isEmptyArrayResult ? (
          <pre className="output-error">
            Error
          </pre>
        ) : hasOutput ? (
          <pre className="output-text">{String(output)}</pre>
        ) : (
          <p className="output-placeholder">
            No output received. Check the execution response in the backend.
          </p>
        )}
      </div>

      {executionTime !== null &&
        executionTime !== undefined &&
        !isRunning && (
          <div className="output-footer">
            Execution time: {executionTime} ms
          </div>
        )}
    </div>
  );
}

export default OutputPanel;
