
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, Phone } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { company } from '../../data/services'

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500)

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const base =
    'grid h-12 w-12 place-items-center rounded-full text-white shadow-xl transition-transform duration-300 hover:scale-110'

  return (
    <div className="fixed bottom-5 left-4 z-50 flex flex-col gap-3 sm:left-6">

      {/* WhatsApp Button */}
      <a
        href={company.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className={`${base} bg-[#25D366] shadow-[#25D366]/40`}
      >
        <FaWhatsapp size={28} />
      </a>

      {/* Call Button */}
      <a
        href={company.phoneHref}
        aria-label="Call us"
        className={`${base} bg-royal-600 shadow-royal-600/40`}
      >
        <Phone size={22} />
      </a>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={() =>
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }
            aria-label="Back to top"
            className={`${base} bg-navy-900 shadow-navy-900/40`}
          >
            <ArrowUp size={22} />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  )
}
