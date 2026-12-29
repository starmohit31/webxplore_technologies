import { useState } from 'react'
import { CheckCircle2, Clock, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'
import Seo from '../components/Seo'
import { Container, PageHero, Reveal } from '../components/ui'
import { company, services } from '../data/services'

const initial = { name: '', email: '', phone: '', service: '', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = 'Please enter a valid email address.'
  if (!/^[+()\-\s\d]{8,16}$/.test(v.phone.trim())) e.phone = 'Please enter a valid phone number.'
  if (!v.service) e.service = 'Please choose a service.'
  if (v.message.trim().length < 15) e.message = 'Please tell us a little more (at least 15 characters).'
  return e
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy-900">{label}</label>
      {children}
      {error && <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm font-medium text-red-600">{error}</p>}
    </div>
  )
}

const inputCls = (err) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-base outline-none transition focus:ring-4 ${err ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : 'border-line focus:border-royal-500 focus:ring-royal-100'}`

export default function Contact() {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const change = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus()
      return
    }
    setStatus('loading')
    setTimeout(() => {
      setStatus('success')
      setValues(initial)
    }, 1200)
  }

  const info = [
    { icon: Mail, label: 'Email us', value: company.email, href: `mailto:${company.email}` },
    { icon: Phone, label: 'Call us', value: company.phone, href: company.phoneHref },
    { icon: MapPin, label: 'Visit us', value: company.address },
    { icon: Clock, label: 'Business hours', value: company.timing },
  ]

  return (
    <>
      <Seo title="Contact Us" description="Talk to Webxplore Technologies about your website, app or marketing project. Get a free consultation and a transparent quote within one working day." />
      <PageHero
        eyebrow="Contact us"
        title="Let us talk about your project"
        text="Share a few details and we will reply with a clear plan and a transparent quote within one working day."
        crumbs={[{ label: 'Contact Us' }]}
      />

      <section className="py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            {info.map((i, idx) => (
              <Reveal key={i.label} delay={idx * 0.07}>
                <div className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5 transition-all hover:-translate-y-1 hover:shadow-soft">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-royal-50 text-royal-600"><i.icon size={22} /></span>
                  <div>
                    <p className="text-sm font-semibold text-slate-soft">{i.label}</p>
                    {i.href ? <a href={i.href} className="font-bold text-navy-900 hover:text-royal-600">{i.value}</a> : <p className="font-bold text-navy-900">{i.value}</p>}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-3xl border border-line bg-white p-6 shadow-soft sm:p-10">
              {status === 'success' ? (
                <div className="py-10 text-center" role="status">
                  <CheckCircle2 size={56} className="mx-auto text-mint-500" />
                  <h2 className="mt-5 text-2xl font-extrabold text-navy-900">Thank you, we have your message!</h2>
                  <p className="mt-2 text-slate-soft">Our team will get back to you within one working day.</p>
                  <button type="button" onClick={() => setStatus('idle')} className="mt-6 font-bold text-royal-600 hover:underline">Send another message</button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate aria-label="Contact form" className="space-y-5">
                  <h2 className="text-2xl font-extrabold text-navy-900">Send us a message</h2>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="name" label="Full name" error={errors.name}>
                      <input id="name" name="name" autoComplete="name" value={values.name} onChange={change} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} className={inputCls(errors.name)} placeholder="Your name" />
                    </Field>
                    <Field id="email" label="Email address" error={errors.email}>
                      <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={change} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} className={inputCls(errors.email)} placeholder="you@company.com" />
                    </Field>
                    <Field id="phone" label="Phone number" error={errors.phone}>
                      <input id="phone" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={change} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined} className={inputCls(errors.phone)} placeholder="+91 12345 67890" />
                    </Field>
                    <Field id="service" label="Service required" error={errors.service}>
                      <select id="service" name="service" value={values.service} onChange={change} aria-invalid={!!errors.service} aria-describedby={errors.service ? 'service-error' : undefined} className={inputCls(errors.service)}>
                        <option value="">Select a service</option>
                        {services.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
                      </select>
                    </Field>
                  </div>
                  <Field id="message" label="Your message" error={errors.message}>
                    <textarea id="message" name="message" rows={5} value={values.message} onChange={change} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} className={inputCls(errors.message)} placeholder="Tell us about your project, goals and timeline" />
                  </Field>
                  <button type="submit" disabled={status === 'loading'} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-royal-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-royal-600/25 transition-all hover:-translate-y-0.5 hover:bg-royal-700 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto">
                    {status === 'loading' ? <><Loader2 size={18} className="animate-spin" /> Sending…</> : <><Send size={18} /> Send Message</>}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-line shadow-soft">
            <iframe
              title="Webxplore Technologies office location on Google Maps"
              src="https://www.google.com/maps?q=Sector+62,+Noida,+Uttar+Pradesh&output=embed"
              className="h-[320px] w-full sm:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </section>

      <section className="px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-royal-600 via-royal-700 to-navy-900 p-8 text-center text-white sm:p-14">
          <div className="bg-grid absolute inset-0 opacity-40" aria-hidden="true" />
          <div className="relative">
            <h2 className="text-2xl font-extrabold sm:text-4xl">Prefer to talk right now?</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/80">Call us or message us on WhatsApp and we will respond during business hours.</p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={company.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-xl bg-mint-500 px-6 py-3 font-semibold text-navy-900 transition hover:-translate-y-0.5 hover:bg-mint-400"><Phone size={16} /> Call now</a>
              <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 px-6 py-3 font-semibold transition hover:bg-white/10">WhatsApp us</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
