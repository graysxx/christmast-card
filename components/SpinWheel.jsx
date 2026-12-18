import { useEffect, useRef, useState } from "react";
import { card, gifts } from "../data/card";
import { pickGift, saveGift } from "./giftStore";
import { sendLog } from "./sendLog";
import { tick, unlock } from "./sound";

const N = gifts.length;
const slice = 360 / N;
const COLORS = ["#c4161c", "#14803a"];
const DURATION = 6000;
const BULBS = 24;
const BULB_COLORS = ["#ffd84d", "#ff6b6b", "#5be37d"];
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

const total = gifts.reduce((s, g) => s + (g.chance ?? 1), 0);
const percent = (g) => `${Math.round(((g.chance ?? 1) / total) * 1000) / 10}%`;

const point = (deg, r) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [100 + r * Math.cos(a), 100 + r * Math.sin(a)];
};
const under = (a) => Math.floor((((-a % 360) + 360) % 360) / slice);

export default function SpinWheel({ onPick, onWin }) {
  const svg = useRef(null);
  const items = useRef([]);
  const raf = useRef(0);
  const tipRef = useRef(null);
  const [state, setState] = useState("idle"); // idle | spinning | done
  const [tip, setTip] = useState(false);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  // klik di luar tooltip = tutup (untuk layar sentuh)
  useEffect(() => {
    if (!tip) return;
    const off = (e) => !tipRef.current?.contains(e.target) && setTip(false);
    document.addEventListener("pointerdown", off);
    return () => document.removeEventListener("pointerdown", off);
  }, [tip]);

  function pulse(i) {
    const el = items.current[i];
    if (!el) return;
    el.classList.remove("hit");
    void el.getBoundingClientRect();
    el.classList.add("hit");
  }

  function spin() {
    if (state !== "idle") return;
    unlock();
    setTip(false);

    const winner = pickGift();
    const i = gifts.indexOf(winner);
    const target = 360 * 6 - (i + 0.5) * slice + (Math.random() - 0.5) * slice * 0.7;

    saveGift(winner);
    sendLog("spin", winner.id);
    onPick(winner);
    setState("spinning");

    const finish = () => {
      svg.current.style.transform = `rotate(${target}deg)`;
      setState("done");
      onWin(winner);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();

    const start = performance.now();
    let last = under(0);
    const frame = (now) => {
      const t = Math.min((now - start) / DURATION, 1);
      const a = target * easeOut(t);
      svg.current.style.transform = `rotate(${a}deg)`;

      const idx = under(a);
      if (idx !== last) {
        last = idx;
        tick();
        pulse(idx);
      }
      if (t < 1) raf.current = requestAnimationFrame(frame);
      else finish();
    };
    raf.current = requestAnimationFrame(frame);
  }

  const size = Math.min(46, 2 * 60 * Math.sin(Math.PI / N) * 0.9);

  return (
    <div className="panel wheel-box">
      {/* tooltip: gambar, nama hadiah, persen peluang */}
      <div className={`tip ${tip ? "open" : ""}`} ref={tipRef}>
        <button
          type="button"
          className="tip-btn"
          aria-label={card.tipTitle}
          aria-expanded={tip}
          onClick={() => setTip((v) => !v)}
        >
          ?
        </button>
        <div className="tip-pop" role="tooltip">
          <p className="tip-title">{card.tipTitle}</p>
          <ul>
            {gifts.map((g) => (
              <li key={g.id}>
                <img src={g.image} alt="" />
                <span>{g.name}</span>
                <b>{percent(g)}</b>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <button className="wheel" onClick={spin} disabled={state !== "idle"} aria-label="Putar wheel hadiah">
        <span className="pointer" />
        <svg ref={svg} viewBox="0 0 200 200">
          {gifts.map((g, i) => {
            const [x1, y1] = point(i * slice, 90);
            const [x2, y2] = point((i + 1) * slice, 90);
            const mid = (i + 0.5) * slice;
            const [x, y] = point(mid, 60);
            return (
              <g key={g.id}>
                <path
                  d={`M100 100 L${x1} ${y1} A90 90 0 ${slice > 180 ? 1 : 0} 1 ${x2} ${y2}Z`}
                  fill={COLORS[i % 2]}
                  stroke="#fff"
                  strokeWidth="1.2"
                />
                <g transform={`rotate(${mid} ${x} ${y})`}>
                  <g className="gift-img" ref={(el) => (items.current[i] = el)}>
                    <image href={g.image} x={x - size / 2} y={y - size / 2} width={size} height={size} />
                  </g>
                </g>
              </g>
            );
          })}
          <circle cx="100" cy="100" r="95" fill="none" stroke="#fff" strokeWidth="10" />
        </svg>

        {/* lampu di pinggir: diam, menyala bergantian mengelilingi wheel */}
        <svg className="bulbs" viewBox="0 0 200 200" aria-hidden="true">
          {Array.from({ length: BULBS }, (_, i) => {
            const [x, y] = point((i * 360) / BULBS, 95);
            const fill = BULB_COLORS[i % 3];
            return (
              <g key={i} className="bulb" style={{ "--i": i }}>
                <circle className="halo" cx={x} cy={y} r="4.8" fill={fill} />
                <circle className="core" cx={x} cy={y} r="2.3" fill={fill} />
              </g>
            );
          })}
        </svg>

        <span className={`hub ${state === "idle" ? "idle" : ""}`}>{state === "idle" ? "SPIN" : "★"}</span>
      </button>
    </div>
  );
}