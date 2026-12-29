import { useState } from 'react'
import Seo from '../components/Seo'
import { Container, PageHero } from '../components/ui'
import { CTASection, ProjectCard } from '../components/sections'
import { projectCategories, projects } from '../data/projects'

export default function Portfolio() {
  const [active, setActive] = useState('All')
  const list = active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <>
      <Seo title="Portfolio" description="Explore websites, e-commerce stores, apps and marketing campaigns delivered by Webxplore Technologies for clients across industries." />
      <PageHero
        eyebrow="Our work"
        title="Projects that turned ideas into results"
        text="Browse a selection of websites, platforms and campaigns we have delivered. Every case study shares the challenge, solution and outcome."
        crumbs={[{ label: 'Portfolio' }]}
      />
      <section className="py-16 sm:py-24">
        <Container>
          <div role="group" aria-label="Filter projects by category" className="mb-12 flex flex-wrap justify-center gap-2">
            {projectCategories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setActive(c)}
                aria-pressed={active === c}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${active === c ? 'bg-royal-600 text-white shadow-lg shadow-royal-600/30' : 'border border-line bg-white text-navy-900 hover:border-royal-500 hover:text-royal-600'}`}
              >
                {c}
              </button>
            ))}
          </div>
          {list.length ? (
            <div key={active} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {list.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
            </div>
          ) : (
            <p className="rounded-3xl bg-mist p-10 text-center text-slate-soft">No projects in this category yet. Check back soon.</p>
          )}
        </Container>
      </section>
      <CTASection />
    </>
  )
}
