export function sendLog(event, giftId) {
  fetch("/api/log", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ event, giftId }),
    keepalive: true,
  }).catch(() => {}); // gagal pun tidak muncul apa-apa di layar
}