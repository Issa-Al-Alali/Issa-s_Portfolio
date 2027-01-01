import React, { useEffect, useState } from "react";

/* Starts on a complete word so the text is readable before scripts run. */
const TypeWriter = ({ words, speed = 80, deleteSpeed = 40, pause = 2000 }) => {
  const [{ index, length, deleting }, setState] = useState({
    index: 0,
    length: words[0].length,
    deleting: false,
  });
  const word = words[index];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const full = !deleting && length === word.length;
    const timer = setTimeout(
      () =>
        setState((s) => {
          if (full) return { ...s, deleting: true };
          if (s.deleting && s.length === 0)
            return { index: (s.index + 1) % words.length, length: 0, deleting: false };
          return { ...s, length: s.length + (s.deleting ? -1 : 1) };
        }),
      full ? pause : deleting ? deleteSpeed : speed
    );
    return () => clearTimeout(timer);
  }, [index, length, deleting, word, words, speed, deleteSpeed, pause]);

  return (
    <span className="typewriter-text">
      {word.slice(0, length)}
      <span className="typewriter-cursor" aria-hidden="true"></span>
    </span>
  );
};

export default TypeWriter;
