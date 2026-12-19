// Release 2.42: removes client and "brands he works with" wording from ten legacy
// articles, plus the unsupported results claimed in the same sentences.
// Changes content and updated_at only. Dry run by default; --apply writes.
import { createRequire } from 'module'
import { readFileSync, writeFileSync } from 'fs'
import { join } from 'path'
const REPO = process.env.TRH_REPO || process.cwd()
const { createClient } = createRequire(join(REPO, 'package.json'))('@supabase/supabase-js')
const env = {}
readFileSync(join(REPO, '.env.local'), 'utf-8').split('\n').forEach(l => { const m = l.match(/^([^#=]+)=(.*)$/); if (m) env[m[1].trim()] = m[2].trim() })
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY)
const APPLY = process.argv.includes('--apply')
const BACKUP = process.argv.find(a => a.startsWith('--backup='))?.slice(9)

const EDITS = {
  'chatgpt-shopping-pullback-sellers': [
    `Robert Hu has been tracking this pattern across clients: when a buyer researches a product in ChatGPT and then converts on Amazon, the listing that wins is the one optimized for how AI engines read product content, not just how humans read it. Your title structure, your key attributes, your bullet construction. These are now answering questions in AI conversations before anyone clicks through to your listing.`,
    `That gives your product information two jobs: helping software understand what the product is, and helping a person decide whether to buy it. Your title structure, your key attributes, your bullet construction. Amazon's and Walmart's own shopping assistants draw on them too, so they can matter before anyone opens your listing.`,
  ],
  'amazon-rufus-ai-shopping-sellers': [
    `Robert Hu has been tracking this shift across the brands he works with. The pattern is consistent: sellers who have optimized their content for AI readability are seeing stronger conversion rates and better organic visibility. Sellers who have not are watching their numbers flatten or decline and blaming the algorithm.`,
    `That projection does not prove that AI-readable content lifts sales for any one listing. The practical case is simpler. If your listing leaves out who the product is for or when to use it, an assistant has less to work with when a shopper asks.`,
  ],
  'shopify-agentic-merit-based-shopping': [
    `This is what Robert Hu has been seeing across the brands he works with. Sellers who have invested in <a href="/blog/amazon-rufus-optimization">optimizing their listings for AI readability</a> are outperforming competitors with larger ad budgets. The pattern is consistent: content clarity beats spend in AI-driven discovery.`,
    `That makes <a href="/blog/amazon-rufus-optimization">optimizing your listings for AI readability</a> worth the effort for a small seller. It does not mean clear content always beats a larger ad budget. It means an assistant has something specific to recommend.`,
  ],
  'walmart-negative-feedback-rate': [
    `This is the cycle Robert Hu keeps seeing across the brands he works with. <strong>`,
    `Put together, the cycle looks like this. <strong>`,
  ],
  'amazon-rufus-account-memory': [
    `Robert Hu has seen this pattern consistently across the brands he works with: listings that describe the problem they solve outperform listings that only describe what they contain.`,
    `A listing that describes the problem it solves gives Rufus more to match than one that only describes what the product contains.`,
  ],
  'amazon-buy-for-me-scraping-dtc': [
    `Here's how Robert Hu thinks about it for the brands he works with:`,
    `Here's how I think about it:`,
  ],
  'walmart-search-analytics-sparky-optimization': [
    `Here's the process Robert Hu uses with the brands he works with:`,
    `Here's a process you can follow:`,
  ],
  'amazon-walmart-divergent-strategies-2026': [
    `Robert Hu has been telling the brands he works with that the two platforms now require two different operational models, not just two different ad accounts.`,
    `My view is that the two platforms now require two different operational models, not just two different ad accounts.`,
  ],
  'amazon-price-fixing-lawsuit-dual-channel-sellers': [
    `Robert Hu has been telling the brands he works with to model what Walmart and DTC pricing would look like if Amazon parity pressure eased by 20 to 30 percent.`,
    `One useful exercise is to model what Walmart and DTC pricing would look like if Amazon parity pressure eased by 20 to 30 percent.`,
  ],
  'adobe-ai-traffic-393-percent-retail': [
    `Robert Hu has been telling the brands he works with that listing optimization is not a project, it is a discipline. Adobe's data is the strongest quantitative case for that view we've seen.`,
    `I see listing optimization as a discipline, not a project. Adobe's data is the strongest quantitative case for that view I've seen.`,
  ],
}

const slugs = Object.keys(EDITS)
const { data, error } = await supabase.from('blog_posts').select('slug, content, updated_at').in('slug', slugs)
if (error) { console.error(error); process.exit(1) }
const hrefs = s => (s.match(/href="[^"]+"/g) || []).sort().join()
const bad = /brands he works with|across clients|\bmy clients\b|\bour clients\b/i
const next = {}
for (const slug of slugs) {
  const row = data.find(r => r.slug === slug)
  const [from, to] = EDITS[slug]
  const fail = !row ? 'missing' : row.content.split(from).length !== 2 ? 'passage not found exactly once' : /[\u2013\u2014]/.test(to) ? 'dash' : null
  if (fail) { console.error('ABORT, nothing written:', slug, fail); process.exit(1) }
  const content = row.content.split(from).join(to)
  if (hrefs(content) !== hrefs(row.content) || bad.test(content)) { console.error('ABORT, nothing written:', slug, 'links changed or wording remains'); process.exit(1) }
  next[slug] = { content, was: row.updated_at }
  console.log('ok', slug, `${from.length} -> ${to.length} chars`)
}
if (!APPLY) { console.log('Dry run. Pass --apply to write.'); process.exit(0) }
if (!BACKUP) { console.error('Pass --backup=<path> with --apply.'); process.exit(1) }
writeFileSync(BACKUP, JSON.stringify(data, null, 1), { flag: 'wx' })
let failed = 0
for (const slug of slugs) {
  // Matches updated_at so a change made since the read is never overwritten.
  const { data: w, error: e } = await supabase.from('blog_posts').update({ content: next[slug].content, updated_at: new Date().toISOString() }).eq('slug', slug).eq('updated_at', next[slug].was).select('slug')
  if (e || w.length !== 1) { failed++; console.error('FAILED', slug, e || 'row changed since read') } else console.log('updated', slug)
}
process.exit(failed ? 1 : 0)
