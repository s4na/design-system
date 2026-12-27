import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { parts } from '../site/catalog.js'
import { componentCSS, subset } from '../site/subset.js'
import { standaloneHTML } from './standalone.mjs'

const site = new URL('../site/', import.meta.url)
const css = readFileSync(new URL('mono.css', site), 'utf8')
const license = readFileSync(new URL('../LICENSE', site), 'utf8').trim()

// Inspect rule selectors, not comments, token names or declaration values.
function selectors(styles) {
  const headers = styles.replace(/\/\*[\s\S]*?\*\//g, '').match(/[^{}]+(?=\{)/g) ?? []
  return new Set(headers.flatMap(header => header.match(/(?<=\.)mono-[\w-]+/g) ?? []))
}

const library = selectors(css)
function check(label, markup, output) {
  assert(output.includes(license), `${label}: missing MIT license`)
  assert(!output.includes('[class^="mono-"]') && !output.includes('[class*=" mono-"]'),
    `${label}: base styles should only target the selected components`)
  assert.equal(output.match(/^  --mono-bg:/gm)?.length, 2, `${label}: page background missing in one or both themes`)
  assert(!/@import\b|url\((?!\s*['"]?(?:data:|#))/i.test(output), `${label}: unexpected external dependency`)

  const combined = output + markup
  const defined = new Set([...combined.matchAll(/(--[\w-]+)\s*:/g)].map(m => m[1]))
  // A comma after the property name supplies a fallback, so only require bare references.
  for (const [, name] of combined.matchAll(/var\(\s*(--[\w-]+)\s*\)/g)) {
    assert(defined.has(name), `${label}: missing ${name}`)
  }

  const exported = selectors(output)
  const local = selectors([...markup.matchAll(/<style>(.*?)<\/style>/gs)].map(m => m[1]).join('\n'))
  // Include class literals in scripts and templates, excluding filenames like mono-chat.md.
  const names = new Set(markup.match(/(?<=["'\s`])mono-[\w-]*\w(?=["'\s`])/g))
  for (const [, prefix] of markup.matchAll(/['"](mono-[\w-]+--)['"]\s*\+/g)) {
    for (const name of library) if (name.startsWith(prefix)) names.add(name)
  }
  assert(names.size, `${label}: missing example classes`)
  for (const name of names) {
    if (!library.has(name) && local.has(name)) continue
    assert(exported.has(name), `${label}: missing .${name}`)
  }
  // A component ships all its variants but must not style unrelated components.
  const families = new Set([...names].map(name => name.split('--')[0]))
  for (const name of exported) {
    assert(families.has(name.split('--')[0]), `${label}: unrelated .${name}`)
  }
}

for (const part of parts) {
  const output = componentCSS(css, [part])
  check(part.id, Object.values(part.examples).join('\n'), output)
}

// Separately loaded files must cooperate without importing the other component.
const avatar = componentCSS(css, parts.filter(part => part.id === 'avatar'))
assert(avatar.includes('var(--mono-avatar-size, var(--mono-control))'))
for (const [id, size] of [['board', '1.5rem'], ['thread', '2rem']]) {
  const parent = componentCSS(css, parts.filter(part => part.id === id))
  assert(parent.includes('--mono-avatar-size: ' + size), id + ': missing contextual avatar size')
  assert(!parent.includes('.mono-avatar'), id + ': includes unrelated avatar rules')
}

const table = '<table class="mono-table"></table>'
const wrapper = '<div class="mono-table-scroll">'
const joint = '.mono-table-scroll > .mono-table'
assert(subset(css, wrapper + table + '</div>').includes(joint))
assert(!subset(css, table).includes(joint) && !subset(css, wrapper + '</div>').includes(joint))

const badge = '<span class="mono-badge">A</span>'
const assets = '<link href="./mono-button.css"><img src="mono-input.svg"><a download="mono-task.md"></a>'
assert.equal(subset(css, assets + badge), subset(css, badge), 'Asset filenames pulled in unused styles')
assert.throws(() => subset(css, assets), /No matching components/)
assert(subset(css, "document.querySelector('.mono-button.active')").includes('.mono-button'))

const inline = subset(css, '<div class="mono-stack" style="box-shadow:VAR( --mono-shadow )"></div>')
assert.equal(inline.match(/--mono-shadow:/g)?.length, 2, 'Preserve both themes for tokens used in inline CSS')
assert(!inline.includes('.mono-button'), 'Scanning stack markup should not emit button styles')

const reordered = [...parts].reverse().concat(parts[0])
assert(componentCSS(css, parts) === componentCSS(css, reordered), 'Export depends on order or repeated choices')

const examples = readdirSync(site).filter(file => file.endsWith('.html') && file !== 'index.html')
for (const file of examples) {
  const markup = readFileSync(new URL(file, site), 'utf8')
  const styles = subset(css, markup)
  check(file, markup, styles)
  const standalone = await standaloneHTML(css, markup)
  assert(!standalone.includes('./scenes/') && !standalone.includes("from './"), file + ': external dependencies')
  assert(standalone.includes(styles) && !standalone.includes('href="./mono.css"'), file + ': missing embedded CSS')
}
console.log(`PASS: CSS subsets for ${parts.length} components and ${examples.length} standalone examples`)
