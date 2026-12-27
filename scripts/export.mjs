import { readFileSync } from 'node:fs'
import { parts } from '../site/catalog.js'
import { componentCSS, subset } from '../site/subset.js'

const args = process.argv.slice(2)
const usage = 'Usage: node scripts/export.mjs --list | <id> [<id> ...] | --from <file> [<file> ...]'
function generate() {
  if (args.length === 1 && args[0] === '--list') return parts.map(part => part.id).join('\n') + '\n'
  const css = readFileSync(new URL('../site/mono.css', import.meta.url), 'utf8')
  if (!args.length) throw new Error(usage)
  if (args[0] === '--from') {
    if (args.length < 2) throw new Error(usage)
    const markup = args.slice(1).map(file => readFileSync(file === '-' ? 0 : file, 'utf8')).join('\n')
    return subset(css, markup)
  }
  const ids = new Set(args)
  const selected = parts.filter(part => ids.has(part.id))
  const unknown = [...ids].filter(id => !parts.some(part => part.id === id))
  if (unknown.length) throw new Error('Unknown component(s): ' + unknown.join(', ') + '\n' + usage)
  return componentCSS(css, selected)
}

try {
  process.stdout.write(generate())
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
