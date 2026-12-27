// Inserts /blog/shop-agent-spend-permissions-refunds. Dry run by default; --apply inserts.
// Article copy approved by Robert ("Ship it after making these edits", 2026-12-27) after editorial PASS with three final copy edits.
import { createRequire } from 'module'
import { readFileSync, existsSync } from 'fs'
import { join } from 'path'
const REPO = process.env.TRH_REPO || process.cwd()
const { createClient } = createRequire(join(REPO, 'package.json'))('@supabase/supabase-js')
const env = {}
readFileSync(join(REPO, '.env.local'), 'utf-8').split('\n').forEach(l => { const m = l.match(/^([^#=]+)=(.*)$/); if (m) env[m[1].trim()] = m[2].trim() })
const EXT = 'target="_blank" rel="noopener noreferrer"'
const post = {
  slug: 'shop-agent-spend-permissions-refunds',
  title: "Shop Lets AI Agents Buy Within a Budget. A Refund Doesn't Restore It.",
  meta_title: "Shop Agent Spend Permissions: Why a Refund Doesn't Reset It",
  excerpt: "Shop refunds don't restore an AI agent's spending allowance. See when a replacement needs shopper approval and what Shopify shows merchants.",
  meta_description: "Shop refunds don't restore an AI agent's spending allowance. See when a replacement needs shopper approval and what Shopify shows merchants.",
  // The script refuses to insert if the cover is missing.
  og_image: '/images/blog/shop-agent-spend-permissions-refunds.svg',
  category: 'E-commerce Strategy',
  tags: ['Shop', 'Shopify', 'Shop Pay', 'agentic commerce', 'AI agents', 'spend permissions', 'refunds', 'payments'],
  status: 'published',
  featured: false,
  read_time_minutes: 5,
  schema_json: {
    author: 'Robert Hu',
    has_faq_schema: false,
    related_posts: ['walmart-agent-gateway-agent-profiles', 'chatgpt-wallet-agent-checkout-merchant', 'stripe-agentic-transactions-attribution'],
    featured_image_alt: "Shop lets AI agents buy within a budget. A refund doesn't restore it. The money is back. The allowance is not.",
  },
  published_at: new Date().toISOString(),
  content: `<p>Picture a shopper who gives a personal agent a $200 monthly spend permission in Shop. Early in the month, the agent buys $110 running shoes from a Shopify store. They run small. The shopper sends them back, the store refunds $110 to the card, and the shopper asks the agent to order the next size up.</p>

<p>The money is back. The allowance is not.</p>

<div class="table-wrapper">
<table>
<thead><tr><th>Step</th><th>Shopper's card</th><th>Agent's remaining allowance</th></tr></thead>
<tbody>
<tr><td>Spend permission set</td><td>No charge</td><td>$200</td></tr>
<tr><td>Agent buys the shoes</td><td>$110 charged</td><td>$90</td></tr>
<tr><td>Store refunds the return</td><td>$110 refunded</td><td>$90</td></tr>
<tr><td>Agent tries the $110 replacement</td><td>Not charged yet</td><td>$90, so the shopper must approve</td></tr>
</tbody>
</table>
</div>

<p>The scenario is hypothetical; the rules are from <a href="https://help.shop.app/en/shop/shopping/personal-agents" ${EXT}>Shop's help page on using Shop with AI agents</a>. A purchase counts toward the limit as soon as the agent makes it, and Shop says the amount "isn't added back if a payment fails or is refunded." Anything over the limit still needs the shopper's approval.</p>

<p>The help page is undated, so this is not a launch story. It is a rule that is easy to misread.</p>

<h2>What a spend permission is</h2>

<p>By default, agents connected to Shop prepare a checkout and the shopper approves each purchase. A spend permission is optional, standing approval. The shopper sets:</p>

<ul>
<li>a limit per week, per month or in total;</li>
<li>an optional limit for a single purchase;</li>
<li>which saved cards the agent may use.</li>
</ul>

<p>Shop names Muse, Instinct, Claude Duet and Grok Bot as personal agents that can pay with Shop Pay, and says agents that support MCP can add its Shop skill. <a href="https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/chatgpt" ${EXT}>Shopify's merchant help center</a> says dots, OpenAI's personal agent in ChatGPT, supports spend permissions for tasks such as a monthly reorder or a price-drop purchase. That is a different route from <a href="/blog/chatgpt-wallet-agent-checkout-merchant">ChatGPT Wallet</a>, where OpenAI had not documented advance delegation when I reviewed it.</p>

<p>The dated pieces are narrower. <a href="https://www.shopify.com/news/fall-26-edition-merchant" ${EXT}>Shopify's Fall '26 Edition</a>, published October 28, announced Shop Pay checkout inside personal agents and did not mention spend permissions. Shop's public developer repository added tools for agents to create and manage spend permissions in a <a href="https://github.com/Shopify/shop/releases/tag/v1.4.0" ${EXT}>December 17 release</a>. The help page lists no eligible countries and says features vary by agent, store, payment method and transaction.</p>

<h2>When the replacement needs approval</h2>

<p>The replacement needs approval because $110 is more than the $90 left. The shopper can approve it, raise the limit, or wait for the next month. Spend permissions are managed only on shop.com.</p>

<p>Raising the limit has a wrinkle. <a href="https://github.com/Shopify/shop/blob/v1.4.0/skills/shop/references/transactions.md#L75" ${EXT}>Shop's skill instructions</a> tell agents that when a weekly or monthly limit changes, spending already used in the current period still counts. A total limit, once changed, counts from zero again.</p>

<p>Three more rules matter.</p>

<p><strong>Store permissions take priority.</strong> An agent can hold one permission that covers any store, plus one for each store where it asked the shopper to set one up. At a store with its own permission, only that one applies. If the shoes came from a store with a separate $150 permission, the general $200 would be untouched, and the replacement would hit the store's remaining $40 and go to the shopper for approval.</p>

<p><strong>Failed payments count too.</strong> A failed payment, like a refund, stays counted against the limit.</p>

<p><strong>The older setting is being folded in.</strong> Shop's earlier setting, Allow agent to pay for me, set a budget separately on each device, and Shop is moving those budgets into spend permissions automatically. If budgets differed by device, the lowest becomes the limit. The agent can use up to 10 saved cards, starting with the default, with no single-purchase limit.</p>

<h2>Three roles, not one</h2>

<p>A spend permission tells you what the shopper authorized in advance. Its existence alone does not tell you whether it covered a particular order, who chose the product or who submitted the payment.</p>

<ul>
<li><strong>Who chose the product.</strong> The shopper may have named the exact shoes, or the agent may have compared options. In Shopify's dots examples, the shopper picks the item and the agent picks the moment.</li>
<li><strong>Who approved the spending.</strong> The shopper, either purchase by purchase or in advance through a limit.</li>
<li><strong>Who submitted the payment.</strong> The agent. At Shopify stores it completes Shop's checkout. At stores not on Shopify, Shop says the shopper approves each purchase, in Shop or in Muse depending on the agent, and the agent then enters a one-time credential at the store's checkout.</li>
</ul>

<p>It is the same gap I described when <a href="/blog/stripe-agentic-transactions-attribution">Stripe began labeling agent-initiated payments</a>: a payment label records who submitted the payment, not what shaped the choice. It is also why <a href="/ai-commerce-2027">AI Commerce 2027</a> treats approved purchases, standing authority and unattended orders as separate behaviors.</p>

<h2>Twin, for contrast</h2>

<p>On December 22, <a href="https://www.checkout.com/newsroom/checkout-com-and-twin-partner-to-power-agentic-commerce-in-europe" ${EXT}>Checkout.com said</a> it now powers payments for Twin, a French-founded assistant on WhatsApp that is still invite-only. Twin compares prices across retailers and prepares baskets, so the agent may do much of the choosing. Checkout.com says the shopper approves each order, and Twin pays with a separate single-use credential for each approved purchase. No standing budget is described. It is a European service, not a U.S. rollout: the agent chooses and pays, but each purchase is approved individually.</p>

<h2>What merchants can actually see</h2>

<p>Shopify says <a href="https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/meta" ${EXT}>Muse orders appear under Meta AI and Muse</a>. For ChatGPT, the label tells you less. Shopify groups dots orders with other ChatGPT orders in the admin. It does not show whether the shopper approved a dots purchase at checkout or gave permission in advance.</p>

<p>For stores outside Shopify, the payment can look different. Shop can pay them with a one-time virtual card, then charge the shopper, whose statement shows SHOPPAY and the store name. Shop says the store remains responsible for returns, refunds and product support.</p>

<p>No merchant documentation I found shows the shopper's remaining allowance. Build support around that:</p>

<ol>
<li>Process the return under your normal policy, which both Shop and Shopify say applies.</li>
<li>Tell the shopper the refund amount and the card it went back to.</li>
<li>If the shopper says the agent will not reorder, explain that the store issued the refund but the agent's limit is managed in Shop, on shop.com.</li>
<li>Do not promise that the allowance will be restored. Shopify's merchant documentation does not show support staff where to check the remaining allowance.</li>
</ol>

<p>At <a href="/blog/walmart-agent-gateway-agent-profiles">Walmart's Agent Profiles</a>, the spending limit sits inside the retailer's own customer account. With Shop, it sits with the shopper's wallet, and Shopify's merchant documentation does not show support staff where to check it.</p>

<p>Shop says shoppers are responsible for purchases within the limits they set, even if the agent misunderstood them. Shop also warns that a payment dispute may not succeed.</p>

<p>If a refund does not restore an agent's allowance, should a completed return earn it back, or is a limit that only counts down the safer default?</p>`,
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
