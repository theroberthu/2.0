// Inserts /blog/most-read-articles-2026. Dry run by default; --apply inserts.
// Article copy approved by Robert ("ship it", 2026-12-30) after senior editor review
// and the visual revision. Scorecard styles shipped in Release 2.59.
import { createRequire } from 'module'
import { readFileSync, existsSync } from 'fs'
import { join } from 'path'
const REPO = process.env.TRH_REPO || process.cwd()
const { createClient } = createRequire(join(REPO, 'package.json'))('@supabase/supabase-js')
const env = {}
readFileSync(join(REPO, '.env.local'), 'utf-8').split('\n').forEach(l => { const m = l.match(/^([^#=]+)=(.*)$/); if (m) env[m[1].trim()] = m[2].trim() })
const post = {
  slug: 'most-read-articles-2026',
  title: "My 10 Most-Read Articles of 2026, and the Claims That Didn't Hold Up",
  meta_title: 'My Most-Read AI Commerce Articles of 2026, and What Held Up',
  excerpt: 'My ten most-read articles of 2026 were also some of my most confident. Six made a claim that did not hold up, and two more leaned on weak figures. Here is the list, and what changed.',
  meta_description: 'The 10 most-read theroberthu.com articles of 2026, ranked, and an honest check on which claims held up, which were corrected and what changes in 2027.',
  // The script refuses to insert if the cover is missing.
  og_image: '/images/blog/most-read-articles-2026.svg',
  category: 'E-commerce Strategy',
  tags: ['year in review', 'AI commerce', 'agentic commerce', 'Walmart Sparky', 'Amazon', 'corrections'],
  status: 'published',
  featured: false,
  read_time_minutes: 7,
  schema_json: {
    author: 'Robert Hu',
    has_faq_schema: false,
    key_findings: ["Six of my ten most-read 2026 articles made a claim that did not hold up. Two more rested on weak figures.", "Nine of the ten were about Amazon or Walmart.", "The articles that held up made narrow, dated claims. The ones that failed made sweeping ones.", "Every article on the list that did not hold now carries a dated note at the top."],
    related_posts: ['target-ask-target-ai-shopping-assistant-purchase-rate', 'albertsons-ai-planning-task-depth', 'walmart-agent-gateway-agent-profiles'],
    featured_image_alt: "My 10 most-read articles of 2026, and the claims that didn't hold up. A scorecard: 6 did not hold, 2 weak figures, 2 stand.",
  },
  published_at: new Date().toISOString(),
  content: `<p>I expected this to be a victory lap. I pulled the ten articles readers opened most on this site in 2026 and reread every one. Six made a claim that did not survive the year. Two more leaned on figures I should never have stated the way I did. Two came through clean.</p>

<p>How I ranked them: views from every source in Google Analytics, January 1 to December 28, counting only articles published in 2026. One explainer that would have ranked fourth is left out while I review it. Spring articles had more months to find readers, so the list leans early.</p>

<h2>The scorecard</h2>

<p class="scorecard-tally"><span class="verdict verdict-miss" data-icon="✕">Did not hold: 6</span><span class="verdict verdict-weak" data-icon="!">Weak figures: 2</span><span class="verdict verdict-stands" data-icon="✓">Stands: 2</span></p>

<div class="scorecard" role="list" aria-label="2026 scorecard: ten most-read articles and their status">
<div class="scorecard-card verdict-miss" role="listitem"><span class="scorecard-rank">01 · April 25</span><a class="scorecard-title" href="#item-1">Amazon joins the Universal Commerce Protocol</a><span class="verdict" data-icon="✕">Did not hold</span></div>
<div class="scorecard-card verdict-miss" role="listitem"><span class="scorecard-rank">02 · March 18</span><a class="scorecard-title" href="#item-2">Walmart puts Sparky inside ChatGPT</a><span class="verdict" data-icon="✕">Did not hold</span></div>
<div class="scorecard-card verdict-miss" role="listitem"><span class="scorecard-rank">03 · April 6</span><a class="scorecard-title" href="#item-3">Rufus and Sparky revenue claims</a><span class="verdict" data-icon="✕">Did not hold</span></div>
<div class="scorecard-card verdict-weak" role="listitem"><span class="scorecard-rank">04 · March 22</span><a class="scorecard-title" href="#item-4">Walmart passes 200,000 sellers</a><span class="verdict" data-icon="!">Weak figures</span></div>
<div class="scorecard-card verdict-miss" role="listitem"><span class="scorecard-rank">05 · April 12</span><a class="scorecard-title" href="#item-5">Ads inside Sparky</a><span class="verdict" data-icon="✕">Did not hold</span></div>
<div class="scorecard-card verdict-miss" role="listitem"><span class="scorecard-rank">06 · March 2</span><a class="scorecard-title" href="#item-6">Sparky's 35% higher order values</a><span class="verdict" data-icon="✕">Did not hold</span></div>
<div class="scorecard-card verdict-stands" role="listitem"><span class="scorecard-rank">07 · March 4</span><a class="scorecard-title" href="#item-7">Amazon splits variation reviews</a><span class="verdict" data-icon="✓">Stands</span></div>
<div class="scorecard-card verdict-weak" role="listitem"><span class="scorecard-rank">08 · February 19</span><a class="scorecard-title" href="#item-8">Optimizing listings for Rufus</a><span class="verdict" data-icon="!">Weak figure</span></div>
<div class="scorecard-card verdict-stands" role="listitem"><span class="scorecard-rank">09 · February 15</span><a class="scorecard-title" href="#item-9">Costco goes digital</a><span class="verdict" data-icon="✓">Stands</span></div>
<div class="scorecard-card verdict-miss" role="listitem"><span class="scorecard-rank">10 · May 14</span><a class="scorecard-title" href="#item-10">Rufus becomes Alexa for Shopping</a><span class="verdict" data-icon="✕">Did not hold</span></div>
</div>

<h2>The ten, one by one</h2>

<h3 id="item-1">1. Amazon joined the standard, not the open market</h3>
<p><span class="verdict verdict-miss" data-icon="✕">Did not hold</span></p>
<p><strong>What I wrote.</strong> <a href="/blog/amazon-joins-universal-commerce-protocol">Amazon joined the Universal Commerce Protocol Tech Council</a> in April, alongside Meta, Microsoft, Salesforce and Stripe, after months outside it. I called the walled garden debate over.</p>
<p><strong>What happened.</strong> On September 20, Amazon blocked Meta's Muse shopping agent from its store. Walmart later let the same agent shop within limits the customer sets in a Walmart account. Helping write a standard and letting outside agents into your own store turned out to be separate decisions. My current view is in <a href="/ai-commerce-2027">AI Commerce 2027</a>.</p>

<h3 id="item-2">2. Walmart pulled OpenAI's checkout, then opened its own door</h3>
<p><span class="verdict verdict-miss" data-icon="✕">Did not hold</span></p>
<p><strong>What I wrote.</strong> <a href="/blog/walmart-sparky-chatgpt-gemini">Walmart ended its test of OpenAI's Instant Checkout</a>, which converted at about a third of Walmart.com's rate, and put Sparky inside ChatGPT and Gemini instead. That reporting held up, and so did the idea that Walmart wanted to own the agent and rent the distribution. Then I concluded that Walmart would not let anyone else's AI sell Walmart products.</p>
<p><strong>What happened.</strong> On October 21, Walmart announced <a href="/blog/walmart-agent-gateway-agent-profiles">Agent Profiles and an invitation-only Agent Gateway beta</a>, a controlled path for outside agents to shop for customers.</p>

<h3 id="item-3">3. Two big numbers, too much certainty</h3>
<p><span class="verdict verdict-miss" data-icon="✕">Did not hold</span></p>
<p><strong>What I wrote.</strong> <a href="/blog/rufus-sparky-ai-revenue-impact">This article</a> treated two company figures as settling whether AI shopping assistants matter: Amazon's statement that Rufus was on pace for $10 billion in incremental annualized sales, and Walmart's statement that Sparky users spend 35% more per order.</p>
<p><strong>What happened.</strong> The figures are real company claims. The certainty was mine. By November, writing about <a href="/blog/target-ask-target-ai-shopping-assistant-purchase-rate">Target's AI shopping assistant</a>, I noted that Amazon had not published how it measured incremental sales, and I separated a higher purchase rate among assistant users from proof that the assistant caused the purchases.</p>

<h3 id="item-4">4. 200,000 sellers, nine months late</h3>
<p><span class="verdict verdict-weak" data-icon="!">Weak figures</span></p>
<p><strong>What I wrote.</strong> <a href="/blog/walmart-marketplace-200k-sellers">Walmart's marketplace had just passed 200,000 sellers</a>, roughly 60% of new sellers came from China, and U.S. brands competing on quality had an opening.</p>
<p><strong>What happened.</strong> Both figures were <a href="https://www.marketplacepulse.com/articles/walmart-marketplace-experiences-record-growth" target="_blank" rel="noopener noreferrer">Marketplace Pulse estimates</a>, not numbers Walmart published, and the milestone dated from June 2025, nine months before I wrote about it as news. The same firm had already <a href="https://www.marketplacepulse.com/articles/american-sellers-are-losing-walmart-to-china-too" target="_blank" rel="noopener noreferrer">reported Chinese sellers taking a growing share of Walmart's new sellers</a> and called that a concern for U.S. sellers, which cuts against my argument. Walmart's marketplace has <a href="https://www.marketplacepulse.com/articles/walmart-marketplace-growth-reaches-fastest-pace-in-years" target="_blank" rel="noopener noreferrer">grown quickly since</a>, but nothing I have seen shows whether U.S. brands in particular gained.</p>

<h3 id="item-5">5. Ads inside Sparky that were not live</h3>
<p><span class="verdict verdict-miss" data-icon="✕">Did not hold</span></p>
<p><strong>What I wrote.</strong> <a href="/blog/walmart-sparky-sponsored-prompts-ads">Sponsored Prompts in Sparky were live</a>, and here was how they were labeled, placed and bought. Amazon's assistant, I added, carried no ads.</p>
<p><strong>What happened.</strong> Walmart has said only that it tested its first ad formats tied to Sparky in fall 2025. And the Amazon line was wrong on the day it ran: Amazon's Sponsored Products and Sponsored Brands prompts had been generally available in the U.S. since March 25. This was a reporting error, not a forecast that aged, and it needed the largest correction on the list.</p>

<h3 id="item-6">6. The 35% that was not proof</h3>
<p><span class="verdict verdict-miss" data-icon="✕">Did not hold</span></p>
<p><strong>What I wrote.</strong> <a href="/blog/walmart-sparky-35-percent-higher-aov">Walmart's 35% higher order values</a> were the first hard revenue proof that AI shopping assistants increase sales.</p>
<p><strong>What happened.</strong> In August, writing about <a href="/blog/albertsons-ai-planning-task-depth">Albertsons</a>, I said I had been too quick to read it that way. Shoppers who choose to use a new feature may already differ from shoppers who don't, so a gap in spending between the two groups does not show that the assistant caused it.</p>
<blockquote><p>Walmart's figure stands. My word "proof" does not.</p></blockquote>

<h3 id="item-7">7. Amazon split variation reviews</h3>
<p><span class="verdict verdict-stands" data-icon="✓">Stands</span></p>
<p><a href="/blog/amazon-variation-reviews-2026">This one</a> explained Amazon's change to stop sharing reviews between variations that differ in function, announced January 7 with a rollout through May 31, and how to audit a catalog for it. A dated policy and a checklist. Nothing in it depended on a forecast.</p>

<h3 id="item-8">8. Rufus optimization, minus the 13%</h3>
<p><span class="verdict verdict-weak" data-icon="!">Weak figure</span></p>
<p><strong>What I wrote.</strong> <a href="/blog/amazon-rufus-optimization">Listings should answer the questions shoppers ask</a> rather than chase keywords, and Rufus already handled more than 13% of Amazon searches.</p>
<p><strong>What happened.</strong> The 13% was a <a href="https://www.intentwise.com/blog/explained-advertising-on-amazons-rufus" target="_blank" rel="noopener noreferrer">third-party estimate from October 2024</a>; Amazon has not published a figure. Amazon retired the Rufus name on May 13. The advice about answering shoppers' questions does not depend on the number.</p>

<h3 id="item-9">9. Costco went digital</h3>
<p><span class="verdict verdict-stands" data-icon="✓">Stands</span></p>
<p><a href="/blog/costco-digital-ecommerce-strategy">This article</a> read a Costco quarter in which digitally enabled comparable sales grew 20.5%, alongside a digital wallet and AI inventory tools. Reporting with a modest argument attached: the last big holdout was moving online. I have not returned to Costco since.</p>

<h3 id="item-10">10. Rufus became Alexa for Shopping, and $10 billion got rounded up</h3>
<p><span class="verdict verdict-miss" data-icon="✕">Did not hold</span></p>
<p><strong>What I wrote.</strong> <a href="/blog/rufus-alexa-for-shopping-rebrand-marketplace-sellers">Amazon retired the Rufus name on May 13</a> and folded the assistant into Alexa for Shopping across the Amazon app, Amazon.com and Echo Show devices. That reporting stands. I also wrote that Rufus had already driven $10 billion in incremental sales.</p>
<p><strong>What happened.</strong> Amazon's own claim was that Rufus was on pace for that figure in annualized sales. I repeated the mistake from item 3 and made it bigger.</p>

<h2>What the list says</h2>

<p><strong>Readers came for the biggest platforms.</strong> Nine of the ten are about Amazon or Walmart. Most were about a platform making a visible move: a checkout pulled, a standard joined, a number on an earnings call.</p>

<p><strong>The biggest claims aged worst.</strong> Five of the six articles that did not hold made a sweeping statement: a debate settled, a garden opened, a door closed, a proof found, a number banked. The sixth was a plain reporting error. The articles that stand made narrow claims: here is a policy, here is a quarter, here is a checklist.</p>

<p><strong>Company figures are not causal evidence.</strong> The biggest change in how I write traces to items 3 and 6. Whether an assistant caused the spending is a separate question from whether its users spend more, and neither Amazon nor Walmart has published an answer.</p>

<blockquote><p>A retailer reporting that assistant users spend more is telling you about the users.</p></blockquote>

<p>That is why <a href="/ai-commerce-2027">AI Commerce 2027</a> says: "Infrastructure exists. Adoption evidence does not."</p>

<p><strong>Corrections belong on the original article.</strong> Items 1, 2 and 5 already said so at the top, with a date and a link to what replaced them. Before publishing this, I added the same kind of note to items 3, 4, 6, 8 and 10. A reader who lands on an old article from search should not need this list to find the current view.</p>

<h2>How I'll read company AI numbers in 2027</h2>

<p>I will keep covering platform moves quickly, because that is what readers read most. I will write them with less certainty. Before a company's figure goes into an article, it has to pass four checks:</p>

<div class="callout-box">
<p class="callout-label">Four checks for any company AI figure</p>
<ol>
<li><strong>Who measured it.</strong> If the company that benefits published the number, say so, and say whether it published the method.</li>
<li><strong>Compared with whom.</strong> Users who chose a feature are not a fair comparison group for users who did not.</li>
<li><strong>Caused, or moved together.</strong> A higher purchase rate among assistant users is not proof the assistant caused the purchases.</li>
<li><strong>Dated and sourced.</strong> Every figure gets a date and a link to where it first appeared, not to where I last saw it repeated.</li>
</ol>
</div>

<p>Which 2026 claim, on this site or anywhere else, do you expect to look different a year from now?</p>`,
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
