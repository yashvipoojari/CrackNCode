
import React from "react";

const KEYWORDS = {
  python: [
    "def", "class", "return", "if", "else", "elif", "for",
    "while", "in", "not", "and", "or", "import", "from",
    "as", "try", "except", "finally", "with", "lambda",
    "pass", "break", "continue", "True", "False", "None",
    "print"
  ],

  java: [
    "public", "private", "protected", "static", "void",
    "int", "float", "double", "char", "boolean", "String",
    "class", "new", "return", "if", "else", "for", "while",
    "do", "switch", "case", "break", "continue", "try",
    "catch", "finally", "import", "package", "this", "super"
  ],

  cpp: [
    "int", "float", "double", "char", "bool", "void",
    "class", "public", "private", "protected", "return",
    "if", "else", "for", "while", "do", "switch", "case",
    "break", "continue", "include", "using", "namespace",
    "std", "const", "static", "new", "delete", "true", "false"
  ],

  javascript: [
    "const", "let", "var", "function", "return", "if",
    "else", "for", "while", "do", "class", "new", "this",
    "import", "export", "from", "default", "async", "await",
    "try", "catch", "throw", "true", "false", "null", "undefined"
  ]
};

function tokenizeLine(line, language) {
  const keywords = KEYWORDS[language] || KEYWORDS.python;

  const pattern =
    /(\/\/.*|#.*|\/\*.*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][\w$]*\b/g;

  const tokens = [];
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({
        text: line.slice(lastIndex, match.index),
        className: ""
      });
    }

    const token = match[0];
    let className = "";

    if (match[1]) {
      className = "token-comment";
    } else if (match[2]) {
      className = "token-string";
    } else if (keywords.includes(token)) {
      className = "token-keyword";
    } else if (/^\d/.test(token)) {
      className = "token-number";
    }

    tokens.push({ text: token, className });
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push({
      text: line.slice(lastIndex),
      className: ""
    });
  }

  return tokens;
}

export default function SyntaxHighlighter({
  code = "",
  language = "python"
}) {
  const lines = String(code)
    .replace(/\r\n/g, "\n")
    .split("\n");

  return (
    <pre className="syntax-highlighter" aria-hidden="true">
      <code>
        {lines.map((line, lineIndex) => {
          const tokens = tokenizeLine(line, language);

          return (
            <span className="syntax-line" key={lineIndex}>
              {tokens.length > 0 ? (
                tokens.map((token, tokenIndex) => (
                  <span
                    className={token.className}
                    key={tokenIndex}
                  >
                    {token.text}
                  </span>
                ))
              ) : (
                "\u200b"
              )}
            </span>
          );
        })}
      </code>
    </pre>
  );
}
