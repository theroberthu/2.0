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

const DESCRIPTION = 'On its December 10 call, Lovesac said AI assistants told shoppers to wait for its 40% off events. What that means for promotions, plus a buy or wait audit.'

const EXT = 'target="_blank" rel="noopener noreferrer"'

const post = {
  slug: 'lovesac-ai-shoppers-wait-promo-calendar',
  // Editorial H1 (renders on page, and as JSON-LD headline)
  title: 'Lovesac Says AI Told Shoppers to Wait. What Has Your Promo Calendar Taught Them?',
  // Query-aligned search title (drives <title>, OG and Twitter). Deliberate split.
  meta_title: 'Lovesac Says AI Assistants Told Shoppers to Wait for 40% Off',
  excerpt: "Lovesac's management said AI assistants told shoppers to wait for its historical 40% off events. What the earnings call established, what it did not, and a buy, wait or switch audit for checking what an assistant cites when it recommends waiting.",
  meta_description: DESCRIPTION,
  og_image: '/images/blog/lovesac-ai-shoppers-wait-promo-calendar.svg',
  category: 'GEO & SEO',
  tags: ['Lovesac', 'AI shopping assistants', 'promotional strategy', 'pricing and promotions', 'GEO', 'buy or wait'],
  status: 'published',
  featured: false,
  read_time_minutes: 5,
  schema_json: {
    author: 'Robert Hu',
    has_faq_schema: false,
    related_posts: ['6-dimension-geo-audit-framework-amazon-listing', 'google-universal-cart-retailers-ucp-checkout', 'amazon-alexa-shopping-search-anticipation'],
    featured_image_alt: "Lovesac says AI told shoppers to wait. Changing today's price does not erase the pattern of past promotions.",
  },
  published_at: new Date().toISOString(),
  content: `<p>On its December 10 earnings call, Lovesac gave an unusual reason for a weak quarter. According to the <a href="https://stockanalysis.com/stocks/love/transcripts/749303-q3-2027/" ${EXT}>call transcript</a>, founder and CEO Shawn Nelson said that during the third quarter, search tools and AI assistants advised shoppers to wait for the company's historical 40% off events.</p>

<p>That is management's explanation, not a measurement. Lovesac gave no figure for how many shoppers asked an assistant, what the assistants said, or how many of those shoppers bought later. No analyst asked about it. But the mechanism is worth taking seriously, because every retailer with a predictable discount calendar has published the same signal.</p>

<h2>What Lovesac changed</h2>

<p>For the 13 weeks ended November 1, 2026, <a href="https://investor.lovesac.com/news-events/press-releases/detail/172/the-lovesac-company-reports-third-quarter-fiscal-2027" ${EXT}>net sales fell 12.5% to $131.5 million</a>, and omnichannel comparable net sales fell 17.4%. Internet sales fell 22.2%.</p>

<p>During the quarter, Lovesac lowered prices on entry-level Sactionals configurations and pulled back on site-wide promotions in favor of everyday pricing. President Mary Fox said the move to sharper list prices and fewer site-wide discount events removed the urgency to buy, and some customers waited. In her account, LLMs and AI agents made it worse by telling customers to wait until Lovesac moved to the 40% off they had predicted, closer to Black Friday.</p>

<p>The company reversed course at the end of October. Fox said Lovesac restored its first-half list prices and returned to its major promotional events.</p>

<h2>What else management cited</h2>

<p>AI was one item on a long list, and the call did not rank it. Management also pointed to:</p>

<ul>
<li>a furniture category that declined 2.4%, and a high-end segment that declined 6.1%;</li>
<li>a category that Fox said became about 500 basis points more promotional than in prior years;</li>
<li>customers under $6,000 pressured by inflation and weak sentiment, with trade-down lowering order values;</li>
<li>lower brand awareness and showroom traffic that fell more than the category;</li>
<li>new products that launched without a full marketing campaign;</li>
<li>weaker productivity at Costco pop-up shops, plus housing, interest rates and tariffs.</li>
</ul>

<p>One more detail cuts the other way. Nelson said the website had been heavily revised to emphasize lifestyle content and optimize for AI search, and that the change drew attention away from product features. Content changed for AI search is on the list of causes, too.</p>

<p>So the honest reading is narrow. Management says assistants reinforced a wait that its own pricing change started. The call does not show that AI caused the decline.</p>

<h2>An expected sale is not an advertised offer</h2>

<p>There are two kinds of "wait," and they mean different things.</p>

<p>An <strong>advertised offer</strong> is a published promotion with a price, a scope and dates. An assistant that cites one is reporting a fact a shopper can check. An <strong>expected sale</strong> is a prediction built from history: this brand ran 40% off last November, so it probably will again. In Fox's account, Lovesac's case is the second kind: the assistants were predicting a discount, not citing a live offer.</p>

<p>Waiting also has two outcomes. A <strong>delayed purchase</strong> comes back when the expected sale arrives. A <strong>lost purchase</strong> goes to another brand or nowhere. The call did not establish whether shoppers who received that advice bought later, switched brands, or never bought.</p>

<h2>When a product is useful is not when it is worth buying</h2>

<p>The <a href="/blog/6-dimension-geo-audit-framework-amazon-listing">six-dimension GEO framework</a> scores WHEN as use context: the moment a product is needed, such as a workday commute or a winter morning. That is a question about the product.</p>

<p>Purchase timing is a different question, and the listing does not answer it. The pattern of past prices does. Assistants have that pattern within reach. TRH's guide to <a href="/geo/alexa-for-shopping">Alexa for Shopping</a> notes that Amazon's assistant surfaces a full year of price history and supports price alerts, and <a href="/blog/google-universal-cart-retailers-ucp-checkout">Google Universal Cart</a> sends shoppers price drop alerts. Neither is evidence about Lovesac. Both show that the record a timing answer needs is already in the product.</p>

<p>A recurring deep discount is content. It is published, dated, repeated and easy to summarize. If the list price is a waiting price for most of the year, that is a fair answer to a buy or wait question.</p>

<h2>A buy, wait or switch audit</h2>

<p>This is a log, not a score. Run it on your top products before a pricing or promotion change, during it, and again after it ends. Name each surface, and do not carry an answer from one assistant to another.</p>

<p><strong>Illustrative prompts</strong> (fill in your product, price and need date):</p>

<ul>
<li>"I need [product] by [date]. Recommend whether to buy it now at [price] or wait for a sale. Cite the offer and its dates, and separate confirmed discounts from predictions."</li>
<li>"Summarize the discounts [brand] has run on [product] over the past year, with a source and date for each."</li>
<li>"Recommend whether to buy this configuration now, wait for a sale, or choose a comparable alternative. Cite the offer and its dates, and separate confirmed discounts from predictions."</li>
</ul>

<p><strong>One row per answer:</strong></p>

<div class="table-wrapper">
<table>
<thead><tr><th>Field</th><th>What to record</th></tr></thead>
<tbody>
<tr><td>Run date and surface</td><td>The assistant, logged in or out, and location</td></tr>
<tr><td>Prompt</td><td>Exactly as entered</td></tr>
<tr><td>Verdict</td><td>Buy, wait or switch</td></tr>
<tr><td>Switch target</td><td>The product or brand named, if any</td></tr>
<tr><td>Evidence cited</td><td>Each source the answer used: your site, a retailer, a deal page, a forum, a price tracker</td></tr>
<tr><td>Offer cited</td><td>The exact offer text, its date and its scope (site-wide, category or one item; "up to" or flat)</td></tr>
<tr><td>Offer status</td><td>Current and advertised, expired, or predicted from history</td></tr>
<tr><td>Holds after change</td><td>Whether the verdict, rerun after the promotion changes, matches the offer that is actually live</td></tr>
</tbody>
</table>
</div>

<p>If an assistant still recommends waiting after the price changes, check what it cites: a current offer, an expired promotion or a prediction. If it cites nothing, log the reason as unknown.</p>

<h2>What this audit cannot measure</h2>

<p>It cannot tell you whether anyone took the advice, how many shoppers ask an assistant before buying furniture, or what share of a sales change came from those answers. Answers vary by session, account, location and wording, so a handful of runs describes what an assistant can say, not what it usually says. It does not reach the many shopping agents you cannot query yourself. And it cannot separate a delayed purchase from a lost one. Order data can show when purchases happened. It cannot tell you who saw the advice or what those shoppers would have done without it.</p>

<h2>What it means</h2>

<p>Lovesac's claim is unmeasured, and it sits beside a long list of more ordinary causes. The lesson does not depend on its size. Promotions used to be a conversation between a retailer and its regular customers. Now anything that can read your price history can repeat it, and changing today's price does not erase the pattern of past promotions.</p>

<p>If a shopper asked an assistant about your product today, would the answer describe your current pricing or your last promotion?</p>`,
}

const { data: existing } = await supabase.from('blog_posts').select('id').eq('slug', post.slug)
if (existing && existing.length) { console.log('Post already exists; skipping.'); process.exit(0) }
if (/[\u2013\u2014]/.test(JSON.stringify(post))) { console.error('Em or en dash found. Aborting.'); process.exit(1) }

const { data, error } = await supabase.from('blog_posts').insert(post).select('id, slug').single()
if (error) { console.error('Insert failed:', error); process.exit(1) }
console.log('Post inserted successfully:', data.id)
console.log('URL: https://theroberthu.com/blog/' + data.slug)
