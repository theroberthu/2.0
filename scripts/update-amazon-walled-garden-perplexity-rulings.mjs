// Dated update for /blog/amazon-ai-walled-garden after the Ninth Circuit's
// August 4, 2026 opinion (vacating the March preliminary injunction) and the
// district court's November 30, 2026 order on Perplexity's motion to dismiss.
// Senior-editor edits applied: the ad claims are limited to what paragraph 61
// of Amazon's original complaint says, and the first FAQ answer is updated in
// both the visible body and schema_json.faq_data.
//
// Changes `content`, `schema_json.faq_data[0].a` and `updated_at` only. Title
// (H1), slug, meta_title, meta_description, excerpt, tags and published_at are
// untouched. The update label uses the date the script is run with --apply
// (America/Chicago). Dry run by default; pass --apply to write to Supabase.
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

const SLUG = 'amazon-ai-walled-garden'
const APPLY = process.argv.includes('--apply')
const PREVIEW = process.argv.find(a => a.startsWith('--preview='))?.slice(10)

const now = new Date()
const releaseLabel = now.toLocaleDateString('en-US', { timeZone: 'America/Chicago', month: 'long', day: 'numeric', year: 'numeric' })
const EXT = 'target="_blank" rel="noopener noreferrer"'
const NINTH = 'https://cdn.ca9.uscourts.gov/datastore/opinions/2026/08/04/26-1444.pdf'
const ORDER = 'https://law.justia.com/cases/federal/district-courts/california/candce/3:2025cv09514/459191/142/'
const FILING = 'In its original complaint, Amazon said automated traffic imposed engineering costs because it had to filter nonhuman ad impressions before billing advertisers.'

const CALLOUT = `<div class="callout-box" style="border-left: 3px solid #c5a94e; background: rgba(197, 169, 78, 0.08);"><p class="callout-label">Update (${releaseLabel})</p><p>The March court order described below no longer applies. On August 4, the <a href="${NINTH}" ${EXT}>Ninth Circuit vacated that preliminary injunction</a>. On the record before it, the appeals court found Amazon unlikely to show that Perplexity itself "accessed" Amazon's computers under federal and California computer-access law. When Comet runs on a desktop, the user's own browser loads Amazon's pages. Perplexity's servers receive screenshots and send back instructions, but they do not connect to Amazon directly. The court said the user, not Perplexity, does the accessing.</p><p>On November 30, the <a href="${ORDER}" ${EXT}>district court decided a different question</a>: which claims in Amazon's amended complaint can go forward. It dismissed the federal claim based on the desktop browser, including a theory built on Perplexity employees testing it. It let the federal claim based on Comet for iOS proceed. Amazon alleges that on an iPhone or iPad, Comet copies the user's Amazon sign-in session to Perplexity's cloud, where a Perplexity-run browser requests pages directly from Amazon. Perplexity's motion did not dispute that description, and Amazon's complaint says Perplexity has temporarily turned off the iOS agent during the case. The court also kept Amazon's California computer-access claim and its claim that Perplexity interfered with Amazon's customer contracts.</p><p>A shopper can give the same instruction on either device. For the federal claim, who connected to Amazon mattered to whether the court treated Perplexity itself as accessing Amazon's systems.</p><p>None of this is a finding that Perplexity broke the law. At this stage, the court treats Amazon's allegations as true. It is not a green light for desktop agents either: the appeals court limited its holding to this record and said Amazon can still regulate access through its terms of service. The November 30 order did not reinstate the March injunction.</p></div>

`

const FAQ_OLD = "Amazon blocked Perplexity's Comet browser from shopping on its platform, citing unauthorized bot activity and the risk of AI agents generating fake ad impressions on sponsored listings. The court order reflects Amazon's broader strategy of controlling which AI agents interact with its marketplace and protecting the integrity of its advertising ecosystem."
const FAQ_NEW = `In March 2026, Amazon won a preliminary injunction blocking Perplexity's Comet browser from shopping on its platform, arguing that Comet's agent accessed customer accounts without Amazon's authorization. The Ninth Circuit vacated that injunction in August 2026, and the case continues. ${FILING} In my view, the dispute fits Amazon's broader strategy of controlling which AI agents interact with its marketplace.`

const EDITS = [
  {
    name: 'Insert dated update above the April 4 note',
    find: '<div class="callout-box" style="border-left: 3px solid #c5a94e; background: rgba(197, 169, 78, 0.08);"><p class="callout-label">Update (April 4, 2026)</p>',
    replace: CALLOUT + '<div class="callout-box" style="border-left: 3px solid #c5a94e; background: rgba(197, 169, 78, 0.08);"><p class="callout-label">Update (April 4, 2026)</p>',
  },
  {
    name: 'B1 Key Takeaways, first bullet',
    find: "from shopping on Amazon, citing unauthorized bot activity and the risk of AI agents generating fake ad impressions on sponsored listings.</li>",
    replace: `from shopping on Amazon, citing unauthorized bot activity. ${FILING}</li>`,
  },
  {
    name: 'B2 What Happened This Week, first paragraph',
    find: "The complaint wasn't limited to unauthorized access. Amazon specifically flagged the risk of AI bots generating fake ad impressions: automated agents clicking sponsored listings without any human buyer behind those clicks. That's a direct threat to the integrity of Amazon's advertising ecosystem, which is one of its fastest-growing and most profitable businesses.</p>",
    replace: `The complaint wasn't limited to unauthorized access. ${FILING} My read is that the integrity of Amazon's advertising business, one of its fastest-growing and most profitable, is part of what is at stake.</p>`,
  },
  {
    name: 'B3 Why These Moves, delete the CPC sentence',
    find: " An AI agent clicking a sponsored listing to scrape price data (without any human intent to buy) inflates CPC costs for every seller running PPC on that term.</p>",
    replace: '</p>',
  },
  {
    name: 'B4 Advertising Angle, first paragraph',
    find: '<p>The Perplexity block specifically cited fake ad impressions from AI bots. That detail matters more than the headline suggests.</p>',
    replace: `<p>${FILING} That detail matters more than the headline suggests.</p>`,
  },
  {
    name: 'B4 Advertising Angle, second paragraph',
    find: "If AI bots are clicking sponsored listings without any human purchase intent behind those clicks, that's direct fraud against every seller paying for PPC. A seller targeting a high-value keyword at $3.00 CPC pays that cost whether the click came from a real buyer or an AI agent scraping the page. Amazon has every financial incentive to eliminate unauthorized bot activity, and this lawsuit is as much about protecting the ad ecosystem as it is about controlling the shopping experience.</p>",
    replace: "Amazon says its advertisers pay only for valid human impressions, which is why it filters automated traffic before billing; the complaint does not say sellers were charged for agent traffic. My read is that Amazon has every financial incentive to keep unauthorized automated traffic out, and that this lawsuit is as much about protecting the ad business as it is about controlling the shopping experience.</p>",
  },
  {
    name: 'FAQ answer, visible body',
    find: `<p>${FAQ_OLD}</p>`,
    replace: `<p>${FAQ_NEW}</p>`,
  },
]

const { data: post, error } = await supabase
  .from('blog_posts')
  .select('id, title, slug, meta_title, meta_description, published_at, updated_at, content, schema_json')
  .eq('slug', SLUG)
  .single()
if (error) { console.error('Read failed:', error); process.exit(1) }

if (post.content.includes(NINTH)) { console.log('Update already present; nothing to do.'); process.exit(0) }

let next = post.content
for (const e of EDITS) {
  const n = next.split(e.find).length - 1
  if (n !== 1) { console.error(`Edit "${e.name}": expected 1 match, found ${n}. Aborting.`); process.exit(1) }
  next = next.replace(e.find, e.replace)
  console.log('ok   ', e.name)
}

const schema = structuredClone(post.schema_json)
const faq = schema?.faq_data?.[0]
if (!faq || faq.q !== "Why did Amazon block Perplexity's AI shopping bot?" || faq.a !== FAQ_OLD) {
  console.error('FAQ structured data did not match the expected first answer. Aborting.'); process.exit(1)
}
faq.a = FAQ_NEW
console.log('ok    FAQ answer, schema_json.faq_data[0]')

for (const [label, text] of [['content', next], ['faq', FAQ_NEW]]) {
  if (/[–—]/.test(text)) { console.error(`Em or en dash found in ${label}. Aborting.`); process.exit(1) }
  if (/fake ad impressions|\$3\.00 CPC|inflates CPC/.test(text)) { console.error(`Unsupported ad claim left in ${label}. Aborting.`); process.exit(1) }
}

console.log('title (H1):     ', post.title)
console.log('slug:           ', post.slug, '(unchanged)')
console.log('published_at:   ', post.published_at, '(unchanged)')
console.log('updated_at:     ', post.updated_at, '->', APPLY ? now.toISOString() : '(release time)')
console.log('update label:   ', `Update (${releaseLabel})`)
console.log('content length: ', post.content.length, '->', next.length)
if (PREVIEW) { writeFileSync(PREVIEW, next); console.log('preview written:', PREVIEW) }
if (!APPLY) { console.log('Dry run. Pass --apply to write.'); process.exit(0) }

const { error: upErr } = await supabase
  .from('blog_posts')
  .update({ content: next, schema_json: schema, updated_at: now.toISOString() })
  .eq('id', post.id)
if (upErr) { console.error('Update failed:', upErr); process.exit(1) }
console.log('Updated content, schema_json.faq_data[0] and updated_at.')
