// Inserts /blog/amazon-instinct-ai-agent-alexa-for-shopping (Release 2.49). Dry run by default; --apply inserts.
// Copy approved by Robert ("Ship it", 2026-12-21) from Content/drafts round 2.
import { createRequire } from 'module'
import { readFileSync, existsSync } from 'fs'
import { join } from 'path'
const REPO = process.env.TRH_REPO || process.cwd()
const { createClient } = createRequire(join(REPO, 'package.json'))('@supabase/supabase-js')
const env = {}
readFileSync(join(REPO, '.env.local'), 'utf-8').split('\n').forEach(l => { const m = l.match(/^([^#=]+)=(.*)$/); if (m) env[m[1].trim()] = m[2].trim() })
const EXT = 'target="_blank" rel="noopener noreferrer"'
const post = {
  slug: 'amazon-instinct-ai-agent-alexa-for-shopping',
  title: "Amazon Lets an Outside AI Agent In. But It Still Controls the Checkout.",
  meta_title: 'Amazon and Instinct: What an Outside AI Agent Can Do on Amazon',
  excerpt: "Amazon will now distribute its shopping intelligence through another company's agent. Instinct can show picks from Alexa for Shopping, but the account and the checkout stay with Amazon.",
  meta_description: 'Instinct can recommend Amazon products in iMessage and RCS through Alexa for Shopping, but checkout stays on Amazon. How it compares with Walmart and Muse.',
  // The script refuses to insert if the cover image is missing.
  og_image: '/images/blog/amazon-instinct-ai-agent-alexa-for-shopping.svg',
  category: 'E-commerce Strategy',
  tags: ['Amazon', 'Instinct', 'Alexa for Shopping', 'Shopping MCP', 'Walmart', 'Meta Muse', 'AI shopping agents', 'agentic commerce'],
  status: 'published',
  featured: false,
  read_time_minutes: 5,
  schema_json: {
    author: 'Robert Hu',
    has_faq_schema: false,
    related_posts: ['walmart-agent-gateway-agent-profiles', 'amazon-ai-walled-garden', 'amazon-world-product-graph-ai-shopping'],
    featured_image_alt: 'Amazon lets an outside AI agent in, but it still controls the checkout. Amazon gave Instinct distribution and kept the rest.',
  },
  published_at: new Date().toISOString(),
  content: `<p>On December 21, <a href="https://www.aboutamazon.com/news/retail/amazon-instinct-alexa-for-shopping" ${EXT}>Amazon and Instinct announced</a> that Instinct, a personal AI assistant that people text or call, can now recommend products from Amazon's store. U.S. users get the picks inside iMessage and RCS chats. Instinct cannot buy them. A shopper who wants an item follows a link to Amazon's app or website and checks out there.</p>

<p>Amazon blocked Meta's Muse agent in September, saying the agent did not identify itself while browsing, and its lawsuit against Perplexity over the Comet agent continues. Instinct is Amazon's first known deal with an outside AI shopping agent, and it does not need to browse Amazon's site. It asks Amazon's assistant, over a connection Amazon built.</p>

<p>The deal does not open Amazon's marketplace to agents. It shows something more consequential: Amazon is willing to distribute its shopping intelligence through another company's agent without transferring control of checkout. That is selective permission, not universal exclusion. In March, I wrote that <a href="/blog/amazon-ai-walled-garden">no outside agent had authorized access to Amazon's shopping environment</a>. That is no longer accurate as written.</p>

<h2>What Instinct can and cannot do on Amazon</h2>

<ul>
<li><strong>Recommendations come through Amazon's assistant.</strong> Instinct combines what it knows about the user with Alexa for Shopping, the assistant Amazon formed in May by combining Rufus and Alexa+. Amazon products may appear when a conversation turns to shopping, and users can tell Instinct where they prefer to shop.</li>
<li><strong>The agents talk to each other.</strong> Amazon says the connection runs agent to agent through its Shopping Model Context Protocol, or Shopping MCP. It published no documentation and did not say whether other agents will get access.</li>
<li><strong>No Amazon account to browse.</strong> Instinct users see Amazon recommendations without signing in or linking an account. To buy, they must be logged in to Amazon.</li>
<li><strong>Checkout stays on Amazon.</strong> Users can ask Instinct to swap or remove items, then follow a link to Amazon to complete the purchase. Instinct does not place the order.</li>
<li><strong>U.S. only.</strong> Amazon says the feature is available to all U.S. Instinct users.</li>
<li><strong>Sponsored items, by GeekWire's account.</strong> Amazon's announcement does not mention advertising. <a href="https://www.geekwire.com/2026/amazon-strikes-ai-shopping-deal-with-instinct-keeps-the-checkout/" ${EXT}>GeekWire reports</a> that the recommendations Instinct shows will include sponsored items, and that shoppers who click through see Amazon's usual sponsored content. <a href="https://advertising.amazon.com/library/news/agentic-shopping-advertising" ${EXT}>Amazon Ads said in June</a> that existing sponsored ads campaigns are automatically eligible to serve in Alexa for Shopping. Amazon has not disclosed how sponsorship affects which products Instinct recommends, which sellers' ads are eligible to appear there, or how those ads are attributed.</li>
</ul>

<p>Also undisclosed: the financial terms, whether third-party sellers' listings are treated differently from Amazon's own, whether sellers or advertisers can opt out, how sponsored picks are labeled inside Instinct, and how many people use it. Amazon announced no new fees for sellers.</p>

<h2>Five layers, five different answers</h2>

<p>"Access" hides several separate decisions. Pulling them apart shows what Amazon gave away and what it kept.</p>

<div class="table-wrapper">
<table>
<thead><tr><th>Layer</th><th>Instinct on Amazon</th><th>Muse on Walmart</th></tr></thead>
<tbody>
<tr><td>Distribution</td><td>Instinct's chats in iMessage and RCS</td><td>Meta's Muse assistant</td></tr>
<tr><td>Recommendation</td><td>Instinct draws products from Amazon's store through Alexa for Shopping</td><td>Walmart finds products from the list Muse passes it</td></tr>
<tr><td>Agent access</td><td>Agent to agent through Shopping MCP, with no account access</td><td>Walmart's Agent Gateway, with an Agent Profile in the customer's account</td></tr>
<tr><td>Customer relationship</td><td>No Amazon account needed until checkout</td><td>Customer signs in to Walmart and sets a spending limit</td></tr>
<tr><td>Transaction execution</td><td>The shopper checks out on Amazon</td><td>Checkout happens in the Muse chat, with a card saved at Walmart</td></tr>
</tbody>
</table>
</div>

<p>Amazon gave Instinct distribution and kept the rest. Its shopping intelligence now reaches people in a place Amazon does not own. Amazon's assistant supplies the products, Amazon owns the account and Amazon runs the checkout, so the purchase and what Amazon learns from it stay with Amazon.</p>

<h2>Walmart drew the line in a different place</h2>

<p>The comparison with Walmart's <a href="/blog/walmart-agent-gateway-agent-profiles">Agent Profiles</a> is closer than open versus closed. On November 24, <a href="https://corporate.walmart.com/news/2026/11/black-friday-deals-with-meta-muse" ${EXT}>Walmart let Muse shop</a> its Black Friday deals. Muse passes the shopper's list to Walmart's Agent Gateway, and in Walmart's words, "Walmart then does the shopping." Neither retailer has said how the outside agent orders or presents what it receives.</p>

<p>The difference is execution. At Walmart, the shopper signs in, sets up an Agent Profile with a spending limit, can approve purchases and sees which orders the agent placed. The purchase is then completed inside the Muse conversation. At Amazon, the shopper completes it on Amazon.</p>

<p>Instinct can complete purchases elsewhere. In October, <a href="https://www.shopify.com/news/fall-26-edition-merchant" ${EXT}>Shopify announced</a> Shop Pay checkout inside personal agents, starting with Muse, Claude Duet and Instinct. The announced Amazon integration stops at the checkout handoff. Neither company has said why it was built that way.</p>

<p>Walmart says it plans to bring more apps and agents to its gateway. Amazon has named no other partners. GeekWire reports that Amazon CEO Andy Jassy said in a Stratechery interview last week that Amazon was talking with the general-purpose assistants, was well along with a couple, and would need the right exchange of value. One deal fits that description. It does not establish a policy.</p>

<h2>What sellers and brands should take from it</h2>

<p><strong>Your Amazon listing can now reach a shopper inside someone else's assistant, but Amazon's assistant does the reading.</strong> The data that feeds Alexa for Shopping is the data Instinct users see. It is the same reason I argued that Amazon's <a href="/blog/amazon-world-product-graph-ai-shopping">World Product Graph</a> would make Amazon's view of products harder for outside agents to ignore.</p>

<p><strong>Do not plan for agent checkout on Amazon.</strong> The integration hands off to Amazon. Nothing announced lets an outside agent place an Amazon order.</p>

<p><strong>Ask about attribution.</strong> Amazon has not said whether sales that started in Instinct will be reported separately. If they arrive as ordinary Amazon orders, sellers will have no way to tell whether the channel matters.</p>

<p><strong>For retailers, the pattern is reusable.</strong> Distribute your shopping intelligence through other agents, and keep the account and the checkout. It is the pattern I track in <a href="/ai-commerce-2027">AI Commerce 2027</a>: retailers are granting access one relationship at a time, on terms they control.</p>

<h2>What to watch</h2>

<p>Whether a second agent gets Shopping MCP access, and on what terms. Whether Amazon publishes documentation for it. Whether sponsored picks inside Instinct are labeled as ads. Whether Instinct ever completes an Amazon purchase, or Amazon keeps the handoff. And whether either company reports usage, which neither did at launch.</p>

<p>Amazon has shown it will let an outside agent recommend. Will it ever let one buy?</p>`,
}
if (/[\u2013\u2014]/.test(JSON.stringify(post))) { console.error('Em or en dash found.'); process.exit(1) }
console.log(post.slug, '| words', post.content.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length, '| description', post.meta_description.length, '| meta title', post.meta_title.length)
if (!process.argv.includes('--apply')) { console.log('Dry run. Pass --apply to insert.'); process.exit(0) }
if (!existsSync(join(REPO, 'public', post.og_image))) { console.error('Cover image missing. Aborting.'); process.exit(1) }
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY)
const { data: existing } = await supabase.from('blog_posts').select('id').eq('slug', post.slug).maybeSingle()
if (existing) { console.error('Slug already exists. Aborting.'); process.exit(1) }
const { data, error } = await supabase.from('blog_posts').insert(post).select('id, slug').single()
if (error) { console.error('Insert failed:', error); process.exit(1) }
console.log('Inserted', data.slug)
