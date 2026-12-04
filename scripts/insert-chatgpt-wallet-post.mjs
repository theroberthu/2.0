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

const DESCRIPTION = "ChatGPT Wallet lets a dot pay after the shopper approves with Face ID or Touch ID. How the token reaches the merchant's checkout, and what can still fail."

const EXT = 'target="_blank" rel="noopener noreferrer"'

const post = {
  slug: 'chatgpt-wallet-agent-checkout-merchant',
  // Editorial H1 (renders on page, and as JSON-LD headline)
  title: 'ChatGPT Wallet Moves Approval Into the Conversation. Checkout Still Belongs to the Merchant.',
  // Query-aligned search title (drives <title>, OG and Twitter). Deliberate split.
  meta_title: 'ChatGPT Wallet Explained: How Agent Purchases Reach Checkout',
  excerpt: "ChatGPT Wallet lets a dot, one of ChatGPT's proactive assistants, pay through a merchant's existing checkout after the shopper approves the purchase request with Face ID or Touch ID. The issuer still decides whether to authorize the payment, and the merchant still decides whether to accept the order.",
  meta_description: DESCRIPTION,
  og_image: '/images/blog/chatgpt-wallet-agent-checkout-merchant.svg',
  category: 'E-commerce Strategy',
  tags: ['ChatGPT Wallet', 'OpenAI', 'ChatGPT dots', 'agentic checkout', 'network tokens', 'Web Bot Auth', 'agentic commerce'],
  status: 'published',
  featured: false,
  read_time_minutes: 5,
  schema_json: {
    author: 'Robert Hu',
    has_faq_schema: false,
    related_posts: ['chatgpt-shopping-pullback-sellers', 'ai-checkout-interface-commerce-infrastructure', 'openai-business-hub-chatgpt-business-agents'],
    featured_image_alt: 'ChatGPT Wallet: the shopper approves in the conversation, the dot submits through the merchant checkout, and the merchant confirms',
  },
  published_at: new Date().toISOString(),
  content: `<p>On November 13, OpenAI <a href="https://openai.com/index/introducing-chatgpt-wallet/" ${EXT}>introduced ChatGPT Wallet</a>, built with American Express, Chase, Mastercard and Visa. It launched inside dots, ChatGPT's proactive assistants, for U.S. Pro subscribers. On December 2, <a href="https://www.americanexpress.com/en-us/newsroom/technology-innovation/chatgpt-wallet-expands-to-more-amex-card-members/" ${EXT}>American Express said</a> Wallet was rolling out to eligible U.S. Plus subscribers with access to dots, and OpenAI's help center says dots are reaching Plus gradually.</p>

<p>The easy reading is that ChatGPT can now buy things. The documentation describes something narrower. Wallet moves the shopper's approval into the conversation. After approval, Wallet supplies a substitute payment credential. The dot submits it through the merchant's existing checkout, where payment and order checks still apply.</p>

<h2>Where Wallet works, and where it does not</h2>

<p>Wallet is a dots feature. <a href="https://help.openai.com/en/articles/20001654-making-purchases-with-chatgpt-wallet" ${EXT}>OpenAI's help center</a> says it is not available in Chat, Work or standalone Codex threads, so an ordinary ChatGPT conversation cannot pay. It is also separate from the Business Agents in <a href="/blog/openai-business-hub-chatgpt-business-agents">OpenAI Business Hub</a>, which a business publishes and which cannot complete purchases. A Business Agent speaks for the store. A dot with Wallet acts for the shopper.</p>

<h2>Four steps, four different decisions</h2>

<p>The documentation splits a Wallet purchase into four steps with distinct responsibilities.</p>

<p><strong>1. The shopper approves.</strong> The dot prepares the order, and Wallet shows the merchant, items, total, selected card and any recurring-payment terms. The shopper approves with Face ID, Touch ID or a similar check. <a href="https://openai.com/policies/chatgpt-wallet-terms/" ${EXT}>The Wallet terms</a> limit that approval to the merchant, items, amount, card, recipient and delivery details shown.</p>

<p><strong>2. A substitute credential is issued.</strong> After approval, OpenAI says the payment network provides a payment token with its own card number, security code and expiration date. <a href="https://learn.chatgpt.com/commerce/guides/accept-payments" ${EXT}>OpenAI's merchant guide</a> says the business receives a network token, not the full card number, and that the shopper's consent covers only that transaction. The merchant may not reuse or save it for a separate purchase.</p>

<p><strong>3. The order goes through the merchant's checkout.</strong> The dot fills in the merchant's existing checkout from ChatGPT's cloud browser. The merchant guide says no Wallet-specific integration is required.</p>

<p><strong>4. The merchant confirms, or does not.</strong> Under the terms, the issuer "decides whether to authorize the transaction," and the merchant decides whether to accept and fulfill the order. The help center tells shoppers that "Ready to check out" means only that their approval is complete. It "does not confirm that the merchant has placed your order."</p>

<p><strong>The shopper approves, the dot submits, and the merchant confirms.</strong> The issuer's payment authorization is a separate decision: approval is not authorization, and authorization is not acceptance. A shopper can approve a purchase the issuer declines. An issuer can authorize a charge the merchant's risk review later cancels, which OpenAI's announcement names as a risk for legitimate agent purchases.</p>

<h2>How this differs from Instant Checkout</h2>

<p>When OpenAI <a href="https://openai.com/index/buy-it-in-chatgpt/" ${EXT}>launched Instant Checkout</a> in September 2025, it ran on the Agentic Commerce Protocol, built with Stripe. ChatGPT sent order details to the merchant's backend through the protocol. The merchant accepted or declined the order and processed payment through its existing provider. Merchants applied, integrated and paid a fee on completed purchases.</p>

<p>In March, OpenAI <a href="https://openai.com/index/powering-product-discovery-in-chatgpt/" ${EXT}>said</a> the first version lacked the flexibility it wanted. It shifted its focus to product discovery and let merchants use their own checkout, while keeping ChatGPT apps open to merchants that wanted deeper integrations. I covered <a href="/blog/chatgpt-shopping-pullback-sellers">that pullback</a> at the time.</p>

<p>The merchant was merchant of record in both models. The Wallet terms say it plainly: "The merchant is the seller and merchant of record." What changed is where the integration lives. Instant Checkout asked the merchant to build an endpoint for the agent. Wallet treats the merchant's existing checkout page as the endpoint. That is why no integration is required, and why a merchant may not know an agent was involved unless its systems look for the signals. I could not find a merchant fee in the Wallet documentation.</p>

<h2>Approval today, delegation later</h2>

<p>The current Wallet flow requires biometric approval for each purchase request.</p>

<p>The terms already leave room for more. They say the user must approve each purchase "or grant ChatGPT the authority to approve each purchase in advance." OpenAI's announcement says it expects users, over time, to delegate purchases within spending limits, categories or time periods. OpenAI does not document advance delegation as available today.</p>

<h2>No integration is not the same as every checkout working</h2>

<p>The help center warns that Wallet may not complete checkout at every store, and OpenAI's announcement says some sites may block it unintentionally. The merchant guide explains why: risk systems tuned to detect bots can flag ChatGPT's cloud browser and cause purchases to fail.</p>

<p>The fixes OpenAI offers are optional. It is starting to relay signals such as IP-derived country, locale and time zone in the standard Forwarded HTTP header, and says they may vary by site during the rollout. It signs cloud browser requests with Web Bot Auth, which Akamai, Cloudflare, HUMAN and Vercel verify automatically, though its access page asks merchants to email OpenAI to ensure signatures arrive consistently. A signature identifies where the traffic came from. It does not prove the shopper approved the order.</p>

<p>The same page says OpenAI does not yet offer site owners a setting to require an additional human confirmation through ChatGPT. Merchants can still run their own checks and reject an order.</p>

<p>In August I argued that <a href="/blog/ai-checkout-interface-commerce-infrastructure">the checkout page can disappear while the checkout system does more work</a>. Here the page stays. Software fills it in, and the inventory, tax, fraud and order work behind it still has to succeed.</p>

<h2>A test plan with three separate outcomes</h2>

<p><strong>Reaching checkout.</strong> In CDN and firewall logs, look for verified ChatGPT browser requests. Where available, use Forwarded headers as risk context, not as proof of origin. Count how many reach cart and checkout pages, and where they stop: a block, a challenge or a timeout.</p>

<p><strong>Payment approved or declined.</strong> Ask your processor which signals, if any, identify Wallet payments. A Payment Account Reference can link a token to the underlying payment account; it does not identify a Wallet purchase. Separate issuer declines from merchant risk declines.</p>

<p><strong>Order confirmed or canceled.</strong> In the order system, count confirmed orders, orders later canceled by risk review, and authorizations with no order behind them. OpenAI tells shoppers who see a pending charge after a failed checkout to contact the merchant before trying again, so customer service may hear about these first. Watch for duplicate orders from retries.</p>

<p>Keep the three counts apart. Agent sessions at checkout are not payments, and approved payments are not orders.</p>

<h2>What it means</h2>

<p>Wallet fits the pattern tracked in <a href="/ai-commerce-2027">AI Commerce 2027</a>: AI platforms take more of the interface while the merchant stays the seller. OpenAI has disclosed no volume, merchant count or conversion data, and Wallet is limited to eligible U.S. users with a dot, a supported device and a supported card. The shopper now approves in ChatGPT. The issuer, the merchant's risk systems and the order system still decide what happens next.</p>

<p>When a shopper says their dot bought something and your order system has no record of it, which of your logs will show where it stopped?</p>`,
}

const { data: existing } = await supabase.from('blog_posts').select('id').eq('slug', post.slug)
if (existing && existing.length) { console.log('Post already exists; skipping.'); process.exit(0) }
if (/[–—]/.test(JSON.stringify(post))) { console.error('Em or en dash found. Aborting.'); process.exit(1) }

const { data, error } = await supabase.from('blog_posts').insert(post).select('id, slug').single()
if (error) { console.error('Insert failed:', error); process.exit(1) }
console.log('Post inserted successfully:', data.id)
console.log('URL: https://theroberthu.com/blog/' + data.slug)
