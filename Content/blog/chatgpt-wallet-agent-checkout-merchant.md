# ChatGPT Wallet: Agent Checkout and the Merchant

**Status:** PUBLISHED 2026-12-04 (Release 2.25). Two senior-editor rounds; final verdict "ready to ship after three precision edits", all applied; shipped on Robert's "ship it".
**Type:** Authority article, standalone
**Assignment:** TRH, 2026-12-04
**Body word count:** 1,186 (body.md method, H1 excluded). 4 internal links (cap 4), 7 external sources. 0 em or en dashes. One closing question. No Key findings box. No chart.
**Sources read:** December 4, 2026, in the browser. No live purchase was made.

---

## SEO PACKAGE

- **title (editorial H1):** ChatGPT Wallet Moves Approval Into the Conversation. Checkout Still Belongs to the Merchant. ("Conversation" rather than "Chat", because Wallet is not available in the Chat mode.)
- **meta_title:** ChatGPT Wallet Explained: How Agent Purchases Reach Checkout (60 characters)
- **slug:** chatgpt-wallet-agent-checkout-merchant
- **category:** E-commerce Strategy
- **meta_description:** ChatGPT Wallet lets a dot pay after the shopper approves with Face ID or Touch ID. How the token reaches the merchant's checkout, and what can still fail.

---

## DRAFT BODY

### ChatGPT Wallet Moves Approval Into the Conversation. Checkout Still Belongs to the Merchant.

On November 13, OpenAI [introduced ChatGPT Wallet](https://openai.com/index/introducing-chatgpt-wallet/), built with American Express, Chase, Mastercard and Visa. It launched inside dots, ChatGPT's proactive assistants, for U.S. Pro subscribers. On December 2, [American Express said](https://www.americanexpress.com/en-us/newsroom/technology-innovation/chatgpt-wallet-expands-to-more-amex-card-members/) Wallet was rolling out to eligible U.S. Plus subscribers with access to dots, and OpenAI's help center says dots are reaching Plus gradually.

The easy reading is that ChatGPT can now buy things. The documentation describes something narrower. Wallet moves the shopper's approval into the conversation. After approval, Wallet supplies a substitute payment credential. The dot submits it through the merchant's existing checkout, where payment and order checks still apply.

### Where Wallet works, and where it does not

Wallet is a dots feature. [OpenAI's help center](https://help.openai.com/en/articles/20001654-making-purchases-with-chatgpt-wallet) says it is not available in Chat, Work or standalone Codex threads, so an ordinary ChatGPT conversation cannot pay. It is also separate from the Business Agents in [OpenAI Business Hub](/blog/openai-business-hub-chatgpt-business-agents), which a business publishes and which cannot complete purchases. A Business Agent speaks for the store. A dot with Wallet acts for the shopper.

### Four steps, four different decisions

The documentation splits a Wallet purchase into four steps with distinct responsibilities.

**1. The shopper approves.** The dot prepares the order, and Wallet shows the merchant, items, total, selected card and any recurring-payment terms. The shopper approves with Face ID, Touch ID or a similar check. [The Wallet terms](https://openai.com/policies/chatgpt-wallet-terms/) limit that approval to the merchant, items, amount, card, recipient and delivery details shown.

**2. A substitute credential is issued.** After approval, OpenAI says the payment network provides a payment token with its own card number, security code and expiration date. [OpenAI's merchant guide](https://learn.chatgpt.com/commerce/guides/accept-payments) says the business receives a network token, not the full card number, and that the shopper's consent covers only that transaction. The merchant may not reuse or save it for a separate purchase.

**3. The order goes through the merchant's checkout.** The dot fills in the merchant's existing checkout from ChatGPT's cloud browser. The merchant guide says no Wallet-specific integration is required.

**4. The merchant confirms, or does not.** Under the terms, the issuer "decides whether to authorize the transaction," and the merchant decides whether to accept and fulfill the order. The help center tells shoppers that "Ready to check out" means only that their approval is complete. It "does not confirm that the merchant has placed your order."

**The shopper approves, the dot submits, and the merchant confirms.** The issuer's payment authorization is a separate decision: approval is not authorization, and authorization is not acceptance. A shopper can approve a purchase the issuer declines. An issuer can authorize a charge the merchant's risk review later cancels, which OpenAI's announcement names as a risk for legitimate agent purchases.

### How this differs from Instant Checkout

When OpenAI [launched Instant Checkout](https://openai.com/index/buy-it-in-chatgpt/) in September 2025, it ran on the Agentic Commerce Protocol, built with Stripe. ChatGPT sent order details to the merchant's backend through the protocol. The merchant accepted or declined the order and processed payment through its existing provider. Merchants applied, integrated and paid a fee on completed purchases.

In March, OpenAI [said](https://openai.com/index/powering-product-discovery-in-chatgpt/) the first version lacked the flexibility it wanted. It shifted its focus to product discovery and let merchants use their own checkout, while keeping ChatGPT apps open to merchants that wanted deeper integrations. I covered [that pullback](/blog/chatgpt-shopping-pullback-sellers) at the time.

The merchant was merchant of record in both models. The Wallet terms say it plainly: "The merchant is the seller and merchant of record." What changed is where the integration lives. Instant Checkout asked the merchant to build an endpoint for the agent. Wallet treats the merchant's existing checkout page as the endpoint. That is why no integration is required, and why a merchant may not know an agent was involved unless its systems look for the signals. I could not find a merchant fee in the Wallet documentation.

### Approval today, delegation later

The current Wallet flow requires biometric approval for each purchase request.

The terms already leave room for more. They say the user must approve each purchase "or grant ChatGPT the authority to approve each purchase in advance." OpenAI's announcement says it expects users, over time, to delegate purchases within spending limits, categories or time periods. OpenAI does not document advance delegation as available today.

### No integration is not the same as every checkout working

The help center warns that Wallet may not complete checkout at every store, and OpenAI's announcement says some sites may block it unintentionally. The merchant guide explains why: risk systems tuned to detect bots can flag ChatGPT's cloud browser and cause purchases to fail.

The fixes OpenAI offers are optional. It is starting to relay signals such as IP-derived country, locale and time zone in the standard Forwarded HTTP header, and says they may vary by site during the rollout. It signs cloud browser requests with Web Bot Auth, which Akamai, Cloudflare, HUMAN and Vercel verify automatically, though its access page asks merchants to email OpenAI to ensure signatures arrive consistently. A signature identifies where the traffic came from. It does not prove the shopper approved the order.

The same page says OpenAI does not yet offer site owners a setting to require an additional human confirmation through ChatGPT. Merchants can still run their own checks and reject an order.

In August I argued that [the checkout page can disappear while the checkout system does more work](/blog/ai-checkout-interface-commerce-infrastructure). Here the page stays. Software fills it in, and the inventory, tax, fraud and order work behind it still has to succeed.

### A test plan with three separate outcomes

**Reaching checkout.** In CDN and firewall logs, look for verified ChatGPT browser requests. Where available, use Forwarded headers as risk context, not as proof of origin. Count how many reach cart and checkout pages, and where they stop: a block, a challenge or a timeout.

**Payment approved or declined.** Ask your processor which signals, if any, identify Wallet payments. A Payment Account Reference can link a token to the underlying payment account; it does not identify a Wallet purchase. Separate issuer declines from merchant risk declines.

**Order confirmed or canceled.** In the order system, count confirmed orders, orders later canceled by risk review, and authorizations with no order behind them. OpenAI tells shoppers who see a pending charge after a failed checkout to contact the merchant before trying again, so customer service may hear about these first. Watch for duplicate orders from retries.

Keep the three counts apart. Agent sessions at checkout are not payments, and approved payments are not orders.

### What it means

Wallet fits the pattern tracked in [AI Commerce 2027](/ai-commerce-2027): AI platforms take more of the interface while the merchant stays the seller. OpenAI has disclosed no volume, merchant count or conversion data, and Wallet is limited to eligible U.S. users with a dot, a supported device and a supported card. The shopper now approves in ChatGPT. The issuer, the merchant's risk systems and the order system still decide what happens next.

When a shopper says their dot bought something and your order system has no record of it, which of your logs will show where it stopped?

---

## RELATED CHANGES (Release 2.25)

### March pullback cross-link

Update box above the first paragraph of /blog/chatgpt-shopping-pullback-sellers (editor's text, full ship date in the label). Body text unchanged. The legacy triage correction (row 1, "transaction layer is gone") stays separate and is not addressed here.

### AI Commerce 2027

One tracker row, 2026-12-02, OpenAI, Website handoff, described as a rollout to eligible users, not adoption. Wording aligned with the body: "each purchase request needs biometric approval". No thesis, Signals or checkout-table changes. LAST_UPDATED and the sitemap date move to 2026-12-04.

### Overlap check

AI Commerce 2027 had no Wallet or dots row before this release. The article cites the page once and does not restate its thesis. The protected sentence "Infrastructure exists. Adoption evidence does not." is unchanged.
