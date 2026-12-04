// Dated cross-link for /blog/chatgpt-shopping-pullback-sellers pointing to the
// ChatGPT Wallet article (Release 2.25). Senior-editor text.
//
// One update box above the first paragraph. Body text unchanged; the legacy
// triage correction stays separate. Changes only content and updated_at.
// The update label uses the run date (America/Chicago). Dry run by default;
// pass --apply to write to Supabase.
import { createRequire } from 'module'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const REPO = process.env.TRH_REPO || join(__dirname, '..')
const require = createRequire(join(REPO, 'package.json'))
const { createClient } = require('@supabase/supabase-js')
const envVars = {}
readFileSync(join(REPO, '.env.local'), 'utf-8').split('\n').forEach(line => {
  const m = line.match(/^([^#=]+)=(.*)$/)
  if (m) envVars[m[1].trim()] = m[2].trim()
})
const supabase = createClient(envVars.NEXT_PUBLIC_SUPABASE_URL, envVars.SUPABASE_SERVICE_ROLE_KEY)

const APPLY = process.argv.includes('--apply')
const SLUG = 'chatgpt-shopping-pullback-sellers'
const WALLET = '/blog/chatgpt-wallet-agent-checkout-merchant'

const now = new Date()
const releaseLabel = now.toLocaleDateString('en-US', { timeZone: 'America/Chicago', month: 'long', day: 'numeric', year: 'numeric' })

const CALLOUT = `<div class="callout-box" style="border-left: 3px solid #c5a94e; background: rgba(197, 169, 78, 0.08);"><p class="callout-label">Update (${releaseLabel})</p><p>In March, OpenAI shifted its shopping focus toward product discovery and let merchants use their own checkout. ChatGPT Wallet takes a different route from the original Instant Checkout: shoppers approve the purchase in a conversation with their dot, and the dot can submit it through the merchant's existing checkout. See <a href="${WALLET}">ChatGPT Wallet Moves Approval Into the Conversation. Checkout Still Belongs to the Merchant.</a></p></div>

`
const FIRST = '<p>OpenAI just quietly rolled back one of its most ambitious moves in e-commerce.'

const { data: post, error } = await supabase
  .from('blog_posts')
  .select('id, slug, title, published_at, updated_at, content')
  .eq('slug', SLUG)
  .single()
if (error) { console.error('Read failed:', error); process.exit(1) }
console.log(`== ${SLUG}`)
if (post.content.includes(WALLET)) { console.log('   Cross-link already present; skipping.'); process.exit(0) }
if (!post.content.startsWith(FIRST)) { console.error('   First paragraph not found at the top. Aborting.'); process.exit(1) }

const next = CALLOUT + post.content
if (/[–—]/.test(CALLOUT)) { console.error('   Em or en dash found. Aborting.'); process.exit(1) }

console.log('   title:', post.title, '(unchanged)')
console.log('   published_at:', post.published_at, '(unchanged)')
console.log('   updated_at:', post.updated_at, '->', APPLY ? now.toISOString() : '(release time)')
console.log('   content length:', post.content.length, '->', next.length)
console.log('update label:', `Update (${releaseLabel})`)
if (!APPLY) { console.log('Dry run. Pass --apply to write.'); process.exit(0) }

const { error: upErr } = await supabase.from('blog_posts').update({ content: next, updated_at: now.toISOString() }).eq('id', post.id)
if (upErr) { console.error('Update failed:', upErr); process.exit(1) }
console.log('Updated', SLUG, 'content, updated_at')
