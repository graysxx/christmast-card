import { useEffect, useRef, useState } from "react";
import { card } from "../data/card";
import TypedMessage from "./TypedMessage";
import SpinWheel from "./SpinWheel";
import GlassButton from "./GlassButton";
import { sendLog } from "./sendLog";
import { unlock } from "./sound";

function Heading({ text }) {
  const i = text.toLowerCase().indexOf("s");
  if (i < 0) return <h2>{text}</h2>;
  return (
    <h2 aria-label={text}>
      {text.slice(0, i)}
      <span className="hat-letter">
        {text[i]}
        <img src="/assets/topi.png" alt="" />
      </span>
      {text.slice(i + 1)}
    </h2>
  );
}

function SnowCover({ phase }) {
  return (
    <div className="snowcover" data-p={phase} aria-hidden="true">
      <span className="drift left" />
      <span className="drift right" />
      {Array.from({ length: 16 }, (_, i) => (
        <i key={i} style={{ left: `${(i * 53) % 100}%`, animationDelay: `${(i % 8) * 0.15}s` }} />
      ))}
    </div>
  );
}

const T_MOUND = 450; // tumpukan salju muncul di pojok
const T_RISE = 900; // naik menutup kartu
const T_CLOSE = 420; // durasi animasi tutup (samakan dengan cardOut di CSS)

export default function CardModal({ show, onClose, onPick, onWin }) {
  const ref = useRef(null);
  const touchX = useRef(0);
  const timers = useRef([]);
  const [slide, setSlide] = useState(0);
  const [typed, setTyped] = useState(false);
  const [busy, setBusy] = useState(false); // wheel sedang berputar
  const [pressing, setPressing] = useState(false);
  const [snow, setSnow] = useState("off"); // off | mound | rise | fall
  const [visible, setVisible] = useState(false); // isi kartu terpasang
  const [closing, setClosing] = useState(false); // animasi tutup berjalan

  const later = (ms, fn) => timers.current.push(setTimeout(fn, ms));
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  useEffect(() => {
    const dialog = ref.current;

    if (show) {
      timers.current.forEach(clearTimeout); // batalkan tutup yang sedang berjalan
      timers.current = [];
      setClosing(false);
      setVisible(true);
      if (!dialog.open) {
        setSlide(0);
        setPressing(false);
        setSnow("off");
        dialog.showModal();
        sendLog("opened");
      }
    } else if (dialog.open) {
      // putar animasi tutup dulu, baru benar-benar menutup dialog
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setClosing(true);
      later(reduced ? 0 : T_CLOSE, () => {
        dialog.close();
        setClosing(false);
        setVisible(false);
      });
    }
  }, [show]);

  function goSpin() {
    if (snow !== "off") return;
    unlock();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setSlide(1);

    setPressing(true);
    setSnow("mound");
    later(T_MOUND, () => setSnow("rise"));
    // kartu sudah tertutup penuh -> baru ganti ke wheel
    later(T_MOUND + T_RISE, () => {
      setSlide(1);
      setPressing(false);
    });
    later(T_MOUND + T_RISE + 150, () => setSnow("fall"));
    later(T_MOUND + T_RISE + 950, () => setSnow("off"));
  }

  const locked = busy || snow !== "off" || closing;

  function swipe(e) {
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (!locked && dx > 50 && slide === 1) setSlide(0);
  }

  function outside(e) {
    if (e.target !== ref.current || locked) return;
    const r = ref.current.getBoundingClientRect();
    const inside =
      e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) onClose();
  }

  return (
    <dialog
      ref={ref}
      className={`card ${closing ? "closing" : ""}`}
      onClose={(e) => e.target === ref.current && onClose()}
      onClick={outside}
      onCancel={(e) => {
        // Esc: jangan tutup mendadak, lewat animasi tutup
        e.preventDefault();
        if (!locked) onClose();
      }}
    >
      {visible && (
        <>
          <div className="card-body">
            <div className="lights" aria-hidden="true">
              {Array.from({ length: 11 }, (_, i) => <i key={i} />)}
            </div>

            <Heading text={card.heading} />

            <div
              className="viewport"
              onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
              onTouchEnd={swipe}
            >
              <div
                className="track"
                style={{
                  transform: `translateX(-${slide * 100}%)`,
                  transition: snow !== "off" ? "none" : undefined,
                }}
              >
                <section className="slide" inert={slide !== 0}>
                  <TypedMessage text={card.message} instant={typed} onDone={() => setTyped(true)} />
                </section>
                <section className="slide" inert={slide !== 1}>
                  <SpinWheel
                    onPick={(g) => { setBusy(true); onPick(g); }}
                    onWin={(g) => { setBusy(false); onWin(g); }}
                  />
                </section>
              </div>
            </div>

            <div className="cta">
              {typed && slide === 0 && (
                <div className="cta-in">
                  <GlassButton onClick={goSpin} pressing={pressing}>
                    {card.spinButton}
                  </GlassButton>
                </div>
              )}
            </div>
          </div>

          <img className="corner left" src="/assets/bola.png" alt="" />
          <img className="corner right" src="/assets/bola.png" alt="" />

          {snow !== "off" && <SnowCover phase={snow} />}

          {typed && (
            <button className="close-x" onClick={onClose} disabled={locked} aria-label="Tutup kartu">
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          )}
        </>
      )}
    </dialog>
  );
}