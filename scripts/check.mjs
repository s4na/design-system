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
  window.addEventListener('error', e => errors.push(e.message || e.target.outerHTML), true)
  window.addEventListener('unhandledrejection', e => errors.push(String(e.reason)))

  function expect(condition, message) {
    if (errors.length || !condition) throw new Error(`${location.hash || 'Home'}: ${errors.join(', ') || message}`)
  }

  async function visit(hash) {
    const changed = new Promise(resolve => addEventListener('hashchange', resolve, { once: true }))
    location.hash = hash
    await changed
    return document.querySelector('main').innerText.trim()
  }

  window.addEventListener('load', async () => {
    const result = document.createElement('output')
    try {
      const sheet = [...document.styleSheets].find(s => s.href?.endsWith('/mono.css'))
      expect(sheet?.cssRules.length, 'Missing or empty mono.css')
      const background = () => getComputedStyle(document.documentElement).getPropertyValue('--mono-bg')
      const before = background()
      document.querySelector('[data-theme-toggle]').click()
      expect(before && before !== background(), 'Theme switch did not change --mono-bg')

      const routes = [...document.querySelectorAll('#gallery a[href^="#component/"]')].map(a => a.hash)
      expect(routes.length >= 20 && new Set(routes).size === routes.length, 'Missing or duplicate components')
      const styles = [...sheet.cssRules].map(rule => rule.cssText).join('\n')
      const classes = new Set(styles.match(/\.mono-[\w-]+/g))
      const snippets = new Set()
      function checkSnippet() {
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
        for (const button of document.querySelectorAll('[data-variant][aria-pressed="false"]')) {
          button.click()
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
    document.documentElement.replaceChildren(result)
  })
}

const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' }
const server = createServer((req, res) => {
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
    `--user-data-dir=${profile}`, `http://127.0.0.1:${server.address().port}/design-system/`
  ], { timeout: 30000 })
  const result = stdout.match(/<html[^>]*><output>(.*?)<\/output><\/html>/s)?.[1]
  assert(result?.startsWith('PASS:'), result || 'Chrome did not finish the smoke test')
  console.log(result)
} finally {
  server.close()
  rmSync(profile, { recursive: true, force: true, maxRetries: 3 })
}
