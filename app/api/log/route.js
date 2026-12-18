import { card, gifts } from "../../../data/card";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req) {
  const url = process.env.DISCORD_WEBHOOK_URL?.trim();
  const { event, giftId } = await req.json().catch(() => ({}));
  const gift = gifts.find((g) => g.id === giftId);

  let text = null;
  if (event === "opened") text = `💌 Card sudah dibuka (${card.name})`;
  if (event === "spin" && gift) text = `🎁 Card dibuka, hadiah: ${gift.name}`;

  if (!url) {
    console.error("[log] DISCORD_WEBHOOK_URL belum diisi di Environment Variables Vercel");
  } else if (text) {
    const time = new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" });
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "User-Agent": "christmas-card/1.0" },
        body: JSON.stringify({ content: `${text}\n🕒 ${time} WIB` }),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) console.error("[log] Discord menolak:", res.status, await res.text());
    } catch (err) {
      console.error("[log] gagal menghubungi Discord:", err);
    }
  }

  // penerima kartu tidak pernah tahu hasilnya
  return new Response(null, { status: 204 });
}