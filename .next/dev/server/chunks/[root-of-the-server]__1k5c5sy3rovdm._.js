module.exports=["[project]/app/api/log/route.js [app-route] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/card.js [app-route] (ecmascript)");
;
async function POST(req) {
    const url = process.env.DISCORD_WEBHOOK_URL;
    const { event, giftId } = await req.json().catch(()=>({}));
    const gift = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["gifts"].find((g)=>g.id === giftId);
    let text = null;
    if (event === "opened") text = `💌 Card sudah dibuka (${__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["card"].name})`;
    if (event === "spin" && gift) text = `🎁 Card dibuka, hadiah: ${gift.name}`;
    if (url && text) {
        const time = new Date().toLocaleString("id-ID", {
            timeZone: "Asia/Jakarta"
        });
        await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                content: `${text}\n🕒 ${time} WIB`
            })
        }).catch(()=>{});
    }
    return new Response(null, {
        status: 204
    });
}
}),"[project]/data/card.js [app-route] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "card",
    ()=>card,
    "gifts",
    ()=>gifts
]);
const name = "Jeny";
const sender = "BNB";
const card = {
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
    message: `Merry Christmas, ${name}. I just wanna wish you a really beautiful Christmas and a Happy New Year. Thank you for all the little things you do, for your presence, and for being someone I get to share my days with.\n\n I may not say it all the time, but I genuinely appreciate having you around. Semoga tahun ini dan tahun-tahun berikutnya selalu punya banyak alasan buat kamu tersenyum, ketawa, dan bahagia.\n\n Keep being you, keep chasing your dreams, and never forget how much you mean to me. Wishing you all the best.`,
    from: `"${sender}"`
};
const gifts = [
    {
        id: "sushi",
        name: "Makan Sushi",
        image: "/assets/sushi.png",
        chance: 2
    },
    {
        id: "dior-lipstick",
        name: "Dior Lipstick Christmas Edition 2026",
        image: "/assets/dior-lipstick.png",
        chance: 0.1
    },
    {
        id: "case-phone",
        name: "Case Phone",
        image: "/assets/case-phone.png",
        chance: 10
    },
    {
        id: "hampers",
        name: "Hampers Natal",
        image: "/assets/hampers.png",
        chance: 5
    },
    {
        id: "robux",
        name: "1000 Robux",
        image: "/assets/robux.png",
        chance: 5
    },
    {
        id: "kecupan",
        name: `Kecupan dari ${sender}`,
        image: "/assets/kecupan.png",
        chance: 10
    }
];
}),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1k5c5sy3rovdm._.js.map