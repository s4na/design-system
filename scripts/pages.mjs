// Package the catalog with standalone HTML screens and addressable CSS files.
// The output directory must be new so a build cannot overwrite a checkout.
import { cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parts } from '../site/catalog.js'
import { componentCSS } from '../site/subset.js'
import { standaloneHTML } from './standalone.mjs'

const output = process.argv[2]
if (!output) throw new Error('Usage: node scripts/pages.mjs <new-directory>')
const source = fileURLToPath(new URL('../site/', import.meta.url))
const css = readFileSync(join(source, 'mono.css'), 'utf8')
const files = readdirSync(source, { withFileTypes: true }).filter(file => file.isFile())
mkdirSync(output)
mkdirSync(join(output, 'css'))
for (const part of parts) {
  writeFileSync(join(output, 'css', part.id + '.css'), componentCSS(css, [part]))
}
for (const { name } of files) {
  const input = join(source, name), target = join(output, name)
  if (name.endsWith('.html') && name !== 'index.html') {
    writeFileSync(target, await standaloneHTML(css, readFileSync(input, 'utf8')))
  } else {
    cpSync(input, target)
  }
}
console.log(`Built ${files.length} site files and ${parts.length} component stylesheets`)
