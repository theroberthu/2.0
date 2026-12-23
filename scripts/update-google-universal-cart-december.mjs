// Dated December 2026 update box for /blog/google-universal-cart-retailers-ucp-checkout.
// Adds the callout above the opening paragraph and sets updated_at. Content only:
// title, meta_title, meta_description, excerpt, slug, tags and published_at are untouched.
// Approved by Robert ("ship it", 2026-12-23).
// Dry run by default; pass --apply to write to Supabase.
import { createRequire } from 'module'
import { readFileSync } from 'fs'
import { join } from 'path'
const REPO = process.env.TRH_REPO || process.cwd()
const { createClient } = createRequire(join(REPO, 'package.json'))('@supabase/supabase-js')
const env = {}
readFileSync(join(REPO, '.env.local'), 'utf-8').split('\n').forEach(l => { const m = l.match(/^([^#=]+)=(.*)$/); if (m) env[m[1].trim()] = m[2].trim() })
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY)
const SLUG = 'google-universal-cart-retailers-ucp-checkout'
const APPLY = process.argv.includes('--apply')
const EXT = 'target="_blank" rel="noopener noreferrer"'
const POST = 'https://blog.google/products-and-platforms/products/shopping/ucp-checkout-expansion/'
const HELP = 'https://support.google.com/merchants/answer/16837055?hl=en'

const CALLOUT = `<div class="callout-box"><p class="callout-label">Update (December 23, 2026)</p><p>I found no announced change to Universal Cart itself since launch, and Google has not said the cart is live in YouTube or Gmail. The checkout behind it has expanded. On December 10, <a href="${POST}" ${EXT}>Google said</a> checkout powered by UCP is rolling out to general availability in YouTube Ads in the U.S., on phones and TVs, inside Demand Gen and Performance Max campaigns. That puts a Google Pay checkout inside video ads. It does not put Universal Cart inside YouTube.</p><p>Google also said merchants are starting to onboard through BigCommerce, Salesforce and Stripe, with PayPal and WooCommerce to follow, and that Shopify now offers UCP checkout on Google to all eligible merchants in the U.S., Canada and Australia. Google puts the number of brands active on UCP across its surfaces at hundreds of thousands, with no breakdown. Its <a href="${HELP}" ${EXT}>Merchant Center help page</a> still describes checkout on Google as available to select merchants.</p></div>

`
const OPEN = `<p>Google's Universal Cart <a href="https://blog.google/products-and-platforms/products/shopping/universal-cart-launch/" ${EXT}>launched in the U.S. on October 15, 2026</a>`

const { data: post, error } = await supabase.from('blog_posts').select('id, title, meta_title, meta_description, excerpt, published_at, updated_at, content').eq('slug', SLUG).single()
if (error) { console.error('Read failed:', error); process.exit(1) }
if (post.content.includes('callout-box')) { console.log('Update already present; nothing to do.'); process.exit(0) }
const n = post.content.split(OPEN).length - 1
if (n !== 1 || !post.content.startsWith(OPEN)) { console.error(`Opening paragraph: expected 1 match at start, found ${n}. Aborting.`); process.exit(1) }
const next = CALLOUT + post.content
if (/[\u2013\u2014]/.test(next)) { console.error('Em or en dash found. Aborting.'); process.exit(1) }
const now = new Date()
console.log('title (H1):   ', post.title, '(unchanged)')
console.log('meta_title:   ', post.meta_title, '(unchanged)')
console.log('published_at: ', post.published_at, '(unchanged)')
console.log('updated_at:   ', post.updated_at, '->', APPLY ? now.toISOString() : '(release time)')
console.log('content:      ', post.content.length, '->', next.length)
if (!APPLY) { console.log('Dry run. Pass --apply to write.'); process.exit(0) }
const { error: e2 } = await supabase.from('blog_posts').update({ content: next, updated_at: now.toISOString() }).eq('id', post.id)
if (e2) { console.error('Update failed:', e2); process.exit(1) }
console.log('Updated.')
