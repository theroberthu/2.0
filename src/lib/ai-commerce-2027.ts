/**
 * Content model for the /ai-commerce-2027 living research page.
 *
 * This file holds the page's editorial content so the route stays a thin
 * renderer. The copy is the Board-approved October 2026 refresh
 * (Content/pages/ai-commerce-2027-refresh.md). To update the page during 2027:
 * edit LAST_UPDATED (and STATIC_LAST_MODIFIED.aiCommerce2027 in sitemap.ts),
 * add rows to EVIDENCE_TRACKER, and revise the relevant SHIFT fields. No layout
 * changes should be needed for a routine update.
 */

export const PUBLISHED = '2026-09-21'
export const LAST_UPDATED = '2026-12-27'
export const READING_MINUTES = 25

export const HEADLINE = 'AI Commerce 2027'
export const DEK = "How the commerce operating model changes when software can act."
/** JSON-LD headline: H1 plus dek, so the structured headline is descriptive. */
export const SCHEMA_HEADLINE = 'AI Commerce 2027: How the Commerce Operating Model Changes When Software Can Act'

/** Protected sentence (docs/00_WEBSITE_OPERATING_SYSTEM.md). Stays in the opening until adoption data makes it false. */
export const PROTECTED_LINE = 'Infrastructure exists. Adoption evidence does not.'

/** Inline link used in evidence notes and source lines. Internal hrefs start with "/". */
export type Ref = { label: string; href: string }

/** "The short version": five one-sentence findings. */
export const SHORT_VERSION: string[] = [
  "AI commerce starts when software is given authority to act inside a commercial system, such as placing an order or changing a price. AI that only helps a person decide is AI-assisted ecommerce.",
  "Software can now act at every layer of the stack. The first figures from platforms put agent orders well below 1% of the total, and the only published comparison of checkout inside an AI surface against a merchant's own checkout favored the merchant.",
  "Software is getting write access to the merchant's business faster than to the shopper's wallet. It can already reprice, restock, reallocate ad budgets and send campaigns, while every agent purchase I can verify still needs a person's approval or a rule the person set in advance.",
  "Who shows the checkout and who owns the order are now separate questions. In every architecture shipped so far, the merchant stays merchant of record, however much of the purchase screen it gives up.",
  "The constraint for 2027 is authority design, not model capability: who is acting, for whom, with what permission, what record is kept, and how the result is measured."
]

/** "What AI commerce means". Entries 1 and 2 are the two definitions. */
export const DEFINITION_INTRO: string = "Most of what gets called AI commerce is AI-assisted ecommerce. The line between them is who has the authority to act, not how advanced the AI is."
export const DEFINITIONS: { term: string; text: string }[] = [
  { term: 'AI-assisted ecommerce', text: "AI-assisted ecommerce is commerce where AI helps a person decide or perform a task, and the person still takes the action. Recommendations, search summaries, generated product copy, analytics, merchandising suggestions and customer service drafts all sit here. The work gets faster, and the person stays accountable." },
  { term: 'AI commerce', text: "AI commerce is commerce where software receives enough authority to act inside the commercial system. Assembling a cart, initiating checkout, completing a purchase after approval, changing a price, reallocating an ad budget, sending a campaign or processing a return all sit here. The software is a participant, not an interface a person operates." },
]
export const DEFINITION_AFTER: string[] = [
  "A feature that writes a better product description is not AI commerce, however capable the model behind it. A feature that changes the live price is, however simple the rule behind it.",
  "Authority comes in five steps. Software that answers tells a person something. Software that recommends proposes a choice. Software that acts prepares something a person could execute, such as a cart. Software that transacts creates an order with money attached. Software that operates changes the business itself: prices, inventory, budgets, listings and customer messages. Each step moves a decision from a person to a system and needs its own control.",
  "Both models will run side by side. Most commerce in 2027 will still be a person on a website or in an app, and nothing in the 2026 record suggests AI-assisted ecommerce is going away. For an operator, the useful question is which workflows belong in which model, and what evidence would justify moving one."
]

/** "What changed in this update". */
export const UPDATE_NOTES: string[] = [
  "This edition is organized around authority instead of new products. Four things changed in the evidence.",
  "The consumer checkout thesis was too simple. The original edition said 2026 architecture gave the purchase screen to AI platforms, and missed the most visible test of that idea. WIRED reported that Walmart's test of native checkout inside ChatGPT converted at roughly a third of the rate of shoppers who clicked through to Walmart's own site, and Walmart shifted to bringing its own assistant into AI surfaces instead. OpenAI moved away from a standalone Instant Checkout and toward merchant-owned checkout, while keeping a ChatGPT payment sheet in private beta for select marketplaces. Native AI checkout is now one of several ways to complete a purchase, not the default. Shoppers no longer have to pass through the merchant's website, but the website has not lost the sale either.",
  "The case for merchant-side agents got much stronger. In late September, Amazon gave Seller Assistant workflows that execute restocking and pricing changes under seller guardrails, and put the same assistant inside Claude. Amazon's Full-Funnel Campaigns now allocate one daily budget across four ad formats in real time. Software got write access to the merchant's business before it reached the shopper's wallet, and this edition treats that as the main development, not a side effect.",
  "Agent trust rules started being enforced. Amazon blocked Meta's Muse agent in September, saying the agent did not identify itself. Meta and Sierra announced Personal Agent Protocol, which separates what a customer lets an agent do from what a business allows. Mastercard began testing a score for whether a transaction was initiated by an agent. In November, Walmart let the same Muse agent shop under limits the customer sets in a Walmart account. The questions this report asked in September are now being answered in production, often by turning agents away.",
  "Measurement covers only half the journey. Google shipped transaction reporting for UCP checkout that starts at the Buy click, alongside Search Console reporting that shows impressions in AI surfaces with no queries or clicks. Purchases are starting to be measured. What the AI looked at and rejected is not.",
  "One correction: the original edition described WebMCP as a draft standard behind a browser flag. Shopify had already shipped WebMCP tools across every Liquid storefront six weeks earlier.",
  "A second correction: the November 24 update said Personal Agent Protocol was not yet in production and that I could not find an implementation. Shopify had already switched it on for its online stores on November 13. The protocol is available. I have found no published figures on its use.",
  "A third correction: earlier versions said OpenAI did not withdraw native checkout. That understated the change. OpenAI's merchant page now describes a move away from a standalone Instant Checkout and toward merchant-owned checkout. A checkout using ChatGPT's own payment sheet remains in private beta for select marketplaces.",
  "A fourth correction: three statements here were out of date when I rechecked the watchlist on December 20. This report said DoorDash had given the only count of agent orders, but Uber gave one on its November 4 earnings call. It said no dispute or liability framework had been published for an authorized agent's mistake, but Visa's rules already made the cardholder responsible for the actions of a registered agent provider. And it said no platform had published ad performance inside an assistant against search, but OpenAI published one advertiser's result on October 5.",
  "The opening line still holds. Infrastructure exists. Adoption evidence does not. Usage of AI shopping assistants is large and published. Figures for orders placed by agents have started to appear, and they are very small. Adyen put agentic transactions below 0.5% of online retail transactions over Black Friday weekend. Uber reported about 500 Uber Eats orders and four rides from AI agents. DoorDash reported \"several hundred orders in total\" from third-party agents. No one has published a market-wide share."
]

export type StackLayer = { layer: string; decides: string; authority: string; see?: { href: string; label: string } }

export const STACK_INTRO: string = "AI commerce runs through a sequence of steps, each owned by different systems and often by different companies. Software needs more authority at each step down."
export const STACK: StackLayer[] = [
  {
    "layer": "Discovery",
    "decides": "What enters consideration",
    "authority": "Access to product data",
    "see": { "href": "#discovery-machine-mediated", "label": "Shift 01" }
  },
  {
    "layer": "Recommendation",
    "decides": "What gets named, and in what order",
    "authority": "Judgment about fit",
    "see": { "href": "#advertising-shopping-interface", "label": "Shift 06" }
  },
  {
    "layer": "Agent action",
    "decides": "What gets prepared: a cart, a booking, a draft change",
    "authority": "Permission to act in a session",
    "see": { "href": "#software-interface", "label": "Shift 03" }
  },
  {
    "layer": "Transaction",
    "decides": "Whether an order is created",
    "authority": "Customer approval or a standing rule",
    "see": { "href": "#website-handoff", "label": "Shift 02" }
  },
  {
    "layer": "Payment",
    "decides": "Which credential is used, and whether money moves",
    "authority": "Delegated, scoped payment authority",
    "see": { "href": "#trust-operating-layer", "label": "Shift 05" }
  },
  {
    "layer": "Fulfillment",
    "decides": "Whether the promise is kept, amended or reversed",
    "authority": "Access to merchant systems",
    "see": { "href": "#signals", "label": "Signals" }
  },
  {
    "layer": "Measurement",
    "decides": "What counts as the result",
    "authority": "A definition someone else will accept",
    "see": { "href": "#measurement-split", "label": "Shift 04" }
  }
]
export const STACK_AFTER: string[] = [
  "At the top of the stack, a mistake is a bad suggestion a person can ignore. At the bottom, it is an executed action someone has to reverse. The same model can be harmless in discovery and costly in payment, and most failures in this stack happen at the handoffs between layers rather than inside the model.",
  "Under the flow sit the foundations every layer reads: product data, identity, permissions, protocols, merchant systems, governance and measurement. Most are old responsibilities. What changed is how many outside systems now read them, and how many of those systems can act on what they read."
]

export type FlowStage = { name: string; note: string }

export const FOUNDATIONS: FlowStage[] = [
  { name: 'Product data', note: 'The record every layer above reads' },
  { name: 'Identity', note: 'Which agent, operated by whom, acting for whom' },
  { name: 'Permissions', note: 'What it is allowed to do here' },
  { name: 'Protocols', note: 'How systems exchange the transaction' },
  { name: 'Merchant systems', note: 'Orders, inventory, pricing, service' },
  { name: 'Governance', note: 'Approval, intervention, evidence' },
  { name: 'Measurement', note: 'Whether any of it worked' },
]

export type InterfacePane = { title: string; audience: string; reads: string[] }

/** "One storefront, two front doors" diagram (Shift 03). */
export const INTERFACES: InterfacePane[] = [
  {
    title: 'Human interface',
    audience: 'Built for people',
    reads: ['Rendered pages and images', 'Navigation and search', 'Merchandising and layout', 'Session behavior'],
  },
  {
    title: 'Agent interface',
    audience: 'Built for software',
    reads: ['Declared tools and capabilities', 'Structured catalog and inventory', 'Transaction and checkout calls', 'Permissions and identity'],
  },
]

export type AuthorityStep = { step: string; does: string; example: string; evidence: string }

/** "Authority comes in five steps" ladder in the definition section. Evidence lines restate figures cited in the shifts. */
export const AUTHORITY_STEPS: AuthorityStep[] = [
  { step: 'Answers', does: 'Tells a person something', example: 'A machine-written summary of a brand', evidence: 'AI Overviews appeared on 63 of 100 bare brand-name searches by September 30 (Ahrefs)' },
  { step: 'Recommends', does: 'Proposes a choice', example: 'An assistant naming three products', evidence: "More than 350 million customers used Amazon's shopping assistant in the twelve months to June" },
  { step: 'Acts', does: 'Prepares something a person could execute', example: 'A cart built by an agent', evidence: "Shopify's WebMCP tools let agents update carts on every Liquid storefront" },
  { step: 'Transacts', does: 'Creates an order with money attached', example: 'An agent purchase the shopper approved', evidence: "Every consumer purchase I can verify needs a person's approval or a rule they set" },
  { step: 'Operates', does: 'Changes the business itself', example: 'Repricing, restocking, moving ad budget, sending a campaign', evidence: "Amazon's Seller Assistant workflows restock and reprice under seller guardrails" },
]

export type CheckoutPosture = { posture: string; renders: string; conversation: string; examples: string }

/** Shift 02 matrix. In every posture the merchant remains merchant of record. */
export const CHECKOUT_POSTURES: CheckoutPosture[] = [
  { posture: 'Native checkout on the AI surface', renders: 'The AI platform', conversation: 'The AI platform', examples: 'Google UCP native checkout, TikTok Buy Direct, the ChatGPT payment sheet (private beta)' },
  { posture: 'Cart transfer to the merchant', renders: 'The merchant', conversation: 'The AI platform', examples: 'Google UCP cart transfer, and the external checkout OpenAI recommends for most integrations' },
  { posture: "The merchant's own agent inside the surface", renders: 'The merchant', conversation: "The merchant's agent, on the platform", examples: 'Walmart Sparky in ChatGPT and Gemini, with account linking and Walmart payment' },
  { posture: 'Plain referral', renders: 'The merchant', conversation: 'The AI platform, then the merchant site', examples: 'A link from the answer to the product page' },
]

export type MeasurementStage = { stage: string; question: string }
export type MeasurementTool = { name: string; covers: [number, number]; reports: string; gap?: boolean }

/** Shift 04 coverage map. `covers` is an inclusive range of MEASUREMENT_STAGES indexes. */
export const MEASUREMENT_STAGES: MeasurementStage[] = [
  { stage: 'Retrieved and compared', question: 'What did the AI look at and reject?' },
  { stage: 'Shown in the answer', question: 'Did my page or product appear?' },
  { stage: 'Buy click', question: 'Did the shopper start checkout?' },
  { stage: 'Purchase', question: 'Did it become an order, and did it stick?' },
]
export const MEASUREMENT_TOOLS: MeasurementTool[] = [
  { name: 'No product', covers: [0, 0], reports: 'How often a merchant was eligible for an answer and lost it', gap: true },
  { name: 'Search Console, generative AI report', covers: [1, 1], reports: 'Impressions and clicks in AI Overviews and AI Mode, with no individual queries' },
  { name: 'Merchant Center, AI performance insights', covers: [1, 1], reports: 'Share of voice on AI surfaces, in five markets' },
  { name: 'UCP Analytics in Merchant Center', covers: [2, 3], reports: 'Purchases, purchase rate, average order value and cancellations, starting at the Buy click' },
]

export type TrustCheck = { question: string; layer: string; example: string }
export type TrustOutcome = 'answered' | 'failed' | 'not reached'
export type TrustCase = { id: string; label: string; date: string; summary: string; results: { outcome: TrustOutcome; text: string }[] }

/** Shift 05: the six questions a software-initiated transaction has to answer, in order. */
export const TRUST_CHECKS: TrustCheck[] = [
  { question: 'Who is acting?', layer: 'Agent identity', example: "Shopify's Web Bot Auth signature identifies an agent, and its documentation says that does not grant permission to order" },
  { question: 'Who is it acting for?', layer: 'Customer identity and account', example: 'Walmart requires the customer to sign in to a Walmart account before Muse can shop' },
  { question: 'What did the customer authorize?', layer: 'Scope of delegation', example: 'In Personal Agent Protocol, consumers decide what access to give their agents' },
  { question: 'What will the business allow?', layer: 'Merchant permission', example: 'In the same protocol, companies set parameters for what those agents can do' },
  { question: 'What evidence proves it?', layer: 'Consent records and logs', example: "IDEMIA's restricted tokens carry proof of consent designed to survive a later dispute" },
  { question: 'What still needs risk judgment?', layer: "The issuer's or merchant's decision", example: 'Mastercard is testing a score estimating whether an agent initiated a transaction' },
]
export const TRUST_UPSTREAM = { question: 'Does the agent know what the person wants?', example: "In Anthropic's Project Swap, agents' rankings matched people's own preferences 61% of the time" }

/** The same agent at two retailers. Results align with TRUST_CHECKS by index. */
export const TRUST_CASES: TrustCase[] = [
  {
    id: 'amazon',
    label: 'Amazon',
    date: '2026-09-20',
    summary: 'Amazon blocked Muse at the first question.',
    results: [
      { outcome: 'failed', text: 'Blocked. Amazon said the agent "does not identify itself."' },
      { outcome: 'not reached', text: 'Not reached' },
      { outcome: 'not reached', text: 'Not reached' },
      { outcome: 'not reached', text: 'Not reached' },
      { outcome: 'not reached', text: 'Not reached' },
      { outcome: 'not reached', text: 'Not reached' },
    ],
  },
  {
    id: 'walmart',
    label: 'Walmart',
    date: '2026-11-24',
    summary: 'Walmart admitted Muse and answered each question inside its own account, limits and checkout.',
    results: [
      { outcome: 'answered', text: 'Muse connects through the Walmart Agent Gateway' },
      { outcome: 'answered', text: 'The customer signs in to Walmart' },
      { outcome: 'answered', text: 'An Agent Profile with a customer-set spending limit and purchase approval' },
      { outcome: 'answered', text: 'Muse passes the list; Walmart does the shopping, at Walmart prices' },
      { outcome: 'answered', text: 'Purchase history shows which orders the agent placed' },
      { outcome: 'answered', text: 'Payment uses a card saved in the Walmart account' },
    ],
  },
]

export const SHIFTS_INTRO: string = "Each shift separates what changed, the evidence for it, why it matters, what an operator should do about it, and what is still unproven. Where the evidence materially changed a view this report previously held, the revision is stated."

export type Shift = {
  id: string
  number: string
  title: string
  changed: string
  /** One finding per item, rendered as a list. */
  evidence: string[]
  /** One or more paragraphs. */
  why: string[]
  consequence: string
  unproven: string
  /** Present only where the evidence materially changed a view the report previously held. */
  updatedView?: string
  /** TRH articles that deepen the shift. */
  notes: Ref[]
  /** Direct primary sources, so a claim can be checked without routing through TRH. */
  sources: Ref[]
}

export const SHIFTS: Shift[] = [
  {
    "id": "discovery-machine-mediated",
    "number": "01",
    "title": "Discovery becomes machine-mediated",
    "changed": "The work of exploring options moved from the shopper into software. Shoppers increasingly state an intent at one end and approve a result at the other, while retrieval, comparison and narrowing happen where they cannot see it.",
    "evidence": [
      "DoorDash reported that nearly half of orders placed through its Ask DoorDash assistant between June and August went to local restaurants the customer had never tried before, which the company attributes to finding places that \"might not have caught their eye in their usual scroll.\"",
      "A study by Vaer AI for Lightspeed Commerce, covering roughly 460,000 AI responses, found large and small retailers about even among the sources AI systems cited, at roughly 38% each, while large retailers won the lead recommendation about two and a half times as often.",
      "Ahrefs found AI Overviews on 5 of 98 bare brand-name searches for major brands on July 1 and on 63 of 100 by September 30, so even navigational queries now arrive with a machine-written description.",
      "Amazon says more than 350 million customers used its shopping assistant in the twelve months to June."
    ],
    "why": [
      "\"AI visibility\" is at least five different outcomes. Retrieval asks whether a product enters the evidence set. Recommendation asks whether it gets named. Product selection asks which item wins. Merchant selection asks who sells it. Transaction asks where it gets bought. Different systems decide each one, and the Lightspeed data shows a retailer can win the first and lose the second. Citation is evidence of retrieval. Recommendation is evidence of selection."
    ],
    "consequence": "Product data is now the input to every layer, and the signals that decide selection go beyond content. Availability, delivery speed, return terms and assortment depth are what a recommender needs to be confident that the errand will succeed. Track where in the answer you drop out, not only whether you appear.",
    "unproven": "No one has published evidence linking a specific product data change to a measurable change in recommendation outcomes at scale, with a control. The DoorDash data is observational and first party. The Lightspeed study is sponsored, and its full report is available only on request.",
    "updatedView": "I previously treated citation and recommendation as one discipline, and described AI as compressing the shopper's exploration. Both were wrong. Retrieval and selection start from the same data and then diverge, and the shopper's exploration did not shrink. Software now does it.",
    "notes": [
      {
        "label": "citation versus recommendation",
        "href": "/blog/ai-shopping-retailer-recommendation-gap-lightspeed-vaer"
      },
      {
        "label": "the messy middle moved into the machine",
        "href": "/blog/doordash-ai-shopping-messy-middle-discovery"
      },
      {
        "label": "product data as shared infrastructure",
        "href": "/blog/product-data-shared-infrastructure-google-ai-mode"
      }
    ],
    "sources": [
      {
        "label": "DoorDash, Text DoorDash",
        "href": "https://about.doordash.com/en-us/news/text-doordash"
      },
      {
        "label": "Vaer AI for Lightspeed, AI retailer study",
        "href": "https://vaer.ai/insights/ai-retailer-bias-study/"
      },
      {
        "label": "Ahrefs, AI Overviews on branded searches",
        "href": "https://ahrefs.com/blog/ai-overviews-on-branded-searches/"
      },
      {
        "label": "Amazon second quarter 2026 results",
        "href": "https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Second-Quarter-Results/"
      }
    ]
  },
  {
    "id": "website-handoff",
    "number": "02",
    "title": "The merchant website becomes optional, not obsolete",
    "changed": "External AI surfaces became legitimate places to shop, but native AI checkout is not automatically winning the transaction. Platforms and retailers are now running several checkout architectures side by side: checkout native to the AI surface, merchant-controlled checkout reached from it, and cart handoff to the merchant's own site.",
    "evidence": [
      "WIRED reported that Walmart's test of OpenAI's Instant Checkout, covering around 200,000 products, converted at roughly a third of the rate of shoppers who clicked through to Walmart.com.",
      "Walmart then moved to putting its own Sparky assistant inside ChatGPT and Gemini, with account linking, loyalty and Walmart's own payment.",
      "OpenAI moved away from a standalone Instant Checkout. Its March 24 announcement let merchants use their own checkout while it focused on product discovery, and its merchant page now says purchases are completed on merchant-owned websites or apps. One native option remains: its developer documentation lists checkout with the ChatGPT payment sheet as a private beta for select marketplaces.",
      "ChatGPT Wallet, introduced November 13, is agent-executed purchasing, not native checkout. The shopper approves a purchase in a conversation with a dot, OpenAI's proactive assistant, and the dot submits it through the merchant's existing checkout. OpenAI has not disclosed purchase volume. As of December 19, OpenAI's help center listed Wallet as temporarily unavailable.",
      "Google's UCP integration in Merchant Center lets a merchant choose native checkout on Google, cart transfer to its own site, or identity linking, and is rolling out gradually in the United States through an interest form and selection.",
      "Shopify made direct checkout in AI Mode and Gemini active by default for eligible stores.",
      "TikTok announced Buy Direct on October 5, a native checkout that requires a UCP integration and keeps the brand as merchant of record, available through eligibility-based testing."
    ],
    "why": [
      "Interface ownership is not transaction ownership. Interface ownership is who renders the moment of purchase. Transaction ownership is who holds the order, the money, the customer record and the obligation. Every architecture I have reviewed from 2026, from Google to Microsoft to TikTok, keeps the merchant as merchant of record. What varies is how much of the interface the merchant keeps: its own checkout, its own agent, or neither. What moves with the interface is presentation, cross-sell, behavioral data and the conversation that produced the decision, which matters most."
    ],
    "consequence": "There are now at least four postures per surface: native checkout on the platform, cart transfer to your own checkout, your own agent operating inside the platform, or a plain referral. A shopper's agent can also complete your existing checkout without an integration, as ChatGPT Wallet is designed to do, so check whether your fraud rules can recognize it. Each posture trades conversion, data and control differently. Choose per surface and measure, rather than accepting whichever default your commerce platform ships.",
    "unproven": "The Walmart figure is one retailer, one early implementation, and a reported ratio rather than published data. It may say more about that implementation than about native checkout as a model. No platform has published how many merchants use native AI checkout or how it performs, OpenAI has not published how many purchases ChatGPT Wallet completes, and no merchant has published basket size, return rate or repeat purchase for AI-surface orders against site orders.",
    "updatedView": "Revised. The original edition said 2026 architecture \"consistently gives the interface away and keeps the transaction.\" The second half held; the first was too simple. Native AI checkout became one of several competing designs in 2026, and the one published comparison shows it is not automatically better. Large retailers are bringing their own agents into AI surfaces rather than letting the surface absorb them. Smaller merchants, enrolled by platform defaults, may experience the opposite.",
    "notes": [
      {
        "label": "what the retailer still owns when checkout moves",
        "href": "/blog/ai-checkout-interface-commerce-infrastructure"
      },
      {
        "label": "agentic checkout as a platform default",
        "href": "/blog/agentic-commerce-platform-default-shopify-google"
      },
      {
        "label": "retailers want the traffic, not the loss of the customer",
        "href": "/blog/retailers-ai-traffic-customer-ownership"
      },
      {
        "label": "agent-executed purchasing through ChatGPT Wallet",
        "href": "/blog/chatgpt-wallet-agent-checkout-merchant"
      }
    ],
    "sources": [
      {
        "label": "WIRED on Walmart's ChatGPT checkout test",
        "href": "https://www.wired.com/story/ai-lab-walmart-openai-shaking-up-agentic-shopping-deal/"
      },
      {
        "label": "OpenAI, Powering product discovery in ChatGPT",
        "href": "https://openai.com/index/powering-product-discovery-in-chatgpt/"
      },
      {
        "label": "OpenAI, merchant page",
        "href": "https://chatgpt.com/merchants/"
      },
      {
        "label": "OpenAI, Introducing ChatGPT Wallet",
        "href": "https://openai.com/index/introducing-chatgpt-wallet/"
      },
      {
        "label": "OpenAI, Making purchases with ChatGPT Wallet",
        "href": "https://help.openai.com/en/articles/20001654-making-purchases-with-chatgpt-wallet"
      },
      {
        "label": "OpenAI, monetization for apps in ChatGPT",
        "href": "https://developers.openai.com/plugins/build/monetization"
      },
      {
        "label": "Google Merchant Center, UCP integration hub",
        "href": "https://support.google.com/merchants/answer/16992327"
      },
      {
        "label": "Shopify Help, Google AI Mode and Gemini",
        "href": "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/google"
      },
      {
        "label": "TikTok, agentic solutions",
        "href": "https://ads.tiktok.com/business/en-US/blog/tiktok-agentic-solutions"
      }
    ]
  },
  {
    "id": "software-interface",
    "number": "03",
    "title": "Commerce gets a software interface",
    "changed": "Storefronts, checkouts and back offices acquired interfaces built for software to operate, and most merchants got them through their platforms rather than through projects of their own.",
    "evidence": [
      "Shopify made WebMCP tools live on August 5 across every Liquid storefront, with nothing to install, covering catalog search, product display, cart updates and the handoff to checkout.",
      "On September 28, Shopify extended them into checkout, where an agent can read and update the buyer's active checkout and submit the order after buyer confirmation.",
      "Klaviyo exposed more than 260 MCP tools, including one that sends a campaign.",
      "Amazon's Seller Assistant plugin brings seller data and actions into Claude, in beta, and Amazon Quick.",
      "UCP and OpenAI's Agentic Commerce Protocol define the transaction layer between agent platforms and merchants."
    ],
    "why": [
      "A storefront now has two interfaces: rendered pages for people, and declared tools, structured catalog and transaction calls for software. The visual site stays. Shopify's design shows the key choice: the agent's tools \"use the same state as the checkout UI,\" so the person and the software see the same cart, the same totals and the same validation. These interfaces work at different layers. WebMCP operates a page. MCP exposes a vendor's tools. UCP and ACP structure a transaction. Personal Agent Protocol, released as version 1.0 in November and switched on by Shopify for its online stores that month, covers the session around them: how an agent finds a company, identifies itself and gets a customer's permission. I found no published figures on how often agents use it."
    ],
    "consequence": "Agent readiness may already exist in your stack without anyone having decided it should. Audit what your platform exposes to software today, and name an owner for what that interface says. A price, a shipping rule or an availability answer now has two readers.",
    "unproven": "No WebMCP order volume, conversion rate or error rate has been published. Agent support is limited to Chromium-based browsers, and Shopify's checkout tools exclude several common checkout types. Nobody has published what it costs to keep two interfaces accurate.",
    "updatedView": "Corrected. The original edition called WebMCP a draft standard behind a browser flag. It had already shipped at platform scale.",
    "notes": [
      {
        "label": "the storefront's second front door",
        "href": "/blog/shopify-webmcp-checkout-ai-agent-storefront"
      },
      {
        "label": "ecommerce software becoming infrastructure agents query",
        "href": "/blog/helium-10-mcp-ecommerce-software-infrastructure"
      }
    ],
    "sources": [
      {
        "label": "Shopify, WebMCP on Liquid and Hydrogen",
        "href": "https://shopify.dev/changelog/posts/webmcp-liquid-hydrogen"
      },
      {
        "label": "Shopify, WebMCP support for checkout",
        "href": "https://shopify.dev/changelog/posts/webmcp-support-for-checkout"
      },
      {
        "label": "Klaviyo MCP server documentation",
        "href": "https://developers.klaviyo.com/en/docs/klaviyo_mcp_server"
      },
      {
        "label": "OpenAI, Agentic Checkout Spec",
        "href": "https://developers.openai.com/commerce/specs/checkout"
      }
    ]
  },
  {
    "id": "measurement-split",
    "number": "04",
    "title": "Measurement splits into consideration and transaction",
    "changed": "First-party measurement for AI shopping arrived in 2026, and each instrument covers one half of the journey.",
    "evidence": [
      "Google's Search Console generative AI report shows impressions of a site's pages inside AI Overviews and AI Mode and, since December 1, clicks, with no individual queries.",
      "Google's UCP Analytics in Merchant Center starts at the Buy click and reports purchases, purchase rate, average order value and cancellations, with no impressions.",
      "Merchant Center's AI performance insights compare share of voice on AI surfaces in five markets.",
      "Shopify reported that AI-driven traffic and orders to its merchants tripled year over year in the second quarter, while saying \"the volume from agentic commerce is still small relative to our massive GMV.\"",
      "Surveys from Global Payments and ACI Worldwide, a week apart, put comfort with AI purchasing at 69% and 7% respectively, because they asked different questions."
    ],
    "why": [
      "There are two measurement problems. Consideration measurement asks what the AI retrieved, compared, rejected and recommended. Transaction measurement asks what happened after the shopper entered the commerce flow. The transaction half now has a real denominator: UCP Analytics divides purchases by Buy clicks. The consideration half still has none. No product reports how often a merchant was eligible for an answer and lost it."
    ],
    "consequence": "Reconcile AI-surface purchases against your order system, and cart transfers against completed orders on your own site. Report delegation separately: research, recommendation, cart building, approved purchase, standing authority and unattended orders are six different behaviors, and a single adoption percentage hides which one your business is seeing. Treat \"AI-attributed orders\" as a description of where a sale completed, not proof the AI created the demand.",
    "unproven": "There is no cross-platform definition of an AI impression, no consideration denominator, and no exact, defined share of orders placed by agents. Adyen published a bound: fewer than 0.5% of online retail transactions on Black Friday weekend were \"agentic.\" Triple Whale reported 5,708 agent-placed orders and 35,114,181 total orders for the same weekend, without saying whether both cover the same stores. Uber reported about 500 Uber Eats orders and four rides from AI agents, next to about 320 million trips in one week across both services, and did not say whether the agent counts cover that week. DoorDash's \"several hundred orders\" from third-party agents is a count with no period or denominator attached. Shopify's tripling is a growth rate on an undisclosed base. Accertify, a fraud-screening provider, has published two figures for its own clients. In March it reported a measured share: 7,741 of 3.878 billion transactions between December 1, 2025 and March 15, 2026 were \"agentic.\" In November it reported a bound: among one client group, \"agent-facilitated\" transactions appeared in \"well under 1%\" of Black Friday purchases. The samples, periods and labels differ, so the two are not a trend, and neither is defined as agent-initiated or covers a market.",
    "updatedView": "Revised. The original edition framed this as GEO becoming an operating discipline. The more useful line is between consideration and transaction, because only one side is being measured, and it is not the side marketers most need.",
    "notes": [
      {
        "label": "UCP Analytics and what it cannot see",
        "href": "/blog/google-ucp-analytics-merchant-center-ai-checkout"
      },
      {
        "label": "the adoption definition problem",
        "href": "/blog/agentic-commerce-adoption-definition-problem"
      },
      {
        "label": "the measurement problem",
        "href": "/blog/niq-similarweb-agentic-commerce-measurement"
      }
    ],
    "sources": [
      {
        "label": "Google, UCP Analytics in Merchant Center",
        "href": "https://developers.google.com/merchant/ucp/guides/tools/merchant-center/analytics"
      },
      {
        "label": "Google, Merchant API UCP performance reports",
        "href": "https://developers.google.com/merchant/api/guides/reports/ucp-performance-reports"
      },
      {
        "label": "Google Search Central, generative AI performance reports",
        "href": "https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports"
      },
      {
        "label": "Shopify second quarter 2026 earnings call transcript",
        "href": "https://www.fool.com/earnings/call-transcripts/2026/08/12/shopify-shop-q2-2026-earnings-call-transcript/"
      },
      {
        "label": "Adyen, Black Friday and Cyber Monday 2026 report",
        "href": "https://bfcm.adyen.com/report"
      },
      {
        "label": "Triple Whale, 2026 BFCM report",
        "href": "https://www.triplewhale.com/bfcm-2026"
      },
      {
        "label": "Uber, Q3 2026 earnings call transcript",
        "href": "https://s23.q4cdn.com/407969754/files/doc_events/2026/Nov/04/Uber-Q3-Earnings-Call-Transcript.pdf"
      }
    ]
  },
  {
    "id": "trust-operating-layer",
    "number": "05",
    "title": "Trust becomes an operating layer",
    "changed": "Agent trust is no longer treated as one question. Identity, delegation, merchant permission and evidence are being built as separate layers by separate companies, and retailers have started turning away agents that lack permission.",
    "evidence": [
      "On September 20, Amazon blocked Meta's Muse agent from its store, saying the agent \"does not identify itself.\"",
      "On October 6, Meta and Sierra announced Personal Agent Protocol, in which \"consumers decide what access to give their personal agents, and companies set parameters for what those agents can do.\"",
      "Sierra announced Personal Agent Protocol 1.0 on November 13. Shopify staff confirmed the same day that its online stores now serve the protocol's discovery file, and Sierra says Meta's Muse looks for that file first on every site it visits. On December 16, I found live version 1.0 files on adobe.com and three Shopify stores.",
      "On November 24, the agent Amazon had blocked began shopping Walmart through Walmart's Agent Gateway, on Walmart's terms: the customer signs in to Walmart, sets up an Agent Profile with a spending limit, can approve purchases and see which orders the agent placed, and pays with a card saved in the Walmart account.",
      "Ant International, Mastercard and Visa began Know Your Agent interoperability work in September while keeping each network's own decisioning.",
      "Mastercard began United States testing of a score estimating how likely a transaction was initiated by an AI agent.",
      "Shopify's checkout documentation states that its agent signature, Web Bot Auth, does not grant permission to place an order.",
      "IDEMIA announced payment tokens restricted by merchant, amount, category and time, with proof of consent designed to survive a later dispute."
    ],
    "why": [
      "A transaction initiated by software has to answer six questions. Who is acting: the agent's identity. Who it is acting for: the customer's identity and account. What the customer authorized: the scope of delegation. What the business will allow: merchant permission. What evidence proves it: consent records and logs. What still requires risk judgment: the issuer's or merchant's decision. Identity is not authorization. Authorization is not merchant permission. Merchant permission is not transaction legitimacy. Each layer can pass while the next one fails.",
      "There is a seventh question upstream of all six. Anthropic's Project Swap, a controlled 201-person agent market, found its agents' rankings agreed with participants' own pairwise preferences 61% of the time, and attributed 85% of the market's shortfall to imperfect models of what people wanted rather than to negotiation. An agent can be fully authorized and still buy the wrong thing. In Visa's November benchmark, 54% of failed simulated shopping runs still ended in a purchase decision, before any checkout or payment."
    ],
    "consequence": "Decide now what your business will allow an identified agent to do, by action: read a policy, check stock, build a cart, place an order, change an address. Retain evidence of what was authorized and what was executed, because disputes will turn on it.",
    "unproven": "Nothing published shows one network accepting another's agent verification without its own check. Visa's rules make the cardholder responsible for any action a registered agent provider takes in an agent transaction, as if the cardholder had made it. I found no separate dispute process in those rules for an agent that misreads an instruction. There is no data on false declines of legitimate agent transactions. Personal Agent Protocol is now deployed, but a live file shows that an agent can reach a store, not that any agent has. I found no count of sessions or orders that came through it, and Shopify staff said in November that nothing documented marks an order as coming from a protocol session.",
    "updatedView": "Strengthened. In September, consumer and merchant authorization were \"being built by different parties on different timelines.\" Personal Agent Protocol proposes putting both grants in one session, and the Muse dispute showed what happens without either. Two months later, Walmart admitted the same agent under limits the customer sets inside a Walmart account.",
    "notes": [
      {
        "label": "Personal Agent Protocol",
        "href": "/blog/personal-agent-protocol-ai-commerce"
      },
      {
        "label": "Know Your Agent",
        "href": "/blog/visa-mastercard-know-your-agent-interoperability"
      },
      {
        "label": "knowing what the shopper wants",
        "href": "/blog/anthropic-project-swap-agentic-commerce-shopper-preferences"
      }
    ],
    "sources": [
      {
        "label": "Sierra, Introducing Personal Agent Protocol",
        "href": "https://sierra.ai/blog/introducing-personal-agent-protocol"
      },
      {
        "label": "Mastercard, new trust and intelligence services",
        "href": "https://www.mastercard.com/us/en/news-and-trends/press/2026/september/new-trust-and-intelligence-services.html"
      },
      {
        "label": "Shopify, Checkout WebMCP documentation",
        "href": "https://shopify.dev/docs/agents/carts-and-checkout/checkout-webmcp"
      },
      {
        "label": "Ant International, Know Your Agent interoperability",
        "href": "https://www.ant-intl.com/en/news/detail/?id=ant-international-mastercard-and-visa-initiate-collaboration-on-know-your-agent-interoperability-to-scale-agentic-commerce"
      },
      {
        "label": "Anthropic, Project Swap",
        "href": "https://www.anthropic.com/research/project-swap"
      },
      {
        "label": "GeekWire on Amazon blocking Muse",
        "href": "https://www.geekwire.com/2026/amazon-blocks-metas-muse-ai-assistant-in-new-standoff-over-agentic-shopping/"
      },
      {
        "label": "Personal Agent Protocol 1.0",
        "href": "https://personalagentprotocol.org/"
      },
      {
        "label": "Sierra, Releasing Personal Agent Protocol 1.0",
        "href": "https://sierra.ai/blog/releasing-poppy"
      },
      {
        "label": "Shopify staff on protocol support and order attribution",
        "href": "https://community.shopify.dev/t/how-will-personal-agent-protocol-sessions-surface-to-apps/38467"
      },
      {
        "label": "Walmart, Meta's Muse can now shop Walmart",
        "href": "https://corporate.walmart.com/news/2026/11/black-friday-deals-with-meta-muse"
      },
      {
        "label": "Visa Core Rules, October 2026, section 4.1.23.10",
        "href": "https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf"
      }
    ]
  },
  {
    "id": "advertising-shopping-interface",
    "number": "06",
    "title": "Advertising and commissions reshape shopping incentives",
    "changed": "Paid placement entered conversational shopping, mostly by extending existing retail media systems to a new surface rather than by building new ones. A second model is now being tested beside it: paying the agent a commission when a purchase completes.",
    "evidence": [
      "Criteo's documentation defines a retailer's AI shopping assistant as a Sponsored Products page type. Where a retailer enables it, existing campaigns become eligible by default, at standard cost per click, and the retailer's system or its LLM partner extracts keywords from the conversation and passes them as a standard ad request.",
      "Albertsons has run it since June.",
      "Walmart sells Sponsored Prompts inside Sparky.",
      "Amazon reports that shoppers who click its Sponsored Prompts convert 48% more often than those who do not.",
      "OpenAI began testing Sponsored Agents on September 16, a labeled conversation with a business's agent after an ad, and reported a $1 billion annualized run rate for ChatGPT Ads.",
      "Google and TikTok are both connecting ad units to checkout.",
      "Shopify's invite-led Promoted Placements beta pays agent developers a 0.3% base commission, and since October 27 it can include commissions that merchants fund through Shop Campaigns.",
      "Stripe documents a private preview in which an agent can attach an agreed percentage referral fee to a shared payment token, invoiced to the business that pays it. Refunds do not reverse the fee during the preview."
    ],
    "why": [
      "In Criteo's design the auction barely changes. The advertising system never reads the conversation: the assistant turns it back into a keyword, and the keyword enters the auction that already exists. Two things do change. Slots shrink, since an assistant typically shows three to five products rather than a page of results. And a new step appears: whoever turns the conversation into a query now shapes which advertisers compete.",
      "Agent compensation is a different model. An ad pays for placement or a click. A commission pays for a completed purchase, and it can go to the same software that helped choose the product. The commercial incentive now exists. Its effect on recommendations has not been shown."
    ],
    "consequence": "Filter reporting to the assistant surface before bidding on it. If you run an assistant, treat keyword extraction as a commercial system and decide how sponsored results are labeled before switching the inventory on. If a brand-run agent answers questions after an ad, decide what product data grounds it and who approves its claims. Before agreeing to an agent commission, settle the rate, what happens on refunds, and whether the rate affects which products or merchants the agent shows.",
    "unproven": "The only comparison with search I found covers one advertiser: OpenAI published a partner's measurement putting WeightWatchers' attributed cost per acquisition on ChatGPT Ads 15.3% below its blended paid search benchmark. Attributed cost does not show that the ads caused the sales, and one advertiser is not a benchmark. Amazon's comparison is between shoppers who clicked an ad and those who did not, which is not a measure of the ad's effect. The boundary between organic answer and paid placement is stated by platforms and has not been independently audited. I found no published evidence that a live shopping agent favors merchants that pay a higher commission, and none that rules it out. Neither Stripe nor Shopify has disclosed participants or volume.",
    "updatedView": "Revised. The original edition framed this shift as advertising becoming conversational. The evidence is more specific: existing retail media infrastructure is absorbing the conversation as a page type, while new conversational formats remain tests. Expanded in December 2026 to cover agent compensation alongside advertising.",
    "notes": [
      {
        "label": "AI assistants as a retail media page type",
        "href": "/blog/ai-shopping-assistant-retail-media-sponsored-products"
      },
      {
        "label": "the ad click becoming a conversation",
        "href": "/blog/openai-sponsored-agents-chatgpt-ads-shopify"
      },
      {
        "label": "referral fees for AI shopping agents",
        "href": "/blog/stripe-referral-fees-ai-shopping-agents"
      }
    ],
    "sources": [
      {
        "label": "Criteo, AI Assistant page type for retailers",
        "href": "https://developers.criteo.com/retailer-integration/docs/ai-assistant"
      },
      {
        "label": "Criteo, Sponsored Products in AI assistants for advertisers",
        "href": "https://help.retailmedia.criteo.com/kb/guide/en/reach-shoppers-in-ai-assistants-with-sponsored-products-Ed4zMZ3Bo6/Steps/5745300"
      },
      {
        "label": "Albertsons Media Collective announcement",
        "href": "https://www.albertsonscompanies.com/newsroom/press-releases/news-details/2026/Albertsons-Media-Collective-Brings-Sponsored-Product-Discovery-to-AI-Powered-Conversational-Search/default.aspx"
      },
      {
        "label": "OpenAI, Reimagining advertising with AI",
        "href": "https://openai.com/index/reimagining-advertising-with-ai/"
      },
      {
        "label": "OpenAI, ChatGPT Ads run rate",
        "href": "https://openai.com/index/expanding-access-to-ai-with-chatgpt-ads/"
      },
      {
        "label": "Shopify, Promoted Placements beta now includes Shop Campaigns",
        "href": "https://shopify.dev/changelog/posts/promoted-placements-beta-now-includes-shop-campaigns"
      },
      {
        "label": "Shopify, Earn with promoted placements",
        "href": "https://shopify.dev/docs/agents/catalog/promoted-placement"
      },
      {
        "label": "Stripe, referral fees with shared payment tokens",
        "href": "https://docs.stripe.com/agentic-commerce/concepts/shared-payment-tokens/referral-fees"
      },
      {
        "label": "OpenAI, More ways to measure ChatGPT Ads",
        "href": "https://ads.openai.com/blog/more-ways-to-measure"
      }
    ]
  },
  {
    "id": "buyer-to-operator",
    "number": "07",
    "title": "AI moves from buyer to operator",
    "changed": "Software gained the ability to write, not just read, inside merchant systems, and the broadest write access so far arrived on the merchant side rather than the shopper side.",
    "evidence": [
      "On September 23, Amazon said Seller Assistant workflows can \"continuously monitor and execute routine tasks like restocking and pricing adjustments,\" with seller-defined guardrails and \"a complete audit trail,\" and with sellers \"reviewing and approving them before they're carried out.\" Sellers choose whether a workflow only recommends or acts.",
      "Amazon's Full-Funnel Campaigns, documented September 29, take a daily budget that Amazon's AI \"allocates across sponsored ads, display, video, and streaming TV in real time.\"",
      "Klaviyo's tools let an agent send a campaign to its audience.",
      "Anthropic's open-source merchant agent stages every write until a person approves it.",
      "Shopify documented official connectors for seven general-purpose assistants that can edit products, collections, inventory and percentage discounts with write access, while blocking refunds, order cancellation and capture, returns, gift cards and changes to payments, taxes and domains for every connected tool.",
      "On October 20, Visa, BILL and Billtrust put an agent into live supplier payments with a deliberately narrow mandate: it completes card payments the buyer has already approved, through supplier portals that recognize it with Visa's Trusted Agent Protocol, and Visa says it makes no payment decisions.",
      "In E-Commerce Bench, a long-horizon simulation, the model that finished with the most assets sent 18.48% of its spend to fraudulent suppliers."
    ],
    "why": [
      "A bad analysis can be caught before anyone acts on it. A price change, a reallocated budget or a sent campaign has already reached the market. The products shipping now treat delegation as a setting: Amazon's DVA+ has a default where AI allocates the budget and an advanced mode with format-level control. Picking the setting is the strategic decision."
    ],
    "consequence": "Grant write authority by workflow, not by tool. Start where actions are frequent, bounded and cheap to reverse, such as restock suggestions and bid adjustments inside a ceiling. Require every executed change to be logged as an event your data can see, and measured against what it was supposed to move. Keep human the decisions that encode what the optimizer cannot see: the objective, the margin, the brand boundary and the standard of proof for scaling.",
    "unproven": "No merchant or vendor has published production error, reversal or intervention rates for agent write actions. Amazon's figure that sellers accept recommendations over 90% of the time concerns recommendations, not executed actions. Every long-horizon benchmark runs in simulation.",
    "updatedView": "Strengthened substantially. The original edition treated merchant-side agents mainly as a reliability question. They are also where authority is moving fastest. So far, the evidence suggests the largest change in AI commerce will reach operations before consumer purchasing.",
    "notes": [
      {
        "label": "channel mix inside the algorithm",
        "href": "/blog/amazon-full-funnel-campaigns-ai-channel-mix"
      },
      {
        "label": "when an agent can hit send",
        "href": "/blog/klaviyo-headless-agent-controls"
      },
      {
        "label": "proving the change worked",
        "href": "/blog/noibu-ai-agents-closed-loop-ecommerce"
      }
    ],
    "sources": [
      {
        "label": "Amazon, Seller Assistant plugin for Amazon Quick and Claude",
        "href": "https://www.aboutamazon.com/news/innovation-at-amazon/seller-assistant-plugin-amazon-quick-claude"
      },
      {
        "label": "Amazon Ads, Full-Funnel Campaigns",
        "href": "https://advertising.amazon.com/products/full-funnel-campaigns"
      },
      {
        "label": "Amazon Ads, DVA+",
        "href": "https://advertising.amazon.com/resources/whats-new/dva-plus-display-video-audio-campaigns"
      },
      {
        "label": "Anthropic, commerce agents repository",
        "href": "https://github.com/anthropics/commerce-agents"
      }
    ]
  },
  {
    "id": "operating-layer",
    "number": "08",
    "title": "Platform power shifts to the operating layer",
    "changed": "Commerce platforms began competing to be the system a merchant operates from, across channels they do not own.",
    "evidence": [
      "Amazon now lets sellers connect eBay, Shopify, TikTok and Walmart accounts to Seller Central, import and link those listings, view orders and fulfill across channels, rolling out to United States sellers at no added cost. Editing a listing once for every channel and a cross-channel profitability view are announced as coming.",
      "Amazon's Seller Assistant carries persistent memory of each seller's pricing patterns and inventory cycles, and travels into Claude and Amazon Quick.",
      "Instacart's Carrot Ads runs advertising for more than 310 retail partners, and in September Gopuff, which owns its own storefront, fulfillment and ad sales, chose to run its storefront advertising on it.",
      "Shopify's managed setting enrolls eligible stores in new AI channels as they appear.",
      "Anthropic describes Claude as \"your intelligence layer, not a storefront or checkout.\"",
      "On October 29, DoorDash agreed to acquire Instacart, pending shareholder and regulatory approval, which would put Instacart's enterprise technology, Carrot Ads and marketplace under the same owner as DoorDash's delivery network."
    ],
    "why": [
      "Channel ownership is not operating-layer ownership. A merchant can diversify where revenue comes from while consolidating how the business is run. Whoever runs the operating layer holds the business's memory, workflows and cross-channel data, and increasingly the agent that acts on them. That position gets stronger with every channel connected to it, which is not true of any single sales channel."
    ],
    "consequence": "Before consolidating operations into any one platform's tools, establish three things: where the memory of your business lives and whether you can export it, which actions that platform's agent can take on channels it does not own, and what it would cost to leave.",
    "unproven": "This is the newest shift in the report and the least proven. Amazon's multichannel tools are rolling out, its editing and profitability features are announced rather than live, and no uptake has been published. Amazon says off-Amazon data will not inform its retail decisions. That is a policy commitment, not an audited one. The DoorDash and Instacart agreement is not expected to close before the end of 2027.",
    "notes": [
      {
        "label": "retail media becoming infrastructure",
        "href": "/blog/instacart-gopuff-carrot-ads-retail-media-infrastructure"
      },
      {
        "label": "Anthropic's intelligence layer",
        "href": "/blog/anthropic-claude-commerce-intelligence-layer"
      }
    ],
    "sources": [
      {
        "label": "Amazon, multichannel selling in Seller Central",
        "href": "https://www.aboutamazon.com/news/small-business/amazon-seller-central-multichannel-selling-tools"
      },
      {
        "label": "Instacart and Gopuff announcement",
        "href": "https://www.prnewswire.com/news-releases/instacart-and-gopuff-announce-new-first-of-its-kind-partnership-in-the-us-302885692.html"
      },
      {
        "label": "Shopify Help, agentic storefronts",
        "href": "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/agentic-home"
      },
      {
        "label": "Anthropic, Claude for commerce",
        "href": "https://claude.com/solutions/commerce"
      }
    ]
  },
  {
    "id": "governance",
    "number": "09",
    "title": "Organizations need a governance model for software that acts",
    "changed": "Approval is moving from the transaction to the rule, and the most important permissions are starting to be written as limits on what software may not do.",
    "evidence": [
      "Amazon lists buying items automatically at a set price, and scheduling recurring purchases, among its shopping assistant's capabilities. A person still decides, but in advance, by setting the condition.",
      "Payment design follows the same pattern: Stripe's shared payment tokens are scoped to one seller with a maximum amount and an expiry, and IDEMIA's tokens can be restricted by merchant, amount, category and time.",
      "Shopify requires an agent to ask the buyer again if a checkout total changes.",
      "Walmart published a customer letter in September committing that information shared with Sparky will not be used to raise a price or hide lower-priced options: \"We price the product, not the person.\" That arrived as the comment period closed on a proposed Federal Trade Commission policy statement on personalized pricing."
    ],
    "why": [
      "Once software can act, governance means deciding, workflow by workflow, what software may recommend, what it may draft, what it may execute with approval, what it may execute under a standing rule, and what it must never do. Then: who owns an error, how a person overrides the system, how permissions are revoked, and how performance is judged from outside the system that produced it. Project Swap adds a useful test: participants who judged the agent's summary of them complete would delegate 34% of a budget without veto rights, against 23% for those who did not. Delegated authority should scale with demonstrated accuracy, not with capability alone."
    ],
    "consequence": "Prove a workflow works before automating it. AI makes an ungoverned workflow running on untrusted data worse, faster. Before granting execution, the workflow should have a written owner, clean inputs, a known failure mode, a reversal path and a measurement that does not come from the vendor's own optimizer.",
    "unproven": "No production merchant has published how often its agents' actions were overridden or reversed. Walmart's commitments are voluntary and unaudited. Whether a standing rule counts as consent in a dispute has not been tested.",
    "notes": [
      {
        "label": "negative permissions and Walmart's pricing promise",
        "href": "/blog/walmart-sparky-ai-personalization-pricing-governance"
      },
      {
        "label": "payment choice becoming policy",
        "href": "/blog/agentic-commerce-payment-choice-policy-idemia"
      },
      {
        "label": "the rail-level argument",
        "href": "/blog/npci-upi-ai-agent-authorization"
      }
    ],
    "sources": [
      {
        "label": "Walmart, letter from the CEO",
        "href": "https://corporate.walmart.com/about/everyday-affordability/letter-from-our-ceo"
      },
      {
        "label": "FTC, proposed policy statement on personalized pricing",
        "href": "https://www.ftc.gov/system/files/ftc_gov/pdf/p034101-ftc-enforcement-policy-statement-re-personalized-pricing-proposed-for-public-comment.pdf"
      },
      {
        "label": "Stripe, shared payment tokens",
        "href": "https://docs.stripe.com/agentic-commerce/concepts/shared-payment-tokens"
      },
      {
        "label": "IDEMIA Secure Transactions announcement",
        "href": "https://www.prnewswire.com/news-releases/idemia-secure-transactions-opens-agentic-commerce-to-all-payment-schemes-302892772.html"
      },
      {
        "label": "Amazon, Alexa for Shopping",
        "href": "https://www.aboutamazon.com/news/retail/alexa-for-shopping-ai-assistant"
      }
    ]
  }
]

export type Counterargument = { claim: string; verdict: string; detail: string }

export const COUNTER_INTRO: string = "These are the strongest arguments against this report, and where I think each one stands."
export const COUNTERARGUMENTS: Counterargument[] = [
  {
    "claim": "Most AI shopping still involves a human at every decision.",
    "verdict": "Accepted",
    "detail": "Every consumer purchase I can verify involves either per-transaction approval or a rule the person set. That is why this report describes authority shifting, not humans leaving."
  },
  {
    "claim": "Agent order volume is tiny, and mostly undisclosed.",
    "verdict": "Accepted",
    "detail": "Shopify reports growth on an undisclosed base and calls the volume small. DoorDash's chief executive put orders from third-party agents at \"several hundred\" in total. Uber's finance chief counted about 500 Uber Eats orders and four rides, and Adyen put agentic transactions below 0.5% on Black Friday weekend. The numbers published so far support the objection."
  },
  {
    "claim": "Native AI checkout may simply convert worse.",
    "verdict": "Partly accepted",
    "detail": "Walmart's experience is the only disclosed comparison, and it went against the AI surface. It is one implementation, not a verdict on the model, and Google and TikTok still offer native checkout alongside merchant-controlled paths. OpenAI has moved away from a standalone version. What it establishes is that native checkout is not automatically superior."
  },
  {
    "claim": "Merchants may resist giving software write authority.",
    "verdict": "Not yet supported",
    "detail": "Amazon and Klaviyo shipped write actions, and Amazon reports high acceptance of its recommendations. Resistance may still appear once errors are visible, which is why reversal data is on the watchlist."
  },
  {
    "claim": "Major retailers may prefer selective integrations over open access.",
    "verdict": "Accepted, and already happening",
    "detail": "Amazon blocks outside agents that try to shop its store on their own, supplies its assistant's recommendations to one, Instinct, while keeping checkout, and opens its seller tools to Claude. Walmart first brought Sparky into other AI surfaces, then opened an Agent Gateway that admits outside agents under Walmart-controlled identity, permissions and transaction rules, starting with Meta's Muse in November. Openness is being granted per relationship, not per protocol."
  },
  {
    "claim": "Consumers may not delegate high-value purchases.",
    "verdict": "Accepted for 2027",
    "detail": "The surveys show comfort falling with price, and they measure willingness, not behavior."
  },
  {
    "claim": "Commerce protocols may fragment.",
    "verdict": "Partly accepted",
    "detail": "UCP, ACP, MCP, WebMCP and Personal Agent Protocol operate at different layers, which limits direct conflict, but merchants still face several integrations, and platform defaults are currently doing the integration work for them."
  },
  {
    "claim": "Payment and fraud systems may add friction.",
    "verdict": "Open",
    "detail": "Mastercard's agent score exists because issuers cannot yet tell legitimate agent activity from suspicious activity. Whether that produces friction or approval depends on data nobody has published."
  },
  {
    "claim": "Existing search, marketplaces and retailer apps remain powerful.",
    "verdict": "Accepted",
    "detail": "The largest AI shopping deployments are inside Amazon and Walmart, not outside them."
  },
  {
    "claim": "AI may become another interface rather than a new commerce channel.",
    "verdict": "Partly accepted for consumers",
    "detail": "On the merchant side, the evidence points the other way: software that changes prices and budgets is not an interface."
  },
  {
    "claim": "The largest change may happen in operations before consumer purchasing.",
    "verdict": "Accepted",
    "detail": "This edition was restructured around it."
  }
]

/** Where a signal stands as of LAST_UPDATED, from my own search. */
export type SignalStatus = 'Not yet' | 'Partly' | 'Seen'
export type Signal = { signal: string; why: string; changes: string; status: SignalStatus; statusNote?: string }

export const SIGNALS_INTRO: string = "These developments would most change my confidence in the thesis. I have not scored them or assigned probabilities. The status column is the result of my own search."
export const SIGNALS: Signal[] = [
  {
    "signal": "Any platform, network or retailer publishing agent-initiated orders as a share of total orders",
    "why": "It is the number that would turn capability into a market",
    "changes": "Would retire the protected sentence and reframe Shifts 02 and 04 around volume",
    "status": "Partly",
    "statusNote": "Adyen published a bound for Black Friday weekend: fewer than 0.5% of online retail transactions were \"agentic.\" Triple Whale published 5,708 agent-placed orders and 35,114,181 total orders for the same weekend, but did not calculate a share or say whether both figures cover the same stores. Uber gave counts of about 500 Uber Eats orders and four rides. None of the three defines an agent order, so I have no exact share I can verify. Accertify's figures have the same limit, and DoorDash reported only a count."
  },
  {
    "signal": "A second published comparison of AI-surface checkout against merchant checkout",
    "why": "Walmart's result is the only one",
    "changes": "Would confirm or reverse the weakening of Shift 02",
    "status": "Not yet"
  },
  {
    "signal": "Merchants disclosing meaningful revenue from native AI checkout",
    "why": "Separates availability from use",
    "changes": "Would show native checkout winning the transaction, not just being offered",
    "status": "Not yet"
  },
  {
    "signal": "Production error, reversal or intervention rates for merchant-side agent writes",
    "why": "Moves reliability evidence out of simulation",
    "changes": "Would test whether Shift 07 holds once errors are visible",
    "status": "Not yet"
  },
  {
    "signal": "Who implements Personal Agent Protocol 1.0 in production",
    "why": "First attempt to join customer and merchant grants in one session",
    "changes": "Would show whether Shift 05's two-grant model reaches production",
    "status": "Partly",
    "statusNote": "Available: Shopify serves the file on its online stores, and Sierra says Muse checks for it. Implemented: live version 1.0 files on adobe.com, sephora.com and three Shopify stores, checked December 20. Etsy serves an earlier version, 0.3. Used: no session or order figures found"
  },
  {
    "signal": "Cross-network acceptance of agent verification",
    "why": "The moment trust becomes portable rather than coordinated",
    "changes": "Would move Shift 05 from coordination to infrastructure",
    "status": "Not yet",
    "statusNote": "Walmart admitted Muse in November but runs its own check"
  },
  {
    "signal": "Data on false declines and disputes for agent transactions",
    "why": "Shows whether payment friction is real",
    "changes": "Would decide whether payments slow the consumer side",
    "status": "Not yet"
  },
  {
    "signal": "A published dispute and liability framework for authorized agent mistakes",
    "why": "Determines who pays when a permitted agent errs",
    "changes": "Would show whether standing rules count as consent in Shift 09",
    "status": "Partly",
    "statusNote": "Visa's October 2026 rules make the cardholder responsible for a registered agent provider's actions. They set no separate dispute process for an agent's mistake."
  },
  {
    "signal": "A consideration denominator: how often a merchant was eligible for an AI answer and lost",
    "why": "The missing half of AI measurement",
    "changes": "Would close the gap at the center of Shift 04",
    "status": "Not yet"
  },
  {
    "signal": "Published performance for sponsored placements inside assistants",
    "why": "Tests whether the new surface earns a premium",
    "changes": "Would show whether Shift 06 stays an absorbed page type or becomes a new stack",
    "status": "Partly",
    "statusNote": "In October, OpenAI published early results from measurement partners, including one advertiser compared with paid search. They are selected cases published by the company selling the ads, not a benchmark."
  },
  {
    "signal": "Uptake of multichannel operating tools and cross-channel agent actions",
    "why": "Shows whether the operating layer consolidates",
    "changes": "Would confirm or remove Shift 08",
    "status": "Not yet"
  },
  {
    "signal": "Post-purchase agents handling returns, amendments and refunds at scale",
    "why": "A purchase an agent cannot amend is an incomplete capability",
    "changes": "Would extend the stack's authority past the transaction",
    "status": "Not yet"
  }
]

export const CONCLUSION: string[] = [
  "The version of this story told loudest is that consumers will hand their shopping to agents. The evidence does not support that for 2027. Every agent purchase I can verify still begins with a person approving it or setting the rule, and the one disclosed comparison of native AI checkout against a retailer's own checkout favored the retailer.",
  "What has changed is less visible and harder to undo. Commerce systems are now built on the assumption that software may take part: storefronts expose tools, payment tokens carry limits, merchants decide which agents may enter, and ad systems turn conversations into auctions. Inside the merchant's own business, software has started changing prices, moving budgets and sending campaigns under rules a person wrote.",
  "So the 2027 question for an operator is not whether to believe in agentic commerce, but which decisions you are prepared to let software execute, under what limits, with what record kept, and measured by whom."
]
export const CLOSING_QUESTION: string = "If software can already act inside your business, what have you actually decided it is allowed to do?"
export const METHOD: string = "Claims are drawn from primary sources where they exist: company announcements, product documentation, developer changelogs, earnings calls and published research. Where a figure comes from a company describing its own product, it is attributed to that company. Benchmark results come from simulations and are not evidence about production performance. Survey results measure stated willingness, not behavior. Absence of evidence is reported as the limit of my own search rather than proof of absence. In particular, as of December 20, 2026 I found no platform, network or retailer reporting an exact share of orders placed by agents, with a definition I could check. The closest are Adyen's bound of less than 0.5%, the two totals Triple Whale published, and counts from Uber and DoorDash. If an exact share exists somewhere I have not looked, this report should change first where it says so."

export type TrackerEntry = {
  date: string
  org: string
  development: string
  /** Shift this evidence bears on. */
  affects: string
  /** Primary source, company claim, independent research, reporting. */
  evidenceType: string
  changed: string
  /** Optional TRH article covering this development. Lets the tracker link
   *  forward as new research is published during 2027. */
  href?: string
}

/**
 * Verified developments, newest first. Add entries during 2027 by inserting at
 * the top of this array.
 */
export const EVIDENCE_TRACKER: TrackerEntry[] = [
  {
    date: '2026-12-21',
    org: 'Stripe',
    development: 'Announced an Agentic transactions filter in the Dashboard payments list for payments Stripe classifies as initiated by an AI agent, using the payment credential, browser signals where Stripe.js or Radar.js runs, and identity the agent presents; Stripe Support said a recommendation alone does not put a sale in the filter',
    affects: 'Measurement',
    evidenceType: 'Company announcement (X post); platform documentation',
    changed: 'A payment processor now labels agent-initiated payments inside the merchant\'s own transaction list. The label is Stripe\'s classification of who submitted the payment, not a measure of influence or incrementality. Stripe published no accuracy rate, availability details or volume. Its documentation describes originating-agent tags for orders through its managed agent checkout, and the API field for agent details is in private preview, so detection does not necessarily identify which agent made a payment',
    href: '/blog/stripe-agentic-transactions-attribution',
  },
  {
    date: '2026-12-21',
    org: 'Amazon and Instinct',
    development: 'U.S. Instinct users can get product recommendations from Amazon\'s store in iMessage and RCS chats, supplied by Alexa for Shopping through what Amazon calls its Shopping Model Context Protocol; no Amazon account is needed to see them, and the shopper completes the purchase on Amazon\'s app or website',
    affects: 'Website handoff',
    evidenceType: 'Company announcement; press reporting for advertising',
    changed: 'Amazon distributed its shopping intelligence through another company\'s agent without transferring checkout: its assistant supplies the products and the purchase stays on Amazon. Amazon disclosed no financial terms or usage and did not say whether other agents will get the same access. GeekWire reports the recommendations include sponsored items',
    href: '/blog/amazon-instinct-ai-agent-alexa-for-shopping',
  },
  {
    date: '2026-12-18',
    org: 'Stripe',
    development: 'Reported to be testing referral fees for AI shopping agents. Documentation for the private preview lets an agent or marketplace attach an agreed percentage fee to a shared payment token; Stripe applies it to each captured amount and invoices the paying business monthly, and refunds and disputes do not reverse it during the preview',
    affects: 'Advertising',
    evidenceType: 'Platform documentation (private preview); press reporting',
    changed: 'A payment credential can now carry the agent\'s commercial terms. The field accepts 0 to 50 percent, a technical range and not a standard rate. Stripe disclosed no merchants, negotiated rates or volume, and nothing shows whether the fee changes what an agent recommends',
    href: '/blog/stripe-referral-fees-ai-shopping-agents',
  },
  {
    date: '2026-12-17',
    org: 'Shop (Shopify)',
    development: 'Shop skill release v1.4.0 added agent tools to create and manage standing spend permissions; Shop\'s help center documents weekly, monthly or total limits with an optional per-purchase cap, purchases over the limit need the shopper\'s approval, and refunded or failed payments are not added back to the limit',
    affects: 'Trust',
    evidenceType: 'Developer release notes; help documentation',
    changed: 'Standing approval for agent purchases is documented on a consumer wallet used by several personal agents. The date marks the developer release, not a consumer launch, and the help page is undated. Shop disclosed no usage or eligible countries, and Shopify says its admin does not show whether a dots order was approved at checkout or in advance',
    href: '/blog/shop-agent-spend-permissions-refunds',
  },
  {
    date: '2026-12-16',
    org: 'Adobe',
    development: 'Announced Personal Agent Optimization, new agent features in Sites Optimizer and Adobe Commerce Business Agent, with support for Personal Agent Protocol',
    affects: 'Software interface',
    evidenceType: 'Company announcement; trade press for availability',
    changed: 'A large commerce software vendor now sells separate tools for agent access and agent transactions. TechTarget reports that Personal Agent Optimization is generally available to Sites Optimizer customers and that Business Agent has reached a limited number of Commerce customers. Adobe named no customer using the tools and disclosed no results or transaction volume',
    href: '/blog/adobe-personal-agent-optimization-business-agent',
  },
  {
    date: '2026-12-10',
    org: 'Google',
    development: 'UCP-powered checkout with Google Pay rolling out to general availability in U.S. YouTube Ads, on mobile and TV, in Demand Gen and Performance Max campaigns; merchants onboarding through BigCommerce, Salesforce and Stripe, with PayPal and WooCommerce to follow; Shopify extends UCP checkout on Google to all eligible merchants in the U.S., Canada and Australia',
    affects: 'Website handoff',
    evidenceType: 'Company announcement; platform documentation',
    changed: 'Checkout on Google moved beyond AI Mode, Gemini and organic listings into paid video ads, and onboarding moved onto the commerce platforms merchants already use. Google says hundreds of thousands of brands are active on UCP across its surfaces but disclosed no transaction volume, conversion rates or ad results, and its Merchant Center help page still describes checkout on Google as available to select merchants',
    href: '/blog/google-universal-cart-retailers-ucp-checkout',
  },
  {
    date: '2026-12-02',
    org: 'OpenAI',
    development: 'ChatGPT Wallet, launched November 13 in dots for U.S. Pro subscribers, began rolling out to eligible U.S. Plus subscribers with dots; each purchase request needs biometric approval, then a network payment token is used on the merchant\'s existing checkout, with no Wallet-specific merchant integration',
    affects: 'Website handoff',
    evidenceType: 'Company announcement, terms and documentation; card network partner release',
    changed: 'A rollout to eligible users, not a measure of use: agent payment runs through the merchant\'s own checkout rather than a protocol integration; the merchant stays merchant of record, the issuer and merchant still decide authorization and acceptance, advance delegation appears in the terms but is not live, and no volume or adoption was disclosed',
    href: '/blog/chatgpt-wallet-agent-checkout-merchant',
  },
  {
    date: '2026-12-01',
    org: 'Google',
    development: 'Search Console added clicks and average CTR to its generative AI performance reports for Search and Discover, and began a gradual rollout of grouped AI queries with impression share ranges',
    affects: 'Measurement',
    evidenceType: 'Platform documentation',
    changed: 'Site owners can now see visits from AI Overviews and AI Mode, though still not the individual queries behind them or which of the two surfaces sent them',
    href: '/blog/google-search-console-generative-ai-visibility',
  },
  {
    date: '2026-11-30',
    org: 'Amazon and Perplexity',
    development: 'On Amazon\'s amended complaint, a federal court dismissed the federal computer-access claim as to Comet on desktop, including use by Perplexity employees, but let it proceed as to Comet for iOS, where Amazon alleges Perplexity\'s servers request Amazon pages directly using the customer\'s session',
    affects: 'Trust',
    evidenceType: 'Court order (motion to dismiss)',
    changed: 'After the Ninth Circuit vacated Amazon\'s injunction in August, the desktop theories failed under federal law while the iOS theory survived at the pleading stage; these are allegations, not a finding of liability, and not a general rule for shopping agents',
    href: '/blog/amazon-ai-walled-garden',
  },
  {
    date: '2026-11-30',
    org: 'Adyen and Triple Whale',
    development: 'Adyen reported that fewer than 0.5% of online retail transactions were agentic over Black Friday weekend. Triple Whale reported 5,708 orders placed by AI agents, worth $845,000, and 35,114,181 total orders for November 27 to 30',
    affects: 'Measurement',
    evidenceType: 'Company data releases (payments platform; analytics provider)',
    changed: 'The first bound from a payments platform and the first agent order count published beside a total. Neither defines an agent order, Adyen gave no exact figure, and Triple Whale does not say whether both totals cover the same stores',
  },
  {
    date: '2026-11-28',
    org: 'Accertify',
    development: 'Early Black Friday analysis: among its Device Intelligence clients, 55% of merchants experienced agent-facilitated transactions, which appeared in well under 1% of all purchases; Muse was about 70% of detected agentic orders, and agentic purchases averaged $209',
    affects: 'Measurement',
    evidenceType: 'Company data release (fraud-screening provider)',
    changed: 'A fraud-screening provider reported a bound on the purchase share of agent-facilitated checkout at a holiday peak: activity reached many merchants in its sample but was rare at the purchase level; a client sample, "agent-facilitated" is not defined as agent-initiated, and detection method, sample size, geography and the exact share are not disclosed',
    href: '/blog/accertify-black-friday-agentic-checkout-scale',
  },
  {
    date: '2026-11-24',
    org: 'Walmart and Meta',
    development: 'Muse can shop Walmart through the Walmart Agent Gateway; Agent Profiles are live, with a customer-set spending limit, purchase approval and a history of agent-placed orders; checkout uses a card saved in the Walmart account',
    affects: 'Trust',
    evidenceType: 'Company announcement',
    changed: 'The agent Amazon blocked for not identifying itself was admitted by another retailer under that retailer\'s account, limits and payment; Walmart runs its own check, so this is not cross-network acceptance',
  },
  {
    date: '2026-11-19',
    org: 'AWS',
    development: 'AgentCore agents can buy select x402-enabled AWS Marketplace products per request in USD, billed to the existing AWS account; fixed signed quotes, optional session spending caps, Private Marketplace limits, CloudTrail audit',
    affects: 'Governance',
    evidenceType: 'Company announcement and documentation',
    changed: "Companies can approve a budget and an eligible catalog rather than each purchase; in AWS's recommended pattern the agent's role cannot create or expand its own payment session; no volume or adoption disclosed",
    href: '/blog/aws-marketplace-agentcore-agentic-payments-x402',
  },
  {
    date: '2026-11-18',
    org: 'Target',
    development: 'CEO said shoppers using Ask Target, an AI shopping assistant in beta on Target.com and the Target app since October 21, move to purchase at about twice the rate seen elsewhere; comparison group, unit, period and sample size not disclosed',
    affects: 'Measurement',
    evidenceType: 'Earnings call (CEO remarks)',
    changed: 'A retailer reported its own assistant as an in-funnel behavioral metric; a comparison of users with everyone else, not an incrementality result',
    href: '/blog/target-ask-target-ai-shopping-assistant-purchase-rate',
  },
  {
    date: '2026-11-13',
    org: 'Sierra and Meta',
    development: 'Personal Agent Protocol 1.0 announced, listing 102 design partners including Walmart, OpenAI, Shopify, Stripe, Visa and Mastercard; Shopify began serving the protocol file on its online stores, and Sierra says the protocol is on for everyone who uses Muse',
    affects: 'Trust',
    evidenceType: 'Published specification; company statements',
    changed: 'The two-grant model moved from a specification to live infrastructure. Shopify stores get the file by platform default, so a live file does not show that a merchant chose it, and being a design partner does not show implementation. No session, order or transaction volume was disclosed',
    href: '/blog/personal-agent-protocol-ai-commerce',
  },
  {
    date: '2026-11-10',
    org: 'OpenAI',
    development: 'Businesses in ChatGPT beta: verified profiles, product feeds, aggregate insights, and U.S. Business Agents that cannot complete purchases',
    affects: 'Website handoff',
    evidenceType: 'Company announcement, terms and documentation',
    changed: 'OpenAI is not the seller',
    href: '/blog/openai-business-hub-chatgpt-business-agents',
  },
  {
    date: '2026-11-05',
    org: 'Visa',
    development: 'Visa Agentic Commerce Benchmark: 22 AI models from 12 labs ran 15 simulated shopping episodes three times each; 57.2% of 990 runs passed, and 54% of failed runs still ended in a simulated purchase decision. Checkout, payment and order placement were excluded',
    affects: 'Trust',
    evidenceType: 'Company research (whitepaper and published results)',
    changed: 'The first published measurement of whether an agent knows enough to act before payment controls apply; simulated, first party and not independently reproduced',
    href: '/blog/visa-agentic-commerce-benchmark-ai-shopping-failures',
  },
  {
    date: '2026-11-04',
    org: 'Uber',
    development: 'Finance chief said AI agents had produced about 500 Uber Eats orders and four rides, in an answer that put one Halloween week at about 320 million trips across both services',
    affects: 'Measurement',
    evidenceType: 'Earnings call (official transcript)',
    changed: 'A second platform count of orders placed by agents; the answer does not say whether the agent counts cover that same week',
  },
  {
    date: '2026-10-29',
    org: 'DoorDash',
    development: 'CEO said third-party AI agents had produced "maybe several hundred orders in total" since going live and called it "a fairly low use case"; the company reported 993 million Total Orders for the quarter',
    affects: 'Measurement',
    evidenceType: 'Earnings call (CEO remarks) and SEC filing',
    changed: 'The first platform count of orders placed by outside agents; a rough count with no period attached, not a share of orders',
  },
  {
    date: '2026-10-29',
    org: 'DoorDash and Instacart',
    development: 'Definitive agreement for DoorDash to acquire Instacart (about $17 billion equity value), subject to Instacart shareholder approval and U.S., Canadian and Israeli regulatory clearance; expected to close at the end of 2027 or in the first half of 2028; DoorDash expects to keep Instacart\'s brand, app and enterprise technology products',
    affects: 'Operating layer',
    evidenceType: 'Merger agreement (SEC filing) and company announcement',
    changed: 'A delivery network agreed to buy the grocery technology, fulfillment and retail media stack many retailers rent, framing its AI strategy as winning physical fulfillment rather than the assistant; pending, with no combined AI product announced',
    href: '/blog/doordash-instacart-physical-layer-ai-commerce',
  },
  {
    date: '2026-10-27',
    org: 'Shopify',
    development: 'Expanded its invite-led Promoted Placements beta to include Shop Campaigns: agent developers can earn commissions that merchants fund, added to Shopify\'s 0.3% base rate, when the shopper buys in Shop',
    affects: 'Advertising',
    evidenceType: 'Developer changelog and documentation',
    changed: 'Merchants can now fund what an agent\'s developer earns, and the total rate appears beside the product in catalog search results. The date marks this expansion, not the program\'s original launch. Shopify reverses commissions on refunded orders and tells developers to disclose them; it does not say whether the rate affects ranking, and disclosed no participants or volume',
    href: '/blog/stripe-referral-fees-ai-shopping-agents',
  },
  {
    date: '2026-10-26',
    org: 'Shopify',
    development: 'Knowledge base built into the admin under Agentic: storefront-drafted facts stay unpublished until approved, admin-linked facts publish when Shopify creates them, replacing the Knowledge Base app (retired January 15, 2027)',
    affects: 'Software interface',
    evidenceType: 'Platform changelog and documentation',
    changed: 'Non-product facts for AI agents became a merchant-approved, field-level record inside the platform; no AI channel is named as querying it and no outcome data is published',
    href: '/blog/shopify-ai-knowledge-base-ecommerce-geo',
  },
  {
    date: '2026-10-26',
    org: 'The RealReal',
    development: 'Tightened bot defenses so outside agents find it much harder to log in, add to cart and check out, while they can still surface listings, after a reported Muse test repeatedly renewed 20-minute cart holds on one-of-one items without a purchase',
    affects: 'Trust',
    evidenceType: 'Company statement reported by The Verge',
    changed: 'A retailer separated discovery from cart and checkout permissions for outside agents, and the trigger was a reservation, not a purchase',
    href: '/blog/realreal-meta-muse-ai-agent-inventory-holds',
  },
  {
    date: '2026-10-24',
    org: 'Visa',
    development: 'October 2026 edition of its public rules makes a cardholder responsible for any action a registered Agentic Payment Provider takes in an agent transaction, as if the cardholder had initiated it; the rule itself was last updated in April',
    affects: 'Trust',
    evidenceType: 'Network rules',
    changed: 'A card network has published who answers for an agent. The rule covers registered providers only and adds no separate dispute process for an agent that misreads an instruction',
  },
  {
    date: '2026-10-21',
    org: 'Meta',
    development: 'Reported more than 10 million Muse setups in the US and Canada in about six weeks, about 25% of setups using it on a given day, shopping as the top use case (over 25% of weekly actives) and an average purchase over $200 including travel',
    affects: 'Measurement',
    evidenceType: 'Earnings call',
    changed: 'A consumer agent published usage and purchase-size figures, but no purchase count, transaction volume or weekly active base; transaction fees remain planned, not charged',
    href: '/blog/meta-muse-shopping-agent-commerce-adoption',
  },
  {
    date: '2026-10-21',
    org: 'Walmart',
    development: 'Announced Agent Profiles (launching within a month) and an invitation-only Agent Gateway beta that connects outside agents through Sparky over MCP, with customer approval or spending limits and no card access for agents',
    affects: 'Trust',
    evidenceType: 'Company announcement',
    changed: 'A retailer defined outside agents as separate, revocable users of a customer\'s account instead of blocking them or requiring its own agent; no participants or usage disclosed',
    href: '/blog/walmart-agent-gateway-agent-profiles',
  },
  {
    date: '2026-10-20',
    org: 'Visa, BILL and Billtrust',
    development: 'Live pilot in which BILL\'s Payment Agent completes buyer-approved supplier invoice payments through Billtrust portals using Visa\'s Trusted Agent Protocol and tokenized credentials',
    affects: 'Buyer to operator',
    evidenceType: 'Company announcement',
    changed: 'An agent moved real business payments, but only by executing instructions already approved on the buyer side; no volume disclosed',
    href: '/blog/visa-bill-billtrust-ai-agent-b2b-payments',
  },
  {
    date: '2026-10-16',
    org: 'Shopify',
    development: 'Checkout MCP and Cart MCP support UCP buyer consent (2026-08-25): analytics, preferences, sale or sharing, and marketing with email and SMS',
    affects: 'Trust',
    evidenceType: 'Platform documentation',
    changed: 'Consent state can travel with agentic checkout, but no AI platform has said it sends it',
    href: '/blog/shopify-ucp-buyer-consent-agentic-checkout',
  },
  {
    date: '2026-10-15',
    org: 'Google',
    development: 'Universal Cart live in U.S. Search and Gemini, with checkout on Google or a one-way transfer to the merchant\'s cart',
    affects: 'Website handoff',
    evidenceType: 'Company announcement and documentation',
    changed: 'The May announcement became a live product. The shopping state now sits with Google until checkout, and no usage has been disclosed',
    href: '/blog/google-universal-cart-retailers-ucp-checkout',
  },
  {
    date: '2026-10',
    org: 'Shopify',
    development: 'Official connectors let merchants manage products, collections, inventory and percentage discounts from ChatGPT, Claude, Gemini, Grok, Meta Muse, Perplexity and Microsoft Copilot',
    affects: 'Buyer to operator',
    evidenceType: 'Platform documentation',
    changed: 'Catalog work moved into general-purpose assistants, while refunds, captures, cancellations, returns, gift cards, payments, taxes and domains stayed blocked for every connected tool',
    href: '/blog/shopify-ai-connectors-chatgpt-claude-gemini',
  },
  {
    date: '2026-10-11',
    org: 'Google',
    development: 'UCP Analytics in Merchant Center, with an alpha API covering AI Mode and Gemini, reporting Buy clicks, purchases, purchase rate, AOV and cancellations',
    affects: 'Measurement',
    evidenceType: 'Platform documentation',
    changed: 'The transaction funnel for AI checkout got a denominator. Consideration, what the AI looked at before the Buy click, still has none',
    href: '/blog/google-ucp-analytics-merchant-center-ai-checkout',
  },
  {
    date: '2026-10-06',
    org: 'Sierra and Meta',
    development: 'Personal Agent Protocol announced, with Genesys, Instinct, Rocket, Shopify, Stripe and Walmart as named partners',
    affects: 'Trust',
    evidenceType: 'Company announcement',
    changed: 'Customer access and business permission proposed as two grants in one session. Specification not yet published',
    href: '/blog/personal-agent-protocol-ai-commerce',
  },
  {
    date: '2026-10-05',
    org: 'TikTok',
    development: 'Buy Direct, a native in-feed checkout that requires a UCP integration, and a Shopping Assistant, both in eligibility-based testing',
    affects: 'Website handoff',
    evidenceType: 'Company announcement',
    changed: 'Another surface offered native checkout while keeping the brand as merchant of record',
  },
  {
    date: '2026-10-05',
    org: 'OpenAI',
    development: 'Published early ChatGPT Ads results from measurement partners, including WeightWatchers\' attributed cost per acquisition at 15.3% below its blended paid search benchmark',
    affects: 'Advertising',
    evidenceType: 'Company announcement citing measurement partners',
    changed: 'The first comparison I found between ads inside an assistant and paid search. One advertiser, measured by attribution and published by the seller of the ads',
  },
  {
    date: '2026-09-30',
    org: 'Mastercard',
    development: 'A score estimating how likely a transaction was initiated by an AI agent, in United States testing',
    affects: 'Trust',
    evidenceType: 'Company announcement',
    changed: 'Networks began giving issuers a signal for agent activity rather than inferring it from behavior',
  },
  {
    date: '2026-09-29',
    org: 'Amazon Ads',
    development: 'Full-Funnel Campaigns allocate one daily budget across sponsored ads, display, video and streaming TV in real time',
    affects: 'Buyer to operator',
    evidenceType: 'Product documentation',
    changed: 'Budget allocation and channel mix moved inside the optimizer by default',
    href: '/blog/amazon-full-funnel-campaigns-ai-channel-mix',
  },
  {
    date: '2026-09-28',
    org: 'Shopify',
    development: 'WebMCP tools extended into checkout, with order placement after buyer confirmation',
    affects: 'Software interface',
    evidenceType: 'Developer changelog',
    changed: 'The software interface reached checkout, while agent identity was explicitly separated from permission to buy',
    href: '/blog/shopify-webmcp-checkout-ai-agent-storefront',
  },
  {
    date: '2026-09-25',
    org: 'Walmart',
    development: 'CEO letter: information shared with Sparky will not be used to raise a price or hide lower-priced options',
    affects: 'Governance',
    evidenceType: 'Company commitment',
    changed: 'A retailer published limits on what its assistant may do with what it knows',
    href: '/blog/walmart-sparky-ai-personalization-pricing-governance',
  },
  {
    date: '2026-09-24',
    org: 'Anthropic',
    development: 'Project Swap, a controlled 201 person agent market',
    affects: 'Trust',
    evidenceType: 'Company research, controlled experiment',
    changed: 'Imperfect models of what people wanted, not negotiation, accounted for most of the shortfall',
    href: '/blog/anthropic-project-swap-agentic-commerce-shopper-preferences',
  },
  {
    date: '2026-09-23',
    org: 'Amazon',
    development: 'Seller Assistant workflows that execute restocking and pricing under seller guardrails, a plugin for Claude and Amazon Quick, and multichannel tools in Seller Central',
    affects: 'Operating layer',
    evidenceType: 'Company announcement',
    changed: 'Merchant-side write authority and cross-channel operations arrived in the same release',
  },
  {
    date: '2026-09-22',
    org: 'Shopify and Google',
    development: 'Direct checkout in Google AI Mode and Gemini is active by default for eligible Shopify stores, while Shopify\'s managed setting automatically enrolls eligible stores in new agentic storefront channels as they become available',
    affects: 'Website handoff',
    evidenceType: 'Vendor documentation',
    changed: 'Agent checkout arrived as a platform default with an opt out, moving the evidence from named retailer implementations to platform level distribution',
    href: '/blog/agentic-commerce-platform-default-shopify-google',
  },
  {
    date: '2026-09-20',
    org: 'Amazon',
    development: 'Blocked Meta\'s Muse agent from shopping on Amazon.com, saying the agent did not identify itself',
    affects: 'Trust',
    evidenceType: 'Trade reporting with company statement',
    changed: 'Merchant permission was enforced against an agent rather than debated',
  },
  {
    date: '2026-09-18',
    org: 'Ant International',
    development: 'Account for Agent, a business account for agent use built on know your agent enabled smart contracts',
    affects: 'Trust',
    evidenceType: 'Company announcement',
    changed: 'Agent identity machinery pointed at merchant operations rather than only at buyers',
    href: '/blog/ant-international-account-for-agent-merchant-operations',
  },
  {
    date: '2026-09-16',
    org: 'Tapestry and Google',
    development: 'Coach and Kate Spade purchasable in Gemini and AI Mode through UCP, checkout via Google Pay with no redirect',
    affects: 'Website handoff',
    evidenceType: 'Company release, primary',
    changed: 'A named brand shipped agentic checkout in production, with explicit consumer approval per transaction',
  },
  {
    date: '2026-09-16',
    org: 'OpenAI',
    development: 'Sponsored Agents test, plus ChatGPT Ads for Shopify merchants',
    affects: 'Advertising',
    evidenceType: 'Company announcement',
    changed: 'A labeled commercial conversation appeared after the ad click, separate from the assistant',
    href: '/blog/openai-sponsored-agents-chatgpt-ads-shopify',
  },
  {
    date: '2026-09-15',
    org: 'Cloudflare',
    development: 'Separate search, training and agent crawler controls, with Disallow AI Training',
    affects: 'Trust',
    evidenceType: 'Vendor product change',
    changed: 'Access to content became four decisions instead of one',
    href: '/blog/ai-visibility-permission-stack-cloudflare',
  },
  {
    date: '2026-09-09',
    org: 'Ant International, Mastercard, Visa',
    development: 'Know Your Agent interoperability collaboration',
    affects: 'Trust',
    evidenceType: 'Joint announcement',
    changed: 'The industry aligned on the questions about an agent, while each network kept its own decision',
    href: '/blog/visa-mastercard-know-your-agent-interoperability',
  },
  {
    date: '2026-08-31',
    org: 'Alibaba Qwen team',
    development: 'E-Commerce Bench, a 365 day simulated store operation across 18 models',
    affects: 'Buyer to operator',
    evidenceType: 'Independent research, simulation',
    changed: 'Showed the top earning model was also among the worst at avoiding fraudulent suppliers',
  },
  {
    date: '2026-08-31',
    org: 'Google',
    development: 'Generative AI performance report in Search Console expanded worldwide',
    affects: 'Measurement',
    evidenceType: 'Platform documentation',
    changed: 'Site owners got a first party view of appearances in AI surfaces, with no queries or clicks',
    href: '/blog/google-search-console-generative-ai-visibility',
  },
  {
    date: '2026-08-05',
    org: 'Shopify',
    development: 'WebMCP tools live on every Liquid storefront and the Hydrogen developer preview, with nothing to install',
    affects: 'Software interface',
    evidenceType: 'Developer changelog',
    changed: 'An agent interface shipped as a platform default rather than an app',
    href: '/blog/shopify-webmcp-checkout-ai-agent-storefront',
  },
  {
    date: '2026-08-05',
    org: 'Shopify',
    development: 'Second quarter call: AI-driven traffic and orders to Shopify stores tripled year over year, with agentic volume "still small relative to our massive GMV"',
    affects: 'Measurement',
    evidenceType: 'Earnings call',
    changed: 'Growth was disclosed on an undisclosed base, which is still not transaction volume',
  },
  {
    date: '2026-06-23',
    org: 'Criteo and Albertsons',
    development: 'Sponsored Products running inside a retailer\'s AI shopping assistant, defined by Criteo as a page type',
    affects: 'Advertising',
    evidenceType: 'Company announcement and documentation',
    changed: 'Retail media absorbed the assistant into existing campaigns, bids and reporting',
    href: '/blog/ai-shopping-assistant-retail-media-sponsored-products',
  },
  {
    date: '2026-05-20',
    org: 'Google',
    development: 'Universal Cart, UCP in ad formats, AI performance insights in Merchant Center',
    affects: 'Website handoff',
    evidenceType: 'Company announcement',
    changed: 'Cross retailer carts and share of voice measurement entered the same stack',
  },
  {
    date: '2026-03-24',
    org: 'OpenAI',
    development: 'Shifted emphasis toward product discovery and let merchants use their own checkout experiences',
    affects: 'Website handoff',
    evidenceType: 'Company announcement',
    changed: 'Native AI checkout became one option among several rather than the presumed path',
  },
  {
    date: '2026-03-18',
    org: 'Walmart',
    development: 'WIRED reported that Walmart\'s native checkout test inside ChatGPT converted at roughly a third of the rate of click-through to Walmart.com',
    affects: 'Website handoff',
    evidenceType: 'Trade reporting',
    changed: 'The one disclosed comparison favored the merchant\'s own checkout, and Walmart moved to its own agent inside AI surfaces',
  },
  {
    date: '2026-02-10',
    org: 'W3C, Google, Microsoft',
    development: 'WebMCP draft published, early Chrome implementation behind a flag',
    affects: 'Software interface',
    evidenceType: 'Standards draft',
    changed: 'A page level way for sites to declare tools to agents entered standardization',
  },
  {
    date: '2026-01',
    org: 'Google and partners',
    development: 'Universal Commerce Protocol released as an open standard',
    affects: 'Website handoff',
    evidenceType: 'Company announcement',
    changed: 'A shared structure for agent to merchant transactions became available',
    href: '/blog/amazon-joins-universal-commerce-protocol',
  },
]

export type EvidenceNumber = {
  value: string
  label: string
  source: string
}

/**
 * Verified figures used as an early visual anchor. The first entry marks the
 * missing market-wide share: it is the spine of the report.
 */
export const EVIDENCE_NUMBERS: EvidenceNumber[] = [
  { value: 'Unverified', label: 'Market-wide share of agent-initiated orders. Figures from individual companies are well below 1%.', source: 'Adyen and Accertify, November 2026; my search' },
  { value: '~1/3', label: 'Conversion of Walmart\'s native checkout test inside ChatGPT, relative to click-through to Walmart.com', source: 'WIRED' },
  { value: '3x', label: 'Year over year growth in AI-driven orders to Shopify stores, on a base Shopify calls still small', source: 'Shopify, Q2 2026 call' },
  { value: '63 of 100', label: 'Bare brand-name searches for major brands showing an AI Overview by September 30, up from 5 of 98 on July 1', source: 'Ahrefs' },
  { value: '61%', label: 'Pairwise agreement between an agent\'s model of a person and their own preferences', source: 'Anthropic Project Swap' },
  { value: '18.48%', label: 'Of spend sent to fraudulent suppliers by the top earning model', source: 'E-Commerce Bench, simulation' },
]
