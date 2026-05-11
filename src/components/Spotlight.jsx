import React from 'react';

export default function Spotlight() {
    const cards = [
        {
            id: 1,
            title: "Rise at Seven Appoints Hollie Lovell as Senior Operations Lead",
            author: "Ray Saddiq",
            time: "3 mins",
            image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop",
        },
        {
            id: 2,
            title: "Rise at Seven Exits Sheffield and Triples Manchester as new HQ",
            author: "Ray Saddiq",
            time: "2 mins",
            image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
        },
        {
            id: 3,
            title: "Ryan McNamara Is Now Rise at Seven's Global Operations Director",
            author: "Carrie Rose",
            time: "2 mins",
            image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1200&auto=format&fit=crop",
        },
    ];

    return (
        <div className="min-h-screen bg-white px-4 py-14 md:px-7">
            <div className="mx-auto max-w-7xl">
                <div className="mb-10 flex items-center justify-between">
                    <div>
                        <p className="mb-2 text-sm font-medium uppercase tracking-[0.3em] text-neutral-400">
                            Latest News
                        </p>
                        <h1 className="text-4xl font-bold tracking-tight text-black lg:text-5xl">
                            Spotlight Stories
                        </h1>
                    </div>
                    <button className="rounded-full border border-black px-6 py-3 text-sm font-semibold transition hover:bg-black hover:text-white">
                        View All
                    </button>
                </div>

                <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                    {cards.map((card) => (
                        <HoverCircleCard key={card.id} card={card} />
                    ))}
                </div>
            </div>
        </div>
    );
}

function HoverCircleCard({ card }) {
    const [pos, setPos] = React.useState({ x: 0, y: 0 });
    const [hovered, setHovered] = React.useState(false);

    const handleMouseEnter = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({ x: rect.width / 2, y: rect.height / 2 });
        setHovered(true);
    };

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    return (
        <div className="group relative">
            <div className="transition duration-500 group-hover:-translate-y-1">

                {/* ── Image wrapper: overflow hidden clips the circle ── */}
                <div
                    className="relative h-[430px] rounded-[32px]"
                    style={{ overflow: 'hidden', cursor: hovered ? 'none' : 'default' }}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={() => setHovered(false)}
                    onMouseMove={handleMouseMove}
                >
                    {/* Image */}
                    <img
                        src={card.image}
                        alt={card.title}
                        style={{
                            width: '100%', height: '100%', objectFit: 'cover', display: 'block',
                            transition: 'transform 0.7s ease',
                            transform: hovered ? 'scale(1.05)' : 'scale(1)',
                        }}
                    />

                    {/* Orange overlay */}
                    <div style={{
                        position: 'absolute', inset: 0,
                        background: '#b05f10',
                        opacity: hovered ? 1 : 0,
                        transition: 'opacity 0.4s ease',
                        pointerEvents: 'none',
                    }} />

                    {/* Single mint circle — follows cursor, arrow inside, clipped by parent */}
                    <div style={{
                        position: 'absolute',
                        left: pos.x,
                        top: pos.y,
                        width: '320px',
                        height: '320px',
                        borderRadius: '50%',
                        background: '#b2f2e3',
                        transform: `translate(-50%, -50%) scale(${hovered ? 1 : 0})`,
                        opacity: hovered ? 1 : 0,
                        transition: 'transform 0.5s cubic-bezier(0.34, 1.4, 0.64, 1), opacity 0.25s ease',
                        pointerEvents: 'none',
                        zIndex: 10,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none" viewBox="0 0 24 24"
                            strokeWidth={2.5} stroke="#111"
                            style={{ width: 30, height: 30 }}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round"
                                d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                        </svg>
                    </div>

                    {/* News badge */}
                    <div style={{
                        position: 'absolute', top: 20, left: 20, zIndex: 20,
                        background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(6px)',
                        borderRadius: 999, padding: '4px 14px',
                        fontSize: 11, fontWeight: 700, color: '#111',
                    }}>
                        News
                    </div>
                </div>

                {/* Meta */}
                <div className="space-y-4 px-1 pt-5">
                    <div className="flex items-center gap-3 text-sm text-neutral-600">
                        <div className="flex items-center gap-2">
                            <div className="h-6 w-6 overflow-hidden rounded-full">
                                <img
                                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
                                    alt="author" className="h-full w-full object-cover"
                                />
                            </div>
                            <span className="font-medium">{card.author}</span>
                        </div>
                        <span className="flex items-center gap-1">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {card.time}
                        </span>
                    </div>
                    <h2 className="text-[22px] font-bold leading-snug tracking-tight text-black">
                        {card.title}
                    </h2>
                </div>

            </div>
        </div>
    );
}

