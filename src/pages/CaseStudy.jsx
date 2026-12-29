import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, AlertTriangle, Check, Lightbulb, ListChecks } from 'lucide-react'
import Seo from '../components/Seo'
import { Badge, Button, Container, Cover, PageHero, Reveal } from '../components/ui'
import { CTASection, ProjectCard } from '../components/sections'
import { getProjectBySlug, projects } from '../data/projects'
import NotFound from './NotFound'

function Block({ icon: IconCmp, title, items, tone }) {
  return (
    <Reveal className="h-full">
      <div className="h-full rounded-3xl border border-line bg-white p-7 shadow-sm">
        <span className={`mb-4 grid h-12 w-12 place-items-center rounded-2xl ${tone}`}><IconCmp size={24} /></span>
        <h3 className="text-xl font-bold text-navy-900">{title}</h3>
        <ul className="mt-4 space-y-3">
          {items.map((t) => (
            <li key={t} className="flex gap-3 text-slate-soft"><Check size={18} className="mt-1 shrink-0 text-mint-500" strokeWidth={3} />{t}</li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}

export default function CaseStudy() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)
  if (!project) return <NotFound />

  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 3)

  return (
    <>
      <Seo title={`${project.title} Case Study`} description={project.summary} />
      <PageHero
        eyebrow={project.category}
        title={project.title}
        text={project.summary}
        crumbs={[{ label: 'Portfolio', to: '/portfolio' }, { label: project.title }]}
      />

      <section className="py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Cover palette={project.palette} icon={project.icon} label={`${project.title} preview`} className="aspect-[16/10] rounded-3xl shadow-lift" />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <Badge>Project overview</Badge>
            <p className="mt-4 text-lg leading-relaxed text-slate-soft">{project.overview}</p>
            <dl className="mt-6 grid grid-cols-2 gap-4 rounded-2xl bg-mist p-5 text-sm">
              {[['Client', project.client], ['Industry', project.industry], ['Year', project.year], ['Category', project.category]].map(([k, v]) => (
                <div key={k}><dt className="font-semibold text-slate-soft">{k}</dt><dd className="mt-0.5 font-bold text-navy-900">{v}</dd></div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>

      <section className="bg-mist py-16 sm:py-24">
        <Container className="grid gap-6 lg:grid-cols-3">
          <Block icon={ListChecks} title="Client requirements" items={project.requirements} tone="bg-royal-50 text-royal-600" />
          <Block icon={AlertTriangle} title="Challenges" items={project.challenges} tone="bg-amber-100 text-amber-600" />
          <Block icon={Lightbulb} title="Our solutions" items={project.solutions} tone="bg-mint-100 text-mint-500" />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <Reveal>
            <h2 className="text-center text-2xl font-extrabold text-navy-900 sm:text-3xl">Technologies used</h2>
            <ul className="mt-6 flex flex-wrap justify-center gap-3">
              {project.tech.map((t) => (
                <li key={t} className="rounded-2xl border border-line bg-white px-5 py-3 font-heading font-bold text-navy-900 shadow-sm">{t}</li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-navy-900 py-16 text-white sm:py-24">
        <div className="bg-grid absolute inset-0 opacity-50" aria-hidden="true" />
        <Container className="relative">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Badge className="!bg-white/10 !text-mint-400">Final outcome</Badge>
            <p className="mt-5 text-xl leading-relaxed text-white/85 sm:text-2xl">{project.outcome}</p>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {project.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1}>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center">
                  <p className="text-gradient font-heading text-5xl font-extrabold">{s.value}</p>
                  <p className="mt-2 text-white/70">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <h2 className="mb-8 text-2xl font-extrabold text-navy-900 sm:text-3xl">More projects</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button to="/portfolio" variant="outline"><ArrowLeft size={16} /> Back to portfolio</Button>
            <Button to="/contact" arrow>Start a similar project</Button>
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  )
}
