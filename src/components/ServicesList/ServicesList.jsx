import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'

const services = [
    { id: 1, title: 'Digital PR', href: '/services/digital-pr', hoverImage: '/images/services/digital-pr.jpg', mobileImg: '/images/services/digital-pr.jpg' },
    { id: 2, title: 'Organic Social & Content', href: '/services/social', hoverImage: '/images/services/social-content.jpg', mobileImg: '/images/services/social-content.jpg' },
    { id: 3, title: 'Search & Growth Strategy', href: '/services/strategy-growth', hoverImage: '/images/services/strategy-growth.jpg', mobileImg: '/images/services/strategy-growth.jpg' },
    { id: 4, title: 'Content Experience', href: '/services/content-experience', hoverImage: '/images/services/content-experience.jpg', mobileImg: '/images/services/content-experience.jpg' },
    { id: 5, title: 'Data & Insights', href: '/services/data-insights', hoverImage: '/images/services/data-insights.jpg', mobileImg: '/images/services/data-insights.jpg' },
    { id: 6, title: 'Onsite SEO', href: '/services/onsite-seo', hoverImage: '/images/services/onsite-seo.jpg', mobileImg: '/images/services/onsite-seo.jpg' },
]

function splitChars(text) {
    return text.split('').map((char, i) =>
        char === ' ' ? ' ' : <span key={i} className="sh-char inline-block will-change-transform">{char}</span>
    )
}

function ViewAllBtn() {
    const [hovered, setHovered] = useState(false)
    return (
        <button
            type="button"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="inline-flex justify-center items-center gap-2 px-6 py-3 rounded-[24px] bg-white text-[#111212] text-base font-medium tracking-[-0.025em] no-underline overflow-hidden relative border-none outline-none cursor-pointer w-full md:w-auto flex-row-reverse transition-[border-radius] duration-300 hover:rounded-xl"
        >
            <div className="relative overflow-hidden">
                <div className={`flex items-center gap-2 transition-transform duration-[600ms] ease-[cubic-bezier(0.135,0.9,0.15,1)] ${hovered ? '-translate-y-6' : 'translate-y-0'}`}>
                    <span>View All Services</span>
                    <span className="text-xs inline-block align-middle mt-1">↗</span>
                </div>
                <div className={`flex items-center gap-2 absolute top-0 left-0 transition-transform duration-[600ms] ease-[cubic-bezier(0.135,0.9,0.15,1)] ${hovered ? 'translate-y-0' : 'translate-y-6'}`}>
                    <span>View All Services</span>
                    <span className="text-xs inline-block align-middle mt-1">↗</span>
                </div>
            </div>
        </button>
    )
}

function ServicesItem({ service, isLast }) {
    const [hovered, setHovered] = useState(false)
    return (
        <div className="relative">
            {!isLast && (
                <div className="absolute w-full bottom-0 left-0 z-0 after:content-[''] after:block after:w-[90%] after:h-px after:bg-[#bebebe]" />
            )}
            <button
                type="button"
                className="grid relative z-10 no-underline text-[#111212] cursor-pointer w-full text-left bg-transparent border-none outline-none appearance-none"
                style={{ gridTemplateColumns: '1fr' }}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                {/* ── Text row ── */}
                <div
                    className={`relative z-20 flex items-center gap-3 py-4 lg:py-6 transition-colors duration-500 ease-[cubic-bezier(0.135,0.9,0.15,1)] ${hovered ? 'text-white' : 'text-[#111212]'}`}
                    style={{ gridColumn: '1', gridRow: '1' }}
                >
                    {service.mobileImg && (
                        <div className="md:hidden inline-flex relative w-12 h-12 rounded-[10px] overflow-hidden flex-shrink-0">
                            <img src={service.mobileImg} alt="" className="w-full h-full object-cover absolute inset-0" />
                        </div>
                    )}
                    <div className="pl-0 md:pl-10 w-full">
                        <div className="relative flex items-center">

                            {/* ── Arrow icon — title এর সাথে same size ── */}
                            <div
                                className="absolute left-0 top-1/2 -translate-y-1/2 overflow-hidden"
                                style={{ width: '2.5rem', height: '2.5rem' }}
                            >
                                <div
                                    className="w-full h-full flex items-center justify-center transition-transform duration-[400ms] ease-[cubic-bezier(0.135,0.9,0.15,1)]"
                                    style={{
                                        transform: hovered
                                            ? 'translate(0,0) rotate(0deg)'
                                            : 'translate(-110%,110%) rotate(-45deg)',
                                    }}
                                >
                                    <span
                                        className="font-medium leading-none select-none"
                                        style={{ fontSize: 'clamp(1.4rem, 2.5vw, 2.8rem)' }}
                                    >
                                        ↗
                                    </span>
                                </div>
                            </div>

                            {/* ── Title ── */}
                            <div
                                className="transition-transform duration-500 ease-[cubic-bezier(0.135,0.9,0.15,1)]"
                                style={{ transform: hovered ? 'translateX(3rem)' : 'translateX(0)' }}
                            >
                                <span className="inline-block font-medium tracking-[-0.035em] leading-snug whitespace-normal text-2xl lg:text-4xl xl:text-5xl 2xl:text-6xl lg:whitespace-nowrap lg:leading-none">
                                    {service.title}
                                </span>
                            </div>

                        </div>
                    </div>
                </div>

                {/* ── Background image on hover ── */}
                <div
                    className={`relative z-10 rounded-[2rem] overflow-hidden bg-black transition-opacity duration-500 ease-[cubic-bezier(0.135,0.9,0.15,1)] ${hovered ? 'opacity-100' : 'opacity-0'}`}
                    style={{ gridColumn: '1', gridRow: '1' }}
                >
                    <div
                        className="w-full h-full opacity-60 transition-transform duration-500 ease-[cubic-bezier(0.135,0.9,0.15,1)]"
                        style={{ transform: hovered ? 'scale(1.05)' : 'scale(1)' }}
                    >
                        <div className="relative overflow-hidden w-full h-full">
                            <img src={service.hoverImage} alt="" className="absolute inset-0 w-full h-full object-cover object-center" />
                        </div>
                    </div>
                </div>
            </button>
        </div>
    )
}

export default function ServicesList() {
    const sectionRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            const chars = sectionRef.current.querySelectorAll('.sh-char')
            gsap.from(chars, { y: 80, rotate: 8, opacity: 0, duration: 0.6, stagger: 0.03, ease: 'power3.out' })
        }, sectionRef)
        return () => ctx.revert()
    }, [])

    return (
        <section ref={sectionRef} className="w-full px-4 md:px-7 overflow-hidden pb-12 lg:pb-24 ">
            <div className="grid grid-cols-12 gap-y-3 gap-x-3 md:gap-y-7 md:gap-x-5 pt-0 lg:pt-5">

                <div className="col-span-12 grid grid-cols-12 gap-y-3 gap-x-3 md:gap-y-7 md:gap-x-5 md:border-b md:border-[#bebebe] md:pb-5">
                    <div className="col-span-11 md:col-span-9 flex items-end">
                        <h2
                            className="inline-flex flex-col flex-wrap relative text-left justify-start text-[#111212] m-0 font-medium tracking-[-0.035em] leading-[0.9] text-6xl md:text-[100px] lg:pr-1 lg:pb-2 lg:mt-4 lg:mb-[-12px]"
                            aria-label="Our Services"
                        >
                            <div className="flex flex-wrap relative text-left justify-start w-full">
                                <span className="inline mr-3">{splitChars('Our')}</span>
                                <span className="inline-flex flex-shrink-0 relative overflow-hidden bg-black/[0.08] mr-2 md:mr-3 rounded-[15%] w-[54px] md:w-[90px] h-[54px] md:h-[90px] items-center hover:bg-black/[0.05]">
                                    <img src="/images/services/heading.jpg" alt="" className="w-full h-full object-cover object-center block" />
                                </span>
                                <span className="inline mr-3">{splitChars('Services')}</span>
                            </div>
                        </h2>
                    </div>
                    <div className="hidden md:flex items-center justify-end col-span-3">
                        <ViewAllBtn />
                    </div>
                </div>

                <div className="col-span-12 grid grid-cols-12 gap-x-2">
                    {services.map((svc) => (
                        <div key={svc.id} className="col-span-12 md:col-span-6 -mt-px -mb-px">
                            <ServicesItem
                                service={svc}
                                isLast={svc.id === 5 || svc.id === 6}
                            />
                        </div>
                    ))}
                </div>

                <div className="col-span-12 block md:hidden">
                    <ViewAllBtn />
                </div>

            </div>
        </section>
    )
}