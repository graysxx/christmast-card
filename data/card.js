const name = "Jeny";
const sender = "BNB";

export const card = {
  name,
  title: `Merry Christmas, ${name}`,
  intro: "Ada kado kecil buat kamu.",
  button: "Buka kadonya",
  continueButton: "Lanjut baca kartunya",
  tipTitle: "Hadiah",
  viewGiftButton: "Lihat hadiahmu",
  heading: "Selamat Natal!",
  spinButton: "Spin Hadiah",
  winTitle: "Hadiah untukmu!",
  winButton: "Simpan hadiah",
  message: `Merry Christmas, ${name}. Thank you for all the things you do, I may not say it all the time, but I really do appreciate you.\n\n Semoga tahun ini dan tahun-tahun berikutnya selalu punya banyak alasan buat kamu tersenyum, ketawa, dan bahagia.\n\n Wishing you lots of happiness and good things ahead. Merry Christmas and Happy New Year, ${name}!`,
  from: `"${sender}"`,
};

export const gifts = [
  { id: "sushi", name: "Makan Sushi", image: "/assets/sushi.png", chance: 2 },
  { id: "dior-lipstick", name: "Dior Lipstick Christmas Edition 2026", image: "/assets/dior-lipstick.png", chance: 0.1 },
  { id: "case-phone", name: "Case Phone", image: "/assets/case-phone.png", chance: 10 },
  { id: "hampers", name: "Hampers Natal", image: "/assets/hampers.png", chance: 5 },
  { id: "robux", name: "1000 Robux", image: "/assets/robux.png", chance: 5 },
  { id: "kecupan", name: `Kecupan dari ${sender}`, image: "/assets/kecupan.png", chance: 10 },
];