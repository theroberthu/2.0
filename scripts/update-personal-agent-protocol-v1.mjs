// Dated version 1.0 update for /blog/personal-agent-protocol-ai-commerce.
// Changes content, excerpt, meta_description and updated_at only. Title (H1),
// slug, meta_title, tags and published_at are untouched.
// Dry run by default; pass --apply to write to Supabase. Goes to scripts/ at release.
import { createRequire } from 'module'
import { readFileSync, writeFileSync } from 'fs'
import { join } from 'path'
const REPO = process.env.TRH_REPO || process.cwd()
const { createClient } = createRequire(join(REPO, 'package.json'))('@supabase/supabase-js')
const env = {}
readFileSync(join(REPO, '.env.local'), 'utf-8').split('\n').forEach(l => { const m = l.match(/^([^#=]+)=(.*)$/); if (m) env[m[1].trim()] = m[2].trim() })
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY)
const SLUG = 'personal-agent-protocol-ai-commerce'
const APPLY = process.argv.includes('--apply')
const PREVIEW = process.argv.find(a => a.startsWith('--preview='))?.slice(10)
const now = new Date()
const label = now.toLocaleDateString('en-US', { timeZone: 'America/Chicago', month: 'long', day: 'numeric', year: 'numeric' })
const EXT = 'target="_blank" rel="noopener noreferrer"'
const SHOP = 'https://community.shopify.dev/t/how-will-personal-agent-protocol-sessions-surface-to-apps/38467'

const CALLOUT = `<div class="callout-box"><p class="callout-label">Update (${label})</p><p>Personal Agent Protocol now has a published specification. Sierra released a <a href="https://sierra.ai/blog/poppy" ${EXT}>first draft</a> on October 9 and <a href="https://sierra.ai/blog/releasing-poppy" ${EXT}>announced version 1.0</a> on November 13. Four things are easy to confuse.</p><p><strong>Available.</strong> <a href="${SHOP}" ${EXT}>Shopify staff confirmed</a> on November 13 that its online stores now serve the protocol's discovery file. Sierra says the protocol is on for everyone who uses Meta's Muse, which looks for it first on every site it visits.</p><p><strong>Implemented.</strong> On December 16, I found live version 1.0 files on adobe.com and three Shopify stores: Allbirds, SKIMS and Kith. Mercury, which Sierra names as live, served a file based on the earlier 0.4 draft. Shopify publishes the file by default, so finding one does not show that the merchant chose it.</p><p><strong>Used.</strong> I found no published figures for sessions, orders or sales through the protocol. Shopify staff said in November that nothing documented marks an order as coming from a protocol session.</p><p><strong>Controlled.</strong> According to the same staff, the existing agentic channel settings in the Shopify admin do not provide individual control over agents that arrive through the protocol. That describes those settings only. It does not mean merchants have no control over these agents.</p><p>I have corrected the sections below where version 1.0 changed the facts. The rest is the October analysis.</p></div>

`
const OPEN = '<p><a href="https://sierra.ai/blog/introducing-personal-agent-protocol" target="_blank" rel="noopener noreferrer">On October 6, Sierra and Meta announced Personal Agent Protocol</a>'
export const EDITS = [
  ['Dated update above the opening paragraph', OPEN, CALLOUT + OPEN],
  ['Status paragraph',
    '<p>Start with its status, because early coverage has already blurred it. Personal Agent Protocol has been announced. Its specification has not been published. Sierra says it plans to publish v0.1 later in October, along with design workshops and a reference implementation. Anything written today, including this, describes a design, not a deployed standard.</p>',
    '<p>Start with its status. When this article was published on October 8, the protocol had been announced but its specification had not been released, so what follows began as a reading of a design. The specification is now public and the protocol is live on some sites, as the update above explains.</p>'],
  ['Named partners',
    '<p>OpenAI, Anthropic, Amazon and Google are not among the named partners.</p>',
    '<p>OpenAI, Anthropic, Amazon and Google were not among the partners named at the announcement. OpenAI has since joined. The other three were not on the <a href="https://personalagentprotocol.org/docs/introduction" target="_blank" rel="noopener noreferrer">design partner list</a> when I checked on December 16.</p>'],
  ['Partnership and deployment',
    '<p>Partnership is also not deployment. None of these companies has said it is running the protocol in production, and there is nothing yet to run.</p>',
    '<p>Partnership is also not deployment. In October, none of these companies had said it was running the protocol. Shopify has since turned it on for its online stores, and Sierra says Meta has turned it on in Muse. A name on the partner list still does not show that a company has implemented it.</p>'],
  ['Sessions and OAuth',
    '<p>The session is built on OAuth, the established standard for authorizing access, and it carries across channels, so a question asked before sign-in and an order change made afterward belong to the same visit.</p>',
    '<p>Sign-in uses OAuth, the established standard for authorizing access. In version 1.0 the session is separate from sign-in and carries across channels, so a question asked before sign-in and an order change made afterward belong to the same visit.</p>'],
  ['Not a payment protocol',
    '<p><strong>Not a payment protocol.</strong> Payments are listed as a future extension. Sierra says payments extensions "could let a personal agent complete a purchase without sharing credit card information." That is a plan, not part of the announced design. More detailed per-action permissions are described the same way, as something that could come later.</p>',
    '<p><strong>Not a payment protocol.</strong> In October, Sierra described payments and more detailed per-action permissions as possible future extensions. Version 1.0 arrived with two related ones. One hands carts, checkout and payment to the Universal Commerce Protocol. The other lets a company ask for approval of exact terms before an action. Tying a payment to what the customer approved is still on the <a href="https://personalagentprotocol.org/docs/introduction" target="_blank" rel="noopener noreferrer">protocol\'s roadmap</a>.</p>'],
  ['Relationship to UCP',
    'Shopify supports both. Sierra has not said how the two will relate.</p>',
    'Shopify supports both, and Sierra has since explained how they fit together. Personal Agent Protocol covers an agent arriving, identifying itself and learning what it may do. UCP handles finding products, filling a cart and checking out.</p>'],
  ['What operators should do: opening',
    '<p>Nothing here requires engineering work yet. It does require decisions that most companies have not made.</p>',
    '<p>First, check whether you already publish a protocol file. It sits at /.well-known/poppy.json on your domain, and Shopify serves one for its online stores by default. If you have one, read what it offers. Either way, the protocol requires decisions that most companies have not made.</p>'],
  ['What operators should do: specification',
    '<p>Then read v0.1 when it arrives, and pay attention to who adopts it. A protocol is only as useful as the agents and businesses on both ends.</p>',
    '<p>Then read <a href="https://personalagentprotocol.org/docs/1.0/spec" target="_blank" rel="noopener noreferrer">version 1.0</a>, and watch for usage figures, not just new names. A protocol is only as useful as the agents and businesses on both ends.</p>'],
]
export const EXCERPT = "Sierra and Meta announced Personal Agent Protocol on October 6 and released version 1.0 in November. It is live on Shopify's online stores, with no published usage figures. The idea that matters for retailers is two separate grants in one session: the customer decides what the agent may do, and the business decides what it will accept."
export const META = 'How Personal Agent Protocol lets AI agents act for customers, what version 1.0 changed, where it is live, and how it differs from UCP.'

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
if (/[–—]/.test(next + EXCERPT + META)) { console.error('Em or en dash found. Aborting.'); process.exit(1) }
console.log('title (H1):   ', post.title, '(unchanged)')
console.log('meta_title:   ', post.meta_title, '(unchanged)')
console.log('published_at: ', post.published_at, '(unchanged)')
console.log('updated_at:   ', post.updated_at, '->', APPLY ? now.toISOString() : '(release time)')
console.log('meta length:  ', post.meta_description.length, '->', META.length)
console.log('words:        ', post.content.replace(/<[^>]+>/g, ' ').split(/\s+/).length, '->', next.replace(/<[^>]+>/g, ' ').split(/\s+/).length)
if (PREVIEW) writeFileSync(PREVIEW, JSON.stringify({ before: post, content: next, EXCERPT, META, EDITS }, null, 1))
if (!APPLY) { console.log('Dry run. Pass --apply to write.'); process.exit(0) }
const { error: e2 } = await supabase.from('blog_posts').update({ content: next, excerpt: EXCERPT, meta_description: META, updated_at: now.toISOString() }).eq('id', post.id)
if (e2) { console.error('Update failed:', e2); process.exit(1) }
console.log('Updated.')
