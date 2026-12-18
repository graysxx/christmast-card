const FLAKES = Array.from({ length: 12 }, (_, i) => ({
  left: `${5 + i * 8}%`,
  delay: `${((i * 7) % 12) * 0.12}s`,
  size: `${3 + (i % 3)}px`,
}));

export default function GlassButton({
  children, variant = "red", pressing = false, disabled, className = "", ...rest
}) {
  // kilau cair mengikuti kursor
  function glow(e) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <button
      className={`glass-btn ${variant} ${pressing ? "pressing" : ""} ${className}`}
      onPointerMove={glow}
      disabled={disabled || pressing}
      {...rest}
    >
      <span className="snowfx" aria-hidden="true">
        <span className="pile" />
        {FLAKES.map((f, i) => (
          <i key={i} style={{ left: f.left, animationDelay: f.delay, width: f.size, height: f.size }} />
        ))}
      </span>
      <span className="label">{children}</span>
    </button>
  );
}