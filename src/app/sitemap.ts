import { MetadataRoute } from 'next'
import { supabase } from '@/lib/supabase'
import { SHORTS, VIDEOS } from '@/lib/videos'
import { REFLECTIONS } from '@/lib/reflections'

const SITE_URL = process.env.SITE_URL || 'https://theroberthu.com'

// NOTE: The /services index has been retired: the route is deleted and
// redirected to / (see next.config.mjs). The /services/* sub-pages stay live
// but noindex and out of the sitemap, preserved per the Archive and Evolve
// transition pending a rebuild as research hubs. The /geo-audit page was
// retired entirely and redirects to /geo.

// Last-reviewed dates for stable pages - update when content changes
const STATIC_LAST_MODIFIED = {
  home: new Date('2026-12-22'),
  about: new Date('2025-12-01'),
  blog: new Date('2026-03-18'),
  geo: new Date('2026-12-02'),
  geoAlexaForShopping: new Date('2026-11-15'),
  geoWalmartSparky: new Date('2026-12-21'),
  // Move with MODIFIED in src/app/aeo/page.tsx.
  aeo: new Date('2026-11-24'),
  // Living research page: bump this whenever LAST_UPDATED in
  // src/lib/ai-commerce-2027.ts changes.
  aiCommerce2027: new Date('2026-12-23'),
}

function latestVideoDate(): Date {
  const dates = [...VIDEOS, ...SHORTS].map((v) => new Date(v.uploadDate).getTime())
  return new Date(Math.max(...dates))
}

function latestReflectionDate(): Date {
  return new Date(Math.max(...REFLECTIONS.map((r) => new Date(r.updated).getTime())))
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static pages
  const staticPages = [
    { url: SITE_URL, lastModified: STATIC_LAST_MODIFIED.home, changeFrequency: 'weekly' as const, priority: 1 },
    { url: `${SITE_URL}/about`, lastModified: STATIC_LAST_MODIFIED.about, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${SITE_URL}/blog`, lastModified: STATIC_LAST_MODIFIED.blog, changeFrequency: 'weekly' as const, priority: 0.7 },
    { url: `${SITE_URL}/geo`, lastModified: STATIC_LAST_MODIFIED.geo, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${SITE_URL}/geo/alexa-for-shopping`, lastModified: STATIC_LAST_MODIFIED.geoAlexaForShopping, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${SITE_URL}/geo/walmart-sparky`, lastModified: STATIC_LAST_MODIFIED.geoWalmartSparky, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${SITE_URL}/aeo`, lastModified: STATIC_LAST_MODIFIED.aeo, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${SITE_URL}/ai-commerce-2027`, lastModified: STATIC_LAST_MODIFIED.aiCommerce2027, changeFrequency: 'monthly' as const, priority: 0.9 },
    // The index changes whenever a video or Short is added, so it takes the
    // newest upload date. Each companion page is dated by its own video.
    { url: `${SITE_URL}/videos`, lastModified: latestVideoDate(), changeFrequency: 'weekly' as const, priority: 0.7 },
    ...VIDEOS.map((v) => ({ url: `${SITE_URL}/videos/${v.slug}`, lastModified: new Date(v.uploadDate), changeFrequency: 'monthly' as const, priority: 0.7 })),
    { url: `${SITE_URL}/reflections`, lastModified: latestReflectionDate(), changeFrequency: 'monthly' as const, priority: 0.6 },
    ...REFLECTIONS.map((r) => ({ url: `${SITE_URL}/reflections/${r.slug}`, lastModified: new Date(r.updated), changeFrequency: 'yearly' as const, priority: 0.6 })),
  ]

  // Dynamic blog pages (still from Supabase)
  let blogPages: MetadataRoute.Sitemap = []
  try {
    const { data: posts } = await supabase.from('blog_posts').select('slug, published_at, updated_at').eq('status', 'published')
    blogPages = (posts || []).map((p: { slug: string; published_at: string; updated_at?: string }) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: new Date(p.updated_at || p.published_at),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }))
  } catch {
    // If Supabase is unavailable, skip blog pages in sitemap
  }

  return [...staticPages, ...blogPages]
}
