(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/components/CardModal.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CardModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/card.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TypedMessage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/TypedMessage.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SpinWheel$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/SpinWheel.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$GlassButton$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/GlassButton.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$sendLog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/sendLog.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$sound$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/sound.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
;
function Heading({ text }) {
    const i = text.toLowerCase().indexOf("s");
    if (i < 0) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
        children: text
    }, void 0, false, {
        fileName: "[project]/components/CardModal.jsx",
        lineNumber: 11,
        columnNumber: 21
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
        "aria-label": text,
        children: [
            text.slice(0, i),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "hat-letter",
                children: [
                    text[i],
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: "/assets/topi.png",
                        alt: ""
                    }, void 0, false, {
                        fileName: "[project]/components/CardModal.jsx",
                        lineNumber: 17,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/CardModal.jsx",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            text.slice(i + 1)
        ]
    }, void 0, true, {
        fileName: "[project]/components/CardModal.jsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
_c = Heading;
function SnowCover({ phase }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "snowcover",
        "data-p": phase,
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "drift left"
            }, void 0, false, {
                fileName: "[project]/components/CardModal.jsx",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "drift right"
            }, void 0, false, {
                fileName: "[project]/components/CardModal.jsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            Array.from({
                length: 16
            }, (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                    style: {
                        left: `${i * 53 % 100}%`,
                        animationDelay: `${i % 8 * 0.15}s`
                    }
                }, i, false, {
                    fileName: "[project]/components/CardModal.jsx",
                    lineNumber: 30,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/components/CardModal.jsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
_c1 = SnowCover;
const T_MOUND = 450; // tumpukan salju muncul di pojok
const T_RISE = 900; // naik menutup kartu
const T_CLOSE = 420; // durasi animasi tutup (samakan dengan cardOut di CSS)
function CardModal({ show, onClose, onPick, onWin }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const touchX = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const timers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const [slide, setSlide] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [typed, setTyped] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false); // wheel sedang berputar
    const [pressing, setPressing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [snow, setSnow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("off"); // off | mound | rise | fall
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false); // isi kartu terpasang
    const [closing, setClosing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false); // animasi tutup berjalan
    const later = (ms, fn)=>timers.current.push(setTimeout(fn, ms));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CardModal.useEffect": ()=>({
                "CardModal.useEffect": ()=>timers.current.forEach(clearTimeout)
            })["CardModal.useEffect"]
    }["CardModal.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CardModal.useEffect": ()=>{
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
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$sendLog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sendLog"])("opened");
                }
            } else if (dialog.open) {
                // putar animasi tutup dulu, baru benar-benar menutup dialog
                const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                setClosing(true);
                later(reduced ? 0 : T_CLOSE, {
                    "CardModal.useEffect": ()=>{
                        dialog.close();
                        setClosing(false);
                        setVisible(false);
                    }
                }["CardModal.useEffect"]);
            }
        }
    }["CardModal.useEffect"], [
        show
    ]);
    function goSpin() {
        if (snow !== "off") return;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$sound$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["unlock"])();
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setSlide(1);
        setPressing(true);
        setSnow("mound");
        later(T_MOUND, ()=>setSnow("rise"));
        // kartu sudah tertutup penuh -> baru ganti ke wheel
        later(T_MOUND + T_RISE, ()=>{
            setSlide(1);
            setPressing(false);
        });
        later(T_MOUND + T_RISE + 150, ()=>setSnow("fall"));
        later(T_MOUND + T_RISE + 950, ()=>setSnow("off"));
    }
    const locked = busy || snow !== "off" || closing;
    function swipe(e) {
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (!locked && dx > 50 && slide === 1) setSlide(0);
    }
    function outside(e) {
        if (e.target !== ref.current || locked) return;
        const r = ref.current.getBoundingClientRect();
        const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        if (!inside) onClose();
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dialog", {
        ref: ref,
        className: `card ${closing ? "closing" : ""}`,
        onClose: (e)=>e.target === ref.current && onClose(),
        onClick: outside,
        onCancel: (e)=>{
            // Esc: jangan tutup mendadak, lewat animasi tutup
            e.preventDefault();
            if (!locked) onClose();
        },
        children: visible && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "card-body",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lights",
                            "aria-hidden": "true",
                            children: Array.from({
                                length: 11
                            }, (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, i, false, {
                                    fileName: "[project]/components/CardModal.jsx",
                                    lineNumber: 130,
                                    columnNumber: 53
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/CardModal.jsx",
                            lineNumber: 129,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Heading, {
                            text: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["card"].heading
                        }, void 0, false, {
                            fileName: "[project]/components/CardModal.jsx",
                            lineNumber: 133,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "viewport",
                            onTouchStart: (e)=>touchX.current = e.touches[0].clientX,
                            onTouchEnd: swipe,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "track",
                                style: {
                                    transform: `translateX(-${slide * 100}%)`,
                                    transition: snow !== "off" ? "none" : undefined
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                        className: "slide",
                                        inert: slide !== 0,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TypedMessage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            text: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["card"].message,
                                            instant: typed,
                                            onDone: ()=>setTyped(true)
                                        }, void 0, false, {
                                            fileName: "[project]/components/CardModal.jsx",
                                            lineNumber: 148,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/CardModal.jsx",
                                        lineNumber: 147,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                        className: "slide",
                                        inert: slide !== 1,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SpinWheel$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            onPick: (g)=>{
                                                setBusy(true);
                                                onPick(g);
                                            },
                                            onWin: (g)=>{
                                                setBusy(false);
                                                onWin(g);
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/components/CardModal.jsx",
                                            lineNumber: 151,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/CardModal.jsx",
                                        lineNumber: 150,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/CardModal.jsx",
                                lineNumber: 140,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/CardModal.jsx",
                            lineNumber: 135,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "cta",
                            children: typed && slide === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "cta-in",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$GlassButton$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    onClick: goSpin,
                                    pressing: pressing,
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["card"].spinButton
                                }, void 0, false, {
                                    fileName: "[project]/components/CardModal.jsx",
                                    lineNumber: 162,
                                    columnNumber: 19
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/CardModal.jsx",
                                lineNumber: 161,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/CardModal.jsx",
                            lineNumber: 159,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/CardModal.jsx",
                    lineNumber: 128,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    className: "corner left",
                    src: "/assets/bola.png",
                    alt: ""
                }, void 0, false, {
                    fileName: "[project]/components/CardModal.jsx",
                    lineNumber: 170,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    className: "corner right",
                    src: "/assets/bola.png",
                    alt: ""
                }, void 0, false, {
                    fileName: "[project]/components/CardModal.jsx",
                    lineNumber: 171,
                    columnNumber: 11
                }, this),
                snow !== "off" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SnowCover, {
                    phase: snow
                }, void 0, false, {
                    fileName: "[project]/components/CardModal.jsx",
                    lineNumber: 173,
                    columnNumber: 30
                }, this),
                typed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "close-x",
                    onClick: onClose,
                    disabled: locked,
                    "aria-label": "Tutup kartu",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        width: "14",
                        height: "14",
                        viewBox: "0 0 14 14",
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M2 2l10 10M12 2L2 12",
                            stroke: "currentColor",
                            strokeWidth: "1.6",
                            strokeLinecap: "round"
                        }, void 0, false, {
                            fileName: "[project]/components/CardModal.jsx",
                            lineNumber: 178,
                            columnNumber: 17
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/CardModal.jsx",
                        lineNumber: 177,
                        columnNumber: 15
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/CardModal.jsx",
                    lineNumber: 176,
                    columnNumber: 13
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/CardModal.jsx",
            lineNumber: 127,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/CardModal.jsx",
        lineNumber: 115,
        columnNumber: 5
    }, this);
}
_s(CardModal, "DSor02Scn1QArSl7mNpS4t9ks2w=");
_c2 = CardModal;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "Heading");
__turbopack_context__.k.register(_c1, "SnowCover");
__turbopack_context__.k.register(_c2, "CardModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/ChristmasScene.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ChristmasScene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Snow$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Snow.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$GiftBox$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/GiftBox.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$CardModal$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/CardModal.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$GiftPopup$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/GiftPopup.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$giftStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/giftStore.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$sound$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/sound.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/card.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$GlassButton$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/GlassButton.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
const decor = [
    [
        "topi",
        "topi"
    ],
    [
        "bola",
        "bola"
    ],
    [
        "salju",
        "manusia-salju"
    ],
    [
        "tongkat",
        "tongkat"
    ],
    [
        "tongkat-jauh",
        "tongkat"
    ],
    [
        "kantung",
        "kantung-kado"
    ]
];
function ChristmasScene() {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [burst, setBurst] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showCard, setShowCard] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showGift, setShowGift] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [gift, setGift] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const timer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // hadiah tersimpan: kado langsung tampil terbuka
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ChristmasScene.useEffect": ()=>{
            const saved = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$giftStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadGift"])();
            if (saved) {
                setGift(saved);
                setOpen(true);
            }
            return ({
                "ChristmasScene.useEffect": ()=>clearTimeout(timer.current)
            })["ChristmasScene.useEffect"];
        }
    }["ChristmasScene.useEffect"], []);
    function openGift() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$sound$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["unlock"])();
        if (gift) return setShowGift(true); // sudah dapat hadiah: hanya popup hadiah
        if (open) return setShowCard(true);
        setOpen(true);
        setBurst(true);
        timer.current = setTimeout(()=>setShowCard(true), 1100);
    }
    function closeAll() {
        setShowGift(false);
        setShowCard(false);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "stage",
        children: [
            decor.map(([cls, file])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: `decor ${cls}`,
                    "aria-hidden": "true",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: `/assets/${file}.png`,
                        alt: ""
                    }, void 0, false, {
                        fileName: "[project]/components/ChristmasScene.jsx",
                        lineNumber: 57,
                        columnNumber: 11
                    }, this)
                }, cls, false, {
                    fileName: "[project]/components/ChristmasScene.jsx",
                    lineNumber: 56,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "hero",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["card"].title
                    }, void 0, false, {
                        fileName: "[project]/components/ChristmasScene.jsx",
                        lineNumber: 62,
                        columnNumber: 9
                    }, this),
                    !gift && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["card"].intro
                    }, void 0, false, {
                        fileName: "[project]/components/ChristmasScene.jsx",
                        lineNumber: 63,
                        columnNumber: 19
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$GlassButton$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        onClick: openGift,
                        children: gift ? __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["card"].viewGiftButton : open ? __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["card"].continueButton : __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["card"].button
                    }, void 0, false, {
                        fileName: "[project]/components/ChristmasScene.jsx",
                        lineNumber: 64,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ChristmasScene.jsx",
                lineNumber: 61,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$GiftBox$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                open: open,
                burst: burst,
                done: !!gift,
                onOpen: openGift
            }, void 0, false, {
                fileName: "[project]/components/ChristmasScene.jsx",
                lineNumber: 69,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Snow$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/components/ChristmasScene.jsx",
                lineNumber: 70,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$CardModal$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                show: showCard,
                onClose: ()=>setShowCard(false),
                onPick: setGift,
                onWin: ()=>setShowGift(true)
            }, void 0, false, {
                fileName: "[project]/components/ChristmasScene.jsx",
                lineNumber: 71,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$GiftPopup$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                gift: gift,
                show: showGift,
                onClose: closeAll
            }, void 0, false, {
                fileName: "[project]/components/ChristmasScene.jsx",
                lineNumber: 77,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ChristmasScene.jsx",
        lineNumber: 54,
        columnNumber: 5
    }, this);
}
_s(ChristmasScene, "GcqiCgTttfcw4Km8t8vff7DMf7w=");
_c = ChristmasScene;
var _c;
__turbopack_context__.k.register(_c, "ChristmasScene");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/GiftBox.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>GiftBox
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
const confettiColors = [
    "#d21f26",
    "#f2c51d",
    "#17a317",
    "#ffffff"
];
const sparkColors = [
    "#f2c51d",
    "#e8353c",
    "#2fbf4a"
];
// [left %, top %, skala]
const sparks = [
    [
        8,
        30,
        1
    ],
    [
        18,
        8,
        0.7
    ],
    [
        44,
        2,
        1.1
    ],
    [
        75,
        6,
        0.8
    ],
    [
        93,
        28,
        1
    ],
    [
        96,
        60,
        0.7
    ],
    [
        84,
        88,
        1
    ],
    [
        50,
        96,
        0.8
    ],
    [
        16,
        86,
        1.1
    ],
    [
        3,
        60,
        0.7
    ],
    [
        32,
        40,
        0.6
    ],
    [
        66,
        34,
        0.6
    ]
];
function GiftBox({ open, burst, done, onOpen }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        className: `gift ${open ? "is-open" : ""}`,
        onClick: onOpen,
        "aria-label": done ? "Lihat hadiah" : "Buka kado",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "gift-float",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "gift-inside"
                    }, void 0, false, {
                        fileName: "[project]/components/GiftBox.jsx",
                        lineNumber: 17,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        className: "gift-base",
                        src: "/assets/kado.png",
                        alt: ""
                    }, void 0, false, {
                        fileName: "[project]/components/GiftBox.jsx",
                        lineNumber: 18,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "gift-glow"
                    }, void 0, false, {
                        fileName: "[project]/components/GiftBox.jsx",
                        lineNumber: 19,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        className: "gift-lid",
                        src: "/assets/kado.png",
                        alt: ""
                    }, void 0, false, {
                        fileName: "[project]/components/GiftBox.jsx",
                        lineNumber: 20,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "sparkles",
                        "aria-hidden": "true",
                        children: sparks.map(([x, y, s], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                style: {
                                    left: `${x}%`,
                                    top: `${y}%`,
                                    "--s": s,
                                    "--d": `${i * 0.23 % 1.4}s`,
                                    background: sparkColors[i % 3]
                                }
                            }, i, false, {
                                fileName: "[project]/components/GiftBox.jsx",
                                lineNumber: 23,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/GiftBox.jsx",
                        lineNumber: 21,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/GiftBox.jsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            burst && open && Array.from({
                length: 36
            }, (_, i)=>{
                const angle = i / 36 * Math.PI * 2;
                const dist = 14 + i % 5 * 5;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                    className: "confetti",
                    style: {
                        "--x": `${Math.cos(angle) * dist}vmin`,
                        "--y": `${Math.sin(angle) * dist - 12}vmin`,
                        background: confettiColors[i % 4],
                        animationDelay: `${i % 4 * 60}ms`
                    }
                }, i, false, {
                    fileName: "[project]/components/GiftBox.jsx",
                    lineNumber: 43,
                    columnNumber: 13
                }, this);
            })
        ]
    }, void 0, true, {
        fileName: "[project]/components/GiftBox.jsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_c = GiftBox;
var _c;
__turbopack_context__.k.register(_c, "GiftBox");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/GiftPopup.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>GiftPopup
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/card.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$sound$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/sound.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
const colors = [
    "#c4161c",
    "#14803a",
    "#f2c51d"
];
const T_CLOSE = 380; // samakan dengan winOut di CSS
function GiftPopup({ gift, show, onClose }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const timer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false); // isi popup terpasang
    const [closing, setClosing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false); // animasi tutup berjalan
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GiftPopup.useEffect": ()=>({
                "GiftPopup.useEffect": ()=>clearTimeout(timer.current)
            })["GiftPopup.useEffect"]
    }["GiftPopup.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GiftPopup.useEffect": ()=>{
            const d = ref.current;
            if (show && gift) {
                clearTimeout(timer.current); // batalkan tutup yang sedang berjalan
                setClosing(false);
                setVisible(true);
                if (!d.open) {
                    d.showModal();
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$sound$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["chime"])();
                }
            } else if (d.open) {
                // putar animasi tutup dulu, baru benar-benar menutup dialog
                const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                setClosing(true);
                timer.current = setTimeout({
                    "GiftPopup.useEffect": ()=>{
                        d.close();
                        setClosing(false);
                        setVisible(false);
                    }
                }["GiftPopup.useEffect"], reduced ? 0 : T_CLOSE);
            }
        }
    }["GiftPopup.useEffect"], [
        show,
        gift
    ]);
    const close = ()=>{
        if (!closing) onClose();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dialog", {
        ref: ref,
        className: `win ${closing ? "closing" : ""}`,
        onClose: (e)=>e.target === ref.current && onClose(),
        onCancel: (e)=>{
            // Esc: lewat animasi tutup, bukan tutup mendadak
            e.preventDefault();
            close();
        },
        children: visible && gift && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "win-body",
                    children: [
                        Array.from({
                            length: 30
                        }, (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                className: "rain",
                                style: {
                                    left: `${i * 37 % 100}%`,
                                    background: colors[i % 3],
                                    animationDelay: `${i % 10 * 0.2}s`
                                }
                            }, i, false, {
                                fileName: "[project]/components/GiftPopup.jsx",
                                lineNumber: 58,
                                columnNumber: 15
                            }, this)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "win-coin",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: gift.image,
                                alt: gift.name
                            }, void 0, false, {
                                fileName: "[project]/components/GiftPopup.jsx",
                                lineNumber: 70,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/GiftPopup.jsx",
                            lineNumber: 69,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["card"].winTitle
                        }, void 0, false, {
                            fileName: "[project]/components/GiftPopup.jsx",
                            lineNumber: 72,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: gift.name
                        }, void 0, false, {
                            fileName: "[project]/components/GiftPopup.jsx",
                            lineNumber: 73,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "win-btn",
                            onClick: close,
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["card"].winButton
                        }, void 0, false, {
                            fileName: "[project]/components/GiftPopup.jsx",
                            lineNumber: 74,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/GiftPopup.jsx",
                    lineNumber: 56,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "close-x",
                    onClick: close,
                    "aria-label": "Tutup hadiah",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        width: "14",
                        height: "14",
                        viewBox: "0 0 14 14",
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M2 2l10 10M12 2L2 12",
                            stroke: "currentColor",
                            strokeWidth: "1.6",
                            strokeLinecap: "round"
                        }, void 0, false, {
                            fileName: "[project]/components/GiftPopup.jsx",
                            lineNumber: 81,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/GiftPopup.jsx",
                        lineNumber: 80,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/GiftPopup.jsx",
                    lineNumber: 79,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/GiftPopup.jsx",
            lineNumber: 55,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/GiftPopup.jsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
_s(GiftPopup, "7fE90LQ0WLofevI2xSpe/G+RQdA=");
_c = GiftPopup;
var _c;
__turbopack_context__.k.register(_c, "GiftPopup");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/GlassButton.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>GlassButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
const FLAKES = Array.from({
    length: 12
}, (_, i)=>({
        left: `${5 + i * 8}%`,
        delay: `${i * 7 % 12 * 0.12}s`,
        size: `${3 + i % 3}px`
    }));
function GlassButton({ children, variant = "red", pressing = false, disabled, className = "", ...rest }) {
    // kilau cair mengikuti kursor
    function glow(e) {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        className: `glass-btn ${variant} ${pressing ? "pressing" : ""} ${className}`,
        onPointerMove: glow,
        disabled: disabled || pressing,
        ...rest,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "snowfx",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "pile"
                    }, void 0, false, {
                        fileName: "[project]/components/GlassButton.jsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this),
                    FLAKES.map((f, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            style: {
                                left: f.left,
                                animationDelay: f.delay,
                                width: f.size,
                                height: f.size
                            }
                        }, i, false, {
                            fileName: "[project]/components/GlassButton.jsx",
                            lineNumber: 27,
                            columnNumber: 11
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/components/GlassButton.jsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "label",
                children: children
            }, void 0, false, {
                fileName: "[project]/components/GlassButton.jsx",
                lineNumber: 30,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/GlassButton.jsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
_c = GlassButton;
var _c;
__turbopack_context__.k.register(_c, "GlassButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/Snow.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Snow
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function Snow() {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Snow.useEffect": ()=>{
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const canvas = ref.current;
            const ctx = canvas.getContext("2d");
            let w, h, flakes, frame;
            let last = performance.now();
            const make = {
                "Snow.useEffect.make": ()=>({
                        x: Math.random() * w,
                        y: Math.random() * h,
                        r: 1.5 + Math.random() * 3,
                        v: 25 + Math.random() * 50,
                        p: Math.random() * Math.PI * 2
                    })
            }["Snow.useEffect.make"];
            function resize() {
                const dpr = Math.min(window.devicePixelRatio || 1, 2);
                w = canvas.clientWidth;
                h = canvas.clientHeight;
                canvas.width = w * dpr;
                canvas.height = h * dpr;
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                flakes = Array.from({
                    length: Math.min(180, Math.round(w * h / 8000))
                }, make);
            }
            function draw(now) {
                const dt = Math.min((now - last) / 1000, 0.05);
                last = now;
                ctx.clearRect(0, 0, w, h);
                ctx.fillStyle = "rgba(255,255,255,.95)";
                ctx.strokeStyle = "rgba(216, 216, 216, 0.55)";
                for (const f of flakes){
                    f.y += f.v * dt;
                    f.p += dt;
                    f.x += Math.sin(f.p) * 20 * dt;
                    if (f.y > h + f.r) Object.assign(f, make(), {
                        y: -f.r
                    });
                    ctx.beginPath();
                    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();
                }
                frame = requestAnimationFrame(draw);
            }
            resize();
            window.addEventListener("resize", resize);
            frame = requestAnimationFrame(draw);
            return ({
                "Snow.useEffect": ()=>{
                    cancelAnimationFrame(frame);
                    window.removeEventListener("resize", resize);
                }
            })["Snow.useEffect"];
        }
    }["Snow.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: ref,
        className: "snow",
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/components/Snow.jsx",
        lineNumber: 60,
        columnNumber: 10
    }, this);
}
_s(Snow, "8uVE59eA/r6b92xF80p7sH8rXLk=");
_c = Snow;
var _c;
__turbopack_context__.k.register(_c, "Snow");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/SpinWheel.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>SpinWheel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/card.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$giftStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/giftStore.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$sendLog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/sendLog.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$sound$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/sound.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
const N = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["gifts"].length;
const slice = 360 / N;
const COLORS = [
    "#c4161c",
    "#14803a"
];
const DURATION = 6000;
const BULBS = 24;
const BULB_COLORS = [
    "#ffd84d",
    "#ff6b6b",
    "#5be37d"
];
const easeOut = (t)=>1 - Math.pow(1 - t, 3);
const total = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["gifts"].reduce((s, g)=>s + (g.chance ?? 1), 0);
const percent = (g)=>`${Math.round((g.chance ?? 1) / total * 1000) / 10}%`;
const point = (deg, r)=>{
    const a = (deg - 90) * Math.PI / 180;
    return [
        100 + r * Math.cos(a),
        100 + r * Math.sin(a)
    ];
};
const under = (a)=>Math.floor((-a % 360 + 360) % 360 / slice);
function SpinWheel({ onPick, onWin }) {
    _s();
    const svg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const items = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const raf = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const tipRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("idle"); // idle | spinning | done
    const [tip, setTip] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SpinWheel.useEffect": ()=>({
                "SpinWheel.useEffect": ()=>cancelAnimationFrame(raf.current)
            })["SpinWheel.useEffect"]
    }["SpinWheel.useEffect"], []);
    // klik di luar tooltip = tutup (untuk layar sentuh)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SpinWheel.useEffect": ()=>{
            if (!tip) return;
            const off = {
                "SpinWheel.useEffect.off": (e)=>!tipRef.current?.contains(e.target) && setTip(false)
            }["SpinWheel.useEffect.off"];
            document.addEventListener("pointerdown", off);
            return ({
                "SpinWheel.useEffect": ()=>document.removeEventListener("pointerdown", off)
            })["SpinWheel.useEffect"];
        }
    }["SpinWheel.useEffect"], [
        tip
    ]);
    function pulse(i) {
        const el = items.current[i];
        if (!el) return;
        el.classList.remove("hit");
        void el.getBoundingClientRect();
        el.classList.add("hit");
    }
    function spin() {
        if (state !== "idle") return;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$sound$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["unlock"])();
        setTip(false);
        const winner = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$giftStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pickGift"])();
        const i = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["gifts"].indexOf(winner);
        const target = 360 * 6 - (i + 0.5) * slice + (Math.random() - 0.5) * slice * 0.7;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$giftStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveGift"])(winner);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$sendLog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sendLog"])("spin", winner.id);
        onPick(winner);
        setState("spinning");
        const finish = ()=>{
            svg.current.style.transform = `rotate(${target}deg)`;
            setState("done");
            onWin(winner);
        };
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
        const start = performance.now();
        let last = under(0);
        const frame = (now)=>{
            const t = Math.min((now - start) / DURATION, 1);
            const a = target * easeOut(t);
            svg.current.style.transform = `rotate(${a}deg)`;
            const idx = under(a);
            if (idx !== last) {
                last = idx;
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$sound$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tick"])();
                pulse(idx);
            }
            if (t < 1) raf.current = requestAnimationFrame(frame);
            else finish();
        };
        raf.current = requestAnimationFrame(frame);
    }
    const size = Math.min(46, 2 * 60 * Math.sin(Math.PI / N) * 0.9);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "panel wheel-box",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `tip ${tip ? "open" : ""}`,
                ref: tipRef,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "tip-btn",
                        "aria-label": __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["card"].tipTitle,
                        "aria-expanded": tip,
                        onClick: ()=>setTip((v)=>!v),
                        children: "?"
                    }, void 0, false, {
                        fileName: "[project]/components/SpinWheel.jsx",
                        lineNumber: 96,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "tip-pop",
                        role: "tooltip",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "tip-title",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["card"].tipTitle
                            }, void 0, false, {
                                fileName: "[project]/components/SpinWheel.jsx",
                                lineNumber: 106,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["gifts"].map((g)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: g.image,
                                                alt: ""
                                            }, void 0, false, {
                                                fileName: "[project]/components/SpinWheel.jsx",
                                                lineNumber: 110,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: g.name
                                            }, void 0, false, {
                                                fileName: "[project]/components/SpinWheel.jsx",
                                                lineNumber: 111,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: percent(g)
                                            }, void 0, false, {
                                                fileName: "[project]/components/SpinWheel.jsx",
                                                lineNumber: 112,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, g.id, true, {
                                        fileName: "[project]/components/SpinWheel.jsx",
                                        lineNumber: 109,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/SpinWheel.jsx",
                                lineNumber: 107,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SpinWheel.jsx",
                        lineNumber: 105,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SpinWheel.jsx",
                lineNumber: 95,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "wheel",
                onClick: spin,
                disabled: state !== "idle",
                "aria-label": "Putar wheel hadiah",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "pointer"
                    }, void 0, false, {
                        fileName: "[project]/components/SpinWheel.jsx",
                        lineNumber: 120,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        ref: svg,
                        viewBox: "0 0 200 200",
                        children: [
                            __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["gifts"].map((g, i)=>{
                                const [x1, y1] = point(i * slice, 90);
                                const [x2, y2] = point((i + 1) * slice, 90);
                                const mid = (i + 0.5) * slice;
                                const [x, y] = point(mid, 60);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: `M100 100 L${x1} ${y1} A90 90 0 ${slice > 180 ? 1 : 0} 1 ${x2} ${y2}Z`,
                                            fill: COLORS[i % 2],
                                            stroke: "#fff",
                                            strokeWidth: "1.2"
                                        }, void 0, false, {
                                            fileName: "[project]/components/SpinWheel.jsx",
                                            lineNumber: 129,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                            transform: `rotate(${mid} ${x} ${y})`,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                                className: "gift-img",
                                                ref: (el)=>items.current[i] = el,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("image", {
                                                    href: g.image,
                                                    x: x - size / 2,
                                                    y: y - size / 2,
                                                    width: size,
                                                    height: size
                                                }, void 0, false, {
                                                    fileName: "[project]/components/SpinWheel.jsx",
                                                    lineNumber: 137,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/SpinWheel.jsx",
                                                lineNumber: 136,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/SpinWheel.jsx",
                                            lineNumber: 135,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, g.id, true, {
                                    fileName: "[project]/components/SpinWheel.jsx",
                                    lineNumber: 128,
                                    columnNumber: 15
                                }, this);
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: "100",
                                cy: "100",
                                r: "95",
                                fill: "none",
                                stroke: "#fff",
                                strokeWidth: "10"
                            }, void 0, false, {
                                fileName: "[project]/components/SpinWheel.jsx",
                                lineNumber: 143,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SpinWheel.jsx",
                        lineNumber: 121,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        className: "bulbs",
                        viewBox: "0 0 200 200",
                        "aria-hidden": "true",
                        children: Array.from({
                            length: BULBS
                        }, (_, i)=>{
                            const [x, y] = point(i * 360 / BULBS, 95);
                            const fill = BULB_COLORS[i % 3];
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "bulb",
                                style: {
                                    "--i": i
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        className: "halo",
                                        cx: x,
                                        cy: y,
                                        r: "4.8",
                                        fill: fill
                                    }, void 0, false, {
                                        fileName: "[project]/components/SpinWheel.jsx",
                                        lineNumber: 153,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        className: "core",
                                        cx: x,
                                        cy: y,
                                        r: "2.3",
                                        fill: fill
                                    }, void 0, false, {
                                        fileName: "[project]/components/SpinWheel.jsx",
                                        lineNumber: 154,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, i, true, {
                                fileName: "[project]/components/SpinWheel.jsx",
                                lineNumber: 152,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/components/SpinWheel.jsx",
                        lineNumber: 147,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `hub ${state === "idle" ? "idle" : ""}`,
                        children: state === "idle" ? "SPIN" : "★"
                    }, void 0, false, {
                        fileName: "[project]/components/SpinWheel.jsx",
                        lineNumber: 160,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SpinWheel.jsx",
                lineNumber: 119,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/SpinWheel.jsx",
        lineNumber: 93,
        columnNumber: 5
    }, this);
}
_s(SpinWheel, "cYf67j+G14K7j+fMUSJ/im61RdU=");
_c = SpinWheel;
var _c;
__turbopack_context__.k.register(_c, "SpinWheel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/TypedMessage.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>TypedMessage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
function TypedMessage({ text, instant, onDone }) {
    _s();
    const chars = Array.from(text);
    const [n, setN] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(instant ? chars.length : 0);
    const done = n >= chars.length;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TypedMessage.useEffect": ()=>{
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                setN(chars.length);
                return;
            }
            const id = setInterval({
                "TypedMessage.useEffect.id": ()=>setN({
                        "TypedMessage.useEffect.id": (v)=>Math.min(v + 1, chars.length)
                    }["TypedMessage.useEffect.id"])
            }["TypedMessage.useEffect.id"], 40);
            return ({
                "TypedMessage.useEffect": ()=>clearInterval(id)
            })["TypedMessage.useEffect"];
        }
    }["TypedMessage.useEffect"], [
        chars.length
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TypedMessage.useEffect": ()=>{
            if (done) onDone();
        }
    }["TypedMessage.useEffect"], [
        done
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "panel typed",
        onClick: ()=>setN(chars.length),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                children: text
            }, void 0, false, {
                fileName: "[project]/components/TypedMessage.jsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "ghost",
                "aria-hidden": "true",
                children: text
            }, void 0, false, {
                fileName: "[project]/components/TypedMessage.jsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "live",
                "aria-hidden": "true",
                children: [
                    chars.slice(0, n).join(""),
                    !done && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        className: "caret",
                        children: "|"
                    }, void 0, false, {
                        fileName: "[project]/components/TypedMessage.jsx",
                        lineNumber: 27,
                        columnNumber: 19
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/TypedMessage.jsx",
                lineNumber: 25,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/TypedMessage.jsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
_s(TypedMessage, "CIqeRZQxGbMzAoncimmtHvycwvA=");
_c = TypedMessage;
var _c;
__turbopack_context__.k.register(_c, "TypedMessage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/giftStore.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "loadGift",
    ()=>loadGift,
    "pickGift",
    ()=>pickGift,
    "saveGift",
    ()=>saveGift
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/card.js [app-client] (ecmascript)");
;
const KEY = "xmas-gift";
function pickGift() {
    const total = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["gifts"].reduce((s, g)=>s + (g.chance ?? 1), 0);
    let r = Math.random() * total;
    for (const g of __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["gifts"]){
        r -= g.chance ?? 1;
        if (r < 0) return g;
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["gifts"][__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["gifts"].length - 1];
}
function saveGift(g) {
    try {
        localStorage.setItem(KEY, g.id);
    } catch  {}
}
function loadGift() {
    try {
        if (location.search.includes("reset")) localStorage.removeItem(KEY);
        return __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["gifts"].find((g)=>g.id === localStorage.getItem(KEY)) ?? null;
    } catch  {
        return null;
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/sendLog.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "sendLog",
    ()=>sendLog
]);
function sendLog(event, giftId) {
    fetch("/api/log", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            event,
            giftId
        }),
        keepalive: true
    }).catch(()=>{}); // gagal pun tidak muncul apa-apa di layar
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/sound.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "chime",
    ()=>chime,
    "tick",
    ()=>tick,
    "unlock",
    ()=>unlock
]);
let ctx;
function audio() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx ??= new AC();
    return ctx;
}
function unlock() {
    const c = audio();
    if (c && c.state === "suspended") c.resume();
}
function beep(freq, delay, dur, vol, type) {
    const c = audio();
    if (!c) return;
    const t = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol, t + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(c.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
}
const tick = ()=>beep(1300, 0, 0.05, 0.18, "triangle");
const chime = ()=>[
        784,
        988,
        1175,
        1568
    ].forEach((f, i)=>beep(f, i * 0.12, 0.6, 0.14, "sine"));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/data/card.js [app-client] (ecmascript)",((__turbopack_context__) => {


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
    message: `Merry Christmas, ${name}. Thank you for all the things you do, I may not say it all the time, but I really do appreciate you.\n\n Semoga tahun ini dan tahun-tahun berikutnya selalu punya banyak alasan buat kamu tersenyum, ketawa, dan bahagia.\n\n Wishing you lots of happiness and good things ahead. Merry Christmas and Happy New Year, ${name}!`,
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status && isValidElement(node._payload.value) ? node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),"[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
})]);})()

//# sourceMappingURL=_1chtvx0qawg2-._.js.map