// Dated update and correction for two legacy posts, approved by Robert on
// 2026-12-11 ("apply both now"):
//   /blog/amazon-joins-universal-commerce-protocol  (update, December 2026)
//   /blog/walmart-sparky-sponsored-prompts-ads      (correction and update)
// Drafted from docs/legacy-content-triage-2026-10.md items for these posts.
// Board calls left open: the RecoScope CTA, cutting the Sparky budget and
// mechanics sections, and the AI Commerce 2027 Shift 06 Walmart wording.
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

const WC_URL = 'https://www.walmartconnect.com/resources/articles/2025/the-next-generation-of-ai-powered-retail-media'
const AMZ_URL = 'https://advertising.amazon.com/resources/whats-new/unboxed-2025-sponsored-products-and-sponsored-brands-prompts'

const UCP_BOX = `<div class="callout-box" style="border-left: 3px solid #c5a94e; background: rgba(197, 169, 78, 0.08);">
<p class="callout-label">Update, December 2026</p>
<p>Amazon's seat on the UCP Tech Council did not open its store to outside agents. On September 20, Amazon blocked Meta's Muse shopping agent, saying it "does not identify itself." Two months later, <a href="/blog/walmart-agent-gateway-agent-profiles">Walmart let the same agent shop</a> under limits the customer sets in a Walmart account. Joining the body that writes the standard and admitting agents to your own store turned out to be separate decisions. This post's claim that the walled garden debate was over has not held; the current view is in <a href="/ai-commerce-2027#trust-operating-layer">AI Commerce 2027</a>.</p>
<p>UCP itself kept shipping. Google built <a href="/blog/google-universal-cart-retailers-ucp-checkout">Universal Cart</a> on it, and Shopify added <a href="/blog/shopify-ucp-buyer-consent-agentic-checkout">customer consent to agent checkout</a>. I could not find an announcement of a UCP checkout integration for Amazon's own store.</p>
</div>

`

const SPARKY_BOX = `<div class="callout-box" style="border-left: 3px solid #c5a94e; background: rgba(197, 169, 78, 0.08);">
<p class="callout-label">Correction and update, December 2026</p>
<p>This post described Sponsored Prompts in Sparky as live, with details of how they are labeled, placed and bought. Walmart has said only that it <a href="${WC_URL}">tested its first ad formats tied to Sparky</a> in fall 2025 and would keep testing, and it has not published those mechanics. Read the sections on how the format works and how to budget for it as speculation.</p>
<p>The post also said Amazon's assistant carried no ads. That was wrong when it was published: Amazon's <a href="${AMZ_URL}">Sponsored Products and Sponsored Brands prompts</a> became generally available in the U.S. on March 25, 2026. Amazon now reports that shoppers who click one convert more often than those who do not, a comparison that <a href="/blog/amazon-ai-shopping-business-model">does not measure the ad's effect</a>. For how advertising is entering AI shopping assistants, see <a href="/ai-commerce-2027#advertising-shopping-interface">AI Commerce 2027</a>.</p>
</div>

`

const POSTS = [
  {
    slug: 'amazon-joins-universal-commerce-protocol',
    marker: 'Update, December 2026',
    box: UCP_BOX,
    content: [
      // Takeaway 3
      [
        '<li><strong>Walled garden vs. open ecosystem is over.</strong> Every major retailer and platform now sits at the same governance table. The strategic divide is collapsing.</li>',
        '<li><strong>A governance seat is not an open door.</strong> Amazon helps write the standard, but in September it blocked an outside shopping agent from its own store.</li>',
      ],
      // "Does This Mean the Walled Garden Is Dead?", last paragraph
      [
        "The strategic divide between Amazon's closed approach and Walmart's open approach is collapsing at the protocol layer, even if it persists at the AI assistant layer.",
        'At publication this looked like the divide collapsing at the protocol layer. It did not: both retailers back the protocol, and they still decide separately which agents may shop their stores.',
      ],
      // "The Bigger Picture", first paragraph
      [
        "Yesterday they answered. They're at the table. So is every other major retailer and AI infrastructure player.",
        'Amazon answered part of it. It took a seat at the table that writes the rules, which is not the same as letting outside agents into its store.',
      ],
      // Related link label (triage Tier 1, item 12)
      [
        '<a href="/blog/walmart-sparky-chatgpt-gemini">Walmart Just Killed Instant Checkout. Sparky Goes Live in ChatGPT and Gemini.</a>',
        '<a href="/blog/walmart-sparky-chatgpt-gemini">Walmart Brings Sparky to ChatGPT and Gemini</a>',
      ],
    ],
    faq: [],
  },
  {
    slug: 'walmart-sparky-sponsored-prompts-ads',
    marker: 'Correction and update, December 2026',
    box: SPARKY_BOX,
    content: [
      // Takeaway 1
      [
        "<li><strong>Sponsored Prompts are live.</strong> Walmart is placing paid product recommendations inside Sparky's AI shopping conversations, mixed with organic recommendations.</li>",
        '<li><strong>Walmart is testing ads in Sparky.</strong> It tested its first ad formats tied to the assistant in fall 2025 and said it would continue.</li>',
      ],
      // Takeaway 2: the 81% figure as the survey result it is
      [
        '<li><strong>81% of Sparky users</strong> check product availability before buying. These are high-intent shoppers, making Sponsored Prompts a premium ad surface.</li>',
        `<li><strong>81% of Walmart customers surveyed</strong> in August 2025 said they had used Sparky to check product availability and specifications before buying, according to <a href="${WC_URL}">Walmart Connect</a>.</li>`,
      ],
      // Takeaway 3
      [
        '<li><strong>Amazon Rufus is still organic.</strong> Walmart is the first major marketplace to monetize AI assistant recommendations with ads. Amazon will likely follow.</li>',
        '<li><strong>Amazon got there first.</strong> Its Sponsored Products and Sponsored Brands prompts became generally available in the U.S. on March 25, 2026.</li>',
      ],
      // Takeaway 4 (triage Tier 3 softening)
      [
        '<li><strong>Best strategy: GEO first, ads second.</strong>',
        '<li><strong>Listing data comes before ads.</strong>',
      ],
      // Body: the 81% figure
      [
        'and <strong>81% check product availability before purchasing</strong>.',
        `and, in an August 2025 Walmart survey, <a href="${WC_URL}">81% of customers surveyed</a> said they had used Sparky to check product availability and specifications before buying.`,
      ],
      // Comparison section: Amazon paragraph
      [
        "<p><strong>Amazon Rufus: still organic.</strong> As of early 2026, Rufus recommendations are entirely organic. When a customer asks Rufus a question, the response is based on listing data quality, reviews, and relevance. There are no paid placements in Rufus conversations. Amazon has not announced plans to change this, though most industry watchers expect advertising in Rufus eventually.</p>",
        `<p><strong>Amazon: prompt ads since March 2026.</strong> Amazon's <a href="${AMZ_URL}">Sponsored Products and Sponsored Brands prompts</a> became generally available in the U.S. on March 25, 2026, after an open beta that began in November 2025. They appear in shopping results and on product pages, and a shopper who taps one opens a conversation with Amazon's shopping assistant.</p>`,
      ],
      // Comparison section: Walmart paragraph, same correction
      [
        '<p><strong>Walmart Sparky: now hybrid.</strong> Sparky mixes organic AI recommendations with Sponsored Prompts. Walmart is the first major marketplace to monetize AI shopping conversations with paid ads. This is consistent',
        '<p><strong>Walmart Sparky: in testing.</strong> Walmart tested its first ad formats tied to Sparky in fall 2025 and said it would continue. This is consistent',
      ],
      // Budget section: Amazon prediction that had already happened
      [
        'When Amazon adds ads to Rufus (and it will), the playbook you build on Walmart Sponsored Prompts will transfer directly. Getting the strategy right on Walmart now gives you a head start on Amazon later.',
        "Amazon's prompt ads are already generally available, so what you learn on one platform should inform the other.",
      ],
      // Bigger Picture: same
      [
        'Amazon will monetize Rufus eventually.',
        'Amazon already sells prompt ads in its shopping assistant.',
      ],
    ],
    faq: [
      [
        'What are Walmart Sponsored Prompts and how do they work?',
        'Walmart has said it tested its first advertising formats tied to its Sparky shopping assistant in fall 2025 and would keep testing. It has not published how those ads are labeled, placed or bought, so this post\'s original description of those mechanics was speculation.',
      ],
      [
        'Does Amazon Rufus have sponsored ads like Walmart Sparky?',
        'Yes. Amazon\'s Sponsored Products and Sponsored Brands prompts became generally available in the U.S. on March 25, 2026, after an open beta that began in November 2025. Walmart has said it tested its first ad formats tied to Sparky in fall 2025.',
      ],
    ],
  },
]

const DASH = /[–—]/
let failed = false
const updates = []

for (const p of POSTS) {
  const { data: post, error } = await supabase.from('blog_posts').select('id, content, schema_json').eq('slug', p.slug).single()
  if (error) { console.error(p.slug, 'read failed:', error); process.exit(1) }
  if (post.content.includes(p.marker)) { console.log(`${p.slug}: already applied; skipping.`); continue }

  let content = post.content
  for (const [oldS, newS] of p.content) {
    const n = content.split(oldS).length - 1
    if (n !== 1) { console.error(`${p.slug}: expected 1 match, found ${n}: ${oldS.slice(0, 80)}`); failed = true; continue }
    content = content.replace(oldS, () => newS)
  }
  content = p.box + content

  const schema = structuredClone(post.schema_json)
  for (const [q, a] of p.faq) {
    const f = schema.faq_data.find(x => x.q === q)
    if (!f) { console.error(`${p.slug}: FAQ not found: ${q}`); failed = true; continue }
    f.a = a
  }

  const added = [p.box, ...p.content.map(x => x[1]), ...p.faq.map(x => x[1])].join(' ')
  if (DASH.test(added)) { console.error(`${p.slug}: new text contains an em or en dash`); failed = true }

  console.log(`\n===== ${p.slug}: ${p.content.length} replacements, ${p.faq.length} FAQ answers, box prepended`)
  updates.push({ id: post.id, slug: p.slug, content, schema_json: schema })
}

if (failed) { console.error('\nAborted; nothing written.'); process.exit(1) }
if (!APPLY) { console.log('\nDry run. Pass --apply to write.'); process.exit(0) }

const now = new Date().toISOString()
for (const u of updates) {
  const { error } = await supabase.from('blog_posts')
    .update({ content: u.content, schema_json: u.schema_json, updated_at: now })
    .eq('id', u.id)
  if (error) { console.error(u.slug, 'update failed:', error); process.exit(1) }
  console.log('Applied: https://theroberthu.com/blog/' + u.slug)
}
