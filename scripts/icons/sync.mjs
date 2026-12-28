// Offline after npm ci. Only the re-created numerical path can change on --write.
import { version } from './check-source.mjs'
import assert from 'node:assert/strict'
import { lstatSync, readFileSync, realpathSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { arrowPath } from './arrow.mjs'

const url = path => new URL(path, import.meta.url)
function input(name, limit) {
  const file = fileURLToPath(url('node_modules/heroicons/' + name))
  const stat = lstatSync(file)
  assert(stat.isFile() && stat.size <= limit && realpathSync(file) === file, 'Invalid icon source file')
  return readFileSync(file, 'utf8')
}
const pkg = JSON.parse(input('package.json', 8192))
assert(pkg.name === 'heroicons' && pkg.version === version && pkg.license === 'MIT', 'Unexpected icon package')
const mono = readFileSync(url('../../LICENSE'), 'utf8')
const license = mono.replace(/^Copyright \(c\) .*$/m, 'Copyright (c) Tailwind Labs, Inc.')
assert(input('LICENSE', 2048) === license, 'Heroicons license changed. Review it before updating.')
const d = arrowPath(input('24/outline/arrow-up.svg', 512))

const site = file => url('../../site/' + file)
const read = file => readFileSync(site(file), 'utf8')
if (process.argv.includes('--write')) {
  const icons = read('icons.js')
  const chat = read('chat.html')
  const catalogPath = /(?<=  up: '<path d=")[^"]+(?="\/>')/g
  const chatPath = /(?<=<button id="send"[^>]*>\s*<svg [^>]+><path d=")[^"]+(?="\/><\/svg>)/g
  assert(icons.match(catalogPath)?.length === 1 && chat.match(chatPath)?.length === 1, 'Missing or duplicate send arrow')
  writeFileSync(site('icons.js'), icons.replace(catalogPath, d))
  writeFileSync(site('chat.html'), chat.replace(chatPath, d))
}

// Verify the actual HTML used by the copy button and the standalone download.
const { parts } = await import('../../site/catalog.js')
const example = parts.find(part => part.id === 'composer').examples.基本
const notice = `Heroicons (24/outline/arrow-up.svg)\nhttps://github.com/tailwindlabs/heroicons\n\n${license}`
const svg = `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"><path d="${d}"/></svg>`
for (const html of [example, read('chat.html')]) {
  assert(html.match(/<button [^>]*aria-label="送信"[^>]*>\s*(<svg .*?<\/svg>)/)?.[1] === svg,
    'Send icon changed. Review the source and run node scripts/icons/sync.mjs --write')
  assert(html.includes(`<!--\n${notice}-->`), 'Missing Heroicons license in HTML')
}
assert(read('licenses.txt').includes(mono) && read('licenses.txt').includes(notice), 'Missing MIT notices')
assert(read('index.html').includes('href="./licenses.txt"'), 'Missing Pages license link')
console.log(`Verified heroicons@${version}, send arrow and MIT notices`)
