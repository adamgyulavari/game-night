import React from "react";
import "./PulsingCircle.css";

const PulsingCircle = ({ color, isMulticolor = false, colors = [] }) => {
  const getBackground = () => {
    if (isMulticolor && colors.length > 0) {
      const segments = colors.length;
      const anglePerSegment = 360 / segments;
      const gradientStops = colors
        .map((c, i) => {
          const startAngle = i * anglePerSegment;
          const endAngle = (i + 1) * anglePerSegment;
          return `${c} ${startAngle}deg ${endAngle}deg`;
        })
        .join(", ");
      return `conic-gradient(from 0deg, ${gradientStops})`;
    }
    return color;
  };

  return (
    <div className="pulsing-circle-container">
      <div
        className={isMulticolor ? "pulsing-circle pulsing-circle-multicolor" : "pulsing-circle"}
        style={{ background: getBackground() }}
      />
      <div
        className={
          isMulticolor ? "pulsing-circle-inner pulsing-circle-multicolor" : "pulsing-circle-inner"
        }
        style={{ background: getBackground() }}
      />
    </div>
  );
};

export default PulsingCircle;
