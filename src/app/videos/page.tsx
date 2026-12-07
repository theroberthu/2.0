import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import SchemaMarkup from '@/components/SchemaMarkup'
import ShortsRow from '@/components/ShortsRow'
import { AUTHOR_INFO, SITE_URL } from '@/lib/constants'
import { SHORTS, VIDEOS, VIDEO_TOPICS, youtubeShortUrl } from '@/lib/videos'

const TITLE = 'Videos: Documentaries on How Commerce Changes'
const DESCRIPTION =
  'Short documentaries from Robert Hu on how commerce works, each with a companion page: written context, key takeaways, chapters and primary sources.'

// VIDEOS is newest first, so the first entry dates the collection.
const LATEST = VIDEOS[0]

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'America/Los_Angeles',
  })
}

function listOf(items: string[]): string {
  if (items.length <= 1) return items.join('')
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`
}

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/videos' },
  openGraph: {
    title: `${TITLE} | Robert Hu`,
    description: DESCRIPTION,
    url: `${SITE_URL}/videos`,
    type: 'website',
    images: LATEST ? [{ url: LATEST.thumbnail, width: 1280, height: 720, alt: LATEST.thumbnailAlt }] : undefined,
  },
  twitter: {
    card: 'summary_large_image',
    site: '@theroberthu',
    creator: '@theroberthu',
    title: `${TITLE} | Robert Hu`,
    description: DESCRIPTION,
    images: LATEST ? [LATEST.thumbnail] : undefined,
  },
}

// Collection-level data. Each item is a ListItem pointing at its companion
// page, which carries the full VideoObject; VideoObjects are not repeated
// here because this page is not a watch page for any of them.
const collectionSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: TITLE,
  description: DESCRIPTION,
  url: `${SITE_URL}/videos`,
  inLanguage: 'en',
  ...(LATEST && { dateModified: LATEST.uploadDate }),
  author: { '@type': 'Person', name: AUTHOR_INFO.name, url: AUTHOR_INFO.url },
  mainEntity: {
    '@type': 'ItemList',
    name: 'Documentaries by Robert Hu',
    numberOfItems: VIDEOS.length,
    itemListElement: VIDEOS.map((v, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}/videos/${v.slug}`,
      name: v.h1,
      description: v.metaDescription,
      image: `${SITE_URL}${v.thumbnail}`,
    })),
  },
}

const shortsSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Shorts by Robert Hu',
  numberOfItems: SHORTS.length,
  itemListElement: SHORTS.map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    url: youtubeShortUrl(s.youtubeId),
    name: s.title,
    image: `${SITE_URL}${s.thumbnail}`,
  })),
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Videos', item: `${SITE_URL}/videos` },
  ],
}

export default function VideosIndexPage() {
  const topics = VIDEO_TOPICS.map((topic) => ({
    topic,
    videos: VIDEOS.filter((v) => v.topic === topic),
  })).filter((t) => t.videos.length > 0)

  return (
    <>
      <SchemaMarkup data={collectionSchema} />
      {SHORTS.length > 0 && <SchemaMarkup data={shortsSchema} />}
      <SchemaMarkup data={breadcrumbSchema} />

      <section className="relative overflow-hidden bg-brand-dark pt-16 md:pt-24 pb-10 md:pb-12">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #2d7d9a 1px, transparent 0)', backgroundSize: '32px 32px' }}
        />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold mb-3 block">Videos</span>
            <h1 className="text-2xl md:text-[2.5rem] font-bold text-white leading-tight tracking-tight mb-4">
              Documentaries on how commerce changes
            </h1>
            <p className="text-base md:text-lg text-gray-300 leading-relaxed max-w-2xl">
              Short documentaries on how commerce actually works, from the decisions behind a retail turnaround to the
              handoffs behind an overnight delivery. Each one has a companion page with written context, key takeaways,
              chapters and the primary sources behind it, so the argument holds up even if you never press play.
            </p>
          </div>

          {/* In short: derived from the video data so it never goes stale */}
          {LATEST && (
            <div className="mt-8 md:mt-10 bg-white/[0.04] border border-white/[0.08] rounded-xl p-5 md:p-6">
              <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-brand-gold mb-3">In short</p>
              <p className="text-[15px] text-gray-300 leading-relaxed mb-4 max-w-3xl">
                {VIDEOS.length} documentaries by Robert Hu, the most recent published on{' '}
                <time dateTime={LATEST.uploadDate}>{formatDate(LATEST.uploadDate)}</time>, plus {SHORTS.length} one-minute
                Shorts. Topics covered:
              </p>
              <ul className="md:columns-2 md:gap-x-10">
                {topics.map(({ topic, videos }) => (
                  <li key={topic} className="text-[14px] text-gray-400 leading-relaxed mb-2 break-inside-avoid">
                    <span className="font-semibold text-gray-200">{topic}:</span>{' '}
                    {listOf(videos.map((v) => v.subject))}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="pb-14 md:pb-16 bg-brand-dark" aria-label="Documentaries">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* Phones: one row of cards that swipes sideways, with the next card peeking in. sm and up: the grid. */}
          <p className="sm:hidden text-[13px] font-mono text-gray-500 mb-3">
            Swipe to browse all {VIDEOS.length} documentaries
          </p>
          <ul className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-5 -mx-5 px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0 sm:pb-0 sm:scroll-px-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-5 lg:gap-6 sm:overflow-visible">
            {VIDEOS.map((v) => (
              <li key={v.slug} className="snap-start shrink-0 w-[85%] sm:w-auto">
                <Link
                  href={`/videos/${v.slug}`}
                  className="group block h-full bg-white/[0.05] border border-white/[0.08] rounded-xl overflow-hidden hover:border-brand-accent/40 transition-colors duration-200"
                >
                  <div className="relative aspect-video">
                    <Image
                      src={v.thumbnail}
                      alt={v.thumbnailAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 380px"
                    />
                    <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                      <span className="w-12 h-12 rounded-full bg-brand-gold/90 group-hover:bg-brand-gold flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110">
                        <svg className="w-5 h-5 text-white translate-x-0.5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                    </span>
                    <span className="absolute bottom-2.5 right-2.5 bg-black/80 text-white text-[11px] font-mono px-1.5 py-0.5 rounded">
                      {v.durationLabel}
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2.5">
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.15em] text-brand-accent bg-brand-accent/[0.1] px-2.5 py-1 rounded-full">
                        {v.topic}
                      </span>
                      <time dateTime={v.uploadDate} className="text-[12px] font-mono text-gray-500">
                        {formatDate(v.uploadDate)}
                      </time>
                    </div>
                    <h2 className="text-[17px] font-bold text-white leading-snug mb-2 group-hover:text-brand-accent transition-colors duration-200">
                      {v.h1}
                    </h2>
                    <p className="text-[14px] text-gray-400 leading-relaxed line-clamp-3">{v.dek}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {SHORTS.length > 0 && (
        <section className="pb-20 md:pb-28 bg-brand-dark" aria-labelledby="shorts-heading">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-brand-gold mb-2 block">
              Shorts
            </span>
            <h2 id="shorts-heading" className="text-xl md:text-2xl font-bold text-white tracking-tight mb-2">
              One-minute clips
            </h2>
            <p className="text-[15px] text-gray-400 leading-relaxed max-w-2xl mb-6">
              Short takes from the channel. They open on YouTube.
            </p>
            <ShortsRow shorts={SHORTS} location="videos_index" initialCount={10} />
          </div>
        </section>
      )}
    </>
  )
}
