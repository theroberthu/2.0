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

const DESCRIPTION = 'Chipotle rolled out Cook to Needs and named its first VP of AI. What feeds the prep forecast, what crews receive, and what Chipotle has not disclosed.'

const EXT = 'target="_blank" rel="noopener noreferrer"'

const post = {
  slug: 'chipotle-cook-to-needs-ai-prep-forecasting',
  // Editorial H1 (renders on page, and as JSON-LD headline)
  title: 'Chipotle Hired Its First VP of AI. The Bigger Story Is What Its Kitchens Do With a Forecast.',
  // Query-aligned search title (drives <title>, OG and Twitter). Deliberate split; editor chose it for social too.
  meta_title: 'Chipotle Cook to Needs: How Its AI Prep Forecast Reaches Crews',
  excerpt: "Chipotle's national Cook to Needs rollout shows where a forecast earns its keep: inside a decision crews already make. What the tool uses, what the pilot comparison shows, and a replenishment test to run.",
  meta_description: DESCRIPTION,
  og_image: '/images/blog/chipotle-cook-to-needs-ai-prep-forecasting.svg',
  category: 'Digital Transformation',
  tags: ['Chipotle', 'Cook to Needs', 'AI forecasting', 'restaurant operations', 'replenishment', 'AI adoption'],
  status: 'published',
  featured: false,
  read_time_minutes: 5,
  schema_json: {
    author: 'Robert Hu',
    has_faq_schema: false,
    related_posts: ['ai-wont-fix-broken-work', 'uber-chatgpt-work-enterprise-ai-adoption', 'ai-product-listings-approval-throughput'],
    featured_image_alt: 'Chipotle hired its first VP of AI. A forecast earns its keep inside a decision someone already makes.',
  },
  published_at: new Date().toISOString(),
  content: `<p>On December 14, Chipotle announced two things. Graham Ganssle has joined as its first Vice President, Artificial Intelligence and Architecture. And Cook to Needs, an AI prep tool, rolled out nationally in December.</p>

<p>The appointment will get the headlines. The tool is more useful, because it shows where a forecast earns its keep: inside a decision someone already makes. Every Chipotle kitchen already decides how much of each ingredient to prep. Cook to Needs puts a number in front of that decision.</p>

<h2>What Chipotle announced</h2>

<p>From Chipotle's <a href="https://newsroom.chipotle.com/2026-12-14-CHIPOTLE-INTRODUCES-AI-POWERED-PREP-TECHNOLOGY-AND-NAMES-FIRST-VP-OF-AI" ${EXT}>December 14 release</a>:</p>

<ul>
<li><strong>The tool.</strong> Cook to Needs gives crew members "ingredient-level preparation quantities based on anticipated demand." Its forecasting draws on historical restaurant demand, catering orders and same-day sales data, and it is designed to eliminate manual data entry.</li>
<li><strong>The goal.</strong> Chipotle says it is intended to match prep to demand, keep ingredients available and reduce overproduction and waste.</li>
<li><strong>The rollout.</strong> National in December, ahead of a previously planned 2027 timeline. Chipotle says strong pilot results accelerated the decision.</li>
<li><strong>The role.</strong> Ganssle's position is newly created. He will lead enterprise AI strategy and establish the platforms, governance and responsible-use practices needed to deploy AI at scale.</li>
</ul>

<p>The release does not say Ganssle built or led the rollout, and I would not read it that way. My reading is that the hire is about what comes next: one owner for how AI is governed across the business.</p>

<h2>What carried forward from 2022, and what is new</h2>

<p>The idea is not new. In a <a href="https://newsroom.chipotle.com/2022-09-27-CHIPOTLE-PILOTS-ADVANCED-TECHNOLOGY-TO-ENHANCE-THE-EMPLOYEE-AND-GUEST-EXPERIENCE" ${EXT}>September 27, 2022 release</a>, Chipotle described piloting a "cook to needs" kitchen management system at eight restaurants in Orange County, California. That system, powered by PreciTaste, monitored ingredient levels in real time and told the crew how much to prep and cook and when to start.</p>

<p>The purpose carried forward: demand-based prep guidance, a full line, fresher food, less waste and fewer manual tasks for the crew.</p>

<p>The December release named three inputs, described a national rollout and framed results as a comparison between high and low adoption. It does not mention PreciTaste, real-time ingredient monitoring or guidance on when to start cooking, and it does not connect the tool to the 2022 pilot.</p>

<p>The nearer history is clearer. On its <a href="https://www.aol.com/articles/chipotle-cmg-q3-2026-earnings-054402000.html" ${EXT}>October 28 earnings call</a>, Chipotle said Cook to Needs entered a pilot in the third quarter and had already reached more than 500 restaurants, with national rollout planned for early 2027. December was an accelerated rollout, not a first deployment.</p>

<p>I keep the two pilots separate. The sources do not establish that 2022 and 2026 used the same implementation, and the 500-plus figure counts rollout restaurants, not the pilot sample.</p>

<h2>Where the forecast meets the crew</h2>

<p>Strip it down and three parts remain.</p>

<ol>
<li><strong>Signals in.</strong> The restaurant's past demand, catering orders already placed and sales so far today.</li>
<li><strong>Guidance out.</strong> A quantity for each ingredient.</li>
<li><strong>The decision it changes.</strong> How much the crew preps before the next rush.</li>
</ol>

<p>That structure is the part worth copying. The forecast is not a dashboard, and it is not an agent that cooks. People still prep the food. The tool changes the number they start from, at the moment they would otherwise estimate it.</p>

<p>As I argued in <a href="/blog/ai-wont-fix-broken-work">AI Won't Fix Broken Work</a>, a faster answer is worth little unless it reaches the point where a decision is made. Cook to Needs, as described, is aimed there.</p>

<h2>What the pilot comparison shows, and what it does not</h2>

<p>Chipotle's reported observation: in initial testing, pilot restaurants with high adoption of Cook to Needs had higher guest satisfaction scores and fewer guest complaints than restaurants with lower adoption. They also had fewer refunds, which Chipotle associates with more accurate and consistent order assembly.</p>

<p>The release does not describe a controlled test. Restaurants that adopt a new tool well may also be better run, with steadier managers or fuller staffing. The release gives no effect sizes, no definition of adoption, and no waste, food cost or labor figures. On waste, its language is "intended to," not a result.</p>

<p>That makes it an association, not proof. It is the gap I described in <a href="/blog/uber-chatgpt-work-enterprise-ai-adoption">Uber's ChatGPT rollout</a>: access is not adoption, and adoption is not proof of outcome.</p>

<h2>What Chipotle has not disclosed</h2>

<p>Three questions decide whether a prep forecast works, and the release answers none of them.</p>

<ul>
<li><strong>Exceptions.</strong> What happens on days the history does not describe: a local event, bad weather, a catering order cancelled late, a promotion.</li>
<li><strong>Overrides.</strong> Whether the crew can change the number, whether changes are recorded, and whether anyone checks when the crew beat the forecast.</li>
<li><strong>Outcomes.</strong> How much food was thrown away, how often an ingredient ran out, and how both moved compared with restaurants without the tool.</li>
</ul>

<p>Any team would want those answers before trusting a forecast with its own decisions.</p>

<h2>The ecommerce version: replenishment</h2>

<p>The closest ecommerce parallel is the weekly reorder: how many units of each SKU a brand orders or sends to a warehouse. The signals map closely: sales history for past demand, confirmed wholesale orders for catering, this week's sell-through for same-day sales.</p>

<p>The guidance is a recommended quantity per SKU. The decision is the purchase order a buyer actually sends. The undisclosed parts carry over too: promotions the history does not reflect, weeks when a stockout made sales understate demand, supplier minimums, and a buyer who changes the number for reasons nobody writes down.</p>

<h2>A small test to run</h2>

<p>This is our recommendation, not a description of Chipotle's practice.</p>

<p>Pick one recurring decision, such as the weekly reorder for a single category of 20 to 50 SKUs, and run it for eight weeks. For every SKU and week, record three numbers:</p>

<ul>
<li>What the forecast recommended.</li>
<li>What the buyer ordered, with a reason code from a short fixed list whenever the two differ.</li>
<li>What actually sold, with stockout days flagged.</li>
</ul>

<p>At the end, score both the recommendation and the final order against actual sales, separately for weeks the buyer followed the forecast and weeks they overrode it. That shows whether overrides add judgment or noise, which reason codes belong inside the forecast, and whether the forecast is ready to set the default.</p>

<p>Two limits. Sales during a stockout understate demand, so score those weeks separately rather than as forecast misses. And the log is for reviewing decisions, not for proving the forecast improved results: one category over eight weeks, with no control group, cannot show that.</p>

<p>Do not compare buyers who leaned on the tool with buyers who ignored it. That repeats the adoption comparison and inherits its problem. The same discipline runs through <a href="/blog/ai-product-listings-approval-throughput">measuring approval throughput</a> for AI-drafted listings: measure the decision the business lives with, not the output the tool produces.</p>

<h2>What it means</h2>

<p>The transferable part of Chipotle's announcement is not the new title. It is a forecast that sets the starting number for a decision crews make every day. Only exceptions, overrides and outcomes can show whether that number is good enough, and Chipotle has not published them.</p>

<p>Which recurring decision in your operation could a forecast change next week, and would you know whether the people overriding it were right?</p>`,
}

const { data: existing } = await supabase.from('blog_posts').select('id').eq('slug', post.slug)
if (existing && existing.length) { console.log('Post already exists; skipping.'); process.exit(0) }
if (/[\u2013\u2014]/.test(JSON.stringify(post))) { console.error('Em or en dash found. Aborting.'); process.exit(1) }

const { data, error } = await supabase.from('blog_posts').insert(post).select('id, slug').single()
if (error) { console.error('Insert failed:', error); process.exit(1) }
console.log('Post inserted successfully:', data.id)
console.log('URL: https://theroberthu.com/blog/' + data.slug)
