// Release 2.49: corrections to five blog posts after the Amazon and Instinct
// partnership (December 21, 2026). Copy approved by Robert ("Ship it",
// 2026-12-21) from Content/drafts round 2. Each page keeps its original claims
// with their dates and adds what changed in December.
//
// Changes `content`, `updated_at` and, for amazon-ai-walled-garden only,
// `schema_json.faq_data` (the visible FAQ answer it mirrors). Title, slug,
// meta fields, excerpt, tags and published_at are untouched. Every find string
// must match exactly once or the script aborts before writing anything.
// Dry run by default; pass --apply to write. Pass --backup=<file> to save the
// rows as they were before the update.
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
const BACKUP = process.argv.find(a => a.startsWith('--backup='))?.slice(9)
const LABEL = 'Update (December 21, 2026)'
const MARKER = 'Amazon and Instinct'
const GOLD = '<div class="callout-box" style="border-left: 3px solid #c5a94e; background: rgba(197, 169, 78, 0.08);">'
const PLAIN = '<div class="callout-box">'

const WG_NOTE = "On December 21, Amazon and Instinct announced that U.S. Instinct users can get product recommendations from Amazon's store in iMessage and RCS chats, supplied by Alexa for Shopping, the assistant Amazon formed in May by combining Rufus and Alexa+. Instinct cannot buy on Amazon. Shoppers follow a link to Amazon's app or website and check out there. This article said no outside AI agent had authorized access to Amazon's shopping environment. That was accurate in March and is no longer true as written: Amazon now distributes its shopping intelligence through one outside agent without giving up checkout. References to Rufus below reflect the name in March."
const WG_FAQ_OLD = "Inside Amazon's marketplace, optimize exclusively for Rufus. Amazon has made it structurally clear that no other AI agent gets meaningful authorized access to its shopping environment."
const WG_FAQ_NEW = "Inside Amazon's marketplace, optimize for Amazon's own assistant, called Rufus in March 2026 and part of Alexa for Shopping since May. Outside agents reach Amazon's shopping environment only on Amazon's terms: the one approved so far, Instinct, gets its Amazon recommendations from Alexa for Shopping, and shoppers check out on Amazon."

const DV_NOTE = "Amazon has since admitted one outside agent. U.S. users of Instinct, a personal AI assistant, can get recommendations from Amazon's store through Alexa for Shopping, which Amazon formed in May 2026 by combining Rufus and Alexa+. Checkout stays on Amazon. In November, Walmart let Meta's Muse build baskets and check out through its Agent Gateway. The contrast is now less open versus closed than who completes the purchase. The analysis below reflects April, and references to Rufus reflect the name then."

const WM_NOTE = "Amazon has since built a sanctioned path of its own, and it stops at recommendations. Instinct can show picks from Alexa for Shopping, Amazon's assistant, but cannot complete a purchase; shoppers check out on Amazon. Muse at Walmart can check out within limits the customer sets. The comparison with Amazon below reflects October."

const callout = (open, text) => `${open}<p class="callout-label">${LABEL}</p><p>${text}</p></div>\n\n`

const POSTS = {
  'amazon-ai-walled-garden': [
    { name: '1a update note', find: `${GOLD}<p class="callout-label">Update (December 2, 2026)</p>`, replace: callout(GOLD, WG_NOTE) + `${GOLD}<p class="callout-label">Update (December 2, 2026)</p>` },
    { name: '1b key takeaway', find: '<li><strong>The pattern is consistent:</strong> Amazon is building a closed AI commerce ecosystem where Rufus is the only approved AI shopping agent inside the marketplace.</li>', replace: "<li><strong>The pattern is consistent:</strong> Amazon is building an AI commerce ecosystem it controls. As of March 2026, Rufus was the only approved AI shopping agent inside the marketplace. In December 2026, Amazon began supplying its assistant's recommendations to one outside agent, Instinct, while keeping checkout on Amazon.</li>" },
    { name: '1c blocked bullet', find: "<li><strong>Blocked:</strong> every other AI agent trying to autonomously shop or interact with Amazon's marketplace</li>", replace: "<li><strong>Blocked:</strong> every other AI agent trying to autonomously shop or interact with Amazon's marketplace, as of March 2026. Since December 2026, one approved agent, Instinct, can show recommendations from Amazon's assistant, with checkout on Amazon</li>" },
    { name: '1d position sentence', find: "Robert Hu's position on this: inside Amazon, there is one AI agent that matters for product discovery, and Amazon has now made it structurally clear that no external AI agent gets meaningful, authorized access to its shopping environment.", replace: "Robert Hu's position on this: inside Amazon, there is one AI agent that matters for product discovery, and as of March 2026 Amazon had made it structurally clear that no external AI agent gets meaningful, authorized access to its shopping environment. Since December 2026, outside agents get that access only on terms Amazon sets: Instinct receives recommendations from Amazon's assistant, and the purchase stays on Amazon." },
    { name: '1e FAQ answer', find: WG_FAQ_OLD, replace: WG_FAQ_NEW },
  ],
  'amazon-walmart-divergent-strategies-2026': [
    { name: '2a update note', find: '<p>Amazon and Walmart are now the same size.', replace: callout(PLAIN, DV_NOTE) + '<p>Amazon and Walmart are now the same size.' },
    { name: '2b key takeaway', find: "<li><strong>Amazon is going closed:</strong> Rufus, Shop Direct, Buy for Me, blocked outside AI agents. Everything inside Amazon's ecosystem.</li>", replace: "<li><strong>Amazon is going closed:</strong> Rufus, Shop Direct, Buy for Me, blocked outside AI agents. Everything inside Amazon's ecosystem. Since December 2026, one outside agent, Instinct, can show Amazon's recommendations, but checkout stays on Amazon.</li>" },
    { name: '2c Rufus paragraph', find: "<p><strong>Rufus stays inside Amazon.</strong> Amazon's AI shopping assistant is available on the Amazon app and Amazon.com. It does not integrate with ChatGPT. It does not integrate with Gemini. It does not plug into any third-party AI surface. Shoppers who want AI-powered product discovery on Amazon have to come to Amazon.</p>", replace: "<p><strong>Rufus stays inside Amazon.</strong> As of April 2026, Amazon's AI shopping assistant was available on the Amazon app and Amazon.com. It did not integrate with ChatGPT or Gemini, or plug into any third-party AI surface. Shoppers who wanted AI-powered product discovery on Amazon had to come to Amazon. In December 2026, Alexa for Shopping, which absorbed Rufus in May, began supplying recommendations to one outside assistant, Instinct. Shoppers still have to come to Amazon to buy.</p>" },
    { name: '2d Perplexity sentence', find: "The message was clear: outside AI agents are not welcome inside Amazon's garden.</p>", replace: "The message was clear: outside AI agents are not welcome inside Amazon's garden. By December 2026, Amazon had admitted one, on its own terms.</p>" },
    { name: '2e ads paragraph', find: "<p><strong>Plan for Amazon to monetize Rufus eventually.</strong> Right now Rufus recommendations are organic. But Amazon's entire business model depends on advertising revenue, and Rufus is the next frontier. When ads arrive in Rufus conversations, your organic listing data quality will determine whether your paid placements convert.", replace: "<p><strong>In April 2026, this section said Rufus recommendations were organic and advised planning for ads.</strong> Amazon Ads said in June 2026 that existing sponsored ads campaigns are automatically eligible to serve in Alexa for Shopping, which combined Rufus and Alexa+ in May. Your organic listing data quality will determine whether those paid placements convert." },
    { name: '2f Phase 2 sentence', find: 'Plan for eventual Rufus ads.</p>', replace: 'Sponsored ads now serve in Alexa for Shopping, which absorbed Rufus in May 2026.</p>' },
  ],
  'youtube-amazon-shopping-discovery-transaction': [
    { name: '3 sentence', find: 'It has kept third-party shopping agents out while running its own assistant inside its own walls, a pattern I traced when it <a href="/blog/amazon-ai-walled-garden">blocked one agent and expanded merchant access in the same week</a>.', replace: "It has kept third-party shopping agents out while running its own assistant inside its own walls, a pattern I traced when it <a href=\"/blog/amazon-ai-walled-garden\">blocked one agent and expanded merchant access in the same week</a>. In December 2026, it began supplying its assistant's recommendations to one outside agent, Instinct, while keeping checkout on Amazon." },
  ],
  'retailers-ai-traffic-customer-ownership': [
    { name: '4 sentence', find: 'Amazon has kept outside agents out and runs its own assistant inside its own walls, a pattern I traced when it <a href="/blog/amazon-ai-walled-garden">blocked one agent and expanded merchant access in the same week</a>.', replace: "Amazon has kept outside agents out and runs its own assistant inside its own walls, a pattern I traced when it <a href=\"/blog/amazon-ai-walled-garden\">blocked one agent and expanded merchant access in the same week</a>. In December 2026, it began supplying that assistant's recommendations to one outside agent, Instinct, while keeping checkout on Amazon." },
  ],
  'walmart-agent-gateway-agent-profiles': [
    { name: '5 update note', find: `${PLAIN}<p class="callout-label">Update (November 28, 2026)</p>`, replace: callout(PLAIN, WM_NOTE) + `${PLAIN}<p class="callout-label">Update (November 28, 2026)</p>` },
  ],
}

const { data: rows, error } = await supabase
  .from('blog_posts')
  .select('id, slug, title, published_at, updated_at, content, schema_json')
  .in('slug', Object.keys(POSTS))
if (error) { console.error('Read failed:', error); process.exit(1) }
if (rows.length !== Object.keys(POSTS).length) { console.error('Expected', Object.keys(POSTS).length, 'rows, got', rows.length); process.exit(1) }
if (BACKUP) { writeFileSync(BACKUP, JSON.stringify(rows, null, 1)); console.log('backup written:', BACKUP) }

const updates = []
for (const row of rows) {
  if (row.content.includes(LABEL) && row.content.includes(MARKER)) { console.error(`${row.slug}: update already present. Aborting.`); process.exit(1) }
  let next = row.content
  for (const e of POSTS[row.slug]) {
    const n = next.split(e.find).length - 1
    if (n !== 1) { console.error(`${row.slug} "${e.name}": expected 1 match, found ${n}. Aborting.`); process.exit(1) }
    next = next.replace(e.find, () => e.replace)
    console.log('ok   ', row.slug, e.name)
  }
  let schema = row.schema_json
  if (row.slug === 'amazon-ai-walled-garden') {
    schema = structuredClone(row.schema_json)
    const hits = (schema.faq_data || []).filter(f => f.a.includes(WG_FAQ_OLD))
    if (hits.length !== 1) { console.error('FAQ structured data: expected 1 match, found', hits.length); process.exit(1) }
    hits[0].a = hits[0].a.replace(WG_FAQ_OLD, WG_FAQ_NEW)
    console.log('ok   ', row.slug, '1e FAQ answer, schema_json.faq_data')
  }
  if (/[\u2013\u2014]/.test(next + JSON.stringify(schema))) { console.error(`${row.slug}: em or en dash found. Aborting.`); process.exit(1) }
  updates.push({ row, next, schema })
  console.log('      ', row.slug, '| published_at', row.published_at, '(unchanged) | length', row.content.length, '->', next.length)
}

if (!APPLY) { console.log('Dry run. Pass --apply to write.'); process.exit(0) }
const now = new Date().toISOString()
for (const { row, next, schema } of updates) {
  const { error: upErr } = await supabase.from('blog_posts').update({ content: next, schema_json: schema, updated_at: now }).eq('id', row.id)
  if (upErr) { console.error(`${row.slug}: update failed:`, upErr); process.exit(1) }
  console.log('Updated', row.slug)
}
