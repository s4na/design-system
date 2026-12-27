// The stylesheet is the source of truth. Markers bound whole rules, including
// their media queries, keyframes and nested selectors. No CSS is parsed at runtime
// in the consuming app. Only the catalog and the build-time CLI use this module.
export function subset(css, markup) {
  const [base, ...sections] = css.split(/^\/\* @part ([\w -]+) \*\/\r?$/m)
  if (!sections.length) throw new Error('Missing @part markers in mono.css')
  const names = new Set(markup.match(/(?<![\w-])mono-[a-z0-9]+(?:-[a-z0-9]+)*/g))
  const selected = []
  for (let i = 0; i < sections.length; i += 2) {
    // Joint rules such as ".mono-task .mono-avatar" need both parts.
    if (sections[i].split(' ').every(name => names.has('mono-' + name))) {
      selected.push(sections[i + 1].trim())
    }
  }
  if (!selected.length) throw new Error('No matching components')
  const rules = selected.join('\n\n')

  // Keep the base styles scoped to this subset, even next to other Mono versions.
  const selectors = [...new Set(rules.match(/\.mono-[\w-]+/g))].join(', ')
  const scoped = base.replaceAll('[class^="mono-"], [class*=" mono-"]', selectors)
  // Tokens use one declaration per line. Follow references transitively and
  // preserve light and dark definitions, plus variables used by pattern HTML.
  const used = new Set()
  const dependencies = text => {
    for (const [, name] of text.matchAll(/var\(\s*(--mono-[\w-]+)/gi)) used.add(name)
  }
  dependencies(scoped + rules + markup)
  const tokens = [...scoped.matchAll(/^  (--mono-[\w-]+): (.+);$/gm)]
  for (const name of used) {
    for (const [, key, value] of tokens) if (key === name) dependencies(value)
  }
  const header = scoped.replace(/^  (--mono-[\w-]+): .+;\r?\n/gm,
    (line, name) => used.has(name) ? line : '')
  return header.trimEnd() + '\n\n' + rules + '\n'
}

export function componentCSS(css, parts) {
  return subset(css, parts.flatMap(part => Object.values(part.examples)).join('\n'))
}

export function inlineStyles(css, html) {
  const link = '<link rel="stylesheet" href="./mono.css">'
  if (!html.includes(link)) throw new Error('Missing local stylesheet')
  return html.replace(link, () => `<style data-mono-styles>\n${subset(css, html)}</style>`)
}
