import { Check } from 'lucide-react'
import Seo from '../components/Seo'
import { Container, Icon, PageHero, Reveal, SectionHeading } from '../components/ui'
import { CTASection, FAQSection } from '../components/sections'
import { processSteps } from '../data/services'

const processFaqs = [
  { q: 'Will I see progress during development?', a: 'Yes. We share a live staging link and run a short demo every week so you can give feedback early and often.' },
  { q: 'What do you need from me to get started?', a: 'Just a short brief and access to any existing brand assets. We handle the rest, and guide you on content as we go.' },
  { q: 'Can the timeline be accelerated?', a: 'Often, yes. By prioritising must-have features for launch and releasing the rest in phases, we can go live sooner.' },
  { q: 'What happens after launch?', a: 'We monitor the go-live, fix any issues at no extra cost during the warranty period, then offer optional support plans.' },
]

export default function Process() {
  return (
    <>
      <Seo title="Our Process" description="See how Webxplore Technologies takes projects from discovery to launch and support in seven clear, transparent stages." />
      <PageHero
        eyebrow="Our process"
        title="A clear path from idea to launch"
        text="Seven transparent stages keep your project predictable, collaborative and on schedule."
        crumbs={[{ label: 'Process' }]}
      />
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="The workflow" title="Seven steps to a successful project" />
          <ol className="relative mx-auto max-w-5xl">
            <span className="absolute bottom-0 left-6 top-0 w-0.5 bg-gradient-to-b from-royal-600 via-royal-100 to-mint-500 md:left-1/2 md:-translate-x-1/2" aria-hidden="true" />
            {processSteps.map((s, i) => {
              const right = i % 2 === 0
              return (
                <li key={s.title} className="relative mb-10 last:mb-0 md:grid md:grid-cols-2 md:gap-16">
                  <span className="absolute left-6 top-6 z-10 grid h-12 w-12 -translate-x-1/2 place-items-center rounded-full bg-royal-600 font-heading font-extrabold text-white ring-8 ring-white md:left-1/2">
                    {i + 1}
                  </span>
                  <Reveal className={`pl-16 md:pl-0 ${right ? 'md:col-start-1 md:text-right' : 'md:col-start-2'}`} y={30}>
                    <div className="rounded-3xl border border-line bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-8">
                      <span className={`mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-royal-50 text-royal-600 ${right ? 'md:ml-auto' : ''}`}><Icon name={s.icon} size={24} /></span>
                      <h3 className="text-2xl font-bold text-navy-900">{s.title}</h3>
                      <p className="mt-3 leading-relaxed text-slate-soft">{s.text}</p>
                      <ul className={`mt-5 space-y-2 text-sm font-semibold text-navy-900 ${right ? 'md:flex md:flex-col md:items-end' : ''}`}>
                        {s.points.map((p) => (
                          <li key={p} className="flex items-center gap-2"><Check size={16} className="text-mint-500" strokeWidth={3} />{p}</li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </Container>
      </section>
      <div className="bg-mist"><FAQSection items={processFaqs} title="Process questions" text="What to expect when working with us." /></div>
      <div className="pt-20 sm:pt-28"><CTASection /></div>
    </>
  )
}
