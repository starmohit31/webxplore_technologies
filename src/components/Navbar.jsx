import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react'
import { navLinks, services } from '../data/services'
import { Icon } from './ui'

export function Logo({ dark = false }) {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5" aria-label="Webxplore Technologies home">
      <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-royal-600 to-navy-900 shadow-lg shadow-royal-600/30">
        <span className="font-heading text-lg font-extrabold text-white">W</span>
        <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-mint-500" />
      </span>
      <span className={`font-heading text-xl font-extrabold tracking-tight ${dark ? 'text-white' : 'text-navy-900'}`}>
        Web<span className="text-royal-600">xplore</span> Technologies
      </span>
    </Link>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServices, setMobileServices] = useState(false)
  const location = useLocation()
  const closeTimer = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
    setMobileServices(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const openMenu = () => {
    clearTimeout(closeTimer.current)
    setServicesOpen(true)
  }
  const closeMenu = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 120)
  }

  const linkCls = ({ isActive }) =>
    `relative px-3 py-2 text-[15px] font-semibold transition-colors ${isActive ? 'text-royal-600' : 'text-navy-900 hover:text-royal-600'}`

  return (
    <header className={`sticky top-0 z-50 bg-white/90 backdrop-blur-xl transition-shadow duration-300 ${scrolled ? 'shadow-soft' : 'border-b border-line'}`}>
      <nav aria-label="Main navigation" className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) =>
            link.dropdown ? (
              <li key={link.to} className="relative" onMouseEnter={openMenu} onMouseLeave={closeMenu}>
                <NavLink to={link.to} end={false} className={linkCls} onFocus={openMenu}>
                  {({ isActive }) => (
                    <span className="inline-flex items-center gap-1">
                      {link.label}
                      <ChevronDown size={15} className={`transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`} />
                      {isActive && <motion.span layoutId="nav-dot" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-royal-600" />}
                    </span>
                  )}
                </NavLink>
                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-3"
                    >
                      <div className="rounded-2xl border border-line bg-white p-3 shadow-2xl shadow-navy-900/15">
                        <ul className="grid grid-cols-2 gap-1">
                          {services.map((s) => (
                            <li key={s.slug}>
                              <Link
                                to={`/services/${s.slug}`}
                                className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-royal-50"
                              >
                                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-royal-50 text-royal-600 transition-colors group-hover:bg-royal-600 group-hover:text-white">
                                  <Icon name={s.icon} size={18} />
                                </span>
                                <span className="text-sm font-semibold leading-snug text-navy-900">{s.title}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link to="/services" className="mt-2 flex items-center justify-between rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-700">
                          View all services <ArrowRight size={16} />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ) : (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === '/'} className={linkCls}>
                  {({ isActive }) => (
                    <span>
                      {link.label}
                      {isActive && <motion.span layoutId="nav-dot" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-royal-600" />}
                    </span>
                  )}
                </NavLink>
              </li>
            ),
          )}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden items-center gap-2 rounded-xl bg-royal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-royal-600/25 transition-all hover:-translate-y-0.5 hover:bg-royal-700 sm:inline-flex"
          >
            Get a Free Quote
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="grid h-11 w-11 place-items-center rounded-xl border border-line text-navy-900 lg:hidden"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100vh - 72px)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-y-auto border-t border-line bg-white lg:hidden"
          >
            <ul className="space-y-1 px-4 py-5">
              {navLinks.map((link) =>
                link.dropdown ? (
                  <li key={link.to}>
                    <div className="flex items-center">
                      <NavLink to={link.to} className={({ isActive }) => `flex-1 rounded-xl px-4 py-3 text-base font-semibold ${isActive ? 'bg-royal-50 text-royal-600' : 'text-navy-900'}`}>
                        {link.label}
                      </NavLink>
                      <button
                        type="button"
                        onClick={() => setMobileServices((v) => !v)}
                        aria-label="Toggle services menu"
                        aria-expanded={mobileServices}
                        className="grid h-11 w-11 place-items-center rounded-xl text-navy-900"
                      >
                        <ChevronDown size={20} className={`transition-transform ${mobileServices ? 'rotate-180' : ''}`} />
                      </button>
                    </div>
                    <AnimatePresence>
                      {mobileServices && (
                        <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="ml-4 overflow-hidden border-l-2 border-royal-100 pl-3">
                          {services.map((s) => (
                            <li key={s.slug}>
                              <Link to={`/services/${s.slug}`} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-soft hover:text-royal-600">
                                <Icon name={s.icon} size={16} /> {s.title}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                ) : (
                  <li key={link.to}>
                    <NavLink to={link.to} end={link.to === '/'} className={({ isActive }) => `block rounded-xl px-4 py-3 text-base font-semibold ${isActive ? 'bg-royal-50 text-royal-600' : 'text-navy-900'}`}>
                      {link.label}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
            <div className="px-4 pb-8">
              <Link to="/contact" className="flex items-center justify-center gap-2 rounded-xl bg-royal-600 px-5 py-3.5 font-semibold text-white">
                Get a Free Quote <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
