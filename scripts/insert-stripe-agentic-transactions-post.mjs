// Inserts /blog/stripe-agentic-transactions-attribution. Dry run by default; --apply inserts.
// Article copy approved by Robert ("Ship it", 2026-12-23) after editorial PASS; figure caption and alt held for his approval.
import { createRequire } from 'module'
import { readFileSync, existsSync } from 'fs'
import { join } from 'path'
const REPO = process.env.TRH_REPO || process.cwd()
const { createClient } = createRequire(join(REPO, 'package.json'))('@supabase/supabase-js')
const env = {}
readFileSync(join(REPO, '.env.local'), 'utf-8').split('\n').forEach(l => { const m = l.match(/^([^#=]+)=(.*)$/); if (m) env[m[1].trim()] = m[2].trim() })
const EXT = 'target="_blank" rel="noopener noreferrer"'
const post = {
  slug: 'stripe-agentic-transactions-attribution',
  title: 'Stripe Is Making Agentic Commerce Measurable. But Attribution Is Not Incrementality.',
  meta_title: 'Stripe Agentic Transactions Filter: What It Counts and Misses',
  excerpt: "Stripe's new Dashboard filter counts payments it classifies as agent-initiated. What it detects, what it misses, and why attribution is not incrementality.",
  meta_description: "Stripe's new Dashboard filter shows payments it classifies as agent-initiated. What it detects, what it misses, and why that is not incrementality.",
  // The script refuses to insert if the cover or the figure image is missing.
  og_image: '/images/blog/stripe-agentic-transactions-attribution.svg',
  category: 'E-commerce Strategy',
  tags: ['Stripe', 'agentic commerce', 'AI agents', 'measurement', 'attribution', 'incrementality', 'payments', 'Radar'],
  status: 'published',
  featured: false,
  read_time_minutes: 5,
  schema_json: {
    author: 'Robert Hu',
    has_faq_schema: false,
    related_posts: ['stripe-referral-fees-ai-shopping-agents', 'accertify-black-friday-agentic-checkout-scale', 'target-ask-target-ai-shopping-assistant-purchase-rate'],
    featured_image_alt: 'Stripe is making agentic commerce measurable, but attribution is not incrementality. An agent payment is not proof of a new sale.',
  },
  published_at: new Date().toISOString(),
  content: `<p>On December 21, Stripe <a href="https://x.com/stripe/status/2135079149178138632" ${EXT}>posted a short announcement on X</a>: merchants can now "see which agents buy from your business in the Stripe Dashboard." The link opens the payments list with a new filter, Agentic transactions, added to the filter menu.</p>

<p>That is a real step. Most merchant-side figures on agent checkout so far have come from fraud vendors and platforms describing their own samples. A payment processor labeling agent payments inside a merchant's own transaction list puts a version of that number in front of the business that took the money.</p>

<p>It is one version of one number. Stripe's filter shows the payments Stripe classified as agent-initiated. It does not show whether an agent influenced a purchase, and no payments dashboard can show whether a sale was incremental.</p>

<h2>What Stripe announced</h2>

<p>The announcement is a post with a short demo video. I could not find a Stripe changelog entry, help article or availability statement for the filter. The names and amounts in the demo, and in the dashboard mockup on Stripe's agentic commerce page, are product illustrations. They are not transaction volume, and Stripe has published no count of agent payments.</p>

<figure>
<img src="/images/blog/stripe-agentic-transactions-demo.png" alt="Frame from the demo video in Stripe's December 21 post: a Stripe Dashboard table with Amount and Agent columns, showing rows labeled Claude Duet, Muse, Grok Bot, ChatGPT, Instinct and Perplexity." width="1134" height="1024" loading="lazy" style="max-width:560px;width:100%;height:auto;margin-bottom:0.75rem" />
<figcaption style="font-size:0.875rem;line-height:1.6;color:#8a9aa2">A frame from the demo video in Stripe's December 21 post. The rows are a product demonstration, not reported transaction volume. A name on every row does not show that every payment Stripe classifies as agent-initiated names a specific agent. Source: <a href="https://x.com/stripe/status/2135079149178138632" ${EXT}>Stripe on X</a>.</figcaption>
</figure>

<p><a href="https://x.com/stripesupport/status/2135098174507261997" ${EXT}>Stripe Support set the scope</a> the same day. Asked about an agent that finds a pair of shoes while the shopper pays on the store's site, Support said the recommendation alone does not put the sale in the filter. The filter is meant for payments the agent initiated at checkout.</p>

<h2>How Stripe detects an agent payment</h2>

<p>Stripe's documentation page, titled <a href="https://docs.stripe.com/agentic-commerce/concepts/agent-identification" ${EXT}>Agentic payment detection</a>, describes three kinds of signal.</p>

<ul>
<li><strong>The credential.</strong> Shared payment tokens, one-time cards from Link Agent Wallet or Stripe Issuing for agents, and agentic network tokens from Visa and Mastercard mark a payment as an agent's even when no browser is involved.</li>
<li><strong>Browser signals.</strong> Where Stripe.js or Radar.js runs, in Checkout, Payment Links, Elements, Radar Sessions and the hosted invoice page, Stripe looks for signs that an agent is completing the payment.</li>
<li><strong>Presented identity.</strong> Some agents sign their requests, for example with Web Bot Auth, or present an identity credential. Stripe calls this the strongest signal, because the agent proves who it is.</li>
</ul>

<p>Detection also feeds a Radar rule attribute, <code>is_agent_initiated</code>, which merchants can use to allow, review or block those payments.</p>

<p>Detecting an agent payment is not the same as identifying which agent made it. Stripe's <a href="https://docs.stripe.com/agentic-commerce/for-sellers" ${EXT}>documentation for its own managed agent checkout</a> says the Transactions page tags those orders with the originating agent and can filter by agent name. The API field that carries agent details, <code>agent_details</code>, is still in private preview. The detection page names no agent field for payments caught by other signals, and Stripe's documentation does not say that every detected payment names a specific agent.</p>

<h2>Where the count can be wrong</h2>

<p>Stripe publishes no accuracy rate, and its documentation does not claim to catch every agent purchase. The filter is a count of payments Stripe classified as agent-initiated. Without published accuracy, it can include payments no agent made and miss payments an agent did make.</p>

<p>Agent purchases are likely to be missed when:</p>

<ul>
<li>checkout runs outside Stripe.js or Radar.js and the agent pays with an ordinary saved card;</li>
<li>an agent builds a cart and sends the shopper a link to pay, which by Stripe's own scope is a human checkout;</li>
<li>the order is paid through another processor or a marketplace.</li>
</ul>

<p>An empty filter therefore shows only that Stripe flagged nothing on the paths it can observe. It does not show that no agent bought anything.</p>

<p>Wrongly flagged payments are harder to size. A browser signal is an inference about behavior, while a token or a verified signature is evidence of who acted. Stripe does not say how often each signal decides the label.</p>

<p>"Agent-initiated" also does not mean unattended. Many agent checkouts still wait for a person to approve the purchase.</p>

<h2>Four numbers that get blurred</h2>

<p><strong>AI referrals</strong> are visits that arrive from an AI tool, after which a person shops. Adobe's finding that AI traffic converted better on Cyber Monday is a referral measure.</p>

<p><strong>AI-influenced purchases</strong> are sales where AI shaped the decision somewhere, including an assistant on the merchant's own site. Target's report on Ask Target, where shoppers moved to purchase at about twice the rate seen elsewhere, belongs here. <a href="/blog/target-ask-target-ai-shopping-assistant-purchase-rate">That result was not yet incrementality</a>.</p>

<p><strong>Agent-initiated payments</strong> are those where software submitted the payment. Stripe's filter counts the payments it classifies this way. So, under a different label, does Accertify's finding that <a href="/blog/accertify-black-friday-agentic-checkout-scale">agent-facilitated transactions were well below 1% of Black Friday purchases</a> among one group of its clients.</p>

<p><strong>Incremental sales</strong> are sales that would not have happened without the AI. Measuring them needs a comparison group. No dashboard shows them.</p>

<p>Each answers a different question: where the visit came from, what shaped the choice, who submitted the payment and what would have happened otherwise. The four overlap, but they do not add up. An agent payment can come from a shopper who would have bought anyway. An influenced purchase can leave no trace in the payment record at all.</p>

<h2>A measurement framework merchants can use now</h2>

<ol>
<li><strong>Keep four rows.</strong> Report referrals, influenced purchases, agent-initiated payments and tested incremental sales separately. Never sum them into one AI revenue figure.</li>
<li><strong>Map coverage first.</strong> List which checkout paths run Stripe.js or Radar.js and which accept agent credentials. A path with neither cannot show agent payments, however many arrive.</li>
<li><strong>Reconcile both ways.</strong> Compare flagged payments with your order system and with channel data from any agent checkout integration. Investigate orders flagged in one place and not the other.</li>
<li><strong>Sample the labels.</strong> Each month, check a set of flagged and unflagged orders against server logs, signed requests and customer contact. That is how you estimate your own error rate.</li>
<li><strong>Track economics by agent, where Stripe names the agent.</strong> Watch average order value, refunds, disputes and any <a href="/blog/stripe-referral-fees-ai-shopping-agents">agent referral fee</a>, which a refund does not reverse during Stripe's preview.</li>
<li><strong>Test incrementality on purpose.</strong> Where you control agent access, vary it by product group, region or period, and compare total sales and margin, not agent sales. If agent orders rise while total orders stay flat, the agent is moving purchases, not creating them.</li>
</ol>

<h2>What this changes</h2>

<p>Stripe has made one layer visible at the processor, inside a dashboard merchants already use. That fits the measurement split in <a href="/ai-commerce-2027">AI Commerce 2027</a>: the transaction side is getting instruments first, while consideration and causation are still unmeasured.</p>

<p>It does not yet answer the market question. Stripe published no share of payments initiated by agents, so the volume question stays open.</p>

<p>If an agent payment appears in your dashboard tomorrow, what evidence would convince you that the sale would not have happened without it?</p>`,
}
if (/[\u2013\u2014]/.test(JSON.stringify(post))) { console.error('Em or en dash found.'); process.exit(1) }
console.log(post.slug, '| words', post.content.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length, '| description', post.meta_description.length, '| meta title', post.meta_title.length)
if (!process.argv.includes('--apply')) { console.log('Dry run. Pass --apply to insert.'); process.exit(0) }
for (const img of [post.og_image, '/images/blog/stripe-agentic-transactions-demo.png']) if (!existsSync(join(REPO, 'public', img))) { console.error('Image missing: ' + img); process.exit(1) }
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY)
const { data: existing } = await supabase.from('blog_posts').select('id').eq('slug', post.slug).maybeSingle()
if (existing) { console.error('Slug already exists. Aborting.'); process.exit(1) }
const { data, error } = await supabase.from('blog_posts').insert(post).select('id, slug').single()
if (error) { console.error('Insert failed:', error); process.exit(1) }
console.log('Inserted', data.slug)
