// Dated Muse update for /blog/walmart-agent-gateway-agent-profiles, with the
// senior-editor edits applied. Changes `content` and `updated_at` only; title
// (H1), slug, meta_title, meta_description, excerpt, tags and published_at are
// untouched. The update label and updated_at use the date the script is run
// with --apply (America/Chicago), so they match the actual release date.
// Dry run by default (writes a preview); pass --apply to write to Supabase.
import { createClient } from '@supabase/supabase-js'
import { readFileSync, writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const REPO = process.env.TRH_REPO || join(__dirname, '..')
const envVars = {}
readFileSync(join(REPO, '.env.local'), 'utf-8').split('\n').forEach(line => {
  const m = line.match(/^([^#=]+)=(.*)$/)
  if (m) envVars[m[1].trim()] = m[2].trim()
})
const supabase = createClient(envVars.NEXT_PUBLIC_SUPABASE_URL, envVars.SUPABASE_SERVICE_ROLE_KEY)

const SLUG = 'walmart-agent-gateway-agent-profiles'
const APPLY = process.argv.includes('--apply')
const PREVIEW = process.argv.find(a => a.startsWith('--preview='))?.slice(10)

const now = new Date()
const releaseLabel = now.toLocaleDateString('en-US', { timeZone: 'America/Chicago', month: 'long', day: 'numeric', year: 'numeric' })
const SOURCE = 'https://corporate.walmart.com/news/2026/11/black-friday-deals-with-meta-muse'

const CALLOUT = `<div class="callout-box"><p class="callout-label">Update (${releaseLabel})</p><p>On November 24, Walmart <a href="${SOURCE}" target="_blank" rel="noopener noreferrer">announced</a> that shoppers could use Meta's Muse to find products, build a basket and check out through its Agent Gateway. The purchasing flow runs through the model this article describes.</p><p>Muse takes the request. It connects to the gateway and passes the shopper's list to Walmart, which, in Walmart's words, "does the shopping, finding products that match your request." Muse sends shoppers to Walmart to sign in, then returns them to Muse. When shoppers first add an item to the cart, they set up an Agent Profile in their Walmart account, including a spending limit. Shoppers can approve purchases and see which orders the agent placed. Checkout happens in the Muse conversation with a card saved in the Walmart account, at Walmart.com prices and under Walmart's return policy.</p><p>That makes Walmart the source of the matches. It does not make Walmart the editor of everything Muse shows. Walmart says Muse can also help shoppers explore products and build a basket, and the announcement does not say how Muse orders or presents what Walmart returns, or whether Walmart has any say in the final ranking.</p><p>Muse is also the agent Amazon blocked, as described below. Walmart's route gives it account access, product data and checkout, on Walmart's terms.</p><p>Walmart has not disclosed how many shoppers use the flow, how many orders it has processed or any effect on sales. This is a launch, not evidence of adoption. The October analysis below reflects what Walmart had disclosed at the time.</p></div>

`

const EDITS = [
  {
    name: 'Insert dated update above the opening paragraph',
    find: '<p>On October 21, <a href="https://corporate.walmart.com/news/2026/10/Making-It-Possible-for-Agents-to-Shop-on-Behalf-of-Customers"',
    replace: CALLOUT + '<p>On October 21, <a href="https://corporate.walmart.com/news/2026/10/Making-It-Possible-for-Agents-to-Shop-on-Behalf-of-Customers"',
  },
  {
    name: 'Date the October beta claim',
    find: '<p>Walmart has not named any companies in the beta or disclosed any usage. This is an announced model, not a measured one.</p>',
    replace: '<p>At the October announcement, Walmart had not named any companies in the beta or disclosed usage. This is an announced model, not a measured one.</p>',
  },
  {
    name: 'Revise "What remains unknown"',
    find: "<p>Which companies are in the beta, and whether any are processing real orders. When Agent Profiles reach every account. Which categories are restricted, and what triggers an extra approval. What happens to agents that keep shopping through the website instead of the gateway. And whether customers want delegated purchasing at all; Walmart's announcement itself says it will not be for everyone.</p>",
    replace: "<p><strong>Answered since October.</strong> Walmart has named an agent on the gateway: Meta's Muse, announced November 24. Agent Profiles are now part of a live purchasing flow: shoppers set one up in their Walmart account, including a spending limit, when they first add an item to the cart, and checkout uses a card saved in the Walmart account.</p>\n\n<p><strong>Still not disclosed.</strong> Which other companies are in the beta. How many shoppers use Muse with Walmart, how many orders it has placed, and whether it has changed sales; Walmart says shoppers can check out, not how many have. Whether Agent Profiles are open to every account and to agents other than Muse. How Muse orders or presents the products Walmart returns, and whether Walmart has any say in that ranking. Whether the Muse connection runs through Sparky and MCP, as the October gateway page described. Which categories are restricted, and what triggers an extra approval. What happens to agents that keep shopping through the website instead of the gateway. And whether customers want delegated purchasing at all; Walmart's October announcement itself said it will not be for everyone.</p>",
  },
]

const { data: post, error } = await supabase
  .from('blog_posts')
  .select('id, title, slug, meta_title, meta_description, published_at, updated_at, content')
  .eq('slug', SLUG)
  .single()
if (error) { console.error('Read failed:', error); process.exit(1) }

if (post.content.includes('callout-box')) { console.log('Update already present; nothing to do.'); process.exit(0) }

let next = post.content
for (const e of EDITS) {
  const n = next.split(e.find).length - 1
  if (n !== 1) { console.error(`Edit "${e.name}": expected 1 match, found ${n}. Aborting.`); process.exit(1) }
  next = next.replace(e.find, e.replace)
  console.log('ok   ', e.name)
}
if (/[–—]/.test(next)) { console.error('Em or en dash found. Aborting.'); process.exit(1) }

console.log('title (H1):     ', post.title)
console.log('meta_title:     ', post.meta_title)
console.log('published_at:   ', post.published_at, '(unchanged)')
console.log('updated_at:     ', post.updated_at, '->', APPLY ? now.toISOString() : '(release time)')
console.log('update label:   ', `Update (${releaseLabel})`)
console.log('content length: ', post.content.length, '->', next.length)
if (PREVIEW) { writeFileSync(PREVIEW, next); console.log('preview written:', PREVIEW) }
if (!APPLY) { console.log('Dry run. Pass --apply to write.'); process.exit(0) }

const { error: upErr } = await supabase
  .from('blog_posts')
  .update({ content: next, updated_at: now.toISOString() })
  .eq('id', post.id)
if (upErr) { console.error('Update failed:', upErr); process.exit(1) }
console.log('Updated content and updated_at.')
