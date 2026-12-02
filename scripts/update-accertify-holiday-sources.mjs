// Dated update for /blog/accertify-black-friday-agentic-checkout-scale after
// Black Friday through Cyber Monday 2026 data from Shopify (SEC Exhibit 99.1,
// December 1), Adobe (December 1) and The New York Times (December 1, Stripe
// Link figure).
//
// 1. A dated update box after "Three measures that are easy to confuse",
//    before "What operators should test now".
// 2. One body edit: the Muse approval sentence is dated to Stripe's
//    September 8, 2026 announcement (senior-editor wording).
//
// Changes only content and updated_at. H1, slug, meta fields and
// published_at unchanged. The update label uses the run date
// (America/Chicago). Dry run by default; pass --apply to write to Supabase.
import { createRequire } from 'module'
import { readFileSync, writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const REPO = process.env.TRH_REPO || join(__dirname, '..')
const require = createRequire(join(REPO, 'package.json'))
const { createClient } = require('@supabase/supabase-js')
const envVars = {}
readFileSync(join(REPO, '.env.local'), 'utf-8').split('\n').forEach(line => {
  const m = line.match(/^([^#=]+)=(.*)$/)
  if (m) envVars[m[1].trim()] = m[2].trim()
})
const supabase = createClient(envVars.NEXT_PUBLIC_SUPABASE_URL, envVars.SUPABASE_SERVICE_ROLE_KEY)

const APPLY = process.argv.includes('--apply')
const PREVIEW_DIR = process.argv.find(a => a.startsWith('--preview-dir='))?.slice(14)
const SLUG = 'accertify-black-friday-agentic-checkout-scale'

const now = new Date()
const releaseLabel = now.toLocaleDateString('en-US', { timeZone: 'America/Chicago', month: 'long', day: 'numeric', year: 'numeric' })
const EXT = 'target="_blank" rel="noopener noreferrer"'
const SHOPIFY = 'https://www.sec.gov/Archives/edgar/data/1594805/000159480526000075/a2026bfcmpressrelease.htm'
const ADOBE = 'https://news.adobe.com/news/2026/12/us-cyber-monday-hits-record'
const NYT = 'https://www.nytimes.com/2026/12/01/technology/ai-agents-black-friday.html'
const STRIPE_MUSE = 'https://stripe.com/newsroom/news/stripe-helps-meta-muse-shop-with-link'

const CALLOUT = `<div class="callout-box" style="border-left: 3px solid #c5a94e; background: rgba(197, 169, 78, 0.08);"><p class="callout-label">Update (${releaseLabel})</p><p>Black Friday through Cyber Monday produced more AI figures. They answer different questions: who surfaced the product, who chose it, and who placed the order.</p><p><a href="${SHOPIFY}" ${EXT}>Shopify reported</a> that across its merchants over the weekend, "orders from AI channels were up 6.6x from 2025" and "new buyer orders from AI channels occurred at nearly 2x the rate of other online channels." That sorts orders by the channel they came through. Shopify does not define AI channels or give an order count or a share of all orders, and its release says prior-year results are not directly comparable. It does not say agents placed those orders.</p><p><a href="${ADOBE}" ${EXT}>Adobe reported</a> that on Cyber Monday, traffic to U.S. retail sites from AI sources "converted 72% better" than non-AI traffic. That is a relative difference, not 72 percentage points. It compares how often visits from each group ended in a purchase. It does not show who chose the product, who completed the order, or that the AI caused the sale.</p><p><a href="${NYT}" ${EXT}>The New York Times reported</a> that agents placed about $20 million in consumer orders using Stripe's Link wallet from Black Friday through Cyber Monday. That is a dollar total for one wallet, not an order count or a market share. Accertify provides a different measure: a bound on the share of purchases it classified as agent-facilitated for one client group on Black Friday.</p></div>

`

const EDITS = [
  {
    name: 'Insert dated update before "What operators should test now"',
    find: '<h2>What operators should test now</h2>',
    replace: CALLOUT + '<h2>What operators should test now</h2>',
  },
  {
    name: 'Date the Muse approval claim',
    find: `<a href="${STRIPE_MUSE}" ${EXT}>Stripe has said</a> that Muse users approve the total for every purchase made with Link, Stripe's payment service.`,
    replace: `<a href="${STRIPE_MUSE}" ${EXT}>When Stripe announced the Muse integration on September 8</a>, it said shoppers were asked to approve each Link purchase total in chat.`,
  },
]
const GUARD = NYT
const BANNED = [/Muse users approve the total for every purchase/]

const { data: post, error } = await supabase
  .from('blog_posts')
  .select('id, slug, title, meta_title, meta_description, published_at, updated_at, content')
  .eq('slug', SLUG)
  .single()
if (error) { console.error('Read failed:', error); process.exit(1) }
console.log(`== ${SLUG}`)
if (post.content.includes(GUARD)) { console.log('   Update already present; skipping.'); process.exit(0) }

let next = post.content
for (const e of EDITS) {
  const n = next.split(e.find).length - 1
  if (n !== 1) { console.error(`   Edit "${e.name}": expected 1 match, found ${n}. Aborting.`); process.exit(1) }
  next = next.replace(e.find, e.replace)
  console.log('   ok   ', e.name)
}
// The box must follow the "Three measures" section.
if (next.indexOf('<h2>Three measures that are easy to confuse</h2>') > next.indexOf('callout-box')) { console.error('   Placement check failed. Aborting.'); process.exit(1) }
if (/[–—]/.test(next)) { console.error('   Em or en dash found. Aborting.'); process.exit(1) }
for (const re of BANNED) if (re.test(next)) { console.error(`   Outdated claim still present: ${re}. Aborting.`); process.exit(1) }

console.log('   title:', post.title, '(unchanged)')
console.log('   slug:', post.slug, '(unchanged) | published_at:', post.published_at, '(unchanged)')
console.log('   updated_at:', post.updated_at, '->', APPLY ? now.toISOString() : '(release time)')
console.log('   content length:', post.content.length, '->', next.length)
if (PREVIEW_DIR) { writeFileSync(join(PREVIEW_DIR, `${SLUG}.after.html`), next); console.log('   preview written') }
console.log('update label:', `Update (${releaseLabel})`)
if (!APPLY) { console.log('Dry run. Pass --apply to write.'); process.exit(0) }

const { error: upErr } = await supabase.from('blog_posts').update({ content: next, updated_at: now.toISOString() }).eq('id', post.id)
if (upErr) { console.error('Update failed:', upErr); process.exit(1) }
console.log('Updated', SLUG, 'content, updated_at')
