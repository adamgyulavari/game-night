import React from "react";

const QuestionDisplay = ({ question, revealed, color, admin }) => {
  // Admin sees question immediately, audience waits for reveal
  const isVisible = admin || revealed;

  if (!isVisible) {
    return (
      <div
        className="mb-4 p-12 rounded-3xl transition-all duration-300"
        style={{
          backgroundColor: `${color}40`,
          border: `3px solid ${color}`,
        }}
      >
        <h2 className="text-white text-3xl font-semibold opacity-70">
          The suspense...
        </h2>
      </div>
    );
  }

  return (
    <div className="mb-4">
      <h2
        className={`text-white text-4xl md:text-5xl font-bold leading-relaxed whitespace-pre-line [text-shadow:_0_0_10px_rgba(0,0,0,0.9),_0_0_20px_rgba(0,0,0,0.8),_0_0_40px_rgba(0,0,0,0.7)] transition-opacity duration-300 ${
          revealed ? "opacity-100" : "opacity-50"
        }`}
      >
        {question}
      </h2>
    </div>
  );
};

export default QuestionDisplay;
