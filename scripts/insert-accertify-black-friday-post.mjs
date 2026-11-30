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

const DESCRIPTION = "Accertify says 55% of merchants in its sample experienced agent-facilitated transactions, in well under 1% of purchases. What that means for operators."

const EXT = 'target="_blank" rel="noopener noreferrer"'

const post = {
  slug: 'accertify-black-friday-agentic-checkout-scale',
  // Editorial H1 (renders on page, and as JSON-LD headline)
  title: "What Black Friday Revealed About the Scale of AI Checkout",
  // Query-aligned search title (drives <title>, OG and Twitter). Deliberate split.
  meta_title: 'Accertify Black Friday Data: How Big Is AI Checkout?',
  excerpt: "Accertify's early Black Friday analysis found that 55% of merchants among its Device Intelligence clients experienced agent-facilitated transactions, which appeared in well under 1% of all purchases. The two figures divide by different things: agent checkout reached many merchants but was rare at the purchase level.",
  meta_description: DESCRIPTION,
  og_image: '/images/blog/accertify-black-friday-agentic-checkout-scale.svg',
  category: 'E-commerce Strategy',
  tags: ['Accertify', 'Black Friday', 'agentic checkout', 'Meta Muse', 'AI shopping agents', 'measurement', 'agentic commerce'],
  status: 'published',
  featured: false,
  read_time_minutes: 5,
  schema_json: {
    author: 'Robert Hu',
    has_faq_schema: false,
    related_posts: ['meta-muse-shopping-agent-commerce-adoption', 'walmart-agent-gateway-agent-profiles', 'target-ask-target-ai-shopping-assistant-purchase-rate'],
    featured_image_alt: 'Agent checkout reaching more than half of merchants in a sample while remaining well under 1% of purchases',
  },
  published_at: new Date().toISOString(),
  content: `<p>On November 28, Accertify, a fraud screening provider, <a href="https://www.accertify.com/resource/accertify-black-friday-data-shows-dollar-volume-up-24-3-as-agentic-commerce-emerges/" ${EXT}>published an early analysis of Black Friday</a>. Most of it covered order values, approval rates and fraud. One finding, on AI agents, is among the first merchant-side measures of agent checkout at a holiday peak that I have found.</p>

<p>The finding covers Accertify's Device Intelligence clients: "55% of merchants experienced agent-facilitated transactions, but it appeared in well under 1% of all purchases." Accertify called adoption "broad but shallow."</p>

<p>Both figures can be true because they divide by different things. Agent checkout activity reached many merchants in the sample, but it was rare at the purchase level. That gap is the useful part for operators.</p>

<h2>What Accertify reported</h2>

<p>Within the Device Intelligence group, Accertify reported:</p>

<ul>
<li>55% of merchants experienced agent-facilitated transactions.</li>
<li>Those transactions appeared in well under 1% of all purchases.</li>
<li>Muse, Meta's personal AI agent, accounted for approximately 70% of detected agentic orders.</li>
<li>Agentic purchases averaged $209.</li>
</ul>

<p>Nearly 60 million transactions is Accertify's count across every industry it serves. Its other retail findings, including a $152.34 average order, come from retail and retail marketplace clients. Neither is the base for the agent figures. The release's opening paragraph says "over half of all retail merchants" saw agent-facilitated checkout, but the finding itself is limited to Device Intelligence clients, so that is the scope I use.</p>

<h2>Two denominators, two questions</h2>

<p>The 55% is a share of merchants. It shows that agent checkout activity reached more than half of the sample. The "well under 1%" is a share of purchases, and it is a reported bound, not an exact rate. It shows that the activity was rare at the purchase level.</p>

<p>Accertify does not define what an agent had to do for a transaction to qualify, whether that was finding the product, building the cart or submitting the order. Nor does it say how much activity a merchant needed to count as having "experienced" it, so a merchant with a handful of agent orders may count the same as one with thousands. The 55% measures exposure, not a decision by merchants to accept agents. A low share of purchases also does not establish a low share of revenue, and the release gives no revenue share.</p>

<p>Each number points to a different decision. Reach says agent checkout activity is already arriving at many merchants, so readiness work is due now. The purchase share says it is still rare, so large investments need more evidence than one peak day.</p>

<h2>What Accertify does not disclose</h2>

<p>The release leaves out what an operator would need to size this:</p>

<ul>
<li><strong>Detection.</strong> How Accertify identifies an agent-facilitated transaction, and what it misses. An agent that identifies itself is easier to count than one that does not.</li>
<li><strong>Sample size.</strong> How many merchants and transactions the Device Intelligence group includes, and how it overlaps with the retail figures.</li>
<li><strong>Geography and industry.</strong> Neither is stated for the agent finding.</li>
<li><strong>The exact share.</strong> "Well under 1%" is a bound on purchases. The actual figure is not given.</li>
</ul>

<h2>What the figures do not show</h2>

<p>Agent-facilitated does not mean autonomous. Accertify does not say whether a person approved each purchase. <a href="https://stripe.com/newsroom/news/stripe-helps-meta-muse-shop-with-link" ${EXT}>Stripe has said</a> that Muse users approve the total for every purchase made with Link, Stripe's payment service. Walmart's Agent Profiles let a customer approve each purchase or set a spending limit. Either way, a person set the terms.</p>

<p>Muse's 70% is a share of the agent orders Accertify detected among its own clients. It is not Muse's share of agent shopping, and if some agents are easier to detect than others, the split would favor them.</p>

<p>Nor do the figures say which retailers took those orders. <a href="https://corporate.walmart.com/news/2026/11/black-friday-deals-with-meta-muse" ${EXT}>Walmart began letting Muse shop its Black Friday deals</a> through the <a href="/blog/walmart-agent-gateway-agent-profiles">Walmart Agent Gateway</a> on November 24. Accertify names no clients, and nothing in its release places Walmart in the sample. The Muse orders cannot be assigned to Walmart or to any other merchant.</p>

<p>The $209 average sits above the $152.34 retail average, but the two come from different client groups, and Accertify does not give the categories. It is not evidence that agents build bigger baskets. Meta has reported a <a href="/blog/meta-muse-shopping-agent-commerce-adoption">Muse average purchase over $200</a>, a figure that includes travel and a reminder that category mix can move an average.</p>

<h2>Three measures that are easy to confuse</h2>

<p>Black Friday week produced three kinds of AI figures:</p>

<ul>
<li><strong>AI referrals</strong> are visits that arrive from an AI service. <a href="https://business.adobe.com/resources/holiday-shopping-report.html" ${EXT}>Adobe said</a> AI-driven traffic to retail sites grew 163% year over year on Thanksgiving. That counts arrivals, not purchases.</li>
<li><strong>AI-influenced sales</strong> count orders where AI or agents played some part, such as a recommendation. <a href="https://www.salesforce.com/news/stories/cyber-week-ai-sales-2026/" ${EXT}>Salesforce forecast</a> on November 19 that AI and agents would influence $75.8 billion, or 21%, of global Cyber Week online sales. That is a forecast, not a result.</li>
<li><strong>Agent-facilitated checkout</strong> is Accertify's category: an agent involved in the transaction itself.</li>
</ul>

<p>More AI referrals or AI-influenced sales do not, by themselves, tell us whether agent-facilitated checkout increased.</p>

<p>This is the split I described in <a href="/ai-commerce-2027#measurement-split">AI Commerce 2027</a>: consideration and transaction are measured by different instruments. Accertify's figure is unusual because it puts agent checkout against total purchases at a holiday peak, even though it reports a bound rather than an exact rate.</p>

<h2>What operators should test now</h2>

<p>When Target reported that <a href="/blog/target-ask-target-ai-shopping-assistant-purchase-rate">Ask Target</a> shoppers move to purchase at about twice the rate, the question was whether the assistant changed behavior. This is an earlier question: whether agent orders are frequent enough to measure at all.</p>

<p>Three tests are worth running before Christmas:</p>

<ul>
<li><strong>Start with orders you can identify.</strong> Count orders that arrive through a known integration, such as an agent gateway or a partner's checkout, where the agent is named. Record suspected browser-agent activity separately, as an estimate, so the two never merge into one number.</li>
<li><strong>Check your fraud and bot rules.</strong> Accertify's CEO said the ability to "distinguish approved activity from malicious third-party agents" will matter more. Find out whether your rules decline or challenge agent orders you would want to accept.</li>
<li><strong>Compare outcomes.</strong> Track returns, disputes and cancellations on identified agent orders against your other orders.</li>
</ul>

<h2>What would justify more investment</h2>

<p>One peak day is not a trend. More investment, such as a deeper integration, starts to make sense when your own data shows:</p>

<ul>
<li>Identified agent orders holding or rising as a share of your orders, week by week, after the holiday peak.</li>
<li>An integration that pays for itself. One agent partner can justify the work if order volume, margin and running costs add up. If one agent supplies most of the volume, price in that dependency.</li>
<li>Customers placing a second order through an agent.</li>
<li>Returns and disputes no worse than other orders, and margin that holds after any fees.</li>
</ul>

<p>New customers or first-time items among agent orders are signals to investigate, not evidence of incrementality. Proving incrementality takes a comparison, such as the holdout I described for Ask Target.</p>

<p>Until then, Accertify's own phrase is the fairest summary of AI checkout this Black Friday: broad but shallow.</p>

<p>If agents reached your store this weekend, could you say how many orders they placed?</p>`,
}

const { data, error } = await supabase.from('blog_posts').insert(post).select('id, slug').single()
if (error) { console.error('Insert failed:', error); process.exit(1) }
console.log('Post inserted successfully:', data.id)
console.log('URL: https://theroberthu.com/blog/' + data.slug)
