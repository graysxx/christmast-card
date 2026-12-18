import { useEffect, useState } from "react";

export default function TypedMessage({ text, instant, onDone }) {
  const chars = Array.from(text);
  const [n, setN] = useState(instant ? chars.length : 0);
  const done = n >= chars.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(chars.length);
      return;
    }
    const id = setInterval(() => setN((v) => Math.min(v + 1, chars.length)), 40);
    return () => clearInterval(id);
  }, [chars.length]);

  useEffect(() => {
    if (done) onDone();
  }, [done]);

  return (
    <div className="panel typed" onClick={() => setN(chars.length)}>
      <span className="sr-only">{text}</span>
      <span className="ghost" aria-hidden="true">{text}</span>
      <span className="live" aria-hidden="true">
        {chars.slice(0, n).join("")}
        {!done && <b className="caret">|</b>}
      </span>
    </div>
  );
}