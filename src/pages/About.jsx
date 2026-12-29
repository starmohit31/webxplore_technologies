import Seo from '../components/Seo'
import { Target, Eye } from 'lucide-react'
import { Badge, Container, Cover, Icon, PageHero, Reveal, SectionHeading } from '../components/ui'
import { Intro, WhyChooseUs, CTASection } from '../components/sections'
import { team, values } from '../data/services'

const timeline = [
  ['2018', 'Started as a two-person web studio in Noida building sites for local businesses.'],
  ['2021', 'Grew into a full-service team covering design, development and SEO.'],
  ['2024', 'Expanded into mobile apps, custom software and AI-powered solutions.'],
  ['2026', 'Serving 90+ clients across India and overseas with a 98% retention rate.'],
]

export default function About() {
  return (
    <>
      <Seo title="About Us" description="Meet Webxplore Technologies, a Noida-based team of designers, developers and marketers building high-performance digital products." />
      <PageHero
        eyebrow="About us"
        title="We are the digital partner behind growing brands"
        text="Webxplore Technologies blends design, engineering and marketing to build digital products that earn trust and drive revenue."
        crumbs={[{ label: 'About Us' }]}
      />
      <Intro />

      <section className="bg-mist py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <Badge>Our story</Badge>
            <h2 className="mt-4 text-3xl font-extrabold text-navy-900 sm:text-4xl">From a small studio to a trusted agency</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-soft">
              We began with a simple belief: small and mid-sized businesses deserve the same quality of web experience as large brands. Eight years later, that belief still shapes how we work — honest advice, careful craft and results you can measure.
            </p>
            <Cover palette={['#2f5bff', '#3ddc97']} icon="Rocket" label="Our journey" className="mt-8 aspect-[16/9] rounded-3xl shadow-soft" />
          </Reveal>
          <ol className="relative space-y-6 border-l-2 border-royal-100 pl-8">
            {timeline.map(([year, text], i) => (
              <Reveal key={year} delay={i * 0.08}>
                <li className="relative rounded-2xl border border-line bg-white p-6 shadow-sm">
                  <span className="absolute -left-[2.6rem] top-6 h-4 w-4 rounded-full border-4 border-white bg-royal-600 ring-2 ring-royal-100" />
                  <p className="font-heading text-2xl font-extrabold text-royal-600">{year}</p>
                  <p className="mt-1 text-slate-soft">{text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="grid gap-6 md:grid-cols-2">
          {[
            { icon: Target, title: 'Our mission', text: 'To help businesses grow through thoughtfully designed, high-performance digital products delivered with honesty, speed and care.' },
            { icon: Eye, title: 'Our vision', text: 'To be the most trusted digital partner for ambitious businesses in India and beyond, known for craft, transparency and lasting results.' },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1} className="h-full">
              <div className="h-full rounded-3xl bg-gradient-to-br from-navy-900 to-royal-700 p-8 text-white shadow-lift sm:p-10">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-mint-400"><c.icon size={28} /></span>
                <h2 className="mt-6 text-2xl font-extrabold sm:text-3xl">{c.title}</h2>
                <p className="mt-3 text-lg leading-relaxed text-white/75">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="bg-mist py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Our values" title="Principles that guide every project" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08} className="h-full">
                <div className="h-full rounded-3xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                  <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-royal-50 text-royal-600"><Icon name={v.icon} size={24} /></span>
                  <h3 className="text-lg font-bold text-navy-900">{v.title}</h3>
                  <p className="mt-2 text-slate-soft">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <WhyChooseUs />

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Our team" title="The people behind your project" text="A senior, hands-on team that stays involved from the first call to launch day and beyond." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.08} className="h-full">
                <article className="group h-full overflow-hidden rounded-3xl border border-line bg-white text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                  <div className="grid h-40 place-items-center bg-gradient-to-br from-royal-600 to-navy-900">
                    <span className="grid h-20 w-20 place-items-center rounded-full bg-white/15 font-heading text-2xl font-extrabold text-white ring-4 ring-white/20 transition-transform duration-300 group-hover:scale-110">
                      {m.name.split(' ').map((w) => w[0]).join('')}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-navy-900">{m.name}</h3>
                    <p className="text-sm font-semibold text-royal-600">{m.role}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-soft">{m.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  )
}
