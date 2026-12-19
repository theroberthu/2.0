// Dated open beta update for /blog/amazon-review-requests-ads.
// Changes content, excerpt, meta_title, meta_description and updated_at only.
// Title (H1), slug, tags, category and published_at are untouched.
// Dry run by default; pass --apply to write to Supabase.
import { createRequire } from 'module'
import { readFileSync, writeFileSync } from 'fs'
import { join } from 'path'
const REPO = process.env.TRH_REPO || process.cwd()
const { createClient } = createRequire(join(REPO, 'package.json'))('@supabase/supabase-js')
const env = {}
readFileSync(join(REPO, '.env.local'), 'utf-8').split('\n').forEach(l => { const m = l.match(/^([^#=]+)=(.*)$/); if (m) env[m[1].trim()] = m[2].trim() })
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY)
const SLUG = 'amazon-review-requests-ads'
const APPLY = process.argv.includes('--apply')
const PREVIEW = process.argv.find(a => a.startsWith('--preview='))?.slice(10)
const now = new Date()
const fmt = o => now.toLocaleDateString('en-US', { timeZone: 'America/Chicago', month: 'long', day: 'numeric', ...o })
const label = fmt({ year: 'numeric' })
const EXT = 'target="_blank" rel="noopener noreferrer"'
const HELP = 'https://advertising.amazon.com/help/GSZN6XYN8BXGZMAG'
const FAQ = 'https://advertising.amazon.com/API/docs/en-us/guides/review-requests/faq'
const UNBOXED = `<a href="https://advertising.amazon.com/library/news/branded-conversations-review-requests" ${EXT}>Amazon's unBoxed news post</a>`

const CALLOUT = `<div class="callout-box"><p class="callout-label">Update (${label})</p><p>Review Requests is now in open beta for US advertisers, according to Amazon's <a href="${HELP}" ${EXT}>Support Center</a>, updated December 10. Amazon has also documented what this article said was unknown: billing is cost per click, the billable click is a shopper submitting a rating or review, and the US minimum bid is $2.00. The card reaches buyers 7 to 150 days after delivery. Amazon has published no results beyond its June closed beta. The sections on access, launch timing, billing and measurement below are updated. The rest reflects the article as published on October 7.</p></div>

`
const OPEN = `<p><a href="https://advertising.amazon.com/resources/whats-new/get-product-reviews-faster-with-review-requests" ${EXT}>Amazon Ads announced Review Requests on September 29, 2026</a>`
const CONTROL = '<p>If you can, hold back one or two similar products as a control. Count star-only ratings and written reviews separately. Written reviews'

export const EDITS = [
  ['1 Dated update above the opening paragraph', OPEN, CALLOUT + OPEN],
  ['2 Where campaigns are created',
    "Amazon's renamed advertising platform, or through the Amazon Ads Unified API, where Review Requests extends the existing campaign management endpoints.</p>",
    "Amazon's renamed advertising platform, where Review Requests appears as its own tab under Sponsored ads, or through the Amazon Ads Unified API, where it extends the existing campaign management endpoints.</p>"],
  ['3 Buyers and geography',
    '<p><strong>Geography:</strong> United States only at launch, with more marketplaces planned.</p>',
    '<p><strong>Buyers:</strong> Amazon chooses them automatically from people who bought a product in your campaign, starting 7 days after delivery and continuing up to 150 days after. There is no keyword, product or audience targeting.</p>\n\n<p><strong>Geography:</strong> United States only, in open beta. Amazon says more marketplaces are planned but has not dated them.</p>'],
  ['4 Launch heading', '<h2>When it launches</h2>', '<h2>When it launched</h2>'],
  ['4 Launch timing',
    `<p>Amazon's own pages disagree. The launch announcement says Review Requests "launches in open beta in the United States in late October 2026." ${UNBOXED} says it "will launch in November 2026." Until Amazon reconciles them, treat the date as whatever appears in your Ads Agent account.</p>`,
    `<p>At announcement, Amazon's own pages disagreed. The launch announcement said Review Requests "launches in open beta in the United States in late October 2026," while ${UNBOXED} said it "will launch in November 2026."</p>

<p>Amazon never published a single launch date. Its Ads API release notes added Review Requests as a US beta on November 16, and its Support Center pages, updated December 10, describe it as in open beta for US advertisers.</p>

<p>One caveat for agencies and tool builders: Amazon's API guide says that during the beta, Review Requests is enabled per advertiser account, and a request from an account that is not enabled returns an error. If the option is missing from an account, ask your Amazon Ads account team before assuming it is not available.</p>`],
  ['5 Vine comparison',
    'through an on-site ad rather than an email, for products under 1,000 reviews. It solves',
    'through an on-site ad rather than an email, from 7 to 150 days after delivery, for products under 1,000 reviews. You pay at least $2.00 each time a shopper submits a rating or review. It solves'],
  ['6 Billing',
    `<p>This is the biggest open question, and the honest answer is that Amazon has not published it.</p>

<p>Amazon's documentation says only that campaigns use "the same bidding and budget controls you use for your other Amazon Ads campaigns." It does not say whether you pay per click, per impression, or per review submitted. One agency write-up states that brands pay only when a customer submits a review, but cites no Amazon source. Amazon has not documented minimum bids or budgets either.</p>

<p>Check the billing unit in Ads Agent before you spend anything. The measurement method below works under any of the three.</p>`,
    `<p>When this article was first published, Amazon had not documented billing. It has now. Amazon's <a href="${FAQ}" ${EXT}>Ads API FAQ</a> says Review Requests uses cost-per-click billing, and the billable click is a shopper clicking to submit a rating or review on the card. There is no charge for impressions, or for shoppers who see the card and do not submit.</p>

<p>You control spend with two settings: a bid, which is the most you pay per billable click, and a daily budget. In the US the minimum bid is $2.00, and you are charged at least $2.00 for each billable click. Amazon's API guide uses $3.50 as its recommended starting bid.</p>

<p>In practice that makes Review Requests close to paying per submitted rating. Two details follow from Amazon's wording. A rating counts, not only a review, so a one-tap star rating with no written text costs the same as a written review. And the charge applies to every rating submitted through the card, including ratings from buyers who would have rated the product anyway. That is why the measurement method below counts incremental reviews, not total reviews.</p>`],
  ['7 No newer results',
    'It is not a forecast for your catalog, and it says nothing about cost.</p>',
    `It is not a forecast for your catalog, and it says nothing about cost. As of ${fmt({})}, Amazon has published no results beyond this closed beta.</p>`],
  ['8 Neutrality',
    "and the examples show a plain rating prompt. Nothing in Amazon's documentation suggests the invitation asks for positive reviews, and Amazon's community guidelines prohibit reviews given in exchange for anything of value.</p>",
    `and its API documentation says the card asks "How was your item?" Amazon's FAQ says advertisers cannot select individual shoppers or influence the star rating, and that submissions are subject to Amazon's Community Guidelines, which prohibit reviews given in exchange for anything of value.</p>`],
  ['8 Buyer selection',
    'how it chooses which recent buyers see the ad.',
    'how it chooses which buyers in the 7 to 150 day window see the card.'],
  ['9 Measurement',
    CONTROL,
    `<p>Amazon's console reports each campaign's cost per click, rating-only reviews, written reviews and average star rating. That gives you the spend and the counts. It does not tell you which of those buyers would have rated anyway, and only your baseline can. If you pull data through the API, note that review-specific metrics are console-only for now; Amazon says they will reach the reporting API in a later beta update.</p>

<p>The $2.00 minimum sets a floor: no incremental review can cost less than $2.00, and the real number rises with every paid rating that would have happened anyway. At $3.50 per billable click, if half the ratings would have arrived without the campaign, each incremental rating costs $7.00. If you can, hold back one or two similar products as a control. Count star-only ratings and written reviews separately, since both cost the same. Written reviews`],
  ['10 Launch economics',
    'Review Requests when the organic rate stalls and the product is still well under 1,000 reviews.</p>',
    'Review Requests when the organic rate stalls, the product is still well under 1,000 reviews, and one more rating is worth more to you than the $2.00 minimum.</p>'],
  ['11 Closing question',
    '<p>If asking for a review now has a price, what is one more review actually worth to your product?</p>',
    '<p>If every review you ask for now costs at least $2.00, what is one more review actually worth to your product?</p>'],
]
export const META_TITLE = 'Amazon Review Requests Ads: Cost, $2 Minimum Bid, vs. Vine'
export const META = 'Amazon Review Requests ads charge per submitted rating or review, with a $2 US minimum bid. Who sees them, how they compare with Vine, how to measure cost.'
export const EXCERPT = 'Amazon Review Requests is an Amazon Ads campaign type that invites recent buyers to rate or review your product. Amazon now bills it per submitted rating or review, with a $2.00 minimum bid in the US. Here is who sees it, how it compares with Request a Review and Vine, and how to measure cost per incremental review.'

const { data: post, error } = await supabase.from('blog_posts').select('id, title, slug, meta_title, meta_description, excerpt, published_at, updated_at, content').eq('slug', SLUG).single()
if (error) { console.error('Read failed:', error); process.exit(1) }
if (post.content.includes('callout-box')) { console.log('Update already present; nothing to do.'); process.exit(0) }
let next = post.content
for (const [name, find, replace] of EDITS) {
  const n = next.split(find).length - 1
  if (n !== 1) { console.error(`Edit "${name}": expected 1 match, found ${n}. Aborting.`); process.exit(1) }
  next = next.replace(find, () => replace)
  console.log('ok   ', name)
}
if (/[\u2013\u2014]/.test(next + EXCERPT + META + META_TITLE)) { console.error('Em or en dash found. Aborting.'); process.exit(1) }
const words = h => h.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length
console.log('title (H1):   ', post.title, '(unchanged)')
console.log('meta_title:   ', post.meta_title, '->', META_TITLE, META_TITLE.length)
console.log('meta length:  ', post.meta_description.length, '->', META.length)
console.log('published_at: ', post.published_at, '(unchanged)')
console.log('updated_at:   ', post.updated_at, '->', APPLY ? now.toISOString() : '(release time)')
console.log('words:        ', words(post.content), '->', words(next))
if (PREVIEW) writeFileSync(PREVIEW, next)
if (!APPLY) { console.log('Dry run. Pass --apply to write.'); process.exit(0) }
const { error: e2 } = await supabase.from('blog_posts').update({ content: next, excerpt: EXCERPT, meta_title: META_TITLE, meta_description: META, updated_at: now.toISOString() }).eq('id', post.id)
if (e2) { console.error('Update failed:', e2); process.exit(1) }
console.log('Updated.')
