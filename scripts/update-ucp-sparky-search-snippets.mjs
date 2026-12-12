// Search snippet replacements for the two posts corrected on 2026-12-11
// (scripts/correct-ucp-and-sparky-ads-legacy.mjs). Approved by Robert on
// 2026-12-12, including the new Sparky headline.
// Dry run by default; pass --apply to write.
import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const envVars = {}
readFileSync(join(__dirname, '..', '.env.local'), 'utf-8').split('\n').forEach(line => {
  const m = line.match(/^([^#=]+)=(.*)$/)
  if (m) envVars[m[1].trim()] = m[2].trim()
})
const supabase = createClient(envVars.NEXT_PUBLIC_SUPABASE_URL, envVars.SUPABASE_SERVICE_ROLE_KEY)
const APPLY = process.argv.includes('--apply')

const POSTS = {
  'amazon-joins-universal-commerce-protocol': {
    fields: {
      meta_description: "Amazon joined the Universal Commerce Protocol Tech Council in April 2026, then blocked Meta's Muse shopping agent in September. A seat is not an open door.",
      excerpt: 'Amazon, Meta, Microsoft, Salesforce and Stripe joined the Universal Commerce Protocol Tech Council in April 2026. Amazon helps write the standard, but in September it blocked an outside shopping agent from its own store.',
    },
    alt: null,
  },
  'walmart-sparky-sponsored-prompts-ads': {
    fields: {
      title: 'Walmart Is Testing Ads Inside Sparky. Amazon Already Sells Them.',
      meta_title: 'Walmart Sparky Ads: What Walmart Has Tested So Far',
      meta_description: "Walmart has tested ad formats in Sparky but has not said how they work. Amazon's prompt ads have been generally available in the U.S. since March 2026.",
      excerpt: "Walmart tested its first ad formats tied to Sparky in fall 2025 and has not said how they are labeled, placed or bought. Amazon's Sponsored Products and Sponsored Brands prompts have been generally available in the U.S. since March 25, 2026.",
    },
    alt: 'Walmart Sparky shopping assistant and the ad formats Walmart has tested inside it',
  },
}

const DASH = /[–—]/
for (const [slug, p] of Object.entries(POSTS)) {
  const { data: post, error } = await supabase.from('blog_posts')
    .select('id, title, meta_title, meta_description, excerpt, schema_json').eq('slug', slug).single()
  if (error) { console.error(slug, 'read failed:', error); process.exit(1) }

  const update = { ...p.fields }
  if (p.alt) update.schema_json = { ...post.schema_json, featured_image_alt: p.alt }
  const added = [...Object.values(p.fields), p.alt || ''].join(' ')
  if (DASH.test(added)) { console.error(slug, 'new text contains an em or en dash'); process.exit(1) }

  console.log(`\n===== ${slug}`)
  for (const [k, v] of Object.entries(p.fields)) console.log(`${k}\n  old: ${post[k]}\n  new: ${v} (${v.length})`)
  if (p.alt) console.log(`featured_image_alt\n  old: ${post.schema_json.featured_image_alt}\n  new: ${p.alt}`)

  if (!APPLY) continue
  update.updated_at = new Date().toISOString()
  const { error: upErr } = await supabase.from('blog_posts').update(update).eq('id', post.id)
  if (upErr) { console.error(slug, 'update failed:', upErr); process.exit(1) }
  console.log('Applied: https://theroberthu.com/blog/' + slug)
}
if (!APPLY) console.log('\nDry run. Pass --apply to write.')
