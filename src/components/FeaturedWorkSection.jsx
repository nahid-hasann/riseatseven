import { useEffect, useRef, useState } from "react";

const projects = [
    {
        id: 1,
        title: "SIXT",
        year: "[2023 - 2025]",
        category: "Car rental",
        description: "An extra 3m clicks regionally through SEO",
        img: "/7/001.jpg",
        imgAlt: "BMW luxury car",
        overlayColor: "#CD7F32",
    },
    {
        id: 2,
        title: "Dojo — B2B",
        year: "[2021-2025]",
        category: "Card Machines",
        description: "A B2B success story for Dojo card machines",
        img: "/7/002.jpg",
        imgAlt: "Dojo card terminal",
        overlayColor: "#FFDAB9",
    },
    {
        id: 3,
        title: "Magnet Trade - B2B",
        year: "[2023-2024]",
        description: "A full service SEO success story 170%+ increase",
        img: "/7/003.png",
        imgAlt: "Productivity dashboard",
        overlayColor: "#E0BBE4",
    },
    {
        id: 4,
        title: "JD Sports",
        year: "[2022-2023]",
        category: "Esims",
        description: "Increasing brand and non brand visibility UK/ES",
        img: "/7/004.jpg",
        imgAlt: "Trading charts",
        overlayColor: "#CD7F32",
    },
    {
        id: 5,
        title: "Parkdean Resorts",
        year: "[2023-2025]",
        category: "Trainers",
        description: "65% up YoY in clicks for JDSports FR, IT, ES",
        img: "/7/005.jpg",
        imgAlt: "eSIM product",
        overlayColor: "#318CE7",
    },
    {
        id: 6,
        title: "Revolution Beauty",
        year: "[2022-2025]",
        category: "Easter Breaks",
        description: "Dominating Google and AI search",
        img: "/7/006.jpg",
        imgAlt: "JD Sports",
        overlayColor: "#FFDAB9",
    },
    {
        id: 7,
        title: "Lloyds Pharmacy",
        year: "[2019-2025]",
        category: "Rechargeable Lights",
        description: "Driving demand for Pooky Rechargeable Lights",
        img: "/7/007.jpg",
        imgAlt: "Holiday resort",
        overlayColor: "#318CE7",
    },
    {
        id: 8,
        title: "LittleThing",
        year: "[2021-2023]",
        category: "Uk Holidays",
        description: "Increasing brand and non brand visibility UK/ES",
        img: "/7/008.jpg",
        imgAlt: "Flowers",
        overlayColor: "#DA70D6",
    },
    {
        id: 9,
        title: "Revolution Beauty",
        year: "[2021-2023]",
        category: "E-commerce",
        description: "Building the UK's leading beauty dupe brand",
        img: "/7/009.png",
        imgAlt: "Flowers",
        overlayColor: "#FFC1CC",
    },
];

const VISIBLE_COUNT = 5;
const ACTIVE_POSITION = 2;
const ITEM_HEIGHT = 72;

function FontLoader() {
    useEffect(() => {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href =
            "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap";
        document.head.appendChild(link);
        return () => document.head.removeChild(link);
    }, []);
    return null;
}

function DesktopSection() {
    const containerRef = useRef(null);
    const imageAreaRef = useRef(null);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
    const [cursorVisible, setCursorVisible] = useState(false);
    const [hoveredIdx, setHoveredIdx] = useState(null);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;
        const onScroll = () => {
            const rect = el.getBoundingClientRect();
            const totalScroll = el.offsetHeight - window.innerHeight;
            const scrolled = -rect.top;
            const p = Math.max(0, Math.min(1, scrolled / totalScroll));
            setScrollProgress(p);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const handleImageAreaMouseMove = (e) => {
        const area = imageAreaRef.current;
        if (!area) return;
        const rect = area.getBoundingClientRect();
        setCursorPos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    const total = projects.length;
    const raw = scrollProgress * total;
    const currentIdx = Math.min(total - 1, Math.floor(raw));
    const t = raw - Math.floor(raw);

    const getImgY = (i) => {
        if (i < currentIdx) return -110;
        if (i === currentIdx) return -(t * 110);
        if (i === currentIdx + 1) return 110 - t * 110;
        return 110;
    };

    const getImgVisible = (i) => i === currentIdx || i === currentIdx + 1;

    const windowStart = currentIdx - ACTIVE_POSITION;

    const getItemStyle = (i) => {
        const rawPos = i - windowStart - t;
        const isActive = i === currentIdx;
        const isNextActive = i === currentIdx + 1;

        if (rawPos < -0.8 || rawPos >= VISIBLE_COUNT) return null;

        let opacity = 1;
        if (rawPos < 0.3) opacity = Math.max(0, rawPos / 0.3);
        else if (rawPos > VISIBLE_COUNT - 1.3) opacity = Math.max(0, (VISIBLE_COUNT - rawPos) / 1.3);

        if (!isActive && !isNextActive) {
            opacity = Math.min(opacity, 0.25);
        } else if (isActive) {
            opacity = Math.min(opacity, t < 0.6 ? 1 : 1 - ((t - 0.6) / 0.4) * 0.75);
        } else if (isNextActive) {
            opacity = Math.min(opacity, t < 0.4 ? 0.25 : 0.25 + ((t - 0.4) / 0.6) * 0.75);
        }

        return { translateY: rawPos * ITEM_HEIGHT, opacity };
    };

    const highlightIdx = t < 0.5 ? currentIdx : currentIdx + 1;

    return (
        <div className=" p-6">
            <div
                ref={containerRef}
                style={{ height: `${(total + 0.5) * 100}vh` }}
                className="relative"
            >
                <div
                    className="sticky top-6 bg-[#0f0f0f] rounded-3xl overflow-hidden flex"
                    style={{ height: "calc(100vh - 48px)" }}
                >
                    {/* ── LEFT: text ── */}
                    <div className="w-[44%] flex-shrink-0 flex flex-col py-12 pl-12 pr-6 overflow-hidden">
                        <p className="text-white text-[22px] tracking-[0.18em] uppercase pt-16 flex-shrink-0">
                            Featured Work
                        </p>

                        <div className="flex-1 relative overflow-hidden">
                            {projects.map((p, i) => {
                                const s = getItemStyle(i);
                                if (!s) return null;
                                const isHighlight = i === highlightIdx;
                                const isPast = i < highlightIdx;
                                return (
                                    <div
                                        key={p.id}
                                        className="absolute left-0 right-0 top-0 will-change-transform"
                                        style={{
                                            transform: `translateY(${s.translateY}px)`,
                                            opacity: s.opacity,
                                        }}
                                    >
                                        <div className="flex items-baseline gap-2.5">
                                            <h2
                                                className="m-0 leading-none"
                                                style={{
                                                    fontWeight: 700,
                                                    letterSpacing: "-0.03em",
                                                    lineHeight: 1.08,
                                                    fontSize: isHighlight ? "clamp(40px,4.8vw,70px)" : "clamp(30px,3.6vw,54px)",
                                                    color: isHighlight
                                                        ? "#ffffff"
                                                        : isPast
                                                            ? "rgba(255,255,255,0.12)"
                                                            : "rgba(255,255,255,0.28)",
                                                    transition: "color 0.35s ease, font-size 0.35s ease",
                                                }}
                                            >
                                                {p.title}
                                            </h2>
                                            <span
                                                className="text-[10px] whitespace-nowrap flex-shrink-0 self-start mt-2"
                                                style={{
                                                    color: isHighlight ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.12)",
                                                    transition: "color 0.35s ease",
                                                }}
                                            >
                                                {p.year}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* ── RIGHT: image area ── */}
                    <div
                        ref={imageAreaRef}
                        className="flex-1 flex items-center justify-center py-5 relative"
                        style={{ cursor: "none" }}
                        onMouseMove={handleImageAreaMouseMove}
                        onMouseEnter={(e) => {
                            setCursorVisible(true);
                            handleImageAreaMouseMove(e);
                        }}
                        onMouseLeave={() => { setCursorVisible(false); setHoveredIdx(null); }}
                    >
                        {cursorVisible && (
                            <div
                                className="absolute pointer-events-none z-50 flex items-center justify-center"
                                style={{
                                    left: cursorPos.x,
                                    top: cursorPos.y,
                                    width: 135,
                                    height: 135,
                                    borderRadius: "50%",
                                    background: "#b0f5e1",
                                    transform: "translate(-50%, -50%)",
                                }}
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0f0f0f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M7 17L17 7M7 7h10v10" />
                                </svg>
                            </div>
                        )}

                        <div
                            className="relative flex-shrink-0"
                            style={{ width: "627px", height: "427px", maxWidth: "100%" }}
                        >
                            {projects.map((p, i) => {
                                if (!getImgVisible(i)) return null;
                                const y = getImgY(i);
                                const isThisHovered = hoveredIdx === i;

                                return (
                                    <div
                                        key={p.id}
                                        className="absolute inset-0 will-change-transform"
                                        style={{
                                            transform: `translateY(${y}%)`,
                                            borderRadius: "14px",
                                            overflow: "hidden",
                                        }}
                                        onMouseEnter={() => setHoveredIdx(i)}
                                        onMouseLeave={() => setHoveredIdx(null)}
                                    >
                                        <img
                                            src={p.img}
                                            alt={p.imgAlt}
                                            className="w-full h-full object-cover block"
                                        />

                                        <div
                                            style={{
                                                position: "absolute",
                                                inset: 0,
                                                background: p.overlayColor,
                                                clipPath: isThisHovered
                                                    ? "circle(150% at 50% 100%)"
                                                    : "circle(0% at 50% 100%)",
                                                transition: "clip-path 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                                                pointerEvents: "none",
                                            }}
                                        />

                                        <div
                                            style={{
                                                position: "absolute",
                                                top: 16,
                                                left: 16,
                                                right: 100,
                                                zIndex: 2,
                                                opacity: isThisHovered ? 1 : 0,
                                                transition: "opacity 0.15s ease",
                                                pointerEvents: "none",
                                            }}
                                        >
                                            <p style={{
                                                fontSize: "50px",
                                                color: "rgb(17, 18, 18)",
                                                margin: 0,
                                                lineHeight: 1,
                                                fontWeight: 600,
                                            }}>
                                                {p.description}
                                            </p>
                                        </div>

                                        <div
                                            style={{
                                                position: "absolute",
                                                inset: 0,
                                                background: p.overlayColor,
                                                clipPath: isThisHovered
                                                    ? "circle(150% at 50% 100%)"
                                                    : "circle(0% at 50% 100%)",
                                                transition: "clip-path 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                                                pointerEvents: "none",
                                            }}
                                        />

                                        {p.category && (
                                            <div
                                                className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full px-[14px] py-[10px]"
                                                style={{
                                                    zIndex: 2,
                                                    background: isThisHovered ? "rgba(0,0,0,0.12)" : "rgba(255,255,255,0.25)",
                                                    backdropFilter: "blur(1px)",
                                                    transition: "background 0.15s ease 0.1s",
                                                }}
                                            >
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                                                    stroke={isThisHovered ? "#0f0f0f" : "white"}
                                                    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                                                    style={{ transition: "stroke 0.15s ease 0.1s" }}
                                                >
                                                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                                                </svg>
                                                <span style={{
                                                    fontSize: "16px",
                                                    color: isThisHovered ? "#0f0f0f" : "white",
                                                    transition: "color 0.15s ease 0.1s",
                                                }}>
                                                    {p.category}
                                                </span>
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                                                    stroke={isThisHovered ? "#0f0f0f" : "white"}
                                                    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                                                    style={{ transition: "stroke 0.15s ease 0.1s" }}
                                                >
                                                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                                    <polyline points="16 7 22 7 22 13" />
                                                </svg>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA */}
            <div className="flex justify-center pt-9">
                <button className="relative overflow-hidden bg-white text-black font-bold flex items-center justify-center h-[45px] w-[190px] rounded-[24px] hover:rounded-[12px] transition-all duration-300 ease-in-out group/btn active:scale-95">
                    <div className="relative h-[16px] w-full flex flex-col items-center overflow-hidden pointer-events-none">
                        <span className="text-[14px] leading-none transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/btn:-translate-y-7">Explore Our Works ↗</span>
                        <span className="absolute top-7 text-[14px] leading-none transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/btn:-translate-y-7">Explore Our Works ↗</span>
                    </div>
                </button>
            </div>
        </div>
    );
}

function MobileSection() {
    return (
        <div className="px-4">
            <div className="bg-[#0f0f0f] px-5 py-5 rounded-[20px] ">
                <p className="text-white  text-[17px] tracking-[0.18em] uppercase mb-5">
                    Featured Work
                </p>

                <div className="flex flex-col gap-5">
                    {projects.map((p) => (
                        <div
                            key={p.id}
                            className="relative w-full rounded-2xl overflow-hidden"
                            style={{ height: "58vw", minHeight: "200px" }}
                        >
                            <img
                                src={p.img}
                                alt={p.imgAlt}
                                className="w-full h-full object-cover"
                            />
                            <div
                                className="absolute inset-0"
                                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 55%)" }}
                            />
                            <div className="absolute bottom-3.5 left-3.5">
                                <p className="text-white/45 text-[10px] mb-0.5">
                                    {p.year}
                                </p>
                                <h3
                                    className="text-white font-bold leading-none m-0"
                                    style={{
                                        fontSize: "clamp(30px,5.5vw,28px)",
                                        letterSpacing: "-0.02em",
                                    }}
                                >
                                    {p.title}
                                </h3>
                            </div>
                            {p.category && (
                                <div
                                    className="absolute top-3.5 right-3.5 flex items-center gap-1 rounded-full px-3 py-1"
                                    style={{
                                        background: "rgba(255,255,255,0.15)",
                                        backdropFilter: "blur(10px)",
                                        border: "1px solid rgba(255,255,255,0.2)",
                                    }}
                                >
                                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                                    </svg>
                                    <span className="text-white text-[11px]">
                                        {p.category}
                                    </span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

             
            </div>
            <div className="flex justify-center mt-4">
                <button className="flex items-center justify-center w-full gap-2 bg-white text-center text-[#0f0f0f] rounded-full px-6 py-3 text-[16px]  cursor-pointer border-none">
                    Explore Our Work ↗
                </button>
            </div>
        </div>
    );
}

export default function FeaturedWorkSection() {
    return (
        <>
            <div className="mb-12 lg:mb-24">
                <FontLoader />
                <div className="hidden md:block">
                    <DesktopSection />
                </div>
                <div className="md:hidden">
                    <MobileSection />
                </div>
           </div>
        </>
    );
}