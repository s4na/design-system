import { readFileSync } from 'node:fs'
import { parts } from '../site/catalog.js'
import { componentCSS } from '../site/subset.js'

const ids = new Set(process.argv.slice(2))
const selected = parts.filter(part => ids.has(part.id))
if (ids.has('--list')) {
  console.log(parts.map(part => part.id).join('\n'))
} else if (!ids.size || selected.length !== ids.size) {
  const unknown = [...ids].filter(id => !parts.some(p => p.id === id))
  if (unknown.length) console.error('Unknown component(s):', unknown.join(', '))
  console.error('Usage: node scripts/export.mjs --list | <id> [<id> ...]')
  process.exitCode = 1
} else {
  const source = readFileSync(new URL('../site/mono.css', import.meta.url), 'utf8')
  process.stdout.write(componentCSS(source, selected))
}
