const confettiColors = ["#d21f26", "#f2c51d", "#17a317", "#ffffff"];
const sparkColors = ["#f2c51d", "#e8353c", "#2fbf4a"];
// [left %, top %, skala]
const sparks = [
  [8, 30, 1], [18, 8, 0.7], [44, 2, 1.1], [75, 6, 0.8], [93, 28, 1], [96, 60, 0.7],
  [84, 88, 1], [50, 96, 0.8], [16, 86, 1.1], [3, 60, 0.7], [32, 40, 0.6], [66, 34, 0.6],
];

export default function GiftBox({ open, burst, done, onOpen }) {
  return (
    <button
      className={`gift ${open ? "is-open" : ""}`}
      onClick={onOpen}
      aria-label={done ? "Lihat hadiah" : "Buka kado"}
    >
      <span className="gift-float">
        <span className="gift-inside" />
        <img className="gift-base" src="/assets/kado.png" alt="" />
        <span className="gift-glow" />
        <img className="gift-lid" src="/assets/kado.png" alt="" />
        <span className="sparkles" aria-hidden="true">
          {sparks.map(([x, y, s], i) => (
            <i
              key={i}
              style={{
                left: `${x}%`,
                top: `${y}%`,
                "--s": s,
                "--d": `${(i * 0.23) % 1.4}s`,
                background: sparkColors[i % 3],
              }}
            />
          ))}
        </span>
      </span>

      {burst &&
        open &&
        Array.from({ length: 36 }, (_, i) => {
          const angle = (i / 36) * Math.PI * 2;
          const dist = 14 + (i % 5) * 5;
          return (
            <i
              key={i}
              className="confetti"
              style={{
                "--x": `${Math.cos(angle) * dist}vmin`,
                "--y": `${Math.sin(angle) * dist - 12}vmin`,
                background: confettiColors[i % 4],
                animationDelay: `${(i % 4) * 60}ms`,
              }}
            />
          );
        })}
    </button>
  );
}