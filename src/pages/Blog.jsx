import { useMemo, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Clock, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { Badge, Container, Cover, PageHero, Reveal } from '../components/ui'
import { BlogCard, CTASection } from '../components/sections'
import { authors, blogCategories, formatDate, posts } from '../data/blog'

const PAGE_SIZE = 6

export default function Blog() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  const featured = posts.find((p) => p.featured) || posts[0]
  const filtering = category !== 'All' || query.trim() !== ''

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return posts.filter((p) => {
      if (!filtering && p.slug === featured.slug) return false
      const matchCat = category === 'All' || p.category === category
      const matchQ = !q || `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(q)
      return matchCat && matchQ
    })
  }, [category, query, filtering, featured.slug])

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)

  const go = (n) => {
    setPage(n)
    document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Seo title="Blog" description="Practical articles on web development, design, SEO and digital marketing from the Webxplore Technologies team." />
      <PageHero
        eyebrow="Insights"
        title="Ideas and advice for growing online"
        text="Practical guides on websites, design, SEO and marketing, written by the people who build them every day."
        crumbs={[{ label: 'Blog' }]}
      />

      {!filtering && (
        <section className="pt-16 sm:pt-20">
          <Container>
            <Reveal>
              <article className="group grid overflow-hidden rounded-[2rem] border border-line bg-white shadow-soft transition-shadow hover:shadow-lift lg:grid-cols-2">
                <Link to={`/blog/${featured.slug}`} aria-label={featured.title} className="block overflow-hidden">
                  <Cover palette={featured.palette} icon={featured.icon} className="h-full min-h-[240px] w-full transition-transform duration-500 group-hover:scale-105" />
                </Link>
                <div className="p-7 sm:p-10">
                  <div className="flex flex-wrap items-center gap-3 text-sm text-slate-soft">
                    <Badge className="!bg-mint-100 !text-navy-900">Featured</Badge>
                    <Badge>{featured.category}</Badge>
                    <span className="inline-flex items-center gap-1"><Clock size={14} /> {featured.readTime} min read</span>
                  </div>
                  <h2 className="mt-4 text-2xl font-extrabold leading-tight text-navy-900 sm:text-3xl">
                    <Link to={`/blog/${featured.slug}`} className="hover:text-royal-600">{featured.title}</Link>
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-slate-soft">{featured.excerpt}</p>
                  <p className="mt-5 text-sm font-semibold text-slate-soft">{authors[featured.author].name} · {formatDate(featured.date)}</p>
                  <Link to={`/blog/${featured.slug}`} className="mt-6 inline-flex items-center gap-2 font-bold text-royal-600">
                    Read article <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </Reveal>
          </Container>
        </section>
      )}

      <section id="articles" className="scroll-mt-24 py-16 sm:py-20">
        <Container>
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label="Filter articles by category" className="flex flex-wrap gap-2">
              {blogCategories.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={category === c}
                  onClick={() => { setCategory(c); setPage(1) }}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${category === c ? 'bg-royal-600 text-white shadow-lg shadow-royal-600/30' : 'border border-line bg-white text-navy-900 hover:border-royal-500 hover:text-royal-600'}`}
                >
                  {c}
                </button>
              ))}
            </div>
            <form role="search" onSubmit={(e) => e.preventDefault()} className="relative w-full lg:w-80">
              <label htmlFor="blog-search" className="sr-only">Search articles</label>
              <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-soft" aria-hidden="true" />
              <input
                id="blog-search"
                type="search"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setPage(1) }}
                placeholder="Search articles…"
                className="w-full rounded-xl border border-line bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-royal-500 focus:ring-4 focus:ring-royal-100"
              />
            </form>
          </div>

          {visible.length ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((p, i) => <BlogCard key={p.slug} post={p} index={i} />)}
            </div>
          ) : (
            <div className="rounded-3xl bg-mist p-12 text-center" role="status">
              <p className="text-lg font-semibold text-navy-900">No articles match your search.</p>
              <button type="button" onClick={() => { setQuery(''); setCategory('All') }} className="mt-3 font-bold text-royal-600 hover:underline">Clear filters</button>
            </div>
          )}

          {pages > 1 && (
            <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-2">
              <button type="button" onClick={() => go(current - 1)} disabled={current === 1} aria-label="Previous page" className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-white text-navy-900 transition hover:border-royal-500 disabled:cursor-not-allowed disabled:opacity-40">
                <ChevronLeft size={18} />
              </button>
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button key={n} type="button" onClick={() => go(n)} aria-label={`Page ${n}`} aria-current={n === current ? 'page' : undefined} className={`h-11 w-11 rounded-xl text-sm font-bold transition ${n === current ? 'bg-royal-600 text-white shadow-lg shadow-royal-600/30' : 'border border-line bg-white text-navy-900 hover:border-royal-500'}`}>
                  {n}
                </button>
              ))}
              <button type="button" onClick={() => go(current + 1)} disabled={current === pages} aria-label="Next page" className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-white text-navy-900 transition hover:border-royal-500 disabled:cursor-not-allowed disabled:opacity-40">
                <ChevronRight size={18} />
              </button>
            </nav>
          )}
        </Container>
      </section>
      <CTASection title="Want advice tailored to your business?" text="Book a free consultation and our team will review your goals and suggest the best next steps." />
    </>
  )
}
