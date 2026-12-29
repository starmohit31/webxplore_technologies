import { Mail, Phone, Clock } from 'lucide-react'
import { company } from '../data/services'
import { Icon } from './ui'

export default function Header() {
  return (
    <div className="hidden bg-navy-950 text-[13px] text-white/75 md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
        <ul className="flex items-center gap-6">
          <li>
            <a href={`mailto:${company.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-mint-400">
              <Mail size={14} /> {company.email}
            </a>
          </li>
          <li>
            <a href={company.phoneHref} className="inline-flex items-center gap-2 transition-colors hover:text-mint-400">
              <Phone size={14} /> {company.phone}
            </a>
          </li>
          <li className="hidden items-center gap-2 lg:inline-flex">
            <Clock size={14} /> {company.timing}
          </li>
        </ul>
        <ul className="flex items-center gap-1">
          {company.socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid h-7 w-7 place-items-center rounded-full transition-all hover:bg-white/10 hover:text-mint-400"
              >
                <Icon name={s.icon} size={14} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
