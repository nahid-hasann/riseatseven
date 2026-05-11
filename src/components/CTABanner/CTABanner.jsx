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
            gsap.set(heading, {
                y: yStart,
                x: headingWidth - windowWidth + windowWidth * 0.5,
            })

            gsap.to(heading, {
                x: -(headingWidth - windowWidth + 1000),
                y: yEnd,
                ease: 'power1.inOut',
                scrollTrigger: {
                    trigger,
                    start: 'top 70%',
                    end: '+=' + (headingWidth - windowWidth + windowHeight * 0.35),
                    scrub: 2,
                },
            })
        }, triggerRef)

        return () => ctx.revert()
    }, [])

    return (
        <div className="overflow-hidden hidden lg:block">
            <div
                className="flex h-[35vh] lg:h-[100vh]"
                ref={triggerRef}
            >
                <div
                    className="cta-heading font-medium leading-[0.9] text-[#111212] whitespace-nowrap font-['saans',system-ui,sans-serif]"
                    style={{ letterSpacing: '-0.035em' }}
                    ref={headingRef}
                    aria-label="Ready to Rise at Seven?"
                >
                    Ready to Rise at Seven?
                </div>
            </div>
        </div>
    )
}