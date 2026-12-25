import React from "react";

const NeuralBackground = () => {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        backgroundImage: `
          radial-gradient(ellipse 80% 45% at 50% -10%, var(--spotlight-color), transparent 70%),
          radial-gradient(var(--grid-dot-color) 1px, transparent 1px)
        `,
        backgroundSize: "100% 100%, 26px 26px",
        maskImage:
          "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0.25) 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0.25) 100%)",
      }}
    />
  );
};

export default NeuralBackground;
