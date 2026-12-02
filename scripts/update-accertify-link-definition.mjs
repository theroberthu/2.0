// Follow-up to Release 2.22 on /blog/accertify-black-friday-agentic-checkout-scale:
// restores the definition of Link that the dated Muse sentence dropped.
// Changes only content and updated_at. Dry run by default; pass --apply to write.
import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'fs'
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
const APPLY = process.argv.includes('--apply')
const SLUG = 'accertify-black-friday-agentic-checkout-scale'
const FIND = 'it said shoppers were asked to approve each Link purchase total in chat.'
const ADD = " Link is Stripe's payment service."

const { data: post, error } = await supabase.from('blog_posts').select('id, content, updated_at').eq('slug', SLUG).single()
if (error) { console.error('Read failed:', error); process.exit(1) }
if (post.content.includes(FIND + ADD)) { console.log('Already present; skipping.'); process.exit(0) }
const n = post.content.split(FIND).length - 1
if (n !== 1) { console.error(`Expected 1 match, found ${n}. Aborting.`); process.exit(1) }
const next = post.content.replace(FIND, FIND + ADD)
if (/[–—]/.test(next)) { console.error('Em or en dash found. Aborting.'); process.exit(1) }
const now = new Date().toISOString()
console.log('ok    Link definition | content length', post.content.length, '->', next.length, '| updated_at', post.updated_at, '->', APPLY ? now : '(release time)')
if (!APPLY) { console.log('Dry run. Pass --apply to write.'); process.exit(0) }
const { error: upErr } = await supabase.from('blog_posts').update({ content: next, updated_at: now }).eq('id', post.id)
if (upErr) { console.error('Update failed:', upErr); process.exit(1) }
console.log('Updated', SLUG, 'content, updated_at')
