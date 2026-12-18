import { gifts } from "../data/card";

const KEY = "xmas-gift";

// pilih hadiah sesuai bobot chance
export function pickGift() {
  const total = gifts.reduce((s, g) => s + (g.chance ?? 1), 0);
  let r = Math.random() * total;
  for (const g of gifts) {
    r -= g.chance ?? 1;
    if (r < 0) return g;
  }
  return gifts[gifts.length - 1];
}

export function saveGift(g) {
  try { localStorage.setItem(KEY, g.id); } catch {}
}

// buka /?reset untuk menghapus hadiah tersimpan (testing)
export function loadGift() {
  try {
    if (location.search.includes("reset")) localStorage.removeItem(KEY);
    return gifts.find((g) => g.id === localStorage.getItem(KEY)) ?? null;
  } catch {
    return null;
  }
}