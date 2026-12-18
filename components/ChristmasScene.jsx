"use client";
import { useEffect, useRef, useState } from "react";
import Snow from "./Snow";
import GiftBox from "./GiftBox";
import CardModal from "./CardModal";
import GiftPopup from "./GiftPopup";
import { loadGift } from "./giftStore";
import { unlock } from "./sound";
import { card } from "../data/card";
import GlassButton from "./GlassButton";

const decor = [
  ["topi", "topi"],
  ["bola", "bola"],
  ["salju", "manusia-salju"],
  ["tongkat", "tongkat"],
  ["tongkat-jauh", "tongkat"],
  ["kantung", "kantung-kado"],
];

export default function ChristmasScene() {
  const [open, setOpen] = useState(false);
  const [burst, setBurst] = useState(false);
  const [showCard, setShowCard] = useState(false);
  const [showGift, setShowGift] = useState(false);
  const [gift, setGift] = useState(null);
  const timer = useRef(null);

  // hadiah tersimpan: kado langsung tampil terbuka
  useEffect(() => {
    const saved = loadGift();
    if (saved) {
      setGift(saved);
      setOpen(true);
    }
    return () => clearTimeout(timer.current);
  }, []);

  function openGift() {
    unlock();
    if (gift) return setShowGift(true); // sudah dapat hadiah: hanya popup hadiah
    if (open) return setShowCard(true);
    setOpen(true);
    setBurst(true);
    timer.current = setTimeout(() => setShowCard(true), 1100);
  }

  function closeAll() {
    setShowGift(false);
    setShowCard(false);
  }

  return (
    <main className="stage">
      {decor.map(([cls, file]) => (
        <div key={cls} className={`decor ${cls}`} aria-hidden="true">
          <img src={`/assets/${file}.png`} alt="" />
        </div>
      ))}

      <section className="hero">
        <h1>{card.title}</h1>
        {!gift && <p>{card.intro}</p>}
        <GlassButton onClick={openGift}>
          {gift ? card.viewGiftButton : open ? card.continueButton : card.button}
        </GlassButton>
      </section>

      <GiftBox open={open} burst={burst} done={!!gift} onOpen={openGift} />
      <Snow />
      <CardModal
        show={showCard}
        onClose={() => setShowCard(false)}
        onPick={setGift}
        onWin={() => setShowGift(true)}
      />
      <GiftPopup gift={gift} show={showGift} onClose={closeAll} />
    </main>
  );
}