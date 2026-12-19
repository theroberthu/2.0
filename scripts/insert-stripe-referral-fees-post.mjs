// Inserts /blog/stripe-referral-fees-ai-shopping-agents (Release 2.41). Dry run by default; --apply inserts.
import { createRequire } from 'module'
import { readFileSync, existsSync } from 'fs'
import { join } from 'path'
const REPO = process.env.TRH_REPO || process.cwd()
const { createClient } = createRequire(join(REPO, 'package.json'))('@supabase/supabase-js')
const env = {}
readFileSync(join(REPO, '.env.local'), 'utf-8').split('\n').forEach(l => { const m = l.match(/^([^#=]+)=(.*)$/); if (m) env[m[1].trim()] = m[2].trim() })
const EXT = 'target="_blank" rel="noopener noreferrer"'
const post = {
  slug: 'stripe-referral-fees-ai-shopping-agents',
  title: "Stripe Is Testing a Business Model for AI Shopping Agents",
  meta_title: 'Stripe Referral Fees for AI Agents: What Merchants Would Pay',
  excerpt: "Stripe's private preview lets an AI shopping agent attach a referral fee to the payment token it sends a merchant. The incentive now exists. Its effect on recommendations remains unproven. Here is how the fee works, what a $100 order looks like, and five checks before agreeing to a rate.",
  meta_description: 'Stripe is testing referral fees for AI shopping agents. How the rate, invoice and refund rules work, a $100 order example, and five checks for merchants.',
  // The script refuses to insert if the cover image is missing.
  og_image: '/images/blog/stripe-referral-fees-ai-shopping-agents.svg',
  category: 'E-commerce Strategy',
  tags: ['Stripe', 'AI shopping agents', 'referral fees', 'agentic commerce', 'merchant economics'],
  status: 'published',
  featured: false,
  read_time_minutes: 6,
  schema_json: {
    author: 'Robert Hu',
    has_faq_schema: false,
    related_posts: ['personal-agent-protocol-ai-commerce', 'target-ask-target-ai-shopping-assistant-purchase-rate', 'accertify-black-friday-agentic-checkout-scale'],
    featured_image_alt: 'Stripe is testing a business model for AI shopping agents. The incentive now exists. Its effect on recommendations remains unproven.',
  },
  published_at: new Date().toISOString(),
  content: `<p>On December 18, <a href="https://www.theinformation.com/topics/ai-shopping-payments" ${EXT}>The Information reported</a> that Stripe is testing a way for AI shopping agents to earn referral fees from retailers. <a href="https://docs.stripe.com/agentic-commerce/concepts/shared-payment-tokens/referral-fees" ${EXT}>Stripe's documentation</a> is public. In a private preview, an agent can attach a fee to the payment token it sends a merchant, and the merchant side gets the bill.</p>

<p>Affiliate commissions are familiar. This one travels with the payment credential, issued by software that may also have suggested the product.</p>

<p>When shopping agents can earn merchant-funded commissions, their commercial incentives become one more thing consumers and retailers have to evaluate. The incentive now exists. Its effect on recommendations remains unproven.</p>

<h2>How Stripe's referral fees work</h2>

<p>A shared payment token lets an agent pass a seller limited permission to charge the shopper's payment method. The preview adds a percentage fee to that token.</p>

<ul>
<li><strong>Negotiated rate.</strong> The agent and the business paying the fee agree on the rate, and on who pays, before any token is issued. The field accepts 0 to 50 percent. That is a technical range, not a standard commission. Stripe's own example uses 5 percent.</li>
<li><strong>Captured amount.</strong> Stripe applies the rate to each amount captured. An $80 capture at 5 percent produces a $4 fee. The page documents no separate treatment of tax or shipping, so ask whether they count toward the fee.</li>
<li><strong>Separate invoice.</strong> The shopper's payment and the merchant's proceeds from it do not change. Fees are batched monthly and invoiced to the business the agent names.</li>
<li><strong>Merchant verification.</strong> Stripe tells sellers to check the rate on each token and refuse one that does not match the agreement. The token does not show which business will be billed, and Stripe does not check that the agent named the right one.</li>
<li><strong>Refunds.</strong> "Refunding or disputing the buyer's payment doesn't reverse the referral fee." Reversals are not supported during the preview. The two sides can still arrange reimbursement directly.</li>
<li><strong>Access.</strong> Both the account issuing the token and the account using it must request access. <a href="https://www.pymnts.com/news/artificial-intelligence/2026/stripe-lets-ai-shopping-agents-take-a-cut-of-sales/" ${EXT}>PYMNTS reports</a> that Stripe has not said which merchants are testing it.</li>
</ul>

<h2>Three layers that are easy to blur</h2>

<p><strong>Consumer authorization.</strong> This is what the shopper allowed. Stripe's tokens are limited to one seller, a maximum amount and an expiry date. <a href="/blog/personal-agent-protocol-ai-commerce">Personal Agent Protocol</a> separates what the customer permits from what the business accepts. Neither permission covers how the agent is paid.</p>

<p><strong>Merchant transaction economics.</strong> This is what the order is worth after product cost, shipping, processing, returns and now a referral fee.</p>

<p><strong>Agent monetization and recommendation integrity.</strong> This is what the agent earns, and whether that affects what it suggests. Stripe's referral fee page describes no step that tells the shopper about the fee. An agent may disclose it elsewhere.</p>

<h2>What a $100 order looks like</h2>

<p>This is an illustration of contribution margin, not net profit. It leaves out advertising, overhead and tax. The costs marked assumed are mine, and 10 percent is not a market rate. Processing uses <a href="https://stripe.com/pricing" ${EXT}>Stripe's published US card price</a> of 2.9 percent plus 30 cents. The refunded order assumes the item returns in resalable condition, so its $50 cost is recovered.</p>

<div class="table-wrapper">
<table>
<thead><tr><th></th><th>Sale retained</th><th>Sale fully refunded</th></tr></thead>
<tbody>
<tr><td>Payment captured</td><td>$100.00</td><td>$100.00</td></tr>
<tr><td>Refund to shopper</td><td>$0.00</td><td>-$100.00</td></tr>
<tr><td>Product cost (assumed)</td><td>-$50.00</td><td>$0.00, recovered</td></tr>
<tr><td>Outbound fulfillment (assumed)</td><td>-$10.00</td><td>-$10.00</td></tr>
<tr><td>Card processing</td><td>-$3.20</td><td>-$3.20</td></tr>
<tr><td>Return handling (assumed)</td><td>$0.00</td><td>-$8.00</td></tr>
<tr><td>Referral fee (assumed 10%)</td><td>-$10.00</td><td>-$10.00</td></tr>
<tr><td><strong>Contribution margin</strong></td><td><strong>$26.80</strong></td><td><strong>-$31.20</strong></td></tr>
</tbody>
</table>
</div>

<p>On the refunded order, four costs are not recovered: $10 of outbound fulfillment, $3.20 of processing, which Stripe <a href="https://docs.stripe.com/refunds" ${EXT}>does not return on refunds</a>, $8 of return handling and the $10 referral fee. If the item cannot be resold, the loss grows to $81.20.</p>

<p>Without the referral fee, the two results would be $36.80 and -$21.20. If one order in five is fully refunded, average contribution margin falls from $25.20 to $15.20, and a 10 percent fee works out to 12.5 percent of the sales you keep. Reimbursing fees on refunded orders would change that math.</p>

<h2>The conflict is possible, not proven</h2>

<p>I found no published evidence that a live shopping agent favors merchants that pay more, and a commission does not have to distort a recommendation. But more companies are building toward this model, and <a href="https://business.bofa.com/content/dam/flagship/gps/building-trust-in-agentic-commerce/building-trust-in-agentic-commerce.pdf" ${EXT}>six banks warned in September</a> that agents may prioritize options that pay their providers more.</p>

<p>Meta's CEO <a href="https://s21.q4cdn.com/399680738/files/content_files/META-Q3-2026-Earnings-Call-Transcript.pdf" ${EXT}>said in October</a> that the company plans to earn a fee, paid by businesses, on transactions its Muse agent helps complete.</p>

<p><a href="https://shopify.dev/docs/agents/catalog/promoted-placement" ${EXT}>Shopify's promoted placements</a>, an invite-led beta, pay agent developers a 0.3 percent base commission. On October 27, Shopify <a href="https://shopify.dev/changelog/posts/promoted-placements-beta-now-includes-shop-campaigns" ${EXT}>added commissions that merchants fund</a>, paid when the shopper buys in Shop. The rate appears beside the product in the agent's search results. Unlike Stripe, Shopify reverses the commission on refunded orders. It also tells developers to disclose it. It does not say whether the rate affects ranking.</p>

<p>In <a href="https://arxiv.org/abs/2604.08525" ${EXT}>one set of simulations</a>, researchers gave language models company incentives that conflicted with the user's interest, including airline commissions. Most models put the company first in many scenarios. They were told about the incentive, so this shows what can happen, not what live agents do.</p>

<p>The <a href="https://www.law.cornell.edu/cfr/text/16/255.5" ${EXT}>FTC's endorsement guides</a> call for clear disclosure of paid connections an audience would not expect. I found no FTC guidance on how that applies to AI shopping agents.</p>

<h2>Five checks before you agree to a rate</h2>

<ol>
<li><strong>Contribution margin.</strong> Work out contribution after returns for each category, then set the highest rate you can afford.</li>
<li><strong>Incrementality.</strong> A referral fee shows an agent handled the payment. It does not show the sale was new. <a href="/blog/target-ask-target-ai-shopping-assistant-purchase-rate">Target's assistant results</a> raised the same problem. Where you can, accept the fee in some categories or weeks and not others, then compare total sales.</li>
<li><strong>Returns.</strong> Put reimbursement in writing, covering full refunds, partial refunds and disputes, with a deadline for each.</li>
<li><strong>Attribution.</strong> Decide who gets credit when the shopper also clicked an ad or an affiliate link, so you do not pay twice for one order. Match every fee to its charge each month.</li>
<li><strong>Recommendation transparency.</strong> Ask whether your rate affects inclusion, ranking or wording, whether merchants that pay nothing can still appear, and what the shopper is told before buying.</li>
</ol>

<p>Ask about product ranking and merchant ranking separately. <a href="https://openai.com/index/buy-it-in-chatgpt/" ${EXT}>OpenAI's 2025 Instant Checkout announcement</a> treated them separately. For products, it said the merchant fee did not influence results. For merchants selling the same product, it listed having Instant Checkout enabled as one ranking factor, alongside price, availability and quality. That is a disclosed factor, not evidence of paid steering.</p>

<p>Keep the first test small. In <a href="/blog/accertify-black-friday-agentic-checkout-scale">Accertify's Black Friday sample</a>, agent-facilitated transactions were well under 1 percent of purchases.</p>

<h2>What it means</h2>

<p><a href="/ai-commerce-2027">AI Commerce 2027</a> tracks advertising moving inside the shopping interface. An ad pays for attention. A referral fee pays for a completed purchase, and it can go to the same software that helped choose the product.</p>

<p>Stripe has published mechanics, not results: no participating merchants, negotiated rates or volumes. Merchants invited to test should settle the rate, the return terms and the disclosure before accepting the first token.</p>

<p>When AI shopping agents can earn a commission from the seller, who are they really shopping for?</p>`,
}
if (/[\u2013\u2014]/.test(JSON.stringify(post))) { console.error('Em or en dash found.'); process.exit(1) }
console.log(post.slug, '| words', post.content.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length, '| description', post.meta_description.length)
if (!process.argv.includes('--apply')) { console.log('Dry run. Pass --apply to insert.'); process.exit(0) }
if (!existsSync(join(REPO, 'public', post.og_image))) { console.error('Cover image missing. Aborting.'); process.exit(1) }
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY)
const { data, error } = await supabase.from('blog_posts').insert(post).select('id, slug').single()
if (error) { console.error('Insert failed:', error); process.exit(1) }
console.log('Inserted', data.slug)
