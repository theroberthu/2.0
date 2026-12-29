// Inserts /blog/ai-agent-reorder-vs-subscription. Dry run by default; --apply inserts.
// Article copy approved by Robert ("Ship it", 2026-12-28) after editorial PASS.
import { createRequire } from 'module'
import { readFileSync, existsSync } from 'fs'
import { join } from 'path'
const REPO = process.env.TRH_REPO || process.cwd()
const { createClient } = createRequire(join(REPO, 'package.json'))('@supabase/supabase-js')
const env = {}
readFileSync(join(REPO, '.env.local'), 'utf-8').split('\n').forEach(l => { const m = l.match(/^([^#=]+)=(.*)$/); if (m) env[m[1].trim()] = m[2].trim() })
const EXT = 'target="_blank" rel="noopener noreferrer"'
const post = {
  slug: 'ai-agent-reorder-vs-subscription',
  title: 'When Does a Reorder Need an AI Agent Instead of a Subscription?',
  meta_title: 'When to Use an AI Agent Instead of a Subscription to Reorder',
  excerpt: 'A subscription can repeat an order and a rule can pick the cheapest approved offer that arrives on time. The case for an AI agent is the work of finding and checking those offers.',
  meta_description: 'A subscription repeats an order and a rule picks the best approved offer. When an AI agent earns a place in business reordering, with a worked example.',
  // The script refuses to insert if the cover is missing.
  og_image: '/images/blog/ai-agent-reorder-vs-subscription.svg',
  category: 'E-commerce Strategy',
  tags: ['agentic commerce', 'AI agents', 'replenishment', 'procurement', 'Amazon Business', 'subscriptions'],
  status: 'published',
  featured: false,
  read_time_minutes: 5,
  schema_json: {
    author: 'Robert Hu',
    has_faq_schema: false,
    related_posts: ['visa-bill-billtrust-ai-agent-b2b-payments', 'shop-agent-spend-permissions-refunds', 'stripe-agentic-transactions-attribution'],
    featured_image_alt: 'When does a reorder need an AI agent instead of a subscription? A subscription can repeat an order.',
  },
  published_at: new Date().toISOString(),
  content: `<p>On December 28, <a href="https://www.mckinsey.com/cn/our-insights/our-insights/five-ecommerce-trends-in-2027-how-agentic-ai-will-reshape-the-way-we-shop" ${EXT}>McKinsey predicted</a> that agent buying will take off first in routine business restocking, such as office supplies, packaging and spare parts. Before handing those orders to software, it helps to separate three tools.</p>

<p>A subscription can repeat an order. A purchasing rule can select the cheapest approved offer that arrives on time. The case for an AI agent starts with the work someone still has to do to find those offers and verify that they meet the buyer's rules.</p>

<h2>A hypothetical: 100 boxes by Friday</h2>

<p>Everything in this example is invented. The rules are my proposal, not a feature any platform documents.</p>

<p>It is Tuesday. A small business needs 100 shipping boxes for orders that go out Friday. This is not a scheduled delivery. A subscription would ship on its calendar whether or not Friday's orders exist. This is an on-demand order, placed because of a deadline.</p>

<p>The buyer's rules, written in advance:</p>

<ul>
<li><strong>Spec:</strong> 12 x 10 x 8 inches inside, single wall, 32 ECT or stronger.</li>
<li><strong>Quantity:</strong> 100 to 110 boxes.</li>
<li><strong>Cost:</strong> no more than $140 delivered, including shipping and tax.</li>
<li><strong>Arrival:</strong> by Thursday, leaving a day of margin.</li>
<li><strong>Suppliers:</strong> A or B only.</li>
<li><strong>Tie-breaker:</strong> among offers that meet every rule, the lowest delivered cost wins, then the earliest arrival.</li>
<li><strong>Missing details:</strong> If a cheaper offer from an approved supplier is missing a required specification or delivery date, ask before buying a higher-priced offer.</li>
<li><strong>Everything else:</strong> ask, and say what is different.</li>
</ul>

<p>The usual order is four 25-box bundles from A. On Tuesday, that bundle is out of stock.</p>

<p>Assume every offer except the unlisted seller's meets the buyer's box specifications.</p>

<div class="table-wrapper">
<table>
<thead><tr><th>Offer</th><th>Packs</th><th>Delivered cost</th><th>Arrives</th><th>Result</th></tr></thead>
<tbody>
<tr><td>A, 25-box bundle</td><td>4 x 25</td><td>$110</td><td>Out of stock</td><td>Unavailable</td></tr>
<tr><td>A, 50-box bundle</td><td>2 x 50</td><td>$115</td><td>Thursday</td><td>Qualifies; lowest cost, buy</td></tr>
<tr><td>B, 25-box bundle</td><td>4 x 25</td><td>$130</td><td>Thursday</td><td>Qualifies; costs more</td></tr>
<tr><td>B, express shipping</td><td>4 x 25</td><td>$152</td><td>Wednesday</td><td>Fails: over $140</td></tr>
<tr><td>Unlisted seller</td><td>2 x 50</td><td>$96</td><td>Wednesday</td><td>Fails: 30 ECT, unlisted</td></tr>
</tbody>
</table>
</div>

<p>Both A's $115 offer and B's $130 offer qualify, so A wins on cost and the agent switches pack size rather than supplier. If A's listing did not state the ECT rating, or showed no delivery estimate, the agent could not confirm that A qualifies. This buyer wants to be asked before spending $15 more at B. Another buyer might authorize B automatically whenever A's specs are unclear. If nothing can arrive before Friday, it should ask as well.</p>

<p>None of that choice needs an agent once the facts are clean. A rule can do it. The work is getting the facts: finding offers across suppliers, reading pack counts and specifications, and confirming a delivered price and an arrival date. That is the part an agent might do, and the part that has to be checked.</p>

<h2>What McKinsey forecast</h2>

<p>McKinsey makes two separate forecasts. On traffic, it expects agent-led visits, searches and comparisons to exceed human-led activity on at least some major platforms in 2027. McKinsey cites Adobe's growth in visits from generative AI tools and <a href="https://www.salesforce.com/news/press-releases/2026/01/06/2025-holiday-shopping-data/" ${EXT}>Salesforce's estimate</a> that AI and agents influenced 20% of global online retail sales over the 2025 holidays. Neither measure tells us how often an agent placed the order, a distinction I drew when <a href="/blog/stripe-agentic-transactions-attribution">Stripe began labeling agent-initiated payments</a>.</p>

<p>On transactions, McKinsey says agent purchases are currently well under 5% of transactions, citing preliminary estimates it does not name. McKinsey says agent buying could exceed 30% of transactions on some platforms or for some purchase types in 2027. It does not estimate the share of all U.S. ecommerce orders that agents will place. Its view that business restocking moves fastest is an argument, not a measurement.</p>

<h2>What existing automation already does</h2>

<p>Amazon Business sells the repeat-order version. Its <a href="https://business.amazon.com/en/blog/subscribe-and-save" ${EXT}>Subscribe &amp; Save page</a>, dated June 15, 2026, offers scheduled deliveries that can be skipped, changed or cancelled, with a backup product the buyer can select in case the usual one is unavailable. The page does not say the backup checks a delivery date or a cost limit.</p>

<p>Amazon's own <a href="https://business.amazon.com/en/blog/automatic-replenishment" ${EXT}>replenishment guide</a>, published September 8, recommends automating items with steady demand and reliable supply, leaving variable items on manual review, adding approvals and a budget, and checking periodically whether price or supplier changes mean the order should change. <a href="https://business.amazon.com/en/solutions/amazon-business-restock" ${EXT}>Amazon Business Restock</a> offers managed restocking in select U.S. cities.</p>

<p>Consumer tools go further on price but not on substitution. <a href="https://www.aboutamazon.com/news/retail/amazon-rufus-ai-assistant-personalized-shopping-features" ${EXT}>Amazon's auto-buy</a>, announced in November 2025 for Prime members, buys one chosen item when it reaches a target price. <a href="https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/chatgpt" ${EXT}>Shopify says shoppers using dots</a>, OpenAI's personal agent in ChatGPT, can set a spending limit for tasks such as a monthly reorder. <a href="https://help.shop.com/en/shop/shopping/personal-agents" ${EXT}>Shop says</a> its integrations are for personal shopping unless Shopify separately authorizes another use. Shop's <a href="/blog/shop-agent-spend-permissions-refunds">spend permissions</a> limit the amount, while <a href="https://github.com/Shopify/shop/blob/v1.4.0/skills/shop/references/transactions.md#L25-L30" ${EXT}>Shop's instructions to agents</a> say to check that the items and quantities match what the shopper asked for. A spending cap is not permission to substitute.</p>

<h2>Which reorders are worth testing</h2>

<p>These signs make a reorder a better candidate for an agent test:</p>

<ol>
<li><strong>The spec is checkable.</strong> Dimensions, grade and count are stated on the listing.</li>
<li><strong>Something moves.</strong> Price, stock or delivery time changes often enough to matter.</li>
<li><strong>A date matters.</strong> A late box delays shipments; a late pen does not.</li>
<li><strong>The alternatives are known.</strong> Acceptable pack sizes, suppliers and a cost limit exist before the problem does.</li>
<li><strong>The decision can be reviewed.</strong> You can see what was bought, from whom and why.</li>
</ol>

<p>Then compare against what you already have. If a subscription with a backup product, or an ordinary purchasing rule, already selects the right offer, keep it. A schedule is simpler to run and easier to audit.</p>

<p>If you test an agent, measure staff minutes per correct, on-time reorder, against the current process. Record approvals and errors separately. An order a person had to approve and an order the agent got wrong are different results.</p>

<p>I've argued that sellers should make replenishable products easy to subscribe to. I still would. A subscription can keep the next order with you. That does not mean an AI agent chose you. If a buyer allows substitutions, make it easy to check your pack count, specifications, delivered price and arrival date against the alternative.</p>

<h2>What would make the forecast real</h2>

<p>In <a href="/blog/visa-bill-billtrust-ai-agent-b2b-payments">Visa's pilot with BILL and Billtrust</a>, the buyer has already approved the invoice payment. The agent carries it out. In the boxes example, the buyer approves the rules but leaves the choice of offer to the agent. <a href="/ai-commerce-2027">AI Commerce 2027</a> treats those as separate behaviors because they carry different risks.</p>

<p>McKinsey may be right about where agent buying starts. The test is whether platforms let business buyers write rules like these, and then report how often agents act on them.</p>

<p>Which of your recurring orders changes often enough to need a decision, not just a schedule?</p>`,
}
if (/[\u2013\u2014]/.test(JSON.stringify(post))) { console.error('Em or en dash found.'); process.exit(1) }
console.log(post.slug, '| words', post.content.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length, '| description', post.meta_description.length, '| meta title', post.meta_title.length)
if (!process.argv.includes('--apply')) { console.log('Dry run. Pass --apply to insert.'); process.exit(0) }
if (!existsSync(join(REPO, 'public', post.og_image))) { console.error('Image missing: ' + post.og_image); process.exit(1) }
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY)
const { data: existing } = await supabase.from('blog_posts').select('id').eq('slug', post.slug).maybeSingle()
if (existing) { console.error('Slug already exists. Aborting.'); process.exit(1) }
const { data, error } = await supabase.from('blog_posts').insert(post).select('id, slug').single()
if (error) { console.error('Insert failed:', error); process.exit(1) }
console.log('Inserted', data.slug)
