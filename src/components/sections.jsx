import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, ArrowUpRight, Check, Star, Quote, Phone, Zap, ShieldCheck, Users, Headphones,
  Sparkles, BadgeCheck, Clock, Stethoscope, ShoppingBag, GraduationCap, Landmark, Building2,
  Truck, Utensils, Plane, Rocket, Lock, ChevronDown, Loader2, CheckCircle2,
} from 'lucide-react'
import { Badge, Button, Container, Cover, Icon, Reveal, SectionHeading, Accordion } from './ui'
import { services, processSteps, company } from '../data/services'
import { projects } from '../data/projects'
import { authors, formatDate } from '../data/blog'

/* ---------- Cards ---------- */

export function ServiceCard({ service, index = 0 }) {
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <Link
        to={`/services/${service.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-royal-500/40 hover:shadow-lift"
      >
        <span className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-royal-50 transition-transform duration-500 group-hover:scale-150" aria-hidden="true" />
        <span className="relative mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-royal-600 to-navy-800 text-white shadow-lg shadow-royal-600/30 transition-transform duration-300 group-hover:rotate-6">
          <Icon name={service.icon} size={26} />
        </span>
        <h3 className="relative text-xl font-bold text-navy-900">{service.title}</h3>
        <p className="relative mt-3 flex-1 leading-relaxed text-slate-soft">{service.short}</p>
        <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-bold text-royal-600">
          Learn More
          <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
        </span>
      </Link>
    </Reveal>
  )
}

export function ProjectCard({ project, index = 0 }) {
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-lift">
        <Link to={`/case-study/${project.slug}`} className="block overflow-hidden" aria-label={`View ${project.title}`}>
          <Cover
            palette={project.palette}
            icon={project.icon}
            label={`${project.title} preview`}
            className="aspect-[16/10] w-full transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <div className="flex flex-1 flex-col p-6">
          <Badge className="self-start">{project.category}</Badge>
          <h3 className="mt-3 text-xl font-bold text-navy-900">{project.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-soft">{project.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tech.slice(0, 4).map((t) => (
              <li key={t} className="rounded-md bg-mist px-2.5 py-1 text-xs font-semibold text-slate-soft">{t}</li>
            ))}
          </ul>
          <Link to={`/case-study/${project.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-royal-600">
            View Project <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </article>
    </Reveal>
  )
}

export function BlogCard({ post, index = 0 }) {
  const author = authors[post.author]
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-lift">
        <Link to={`/blog/${post.slug}`} className="block overflow-hidden" aria-label={post.title}>
          <Cover palette={post.palette} icon={post.icon} className="aspect-[16/9] w-full transition-transform duration-500 group-hover:scale-105" />
        </Link>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center gap-3 text-xs text-slate-soft">
            <Badge>{post.category}</Badge>
            <span className="inline-flex items-center gap-1"><Clock size={13} /> {post.readTime} min read</span>
          </div>
          <h3 className="mt-3 text-lg font-bold leading-snug text-navy-900 transition-colors group-hover:text-royal-600">
            <Link to={`/blog/${post.slug}`}>{post.title}</Link>
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-soft">{post.excerpt}</p>
          <p className="mt-4 text-xs font-semibold text-slate-soft">
            {author.name} · {formatDate(post.date)}
          </p>
        </div>
      </article>
    </Reveal>
  )
}


/* ---------- Hero lead form ---------- */

const leadOptions = {
  business: ['Startup', 'Small business', 'E-commerce store', 'Clinic / Healthcare', 'Education', 'Real estate', 'Other'],
  problem: ['Not enough leads', 'Outdated website', 'Low search ranking', 'Low sales / conversions', 'Need an app or software'],
  goal: ['Get more leads', 'Launch a new website', 'Grow online sales', 'Rank higher on Google', 'Automate with AI'],
}

function SelectField({ id, name, placeholder, options, value, onChange, error }) {
  return (
    <div>
      <div className="relative">
        <select
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          aria-label={placeholder}
          aria-invalid={!!error}
          className={`w-full appearance-none rounded-xl border bg-white/10 px-4 py-3 pr-10 text-sm outline-none transition focus:border-mint-400 focus:ring-4 focus:ring-mint-400/20 ${value ? 'text-white' : 'text-white/60'} ${error ? 'border-red-400' : 'border-white/15'}`}
        >
          <option value="" className="text-navy-900">{placeholder}</option>
          {options.map((o) => <option key={o} value={o} className="text-navy-900">{o}</option>)}
        </select>
        <ChevronDown size={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-white/70" aria-hidden="true" />
      </div>
      {error && <p role="alert" className="mt-1 text-xs font-medium text-red-300">{error}</p>}
    </div>
  )
}

export function LeadForm() {
  const empty = { name: '', phone: '', business: '', city: '', problem: '', goal: '', demo: 'yes' }
  const [v, setV] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const change = (e) => {
    const { name, value } = e.target
    setV((p) => ({ ...p, [name]: value }))
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (v.name.trim().length < 2) er.name = 'Enter your name'
    if (!/^[+()\-\s\d]{8,16}$/.test(v.phone.trim())) er.phone = 'Enter a valid phone'
    if (!v.business) er.business = 'Select one'
    if (v.city.trim().length < 2) er.city = 'Enter your city'
    if (!v.problem) er.problem = 'Select one'
    if (!v.goal) er.goal = 'Select one'
    setErrors(er)
    if (Object.keys(er).length) return
    setStatus('loading')
    setTimeout(() => { setStatus('success'); setV(empty) }, 1200)
  }

  const inputCls = (err) =>
    `w-full rounded-xl border bg-white/10 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/60 focus:border-mint-400 focus:ring-4 focus:ring-mint-400/20 ${err ? 'border-red-400' : 'border-white/15'}`

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
      <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-royal-500 via-mint-400 to-royal-500" aria-hidden="true" />
      {status === 'success' ? (
        <div className="py-12 text-center" role="status">
          <CheckCircle2 size={56} className="mx-auto text-mint-400" />
          <h2 className="mt-4 text-2xl font-extrabold">Request received!</h2>
          <p className="mt-2 text-white/70">Our team will contact you within one working day to schedule your free demo.</p>
          <button type="button" onClick={() => setStatus('idle')} className="mt-5 text-sm font-bold text-mint-400 hover:underline">Submit another request</button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate aria-label="Free demo request">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-mint-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-mint-400">
              <Sparkles size={14} /> Free consultation
            </span>
            <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">Get More Leads Online</h2>
            <p className="mt-2 text-sm text-white/70">Fill the form and get a <span className="font-bold text-mint-400">FREE</span> digital growth demo for your business</p>
            <p className="mt-2 text-xs text-white/60">✓ Free &nbsp;•&nbsp; ✓ No obligation &nbsp;•&nbsp; ✓ Quick response</p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div>
              <input name="name" value={v.name} onChange={change} autoComplete="name" placeholder="Full Name" aria-label="Full name" aria-invalid={!!errors.name} className={inputCls(errors.name)} />
              {errors.name && <p role="alert" className="mt-1 text-xs font-medium text-red-300">{errors.name}</p>}
            </div>
            <div>
              <input name="phone" type="tel" value={v.phone} onChange={change} autoComplete="tel" placeholder="Phone Number" aria-label="Phone number" aria-invalid={!!errors.phone} className={inputCls(errors.phone)} />
              {errors.phone && <p role="alert" className="mt-1 text-xs font-medium text-red-300">{errors.phone}</p>}
            </div>
            <SelectField id="lead-business" name="business" placeholder="Business Type" options={leadOptions.business} value={v.business} onChange={change} error={errors.business} />
            <div>
              <input name="city" value={v.city} onChange={change} autoComplete="address-level2" placeholder="City" aria-label="City" aria-invalid={!!errors.city} className={inputCls(errors.city)} />
              {errors.city && <p role="alert" className="mt-1 text-xs font-medium text-red-300">{errors.city}</p>}
            </div>
            <SelectField id="lead-problem" name="problem" placeholder="Main Problem" options={leadOptions.problem} value={v.problem} onChange={change} error={errors.problem} />
            <SelectField id="lead-goal" name="goal" placeholder="Your Goal" options={leadOptions.goal} value={v.goal} onChange={change} error={errors.goal} />
            <div className="sm:col-span-2">
              <div className="relative">
                <select name="demo" value={v.demo} onChange={change} aria-label="Free demo preference" className="w-full appearance-none rounded-xl border border-white/15 bg-white/10 px-4 py-3 pr-10 text-sm text-white outline-none transition focus:border-mint-400 focus:ring-4 focus:ring-mint-400/20">
                  <option value="yes" className="text-navy-900">Yes - I want a free demo</option>
                  <option value="call" className="text-navy-900">Please call me first</option>
                  <option value="later" className="text-navy-900">Maybe later</option>
                </select>
                <ChevronDown size={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-white/70" aria-hidden="true" />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-mint-500 px-6 py-3.5 text-sm font-extrabold uppercase tracking-wide text-navy-900 shadow-lg shadow-mint-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-mint-400 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === 'loading'
              ? <><Loader2 size={18} className="animate-spin" /> Sending…</>
              : <><Rocket size={18} /> Claim your free demo <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></>}
          </button>

          <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-xs text-white/60">
            <li className="inline-flex items-center gap-1.5"><Lock size={13} className="text-royal-500" /> 100% secure</li>
            <li className="inline-flex items-center gap-1.5"><ShieldCheck size={13} className="text-royal-500" /> No spam</li>
            <li className="inline-flex items-center gap-1.5"><Clock size={13} className="text-royal-500" /> Reply in 1 working day</li>
          </ul>
        </form>
      )}
    </div>
  )
}

/* ---------- Home sections ---------- */

export function Hero() {
  const chips = ['Websites', 'Web Apps', 'Mobile Apps', 'SEO & Marketing']
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div className="bg-grid absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="absolute -left-32 top-10 h-[28rem] w-[28rem] rounded-full bg-royal-600/30 blur-3xl" aria-hidden="true" />
      <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-mint-500/15 blur-3xl" aria-hidden="true" />
      <Container className="relative grid items-center gap-14 py-16 sm:py-24 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-7">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-mint-400"
          >
            <Sparkles size={14} /> Premium Digital Agency
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.6 }}
            className="mt-6 text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-[3.75rem]"
          >
            We build digital products that make your business <span className="text-gradient">impossible to ignore.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.6 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/70"
          >
            {company.name} designs and develops high-performance websites, apps and marketing systems that attract the right customers and turn them into revenue.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.6 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Button to="/contact" variant="mint" arrow>Start Your Project</Button>
            <Button to="/portfolio" variant="ghostDark">View Our Work</Button>
          </motion.div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/70">
            {chips.map((c) => (
              <li key={c} className="inline-flex items-center gap-2"><Check size={16} className="text-mint-400" /> {c}</li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="lg:col-span-5"
        >
          <LeadForm />
        </motion.div>
      </Container>

      <div className="relative border-t border-white/10 bg-navy-950/60">
        <Container className="grid grid-cols-2 gap-6 py-8 text-center md:grid-cols-4">
          {[
            ['150+', 'Projects delivered'],
            ['90+', 'Happy clients'],
            ['8+', 'Years of experience'],
            ['98%', 'Client retention'],
          ].map(([n, l]) => (
            <div key={l}>
              <p className="font-heading text-3xl font-extrabold text-white sm:text-4xl">{n}</p>
              <p className="mt-1 text-sm text-white/60">{l}</p>
            </div>
          ))}
        </Container>
      </div>
    </section>
  )
}

export function Intro() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <Cover palette={['#1f46d6', '#3ddc97']} icon="Sparkles" label="Our team at work" className="aspect-[5/4] rounded-3xl shadow-lift" />
            <div className="absolute -bottom-6 right-4 rounded-2xl bg-white p-5 shadow-soft sm:right-8">
              <p className="font-heading text-4xl font-extrabold text-royal-600">8+</p>
              <p className="text-sm font-semibold text-navy-900">Years building<br />for the web</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Badge>About {company.name}</Badge>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl lg:text-5xl">
            A team of designers and engineers focused on your growth
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-soft">
            We are a Noida-based digital agency that partners with startups, growing brands and established businesses. We combine thoughtful design, clean engineering and honest communication to deliver work that performs.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {['Strategy-first approach', 'Transparent fixed pricing', 'Weekly progress demos', 'Post-launch support'].map((t) => (
              <li key={t} className="flex items-center gap-3 font-semibold text-navy-900">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-mint-100 text-mint-500"><Check size={14} strokeWidth={3} /></span>
                {t}
              </li>
            ))}
          </ul>
          <Button to="/about" className="mt-8" arrow>Learn More About Us</Button>
        </Reveal>
      </Container>
    </section>
  )
}

export function ServicesOverview({ limit = 6, showAll = true }) {
  const list = services.slice(0, limit)
  return (
    <section className="bg-mist py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="What we do"
          title="Services built to grow your business"
          text="From first impression to long-term growth, everything you need to succeed online lives under one roof."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
        </div>
        {showAll && (
          <div className="mt-12 text-center">
            <Button to="/services" variant="dark" arrow>Explore All Services</Button>
          </div>
        )}
      </Container>
    </section>
  )
}

const reasons = [
  { icon: Zap, title: 'Fast, performance-first builds', text: 'Every page is optimised for speed, because slow sites lose customers and rankings.' },
  { icon: ShieldCheck, title: 'Secure and reliable', text: 'Best-practice security, backups and monitoring protect your business and your visitors.' },
  { icon: Users, title: 'Dedicated expert team', text: 'Designers, developers and marketers work together under one accountable project lead.' },
  { icon: BadgeCheck, title: 'Transparent pricing', text: 'Clear scope and fixed quotes, so there are no surprise invoices at the end.' },
  { icon: Headphones, title: 'Support that stays', text: 'We remain available after launch for updates, fixes and ongoing improvements.' },
  { icon: Sparkles, title: 'Original, brand-led design', text: 'No recycled templates — every interface is crafted around your brand and customers.' },
]

export function WhyChooseUs({ dark = true }) {
  return (
    <section className={`relative overflow-hidden py-20 sm:py-28 ${dark ? 'bg-navy-900 text-white' : 'bg-white'}`}>
      {dark && <div className="bg-grid absolute inset-0 opacity-50" aria-hidden="true" />}
      <Container className="relative">
        <SectionHeading
          dark={dark}
          eyebrow="Why choose us"
          title="Why businesses trust Webxplore Technologies"
          text="We measure success by your results, not by the number of pages we deliver."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={(i % 3) * 0.08}>
              <div className={`group h-full rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1.5 ${dark ? 'border-white/10 bg-white/5 hover:bg-white/10' : 'border-line bg-white hover:shadow-lift'}`}>
                <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-mint-500/15 text-mint-400">
                  <r.icon size={24} />
                </span>
                <h3 className={`text-lg font-bold ${dark ? 'text-white' : 'text-navy-900'}`}>{r.title}</h3>
                <p className={`mt-2 leading-relaxed ${dark ? 'text-white/70' : 'text-slate-soft'}`}>{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

export function FeaturedProjects({ limit = 3 }) {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Portfolio" title="Featured projects" text="A selection of recent work that shows how design and engineering turn into business results." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, limit).map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
        </div>
        <div className="mt-12 text-center">
          <Button to="/portfolio" variant="outline" arrow>See Full Portfolio</Button>
        </div>
      </Container>
    </section>
  )
}

export function ProcessOverview() {
  return (
    <section className="bg-mist py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="How we work" title="A simple process that delivers" text="Seven clear stages keep every project on time, on budget and free of surprises." />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((s, i) => (
            <Reveal key={s.title} delay={(i % 4) * 0.07}>
              <li className="relative h-full overflow-hidden rounded-3xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <span className="absolute right-4 top-2 font-heading text-6xl font-extrabold text-royal-50">{String(i + 1).padStart(2, '0')}</span>
                <span className="relative mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-royal-600 text-white"><Icon name={s.icon} size={22} /></span>
                <h3 className="relative text-lg font-bold text-navy-900">{s.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-slate-soft">{s.text}</p>
              </li>
            </Reveal>
          ))}
          <Reveal delay={0.2}>
            <li className="flex h-full flex-col justify-center rounded-3xl bg-gradient-to-br from-royal-600 to-navy-900 p-6 text-white">
              <h3 className="text-xl font-bold">Want the full picture?</h3>
              <p className="mt-2 text-sm text-white/75">See what happens at every stage of your project.</p>
              <Link to="/process" className="mt-4 inline-flex items-center gap-2 font-bold text-mint-400">View process <ArrowRight size={16} /></Link>
            </li>
          </Reveal>
        </ol>
      </Container>
    </section>
  )
}

const techGroups = [
  'React', 'Next.js', 'Node.js', 'Tailwind CSS', 'WordPress', 'Shopify', 'React Native', 'Figma',
  'PostgreSQL', 'MongoDB', 'AWS', 'Firebase', 'GraphQL', 'TypeScript', 'Framer Motion', 'Docker',
]

export function TechStack() {
  const row = [...techGroups, ...techGroups]
  return (
    <section className="overflow-hidden py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Technologies" title="Modern tools we use every day" text="We pick proven technology that keeps your product fast, secure and easy to maintain." />
      </Container>
      <div className="relative" aria-label="Technologies we use" role="list">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-32" />
        <div className="animate-marquee flex w-max gap-4">
          {row.map((t, i) => (
            <span key={`${t}-${i}`} role="listitem" aria-hidden={i >= techGroups.length} className="rounded-2xl border border-line bg-white px-6 py-4 font-heading text-base font-bold text-navy-900 shadow-sm">
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

const industries = [
  { icon: Stethoscope, name: 'Healthcare' },
  { icon: ShoppingBag, name: 'Retail & E-commerce' },
  { icon: GraduationCap, name: 'Education' },
  { icon: Landmark, name: 'Finance & Fintech' },
  { icon: Building2, name: 'Real Estate' },
  { icon: Truck, name: 'Logistics & Rental' },
  { icon: Utensils, name: 'Food & Hospitality' },
  { icon: Plane, name: 'Travel & Tourism' },
]

export function Industries() {
  return (
    <section className="bg-mist py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Industries" title="Experience across many sectors" text="Different industries have different customers. We adapt our approach to yours." />
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {industries.map((ind, i) => (
            <Reveal key={ind.name} delay={(i % 4) * 0.06}>
              <li className="group flex h-full flex-col items-center rounded-3xl border border-line bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-royal-500/40 hover:shadow-lift">
                <span className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-royal-50 text-royal-600 transition-colors group-hover:bg-royal-600 group-hover:text-white">
                  <ind.icon size={26} />
                </span>
                <span className="font-heading text-base font-bold text-navy-900">{ind.name}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}

const testimonials = [
  { name: 'Rohit Verma', role: 'Director, RentEase Equipment', text: 'The team understood our booking workflow better than we did. Online bookings grew in the first month and our staff finally stopped juggling spreadsheets.' },
  { name: 'Ananya Sharma', role: 'Founder, UrbanCart', text: 'Our store is faster, cleaner and converts far better on mobile. Communication was clear throughout, and every deadline was met.' },
  { name: 'Dr. Neha Gupta', role: 'Medical Director, MediCare Clinic', text: 'Patients tell us the website is easy to use, and our reception team saves hours every week. Exactly the calm, trustworthy feel we wanted.' },
]

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-28">
      <div className="bg-grid absolute inset-0 opacity-50" aria-hidden="true" />
      <Container className="relative">
        <SectionHeading dark eyebrow="Testimonials" title="What our clients say" text="Real feedback from businesses we have partnered with." />
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur transition-colors hover:bg-white/10">
                <Quote size={32} className="text-mint-400" aria-hidden="true" />
                <div className="mt-4 flex gap-1" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((s) => <Star key={s} size={16} className="fill-mint-400 text-mint-400" />)}
                </div>
                <blockquote className="mt-4 flex-1 leading-relaxed text-white/85">“{t.text}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-royal-600 font-heading font-bold">{t.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>
                  <span>
                    <span className="block text-sm font-bold">{t.name}</span>
                    <span className="block text-xs text-white/60">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

export const homeFaqs = [
  { q: 'How long does it take to build a website?', a: 'Most business websites go live in 3 to 5 weeks. Larger projects with custom features usually take 6 to 10 weeks. After a short discovery call, we give you a fixed timeline.' },
  { q: 'How much does a project cost?', a: 'Cost depends on scope, design depth and functionality. We provide a transparent fixed quote after understanding your goals, so you know the full price before we begin.' },
  { q: 'Will my website work well on mobile devices?', a: 'Yes. Every project is designed mobile-first and tested on real phones, tablets and desktops before launch.' },
  { q: 'Do you offer support after the website goes live?', a: 'Absolutely. We offer maintenance plans covering updates, backups, security monitoring and small improvements.' },
  { q: 'Can you redesign or improve my existing website?', a: 'Yes. We audit your current site, keep what works, and improve design, speed, SEO and conversion without losing your search rankings.' },
]

export function FAQSection({ items = homeFaqs, title = 'Frequently asked questions', text = 'Quick answers to the questions we hear most often.' }) {
  return (
    <section className="py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <Badge>FAQ</Badge>
            <h2 className="mt-4 text-3xl font-extrabold text-navy-900 sm:text-4xl">{title}</h2>
            <p className="mt-4 text-lg text-slate-soft">{text}</p>
            <Button to="/contact" className="mt-6" arrow>Ask Us Anything</Button>
          </Reveal>
        </div>
        <div className="lg:col-span-8">
          <Accordion items={items} />
        </div>
      </Container>
    </section>
  )
}

export function CTASection({ title = 'Ready to build something remarkable?', text = 'Tell us about your project and we will get back with a clear plan and a transparent quote within one working day.' }) {
  return (
    <section className="px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-royal-600 via-royal-700 to-navy-900 px-6 py-14 text-center text-white sm:px-12 sm:py-20">
          <div className="bg-grid absolute inset-0 opacity-40" aria-hidden="true" />
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-mint-500/30 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto max-w-3xl">
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">{title}</h2>
            <p className="mt-4 text-lg text-white/80">{text}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button to="/contact" variant="mint" arrow>Get a Free Quote</Button>
              <Button href={company.phoneHref} variant="ghostDark"><Phone size={16} /> {company.phone}</Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
