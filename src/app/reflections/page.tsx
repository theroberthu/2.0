import { Metadata } from 'next'
import Link from 'next/link'
import SchemaMarkup from '@/components/SchemaMarkup'
import ResearchCompanionCard from '@/components/reflections/ResearchCompanionCard'
import { SITE_URL } from '@/lib/constants'
import { REFLECTIONS, REFLECTIONS_DEK, REFLECTIONS_TITLE } from '@/lib/reflections'

const DESCRIPTION =
  'Personal reflections from Robert Hu, alongside the AI Commerce research: what I am learning, what I am unsure about, and the questions I keep asking.'

export const metadata: Metadata = {
  title: REFLECTIONS_TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/reflections' },
  openGraph: {
    title: `${REFLECTIONS_TITLE} | Robert Hu`,
    description: DESCRIPTION,
    url: `${SITE_URL}/reflections`,
    images: [{ url: '/images/og-default.png', width: 1200, height: 630, alt: 'Robert Hu - How Technology Changes Commerce' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@theroberthu',
    creator: '@theroberthu',
    title: `${REFLECTIONS_TITLE} | Robert Hu`,
    description: DESCRIPTION,
    images: ['/images/og-default.png'],
  },
}

const collectionSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: REFLECTIONS_TITLE,
  description: DESCRIPTION,
  url: `${SITE_URL}/reflections`,
  author: { '@type': 'Person', name: 'Robert Hu', url: `${SITE_URL}/about` },
  hasPart: REFLECTIONS.map((r) => ({
    '@type': 'Article',
    headline: r.title,
    url: `${SITE_URL}/reflections/${r.slug}`,
    datePublished: r.published,
  })),
}

export default function ReflectionsPage() {
  return (
    <>
      <SchemaMarkup data={collectionSchema} />

      <section className="relative overflow-hidden bg-brand-dark pt-20 md:pt-28 pb-12 md:pb-16">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #2d7d9a 1px, transparent 0)', backgroundSize: '32px 32px' }}
        />
        <div className="relative max-w-3xl mx-auto px-5 sm:px-8">
          <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-brand-gold mb-5">Personal</p>
          <h1 className="text-4xl md:text-[3.25rem] font-bold text-white leading-tight tracking-tight mb-5">
            {REFLECTIONS_TITLE}
          </h1>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed">{REFLECTIONS_DEK}</p>
        </div>
      </section>

      <section className="pb-16 md:pb-24 bg-brand-dark">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <ul className="space-y-6">
            {REFLECTIONS.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/reflections/${r.slug}`}
                  className="group block bg-white/[0.05] backdrop-blur-md border border-white/[0.08] rounded-xl p-7 md:p-8 hover:border-brand-link/40 transition-colors duration-200"
                >
                  <p className="text-[11px] font-mono uppercase tracking-[0.15em] text-gray-400 mb-3">{r.period}</p>
                  <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight leading-snug mb-3 group-hover:text-brand-link transition-colors duration-200">
                    {r.title}
                  </h2>
                  <p className="text-base text-gray-300 leading-relaxed mb-5">{r.summary}</p>
                  <span className="text-[13px] font-semibold text-brand-link">Read the reflection</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-brand-dark border-t border-white/[0.06]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <p className="text-base text-gray-300 leading-relaxed mb-6">
            These are personal notes, not research findings. The evidence lives here:
          </p>
          <ResearchCompanionCard />
        </div>
      </section>
    </>
  )
}
