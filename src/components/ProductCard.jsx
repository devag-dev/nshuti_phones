import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { MessageCircle, ShoppingCart, X, CheckCircle2 } from 'lucide-react'
import Icon from './Icon'
import { categories } from '../data/products'
import { whatsappLink, shop } from '../data/shop'

export default function ProductCard({ product }) {
  const cat = categories.find((c) => c.id === product.category)
  const { cart, setCart } = useOutletContext()
  const [detailsOpen, setDetailsOpen] = useState(false)
  const inCart = cart.some((item) => item.id === product.id)

  const addToCart = () => {
    setCart((current) => current.some((item) => item.id === product.id) ? current : [...current, product])
    setDetailsOpen(true)
  }

  const enquiry = whatsappLink(`Hello ${shop.name}, I am interested in the ${product.name}. Please confirm the current price, availability, and options.`)

  return (
    <>
      <article className="group flex flex-col overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/10">
        <button type="button" onClick={() => setDetailsOpen(true)} aria-label={`View details for ${product.name}`} className="relative grid h-56 w-full place-items-center overflow-hidden bg-gradient-to-br from-white via-blue-50 to-sky-100 sm:h-60">
          {product.newArrival && (
            <span className="absolute left-3 top-3 z-10 rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-sm">In shop now</span>
          )}
          {product.image ? (
            <img src={product.image} alt={`${product.name} product photo`} loading="lazy" className="h-full w-full object-contain p-3 transition duration-500 group-hover:scale-105" />
          ) : (
            <Icon name={cat?.icon} className="h-14 w-14 text-brand-600" />
          )}
        </button>
        <div className="flex flex-1 flex-col p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-600">{cat?.label} · {product.brand}</p>
          <h3 className="mt-2 text-lg font-extrabold leading-tight text-slate-900">{product.name}</h3>
          <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{product.description}</p>
          <button type="button" onClick={addToCart} className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-brand-700 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-brand-900">
            <ShoppingCart className="h-4 w-4" aria-hidden="true" /> {inCart ? 'View in Cart' : 'Add to Cart'}
          </button>
        </div>
      </article>

      {detailsOpen && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-4" onMouseDown={(e) => { if (e.target === e.currentTarget) setDetailsOpen(false) }}>
          <section role="dialog" aria-modal="true" aria-labelledby={`product-title-${product.id}`} className="relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl">
            <button type="button" onClick={() => setDetailsOpen(false)} aria-label="Close product details" className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-slate-700 shadow hover:bg-blue-50"><X className="h-5 w-5" /></button>
            <div className="grid md:grid-cols-2">
              <div className="grid min-h-64 place-items-center bg-gradient-to-br from-white via-blue-50 to-sky-100 p-6 sm:min-h-96">
                {product.image ? <img src={product.image} alt={`${product.name} product photo`} className="max-h-[360px] w-full object-contain" /> : <Icon name={cat?.icon} className="h-24 w-24 text-brand-600" />}
              </div>
              <div className="flex flex-col p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[.16em] text-brand-600">{product.brand} · {cat?.label}</p>
                {product.newArrival && <span className="mt-2 inline-flex w-fit rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">In shop now</span>}
                <h2 id={`product-title-${product.id}`} className="mt-2 text-2xl font-extrabold text-slate-950 sm:text-3xl">{product.name}</h2>
                <p className="mt-3 leading-7 text-slate-600">{product.description}</p>
                <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
                  <h3 className="font-extrabold text-slate-900">Product details</h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    {(product.specs || ['Ask the shop for full specifications and available options.']).map((spec) => <li key={spec} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />{spec}</li>)}
                  </ul>
                  <p className="mt-3 text-xs text-slate-500">Please confirm the exact configuration, price, and stock with the shop.</p>
                </div>
                <div className="mt-auto flex flex-col gap-3 pt-6">
                  <a href={enquiry} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3.5 font-bold text-white hover:bg-emerald-600"><MessageCircle className="h-5 w-5" /> Chat about this phone on WhatsApp</a>
                  <button type="button" onClick={() => { setCart((current) => current.some((item) => item.id === product.id) ? current : [...current, product]); setDetailsOpen(false) }} className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 px-5 py-3 font-bold text-brand-800 hover:bg-blue-50"><ShoppingCart className="h-4 w-4" /> {inCart ? 'Already in cart' : 'Add to Cart'}</button>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  )
}
