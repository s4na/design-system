import { readFileSync } from 'node:fs'
import { inlineStyles, inlineMedia } from '../site/subset.js'

export function standaloneHTML(css, html) {
  const site = new URL('../site/', import.meta.url)
  return inlineMedia(inlineStyles(css, html), path => readFileSync(new URL(path, site), 'base64'))
}
