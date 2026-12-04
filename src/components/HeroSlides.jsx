import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle, Sparkles } from 'lucide-react'
import { whatsappLink } from '../data/shop'

const slides = [
  {
    id: 'iphone-17-pro',
    tag: 'Just landed',
    title: 'iPhone 17 Pro is here',
    message:
      'Silver, deep blue and cosmic orange — sealed box with warranty, ready to take home today.',
    image: '/images/iphone-17-pro-colors.jpg',
    alt: 'iPhone 17 Pro in silver, deep blue and cosmic orange',
    to: '/products?category=phones',
    cta: 'See the iPhone 17 Pro',
    chips: ['Sealed box', 'Warranty included', '256GB – 1TB'],
    tone: 'from-brand-900 via-brand-700 to-blue-600',
  },
  {
    id: 'new-arrivals',
    tag: 'Fresh in the shop',
    title: 'New phones, real photos',
    message:
      'iPhone 11, 12 and 13 in white, green, blue and red — tested units you can inspect before you pay.',
    image: '/images/iphone-11-12-13-colors.jpg',
    alt: 'iPhone 11, iPhone 12 and iPhone 13 in several colours',
    to: '/products?category=phones',
    cta: 'Browse new arrivals',
    chips: ['64GB – 256GB', 'Battery checked', 'In shop now'],
    tone: 'from-slate-900 via-brand-900 to-cyan-700',
  },
  {
    id: 'laptops',
    tag: 'Work and school',
    title: 'Laptops built for the day',
    message:
      'HP Pavilion brand new in the box, EliteBook 840 and Lenovo ThinkPad Grade-A — Windows 11 ready.',
    image: '/images/hp-pavilion-laptop.jpg',
    alt: 'Silver HP Pavilion laptop in the shop',
    to: '/products?category=laptops',
    cta: 'Shop laptops',
    chips: ['Windows 11', 'Brand new & Grade-A', 'Charger included'],
    tone: 'from-brand-900 via-blue-800 to-sky-600',
  },
  {
    id: 'jbl-sound',
    tag: 'Sound on',
    title: 'JBL sound, in stock now',
    message:
      'Flip 6 for going out and Onyx Studio 8 for the house — original units with a receipt from the shop.',
    image: '/images/jbl-flip6-onyx-studio8.jpg',
    alt: 'JBL Flip 6 and JBL Onyx Studio 8 speakers',
    to: '/products?category=speakers',
    cta: 'Explore JBL speakers',
    chips: ['Flip 6', 'Onyx Studio 8', 'Original JBL'],
    tone: 'from-slate-900 via-blue-900 to-indigo-700',
  },
]

export default function HeroSlides() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = slides.length

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => setIndex((current) => (current + 1) % count), 6000)
    return () => clearInterval(timer)
  }, [paused, count])

  const go = (next) => setIndex(((next % count) + count) % count)
  const active = slides[index]

  return (
    <section className="mx-auto max-w-6xl px-4 pt-6 sm:pt-8">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="What is new at NSHUTI TECH HUB"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        className="relative overflow-hidden rounded-[2rem] border border-blue-900/20 bg-brand-900 shadow-2xl shadow-blue-900/20"
      >
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            aria-hidden={i !== index}
            className={`absolute inset-0 bg-gradient-to-br ${slide.tone} transition-opacity duration-700 ${
              i === index ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          />
        ))}

        <div className="pointer-events-none absolute inset-0">
          <div className="hero-glow absolute -left-16 -top-24 h-72 w-72 rounded-full bg-blue-400/30 blur-3xl" />
          <div className="hero-glow absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-sky-300/20 blur-3xl" />
        </div>

        <div className="relative grid min-h-[440px] gap-6 p-6 sm:p-10 md:grid-cols-[1.05fr_0.95fr] md:items-center">
          <div key={active.id} className="hero-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[.18em] text-sun">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> {active.tag}
            </p>
            <h2 className="mt-4 max-w-lg text-3xl font-extrabold leading-[1.08] text-white sm:text-4xl md:text-5xl">
              {active.title}
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-blue-100/90">{active.message}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {active.chips.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white/90"
                >
                  {chip}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to={active.to}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-brand-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-sun"
              >
                {active.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappLink(`Hello NSHUTI TECH HUB, I saw the "${active.title}" slide and I would like to know more.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> Ask on WhatsApp
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            <div className="hero-orbit absolute inset-6 rounded-[2rem] border border-white/20" />
            <div className="hero-bob relative grid h-56 w-full place-items-center overflow-hidden rounded-[1.75rem] border border-white/25 bg-white/95 p-3 shadow-2xl sm:h-64 md:h-72">
              <img
                key={active.image}
                src={active.image}
                alt={active.alt}
                className="h-full w-full rounded-[1.4rem] object-contain"
              />
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-between gap-4 border-t border-white/15 px-6 py-4 sm:px-10">
          <div className="flex items-center gap-2" role="tablist" aria-label="Choose a slide">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Slide ${i + 1}: ${slide.title}`}
                onClick={() => go(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? 'w-8 bg-sun' : 'w-2 bg-white/35 hover:bg-white/60'
                }`}
              />
            ))}
            <span className="ml-2 text-xs font-bold tabular-nums text-white/60">
              {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous slide"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/25"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next slide"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/25"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <span
          key={active.id}
          className="hero-progress absolute bottom-0 left-0 h-0.5 bg-sun/80"
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
        />
      </div>
    </section>
  )
}
