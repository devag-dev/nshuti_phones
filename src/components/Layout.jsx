import { useState, useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, X, Phone, MapPin, Clock, MessageCircle, Zap, ShoppingCart, Trash2 } from 'lucide-react'
import { shop, whatsappLink, telLink } from '../data/shop'

const links = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About' },
  { to: '/location', label: 'Location' },
  { to: '/contact', label: 'Contact' },
]

function Navbar({ cartCount, onOpenCart }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive ? 'bg-brand-100 text-brand-700' : 'text-slate-700 hover:bg-brand-50'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-brand-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-extrabold text-brand-700">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-700 text-sun">
            <Zap className="h-5 w-5" aria-hidden="true" />
          </span>
          {shop.name}
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
          <a
            href={telLink}
            className="ml-2 inline-flex items-center gap-2 rounded-lg bg-sun px-4 py-2 text-sm font-bold text-brand-900 hover:brightness-95"
          >
            <Phone className="h-4 w-4" aria-hidden="true" /> {shop.phoneDisplay}
          </a>
        </nav>

        <button type="button" onClick={onOpenCart} aria-label={`Open cart with ${cartCount} items`} className="relative mr-2 rounded-lg p-2 text-brand-700 hover:bg-brand-50">
          <ShoppingCart className="h-5 w-5" />
          {cartCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-700 px-1 text-[10px] font-extrabold text-white">{cartCount}</span>}
        </button>

        <button
          className="rounded-lg p-2 text-brand-700 hover:bg-brand-50 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-brand-100 bg-white px-4 pb-4 pt-2 md:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
            <a
              href={telLink}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-sun px-4 py-3 font-bold text-brand-900"
            >
              <Phone className="h-4 w-4" aria-hidden="true" /> Call {shop.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}

const developers = [
  {
    name: 'Mugenga Arcade',
    role: 'Main developer',
    phone: '0792 659 855',
    tel: 'tel:+250792659855',
    image: '/images/developer-mugenga-arcade.jpg',
  },
  {
    name: 'Bazatsinda Erneste',
    role: 'Assistant developer',
    phone: '0782 699 779',
    tel: 'tel:+250782699779',
    image: '/images/developer-bazatsinda-erneste.jpg',
  },
]

function Footer() {
  return (
    <footer className="mt-20 bg-brand-900 text-brand-100">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-extrabold text-white">{shop.name}</p>
          <p className="mt-2 text-sm text-brand-100/80">{shop.tagline}</p>
          <p className="mt-1 text-sm text-brand-100/80">{shop.slogan}</p>
        </div>
        <div className="space-y-3 text-sm">
          <p className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sun" aria-hidden="true" />{shop.address}</p>
          <p className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-sun" aria-hidden="true" />
            <a href={telLink} className="hover:underline">{shop.phoneDisplay}</a></p>
          <p className="flex gap-2"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-sun" aria-hidden="true" />{shop.hours[0].days}, {shop.hours[0].time}</p>
        </div>
        <ul className="space-y-2 text-sm">
          {links.map((l) => (
            <li key={l.to}><Link to={l.to} className="hover:underline">{l.label}</Link></li>
          ))}
        </ul>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-4 px-4 py-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-brand-100/50">Built by</p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-4">
            {developers.map((dev) => (
              <li key={dev.name} className="flex items-center gap-2.5">
                <img
                  src={dev.image}
                  alt={dev.name}
                  loading="lazy"
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-white/20 sm:h-11 sm:w-11"
                />
                <span className="leading-tight">
                  <span className="block text-sm font-bold text-white">{dev.name}</span>
                  <span className="block text-[11px] text-brand-100/70">{dev.role}</span>
                  <a href={dev.tel} className="block text-[11px] font-medium text-sun hover:underline">
                    {dev.phone}
                  </a>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs text-brand-100/70">
        © {new Date().getFullYear()} {shop.name}. All rights reserved.
      </p>
    </footer>
  )
}

function CartDialog({ cart, setCart, onClose }) {
  const message = `Hello ${shop.name}, I would like to enquire about these products: ${cart.map((p) => p.name).join(', ')}. Please confirm current prices and availability.`
  return (
    <div className="fixed inset-0 z-[110] flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-4" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <section role="dialog" aria-modal="true" aria-labelledby="cart-title" className="w-full max-w-lg rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl">
        <div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-wider text-brand-600">Your selection</p><h2 id="cart-title" className="mt-1 text-2xl font-extrabold text-slate-950">Cart ({cart.length})</h2></div><button type="button" onClick={onClose} aria-label="Close cart" className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-700 hover:bg-blue-50"><X className="h-5 w-5" /></button></div>
        {cart.length ? <>
          <ul className="mt-5 max-h-64 space-y-3 overflow-y-auto">{cart.map((item) => <li key={item.id} className="flex items-center gap-3 rounded-2xl border border-blue-100 p-3"><img src={item.image || '/images/phone-everyday.svg'} alt="" className="h-14 w-14 rounded-xl bg-blue-50 object-contain p-1" /><div className="min-w-0 flex-1"><p className="font-bold text-slate-900">{item.name}</p><p className="text-xs text-slate-500">Ask the shop for price and availability</p></div><button type="button" onClick={() => setCart((current) => current.filter((p) => p.id !== item.id))} aria-label={`Remove ${item.name}`} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button></li>)}</ul>
          <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3.5 font-bold text-white hover:bg-emerald-600"><MessageCircle className="h-5 w-5" /> Enquire about selection on WhatsApp</a>
        </> : <div className="mt-5 rounded-2xl bg-blue-50 p-5 text-center"><ShoppingCart className="mx-auto h-8 w-8 text-brand-600" /><p className="mt-2 font-bold text-slate-800">Your cart is empty</p><p className="mt-1 text-sm text-slate-600">Add a product to view its details and ask the shop about it.</p></div>}
      </section>
    </div>
  )
}

function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 font-bold text-white shadow-lg hover:bg-emerald-600"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-sun focus:px-3 focus:py-2">
        Skip to content
      </a>
      <Navbar cartCount={cart.length} onOpenCart={() => setCartOpen(true)} />
      <main id="main"><Outlet context={{ cart, setCart }} /></main>
      {cartOpen && <CartDialog cart={cart} setCart={setCart} onClose={() => setCartOpen(false)} />}
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
