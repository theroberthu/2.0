import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const envFile = readFileSync(join(__dirname, '..', '.env.local'), 'utf-8')
const envVars = {}
envFile.split('\n').forEach(line => {
  const match = line.match(/^([^#=]+)=(.*)$/)
  if (match) envVars[match[1].trim()] = match[2].trim()
})

const supabase = createClient(
  envVars.NEXT_PUBLIC_SUPABASE_URL,
  envVars.SUPABASE_SERVICE_ROLE_KEY
)

const DESCRIPTION = 'AI drafts product listings faster than teams can verify, approve and publish them. How to measure approved listings per staff hour before scaling up.'

const EXT = 'target="_blank" rel="noopener noreferrer"'

const post = {
  slug: 'ai-product-listings-approval-throughput',
  // Editorial H1 (renders on page, and as JSON-LD headline)
  title: 'AI Can Write 1,000 Product Listings. Can Your Team Approve Them?',
  // Query-aligned search title (drives <title>, OG and Twitter). Deliberate split.
  meta_title: 'AI Product Listings at Scale: How to Measure Approval Throughput',
  excerpt: 'AI can increase product copy output without increasing the rate at which accurate, approved listings go live. A matched-batch test, four measures and a simple rule show whether to scale an AI-assisted listing workflow or fix the source data and approval process first.',
  meta_description: DESCRIPTION,
  og_image: '/images/blog/ai-product-listings-approval-throughput.svg',
  category: 'E-commerce Strategy',
  tags: ['AI product listings', 'product content operations', 'catalog data', 'listing approval workflow', 'merchandising operations', 'AI productivity measurement'],
  status: 'published',
  featured: false,
  read_time_minutes: 5,
  schema_json: {
    author: 'Robert Hu',
    has_faq_schema: false,
    related_posts: ['ai-wont-fix-broken-work', 'product-data-shared-infrastructure-google-ai-mode', '6-dimension-geo-audit-framework-amazon-listing'],
    featured_image_alt: 'AI can write 1,000 product listings. The constraint is verifying, approving and publishing them.',
  },
  published_at: new Date().toISOString(),
  content: `<p>In September, Dan Schawbel argued in <a href="https://www.fastcompany.com/91598049/your-ai-strategy-has-an-employee-problem" ${EXT}>Fast Company</a> that many AI strategies have an employee problem: confidence with the tools has run ahead of the business results. Ecommerce teams can see a version of it in the product listing queue.</p>

<p>AI can increase copy output without increasing the rate at which accurate, approved listings go live. In many catalogs it moves the bottleneck. Drafting stops being the slow step, and source verification, approval and channel publishing take its place.</p>

<h2>One SKU, two sources</h2>

<div class="callout-box" style="border-left: 3px solid #c5a94e; background: rgba(197, 169, 78, 0.08);"><p class="callout-label">Illustrative example</p><p>This SKU is a composite, not a real product, supplier or company. A cordless drill kit is entering the catalog. The supplier's spec sheet says the box holds the drill, two batteries, a charger and a carrying case. The catalog record, built from an earlier purchase order, lists one battery and no case.</p></div>

<p>Ask a model for a title, bullets and a description and you get clean copy in seconds. It will say one battery or two, depending on which source it was given. Either way it reads with the same confidence.</p>

<p>What the model cannot do is decide which source the business trusts. Maybe the supplier revised the kit and the catalog is stale. Maybe the spec sheet describes a bundle this retailer does not buy. Settling it takes someone with authority to check the current purchase order, ask the supplier or open a sample unit. Until then, the fastest draft in the building is waiting.</p>

<p>Next comes approval. Someone signs off that every claim traces to the source of record and that the box contents match what will ship. If the answer changes from one battery to two, the price positioning and the comparison copy may change with it, which pulls in another reviewer.</p>

<p>Then publishing. The approved answer has to land in each channel's own fields: the site, a marketplace, a shopping feed. Each has its own attribute structure, and each can reject or delay an update. The listing is live when the last channel shows the approved version, not when the draft exists.</p>

<p>If the box contents end up wrong, the cost arrives after launch: returns from customers expecting a second battery, reviews saying the listing was wrong, and a correction pushed through every channel again. It is the pattern I described in <a href="/blog/ai-wont-fix-broken-work">AI Won't Fix Broken Work</a>: compress the thinking and the waiting becomes the whole cost.</p>

<h2>Why 1,000 drafts is not 1,000 listings</h2>

<p>Take the headline as a hypothetical. A model drafts 1,000 listings over a weekend. If a reviewer can verify and approve ten an hour, also a hypothetical figure, that is 100 reviewer hours to clear the batch. That assumes no conflicts, and every SKU like the drill kit adds one.</p>

<p>Drafts are inventory, not output: work in progress until verified, approved and published. Counting drafts as finished listings is how a team reports a productivity gain while time to live gets longer.</p>

<p>Whether a listing is good enough to rank or be recommended is what the <a href="/blog/6-dimension-geo-audit-framework-amazon-listing">six-dimension listing framework</a> scores. The question here is narrower: whether the workflow produces more accurate, approved listings per hour of human effort.</p>

<h2>Run the same batch two ways</h2>

<p>The comparison only works if the conditions match.</p>

<ul>
<li>Take two comparable batches of SKUs: same category mix, similar attribute complexity, similar share of new suppliers. Pull both from the same intake queue, not a hand-picked easy set.</li>
<li>Before starting, set the test cutoff and the quality tolerances, and write the approval criteria down once for both. For example: every claim traces to the designated source of record, box contents and dimensions match it, required compliance wording is present, and every channel field is complete.</li>
<li>Run one batch through the current workflow and one through the AI-assisted workflow, with the same reviewers where possible.</li>
<li>Log all staff time on each assigned batch by stage, including work on SKUs still blocked at cutoff.</li>
</ul>

<p>Then measure four things.</p>

<div class="table-wrapper">
<table>
<thead><tr><th>Measure</th><th>How to count it</th><th>What it shows</th></tr></thead>
<tbody>
<tr><td>Time to live</td><td>From the SKU entering the queue to the approved version live on every target channel. Track median and slowest tenth.</td><td>Where listings wait, not only where people work.</td></tr>
<tr><td>Human review and rework time</td><td>Every staff minute after the draft exists: verification, edits, approval rounds and publishing fixes.</td><td>Whether drafting time saved comes back as review time.</td></tr>
<tr><td>Approved listings published per staff hour</td><td>Live listings that meet the criteria, divided by all staff hours spent on the batch, blocked SKUs included. Report how many went live out of how many started.</td><td>The throughput number. Drafts do not count.</td></tr>
<tr><td>Correction rate</td><td>Factual fixes per 100 live listings, over the same follow-up window for both batches, such as 30 days after each goes live.</td><td>Errors approval missed, without penalizing the batch that published more.</td></tr>
</tbody>
</table>
</div>

<h2>Separate the two kinds of error</h2>

<p>Give every defect found in review or after launch one tag.</p>

<ul>
<li><strong>Source-data conflict.</strong> The sources disagreed, were incomplete or were wrong. The drill kit is one. The draft did what it was given.</li>
<li><strong>Draft-introduced error.</strong> The draft said something no approved source supports: an invented feature, a dropped qualifier, a wrong unit, a claim borrowed from another SKU.</li>
</ul>

<p>The split matters because the fixes differ. Source conflicts exist in both workflows, and the AI-assisted one may surface them sooner, because a draft forces a specific answer. A draft can introduce errors in either workflow. Tag them the same way so the comparison shows whether AI adds or reduces them. Lump the two tags together and a team can blame the model for a catalog problem, or credit the old workflow for conflicts it was absorbing quietly.</p>

<h2>When to scale, and when to fix first</h2>

<p>A simple rule: <strong>scale the AI-assisted workflow when it publishes more approved listings per staff hour without materially worsening time to live or the correction rate.</strong> "Materially" means outside the tolerances set before the test.</p>

<p>If it misses, the tags and stage times say where to look.</p>

<ul>
<li><strong>Source conflicts make up most defects, or verification takes most review time.</strong> Fix the source of record first. More drafts will queue behind the same unanswered questions.</li>
<li><strong>Listings spend most of their time waiting for sign-off.</strong> Fix the approval process first: who approves what, and how quickly. Faster drafting only lengthens that queue.</li>
<li><strong>Draft-introduced errors dominate.</strong> Fix the drafting setup, meaning the sources the model receives, its instructions and the checks on its output, before adding volume.</li>
</ul>

<p>This connects to an argument in <a href="/blog/product-data-shared-infrastructure-google-ai-mode">What Google AI Mode Reveals About the Future of Product Data</a>: the unit of work is shifting from writing copy per channel to maintaining one product record that many systems read. AI drafting rewards a team that has that record and exposes one that does not.</p>

<h2>What it means</h2>

<p>Drafting was rarely the whole cost of a listing, only the visible part. None of this argues against AI-assisted listings. It argues for measuring them the way the business experiences them: accurate, approved and live.</p>

<p>If your team doubled its draft output tomorrow, could you show that more accurate listings went live per staff hour?</p>`,
}

const { data: existing } = await supabase.from('blog_posts').select('id').eq('slug', post.slug)
if (existing && existing.length) { console.log('Post already exists; skipping.'); process.exit(0) }
if (/[\u2013\u2014]/.test(JSON.stringify(post))) { console.error('Em or en dash found. Aborting.'); process.exit(1) }

const { data, error } = await supabase.from('blog_posts').insert(post).select('id, slug').single()
if (error) { console.error('Insert failed:', error); process.exit(1) }
console.log('Post inserted successfully:', data.id)
console.log('URL: https://theroberthu.com/blog/' + data.slug)
