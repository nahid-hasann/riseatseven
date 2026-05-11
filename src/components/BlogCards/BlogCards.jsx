import { useRef, useCallback, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

/* ─────────────────────────────────────────
   Inline styles (replaces BlogCard.css +
   BlogCards.css – no external CSS needed)
───────────────────────────────────────── */
const styles = `
  .blog-card-link {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
    width: 100%;
    text-decoration: none;
    color: inherit;
    transition: transform 0.3s ease;
    cursor: none;
  }
  .blog-card-link:hover { transform: translateY(-8px); }
  .blog-card-link:hover .circle-mask {
    clip-path: circle(120% at 50% 100%);
  }

  /* image grid */
  .blog-card-grid {
    display: grid;
    width: 100%;
    position: relative;
  }
  .blog-card-tags {
    grid-column: 1;
    grid-row: 1;
    z-index: 20;
    padding: 12px;
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    align-items: flex-start;
    align-content: flex-start;
  }
  .blog-card-tag {
    display: inline-flex;
    align-items: center;
    font-weight: 500;
    letter-spacing: 0;
    line-height: 1;
    border-radius: 9999px;
    font-size: 0.875rem;
    padding: 4px 12px;
    min-height: 28px;
    color: #fff;
    background: rgba(255,255,255,0.2);
    backdrop-filter: blur(4px);
  }

  /* blur bg */
  .blog-card-blur-bg {
    grid-column: 1;
    grid-row: 1;
    z-index: 10;
    position: relative;
    border-radius: 16px;
    overflow: hidden;
    aspect-ratio: 1 / 1;
    clip-path: circle(0% at 50% 100%); /* 🔥 bottom center */
  transition: clip-path 0.5s cubic-bezier(0.4, 0, 0.2, 1);

    // nahid islam amar nam
  }
  @media (min-width:1024px) { .blog-card-blur-bg { border-radius: 24px; } }
  .blog-card-blur-img {
    width: 100%; height: 100%;
    object-fit: cover; display: block;
    filter: blur(8px); transform: scale(1.2);
  }

  /* main image */
  .blog-card-image-wrap {
    grid-column: 1; grid-row: 1;
    aspect-ratio: 1 / 1;
    position: relative;
    border-radius: 16px;
    overflow: hidden;
  }
  @media (min-width:1024px) { .blog-card-image-wrap { border-radius: 24px; } }
  .blog-card-image {
    position: absolute; top:0; left:0;
    width:100%; height:100%;
    object-fit: cover; display: block;
  }

  /* content */
  .blog-card-content {
    display:flex; flex-direction:column;
    align-items:flex-start; gap:12px;
  }
  .blog-card-meta {
    display:flex; align-items:flex-start;
    gap:4px; margin-top:4px; flex-wrap:wrap;
  }
  .blog-card-author {
    display:inline-flex; align-items:center;
    font-weight:500; letter-spacing:0; line-height:1;
    border-radius:9999px; font-size:0.875rem;
    gap:8px; padding:4px 12px; min-height:28px;
    background:#fff; color:#888780;
  }
  @media (min-width:1280px) {
    .blog-card-author { font-size:1rem; padding:6px 12px; min-height:32px; }
  }
  .blog-card-avatar {
    display:flex; align-items:center; justify-content:center;
    border-radius:9999px; overflow:hidden;
    width:20px; height:20px;
    margin-left:-6px; margin-right:-4px; flex-shrink:0;
  }
  .blog-card-avatar img { width:100%; height:100%; object-fit:cover; display:block; }
  .blog-card-time {
    display:inline-flex; align-items:center;
    font-weight:500; letter-spacing:0; line-height:1;
    border-radius:9999px; font-size:0.875rem;
    gap:4px; padding:4px 12px; min-height:28px;
    background:#fff; color:#888780;
  }
  @media (min-width:1280px) {
    .blog-card-time { font-size:1rem; padding:6px 12px; min-height:32px; }
  }
  .blog-card-time-icon { display:inline-block; line-height:1; font-size:0.875rem; }
  .blog-card-title {
    display:inline-flex; flex-wrap:wrap;
    color:#111212; font-size:1.5rem; line-height:1;
    font-weight:500; letter-spacing:-0.035em;
    margin:0; position:relative;
    text-align:left; justify-content:flex-start;
  }
  @media (min-width:1280px) { .blog-card-title { font-size:1.875rem; } }
  @media (min-width:1600px) { .blog-card-title { font-size:2.5rem; } }

  /* ── Section ── */
  .blog-section {
    width:100%;
    padding:0;
  }
  .blog-outer-grid {
    display:grid;
    grid-template-columns:repeat(12,1fr);
    gap:12px 12px; width:100%;
  }
  @media (min-width:768px) { .blog-outer-grid { gap:28px 20px; } }

  /* header */
  .blog-header-col { grid-column:span 12; padding:0 16px; }
  @media (min-width:768px) { .blog-header-col { padding:0 28px; } }
  .blog-header-grid {
    display:grid; grid-template-columns:repeat(12,1fr);
    gap:12px 12px;
    padding-bottom:20px;
  }
  @media (min-width:768px) { .blog-header-grid { gap:28px 20px; } }
  @media (min-width:1024px) { .blog-header-grid { border-bottom:1px solid #d3d1c7; } }
  .blog-heading-cell {
    grid-column:span 11; display:flex; align-items:flex-end;
  }
  @media (min-width:768px) { .blog-heading-cell { grid-column:span 9; } }

  .blog-heading {
    display:inline-flex; flex-wrap:wrap; color:#111212;
    font-size:3.75rem; line-height:0.9; font-weight:500;
    letter-spacing:-0.035em; margin:0; position:relative;
    text-align:left; justify-content:flex-start;
  }
  @media (min-width:768px)  { .blog-heading { font-size:4.5rem; line-height:1; } }
  @media (min-width:1024px) { .blog-heading { font-size:4.5rem; line-height:1; } }
  @media (min-width:1400px) { .blog-heading { font-size:6.25rem; line-height:0.9; } }

  .blog-heading-inner { width:100%; }
  .blog-heading-flex {
    display:flex; flex-wrap:wrap; position:relative;
    text-align:left; justify-content:flex-start; overflow:hidden;
  }
  .blog-word { display:inline; margin-right:14px; }
  .blog-char { display:inline-flex; flex-direction:column; position:relative; height:100%; }
  .blog-char-inner { display:block; position:relative; width:100%; height:100%; }

  .blog-heading-img {
    display:inline-flex; flex-shrink:0; position:relative;
    overflow:hidden; background:rgba(0,0,0,0.05);
    border-radius:15%; width:90px; height:auto; margin-right:14px;
  }
  .blog-heading-img-el { display:block; width:100%; height:auto; object-fit:cover; }

  /* heading underline — removed */
  .blog-heading-underline { display: none; }

  /* cta */
  .blog-cta-cell { grid-column:span 12; display:none; }
  @media (min-width:768px) {
    .blog-cta-cell {
      grid-column:span 3; display:flex;
      align-items:center; justify-content:flex-end;
    }
  }
  .blog-cta {
    width:100%; display:inline-flex;
    justify-content:center; align-items:center;
    gap:8px; position:relative;
    font-weight:500; overflow:hidden; cursor:pointer;
    text-decoration:none; font-size:1rem;
    padding:12px 24px; border-radius:24px;
    background:#fff; color:#111212;
    border:1px solid transparent;
    transition:border-radius 0.3s ease;
  }
  @media (min-width:768px) { .blog-cta { width:auto; } }
  .blog-cta:hover { border-radius:12px; }
  .blog-cta-inner { position:relative; overflow:hidden; }
  .blog-cta-text {
    display:flex; align-items:center; gap:8px;
    transition:transform 0.3s ease;
  }
  .blog-cta-text-dupe {
    position:absolute; top:0; left:0; transform:translateY(24px);
  }
  .blog-cta:hover .blog-cta-text { transform:translateY(-24px); }
  .blog-cta:hover .blog-cta-text-dupe { transform:translateY(0); }
  .blog-cta-arrow { display:inline-block; font-size:0.75rem; margin-top:1px; }

  /* carousel */
  .blog-carousel-col { grid-column:span 12; }
  @media (min-width:1024px) { .blog-carousel-col { padding:0 28px; } }
  .blog-carousel { width:100%; }
  .blog-carousel .swiper-slide { padding:8px 0; height:auto; }

  /* progress bar — fixed: horizontal padding on mobile */
  .blog-progress-wrap {
    width:100%; position:relative;
    padding:12px 16px;   /* mobile: 16px side padding */
    margin-top:20px; box-sizing:border-box;
  }
  @media (min-width:768px) {
    .blog-progress-wrap { padding:12px 28px; }
  }
  .blog-progressbar {
    width:100%; height:2px;
    background:rgba(0,0,0,0.08);
    border-radius:2px; overflow:hidden; position:relative;
  }
  .blog-progressbar .swiper-pagination-progressbar-fill {
    background:#111212; height:100%;
    border-radius:2px; transition:transform 0.7s ease;
  }

  /* custom cursor */
  .blog-card-cursor-area { position: relative; cursor: none; }
  .blog-card-custom-cursor {
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background: #b0f5e1;
    display: flex;
    align-items: center;
    justify-content: center;
    transform: translate(-50%, -50%);
    transition: opacity 0.2s ease, transform 0.08s ease;
    will-change: transform;
  }
  .blog-card-custom-cursor.hidden { opacity: 0; }
  .blog-card-custom-cursor.visible { opacity: 1; }

  /* mobile cta */
  .blog-cta-mobile-col { grid-column:span 12; padding:0 16px; }
  @media (min-width:768px) { .blog-cta-mobile-col { display:none; } }
  .blog-cta-mobile { width:100%; }
`

/* ─────────────────────────────────────────
   BlogCard (inlined)
───────────────────────────────────────── */
function BlogCard({ post, onMouseMove, onMouseEnter, onMouseLeave: onCardLeave }) {
    const handleMouseOver = useCallback(() => {
        window.dispatchEvent(
            new CustomEvent('component-cursor', {
                detail: { active: true, icon: 'fa-arrow-up-right' },
            })
        )
    }, [])

    const handleMouseLeave = useCallback(() => {
        window.dispatchEvent(
            new CustomEvent('component-cursor', {
                detail: { active: false, icon: false },
            })
        )
        onCardLeave?.()
    }, [onCardLeave])

    return (
        <a
            href={post.href}
            className="blog-card-link blog-card-cursor-area circle-mask-container"
            onMouseOver={handleMouseOver}
            onMouseLeave={handleMouseLeave}
            onMouseMove={onMouseMove}
            onMouseEnter={onMouseEnter}
        >
            <div className="blog-card-grid">
                {post.tag && (
                    <div className="blog-card-tags">
                        <span className="blog-card-tag">{post.tag}</span>
                    </div>
                )}
                <div className="blog-card-blur-bg circle-mask">
                    <picture>
                        <img src={post.image} alt="" className="blog-card-blur-img" />
                    </picture>
                </div>
                <div className="blog-card-image-wrap">
                    <picture>
                        <img src={post.image} alt={post.title} className="blog-card-image" />
                    </picture>
                </div>
            </div>
            <div className="blog-card-content">
                <div className="blog-card-meta">
                    <span className="blog-card-author">
                        <span className="blog-card-avatar">
                            <img src={post.authorImg} alt="" />
                        </span>
                        {post.author}
                    </span>
                    <span className="blog-card-time">
                        <span className="blog-card-time-icon">⏱</span>
                        {post.readTime}
                    </span>
                </div>
                <h2 className="blog-card-title js-heading">{post.title}</h2>
            </div>
        </a>
    )
}

/* ─────────────────────────────────────────
   Data
───────────────────────────────────────── */
const blogPosts = [
    {
        id: 1,
        title: 'Rise at Seven Appoints Hollie Lovell as Senior Operations Lead',
        author: 'Ray Saddiq',
        authorImg: '/images/blog/author-ray.jpg',
        readTime: '3 mins',
        tag: null,
        image: '/images/blog/blog-1.jpg',
        href: '/blog/rise-at-seven-appoints-new-senior-ops-lead',
    },
    {
        id: 2,
        title:
            'Rise at Seven Exits Sheffield and Triples Manchester as new HQ as they go for global expansion',
        author: 'Ray Saddiq',
        authorImg: '/images/blog/author-ray.jpg',
        readTime: '2 mins',
        tag: null,
        image: '/images/blog/blog-2.png',
        href: '/blog/rise-at-seven-announces-new-global-hq-in-manchester',
    },
    {
        id: 3,
        title: "Ryan McNamara Is Now Rise at Seven's Global Operations Director",
        author: 'Carrie Rose',
        authorImg: '/images/blog/author-carrie.jpg',
        readTime: '2 mins',
        tag: 'News',
        image: '/images/blog/blog-3.jpg',
        href: '/blog/global-operations-director-promotion',
    },
]

/* ─────────────────────────────────────────
   Helper: split text into <span> chars
───────────────────────────────────────── */
const splitChars = (text) =>
    text.split('').map((ch, i) => (
        <span key={i} className="blog-char">
            <span className="blog-char-inner">{ch}</span>
        </span>
    ))

/* ─────────────────────────────────────────
   BlogCards (main export)
───────────────────────────────────────── */
export default function BlogCards() {
    const swiperRef = useRef(null)
    const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
    const [cursorVisible, setCursorVisible] = useState(false)

    const handleMouseMove = useCallback((e) => {
        setCursorPos({ x: e.clientX, y: e.clientY })
    }, [])

    const handleMouseEnter = useCallback(() => {
        setCursorVisible(true)
    }, [])

    const handleMouseLeave = useCallback(() => {
        setCursorVisible(false)
    }, [])

    return (
        <>
            {/* Inject scoped styles once */}
            <style>{styles}</style>

            {/* Global custom cursor */}
            <div
                className={`blog-card-custom-cursor ${cursorVisible ? 'visible' : 'hidden'}`}
                style={{ left: cursorPos.x, top: cursorPos.y }}
            >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0f0f0f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7M7 7h10v10" />
                </svg>
            </div>

            <section className="blog-section">
                <div className="blog-outer-grid">

                    {/* ── Header ── */}
                    <div className="blog-header-col">
                        <div className="blog-header-grid">
                            <div className="blog-heading-cell">
                                <h2 className="blog-heading" aria-label="What's New">
                                    <div className="blog-heading-inner" aria-hidden="true">
                                        <div className="blog-heading-flex">
                                            <span className="blog-word">{splitChars("What's")}</span>
                                            <span className="blog-heading-img">
                                                <picture>
                                                    <img
                                                        src="/images/blog/heading.jpg"
                                                        alt=""
                                                        className="blog-heading-img-el"
                                                    />
                                                </picture>
                                            </span>
                                            <span className="blog-word">{splitChars('New')}</span>
                                        </div>
                                        {/* Underline: hidden on mobile, visible on lg+ */}
                                        <div className="blog-heading-underline" />
                                    </div>
                                </h2>
                            </div>

                            <div className="blog-cta-cell">
                                <a href="/blog" className="blog-cta">
                                    <div className="blog-cta-inner">
                                        <div className="blog-cta-text">
                                            <span>Explore More Thoughts</span>
                                            <span className="blog-cta-arrow">↗</span>
                                        </div>
                                        <div className="blog-cta-text blog-cta-text-dupe">
                                            <span>Explore More Thoughts</span>
                                            <span className="blog-cta-arrow">↗</span>
                                        </div>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* ── Carousel ── */}
                    <div className="blog-carousel-col">
                        <div className="blog-carousel">
                            <Swiper
                                modules={[Pagination]}
                                pagination={{
                                    clickable: true,
                                    type: 'progressbar',
                                    el: '.blog-progressbar',
                                }}
                                spaceBetween={20}
                                slidesPerView={1.15}
                                centeredSlides={true}
                                breakpoints={{
                                    640: { slidesPerView: 1.3, spaceBetween: 20, centeredSlides: false },
                                    1024: { slidesPerView: 3, spaceBetween: 20, centeredSlides: false },
                                }}
                                speed={1000}
                                onSwiper={(swiper) => { swiperRef.current = swiper }}
                            >
                                {blogPosts.map((post) => (
                                    <SwiperSlide key={post.id}>
                                        <BlogCard
                                            post={post}
                                            onMouseMove={handleMouseMove}
                                            onMouseEnter={handleMouseEnter}
                                            onMouseLeave={handleMouseLeave}
                                        />
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>

                        {/* Progress bar – side padding via .blog-progress-wrap */}
                        <div className="blog-progress-wrap">
                            <div className="blog-progressbar swiper-pagination-progressbar" />
                        </div>
                    </div>

                    {/* ── Mobile CTA ── */}
                    <div className="blog-cta-mobile-col">
                        <a href="/blog" className="blog-cta blog-cta-mobile">
                            <div className="blog-cta-inner">
                                <div className="blog-cta-text">
                                    <span>Explore More Thoughts</span>
                                    <span className="blog-cta-arrow">↗</span>
                                </div>
                                <div className="blog-cta-text blog-cta-text-dupe">
                                    <span>Explore More Thoughts</span>
                                    <span className="blog-cta-arrow">↗</span>
                                </div>
                            </div>
                        </a>
                    </div>

                </div>
            </section>
        </>
    )
}