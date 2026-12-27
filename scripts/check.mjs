import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { extname, join } from 'node:path'
import { promisify } from 'node:util'

const site = new URL('../site/', import.meta.url)
const css = readFileSync(new URL('mono.css', site), 'utf8')
const license = readFileSync(new URL('../LICENSE', site), 'utf8').trim()
assert(license.startsWith('MIT License') && css.includes(license), 'Include the MIT license in mono.css')
assert(!/@import\b/i.test(css), 'Ship one standalone stylesheet')
for (const [, , url] of css.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/gis)) {
  assert(/^(data:|#)/i.test(url), `External asset in mono.css: ${url}`)
}

// Injected only by the local test server, before the site's own scripts run.
function smoke() {
  const errors = []
  const mobile = innerWidth < 600
  window.addEventListener('error', e => errors.push(e.message || e.target.outerHTML), true)
  window.addEventListener('unhandledrejection', e => errors.push(String(e.reason)))

  function expect(condition, message) {
    if (errors.length || !condition) throw new Error(`${location.hash || 'Home'}: ${errors.join(', ') || message}`)
  }

  function checkWidth(element = document.documentElement) {
    expect(element.scrollWidth <= element.clientWidth,
      `${element.id || element.className || element.tagName} overflows (${element.scrollWidth}px in ${element.clientWidth}px)`)
  }

  function checkColumns(grid, stacked = mobile) {
    checkWidth(grid)
    const [first, second] = grid.children
    expect((first.offsetTop !== second.offsetTop) === stacked,
      `${grid.className} should ${stacked ? 'stack' : 'use multiple columns'} at ${grid.clientWidth}px`)
  }

  async function visit(hash) {
    const changed = new Promise(resolve => addEventListener('hashchange', resolve, { once: true }))
    location.hash = hash
    await changed
    checkWidth()
    return document.querySelector('main').innerText.trim()
  }

  window.addEventListener('load', async () => {
    const result = frameElement.previousElementSibling
    try {
      checkWidth()
      checkColumns(document.querySelector('#gallery'))
      for (const sample of document.querySelectorAll('#gallery .sample')) checkWidth(sample)
      const sheet = [...document.styleSheets].find(s => s.href?.endsWith('/mono.css'))
      expect(sheet?.cssRules.length, 'Missing or empty mono.css')
      const background = () => getComputedStyle(document.documentElement).getPropertyValue('--mono-bg')
      const before = background()
      document.querySelector('[data-theme-toggle]').click()
      expect(before && before !== background(), 'Theme switch did not change --mono-bg')

      const routes = [...document.querySelectorAll('#gallery a[href^="#component/"]')].map(a => a.hash)
      expect(routes.length >= 20 && new Set(routes).size === routes.length, 'Missing or duplicate components')
      expect(routes.includes('#component/grid'), 'Missing Grid demo')
      const styles = [...sheet.cssRules].map(rule => rule.cssText).join('\n')
      const classes = new Set(styles.match(/\.mono-[\w-]+/g))
      const snippets = new Set()
      function checkSnippet() {
        checkWidth(document.querySelector('#preview'))
        const row = document.querySelector('#preview .mono-row--fill')
        if (row) checkColumns(row)
        const table = document.querySelector('#preview .mono-table-scroll')
        if (mobile && table) {
          expect(table.scrollWidth > table.clientWidth && ['auto', 'scroll'].includes(getComputedStyle(table).overflowX),
            'The wide table should scroll inside its wrapper')
        }
        const source = document.querySelector('#source')?.textContent.trim()
        expect(source && !snippets.has(source), 'Missing or duplicate example')
        snippets.add(source)
        const example = document.createElement('template')
        example.innerHTML = source
        const names = [...example.content.querySelectorAll('[class]')]
          .flatMap(el => [...el.classList]).filter(name => name.startsWith('mono-'))
        expect(names.length, 'Example has no Mono classes')
        for (const name of new Set(names)) {
          expect(classes.has(`.${name}`), `Missing CSS for .${name}`)
          expect(document.querySelector(`#preview .${name}`), `Preview missing .${name}`)
        }
      }

      for (const route of routes) {
        await visit(route)
        checkSnippet()
        if (route === '#component/grid') {
          const grid = document.querySelector('#preview .mono-grid')
          checkColumns(grid)
          // The grid must also reflow inside a narrow parent on desktop.
          grid.style.width = '10rem'
          checkColumns(grid, true)
          grid.style.removeProperty('width')
        }
        for (const button of document.querySelectorAll('[data-variant][aria-pressed="false"]')) {
          button.click()
          checkWidth()
          checkSnippet()
        }
      }

      const guide = await visit('#guide')
      const tokens = await visit('#tokens')
      const gallery = await visit('#components')
      expect(guide && tokens && new Set([guide, tokens, gallery]).size === 3, 'Guide or tokens page missing')
      expect(document.querySelector('#gallery'), 'Cannot return to the gallery')
      result.textContent = `PASS: ${routes.length} components, ${snippets.size} examples, guide, tokens and theme`
    } catch (error) {
      result.textContent = error.stack
    }
  })
}

const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' }
// Chrome can clamp the window to 500px. Frames give each run an exact CSS viewport.
const widths = [320, 768, 1280]
const server = createServer((req, res) => {
  if (req.url === '/') {
    const frames = widths.map(width =>
      `<output></output><iframe src="/design-system/" width="${width}" height="900"></iframe>`)
    return res.writeHead(200, { 'Content-Type': 'text/html' }).end('<!doctype html>' + frames.join(''))
  }
  const file = req.url.match(/^\/design-system\/([\w.-]*)(?:\?.*)?$/)?.[1] ?? null
  if (file === null || (file && !mime[extname(file)])) return res.writeHead(404).end()
  try {
    const path = file || 'index.html'
    let body = readFileSync(new URL(path, site), 'utf8')
    if (path === 'index.html') body = body.replace(/<head\b[^>]*>/i, tag => `${tag}<script>(${smoke})()</script>`)
    res.writeHead(200, { 'Content-Type': `${mime[extname(path)]}; charset=utf-8` }).end(body)
  } catch {
    res.writeHead(404).end()
  }
})

const chrome = process.env.CHROME || (process.platform === 'darwin'
  ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : 'google-chrome')
const profile = mkdtempSync(join(tmpdir(), 'mono-check-'))
try {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const { stdout } = await promisify(execFile)(chrome, [
    '--headless', '--dump-dom', '--virtual-time-budget=5000', '--no-first-run',
    `--user-data-dir=${profile}`, `http://127.0.0.1:${server.address().port}/`
  ], { timeout: 30000 })
  const results = [...stdout.matchAll(/<output>(.*?)<\/output>/gs)]
  widths.forEach((width, i) => {
    const result = results[i]?.[1]
    assert(result?.startsWith('PASS:'), `${width}px: ${result || 'Chrome did not finish the smoke test'}`)
    console.log(`${width}px: ${result}`)
  })
} finally {
  server.close()
  rmSync(profile, { recursive: true, force: true, maxRetries: 3 })
}
