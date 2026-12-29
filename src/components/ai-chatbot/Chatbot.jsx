import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Bot, Send, X, Sparkles } from 'lucide-react'
import { company, services } from '../../data/services'

const quickReplies = ['What services do you offer?', 'How long does a website take?', 'Talk to the team']

function getReply(text) {
  const t = text.toLowerCase()
  if (/(service|offer|what do you do)/.test(t)) {
    return { text: `We cover ${services.slice(0, 6).map((s) => s.title).join(', ')} and more.`, link: { to: '/services', label: 'Explore all services' } }
  }
  if (/(time|long|duration|weeks|deadline|timeline)/.test(t)) {
    return { text: 'A typical business website takes 3 to 5 weeks, and larger custom builds take 6 to 10 weeks. We confirm an exact timeline after a short discovery call.', link: { to: '/process', label: 'See our process' } }
  }
  if (/(price|cost|quote|budget|charge|pricing)/.test(t)) {
    return { text: 'Pricing depends on scope. Share a few details and we will send a transparent, fixed quote — usually within one working day.', link: { to: '/contact', label: 'Get a free quote' } }
  }
  if (/(portfolio|work|project|example|case)/.test(t)) {
    return { text: 'We have built booking platforms, online stores, clinic sites, dashboards and mobile apps.', link: { to: '/portfolio', label: 'View our portfolio' } }
  }
  if (/(contact|talk|call|team|human|whatsapp|email)/.test(t)) {
    return { text: `You can reach us at ${company.phone} or ${company.email}, ${company.timing}.`, link: { to: '/contact', label: 'Open contact page' } }
  }
  return { text: 'Thanks for your message! I may not have the exact answer, but our team will be glad to help personally.', link: { to: '/contact', label: 'Contact the team' } }
}

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'bot', text: `Hi! I'm the ${company.name} assistant. How can I help you today?` },
  ])
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, typing, open])

  const send = (raw) => {
    const text = raw.trim()
    if (!text) return
    setMessages((m) => [...m, { from: 'user', text }])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'bot', ...getReply(text) }])
      setTyping(false)
    }, 700)
  }

  return (
    <div className="fixed bottom-5 right-4 z-40 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Chat with Webxplore Technologies assistant"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="absolute bottom-16 right-0 flex h-[460px] max-h-[calc(100vh-120px)] w-[calc(100vw-2rem)] max-w-[360px] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xl shadow-navy-900/25"
          >
            <header className="flex items-center justify-between bg-gradient-to-r from-navy-900 to-royal-700 px-4 py-3 text-white">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15"><Bot size={20} /></span>
                <div>
                  <p className="text-sm font-bold leading-tight">Webxplore Technologies Assistant</p>
                  <p className="flex items-center gap-1.5 text-xs text-white/70"><span className="h-1.5 w-1.5 rounded-full bg-mint-400" /> Online</p>
                </div>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="grid h-8 w-8 place-items-center rounded-lg hover:bg-white/10">
                <X size={18} />
              </button>
            </header>

            <div className="flex-1 space-y-3 overflow-y-auto bg-mist px-4 py-4" aria-live="polite">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.from === 'user' ? 'rounded-br-sm bg-royal-600 text-white' : 'rounded-bl-sm bg-white text-ink shadow-sm'}`}>
                    {m.text}
                    {m.link && (
                      <Link to={m.link.to} onClick={() => setOpen(false)} className="mt-2 block font-semibold text-royal-600 underline underline-offset-2">
                        {m.link.label} →
                      </Link>
                    )}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="flex gap-1 rounded-2xl rounded-bl-sm bg-white px-4 py-3 shadow-sm" aria-label="Assistant is typing">
                    {[0, 1, 2].map((d) => (
                      <motion.span key={d} className="h-2 w-2 rounded-full bg-royal-500" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.7, delay: d * 0.12 }} />
                    ))}
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            <div className="flex flex-wrap gap-2 border-t border-line bg-white px-3 pt-3">
              {quickReplies.map((q) => (
                <button key={q} type="button" onClick={() => send(q)} className="rounded-full border border-royal-100 bg-royal-50 px-3 py-1.5 text-xs font-semibold text-royal-600 transition-colors hover:bg-royal-600 hover:text-white">
                  {q}
                </button>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); send(input) }} className="flex items-center gap-2 bg-white p-3">
              <label htmlFor="chat-input" className="sr-only">Type your message</label>
              <input
                id="chat-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message…"
                className="h-11 flex-1 rounded-xl border border-line bg-mist px-4 text-sm outline-none focus:border-royal-500"
              />
              <button type="submit" aria-label="Send message" className="grid h-11 w-11 place-items-center rounded-xl bg-royal-600 text-white transition-colors hover:bg-royal-700">
                <Send size={18} />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close chat assistant' : 'Open chat assistant'}
        aria-expanded={open}
        className="relative grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-royal-600 to-navy-900 text-white shadow-xl shadow-royal-600/40 transition-transform duration-300 hover:scale-110"
      >
        {open ? <X size={24} /> : <Sparkles size={24} />}
        {!open && <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-mint-500" />}
      </button>
    </div>
  )
}
