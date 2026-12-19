// Release 2.43: applies the reviewed corrections in data-legacy-corrections-2026-12.json
// to five legacy articles. Titles, meta titles, slugs and published_at are untouched.
// Release 2.44 reuses it with --data=data-legacy-corrections-2026-12b.json (notes at the top).
// Dry run by default; --apply --backup=<path> writes.
import { createRequire } from 'module'
import { readFileSync, writeFileSync } from 'fs'
import { join } from 'path'
const REPO = process.env.TRH_REPO || process.cwd()
const { createClient } = createRequire(join(REPO, 'package.json'))('@supabase/supabase-js')
const env = {}
readFileSync(join(REPO, '.env.local'), 'utf-8').split('\n').forEach(l => { const m = l.match(/^([^#=]+)=(.*)$/); if (m) env[m[1].trim()] = m[2].trim() })
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY)
const DATA = process.argv.find(a => a.startsWith('--data='))?.slice(7) || 'data-legacy-corrections-2026-12.json'
const EDITS = JSON.parse(readFileSync(join(REPO, 'scripts', DATA), 'utf-8'))
const APPLY = process.argv.includes('--apply')
const BACKUP = process.argv.find(a => a.startsWith('--backup='))?.slice(9)
const DATE = new Date().toLocaleDateString('en-US', { timeZone: 'America/Chicago', month: 'long', day: 'numeric', year: 'numeric' })
const stop = m => { console.error('ABORT, nothing written:', m); process.exit(1) }
const slugs = Object.keys(EDITS)
const { data, error } = await supabase.from('blog_posts').select('*').in('slug', slugs)
if (error) stop(error.message)
const next = {}
for (const slug of slugs) {
  const row = data.find(r => r.slug === slug) || stop(`${slug} missing`)
  const e = EDITS[slug]
  let content = row.content
  for (const [from, to] of e.content) {
    if (content.split(from).length !== 2) stop(`${slug}: not found exactly once: ${from.slice(0, 60)}`)
    content = content.split(from).join(to)
  }
  if (e.note && e.noteAt === 'top') {
    if (content.includes('>Correction (')) stop(`${slug}: correction note already there`)
    content = e.note.replace('{{DATE}}', DATE) + '\n\n' + content
  } else if (e.note) {
    const end = content.indexOf('</div>') + 6
    if (!content.startsWith('<div class="callout-box"') || !content.slice(0, end).includes('Update (December 4, 2026)')) stop(`${slug}: update box not first`)
    content = content.slice(0, end) + '\n\n' + e.note.replace('{{DATE}}', DATE) + content.slice(end)
  }
  content = content.replace(/\n{3,}/g, '\n\n').trimEnd()
  const schema_json = structuredClone(row.schema_json)
  for (const [list, key] of [[e.faqAnswer, 'a'], [e.faqQuestion, 'q']]) for (const [q, to] of list) {
    const hit = (schema_json.faq_data || []).filter(f => f.q === q)
    if (hit.length !== 1) stop(`${slug}: FAQ not found once: ${q}`)
    hit[0][key] = to
  }
  const patch = { content, schema_json, ...e.fields }
  if (/[\u2013\u2014]/.test(JSON.stringify(patch)) && !/[\u2013\u2014]/.test(row.content)) stop(`${slug}: dash found`)
  next[slug] = { patch, was: row.updated_at }
  console.log('ok', slug, e.content.length, 'passages,', e.faqAnswer.length + e.faqQuestion.length, 'FAQ data,', Object.keys(e.fields).length, 'fields', e.note ? '+ note ' + DATE : '')
}
if (!APPLY) { console.log('Dry run. Pass --apply to write.'); process.exit(0) }
if (!BACKUP) stop('pass --backup=<path>')
writeFileSync(BACKUP, JSON.stringify(data, null, 1), { flag: 'wx' })
let failed = 0
for (const slug of slugs) {
  const { data: w, error: e } = await supabase.from('blog_posts').update({ ...next[slug].patch, updated_at: new Date().toISOString() }).eq('slug', slug).eq('updated_at', next[slug].was).select('slug')
  if (e || w.length !== 1) { failed++; console.error('FAILED', slug, e || 'row changed since read') } else console.log('updated', slug)
}
process.exit(failed ? 1 : 0)
