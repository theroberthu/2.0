# Changelog

The record of what shipped and why. Each release notes: what changed, why,
expected impact, key commits, and follow-ups. Newest first. Releases are
thematic, not strict semver.

---

## Release 2.62 - Grocery price tests video page, one Short, Dulles title (2027-01-01)

**What changed.** New documentary companion page
`/videos/grocery-price-tests-same-cart-different-price` ("Why the Same Groceries
Can Cost You More", YouTube l-uNq89uJOg, uploaded December 30, 6:30, topic Retail
strategy), now the homepage featured video (`FEATURED_VIDEO_SLUG`, replacing the
Dulles page). New Short "Why Electric Trucks Can Lease Their Batteries"
(QpxOe_7lemY) at the top of `SHORTS`, related to the CATL battery-swap page. The
Dulles page's `youtubeTitle` updated to the retitled YouTube video ("Why Does
Dulles Still Need These Trucks After Building a $1.4 Billion Train System?");
page copy unchanged and still uses the MWAA paper's $1.3 billion. Local
thumbnails in `public/images/videos/` and `public/images/shorts/` (540x960).

**Sourcing.** Page text written from the YouTube transcript and checked against
Consumer Reports (December 9, 2025 investigation and press release: Seattle
basket totals $114.34 to $123.93, 39 volunteers, 193 analyzed submissions, about
three-quarters of products at more than one price, D.C. egg prices, the saltine
original-price example), Instacart (Eversight acquisition September 1, 2022;
pricing-tests statement December 18, 2025; end of item price tests December 22,
2025; pricing principles July 22, 2026), Instacart's 2025 10-K (338.8 million
orders), the FTC (January 2025 surveillance pricing findings; October 2026 6(b)
orders to nine companies) and Consumer Reports on Uber and Lyft (December 21,
2026). Changed from the narration: "74%" shown as "about three-quarters"; the
ketchup crossed-out-price example ($4.99 sale, $5.29 or $5.59 original) could not
be sourced, so the page uses Consumer Reports' saltine example of the same
tactic; "a small group of retail partners" dropped as not in Instacart's
statement. No blog pairing suggested.

**Checks.** tsc, lint and build pass. On a production build: page 200, title,
VideoObject and BreadcrumbList JSON-LD, zero dashes, /videos lists the page and
the Short, homepage features the new video, Dulles page shows the new YouTube
title, both thumbnails 200. Live (commit 15a55be): page 200 with VideoObject and
BreadcrumbList JSON-LD, homepage featured card, /videos lists the page and the
Short, Dulles page shows the new title, thumbnails 200, in the sitemap. IndexNow
200 for the page, /videos and /.

**Search Console (2027-01-01).** Test Live URL passed for the video page (video
detected, 1 valid Videos item, 1 valid Breadcrumbs), /videos (1 valid item) and /
(both available and indexable). Request Indexing accepted for all three. /videos
is still "Crawled - currently not indexed" with last crawl October 14, 2026, so
the December 30 request has not produced a recrawl yet; recheck later in January.
Requests used on 2027-01-01: three.

**Follow-ups.** Robert may soften the Dulles YouTube title's $1.4 billion (the
page's source says $1.3 billion). Add the ketchup example back if the
Same-Cart report confirms the prices.

---

## Release 2.61 - Dulles gates-on-wheels video page and five Shorts (2026-12-30)

**What changed.** New documentary companion page
`/videos/dulles-mobile-lounge-plane-mate` ("Why Dulles Still Needs Gates on
Wheels", YouTube CiAee9g_cec, uploaded December 27, 6:50, topic Aviation and
travel), now the homepage featured video (`FEATURED_VIDEO_SLUG`, replacing the
thrift store page). Five new Shorts added to the top of `SHORTS`: Southwest six
seats (related: Southwest seating page), the Mackinaw icebreaker (related:
icebreaker page), 3M Post-it Notes, Churu, and Nike's textile-waste match shirt
(related: Nike Aero-FIT page). Local thumbnails in `public/images/videos/` and
`public/images/shorts/` (540x960).

**Sourcing.** Page text written from the narration (Robert's Dec 22 caption file,
which matches the published chapters) and checked against MWAA's Dulles history
and AeroTrain pages, the MWAA AeroTrain paper ($1.3 billion design and
construction, used instead of the narration's unsourced $1.4 billion), the
Brookville announcement (NTP November 2, 2023, $16.4 million), the October 21,
2026 Package T RFI (vehicles no longer required once complete), the IAD Global
Gateway page ($3.75 billion, construction early 2028) and Axios on Concourse E
(November 10, 14 gates, international arrivals still shuttle to customs). Left
off the page as unsourced: daily trip counts, the June 2026 B-75/B-79 corridor
and July 2023 board document details. No blog pairing suggested.

**Checks.** tsc, lint and build pass. On a production build: page 200, title,
canonical, VideoObject and BreadcrumbList JSON-LD, zero dashes, /videos lists the
page and all five Shorts (77 documentaries, 121 Shorts), homepage features the
new video, all six thumbnails 200. Live: page 200 with VideoObject and
BreadcrumbList JSON-LD, homepage featured card, /videos lists the page and all
five Shorts, thumbnails 200, in the sitemap. IndexNow 200 for the page, /videos
and /.

**Search Console (2026-12-30).** Test Live URL passed for the video page (video
detected, 1 valid Breadcrumbs, 1 valid Videos item), /videos and / (both
available and indexable). Request Indexing accepted for all three. Note: before
this request, /videos was "Crawled - currently not indexed" (last crawl October
14, 2026); recheck in January. Requests used on 2026-12-30: four (look-back
article, video page, /videos, /).

---

## Release 2.60 - My 10 most-read articles of 2026 (2026-12-30)

**What changed.** New article `/blog/most-read-articles-2026`, "My 10 Most-Read
Articles of 2026, and the Claims That Didn't Hold Up" (1,477 words, E-commerce
Strategy, 7 min). Inserted by `scripts/insert-most-read-articles-2026-post.mjs`;
cover `public/images/blog/most-read-articles-2026.svg` with PNG in
`public/images/blog-og/`. Uses the Release 2.59 scorecard and verdict styles:
a count row, ten linked scorecard cards, a verdict pill under each item heading,
"What I wrote / What happened" pairs, two pull quotes and a four-checks callout.
Key findings ship in `schema_json.key_findings`. Also added
`.prose-custom-dark h3[id] { scroll-margin-top: 6rem; }` so scorecard links land
below the sticky header, matching the existing H2 rule.

**Why.** Robert asked for a look-back at the year's top-performing articles.
Ranked by GA4 views from all sources (property 514059360, January 1 to December
28, 2026), counting only articles published in 2026, rank only, no traffic
numbers. Amazon Shop Direct (would have ranked fourth) is left out while under
review, and the article says so. Senior editor review verdict REVISE; fixes
applied, five editor's notes shipped first (Release 2.58) so every claim about
the originals is true. Visual revision and copy approved ("ship it",
2026-12-30).

**Sourcing.** 15 internal links, 4 external (three Marketplace Pulse articles,
one Intentwise). All 18 unique URLs returned 200 before publishing.

**Checks.** tsc, lint and build pass. Live: 200, title, canonical, Article and
BreadcrumbList JSON-LD, OG image 200, zero dashes, key findings box renders,
scorecard renders on a narrow viewport with no horizontal scroll, card links
jump to their sections. Card links now land below the sticky header (heading top 96px,
header bottom 73px).

**Search Console (2026-12-30).** Test Live URL passed: URL is available to Google,
page can be indexed, 1 valid Breadcrumbs item. Request Indexing accepted ("URL was
added to a priority crawl queue"). IndexNow 200 for the article and /blog.

---

## Release 2.59 - Scorecard and verdict styles (2026-12-30)

**What changed.** About 95 lines of CSS added to `src/app/globals.css`, after the
callout styles: a scorecard card grid (`.scorecard`, `.scorecard-card`,
`.scorecard-rank`, `.scorecard-title`), a count row (`.scorecard-tally`) and
verdict pills (`.verdict` with `.verdict-stands`, `.verdict-weak`,
`.verdict-miss`), all scoped under `.prose-custom-dark`. Status colors #5cc3b2,
#c5a94e and #e8836b, each above 4.3:1 contrast on the card surface; every pill
carries an icon and a text label, so status is never color alone. Approved by
Robert ("add the 80 lines of new CSS as long as it doesn't break the other
blogs", 2026-12-30) for the 2026 most-read look-back, which is still a draft.

**Checks.** No post in Supabase and no component uses any of these class names,
so existing articles are untouched. tsc, lint and production build pass. On the
production build, six existing articles (including the Visa chart article, a
table article and three with callouts) return 200, match none of the new
selectors and have no horizontal scroll; a test snippet confirmed the new
styles apply.

---

## Release 2.58 - Editor's notes on five 2026 posts (2026-12-29)

**What changed.** Dated "Editor's note, December 2026" callouts prepended to five
posts, text approved by Robert ("approve the four editor's notes" and "approve the
fifth note", 2026-12-29).
Article text, URLs and publication dates unchanged; `updated_at` moved, so
`dateModified` and the Open Graph modified time now read 2026-12-29. Applied by
`scripts/note-most-read-2026-corrections.mjs`.
- `/blog/rufus-sparky-ai-revenue-impact`: the $10 billion and 35% figures do not
  show the assistants' effect; links the Target article.
- `/blog/walmart-sparky-35-percent-higher-aov`: "first hard revenue proof" does
  not hold because assistant users self-select; links the Albertsons article.
- `/blog/amazon-rufus-optimization`: the 13% share of searches was a
  third-party estimate for October 2024 (Ecomtent, via Intentwise), not an
  Amazon figure; links the Alexa for Shopping article.
- `/blog/walmart-marketplace-200k-sellers`: the 200,000-seller and 60% figures
  were Marketplace Pulse estimates from June 2025, nine months before the post,
  and Marketplace Pulse's reporting on China-based sellers cuts against the
  post's thesis.
- `/blog/rufus-alexa-for-shopping-rebrand-marketplace-sellers`: the post said
  Rufus had already driven $10 billion in incremental sales, beyond Amazon's own
  claim of a pace for that figure in annualized sales; links the Target article.

**Why.** The senior editor review of the 2026 most-read look-back draft found
that these five posts, all among the year's most-read, made claims the site
later revised or rested on unattributed, dated figures. The look-back says the
originals carry notes, so the notes ship first.

**Checks.** Each note renders once at the top of its article, zero dashes, links
return 200, publication dates and canonicals unchanged. IndexNow submitted for
all five URLs. Not resubmitted in Search Console: these are corrections to
existing posts, not new posts.

---

## Release 2.57 - AI agent reorder vs subscription article (2026-12-28)

**What changed.** Copy approved by Robert ("Ship it", 2026-12-28) after editorial
PASS on the third revision.
- New article: `/blog/ai-agent-reorder-vs-subscription` ("When Does a Reorder
  Need an AI Agent Instead of a Subscription?"), search title "When to Use an AI
  Agent Instead of a Subscription to Reorder". Cover and social card use only
  approved copy (the H1 and "A subscription can repeat an order."). Inserted by
  `scripts/insert-ai-agent-reorder-vs-subscription-post.mjs`.
- `/ai-commerce-2027`: no change. McKinsey's December 28 piece is a forecast, not
  a development, and its "well under 5%" estimate gives no source, definition or
  denominator, so it does not meet the bar for the agent share of orders signal.

**Why.** McKinsey (December 28) predicted agent buying will start in routine
business restocking. The article separates three tools: a subscription repeats
an order, a purchasing rule picks the cheapest approved offer that arrives on
time, and the case for an agent is the work of finding and verifying offers. A
hypothetical box order with explicit buyer rules and a tie-breaker shows when the
agent buys, switches pack size or supplier, or asks. No TRH article covered the
subscription versus agent test.

**Sourcing and limits.** McKinsey's 30% figure is quoted as a ceiling for some
platforms or purchase types, not a U.S. ecommerce forecast. Salesforce's 20% is
cited to its own January 2026 release as influence, not agent-placed orders.
Amazon Business pages are cited for scheduled delivery and replenishment; Amazon
auto-buy and Shop spend permissions appear as consumer examples only, with Shop's
personal-use restriction stated. The box scenario and its rules are labeled as
the author's proposal, not a platform feature. Body text is unchanged from the
approved copy; existing phrases link to their primary sources.

**Checks.** `npx tsc --noEmit` clean, `npx next lint` clean, `npx next build`
exit 0. Zero em or en dashes; one closing question; four site-relative internal
links (Stripe agentic transactions, Shop spend permissions, Visa BILL Billtrust,
AI Commerce 2027).

**Live check (2026-12-28).** Article 200 with self canonical, search title and
approved meta description, Article and BreadcrumbList JSON-LD, social image 200,
zero dashes, and all four revision passages present. Cover was deployed before
the insert. All 4 internal links and 7 of 9 external links return 200 to curl;
McKinsey and the Shopify help center block curl and were confirmed in a browser
the same day. Listed on `/` and `/blog` after the ISR window. IndexNow submitted
for the article and `/blog`. The sitemap is generated at build time, so this docs
commit redeploys it to include the article.

**Search Console (2026-12-29).** Google had already indexed the article ("URL
is on Google", 1 valid Breadcrumbs item). Test Live URL passed (page can be
indexed, 1 valid Breadcrumbs item), then Request Indexing returned "URL was added
to a priority crawl queue." `/ai-commerce-2027` was not changed in this release,
so it was not resubmitted. From this release on, Test Live URL followed by Request
Indexing is a standard step after every new blog or video post.

---

## Release 2.56 - Shop agent spend permissions article and tracker entry (2026-12-27)

**What changed.** Copy approved by Robert ("Ship it after making these edits",
2026-12-27) after editorial PASS with three final copy edits, all applied.
- New article: `/blog/shop-agent-spend-permissions-refunds` ("Shop Lets AI Agents
  Buy Within a Budget. A Refund Doesn't Restore It."), search title "Shop Agent
  Spend Permissions: Why a Refund Doesn't Reset It". Cover and social card use
  only approved copy (the H1 and "The money is back. The allowance is not.").
  Inserted by `scripts/insert-shop-agent-spend-permissions-post.mjs`.
- `/ai-commerce-2027`: tracker entry for December 17 (Trust), dated to the Shop
  skill v1.4.0 developer release, not a consumer launch. `LAST_UPDATED` and the
  sitemap date moved to 2026-12-27. Thesis, Signals and the protected sentence
  unchanged.

**Why.** Shop's help center documents spend permissions for personal agents:
weekly, monthly or total limits where refunded and failed payments are not added
back, so a refund returns money to the card but not to the agent's allowance.
Shopify's merchant documentation does not show where support staff can check
the remaining allowance, and its admin does not show how a dots order was
approved. No TRH article covered this.

**Sourcing and limits.** The Shop help page is undated and lists no eligible
countries, so the article does not call it a launch or claim U.S. eligibility.
The December 17 release and the total-limit reset rule are cited to sources
pinned to tag v1.4.0 of Shopify's public repository. Twin (Checkout.com,
December 22) appears only as a European contrast with per-purchase approval.

**Checks.** `npx tsc --noEmit` clean, `npx next lint` clean, `npx next build`
exit 0. Zero em or en dashes; four site-relative internal links (Walmart Agent
Profiles, ChatGPT Wallet, Stripe agentic transactions, AI Commerce 2027).

**Live check (2026-12-27).** Article 200 with self canonical, search title and
approved meta description, Article and BreadcrumbList JSON-LD, social image 200,
zero dashes, all three final copy edits present and the cut sentence absent. All
4 internal and 7 external links return 200. Listed on `/` and `/blog`;
`/ai-commerce-2027` shows the December 17 entry and links to the article.
IndexNow 200 for the article, `/ai-commerce-2027` and `/blog`. The sitemap is
generated at build time, so this docs commit redeploys it to include the article.

**Search Console (2026-12-27).** On Robert's instruction, both URLs passed Test
Live URL and were requested for indexing ("URL was added to a priority crawl
queue"). The article was unknown to Google; its live test showed the page can be
indexed with 1 valid Breadcrumbs item. `/ai-commerce-2027` was already indexed and
was requested again for the new tracker entry; its live test showed the page can
be indexed.

---

## Release 2.55 - Videos: thrift store economics, adaptive headlights; two Shorts (2026-12-25)

**What changed.** `src/lib/videos.ts` only, plus four thumbnails. Approved by
Robert ("ship it", 2026-12-25).
- Two new video pages, newest first:
  - `/videos/thrift-store-donated-clothes-economics` ("Why Thrift Stores
    Can't Sell Everything You Donate", 8:16, Retail strategy). Now the
    homepage featured video (`FEATURED_VIDEO_SLUG`), replacing the EV
    batteries page.
  - `/videos/adaptive-driving-beam-headlight-glare` ("Why Car Headlights Got
    So Blinding", 4:10). New topic "Cars and driving" added to
    `VIDEO_TOPICS`, since no existing topic fit.
- Two Shorts at the top of `SHORTS` (540x960 thumbnails): NVIDIA plumbing
  (5bQ_b_FcEqM, related to the NVIDIA cooling and Schneider Motivair pages)
  and Disney's robot snowman (KJs49yUn1uY, related to the Disney robot page).

**Sourcing and boundaries.** Checked against primary sources: Savers' Form
10-Q for the quarter ended October 3, 2026 (298 million pounds, $463.1
million net sales, $124.8 million personnel costs in cost of merchandise,
$23.4 million net income) and its November 2026 Innovation Day deck
(ThriftIQ in 108 stores, about $10 million expected annual savings); Goodwill
Greater Milwaukee & Chicago (about three weeks on the floor, $1.99 a pound
under 50 pounds); the Nova Scotia study (4,664 items, 47% resale ready, 20%
minor repair, elastane in 97 of 143 denim items); Goodwill Northwest North
Carolina (November 30, about 4,400 pounds an hour); AAA (March 24, 2026);
IIHS (excessive glare 21% for 2017 systems, 5% for 2026; 19% crash finding
for visibility ratings); Audi (A8, 2013); NHTSA (February 15, 2022 rule;
October 6, 2026 review); Rivian (December 15 and 17, 2026). The GAO review
and Goodwill donor tips in the YouTube description were not opened and are
not cited. The pages carry the descriptions' caveats: the garment journey is
illustrative, and the IIHS crash finding is about headlight ratings, not
adaptive beams alone. No blog pairing suggested.

**Checks.** tsc, lint and `next build` passed. Local render with analytics
blocked: both pages 200 with self canonicals, VideoObject, Clip and
BreadcrumbList JSON-LD, 0 dashes; homepage features the thrift page;
"Cars and driving" and both Shorts on `/videos`; sitemap lists both pages.

**Live check (2026-12-25).** Commit 38e8d2e deployed. Both pages 200 with
VideoObject JSON-LD; home features the thrift page; `/videos` shows "Cars and
driving" and both Shorts; sitemap lists both pages. IndexNow 200 for the two
pages, `/videos` and `/`.

**Search Console (2026-12-25).** Both pages were "URL is unknown to Google".
Test Live URL passed for each (page can be indexed, video detected,
breadcrumbs and video items valid), and indexing was requested for both
("URL was added to a priority crawl queue").

---

## Release 2.54 - Spacing below captioned images in articles (2026-12-23)

**What changed.** `src/app/globals.css`: `.prose-custom-dark figure` now has
2.25rem of space above and 2.5rem below, and an image inside a figure drops
its own top margin. No article text or Supabase content changed.

**Why.** Robert flagged the screenshot in the Stripe agentic transactions
article: Tailwind's base styles remove the default figure margin, so the
caption sat flush against the next paragraph. The rule applies to every
captioned image in an article body.

**Expected impact.** Visual only.

**Live check (2026-12-23).** Commit efa13dc deployed; the live stylesheet serves the figure rule and the Stripe article returns 200.

---

## Release 2.53 - Universal Cart December update and UCP checkout tracker entry (2026-12-23)

**What changed.** Copy approved by Robert ("ship it", 2026-12-23).
- Supabase, via `scripts/update-google-universal-cart-december.mjs`:
  `/blog/google-universal-cart-retailers-ucp-checkout` gains an "Update
  (December 23, 2026)" callout above the opening paragraph: no announced
  change to Universal Cart itself and no YouTube or Gmail cart; Google's
  December 10 UCP checkout expansion (YouTube Ads checkout rolling out to
  general availability in the U.S., onboarding through BigCommerce,
  Salesforce and Stripe with PayPal and WooCommerce to follow, Shopify UCP
  checkout for all eligible merchants in the U.S., Canada and Australia);
  Google's "hundreds of thousands" of brands figure; Merchant Center help
  still says select merchants. H1, search title, description, excerpt, slug,
  published date and existing body text unchanged; dateModified moves.
- `src/lib/ai-commerce-2027.ts`: tracker entry dated 2026-12-10 (Google, UCP
  checkout expansion, Website handoff), placed in date order between the
  December 16 and December 2 entries. No shift text or protected line
  changed; LAST_UPDATED already 2026-12-23.

**Why.** Search Console showed the article's clicks falling from 13 to 4 in
the last 28 days. Its main search, "google universal cart", held steady at
about position 9.5; the lost impressions were launch-time how-to searches.
A news check found no Universal Cart change since launch but a December 10
Google post expanding the UCP checkout behind it, which neither the article
nor the tracker covered. The article's "early access program" wording stays:
Google's developer page for the Merchant Center integration (updated November
17) still uses it.

**Expected impact.** Small at most. Compare the article's clicks and position
for the main search about four weeks after release (late January 2027).

**Live check (2026-12-23).** Commit 1f8a7f3 deployed; Supabase update applied.
Article 200 with self canonical; callout renders above the opening paragraph;
search title unchanged; datePublished October 16, dateModified December 23;
both new links 200; 0 dashes. `/ai-commerce-2027` 200 with the new tracker row
and the protected line intact; 0 dashes. IndexNow 200 for both URLs. Google
indexing not requested (today's quota is used).

**Search Console (2026-12-24).** The article was indexed but last crawled
December 10, before the update. Test Live URL passed (page can be indexed,
breadcrumbs valid) and indexing was requested ("URL was added to a priority
crawl queue").

## Release 2.52 - Videos: retired EV batteries, SS United States reef, electric truck battery swaps; three Shorts (2026-12-23)

**What changed.** `src/lib/videos.ts` only, plus six thumbnails. Approved by
Robert ("ship it", 2026-12-23).
- Three new video pages, newest first:
  - `/videos/redwood-crusoe-ev-battery-ai-data-center` ("This AI Data Center
    Runs on Retired EV Batteries", 5:22, Energy and infrastructure). Now the
    homepage featured video (`FEATURED_VIDEO_SLUG`), replacing the Southwest
    page.
  - `/videos/ss-united-states-artificial-reef-sinking` ("Why Florida Paid
    Millions to Sink America's Fastest Ocean Liner", 6:12, Aviation and
    travel). Chapters derived from transcript timestamps; the YouTube
    description has none.
  - `/videos/catl-electric-truck-battery-swap` ("How China Refuels Electric
    Trucks in 5 Minutes", 5:20, Delivery and logistics).
- Three Shorts at the top of `SHORTS` (540x960 thumbnails): UPS boxes
  (T5GqeIcr4gs, related to the UPS Worldport page) and two Meta glasses Shorts
  (P39GJFc2FUU, FoPaiqZvFho, related to the Meta Ray-Ban Display page; the
  white-light Short's own description names that video as the full story).

**Sourcing and boundaries.** Facts checked against the listed sources. The
narration's "trapped air" explanation for the slow sinking is not in the
reports checked; the page follows Okaloosa County and AP (filling 128 tanks)
and says so in the sources note. Left out as unverified: "12 decks", the
troop capacity, the 70,000 visitors and the 1952 crossing time (AP's average
speed used instead). The A$60.4M project figure is sourced to Janus's ASX
announcement because the minister's release does not state it. Rivian's
10 MWh system is described as announced, and Crusoe's 99.2% availability as
company reported. No blog pairing suggested.

**Checks.** tsc, lint and `next build` passed. Local render with analytics
blocked: three pages 200 with VideoObject and BreadcrumbList JSON-LD, related
links and thumbnails render, homepage feature updated, all six items on
`/videos`, sitemap lists the three pages, 0 dashes. Mid Bay News (403) and the
Australian minister's release (no response) block scripted link checks; both
open in a browser.

**Live check (2026-12-23).** Commit 4511087 deployed. The three pages, `/videos`,
home and sitemap 200; VideoObject JSON-LD on all three; EV page title live;
home features the EV page; all three Shorts on `/videos`; sitemap lists the
three pages. IndexNow 200 for the three pages, `/videos` and `/`.

**Follow-ups.** Search Console indexing not requested; request only on
instruction, after Test Live URL passes.

**Search Console (2026-12-23).** All three pages were "URL is unknown to
Google". Test Live URL passed for each (page can be indexed, video detected,
breadcrumbs and video items valid). Indexing was requested for the EV
batteries page ("URL was added to a priority crawl queue"). The SS United
States request returned "Quota Exceeded" (the sixth request of the day), so
that page and the truck battery swap page still need Request Indexing,
on or after December 24.

**Search Console (2026-12-24).** Rechecked before requesting: the SS United
States and truck battery swap pages are now "URL is on Google", each with the
page indexed and 1 video indexed, so no request was needed for either.

## Release 2.51 - Stripe agentic transactions article and tracker entry (2026-12-23)

**What changed.** Copy approved by Robert ("Ship it", 2026-12-23) after editorial
PASS on the seven wording changes; figure caption, alt text, excerpt and source
links approved separately the same day.
- New article: `/blog/stripe-agentic-transactions-attribution` ("Stripe Is Making
  Agentic Commerce Measurable. But Attribution Is Not Incrementality."), search
  title "Stripe Agentic Transactions Filter: What It Counts and Misses". Cover,
  social card, and a frame from the demo video in Stripe's December 21 post
  (`public/images/blog/stripe-agentic-transactions-demo.png`), captioned as a
  product demonstration, not transaction volume. Inserted by
  `scripts/insert-stripe-agentic-transactions-post.mjs`.
- `/ai-commerce-2027`: tracker entry for December 21 (Measurement).
  `LAST_UPDATED` and the sitemap date moved to 2026-12-23. Signals, Shift 04 and
  the protected sentence unchanged.

**Why.** On December 21, Stripe announced an Agentic transactions filter in the
Dashboard. It counts payments Stripe classifies as agent-initiated, which is
attribution of who submitted the payment, not influence or incrementality.

**Limits.** Stripe published no accuracy rate, availability details or volume.
It documents originating-agent tags only for its managed agent checkout, and the
`agent_details` API field is in private preview. The demo figures are not used
as data.

**Follow-ups.** On December 23 the article, `/reflections` and
`/reflections/2026-better-questions-about-ai` passed Test Live URL in Search
Console and were requested for indexing. `/reflections` was already indexed;
the other two were unknown to Google. Later that day `/ai-commerce-2027` and
`/geo/walmart-sparky` (both already indexed) also passed Test Live URL and were
requested, closing the Release 2.49 leftovers.

---

## Release 2.50 - Reflections section and first piece (2026-12-22)

**What changed.** Copy approved by Robert ("Ship it", 2026-12-22) after a local
review of the exact public copy.
- New section `/reflections`: a personal companion to the research, with
  `CollectionPage` structured data.
- First piece: `/reflections/2026-better-questions-about-ai` ("2026: Learning to
  Ask Better Questions About AI"), Robert's own year-in-review text. The only
  edits were two em dashes replaced with commas and curly quotes straightened.
  `Article` and `BreadcrumbList` structured data; published 2026-12-22.
- Content lives in `src/lib/reflections.ts`. Both pages end with the AI Commerce
  2027 card (`src/components/reflections/ResearchCompanionCard.tsx`).
- Home: a "Reflections" card under the AI Commerce 2027 card. Sitemap: both new
  URLs, and the home date moved to 2026-12-22.
- `/ai-commerce-2027` and the top navigation are unchanged.

**Why.** Robert wanted a more personal section alongside AI Commerce 2027 for 2027.

**Limits.** Reflections are first-person notes, not evidence. Platform or market
claims belong in blog posts or on /ai-commerce-2027. Social cards use the default
site image.

**Note.** During local review on 2026-12-21, about six localhost page views
reached GA4 before an analytics block worked (hostname `localhost`). Google
indexing not requested.

---

## Release 2.49 - Amazon and Instinct article, corrections to seven pages (2026-12-21)

**What changed.** Copy approved by Robert ("Ship it", 2026-12-21) after editorial
PASS on round 2.
- New article: `/blog/amazon-instinct-ai-agent-alexa-for-shopping` ("Amazon Lets
  an Outside AI Agent In. But It Still Controls the Checkout."), search title
  "Amazon and Instinct: What an Outside AI Agent Can Do on Amazon", 1,072 words,
  with cover and social card. Inserted by `scripts/insert-amazon-instinct-post.mjs`.
- Supabase, via `scripts/update-amazon-instinct-corrections.mjs`:
  `amazon-ai-walled-garden` (dated update note and four edits, FAQ structured data
  included), `amazon-walmart-divergent-strategies-2026` (update note and six
  edits), `youtube-amazon-shopping-discovery-transaction` and
  `retailers-ai-traffic-customer-ownership` (one added sentence each),
  `walmart-agent-gateway-agent-profiles` (update note). Original claims kept with
  their dates; publication dates unchanged.
- `/ai-commerce-2027`: selective-integrations counterargument updated in the
  present tense; tracker entry for December 21 (Website handoff). Page date was
  already 2026-12-21 from Release 2.48. No signal changes.
- `/geo/walmart-sparky`: one sentence added on Amazon's assistant reaching
  Instinct; `dateModified` and sitemap date moved to 2026-12-21
  (`datePublished` stays 2026-06-22).

**Why.** On December 21, Amazon and Instinct announced that U.S. Instinct users
can get recommendations from Amazon's store through Alexa for Shopping, with
checkout on Amazon. Several pages said no outside agent had authorized access to
Amazon, and one said Rufus had no ads, which Amazon Ads contradicted in June.

**Limits.** Sponsored items in Instinct are GeekWire's reporting, attributed in
the article. Amazon disclosed no terms, usage, seller eligibility or Shopping MCP
documentation. Instinct's own announcement was not found. Reuters was read
through its syndicated wire.

**Follow-ups.** Shopify spend permissions: separate article and an AI Commerce
2027 review. The Rufus name in older posts stays on the legacy triage list. Google
indexing not requested.

---

## Release 2.48 - AI Commerce 2027: signals rechecked (2026-12-21)

**What changed.** In `src/lib/ai-commerce-2027.ts`, the copy Robert approved from
the December 20 recheck of all 12 signals:
- Signals 1 (agent order share), 8 (liability framework) and 10 (ad performance)
  move from Not yet to Partly, each with a status note. Signal 5 stays Partly with
  sephora.com added and Etsy noted on version 0.3. Result: 4 Partly, 8 Not yet.
- A fourth correction note in "What changed in this update": the page said
  DoorDash gave the only agent order count (Uber gave one on November 4), that no
  liability framework existed (Visa's rule makes the cardholder responsible for a
  registered agent provider), and that no platform had published ad performance
  against search (OpenAI did on October 5).
- Rewritten: the short version's second finding, the update closing note, the
  "unproven" lines of Shifts 04, 05 and 06, the agent volume counterargument, the
  method note and the first evidence number.
- Four evidence tracker entries (Adyen and Triple Whale, Uber, Visa, OpenAI) and
  five sources on Shifts 04, 05 and 06.
- `LAST_UPDATED` and `STATIC_LAST_MODIFIED.aiCommerce2027` moved to 2026-12-21.

**Why.** Moving `LAST_UPDATED` in earlier releases moved the signals "as of" date
without a recheck. Sources: Adyen's report page (under 0.5% of online retail
transactions agentic over Black Friday weekend), Triple Whale (5,708 agent orders
and 35,114,181 total orders, no share given), Uber's official Q3 transcript, Visa's
public rules (October 2026, 4.1.23.10), OpenAI's October 5 ads post.

**Notes.** The protected sentence "Infrastructure exists. Adoption evidence does
not." is unchanged at Robert's direction. No share is computed from Triple
Whale's totals because it does not say both cover the same stores. Not used:
Stripe Link's $20 million (secondary only), Shopify's 6.6x (filing returned 403),
Microsoft Clarity's sessions, Mastercard rules (not read). The signal checks were
run on December 20; the page's "as of" line shows the release date, December 21.

**Follow-ups.** Release 2.47's "Google indexing not requested" was overtaken: the
Southwest and icebreaker pages, the Stripe article and AI Commerce 2027 passed Test
Live URL and were requested for indexing on December 20.

---

## Release 2.47 - Videos: Southwest assigned seating, the Mackinaw icebreaker (2026-12-20)

**What changed.** In `src/lib/videos.ts`:
- `/videos/southwest-assigned-seating-extra-legroom` ("Why Southwest Gave Up Open
  Seating", 4:38, Aviation and travel). Now the homepage featured video
  (`FEATURED_VIDEO_SLUG`, was the airport runway page). Related: Royal Caribbean
  and GE Aerospace pages.
- `/videos/coast-guard-icebreaker-mackinaw-wilfred-sykes` ("How a 240-Foot
  Icebreaker Freed a 678-Foot Freighter", 4:20, Delivery and logistics). Related:
  Panama Canal and airport runway pages.
- Two Shorts added to the top of the row: "Chipotle's App Can't Roll Your Burrito"
  (Chipotlane page) and "750 Products. But Whose Products?" (L'Oreal page).
- Four thumbnails under `public/images/videos/` and `public/images/shorts/`.

**Why.** Four new uploads on the channel (December 18 and 19). Checks: Southwest
10-K for 2025 (June 18, 1971 start, January 27, 2026 switch, 143 to 137 seats),
10-Q for the third quarter of 2026 (passenger extras sold separately, $898 million
against $612 million, bag fees and seating combined), October 21 results (1.0 point
of fourth-quarter unit cost growth from removing six seats) and seat specifications
page; American Maritime Officers account, DVIDS captions, Coast Guard cutter
characteristics (32 inches of level ice at 3 knots) and the Lake Carriers' fleet list.

**Notes.** The union gives the Wilfred Sykes as 661 feet (registered length); the
page uses 678 feet overall and says so. The channel trailer is not listed on the
site. No blog post pairing added.

**Follow-ups.** Google indexing not requested.

---

## Release 2.46 - Source added for ChatGPT Wallet availability (2026-12-20)

**What changed.** OpenAI's help article "Making purchases with ChatGPT Wallet" added
to the AI Commerce 2027 Shift 02 sources, supporting the availability sentence from
Release 2.45. Page and sitemap dates moved to December 20.

**Source check.** The article still listed Wallet as temporarily unavailable on
December 20.

---

## Release 2.45 - ChatGPT Wallet availability noted in Shift 02 (2026-12-19)

**What changed.** One sentence added to the ChatGPT Wallet evidence in AI Commerce
2027 Shift 02: OpenAI's help center listed Wallet as temporarily unavailable as of
December 19.

**Source.** OpenAI help center, "Making purchases with ChatGPT Wallet", read
December 19.

**Follow-ups.** Recheck Wallet's status and update the sentence when it returns.

---

## Release 2.44 - Corrections to three articles and AI Commerce 2027 Shift 02 (2026-12-19)

**What changed.** Reviewed passages, via
`scripts/update-legacy-corrections-2026-12.mjs --data=data-legacy-corrections-2026-12b.json`.
Titles, meta titles, slugs and publication dates are unchanged.
- `adobe-ai-traffic-393-percent-retail`: dated correction note at the top. Three
  overstated lines rewritten (revenue and visibility claims, the trillion-visit
  sample, the value of each gap). The unsourced "30 to 40% empty fields" claim is
  removed.
- `chatgpt-sephora-retailer-apps`: no longer says Instant Checkout was ended
  entirely or failed. Dated correction note; body, heading, excerpt, meta
  description and FAQ data updated.
- `amazon-rufus-ai-shopping-sellers`: free GEO audit offer deleted.
- AI Commerce 2027 Shift 02: no longer says OpenAI did not withdraw native
  checkout. ChatGPT Wallet added as agent-executed purchasing, separate from native
  checkout. Correction note, related link and two sources added. The shift title,
  posture table and protected line are unchanged.

**Sources.** OpenAI's merchant page and ChatGPT Wallet help article, both rechecked
December 19; Adobe's April 16 report.

**Follow-ups.** OpenAI's help center listed ChatGPT Wallet as temporarily
unavailable on December 19. Recheck, and note it in Shift 02 if it lasts.

---

## Release 2.43 - Corrections to five legacy articles (2026-12-19)

**What changed.** Reviewed passages in five articles, via
`scripts/update-legacy-corrections-2026-12.mjs`. Titles, meta titles, slugs and
publication dates are unchanged.
- `chatgpt-shopping-pullback-sellers`: no longer says ChatGPT's transaction layer
  is gone or that Instant Checkout failed. Dated correction note, FAQ text and FAQ
  data, excerpt and meta description updated. Four em dashes removed.
- `adobe-ai-traffic-393-percent-retail`: the 34% unreadable figure belongs to
  product pages, not homepages (homepages scored 75%). Unsupported claims about
  recommendations removed, Adobe's findings separated from interpretation, FAQ
  data, excerpt and meta description updated.
- `amazon-price-fixing-lawsuit-dual-channel-sellers`: the 20 to 30 percent range is
  labeled a hypothetical planning assumption, not a forecast.
- `chatgpt-sephora-retailer-apps`: client reference removed.
- `claude-opus-4-6-inflection`: consulting call to action deleted.

**Sources.** Adobe's April 16 report; OpenAI's March 24 post, merchant page and
developer documentation, read December 19; WIRED on Walmart's test.

**Follow-ups.** Held for exact-copy review: a dated correction note on the Adobe
article, the Instant Checkout claims in the Sephora article, the free GEO audit
offer in `amazon-rufus-ai-shopping-sellers`, and AI Commerce 2027 Shift 02.

---

## Release 2.42 - Client wording removed from ten legacy articles (2026-12-19)

**What changed.** One passage in each of ten articles, via
`scripts/update-client-positioning-ten-posts.mjs`. Titles, search metadata,
slugs, links and publication dates are unchanged.
- `chatgpt-shopping-pullback-sellers` ("across clients")
- "the brands he works with" in `amazon-rufus-ai-shopping-sellers`,
  `shopify-agentic-merit-based-shopping`, `walmart-negative-feedback-rate`,
  `amazon-rufus-account-memory`, `amazon-buy-for-me-scraping-dtc`,
  `walmart-search-analytics-sparky-optimization`,
  `amazon-walmart-divergent-strategies-2026`,
  `amazon-price-fixing-lawsuit-dual-channel-sellers` and
  `adobe-ai-traffic-393-percent-retail`

**Why.** Consulting is retired, and several passages claimed client results
(better conversion, beating larger ad budgets) with no published evidence. Those
claims were removed, not reworded. The pullback article also implied ChatGPT
reads Amazon listings; Amazon's robots.txt disallowed OpenAI's crawlers across
the site on December 19.

**Follow-ups.** Not changed, found in the same scan: "uses with clients" in
`chatgpt-sephora-retailer-apps` and a consulting call to action in
`claude-opus-4-6-inflection`. The pullback article's "transaction layer is gone"
correction and the em dashes in its FAQ data remain on the legacy list. Search
Console indexing for the two Release 2.41 pages was refused on December 19
(daily quota) and needs resubmitting.

---

## Release 2.41 - Stripe referral fees article, Shift 06 expanded (2026-12-19)

**What changed.**
- New article: `/blog/stripe-referral-fees-ai-shopping-agents` ("Stripe Is Testing a Business Model for AI Shopping Agents"), with cover and social card.
- `/ai-commerce-2027`: Shift 06 renamed "Advertising and commissions reshape
  shopping incentives" and expanded to cover agent compensation alongside
  advertising. Its anchor (`#advertising-shopping-interface`) is unchanged so
  existing links keep working. Two tracker entries added: Stripe (December 18)
  and Shopify (October 27, the expansion to merchant-funded commissions, not the
  program launch). Page date and sitemap date moved to 2026-12-19. Protected
  sentence unchanged.

**Why.** Stripe documents a private preview in which an agent attaches a referral
fee to a payment token, and Shopify's invite-led beta pays agent developers
commissions. Commercial incentives now exist. Their effect on what agents
recommend remains unproven, and the article and Shift 06 both say so.

**Limits.** The Information's report is paywalled; only its public summary was
read. The $100 example uses assumed costs and is contribution margin, not net
profit. Neither company has disclosed participants or volume. Shopify's changelog
says beta while its documentation says Developer Preview.

**Follow-ups.** Recheck if Stripe adds fee reversals or either company publishes
participants or ranking rules. The consulting reference in
`chatgpt-shopping-pullback-sellers` still needs separate cleanup. Search Console
indexing requests not made for this release; the Release 2.39 and 2.40 pages were
requested on December 19.

---

## Release 2.40 - Amazon Review Requests ads: open beta and billing update (2026-12-19)

**What changed.** Supabase, via `scripts/update-amazon-review-requests-beta.mjs`
(approved by Robert, 2026-12-19, including the search title and description):
- `/blog/amazon-review-requests-ads`: dated update box at the top; "When it
  launches" is now "When it launched"; billing section rewritten; smaller edits
  to where campaigns are created, buyers and geography, the Vine comparison,
  the 3x result, neutrality, measurement, launch economics and the closing
  question. Two new external links (Amazon Support Center, Ads API FAQ). 1,253
  to 1,756 words.
- Meta title "Amazon Review Requests Ads: Cost, $2 Minimum Bid, vs. Vine" (was
  "... How They Work vs. Vine"), new meta description and excerpt. H1, slug,
  tags and published date unchanged.

**Why.** The article still said Amazon had not published billing and that the
launch date was disputed. Amazon has since documented cost-per-click billing
on a submitted rating or review, a $2.00 US minimum bid and a 7 to 150 day
window. It was also the biggest click loser in Search Console: 5 clicks for
November 19 to December 16 vs 25 in the previous 28 days, average position 9.9
vs 7.0. Facts rechecked on Amazon's own pages on December 19 before writing.

**Amazon's pages differ on one detail.** The Support Center counts the 7 to 150
days from delivery; the Ads API FAQ says from purchase. The article follows the
Support Center.

**Live check (2026-12-19).** Page 200 with self canonical; new title and
description live; every paragraph and heading matches the approved text; old
billing and launch wording gone; dateModified December 19, datePublished
October 7; all ten body links 200; 0 dashes. IndexNow accepted the URL. Google
indexing not requested.

**Follow-up.** Compare clicks and position about four weeks after release
(mid-January 2027).

## Release 2.39 - Videos: airport runway snow removal, the Panama Canal's rain, Operation Christmas Drop (2026-12-19)

**What changed.** In `src/lib/videos.ts`:
- `/videos/airport-runway-snow-removal-condition-codes` ("How an Airport Gets
  Its Runway Back in a Snowstorm", 5:10, Aviation and travel). Now the homepage
  featured video (`FEATURED_VIDEO_SLUG`, was the Golden Gate page). Related:
  NASA X-59 and UPS Worldport pages.
- `/videos/panama-canal-locks-rain-water` ("Why the Panama Canal Runs on Rain",
  3:58, Energy and infrastructure). Related: container port and Golden Gate
  pages.
- `/videos/operation-christmas-drop-parachute-delivery` ("How Christmas Gifts
  Get Delivered by Parachute", 5:06, Delivery and logistics). Related: UPS
  Worldport and Walmart Wing drone pages.
- Three Shorts added to the top of the row: "Schneider's $850 Million AI
  Cooling Bet" (Schneider page), "Amazon's Liquidation Math: $100 to $5-$10
  Before Fees" (Amazon returns page; the YouTube title's en dash is a hyphen
  here) and "The $850 Million Business Behind Keeping AI Cool" (NVIDIA cooling
  and Schneider pages). Each Short's "Full story" link points to that page.
- Six thumbnails under `public/images/videos/` and `public/images/shorts/`.

**Why.** Six new uploads on the channel (December 15 to 17). Checks: DVIDS
Joint Base Andrews snow operations (January 25, 2026, 24-hour operations); MSP
Snow and Ice Control Plan 2025-2026, page 30 (full width in two passes,
centerline to edge in an echelon formation, brooms and blowers, 1/2 inch snow
and 1/4 inch slush triggers, inspections every three hours); NTSB DCA06MA009
(December 8, 2005, runway 31C, probable cause and contributing factors); FAA
SAFO 16009 (post-Midway method effective October 1, 2016, codes per runway
third, coverage percentages, 25 percent threshold) and the pilot RCAM (6 dry,
3 for more than 1/8 inch of snow, 1 ice). Panama Canal Authority pages (85
feet, no pumps, 110 by 1,000 foot chambers; basins reuse up to 60 percent per
lockage; Ancon's first official transit at the August 15, 1914 opening; driest
October on record and 32 to 24 daily transits) and Sustainability Report 2025
(drinking water for more than two million people, 2023 rainfall 30 percent
below average); NASA Earth Observatory (August 18, 2023 Landsat image, about
130 ships, draft 50 to 44 feet); Bloomberg via Transport Topics (Eneos,
$3.975 million, November 8, 2023, on top of regular fees). Yap State
Government December 8, 2026 post (Fais, Falalop and Asor on December 6; 75th
anniversary; four countries; 82,000 pounds; 1952 Kapingamarangi origin; ham
radio); Andersen AFB 2018 Fais photo captions (Bruce Best's radio role,
training purpose, 156 miles from Yap, chiefs dividing supplies); DVIDS 2023
Koror footage (longest-running DoD humanitarian and disaster relief mission).

**Not in the cited sources.** The Christmas Drop video's documented drop at
Mogmog (flag on the beach, boat on standby) and Bruce Best as a "volunteer";
left off the page. The Chagres River dam that formed Gatún Lake is standard
canal history but isn't on the pages checked; the page states it plainly.

**Live check (2026-12-19).** Commit `22fe4fb`, built on top of four thumbnail
commits already on main (`499d3eb` to `a2b0270`); all nine refreshed `-v2`
thumbnails still show on `/videos`. All three pages return 200 with correct
canonicals and VideoObject data, are listed on `/videos` and in the sitemap,
and have no broken internal links. Homepage feature and the three Shorts
confirmed. IndexNow accepted the three URLs. Google indexing not requested.

## Release 2.38 - Personal Agent Protocol corrections and the Adobe agent tools article (2026-12-16)

**What changed.**
- New article: `/blog/adobe-personal-agent-optimization-business-agent` ("Adobe's
  New AI Commerce Tools Show Why Being Recommended Is Not Enough"), with cover.
- `/blog/personal-agent-protocol-ai-commerce`: dated version 1.0 update and eight
  corrected passages, plus excerpt and meta description. H1, search title, slug
  and original publication date unchanged.
- `/ai-commerce-2027`: five outdated protocol references corrected (Shift 03,
  Shift 05 evidence and limits, watchlist note, Sierra tracker entry), a visible
  correction note, one Adobe tracker entry, two Shift 05 sources. Page date and
  sitemap date moved to 2026-12-16. Protected sentence, thesis, shift titles and
  the watchlist status (Partly) unchanged.

**Why.** The page and the October article still described the protocol as
unpublished or not in production. Sierra announced 1.0 on November 13 and
Shopify staff confirmed the same day that its online stores serve the protocol
file. The corrections separate available, implemented and used: live 1.0 files
were found on adobe.com, Allbirds, SKIMS and Kith on December 16 (Mercury was on
0.4), and no published sessions, orders or sales through the protocol were found.

**Limits.** The Shopify evidence is a staff forum thread, not documentation.
Adobe availability rests on TechTarget; Adobe's own release notes (December 11)
still mark agent features as early access. Adobe's error figures are not used as
evidence for any shift. BrightEdge figures were removed at editorial review.

**Found at release.** The new article did not appear on `/blog`. The index loaded
every column of every post, and the cached response passed Next's 2 MB data cache
limit (2,111,376 bytes against 2,097,152), so the page stayed on the old list.
`src/app/blog/page.tsx` now selects card fields only (about 0.4 MB cached). The
social card PNG was also missing from the first commit and added in 1617761.

**Follow-ups.** Update the watchlist if Shopify ships protocol order attribution
or anyone publishes usage. Search Console indexing requests not made.

---

## Release 2.37 - Videos: Golden Gate Bridge zipper truck, the end of the penny (2026-12-15)

**What changed.** In `src/lib/videos.ts`:
- `/videos/golden-gate-bridge-zipper-truck` ("Why the Golden Gate Bridge Moves
  Its Lanes", 4:48, Energy and infrastructure). Now the homepage featured video
  (`FEATURED_VIDEO_SLUG`, was the Times Square page). Related: Las Vegas F1
  bridge and Dutch Bros escape lane pages.
- `/videos/penny-production-end-omega-auction` ("Why America Stopped Making
  Pennies", 4:56, Manufacturing). Related: Costco $1.50 and soda can tab pages.
- Two Shorts added to the top of the row: "Samsung's $489 Starting Price Isn't
  Profit" (Samsung page) and "Instacart's $55M to $80M AI Cart Exit Estimate"
  (Instacart Caper Cart page).
- Four thumbnails under `public/images/videos/` and `public/images/shorts/`.

**Why.** Four new uploads on the channel (December 13 and 14). Checks: Golden
Gate Bridge District moveable median barrier page (19-inch plastic tubes every
25 feet, January 10, 2015 installation, $30 million with $20 million in state
funds, two-person zipper truck, about ten feet, about thirty minutes, 4/2
morning, 3/3 midday and weekends, 4/2 evening) and key dates (reversible lanes
October 29, 1963; 3,517 units, 32 inches tall, 1,500 pounds, 12 inches wide);
Lindsay Corporation fiscal 2014 10-K (hinged T-shaped barriers, inverted
S-shaped conveyor, $12.7 million Golden Gate order). U.S. Mint FY2025 annual
report (3.02 cents unit cost and 20th consecutive fiscal year above face value
on report page 10; 4,765 million pennies shipped, $48.3 million value, $143.9
million gross cost; FY2024 3.69 cents); Mint penny page (1793 pure copper,
copper-plated zinc, 232 sets); Mint November 12, 2025 final strike release;
Common Cents Act, Public Law 119-143, November 20, 2026 (rounding rules, no
rounding for card payments, legal tender); Stack's Bowers December 12, 2025
release (232 three-coin sets, omega mark, set #232 with canceled dies at
$800,000, sale over $16.76 million).

**Not in the cited sources.** The penny video's 1982 switch to zinc because of
copper prices. Coin references agree on 1982; the page states it plainly.
Shipped as is after Robert's review.

**Live check (2026-12-15).** Commit d6ee9c2 deployed in about 50 seconds. Both
pages, `/videos`, `/`, the sitemap, the four thumbnails and the six related
video pages 200. Title tags are the search titles; canonicals are the page
URLs; VideoObject JSON-LD carries 7 chapters on each page; 0 dashes on the
pages. The homepage features the Golden Gate page, `/videos` shows the two new
Shorts, and the sitemap lists both pages. IndexNow 200 for both pages,
`/videos` and `/`. Search Console indexing not requested at deploy.

## Release 2.36 - Chipotle Cook to Needs and AI prep forecasting article (2026-12-14)

**What changed.** New operator article,
`/blog/chipotle-cook-to-needs-ai-prep-forecasting`. H1 "Chipotle Hired Its
First VP of AI. The Bigger Story Is What Its Kitchens Do With a Forecast.";
search title "Chipotle Cook to Needs: How Its AI Prep Forecast Reaches Crews",
which is also the social title (the editor's choice). Category Digital
Transformation. 1,189 words in the rendered body, three internal links (AI
Won't Fix Broken Work, the Uber adoption article, approval throughput), three
external source links (Chipotle's December 14, 2026 release, its September 27,
2022 pilot release, and the Motley Fool transcript of the October 28, 2026
earnings call), one closing question. No table, no Key findings box, no chart.
Share card SVG and PNG added. Insert script
`scripts/insert-chipotle-cook-to-needs-post.mjs`; draft record
`Content/blog/chipotle-cook-to-needs-ai-prep-forecasting.md`.

**Argument.** A forecast becomes useful when it changes a specific decision in
an existing workflow. The piece breaks Cook to Needs into signals in (past
restaurant demand, catering orders, same-day sales), guidance out (a quantity
per ingredient) and the decision it changes (how much the crew preps). It lists
what Chipotle has not disclosed about exceptions, overrides and outcomes. It
maps the same structure onto a weekly ecommerce reorder and adds an eight-week
reorder log, labeled as TRH's recommendation, not Chipotle's practice.

**Boundaries.** The article does not say Ganssle led the rollout or that the
tool is an agent. The comparison of high-adoption and low-adoption restaurants
is reported as Chipotle's observation and called an association, not proof of
causation, waste savings or ROI. The timeline keeps three things apart: the
2022 PreciTaste pilot, the 2026 pilot (Q3, more than 500 restaurants by the
October 28 call, national rollout then planned for early 2027), and the
accelerated national rollout in December. The sources do not establish that
2022 and 2026 were one implementation. The reorder log is presented as a way to
review decisions, not proof that the forecast improved results, and stockout
weeks are scored separately. Ganssle's prior employer is omitted under the no employer
references rule.

**Editorial.** Two senior-editor rounds. Round 1 left out the earnings call
detail because it was then sourced only through Nation's Restaurant News. In
round 2 the editor confirmed it. The call sentence was added as written,
checked against the Motley Fool and Equibles transcripts, and linked to the
Motley Fool copy. "Named for the first time" was softened to "the December
release named three inputs." The reorder test's limits were made explicit. The
Noibu link was skipped. AI Commerce 2027: no change. No sitemap code change
(blog posts come from Supabase).

**Live check (2026-12-14).** Commit 8731eba deployed, then the post was
inserted (id 71463e23). The article, `/blog`, share card SVG and PNG, OG
endpoint and the three linked articles all 200. Title tag and og:title are the
search title; H1, canonical and Article JSON-LD headline match. 0 dashes and
one question in the rendered body. All three source links and all three
internal links are present. The round 2 timeline and reorder test wording is
live, and "for the first time" is absent. At 375 px the page does not scroll
sideways, and the long H1 wraps cleanly. The sitemap is built at deploy time, so
this changelog commit's deploy adds the article to it. IndexNow 200 for the
article and `/blog`. Search Console not requested (no instruction yet).

---

## Release 2.35 - Lovesac AI wait advice and promo calendar article (2026-12-13)

**What changed.** New operator article,
`/blog/lovesac-ai-shoppers-wait-promo-calendar`. H1 "Lovesac Says AI Told
Shoppers to Wait. What Has Your Promo Calendar Taught Them?"; search title
"Lovesac Says AI Assistants Told Shoppers to Wait for 40% Off". Category GEO &
SEO. 1,145 words, three internal links (the six-dimension framework, the Alexa
for Shopping guide, Google Universal Cart), two external source links (the
StockAnalysis call transcript and the Lovesac Q3 fiscal 2027 earnings release),
one closing question. One eight-row audit table in a `table-wrapper`. No Key
findings box, no chart. Share card SVG and PNG added. Insert script
`scripts/insert-lovesac-ai-wait-promo-post.mjs`; draft record
`Content/blog/lovesac-ai-shoppers-wait-promo-calendar.md`.

**Argument.** On its December 10, 2026 call, Lovesac management said search
tools and AI assistants advised shoppers to wait for its historical 40% off
events after it cut entry prices and pulled back site-wide promotions. The
piece treats that as management's explanation, not a measurement, and keeps
the other cited factors in view. It separates an expected sale from an
advertised offer and a delayed purchase from a lost one. It extends the GEO
corpus: when a product is useful (the framework's WHEN) is not when it is worth
buying, which past promotions answer. The buy, wait or switch audit logs the
verdict, the evidence cited, the offer's date, scope and status, and whether
the answer holds after the promotion changes, with a section on what it cannot
measure.

**Boundaries.** All call statements are paraphrased and attributed; no direct
quotes, so no replay check was needed. AI is not said to have caused the
decline, and the "75% of the decline" order value figure is not used. The
prompts are labeled illustrative; no results are reported. No employer
references.

**Editorial.** Three senior-editor rounds. Round 2: the CFO's "delayed purchase"
line was dropped as evidence (it referred to Q1 and Q2 events), the prompts
became instructions with the switch prompt kept, and quotes became attributed
paraphrase. Round 3: cut "though not at 40% off site-wide", replaced the order
data limitation, made the audit diagnose what an assistant cites, and changed
the conclusion's last clause. AI Commerce 2027: no change, and no tracker
update. No sitemap code change (blog posts come from Supabase).

**Live check (2026-12-13).** Commit 1888d2c deployed, then the post was
inserted. The article, `/blog`, share card SVG and PNG, OG endpoint and the
three linked articles all 200. Title tag is the search title; H1, canonical
and Article JSON-LD headline match; 0 dashes and one question in the rendered
body; both source links and all three internal links present; the cut round 3
phrases are absent. At 375 px the table scrolls inside its wrapper and the page
does not scroll sideways. The sitemap is built at deploy time, so this
commit's deploy adds the article to it. IndexNow 200 for the article and
`/blog`. Search Console: the URL was unknown to Google; Test Live URL passed
(page can be indexed, breadcrumbs valid), then indexing was requested on
Robert's instruction.

---

## Release 2.34 - Videos: Times Square ball, wooden pallets, Hallmark gift wrap, Chick-fil-A pressure fryer (2026-12-13)

**What changed.** In `src/lib/videos.ts`:
- `/videos/times-square-ball-winch` ("How Times Square Lowers a 12,350-Pound
  Ball in 60 Seconds", 4:46, Energy and infrastructure). Now the homepage
  featured video (`FEATURED_VIDEO_SLUG`, was the candy cane page). Related:
  Rockefeller Center tree and candy cane pages.
- `/videos/wooden-pallet-forklift-gaps` ("The Wooden Pallet That Moves Your
  Groceries", 5:27, Delivery and logistics). Related: Walmart store-ready
  pallets and UPS Worldport pages.
- `/videos/hallmark-envelope-liner-gift-wrap` ("How Hallmark Turned an
  Envelope Into Christmas Wrapping Paper", 2:08, Retail strategy). No YouTube
  chapters, so the eight chapters come from the transcript. Related: Cyber
  Monday and Hershey's Kiss pages.
- `/videos/chick-fil-a-pressure-fryer` ("How Chick-fil-A Made Fried Chicken as
  Fast as a Burger", 2:09, Retail strategy). Related: Five Guys and Dutch Bros
  pages.
- Four Shorts added to the top of the row: "Why Airlines Can Pay GE by the
  Flight Hour" (GE Aerospace page), "The Shipping Container That Barked" (no
  related page), "Your Next Beauty Counter Could Be ChatGPT" (L'Oreal page) and
  "The Fryer That Made Chick-fil-A Fast" (new Chick-fil-A page).
- Eight thumbnails under `public/images/videos/` and `public/images/shorts/`.

**Why.** Eight new uploads on the channel (December 9 to 12). Checks:
Times Square Alliance (12,350 pounds, 12.5 feet, 5,280 crystals, 11:59 p.m.
start, Jacob Starr's 1907 ball); KCI (20 subsections, daily raise and lower;
KCI gives the diameter as 12 feet 5 inches, so the page says "about"); Thern
(winch beneath the platform, 3/4-inch wire rope, grooved drum, line speed
synced to the countdown); Royal Museums Greenwich (1833, 12:55, 12:58, 1 p.m.;
currently out of service, so past tense). Raymond and House and Braun patents;
Wabash DuraPlate dry van sheet (101-inch interior width); BioResources 2020
study (35% of 513 million new pallets in 2016 were 48 by 40; 326 million
recovered pallets). Hallmark corporate and KCUR (1917 shortage, Rollie Hall,
French envelope linings, 10 cents, three for 25 cents, own gift wrap two years
later). Atlanta History Center, Georgia Historical Society profile, and
Chick-fil-A's sandwich, Dwarf House and first-restaurant pages (10 stools and
4 booths, 24 hours six days, airline supplier, four minutes, 1964 recipe,
licensing, Greenbriar Mall 384 square feet, Doris Williams).

**Not verified.** The pallet video's 1944 pause in palletized shipments to
Britain (Army CMH Pub 10-20, p. 395): the PDF returns 403 and no other copy was
found. The page attributes it to the Army history and says the online copy
could not be loaded. Approved by Robert as is. The video names Henny Penny as
the fryer maker; Chick-fil-A's history says only "commercial pressure cooker",
so the page names no brand.

**Live check (2026-12-13).** Commit 59d9d35 deployed. All four pages, `/videos`,
`/`, the sitemap, the eight thumbnails and the ten related video pages 200.
Title tags are the search titles; canonicals are the page URLs; VideoObject
JSON-LD carries 6, 7, 8 and 7 chapters; 0 dashes on the pages. The homepage
features the Times Square page, `/videos` shows the four new Shorts, and the
sitemap lists all four pages. IndexNow 200 for the four pages, `/videos` and
`/`. Search Console indexing not requested at deploy.

**Search Console (2026-12-13).** All four pages were "URL is unknown to
Google". Test Live URL passed for each (page can be indexed, video detected,
breadcrumbs and video items valid), then indexing was requested for all four.
`/videos` and `/` not requested.

## Release 2.33 - Search snippets and share image for the corrected UCP and Sparky ads posts (2026-12-12)

**What changed.**
- Supabase, via `scripts/update-ucp-sparky-search-snippets.mjs` (approved by
  Robert, 2026-12-12, with the new headline):
  - `/blog/amazon-joins-universal-commerce-protocol`: new meta description
    and excerpt. Title and meta title unchanged.
  - `/blog/walmart-sparky-sponsored-prompts-ads`: headline now "Walmart Is
    Testing Ads Inside Sparky. Amazon Already Sells Them."; meta title
    "Walmart Sparky Ads: What Walmart Has Tested So Far"; new meta
    description, excerpt and featured image alt text.
- Repo: the Sparky share image (`public/images/blog/...svg` and
  `public/images/blog-og/...png`) carries the new headline. Its stats now
  read "2025 Sparky ad test" and "2026 Amazon prompts live", replacing "81%
  check avail." (a misreading of the survey figure) and an unsourced "$4.4B ad
  revenue".

**Why.** After the December 11 correction, the search result, dek and share
image still said the walled garden narrative "is over" (UCP) and that Sparky
ads had launched (Sparky). The old Sparky title also carried the "best
strategy for marketplace sellers" framing flagged in the legacy triage.

**Expected impact.** The Sparky post now targets "walmart sparky ads" rather
than "best walmart advertising strategy 2026", so the searches it shows for may
shift. Slug unchanged.

**Live check (2026-12-12).** Commit 2fa02d2 deployed. Both pages 200 with self
canonicals. Title, meta description, Open Graph and Twitter tags, H1 and
JSON-LD headline carry the new copy; old phrases gone; 0 dashes. The Sparky
share image (static PNG and `/api/og/` route) matches the new render. Note:
neither post shows a dek on the page, because `showDek()` only renders the
excerpt for posts published after the dek standard; the new excerpts are used
on blog cards and as the fallback description. IndexNow 200 for both URLs.

## Legacy correction - UCP and Sparky ads posts (2026-12-11)

**What changed.** Supabase content only, via
`scripts/correct-ucp-and-sparky-ads-legacy.mjs` (approved by Robert,
2026-12-11). No code deploy.
- `/blog/amazon-joins-universal-commerce-protocol`: "Update, December 2026"
  box at the top (Amazon blocked Meta's Muse on September 20; Walmart admitted
  it on November 24; UCP kept shipping; no Amazon UCP checkout integration
  found). Takeaway 3, the last paragraph of the walled garden section and the
  first paragraph of The Bigger Picture rewritten. Related link label changed
  to "Walmart Brings Sparky to ChatGPT and Gemini" (triage Tier 1, item 12).
- `/blog/walmart-sparky-sponsored-prompts-ads`: "Correction and update,
  December 2026" box at the top. Walmart has said only that it tested Sparky ad
  formats in fall 2025 (Walmart Connect, January 6, 2026); Amazon's Sponsored
  Products and Sponsored Brands prompts reached U.S. general availability on
  March 25, 2026, before the post. Takeaways 1 to 4, the 81% figure (restated
  as the August 2025 Walmart customer survey result, checked against the
  Walmart Connect page), the Amazon and Walmart comparison paragraphs, the
  "(and it will)" budget bullet and the Bigger Picture Amazon sentence
  corrected. FAQ schema answers for "What are Walmart Sponsored Prompts" and
  "Does Amazon Rufus have sponsored ads" corrected to match.

**Why.** Search Console, September 9 to December 8 vs the prior three months:
the UCP post fell from 45 to 21 clicks and the Sparky ads post from 40 to 19.
Both carried claims that later events contradicted, and the Sparky post had two
claims that were wrong on the day it was published.

**Live check (2026-12-11).** Both pages 200 with self canonicals; boxes and
corrected sentences render; old sentences gone; 0 dashes in page text and
JSON-LD; dateModified updated. All internal links in the boxes 200, including
both AI Commerce 2027 anchors. IndexNow 200 for both URLs.

**Still open.**
- Board calls: the RecoScope CTA on the UCP post; cutting the Sparky budget
  section and reducing the mechanics sections; AI Commerce 2027 Shift 06 still
  says "Walmart sells Sponsored Prompts inside Sparky" (suggested: "Walmart has
  tested ad formats inside Sparky"). Protected page, not changed.
- Search copy not changed: the UCP excerpt and meta description still say the
  walled garden narrative "is over"; the Sparky title, excerpt and meta
  description still describe the ads as launched. The Sparky post's "On
  Amazon, pure GEO wins" paragraph also still assumes Amazon has no prompt ads.

## Release 2.32 - Search copy from the GSC review (2026-12-10)

**What changed.**
- `src/lib/videos.ts`: new meta descriptions for the Chipotlane, UNIQLO RFID
  checkout and Intel chip manufacturing pages, each opening with a direct
  answer. The Chipotlane and UNIQLO deks now open with the same definition.
  Titles, H1s and body copy unchanged.
- `src/app/geo/page.tsx`: title, Open Graph and Twitter titles now lead with
  "GEO for Ecommerce". H1, description and body unchanged.

**Why.** Search Console, September 9 to December 8. The Chipotlane page had
10.1K impressions and 3 clicks at position 6.9, almost all from video results
for definition searches ("chipotlane", "what is chipotlane", "chipotlane
meaning"). UNIQLO had about 1,450 impressions and 0 clicks across 41
"how does uniqlo self checkout work" variants; Intel had 420 impressions and
0 clicks for "does intel make their own chips". /geo had 4,419 impressions and
3 clicks at position 22; the "GEO for ecommerce" searches sit at positions 22
to 38 and the old title did not mention ecommerce.

**Expected impact.** Higher click-through on those searches. Compare the four
pages' 28 days after the deploy against the 28 days before, page filter only.
Video results click at a low rate by nature, so judge clicks, not just CTR.
First read due about 2027-01-08.

**Live check (2026-12-11).** Commit 646b546 deployed. All four pages and
`/videos` 200 with self canonicals. /geo title and Open Graph title lead with
"GEO for Ecommerce"; the three video pages carry the new descriptions, and the
Chipotlane and UNIQLO deks render the new opening sentence. 0 dashes on the
pages. IndexNow sent for the four pages. Search Console indexing not
requested for the four pages.

**Search Console follow-ups (2026-12-11).** `/videos` was "Crawled, currently
not indexed" (last crawl October 14); Test Live URL passed and indexing was
requested. `/videos/candy-cane-hook-machine` was already indexed with its
video, so no request. Redirect error validation restarted for
`/generative-search-optimization` and `http://theroberthu.com/geo`, both of
which now reach `/geo` in one 308.

## Release 2.31 - Videos: candy cane hook (2026-12-09)

**What changed.** In `src/lib/videos.ts`:
- `/videos/candy-cane-hook-machine` ("How a Candy Cane Gets Its Hook", 2:10,
  Manufacturing). Search title "How Candy Canes Get Their Hook, by Hand and by
  Machine". The YouTube description has no chapters, so the nine chapters come
  from the transcript timestamps. Now the homepage featured video
  (`FEATURED_VIDEO_SLUG`, was the Dutch Bros page). Related: the soda can tab
  and Hershey's Kiss plume pages.
- One Short added to the top of the row: "Why Target Moved Shipping Out of 18
  Chicago Stores", linked to the Target sortation page (the Short's "Full
  story" link points to that video).
- Two thumbnails under `public/images/videos/` and `public/images/shorts/`.

**Why.** Two new uploads on the channel (December 8). Checks: U.S. patent
2,956,520 (Gregory H. Keller, North Little Rock, Arkansas; filed May 13, 1957;
granted October 18, 1960) for the inventor, dates and the gripper and roller
mechanism on semi-plastic sticks; Hammond's Candies history page for the 1920
opening after Denver apprenticeships; Hammond's product page, which describes
its canes as handmade (the narration says hand-shaped, so the page uses
Hammond's word). The machine sequence is labeled a reconstruction from the
patent. The patent's half assignment to Robert E. McCormack is not mentioned in
the video and was left off the page.

**Live check (2026-12-09).** Commit 6f03fd0 deployed. The page, `/videos`,
`/`, both thumbnails, the two related pages, the Target sortation page and the
sitemap all 200. Title tag is the search title; canonical is the page URL;
VideoObject JSON-LD carries the upload date, PT2M10S and nine chapters; 0
dashes on the page. The homepage features the new video, `/videos` and the
Target sortation page show the new Short, and the sitemap lists the page.
IndexNow 200 for the page, `/videos` and `/`. Search Console indexing not
requested.

---

## Release 2.30 - AI product listings approval throughput article (2026-12-09)

**What changed.** New operator article,
`/blog/ai-product-listings-approval-throughput`. H1 "AI Can Write 1,000
Product Listings. Can Your Team Approve Them?"; search title "AI Product
Listings at Scale: How to Measure Approval Throughput". 1,188 words, three
internal links (AI Won't Fix Broken Work, the six-dimension framework, the
Google AI Mode product data article), one external source (Dan Schawbel in
Fast Company, used as a one-sentence setup with no survey figures), one
closing question. One table (four measures) in a `table-wrapper`, one
"Illustrative example" callout. No Key findings box, no chart. Share card SVG
and PNG added. Insert script
`scripts/insert-ai-product-listings-throughput-post.mjs`.

**Argument.** AI can raise copy output without raising the rate at which
accurate, approved listings go live; the bottleneck moves to source
verification, approval and channel publishing. The piece adds a way to
measure that: matched SKU batches under one approval standard with the cutoff
and tolerances set in advance; time to live, review and rework time, approved
listings published per staff hour (blocked SKUs' hours included, live out of
started reported) and corrections per 100 live listings over the same window;
source-data conflicts tagged apart from draft-introduced errors in both
workflows; and a scale-or-fix-first rule.

**Boundaries.** The drill-kit SKU is labeled a composite. The 1,000 drafts
and ten listings per reviewer hour are labeled hypothetical. No measured
results, firsthand anecdotes or employer details. No platform rule claims.

**Editorial.** Two senior-editor rounds. Round 2 edits: comparable batches
(cutoff, tolerances, all batch hours, live out of started, correction rate per
100), the same error tags in both workflows, "to clear the batch", the new
closing question, and the scale rule "without materially worsening time to
live or the correction rate". AI Commerce 2027: no change. No sitemap code
change (blog posts come from Supabase).

**Live check (2026-12-09).** Commit 6f9fb26 deployed, then the post was
inserted. The article, `/blog`, share card SVG and PNG, OG endpoint and the
three linked articles all 200. Title tag is the search title; H1, canonical
and Article JSON-LD headline match; 0 dashes and one question in the rendered
body; the Fast Company source and three internal links present; the callout
and table render. At 375 px the table scrolls inside its wrapper and the page
does not scroll sideways. The sitemap is built at deploy time, so this commit's
deploy adds the article to it. IndexNow submitted after that deploy. Search
Console indexing not requested.

---

## Release 2.29 - Videos: Dutch Bros escape lanes, soda can stay-on tabs and Hershey's Kiss plumes (2026-12-09)

**What changed.** In `src/lib/videos.ts`:
- `/videos/dutch-bros-escape-lane` ("Why Dutch Bros Built an Escape Lane for
  Coffee", 3:53, Retail strategy). Search title "Dutch Bros Escape Lanes: How
  the Drive-Thru Layout Works". Nine chapters. Now the homepage featured
  video (`FEATURED_VIDEO_SLUG`, was the Rockefeller Center page). Related: the
  Chipotle Chipotlane and Starbucks Smart Queue pages.
- `/videos/soda-can-stay-on-tab` ("Why Soda Can Tabs Stay On", 3:23,
  Manufacturing). Search title "Why Soda Can Tabs Stay On: How the Stay-On Tab
  Works". Ten chapters. Related: the TOMRA and Five Guys pages.
- `/videos/hersheys-kiss-paper-plume` ("Why Every Hershey's Kiss Has That
  Little Paper Flag", 1:56, Retail strategy). Search title "Why Hershey's
  Kisses Have a Paper Plume". Eight chapters. Related: the Hershey cocoa
  prices and Five Guys pages.
- Three Shorts added to the top of the row: Dutch Bros (linked to the new
  page), Samsung's 147-check promise (linked to the existing Samsung
  Certified Re-Newed page) and Hershey's Kisses (linked to the new page).
- Six thumbnails under `public/images/videos/` and `public/images/shorts/`.

**Why.** Six new uploads on the channel (December 5 to 7). Checks:
- Dutch Bros: store counts, layout, runners, escape lanes and order ahead from
  the 2025 10-K, the 2021 IPO prospectus and the Q3 2026 10-Q; the 7 Brew deal
  from Daily Coffee News, the August 31 Dutch Bros release and Reed Smith on
  the September 29 court-approved sale. The page uses the court-approved
  $123 million for 63 leases; some reports gave about $143 million for 73
  sites, noted in the sources note. Three narration details with no written
  source were left off the page: the first franchise in 2000, the brothers
  leaving the dairy business, and the cart by the railroad tracks.
- Soda can tabs: Reynolds Metals v. Continental Group, 525 F. Supp. 950
  (1981), read through the Caselaw Access Project, plus US 3,967,752 and
  US 3,349,949. The ring-pull patent lists Omar L. Brown and Don B. Peters,
  not Ermal Fraze, so the page credits Fraze only with the rivet system the
  court attributes to him.
- Hershey's Kisses: the Hershey Community Archives encyclopedia and
  HersheyArchives@30, plus the Hersheyland Kisses page, the only source for
  the 1994 plume change.

**Follow-up.** The Samsung Short's YouTube description still carries stale
"Scheduled November 9" text (a YouTube Studio fix, not a site change). If
written sources turn up for the left-off Dutch Bros details, they can be added
with attribution.

**Live check (2026-12-09).** Commit 30c636b deployed. All three pages,
`/videos`, `/`, the six thumbnails, the six related pages, the Samsung page and
the sitemap all 200. Title tags are the search titles; canonicals are the page
URLs; VideoObject JSON-LD carries the upload dates, PT3M53S, PT3M23S and
PT1M56S with 9, 10 and 8 chapters; 0 dashes on each page. The homepage
features the Dutch Bros video, `/videos` shows the three new Shorts, the
Samsung page shows its Short, and the sitemap lists all three pages. IndexNow
200 for the three pages, `/videos` and `/`.

**Search Console (same day).** All three pages showed "URL is not on Google"
(URL unknown). Test Live URL passed for each (page can be indexed, video
detected, one valid breadcrumb and one valid video item), then indexing was
requested for each.

---

## Release 2.28 - /videos mobile swipe row and play buttons (2026-12-07)

**What changed.** In `src/app/videos/page.tsx`:
- Below the sm breakpoint (640 px), the documentary cards are one horizontal
  row with scroll snap (`snap-x snap-mandatory`, cards at 85% width so the
  next card peeks in, scrollbar hidden). A "Swipe to browse all N
  documentaries" line sits above the row on phones only. From sm up the grid
  (2 columns, 3 at lg) is unchanged. Same CSS-only pattern as `ShortsRow`, one
  list in the HTML, no client JavaScript.
- Every card thumbnail has a centered gold play button, matching the
  homepage `FeaturedVideo` card, so the cards read as videos.
- Card image `sizes` on phones changed from 100vw to 85vw.

**Why.** Robert asked for swipeable video cards on mobile with a visible play
cue. With 56 documentaries stacked one per row, the Shorts section sat behind
a very long scroll on phones.

**Impact.** Tapping a card still opens its companion page, where the video
plays; no inline playback on the index. No copy, metadata or structured data
changed.

**Search Console (same day).** URL Inspection showed both
`/videos/rockefeller-center-christmas-tree-move` (page, video, breadcrumbs and
video enhancement) and `/blog/chatgpt-wallet-agent-checkout-merchant` (page
and breadcrumbs) already "URL is on Google", so no indexing request was made.

**Commits.** 4d1b236. Live check on a 375 px phone viewport: the list is a
flex row with x mandatory snap, all 56 cards and 56 play buttons render, and
the page itself does not scroll sideways.

---

## Release 2.27 - /videos hero layout fix (2026-12-07)

**What changed.** In `src/app/videos/page.tsx`, the desktop hero grid now
top-aligns its two columns (`lg:items-start`, was `lg:items-end`).

**Why.** The intro column was bottom-aligned with the "In short" card. That
card lists every documentary subject by topic and has grown with each release
(56 documentaries as of Release 2.26), so it now stands far taller than the
intro and left a large empty block above the "Videos" eyebrow and H1. Robert
flagged it from a screenshot. Top alignment puts the heading at the top of the
first screen at any card height.

**Impact.** Layout only. No copy, metadata or structured data changed. Below
the lg breakpoint the hero was already stacked and is unchanged. Trade-off:
some empty space under the intro while the card finishes on desktop.

**Commits.** 89187f1.

**Follow-up, same day (Release 2.27b).** Top alignment moved the empty space
below the intro instead of removing it, which Robert also flagged. The hero is
now a single column: the "In short" card sits full width under the intro, and
its topic list flows into two columns on md and up (`md:columns-2`, entries
kept whole with `break-inside-avoid`). At 1280 px the heading, intro and the
whole card fit on the first screen with no empty block, and the card no longer
competes with the intro for height as videos are added. Mobile is unchanged
(stacked). No copy, metadata or structured data changed.

---

## Release 2.26 - Videos: Rockefeller Center Christmas tree (2026-12-05)

**What changed.** In `src/lib/videos.ts`:
- `/videos/rockefeller-center-christmas-tree-move` ("How New York Moves a
  76-Foot Christmas Tree Into Manhattan", 3:35, Delivery and logistics).
  Search title "How the Rockefeller Center Christmas Tree Gets to Midtown".
  Now the homepage featured video (`FEATURED_VIDEO_SLUG`, was the Five Guys
  page). The YouTube description has no chapters, so chapters come from the
  transcript timestamps. Related: the UPS Worldport companion page, the first
  video page used in a "Related research" list (no current-standard article
  fits).
- One Short added to the top of the row: "How Rockefeller Center Moves an
  11-Ton Christmas Tree", linked to the new page.
- Two thumbnails under `public/images/videos/` and `public/images/shorts/`.

**Why.** Two new uploads on the channel (December 4). The channel trailer
stays off. Checks: size, origin, lighting and the Habitat donation from
Rockefeller Center (October 26); planting by Carl and Wade Camenga in the
early 1970s (WBNG); Rebecca Decker as donor (Syracuse.com); the 100-foot
trailer (WKTV); the police escort (CNY News); the 200-mile trip (AP); the 1931
workers' 20-foot balsam fir (Untapped New York); the 2012 tree's wood in a
Madison, New Jersey Habitat home (Habitat for Humanity). Rockefeller Center
says the tree is about 75 years old while the family dates the planting to
the early 1970s, so the page gives no age. Three narration details with no
written source were left off the page: the planting family calling the owner,
the undersheriff's "handoff" description of the escort, and neighbors
watching on November 5.

**Follow-up.** If a written source turns up for those three details, they can
be added with attribution.

**Live check (2026-12-05).** Commit 3963234 deployed. The page, `/videos`,
`/`, both thumbnails, the UPS related page and the sitemap all 200. Title tag
is the search title; canonical is the page URL; VideoObject JSON-LD carries
the upload date, PT3M35S and eight chapters; 0 dashes on the page. The
homepage features the new video and `/videos` shows the new Short. IndexNow
200 for the page, `/videos` and `/`. Search Console indexing not requested.

---

## Release 2.25 - ChatGPT Wallet article (2026-12-04)

**What changed.** New authority article,
`/blog/chatgpt-wallet-agent-checkout-merchant`: how ChatGPT Wallet (launched
November 13 in dots for U.S. Pro subscribers, rolling out to eligible U.S.
Plus subscribers from December 2) moves the shopper's approval into the
conversation while checkout stays with the merchant. H1 "ChatGPT Wallet Moves
Approval Into the Conversation. Checkout Still Belongs to the Merchant.";
search title "ChatGPT Wallet Explained: How Agent Purchases Reach Checkout".
1,186 words, four internal links, seven external sources, one closing
question. No Key findings box, no chart. Share card SVG and PNG added.
Insert script `scripts/insert-chatgpt-wallet-post.mjs`.

**Boundaries.** Four steps kept separate: shopper approval, substitute
credential (network token), submission through the merchant's existing
checkout, merchant confirmation; issuer authorization is a separate decision.
Wallet is kept apart from Business Agents and from the Chat mode. Advance
delegation appears in the terms but is not documented as available. Web Bot
Auth identifies the traffic source, not shopper approval; Forwarded headers
are risk context only; a Payment Account Reference does not identify a Wallet
purchase. No adoption, lift, universal availability or checkout replacement
is claimed. No live purchase was made. Sources read December 4.

**Pullback cross-link.** Dated update box (December 4, 2026) above the first
paragraph of `/blog/chatgpt-shopping-pullback-sellers`, senior-editor text,
via `scripts/update-pullback-wallet-crosslink.mjs`. Body unchanged; the legacy
triage correction stays separate.

**AI Commerce 2027.** One tracker row (2026-12-02, OpenAI, Website handoff),
described as a rollout, not adoption. No thesis, Signals or checkout-table
changes. `LAST_UPDATED` and the sitemap date move to 2026-12-04.

**Expected impact.** A timely, query-aligned explainer on ChatGPT Wallet for
merchants, linked from the March pullback article and the tracker.

**Follow-up.** If OpenAI makes advance delegation available, or discloses
volume or merchant data, consider a dated update and a tracker row.

**Live check (2026-12-04).** Commit 2193008 deployed. Article, pullback
article, `/ai-commerce-2027`, share card SVG and PNG, OG endpoint and sitemap
all 200. Title tag is the search title; H1, canonical and Article JSON-LD
headline match; 0 dashes and one question in the rendered body; all seven
external sources and four internal links present. The pullback update box
renders above the first paragraph; the tracker row is live; the sitemap shows
2026-12-04 for `/ai-commerce-2027`. IndexNow 200 for the article, the
pullback article and `/ai-commerce-2027`. Search Console indexing not
requested.

---

## Release 2.24 - Videos: Five Guys fry bags, L'Oréal in ChatGPT and Samsung Certified Re-Newed (2026-12-04)

**What changed.** In `src/lib/videos.ts`:
- `/videos/five-guys-fry-bag` ("Why Five Guys Ditched the Fry Cup", 2:28,
  Retail strategy). Search title "Five Guys Fry Bags: Why the Extra Scoop Was
  the Hard Part". Now the homepage featured video (`FEATURED_VIDEO_SLUG`, was
  the McDonald's page). Related research: the DoorDash and Instacart physical
  layer article. The YouTube description has no chapters, so chapters come from
  the transcript timestamps.
- `/videos/loreal-chatgpt-beauty-counter` ("L'Oréal Wants Your Next Beauty
  Counter Inside ChatGPT", 2:51, AI in practice). Search title "L'Oréal and
  OpenAI: Maybelline Virtual Try-On Inside ChatGPT". Related research: the
  OpenAI Business Hub, ChatGPT ads run rate and Amazon World Product Graph
  articles.
- `/videos/samsung-certified-re-newed-phones` ("Why Samsung Wants to Sell the
  Same Phone Twice", 2:20, Retail strategy). Search title "Samsung Certified
  Re-Newed on Amazon: The Second Sale". Body links to the Amazon returns
  companion page; related research: the YouTube and Amazon article.
- Two Shorts added to the top of the row: "Walmart's Robot Warehouse Has a Cold
  Problem" (linked to the Walmart grocery pallets page) and "Why Amazon
  Sometimes Refunds You Without a Return" (linked to the Amazon returns page).
- Five thumbnails under `public/images/videos/` and `public/images/shorts/`.
- `/videos` now reads 55 documentaries plus 95 Shorts.

**Why.** Six new uploads on the channel (December 1 to 3). The channel trailer
("How Things Work | Robert Hu Channel Trailer", 0:29) was left off: it is a
channel promo, not a documentary. Checks:
- Five Guys: its December 22, 2025 fry-bag post confirms the Korea test,
  in-store testing, the paper, scissors and tape cup replica, supplier volume
  matching and "same portions"; its story page and FAQ confirm the 1986
  Arlington opening and the extra scoop as a tradition since 1986; the US
  nutrition guide dated September 1, 2026 lists a regular Five Guys Style fry
  at 411 g.
- L'Oréal: the June 17, 2026 release confirms Maybelline virtual try-on in
  ChatGPT powered by ModiFace, US product discovery work and SkinCeuticals,
  CeraVe and Garnier in the ChatGPT ad pilot; the September 30 sales release
  gives 35,337.6 million euros for nine months (page says "about 35.3
  billion"); the Beauty Genius page confirms "over 750 L'Oréal Paris
  products". The knowledge graph remark is attributed to L'Oréal's VivaTech
  session (Dailymotion recording), which was not re-verified.
- Samsung: the October 21, 2026 newsroom post confirms specialists, genuine
  parts and a certified new battery, 147 checkpoints, 14 S24 and S25 models,
  $489 before taxes and fees and the one-year limited warranty, with no margin
  or volume disclosed.

**Expected impact.** Three indexable pages; a fresh homepage feature.

**Shipped.** Commit 830c738. Live checks passed for all three pages: 200,
search titles, canonical URLs, VideoObject upload dates and durations, no
dashes; all five images 200; homepage features the Five Guys video; sitemap
has 198 URLs including the three pages; `/videos` reads 55 documentaries plus
95 Shorts; the Walmart grocery pallets and Amazon returns pages show their new
Shorts. IndexNow 200 for the three pages, `/videos` and `/`.
Search Console, on Robert's instruction (2026-12-04): all three pages were
unknown to Google; Test Live URL passed for each at 8:27 to 8:28 AM CST (URL
is available to Google, page can be indexed, video detected, one valid
Breadcrumbs and one valid Videos item), then indexing requested; Google
confirmed each URL was added to a priority crawl queue.

**Follow-up.** A `POST_VIDEOS` pairing of the OpenAI Business Hub article with
the L'Oréal video was suggested and not approved; not added.

---

## Release 2.23 - Accertify Black Friday article: Link definition (2026-12-02)

**What changed.** `/blog/accertify-black-friday-agentic-checkout-scale`
(Supabase; via `scripts/update-accertify-link-definition.mjs`): added "Link is
Stripe's payment service." after the dated Muse sentence in "What the figures
do not show". Markdown source mirrored.

**Why.** Release 2.22's dated Muse sentence dropped the article's first
definition of Link, so the body named Link before explaining it. Approved by
Robert.

**Shipped.** Commit 5dc31e5; Supabase row updated at 2026-12-02 21:47 UTC.
Live check passed: the new sentence follows the dated Muse sentence, the
December 2 update box is intact, no dashes, dateModified 2026-12-02. IndexNow
200. Search Console: Test Live URL passed at 3:56 PM CST (URL is available to
Google; crawl and indexing allowed, page fetch successful, user-declared
canonical is the article URL), then indexing requested on Robert's
instruction; Google confirmed the URL was added to a priority crawl queue.

---

## Release 2.22 - Accertify Black Friday article: holiday sources update (2026-12-02)

**What changed.** `/blog/accertify-black-friday-agentic-checkout-scale`
(Supabase; H1, slug, meta fields and the November 30, 2026 publication date
unchanged), via `scripts/update-accertify-holiday-sources.mjs`:
- A dated update box ("Update (December 2, 2026)", 227 words) after "Three
  measures that are easy to confuse", before "What operators should test now".
  It separates three questions (who surfaced the product, who chose it, who
  placed the order) and gives each source's scope: Shopify's SEC-filed BFCM
  release ("orders from AI channels were up 6.6x from 2025"; new-buyer orders
  from AI channels at nearly 2x the rate of other online channels; no count,
  share or definition), Adobe's Cyber Monday release (AI-referred visits
  "converted 72% better", a relative difference between groups) and The New
  York Times (about $20 million in consumer orders placed by agents using
  Stripe's Link wallet, Black Friday through Cyber Monday; attributed to the
  Times). Accertify's finding stays scoped to one client group on Black Friday.
- One body edit, in "What the figures do not show": the Muse approval claim
  is now dated to Stripe's September 8, 2026 announcement. Link documents
  auto-approval under a user-set policy, and I could not verify whether Muse
  supports it.

`Content/blog/accertify-black-friday-agentic-checkout-scale.md` mirrors both
edits and the new sources. AI Commerce 2027 unchanged: no source supplies a
numerator and denominator for agent-initiated order share.

**Why.** Holiday data arrived from three sources that measure different
things, and secondary coverage was combining them. The Muse sentence stated a
September product rule in the present tense.

**Verification.** Shopify: SEC Exhibit 99.1, read in full. Adobe: newsroom
release, December 1. Times: the Times page returned a CAPTCHA, which I did not
bypass; wording, amount, wallet and dates verified through The Star's full
republication. No public Stripe post confirms the dollar figure, so it is
attributed to the Times. Stripe September 8 release re-read for the Muse
sentence. No shares calculated across sources. Senior-editor verdict: revise
once, then ship; three revisions applied.

**Shipped.** Commit 41e6096; Supabase row updated at 2026-12-02 20:26 UTC.
Live checks passed: 200, H1 and title tag unchanged, update box between "Three
measures that are easy to confuse" and "What operators should test now",
Shopify, Adobe and Times links present once each, Muse sentence dated with the
Stripe link kept, no dashes, one question mark (the existing closing question),
datePublished 2026-11-30 and dateModified 2026-12-02, sitemap lastmod
2026-12-02. Adobe and Stripe links return 200; the SEC link returns 403 to
command-line requests but opens normally in a browser. IndexNow 200. Search
Console indexing not requested.

---

## Release 2.21 - Search Console article: AI clicks update and retitle (2026-12-02)

**What changed.** `/blog/google-search-console-generative-ai-visibility`
(Supabase; slug and the August 10, 2026 publication date unchanged), via
`scripts/update-gsc-genai-visibility-clicks.mjs`:
- Retitled. H1 and Article headline: "Google Search Console Now Shows AI
  Clicks, but Not the Questions Behind Them" (was "...Now Tracks AI Visibility,
  but Not AI Traffic"). Search title: "Search Console Generative AI Report:
  Clicks, CTR, No Queries". Meta description rewritten to match.
- A dated update box ("Update (December 2, 2026)") above the first paragraph.
  It links Google's December 1 Search Central post adding clicks and average
  CTR, and reports what my property shows: clicks back to May 20, 2026; 16
  clicks for the original 28-day window; 137 clicks from 9.48K impressions
  (1.4% CTR) for the three months ending November 30, inside the 672 clicks of
  the standard report; /geo at 647 impressions and no clicks; the Walmart drone
  video page leading with 13 clicks. Queries are still absent; grouped queries
  are rolling out in Insights but have not reached this property.
- Six minimum edits to sentences that said the report has no clicks, now
  written in the past tense where they described August.
- OG card left panel now reads "Clicks Now, / Not Questions." (SVG and the one
  PNG re-rendered).

`/blog/google-ucp-analytics-merchant-center-ai-checkout`: one clause now says
the report shows clicks since December 2026 but no individual queries.

`/geo`: three statements updated to say Search Console reports impressions and
clicks but not the queries behind them; `MODIFIED` and the sitemap `geo` date
moved to 2026-12-02.

`/ai-commerce-2027` (`src/lib/ai-commerce-2027.ts`): the Shift 04 measurement
map and evidence line now include clicks, and a new Measurement tracker row
(2026-12-01, Google) links to the updated article. The 2026-08-31 row is kept
as a historical record. Thesis and Signals unchanged.

Markdown sources in `Content/blog/` mirror both article edits.

**Why.** Google added clicks to the generative AI reports on December 1, 2026,
which made the article's headline claim and the same claim on /geo, AI
Commerce 2027 and the UCP article false. The thesis survives in a narrower
form: clicks are visible, queries are not.

**Expected impact.** The article and the pages that cite it are accurate again,
and the new title matches the question searchers now ask about the report.

**Shipped.** Commit a60d16d; Supabase rows updated at 2026-12-02 20:13 UTC.
Live checks passed. Article: 200, new H1, Article headline and title tag, new
meta description, December 2 box with the Google post link (200), no "no
clicks" sentences, no dashes, datePublished 2026-08-10 and dateModified
2026-12-02, OG image 200 and identical to the committed PNG. `/geo` shows all
three updated statements and no "no clicks" wording. `/ai-commerce-2027` shows
the December 1 Google row linked to the article, the clicks wording and the
protected sentence. The UCP article carries the new clause. Sitemap lastmod
2026-12-02 for all four URLs. IndexNow 200 for all four. Search Console, on
Robert's instruction (2026-12-03): the article's indexed copy was from a
September 6 crawl; Test Live URL passed at 9:02 AM CST (URL is available to
Google; crawl and indexing allowed, page fetch successful, user-declared
canonical is the article URL), then indexing requested; Google confirmed the
URL was added to a priority crawl queue. Not requested for /geo,
/ai-commerce-2027 or the UCP article.

---

## Release 2.20 - Amazon AI walled garden: Perplexity court rulings update (2026-12-02)

**What changed.** `/blog/amazon-ai-walled-garden` (Supabase only; H1, slug and
the March 12, 2026 publication date unchanged), via
`scripts/update-amazon-walled-garden-perplexity-rulings.mjs`:
- A dated update box ("Update (December 2, 2026)", 291 words) above the April 4
  note. It links the Ninth Circuit's August 4 opinion (No. 26-1444), which
  vacated the March preliminary injunction, and the district court's November
  30 order (Doc. 142) on Perplexity's motion to dismiss. The angle is who
  connects to the retailer: on desktop the user's own browser loads Amazon's
  pages; for Comet on iOS, Amazon alleges a Perplexity-run cloud browser
  requests pages directly using the customer's session. The box keeps the two
  rulings distinct and says this is not a finding of liability, not a green
  light for desktop agents and not a reinstated injunction.
- Ad claims narrowed to paragraph 61 of Amazon's original complaint (engineering
  costs to filter nonhuman ad impressions before billing advertisers) in the
  Key Takeaways bullet, "What Happened This Week" and the advertising section.
  The unsupported "fake ad impressions", "$3.00 CPC" and "inflates CPC"
  sentences are gone; the broader advertising point is labeled as my read.
- The first FAQ answer now says the injunction was vacated in August 2026,
  updated in both the visible FAQ and `schema_json.faq_data[0]` (FAQPage
  JSON-LD). Other schema fields unchanged.

In `src/lib/ai-commerce-2027.ts`: one Trust tracker row (2026-11-30, Amazon and
Perplexity, court order on the motion to dismiss) linked to the updated
article. `LAST_UPDATED` and the sitemap `aiCommerce2027` date moved to
2026-12-02. Thesis and Signals unchanged.

**Why.** The article still described the March injunction as governing, and
its ad claims went beyond what Amazon's complaint said. Sources checked: the
Ninth Circuit opinion (August 4, 2026), Doc. 142 (November 30, 2026: federal
claim dismissed as to desktop and employee use; denied as to iOS; California
computer-access and tortious interference claims kept; discovery stay vacated)
and the original complaint, paragraph 61. Editorially approved by the senior
editor before release.

**Expected impact.** The article is accurate again on its central legal fact,
and AI Commerce 2027 records the narrow desktop versus iOS distinction.

**Shipped.** Commit 3ec4203; Supabase row updated at 2026-12-02 14:22 UTC.
Live checks passed for the article: 200, H1 unchanged, December 2 box above the
April 4 note, both court links present, no "fake ad impressions" or CPC
sentences, no dashes, visible FAQ and FAQPage JSON-LD both carry the new
answer (four entries), datePublished 2026-03-12 and dateModified 2026-12-02.
`/ai-commerce-2027` shows the linked Amazon and Perplexity row and the protected
sentence; sitemap lastmod 2026-12-02. The Ninth Circuit PDF returns 200. Justia
returns 403 to command-line requests but opens Document 142 normally in a
browser. IndexNow 200 for the article and `/ai-commerce-2027`. Search Console
indexing not requested.

---

## Release 2.19 - Videos: McDonald's Media Network and the Cyber Monday press release (2026-12-01)

**What changed.** In `src/lib/videos.ts`:
- `/videos/mcdonalds-media-network-drive-thru-ads` ("McDonald's Wants a $1
  Billion Ad Business. You're the Audience.", 2:55, Retail strategy). Search
  title "McDonald's Media Network: Other Brands' Ads at the Drive-Thru". Now
  the homepage featured video (`FEATURED_VIDEO_SLUG`, was the NVIDIA cooling
  page). Body links to the McDonald's Media Network article; related research:
  that article and the commerce media basket-data article.
- `/videos/cyber-monday-press-release-origin` ("The Press Release Behind Cyber
  Monday", 1:46, Retail strategy). Search title "Cyber Monday History: The 2005
  Press Release That Named It". Related research: the Accertify Black Friday
  article.
- Three Shorts added to the top of the row: "NASA's Floating Cube Runs on Cabin
  Air" (no related page), "Why AI Servers Can Use 113°F Coolant" (linked to the
  Schneider / Motivair page, its "Full story") and "This AI Shopping Cart Is
  Being Wound Down. Why?" (linked to the Instacart Caper Cart page, its "Full
  story").
- Five thumbnails under `public/images/videos/` and `public/images/shorts/`.
- `/videos` now reads 52 documentaries plus 93 Shorts.

**Why.** Five new uploads on the channel (November 29 to December 1). Checks:
- McDonald's: the Investor Day replay (about 51:20 to 52:45) confirms the
  pilot "last month" across 450 US company-owned restaurants, the "aspiration"
  to build a billion-dollar business across the system over time, and "little
  in the way of additional cost". The GEICO ad is visible on the drive-thru
  board in the slide. McDonald's NEXT story confirms September 23, 2026. The
  spokesperson's post-purchase statement is from PYMNTS (via Bloomberg). The
  franchise point rests on the existing McDonald's article (about 95%
  franchised, per the CFO at Investor Day).
- Cyber Monday: the archived Shop.org release confirms November 21, 2005, the
  headline and the 77% figure; Comscore's blog gives the 2005 to 2010 ranks
  (8, 12, 9, 3, 2, 1); Comscore's January 5, 2011 release gives $1.028 billion
  on November 29, 2010, US non-travel retail excluding auctions and large
  corporate purchases. The CNN transcript confirms Silverman on November 28,
  2005. Silverman's eMarketer Q&A dates the retailer emails and homepage
  promotions "by the second year", so the page says so.

**Expected impact.** Two indexable pages; a fresh homepage feature connected
to the McDonald's Media Network article.

**Shipped.** Commit e1e5693. Live checks passed for both pages: 200, search
titles, canonical URLs, VideoObject upload dates and durations, no dashes; all
five images 200; homepage features the McDonald's video; sitemap has 195 URLs
with both pages; `/videos` shows the three new Shorts; the Schneider and
Instacart pages show their new Shorts. IndexNow 200 for both pages, `/videos`
and `/`.

**Follow-up.** A `POST_VIDEOS` pairing of the McDonald's article with the new
video was suggested and not approved; not added.

---

## Release 2.18 - Accertify Black Friday agentic checkout article (2026-11-30)

**What changed.** New authority/thesis article,
`/blog/accertify-black-friday-agentic-checkout-scale`: what Accertify's early
Black Friday analysis (November 28) shows about the scale of agent checkout.
H1 "What Black Friday Revealed About the Scale of AI Checkout"; search title
"Accertify Black Friday Data: How Big Is AI Checkout?". 1,194 words all-in
(1,184 excluding the H1, 1,149 prose only), four internal links, five external
sources linked once each, one closing question. No Key findings box, no chart.
Share card SVG and PNG added.

**Boundaries.** The agent finding is scoped to Accertify's Device Intelligence
clients, not the nearly 60 million all-industry transactions. 55% is a share
of merchants (reach); "well under 1%" is a reported bound on purchases, not an
exact rate. Accertify does not define "agent-facilitated", the detection
method, sample size, geography or the exact share. Agent-facilitated is not
treated as autonomous; Muse's 70% is a share of detected orders, not market
share, and is not attributed to Walmart. Adobe (Thanksgiving AI traffic) and
Salesforce (a Cyber Week forecast, labeled as such) are context only. No
comparable Cyber Monday checkout data was found, so none is used. Accertify's
March 2026 figure is kept out of the article.

**AI Commerce 2027.** One tracker row (2026-11-28, Accertify, Measurement).
The "0" evidence tile becomes "Unverified" (market-wide share of
agent-initiated orders; client-sample figures are available). Shift 04's
"unproven" paragraph now distinguishes Accertify's March measured sample share
from its November reported bound, and says neither is a trend, agent-initiated
or market-wide. The first Signals row stays "Not yet" with a new note. Thesis,
protected sentence and short version unchanged. `LAST_UPDATED` and the sitemap
date move to 2026-11-30.

**Expected impact.** A timely, query-aligned piece on Black Friday agent
checkout that links to the Walmart, Muse and Ask Target articles and Shift 04.

**Shipped.** Commit 8c6e38e; Supabase row inserted. Live checks passed: the
article returns 200 with the search title, H1, canonical URL and four internal
links; its JSON-LD parses (Article headline and datePublished); the share card
PNG, SVG and `/api/og` image return 200; no dashes on the page.
`/ai-commerce-2027` shows "Updated November 30, 2026", the Unverified tile, the
Shift 04 addition, the tracker row and the Signals row at "Not yet" with the new
note; the protected sentence is intact. Sitemap lists the article and the
2026-11-30 report date. IndexNow 200 for the article, `/ai-commerce-2027` and
`/blog`.

**Follow-up (2026-12-01): indexing requested.** Both pages already showed
"URL is on Google". At the user's request, Test Live URL passed for each ("URL
is available to Google", "Page can be indexed"; the article also showed one
valid Breadcrumbs item), then Request Indexing returned "Indexing requested"
for `/blog/accertify-black-friday-agentic-checkout-scale` and
`/ai-commerce-2027`.

**Follow-up.** If Accertify publishes Cyber Monday data with matching scope and
definitions, consider a dated update.

---

## Release 2.17 - Videos: NVIDIA liquid cooling and NASA JPL EELS (2026-11-29)

**What changed.** In `src/lib/videos.ts`:
- `/videos/nvidia-ai-computer-liquid-cooling-plumbing` ("Why NVIDIA's AI
  Computers Need Plumbing", 1:59, Energy and infrastructure). Search title
  "NVIDIA GB200 Liquid Cooling: Why AI Computers Need Plumbing". Now the
  homepage featured video (`FEATURED_VIDEO_SLUG`, was the Amazon inventory
  placement page). Links in body copy to the existing Schneider / Motivair
  video. Related research: the DoorDash / Instacart physical-layer article and
  "AI Won't Fix Broken Work".
- `/videos/nasa-jpl-eels-snake-robot-screws` ("Why NASA Built a Robot Out of
  Screws", 2:51, AI in practice). Search title "NASA JPL's EELS Snake Robot:
  Why It Moves on Screws". Related research: the Visa agent benchmark (stop
  rule) article and the Target Ask Target article.
- Shorts added to the top of the row: "Why UNIQLO Makes This Box Collapse"
  (linked to the UNIQLO RFID checkout page, which its YouTube description cites
  as the related story) and "Nike's Cooling Trick Is Hiding Between the
  Stitches" (linked to the Nike Aero-FIT page, its "Full story").
- Four thumbnails under `public/images/videos/` and `public/images/shorts/`.
- `/videos` now reads 50 documentaries plus 90 Shorts; the sitemap has 192 URLs.

**Why.** Four new uploads on the channel (November 27 and 28). Checks:
- NVIDIA: the DGX GB200 user guide confirms coolant through manifolds and cold
  plates on the CPUs and GPUs, air cooling for networking and storage, 18
  compute trays of 2 Grace CPUs and 4 Blackwell GPUs (72 GPUs over NVLink) and
  about 120 kW per rack. NVIDIA's October 21, 2026 DSX release confirms the
  closed loop, outdoor dry coolers compared to large radiators, and that local
  climate decides whether supplemental mechanical cooling is needed. Motivair
  deal terms match the Schneider releases already cited on the Schneider page.
- NASA JPL: the EELS page and the two May 8, 2023 JPL pages confirm the screw
  propulsion, white plastic and black metal screws, first prototype in 2019,
  the 3D map from four stereo camera pairs and lidar, 48 actuators with
  force-torque sensing, risk-aware autonomy, the Enceladus inspiration, "In
  Development" status and no NASA mission. JPL dates the Athabasca Glacier
  perception-head test only to 2022; the video's "September 2022" comes from
  the media reel shot list, which was not opened, so the page says "In 2022".
- JPL pages refused curl; they and the transcripts were read in the built-in
  browser, now the default.

**Expected impact.** Two indexable pages, including a fresh homepage feature
that connects to the existing AI cooling video.

**Shipped.** Commit 8174107. Live checks passed for both pages: 200, search
titles, canonical URLs, VideoObject upload dates and durations, no dashes; all
four images 200; homepage features the NVIDIA video; sitemap has 192 URLs with
both pages; the UNIQLO and Nike pages show their new Shorts. IndexNow 200 for
both pages, `/videos` and `/`.

**Follow-up (2026-11-29): indexing requested.** Both pages were already
indexed with their videos (Search Console showed "URL is on Google" and "1 video
indexed"). At the user's request, Test Live URL passed for each ("URL is
available to Google", "Page can be indexed", video detected, one valid
breadcrumb and one valid video item), then Request Indexing returned "URL was
added to a priority crawl queue". Done in the built-in browser.

**Follow-ups.**
- No POST_VIDEOS pairing suggested for either video.

---

## Release 2.16 - Walmart Agent Gateway article: Muse update (2026-11-28)

**What changed.** `/blog/walmart-agent-gateway-agent-profiles`, Supabase
`content` and `updated_at` only. Script: `scripts/update-walmart-agent-gateway-muse.mjs`.
- A dated update box (244-word draft, 252 words after edits) above the opening
  paragraph: on November 24, Walmart announced that shoppers could use Meta's
  Muse to find products, build a basket and check out through its Agent
  Gateway, linking Walmart's announcement at the first mention. Muse takes the
  request; Walmart finds matching products. The box says the announcement does
  not say how Muse orders or presents what Walmart returns, or whether Walmart
  has any say in the final ranking, and that Walmart disclosed no usage, order
  or sales figures.
- One body sentence dated: "At the October announcement, Walmart had not named
  any companies in the beta or disclosed usage."
- "What remains unknown" split into "Answered since October" and "Still not
  disclosed".
- Unchanged: H1, slug, meta title and description, excerpt, tags,
  `published_at` (October 22). `updated_at` is now 2026-11-28, which feeds
  `article:modified_time` and JSON-LD `dateModified`.

**Why.** Walmart's November 24 announcement put the Agent Profiles model from
the October article into a live purchasing flow with a named agent. The update
follows senior-editor review: open with the verified fact rather than a
"first agent" claim, separate sign-in from Agent Profile setup, and date the
October claim instead of calling the text preserved as published.

**Release checks.** Dry run rerun against the current article immediately
before applying: content unchanged since the reviewed preview (same SHA-256),
output identical to the preview. A rollback copy of the full row was saved
first. After applying, only `content` and `updated_at` changed. Live: update
box present with the November 28 label, source link resolves (200), canonical
unchanged, visible date still October 22, JSON-LD `datePublished` October 22
and `dateModified` November 28, no dashes. IndexNow submitted.

**AI Commerce 2027.** No change. The tracker already records the November 24
rollout (Release 2.11).

**Follow-up (2026-11-28): indexing not yet requested.** Test Live URL passed
("URL is available to Google", "Page can be indexed", one valid breadcrumb
item), but Request Indexing returned "Quota Exceeded" (daily quota). The older
version is already indexed. IndexNow was submitted.

**Follow-up (2026-11-29): indexing requested.** At the user's request, Test
Live URL passed again (9:51 AM: "URL is available to Google", "Page can be
indexed", one valid breadcrumb item), then Request Indexing returned "URL was
added to a priority crawl queue". Closes the quota follow-up.

---

## Release 2.15 - Videos: Amazon inventory placement and UPS Worldport (2026-11-27)

**What changed.** In `src/lib/videos.ts`:
- `/videos/amazon-inventory-placement-black-friday-delivery` ("Why Your Black
  Friday Order Can Arrive So Fast", 2:00, Delivery and logistics). Search title
  "How Amazon Ships Fast: Stock Placed Before You Click Buy". Now the homepage
  featured video (`FEATURED_VIDEO_SLUG`, was the Walmart pallets page). Related
  research: the Amazon Alexa anticipation article and the Albertsons planning
  article.
- `/videos/ups-worldport-holiday-package-connections` ("The Deadline Your
  Holiday Package Has to Beat", 2:09, Delivery and logistics). Search title
  "UPS Worldport and the Holiday Shipping Deadline Explained". Related research:
  the DoorDash / Instacart physical-layer article and the AI checkout interface
  article.
- Shorts added to the top of the row: "GE's $7,735,000,000 Business After the
  Engine Sale" (linked to the GE engine services page) and "This Tiny Robot
  Folds Into a Gripper" (unlinked; no matching page).
- The parcel Short ("Your Parcel Travels Inside a Much Bigger Box") now links to
  the UPS page, closing the Release 2.14 follow-up.
- Four thumbnails under `public/images/videos/` and `public/images/shorts/`.
- `/videos` now reads 48 documentaries plus 88 Shorts; the sitemap has 190 URLs.

**Why.** Four new uploads on the channel (November 25 and 26). Checks:
- Amazon: both cited Amazon pages support the forecasting signals (sales
  history, weather patterns, holiday schedules) and the placement claim; dates
  confirmed (June 11, 2025; updated June 4, 2026). The page adds Amazon's own
  forecast figures, labeled as company-attributed.
- UPS: the 2010 annual report confirms the Worldport expansion completed in
  2010, two aircraft load / unload wings, high-speed conveyor and computer
  control systems, a cost of over $1 billion and about 416,000 packages per
  hour. UPS's holiday and air freight pages refused automated reads; the
  Thanksgiving closure (November 26, Express Critical excepted) was confirmed
  from search results quoting UPS's holiday page. The narration's line that
  regular service resumed on Black Friday could not be confirmed from UPS and
  is not on the page.
- Transcripts were read in the built-in browser with the user's explicit
  approval, because Claude in Chrome was not connected.

**Expected impact.** Two indexable logistics pages timed to Black Friday and a
fresh homepage feature.

**Follow-up (2026-11-27): indexing requested.** For both pages, Test Live URL
passed ("URL is available to Google", "Page can be indexed", video detected,
one valid breadcrumb and one valid video item), then Request Indexing returned
"URL was added to a priority crawl queue". Done in the built-in browser at the
user's request, signed in by the user, because Claude in Chrome was not
connected.

**Follow-ups.**
- No POST_VIDEOS pairing suggested for either video.

---

## Release 2.14 - Video: Walmart store-ready grocery pallets (2026-11-25)

**What changed.** In `src/lib/videos.ts`:
- New companion page `/videos/walmart-store-ready-grocery-pallets` ("Why
  Walmart Cares Which Groceries Go on Top", 2:34, Delivery and logistics).
  Search title "Walmart's Automated Grocery Pallets: Why Eggs Go on Top". Seven
  sections matching the chapters, five takeaways, two sources. Related
  research: the Walmart people-led operating model article and the Kroger
  operating model article. Now the homepage featured video
  (`FEATURED_VIDEO_SLUG`, was the Disney Olaf page).
- New Short at the top of the row: "Your Parcel Travels Inside a Much Bigger
  Box" (0:38). Unlinked; it teases a long-form video not yet published.
- The Short "Walmart Plans Your Groceries Before the Truck Leaves" now links to
  the new page.
- Two thumbnails: `public/images/videos/walmart-store-ready-grocery-pallets.jpg`
  (1280x720) and `public/images/shorts/VLixKsRUKc0.jpg` (540x960).
- `/videos` now reads 46 documentaries plus 86 Shorts; the sitemap has 188 URLs.

**Why.** Two new uploads on the channel (November 24). Page facts were checked
against Walmart's July 10, 2024 grocery network post (department-built pallets,
eggs and fruit on top, more than twice the volume) and Walmart's September 4,
2025 Business Wire release (Wellford opening, 180 stores). The claim that the
system weighs item weight, dimensions and packaging type is not in either
written source; the sources note attributes it to Walmart's explainer footage
shown in the video.

**Expected impact.** Closes the Release 2.09 follow-up for `jC72R19scGI` and
gives the homepage a fresh feature.

**Follow-ups.**
- When the parcel long-form video (`AWNFwWWEdxU`, scheduled for November 25 at
  6 PM CT) publishes, build its page and add `related` to the parcel Short.
- Not done, needs approval: a POST_VIDEOS pairing on the Walmart people-led
  operating model article.

---

## Release 2.13 - Search titles for three low-CTR pages (2026-11-25)

**What changed.** Title and description only; no page text changed beyond one
source-check date.
- `/videos/walmart-wing-drone-delivery-economics`: seoTitle "Walmart Drone
  Delivery Cost: $0 for Walmart+, So Who Pays?" and a description that answers
  the cost question first. The $0 member fee was rechecked on Walmart's drone
  delivery help page on November 25 ("Walmart+ members pay zero fees on drone
  deliveries (limited time)"), and the sources note now records both check
  dates. H1 and YouTube title unchanged.
- `/videos/meta-ray-ban-display-grocery-list`: seoTitle "Meta Ray-Ban Display
  Glasses: What $799 Buys in Daily Use" and a description naming the in-lens
  screen and wristband.
- `/blog/target-ask-target-ai-shopping-assistant-purchase-rate`: Supabase
  `meta_title` only, from 79 to 52 characters ("Ask Target AI Assistant: Does It
  Increase Purchases?") so Google stops truncating it. Script:
  `scripts/set-ask-target-meta-title.mjs`.

**Why.** Search Console, October 27 to November 23 (baseline for comparison):

| Page | Impressions | Clicks | CTR | Avg position |
|---|---|---|---|---|
| Walmart drone video | 4,330 | 28 | 0.6% | 6.0 |
| Meta glasses video | 1,830 | 7 | 0.4% | 2.7 |
| Ask Target article | 70 | 0 | 0% | 5.3 |

The drone page's impressions are 96% video results for cost queries ("walmart
drone delivery cost", "how much does walmart drone delivery cost", "wing drone
delivery cost") while the old title asked a different question. The Meta page
draws mostly generic "meta glasses" queries, many about the standard Ray-Ban
Meta, so expect a small gain at most. The Target sample is too small to judge.

**Follow-up (2026-11-25): indexing requested.** For all three URLs, Test Live
URL passed ("URL is available to Google", "Page can be indexed"; video detected
on both video pages), then Request Indexing returned "URL was added to a
priority crawl queue". IndexNow was submitted for all three.

**Follow-ups.**
- Compare the same 28-day metrics on or after December 23, 2026.
- Not done, needs approval: a sourced non-member drone fee on the drone page.
  Walmart's help page does not state one; secondary sources cite $19.99.

## Release 2.12 - AEO pillar: three diagrams (2026-11-25)

**What changed.** `/aeo` gained three figures. No existing copy or facts
changed.
- **Three things decide an agent purchase** (Definition section, after "Two
  boundaries worth naming"). Static cards for shopper representation (agent
  side), authorization (shopper side) and product readiness (merchant side),
  with the merchant card marked as the part AEO covers. Evidence lines restate
  sources the page already cites (Project Swap, Walmart Agent Profiles, AWS
  budgets).
- **Where the ad stops working** (`src/components/aeo/AgentNarrowing.tsx`,
  Provocation section). Five clickable stages from Considered to Allowed, each
  with its question, what decides it and who controls it. Captioned as a
  simplified model, not any platform's ranking system, with widths not measured.
- **One listing, read two ways** (`src/components/aeo/ListingTwoReads.tsx`,
  top of "What Agents Actually Evaluate"). An illustrative listing as a person
  sees it beside the nine fields an agent reads, each marked stated, vague,
  missing, conflicting or a risk. Chips numbered to the six factor cards
  highlight the fields behind each factor.

**Why.** The page was almost entirely text. The figures show the page's three
arguments (what a merchant controls, where ads stop helping, how an agent reads
a listing) without adding claims.

**Impact.** Clicks fire the GA event `aeo_diagram`. Both views render on the
server, so crawlers see all content. Checked on a production build: no console
errors, no horizontal scroll at 375px, zero dashes.

**Dates.** `MODIFIED`, the visible "Last updated" note and
`STATIC_LAST_MODIFIED.aeo` are unchanged (no facts changed; they moved to
November 24 the day before).

## Release 2.11 - AI Commerce 2027: evidence refresh, diagrams and copy pass (2026-11-24)

**What changed.** `/ai-commerce-2027` updated in three parts.
- **Evidence.** Personal Agent Protocol 1.0 was published and frozen on
  November 14 (102 named design partners, no production implementation found),
  so the "specification not published" lines in Shift 05 and Shift 03 and the
  v0.1 signal were corrected. DoorDash's CEO said on the October 29 call that
  third-party agents produced "maybe several hundred orders in total" and called
  it "a fairly low use case" (993 million Total Orders in the quarter, per the
  8-K). The six claims that no platform publishes agent transaction volume now
  say no platform reports agent orders as a share of its total, and cite the
  DoorDash count as the one exception. Walmart let Meta's Muse shop through the
  Agent Gateway on November 24, with Agent Profiles live (spending limit,
  purchase approval, agent order history, card saved in the Walmart account);
  added to Shift 05 evidence and updated view, and to the Agent Gateway
  counterargument. Three tracker rows added (Walmart and Meta Nov 24, Sierra
  and Meta Nov 14, DoorDash Oct 29); earlier rows left as dated records. The
  protected sentence is unchanged and still holds.
- **Diagrams.** Authority ladder (definition, interactive), stack rail from
  "a mistake someone can ignore" to "an action someone has to reverse" with
  links to each shift, checkout postures (Shift 02), measurement coverage map
  (Shift 04), trust chain with "Muse at Amazon" and "Muse at Walmart" views
  (Shift 05, interactive), signal status board (0 seen, 1 partly, 11 not yet)
  and a filterable evidence tracker. Diagram data lives in
  `src/lib/ai-commerce-2027.ts`; client components in `src/components/ac27/`.
- **Copy pass.** Removed "X is not Y. It is Z." pairs, fragments and filler
  without changing facts, sources or framework lines ("Identity is not
  authorization", "Interface ownership is not transaction ownership"). Shift
  evidence paragraphs became bulleted lists; update-note lead sentences are
  bold. Shift 02 retitled "The merchant website becomes optional, not obsolete".

**Sourcing.** DoorDash quotes checked against the full call transcript
(Fortune/Quartr) and the order total against the SEC 8-K. Walmart's
announcement read directly. Personal Agent Protocol status from
personalagentprotocol.org and its repository. Not used: a secondary-only
Mastercard figure and Forter vendor-network figures.

**Dates.** `LAST_UPDATED` and `STATIC_LAST_MODIFIED.aiCommerce2027` set to
2026-11-24; `datePublished` stays 2026-09-21.

**Follow-up (2026-11-24): indexing requested.**
- Search Console showed the URL as already on Google (indexed).
- Test Live URL ran first and passed: the URL is available to Google and the page can be indexed.
- Request Indexing was then accepted into the priority crawl queue.

**Follow-ups.** Watch for the first production Personal Agent Protocol
implementation and any platform reporting agent orders as a share.

---

## Release 2.10 - Etsy AI terms article: ownership is not permission (2026-11-24)

**What changed.** New E-commerce Strategy article,
`/blog/etsy-ai-terms-seller-content-training`, "Etsy's New AI Terms Show Why
Ownership Is Not Enough" (search title "Etsy AI Terms: Why Seller Ownership Is
Not Enough"; 1,135 words all-in). It separates Etsy's long-standing content
license from the AI clause newly explicit in the December 16 terms, credits the
November 23 revision as a meaningful clarification, and distinguishes what the
terms say (model design, Etsy's purpose with vendors) from what they do not
disclose (model outputs, vendor contracts, seller controls). A six-question
permission model is applied to one listing photo. Adds the content file, insert
script, OG SVG and PNG. AI Commerce 2027: no change.

**Sourcing.** Primary: the December 16 Terms of Use, the version in effect
through December 15, the October wording via Wayback captures, the dated US
English Privacy Policy PDF, the US Regional Privacy Policy, Etsy's November 23
forum posts and the October 22 Seller Handbook article. Secondary (reaction
only): Inc. and The New York Times. No general opt-out from training on seller
content was found in the policies reviewed; personal data objection rights are
kept separate from content permissions. Eight inline source links sit on
existing phrases.

**Editorial gates.** Research PASS, Editorial PASS, SEO/GEO PASS, Corpus
advancement PASS, Final WRITE. Two senior-editor rounds, then PUBLISH. The
article does not say Etsy owns or took copyright in seller work, sells seller
data, will copy seller products, lets vendors use content for any purpose, or
bans seller use of AI; it reaches no legal conclusion and treats departures as
examples only. Zero em or en dashes, one closing question, four internal links,
no Key findings box.

**Follow-up (2026-11-24): indexing requested.**
- Search Console showed the URL as unknown to Google, as expected for a new page.
- Test Live URL ran first and passed: the page can be indexed and has 1 valid Breadcrumbs item.
- Request Indexing was then accepted into the priority crawl queue.

**Follow-ups.** None required. Revisit if Etsy publishes vendor terms, a
training opt-out or a further revision before December 16.

---

## Release 2.09 - Videos: Disney Olaf robot and Schneider Electric liquid cooling (2026-11-24)

**What changed.** Two new companion pages and two new Shorts in
`src/lib/videos.ts`:
- `/videos/disney-olaf-robot-walking` ("Disney Built Olaf. Then Physics Got
  Involved.", 2:24, AI in practice). Now the homepage featured video
  (`FEATURED_VIDEO_SLUG`). Related research: the AWS Marketplace governed
  procurement article and the Ask Target article.
- `/videos/schneider-motivair-ai-liquid-cooling` ("The $850 Million Bet Behind
  AI Cooling", 3:19, Energy and infrastructure). Related research: the
  DoorDash / Instacart physical-layer article and the BCG GEO revenue article.
- Shorts added to the top of the row: "Why Disney Taught a Robot to Walk Like
  Olaf" (linked to the Olaf page) and "Walmart Plans Your Groceries Before the
  Truck Leaves" (unlinked until its long-form video publishes).
- Four thumbnails under `public/images/videos/` and `public/images/shorts/`.
- `/videos` now reads 45 documentaries plus 85 Shorts; the sitemap has 186 URLs.

**Why.** Four new uploads on the channel. Every page fact was checked against
the primary sources the videos cite (Disney Research paper and film, Disney's
announcements, both Schneider press releases, White Paper 220, NVIDIA, DOE
FEMP). Two places follow the sources rather than the narration: the Olaf page
describes a risk of motor overheating, as the paper does, not overheated
motors; the cooling page omits factory locations, which the cited sources do
not name, and its source note says so.

**Expected impact.** Two indexable companion pages in topics the site covers
lightly, and a fresh homepage feature.

**Follow-ups.**
- When the Walmart long-form video (`jC72R19scGI`) publishes, build its page
  and add `related` to the Walmart Short.
- No POST_VIDEOS pairing suggested for either video.

---

## Release 2.08 - /aeo copy revision: evidence standard aligned with /ai-commerce-2027 (2026-11-24)

**What changed.** The 13 edits in
[Content/pages/aeo-copy-revision-2026-11.md](../Content/pages/aeo-copy-revision-2026-11.md),
applied as drafted:
- Adoption claims ("Yes, and at scale", "the forecast risk has collapsed")
  now say the infrastructure is live and agent purchase volume is not yet
  measured, matching the protected sentence on `/ai-commerce-2027`.
- The Sparky 35% AOV figure is worded as Walmart's comparison of Sparky users
  with other shoppers, not as something Sparky caused.
- "Agents ignore ads" is replaced with the site's own evidence that ads are
  moving into assistants (Criteo, ChatGPT). The unsourced "20 to 40% of
  revenue" figure and the unsourced review-parsing claim are removed.
- Signal Observatory brought to November 2026: Walmart Agent Profiles, Google
  Universal Cart, OpenAI Businesses in ChatGPT, Meta Muse, Ask Target and AWS
  Marketplace added; the OpenClaw wording, the May Hatch card and the unsourced
  Apple card removed. Every card but Perplexity links a TRH article.
- The boundary box adds authorization (Walmart Agent Profiles, AWS) as a second
  boundary beside product readiness and shopper representation.
- The overlapping "How the Shift Unfolds" timeline is removed; its
  default-reorder point moves into "Already Doing GEO?". The Arc's 2026/27
  milestone (`AEOTimeline.tsx`) is rewritten.
- FAQ: two consulting-era questions reframed for readers, one duplicate
  removed, OpenClaw and an unsourced outside-agent claim dropped.
- Key takeaways #2, #3 and #5 revised. Continue exploring now links
  `/ai-commerce-2027` and the adoption-definition article in place of two
  GEO-leaning links `/geo` already carries.
- Dates moved together: `MODIFIED`, "Last updated: November 2026" and the
  sitemap `lastmod` are 2026-11-24.

**Why.** `/aeo` still carried May 2026 framing and claims that later TRH
articles and `/ai-commerce-2027` contradict. Two flagships disagreeing on the
state of adoption undermines both.

**Verified.** Type check, lint and production build passed. On a local
production server: all H2s, nine Signal cards, nine FAQ entries (FAQPage
JSON-LD matches), six Continue links, "Last updated: November 2026", the new
timeline milestone, and no horizontal scroll at 375px. Zero em or en dashes.

**Follow-ups.** Open editorial questions are in the backlog ("`/aeo` open
editorial questions"). IndexNow returned 200 for `/aeo`. Search Console
Request Indexing submitted 2026-11-24 on instruction: the URL was already
indexed (last crawl Nov 23, 2026, 10:19 AM, Googlebot smartphone, before
Releases 2.07 and 2.08), the live test passed, and the URL was added to the
priority crawl queue.

---

## Release 2.07 - /aeo flagship: social card, Article schema, consistent dates (2026-11-24)

**What changed.** Technical fixes only. No page copy changed.
- New 1200x630 social card, `public/images/aeo/aeo.svg` with its PNG
  (`aeo.png`), in the house colors. The pull quote is the page's own line,
  "GEO is about being mentioned. AEO is about being selected." The live page
  previously had no `og:image` or `twitter:image` at all, although its
  Twitter card type was `summary_large_image`.
- Structured data moved from `WebPage` to `Article`, with `headline`, `image`
  and timestamped `datePublished`/`dateModified`, matching `/geo`. Open Graph
  type is now `article`, with published and modified times.
- Dates reconciled. The sitemap said 2026-03-19, the schema said 2026-10-03,
  and the page showed "October 2026". The sitemap now uses 2026-10-03, the
  date of the last material content change. `dateModified` was not moved to
  today because no content changed (date discipline in the Operating System).
- Meta description cut from about 300 characters to 155. It no longer says
  Alexa for Shopping "goes live".

**Why.** `/aeo` was the only flagship without a social image and the last one
on `WebPage` schema (backlog: "Standardize the flagship pages").

**Verified.** Type check, lint and production build passed. The built HTML
carries `og:image`, `twitter:image`, `og:type` article, and an `Article`
JSON-LD block with `image` and both dates.

**Follow-ups.** Copy corrections for `/aeo` are drafted and awaiting
senior-editor review (see backlog, "Revise `/aeo` copy").

---

## Release 2.06 - AWS Marketplace agentic payments article: governed procurement (2026-11-23)

**What changed.** New E-commerce Strategy article,
`/blog/aws-marketplace-agentcore-agentic-payments-x402`, "AWS Treats Agentic
Commerce as Governed Procurement" (search title "AWS Lets AI Agents Buy Through
Marketplace With AgentCore"; 1,199 body words). It argues that AWS's November 19
launch makes purchasing a configurable permission: a person approves the
boundary (account, session budget, eligible catalog) rather than each purchase,
and the agent chooses a paid input inside it. Compared with the Visa, BILL and
Billtrust pilot, where a person approves a specific invoice. Adds the content
file, insert script, OG SVG and PNG. AI Commerce 2027 gets one Governance
tracker row (November 19, AWS) and no change to Shift 09 text;
`LAST_UPDATED` and the sitemap date move to 2026-11-23 together.

**Sourcing.** Primary sources:
- AWS What's New and the AWS ML Blog walkthrough (both Nov 19).
- The AWS Marketplace launch post (Nov 19).
- The Buyer Guide pages on AI agent products, the AgentCore payments service-linked role and paying for products.
- The AgentCore Developer Guide pages on Process a payment, concepts, IAM roles, security best practices, sessions, framework integrations, the Gateway Marketplace connector, the Region table and the release notes.
- The Seller Guide page on Agentic Commerce.
- The AgentCore payments GA post (Aug 18).
- The x402 Foundation launch (Jul 14), for the protocol's origin only.

Secondary coverage (Constellation Research, dev.to) was used only to surface questions. A dev.to claim of a 24-hour refund escrow is not supported by AWS documentation and is excluded. Eight inline source links sit on existing phrases.

**Editorial gates.** Research PASS, Editorial PASS, SEO/GEO PASS, Corpus advancement PASS (narrowed: Walmart's Agent Profiles already covers consumer spending limits), Final WRITE.

Senior-editor round (EDIT, THEN PUBLISH):
- The H1 changed from "Turns" to "Treats".
- The thesis is qualified to a configurable permission.
- The session cap is described as optional in the API, recommended by AWS, and enforced outside the model when configured.
- The unsupported "nobody approved that seller" inference is replaced.
- One scaling condition now reads "the organization can impose a defined spending ceiling".
- AI Commerce 2027 gets a tracker row only.

The article does not say:
- that agents can buy every Marketplace product, or that the capability is global;
- that x402 requires crypto or that AWS invented it;
- that there is no human authorization, or that every purchase is approved;
- that contracts or procurement disappear, or that sellers are paid instantly;
- that the launch shows ROI, or that the $10,000 ceiling is a normal budget.

Zero em or en dashes, one closing question, three internal links, no Key findings box.

**Verified.** Gate passes (tsc, lint, production build). Supabase id `ee5a5896-4f44-4c19-8ae6-5d50da081414`, commit 3e95858. Live checks after deploy:
- Article returns 200, with the split title, meta description, canonical, Article and BreadcrumbList JSON-LD, and one H1.
- The senior-editor wording is present.
- Zero dashes in the rendered page.
- The three internal links and the eight source links resolve.
- The OG image returns 200 as an SVG and as a PNG at `/api/og/[slug]`.
- AI Commerce 2027 shows the AWS tracker row, "Updated November 23, 2026" and `dateModified` 2026-11-23, with `datePublished` unchanged.
- The sitemap lists the article and shows ai-commerce-2027 lastmod 2026-11-23.
- IndexNow returned 200 for the article and /ai-commerce-2027.

**Follow-up (2026-11-23): comparison table.** With Robert's approval, a three-row table was added at the end of "What changes compared with Visa and BILL". It compares what a person approves, what the agent decides and what limits the agent across the Visa, BILL and Billtrust pilot, AWS agentic payments and AWS agent-mode checkout. It uses only facts already in the article. It went in through `scripts/update-aws-agentcore-add-approval-table.mjs`, which has a copy guard: the prose stays byte-identical once the table is removed. No chart, because the article's figures do not share a unit. No screenshots, because AWS's interface and diagrams are AWS's own material. The content file and insert script are synced.

**Follow-up (2026-11-23): indexing requested.**
- Search Console showed the article already indexed. Its last crawl was Nov 23 at 8:31 AM, after the table went live (its sync commit is timestamped 8:19 AM), so the crawl most likely already included the table.
- The live test passed: the page can be indexed and has 1 valid Breadcrumbs item.
- Request Indexing was accepted into the priority crawl queue.

**Impact.** The agent-payments thread (NPCI, Know Your Agent, Ant, Visa and BILL, Walmart Agent Profiles) gains its first documented mid-task purchasing loop. The agent chooses the input, while a budget it cannot raise in AWS's recommended pattern, a signed fixed price and the existing bill bound the choice.

**Follow-ups.**
- Request indexing for the new URL.
- Open questions, if AWS documents them:
  - how the approved-seller policy binds the paid call;
  - whether an AWS Billing session can run without a cap;
  - whether a service-level per-transaction cap exists.

---

## Release 2.05 - /geo flagship revision: sourced figures, current RecoScope data, flagship structure (2026-11-22)

**What changed.** A full editorial revision of `/geo`, drafted for review and
approved by Robert:

- **Naming.** Amazon Alexa for Shopping is the primary name throughout, per the
  style guide; "Rufus" appears only as history.
- **Figures re-sourced to primary documents.** Amazon's Q3 2026 release (more
  than 400 million Alexa for Shopping customers in the last 12 months,
  interactions up 570%), Walmart's Q3 FY27 release (U.S. Sparky usage up 129%
  year over year) and its technology page (announced ChatGPT and Gemini
  integrations), the April 24, 2026 Universal Commerce Protocol Tech Council
  release, and Google's May 20, 2025 AI Mode shopping post (Shopping Graph,
  50 billion listings). Walmart's 35% order-value figure is now described as a
  user vs non-user comparison, not a measured effect.
- **Removed unsourced or outdated claims.** Rufus at 13% of Amazon searches,
  ChatGPT at about 21% of Walmart referral traffic, OpenAI Operator and
  Perplexity Comet, the 1 to 3 week (Sparky) and 3 to 6 week (Rufus) timings,
  Sparky weighting attributes more than Rufus, and RecoScope Rufus/Sparky
  trackers that no longer exist.
- **RecoScope section rebuilt.** RecoScope now publishes dated monthly
  snapshots (12 answers: 3 prompts x ChatGPT, Claude, Gemini, Perplexity) that
  count mentions separately from first place. The retired "top 5 placements"
  numbers were replaced with an eight-category table from the November 17 to
  22, 2026 snapshots. Lead finding, now the hero callout: Brooks appeared in all
  12 running-shoe answers while all four assistants ranked ASICS first.
- **Consulting-era copy removed.** The "$500K to $5M" brand-owner framing, the
  "Can I do GEO myself?" FAQ, the "Which brands need GEO right now?" urgency
  section and the RecoScope sales line. A new section, "What the evidence
  shows, and what it does not", links the BCG, Search Console and
  Lightspeed/Vaer analyses and states that the causal payoff of listing changes
  is not yet proven, consistent with `/ai-commerce-2027`.
- **Flagship standard.** In Short primer; "Continue exploring AI Commerce" with
  11 real internal links (was 4 under "Related reading"); FAQ reworked to 10
  questions; `og:type` article; `dateModified`, visible "Last updated" and the
  sitemap date all 2026-11-22.

**Why.** The page was last updated in July, carried figures with no source,
used a retired product name against the style guide, described a RecoScope
metric that no longer exists, and read as a seller pitch rather than research.

**Verification.** Local: one H1, 11 H2s, Article/FAQPage/BreadcrumbList/HowTo
JSON-LD parse, zero dashes, no console errors, no horizontal scroll at 375px,
all internal links 200, external sources open (Amazon IR and Newsfile block
scripts but open in a browser). Gate clean. Live after deploy (`7e44ab6`): new
content, `dateModified` 2026-11-22, sitemap lastmod 2026-11-22, all internal
links 200. IndexNow: `/geo` submitted (200).

**Follow-ups.** Refresh the RecoScope table monthly (backlog). `/aeo` still
uses `WebPage` schema. Search Console on 2026-11-22: `/geo` was already indexed
(last crawl November 18, before the revision); the live test passed (page can
be indexed, 1 valid Breadcrumbs item) and Request Indexing was accepted into
the priority crawl queue.

---

## Release 2.04 - Instacart Caper Cart and Las Vegas F1 bridge documentary pages and a Chipotle Short (2026-11-22)

**What changed.** Two new documentaries get companion pages, bringing `/videos`
to 43 documentaries:

- `/videos/instacart-caper-cart-wind-down` ("Why Instacart Is Winding Down Its
  AI Shopping Cart", `oXWKqcF8xaM`, 2:24, Retail strategy). Now the homepage
  Featured Video. Related research: the DoorDash/Instacart physical layer
  article and the Carrot Ads retail media infrastructure article.
- `/videos/las-vegas-f1-temporary-bridge` ("Why Las Vegas Builds This F1
  Bridge, Then Takes It Apart", `lqJ2q4J5GNo`, 5:35, Energy and
  infrastructure). Related research links on shared reasoning (BCG GEO revenue
  number, retailers and AI shopping traffic), as with the TOMRA and Three Mile
  Island pages, since no article covers event infrastructure.

New Short at the top of `SHORTS`: "This Chipotle Drive-Thru Won't Take Your
Order" (`WroPbI1ohsw`, 0:42), related to `chipotle-chipotlane-pickup-lane`,
which its description links as the full story. `/videos` now lists 83 Shorts.

**Sources verified.** Instacart: the Form 8-K (charges of about $55 million to
$80 million, mostly Q4 2026, split into contract, asset and employee costs;
$30 million to $50 million future cash; substantial completion by end of Q2
2027), the October 26 company update (retailer adoption did not scale quickly
enough), the June 4 Weis launch (on-cart advertising) and the October 29 Rule
425 FAQ (wind-down "a completely separate business decision" from the DoorDash
deal). The video's reference to Caper's rollout guide is not among the cited
sources, so the page describes store setup in general terms. Las Vegas: Acrow
case study (605-foot two-lane modular bridge at Koval and Flamingo for the 2024
event, HL-93 loading for emergency vehicles, staging yard and crane lifts),
Clark County April 2024 study (permanent four-lane bridge evaluated as an
alternative), Liberty Media 2025 Form 10-K (Las Vegas the only directly
promoted F1 event in 2023 to 2025), FIA Timetable V3 (track opens to local
traffic after sessions) and the 2026 build and dismantle site.

**Verification.** Local: one H1 each, correct titles and canonicals, thumbnail
OG images, VideoObject and BreadcrumbList, no dashes, no broken images or
console errors, no horizontal scroll at 375px; sitemap 183 URLs. Gate clean.
Live after deploy (commit `fdbf483`): both pages return 200 with the same
checks passing; the three new images return 200; `/videos` reads "43
documentaries ... plus 83 one-minute Shorts" with the Chipotle Short; the
homepage features the Instacart page; the Chipotle page shows the new Short;
the sitemap lists 183 URLs. IndexNow: both new pages, the Chipotle page,
`/videos` and the homepage submitted; IndexNow returned 200, confirming the key
from Release 2.03 is now validated.

**Follow-ups.** The `POST_VIDEOS` pairing for the Instacart page shipped on
2026-11-22 (`dc8eaa1`) at Robert's request: it is the second video on "DoorDash
Is Buying Instacart to Win the Physical Layer of AI Commerce", after the
acquisition documentary, so the byline link is unchanged and the Caper Cart
video joins the end-of-article "Related documentaries" cards. Gate clean; live
article links both video pages (both 200); article submitted to IndexNow (200).
Test Live URL and Request Indexing ran on 2026-11-22 for both pages: neither
was on Google yet (URL unknown to Google); both live tests passed (page can be
indexed, video detected, 1 valid Breadcrumbs item, 1 valid Videos item) and
both requests were accepted into the priority crawl queue.

---

## Release 2.03 - IndexNow for Bing and AI search (2026-11-22)

**What changed.** IndexNow support. A key file,
`public/d3a82084dd4d4675ec56f88d69479330.txt`, is served at the site root, and
`scripts/indexnow.mjs` submits URLs to `api.indexnow.org` (paths or full URLs,
or `--sitemap` for every sitemap URL; `--dry-run` prints the payload). The
script accepts only theroberthu.com URLs and confirms the live key file matches
before it sends anything. The release workflow in the Operating System now
includes running it after each deploy.

**Why.** A GA4 check (Oct 24 to Nov 20) found 45 AI Assistant sessions: 25 from
ChatGPT, landing almost entirely on `/videos/` pages, and 20 from Gemini,
landing mostly on blog posts. ChatGPT search and Copilot draw on Bing's index,
and the site had no Bing Webmaster Tools setup. Robert verified the site in
Bing Webmaster Tools on 2026-11-22; IndexNow tells Bing about new pages the
moment they ship instead of waiting for a crawl. robots.txt already allows all
AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot,
Claude-SearchBot, Google-Extended all return 200).

**Impact.** Faster discovery of new pages in Bing, and through it ChatGPT search
and Copilot. No change for Google, which does not use IndexNow.

**Verification.** Gate clean (tsc, lint, build). Live after deploy (commit
`d1146f6`): the key file returns 200 as text/plain with the matching key. First
submission on 2026-11-22: `--sitemap`, 181 URLs, IndexNow returned 202
(accepted, key validation pending, the normal response for a new key).

**Follow-ups.** Run the script after every release with the new or updated
URLs. Check Bing Webmaster Tools for the IndexNow submissions and the sitemap
status in a few days.

---

## Release 2.02 - GE Aerospace engine services and Target sortation documentary pages and two new Shorts (2026-11-21)

**What changed.** Two new documentaries from the daily series get companion
pages, bringing `/videos` to 41 documentaries:

- `/videos/ge-aerospace-engine-services-after-sale`, "Why GE’s Bigger
  Business Starts After the Engine Sale" (https://youtu.be/zLecQgr6DwQ,
  uploaded 2026-11-20T16:00:07-08:00, PT2M23S), Aviation and travel.
- `/videos/target-sortation-center-extra-stop`, "Why Target Gives Your
  Package an Extra Stop" (https://youtu.be/fSKmzUjnfLs, uploaded
  2026-11-19T16:00:21-08:00, PT1M29S), Delivery and logistics.

Each page is written against the narration from the uploaded captions, with
takeaways, chapters, the description's sources and two current-standard
related research links. The GE chapters come from the description; the Target
description has none, so its chapters are set from caption timings. The
homepage Featured Video now points at the GE page, the newest upload. Two
Shorts join the top of `SHORTS` (82 in total): "Xbox Put a Working Console
Inside This Fake Alligator" (`M9lUn02J0-c`, no related page) and "Why Your
Target Package Takes an Extra Stop" (`fjbUpdIUO8g`, related to the new Target
page). No `POST_VIDEOS` pairings were added.

**Sourcing and boundaries.** GE: the $7,735 million services and $2,607
million equipment revenue for Commercial Engines & Services are from GE
Aerospace's 10-Q for the quarter ended September 30, 2026 (signed October 20,
2026); payment "per engine flight hour or cycle" is from GE's TrueChoice
Flight Hour page; the Hawaiian Airlines agreement is dated October 1, 2018,
separates covered from supplemental work, provides for rate adjustments and
redacts the rate; the combustor repair archive is dated August 31, 2016. The
page states that services revenue is not profit or flight hour fees alone and
that the 2018 contract is not presented as current. Target: the sort, batch
and route process, the 30 to 40 stores per market and the cost and speed claim
are from Target's sortation fact sheet (updated August 23, 2024), attributed
to Target and not presented as an independent timing test; the press reel
carries a June 11, 2024 creation timestamp.

**Verified.** Gate passes (tsc, lint, production build). On the dev server
both pages return 200 with one H1, the correct title, a self-canonical,
VideoObject and breadcrumb data, 157-character meta descriptions and no
dashes; all related links and the four new images return 200; `/videos` reads
"41 documentaries ... plus 82 one-minute Shorts"; the homepage features the GE
page; the Target page shows its Short; the sitemap lists both pages (181
URLs); no broken images, console errors or horizontal scroll at 375px. Live
after deploy (commit `dad16a4`): both pages return 200 with one H1, the
correct title, a self-canonical, the thumbnail OG image, VideoObject and
breadcrumb data, and no dashes; the four new images return 200; `/videos`
reads "41 documentaries ... plus 82 one-minute Shorts" with both new Shorts;
the homepage features the GE page; the Target page shows its Short; the
sitemap lists both pages (181 URLs).

**Impact.** Two new uploads get permanent, searchable pages, and the Target
Short now leads to its full story.

**Follow-ups.** Test Live URL and Request Indexing ran on 2026-11-21 for both
pages: neither was on Google yet (URL unknown to Google); both live tests
passed (page can be indexed, video detected, 1 valid Breadcrumbs item, 1 valid
Videos item) and both requests were accepted into the priority crawl queue.
Possible `POST_VIDEOS` pairing, not added: the Target page
with "DoorDash Is Buying Instacart to Win the Physical Layer of AI Commerce".
Carried over: white text on the gold "Watch on YouTube" button (about 2.3:1),
`FeaturedVideo.tsx` link contrast, the UNIQLO pairing suggestion from Release
1.98.

---

## Release 2.01 - Premium treatment for the homepage "Why This Site Exists" band (2026-11-20)

**What changed.** The closing homepage section, "Why This Site Exists", now
uses a deep navy diagonal gradient (`#1a3a4a` to `#10212a`), a faint inline
SVG fractal-noise grain at 7% opacity, gold hairline borders top and bottom,
short gold rules above and below the statement, and the statement itself
centered in Georgia italic (the serif used on the blog share cards) at
`text-xl md:text-[1.6rem]` in `text-gray-100`. Copy unchanged. Only
`src/app/page.tsx` changed; every other homepage section is untouched.

**Why.** Robert asked for a classier feel and proposed a blue leather
background on several sections. Six variants were mocked locally on a
throwaway route and compared as screenshots: the supplied leather as is, the
leather darkened 55%, leather behind the glass research cards, and grain-based
alternatives. Leather as supplied made the gray text hard to read and turned
the glass cards into a smudge; darkened, it read as generic texture. The
chosen option gets the premium feel from type and gold on one band rather than
a photographic texture on several, adds no image request, and keeps contrast
high. The mockup route and its copy of the leather image were deleted before
commit.

**Verified.** Local at 1280px and 375px: Georgia italic renders, gradient
applies, no horizontal scroll on mobile. Gate: tsc, lint, production build
clean. Live (fd3c3a9): homepage returns 200 with one H1, and a headless 1280px
capture shows the band as approved.

**Impact.** Visual only. No change to copy, links, metadata or structured data.

---

## Release 2.00 - Newsletter card moved to article end, banner removed, recirculation click tracking (2026-11-20)

**What changed.** On blog posts:
- The inline "Follow the research" newsletter card no longer sits after the
  second H2. It now renders once after the article body (and after any
  related-documentary card), just before Related Research
  (`src/components/NewsletterEndCard.tsx`). `injectInlineCTA` is removed.
- The bottom `CTABanner` ("Follow the research") is removed from posts, so the
  end card is the one closing newsletter ask. `CTABanner` itself is unchanged.
- New GA4 events through the existing gtag (`trackEvent`), no new vendor, no
  personal data:
  - `related_post_click` (`post_slug`, `target_slug`, `position` 1 to 3,
    `location: related_research`) on both the mobile list and the desktop
    cards. Desktop `BlogCard`s are wrapped in a new capture-phase
    `TrackClicks` component.
  - `newsletter_click` (`post_slug`, `location`: `blog_post_end`,
    `blog_sidebar`, `floating_pill`).

**Why.** GA (last 28 days, Singapore and China excluded) shows readers from
Google spend about 25 to 45 seconds on an article and most leave after one
page. The mid-article card opened LinkedIn in a new tab halfway through, which
pulls the reader off the page and stops GA engagement time. Only
`related_video_click` was tracked, so there was no way to tell whether Related
Research or any newsletter placement gets clicks. Alongside this, a saved GA
comparison "Excl. Singapore and China (bot traffic)" was created: Singapore
(625 Direct sessions, 0.5% engaged, 0s) and China (77, 0s) were automated
traffic pulling the site-wide average down.

**Verified.** Local: one card per post, outside the article prose, on a plain
post, a post with a chart and a post with a video pairing; Related Research
follows directly with no banner. With gtag stubbed, every placement fired the
expected event and params. Gate: tsc, lint, production build clean. Live
(eac59f9): three posts (a plain post, one with a chart, one with a video
pairing) return 200 with one H1, exactly one newsletter card placed after the
last article section and before Related Research, and no bottom banner.

**Impact.** Expect a small rise in average engagement time and views per
session from search readers, and the first data on which next-read and which
newsletter placement works.

**Follow-ups.** Done 2026-11-20: `post_slug`, `target_slug`, `position` and
`location` registered as event-scoped GA4 custom dimensions (Post slug, Target
slug, Position, Click location); they report from that date forward.
Done 2026-11-22: `video_slug`, `short_id` and `chapter` registered the same way
(Video slug, Short ID, Chapter), after a GA4 check showed ChatGPT referrals
land almost entirely on `/videos/` pages; video pages link out to YouTube
rather than embed, so `watch_on_youtube_click` by Video slug is the measure of
whether those visitors watch. After three to four
weeks, compare `related_post_click` by position and `newsletter_click` by
location, and engagement time for Organic Search before and after this
release. Other automated Direct traffic remains outside the comparison (for
example 82 Direct sessions at 0s landing on
`/blog/doordash-ai-shopping-messy-middle-discovery` and 55 on `/blog`).

---

## Release 1.99 - Ask Target article and the measurement ladder for AI shopping assistants (2026-11-20)

**What changed.** New E-commerce Strategy article,
`/blog/target-ask-target-ai-shopping-assistant-purchase-rate`, "Target Says
Ask Target Shoppers Move to Purchase at Twice the Rate. That Is Not Yet
Incrementality" (search title "Ask Target: Does Target's AI Shopping Assistant
Increase Purchases?"; 1,142 body words, 1,178 with subheads). It argues that
Target's November 18 disclosure moves the evidence for a retailer-owned
assistant from traffic to in-funnel behavior, but not to incrementality or
economics, and sets out a five-rung measurement ladder (traffic, engagement,
assisted purchase rate, incrementality, economics) and a holdout design. Adds
the content file, insert script, OG SVG and PNG. AI Commerce 2027 gets one
Measurement tracker row (November 18, Target); `LAST_UPDATED` and the sitemap
date move to 2026-11-20 together.

**Sourcing.** Primary sources: Target's LSEG transcript of the Q3 2026 call,
hosted on Target's investor relations site (the CEO's "move to purchase at
about twice the rate" sentence, compared with "elsewhere", is on page 15; the
"volumes aren't high yet" remark on page 14), the Q3 2026 earnings release
(SEC 8-K Exhibit 99, which does not mention Ask Target), Target's October 21
holiday release (beta on Target.com and the Target app), Target's
conversational AI fact sheet (updated June 18, 2026) and Amazon's Q3 2025
earnings release and call for the Rufus comparison. Retail Dive, CIO Dive and
Retail TouchPoints were secondary confirmation only. Five inline links point
to the primary pages on existing phrases; the approved text is unchanged.

**Editorial gates.** Research PASS, Editorial PASS, SEO/GEO PASS, Corpus
advancement PASS, Final WRITE. Senior-editor round: the specific H1 that keeps
Target's wording, the Business Insider basket-size line removed and folded
into the disclosure sentence, the traffic row reworded so "volumes" is not
defined for Target, the Amazon sentence without the rebrand clause, and a
softer sentence on Target's ability to run an experiment. One consistency edit
followed: the volumes remark is attributed to agentic commerce generally, not
to the named partners. The article does not say Ask Target doubled
conversion, caused the difference, generated incremental revenue, can buy on
a shopper's behalf, or is available to every customer. Zero em or en dashes,
one closing question, four internal links, no Key findings box.

**Verified.** Gate passes (tsc, lint, production build). Inserted into
Supabase (published 2026-11-20). Live after deploy (commit `6f70af4`): the
article returns 200 with one H1 (the editorial title), the search title in
`<title>` and `og:title`, a self-canonical, the 156-character description,
Article JSON-LD with the editorial headline and BreadcrumbList, the measurement
table, all five editor and merge edits in the rendered text, and no dashes.
The OG SVG, PNG and `/api/og` image return 200, and `og:image` and
`twitter:image` point at `/api/og`. The four internal links and five primary
source links are present, and the internal targets return 200. `/blog` and the
homepage list the article; the sitemap lists it (179 URLs) with the AI
Commerce 2027 lastmod at 2026-11-20; the AI Commerce 2027 tracker shows the
Target row linking to the article. Test Live URL and Request Indexing ran on
2026-11-20: the Google index view read "URL is unknown to Google" (expected
for a new page), the live test passed ("URL is available to Google", page can
be indexed, one valid breadcrumb item) and the request was accepted into the
priority crawl queue.

**Impact.** The measurement thread (NIQ and Similarweb, BCG, the AI Commerce
2027 measurement split) extends from outside platforms to an assistant the
retailer owns, where conversation, cart and order sit in one system.

**Follow-ups.** Legacy triage candidates,
not changed: "Macy's AI Users Spend 4.75x More" and "Rufus Is Driving $10B"
present user comparisons at face value. Watch for Target defining "move to
purchase", Ask Target leaving beta, or any holdout result.

---

## Release 1.98 - GTA Online, Meta Ray-Ban Display and UNIQLO RFID documentary pages and a new Short (2026-11-19)

**What changed.** Three new documentaries from the daily series get companion
pages, bringing `/videos` to 39 documentaries:

- `/videos/gta-online-business-model-gta-6`, "What GTA 5 Reveals About GTA 6's
  Business" (https://youtu.be/9DtidHsFhQw, uploaded 2026-11-18T16:14:41-08:00,
  PT3M9S), in a new topic, Games and entertainment.
- `/videos/meta-ray-ban-display-grocery-list`, "$799 to Remember Milk? The Real
  Test for Meta's AI Glasses" (https://youtu.be/ImyyJ3R0nZQ, uploaded
  2026-11-18T16:00:38-08:00, PT1M23S), AI in practice.
- `/videos/uniqlo-rfid-checkout`, "Why UNIQLO Doesn't Make You Scan Every
  Shirt" (https://youtu.be/CfjYocKKIlc, uploaded 2026-11-17T16:00:29-08:00,
  PT1M42S), Retail strategy.

Each page is written against the narration from the uploaded captions, with
takeaways, chapters, the description's sources and two current-standard
related research links. The UNIQLO chapters come from the description; the GTA
and Meta descriptions have none, so their chapters are set from caption
timings. The homepage Featured Video now points at the GTA page, the newest
upload. One Short from November 18, "GTA 6's Free Rent Comes With a Catch"
(`lfrtq6TGSus`), joins the top of `SHORTS` (80 in total) with no related page,
since it covers a character's backstory rather than the business. The UNIQLO
RFID Short (`DjszChlH95Y`) now relates to the new UNIQLO page, closing the
Release 1.96 follow-up. No `POST_VIDEOS` pairings were added.

**Sourcing and boundaries.** GTA: Shark Card, GTA+, Money Fronts (June 17,
2025), Vinewood Car Club (June 9, 2023) and Experience GTA Online (October 29,
2025) figures and features are from Rockstar pages; the GTA V unit figure
(over 230 million) and the November 19, 2026 GTA VI release date are from
Take-Two's 10-Q for the quarter ended September 30, 2026; the trailer is
Rockstar's May 2025 GTA VI Trailer 2. The page presents GTA VI's business model
as an open question and claims nothing unannounced. Meta: the $799 price
covers the glasses with the Meta Neural Band, per Meta's September 17, 2025
announcement (updated September 30); the grocery list app is from the
DisplayList press kit. The page does not claim AI chooses or buys the
groceries. UNIQLO: the RFID rollout is from Fast Retailing's October 11, 2018
presentation and the self-checkout demonstration from UNIQLO Indonesia's March
2024 video. Impinj's RFID page returned 403 to a direct fetch, so it is listed
as cited in the video without a checked date.

**Verified.** Gate passes (tsc, lint, production build). On the dev server
each page returns 200 with one H1, the correct title, a self-canonical,
VideoObject and breadcrumb data, meta descriptions of 156 to 159 characters
and no dashes; all related links and images return 200; the sitemap lists all
three; `/videos` shows 39 documentaries, 80 Shorts and the new topic; the
UNIQLO page shows its Short; no broken images, console errors or horizontal
scroll at 375px. Live after deploy (commit `0b04772`): all three pages return
200 with one H1, the correct title, a self-canonical, the thumbnail OG image,
VideoObject and breadcrumb data, and no dashes; the four new images return
200; `/videos` reads "39 documentaries ... plus 80 one-minute Shorts", lists
Games and entertainment and the new Short; the homepage features the GTA page;
the UNIQLO page shows its Short; the sitemap lists all three (178 URLs).

**Impact.** Three new uploads get permanent, searchable pages, the homepage
features the newest documentary on GTA VI's release day, and the UNIQLO Short
now leads to its full story.

**Follow-ups.** Possible `POST_VIDEOS` pairing, not added: the UNIQLO page
with "AI Won't Fix Broken Work". The gold "Watch on YouTube" button on video
pages still uses white text (about 2.3:1); the Release 1.97 fix (navy text)
would apply. Carried over: `FeaturedVideo.tsx` link contrast, recheck
`/geo/alexa-for-shopping` after Google recrawls it, and the Bosch and Domino's
canonical recrawl.

---

## Release 1.97 - Homepage contrast, header labels and hero cleanup (2026-11-18)

**What changed.** A small readability and polish pass, chosen from an outside
site review (slop.ooo) after checking each finding against the code and
measuring contrast:

- Gold buttons now use dark navy text instead of white (2.29:1 to 6.44:1):
  the hero "Read the research" button, the header Subscribe button (desktop and
  mobile), the footer button's hover state and the floating Subscribe pill on
  article pages.
- New `brand-link` color (`#5cb8d6`) for link text on dark backgrounds: 6.5:1
  on the page background and 5.1:1 in card labels, where the previous
  `brand-accent` text measured 2.7 to 3.2:1. Applied to the homepage links
  ("Read article", "View all", "Read the outlook"), category labels, card hover
  states and `BlogCard` (so `/blog` cards too). `brand-accent` stays for fills
  and borders.
- The desktop header button reads "Subscribe on LinkedIn" and the mobile menu
  button "Subscribe to the Newsletter on LinkedIn", so the destination is named.
- The mobile header shows "Robert Hu" next to the logo (it was hidden below
  640px).
- The AI Commerce 2027 homepage card ends "Revised as new evidence arrives."
  instead of "Updated through 2027 as evidence arrives."
- The hero's "Research Notebook" pill and dotted background grid are removed;
  the soft background glows stay.

**Deliberately not changed.** The review's main recommendation (rebuild the
homepage headline and order around the featured Amazon listing audit article)
was declined: the featured slot rotates and the site is a publication, not a
single tool. The headline, intro copy, featured research slot, section eyebrow
labels and all article text are unchanged. No SEO-relevant markup changed.

**Verified.** Gate passes (tsc, lint, production build). On the dev server at
1024px and 375px: the new header fits, the name shows on mobile, button and link
colors compute to the new values, no horizontal scroll, no dashes added. Live
after deploy (commit `c26ca7c`): the homepage serves the new header label,
"Revised as new evidence arrives." and no hero pill or dot grid; the live CSS
defines `text-brand-link` (rgb 92 184 214); in Chrome the gold buttons compute
to navy text, the name shows in the header, and a fresh reload logs no console
errors. The homepage, `/blog`, an article page and `/ai-commerce-2027` return
200, and the title and self-canonical are unchanged.

**Impact.** Primary buttons and links meet WCAG AA contrast, and the hero reads
cleaner with less template decoration.

**Follow-ups.** The "Watch the video" and "All 36 documentaries and 79 Shorts"
links in `FeaturedVideo.tsx` still use `brand-accent` text (about 2.7 to 3.2:1);
switching them to `brand-link` needs the file's commit exclusion lifted.

---

## Release 1.96 - Amazon returns documentary page and two new Shorts (2026-11-17)

**What changed.** One new documentary from the daily series gets a companion
page, bringing `/videos` to 36 documentaries:

- `/videos/amazon-returns-after-refund`, "What Happens to Your Amazon Return
  After the Refund?" (https://youtu.be/eg1qCVF-Sqk, uploaded
  2026-11-16T16:00:00-08:00, PT3M11S), Delivery and logistics, about 510 words.

The page is written against the narration from the uploaded captions, with
takeaways, the description's chapters and sources, and current-standard related
research. The homepage Featured Video now points at it, the newest upload. Two
Shorts from November 16 and 17 join the top of `SHORTS` (79 in total): the
Amazon Vulcan conveyor-belt hand Short relates to the Amazon warehouse robots
page, and the UNIQLO RFID checkout Short has no related page. Its description
links a "Full story" video (`CfjYocKKIlc`) that is still private, so the Short
is not linked to anything yet. No `POST_VIDEOS` pairings were added.

**Sourcing and boundaries.** All five sources are Amazon material. Return
centers by category and the inspection steps are from Amazon's returns page
(updated February 20, 2026); the second inspection and four Resale conditions
are from the Amazon Resale page. The JB Tools figures (7,137 units sold,
$545,640 net recovered value, about 79% net recovery on sold units) are from
the 2025 Amazon-published case study PDF, framed as one seller's reported
result. The page states that net recovered value is not profit and that the
study gives no complete profit calculation. The 5% to 10% gross recovery
before fees, and the warning that net recovery can be negative, are from the
U.S. FBA Liquidations help page. The page names its two fees (a per-item
processing fee and a 15% referral fee), which goes slightly beyond the
narration's "deducts fees", and keeps the narration's point that the case
study and the liquidation range describe different programs and populations.
Returnless Resolutions for participating U.S. FBA sellers and FBA Donations
through Good360 are from the August 2024 seller returns post. The page uses
the description's footage and thumbnail disclosures: licensed Pexels
illustration, not Amazon or JB Tools facilities, and a composite thumbnail
that does not document Amazon employment.

**Verified.** Gate passes (tsc, lint, production build). On the dev server the
page returns 200 with one H1, a self-canonical, VideoObject and breadcrumb data,
no broken images, no console errors and no horizontal scroll at 375px. Both
related-article links return 200, the Amazon robots page shows the new related
Short, and `/videos`, the homepage feature and the sitemap carry the new
entries. Live after deploy (commit `aa133ca`): the page returns 200 with the
correct title, description, self-canonical, thumbnail OG image and VideoObject
data; the three new images return 200; `/videos` lists the documentary and
both Shorts; the homepage features it; the sitemap lists it (175 URLs). Test
Live URL and Request Indexing ran on 2026-11-17: not yet indexed, live test
passed with a self-canonical and a detected video, and the request was
accepted. The same day, Test Live URL and Request Indexing also ran for the
other pages the release changed: `/videos` (not yet indexed), the homepage and
`/videos/amazon-robots-deepfleet-warehouse-traffic` (both already indexed). All
three passed with a self-canonical and all requests were accepted. The new page
was tested and requested a second time; its Google index view still reads
"URL is unknown to Google", which is expected until Googlebot crawls it.

**Impact.** The newest upload gets a permanent, searchable page, and the
homepage stays current with the newest documentary.

**Follow-ups.** When `CfjYocKKIlc` goes
public, build its page and set it as the UNIQLO Short's related page. Carried
over: recheck `/geo/alexa-for-shopping` after Google recrawls it, and the Bosch
and Domino's canonical recrawl.

---

## Release 1.95 - Nike Aero-FIT and Chipotle Chipotlane documentary pages and two new Shorts (2026-11-16)

**What changed.** Two new documentaries from the daily series get companion
pages, bringing `/videos` to 35 documentaries:

- `/videos/nike-aero-fit-jersey-textile-waste`, "Why Nike's $175 Match Jersey
  Starts With Textile Waste" (https://youtu.be/VUuo4jBFsc0, uploaded
  2026-11-15T16:00:35-08:00, PT2M19S), Manufacturing, about 360 words.
- `/videos/chipotle-chipotlane-pickup-lane`, "Why Chipotle Built a Drive-Thru
  That Won't Take Your Order" (https://youtu.be/tLymwKHa6kc, uploaded
  2026-11-14T16:00:18-08:00, PT3M), Retail strategy, about 510 words.

Each page is written against the narration from the uploaded captions, with
takeaways, the description's chapters and sources, and current-standard related
research. The homepage Featured Video now points at Nike, the newest upload.
Two Shorts from November 14 and 15 join the top of `SHORTS` (77 in total): the
Roborock Saros Rover stair-climbing vacuum Short relates to the 1X NEO page,
matching the earlier robot-vacuum Short, and the six-legged research robot Short
has no related page. No `POST_VIDEOS` pairings were added.

**Sourcing and boundaries.** Nike: all four sources are Nike material. The
100 percent textile waste statement, advanced chemical recycling and "more than
double the airflow of legacy fabrics" are framed as company claims, not
independent tests, and the page keeps the narration's point that airflow is not
cooling or speed. The Thailand factory material is Nike's July 10, 2026 photo
essay; the page says it does not show the chemical recycling step. The $175
figure is the U.S. list price of the USMNT 2026 Match home jersey (style
IB5183-133). Nike.com showed a $131.97 sale price on November 2 (per the
description) and again when checked on November 16, and the page says so. The
page states that list price is not cost, margin or profit. Chipotle: all five
sources are Chipotle releases. The roughly $1.27 billion figure is labelled a
derived estimate, 38.8% of $3,277,942,000 in Q3 2026 food and beverage revenue,
covering app, website and third-party orders, and is not profit or
Chipotlane-only revenue. The 1,500th Chipotlane (Bradenton, Florida, September
29, 2026) and the 53 Chipotlane openings in Q3 are from the releases. The 2021
Cuyahoga Falls Digital Kitchen is described as a prototype with no guest dining
room access or front line. Three details go beyond the narration and come from
the cited releases: the format's name, the 84 total company-owned openings
beside the 53, and one sentence noting that Chipotle reports higher volumes and
returns for the format, framed as the company's own account. The page keeps the
narration's limit that the figures do not prove the format caused higher
profits.

**Verified.** Gate passes (tsc, lint, production build). On the dev server both
pages return 200 with one H1, a self-canonical, VideoObject and breadcrumb data,
no broken images, no console errors and no horizontal scroll at 375px. All
related-article links return 200, the 1X NEO page shows the new related Short,
and `/videos`, the homepage feature and the sitemap carry the new entries.
Live after deploy (commit `eca0fde`): both pages return 200 with the correct
title, description, self-canonical, thumbnail OG image and VideoObject data;
the four new images return 200; `/videos` lists both documentaries and both
Shorts; the homepage features the Nike video; the sitemap lists both pages
(174 URLs).

**Impact.** Two more recent uploads get permanent, searchable pages, and the
homepage stays current with the newest documentary.

**Follow-ups.** Test Live URL and Request Indexing ran on 2026-11-16 for four
pages, all passing the live test with a self-canonical, and all four requests
were accepted. The Nike and Chipotle pages were not yet indexed and both had a
video detected. The World Product Graph article (Release 1.94) was already
indexed. `/geo/alexa-for-shopping` (updated in Release 1.94) is not indexed:
Search Console reports "Crawled - currently not indexed" with a last crawl of
July 5, 2026, so Google has not seen any version of the hub since then. Check
it again after the recrawl. Carried over: the Bosch and Domino's canonical
recrawl.

---

## Release 1.94 - Amazon World Product Graph article and Alexa for Shopping hub update (2026-11-15)

**What changed.** New E-commerce Strategy article,
`/blog/amazon-world-product-graph-ai-shopping`, "Amazon's World Product Graph
Shows Why Product Feeds Are Not Enough" (1,154 body words, 1,199 with
subheads). It reads Reuters' November 13 report on an internal Amazon proposal
as a claim about product relationships, not listings: a feed describes one
merchant's offers, a graph reconciles identities and relationships across
sources, and whoever does that reconciling shapes the choice before any
retailer competes on price. Adds the content file, insert script
(`scripts/insert-amazon-world-product-graph-post.mjs`, dry run by default,
`--apply` inserts), hero SVG and PNG, and one original inline illustration
(desktop SVG, mobile SVG served at 640px and below, PNG fallback) placed after
the paragraph ending "That reconciliation is the graph."

`/geo/alexa-for-shopping` gets a 95-word paragraph at the end of "What the
rebrand added" covering the cross-web capabilities Amazon documents (Shop
Direct, Buy for Me, comparisons across Amazon and the web, the Shop Direct
Merchant Workspace) and stating that World Product Graph is an unlaunched
reported proposal, not a current Alexa feature, with a link to the new
article. The hub's `dateModified` and its sitemap date move to 2026-11-15
together. AI Commerce 2027 is unchanged: an unlaunched proposal does not enter
the evidence tracker.

**Sourcing.** Reuters (Greg Bensinger, November 13, 2026), read in full
through licensed syndication and linked through Yahoo Finance because
reuters.com blocks automated retrieval. Amazon primary sources: the Alexa for
Shopping page (updated November 13), the Shop Direct Merchant Workspace
announcement (November 4), the Selection and Catalog Systems careers page, the
Selling Partner API Catalog Items reference and the 2020 Amazon Science post
on product graphs. Google primary sources: the Shopping Graph launch post
(May 18, 2021) and the AI Mode shopping post (May 20, 2025). Eight external
links sit on existing phrases; no claim was added during templating.

**Boundaries held.** The article does not say World Product Graph has
launched, that October 1, 2027 is confirmed, that it powers Alexa for
Shopping (labeled as inference), that outside agents can access it, or that
Coca-Cola, Bayer or P&G confirmed anything. Amazon's statement that the
document is outdated is included. Robert Tekiela's title rests on the document
as Reuters reports it.

**Editorial gates.** Research PASS, Editorial PASS, SEO/GEO STRONG, Final
WRITE after two senior-editor revision rounds and one final edit: the outside
agent sentence now says a fuller record "could make Amazon's interpretation of
products harder for competing agents to ignore", the subhead reads "A graph
determines how products relate", the brand site is "one of the reference
records platforms reconcile", and the reported motive is attributed to people
familiar with the plan. Zero em or en dashes, one question mark, four internal
links, no Key findings box.

**Visuals.** The supplied Amazon, Walmart and Target comparison image was not
used: it appears to be an annotated social-video frame or mockup, and its
creator, reuse rights and authenticity could not be established. The inline
illustration is original, uses no logos, retailer interface, prices, ratings
or review counts, and is captioned "Illustration: TRH."

**Impact.** TRH's product-data thread moves from attributes inside one
catalog to relationships across retailers, and the Alexa for Shopping hub now
reflects that the assistant shops beyond Amazon's own store.

**Verified.** Type check, lint and production build passed before the insert.
Commit `4eedbdb`, pushed to `main`; the article was inserted to Supabase
immediately before the push. Live: the article and hub return 200; title, meta
description, canonical and OG image match the approved package; one H1; Article
and BreadcrumbList JSON-LD parse; four internal and eight external links, all
resolving 200; zero dashes and one question mark in the rendered body; the
figure serves the desktop SVG at 1280px and the mobile SVG at 375px with no
horizontal overflow and no console errors. The sitemap lists the new URL
(2026-11-15) and the hub at 2026-11-15; AI Commerce 2027 stays at 2026-11-13
and does not mention World Product Graph.

**Follow-ups.** Request indexing for the new URL and the hub. Watch for any
Amazon confirmation, launch or abandonment of World Product Graph, for how
crawling and permissions would work, and for whether graph-derived
relationships appear in sponsored placements. If Amazon launches it, revisit
the AI Commerce 2027 signals table.

---

## Release 1.93 - X-59, RoboSimStudio and GoalDex documentary pages and eight new Shorts (2026-11-14)

**What changed.** Three new documentaries from the daily series get companion
pages, bringing `/videos` to 33 documentaries:

- `/videos/nasa-x59-no-front-window`, "Why NASA Built a Jet With No Front
  Window" (https://youtu.be/kveJqAFXTR0, uploaded 2026-11-13T16:00:13-08:00,
  PT2M38S), about 460 words, filed under a new `Aviation and travel` topic
  because none of the existing five fit an aircraft.
- `/videos/robosimstudio-robot-simulation-missing-rule`, "This Robot's
  Simulation Had One Impossible Advantage" (https://youtu.be/q5-n7iiQ0gQ,
  uploaded 2026-11-12T16:00:30-08:00, PT2M20S), AI in practice, about 510 words.
- `/videos/goaldex-robot-hand-image-goal`, "This Robot Can Turn a Duck. Can It
  Tell When It's Done?" (https://youtu.be/tttWsY54JpM, uploaded
  2026-11-11T16:00:00-08:00, PT2M8S), AI in practice, about 440 words.

Each page is written against the narration, with takeaways, the description's
sources and current-standard related research. RoboSimStudio uses the
description's chapters. The X-59 and GoalDex descriptions have none, so their
chapters are taken from the caption timestamps. The homepage Featured Video now
points at X-59, the newest upload. Eight Shorts from November 11 to 14 join the
top of `SHORTS` (75 in total): the GoalDex duck Short and the ETH
finger-walking hand Short relate to GoalDex, and the pencil-lead gripper, NASA
tire and four RecoScope benchmark Shorts have no related page. No `POST_VIDEOS` pairings were added.

**Sourcing and boundaries.** X-59: the $247.5 million figure is framed as the
original April 2018 Lockheed Martin contract, not the mission cost; the
external vision system (cameras and a 4K monitor) is from NASA's September 2021
test release; 40 additional flights, Mach 1.53 and the move toward acoustic
validation are from the October 28, 2026 update. The narration's June 2026
first supersonic flight is not dated in the four cited sources, so NASA's June
5, 2026 article (about Mach 1.1 at Edwards) is added as a fifth source. The page
calls the X-59 a research aircraft and says a quieter thump would not by itself
prove a profitable airline. RoboSimStudio (arXiv 2610.18835, October 13,
2026): the one-hour build, the 56-minute verified simulated wipe, the 30
layouts and the 0% to 100% simulated wiped area over 14 iterations all come
from the paper, and the page labels the last as a simulated result, not a
real-world success rate. The fixed-support failure and the free-body fix follow
the paper's Figure 7 text. The page repeats the paper's own limits: one hardware
task, assessed mainly by qualitative observation. Berkeley News gives a
different cause for the trial failure (the robot did not reliably infer the
bar's mass), so the page keeps to the paper's account. GoalDex (arXiv
2611.02171, November 1, 2026; CoRL 2026): 80 of 100 hardware trials, 20 goals
per object, tablet bottle 13 and cube 18, prediction failures as the most common
failure, and the 27% strongest pose-based baseline, all from the paper. The
training limits (25 objects in simulation, no unseen categories) come from its
limitations section.

**Verified.** Gate passes (tsc, lint, production build). On the dev server all
three pages return 200 with one H1, a self-canonical, VideoObject and breadcrumb data,
no broken images and no horizontal scroll at 375px. All internal link targets
return 200, the GoalDex page shows its two related Shorts, and `/videos`, the
homepage feature and the sitemap carry the new entries.

**Impact.** Two more recent uploads get permanent, searchable pages, and the
homepage stays current with the newest documentary.

**Follow-ups.** Test Live URL and Request Indexing ran on 2026-11-14 for the
three new pages (none indexed yet, all passing with a self-canonical and a
detected video) and for the Business Hub article from Release 1.91 (already
indexed; re-requested to pick up the Release 1.92 grid). The same day, a
re-inspection of the six pages with unrelated Google-selected canonicals found
four fixed (`ai-shopping-assistant-retail-media-sponsored-products`,
`geo-vs-seo-marketplace-sellers`, `amex-ai-agent-purchase-protection`,
`starbucks-chatgpt-app-playbook`: indexed, recrawled November 10, self-canonical).
Bosch and Domino's have not been recrawled since October 15 and 14 despite the
November 9 requests and still show the unrelated domain; re-request or wait for
the recrawl. The GoalDex duck Short's YouTube description
says the matching long video comes out "November 30 at 6 PM CT", but that video
has been public since November 11. The site is not affected.

---

## Release 1.92 - "Who controls what" grid in the OpenAI Business Hub article (2026-11-13)

**What changed.** A five-row static table (Independent answer, Verified
profile, Business Agent, Paid distribution, Checkout; columns "What the
business can do" and "What OpenAI keeps") was added to
`/blog/openai-business-hub-chatgpt-business-agents` at the end of "Four
layers, kept apart", after the checkout paragraph. It uses the existing
`table-wrapper` styling. No article text changed. Applied to Supabase with
`scripts/add-business-hub-control-grid.mjs` (dry run by default, `--apply`
writes content and `updated_at`); the content file and insert script are
mirrored.

**Why.** The article qualifies for no chart under the style guide's
interactive-charts standard (one statistic, no comparable series), but its
argument is structural. The grid summarizes the four layers in a form readers
and answer engines can lift cleanly.

**Sourcing.** Every cell traces to the primary sources used for Release 1.91:
the product page and help center for the independent answer row; the help
center and Terms section 4.1 for the profile row; the help center and Terms
sections 5.1, 5.2 and 5.6 for the agent row; the launch post and Terms section
5.1 for paid distribution; Shopify's "Selling on ChatGPT" page, Terms section
5.4 and the help center for checkout. The grid does not mention Shopify
Catalog and makes no ranking or wording-control claim.

**Editorial gates.** Zero em or en dashes, no question marks (the article
keeps its single closing question), no Key findings box. The table's 154 words
are treated as reference material and are not counted in the source-body
word count, which stays at 1,159.

**Follow-ups.** None specific to the grid. The Release 1.91 follow-ups stand.

---

## Release 1.91 - OpenAI Business Hub and the line between participation and influence (2026-11-13)

**What changed.** New GEO & SEO article,
`/blog/openai-business-hub-chatgpt-business-agents`, "OpenAI Business Hub
Separates Participation From Influence" (1,159 body words, 1,189 with
subheads). It argues that Businesses in ChatGPT gives a business bounded
control over identity, supplied facts, a branded conversation and paid
distribution, while ChatGPT keeps the independent recommendation. Four layers
are kept apart (independent answer, verified profile, Business Agent, paid
distribution), with checkout outside all four. Adds the content file, insert
script, OG SVG and PNG. AI Commerce 2027 gets one tracker row (November 10,
OpenAI, Website handoff); `LAST_UPDATED` and the sitemap date move to
2026-11-13 together.

**Sourcing.** Primary sources only: OpenAI's November 10 launch post, the
Businesses in ChatGPT product page, the OpenAI Help Center setup article, the
Businesses in ChatGPT Terms (updated November 9, 2026, re-checked at ship),
the Businesses in ChatGPT policy, the Business Agents Policy, the November 10
ChatGPT release notes entry, and Shopify's "Selling on ChatGPT" and Shopify
Catalog help pages. Secondary coverage was used only to locate sources. The
1.2 billion weekly figure is attributed to OpenAI. The article names the
inconsistency between OpenAI's help center (blue check after Persona approval)
and its product page (check shows the business was claimed). The product-feed
term (crawler access; text-and-data-mining opt-outs have no effect as to
OpenAI) is limited to feed submitters. Eight inline links point to those
primary pages on existing phrases; the approved text is unchanged.

**Editorial gates.** Research PASS, Editorial PASS, SEO/GEO PASS, Final
WRITE after one senior-editor revision round: "submit updates" instead of
"update", OpenAI "may supplement, edit or replace" instead of "override", the
covenant-not-to-sue paragraph replaced by the narrower product-feed term,
"potentially managed by different teams", and a precise claiming
recommendation that rules out exclusive control. The article does not claim
Shopify Catalog grounds the Business Agent. Zero em or en dashes, one question
mark, four internal links, no Key findings box.

**Held for follow-up (not in this release).** Contextual updates to "The Ad
Click Is Becoming a Conversation" and the Shopify AI knowledge base article
are approved in principle; their inserted copy needs senior-editor review.
For the Ad Click article, use "Eligible Shopify products can be made
available through Shopify Catalog, while Business Agents use information
supplied through OpenAI's Business Hub", and do not say Sponsored Agents were
renamed. The covenant not to sue and release (Terms sections 10.1 and 10.2),
the perpetual license for basic business information (4.2) and the
assistant-calls clause (4.1) stay in research notes for senior review.

**Impact.** TRH's ChatGPT commercial-layer thread (self-serve ads, Amazon
Ads, the third commercial layer, Sponsored Agents) moves from an announced
format to the documented operating system around it, and covers OpenAI's
first-party organic reporting and its limits.

**Follow-ups.** The two held legacy updates. Request indexing for the new
URL. Watch for the eligible-category list for Business Agents and for any
Actions or checkout capability, which the terms anticipate but the help center
says is not available today.

---

## Release 1.90 - Font fallback so a bad build degrades to sans-serif, not Times (2026-11-12)

**What happened.** On 2026-11-12 the live site was rendering every page in the
browser's default serif (Times). The Release 1.89 production build on Vercel
came out inconsistent: the HTML puts the next/font classes
`__variable_231f96` and `__variable_4dc837` on `<body>`, but the served
stylesheet (`4aba929dc5a50d5b.css`, last modified 2026-11-11 14:40 GMT) only
defines `__variable_0d7163` and `__variable_3c557b`. With `--font-dm-sans` and
`--font-jetbrains-mono` undefined, `font-family: var(--font-dm-sans), ...` is
invalid at computed-value time, so the whole declaration is dropped and the
browser default serif wins, including for mono labels. The font config in
`src/app/layout.tsx` is unchanged since February, and a local production build
of the same commit is consistent (HTML and CSS both `231f96`/`4dc837`), so the
likely cause is stale Vercel build cache.

**What changed.** Each font variable now carries its own fallback:
`var(--font-dm-sans, system-ui)` and `var(--font-jetbrains-mono, ui-monospace)`
in `tailwind.config.ts`, `src/app/globals.css` and `src/app/not-found.tsx`. When
the variables resolve, nothing changes. If a build ever mismatches again, the
site falls back to the system sans-serif and monospace instead of Times. No
content or layout changes.

**Verification.** tsc, lint and build pass. The built CSS emits
`var(--font-dm-sans,system-ui)` and `var(--font-jetbrains-mono,ui-monospace)`,
and the local build's body classes match the CSS variable classes.

**Outcome.** The deploy for this release came out consistent on its own, live
about 90 seconds after the push: body classes and CSS (`c24b330efd972b7a.css`)
both use `231f96`/`4dc837` on /, /blog, an article, /videos, a video page,
/about, /geo and the 404 page. In the browser, both DM Sans and both JetBrains
Mono faces load and the h1 resolves to DM Sans. No cacheless redeploy was
needed.

**Follow-ups.** If fonts ever look off again, compare the `<body>` font classes
with the `.__variable_*` rules in the served CSS; on a mismatch, redeploy in
Vercel with "Use existing Build Cache" unticked.

## Release 1.89 - Atlas and 1X NEO documentary pages, six new Shorts and a second adoption wording pass (2026-11-11)

**What changed.** Two new documentaries get companion pages, bringing
`/videos` to 30 documentaries:

- `/videos/boston-dynamics-atlas-humanoid-twist`, "Why Atlas Moves Like That"
  (https://youtu.be/JkKweShtJfk, uploaded 2026-11-10T16:00:33-08:00, PT2M50S),
  Manufacturing, about 600 words.
- `/videos/1x-neo-home-robot-human-backup`, "The $20,000 Home Robot Has a Human
  Backup" (https://youtu.be/vzv3WJ2r740, uploaded 2026-11-09T16:00:21-08:00,
  PT3M57S), AI in practice, about 690 words.

The homepage Featured Video now points at Atlas. Six Shorts from November 9 and
10 join the top of `SHORTS` (67 in total). Pairings are by topic: the NEO
Short and the Roborock Saros Z70 arm Short relate to NEO; the Figure 02 at BMW
Short and the ETH Zurich ANYmal parkour Short relate to Atlas; the standing
desk and protein powder AI ranking Shorts have no related page. No
`POST_VIDEOS` pairings were added. The Atlas description has no chapters, so
its eight page chapters were written from the caption timestamps of the
creator-uploaded English track.

A second wording pass on `/blog/agentic-commerce-adoption-definition-problem`,
approved and applied to Supabase on 2026-11-09 with
`scripts/correct-agentic-adoption-definition-2.mjs`, is recorded here with its
source files: the H2 "Six levels, and the two nobody measured" became "Six
levels, and the two with no figure", "which single description a consumer
picks" became "which description a consumer picks", and the excerpt's "two of
them are barely measured" became "two of them have no public figure". This
closes the Release 1.87 follow-up on phrases that still carried the
single-choice and unmeasured inferences.

**Sourcing and boundaries.** Atlas: hydraulic Atlas retired and electric Atlas
unveiled with a design not "constrained by a human range of motion" (April 17,
2024); the engine cover demonstration with no prescribed or teleoperated
movements, a vision model, and vision, force and proprioceptive sensing to
react to moved fixtures and failed actions (October 30, 2024); the product
version with autonomous, teleoperated and tablet control and 2026 deployments
committed to Hyundai's RMAC and Google DeepMind (January 5, 2026). The page
labels the range-of-motion reading as interpretation and says one clip cannot
show cost per job, intervention rates or long-run reliability.

NEO: $20,000 Early Access price, $499 a month subscription to ship later and
2026 priority delivery from the October 28, 2025 announcement, kept separate
from the $200 deposit on the order page. Autonomous and Expert Mode labels, the
Tendon Drive and lattice body, and the FAQ's Expert controls (scheduled and
accepted by the owner, ear rings change color, Experts are 1X employees in the
US) are attributed to 1X and described as company statements, not a security
audit or household test. No staffing cost, intervention rate or completion
rate is asserted.

**Verified.** Local production build: tsc, lint and build pass; both pages
return 200 with a self-canonical, one VideoObject (8 and 10 Clip parts) and
breadcrumb data, and no horizontal scroll at 375px. All eight images load; the
homepage card, `/videos` (30 documentaries, 67 Shorts), the related Shorts rows
and the sitemap carry the new entries. Zero em or en dashes.

**Search Console operations (2026-11-09 to 2026-11-10, no code).** Diagnosed
the Page indexing report: most "Not indexed" rows are expected (redirects,
retired noindex pages, dead pre-2.0 URLs, `/api/og` images). Removed three
stale sitemap submissions (`https://www.theroberthu.com/sitemap.xml`, 14 "URL
not allowed" errors; and two 2019 `http://` entries flagged "Sitemap is
HTML"), leaving only the current sitemap. Four pages showed an unrelated
Google-selected canonical (747live.bet or marcustheatres.com) with no
user-declared canonical recorded at crawls between October 9 and 18, although
the templates emit a self-canonical and Google's live tests now read it. Test
Live URL and Request Indexing ran on Bosch and Domino's (2026-11-09) and on
`ai-shopping-assistant-retail-media-sponsored-products`,
`geo-vs-seo-marketplace-sellers`, `amex-ai-agent-purchase-protection` and
`starbucks-chatgpt-app-playbook` (2026-11-10), all passing with a
self-canonical.

**Impact.** Two more uploads get permanent, searchable pages, the homepage stays
current, and the adoption article no longer implies a single-choice question or
an unmeasured level that the public releases do not support.

**Follow-ups.** Run Test Live URL and Request Indexing on both new pages.
Re-inspect the six pages above after recrawl; if an unrelated canonical
returns, investigate what Googlebot received. The `/generative-search-optimization`
Redirect error (crawled 2026-11-06) passes a live test; revalidate the Redirect
error group.

---

## Release 1.88 - DHL and Duolingo documentary pages and six new Shorts (2026-11-09)

**What changed.** Two new documentaries from the daily series get companion
pages, bringing `/videos` to 28 documentaries:

- `/videos/dhl-stretch-robot-warehouse-handoff`, "DHL's $15 Million Robot Bet Is
  Bigger Than the Arm" (https://youtu.be/e4AdP-edmnQ, uploaded
  2026-11-08T17:00:20-08:00, PT4M7S), Delivery and logistics, about 715 words.
- `/videos/duolingo-streak-revival-comeback`, "Why Duolingo Gave 15.4 Million
  Learners a Second Chance" (https://youtu.be/UwxP0CBKbUc, uploaded
  2026-11-07T17:00:32-08:00, PT4M24S), AI in practice, about 720 words.

Each page is written against the narration, with takeaways, chapters from the
description, the description's sources and current-standard related research.
The homepage Featured Video now points at DHL. Six Shorts from November 7 and 8
join the top of `SHORTS` (61 in total): two relate to DHL, two to Duolingo, and
the Apple and Roborock AI ranking Shorts have no related page. No `POST_VIDEOS`
pairings were added.

**Sourcing and boundaries.** DHL: $15 million framed as a multi-year program
beginning with Stretch, not one robot's price (January 26, 2022). Up to 700
cases per hour, conveyors and palletizers in a UK project, and more than EUR 1
billion over three years in contract logistics automation, all from the May
13, 2025 release. The page calls the more than 1,000 additional units a
memorandum of understanding that "paves the way", which is more exact than the
narration's "plan". SOFTBOT at 30 sites with more than 100 planned over three
years is framed as a separate software rollout. The film's staffing accounts
are labelled as a company case study, and no payback is asserted. DHL's own
site timed out on automated requests and that was not worked around: the May
2025 figures were checked against Boston Dynamics' copy of the release and the
SOFTBOT figures against the Robotics 24/7 copy. Both DHL links and both copies
are listed.

Duolingo: Streak Revival as a one-time June event for eligible learners, 15.4
million revived streaks and nearly 8 million with no active streak at the
start, $298.5 million revenue and $33.2 million net income as company-wide
Q2 2026 results, all from the shareholder letter (webcast August 5, 2026). The
letter gives no retention figure for those learners and the page says so. Video
Call follows the letter's wording: most new Super subscribers have access, and
existing Super subscribers were expected to follow later in the year.

**Verified.** Local production build: both pages return 200 with one H1, a
self-canonical, VideoObject and breadcrumb data, and no horizontal scroll at
375px. All eight images load, and `/videos`, the homepage and the sitemap carry
the new entries.

**Impact.** Two more recent uploads get permanent, searchable pages, and the
homepage stays current with the newest documentary.

**Follow-ups.** Run Test Live URL and Request Indexing on both new pages (done
2026-11-09; both were already indexed). On
2026-11-09 seven older video pages that were not indexed went through that
process. Two of them (Bosch, Domino's) showed an unrelated betting domain as
Google's selected canonical from crawls on October 14 and 15, while today's
live test reads the correct self-canonical on Bosch. Re-inspect both after the
recrawl and investigate if the domain is still named.

---

## Release 1.87 - Interactive chart and wording corrections in the adoption article (2026-11-09)

**What changed.** The adoption article
(`/blog/agentic-commerce-adoption-definition-problem`) gets an interactive
figure at the end of its six-level section, titled "Two numbers, six levels:
what each adoption survey reported". Three views: the six levels of delegation
as a grid with each company's figures in its own column and "No figure" where a
release has none; ACI's overall stance (53% uncomfortable, 20% recommendations
only, 14% manual approval, 7% autonomous under predefined conditions); and
Global Payments by category at the $100 and $50 caps. Hovering or tapping a row
explains what it measures. "Show the numbers" renders all three as tables in
the server HTML.

**How it works.** `PostChart` gains a `matrix` view kind for rows of labeled
cells, with empty cells drawn as "No figure", and an optional `alsoSource` so a
figure can cite two releases. The 69% and 7% never share an axis: the
instruments asked different questions of different people, so they sit side by
side in a highlighted row with a caption saying they are not comparable.

**Corrections.** Five wording changes in the article, approved by Robert Hu.
"ACI asks respondents to choose one posture" is now "ACI reports four
positions", and the sum to 94 is described as suggesting a single choice,
"though the release does not say so". "Neither study measures" (twice) and "Two
of six levels are unmeasured" now refer to what the public releases report,
because both full reports sit behind lead-capture forms and were not reviewed.
Applied with `scripts/correct-agentic-adoption-definition.mjs`; the content
file and insert script match.

**Source handling.** All figures re-verified. Global Payments from its own
release. ACI's investor site blocks automated requests and that was not worked
around: the figures were checked against the Business Wire copy of the release
on Finviz and Webull, and the chart links to ACI's original. The note states
that both are stated-willingness surveys, that neither observes a transaction
and that both companies sell payments technology.

**Verified.** Local production build at 1440 and 375: placement, three tables,
two source links, hover and tap readouts, no overflow, no layout shift across
rows. The Visa, Lightspeed and Project Swap charts are unaffected. Real keyboard
Tab navigation was not tested because the preview pane did not have window
focus, and the matrix focus handlers were not exercised separately.

**Impact.** The article's central claim, that the two numbers measure different
things, can now be seen rather than only read, and its wording no longer goes
further than the public releases.

**Follow-ups.** Three phrases carry the same two inferences and were outside
the approved edits: the H2 "Six levels, and the two nobody measured", "which
single description a consumer picks" and "two of them are barely measured" in
the excerpt. Decide whether to soften them.

---

## Release 1.86 - Interactive chart in the Project Swap article (2026-11-08)

**What changed.** The Project Swap article
(`/blog/anthropic-project-swap-agentic-commerce-shopper-preferences`) gets an
interactive figure at the end of "Capability did not rescue it", titled "What
limited Project Swap: the agent's read of the person". Four views: a waterfall
of where the market lost value (0.89 best possible, -0.29 from the agent's read
of the person, -0.05 from bargaining, 0.55 what people got), pairwise agreement
against popularity and collaborative filtering, agreement across four Claude
models, and floor scores by model on Claude's rankings. Hovering, tapping or
focusing a row explains what it measures. "Show the numbers" renders all four
views as tables in the server HTML. The note states that Anthropic ran the
study on its own models, the barter and books scope, the 188-person base and
that nothing tests a production shopping agent.

**How it works.** `PostChart` gains a `scale` view kind: labeled bars on a track
with a stated start and end. A row with `from` floats, which makes the view a
waterfall. Agreement bars start at a coin flip (50%), labeled on the track and
in the caption; score bars start at 0.

**Correction.** One word in the article: "The live decentralized market scored
0.55" is now "The decentralized market scored 0.55", approved by Robert Hu.
Anthropic's Figure 4 reports that outcome across the 80 runs with neutral
instructions. Applied with `scripts/correct-project-swap-live-market.mjs`; the
content file and insert script match.

**Source handling.** All figures are from Anthropic's report text, footnotes
and the labels on Figures 4 and 5. The joke-study figures stay in a caption,
off the bars, because Anthropic calls that setting pretty different. The Haiku
to Opus gap is 0.12 in Anthropic's regression and 0.13 between the simple floor
averages; the caption gives both.

**Verification.** tsc, lint and build pass. Tested on a local production build
at 1440px and 375px: placement after the intended paragraph, no horizontal
scroll, hover and tap readouts, no layout shift from any row in any view, table
values matched to the chart, and the Visa and Lightspeed charts unaffected.
Focus handlers responded to synthetic focus events; real Tab key navigation was
not tested because the preview pane lacked window focus. The waterfall colors
use the validated palette order, in reverse, on the dark surface.

**Impact.** The article's central claim, that understanding the person cost far
more than bargaining, becomes something a reader can inspect step by step.

**Follow-ups.** Watch `post_chart_view` in GA4 across the three charts. Remaining
candidates are in the backlog.

---

## Release 1.85 - Interactive retailer chart in the Lightspeed / Vaer article (2026-11-08)

**What changed.** The Lightspeed / Vaer article
(`/blog/ai-shopping-retailer-recommendation-gap-lightspeed-vaer`) gets an
interactive figure after "The magnitude differs by platform. The direction
does not.", titled "Cited is not chosen: retailer share at each step of an AI
answer". Four views: the store named first on each platform (large retailers
46% to 58%), then one view each for ChatGPT, Google AI Mode and Google AI
Overviews that follows large, mid-size and small retailers from cited source
to named in the answer to named first. Hover, tap or keyboard focus on a
segment shows its share, and each segment of 10% or more carries its value
directly. "Show the numbers" renders all four views as tables in the server
HTML. The note states the scope, the revenue bands, that the research is
sponsored and that the full report is available only on request.

**How it works.** `PostChart` gains a `stackedRows` view kind: one 100% bar
per row, split by a shared series. The chart placement code in
`src/app/blog/[slug]/page.tsx` now marks the insertion point on the article's
own HTML before the key findings box and inline newsletter card are added.
Previously `afterParagraph` counted the three paragraphs inside the newsletter
card, which would have misplaced any chart set after the second H2. The Visa
chart stays where it was. `docs/01_EDITORIAL_STYLE_GUIDE.md` adds an
"Interactive charts" standard, and the backlog ranks the remaining candidates.

**Source handling.** All 30 values are the labeled figures in Vaer's published
charts. Vaer's text and chart disagree in two places. Local listings in Google
AI Mode citations are "around 58%" in the text and 50% in the chart; the chart
uses 50% and the AI Mode caption says so. The tie among cited sources is
"roughly 38%" in the text and about 37% on the chart; the caption gives both
as about 37% to 38%. The article's own text is unchanged and still quotes the
58%.

**Verification.** tsc, lint and build pass. Tested on a local production build
at 1440px and 375px: placement after the intended paragraph, no horizontal
scroll, hover and tap readouts, all 39 mobile readouts at the reserved height
so tapping does not shift the layout, all table values matched to Vaer's
charts, and the Visa chart unaffected. Keyboard focus was not re-tested on the
new view kind because the preview pane lacked window focus; it uses the same
handlers as the Visa chart. Colors pass the palette validator on the dark
surface, with one colorblind pair in the floor band, covered by the direct
labels and the tables.

**Impact.** The article's thesis, that being cited is not being chosen, becomes
something a reader can trace platform by platform, and the placement fix lets
charts sit anywhere in an article.

**Follow-ups.** Decide whether to align the article's 58% sentence with Vaer's
chart value. Watch `post_chart_view` in GA4 across both charts. Remaining
candidates are in the backlog; some need a grouped-bar or paired-bar view kind.

---

## Release 1.84 - Interactive benchmark chart in the Visa article (2026-11-08)

**What changed.** The Visa benchmark article
(`/blog/visa-agentic-commerce-benchmark-ai-shopping-failures`) gets an
interactive figure after its second paragraph, "How the 990 benchmark runs
ended". Four views, each with a headline figure, a caption and a chart: all
990 runs (57.2% passed), the 424 failures (54.0% still ended in a purchase
decision), the no-fit episodes (46 of 132, 34.8%, labeled as the author's
calculation) and repeat runs (57.2 / 41.7 / 34.2). Hover, tap or keyboard
focus on a stacked-bar segment shows its count and share. A "Show the
numbers" disclosure renders every view as a table in the server HTML, so the
figures are readable without color, without JavaScript and by search and
answer engines. The caption states that these were simulated decisions with
no checkout, payment or order placement, and links Visa's results.

**How it works.** Charts are keyed by slug in `src/lib/post-charts.ts`, the
same pattern as videos, so the figures are reviewed and versioned as code
rather than embedded in Supabase HTML. `src/components/PostChart.tsx` is the
client component; `src/app/blog/[slug]/page.tsx` splits the post after the
configured paragraph only when a chart exists, so every other post renders
exactly as before. The chart title is a styled paragraph, not an H2, so it
stays out of the article outline and table of contents. Series colors passed
the dataviz palette validator against the dark surface (#1a2a32). View
changes fire a `post_chart_view` GA4 event with the post slug and view.

**Verification.** tsc, lint and build pass. Tested on a local production
build at 1440px and 375px: no console errors (only the Vercel insights script
404s locally), no horizontal scroll, opening paragraph still above the fold
on mobile, all four views, hover, tap and keyboard readouts. The mobile
readout reserves two lines so tapping a segment does not shift the legend.

**Impact.** The article's two headline figures become something a reader can
explore, and the reusable component lets future evidence articles carry a
chart without touching post HTML.

**Follow-ups.** Watch `post_chart_view` in GA4 to see whether readers use the
views. Consider charts for future benchmark or survey articles only where the
data supports more than one view.

---

## Release 1.83 - Visa's AI shopping benchmark and the case for a stop rule (2026-11-08)

**What changed.** New E-commerce Strategy article,
`/blog/visa-agentic-commerce-benchmark-ai-shopping-failures`, "Visa's AI
Shopping Benchmark Shows Why Agents Need a Stop Rule" (1,171 body words,
1,195 with subheads). It argues that identity, shopper permission, spending
limits and payment authorization do not establish whether an agent knows
enough to act, and that agentic commerce needs a stop rule before payment.
Adds the content file, insert script, OG SVG and PNG. AI Commerce 2027 gets
one tracker row (November 5, Visa, Trust) and one sentence in Shift 05's
"seventh question" paragraph; `LAST_UPDATED` and the sitemap date move to
2026-11-08 together.

**Sourcing.** The Visa press release (November 5), the whitepaper, the
Payments Frontier results page and Visa's published results file. Every
headline figure was recomputed from that file: 990 scored runs, 566 passes
(57.2%), 229 failed purchase decisions out of 424 failures (54%), pass^3
34.2%, the hidden-factor and cost groups (70.2/44.4, 67.1/50.2). The 46 of
132 no-fit figure is labeled as the author's calculation, not a Visa
headline. Visa publishes no aggregate split between failed purchases that
violated an identified requirement and those made before every required fact
was established, and the article says so. Every purchase is described as a
simulated decision: no checkout, payment or order placement. The Trust Index
(Harris Poll for Visa, May 26 to 28, 2026) is used for context only.

**Editorial gates.** Senior-editor revisions applied: precise wording for the
54% figure, the 190-run inference removed, the Walmart limit stated without
dollar amounts, a strict-scoring limitation, a softer conclusion on payment
governance and a revised trust sentence. Meta description replaced at ship.
Zero em or en dashes, one question mark, four internal links, no Key findings
box. The proposed interactive benchmark graph was not added; it stays a
scratchpad prototype for separate evaluation.

**Impact.** TRH's agent-trust thread (Know Your Agent, NPCI, Project Swap,
Visa/BILL, Walmart) gets its first measured evidence for the layer upstream of
payment controls.

**Follow-ups.** Evaluate a reusable benchmark visualization as a separate
release. Watch for Visa's checkout and payment phases and any independent
reproduction.

---

## Release 1.82 - Mobile article reading fixes after a GA4 review (2026-11-07)

**What changed.** Three fixes to the article page on phones, refined after a
senior UX review:

- **Text sooner.** Below the `sm` breakpoint the hero featured image is
  hidden and the hero and article padding is tighter. The image is the 1200x630
  social card, too small to read at 375px, and it pushed the first paragraph
  below the fold. At 375x812 the first body paragraph moved from 1025px to
  745px. The image stays in the DOM, and from `sm` up the page is unchanged.
- **No overlapping floating buttons.** The Subscribe pill and the global
  BackToTop button were both pinned bottom right and overlapped. The pill stays
  bottom right in the thumb zone. While it is visible (below `xl`), a
  `body:has([data-floating-cta="visible"])` rule in `globals.css` lifts
  BackToTop 72px from the bottom so it stacks above the pill with right edges
  aligned. After dismissal it returns to its usual spot. A first pass moved the
  pill bottom left; the review rejected that because it covers the start of
  text lines and sits outside the right-thumb zone.
- **Pill accessibility and icon.** The pill uses a mail icon instead of a
  calendar, which read as a booking prompt. Its link and dismiss button get
  `tabIndex={-1}` while the pill is hidden, so keyboard users never land on
  invisible controls under `aria-hidden`. The link has a descriptive label
  noting it opens in a new tab, and the dismiss label names what it dismisses.

**Why.** GA4 for October 10 to November 6 showed 9 seconds average engagement
per user and a 17.96% engagement rate, but most of that is bot traffic: about
800 users on fixed screen sizes such as 1280x1200 with zero engaged sessions,
and 649 users from Singapore at 0.77% engaged. Organic Search (44% engaged, 26s
per session) and mobile (32% engaged, 22s) are the real readers, so mobile
reading got the first fixes.

**Impact.** Phone readers reach the article text one scroll sooner, and the
two floating controls no longer cover each other.

**Follow-ups (awaiting a decision, not done).** Turn on Vercel bot protection;
add a `newsletter_click` event and mark it as a GA4 key event; move homepage
"Recent research" higher on mobile; a compact mobile `/blog` list; title and
meta rewrites for low-CTR pages such as personal-agent-protocol (4,316
impressions, 0.6% CTR). The hero image `priority` preload still runs on
phones; it is a small SVG, so it is left as is.

---

## Release 1.81 - Spotify Taste Profile documentary page and three new Shorts (2026-11-07)

**What changed.** One new documentary from the daily series now has a
companion page, bringing `/videos` to 26 documentaries:

- `/videos/spotify-taste-profile-recommendations`, "Spotify Thinks It Knows
  You. What If It's Wrong?" (https://youtu.be/9kcOLozDtgU, uploaded
  2026-11-06T17:00:10-08:00, PT4M59S), AI in practice, about 790 words.

The page is written against the narration, with takeaways, chapters from the
description, the description's sources and current-standard related research.
The homepage Featured Video now points at Spotify, so the "More documentaries"
row shows Starbucks, LEGO and Amazon. Three Shorts from November 6 join the
top of `SHORTS` (55 in total): two relate to Spotify, and the Brooks AI ranking
Short has no related page. No `POST_VIDEOS` pairings were added.

**Sourcing and boundaries.** Taste Profile (Beta) from the September 23, 2026
post: U.S. Premium listeners 18 and older, after New Zealand testing, shaping
the Home feed, changes typically within a few hours. The description's
"availability may vary" is not in that post, so it is left off the page.
Playlist exclusion (February 8, 2023) and track exclusion (October 1, 2025).
Discover Weekly: 30 tracks (January 22, 2025 tips post) and more than 100
billion tracks streamed (June 30, 2025), framed as plays over ten years, not
different songs. Q3 2026 (October 22, 2026): EUR 5.0 billion revenue, EUR 672
million operating income, 306 million Premium subscribers, framed as
company-wide results and not attributed to the feature. Loud and Clear: $11B+
paid out in 2025, framed as an annual total to rights holders, not artist
take-home income; payment follows streamshare, not a fixed rate per stream.
The January 16, 2020 engineering post is treated as archival; the page follows
its "uncertain user engagement" wording for exploration, not the narration's
"unfamiliar content". The rain playlist is illustrative and not attributed to
Spotify, whose examples are white noise and sleep sounds.

**Impact.** Another recent upload gets a permanent, searchable page, and the
homepage stays current with the newest documentary.

**Follow-ups.** Consider removing "Availability may vary" from the YouTube
description, or confirm its source.

---

## Release 1.80 - Starbucks and LEGO documentary pages and seven new Shorts (2026-11-06)

**What changed.** Two new documentaries from the daily series now have
companion pages, bringing `/videos` to 25 documentaries:

- `/videos/starbucks-smart-queue-staffing-investment`, "Why Starbucks'
  $500,000,000 Bet Starts Behind the Counter" (https://youtu.be/EuTmBRY_WP0,
  uploaded 2026-11-05T16:00:13-08:00, PT5M9S), Retail strategy, about 800
  words.
- `/videos/lego-monterrey-packing-investment`, "Why LEGO Is Spending
  $400,000,000 Behind the Box" (https://youtu.be/rKvfQy9Nge8,
  2026-11-04T16:00:25-08:00, PT4M59S), Manufacturing, about 760 words.

Each page is written against the narration, with takeaways, chapters from
the description, the description's sources and current-standard related
research. The homepage Featured Video now points at Starbucks, so the "More
documentaries" row shows LEGO, Amazon and ALDI. Seven Shorts from November 3
to 5 join the top of `SHORTS` (52 in total): two relate to Starbucks, two to
LEGO and one to Amazon robots; the Steelcase and Purina AI ranking Shorts
have no related page. No `POST_VIDEOS` pairings were added.

**Sourcing and boundaries.**
- Starbucks: $500 million in additional partner hours through Green Apron
  Service (September 8, 2025 message from Brian Niccol), framed as a staffing
  investment, not an AI budget or a verified AI saving. The April 29, 2026
  post gives a broader "more than $500 million" invested in partners, noted
  on the page. Smart Queue channels from the January 29, 2026 Investor Day;
  scheduled ordering from the April 22, 2026 post (begins May 11, North
  America, availability varies). Green Dot Assist pilot in 35 coffeehouses
  (June 10, 2025). The AI tools page was updated in June 2026, so the page
  says "now describes". The 80% four-minute figure is company-reported, covers
  cafe orders only and is not credited to Smart Queue. All six Starbucks pages
  returned 403 to curl and were read in the browser.
- LEGO: more than US$400 million in Monterrey, September 24, 2026, framed as
  planned investment (construction early 2027 to 2029). The page adds release
  details not in the narration: packing hall, high bay warehouse, 62,000
  square meters, 35% capacity and about 1,300 jobs. Patent application
  January 28, 1958; "fully compatible" from the Company Profile; 2004 net loss
  of DKK 1,931 million including discontinuing activities; H1 2026 revenue of
  DKK 41.9 billion, framed as revenue and not comparable to that loss. The
  narration says the brick's walls help create the connection; LEGO's sources
  credit studs and tubes only, so the page follows the sources.

**Impact.** Two more recent uploads get permanent, searchable pages, and the
homepage stays current with the newest documentary.

**Follow-ups.** About 60 days after the first batch of daily pages, check
indexing for `/videos/` in Search Console. If many show "Crawled, currently
not indexed", reserve full pages for the strongest documentaries.

---

## Release 1.79 - Shopify's Q3 AI shopping disclosures as an evidence audit (2026-11-04)

**What changed.** New evidence-audit article,
`/blog/shopify-ai-shopping-traffic-orders-catalog-data` (E-commerce
Strategy), "Shopify's AI Shopping Data Separates Performance From Scale",
meta title "Shopify AI Traffic and Order Growth: What the Q3 Data Shows".
1,189 source-body words, 1,228 with subheads. Four internal links (/geo,
Google AI Mode product data test, Shopify WebMCP checkout, BCG GEO revenue
audit), eight external links, no Key findings box. OG image pulls the
verbatim line "Consistent is not the same as caused." AI Commerce 2027
unchanged: its "unproven" line still holds, and agent-initiated orders as a
share of total orders remain undisclosed. No sitemap code change (blog posts
come from Supabase). No `POST_VIDEOS` pairing.

**Sourcing and boundaries.** Q3 investor presentation, per the senior
editor's reading: AI traffic to merchant storefronts up 2.6 times, orders
originating from AI searches up 3.3 times, AI-referred sessions converting
64% better than organic search, new-buyer order rate twice other online
channels, sourced from Shopify global search API usage. The deck returned 403
to every automated read, so it was not read directly for this release.
Call-only figures (3x product pages, Catalog 2x general AI search, 74% and
three-quarters outside the top 100, "the volume is still small", delegated
purchasing) match in two transcripts and were not checked against webcast
audio. Press release and 10-Q carry no AI commerce metrics. The article does
not treat the Catalog result as causal, does not derive conversion from the
order and traffic multiples, and does not call the 50%, 80% and 64%
comparisons a trend.

**Impact.** Sets a dated reference point for reading Shopify's AI metrics,
separating direction, comparative performance and scale.

**Follow-ups.** March article `shopify-agentic-merit-based-shopping` needs a
contextual update, not a correction: a dated note giving the 14x window
(January 2025 to January 2026) and saying it is not comparable with later
quarterly figures, plus a check of the "agent-sourced" label and the "told
Retail Brew" attribution. Not applied in this release. Watch for Shopify
disclosing AI's share of GMV.

---

## Release 1.78 - Amazon robots and ALDI documentary pages and four new Shorts (2026-11-03)

**What changed.** Two new documentaries from the daily series now have
companion pages, bringing `/videos` to 23 documentaries:

- `/videos/amazon-robots-deepfleet-warehouse-traffic`, "Amazon Has 1,000,000
  Robots. Who Directs the Traffic?" (https://youtu.be/tws-eRJddIE, uploaded
  2026-11-03T16:00:15-08:00, PT5M7S), Delivery and logistics, about 770
  words.
- `/videos/aldi-quarter-cart-business-model`, "ALDI Gives Your Quarter Back.
  Here's the Real Business." (https://youtu.be/Q_1sqwT2DH8,
  2026-11-02T16:00:07-08:00, PT5M15S), Retail strategy, about 870 words.

Each page is written against the narration, with takeaways, chapters from
the description, the description's sources and current-standard related
research. The homepage Featured Video now points at the Amazon video, so the
"More documentaries" row shows ALDI, Costco and Hershey. Four Shorts from
November 2 and 3 join the top of `SHORTS` (45 in total); the Amazon Short
and both ALDI Shorts relate to their documentaries, and the Breville AI
ranking Short has no related page. No `POST_VIDEOS` pairings were added.

**Sourcing and boundaries.**
- Amazon: Kiva agreement of approximately $775 million in cash (March 19,
  2012 press release), framed as an acquisition price, not total robotics
  spend. One millionth robot and DeepFleet from Amazon's June 30, 2025
  announcement; the 10% figure is Amazon's claim for robot fleet travel
  efficiency, not a delivery cost saving. Congestion from Amazon Science
  (May 24, 2022); task assignment and congestion routing from Amazon Science
  (August 11, 2025). OSHA ergonomics settlement (December 19, 2024; dol.gov
  read in the browser after a 403 to curl) and Amazon's reported 34%
  five-year RIR improvement, attributed to Amazon. Footage scope (BRS2
  Swindon, March 2025, different stations, illustrative animations) carried
  into the credits.
- ALDI: $9 billion five-year U.S. investment through 2028, more than 180
  stores in 2026 and a 3,200-store goal (January 12, 2026 release), framed
  as a commitment, not spend or cart revenue. "More than 90%" exclusive
  brands from the product page; the March 2, 2026 Maine release says
  "nearly 90%", noted on the page. The narration's cart and shipping box
  explanations are not on the pages cited in the description, so three
  ALDI pages are added and marked as not cited in the video: the Maine
  release (cart and self-bagging rationale), ALDI History (items displayed
  in original shipping boxes to save on restocking) and the Supplier FAQs
  (Display Ready Case). Online prices may be higher to cover personal
  shopping or delivery (ALDI Support).

**Impact.** Two more recent uploads get permanent, searchable pages, and the
homepage stays current with the newest documentary.

**Follow-ups.** None.

---

## Release 1.77 - Homepage "More documentaries" row (2026-11-02)

**What changed.** The homepage Featured Video section now carries a "More
documentaries" row under the featured card: the next three documentaries in
`VIDEOS` (newest first, excluding the featured one), each with thumbnail,
duration, topic and H1, linking to its companion page. A link beside the row
heading reads "All 21 documentaries and 41 Shorts" and goes to `/videos`;
both counts come from `VIDEOS.length` and `SHORTS.length`, so they update
with every new page or Short. The section's aria-label changes from
"Featured video" to "Documentaries". Clicks reuse the existing
`featured_video_click` and `videos_index_click` events with
`location: 'homepage_more'`.

**Why.** With a new documentary most days, the featured slot moves on within
24 hours, and the previous pages dropped off the homepage entirely. The row
keeps the last few uploads one click away.

**Impact.** More internal links from the homepage to recent companion pages
and to `/videos`. No new routes, no data changes.

**Follow-ups.** None.

---

## Release 1.76 - Four missing documentary companion pages and five new Shorts (2026-11-02)

**What changed.** A channel audit against the uploads list found four
documentaries from the daily series without companion pages; all four now
have one, bringing `/videos` to 21 documentaries:

- `/videos/costco-membership-fee-hot-dog`, "Why Costco Wants You to Remember
  $1.50" (https://youtu.be/ZM6s0gP7Rm0, uploaded 2026-11-01T16:00:35-08:00,
  PT5M9S), Retail strategy, about 740 words.
- `/videos/hershey-cocoa-halloween-candy-prices`, "Why Cheaper Cocoa Hasn't
  Made Halloween Candy Cheaper" (https://youtu.be/aDa_hBaS7NM,
  2026-10-31T16:00:17-07:00, PT5M35S), Retail strategy, about 700 words.
- `/videos/schaeffler-humanoid-robot-actuators`, "Robots Are Building Robot
  Parts. Who Gets Paid?" (https://youtu.be/sc0bkdImVrg,
  2026-10-28T16:00:36-07:00, PT4M7S), Manufacturing, about 640 words.
- `/videos/softbank-abb-robotics-acquisition`, "SoftBank's $5.4 Billion Robot
  Bet: Why Is ABB Selling?" (https://youtu.be/yRjoUPE7f3E,
  2026-10-22T16:00:23-07:00, PT5M7S), AI in practice, about 750 words.

Each page is written against the narration, with H1 matching the YouTube
title, takeaways, chapters from the description, the description's sources
and current-standard related research. The homepage Featured Video now
points at the Costco video. Five Shorts from October 31 and November 1 join
the top of `SHORTS` (41 in total); the two Costco Shorts and the Hershey
Short relate to their documentaries, and two existing Shorts gain a related
page ("Cocoa Got Cheaper" to Hershey, "Why Picking Up Clothes Is So Hard for
Robots" to SoftBank and ABB). No `POST_VIDEOS` pairings were added.

**Sourcing and boundaries.**
- Costco: FY2026 10-K ($5,907 million membership fees, up 11%; 92.3% U.S.
  and Canada renewal, 89.8% worldwide, trailing measure; fewer than 4,000
  active items per warehouse; pallet displays reduce labor). The video says
  "around 4,000 items" from Costco's membership hacks page; the page uses
  the 10-K wording. Fee change $60 to $65 effective September 1, 2024; hot
  dog price since 1985 per Historical Highlights. YouTube serves the title
  "Why Costco Wants You to Remember $1.50" (watch page, oEmbed, RSS); some
  browser sessions show "Costco's $1.50 Hot Dog Is Selling More Than Lunch",
  which looks like a title test. The page uses the served title.
- Hershey: World Bank monthly cocoa, Q3 2026 average $5.83/kg vs Q3 2025
  $7.33/kg (down 20.5%); BLS CUUR0000SEFR02 September 2026 229.543 vs
  213.101 (up 7.7%); Q2 10-Q (NA Confectionery $2,173.6 million, up 4.2%,
  price about 14%, volume about 10% lower, "driven primarily by price
  elasticity"; 3- to 24-month hedging). Survey 67% of parents bought in
  summer; more than 20 innovations. Added Hershey's October 29, 2026 Q3
  release (NA Confectionery up 1.6%, price 13 points, volume down 11), marked
  as not cited in the video.
- Schaeffler: October 13 update (approximately EUR400 million humanoid
  robotics orders, two new Greater China customers in Q3); October 20
  Taicang release (six humanoids, five stations, joint modules including
  linear and rotary actuators); Hexagon August 19 (at least 1,000 AEON
  planned "in the coming years"; Schaeffler supplies actuators) and
  October 15 (Humanoid Gym, Erlangen). ECB rate 1.1193 on October 23, 2026
  gives $447.7 million, shown as about $450 million.
- ABB: divestment release ($5.375 billion enterprise value, 2024 revenue
  $2.3 billion, about 7,000 people, spin-off plan dropped, "limited business
  and technology synergies"); Q3 2026 report (closing expected Q4 2026,
  triple-digit data center order growth). The Shanghai factory link in the
  YouTube description no longer loads on new.abb.com; the page cites the
  same release on abb.com. Auburn Hills is described only as headquarters
  and manufacturing; the narration's demonstrations and training detail was
  not in the release text checked.

**Follow-ups.** Update the SoftBank and ABB page when the deal closes.

---

## Release 1.75 - BCG's GEO revenue claim as an evidence audit (2026-11-01)

**What changed.** New evidence-audit article,
`/blog/bcg-geo-revenue-growth-evidence` (GEO & SEO), "BCG Gives GEO a
Revenue Number. It Is Not Yet a Benchmark", meta title "BCG Says GEO Lifts
Revenue 1% to 5%. What Is Missing?". 1,194 source-body words, four internal
links (Search Console generative AI report, NIQ and Similarweb measurement,
Google UCP Analytics, /geo), three external BCG links, an eight-step pilot
design, no Key findings box. OG image pulls the verbatim line "GEO
credibility will not come from increasingly precise-looking percentages."
AI Commerce 2027 unchanged; no sitemap code change (blog posts come from
Supabase).

**Sourcing and boundaries.** BCG, "Are CPG Companies Ready for Agentic
Commerce?" (October 30, 2026): 1% to 5% incremental revenue for companies
piloting GEO ("an average of 1%-5%" in the key takeaways), 3% to 10% revenue
growth for owned agents and ecosystem integration combined, and an estimated
media ROI uplift of up to 50%. No sample, baseline, control, period,
definition of incremental or cost is disclosed; the three exhibits contain no
revenue data. The luxury case reports citations and traffic only. BCG and The
Consumer Goods Forum board brief (June 24, 2026; n=39 CPG and retail
executives, April 2026): 53% do not formally measure consumer AI ROI, pilots
lack baselines or scale thresholds, GEO and agentic commerce value "Too early
to tell"; it contains neither the 59% readiness figure nor the GEO revenue
ranges. The article does not treat the ranges as independently verified or
causal, and says BCG may hold client results it cannot publish.

**Follow-ups.** Watch for a BCG methodology note or a controlled GEO revenue
study. Unresolved and kept out of the article: the October article's 80%
consumer figure cites a "December 2025 GenAI Consumer Survey" that the linked
January methodology does not describe. No existing article needed a
correction.

---

## Release 1.74 - Spirit Halloween video companion page and four new Shorts (2026-10-31)

**What changed.** New companion page, `/videos/spirit-halloween-seasonal-stores`,
for "Why Spirit Halloween Keeps Taking Over Dead Stores"
(https://youtu.be/wvDNgTh9QFk): H1 matches the YouTube title, search title
"How Spirit Halloween's Pop-Up Store Business Works", about 740 words written
against the narration, five takeaways, nine timestamped chapters, five
sources, an inline link to the DoorDash and Instacart article, and related
research from current-standard articles only. VideoObject from verified
YouTube values (uploadDate 2026-10-30T16:00:12-07:00, duration PT7M0S).
Topic "Retail strategy". The homepage Featured Video now points at this
video. Four Shorts from October 30 and 31 join the top of `SHORTS` (36 in
total); the two Spirit Shorts relate to the new page.

**Sourcing and boundaries.** NRF (September 22, 2026): $13.5 billion forecast
for total U.S. Halloween spending, up from a record $13.1 billion; not Spirit
revenue. Spirit leasing page: about three-month leases, ideally mid-July to
mid-November, kick-out clause if a permanent deal is secured by June, about
35,000 people within 3 to 5 miles, 25,000 cars a day, 5,000 to 50,000 square
feet. Spirit hiring release (June 11, 2026): more than 52,000 associates,
more than 1,500 locations. Spirit blog: store sales November 1 and 2, stores
close a few days after Halloween, website open all year. PR Newswire
(October 8, 2026): Spirit Christmas third season, 44 locations, 15 states.
Two narration details are not repeated on the page: the photo source
(Wikimedia, Dan Keck, September 27, 2023) identifies the Reynoldsburg, Ohio
building as a former Babies "R" Us, not a Toys "R" Us, and the opening claim
that the toured building "used to sell furniture" could not be verified (the
footage is titled as an abandoned event center).

**Follow-ups.** None.

---

## Release 1.73 - DoorDash and Instacart video companion page and seven new Shorts (2026-10-30)

**What changed.** New companion page, `/videos/doordash-instacart-acquisition`,
for "DoorDash's $17B Instacart Deal Is Really About AI's Hardest Job"
(https://youtu.be/r9WhkOkaFd4): H1 matches the YouTube title, search title
"DoorDash Instacart Deal: Why AI Still Needs Fulfillment", about 730 words
written against the narration, five takeaways, eight timestamped chapters,
four sources, an inline link to the DoorDash and Instacart article, and
related research from current-standard articles only. VideoObject from
verified YouTube values (uploadDate 2026-10-29T16:00:29-07:00, duration
PT4M7S). Topic "Delivery and logistics". The homepage Featured Video now
points at this video. Seven Shorts from October 28 and 29 join the top of
`SHORTS` (32 in total); the two DoorDash Shorts relate to the new page.

**Sourcing and boundaries.** Same primary sources as Release 1.72: joint
release (Instacart newsroom copy, as cited in the video), DoorDash Q3 letter,
merger 8-K and Instacart 10-K. The page calls the deal proposed and pending
throughout, labels the $500 million figure a multi-year target net of
investments, and attributes the 99% DashMart accuracy figure to DoorDash.

`POST_VIDEOS` pairs `doordash-instacart-physical-layer-ai-commerce` with this
video (approved by Robert), so the article shows the byline link and the
end-of-article documentary card.

**Follow-ups.** None.

---

## Release 1.72 - DoorDash, Instacart and the physical layer of AI commerce (2026-10-29)

**What changed.** New authority/thesis article,
`/blog/doordash-instacart-physical-layer-ai-commerce` (E-commerce Strategy),
"DoorDash Is Buying Instacart to Win the Physical Layer of AI Commerce", meta
title "DoorDash, Instacart and the Physical Layer of AI Commerce". 1,112
source-body words, four internal links (DoorDash discovery, Instacart Cart
Assistant, AI Commerce 2027, Carrot Ads as infrastructure), five primary-source
external links (DoorDash release, DoorDash Q3 letter, Instacart 10-K, Instacart
Q3 release, merger 8-K), no Key findings box. OG pull quote, verbatim: "An
assistant can work out what someone wants. It cannot pick the avocado." AI
Commerce 2027 gains an Operating layer tracker row dated 2026-10-29 (a
definitive agreement, not a completed acquisition) and two Shift 08 sentences:
one in evidence, one in unproven. `LAST_UPDATED` and the sitemap date were
already 2026-10-29 from Release 1.71.

**Sourcing and boundaries.** Merger 8-K (agreement signed October 28): $65.00
per share, at least 75% cash, Instacart stockholder approval, HSR, Canada and
Israel; outside date 12 months with up to four three-month antitrust
extensions; $1.25 billion antitrust reverse termination fee; $650 million
Instacart termination fee; about 19% of Instacart voting power committed.
Joint release: close expected at the end of 2027 or the first half of 2028,
separate and independent until then, brand, app and enterprise technology
retained, single-membership and 50,000-store benefits proposed, open
platform with no grocery exclusivity. DoorDash Q3 letter: "Atoms vs Bits",
DashMart 99%+ accuracy and 10+ minutes faster (company figures), multi-year
path to $500 million+ net synergies with more than 100% reinvested in year
one. MCP connector described as announced with a beta waitlist from
September 30, no usage published. No combined AI product announced.

**Follow-ups.** Update the tracker when the S-4 and proxy are filed, at the
Instacart vote, at HSR clearance and at closing or termination.

---

## Release 1.71 - Shopify AI Knowledge Base and ecommerce GEO article (2026-10-29)

**What changed.** New authority/thesis article,
`/blog/shopify-ai-knowledge-base-ecommerce-geo` (GEO & SEO), "Shopify's AI
Knowledge Base Shows What Ecommerce GEO Actually Requires", meta title
"Shopify AI Knowledge Base: What Ecommerce GEO Requires". 1,190 source-body
words, four internal links (product data as shared infrastructure, Shopify
WebMCP, /geo, agentic storefronts as a platform default), ten external
primary-source links, no Key findings box. OG image pulls the verbatim line
"What the merchant controls is the fact, not the sentence." AI Commerce 2027
gains a Software interface tracker row dated 2026-10-26; `LAST_UPDATED` and
`STATIC_LAST_MODIFIED.aiCommerce2027` move to 2026-10-29. No shift text
changed.

**Sourcing and boundaries.** Shopify changelog (October 26, 2026): knowledge
base built into Sales channels > Agentic, replacing the Knowledge Base app
(launched May 16, 2025; unavailable after January 15, 2027). Help Center:
source of truth for non-product information, scanned facts unpublished until
published, admin-linked facts published on creation, approval-only suggested
updates, field-level publishing, one source and multiple references per
field, rescan up to 48 hours. Catalog mapping (title and description sources,
compare-at as `list_price` in UCP only when higher, custom variant grouping)
and Catalog's own "doesn't guarantee" language. Developer docs: Storefront MCP
catalog and cart tools removed; policy and FAQ questions use Ask MCP
`ask_business` on `/api/ucp/mcp`, a declared draft UCP capability. The
article states no fixed fact cap or migration boundary (Help Center and
changelog conflict) and names no third-party channel as querying the
knowledge base.

**Follow-ups.** Watch whether Ask leaves draft status and whether any AI
channel says it queries the knowledge base. No existing article needed a
correction.

---

## Release 1.70 - Top documentary link on blog posts; On added to "AI Won't Fix Broken Work" (2026-10-28)

**What changed.** `/blog/ai-wont-fix-broken-work` now ends with two
documentary cards: Domino's turnaround (unchanged) and the new On LightSpray
page. `POST_VIDEOS` values are now arrays of companion page slugs, so a post
can carry more than one documentary; `videoForPost` became `videosForPost`,
and `RelatedVideoCard` takes `videos` and renders a list under "Related
documentaries" when there is more than one. Every other post is unchanged.

Every paired post also gains a "Related documentary, N min" link in the
byline row (after the reading time), pointing at its first documentary's
companion page. On phones it wraps to its own line with a 36px tap target,
and the separator dot before it is hidden below the sm breakpoint. Clicks
from the two placements are now told apart: `related_video_click` carries
`location: blog_post_byline` (top) or `blog_post_end` (card; was
`blog_post` in Release 1.68).

**Why.** Requested by Robert. On redesigned the shoe upper around a new
production method instead of automating the old sequence, which is the
post's argument. The end card reaches only readers who finish the post, and
phones have no sidebar, so the byline link gives every reader one way to the
video without moving the article down or adding a box to the body.

**Follow-ups.** After a few weeks, compare `related_video_click` by
`location` (byline versus end) and check GA4 scroll depth on paired posts.

---

## Release 1.69 - On LightSpray video companion page and two new Shorts (2026-10-28)

**What changed.** New companion page,
`/videos/on-lightspray-running-shoe-manufacturing`, for "Why On Is Spraying
Its Running Shoes" (https://youtu.be/aoYU4ZRP1CE): H1 matches the YouTube
title, search title "On LightSpray: Why On Is Spraying Its Running Shoes",
about 820 words written against the narration, five takeaways, five
timestamped chapters, six sources, related research from current-standard
articles only, inline links to the Intel and AI payback documentaries.
VideoObject from verified YouTube values (uploadDate
2026-10-27T16:00:10-07:00, duration PT4M44S). Topic "Manufacturing". The
homepage Featured Video now points at this video. Two Shorts from October 27
join the top of `SHORTS` (25 in total): "This Running Shoe Started With a
Glue Gun" (related to the new page) and "Why McDonald's Is Showing You Car
Insurance" (no related documentary).

**Sourcing and boundaries.** On press releases: LightSpray launch (July 15,
2024; glue-gun origin, about three minutes, automated ink-jet branding, about
200 steps in traditional upper production); Zurich facility (July 3, 2025;
four robots; four years and about 20 people to product maturity); Busan
(February 25, 2026; 32 robots; 30-fold capacity increase in 2026; Cloudmonster
3 Hyper); Investor Day (September 22, 2026; at least CHF 5.6 billion net
sales in 2029, approaching USD 7 billion at current FX). Q2 2026 results
(August 11, 2026): group gross profit margin 65.4%, full-price discipline and
DTC growth. The page states that capacity is not sales, the margin is not a
LightSpray margin, the 2029 figure is a company-wide target, and On has not
disclosed LightSpray factory economics. No `POST_VIDEOS` pairing added.

**Follow-ups.** None.

---

## Release 1.68 - Related documentary card on blog posts (2026-10-28)

**What changed.** Ten blog posts now end with a "Related documentary" card,
after the closing question and before Related Research. It shows the video
thumbnail, the companion page H1 and dek, the duration and a "Watch the
documentary" link to `/videos/[slug]`. Pairings are hand-picked in
`POST_VIDEOS` (src/lib/videos.ts), at most one video per post; every other
post renders nothing. New component `RelatedVideoCard`. Clicks fire
`related_video_click` (`video_slug`, `location: blog_post`).

| Post | Documentary |
|---|---|
| kroger-ecommerce-operating-model | walmart-jet-acquisition |
| walmart-people-led-tech-powered-operating-model | walmart-jet-acquisition |
| albertsons-ai-planning-task-depth | ikea-billie-ai-reskilling |
| ai-wont-fix-broken-work | dominos-turnaround |
| noibu-ai-agents-closed-loop-ecommerce | ai-business-roi-payback |
| uber-chatgpt-work-enterprise-ai-adoption | ai-business-roi-payback |
| ai-checkout-interface-commerce-infrastructure | fedex-overnight-delivery-promise |
| retailers-ai-traffic-customer-ownership | royal-caribbean-sandals-vacation-strategy |
| walmart-sparky-ai-personalization-pricing-governance | chatgpt-workout-plan-trust |
| anthropic-project-swap-agentic-commerce-shopper-preferences | chatgpt-workout-plan-trust |

**Why.** Readers who finish a post on one idea get the documentary that shows
it in a real operation, and each companion page gains a link from the post
most relevant to it. The card links rather than embeds: no player weight on
posts, and the companion page stays the single page Google treats as the
video's home. Pairings are not derived automatically from the videos'
`related` lists, because that reverse mapping is noisy (one post would get
nine videos). Pre-July 2026 posts are excluded until the legacy content
review. No article text or Supabase rows changed.

**Follow-ups.** Add a pairing when a new documentary genuinely extends a
current post. Compare `related_video_click` by post after a few weeks.

---

## Release 1.67 - "Read the summary" jump link on video pages (2026-10-27)

**What changed.** Every `/videos/[slug]` page gains a "Read the summary" link
in the byline row under the dek, next to the publish date and duration. It
jumps to the Key takeaways box (now `id="summary"`, with `scroll-mt-24` so the
sticky header does not cover it). Clicks fire a GA4 event,
`summary_jump_click` (`video_slug`, `youtube_id`, `location: hero`). On
phones the link has a 36px tap target without changing the row's layout.

**Why.** Readers who prefer text can reach the summary in one tap, while the
player stays the first large element on the page. Moving the takeaways above
the player was considered and rejected: Google indexes a page for video
results only when the video is prominent and the main content, and five
bullets would push the player down by roughly 400px, below the first screen
on phones.

**Follow-ups.** Register `location` and `video_slug` as GA4 custom dimensions
if not already done, and compare `summary_jump_click` against
`watch_on_youtube_click` after a few weeks.

---

## Release 1.66 - The RealReal and Meta Muse inventory-holds authority article (2026-10-27)

**What changed.** New authority/thesis article,
`/blog/realreal-meta-muse-ai-agent-inventory-holds`: a reported Meta Muse test
that repeatedly renewed The RealReal's 20-minute cart holds on one-of-one
listings without a purchase, and The RealReal's response, read as evidence
that agent permissions must cover discovery, account access, cart actions,
reservations and purchase separately. H1 "The RealReal Shows Why AI Shopping
Permissions Must Begin Before Checkout"; search title "AI Shopping Agents and
Cart Holds: Lessons From The RealReal". 1,122 words excluding the H1 (1,089
prose only), four internal links, six external sources linked once each. No
Key findings box (thesis convention).

**Boundaries.** The reporter instructed Muse to re-add the items; nothing was
bought. The pattern is described as resembling OWASP's Denial of Inventory,
not classified as an attack. The RealReal's 2023 terms bar robots and
interference with other users, but the company did not say Muse broke them.
The RealReal made login, cart and checkout harder for all agents while
keeping discovery open; it did not announce a five-part permission model.
Meta's conclusions are limited to what it has published. Operator controls
are labeled as implications, not announced features.

**AI Commerce 2027.** One tracker row (2026-10-26, The RealReal, Trust,
"Company statement reported by The Verge"). No text change. `LAST_UPDATED`
and the sitemap date move to 2026-10-27.

---

## Release 1.65 - TOMRA video companion page and two new Shorts (2026-10-27)

**What changed.** New companion page, `/videos/tomra-bottle-recycling-business`,
for "Why Your Empty Bottle Is Big Business for TOMRA"
(https://youtu.be/ZdP0T80z2Cw): H1 and search title match the YouTube title,
about 760 words written against the narration, five takeaways, six
timestamped chapters, six sources, related research from current-standard
articles only. VideoObject from verified YouTube values (uploadDate
2026-10-26T16:00:37-07:00, duration PT5M44S) with six `Clip` chapters. Topic
"Energy and infrastructure". The homepage Featured Video now points at this
video. Two Shorts from October 26 join the top of `SHORTS` (23 in total), with
no related documentary.

**Sourcing and boundaries.** TOMRA Q3 2026 report (October 23): revenue 366
MEUR, about $410 million at 1.1193, up 20%; waste recovery and plastics
recycling markets "soft"; Horizon EBITA -1.5 MEUR (about $1.7 million) on
higher Feedstock disposal costs, one segment, not the group result.
Collection sells, leases and services machines; Material Recovery operates on
the US East Coast and in Canada. UK letter of intent (October 21, 2026): about
2,000 potential installations for an unnamed retailer, deliveries from 2027.
England and Northern Ireland deposit scheme in force October 1, 2027. ROAF
(2022): 16 AUTOSORT units, 40 tonnes an hour, built by STADLER. GAINnext:
deep-learning classification, no numeric purity figures. Founding: Petter and
Tore Planke, Asker, 1972.

**Follow-ups.** None.

---

## Release 1.64 - Eleven new Shorts and a show-all toggle on /videos (2026-10-26)

**What changed.** The eleven Shorts published October 21 to 25 join the top of
`SHORTS` (21 in total), with titles, upload dates and durations from each
watch page and local 540x960 vertical thumbnails. Two carry `related` links
where the match is genuine: "Why Intel Asked Washington for a Robot
Exception" on the Intel page (fab transport robots), and "Why Picking Up
Clothes Is So Hard for Robots" on the AI return on investment page (ABB
Fashion Inductor). `ShortsRow` gains an optional `initialCount`; `/videos`
shows the ten newest and puts the rest behind a native `<details>` "Show all
21 clips" toggle, so every card stays in the HTML. Companion pages are
unchanged.

**Why.** Every current-series video should be on the site, and 21 cards in a
grid made the Shorts section about 2,100px tall at laptop width, roughly 40%
of the page. Collapsed, it is about 1,050px.

**Scope.** Older Shorts from the seller and motivational period stay off, as
decided in Release 1.54.

---

## Release 1.63 - IKEA Billie and reskilling video companion page (2026-10-26)

**What changed.** New companion page, `/videos/ikea-billie-ai-reskilling`, for
"IKEA's AI Saved $14 Million. What Happened to Its People?"
(https://youtu.be/I0YKeY9Of2M): H1 and search title "IKEA's Billie Chatbot:
AI Savings and 8,500 Reskilled Workers", about 740 words written against the
narration, five takeaways, nine timestamped chapters, seven sources, related
research from current-standard articles only. VideoObject from verified
YouTube values (uploadDate 2026-10-25T16:00:33-07:00, duration PT4M55S) with
nine `Clip` chapters. Topic "AI in practice". The homepage Featured Video now
points at this video.

**Sourcing and boundaries.** Ingka (June 29, 2023): Billie rolled out in FY21,
resolved about 47% of enquiries it received 2021 to 2023, nearly EUR 13
million in savings so far, 8,500 call center co-workers reskilled. About $14
million uses the ECB reference rate of 1.0938 on June 29, 2023. Ingka's FAQ:
411 IKEA stores, around 87% of IKEA sales (added for "largest retailer"). IKEA
US Interior Design Service (April 11, 2023): $99, questionnaire, three virtual
sessions, floor plan, 3D renderings, product list. IKEA US FY25: remote sales
passed $100 million, more than 73,000 customers met planning experts; channel
revenue, not profit attributable to Billie. Ingka (March 19, 2026): 800 Group
Functions roles may become redundant, with no link to Billie or AI.

**Follow-ups.** None.

---

## Release 1.62 - AI return on investment video companion page (2026-10-25)

**What changed.** New companion page, `/videos/ai-business-roi-payback`, for
"AI Works. So Why Doesn't the Business Make More Money?"
(https://youtu.be/YcuKF1APDBU): H1 and search title "Why AI That Works
Doesn't Always Make a Business More Money", about 1,150 words written against
the 13-minute narration, five takeaways, seven timestamped chapters, four
sources, related research from current-standard articles only (including the
Uber adoption article). VideoObject from verified YouTube values (uploadDate
2026-10-24T16:00:01-07:00, duration PT13M26S) with seven `Clip` chapters.
Topic "AI in practice". The homepage Featured Video now points at this video.

**Sourcing and boundaries.** Deep Inventory Management (2022, section 9.4):
10,000 products, 26 weeks, about 12% inventory reduction in units, revenue
change not statistically significant; Amazon-affiliated authors. Retail field
experiments (arXiv v6, June 2026): 16.3% sales lift against a
support-unavailable message, no significant difference against human replies
(Table C1), larger lift for AI with human escalation. ABB (October 15, 2026):
"up to 75%" less engineering and commissioning effort. Klarna 2025 20-F:
about $59 million in AI cost savings; customer service and operations expense
$207 million versus $203 million. The $60,000 store case is fictional and
labeled as such; its arithmetic was checked.

**Follow-ups.** None.

---

## Release 1.61 - Uber ChatGPT Work enterprise AI adoption article (2026-10-24)

**What changed.** New authority/operator-lessons article,
`/blog/uber-chatgpt-work-enterprise-ai-adoption`, in Digital Transformation:
Uber's October 22 company-wide rollout of ChatGPT Work read through five
stages (access, adoption, workflow, governance, outcome). H1 "Uber Is Giving
30,000 Employees ChatGPT. Access Is Not Adoption."; search title "Uber ChatGPT
Work Rollout: Access Is Not Adoption". 1,230 words excluding the H1 (1,193
prose only), four internal links, six external sources linked once each.

**Boundaries.** ChatGPT Work is available to more than 30,000 employees, not
used by them; no adoption, productivity, quality, cost or ROI figures were
disclosed, and Uber and OpenAI say outcomes will be reported later. Pilot
details (80% non-engineers, use cases, 30-engineer AI pods) are TechCrunch's
reporting from Uber's VP of engineering. Uber's MCP Gateway, agent identity
architecture and Legal Redlining Agent are presented as separate systems; no
source says ChatGPT Work uses them. The legal agent's 91% accuracy figure is
noted as undefined in Uber's post. Uber's September job cuts are not
mentioned; no source links them to the rollout.

**AI Commerce 2027.** No change: workforce knowledge work, not commerce.

---

## Release 1.60 - Royal Caribbean and Sandals video companion page (2026-10-24)

**What changed.** New companion page,
`/videos/royal-caribbean-sandals-vacation-strategy`, for "Royal Caribbean's $3
Billion Bet Beyond the Cruise" (https://youtu.be/RA8mlCB8VbE): H1 and search
title "Royal Caribbean's Sandals Deal: Selling More of the Vacation", about 750
words written against the narration, five takeaways, nine timestamped
chapters, six sources, related research from current-standard articles only.
VideoObject from verified YouTube values (uploadDate
2026-10-23T16:00:00-07:00, duration PT5M8S) with nine `Clip` chapters. Topic
"Retail strategy". The homepage Featured Video now points at this video.

**Sourcing and boundaries.** About $3 billion for a 50% equity interest in
Sandals and Beaches Resorts (September 23, 2026), closing expected early 2027
subject to approvals; described as proposed, not completed. 2025 passenger
ticket revenue $12.5 billion and onboard and other $5.4 billion of $17.9
billion total, group-wide and not profit. Nearly 50% of 2025 onboard revenue
booked pre-cruise, 90% of that through digital channels (January 29, 2026
results). About $4.7 billion of 2026 capital expenditures (July 28, 2026),
separate from the Sandals deal; Q2 revenue up 6% while net income fell. CocoCay
inclusions and upgrades checked on Royal Caribbean's page; the Paradise Island
day pass is sourced to Royal Caribbean's own guide, added because the video
description does not cite it.

**Follow-ups.** None.

---

## Release 1.59 - Meta Muse shopping demand authority article (2026-10-23)

**What changed.** New authority/thesis article,
`/blog/meta-muse-shopping-agent-commerce-adoption`: what Meta's first Muse
shopping metrics (Q3 2026 earnings call, October 21) prove about consumer
demand for agentic commerce, and why merchant acceptance is now the
constraint. H1 "Meta Muse Has Shopping Demand. Retailer Permission Is Now the
Constraint"; search title "Meta Muse Shopping Data Shows Demand for AI
Agents". 1,165 words excluding the H1 (1,133 prose only), four internal links,
seven external sources linked once each. No Key findings box (thesis piece).

**Boundaries.** Every figure is company-reported. 10 million is setups, not
active users; the shopping share is over 25% of weekly actives, a base Meta
did not disclose; the over-$200 average includes travel. No purchase count,
transaction volume or GMV. Transaction fees are planned: Meta's CFO said Muse
is monetized only through subscriptions today. Stripe's 38x has no baseline.
Plaid supplies account data, not purchase processing. Every purchase described
by Meta and Stripe requires the person to approve the total.

**AI Commerce 2027.** One tracker row (2026-10-21, Meta, Measurement). The
protected sentence is unchanged: no platform publishes agent-initiated
transaction volume. Correction: the counterargument on selective integrations
said Walmart keeps outside agents off Walmart.com, which the Agent Gateway
announcement (Release 1.57) made outdated; it now reflects the gateway.
`LAST_UPDATED` and the sitemap date move to 2026-10-23.

---

## Release 1.58 - Microsoft and Three Mile Island video companion page (2026-10-22)

**What changed.** New companion page,
`/videos/microsoft-three-mile-island-nuclear-restart`, for "Why Microsoft Is
Betting 20 Years on Nuclear Power" (https://youtu.be/mekMrwjYSlg): H1 and
search title "Microsoft and Three Mile Island: Why a 20-Year Buyer Matters",
about 710 words written against the narration, five takeaways, eight
timestamped chapters, seven sources, related research from current-standard
articles only. VideoObject from verified YouTube values (uploadDate
2026-10-21T16:00:14-07:00, duration PT5M22S) with eight `Clip` chapters. New
`VIDEO_TOPICS` entry, "Energy and infrastructure", since none of the four
existing topics fit. The homepage Featured Video now points at this video.
The site image is a frame from the video (archival Three Mile Island photo
labeled customer Microsoft, owner Constellation) instead of the YouTube
thumbnail, whose Microsoft logo above "$1.6B" could read as Microsoft's price.

**Sourcing and boundaries.** $1.6 billion is Constellation's 2024 restart
estimate (Q3 2024 results), not Microsoft's price. The $1 billion DOE loan
(closed November 2025) is financing, not an added cost. "20-year fixed-price
off-take agreement for plant's full output" is from Constellation's September
20, 2024 investor presentation (SEC 8-K exhibit); neither that nor the $1.6
billion figure appears in the announcement the video description cites, so
both documents are added as sources. Microsoft's price is undisclosed. The
2027 restart is a company target (August 2026 update; 2028 in 2024), and the
NRC record still lists the restart license changes under review. The Google
and Constellation 890 MW agreement (October 6, 2026) is described as a
separate project.

**Follow-ups.** None.

---

## Release 1.57 - Walmart Agent Gateway authority article and March correction (2026-10-22)

**What changed.** New authority/thesis article,
`/blog/walmart-agent-gateway-agent-profiles`: Walmart's October 21
announcement of Agent Profiles, an invitation-only Agent Gateway beta and
terms for AI agents, read as a delegated-account model in which an outside
agent becomes a separate, limited, revocable user of the customer's account.
H1 "Walmart's Agent Profiles Show How Retailers Can Admit AI Shoppers Without
Giving Up Control"; search title "Walmart Agent Gateway and Agent Profiles
Explained". 1,211 words excluding the H1 (1,171 prose only), four internal
links, five external sources linked once each. No Key findings box: thesis
pieces are excluded by the 1.52 rule.

**Correction.** `/blog/walmart-sparky-chatgpt-gemini` (March 18) receives the
minimum correction the senior editor required before publication: a dated
editor's note at the top linking to the new article, and Statement A ("Amazon
won't let anyone else's AI sell on Amazon. Walmart won't let anyone else's AI
sell Walmart products...") replaced with a time-bounded version that does not
swap one absolute for another. Script:
`scripts/correct-walmart-sparky-chatgpt-gemini.mjs` (dry run by default).

**AI Commerce 2027.** One tracker row (2026-10-21, Walmart, Trust). No shift
text change while the products are announced or in beta. `LAST_UPDATED` and
the sitemap date move to 2026-10-22. The Personal Agent Protocol article is
unchanged: Walmart is a named PAP partner but has not tied the gateway to it.

**Boundaries.** Walmart names no beta participants and discloses no usage;
Agent Profiles are "launching in the next month." The article uses the
correct MCP expansion (Model Context Protocol, confirmed by the protocol's
documentation and The Verge). "All account holders, no Walmart+ needed" is
Reuters and TechCrunch reporting, not Walmart's, and is not stated.

**Follow-ups.** The rest of the March post's correction plan (statements B to
H, title, meta, excerpt, RecoScope CTA) ships with the legacy triage, each
with its own sourcing. Revisit Shift 05 when Agent Profiles are live.

---

## Release 1.56 - /videos desktop layout (2026-10-21)

**What changed.** From 1024px up, the intro and the "In short" box sit side by
side instead of stacking narrow on the left, and the documentary grid moves
from two columns to three (two on tablets, one on phones). Cards are tighter:
smaller title, dek clamped to three lines, smaller duration badge.

**Why.** On wide screens the 1.55 layout left a large empty area beside the
intro and stretched two oversized cards across the full width.

---

## Release 1.55 - GEO pass on /videos (2026-10-21)

**What changed.**
- **Answer-first content.** `/videos` opens with an "In short" box generated
  from the video data: how many documentaries, the latest publish date, the
  Shorts count, and the topics covered with the subjects under each. Every
  documentary card now shows a topic label and its publish date. Each
  `VideoEntry` gains `topic` (one of `VIDEO_TOPICS`) and `subject`.
- **Structured data.** The bare `ItemList` is replaced by a `CollectionPage`
  (author, `dateModified` from the newest video) whose `ItemList` items carry
  name, description and image for each companion page; a second `ItemList`
  covers the Shorts; a `BreadcrumbList` is added. VideoObjects stay on the
  companion pages only, since the index is not a watch page.
- **Social metadata.** Open Graph and Twitter tags now use the page's own
  title and description and the newest video's thumbnail, instead of falling
  back to the site default.
- **Sitemap dates.** `/videos` takes the newest video or Short upload date
  (weekly change frequency); each companion page takes its own video's upload
  date. The fixed `STATIC_LAST_MODIFIED.videos` date (2026-10-14) is removed.

**Why.** The index had no self-contained summary for AI systems to quote,
thin item data, generic social cards, and a frozen sitemap date that made six
newer videos look older than they are.

**Follow-ups.** New videos need `topic` and `subject`; the summary, cards,
structured data and sitemap update from there.

---

## Release 1.54 - YouTube Shorts on the site (2026-10-21)

**What changed.** The ten Shorts published since October 16 now appear on
theroberthu.com. `/videos` gains a "One-minute clips" row of vertical cards
(YouTube's portrait frame, stored locally at 540x960) that open each Short on
YouTube. Companion pages show "Related one-minute clips" only where a Short
genuinely relates to the documentary: the ASML and NVIDIA chip-tools Shorts on
the Intel and Bosch pages. Clicks fire a GA4 event, `short_click` (`short_id`,
`location`, and `video_slug` on companion pages). Data lives in `SHORTS` in
`src/lib/videos.ts`, with titles, upload dates and durations from each watch
page; the row is `src/components/ShortsRow.tsx`.

**Why.** Every video from the current series is now represented on the site.
Shorts do not get companion pages of their own: a one-minute clip makes a
thin page, which the Operating System rules out.

**Scope decision.** The 32 long-form videos from February to May 2026 stay
off the site for now. They share the legacy framing and unsourced claims
flagged in `docs/legacy-content-triage-2026-10.md` and will be revisited after
that review.

**Follow-ups.** Add each new Short to the top of `SHORTS`, with `related` set
only when the link is genuine. Register `short_id` as a GA4 custom dimension.

---

## Release 1.53 - Walmart drone delivery video companion page (2026-10-21)

**What changed.** New companion page,
`/videos/walmart-wing-drone-delivery-economics`, for "Walmart's $0 Drone
Delivery: Who Pays for the Flight?" (https://youtu.be/i1BGeCRMuqE): H1 and
search title "Walmart Drone Delivery: Who Pays for the $0 Flight?", about 770
words written against the narration, five takeaways, eight timestamped
chapters, six sources, related research from current-standard articles only.
VideoObject from verified YouTube values (uploadDate
2026-10-20T16:00:32-07:00, duration PT4M46S) with eight `Clip` chapters. The
homepage Featured Video now points at this video.

**Sourcing and boundaries.** The $0 is the drone delivery fee for eligible
Walmart+ members, limited time, select markets (Walmart Help Center, checked
October 19, 2026). The about $1.40 figure is from a February 2021 report
Accenture prepared for Wing, in 2020 dollars, on marginal delivery cost; the
page says it is not a current cost or profit figure. AutoLoader (Wing, June
2023), pilots overseeing multiple flights (Wing technology page), one million
deliveries across providers with a 23-minute average (Walmart, May 29, 2026)
and Denver and Seattle in 2027 toward 270+ locations (Wing, October 5, 2026),
labeled as plans. Credits keep the CC BY-SA 4.0 notice for Wing-derived
footage and cover visuals.

**Follow-ups.** None. Recent uploads under one minute (Shorts) do not get
companion pages.

---

## Release 1.52 - Blog deks and Key findings for GEO (2026-10-20)

**What changed.** Blog posts published from July 1, 2026 now show their
excerpt as a dek under the H1, and the same text is added to the Article
JSON-LD as `abstract`. Search/reference articles can carry a Key findings box
(3 to 5 plain-text findings in `schema_json.key_findings`), injected after the
opening section, just before the first H2; posts without findings are
unchanged. Five reference articles received Board-approved findings: Google
Universal Cart, Google Local Coupons, Shopify AI connectors, UCP Analytics and
UCP buyer consent. The dek rule lives in `src/lib/blog-dek.ts`
(`DEK_STANDARD_FROM`), with a per-post `schema_json.show_dek` override.

**Why.** Generative search systems lift self-contained statements. A dek puts
the reviewed summary directly under the title, and Key findings put a
reference article's answers in quotable form without displacing its opening.
Thesis and authority pieces are excluded on purpose: the argument is the
point.

**Why the July 2026 cutoff.** The 65 earlier posts follow an older standard:
marketplace-seller and "Here's what to do" framing, and some claims the Board
has since corrected (for example that OpenAI ended Instant Checkout). Their
excerpts are not promoted under the title or into `abstract` until each post
is reviewed.

**Follow-ups.** Review the 65 pre-July posts, starting with those whose
claims conflict with AI Commerce 2027, and set `show_dek` as each passes.
Measure: compare AI Overview impressions (Search Console generative AI report)
and AI referrals for the five findings articles against comparable articles
over four to six weeks.

---

## Release 1.51 - Visa, BILL and Billtrust agent payment pilot authority article (2026-10-20)

**What changed.** New authority/thesis article,
`/blog/visa-bill-billtrust-ai-agent-b2b-payments`: how the live Visa, BILL and
Billtrust pilot lets BILL's Payment Agent complete already-approved supplier
invoice payments through Billtrust portals, recognized with Visa's Trusted
Agent Protocol and using tokenized credentials, and why agentic commerce may
work first where the judgment has already happened. H1 "Visa's B2B AI Agent
Pilot Shows Where Agentic Commerce May Work First"; search title "Visa, BILL
and Billtrust Pilot AI Agent Invoice Payments". Category E-commerce Strategy.
1,111 source-body words, three internal links, three external sources. AI
Commerce 2027 gains one tracker row (2026-10-20, Buyer to operator) and one
Shift 07 evidence sentence (also in the refresh source). `LAST_UPDATED` and
the sitemap date move together to 2026-10-20.

**Why.** TRH had covered agent recognition (Know Your Agent), the
decision/execution boundary (NPCI) and AI operators (Ant International), but
had no live example of an agent executing an already-approved business
decision. This is the first in the corpus, and the contrast with the July
Visa and Lianlian transaction, where the agent made sourcing and purchasing
choices, is the core evidence.

**Board edits applied.** Revision 1: H1 and metadata; buyer-side instruction
wording that does not imply a disclosed invoice-by-invoice approval;
credential and controls "aligned with" the instruction rather than locked;
Lianlian comparison narrowed to the agent's disclosed role; Visa's first-pilot
claim quoted and attributed. Final: the control-mechanics gap disclosed
alongside approval steps and timing; the commercial-motive sentence tightened
to "moving supplier payments from ACH or check to card would expand card
volume for Visa."

**Sourcing.** The "agent is not making payment decisions" answer is in the
FAQ on Visa's investor-site release, not in the Business Wire body. BILL
posted the joint release; Billtrust's newsroom had not listed it on October
20. No buyers, suppliers, volumes, error rates or savings are disclosed.

**Follow-ups.** Revisit when participants, volumes or control mechanics are
published, or when the pilot expands.

---

## Release 1.50 - Three video companion pages and a redesigned Watch next strip (2026-10-19)

**What changed.** Three new companion pages, each written against the video's
narration with verified YouTube values (upload date, duration) and `Clip`
chapters:

- `/videos/intel-chip-manufacturing`, "Why Intel Needs More Than a Better
  Chip" (https://youtu.be/P2sOPHDMZsU): H1 and search title "How Intel Makes
  Chips: Why a Better Design Isn't Enough". Six sources: Intel's manufacturing
  press kit, Fab 9 opening (January 2024) and Foundry Direct Connect (April
  2025), ASML on chipmaking and measurement, Daifuku on material handling.
- `/videos/john-deere-see-spray-roi`, "John Deere's AI Saves Chemicals. But
  Does It Pay?" (https://youtu.be/cn4JBH8tKEM): H1 and search title "John
  Deere See & Spray: Does AI Spraying Pay for Itself?". Seven sources:
  Precision Farming Dealer (May and July 2024), an RDO dealer panel (March
  2025), University of Arkansas Extension FSA2225, the 2026 Agrosystems,
  Geosciences & Environment study, and two Deere pages.
- `/videos/chatgpt-workout-plan-trust`, "ChatGPT Built My Workout Plan. Could
  I Trust It?" (https://youtu.be/ipCBJ6wJf7o): H1 and search title "Can You
  Trust a ChatGPT Workout Plan? What to Check". Four OpenAI ChatGPT Learn
  sources.

The homepage Featured Video now points at the Intel documentary. The "More
documentaries" strip on every video page is redesigned as "Watch next": the
three newest other videos instead of all of them, a 3-column card grid at
960px on desktop with a YouTube-style duration badge, title, two-line dek and
publish date, compact rows on mobile, and an "All N documentaries" link to
`/videos`. Clicks fire a new GA4 event, `watch_next_click` (`video_slug`,
`target_slug`).

**Why.** With eight videos the old strip listed seven full-width cards on
every page. Capping it at three keeps the strip a recommendation rather than
an index, and the index is one click away.

**Sourcing and boundaries.** Deere: the payback example is hypothetical, uses
documented 2025 U.S. usage terms ($5 per unsprayed in-crop acre) and the
Extension's $25,000 to $100,000 retrofit range; the page states that public
reporting does not establish Tyler Troiola's payback, and Deere's Canadian
pages are used for definitions only. Intel: footage comes from separate
operations, $3.5 billion is the announced New Mexico site investment, and no
return, yield improvement or customer win is claimed. ChatGPT: one person's
experience, no fitness outcomes claimed, gym equipment not independently
verified.

**Follow-ups.** Register `target_slug` as a GA4 custom dimension alongside
`video_slug`. Run Rich Results Tests on the three new pages.

---

## Release 1.49 - Shopify UCP buyer consent authority article (2026-10-17)

**What changed.** New authority/reference article,
`/blog/shopify-ucp-buyer-consent-agentic-checkout`: how Shopify's Checkout MCP
and Cart MCP carry UCP buyer consent (2026-08-25), what happens when an agent
sends nothing, how the specification works, what it does not govern, and why
agent authorization, permission to place the order and buyer consent are
three separate controls. H1 "Shopify Agent Checkout Can Now Carry Customer
Consent"; search title "Shopify UCP Buyer Consent: Marketing Opt-Ins in AI
Checkout". Category E-commerce Strategy. 1,134 source-body words, four
internal links, six external sources. AI Commerce 2027 gains one tracker row
(2026-10-16, Trust) linking to the article; Shift 05 unchanged. `LAST_UPDATED`
and the sitemap date move together to 2026-10-17.

**Why.** TRH already separated agent authorization (Personal Agent Protocol)
from permission to place the order (Shopify WebMCP checkout). Buyer consent is
the third control: what the merchant may do with the shopper's data and
communications once checkout happens through an agent.

**Board edits applied.** Revision 1: H1 narrowed from "Now Carries" to "Can
Now Carry"; "Until now it had no standard way" replaced, because UCP had a
consent extension before Shopify's support; the legal-boundary sentence
narrowed to "does not by itself establish that a merchant may lawfully market
to the buyer in every jurisdiction"; the commercial sentence narrowed to
"cannot assume it may market to." Final: meta description changed to "can now
carry ... can reach the merchant" to separate Shopify capability from agent
adoption.

**Sourcing.** Shopify's October 16 changelog, the UCP buyer consent
specification (2026-08-25 and 2026-04-08), the v2026-08-25 release notes,
Shopify's Checkout MCP reference and Google's UCP FAQ (marketing opt-in still
planned, rechecked October 17). No AI platform has publicly said it
negotiates the extension; the article says so.

**Follow-ups.** Revisit when an AI platform announces support, when Google
ships its marketing opt-in, or when Shopify's Cart and Checkout MCP reference
pages document consent. Consider a Shift 05 evidence sentence once agent-side
adoption is public.

---

## Release 1.48 - FedEx overnight documentary companion page (2026-10-17)

**What changed.** Fifth documentary companion page,
`/videos/fedex-overnight-delivery-promise`, for "Why Fast Sorting Isn't Enough
for FedEx" (https://youtu.be/03QxRmdbn_Y): H1 and search title "How FedEx
Overnight Works: Why Fast Sorting Isn't Enough", about 860 words of context
written against the video's narration, five takeaways, nine timestamped
chapters, seven reporting sources, related research. VideoObject from verified
YouTube values (uploadDate 2026-10-16T16:00:25-07:00, duration PT6M22S) with
nine `Clip` chapters. The homepage Featured Video now points at this
documentary (`FEATURED_VIDEO_SLUG`).

**Why.** The page follows an overnight package through its deadlines (the
drop-off cutoff, the hub sort, the flight connection, the weather) and back to
the seller's inventory, arguing that the delivery promise starts at checkout.

**Sourcing.** FedEx overnight service definitions and cutoffs, the October 30,
2024 Secondary 25 release (56,000 packages an hour, six-sided scanning, 1,000
cameras, a command center three times the original), and the fiscal 2026 Form
10-K (multiple hub-and-spoke network centered on Memphis; severe winter
weather and airport disruptions among factors that could cancel or delay a
significant portion of flights). The FAA on winter operations, Microsoft on
available-to-promise and backorder dates, and Shopify on selling out-of-stock
items. Capacity is labeled as stated design capacity, not measured throughput
or reliability; "spent heavily" was replaced with the 10-K's multi-year
modernization language because no investment figure is sourced.

**Follow-ups.** No backlinks proposed. Run a Rich Results Test on the new page.

---

## Release 1.47 - Google Universal Cart reference (2026-10-16)

**What changed.** New search/reference article,
`/blog/google-universal-cart-retailers-ucp-checkout`: what Google Universal
Cart is, where it is available, how its two checkout paths work, how it
differs from UCP, and what the merchant still owns. H1 "Google Universal Cart:
How It Works and What Retailers Still Own"; search title "Google Universal
Cart: How Checkout and Cart Transfer Work". Category E-commerce Strategy.
1,259 source-body words, four internal links, nine Google primary sources.
AI Commerce 2027 gains one tracker row (2026-10-15, Website handoff) linking
to the article; no shift text changed. `LAST_UPDATED` and the sitemap date
move together to 2026-10-16.

**Why.** Search results were dominated by May I/O coverage that still lists
YouTube and Gmail, and launch coverage blurred the cart with the checkout. The
article's thesis: Universal Cart separates ownership of the shopping state
from ownership of the transaction. The cart is cross-retailer; checkout is
documented one merchant at a time.

**Board edits applied.** The consideration line softened to "A meaningful
part of late-stage consideration used to become visible only after the
shopper reached the retailer's own cart or wish list"; the cart's features
tied to documented behavior ("tracks price changes, surfaces relevant promo
codes, and can suggest which saved card to use"). Meta title "How Checkout and
Cart Transfer Work" chosen over "Cross-Retailer Checkout" because Google
documents no single payment spanning merchants.

**Sourcing.** Google's Oct 15 launch post and May 19 I/O post, the Gemini
Apps Help page on managing the cart, and the UCP developer FAQ, Cart API,
native checkout, order lifecycle, Merchant Center requirements and
integration hub pages. Confirmed: U.S. only in Search and Gemini; YouTube and
Gmail not live; cart transfer is one-way with no update, delete or sync;
merchant remains Merchant of Record; native checkout passes buyer details to
the merchant, is guest checkout by default, and has no marketing opt-in yet;
My Orders data is required for native checkout and retained by Google until
the user deletes it. No fee, commission or revenue model is disclosed.

**Follow-ups.** Update when YouTube or Gmail launch, when cart sync ships,
when Google discloses fees, when the integration hub reaches Australia and
Canada, or when the marketing opt-in arrives.

---

## Release 1.46 - Port handoffs documentary companion page (2026-10-16)

**What changed.** Fourth documentary companion page,
`/videos/why-containers-wait-at-port`, for "The Ship Arrived. Why Is Your Order
Still Waiting?" (https://youtu.be/INAvc-RRBak): H1 and search title "Why
Containers Wait at Port After the Ship Arrives", about 820 words of context
written against the video's narration, five takeaways, ten timestamped
chapters, six reporting sources and four DVIDS footage sources, related
research. VideoObject from verified YouTube values (uploadDate
2026-10-15T16:00:14-07:00, duration PT6M55S) with ten `Clip` chapters. The
homepage Featured Video now points at this documentary
(`FEATURED_VIDEO_SLUG`).

**Why.** The page follows a container from crane to gate and makes the
distinctions the video depends on: arrived versus available, a faster crane
versus a faster exit, and safety inspection versus customs screening versus
physical location. It ties port reliability back to replenishment and the
delivery date a customer sees.

**Sourcing.** Port of Los Angeles figures (dwell-time buckets, booked versus
fulfilled truck appointments, The Signal's three-week view, on-dock rail) and
CBP's 2005 C-TPAT exam-rate statement are attributed and dated. Not repeated:
Yusen's "world's first" framing, and the rail page's two inconsistent rail
shares (about 35% of intermodal containers versus about 26% of all cargo).
Footage is public-domain U.S. government video via DVIDS; the page states it
illustrates port operations, not one traced shipment or current congestion.

**Follow-ups.** No backlinks proposed. Run a Rich Results Test on the new page.

---

## Release 1.45 - Bosch documentary companion page (2026-10-15)

**What changed.** Third documentary companion page,
`/videos/bosch-semiconductors-dresden`, for "Bosch Makes Chips? Inside Its $1.2
Billion Bet" (https://youtu.be/9EhVNMydmM4): H1 and search title "Bosch Makes
Chips: Inside Its $1.2 Billion Dresden Wafer Fab", 748 words of context, five
takeaways, eleven timestamped chapters, five Bosch primary sources, related
research. VideoObject from verified YouTube values (uploadDate
2026-10-14T16:00:29-07:00, duration PT7M23S) with eleven `Clip` chapters. The
homepage Featured Video now points at this documentary
(`FEATURED_VIDEO_SLUG`), per the rule that the newest long-form video replaces
the previous one.

**Why.** The page frames Dresden as scale added to a capability Bosch has had
since 1958, then asks how an operator would know the investment paid off. Bosch
does not publish the fab's returns, and group figures cannot isolate one plant;
the page names supply security, cost against buying chips and ramp speed as the
tests, and notes only the early production start has a public answer.

**Sourcing.** Every figure checked against Bosch's own releases and annual
results. Bosch reports in euros: "roughly one billion euros, or about $1.2
billion at the exchange rate of the time", with the sources note marking the
dollar figure as an approximate June 2021 equivalent. "Biggest single
investment" is attributed to Bosch and dated ("then", "at the time"). Factory
capabilities (AI wafer signatures, digital twin, remote maintenance) are
attributed to Bosch, with a note that yield, uptime and cost figures are not
published.

**Follow-ups.** No backlinks: TRH has no Bosch or manufacturing articles yet.
Run a Rich Results Test on the new page.

---

## Release 1.44 - Google Local Coupons reference (2026-10-15)

**What changed.** New search/reference article,
`/blog/google-local-coupons-pay-per-redemption-ads`: how Google Local Coupons
works, who can use it, what the retailer pays for and what the point-of-sale
integration measures. H1 "Google Local Coupons: How Pay-on-Redemption Search
Ads Work"; search title "Google Local Coupons: How Retailers Pay Per
Redemption". Category Digital Marketing. 1,206 source-body words, three
internal links, five external sources.

**Why.** Search results for the product were trade news plus a partner help
page, and coverage was already blurring the billing event. The article keeps
the distinction prominent: pay per redemption, not pay per click and not
necessarily pay per sale.

**Board edits applied.** Availability ("closed beta, select U.S. accounts, as of
October 2026") stated at word 48; the two-cost economics kept (the retailer
funds the discount and pays Google per redemption); the measurement line
softened to "a directly observed commercial event tied to the ad, which is much
cleaner than modeled store-visit measurement, but it still does not prove the
ad caused the purchase."

**Sourcing and pre-publish check.** The detailed source is Lightspeed's setup
guide (read in a browser; direct fetch is blocked). Google's own public
statements are one phrase in its May 20 Direct Offers post and an October 8
LinkedIn post reported by MediaPost. Re-checked on publication day: Lightspeed's
page unchanged, no Google first-party help page, and Lightspeed's "monthly
spending cap" versus "campaign total budget" wording still unreconciled, so the
article reports both. Not repeated from trade coverage: "pay per sale"
framing, a UCP link that refers to Direct Offers, and per-click Direct Offers
billing.

**Follow-ups.** Re-check when Google publishes a Local Coupons help page, adds
markets, documents return and void treatment, or names more POS partners.
AI Commerce 2027: no change.

---

## Release 1.43 - Domino's documentary companion page and Videos in the nav (2026-10-14)

**What changed.** Second documentary companion page,
`/videos/dominos-turnaround`, for "Domino's Fixed Its Pizza. Why Wasn't That
Enough?" (https://youtu.be/tiScF1e9708): H1 "Domino's Turnaround: Why Fixing the
Pizza Wasn't Enough", 760 words of context, five takeaways, twelve timestamped
chapters, six Domino's primary sources, related research. VideoObject from
verified YouTube values (uploadDate 2026-10-13T17:10:01-07:00, duration
PT9M12S) with twelve `Clip` chapters. The homepage Featured Video now points at
this documentary (`FEATURED_VIDEO_SLUG`), per the Board rule that the next
long-form video replaces the previous one. Videos added to the main navigation
between Blog and About (header, footer and `SiteNavigationElement`). With seven
items the desktop nav wrapped at tablet width (768px), so the header now uses
the hamburger menu below 1024px (`lg`) instead of `md`; nav labels no longer wrap.

**Editorial position.** The 2009 recipe change worked by Domino's own account
(9.9% U.S. same store sales growth in 2010), but online ordering (2007) and the
Tracker (2008) came first, and the operation behind the app (franchise stores,
fortressing, carryout, staffing) decided repeat orders. The 2022 labor shortage
is the example of a problem the app could not solve.

**Sources.** All six from the YouTube description checked against the claims
they support. Domino's investor pages block scripted access and were read in a
browser; the 2022 annual report facts were checked against the FY2022 Form 10-K
on SEC EDGAR.

**Template changes.** Each companion page now shows a "More documentaries"
strip linking the other videos. The Sources intro is now a per-video field
(`sourcesNote`); it had been hard-coded to Walmart wording. The Domino's
thumbnail's CC BY 2.0 photograph is credited on the page.

---

## Release 1.42 - Video companion pages: Walmart and Jet.com (2026-10-14)

**What changed.** New permanent home for long-form YouTube documentaries.
`/videos/walmart-jet-acquisition` is the companion page for "Walmart Bought Jet
for $3.3B. Why Shut It Down?" (https://youtu.be/t4Hf1WLag48): H1 "Why Walmart
Bought Jet.com for $3.3 Billion, Then Shut It Down", a large lazy-loaded player
near the top, 796 words of written context, key takeaways, twelve chapters
linked to YouTube timestamps, seven sources, related research, and Watch on
YouTube CTAs. A lightweight `/videos` index lists all videos. The homepage gets
a Featured Video card directly under the hero, linking to the companion page
(no autoplay). Not added to the main navigation yet (Board: not yet).

**Why.** Give the video a searchable, citable home on theroberthu.com that
answers the business question (did Walmart's Jet acquisition fail?) and sends
qualified visitors to YouTube, while strengthening the Walmart and ecommerce
transformation cluster.

**Editorial position.** Shutting down the Jet brand is not proof the
acquisition failed. Walmart called it "critical to accelerating our omni
strategy." The page credits Jet as an accelerator, not as the source of later
capabilities such as parcel stations, lower last-mile cost and ecommerce
profitability, which arrived years later.

**Sources.** All six Walmart sources from the YouTube description were
downloaded and checked against the claims they support (2016 acquisition, Q1
FY2021 release, November 2023 parcel stations, Q4 FY2024 and Q1 FY2026 call
transcripts, FY2026 Form 10-K), plus Kroger's Nate Faust release, labelled as
cited on the page only.

**Structured data.** VideoObject from verified YouTube values (uploadDate
2026-10-12T15:20:17-07:00, duration PT11M40S, real thumbnail, embedUrl, author,
publisher) with twelve `Clip` chapters; `contentUrl` omitted because it should
point to a media file. BreadcrumbList on the companion page, ItemList on
`/videos`.

**Analytics.** GA4 through the existing gtag only: `video_companion_view`,
`watch_on_youtube_click` (location: below_player, chapter, end_of_page) and
`featured_video_click`. No new vendor, no personal data. Register `video_slug`
and `location` as custom dimensions in GA to report on them.

**Implementation.** Data-driven: `src/lib/videos.ts` holds each video; a new
video is a data entry rendered by `src/app/videos/[slug]/page.tsx`. The
homepage card reads `FEATURED_VIDEO_SLUG` (swap or set to null; no hard-coded
expiry, per Board). The previously unused `LazyYouTube` now accepts a local
poster, uses youtube-nocookie.com and a real button element. Thumbnail stored
locally at `public/images/videos/`. Sitemap adds `/videos` and each video page.

**Backlinks (Supabase, after deploy).** Two contextual links to the companion
page: `kroger-ecommerce-operating-model` ("After Walmart acquired Jet.com") and
`walmart-grocery-ecommerce-growth` ("using existing stores as fulfillment
hubs"). The optional third link was skipped.

---

## Release 1.41 - Shift 07: catalog work delegated, money movement blocked (2026-10-13)

**What changed.** One evidence sentence added to AI Commerce 2027 Shift 07 ("AI
moves from buyer to operator") and one evidence tracker row, approved by the
Editorial Board with Release 1.40. Nothing else on the page changed.

**The sentence.** Shopify documented official connectors for seven
general-purpose assistants that can edit products, collections, inventory and
percentage discounts with write access, while blocking refunds, order
cancellation and capture, returns, gift cards and changes to payments, taxes and
domains for every connected tool.

**Why.** It is documented capability with documented permission boundaries
across multiple assistants, and it is the cleanest example yet of the report's
central line: catalog work is being delegated, money movement is not.

**Dates.** `LAST_UPDATED` and `STATIC_LAST_MODIFIED.aiCommerce2027` moved
together from 2026-10-12 to 2026-10-13. Tracker rows 26 to 27, dated October
2026 and linked to the connectors article. The approved draft
(`Content/pages/ai-commerce-2027-refresh.md`) carries the same sentence so the
copy source and the live module stay in sync.

---

## Release 1.40 - Shopify AI connectors reference (2026-10-13)

**What changed.** New search/reference article,
`/blog/shopify-ai-connectors-chatgpt-claude-gemini`: what a Shopify merchant can
actually do from each of the seven general-purpose assistants Shopify officially
documents (ChatGPT, Claude, Gemini, Grok, Meta Muse, Perplexity and Microsoft
Copilot), where they differ, what Shopify blocks for every connected tool, and
how access is authorized, raised, switched and revoked. H1 "Shopify AI
Connectors: How to Manage Your Store From ChatGPT, Claude, Gemini, and More";
search title "Shopify AI Connectors Compared: ChatGPT, Claude, Gemini and More".
Category Digital Transformation. 1,494 source-body words plus a seven-row
comparison table.

**Why.** A merchant searching "Shopify ChatGPT" or "manage Shopify with Claude"
had to assemble several Shopify Help Center pages, and third-party results
already carry errors (no official Muse connector; Copilot only through Copilot
Studio). No TRH page covered the merchant-facing connectors.

**Board edits applied.** The second paragraph states "These are merchant-side
connectors, not Shopify Agentic Storefronts." The table keeps "Not documented"
exactly where a connector page does not list a capability. The table was not
trimmed for length.

**Sourcing.** Every capability claim comes from Shopify's Help Center: the hub,
the authorization page, the shared considerations page and the seven connector
pages (ten external links). Kept out of the body: ChatGPT Work and Codex (not on
the connector page), the free-trial length for AI-created stores (secondary
only), and Gemini's domain-purchase handoff.

**Site change.** Article bodies had no table styling. Added scoped
`.prose-custom-dark .table-wrapper` rules in `globals.css` so wide reference
tables scroll horizontally on phones instead of overflowing. Unwrapped tables in
older posts are unaffected.

---

## Release 1.39 - AI Commerce 2027 rebuilt around authority (2026-10-12)

**What changed.** Full refresh of `/ai-commerce-2027`, approved by the
Editorial Board (production GO, 2026-10-12). H1 is now "AI Commerce 2027" with
the dek "How the commerce operating model changes when software can act." The
eight shifts become nine, organized by where authority moves: discovery, the
website handoff, the software interface, measurement, trust, advertising,
merchant operations, the operating layer and governance. New sections: a
five-line short version, a definition of AI commerce with authority as the
boundary, "What changed in this update", an authority column on the stack,
verdicted counterarguments, and a three-column 2027 signal tracker. Each shift
now renders What changed / Evidence / Why it matters / Operator consequence /
What is still unproven / Updated view (where a prior view changed), followed by
compact Evidence notes (TRH) and Primary sources lines. The evidence tracker
grows from 12 to 26 rows and the evidence numbers band is refreshed. The
comparison table, disconfirming cards and watchlist are retired, replaced by
the definitions, counterarguments and signal tracker.

**Why.** The September edition left out the strongest counter-evidence of
2026: WIRED reported that Walmart's native checkout test inside ChatGPT
converted at roughly a third of the rate of click-through to Walmart.com, and
OpenAI shifted its emphasis toward product discovery and merchant-controlled
checkout. Meanwhile the newest evidence moved authority to the merchant side
(Amazon Seller Assistant workflows, Full-Funnel Campaigns) faster than to the
shopper side. Central revision: software is gaining authority inside the
merchant's business faster than it is gaining unrestricted authority over the
shopper's wallet.

**Board edits applied before production.** Shift 02 does not claim OpenAI
ended native checkout (OpenAI's developer documentation recommends external
checkout and keeps the ChatGPT payment sheet in private beta for select
partners); it is reframed as "The merchant website stops being the mandatory
handoff, not the inevitable loser." Every shift carries direct primary-source
links (42 in total) rendered visually subordinate to the prose. Walmart's
conversion figure is attributed to WIRED's reporting, not to a Walmart
disclosure.

**Implementation.** Copy was generated from the approved draft
(`Content/pages/ai-commerce-2027-refresh.md`) into `src/lib/ai-commerce-2027.ts`
so the live text matches it exactly. The `Shift` type and the renderer changed
(Board-approved layout change). The protected sentence "Infrastructure exists.
Adoption evidence does not." stays in the opening, now in the hero and in
"What changed in this update". OG card regenerated with the new dek. The
homepage flagship card uses the new title and description.

**Dates.** `LAST_UPDATED` and `STATIC_LAST_MODIFIED.aiCommerce2027` moved
together from 2026-10-11 to 2026-10-12. `datePublished` stays 2026-09-21.

**Follow-ups.** Update Shift 05 and the tracker when Personal Agent Protocol
v0.1 publishes. Shift 08 is labelled least proven: revisit when Amazon's
announced multichannel editing and profitability features ship. Correction to
the record: Release 1.12 and the September copy described native AI checkout
as the direction of travel without the Walmart and OpenAI evidence.

---

## Release 1.38 - Shift 04: transaction-funnel measurement for UCP checkout (2026-10-11)

**What changed.** One evidence line added to AI Commerce 2027 Shift 04 ("GEO
starts to become an operating discipline rather than a theory"), approved by
the Editorial Board with Release 1.37. No new shift, no new tracker row.

**The line.** Google added transaction-funnel reporting for UCP checkout,
including Buy clicks, purchases, purchase rate, AOV and cancellations, through
a UCP Analytics dashboard in Merchant Center and an alpha API covering AI Mode
and Gemini. It starts at the Buy click and does not measure AI impressions or
which products were considered.

**Framed narrowly, as instructed.** The line does not say "first" and does not
claim to meet the shift's signal for a measurement product that reports a
denominator for AI visibility. Purchase Rate has a transaction denominator
(Clicks to Buy), not an AI-impression denominator.

**Dates.** `LAST_UPDATED` and `STATIC_LAST_MODIFIED.aiCommerce2027` moved from
2026-10-09 to 2026-10-11. Shift count stays at 8; tracker rows stay at 12.

---

## Release 1.37 - Google Merchant Center UCP Analytics (2026-10-11)

**What changed.** New reference article at
`/blog/google-ucp-analytics-merchant-center-ai-checkout` on the UCP Analytics
dashboard in Google Merchant Center and its alpha Merchant API reporting.
Ships with a hand-authored OG card and a generated insert script built from the
approved draft.

**What it covers.** The seven dashboard metrics (Clicks to Buy, Purchases,
Purchase Rate, AOV, Cancellations, Account Linking, Top Selling UCP Products);
access for UCP-enabled merchants with the Performance role, with the open
question of platform-managed integrations such as Shopify; the alpha API's
limits (AI Mode and Gemini not separable, date and country segments only,
product view reports Buy clicks not purchases, leaf accounts only); and cart
transfers counted but not followed to completion.

**Why it matters.** It progresses the September measurement article by
splitting the problem in two. Google now measures the transaction half of
agentic commerce, starting at the Buy click. The consideration half, which
products the AI compared and rejected, remains invisible. Search Console's
generative AI report and UCP Analytics are two partial Google views of the same
journey with nothing documented connecting them.

**Editorial Board edits applied.** H1 makes Merchant Center explicit. The first
150 words state that the funnel starts at Clicks to Buy, not at impression or
recommendation. The OG pull quote was also reworded before commit so it does
not imply the AI made the purchase decision.

**Standards applied.** 1,087 source body words, four internal links, three
external primary links, one closing question, zero em dashes. Google's sample
API figures are not cited.

---

## Release 1.36 - Shift 06: retail media absorbs the retailer assistant (2026-10-09)

**What changed.** One evidence line added to AI Commerce 2027 Shift 06
("Advertising becomes conversational, and moves closer to the transaction"),
approved by the Editorial Board alongside Release 1.35. No new shift, no new
tracker row.

**The line.** Retailer-owned AI shopping assistants began absorbing existing
retail media infrastructure rather than requiring a separate ad-buying system:
Criteo defines a retailer's AI assistant as a Sponsored Products page type,
existing campaigns become eligible by default with standard CPC, keyword
targeting, bid multipliers and reporting where a retailer enables it, and
Albertsons has run it since June.

**Why now rather than after a second retailer.** The shift's 2026 evidence
covered platform-built ad formats (OpenAI, ChatGPT Ads, Google UCP in ads) but
not the retailer side. Criteo's documented page type, default eligibility and
a live deployment since June are enough to record the development.

**Dates.** `LAST_UPDATED` and `STATIC_LAST_MODIFIED.aiCommerce2027` moved from
2026-10-03 to 2026-10-09. Shift count stays at 8; tracker rows stay at 12.

---

## Release 1.35 - AI shopping assistants as a retail media page type (2026-10-09)

**What changed.** New article at
`/blog/ai-shopping-assistant-retail-media-sponsored-products` on Criteo
Sponsored Products inside retailer-owned AI shopping assistants. Ships with a
hand-authored OG card and a generated insert script built from the approved
draft. Published on the authority path.

**Why it matters.** Earlier TRH coverage established that ads are entering AI
shopping surfaces. This piece explains the machinery underneath. Criteo lists
a retailer's AI assistant as a Sponsored Products page type; the retailer's
system or LLM partner extracts keywords and filters from the conversation and
sends a standard ad request (the developer docs use the search-results event
type), and the existing auction, CPC bids, bid multipliers and reporting do the
rest. "The keyword did not disappear in conversational commerce. It moved
behind the conversation." Live at Albertsons since June 23, 2026.

**Unsettled, and said so.** Whoever extracts the keywords now shapes which
brands compete, most of all on open-ended prompts. Criteo does not prescribe a
visual treatment for sponsored recommendations. No performance data has been
published for these placements.

**Excluded.** A reported THG Commerce implementation and its 5x CTR / 2x
conversion figures could not be located or verified, so they are not in the
article. THG Ingenuity's Criteo partnership (March 2025) and its separate
Gemini assistant (June 2026) are documented but not linked publicly.

**Editorial Board edits applied.** Default eligibility is stated as
conditional on the retailer enabling the page type. The disclosure paragraph
says Criteo does not prescribe a treatment and retailers control integration
and disclosure, without implying legal requirements are absent.

**Standards applied.** About 1,120 source body words, four internal links,
four external primary links, one closing question, zero em dashes.

---

## Release 1.34 - The RealReal Ask TRR and one-of-one search (2026-10-08)

**What changed.** New article at `/blog/the-realreal-ask-trr-ai-shopping-agent`
on The RealReal's October 8, 2026 expansion of Ask TRR, its AI shopping agent
built with Google Cloud's Gemini Enterprise, to all 45 million members. Ships
with a hand-authored OG card and a generated insert script built from the
approved draft.

**Why it matters.** It adds a model the corpus did not have: the value of
conversational search rises when inventory changes constantly and shoppers
know their intent better than the terminology. The RealReal is high on both;
specification-driven catalogs such as auto parts, B2B and the same-day Newegg
announcement are not, and exact search still matters there.

**The economics, from the Q2 call.** An analyst noted The RealReal already has
high sell-through. Management's answer was that faster matching could mean
less discounting, and the CFO described AI pricing that manages price from the
moment an item launches. The article presents this as a coherent hypothesis
with no reported result. It also covers the dependency underneath the agent:
AI-generated occasion, collection and trend attributes on every listing.

**Restraint recorded.** No conversion, engagement or sales result from the
pilot has been published, and the article says so. 45 million is the member
count, not Ask TRR usage. Product-page recommendations are planned, not live.

**Editorial Board edits applied.** The one-of-one section no longer says
keyword search breaks; the heading and two sentences were softened. The
1M/1.5M inventory discrepancy stays out of the narrative.

**Standards applied.** 1,056 source body words, three internal links, three
external primary links, one closing question, zero em dashes.

---

## Release 1.33 - Personal Agent Protocol reference (2026-10-07)

**What changed.** New article at `/blog/personal-agent-protocol-ai-commerce` on
Personal Agent Protocol, announced by Sierra and Meta on October 6, 2026.
Ships with a hand-authored OG card and a generated insert script built from the
approved draft. Published on the authority/thesis path with search-reference
value.

**Why it matters.** It takes the corpus one step further on permissions.
Permission Stack (Sep 21) covered category-level crawler and agent rules. Know
Your Agent (Sep 10) covered agent verification across payment networks. AI
Commerce 2027 Shift 07 records that consumer and merchant authorization "are
being built by different parties on different timelines." PAP is the first
proposal to put both grants in one session: the customer decides whether the
agent gets read-only or write access, and the business sets what it will
accept.

**Status discipline.** PAP is announced, not published. The article says so up
front, because some search results already describe it as live. Payments and
finer-grained permissions are stated as future extensions. PAP is distinguished
from UCP, MCP and Know Your Agent, and Sierra's partner list (Genesys, Instinct,
Rocket, Shopify, Stripe, Walmart, with Meta) is treated as authoritative.

**Editorial Board edits applied.** The Muse/Amazon passage now states a shared
problem rather than product causality, and its heading was softened to match.
The NiCE/Decagon partner-list discrepancy stays out of the body.

**Standards applied.** 1,035 source body words, three internal links, two
external primary links, one closing question, zero em dashes.

**Follow-up.** When v0.1 publishes: update the status paragraph in this article
and add one evidence line to AI Commerce 2027 Shift 07. Not before.

---

## Release 1.32 - Amazon Review Requests ads explainer (2026-10-07)

**What changed.** New reference article at `/blog/amazon-review-requests-ads`
on Amazon Ads' Review Requests, announced September 29, 2026. Ships with a
hand-authored OG card and a generated insert script built from the approved
draft. First article published under the recalibrated standard: a durable,
accurate merchant resource can pass without a groundbreaking original thesis.

**What it covers.** What the ad is (an invitation shown to recent purchasers on
Amazon's highest-traffic pages, including the homepage, with a one-tap rating
and optional written review); eligibility (advertisers in good standing,
products under 1,000 ratings and reviews, automatic pause at 1,000, US only);
how it differs from the free Request a Review button and from Amazon Vine; and
a billing-agnostic method for cost per incremental review.

**Disclosed rather than resolved.** Amazon's two primary pages conflict on
timing (open beta "late October 2026" on the launch page, "November 2026" on the
unBoxed news post), and neither documents the billing unit, minimum bids or
reporting. One agency claims pay-per-submitted-review without a source; the
article names that claim as unsourced. Both pages were rechecked immediately
before publication and were unchanged. The 3x result is stated as Amazon's
before-and-after closed beta (June 3 to 21, 2026), not causal evidence.

**Phrasing rule.** The article never says or implies paying for reviews. The
product is paid review invitations shown to recent purchasers. The H1 says
"Paid Review Invitations" for that reason.

**Standards applied.** 1,197 source body words, four internal links, four
external primary-source links, one closing question, zero em dashes.

**Follow-up.** Update the billing and timing paragraphs once Amazon documents
them.

---

## Release 1.31 - About page search snippet and one job title (2026-10-06)

**What changed.** The About page's search title was "About | Robert Hu," which
spent half the visible title on the word "About" and gave a branded search no
way to tell which Robert Hu this is. It is now "Robert Hu: AI Commerce
Researcher and Operator," set as an absolute title so the site-wide
"%s | Robert Hu" template does not repeat the name. The meta description now
states the 20+ years in ecommerce, marketplaces and Amazon (already stated in
the page body as "more than two decades") and that the research is published
here. Open Graph title and the Person schema description match.

**One label everywhere.** The page copy said "operator and builder" while the
Person schema on every page said "Commerce and Technology Researcher." The
`jobTitle` is now "AI Commerce Researcher" in all eight places (root layout,
constants, About, GEO, two GEO sub-pages, AEO, AI Commerce 2027), so search
engines and AI assistants read one consistent self-description.

**Why.** Google was showing exactly the title and description we set, so the
snippet was fully in our control. The branded-search article (Release 1.30)
argued that brands should make the sources describing them consistent; the
About page is the most authoritative source about Robert.

**Follow-up.** Google picks this up on the next crawl. Confirm the snippet in a
week.

---

## Release 1.30 - Branded search gets a description (2026-10-04)

**What changed.** New article at
`/blog/google-ai-overviews-branded-search-brand-representation`, on the late
September 2026 expansion of Google AI Overviews into branded searches. Ships
with a hand-authored OG card and a generated insert script built from the
approved draft.

**Why it matters.** Branded search was historically the most navigational and
defensible moment in the search journey. In Ahrefs' exact-name panel of 100
Interbrand Best Global Brands, AI Overviews went from 5 of 98 usable results on
July 1 to 63 of 100 on September 30. Google now frequently writes a description
of a brand, mostly from third-party sources, on a query where the shopper
already named the brand.

**Three corrections to the assignment brief, all made in the body.**
- Branded search did not overtake anything. Ahrefs' monthly averages had
  branded AIO prevalence below non-branded in every month (61.3% vs 73.5% in
  July, 73.3% vs 78.3% in September). The gap closed from 12.2 points to 5.
  Convergence, not takeover. The 82.91% headline is a single-day peak.
- Placement is contested. Ahrefs found 48 of 63 exact-name AIOs in position
  one; Barry Schwartz reported most examples he checked mid-page, below the
  brand's own result. Ahrefs does not define how it ranks an AIO against
  Knowledge Panels, sitelinks or ads. The article treats placement as the
  unresolved crux: above is interception, below is annotation. The H1 avoids
  "introduce" for this reason.
- The "representation layer" framing is substantially the vendors' own. The
  article's original contributions are the convergence correction, the
  volatility in DemandSphere's own published daily series (swings of 25 to 30
  points in a day through September, with no Google announcement), the
  placement conflict, the Search Console blind spot from TRH's August
  reporting, and the brand-side mirror of the Project Swap shopper
  representation problem.

**Editorial Board edits applied.** Clever-line density cut to two
crystallizing lines. The commercial consequence now leads the close: a brand
pays to create demand elsewhere, then the first account of the brand the
shopper reads on a name search may be Google's. Monitoring follows as three
concrete jobs.

**Restraint recorded.** No traffic claim: no branded-query CTR evidence
exists. No competitor-hijacking claim: only 2 of 58 answers discussed a
competitor and 1 of 57 source lists included a competitor-owned site.
DemandSphere used only as directional corroboration because its sample size is
undisclosed, and not averaged with Ahrefs. No Google intent attributed: Google
has not announced the change.

**Standards applied.** Ahrefs and DemandSphere primary sources read in full,
plus Search Engine Roundtable and Search Engine Land for the original
observation and the announcement audit. Source-table denominator derived
arithmetically as 57 where Ahrefs did not state it. 1,097 source body words,
three internal links, one closing question, zero em dashes.

**AI Commerce 2027.** Explicitly NO CHANGE. An unannounced, one-month-old,
visibly volatile SERP change is what the flagship should not ingest yet.
Revisit if branded prevalence holds through Q4 2026.

**Key commit.** See the commit adding
`Content/blog/google-ai-overviews-branded-search-brand-representation.md`.

---

## Release 1.29 - Naming the second half (2026-10-03)

**What changed.** Two bounded evidence updates, both approved by the Editorial
Board alongside the Project Swap article and shipped after it cleared
production.

**1. AEO pillar (`/aeo`).** Added one bordered passage to the definition
section distinguishing **product readiness** from **shopper representation**,
with a link to the Project Swap article. The formal definition is unchanged and
all six evaluation factors are unchanged, deliberately: the Board's instruction
was to keep the formal framework supply-side and then name the boundary
explicitly rather than redefine AEO from one experiment. `dateModified` moved
from 2026-07-05 to 2026-10-03 and the footer line now reads October 2026.

**2. AI Commerce 2027, Shift 07 ("Trust becomes infrastructure, on two sides at
once").** Two edits, no new shift and no new tracker row:

- One `changed2026` line recording Project Swap's finding that representation
  rather than negotiation was the binding constraint, the 85% shortfall
  attribution, the 0.01 human-scored movement from the largest available model
  upgrade, and the 34% versus 23% delegation split.
- The `enables2027` sequence line, which read "identify the agent, verify its
  authority, establish merchant permission, constrain what it may do, execute,
  and preserve evidence afterward," now continues: every step in that sequence
  concerns authority rather than understanding, none of it establishes that the
  agent has accurately modeled the person it acts for, and that is where the
  error actually concentrated.

**Why this was worth doing.** A concept sweep of `src/lib/ai-commerce-2027.ts`
returned zero hits for preference, personalization, memory, representation,
shopper model, user intent and understand. The flagship's trust sequence was
complete on authority and silent on understanding. That is a gap in the
argument rather than a missing topic, which is why it earned an evidence update
instead of a new shift.

**What did not change.** Shift count stays at 8. Tracker rows stay at 12. No
other shift touched. The AEO definition and evaluation factors stay as written.

**Dates.** `LAST_UPDATED` and `STATIC_LAST_MODIFIED.aiCommerce2027` both moved
from 2026-10-02 to 2026-10-03.

**Follow-up.** None open on either page.

---

## Release 1.28 - The second representation problem (2026-10-03)

**What changed.** New article at
`/blog/anthropic-project-swap-agentic-commerce-shopper-preferences`, on
Anthropic's September 24, 2026 Project Swap research. Ships with a
hand-authored OG card and a generated insert script built from the approved
draft.

**Why it matters.** The corpus has covered one half of agentic commerce's
representation problem thoroughly: whether the agent can understand the
product. Structured attributes, catalog accuracy, machine-readable storefronts,
checkout protocols, the whole AEO discipline. A sweep of all 107 live posts
returned zero hits for "representation" and zero for "shopper model" as a
load-bearing idea. Project Swap supplies evidence for the other half, whether
the agent can understand the person.

**The centerpiece is Anthropic's footnote 15, not the 85% headline.** The
largest model-quality gain in the study, a 0.12 gap between Haiku and Opus
floors scored on Claude's inferred rankings, collapses to 0.01 when scored
against people's actual preferences. A full model upgrade moved the human
outcome by one hundredth. The 85/15 decomposition plays a supporting role
because its arithmetic is explicit: of the 0.34 shortfall between the best
feasible assignment (0.89) and the decentralized market (0.55), 0.29 is
representation error and 0.05 is market design.

**The editorial hinge.** The April Rufus memory article treated the shopper
profile as the trustworthy side of the system and the listing as the variable.
Project Swap inverts the burden of proof on that assumption, since Claude's
ranking predicted the participant's own only weakly, at a slope of 0.3.

**The governance extension.** The September Know Your Agent article framed four
questions a merchant's checkout must answer. This adds a fifth, upstream of all
of them: whether the agent understood this particular person well enough to
deserve authority. Anthropic proposes a representation test, and participants
who said its summary of them missed nothing would delegate 34% of their book
budget against 23% for those who said it missed something, a nine-point gap
after controlling for what each would give a well-read friend (p < 0.05,
n = 112).

**Restraint recorded.** Anthropic's headline 30% delegation average is
deliberately omitted from the body, consistent with the September
adoption-definition standard that a delegation percentage is meaningless
without its level. Only the within-study comparison is used. The 61% is stated
as pairwise agreement with its three baselines (53% popularity, 55%
collaborative filtering, 61% algorithm and 57% friends in the reference study),
never as "understands people 61%."

**Standards applied.** Both Anthropic primary sources read in full, including
the 26-page PDF and all 27 footnotes. Anthropic's position as the developer of
the system being studied is disclosed in the body as not independent. 1,101
source body words, three internal links, one closing question, zero em dashes.

**Key commit.** See the commit adding
`Content/blog/anthropic-project-swap-agentic-commerce-shopper-preferences.md`.

**Follow-ups, both Board-approved and shipped in Release 1.29.** A bounded AEO
evidence update distinguishing product readiness from shopper representation,
and a precise Shift 07 evidence update in AI Commerce 2027.

---

## Release 1.27 - The strategy line moves upstream (2026-10-03)

**What changed.** New article at
`/blog/amazon-full-funnel-campaigns-ai-channel-mix`, on Amazon Ads' September
29, 2026 Full-Funnel Campaigns release. Ships with a hand-authored OG card and
a generated insert script built from the approved draft.

**Why it matters, and the belief it revises.** The March 2026 Marty article
advised: "Keep the strategic layer (budget allocation, target ROAS, channel
mix, product prioritization) with a human. Let the AI handle execution within
those constraints." Amazon's own documentation now executes two of those four.
The product FAQ states Full-Funnel Campaigns "uses a daily budget, which
Amazon's AI then allocates across sponsored ads, display, video, and streaming
TV in real time," and the unBoxed recap states "AI handles the channel mix,
creative, audiences, and optimization." Target ROAS stays human and optional.
Product prioritization is split and partly undisclosed.

**The strongest evidence is the delegation-level contrast.** DVA+ publishes a
capability table in which the default mode sets budget once and lets AI
optimize delivery, while advanced settings return "format-level allocation,
budget flighting, budget and frequency caps" and "granular per-format
configuration." Format-level allocation exists at Amazon as a control in one
campaign type and is absent from the other, so delegation level has become a
product choice.

**Protected lines.** The concession that channel mix has not stopped being
strategy but has stopped requiring a human to make every allocation decision;
"The strategic layer did not disappear. It moved upstream."; the four-item
audit split; the surviving half of the March principle; the Long-Term ROAS
proof boundary; and the three-step March to August to October progression. All
recorded in the source draft's PROTECTED SECTIONS block.

**Primary-source corrections made during the audit.** Four premises in the
assignment brief did not survive: the unBoxed recap is "The 11 biggest
takeaways," not 9; "open beta" is DVA+ status language, not Full-Funnel's,
which Amazon describes as "now available to all advertisers in the United
States" against a narrower FAQ eligibility list; the footnote reads "Amazon
internal. June - August 2026. Based on early beta results" with the denominator
"independently configured campaigns," not a blended beta average; and the
advertiser sets a daily budget with a stated minimum, not a total budget.

**Novelty constrained deliberately.** Performance Max and Advantage+ are named
in the body as prior art, and Full-Funnel Campaigns was announced at unBoxed
2025 with continuous adjustment of "budgets, audiences, and tactics" already in
the description. The event is maturation plus published evidence, not
invention.

**Corpus discipline.** The August Trade Desk article already argued that the
buyer's work moves up a level, so that conclusion is cited rather than
re-claimed. The Editorial Board confirmed that internal link as editorially
necessary.

**Standards applied.** Six Amazon primary sources read directly, including the
2024 Long-Term Sales definition page that establishes the metric contains
modeled 12-month future value. 1,079 source body words, three internal links,
one closing question, zero em dashes.

**Key commit.** See the commit adding
`Content/blog/amazon-full-funnel-campaigns-ai-channel-mix.md`.

**Follow-up.** None. AI Commerce 2027 explicitly NO CHANGE: Shift 08 carries
merchant-agent control-surface material, but its spine is reliability evidence
and Amazon published no error or intervention rate here.

---

## Release 1.26 - Flagship correction: WebMCP is shipped, not proposed (2026-10-02)

**What changed.** AI Commerce 2027, Shift 05 ("Commerce stacks grow a second
interface for software"). Three edits, approved by the Editorial Board after the
WebMCP checkout article cleared production.

1. The WebMCP line in `changed2026` described the standard as a W3C draft
   implemented behind a flag in Chrome Canary. It now records what actually
   shipped: Shopify made WebMCP tools live on August 5, 2026 across every Liquid
   storefront and the Hydrogen developer preview with nothing to install or
   configure, and extended the pattern into checkout on September 28. The W3C
   drafting date and early browser support are retained, because both remain
   true.
2. The signal is marked partly satisfied. A major commerce platform shipping an
   agent interface as a default capability rather than an app is no longer a
   prediction.
3. The remaining watch item is now the first published incident where the human
   and agent interfaces disagreed about price or availability, and the first
   published WebMCP order volume or error rate from a major platform.

**Why.** The page was published on September 21, six weeks after Shopify shipped
WebMCP. Describing a live platform capability as a proposal is the kind of error
that makes a living research page worse than no page. The self-correction is
also stated in the article body as my error, not an industry oversight.

**What did not change.** No new tracker row. The `unproven` paragraph stands:
broad adoption is still open, browser support is still early, and nobody has
published what maintaining a second interface costs to run. MCP and UCP lines
untouched, so the protocol distinction between page surface, tool surface and
transaction surface is preserved.

**Dates.** `LAST_UPDATED` and `STATIC_LAST_MODIFIED.aiCommerce2027` both moved
from 2026-09-24 to 2026-10-02.

**Follow-up.** None open on this shift. The watch item is now falsifiable by a
published number rather than by a shipment.

---

## Release 1.25 - A second front door (2026-10-02)

**What changed.** New article at
`/blog/shopify-webmcp-checkout-ai-agent-storefront`, on Shopify's September 28,
2026 extension of WebMCP support to checkout. Ships with a hand-authored OG card
and a generated insert script built from the approved draft.

**Why it matters.** Shopify shipped WebMCP cart and product tools live on August
5, 2026 and extended the same pattern to checkout seven weeks later. The
architectural point is that this is not a parallel storefront for machines.
Shopify's August changelog states that agent actions happen on the shopper's
live session, and the cart tools call the same storefront actions apps use, so a
theme that opens a cart drawer on update opens it for the agent's call too. One
commerce session, two interfaces into it.

**What the article does not claim.** No autonomous purchasing: `complete_checkout`
requires buyer confirmation, `update_checkout` does not touch line items, and
there is no cancel tool. No transaction volume, error rate, or merchant adoption
figure is published, and the article says so rather than estimating.

**Protected lines.** The shared-state evidence, the four buyer-authority
distinctions, the documented limitations, and the self-correction sentence, all
recorded in the source draft's PROTECTED SECTIONS block.

**Standards applied.** Three Shopify primary sources read directly (the
September 28 changelog, the Checkout WebMCP developer docs, the August 5
changelog). Protocol discipline held: WebMCP is the page-level tool surface, not
MCP generally and not UCP. 1,075 body words, two internal links, one closing
question, zero em dashes.

**Key commit.** See the commit adding
`Content/blog/shopify-webmcp-checkout-ai-agent-storefront.md`.

**Follow-up.** AI Commerce 2027 Shift 05 still describes WebMCP as a W3C draft
behind a Chrome Canary flag. Correction approved and executed separately in
Release 1.26.

---

## Release 1.24 - The recommendation gap (2026-10-02)

**What changed.** New article at
`/blog/ai-shopping-retailer-recommendation-gap-lightspeed-vaer`, on the Vaer AI
study conducted for Lightspeed Commerce analyzing roughly 460,000 AI shopping
responses. Ships with a hand-authored OG card and a generated insert script
built from the approved draft.

**Why, and the correction it makes.** The August citation teardown article
asserted that "citation and recommendation are the same discipline." This
evidence shows that was too compressed. The corpus position is now that the two
share a foundation and separate once the model has enough evidence to choose
among merchants. Large and small retailers hold roughly 38% of citations each,
and by the lead recommendation a large chain wins about two and a half times as
often.

**Protected lines.** "Citation is evidence of retrieval. Recommendation is
evidence of selection." used as a section heading, and "A citation dashboard can
tell you the AI saw you. It cannot tell you the AI chose you." Both recorded in
the source draft with the corrected formulation.

**Standards applied.** Both primary sources read in full. Sponsorship is
disclosed early in the body, since Lightspeed sells to the retailers the study
found disadvantaged and Vaer sells AI search advisory. The full technical report
is available on request rather than published, so the article states the work
cannot be independently reproduced, and the claimed 95% confidence intervals
appear in neither public document. The 90 to 94% head-to-head figure is bounded
on first use as model priors rather than live behavior. Retailer never becomes
brand. No citation-to-traffic or recommendation-to-purchase claim appears. The
rational-fulfillment counterargument has its own section, because the pattern
may be a response to fulfillment probability rather than a defect. 1,077 body
words, three internal links, zero em dashes, one closing question.

**Deliberate exclusions.** The Censuswide consumer survey, whose field dates,
weighting and margin of error are undisclosed. The prompt-modifier experiment,
to avoid a prompt-tips article. Links to the DoorDash piece and to The Assistant
Builds the Cart, to avoid a series effect and a retailer-versus-product
conflation.

**Living research gate.** No change. Recommendation-visibility research from a
sponsored study with unpublished methodology advances none of the eight shifts.
`LAST_UPDATED` unchanged.

**Follow-ups.** The August citation teardown article now contains a claim this
release corrects. Consider adding a short pointer from that article to this one
so the corpus does not hold both positions silently.

---

## Release 1.23 - Where the exploration went (2026-10-02)

**What changed.** New article at `/blog/doordash-ai-shopping-messy-middle-discovery`,
on DoorDash's September 30 Ask DoorDash data and Text DoorDash beta, and what
they suggest about where product discovery actually happens. Ships with a
hand-authored OG card and a generated insert script built from the approved
draft.

**Why.** The corpus owned compression of the exploration loop, cart assembly and
mediation. It had never examined what happens to the supply universe before a
shortlist forms.

**Editorial position, and a narrow belief revision.** The March 2026 article
argued AI compresses the exploration loop. That was right about the human
experience and incomplete about the work. DoorDash describes Ask as connecting a
customer to a restaurant that "might not have caught their eye in their usual
scroll," and reports that nearly half of assistant restaurant orders went to
local spots the customer had not tried. The visible consideration set shrinks
while the searched set plausibly grows. The messy middle did not disappear, the
shopper outsourced it.

**Protected lines.** "The messy middle did not disappear. The shopper outsourced
it." and "The messy middle moving into software does not remove gatekeeping. It
makes more of the gatekeeping invisible." Both recorded in the source draft. The
second one is what keeps the piece from becoming an optimistic long tail story.

**Standards applied.** Four primary sources read in full, footnotes included.
Four caveats are load-bearing and recorded as protected: the revision stays
narrow, "discovered" is undefined by DoorDash so the 40,000 figure never carries
the thesis, the three grocery statistics come from different measurement windows
and are never presented as one experiment, and local is not independent while
never tried can only mean never ordered from on DoorDash. Sponsored presence
inside Ask is undocumented in DoorDash's own advertising materials and is
reported as an absence. No causal language anywhere. 1,073 body words, two
internal links, zero em dashes, one closing question.

**Living research gate.** No change. First-party marketplace data with no sample
sizes, no controls and a self-selected user base, in one category.
`LAST_UPDATED` unchanged.

**Follow-ups.** None specific to this article. The index-refresh prototype route
was removed from `src/app/lab` before this release; a stale generated type in
`.next` from that route briefly failed typecheck and was cleared.

---

## Release 1.22 - What a theme is for (2026-10-01)

**What changed.** New article at `/blog/shopify-canvas-ai-themes-design-contract`,
on Shopify's October 1 launch of Canvas and what AI generation does to the role
of the ecommerce theme. Ships with a hand-authored OG card and a generated
insert script built from the approved draft.

**Why.** The corpus covered conversational store building in October 2025
through the Lovable article, and closed-loop measurement through Noibu. It had
never asked what happens to the theme itself when an agent writes the code.

**Editorial position, and a belief revision.** The 2025 article framed AI
generation as an alternative to templates. The Canvas evidence supports a
different reading: the theme becomes the design contract underneath the agent.
Shopify's design director says generating code was easy and guiding design
decisions was hard, and Shopify simplified theme architecture specifically to
make store structure legible to Sidekick. Generating the code is becoming easier
than deciding what the code should produce.

**Protected line.** "Generating the code is becoming easier than deciding what
the code should produce." Recorded in the source draft, with an instruction not
to restore the stronger "productizing judgment" phrasing, which outruns the
evidence.

**Standards applied.** Four primary sources read in full: the newsroom post, the
Help Center requirements page, and both developer community posts. Every
limitation is reported from documentation: early access, certain stores only,
desktop only, Shopify-developed and custom themes only, no third-party themes,
no app blocks or embeds, no Markets, Translations or Rollouts, no theme updates
for Canvas-edited themes, and no theme file download. The 25 million theme edits
figure carries its missing unit and missing denominator and is never converted
into stores or merchants. Design contract is used as Shopify's term, with the
design system reading flagged as interpretation. Canvas feedback is described as
artifact validation, explicitly not outcome measurement, preserving the Noibu
distinction. 1,101 body words, two internal links, zero em dashes, one closing
question.

**Living research gate.** No change. Merchant-side tooling in early access with
no outcome evidence advances none of the eight shifts. `LAST_UPDATED` unchanged.

**Follow-ups.** None specific to this article.

---

## Release 1.21 - Payment choice as policy (2026-09-30)

**What changed.** New article at
`/blog/agentic-commerce-payment-choice-policy-idemia`, on IDEMIA Secure
Transactions' agentic commerce solution and what happens to payment-method
choice when the checkout selector disappears. Synchrony and Oxford Economics
supply supporting consumer evidence. Ships with a hand-authored OG card and a
generated insert script built from the approved draft.

**Why.** The corpus owned agent identity, deterministic authorization,
liability, fraud protection and the disappearance of the checkout page. It had
never asked how a payment method gets chosen when no human is looking at the
options.

**Editorial position.** The industry is shipping payment-policy enforcement
before it has published payment-policy selection. IDEMIA names the challenge as
making cards "available, trusted and selectable" to an agent, then publishes
tokens restricted by merchant, amount, category and time, consent-gated release,
FIDO2 authentication and dispute evidence. No selection mechanism is documented
anywhere: no credential discovery interface, no eligibility signal, no
preference channel, no ranking. That missing half is the article.

**Protected lines.** "The next payment shelf may be a policy object rather than
a row of logos." "A payment method can be accepted by the merchant and still be
invisible to the agent." Both recorded in the source draft, along with the
enforcement-before-selection framing, the IDEMIA selectable and Synchrony
recognizable pairing, and the constraint that verified implementations still
leave payment choice with the person.

**Standards applied.** Both releases read in full. The IDEMIA announcement is
reported as capability, with availability, deployments, volume, geography,
pricing and integration requirements all stated as undisclosed. The agent is
never described as authorizing. Every Synchrony figure is presented as stated
comfort rather than behavior, per the adoption-definition standard. No
private-label decline claim, no pay-to-play allegation, and restricted tokens
are noted as predating agentic commerce. 1,148 body words, three internal links,
zero em dashes, one closing question.

**Living research gate.** No change, and the reasoning is recorded: a vendor
capability announcement with no named deployment, no published selection
interface and no transaction volume is a product launch, not tracker evidence.
`LAST_UPDATED` unchanged.

**Follow-ups.** The `gen-og-png.mjs` duplicate-PNG cleanup ran by hand again.

---

## Release 1.20 - The shared buying interface (2026-09-30)

**What changed.** New article at
`/blog/retail-media-programmatic-buying-openrtb-koddi-teads`, on the Teads and
Koddi partnership opening participating onsite retail inventory through OpenRTB
in the U.S. and Europe. Ships with a hand-authored OG card and a generated
insert script built from the approved draft.

**Why.** The corpus owned retail media as placement, AI surface, rentable
infrastructure, eligibility and data moat. It had never covered the buying
interface or what standardization does to differentiation.

**Editorial position.** The buying pipe can standardize without the commerce
signal standardizing with it. The IAB Tech Lab's Product Listing Ad extension,
final since January 24, 2025, standardizes how a buyer asks for a product
placement and which products are allowed or blocked. It explicitly does not
specify product feed structure, and nothing in it standardizes ranking, auction
logic, pricing, reporting or measurement. Koddi and Wolt both state that
inventory, pricing, quality and monetization control stay with the retailer.

**The measurement absence is load-bearing**, not incidental. The announcement
describes access, not attribution, and discloses no data-sharing or reporting
terms. That absence is the evidence for the article's argument that the most
valuable layers are the ones the protocol does not normalize. It is recorded in
the source draft as protected emphasis.

**Corpus progression.** Chapter one, September 22: a retailer can rent the
infrastructure beneath its media network. Chapter two, this article: advertisers
can increasingly reach that inventory without entering the retailer's
proprietary interface. Gopuff appears in both, in two markets on two rented
stacks, which makes the progression concrete rather than rhetorical.

**Standards applied.** The Teads release and the IAB Tech Lab post read in full.
Only the three networks the release names in context are named; Koddi's
boilerplate customers are not presented as participants. Deal structures are
reported as undisclosed. Commoditization is framed as risk, never as a finding,
and the draft states that nothing here makes two networks interchangeable. 1,106
body words, two internal links, zero em dashes, one closing question.

**Living research gate.** Checked and skipped. Advertising plumbing with no
agent or AI claim. No tracker row, `LAST_UPDATED` unchanged.

**Follow-ups.** The `gen-og-png.mjs` duplicate-PNG issue recurred for a fifth
time and was cleaned by hand again. The fix is queued and should land before the
next article.

---

## Release 1.19 - Negative permissions and the customer promise (2026-09-29)

**What changed.** New article at
`/blog/walmart-sparky-ai-personalization-pricing-governance`, on John Furner's
September 25 customer letter and the governance model it implies. Ships with a
hand-authored OG card and a generated insert script built from the approved
draft.

**Why.** The corpus covered Sparky commercially, Rufus memory as a capability,
and agent authority as operational scope. It had never covered pricing
governance or the question of which held data may influence which decision.

**Editorial position.** Action permission asks what an agent may do. Data-use
permission asks which signals may influence a given decision. Walmart's
commitments constrain no action Sparky takes; they remove the eligibility of
income, shopping history, urgency and estimated ability to pay to shape price,
and the eligibility of shared information to suppress cheaper options. The
lineage is purpose limitation from privacy law; what is new is that the
constraint attaches to a model's decision rather than to a pipeline.

**Protected lines.** "The most important AI permissions may eventually be the
negative ones." "The data that makes an agent better at serving a customer can
also make it better at extracting from that customer." "Price parity is not
economic neutrality." All three are recorded in the source draft as protected,
along with two protected framings: Walmart's asymmetry, and the FTC contrast.

**Standards applied.** Walmart's letter and the FTC proposed policy statement
read in full as primary sources. The FTC statement is described as proposed, not
law, including its own text that it does not bind the FTC or the public. Five
pricing terms are kept separate. Walmart's position is never flattened into
rejecting personalization: the commitment forbids raising a price and hiding
cheaper options, not personalized discounts. No allegation is made against any
company, and the Sparky rule is framed as foresight. Same-day timing with the
FTC comment deadline is stated as coincidence. 1,149 body words, three internal
links, zero em dashes, one closing question.

**Living research gate.** Checked and skipped. A company policy commitment is
not infrastructure or deployed capability. No tracker row, `LAST_UPDATED`
unchanged.

**Follow-ups.** The `gen-og-png.mjs` duplicate-PNG issue recurred and was
cleaned by hand a fourth time. Worth fixing before the next publish.

---

## Release 1.18 - Basket data versus spend data (2026-09-28)

**What changed.** New article at
`/blog/commerce-media-basket-data-spend-data-citi`, on Citi Commerce Media and
the two data structures now competing in commerce media. Ships with a
hand-authored OG card and a generated insert script built from the approved
draft.

**Why.** The corpus had just asked who qualifies to own commerce media. This
asks what kind of commerce data actually differentiates once they qualify.

**Editorial position.** Retailers know more about the basket. Payment networks
know more about the spend. Neither has the whole picture. Citi is the inverse of
McDonald's: it can observe a qualifying card transaction after exposure, which
McDonald's could not, but it sees merchant, amount, category and timing rather
than the product, and only spending that runs on its own cards.

**Standards applied.** Citi's two releases, its advertiser site, PayPal's
advertiser pages, Mastercard's October 2025 release and Citibank's consumer
privacy notice. The 70 million figure carries its footnote scope in the body,
since it counts cardmembers rather than bank customers. The 5x is presented as a
Citi-reported result from a Citi-run test using a method Citi names but does not
document. Kard is stated as pending. Neither data structure is called superior,
and the objective-level claims are labelled hypotheses. 1,149 body words, one
internal link, zero em dashes, one closing question.

**Board safeguards applied before publish.** The instrument-level limitation now
sits in the same paragraph as the protected line about seeing the outcome, not
only in the counterarguments. The Mastercard and Citi observation is stated
observationally, with no implied causation between the 2025 relationship and the
2026 launch.

**Privacy finding.** The commerce media materials are far more specific about
measurement capability than about the consumer-data mechanics behind it. Consent
posture, personalization level, customer controls and whether advertisers
receive underlying records are all undisclosed, and which privacy-notice
category this activity occupies is not stated anywhere I could find.

**Living research gate.** Checked and skipped. Advertising data architecture
with no agent or AI claim, consistent with the Instacart and McDonald's
decisions. No tracker row, `LAST_UPDATED` unchanged.

**Follow-ups.** The `gen-og-png.mjs` duplicate-PNG issue logged in release 1.17
recurred again on this run and was cleaned by hand a third time.

---

## Release 1.17 - McDonald's Media Network and the missing loop (2026-09-27)

**What changed.** New article at
`/blog/mcdonalds-media-network-commerce-media-without-marketplace`, on
McDonald's September 23 Investor Day disclosure of McDonald's Media Network.
Ships with a hand-authored OG card and a generated insert script built from the
approved draft.

**Why.** The corpus covered retail media as placement, as AI surface, as
campaign automation, and as infrastructure a retailer builds or rents. It had
never asked what makes a company eligible to own commerce media at all.

**Editorial position.** Authenticated demand may be enough to enter commerce
media, but not enough to inherit retail media economics. McDonald's has
identity, purchase history, frequency and owned surfaces. It has not
demonstrated closed-loop measurement, and the structural reason is that a
third-party advertiser converts somewhere McDonald's cannot observe. Closer to
addressable media with a first-party audience than to Walmart or Amazon retail
media.

**H1 decision.** The brief preferred "Retail Media Just Outgrew Retail",
conditional on the architecture surviving research. It did not survive
intact, so the piece ships as "McDonald's Is Building a Media Network Without a
Marketplace". The Editorial Board confirmed the deviation.

**Standards applied.** McDonald's Form 8-K exhibit and the Investor Day
transcript for every company claim; trade reporting labelled and linked for
placement detail only. The billion-dollar figure is presented as the company's
own word, aspiration, and the article states it is not guidance and appears in
none of the seven published 2030 financial targets. Measurement is never
presented as established: the word attribution does not appear in the transcript
at all. The franchise-mix target, from about 95% franchised today to about 98%
by the end of 2028, is kept prominent because the pilot sits in the estate the
company is deliberately shrinking. The Investor Day slide deck refused automated
retrieval, and the article discloses that limit. 1,150 body words, two internal
links, zero em dashes, one closing question.

**Living research gate.** Checked and skipped. Advertising infrastructure on
human surfaces with no agent or AI claim, the same reasoning applied to the
Instacart and Gopuff article. No tracker row, `LAST_UPDATED` unchanged.

**Follow-ups.** `scripts/gen-og-png.mjs` scans `public/images/blog/*.svg` and
writes a PNG for every SVG it finds, so the two editorial diagram SVGs now
produce duplicate PNGs in `public/images/blog-og/` on every run. Removed twice
by hand. Either move diagram assets to their own directory or give the generator
an ignore list.

---

## Release 1.16 - Agentic commerce adoption definition problem (2026-09-26)

**What changed.** New article at
`/blog/agentic-commerce-adoption-definition-problem`, comparing the Global
Payments Agentic Commerce Report (published September 23, fielded May 2026) with
the ACI Worldwide and YouGov research (published September 16, fielded June
2026). Ships with a hand-authored OG card and a generated insert script built
from the approved draft.

**Why.** The corpus owned forecasts, journey measurement and agent authorization
on payment rails. It had never asked whether consumer adoption statistics
measure the same behavior.

**Editorial position.** Assist, recommend, prepare, approve, bounded delegation
and autonomous purchasing are different grants of authority. Two of the six are
barely measured, including prepare, which is closest to what platforms actually
ship. The lead finding is that ACI describes one 7% figure three different ways
inside a single release, so the definition problem appears inside a source
before any two studies are compared.

**Standards applied.** Primary releases only for every figure. Population scope
was checked rather than inferred: only two Global Payments numbers are
explicitly attributed to Americans, and the article says so. The brief's 5% and
2% autonomous split could not be verified from any public source and was
dropped in favor of the published 7%. Both full reports sit behind lead-capture
forms and were not obtained, which the piece discloses. Both sponsors are named
as payments companies with a commercial interest. Willingness is never presented
as behavior. 1,115 body words, three internal links, zero em dashes, one closing
question.

**Living research gate.** Checked and deliberately skipped. The AI Commerce 2027
tracker records infrastructure and deployed capability, not stated-preference
surveys, so no row was added and `LAST_UPDATED` is unchanged. The Editorial
Board agreed. If this belongs anywhere on the flagship later, it is the
disconfirming and adoption-evidence discussion.

**Follow-ups.** None specific to this article.

---

## Release 1.15 - Editorial diagram, responsive (2026-09-24)

**What changed.** Added a two-model editorial diagram to
`/blog/agentic-commerce-platform-default-shopify-google`, placed between "The
default is the distribution mechanism" and "Discoverable, transactable,
measurable". Two hand-authored SVGs: a 16:9 desktop version and a stacked
mobile version redrawn for narrow screens rather than scaled down. Delivered
through `<picture>`, with the mobile SVG under 640px and a PNG fallback for
surfaces that cannot render SVG.

**Why.** The article's central contrast, integration versus governance, is
structural and reads faster as a diagram than as prose.

**Accessibility.** Explicit page-level `alt` on the `img` element, in addition
to the `aria-label` inside each SVG. The alt states the concept rather than
repeating the graphic's text.

**Standards applied.** Brand palette only, no logos, no imagery, no gradients.
Article copy, H1, metadata and the AI Commerce 2027 page were not touched, and
the update script aborts if the prose changes by a single byte.

**Type sizing.** The article's content column measures 720px, so the first cut of
the 16:9 asset rendered at roughly 12px effective type. Step text was raised to
32px in the 1600 viewBox, about 14px effective, and the transition marker was
rotated into the gutter because the horizontal chip collided with the governance
rail at the larger size.

**Follow-ups.** The mobile breakpoint is 640px. Revisit if the blog's content
column width changes.

---

## Release 1.14 - Agentic commerce as a platform default (2026-09-24)

**What changed.** New article at
`/blog/agentic-commerce-platform-default-shopify-google`, on Shopify making
direct checkout in Google AI Mode and Gemini active by default for eligible
stores. The living research page was updated in the same cycle: a dated
`EVIDENCE_TRACKER` row, a fourth `changed2026` line on shift two, `LAST_UPDATED`
and `STATIC_LAST_MODIFIED.aiCommerce2027` moved to 2026-09-24. Ships with a
hand-authored OG card and a generated insert script built from the approved
draft.

**Why.** The corpus owned agentic checkout as an architecture question and as a
discovery question. It had never covered the moment agent distribution became a
platform-managed setting with an opt-out.

**Editorial position.** The Google channel is the evidence; the story is channel
governance. Shopify's managed default keeps channels active, keeps direct
checkout on where supported, and enrolls stores in agentic storefront channels
that do not exist yet. What moved is the burden: activation used to require a
decision, and now review does. The durable formulation to carry forward is that
when technical integration stops forcing a channel decision, governance has to
replace the friction that used to create one.

**Standards applied.** Primary sources only: Shopify's Help Center pages for the
Google channel and for managing agentic storefronts, Google's Merchant Center
UCP and UCP onboarding articles, and Shopify's January 11, 2026 post. Every
tradeoff was verified on the Google channel page itself rather than inferred
from the near-identical Microsoft Copilot page. Search Engine Roundtable is
cited for rollout timing only. PPC Land's "without asking" framing was not used,
since the documentation shows supplemental terms, an admin control and a
documented opt-out. The measurement claim is qualified to "some of the
instrumentation" because server-to-server events and Shopify channel reporting
survive. No adoption, volume or conversion claim appears. 1,120 body words, four
internal links, zero em dashes, one closing question.

**Living research gate.** Satisfied in this cycle. Shift one was left untouched
by editorial decision. The new shift two line ends with "and it adds no volume
evidence at all", which keeps the update inside the page's central discipline
that infrastructure exists and adoption evidence does not.

**Follow-ups.** None specific to this article.

---

## Release 1.13 - Instacart, Gopuff and retail media as layers (2026-09-22)

**What changed.** New article at
`/blog/instacart-gopuff-carrot-ads-retail-media-infrastructure`, on Gopuff
adopting Instacart Carrot Ads for its own storefront while continuing to run
Gopuff Ads. Ships with a hand-authored OG card and a generated insert script
built directly from the approved draft in `Content/blog/`.

**Why.** The corpus covered retail media as placement, as AI surface and as
campaign automation, and never covered who builds and operates the
infrastructure underneath a retailer's media business.

**Editorial position.** This is unbundling, not outsourcing. Gopuff kept the
commercial layer and rented the plumbing, and the operator question is shifting
from whether to build a retail media network to which layers are differentiating
enough to justify owning. The piece separates ownership of a layer from control
of a business.

**Standards applied.** Two primary sources: the September 22, 2026 Instacart and
Gopuff release, and Instacart's own November 6, 2025 Carrot Ads newsroom post.
The brief's proposed 220 partner / 7,000 advertiser baseline could not be
verified from a primary source and was replaced with the verified 240+ / 7,500+
pair. MRC accreditation is described as validating measurement process for named
metrics, explicitly not as evidence of incremental sales or partner
profitability. The network effect is labelled a hypothesis. 1,118 body words,
one internal link, zero em dashes, one closing question.

**Living research gate.** Checked against the eight shifts on
`/ai-commerce-2027` and no tracker row added. The development is retail media
infrastructure on human storefronts and makes no agent or AI surface claim, so
it does not materially update a shift. `LAST_UPDATED` is unchanged.

**Follow-ups.** None specific to this article.

---

## Release 1.12 - AI Commerce 2027 flagship research page (2026-09-21)

**What changed.** New route `/ai-commerce-2027`, the first TRH living research
page. Content lives in a typed module (`src/lib/ai-commerce-2027.ts`) and the
route is a thin renderer, so routine updates are data edits. The page carries an
executive thesis, an AI assisted ecommerce versus AI commerce distinction, an
HTML and CSS stack diagram, eight evidence-backed shifts, a disconfirming
section, an operator watchlist, and the 2027 AI Commerce Evidence Tracker seeded
with ten verified 2026 developments. Also added: a flagship OG card at
`/images/research/ai-commerce-2027.png`, a sitemap entry, and a homepage
discovery link under Research Areas.

**Why.** The corpus had 86 articles on individual developments and no synthesis
layer. This page is the hub that future AI commerce articles link back to, and
that links forward to them through the tracker.

**Editorial position.** 2026 built the infrastructure and produced almost no
evidence of use. No platform, network or retailer publishes agent initiated
transaction volume. The page states that gap plainly rather than implying
adoption is further along than it is.

**Standards applied.** Primary sources only for load-bearing claims (Google,
OpenAI, Tapestry, Cloudflare, Ant International, Sabre, W3C, Google Search
Central, five arXiv benchmark papers). Unverified payment claims from Visa,
Mastercard and PayPal were excluded rather than included to make the stack look
complete. Benchmark findings are labelled as simulations throughout. 3,973 prose
words, 16 internal links, zero em dashes, one closing question.

**Accessibility note.** This page uses `#42a5c8` for accent text rather than
`brand-accent` (`#2d7d9a`), which measures 3.17:1 and fails AA for body text.
Borders and fills still use `brand-accent`. This is a deliberate local variance
pending the site-wide contrast fix in the backlog.

**Follow-ups.** Apply the same accent fix site wide. Keep the tracker current per
the living research gate in the operating system doc.

## Release 1.11 - www hostname redirects to the apex (2026-09-13)

**What changed.** Configuration only, in the Vercel dashboard. No code or DNS
change. `www.theroberthu.com` was added to the project as a **308 Permanent
Redirect** to `theroberthu.com`. `theroberthu.com` remains connected to
Production and is unchanged.

**Why.** `www` had a DNS A record pointing at Vercel (216.198.79.1, same as the
apex), but the hostname had never been added to the Vercel project, so no
certificate was issued. `http://www` redirected to `https://www`, which then
failed TLS with "no alternative certificate subject name matches target host
name". Anyone typing `www` hit a certificate error, and Search Console reported
it as a Redirect error.

**How it was configured.** Two defaults in Vercel's Add Domains dialog would
have been harmful and were deliberately unchecked: "Redirect apex domains to
www" (would have flipped the canonical host to `www`, contradicting every
canonical tag, sitemap entry and internal link) and "Include apex and www
variants" (would have applied the redirect to the live apex as well, pointing it
at itself). The redirect was also changed from the default 307 Temporary to 308
Permanent so search engines consolidate `www` onto the apex. The existing DNS
record already satisfied Vercel's validation, so no DNS edit was needed.

**Verified.** `https://www.theroberthu.com/` returns 308 to
`https://theroberthu.com/` then 200. Deep paths are preserved
(`/blog/npci-upi-ai-agent-authorization` redirects to the same path on the
apex). `http://www` resolves in two hops, HTTPS upgrade then the apex redirect.
The apex still returns 200 directly. Certificate issued for
`CN=www.theroberthu.com`, valid 2026-09-13 to 2026-12-12; Vercel renews it
automatically.

**Follow-ups.** Search Console's "Redirect error" validation for the `http://`
URLs may now pass on a new validation run. The "Page with redirect" rows remain
expected and should not be re-validated.

## Release 1.10 - Stop caching transient failures as article 404s (2026-09-13)

**What changed.** The article page's post lookup moved into a shared `getPost`
helper in `src/app/blog/[slug]/page.tsx` that uses `.maybeSingle()` and throws
on a request error, wrapped in React `cache` so `generateMetadata` and the page
share one request.

**Why.** A published article,
`6-dimension-geo-audit-framework-amazon-listing`, was observed returning 404
live, served from Vercel's cache (`x-vercel-cache: HIT`, then `STALE`), and
recovered to 200 about 40 seconds later. The article and template were fine; it
rendered locally. The lookup used `.single()`, which returns `data: null` both
when no row matches (`PGRST116`) and when the request itself fails (`fetch
failed`). The page checked only `data`, so it called `notFound()` in both cases,
and a transient Supabase failure during ISR regeneration was cached as a 404 for
a real article. Any article could hit this at random.

**Fix.** `.maybeSingle()` returns `{ data: null, error: null }` for a missing
row and sets `error` only when the request fails, so the two cases are now
distinct. A genuine miss still calls `notFound()`. A failed request throws,
which makes Next keep serving the last successful render instead of caching a
404.

**Verified.** Client behavior probed directly for real, missing and
unreachable-host queries under both `.single()` and `.maybeSingle()`. Locally:
the previously affected article, the newest article and the oldest-style article
all render 200 with correct titles, and a nonexistent slug still returns 404,
not 500. tsc, lint and build clean. Not verified: an induced live Supabase
outage, which is not practical to trigger safely; the stale-on-throw behavior
relied on is Next's documented ISR behavior.

## Release 1.9 - Server-rendered blog index (2026-09-13)

**What changed.** `/blog` filtering and pagination moved from client state to
`searchParams`, and `BlogPostGrid` became a server component.

- **Root cause.** `BlogPostGrid` called `useSearchParams()` inside a `<Suspense>`
  boundary with no fallback. That forces the subtree out of server rendering, so
  the server emitted nothing: no category filters, no cards, no pagination. The
  entire grid was client-only.
- **Second, larger problem found while fixing it.** Pagination was `useState`
  with no URL representation. There was no address for page 2, so `/blog`
  exposed 12 of 86 posts to anyone, crawler or human, with no path to the other
  74. Category state reached the URL via `replaceState`; pagination did not.
- **Fix.** `src/app/blog/page.tsx` reads `?category=` and `?page=`, filters and
  slices server-side, and passes a ready list down. Category chips and
  pagination are now `<Link>` elements. `BlogPostGrid` dropped `'use client'`,
  `useState`, `useEffect`, `useSearchParams` and `Suspense`.
- **Metadata.** `generateMetadata` gives every view a self-canonical, a distinct
  title ("GEO & SEO", "Research Notebook - Page 2") and a category-specific
  description. Pagination carries `rel="prev"` / `rel="next"`.
- **Out-of-range guard.** `?page=999` rendered the last page while
  self-canonicalising to `?page=999`, which would have minted unbounded
  indexable URLs. `generateMetadata` now runs a head-only count query and clamps
  the canonical to the real last page. An unknown `?category=` falls back to All
  and canonicalises to `/blog`.

**Why.** The index page contributed almost no internal linking, and any crawler
that does not execute JavaScript saw an empty archive. Posts were never
orphaned, since the sitemap carries all 86 and every article surfaces Related
Research, but the shape of the archive was invisible.

**Impact.** Every category and page combination is now a real, crawlable,
shareable URL, and the full grid ships in server HTML. `/blog` changes from
static to server-rendered on demand (`revalidate = 60` still caches the data);
article pages remain statically generated. Verified across `/blog`, `?page=2`,
`?page=8`, `?page=999`, two categories, an invalid category, and an
out-of-range category page.

**Also shipped.** `POSTS_PER_PAGE` 10 -> 12, so the three-column grid has no
empty slots in the last row (commit `4517c82`).

**Blog hero spacing and copy (2026-09-13).** The hero and the grid section
stacked two full `md:py-28` paddings, 224px of empty space between the subtitle
and the category chips on desktop, with no divider to justify it. Hero is now
`pt-20 md:pt-28 pb-10 md:pb-14` and the grid section drops its top padding:
56px desktop, 40px mobile. The stale consulting-era copy was replaced: H1
"Insights & Strategy" became "Research Notebook" (matching the page's own
metadata title), and "Thoughts on e-commerce, AI, and building systems that
scale. No fluff, just what works." became "How technology is changing commerce,
and what operators need to understand before the shift becomes obvious." The
accent glow was redrawn as a radial gradient instead of a `blur-3xl` circle,
because the tighter padding would otherwise clip the blur mid-fade at the
section edge; the gradient is transparent before the edge and visually
near-identical. Verified at 375px and 1024px: zero horizontal overflow, chips
wrap cleanly, no clipping.

**Follow-ups.** Category URLs are still absent from the sitemap. Route-based
categories (`/blog/category/geo-seo`) remain the cleaner long-term structure but
are deliberately deferred while the taxonomy review is open in the backlog.

## Release 1.8 - About page professional narrative (2026-09-10)

**What changed.** Targeted editorial revision of `/about`. No rebuild, no
component or styling changes beyond one card-width adjustment the new content
required.

- **Career section restructured.** Ten flat stage pills (Marketing, Startup,
  Technology, Marketplaces, Amazon, ...) became three connected chapters:
  Build, Adapt, Scale. Each carries its stages plus what that period taught.
  All ten original stages survive inside the chapters; Agency was added to
  chapter two. Timeline component, connector lines, glass treatment and gold
  emphasis on the final chapter all preserved.
- **Hero identity.** Accent line moved from "I study how technology changes
  commerce" to "I turn messy business problems into systems that work," with
  "Operator and builder" opening the body. The study line was kept, relocated
  into the body where it explains why he studies rather than serving as the
  whole identity.
- **Principles rewritten from observations to operating principles.** Five
  cards became four: start with the business problem, stay close to the work,
  prove the workflow before automating it, and the preserved "Understanding
  systems matters more than mastering tools." Four also fixes the orphaned
  fifth card in the two-column grid.
- **Research areas** gained "AI-Enabled Workflows" and "Agent Governance".
- **Meta description** now leads with operator and builder, keeping the domains.

**Why.** The page defined Robert primarily as a researcher, and the career
section read as a list of unrelated ecommerce roles rather than a progression.
The durable identity sits above any single domain or technology: an operator
and builder who turns ambiguity into systems.

**Impact.** Mobile verified at 375px: zero horizontal overflow, chapter cards
at 335px, longest stage string wraps to two lines without clipping. `tsc`,
`next lint` and `next build` all clean. Zero em dashes.

**Deliberately not changed.** `jobTitle` ("Commerce and Technology Researcher")
appears in eight places site-wide including the root layout, all four flagship
pages and `blog-schema.ts`. Changing it on `/about` alone would split the entity
across the site. If the operator identity should reach structured data, that is
a separate coordinated change.

**Removed, preserved here in case they are wanted back.** Two principles cut
when tightening to four: "Technology changes relationships more than
departments" and "AI is changing commerce because it changes customer decision
making". The third cut, about connecting ideas across disciplines, survives in
the closing section.

## Release 1.7 - Split editorial and search titles become the default (2026-09-04)

**What changed.** Documentation only. No live article, route, or database row
was modified.

- [01_EDITORIAL_STYLE_GUIDE.md](01_EDITORIAL_STYLE_GUIDE.md): new section
  "Titles: editorial H1 and search title". `title` is editorial (H1 +
  `Article` JSON-LD headline, answering "What is Robert's argument?");
  `meta_title` is search discovery (`<title>`, `og:title`, `twitter:title`,
  answering "What is the searcher trying to understand?"). Do not duplicate the
  H1 into `meta_title` by default, do not rewrite a good H1 to make it
  search-friendly, do not keyword-stuff. Every draft returns both titles with a
  line on why each fits its surface.
- [00_WEBSITE_OPERATING_SYSTEM.md](00_WEBSITE_OPERATING_SYSTEM.md): new
  "Split-title measurement (open experiment)" under Success metrics. Track
  split-title articles in Search Console and compare CTR against
  identical-title articles **at similar average positions**.
- [Content/blog/_TEMPLATE-research-article.md](../Content/blog/_TEMPLATE-research-article.md):
  `meta_title` is now a distinct search-title field with inline guidance, the
  header states the two-title requirement, and the JSON-LD `headline` is
  explicitly the editorial H1.
- `BLOG_STANDARDS.md` and `NEWS_TO_BLOG.md` (legacy, consulting-era): the
  conflicting "meta title = post title" rule was marked superseded and pointed
  at the style guide. The rest of both documents still contradicts current
  practice; backlogged.

**Why.** The first article published with deliberately separate titles,
`/blog/anthropic-claude-commerce-intelligence-layer`, showed 720 impressions,
15 clicks, 2.1% CTR at average position 7.6, against a site-wide 1.44K
impressions, 19 clicks, 1.3% CTR at average position 10.4 in the same window.

**Read that as an early signal, not as proven causality.** Nothing here
establishes that the title split caused the CTR difference, and no future
session should cite this entry as evidence that it did. See the Impact note
below for what is actually unresolved.

**Impact, stated carefully.** This is an early signal, **not causal proof**.
Freshness, query mix, topic demand, and the article's better average position
all plausibly contribute, and one article in one window cannot separate them.
The practice is adopted because it is cheap, reversible, and structurally
sound: the two surfaces genuinely serve different readers, and the template
already routes them correctly with no code change
(`post.meta_title || post.title` for metadata, `post.title` for the H1 and
schema headline).

**Known side effect.** `og:title` and `twitter:title` follow `meta_title`, so
social shares carry the search title rather than the editorial H1. Documented,
not fixed, and deliberately deferred to its own implementation pass. Pointing
`openGraph.title` at `post.title` in `src/app/blog/[slug]/page.tsx` is a small
change, but it alters live rendered behavior on every article, so it gets an
explicit change and its own verification rather than riding along with a
documentation update.

**Follow-ups.** New High backlog item to review high-impression / low-click
articles for `meta_title`-only optimization (Helium 10 MCP, ChatGPT Ads, Costco
ecommerce strategy, Trade Desk Kokai Zuma, Walmart Sparky AOV, Adobe AI
traffic), gated on query-level Search Console data. New Medium item to
reconcile or retire the legacy authoring docs.

## Release 1.6 - Consulting CTA removal from article bodies (2026-08-21)

**What changed.** Removed retired consulting calls to action, client
testimonials, service pricing, and links to retired service pages from **63 of
74 published article bodies** in Supabase (`scripts/cleanup-consulting-ctas.mjs`).

Operations applied:
- 46 whole CTA paragraphs deleted ("book a free 15-minute strategy session",
  "an e-commerce strategy consultation can help you").
- 17 paragraphs trimmed at sentence level, preserving the "For more on X, see
  <blog link>" sentences that shared those paragraphs.
- 11 client-testimonial blocks removed (two markup variants: an outer
  `div.blog-testimonial-cta` and a nested `div.blog-testimonial-block`).
- 58 `/services/*` links unwrapped, keeping the anchor text as plain prose.
- 2 service-pricing mentions ($499 audit) removed.

**Why.** The Operating System's first hard rule bans lead forms and
"book a call" / consultation CTAs. The Archive and Evolve pass covered routes,
metadata, and structured data but never touched article bodies, so the CTAs were
live on roughly 85% of published posts. 48 of them linked to
`/free-strategy-session`, which is archived and returns 404.

**Impact.** Site-wide scan now reports **0 hits** for
`/free-strategy-session` links, `/services/*` links, "consultation", "strategy
session", "strategy call", testimonial markup, `$499` pricing, and "book a free".
All 74 published posts have balanced `<p>`, `<div>`, and `<a>` tags with no empty
paragraphs or orphaned headings. No replacement CTA was inserted: every article
already renders the "Follow the research" newsletter banner plus an inline
newsletter card, so the consulting CTAs were pure duplication.

**Deliberately kept.** Three RecoScope product mentions (own product, not a
consultation) had only their trailing "Or book a strategy session" sentence
removed.

**Rollback.** Full pre-change snapshot of all 74 rows:
`backups/blog_posts-backup-2026-08-21.json`.

**Follow-ups.** `amazon-advertising-strategy-2026` retains third-person
credential framing ("Robert Hu has spent over 20 years watching brands make this
mistake"). It is not a CTA, so it was left alone; review for tone separately.

## Release 1.5 - Dead URL and Redirect Cleanup

**Release date:** 2026-07-26. Commit `7098408`.

**What changed.** GA4 landing-page data surfaced 42 sessions (about 6.5% of all
sessions) arriving on 404s at roughly 0% engagement, plus redirects that chained
or resolved into dead ends. Most of that traffic was Direct, meaning stale
external links rather than search results.

- `/free-strategy-session` -> `/about`. The retired consulting page was still
  drawing 12 sessions from external links such as the email signature and
  LinkedIn.
- `/blog/amazon-lens-live-ai-visual-search` -> `/geo/alexa-for-shopping`,
  `/blog/journey-ecom-ai` -> `/blog/ai-compresses-messy-middle-ecommerce`, and
  `/blog/how-to-start-online-business` -> `/blog`. All three predate the 2.0
  rebuild and exist in neither Supabase nor the repository.
- `/case-studies`, `/case-studies/` and `/case-studies/:slug*` -> `/about`. The
  route was archived and returned 404, and the trailing-slash rule redirected
  into that 404.
- Removed two redirect chains: `/geo-audit/results` and `/services/` now point
  straight at their destinations.
- Legacy service slugs repointed from the noindex `/services/*` sub-pages to
  live editorial destinations, so inbound links no longer dead-end for search or
  land readers on consulting copy.
- Corrected the stale `utm-tagging-guide.md` header, which still named the
  retired strategy-session page as the primary CTA.

**Analytical note.** Site-wide engagement of 24.73% and 14s average is not a
usable editorial baseline, because it blends 404 traffic, `(not set)` sessions,
and low-quality Direct. Segmented, Organic Search landing on live article pages
runs roughly 57% engagement and 45 seconds. That is the baseline for judging
article changes. Identical pages also behave very differently by channel (the
homepage at 71.4% Organic versus 17.5% Direct), which points to traffic quality
rather than content quality.

**Still open.** No key events are configured, so related-content clicks,
newsletter clicks, and scroll depth are unmeasurable. GA4's automatic `scroll`
event fires at 90% depth and may already provide a retroactive completion
baseline. The remaining dead URLs beyond the visible top 15 of 145 landing-page
rows have not yet been enumerated.

---

## Release 1.4 - Mobile Article Recirculation and Progress

**Release date:** 2026-07-26. Commit `68e8a2a`.

**Affected template:** `/blog/[slug]`, applying to all 68 published articles.

**What changed.** Mobile-only changes to the article template. Desktop layout
unchanged.

- Compact Related Research list below `md`. Three stacked image cards become a
  divider-separated list (category, title, read time), so all three next-reads
  fit in roughly one viewport instead of two screens of images. Desktop keeps
  the card grid via `hidden md:grid`.
- New `ReadingProgress` component: a mobile-only progress bar measured against
  the `<article>` element, so it completes at the end of the reading rather than
  after the related posts and footer. Hidden at `xl:`, matching the existing
  `MobileTocCard` and `FloatingBookCta` convention.
- "All Posts" back link raised from a 20px to a 44px tap target
  (`py-3 md:py-0`).

**Mobile breakpoint behavior.** Compact list below 768px; card grid at 768px and
above; progress bar below 1280px.

**Why.** A 390x844 audit found the article page running 11.4 screens with the
Related Research block sitting 69% down the page as 1,719px of stacked image
cards, and no scroll progress feedback. Measuring Quanta Magazine at the same
width showed near-identical body type (16px, 350px column, 39 chars/line), which
disproved the initial hypothesis that mobile type was too small. The real
difference was recirculation: Quanta surfaces 22 of 47 internal links above the
50% depth mark. Revised diagnosis: the article asks readers to make their
next-content decision too late and presents that decision inefficiently on
mobile.

**Expected behavioral impact.** Improved end-of-article choice surface and
scroll orientation on mobile. Estimated ~1,350px (roughly 1.6 screens) removed
from the recirculation block.

**Deliberately excluded.** A mobile line-height change from 1.8 to 1.85 was
implemented and then reverted: typography was not the issue, and extra leading
lengthens an already-long page against the primary goal. Mid-article
recirculation was deferred pending behavioral evidence on where readers abandon,
since the article already carries one newsletter interruption. A mobile footer
trim (939px, 1.1 screens) was logged but not touched.

**Known measurement limitations.** No custom pre-change baseline exists for
related-content click-through or scroll depth. GA4 may supply directional
historical scroll and exit context only. Metrics to track from here:
related-content click-through, article completion and deepest-scroll, newsletter
interaction, mobile versus desktop recirculation, and article-page exits.

**Follow-ups.** Device review on a real phone and tablet, since this shipped
straight to production rather than through a preview. Specifically inspect
whether `ReadingProgress` should be structurally anchored beneath the header
instead of relying on `fixed top-[71px]` against a 72px header, which is brittle
if the header height changes. Then instrument article analytics and use
post-launch data as a directional baseline.

**Framing note.** Missing progress feedback is treated as a plausible usability
improvement, not a proven abandonment cause. The evidence supports the former
only.

---

## Release 1.3 - Documentation and Operating System

**What changed.** Established `/docs` as the project's source of truth: an
Operating System document, an Editorial Style Guide, a Roadmap (Now/Next/Later/
Future), a prioritized Backlog, and this Changelog. Rewrote `CLAUDE.md` to route
every session into the docs and to reflect the editorial (not consulting)
direction.

**Why.** The repository had been repositioned faster than it was documented.
New AI sessions needed a single, accurate context so the direction stays
coherent over time.

**Impact.** Future work starts from shared standards (flagship page shape,
voice, terminology, what we do not do) instead of re-deriving them.

**Follow-ups.** Reconcile the flagship-standard variances now recorded in the
backlog (`/geo` ending label and schema type; "In Short" primer).

---

## Release 1.2 - Consulting Cleanup

**What changed.**
- Retired `/geo-audit`; deleted the route and permanently redirected it to
  `/geo` (`3ae18b8`).
- Converted `/aeo` into a flagship editorial resource: removed the newsletter/
  CTA ending, added the Key Takeaways + Continue Exploring + Last Updated
  ending, an "In Short" primer, and fixed the SEO/GEO/AEO tagline spacing
  (`ffc8d45`).
- Retired the `/services` index (redirect to `/`), deleted `PricingCarousel`,
  fixed the legacy contact/booking redirects (`/contact`, `/book-a-call`,
  `/consultation`, etc.) that pointed at the archived `/free-strategy-session`
  to point at `/about`, and removed the stale "GEO Audit" consulting project
  from `/work` (`3be59e4`).

**Why.** Remaining consulting/service infrastructure created strategic drift and
broken redirects that no longer fit an editorial publication.

**Impact.** No live service pages, pricing, or booking paths. Legacy URLs
resolve to editorial destinations instead of 404s. `/aeo` matches the flagship
standard.

**Follow-ups.** `/services/*` sub-pages remain noindex/archived; dormant lead
API and email templates still carry consulting copy (see backlog Critical).

---

## Release 1.1 - Editorial Foundation

**What changed.**
- Repositioned the **homepage** as a research notebook with a featured-post
  focal point (`ca830bf`, `a55837f`, `ae6110f`).
- Rewrote **/about** as a research philosophy rather than a resume (`65a46de`,
  `6e095e6`).
- Repositioned the **footer** as a research-site footer (`d30d5c6`).
- Scrubbed consulting positioning from **metadata and JSON-LD** site-wide, set
  the writing/research positioning, dropped Services from the nav schema, and
  removed embedded YouTube (`2549fee`, `7de9a6a`, `cc5c780`, `b2fe4fc`,
  `7dff4ce`, `23ae615`).
- Gave **blog posts** the research article structure and an automatic
  category-based "Related Research" cluster; repositioned the article newsletter
  CTA to an invitation to follow the research; removed the related-service promo
  block (`88b867b`, `a558947`, `b8e5740`).
- Converted **/geo** into the first flagship editorial resource, with a dedicated
  OG card and tightened `Article` structured data (`a89eff1`, `ca59f46`,
  `7bd6bca`).
- Ran the **Archive and Evolve** transition on the consulting service pages
  (noindex, out of sitemap, content preserved) and made the newsletter the sole
  site CTA (`aab897c`, `7053fe3`).

**Why.** Shift the site's identity from consulting/lead-gen to an editorial AI
Commerce publication built on original research.

**Impact.** Home, About, footer, blog, and the first flagship (`/geo`) all read
as a publication. Structured data and metadata reinforce the research
positioning for search and AI systems.

**Follow-ups.** Consolidated into Release 1.2 (finish retiring consulting
infrastructure).
