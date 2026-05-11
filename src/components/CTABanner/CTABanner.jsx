import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const styles = `
.cta-heading {
    flex-shrink: 0;
    font-size: 30vw;
}
@media (min-width: 1024px) {
    .cta-heading { font-size: 16vw; }
}
@media (min-width: 1600px) {
    .cta-heading { font-size: 14vw; }
}
`

export default function CTABanner() {
    const triggerRef = useRef(null)
    const headingRef = useRef(null)

    useEffect(() => {
        const styleEl = document.createElement('style')
        styleEl.textContent = styles
        document.head.appendChild(styleEl)
        return () => { document.head.removeChild(styleEl) }
    }, [])

    useEffect(() => {
        const trigger = triggerRef.current
        const heading = headingRef.current
        if (!trigger || !heading) return

        const headingWidth = heading.offsetWidth
        const windowWidth = window.innerWidth
        const windowHeight = window.innerHeight

        let yStart = 150
        let yEnd = 400

        if (windowWidth < 1024) {
            yStart = 100
            yEnd = 200
        }

        const ctx = gsap.context(() => {
            const chars = Array.from(heading.querySelectorAll('.char'))

            // Total horizontal distance the text needs to move (so right edge stops at center of screen)
            const xTravelDistance = headingWidth + windowWidth * 0.5;
            
            // Shorter scroll duration means the text moves horizontally FASTER relative to scrolling
            const scrollDuration = xTravelDistance * 0.6;

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger,
                    start: 'top top',
                    end: '+=' + scrollDuration,
                    scrub: 0.5, // Reduced scrub for a snappier, faster feel
                    pin: true,
                }
            })

            // Move the entire heading left
            tl.fromTo(heading,
                { x: windowWidth },
                { x: windowWidth - xTravelDistance, ease: 'none', duration: 1 },
                0
            )

            // Duration for falling perfectly matches the time it takes to move half a screen width
            const fallDuration = (windowWidth * 0.5) / xTravelDistance;

            // Make each character fall into place
            chars.forEach((char) => {
                const enterProgress = char.offsetLeft / xTravelDistance
                
                tl.fromTo(char, {
                    y: -400,
                    rotation: gsap.utils.random(-60, 60),
                    opacity: 0,
                }, {
                    y: 0,
                    rotation: 0,
                    opacity: 1,
                    ease: 'power2.out',
                    duration: fallDuration,
                }, Math.max(0, enterProgress - 0.02))
            })

        }, triggerRef)

        return () => ctx.revert()
    }, [])

    const text = "Ready to Rise at Seven?"

    return (
        <div className="overflow-hidden hidden lg:block lg:-mt-[20vh] lg:-mb-[25vh]">
            <div
                className="flex items-center h-[35vh] lg:h-[100vh]"
                ref={triggerRef}
            >
                <div
                    className="cta-heading relative flex font-medium leading-[0.9] text-[#111212] whitespace-nowrap font-['saans',system-ui,sans-serif]"
                    style={{ letterSpacing: '-0.035em' }}
                    ref={headingRef}
                    aria-label={text}
                >
                    {text.split('').map((char, i) => (
                        <span 
                            key={i} 
                            className="char inline-block" 
                            style={{ whiteSpace: char === ' ' ? 'pre' : 'normal', transformOrigin: 'center center' }}
                        >
                            {char}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    )
}