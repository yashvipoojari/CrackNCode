
import React from "react";

const SUGGESTIONS = {
  python: [
    "print()", "input()", "len()", "range()", "list()",
    "dict()", "set()", "tuple()", "def", "class",
    "if", "else", "elif", "for", "while", "return"
  ],
  java: [
    "System.out.println()", "Scanner", "public static void main",
    "int", "String", "double", "boolean", "if", "else",
    "for", "while", "return", "class"
  ],
  cpp: [
    "cout", "cin", "cout <<", "cin >>", "int", "string",
    "vector", "return", "if", "else", "for", "while",
    "class", "public", "private"
  ],
  javascript: [
    "console.log()", "const", "let", "function", "return",
    "if", "else", "for", "while", "map()", "filter()",
    "async", "await"
  ]
};

function AutoComplete({
  query = "",
  language = "python",
  onSelect,
  visible = false
}) {
  if (!visible || !query) return null;

  const suggestions = (SUGGESTIONS[language] || [])
    .filter((item) =>
      item.toLowerCase().startsWith(query.toLowerCase())
    )
    .slice(0, 6);

  if (!suggestions.length) return null;

  return (
    <div className="autocomplete-list">
      {suggestions.map((suggestion) => (
        <button
          type="button"
          className="autocomplete-item"
          key={suggestion}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onSelect(suggestion)}
        >
          {suggestion}
        </button>
      ))}
    </div>
  );
}

export default AutoComplete;
