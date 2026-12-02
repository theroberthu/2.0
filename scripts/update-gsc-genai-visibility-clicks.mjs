// Dated update for /blog/google-search-console-generative-ai-visibility after
// Google added clicks and average CTR to Search Console's generative AI
// performance reports (Google Search Central Blog, December 1, 2026).
//
// 1. The article: dated update box above the first paragraph, six minimum
//    edits to statements that said the report has no clicks, and a retitle
//    (title, meta_title, meta_description). Slug and published_at unchanged.
// 2. /blog/google-ucp-analytics-merchant-center-ai-checkout: one clause that
//    said the report has no clicks.
//
// Changes only content, updated_at and (article only) title, meta_title and
// meta_description. The update label uses the run date (America/Chicago).
// Dry run by default; pass --apply to write to Supabase.
import { createClient } from '@supabase/supabase-js'
import { readFileSync, writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const REPO = process.env.TRH_REPO || join(__dirname, '..')
const envVars = {}
readFileSync(join(REPO, '.env.local'), 'utf-8').split('\n').forEach(line => {
  const m = line.match(/^([^#=]+)=(.*)$/)
  if (m) envVars[m[1].trim()] = m[2].trim()
})
const supabase = createClient(envVars.NEXT_PUBLIC_SUPABASE_URL, envVars.SUPABASE_SERVICE_ROLE_KEY)

const APPLY = process.argv.includes('--apply')
const PREVIEW_DIR = process.argv.find(a => a.startsWith('--preview-dir='))?.slice(14)

const now = new Date()
const releaseLabel = now.toLocaleDateString('en-US', { timeZone: 'America/Chicago', month: 'long', day: 'numeric', year: 'numeric' })
const EXT = 'target="_blank" rel="noopener noreferrer"'
const GOOGLE_POST = 'https://developers.google.com/search/blog/2026/12/search-generative-ai-insights'

const OLD_TITLE = 'Google Search Console Now Tracks AI Visibility, but Not AI Traffic'
const NEW_TITLE = 'Google Search Console Now Shows AI Clicks, but Not the Questions Behind Them'
const NEW_META_TITLE = 'Search Console Generative AI Report: Clicks, CTR, No Queries'
const OLD_META_DESC = "Google's new Search Console report shows AI Overviews and AI Mode impressions. What my first 28 days revealed, and what it still cannot answer."
const NEW_META_DESC = "Google's Search Console report now shows clicks and CTR from AI Overviews and AI Mode. What my data shows, and what it still cannot answer."

const CALLOUT = `<div class="callout-box" style="border-left: 3px solid #c5a94e; background: rgba(197, 169, 78, 0.08);"><p class="callout-label">Update (${releaseLabel})</p><p>The headline's central claim no longer holds. On December 1, 2026, Google <a href="${GOOGLE_POST}" ${EXT}>added clicks and average CTR to its generative AI performance reports</a>. In my property, the clicks go back further than that: the daily table shows them from May 20, 2026, two days after my report's data begins. Google's post does not mention history, so I cannot say every property will see the same.</p><p>The 28 days I describe below, about 1.37K impressions ending August 8, now show 16 clicks. For the three months ending November 30, the report shows 137 clicks from 9.48K impressions, an average CTR of 1.4%. My standard Search report shows 672 clicks for the same period. Google says the generative AI data is included in the overall performance report, so those 137 clicks are part of the 672, not extra traffic.</p><p>The new column sharpens the distinction this article draws rather than retiring it. /geo, the page that led my first 28 days, had 647 impressions over those three months and no clicks. A page on <a href="/videos/walmart-wing-drone-delivery-economics">who pays for Walmart's drone deliveries</a> had 723 impressions and 13 clicks, the most of any page.</p><p>Two gaps remain. There are still no queries. Google says it cannot show individual generative AI queries while meeting its privacy standards, and it is gradually rolling out grouped queries with a range for impression share in the Insights report. That card has not appeared for my property yet. And AI Overviews and AI Mode are still combined under different impression rules, so I would not compare this 1.4% with my overall Search CTR of 0.6% as if they measured the same thing.</p><p>I can now see whether anyone clicked. I still cannot see what they asked.</p></div>

`

const POSTS = [
  {
    slug: 'google-search-console-generative-ai-visibility',
    guard: GOOGLE_POST,
    meta: { title: [OLD_TITLE, NEW_TITLE], meta_title: [OLD_TITLE, NEW_META_TITLE], meta_description: [OLD_META_DESC, NEW_META_DESC] },
    edits: [
      {
        name: 'Insert dated update above the first paragraph',
        find: '<p>A new report appeared in my Search Console property.',
        replace: CALLOUT + '<p>A new report appeared in my Search Console property.',
      },
      {
        name: 'E1 What the report actually measures',
        find: "There are no queries. There are no clicks and no click-through rate. Google's announcement mentions \"adding additional metrics over time,\" but I could not find anywhere that Google explains why clicks and queries are absent today, so I am not going to guess at the reason.</p>",
        replace: "There are no queries. When I wrote this in August, there were also no clicks and no click-through rate; Google added both on December 1, 2026. Google's announcement mentioned \"adding additional metrics over time,\" but at the time I could not find anywhere that Google explained why clicks and queries were absent, so I did not guess at the reason.</p>",
      },
      {
        name: 'E2 Screenshot paragraph',
        find: '<p>That screenshot is most of the argument in one frame. One metric card where the standard Performance report gives me four, and four tabs with no Queries among them.</p>',
        replace: '<p>That August screenshot was most of the argument in one frame. One metric card where the standard Performance report gave me four, and four tabs with no Queries among them.</p>',
      },
      {
        name: 'E3 Visibility is not traffic, paragraph 2',
        find: 'It does not tell me anyone clicked, and the report contains no clicks and no click-through rate.',
        replace: 'When I wrote this, it did not tell me whether anyone clicked; Google has since added clicks and click-through rate.',
      },
      {
        name: 'E4 Visibility is not traffic, paragraph 3',
        find: 'what role it played in the answer, or what happened next.',
        replace: 'what role it played in the answer, or, beyond a click count, what happened next.',
      },
      {
        name: 'E5 Export paragraph',
        find: '<p>Export it now, because I do not know whether Google will backfill history for properties that gain access later. The documentation does not say, and an unanswered question about history is a reason to keep your own copy.</p>',
        replace: '<p>Export it now. When I wrote this, I did not know whether Google would backfill history for properties that gained access later, and the documentation did not say. When clicks arrived in December, my report showed them back to May 2026. An unanswered question about history is still a reason to keep your own copy.</p>',
      },
      {
        name: 'E6 Closing question',
        find: '<p>If Google can now tell me where my content appeared but not what question caused it to appear or what happened next, what exactly should I optimize?</p>',
        replace: '<p>If Google can now tell me where my content appeared and whether anyone clicked, but not what question caused it to appear, what exactly should I optimize?</p>',
      },
    ],
    banned: [/There are no clicks and no click-through rate/, /the report contains no clicks/, /Tracks AI Visibility, but Not AI Traffic/],
  },
  {
    slug: 'google-ucp-analytics-merchant-center-ai-checkout',
    guard: 'since December 2026, clicks to your site',
    meta: {},
    edits: [
      {
        name: 'K6 Search Console clause',
        find: 'shows impressions of your pages inside AI Overviews and AI Mode, but no queries and no clicks.',
        replace: 'shows impressions of your pages inside AI Overviews and AI Mode and, since December 2026, clicks to your site, but no individual queries.',
      },
    ],
    banned: [/no queries and no clicks/],
  },
]

const updates = []
for (const p of POSTS) {
  const { data: post, error } = await supabase
    .from('blog_posts')
    .select('id, slug, title, meta_title, meta_description, published_at, updated_at, content')
    .eq('slug', p.slug)
    .single()
  if (error) { console.error(`Read failed for ${p.slug}:`, error); process.exit(1) }
  console.log(`\n== ${p.slug}`)
  if (post.content.includes(p.guard)) { console.log('   Update already present; skipping.'); continue }

  let next = post.content
  for (const e of p.edits) {
    const n = next.split(e.find).length - 1
    if (n !== 1) { console.error(`   Edit "${e.name}": expected 1 match, found ${n}. Aborting.`); process.exit(1) }
    next = next.replace(e.find, e.replace)
    console.log('   ok   ', e.name)
  }
  const fields = { content: next, updated_at: now.toISOString() }
  for (const [field, [before, after]] of Object.entries(p.meta)) {
    if (post[field] !== before) { console.error(`   ${field} did not match the expected value. Aborting.`); process.exit(1) }
    fields[field] = after
    console.log(`   ok    ${field}: "${after}"`)
  }
  const checkText = [next, ...Object.values(p.meta).map(([, a]) => a)].join('\n')
  if (/[–—]/.test(checkText)) { console.error('   Em or en dash found. Aborting.'); process.exit(1) }
  for (const re of p.banned) if (re.test(checkText)) { console.error(`   Outdated claim still present: ${re}. Aborting.`); process.exit(1) }

  console.log('   slug:', post.slug, '(unchanged) | published_at:', post.published_at, '(unchanged)')
  console.log('   updated_at:', post.updated_at, '->', APPLY ? fields.updated_at : '(release time)')
  console.log('   content length:', post.content.length, '->', next.length)
  if (PREVIEW_DIR) { writeFileSync(join(PREVIEW_DIR, `${p.slug}.after.html`), next); console.log('   preview written') }
  updates.push({ id: post.id, slug: p.slug, fields })
}
console.log('\nupdate label:', `Update (${releaseLabel})`)
if (!APPLY) { console.log('Dry run. Pass --apply to write.'); process.exit(0) }

for (const u of updates) {
  const { error } = await supabase.from('blog_posts').update(u.fields).eq('id', u.id)
  if (error) { console.error(`Update failed for ${u.slug}:`, error); process.exit(1) }
  console.log('Updated', u.slug, Object.keys(u.fields).join(', '))
}
