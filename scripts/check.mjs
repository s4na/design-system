import './check-subset.mjs'
import { parts } from '../site/catalog.js'
import { standaloneHTML } from './standalone.mjs'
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
function smoke(exampleControl, catalog) {
  const result = frameElement.previousElementSibling
  const mobile = innerWidth < 600
  function fail(message) {
    result.textContent = `FAIL: ${location.hash || 'Initial render'}: ${message}`
  }
  window.addEventListener('error', e => fail(e.message || e.target.outerHTML), true)
  window.addEventListener('unhandledrejection', e => fail(e.reason))

  function expect(condition, message) {
    if (!condition) throw new Error(message)
  }

  function checkWidth(element = document.documentElement) {
    expect(element.scrollWidth <= element.clientWidth,
      `${element.id || element.className || element.tagName} overflows (${element.scrollWidth}px in ${element.clientWidth}px)`)
  }

  function checkComposerIcon(button) {
    const icons = [...button.querySelectorAll('svg')].filter(svg => svg.getClientRects().length)
    expect(icons.length === 1, 'Expected one visible Composer icon')
    const [svg] = icons
    const box = button.getBoundingClientRect()
    expect(getComputedStyle(button).opacity === '1', 'Composer button fades the icon')
    const mark = svg.firstElementChild.getBoundingClientRect()
    expect(mark.width >= 12 && mark.height >= 12 && mark.width < box.width && mark.height < box.height,
      'Composer icon is too small or clipped')
    expect(Math.abs(mark.left + mark.right - box.left - box.right) <= 2 &&
      Math.abs(mark.top + mark.bottom - box.top - box.bottom) <= 2, 'Composer icon is off center')
    return svg.innerHTML
  }

  function checkPage() {
    checkWidth()
    // Hidden panels still share IDs with the current view.
    for (const el of document.querySelectorAll('[id]')) {
      expect(document.getElementById(el.id) === el, `Duplicate or empty id="${el.id}"`)
    }
    for (const label of document.querySelectorAll('label[for]')) {
      expect(label.control, `Missing control for label="${label.htmlFor}"`)
    }
    for (const attr of ['aria-labelledby', 'aria-describedby', 'aria-controls', 'popovertarget']) {
      for (const el of document.querySelectorAll(`[${attr}]`)) {
        for (const id of el.getAttribute(attr).trim().split(/\s+/)) {
          expect(document.getElementById(id), `Missing #${id} referenced by ${attr}`)
        }
      }
    }
    // Inert thumbnails are illustrations. Check interactive examples in their detail views.
    for (const el of document.querySelectorAll('button, a[href], input, textarea, select')) {
      if (el.closest('[inert]') || !el.checkVisibility({ visibilityProperty: true })) continue
      if (el.ariaLabel?.trim() || el.hasAttribute('aria-labelledby') || el.title.trim()) continue
      if (el.matches('button, a') && (el.textContent.trim() || el.querySelector('img[alt]:not([alt=""])'))) continue
      if (el.labels && [...el.labels].some(label => label.textContent.trim())) continue
      throw new Error(`Missing control label: ${el.outerHTML.slice(0, 120)}`)
    }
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
    checkPage()
    return document.querySelector('main').innerText.trim()
  }

  window.addEventListener('load', async () => {
    try {
      checkPage()
      const cssURL = new URL('./mono.css', location.href).href
      const sheet = [...document.styleSheets].find(s => s.href === cssURL || s.ownerNode.hasAttribute('data-mono-styles'))
      expect(sheet?.cssRules.length, 'Missing or empty mono.css')
      if (exampleControl) {
        expect(sheet.ownerNode.hasAttribute('data-mono-styles'), 'Missing standalone CSS')
        const extra = performance.getEntriesByType('resource').find(r => !r.name.startsWith('data:'))
        expect(!extra, `Unexpected asset: ${extra?.name}`)
        const controls = [...document.querySelectorAll(exampleControl)]
        const visible = controls.some(el => el.checkVisibility({ visibilityProperty: true, opacityProperty: true }))
        expect(document.body.innerText.trim() && visible,
          `Missing visible content or ${exampleControl}`)
        if (location.pathname.endsWith('/chat.html')) {
          const send = document.querySelector('#send')
          const draft = document.querySelector('#draft')
          const arrow = checkComposerIcon(send)
          draft.value = '準備、確認'
          draft.dispatchEvent(new Event('input'))
          expect(!send.disabled, 'Cannot send a draft')
          send.click()
          if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
            expect(send.getAttribute('aria-label') === '停止', 'Missing stop action')
            expect(checkComposerIcon(send) !== arrow, 'Stop icon did not replace the arrow')
            send.click()
          }
          expect(send.disabled && send.getAttribute('aria-label') === '送信', 'Send action did not return')
          expect(checkComposerIcon(send) === arrow, 'Missing send arrow after reply')
        }
        if (location.pathname.endsWith('/settings.html')) {
          const input = document.querySelector('#display-name')
          document.querySelector('#edit').click()
          checkPage()
          const name = 'X'.repeat(64) + ' ' + 'X'.repeat(64)
          expect(!input.hasAttribute('maxlength') || input.maxLength >= name.length, 'Long display name truncated')
          input.value = name
          input.form.requestSubmit()
          const saved = document.querySelector('#name')
          expect(saved.textContent === name, 'Display name changed on save')
          checkWidth(saved.parentElement)
          checkWidth(document.querySelector('.account').parentElement)
          checkWidth()
        }
        if (location.pathname.endsWith('/board.html')) {
          const progress = document.querySelector('#completion progress')
          const search = document.querySelector('#search')
          function filter(text) {
            search.value = text
            search.dispatchEvent(new Event('input'))
          }
          expect(progress.value === 2 && progress.max === 7, 'Initial board totals')
          for (const card of document.querySelectorAll('.mono-task')) {
            checkWidth(card)
            const owner = card.querySelector('small')
            checkWidth(owner)
            expect(owner.scrollHeight <= owner.clientHeight, 'Clipped owner name')
          }
          filter('Ｘ　ＸＸ')
          expect(progress.max === 2, 'Short owner name matched a longer one')
          filter('X　 ｘX')
          expect(progress.max === 2, 'Mixed-width owner search')
          filter('xxx xx')
          document.querySelector('#views [value="list"]').click()
          const tasks = document.querySelectorAll('.task-list .mono-task')
          expect(tasks.length === 3 && progress.value === 1 && progress.max === 3, 'Lost filters on view change')
          checkPage()
          expect([...tasks].every(task => task.querySelector('small').textContent === 'ＸＸＸ　ＸＸ'),
            'Expected full-width display names after ASCII search')
          tasks[0].click()
          checkPage()
          document.querySelector('#stage').value = '完了'
          document.querySelector('#deadline').value = '2026-06-12'
          document.querySelector('dialog form').requestSubmit()
          document.querySelector('#views [value="board"]').click()
          expect(progress.value === 2 && progress.max === 3 && document.querySelector('.mono-board time[datetime="2026-06-12"]'),
            'Board did not reflect the edit')
          filter('no matches')
          expect(progress.hidden && document.querySelector('#completion strong').textContent === '0件', 'Empty progress')
          checkWidth()
        }
        if (location.pathname.endsWith('/discover.html')) {
          const get = selector => document.querySelector(selector)
          const viewer = get('#viewer')
          const first = viewer.firstElementChild
          const active = () => viewer.querySelector('[aria-current="true"]')
          checkWidth(get('#actions'))
          get('#save').click()
          get('#like').click()
          expect(active() === first.nextElementSibling && get('#likes span').textContent === '1', 'Like did not advance')
          get('#undo').click()
          expect(active() === first && get('#likes span').textContent === '0', 'Undo lost the card or kept the like')
          expect(get('#save').getAttribute('aria-pressed') === 'true', 'Undo removed the bookmark')
          for (const card of viewer.children) get('#skip').click()
          expect(!get('#end').hidden && get('#like').disabled, 'Missing end state')
          get('#again').click()
          expect(active() === first && get('#undo').disabled, 'Restart left stale choices')
          get('#saved').click()
          checkPage()
          expect(get('#library').open && get('#items button').textContent === first.querySelector('h2').textContent,
            'Missing bookmark')
          get('#items button').click()
          expect(!get('#library').open && viewer.matches('.mono-reel') && active() === first, 'Wrong reel item')
          get('#like').click()
          expect(active() === first && get('#likes span').textContent === '1', 'Reel like skipped the current work')
          get('#like').click()
          expect(get('#likes span').textContent === '0', 'Could not remove like')
          checkWidth(get('#actions'))
        }
        if (location.pathname.endsWith('/library.html')) {
          const items = document.querySelector('#items')
          const detail = document.querySelector('#detail')
          const first = items.querySelector('button')
          first.click()
          expect(detail.open, 'Card did not open')
          checkPage()
          checkWidth(detail)
          const input = detail.querySelector('#tags input')
          input.value = '試作'
          const enter = options => input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', ...options }))
          enter({ isComposing: true })
          expect(input.value === '試作', 'IME committed a tag during composition')
          enter()
          expect(detail.querySelector('[aria-label="試作を削除"]'), 'Could not add a tag')
          const remove = detail.querySelector('#remove')
          remove.focus()
          remove.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
          expect(document.activeElement === detail.querySelector('#done'), 'Unsafe focus after moving to next card')
          detail.querySelector('#prev').click()
          const closed = new Promise(resolve => detail.addEventListener('close', resolve, { once: true }))
          remove.click()
          await closed
          expect(!items.contains(first), 'Deleted card still visible')
          document.querySelector('#restore').click()
          expect(items.querySelector('button').innerText.includes('試作'), 'Undo lost edited tags')
        }
        result.textContent ||= 'PASS: standalone example'
        return
      }

      const preview = document.querySelector('#patterns iframe')
      expect(preview && new URL(preview.src).pathname.endsWith('/chat.html'), 'Missing Chat preview')
      const selector = document.querySelector('.pattern-select')
      const frameTop = () => document.querySelector('.screens').getBoundingClientRect().top
      const initialTop = frameTop()
      selector.value = 'library'
      selector.dispatchEvent(new Event('change'))
      expect(location.hash === '#patterns/library' && document.querySelector('iframe:not([hidden])').src.endsWith('/library.html'),
        'Cannot switch examples')
      expect(frameTop() === initialTop, 'Changing the example moved the page')
      document.querySelector('.example-links a[href="#patterns/chat"]').click()
      expect(!preview.hidden && preview.isConnected && frameTop() === initialTop, 'Chat moved or reloaded')
      checkColumns(document.querySelector('#gallery'))
      for (const sample of document.querySelectorAll('#gallery .sample')) checkWidth(sample)
      const background = () => getComputedStyle(document.documentElement).getPropertyValue('--mono-bg')
      const before = background()
      document.querySelector('[data-theme-toggle]').click()
      expect(before && before !== background(), 'Theme switch did not change --mono-bg')

      const routes = [...document.querySelectorAll('#gallery a[href^="#component/"]')].map(a => a.hash)
      expect(routes.length === catalog.components && new Set(routes).size === routes.length, 'Missing or duplicate components')
      expect(routes.includes('#component/grid'), 'Missing Grid demo')
      const styles = [...sheet.cssRules].map(rule => rule.cssText).join('\n')
      const classes = new Set(styles.match(/\.mono-[\w-]+/g))
      const snippets = new Set()
      function checkSnippet() {
        checkWidth(document.querySelector('#preview'))
        if (location.hash === '#component/composer') checkComposerIcon(document.querySelector('#preview .mono-send'))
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
        if (route === '#component/split') {
          const split = document.querySelector('#preview .mono-split')
          checkColumns(split)
          split.style.width = '16rem'
          checkColumns(split, true)
          split.style.removeProperty('width')
        }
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
          checkPage()
          checkSnippet()
        }
      }

      expect(snippets.size === catalog.examples, `Expected ${catalog.examples} examples, saw ${snippets.size}`)
      await visit('#customize')
      const choices = document.querySelectorAll('.options input')
      const command = document.querySelector('#build-command')
      expect(choices.length === routes.length, 'Build CSS should list every component')
      document.querySelector('.options [value="button"]').click()
      expect(command.textContent === 'node scripts/export.mjs button > mono.custom.css', 'Wrong export command')
      expect(location.hash === '#customize?parts=button', 'Cannot share the CSS selection')
      document.querySelector('.chosen-only').click()
      expect(document.querySelectorAll('.options label:not([hidden])').length === 1, 'Filter lost the selection')
      document.querySelector('.clear').click()
      expect(document.querySelector('.build').disabled, 'Do not allow empty CSS downloads')
      await visit('#customize?parts=input,button')
      expect(document.querySelectorAll('.options input:checked').length === 2, 'Missing shared selection')
      const guide = await visit('#guide')
      const tokens = await visit('#tokens')
      const radius = document.querySelector('.token-controls [name=radius]')
      radius.value = '24'
      radius.dispatchEvent(new Event('input'))
      expect(getComputedStyle(document.querySelector('.token-preview button')).borderRadius === '24px',
        'Token preview did not update')
      const gallery = await visit('#components')
      expect(guide && tokens && new Set([guide, tokens, gallery]).size === 3, 'Guide or tokens page missing')
      expect(document.querySelector('#gallery'), 'Cannot return to the gallery')
      const input = document.querySelector('.gallery-search input')
      function searchFor(query, id) {
        input.value = query
        input.dispatchEvent(new Event('input'))
        const first = document.querySelector('#gallery .tile > a')
        expect(first?.hash === '#component/' + id, `Expected ${id} first for ${query}`)
        return first
      }
      searchFor('.mono-error', 'input')
      searchFor('.mono-toast--floating', 'toast')
      const first = searchFor('．ｍｏｎｏ－ｂｕｔｔｏｎ', 'button')
      first.click()
      expect(document.querySelector('.docs h1')?.textContent === 'Button', 'Wrong detail page')
      // The frames share a session history. Use the Components route to return independently.
      await visit('#components')
      expect(input.value === '．ｍｏｎｏ－ｂｕｔｔｏｎ' && document.querySelector('#gallery .tile > a')?.hash === first.hash,
        'Lost search results on returning from component details')
      result.textContent ||= `PASS: ${routes.length} components, ${snippets.size} examples, CSS builder, guide, tokens and theme`
    } catch (error) {
      if (!result.textContent) fail(error.stack)
    }
  })
}

const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' }
const examples = {
  'chat.html': '.mono-composer textarea',
  'discover.html': '#like',
  'library.html': '#items button.mono-media-card',
  'dashboard.html': '#rows input',
  'setup.html': '#setup #name',
  'calendar.html': '.mono-calendar button[aria-pressed="true"]',
  'inbox.html': '.mono-notification',
  'settings.html': '[role="switch"]',
  'board.html': '.mono-task',
  'files.html': '.mono-dropzone:has(input[type=file])',
}
// Chrome can clamp the window to 500px. Frames give each run an exact CSS viewport.
const cases = ['', ...Object.keys(examples)].flatMap(page =>
  [320, 768, 1280].map(width => ({ page, width })))
const catalog = { components: parts.length, examples: parts.reduce((n, part) => n + Object.keys(part.examples).length, 0) }
assert(catalog.components >= 88 && catalog.examples >= 135, 'Catalog coverage decreased')
const server = createServer(async (req, res) => {
  if (req.url === '/') {
    const frames = cases.map(({ page, width }) =>
      `<output></output><iframe src="/design-system/${page}?smoke" width="${width}" height="900"></iframe>`)
    return res.writeHead(200, { 'Content-Type': 'text/html' }).end('<!doctype html>' + frames.join(''))
  }
  const file = req.url.match(/^\/design-system\/([\w.-]*)(?:\?.*)?$/)?.[1] ?? null
  if (file === null || (file && !mime[extname(file)])) return res.writeHead(404).end()
  try {
    const path = file || 'index.html'
    let body = readFileSync(new URL(path, site), 'utf8')
    // Only instrument direct test frames, not examples embedded inside the catalog.
    if (examples[path]) body = await standaloneHTML(css, body)
    if (req.url.endsWith('?smoke')) {
      const control = JSON.stringify(examples[path] ?? null)
      body = body.replace(/<head\b[^>]*>/i, tag => `${tag}<script>(${smoke})(${control}, ${JSON.stringify(catalog)})</script>`)
    }
    res.writeHead(200, { 'Content-Type': `${mime[extname(path)]}; charset=utf-8` }).end(body)
  } catch {
    res.writeHead(404).end()
  }
})

async function chromeResults(url) {
  const chrome = process.env.CHROME || (process.platform === 'darwin'
    ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : 'google-chrome')
  const profile = mkdtempSync(join(tmpdir(), 'mono-check-'))
  try {
    const { stdout } = await promisify(execFile)(chrome, [
      '--headless', '--dump-dom', '--virtual-time-budget=5000', '--no-first-run',
      `--user-data-dir=${profile}`, url
    ], { timeout: 30000 })
    return [...stdout.matchAll(/<output>(.*?)<\/output>/gs)].map(match => match[1])
  } finally {
    rmSync(profile, { recursive: true, force: true, maxRetries: 3 })
  }
}

try {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const url = `http://127.0.0.1:${server.address().port}/`
  const browser = process.argv[2] || 'chrome'
  const run = browser === 'chrome' ? chromeResults : (await import('./browser/run.mjs')).run
  const results = await run(url, browser)
  assert.equal(results.length, cases.length, 'Missing test frames')
  cases.forEach(({ page, width }, i) => {
    const label = `${page || 'index.html'} ${width}px`
    const result = results[i] || `FAIL: ${browser} did not finish the smoke test`
    if (!result.startsWith('PASS:')) process.exitCode = 1
    console.log(`${label}: ${result}`)
  })
} finally {
  server.close()
}
