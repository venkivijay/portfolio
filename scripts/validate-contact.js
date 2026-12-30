import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { site } from '../src/site.config.js'

// Check the static output before Vue runs. A matching email in the Person
// metadata alone would still leave visitors without a contact link.
for (const page of ['index', 'chat']) {
  const file = `dist/${page}.html`
  const html = await readFile(file, 'utf8')
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]
  assert.ok(main, `${file} is missing prerendered content`)
  assert.ok(main.includes(`href="mailto:${site.email}"`), `${file} is missing its email link`)
}
