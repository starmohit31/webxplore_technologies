import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Clock, Facebook, Link2, Linkedin, Twitter } from 'lucide-react'
import Seo from '../components/Seo'
import { Badge, Button, Container, Cover, PageHero } from '../components/ui'
import { BlogCard, CTASection } from '../components/sections'
import { authors, formatDate, getPostBySlug, posts } from '../data/blog'
import NotFound from './NotFound'

export default function BlogPost() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)
  const [copied, setCopied] = useState(false)
  if (!post) return <NotFound />

  const author = authors[post.author]
  const url = typeof window !== 'undefined' ? window.location.href : ''
  const enc = encodeURIComponent
  const related = [
    ...posts.filter((p) => p.slug !== post.slug && p.category === post.category),
    ...posts.filter((p) => p.slug !== post.slug && p.category !== post.category),
  ].slice(0, 3)

  const shares = [
    { label: 'Share on LinkedIn', icon: Linkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { label: 'Share on X', icon: Twitter, href: `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(post.title)}` },
    { label: 'Share on Facebook', icon: Facebook, href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}` },
  ]

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <Seo title={post.title} description={post.excerpt} />
      <PageHero title={post.title} crumbs={[{ label: 'Blog', to: '/blog' }, { label: post.category }]}>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/70">
          <Badge className="!bg-white/10 !text-mint-400">{post.category}</Badge>
          <span><span className="font-semibold text-white">{author.name}</span> · {author.role}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span className="inline-flex items-center gap-1"><Clock size={14} /> {post.readTime} min read</span>
        </div>
      </PageHero>

      <Container className="py-14 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <Cover palette={post.palette} icon={post.icon} label={post.title} className="-mt-24 mb-12 aspect-[16/9] rounded-3xl shadow-lift sm:-mt-32" />
          <article className="space-y-5 text-lg leading-relaxed text-slate-soft">
            <p className="text-xl font-medium text-navy-900">{post.excerpt}</p>
            {post.content.map((b, i) => {
              if (b.type === 'h') return <h2 key={i} className="pt-4 text-2xl font-extrabold text-navy-900 sm:text-3xl">{b.text}</h2>
              if (b.type === 'ul') {
                return (
                  <ul key={i} className="space-y-3">
                    {b.items.map((it) => (
                      <li key={it} className="flex gap-3"><Check size={20} className="mt-1 shrink-0 text-mint-500" strokeWidth={3} />{it}</li>
                    ))}
                  </ul>
                )
              }
              return <p key={i}>{b.text}</p>
            })}
          </article>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-mist p-5">
            <p className="font-bold text-navy-900">Share this article</p>
            <ul className="flex items-center gap-2">
              {shares.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-white text-navy-900 transition-all hover:-translate-y-0.5 hover:border-royal-500 hover:text-royal-600">
                    <s.icon size={18} />
                  </a>
                </li>
              ))}
              <li>
                <button type="button" onClick={copy} aria-label="Copy link" className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-white text-navy-900 transition-all hover:-translate-y-0.5 hover:border-royal-500 hover:text-royal-600">
                  {copied ? <Check size={18} className="text-mint-500" /> : <Link2 size={18} />}
                </button>
              </li>
            </ul>
          </div>

          <div className="mt-8 flex items-center gap-4 rounded-2xl border border-line p-5">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-royal-600 font-heading text-lg font-extrabold text-white">{author.name.split(' ').map((w) => w[0]).join('')}</span>
            <div><p className="font-bold text-navy-900">{author.name}</p><p className="text-sm text-slate-soft">{author.role} at Webxplore Technologies</p></div>
          </div>
          <div className="mt-8"><Button to="/blog" variant="outline"><ArrowLeft size={16} /> All articles</Button></div>
        </div>
      </Container>

      <section className="bg-mist py-16 sm:py-24">
        <Container>
          <h2 className="mb-8 text-2xl font-extrabold text-navy-900 sm:text-3xl">Related articles</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((p, i) => <BlogCard key={p.slug} post={p} index={i} />)}
          </div>
          <p className="mt-8 text-center"><Link to="/blog" className="font-bold text-royal-600 hover:underline">Browse the full blog</Link></p>
        </Container>
      </section>
      <div className="pt-20 sm:pt-28"><CTASection /></div>
    </>
  )
}
