import React from "react";
import { clsx } from "clsx";

const TimerBar = ({ timer }) => {
  const getTimerColor = () => {
    if (timer > 30) return "linear-gradient(90deg, #22c55e, #4ade80)"; // Green
    if (timer > 15) return "linear-gradient(90deg, #eab308, #facc15)"; // Yellow
    if (timer > 8) return "linear-gradient(90deg, #f97316, #fb923c)"; // Orange
    return "linear-gradient(90deg, #dc2626, #ef4444)"; // Red
  };

  return (
    <div className="w-full max-w-3xl mx-auto h-6 my-8">
      <div
        className={clsx(
          "h-4 bg-white/20 rounded-full overflow-hidden shadow-lg transition-opacity duration-300",
          timer !== null ? "opacity-100" : "opacity-0"
        )}
      >
        <div
          className="h-full rounded-full transition-all duration-1000 ease-linear"
          style={{
            width: timer !== null ? `${(timer / 60) * 100}%` : "100%",
            background: getTimerColor(),
            boxShadow: timer !== null && timer <= 8 ? "0 0 20px rgba(239, 68, 68, 0.8)" : "none",
          }}
        />
      </div>
    </div>
  );
};

export default TimerBar;
