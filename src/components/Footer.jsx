import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react'
import { company, services } from '../data/services'
import { Icon } from './ui'
import { Logo } from './Navbar'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Our Process', to: '/process' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact Us', to: '/contact' },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/70">
      <div className="bg-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-royal-600/20 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo dark />
            <p className="mt-5 max-w-sm leading-relaxed">
              {company.name} is a digital agency building fast websites, applications and marketing systems that help ambitious businesses grow online.
            </p>
            <ul className="mt-6 flex gap-2">
              {company.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 text-white transition-all hover:-translate-y-1 hover:bg-royal-600">
                    <Icon name={s.icon} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Quick links" className="lg:col-span-2">
            <h3 className="mb-5 text-base font-bold text-white">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors hover:text-mint-400">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="lg:col-span-3">
            <h3 className="mb-5 text-base font-bold text-white">Our Services</h3>
            <ul className="space-y-3">
              {services.slice(0, 7).map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="transition-colors hover:text-mint-400">{s.title}</Link>
                </li>
              ))}
              <li>
                <Link to="/services" className="inline-flex items-center gap-1 font-semibold text-mint-400">
                  All services <ArrowUpRight size={15} />
                </Link>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h3 className="mb-5 text-base font-bold text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-mint-400" />
                <span>{company.address}</span>
              </li>
              <li>
                <a href={company.phoneHref} className="flex gap-3 transition-colors hover:text-mint-400">
                  <Phone size={18} className="mt-0.5 shrink-0 text-mint-400" /> {company.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="flex gap-3 break-all transition-colors hover:text-mint-400">
                  <Mail size={18} className="mt-0.5 shrink-0 text-mint-400" /> {company.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm sm:flex-row">
          <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <ul className="flex gap-6">
            <li><Link to="/contact" className="transition-colors hover:text-mint-400">Privacy Policy</Link></li>
            <li><Link to="/contact" className="transition-colors hover:text-mint-400">Terms &amp; Conditions</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
