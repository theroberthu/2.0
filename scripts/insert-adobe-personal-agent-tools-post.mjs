// Inserts /blog/adobe-personal-agent-optimization-business-agent (Release 2.38). Dry run by default; --apply inserts.
import { createRequire } from 'module'
import { readFileSync, existsSync } from 'fs'
import { join } from 'path'
const REPO = process.env.TRH_REPO || process.cwd()
const { createClient } = createRequire(join(REPO, 'package.json'))('@supabase/supabase-js')
const env = {}
readFileSync(join(REPO, '.env.local'), 'utf-8').split('\n').forEach(l => { const m = l.match(/^([^#=]+)=(.*)$/); if (m) env[m[1].trim()] = m[2].trim() })
const EXT = 'target="_blank" rel="noopener noreferrer"'
const post = {
  slug: 'adobe-personal-agent-optimization-business-agent',
  title: "Adobe's New AI Commerce Tools Show Why Being Recommended Is Not Enough",
  meta_title: 'Adobe Personal Agent Optimization and Business Agent Explained',
  excerpt: 'Adobe announced tools to help brands get found, used and bought from by personal AI agents. Those are separate outcomes, and some of the friction agents hit is a control working as intended. A ten-product test can tell the two apart.',
  meta_description: "Adobe's personal agent tools, what is available now, what its error figures leave out, and a ten-product test that separates broken pages from intended limits.",
  // The script refuses to insert if the cover image is missing.
  og_image: '/images/blog/adobe-personal-agent-optimization-business-agent.svg',
  category: 'E-commerce Strategy',
  tags: ['Adobe', 'personal AI agents', 'Personal Agent Protocol', 'agentic commerce', 'bot management'],
  status: 'published',
  featured: false,
  read_time_minutes: 5,
  schema_json: {
    author: 'Robert Hu',
    has_faq_schema: false,
    related_posts: ['personal-agent-protocol-ai-commerce', 'walmart-agent-gateway-agent-profiles', 'ai-visibility-permission-stack-cloudflare'],
    featured_image_alt: "Adobe's new AI commerce tools show why being recommended is not enough. An agent can read the page and still not be allowed to buy.",
  },
  published_at: new Date().toISOString(),
  content: `<p>On December 16, Adobe announced <a href="https://news.adobe.com/news/2026/12/adobe-unveils-new-tools" ${EXT}>tools</a> for brands whose visitors now include personal AI agents, software that shops on someone's behalf. The tools cover three different jobs: being found, being usable and being bought from.</p>

<p>Those are separate outcomes. An agent can recommend your product, then fail to read your page. It can read the page and still not be allowed to buy.</p>

<p>Some of those stops are bugs. Others are your own rules working as intended. A team that cannot tell them apart may leave breakage in place, or remove a protection it meant to have.</p>

<h2>What Adobe announced, and what you can use</h2>

<ul>
<li><strong>Personal Agent Optimization</strong> shows how much agent traffic a brand gets, what those agents look for and how they find the brand.</li>
<li><strong>Sites Optimizer</strong>, an existing product, is gaining features that locate where agents struggle, recommend fixes and measure the result.</li>
<li><strong>Adobe Commerce Business Agent</strong> covers the sale. It recognizes shopping agents and lets the merchant decide which products, prices and actions to offer. A merchant can show products to agents without selling to them.</li>
</ul>

<p>Adobe's release gives no availability dates. <a href="https://www.techtarget.com/news/here-come-the-shopping-agents-and-more-e-commerce-optimization/885934/" ${EXT}>TechTarget reports</a> that Personal Agent Optimization is generally available to Sites Optimizer customers, while Business Agent has reached a limited number of Commerce customers, with wider release planned next year. Adobe's <a href="https://experienceleague.adobe.com/en/docs/experience-manager-sites-optimizer/content/documentation/release-notes" ${EXT}>product release notes</a>, last updated December 11, still marked the agent traffic and readiness features as early access. Confirm what your account includes.</p>

<p>The release names no brand using the tools and reports no results from them.</p>

<h2>What the error figures can tell you</h2>

<p>Adobe says one in ten retail pages visited by an agent, and one in eight searches agents ran on retail sites, hit an error. The denominators are pages and searches. They are not shopping trips or checkouts, so neither figure is a checkout failure rate or a measure of lost sales.</p>

<p>The release does not define an error, explain how it identified agents, or say how many retailers the figures cover. It does not say whether a deliberate block counts, or whether errors were spread evenly.</p>

<p>That last gap matters. The same average could describe a small problem on every site or a few badly broken ones, so it cannot tell you how your own store performs.</p>

<p>Adobe also repeats that AI traffic converted 72% better on Cyber Monday. That measures people who clicked through from AI tools, not agents shopping for them. For scale, Accertify found agent-facilitated transactions in <a href="/blog/accertify-black-friday-agentic-checkout-scale">well under 1% of purchases</a> among one group of its clients on Black Friday.</p>

<h2>Where Personal Agent Protocol fits</h2>

<p>Adobe says it supports <a href="/blog/personal-agent-protocol-ai-commerce">Personal Agent Protocol</a>, the open standard from Sierra and Meta. When I wrote about it in October, the specification was unpublished. Version 1.0 arrived in November, and <a href="https://sierra.ai/blog/releasing-poppy" ${EXT}>Sierra says</a> Shopify has enabled it for every merchant and Meta's Muse looks for it first on each site. That makes it available. I found no published figures on how often agents use it.</p>

<p>The protocol lets an agent identify itself and lets a company publish what it offers. It does not oblige the company to say yes. Its <a href="https://personalagentprotocol.org/docs/1.0/guides" ${EXT}>guides</a> put it plainly: "Recognition is separate from your decision to accept the client and authorize its work."</p>

<p>Adobe's own website shows how. When I checked on December 16, <a href="https://www.adobe.com/.well-known/poppy.json" ${EXT}>the protocol file on adobe.com</a> told agents they could ask for directions and fill in forms, but could not sign in, buy or book. An agent can read that limit before it tries.</p>

<p>Adobe's release does not say whether its commerce tools use the protocol's checkout extension.</p>

<h2>One product, three outcomes</h2>

<p>This example is illustrative. A shopper asks their agent for waterproof hiking boots in a wide size 8, under $180, delivered by Friday.</p>

<p><strong>Recommended.</strong> The agent names your boot. Discovery worked.</p>

<p><strong>Navigated.</strong> On your product page, the width selector has no label the agent can read, and the delivery date sits behind a pop-up. The agent cannot confirm either and moves on. Nobody chose that, so it is an unintended failure.</p>

<p><strong>Authorized.</strong> Suppose the page works. The agent adds the boots to the cart, and your store asks the shopper to approve the order. If that is your policy, the pause is a control working. Walmart builds the same choice into <a href="/blog/walmart-agent-gateway-agent-profiles">Agent Profiles</a>, where customers approve each purchase or set a spending limit.</p>

<p>The hard case sits between them. A bot rule written to stop resellers blocks the agent on this ordinary boot. The rule was intended, but this target was not. That is a decision for whoever owns the rule, not an automatic exemption.</p>

<p>Retailers do choose to refuse. In October, The RealReal <a href="/blog/realreal-meta-muse-ai-agent-inventory-holds">made it harder for outside agents</a> to log in, add to cart and check out, while still letting them surface listings. Logged as raw errors, that policy would look like a broken site.</p>

<h2>A small read, verify and act test</h2>

<p>Pick ten products. Include one with many variants, one out of stock and one you would not sell through an agent. Before testing, write down what your policy says for each step: allow, allow with customer approval, or deny.</p>

<ol>
<li><strong>Read.</strong> Ask the agent to find the product on your site and report its price, size options and availability.</li>
<li><strong>Verify.</strong> Ask for the facts a purchase depends on, such as the exact variant, delivery date and return terms. Check them against your own systems.</li>
<li><strong>Act.</strong> Ask it to add the right variant to the cart and continue to the last step your policy allows. Use a test environment if you can, stop before payment and release any held stock.</li>
</ol>

<p>Run each product three times, because agents vary. Have a person try each task once. If they fail too, the problem is not specific to agents. Then sort every result:</p>

<table>
<thead><tr><th></th><th>The agent got through</th><th>The agent was stopped</th></tr></thead>
<tbody>
<tr><td><strong>Policy allows it</strong></td><td>Working</td><td>Unintended failure: fix it</td></tr>
<tr><td><strong>Policy denies it</strong></td><td>Gap: tighten the control</td><td>Intended denial: a pass</td></tr>
</tbody>
</table>

<p>An error report will not show you the bottom left box, because nothing failed.</p>

<p>Report counts, such as "delivery date confirmed for six of ten products." Thirty runs with one agent can expose a broken selector. They cannot estimate a failure rate or lost revenue.</p>

<h2>What to do with the results</h2>

<p>Send unintended failures to the site team. Keep intended denials, but make them readable: say what is not offered and where the customer can do it instead. Send misfires to whoever owns fraud or security, with the evidence. Nothing in Adobe's figures justifies relaxing bot controls.</p>

<p>If you are evaluating these tools, ask whether their reports separate a refusal you chose from a failure you did not. Adobe's release notes say its readiness checks can now show which ones a site refused. I found nothing saying they can tell whether the refusal was intentional. Your written policy has to answer that.</p>

<p>If an agent stopped on your site today, could your team say whether it hit a bug or a decision?</p>`,
}
if (/[\u2013\u2014]/.test(JSON.stringify(post))) { console.error('Em or en dash found.'); process.exit(1) }
console.log(post.slug, '| words', post.content.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length, '| description', post.meta_description.length)
if (!process.argv.includes('--apply')) { console.log('Dry run. Pass --apply to insert.'); process.exit(0) }
if (!existsSync(join(REPO, 'public', post.og_image))) { console.error('Cover image missing. Aborting.'); process.exit(1) }
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY)
const { data, error } = await supabase.from('blog_posts').insert(post).select('id, slug').single()
if (error) { console.error('Insert failed:', error); process.exit(1) }
console.log('Inserted', data.slug)
