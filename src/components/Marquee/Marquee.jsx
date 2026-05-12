import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const styles = `
.marquee-title-wrap { cursor: none; }

.marquee-title {
    font-size: 4rem;
}
@media (min-width: 1024px) {
    .marquee-title { font-size: 6rem; }
}
@media (min-width: 1280px) {
    .marquee-title { font-size: 13rem; }
}

.marquee-img-wrap {
    width: 20vw;
}
@media (min-width: 768px) {
    .marquee-img-wrap { width: 15vw; }
}
@media (min-width: 1024px) {
    .marquee-img-wrap {
        width: 12vw;
        margin-top: 2.5vw;
        border-radius: 24px;
    }
}
`

export default function Marquee() {
    const sectionRef = useRef(null)
    const trackRef = useRef(null)
    const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
    const [showCursor, setShowCursor] = useState(false)

    useEffect(() => {
        const styleEl = document.createElement('style')
        styleEl.textContent = styles
        document.head.appendChild(styleEl)
        return () => { document.head.removeChild(styleEl) }
    }, [])

    useEffect(() => {
        const ctx = gsap.context(() => {
            const track = trackRef.current
            if (!track) return

            const groupWidth = track.children[0]?.offsetWidth || 1

            const isMobile = window.innerWidth < 768;

            gsap.to(track, {
                x: () => -(groupWidth * 3),
                duration: isMobile ? 80 : 200,
                repeat: -1,
                ease: 'none',
            })
        }, sectionRef)

        const section = sectionRef.current
        if (!section) return

        const handleMouseMove = (e) => {
            setCursorPos({ x: e.clientX, y: e.clientY })
        }

        const handleMouseEnter = () => setShowCursor(true)
        const handleMouseLeave = () => setShowCursor(false)

        const titles = section.querySelectorAll('.marquee-title-wrap')
        titles.forEach((el) => {
            el.addEventListener('mousemove', handleMouseMove)
            el.addEventListener('mouseenter', handleMouseEnter)
            el.addEventListener('mouseleave', handleMouseLeave)
        })

        return () => {
            ctx.revert()
            titles.forEach((el) => {
                el.removeEventListener('mousemove', handleMouseMove)
                el.removeEventListener('mouseenter', handleMouseEnter)
                el.removeEventListener('mouseleave', handleMouseLeave)
            })
        }
    }, [])

    const group = (
        <div className="flex items-center gap-4 px-2 py-5 shrink-0 lg:gap-10 lg:px-5 lg:py-10">
            <button type="button" className="marquee-title-wrap flex flex-1 no-underline border-none bg-transparent outline-none cursor-pointer p-0 appearance-none">
                <h2
                    className="marquee-title inline-flex flex-wrap text-left justify-start text-[#111212] leading-[0.9] font-medium m-0 flex-1 whitespace-nowrap font-['saans',system-ui,sans-serif]"
                    style={{ letterSpacing: '-0.035em' }}
                >
                    Chasing Consumers
                </h2>
            </button>
            <div className="marquee-img-wrap shrink-0 rounded-2xl overflow-hidden">
                <div className="relative overflow-hidden w-full pt-[100%]">
                    <img
                        src="/images/marquee/marquee-1.jpg"
                        alt=""
                        className="absolute top-0 left-0 w-full h-full object-cover block"
                    />
                </div>
            </div>
            <button type="button" className="marquee-title-wrap flex flex-1 no-underline border-none bg-transparent outline-none cursor-pointer p-0 appearance-none">
                <h2
                    className="marquee-title inline-flex flex-wrap text-left justify-start text-[#111212] leading-[0.9] font-medium m-0 flex-1 whitespace-nowrap font-['saans',system-ui,sans-serif]"
                    style={{ letterSpacing: '-0.035em' }}
                >
                    Not Algorithms
                </h2>
            </button>
        </div>
    )

    return (
        <section
            className="w-full overflow-hidden p-0 relative font-['saans',system-ui,sans-serif]"
            ref={sectionRef}
        >
            <div
                className="flex gap-0 will-change-transform"
                ref={trackRef}
            >
                {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="flex shrink-0">
                        {group}
                    </div>
                ))}
            </div>

            {showCursor && (
                <div
                    className="fixed z-[9999] pointer-events-none bg-[#b2f6e3] text-[#111212] text-xs font-medium uppercase whitespace-nowrap px-6 py-3 rounded-[100px] border-none flex items-center gap-2 font-['saans',system-ui,sans-serif]"
                    style={{
                        left: cursorPos.x,
                        top: cursorPos.y,
                        transform: 'translate(-50%, -50%)',
                        letterSpacing: '0.05em',
                    }}
                >
                    Send Us your Brief <span>↗</span>
                </div>
            )}
        </section>
    )
}