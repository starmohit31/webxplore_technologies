import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Globe, LayoutTemplate, Atom, ShoppingCart, Smartphone, PenTool, Search, Share2, Megaphone,
  Code2, Bot, Compass, ClipboardList, ShieldCheck, Rocket, LifeBuoy, Truck, ShoppingBag,
  HeartPulse, LineChart, Dumbbell, Leaf, Building2, GraduationCap, IndianRupee, MapPin,
  Gauge, Palette, Mail, Linkedin, Twitter, Instagram, Facebook, Plus, ArrowRight, ChevronRight,
  Home as HomeIcon,
} from 'lucide-react'

const iconMap = {
  Globe, LayoutTemplate, Atom, ShoppingCart, Smartphone, PenTool, Search, Share2, Megaphone,
  Code2, Bot, Compass, ClipboardList, ShieldCheck, Rocket, LifeBuoy, Truck, ShoppingBag,
  HeartPulse, LineChart, Dumbbell, Leaf, Building2, GraduationCap, IndianRupee, MapPin,
  Gauge, Palette, Mail, Linkedin, Twitter, Instagram, Facebook,
}

export function Icon({ name, ...props }) {
  const Cmp = iconMap[name] || Globe
  return <Cmp aria-hidden="true" {...props} />
}

export function Container({ children, className = '' }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
}

export function Reveal({ children, delay = 0, y = 24, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

const buttonStyles = {
  primary:
    'bg-royal-600 text-white shadow-lg shadow-royal-600/25 hover:bg-royal-700 hover:shadow-royal-600/40',
  mint: 'bg-mint-500 text-navy-900 hover:bg-mint-400 shadow-lg shadow-mint-500/20',
  outline: 'border border-line bg-white text-navy-900 hover:border-royal-500 hover:text-royal-600',
  ghostDark: 'border border-white/25 text-white hover:bg-white/10',
  dark: 'bg-navy-900 text-white hover:bg-navy-700',
}

export function Button({ to, href, variant = 'primary', children, className = '', arrow = false, ...rest }) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${buttonStyles[variant]} ${className}`
  const content = (
    <>
      {children}
      {arrow && <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />}
    </>
  )
  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{content}</a>
  return <button className={cls} {...rest}>{content}</button>
}

export function SectionHeading({ eyebrow, title, text, align = 'center', dark = false }) {
  const alignCls = align === 'center' ? 'mx-auto text-center' : 'text-left'
  return (
    <Reveal className={`mb-12 max-w-3xl ${alignCls}`}>
      {eyebrow && (
        <span className={`mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest ${dark ? 'bg-white/10 text-mint-400' : 'bg-royal-50 text-royal-600'}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-mint-500" />
          {eyebrow}
        </span>
      )}
      <h2 className={`text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl ${dark ? 'text-white' : 'text-navy-900'}`}>{title}</h2>
      {text && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? 'text-white/70' : 'text-slate-soft'}`}>{text}</p>}
    </Reveal>
  )
}

export function Badge({ children, className = '' }) {
  return (
    <span className={`inline-flex items-center rounded-full bg-royal-50 px-3 py-1 text-xs font-semibold text-royal-600 ${className}`}>
      {children}
    </span>
  )
}

/** Original generated artwork used in place of stock images. */
export function Cover({ palette = ['#1f46d6', '#3ddc97'], icon = 'Globe', label, className = '' }) {
  const [a, b] = palette
  const id = `g-${a.slice(1)}-${b.slice(1)}`
  return (
    <div className={`relative isolate overflow-hidden ${className}`} style={{ background: `linear-gradient(135deg, ${a}, #0a1633 70%)` }}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={b} stopOpacity="0.9" />
            <stop offset="1" stopColor={a} stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <circle cx="340" cy="40" r="90" fill={`url(#${id})`} opacity="0.35" />
        <circle cx="40" cy="240" r="110" fill={`url(#${id})`} opacity="0.25" />
        <g opacity="0.95">
          <rect x="70" y="50" width="260" height="160" rx="14" fill="#fff" fillOpacity="0.96" />
          <rect x="70" y="50" width="260" height="26" rx="14" fill="#e9eefb" />
          <circle cx="88" cy="63" r="4" fill="#ff6b6b" />
          <circle cx="102" cy="63" r="4" fill="#ffc94d" />
          <circle cx="116" cy="63" r="4" fill={b} />
          <rect x="88" y="92" width="110" height="12" rx="6" fill={a} />
          <rect x="88" y="114" width="150" height="7" rx="3.5" fill="#cfd8ee" />
          <rect x="88" y="128" width="130" height="7" rx="3.5" fill="#cfd8ee" />
          <rect x="88" y="150" width="62" height="22" rx="11" fill={b} />
          <rect x="228" y="92" width="86" height="96" rx="10" fill={a} fillOpacity="0.12" />
          <rect x="240" y="150" width="12" height="28" rx="3" fill={a} />
          <rect x="258" y="136" width="12" height="42" rx="3" fill={b} />
          <rect x="276" y="118" width="12" height="60" rx="3" fill={a} />
        </g>
      </svg>
      <div className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-xl bg-white/15 text-white backdrop-blur-md ring-1 ring-white/30">
        <Icon name={icon} size={22} />
      </div>
      {label && <span className="sr-only">{label}</span>}
    </div>
  )
}

export function Accordion({ items, dark = false }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q} className={`overflow-hidden rounded-2xl border transition-colors ${dark ? 'border-white/10 bg-white/5' : 'border-line bg-white'} ${isOpen ? 'shadow-soft' : ''}`}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold sm:px-6 sm:py-5 ${dark ? 'text-white' : 'text-navy-900'}`}
              >
                {item.q}
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 bg-royal-600 text-white' : 'bg-royal-50 text-royal-600'}`}>
                  <Plus size={16} />
                </span>
              </button>
            </h3>
            <motion.div
              id={`faq-panel-${i}`}
              initial={false}
              animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <p className={`px-5 pb-5 leading-relaxed sm:px-6 sm:pb-6 ${dark ? 'text-white/70' : 'text-slate-soft'}`}>{item.a}</p>
            </motion.div>
          </div>
        )
      })}
    </div>
  )
}

export function PageHero({ eyebrow, title, text, crumbs = [], children }) {
  return (
    <section className="relative overflow-hidden bg-navy-900 pb-16 pt-14 text-white sm:pb-24 sm:pt-20">
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-royal-600/30 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-mint-500/15 blur-3xl" aria-hidden="true" />
      <Container className="relative">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-white/60">
          <Link to="/" className="inline-flex items-center gap-1 hover:text-white"><HomeIcon size={14} /> Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="inline-flex items-center gap-1.5">
              <ChevronRight size={14} />
              {c.to ? <Link to={c.to} className="hover:text-white">{c.label}</Link> : <span className="text-white">{c.label}</span>}
            </span>
          ))}
        </nav>
        {eyebrow && <span className="mb-4 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-mint-400">{eyebrow}</span>}
        <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">{text}</p>}
        {children}
      </Container>
    </section>
  )
}
