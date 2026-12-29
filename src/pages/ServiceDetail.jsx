import { Link, useParams } from 'react-router-dom'
import { Check } from 'lucide-react'
import Seo from '../components/Seo'
import { Accordion, Badge, Button, Container, Icon, PageHero, Reveal, SectionHeading } from '../components/ui'
import { CTASection, ServiceCard } from '../components/sections'
import { getServiceBySlug, services } from '../data/services'
import NotFound from './NotFound'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug)
  if (!service) return <NotFound />

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3)

  return (
    <>
      <Seo title={service.title} description={service.short} />
      <PageHero
        eyebrow="Service"
        title={service.title}
        text={service.short}
        crumbs={[{ label: 'Services', to: '/services' }, { label: service.title }]}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button to="/contact" variant="mint" arrow>Get a Free Quote</Button>
          <Button to="/portfolio" variant="ghostDark">See Our Work</Button>
        </div>
      </PageHero>

      <section className="py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <span className="mb-5 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-royal-600 to-navy-800 text-white shadow-lg shadow-royal-600/30">
              <Icon name={service.icon} size={30} />
            </span>
            <h2 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">Overview</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-soft">{service.intro}</p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-3xl bg-navy-900 p-8 text-white shadow-lift">
              <h3 className="text-xl font-bold">Key benefits</h3>
              <ul className="mt-5 space-y-4">
                {service.benefits.map((b) => (
                  <li key={b} className="flex gap-3 text-white/80">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint-500/20 text-mint-400"><Check size={14} strokeWidth={3} /></span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-mist py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Features" title="What is included" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.features.map((f, i) => (
              <Reveal key={f} delay={(i % 3) * 0.07}>
                <li className="flex h-full items-start gap-4 rounded-2xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-royal-50 text-royal-600"><Check size={18} strokeWidth={3} /></span>
                  <span className="font-semibold text-navy-900">{f}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Our process" title={`How we deliver ${service.title}`} />
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {service.process.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.07}>
                <li className="relative h-full rounded-3xl border border-line bg-white p-6">
                  <span className="mb-4 grid h-10 w-10 place-items-center rounded-full bg-royal-600 font-heading font-bold text-white">{i + 1}</span>
                  <h3 className="font-bold text-navy-900">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-soft">{p.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-mist py-16 sm:py-20">
        <Container className="text-center">
          <Badge>Technologies</Badge>
          <h2 className="mt-4 text-2xl font-extrabold text-navy-900 sm:text-3xl">Built with proven technology</h2>
          <ul className="mt-8 flex flex-wrap justify-center gap-3">
            {service.tech.map((t) => (
              <li key={t} className="rounded-2xl border border-line bg-white px-5 py-3 font-heading font-bold text-navy-900 shadow-sm">{t}</li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Badge>FAQ</Badge>
            <h2 className="mt-4 text-3xl font-extrabold text-navy-900 sm:text-4xl">Common questions</h2>
            <p className="mt-4 text-lg text-slate-soft">Still unsure? Our team is happy to talk through your project.</p>
          </div>
          <div className="lg:col-span-8"><Accordion items={service.faqs} /></div>
        </Container>
      </section>

      <section className="bg-mist py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Related services" title="You may also need" />
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
          </div>
          <p className="mt-8 text-center">
            <Link to="/services" className="font-bold text-royal-600 underline-offset-4 hover:underline">View all services</Link>
          </p>
        </Container>
      </section>
      <div className="pt-20 sm:pt-24"><CTASection title={`Ready to start with ${service.title}?`} /></div>
    </>
  )
}
