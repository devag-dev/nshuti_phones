import { Link } from 'react-router-dom'
import { ArrowRight, Check, MapPin, Phone, ShieldCheck, Headphones, Truck, BadgeCheck } from 'lucide-react'
import Icon from '../components/Icon'
import HeroSlides from '../components/HeroSlides'
import ProductCard from '../components/ProductCard'
import Seo from '../components/Seo'
import { categories, products } from '../data/products'
import { shop, telLink } from '../data/shop'

const benefits = [
  { icon: ShieldCheck, title: 'Trusted store', text: 'Shop with confidence' },
  { icon: Headphones, title: 'Helpful support', text: 'We are here to help' },
  { icon: Truck, title: 'Fast delivery', text: 'Ask about delivery' },
  { icon: BadgeCheck, title: 'Quality products', text: 'Explore our selection' },
]

export default function Home() {
  const featured = products.filter((p) => p.featured).slice(0, 4)
  const newArrivals = products.filter((p) => p.newArrival).slice(0, 6)

  return (
    <>
      <Seo path="/" />
      <HeroSlides />
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-sky-100">
        <div className="pointer-events-none absolute -right-24 -top-20 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:py-16 md:grid-cols-2 md:items-center md:gap-12 md:py-20">
          <div className="relative z-10">
            <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-bold text-brand-700 shadow-sm">
              <Check className="h-4 w-4" aria-hidden="true" /> {shop.tagline}
            </p>
            <h1 className="mt-6 max-w-xl text-4xl font-extrabold leading-[1.06] text-slate-950 sm:text-5xl md:text-6xl">
              Smartphones for a <span className="text-brand-600">smarter you.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-slate-600">Discover phones and tech essentials at {shop.name}. Great products, helpful service, and a better way to shop.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-6 py-3.5 font-bold text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-0.5 hover:bg-brand-900">
                Explore products <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-6 py-3.5 font-bold text-brand-900 transition hover:border-brand-600 hover:bg-blue-50">
                Contact the shop
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-slate-700">
              {['Helpful customer service', 'Product details on request', 'Shop in person'].map((item) => <span key={item} className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-brand-600" />{item}</span>)}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute inset-5 rounded-[2.5rem] bg-blue-300/40 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white p-3 shadow-2xl shadow-blue-900/15">
              <div className="overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-white via-blue-50 to-sky-100">
                <img src="/images/iphone-17-pro-colors.jpg" alt="iPhone 17 Pro in silver, deep blue and cosmic orange at Nshuti Tech Hub" className="aspect-[5/4] w-full rounded-[1.5rem] object-cover object-center" />
              </div>
              <div className="grid grid-cols-2 gap-3 p-3">
                <div className="rounded-2xl border border-blue-100 bg-white p-4"><p className="text-xs font-bold uppercase tracking-wider text-brand-600">Explore</p><p className="mt-1 font-extrabold text-slate-900">Phones & tech</p></div>
                <div className="rounded-2xl border border-blue-100 bg-white p-4"><p className="text-xs font-bold uppercase tracking-wider text-brand-600">Need help?</p><p className="mt-1 font-extrabold text-slate-900">Chat with us</p></div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-y border-blue-100 bg-white/80">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-5 sm:grid-cols-4">
            {benefits.map(({ icon: BenefitIcon, title, text }) => <div key={title} className="flex items-center gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-blue-50 text-brand-600"><BenefitIcon className="h-5 w-5" /></span><div><p className="font-extrabold text-slate-900">{title}</p><p className="text-xs text-slate-500">{text}</p></div></div>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-14 sm:pt-16">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-extrabold uppercase tracking-[.18em] text-brand-600">Find your next device</p><h2 className="mt-2 text-3xl font-extrabold text-slate-950 sm:text-4xl">Shop by category</h2></div><Link to="/products" className="inline-flex items-center gap-2 font-bold text-brand-700 hover:text-brand-900">View all products <ArrowRight className="h-4 w-4" /></Link></div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((c) => <Link key={c.id} to={`/products?category=${c.id}`} className="group flex items-center gap-3 rounded-2xl border border-blue-100 bg-white p-4 font-bold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-brand-600 group-hover:bg-white"><Icon name={c.icon} className="h-5 w-5" /></span>{c.label}</Link>)}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-14 sm:pt-16">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-extrabold uppercase tracking-[.18em] text-brand-600">Fresh in the shop</p><h2 className="mt-2 text-3xl font-extrabold text-slate-950 sm:text-4xl">New arrivals</h2><p className="mt-2 max-w-xl text-slate-600">Real photos of what is on our shelves this week — phones, laptops and JBL sound.</p></div><Link to="/products" className="inline-flex items-center gap-2 rounded-full border border-blue-200 px-5 py-3 font-bold text-brand-700 hover:bg-blue-50">See everything <ArrowRight className="h-4 w-4" /></Link></div>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{newArrivals.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-14 sm:pt-16">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-extrabold uppercase tracking-[.18em] text-brand-600">Popular right now</p><h2 className="mt-2 text-3xl font-extrabold text-slate-950 sm:text-4xl">Featured products</h2><p className="mt-2 max-w-xl text-slate-600">Browse the selection and contact the shop for availability and current pricing.</p></div><Link to="/products" className="hidden items-center gap-2 rounded-full border border-blue-200 px-5 py-3 font-bold text-brand-700 hover:bg-blue-50 sm:inline-flex">All products <ArrowRight className="h-4 w-4" /></Link></div>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{featured.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4">
        <div className="relative overflow-hidden rounded-[2rem] border border-blue-100 bg-gradient-to-r from-blue-50 via-white to-sky-100 p-7 sm:p-10 md:flex md:items-center md:justify-between md:gap-8">
          <div className="relative z-10 max-w-xl"><p className="text-sm font-extrabold uppercase tracking-[.18em] text-brand-600">Your next upgrade starts here</p><h2 className="mt-3 text-3xl font-extrabold text-slate-950 sm:text-4xl">Upgrade your world with <span className="text-brand-600">{shop.name}</span></h2><p className="mt-3 leading-7 text-slate-600">Explore our phone and accessory selection, or reach out to our team for help finding the right device.</p><Link to="/products" className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-700 px-6 py-3 font-bold text-white hover:bg-brand-900">Shop now <ArrowRight className="h-4 w-4" /></Link></div>
          <img src="/images/phone-premium.svg" alt="Premium smartphone" className="mt-6 max-h-64 w-full object-contain md:mt-0 md:w-2/5" />
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-6xl px-4"><div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm sm:flex sm:items-center sm:justify-between sm:gap-8"><div><h2 className="text-2xl font-extrabold text-slate-950">Visit NSHUTI TECH HUB</h2><p className="mt-2 flex items-center gap-2 text-slate-600"><MapPin className="h-4 w-4 shrink-0 text-brand-600" />{shop.address}</p></div><div className="mt-5 flex flex-wrap gap-3 sm:mt-0"><a href={telLink} className="inline-flex items-center gap-2 rounded-full border border-blue-200 px-5 py-3 font-bold text-brand-700 hover:bg-blue-50"><Phone className="h-4 w-4" />Call the shop</a><Link to="/location" className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-3 font-bold text-white hover:bg-brand-900">Get directions <ArrowRight className="h-4 w-4" /></Link></div></div></section>
    </>
  )
}
