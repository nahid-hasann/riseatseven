import { useEffect } from 'react'

const socialLinks = [
    {
        href: 'https://www.facebook.com/riseatseven',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" fill="currentColor">
                <path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5 16.3 0 29.4.4 37 1.2V7.9C291.4 4 256.4 0 236.2 0 129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z" />
            </svg>
        ),
    },
    {
        href: 'https://x.com/riseatseven',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
                <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
            </svg>
        ),
    },
    {
        href: 'https://www.linkedin.com/company/riseatseven/',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor">
                <path d="M100.3 448H7.4V148.9h92.9V448zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
            </svg>
        ),
    },
    {
        href: 'https://www.youtube.com/channel/UCAjOP9BgpZPTgae-QT9HGCw',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" fill="currentColor">
                <path d="M549.7 124.1c-6.3-23.7-24.8-42.3-48.4-48.6C458.8 64 288 64 288 64S117.2 64 74.7 75.5c-23.6 6.3-42.1 24.9-48.4 48.6C14.8 166.6 14.8 256 14.8 256s0 89.4 11.5 131.9c6.3 23.7 24.8 42.3 48.4 48.6 42.5 11.5 213.3 11.5 213.3 11.5s170.8 0 213.3-11.5c23.6-6.3 42.1-24.9 48.4-48.6 11.5-42.5 11.5-131.9 11.5-131.9s0-89.4-11.5-131.9zM232 347.2V164.8l142.7 91.2L232 347.2z" />
            </svg>
        ),
    },
    {
        href: 'https://www.tiktok.com/@riseatseven',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor">
                <path d="M448 209.9a210.1 210.1 0 0 1 -122.8-39.3V349.4A162.6 162.6 0 1 1 185 188.3V278.2a74.6 74.6 0 1 0 52.2 71.2V0l88 0a121.2 121.2 0 0 0 1.9 22.2h0A122.2 122.2 0 0 0 381 102.4a121.4 121.4 0 0 0 67 20.1z" />
            </svg>
        ),
    },
    {
        href: 'https://www.instagram.com/riseatseven/',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor">
                <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
            </svg>
        ),
    },
]

const linkGroups = [
    {
        links: [
            { label: 'Services', href: '/services/' },
            { label: 'Work', href: '/work/' },
            { label: 'About', href: '/about/' },
            { label: 'Culture', href: '/culture/' },
            { label: 'Meet The Risers', href: '/meet-the-team/' },
        ],
    },
    {
        links: [
            { label: 'Testimonials', href: '/testimonials/' },
            { label: 'Blog & Resources', href: '/blog/' },
            { label: 'Webinars', href: '/webinars/' },
            { label: 'Careers', href: '/careers/' },
        ],
    },
    {
        links: [
            { label: 'Sheffield', href: 'https://g.co/kgs/4Br7JaS' },
            { label: 'Manchester', href: 'https://g.co/kgs/9vh5imK' },
            { label: 'London', href: 'https://g.co/kgs/hsv6LhR' },
            { label: 'New York', href: 'https://g.co/kgs/NxzhAKU' },
            { label: 'Contact', href: '/contact/' },
        ],
    },
]

/* Tailwind does not have built-in support for all custom hover transitions
   so we inject only the minimal styles that Tailwind cannot express */
const styles = `
    .footer-input:focus { outline: 3px solid rgba(255,255,255,0.15); }
    .footer-input::placeholder { color: rgba(255,255,255,0.5); }
    .footer-submit:hover { background: #fff; transform: rotate(90deg); }
    .footer-social-link:hover { border-radius: 2px; }
    .footer-link:hover .footer-link-text { transform: translateY(-28px); }
    .footer-link:hover .footer-link-dupe { transform: translateY(0); }
    .footer-link:hover { color: #b2f6e3; }
    .footer-legal-link:hover { text-decoration: underline; }
`

export default function Footer() {
    useEffect(() => {
        const styleEl = document.createElement('style')
        styleEl.textContent = styles
        document.head.appendChild(styleEl)
        return () => { document.head.removeChild(styleEl) }
    }, [])

    return (
        <div className="w-full p-[8px] mt-[70px] md:mt-0">
            <section className="bg-[#111212] w-full p-0 font-['saans',system-ui,sans-serif] rounded-[24px] overflow-hidden" id="footer">
                <div className="w-full p-0">
                    <div className="grid relative p-2 mt-8 lg:mt-0 js-footer">

                        {/* Background */}
                        <div className="absolute top-0 left-0 w-full p-2 flex js-footer-background">
                            <div className="w-full h-full bg-[#111212] rounded-3xl" />
                        </div>

                        {/* Grid */}
                        <div
                            className="[grid-column:1] [grid-row:1] grid grid-cols-12 gap-x-3 gap-y-3 px-4 pt-14 pb-6 relative z-20 md:gap-x-5 md:gap-y-7 md:px-7 md:pt-14 lg:px-7 lg:py-10 js-footer-content"
                        >
                            {/* ---- Left: newsletter + social ---- */}
                            <div className="col-span-12 flex flex-col items-start justify-start gap-3 mb-10 md:gap-5 lg:col-span-4 lg:mb-0">
                                <h2
                                    className="inline-flex flex-wrap text-white text-2xl leading-none font-medium tracking-[-0.035em] m-0 relative text-left justify-start xl:text-[1.875rem] [1600px]:text-[2.5rem] js-heading"
                                    style={{ letterSpacing: '-0.035em' }}
                                >
                                    Stay updated with Rise news
                                </h2>

                                <form className="w-full relative">
                                    <input
                                        type="email"
                                        required
                                        placeholder="Your Email Address"
                                        className="footer-input appearance-none w-full bg-[#1e1f1f] rounded-full border-none text-white font-medium leading-tight text-lg px-5 py-4 font-['saans',system-ui,sans-serif] transition-[outline] duration-200 lg:text-xl lg:px-6 lg:py-5"
                                    />
                                    <div className="absolute top-0 right-0 p-2">
                                        <button
                                            type="submit"
                                            aria-label="Submit"
                                            className="footer-submit w-9 h-9 rounded-full bg-[#b2f6e3] text-[#111212] border-none flex items-center justify-center text-base cursor-pointer transition-[background,transform] duration-300 font-['saans',system-ui,sans-serif] lg:w-[52px] lg:h-[52px] lg:text-lg"
                                        >
                                            ↗
                                        </button>
                                    </div>
                                </form>

                                <div className="flex gap-1 flex-wrap">
                                    {socialLinks.map((s, i) => (
                                        <a
                                            key={i}
                                            href={s.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="footer-social-link inline-flex items-center gap-2.5 rounded-xl text-xs px-2 py-2 bg-white text-[#111212] no-underline transition-[border-radius] duration-300 leading-none"
                                        >
                                            <span className="inline-flex items-center w-2.5 h-2.5">
                                                {s.icon}
                                            </span>
                                            <span className="text-[0.75rem] leading-none font-bold">↗</span>
                                        </a>
                                    ))}
                                </div>
                            </div>

                            {/* ---- Middle: link groups ---- */}
                            <div className="col-span-12 flex justify-between flex-wrap gap-10 md:col-span-11 lg:[grid-column:6/span_6]">
                                {linkGroups.map((group, gi) => (
                                    <div
                                        key={gi}
                                        className="flex flex-col items-start gap-1.5 border-l border-white/20 pl-3 w-[calc(50%-20px)] md:w-auto"
                                    >
                                        {group.links.map((link) => (
                                            <a
                                                key={link.label}
                                                href={link.href}
                                                className="footer-link inline-flex text-white font-medium leading-tight text-lg no-underline overflow-hidden lg:text-xl"
                                                style={{ letterSpacing: 0 }}
                                            >
                                                <div className="relative overflow-hidden">
                                                    <div className="footer-link-text transition-transform duration-300">{link.label}</div>
                                                    <div className="footer-link-text footer-link-dupe absolute top-0 left-0 [transform:translateY(28px)] transition-transform duration-300">{link.label}</div>
                                                </div>
                                            </a>
                                        ))}
                                    </div>
                                ))}
                            </div>

                            {/* ---- Logo ---- */}
                            <div className="col-span-12 mt-10 lg:mt-32">
                                <div className="text-white">
                                    <svg className="w-full h-auto object-contain block fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 168 21" fill="currentColor">
                                        <path d="M91.3152 5.40061C91.3152 3.94241 92.5306 2.67359 93.9881 2.67359C95.7162 2.67359 96.797 3.83419 96.797 5.56225H99.7127C99.7127 2.1873 97.3096 0 93.9874 0C90.9371 0 88.3988 2.32257 88.3988 5.42766C88.3988 9.31596 90.883 10.2344 93.9874 11.4221C95.6627 12.07 97.2007 12.5563 97.2007 14.6895C97.2007 16.634 95.9867 18.0651 93.9874 18.0651C91.8813 18.0651 90.7477 16.3905 90.7477 14.446H87.832C87.832 18.0651 90.3426 20.7381 93.9874 20.7381C97.6323 20.7381 100.118 18.2816 100.118 14.6895C100.118 7.10161 91.3145 9.64061 91.3145 5.40061H91.3152Z" />
                                        <path d="M109.209 4.99609C104.834 4.99609 101.539 8.53405 101.539 12.8539C101.539 17.1737 104.888 20.738 109.155 20.738C112.422 20.738 115.203 18.713 116.337 15.662H113.529C112.718 17.2278 111.017 18.1733 109.262 18.1733C106.806 18.1733 104.915 16.4182 104.348 14.0963H116.743C116.797 13.6371 116.823 13.1508 116.823 12.6922C116.823 8.47926 113.447 4.99609 109.209 4.99609ZM104.348 11.9361C104.509 9.47823 106.751 7.56147 109.181 7.56147C111.611 7.56147 113.853 9.47823 114.014 11.9361H104.348Z" />
                                        <path d="M127.476 5.40039L123.575 16.0941L119.673 5.40039H116.676L122.617 20.3598H124.588L130.475 5.40039H127.476Z" />
                                        <path d="M137.942 4.99609C133.567 4.99609 130.273 8.53405 130.273 12.8539C130.273 17.1737 133.621 20.738 137.888 20.738C141.155 20.738 143.936 18.713 145.071 15.662H142.262C141.453 17.2278 139.75 18.1733 137.996 18.1733C135.538 18.1733 133.649 16.4182 133.081 14.0963H145.476C145.53 13.6371 145.556 13.1508 145.556 12.6922C145.556 8.47926 142.182 4.99609 137.942 4.99609ZM133.081 11.9361C133.243 9.47823 135.484 7.56147 137.915 7.56147C140.347 7.56147 142.586 9.47823 142.749 11.9361H133.081Z" />
                                        <path d="M147.473 8.21195V8.69013V20.3618H150.032V10.1815L167.216 20.3618V17.2405L147.473 5.40039V8.21195Z" />
                                        <path d="M67.8431 7.50804H67.789C66.6818 5.80635 64.7103 4.99609 62.713 4.99609C58.1775 4.99609 54.7734 8.3981 54.7734 12.935C54.7734 17.4719 58.2296 20.7387 62.713 20.7387C64.7651 20.7387 66.7359 19.8473 67.789 18.0387H67.8431V20.3606H70.652V5.40122H67.8431V7.50804ZM62.686 18.1733C59.823 18.1733 57.5823 15.7168 57.5823 12.9073C57.5823 10.0978 59.7425 7.56079 62.7124 7.56079C65.6822 7.56079 67.8972 9.90973 67.8972 12.9073C67.8972 15.9048 65.6024 18.1733 62.6867 18.1733H62.686Z" />
                                        <path d="M77.5832 0.378906H74.7736V5.40144H72.75V7.96681H74.7736V20.3608H77.5832V7.96681H80.0403V5.40144H77.5832V0.378906Z" />
                                        <path d="M18.3089 0.378906H15.5V3.2953H18.3089V0.378906Z" />
                                        <path d="M18.3089 5.02344H15.5V19.9828H18.3089V5.02344Z" />
                                        <path d="M25.8409 10.7205C24.8142 10.3959 23.5183 10.0996 23.5183 8.77603C23.5183 7.77639 24.3279 7.18256 25.2728 7.18256C26.4077 7.18256 27.0549 7.91166 27.1895 8.99178H29.9984C29.9443 6.39935 27.9727 4.61719 25.4087 4.61719C22.8447 4.61719 20.7088 6.3723 20.7088 8.93767C20.7088 14.2307 27.5412 12.6102 27.5412 15.743C27.5412 17.0389 26.6227 17.7951 25.381 17.7951C23.707 17.7951 22.9516 16.6074 22.8427 15.0681H20.0352C20.0352 17.417 21.1951 19.2269 23.4094 20.0094C24.0303 20.2252 24.6789 20.3604 25.3262 20.3604C28.1892 20.3604 30.3494 18.5248 30.3494 15.5807C30.3494 12.6366 28.296 11.476 25.8402 10.7205H25.8409Z" />
                                        <path d="M39.3637 4.61719C34.9891 4.61719 31.6953 8.15514 31.6953 12.475C31.6953 16.7948 35.0432 20.3591 39.3096 20.3591C42.577 20.3591 45.3581 18.3341 46.493 15.2831H43.6842C42.8746 16.8489 41.1722 17.7944 39.4178 17.7944C36.96 17.7944 35.0709 16.0393 34.5028 13.7174H46.8975C46.9516 13.2582 46.978 12.7719 46.978 12.3133C46.978 8.10036 43.6037 4.61719 39.3637 4.61719ZM34.5028 11.5565C34.6651 9.09864 36.9059 7.18188 39.3373 7.18188C41.7688 7.18188 44.0075 9.09932 44.1705 11.5565H34.5028Z" />
                                        <path d="M9.55945 12.1512C12.1519 11.2327 13.3395 9.09953 13.3395 6.39957C13.3395 4.67151 12.7728 2.88934 11.5046 1.67395C10.0998 0.297591 8.07419 0 6.18314 0H0V19.9826H2.91572V13.8069L13.3389 19.9826V16.8606L6.22575 12.5949L7.61496 12.5293C8.26222 12.5293 8.96359 12.3676 9.55809 12.1512H9.55945ZM4.91499 10.3156H2.91572V2.67359H5.99444C8.317 2.67359 10.4231 3.86192 10.4231 6.40024C10.4231 9.5865 7.50742 10.3156 4.91499 10.3156Z" />
                                        <path d="M164.759 7.94414L166.061 8.71517V8.08955L165.395 7.69051C165.437 7.68172 165.48 7.66954 165.521 7.65466C165.869 7.53157 166.061 7.24209 166.061 6.84034C166.061 6.57725 165.966 6.33579 165.801 6.17753C165.583 5.9638 165.277 5.93945 165.065 5.93945H164.191V8.63807H164.758V7.94346L164.759 7.94414ZM164.908 7.22856H164.76V6.47715H165.043C165.261 6.47715 165.495 6.57251 165.495 6.84102C165.495 7.10953 165.297 7.22856 164.908 7.22856H164.908Z" />
                                        <path d="M165.127 10.1622C166.714 10.1622 168 8.87583 168 7.28913C168 5.70242 166.714 4.41602 165.127 4.41602C163.54 4.41602 162.254 5.70242 162.254 7.28913C162.254 8.87583 163.54 10.1622 165.127 10.1622ZM165.127 5.22763C166.264 5.22763 167.189 6.15219 167.189 7.28913C167.189 8.42606 166.264 9.35062 165.127 9.35062C163.99 9.35062 163.066 8.42606 163.066 7.28913C163.066 6.15219 163.99 5.22763 165.127 5.22763Z" />
                                    </svg>
                                </div>
                            </div>

                            {/* ---- Legal ---- */}
                            <div className="col-span-12 flex flex-col justify-between items-end mt-10 gap-1 md:flex-row md:items-center md:mt-0">
                                <div className="flex gap-2 flex-wrap items-center text-xs font-light leading-tight text-white md:gap-3">
                                    <span>&copy; 2025 Rise at Seven Ltd. All rights reserved</span>
                                    <span className="w-1 h-1 rounded-full bg-white inline-flex md:mt-0.5" />
                                    <span>Company Number 11955187</span>
                                    <span className="w-1 h-1 rounded-full bg-white inline-flex md:mt-0.5" />
                                    <span>VAT Registered GB 322402945</span>
                                    <span className="w-1 h-1 rounded-full bg-white inline-flex md:mt-0.5" />
                                    <a href="/privacy-policy/" className="footer-legal-link text-white no-underline font-light">Privacy Policy</a>
                                    <span className="w-1 h-1 rounded-full bg-white inline-flex md:mt-0.5" />
                                    <a href="/terms-conditions/" className="footer-legal-link text-white no-underline font-light">Terms &amp; conditions</a>
                                    <span className="w-1 h-1 rounded-full bg-white inline-flex md:mt-0.5" />
                                </div>
                                <div className="w-full mt-1 md:w-auto md:mt-0 md:text-right md:ml-auto">
                                    <a
                                        href="https://madebyshape.co.uk"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="footer-legal-link text-white no-underline font-light"
                                    >
                                        Website MadeByShape
                                    </a>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
