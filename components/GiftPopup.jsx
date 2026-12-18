import { useEffect, useRef, useState } from "react";
import { card } from "../data/card";
import { chime } from "./sound";

const colors = ["#c4161c", "#14803a", "#f2c51d"];
const T_CLOSE = 380; // samakan dengan winOut di CSS

export default function GiftPopup({ gift, show, onClose }) {
  const ref = useRef(null);
  const timer = useRef(null);
  const [visible, setVisible] = useState(false); // isi popup terpasang
  const [closing, setClosing] = useState(false); // animasi tutup berjalan

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    const d = ref.current;

    if (show && gift) {
      clearTimeout(timer.current); // batalkan tutup yang sedang berjalan
      setClosing(false);
      setVisible(true);
      if (!d.open) {
        d.showModal();
        chime();
      }
    } else if (d.open) {
      // putar animasi tutup dulu, baru benar-benar menutup dialog
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setClosing(true);
      timer.current = setTimeout(() => {
        d.close();
        setClosing(false);
        setVisible(false);
      }, reduced ? 0 : T_CLOSE);
    }
  }, [show, gift]);

  const close = () => {
    if (!closing) onClose();
  };

  return (
    <dialog
      ref={ref}
      className={`win ${closing ? "closing" : ""}`}
      onClose={(e) => e.target === ref.current && onClose()}
      onCancel={(e) => {
        // Esc: lewat animasi tutup, bukan tutup mendadak
        e.preventDefault();
        close();
      }}
    >
      {visible && gift && (
        <>
          <div className="win-body">
            {Array.from({ length: 30 }, (_, i) => (
              <i
                key={i}
                className="rain"
                style={{
                  left: `${(i * 37) % 100}%`,
                  background: colors[i % 3],
                  animationDelay: `${(i % 10) * 0.2}s`,
                }}
              />
            ))}

            <div className="win-coin">
              <img src={gift.image} alt={gift.name} />
            </div>
            <h3>{card.winTitle}</h3>
            <p>{gift.name}</p>
            <button className="win-btn" onClick={close}>
              {card.winButton}
            </button>
          </div>

          <button className="close-x" onClick={close} aria-label="Tutup hadiah">
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </>
      )}
    </dialog>
  );
}