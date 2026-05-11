import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

gsap.registerPlugin(ScrollTrigger)

const cards = [
    {
        id: 1,
        title: 'Pioneers',
        outerZ: 2,
        outerRotate: 4,
        x: 0,
        y: 0,
        scale: 1,
        bg: '#000',
        textColor: '#fff',
        desc: [
            "We're dedicated to creating the industry narrative that others follow 3 years from now. We paved the path for creative SEO, multi-channel search with Digital PR, and Social Search and we will continue to do it.",
            "We're on a mission to be the first search-first agency to win a Cannes Lion disrupting the status quo.",
        ],
        image: '/images/legacy/pioneers.webp',
    },
    {
        id: 2,
        title: 'Award Winning',
        outerZ: 1,
        outerRotate: -2,
        x: -5,
        y: -5,
        scale: 1.04,
        bg: '#b2f6e3',
        textColor: '#111212',
        desc: [
            "A roll top bath full of 79 awards. Voted The Drum's best agency outside of London. We are official judges for industry awards including Global Search Awards and Global Content Marketing Awards.",
        ],
        image: '/images/legacy/award.webp',
    },
    {
        id: 3,
        title: 'Speed',
        outerZ: 0,
        outerRotate: -6,
        x: -10,
        y: -10,
        scale: 1.08,
        bg: '#fff',
        textColor: '#111212',
        desc: [
            "People ask us why we are called Rise at Seven? Ever heard the saying Early Bird catches the worm? Google is moving fast, but humans are moving faster. We chase consumers, not algorithms. We've created a service which takes ideas to result within 60 minutes.",
        ],
        image: '/images/legacy/speed.webp',
    },
]

function LegacyCard({ card }) {
    return (
        <div
            className="w-full flex flex-col text-center rounded-2xl p-4 md:p-7 lg:items-center lg:rounded-3xl lg:aspect-square lg:px-14 lg:py-10"
            style={{ background: card.bg }}
        >
            <div className="flex flex-col items-center text-center gap-3 md:gap-5">
                <div className="rounded-xl overflow-hidden w-full aspect-[4/3] relative lg:aspect-square lg:rounded-2xl lg:w-48 2xl:w-56">
                    <picture>
                        <img
                            src={card.image}
                            alt={card.title}
                            className="absolute top-0 left-0 w-full h-full object-cover block"
                            loading="lazy"
                        />
                    </picture>
                </div>
                <div className="flex flex-col items-center gap-4 w-full">
                    <h2
                        className="inline-flex flex-wrap text-center justify-center text-[1.875rem] leading-none font-medium tracking-[-0.035em] m-0 relative lg:text-5xl xl:text-6xl 2xl:text-[4.5rem] 2xl:leading-[0.9]"
                        style={{ color: card.textColor }}
                    >
                        {card.title}
                    </h2>
                    <div className="w-full">
                        {card.desc.map((p, i) => (
                            <p
                                key={i}
                                className="text-sm leading-relaxed mb-5 last:mb-0 lg:text-base"
                                style={{ color: card.textColor }}
                            >
                                {p}
                            </p>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function LegacyCards() {
    const sectionRef = useRef(null)
    const cardRefs = useRef([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            cardRefs.current.forEach((el, i) => {
                if (el) {
                    gsap.set(el, {
                        rotation: cards[i].outerRotate,
                        x: cards[i].x,
                        y: cards[i].y,
                        scale: cards[i].scale,
                    })
                }
            })

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 2.5,
                },
            })

            if (cardRefs.current[0]) {
                tl.to(cardRefs.current[0], { yPercent: -130, rotation: -15, scale: 1, ease: 'power1.inOut' }, 'step1')
            }
            if (cardRefs.current[1]) {
                tl.to(cardRefs.current[1], { rotation: 4, x: 0, y: 0, scale: 1, ease: 'power1.inOut' }, 'step1')
            }
            if (cardRefs.current[2]) {
                tl.to(cardRefs.current[2], { rotation: -2, x: -5, y: -5, scale: 1.04, ease: 'power1.inOut' }, 'step1')
            }
            if (cardRefs.current[1]) {
                tl.to(cardRefs.current[1], { yPercent: -130, rotation: -15, scale: 1, ease: 'power1.inOut' }, 'step2')
            }
            if (cardRefs.current[2]) {
                tl.to(cardRefs.current[2], { rotation: 4, x: 0, y: 0, scale: 1, ease: 'power1.inOut' }, 'step2')
            }
            if (cardRefs.current[2]) {
                tl.to(cardRefs.current[2], { yPercent: -150, rotation: -15, scale: 1, ease: 'power1.inOut' }, 'step3')
            }
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={sectionRef}
            className="w-full relative [height:300vh] mt-[5vh] lg:mt-[5vh] lg:-mb-[25vh] max-md:h-auto max-md:px-4 max-md:py-10 max-md:mt-5 max-md:mb-5 z-10"
        >
            {/* Heading */}
            <div className="absolute top-0 left-0 w-full flex justify-center mt-10 z-10 max-md:relative max-md:mt-0 max-md:mb-5 2xl:mt-16">
                <h2
                    className="inline-flex flex-wrap text-center justify-center text-[#111212] text-base leading-[1.25] font-medium tracking-[-0.035em] m-0 lg:text-lg xl:text-xl 2xl:text-2xl"
                >
                    Legacy In The Making
                </h2>
            </div>

            {/* Desktop sticky */}
            <div className="sticky top-0 left-0 w-full h-svh overflow-hidden max-md:hidden">
                <div className="relative w-full h-full">
                    {cards.map((card, i) => (
                        <div
                            key={card.id}
                            ref={(el) => (cardRefs.current[i] = el)}
                            className="absolute top-0 left-0 w-full h-full flex items-start justify-center pt-[100px] lg:pt-[140px] 2xl:pt-[180px]"
                            style={{ zIndex: card.outerZ }}
                        >
                            <div className="w-full max-w-sm xl:max-w-xl 2xl:max-w-2xl">
                                <LegacyCard card={card} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Mobile swiper */}
            <div className="hidden max-md:block pb-10">
                <style>{`
          .legacy-progress-wrap {
            width: 100%; position: relative;
            padding: 12px 16px;
            margin-top: 20px; box-sizing: border-box;
          }
          .legacy-progressbar {
            width: 100%; height: 2px;
            background: rgba(0,0,0,0.08);
            border-radius: 2px; overflow: hidden; position: relative;
          }
          .legacy-progressbar .swiper-pagination-progressbar-fill {
            background: #111212; height: 100%;
            border-radius: 2px; transition: transform 0.7s ease;
          }
        `}</style>
                <div className="legacy-mobile">
                    <Swiper
                        modules={[Pagination]}
                        pagination={{
                            clickable: true,
                            type: 'progressbar',
                            el: '.legacy-progressbar',
                        }}
                        spaceBetween={16}
                        slidesPerView={1}
                        speed={1000}
                    >
                        {cards.map((card) => (
                            <SwiperSlide key={card.id}>
                                <LegacyCard card={card} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
                {/* Progress bar */}
                <div className="legacy-progress-wrap">
                    <div className="legacy-progressbar swiper-pagination-progressbar" />
                </div>
            </div>
        </section>
    )
}