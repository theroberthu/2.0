# Website Operating System

The source of truth for theroberthu.com. If you are an AI engineer or editor
picking up this project, **read this document first**, then
[01_EDITORIAL_STYLE_GUIDE.md](01_EDITORIAL_STYLE_GUIDE.md). Log your work in
[04_CHANGELOG.md](04_CHANGELOG.md) and groom [03_WEBSITE_BACKLOG.md](03_WEBSITE_BACKLOG.md)
as you go.

## What this site is

theroberthu.com is an **editorial AI Commerce publication and personal
knowledge hub**, authored by Robert Hu. It is not a consulting site, an agency
site, or a lead-generation funnel. Consulting has been fully retired (see
[04_CHANGELOG.md](04_CHANGELOG.md)). Everything on the site exists to build
long-term authority, not to capture leads.

## Mission

Become the leading independent publication covering AI Commerce: how AI is
changing the way products are discovered, evaluated, recommended, and bought.

## Vision

Build durable authority through original research, practical frameworks, and
evergreen flagship resources that operators, executives, and AI systems cite,
rather than through promotion or lead capture.

## Editorial philosophy

- Publish original thinking, not aggregated news.
- Explain **why** a change matters, not just that it happened.
- Prioritize evergreen flagship pages over disposable posts.
- Connect ideas across merchandising, marketing, technology, operations, and
  customer behavior. The insight usually lives where these meet.
- Build trust before anything else. Credibility is the only asset.
- Quality over quantity, always.

## Publishing philosophy

- The blog is a **public research notebook**. Posts document what Robert is
  learning about how technology changes commerce.
- Flagship pages (`/geo`, `/aeo`) are living, evergreen resources. They carry a
  "Last updated" note and are revised as platforms evolve, not left to rot.
- Every post follows the research article structure
  ([Content/blog/_TEMPLATE-research-article.md](../Content/blog/_TEMPLATE-research-article.md)):
  Question, Why It Matters, Observations, Evidence, Connections, Implications,
  Open Questions.
- The newsletter (Hu's Weekly Hoot, on LinkedIn) is the single "follow"
  mechanism. It is an invitation to follow the research, never a sales CTA.

## Architecture (current state)

- **Stack:** Next.js 14 (App Router, TypeScript), Tailwind CSS, Supabase
  (`blog_posts`), deployed on Vercel (push to `main` deploys). Blog uses ISR
  (`revalidate = 60`).
- **Live routes:** `/` (home), `/about`, `/geo` (flagship), `/geo/alexa-for-shopping`,
  `/geo/walmart-sparky`, `/aeo` (flagship), `/blog`, `/blog/[slug]`,
  `/videos`, `/videos/[slug]` (documentary companion pages),
  `/reflections`, `/reflections/[slug]` (personal pieces; content in
  `src/lib/reflections.ts`),
  `/work` (noindex portfolio).
- **Navigation:** Home, AI Search (GEO) → `/geo`, AI Agents (AEO) → `/aeo`,
  Blog, Videos, About. (`NAV_LINKS` in `src/lib/constants.ts`; keep the
  `SiteNavigationElement` list in `src/app/layout.tsx` in sync.)
- **Topic clusters:**
  - **GEO cluster:** `/geo` hub + `/geo/alexa-for-shopping` + `/geo/walmart-sparky`
    + GEO blog posts.
  - **AEO cluster:** `/aeo` hub + agentic-commerce blog posts.
  - Same-category blog posts auto-link via the "Related Research" block on
    `/blog/[slug]`.
- **Structured data:** rendered through the `SchemaMarkup` component. The root
  layout emits site-wide `Person`, `WebSite`, and `SiteNavigationElement`.
- **OG images:** SVG source in `public/images/`, pre-rendered to PNG locally
  (`scripts/gen-og-png.mjs`, `scripts/regen-blog-svgs.mjs`) because social
  scrapers and Google prefer raster. Blog PNGs are served via `/api/og/[slug]`.
- **Retired / archived:** `/geo-audit` → `/geo`; `/services` index → `/`;
  `/services/*` sub-pages are noindex and out of the sitemap, preserved for a
  future research-hub rebuild; `LeadForm`, the lead-notification email
  templates, and `/api/lead-notifications` are dormant (archived-only).

## AI organization

- Claude (via Claude Code) is the primary build, edit, and research engine.
  These docs are the context it reads first.
- Work is committed in small, self-describing commits, validated with lint,
  typecheck, and build before shipping.
- `CLAUDE.md` at the repo root is the short pointer that routes every session
  into these docs. It must not duplicate them.
- Note: several skills under the plugin system (GEO audit report, tech-stack
  audit, digital-marketing audit) are consulting-era artifacts and are **not**
  part of the editorial site. Do not wire them into the publication.

## Website operating rhythm

- **Continuous:** publish research posts to the notebook as findings emerge.
  Cadence follows quality, not a quota.
- **As platforms change:** revise the affected flagship page and bump its
  "Last updated" note and schema `dateModified`.
- **Per change:** append to the changelog; groom the backlog.
- **Periodically:** review topic clusters for gaps and internal-linking
  opportunities; reconcile docs against the repo.

## Release workflow

1. Pick up work from [03_WEBSITE_BACKLOG.md](03_WEBSITE_BACKLOG.md).
2. If on `main`, branch for non-trivial changes; small edits may go on `main`.
3. Make the change. Follow [01_EDITORIAL_STYLE_GUIDE.md](01_EDITORIAL_STYLE_GUIDE.md).
4. Validate: `npx tsc --noEmit`, `npx next lint`, `npx next build`.
5. Verify observable behavior (redirects, renders, links resolve 200, JSON-LD
   validates from the rendered HTML).
6. Commit with a clear message; push to `main` (Vercel deploys). Once the
   deploy is live, submit new or materially updated URLs to IndexNow (Bing and
   other participating engines): `node scripts/indexnow.mjs /path/one /path/two`.
   Google does not use IndexNow; Search Console Request Indexing is step 9.
7. **Living research gate.** If the change is a new AI commerce article, check
   whether it materially updates one of the eight shifts on
   [/ai-commerce-2027](../src/app/ai-commerce-2027/page.tsx). If it does, update
   that page **in the same production cycle**: add an `EVIDENCE_TRACKER` row in
   `src/lib/ai-commerce-2027.ts` with date, company, development, affected
   shift, evidence type, what changed, and an `href` forward link to the new
   article. Revise the relevant shift text if the evidence changes the argument.
   Then bump `LAST_UPDATED` and `STATIC_LAST_MODIFIED.aiCommerce2027` in
   `src/app/sitemap.ts`. A flagship that goes stale stops being living research.
8. Record the change in [04_CHANGELOG.md](04_CHANGELOG.md) and update the backlog.
9. **Search Console after every new post.** Once a new blog article or video page
   is live and has passed the checks in step 5, inspect it in Google Search
   Console, run **Test Live URL**, and confirm the page can be indexed with any
   enhancements (Breadcrumbs, Videos) valid. Only then click **Request Indexing**
   from the Live Test view. Do the same for a hub page the release changed, such
   as `/ai-commerce-2027` when its tracker gets a new row. If the live test fails,
   do not request indexing; fix the page first. Record the live-test result and
   the request outcome in a "Search Console" paragraph of the release's changelog
   entry. The daily Request Indexing quota can be as low as 6; count the day's
   earlier requests first, and carry any URL stopped by the quota to the next day.

Releases are grouped thematically (e.g. "Editorial Foundation", "Consulting
Cleanup"), not by rigid versioning.

## Flagship page standard

Every flagship resource (`/geo`, `/aeo`, and future hubs) should follow this
shape:

1. **Hero** (eyebrow, H1, short framing)
2. **In Short** primer (what it is, why it matters, how it differs from the
   adjacent concept)
3. **Core explanation**
4. **Original frameworks** (proprietary, named, defensible)
5. **Practical examples** (weak vs strong, live data where possible)
6. **FAQ**
7. **Key Takeaways** (4 to 6 bullets)
8. **Continue Exploring AI Commerce** (internal links to real pages only)
9. **Last Updated** note
10. **Structured data:** `Article` + `FAQPage` + `BreadcrumbList` (add `HowTo`
    when the page contains a genuine step-by-step framework)

Known variance to reconcile (see backlog): `/geo` now follows the standard
(Release 2.05). `/aeo` still uses `WebPage` schema instead of `Article`.

## Living research pages

A living research page is a dated, evidence-first outlook that is expected to
change during its subject year. `/ai-commerce-2027` is the first one.

**Date discipline.** `datePublished` is fixed at first publication and never
changes. `dateModified`, the `LAST_UPDATED` constant and the visible "Updated"
field move together whenever evidence materially changes. Do not refresh the
updated date for typo fixes, and never let today's date stand in for the
original publication date. The living-report promise is only real if those two
dates can diverge.

**Editorial guardrail.** The distinction between available infrastructure and
evidence of adoption is the spine of `/ai-commerce-2027`. The sentence
"Infrastructure exists. Adoption evidence does not." is protected: it stays in
the opening, above the fold of the thesis, until published adoption data makes
it false. If that day comes, the page changes because the evidence changed, not
because the tone drifted.

**Structure.** Living research pages keep content in a typed module
(`src/lib/<page>.ts`) so the route stays a thin renderer and a routine update is
a data edit, not a layout change.

## Success metrics

We measure authority, not funnels:

- Organic search visibility
- AI citations and recommendations (ChatGPT, Perplexity, Google AI Mode, etc.)
- Returning readers and newsletter followers
- Quality backlinks
- Industry recognition

We explicitly do **not** measure leads, consultation requests, or booked calls.

### Split-title measurement (open experiment)

Articles are published with a deliberately separate editorial `title` (the `H1`
and JSON-LD headline) and search `meta_title` (the `<title>`, OG, and Twitter
title). See "Titles: editorial H1 and search title" in
[01_EDITORIAL_STYLE_GUIDE.md](01_EDITORIAL_STYLE_GUIDE.md) for how to write each.

Track split-title articles in Search Console so their CTR can be compared with
articles where the `H1` and `meta_title` are identical. **Compare at similar
average positions.** Position is the control: CTR read across different ranking
positions measures ranking, not titling.

First observation, `/blog/anthropic-claude-commerce-intelligence-layer`, early
window:

| | Impressions | Clicks | CTR | Avg. position |
| --- | --- | --- | --- | --- |
| The article | 720 | 15 | 2.1% | 7.6 |
| Site overall | 1.44K | 19 | 1.3% | 10.4 |

**This is an early signal, not causal proof.** Freshness, query mix, topic
demand, and the article's better average position all plausibly contribute, and
a single article in a single window cannot separate them. The split is the
default practice because it is cheap, reversible, and structurally sound, not
because this result established cause. Revisit once several split-title
articles have enough data to compare at matched positions.

## Known benign Search Console states

Some Page indexing rows will never validate, by design. Re-running validation on
them fails every time. Do not chase them, and do not "fix" them.

- **`http://` URLs under "Page with redirect".** This is correct behavior. The
  apex redirects HTTP to HTTPS in a single 308 to a 200. An `http://` URL is
  permanently a redirect, so validation can never pass. The only way it would
  pass is by dropping the HTTPS redirect, which would be wrong.
- **`/api/og/*` under "Crawled - currently not indexed".** These endpoints
  return `image/png`, not HTML. Google crawls them because every article
  references them as `og:image` and in JSON-LD, then declines to index an image
  endpoint as a web page. They are excluded from the sitemap, and `robots.txt`
  deliberately allows `/api/og/` while disallowing the rest of `/api/`, because
  blocking them would break social card rendering. **Do not add `noindex` to
  them**; that risks suppressing the cards in the surfaces that fetch them.

A **"Redirect error"** row is different and is worth investigating. It means
Googlebot could not complete the redirect (a chain, a loop, or an unreachable
destination), not merely that a redirect exists. The `www` hostname dead-end, fixed
in Release 1.11 of [04_CHANGELOG.md](04_CHANGELOG.md), was a live example: a redirect
to an HTTPS host with no certificate.

## Decision framework

For any proposed change, ask:

> Does this make theroberthu.com a more valuable, more credible, more
> citable AI Commerce publication?

If yes, and it does not violate "What we do not do", proceed. If it optimizes
for capture, conversion, or short-term traffic at the expense of trust, decline.

## What we intentionally do NOT do

- No lead forms.
- No service or pricing pages, and no "book a call" / consultation CTAs.
- No gated content or pop-up capture.
- No SEO-farm or aggregated-news filler.
- No consulting or agency positioning in copy, metadata, or structured data.
- No em dashes. Hyphens only.
- No fake or placeholder internal links. If a page does not exist yet, leave a
  TODO comment instead of linking it.
