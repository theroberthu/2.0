// Dated editor's notes on four 2026 posts, approved by Robert on 2026-12-29
// ("approve the four editor's notes"), from the senior editor review of the
// 2026 most-read look-back draft:
//   /blog/rufus-sparky-ai-revenue-impact
//   /blog/walmart-sparky-35-percent-higher-aov
//   /blog/amazon-rufus-optimization
//   /blog/walmart-marketplace-200k-sellers
// Fifth note approved 2026-12-29 ("approve the fifth note"):
//   /blog/rufus-alexa-for-shopping-rebrand-marketplace-sellers
// Notes are prepended; article text, URLs and publication dates are unchanged.
// updated_at moves, which updates dateModified and og modifiedTime.
// Dry run by default; pass --apply to write.
import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const envVars = {}
readFileSync(join(__dirname, '..', '.env.local'), 'utf-8').split('\n').forEach(line => {
  const m = line.match(/^([^#=]+)=(.*)$/)
  if (m) envVars[m[1].trim()] = m[2].trim()
})
const supabase = createClient(envVars.NEXT_PUBLIC_SUPABASE_URL, envVars.SUPABASE_SERVICE_ROLE_KEY)
const APPLY = process.argv.includes('--apply')

const MARKER = "Editor's note, December 2026"
const box = body => `<div class="callout-box" style="border-left: 3px solid #c5a94e; background: rgba(197, 169, 78, 0.08);">
<p class="callout-label">${MARKER}</p>
<p>${body}</p>
</div>

`
const MP25 = 'https://www.marketplacepulse.com/articles/walmart-marketplace-experiences-record-growth'
const MPCN = 'https://www.marketplacepulse.com/articles/american-sellers-are-losing-walmart-to-china-too'
const IW = 'https://www.intentwise.com/blog/explained-advertising-on-amazons-rufus'

const NOTES = {
  'rufus-sparky-ai-revenue-impact': box(`This post treated Amazon's $10 billion Rufus figure and Walmart's 35% Sparky order-value figure as settling whether AI shopping assistants raise sales. Neither company has published how those figures isolate the assistant's effect. For how I now read claims like these, see <a href="/blog/target-ask-target-ai-shopping-assistant-purchase-rate">Target Says Ask Target Shoppers Move to Purchase at Twice the Rate</a>.`),
  'walmart-sparky-35-percent-higher-aov': box(`This post called Walmart's 35% figure the first hard revenue proof that AI shopping assistants increase sales. Shoppers who choose to use Sparky may already differ from those who do not, so the gap does not show the assistant caused it. See <a href="/blog/albertsons-ai-planning-task-depth">Albertsons' AI Results Suggest the Real Value Is in Planning, Not Search</a>.`),
  'amazon-rufus-optimization': box(`The 13% figure in the opening was a <a href="${IW}" target="_blank" rel="noopener noreferrer">third-party estimate for October 2024</a>, not a share Amazon published. Amazon renamed Rufus to Alexa for Shopping on May 13, 2026; see <a href="/blog/rufus-alexa-for-shopping-rebrand-marketplace-sellers">Rufus Is Dead. Long Live Alexa for Shopping.</a>`),
  'rufus-alexa-for-shopping-rebrand-marketplace-sellers': box(`This post said Rufus had already driven $10 billion in incremental Amazon sales. Amazon said Rufus was on pace for that figure in annualized sales and has not published how it measured incremental sales. For how I now read claims like these, see <a href="/blog/target-ask-target-ai-shopping-assistant-purchase-rate">Target Says Ask Target Shoppers Move to Purchase at Twice the Rate</a>.`),
  'walmart-marketplace-200k-sellers': box(`The 200,000-seller and 60% figures in this post are <a href="${MP25}" target="_blank" rel="noopener noreferrer">Marketplace Pulse estimates from June 2025</a>, not figures Walmart published, and the milestone predates this post by nine months. Marketplace Pulse's <a href="${MPCN}" target="_blank" rel="noopener noreferrer">reporting on the rising share of China-based sellers</a> cuts against this post's argument that the trend favors U.S. brands.`),
}

const DASH = /[\u2013\u2014]/
const updates = []
for (const [slug, note] of Object.entries(NOTES)) {
  if (DASH.test(note)) { console.error(slug, 'note contains an em or en dash'); process.exit(1) }
  const { data: post, error } = await supabase.from('blog_posts').select('id, content, published_at').eq('slug', slug).single()
  if (error) { console.error(slug, 'read failed:', error); process.exit(1) }
  if (post.content.includes(MARKER)) { console.log(`${slug}: already applied; skipping.`); continue }
  updates.push({ id: post.id, slug, content: note + post.content })
  console.log(`${slug}: note prepended (published ${post.published_at.slice(0, 10)}, unchanged)`)
}
if (!APPLY) { console.log('\nDry run. Pass --apply to write.'); process.exit(0) }
const now = new Date().toISOString()
for (const u of updates) {
  const { error } = await supabase.from('blog_posts').update({ content: u.content, updated_at: now }).eq('id', u.id)
  if (error) { console.error(u.slug, 'update failed:', error); process.exit(1) }
  console.log('Applied: https://theroberthu.com/blog/' + u.slug)
}
