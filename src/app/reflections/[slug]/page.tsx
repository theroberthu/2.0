import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import SchemaMarkup from '@/components/SchemaMarkup'
import ResearchCompanionCard from '@/components/reflections/ResearchCompanionCard'
import { AUTHOR_INFO, SITE_URL } from '@/lib/constants'
import { REFLECTIONS, REFLECTIONS_TITLE } from '@/lib/reflections'

type Props = { params: { slug: string } }

export const dynamicParams = false

export function generateStaticParams() {
  return REFLECTIONS.map((r) => ({ slug: r.slug }))
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

export function generateMetadata({ params }: Props): Metadata {
  const r = REFLECTIONS.find((x) => x.slug === params.slug)
  if (!r) return {}
  const path = `/reflections/${r.slug}`
  return {
    title: r.title,
    description: r.description,
    alternates: { canonical: path },
    openGraph: {
      title: `${r.title} | Robert Hu`,
      description: r.description,
      url: `${SITE_URL}${path}`,
      type: 'article',
      images: [{ url: '/images/og-default.png', width: 1200, height: 630, alt: 'Robert Hu - How Technology Changes Commerce' }],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@theroberthu',
      creator: '@theroberthu',
      title: `${r.title} | Robert Hu`,
      description: r.description,
      images: ['/images/og-default.png'],
    },
  }
}

export default function ReflectionPage({ params }: Props) {
  const r = REFLECTIONS.find((x) => x.slug === params.slug)
  if (!r) notFound()

  const url = `${SITE_URL}/reflections/${r.slug}`
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: r.title,
    description: r.description,
    datePublished: r.published,
    dateModified: r.updated,
    url,
    image: `${SITE_URL}/images/og-default.png`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: { '@type': 'Person', ...AUTHOR_INFO },
    publisher: { '@type': 'Organization', name: 'Robert Hu', url: SITE_URL },
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: REFLECTIONS_TITLE, item: `${SITE_URL}/reflections` },
      { '@type': 'ListItem', position: 3, name: r.title, item: url },
    ],
  }

  return (
    <>
      <SchemaMarkup data={articleSchema} />
      <SchemaMarkup data={breadcrumbSchema} />

      <article className="bg-brand-dark">
        <header className="relative overflow-hidden pt-20 md:pt-28 pb-10 md:pb-12">
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #2d7d9a 1px, transparent 0)', backgroundSize: '32px 32px' }}
          />
          <div className="relative max-w-3xl mx-auto px-5 sm:px-8">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-mono uppercase tracking-[0.15em] mb-5">
              <Link
                href="/reflections"
                className="font-semibold tracking-[0.2em] text-brand-gold hover:text-white transition-colors duration-200"
              >
                {REFLECTIONS_TITLE}
              </Link>
              <span className="text-gray-400">{r.period}</span>
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-[3rem] font-bold text-white leading-tight sm:leading-tight md:leading-tight tracking-tight text-balance mb-6">
              {r.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-gray-400">
              <span>Robert Hu</span>
              <span>
                Published <time dateTime={r.published}>{formatDate(r.published)}</time>
              </span>
              <span>{r.readingMinutes} min read</span>
            </div>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 sm:px-8 pb-16 md:pb-24">
          <div className="space-y-6 text-[17px] md:text-lg text-gray-300 leading-[1.8]">
            {r.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </div>
      </article>

      <section className="py-14 md:py-20 bg-brand-dark border-t border-white/[0.06]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <ResearchCompanionCard />
        </div>
      </section>
    </>
  )
}
