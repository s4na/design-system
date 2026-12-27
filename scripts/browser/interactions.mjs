import assert from 'node:assert/strict'
import axe from 'axe-core'
import { parts } from '../../site/catalog.js'

// Scan each copyable snippet alone so duplicate IDs across examples cannot
// provide a missing label or description. Use the public CSS, not site.css.
export async function accessibility(page, url) {
  await page.setContent('<!doctype html><html lang="ja"><title>Mono</title><main></main></html>')
  await page.addStyleTag({ url: url + 'mono.css' })
  await page.addStyleTag({ content: 'body { background: var(--mono-bg); color: var(--mono-fg) }' })
  await page.addScriptTag({ content: axe.source })
  const failures = []
  for (const { id, examples } of parts) {
    for (const [variant, html] of Object.entries(examples)) {
      for (const theme of ['light', 'dark']) {
        const violations = await page.evaluate(async ({ html, theme }) => {
          document.documentElement.dataset.monoTheme = theme
          const main = document.querySelector('main')
          main.innerHTML = html
          const { violations } = await axe.run(main, {
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }
          })
          return violations.flatMap(rule => rule.nodes.map(node =>
            `${rule.id} ${node.target}: ${node.failureSummary}`))
        }, { html, theme })
        for (const error of violations) failures.push(`${id} / ${variant} / ${theme}: ${error}`)
      }
    }
  }
  assert.equal(failures.length, 0, failures.join('\n'))
  console.log('PASS: axe-core, all snippets in light and dark themes')
}

async function focused(locator) {
  assert(await locator.evaluate(el => el === document.activeElement), `Expected focus on ${locator}`)
}

export async function keyboard(page, url) {
  await page.goto(url)
  const trigger = page.getByRole('button', { name: '検索', exact: true })
  const dialog = page.getByRole('dialog', { name: 'サイト内検索' })
  const query = dialog.getByRole('searchbox', { name: '検索キーワード' })
  await trigger.focus()
  await page.keyboard.press('Enter')
  await focused(query)
  await page.keyboard.press('Tab')
  await focused(dialog.getByRole('button', { name: '閉じる' }))
  await page.keyboard.press('Escape')
  await dialog.waitFor({ state: 'hidden' })
  await focused(trigger)
  await page.keyboard.press('Control+k')
  await query.fill('Checkbox')
  await page.keyboard.press('ArrowDown')
  const result = dialog.getByRole('link', { name: /Checkbox/ })
  await focused(result)
  assert(await result.evaluate(el => el.matches(':focus-visible') && getComputedStyle(el).outlineStyle !== 'none'),
    'Search selection needs a visible keyboard focus indicator')
  await page.keyboard.press('Enter')
  await page.waitForURL(url + '#component/checkbox')
  const checkbox = page.locator('#preview').getByRole('checkbox', { name: 'Remember me' })
  await checkbox.focus()
  assert(await checkbox.isChecked())
  await page.keyboard.press('Space')
  assert(!await checkbox.isChecked(), 'Space did not toggle checkbox')
  console.log('PASS: keyboard search, focus return and checkbox')

  await page.goto(url + 'discover.html')
  const viewer = page.locator('#viewer')
  const active = viewer.locator('[aria-current="true"] h2')
  const first = await active.textContent()
  const { x, y, width, height } = await viewer.boundingBox()
  async function drag(dx, dy = 0) {
    await page.mouse.move(x + width / 2, y + height / 3)
    await page.mouse.down()
    await page.mouse.move(x + width / 2 + dx, y + height / 3 + dy, { steps: 6 })
    await page.mouse.up()
  }
  await drag(12)
  await drag(width / 3, height / 2)
  assert.equal(await active.textContent(), first, 'A short or vertical drag advanced the deck')
  await drag(width / 3)
  assert.notEqual(await active.textContent(), first)
  assert.equal(await page.locator('#likes span').textContent(), '1')
  await page.locator('#undo').click()
  await drag(-width / 3)
  assert.notEqual(await active.textContent(), first)
  assert.equal(await page.locator('#likes span').textContent(), '0')
  await page.keyboard.press('ArrowRight')
  assert.equal(await page.locator('#likes span').textContent(), '1')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.locator('[value=reel]').check()
  await viewer.focus()
  await page.keyboard.press('ArrowUp')
  assert.equal(await page.locator('#like').getAttribute('aria-pressed'), 'true')
  assert(await page.locator('video').evaluate(el => el.paused), 'Reduced motion still autoplayed the video')
  await page.keyboard.press('ArrowDown')
  assert.equal(await page.locator('#like').getAttribute('aria-pressed'), 'false')
  const thirdInView = () => {
    const el = document.querySelector('#viewer')
    return el.children[2].getAttribute('aria-current') === 'true' && Math.abs(el.scrollTop - 2 * el.clientHeight) <= 2
  }
  await page.waitForFunction(thirdInView)
  await page.setViewportSize({ width: 320, height: 568 })
  await page.waitForFunction(thirdInView)
  console.log('PASS: swipe direction, undo and keyboard navigation in Discover')
}

export async function touch(page, url) {
  await page.goto(url + '#patterns/chat')
  assert(await page.evaluate(() => matchMedia('(pointer: coarse)').matches), 'Expected a touch pointer')
  const open = page.getByRole('button', { name: '画面例を操作する' })
  const dialog = page.getByRole('dialog', { name: 'チャット・会話' })
  const closed = page.locator('.preview-dialog[inert]:not([open])')
  const close = dialog.getByRole('button', { name: '閉じる' })
  const draft = dialog.frameLocator('iframe').getByRole('textbox', { name: 'メモ', exact: true })
  await open.scrollIntoViewIfNeeded()
  const top = await page.evaluate(() => scrollY)
  await open.tap()
  await draft.tap()
  await draft.fill('下書き')
  await close.tap()
  await closed.waitFor({ state: 'attached' })
  assert(Math.abs(await page.evaluate(() => scrollY) - top) <= 1, 'Closing preview moved the page')
  await open.tap()
  assert.equal(await draft.inputValue(), '下書き')
  await page.setViewportSize({ width: 844, height: 390 })
  await close.tap()
  await closed.waitFor({ state: 'attached' })
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto(url + '#component/switch')
  const label = page.locator('#preview .mono-switch')
  const toggle = label.getByRole('switch', { name: '通知を受け取る' })
  assert((await label.boundingBox()).height >= 44, 'Touch label is shorter than 44px')
  assert(await toggle.isChecked())
  await label.tap()
  assert(!await toggle.isChecked(), 'Tapping the label did not toggle the switch')
  await page.getByRole('button', { name: '無効', exact: true }).tap()
  // Playwright normally waits for the associated input to become enabled.
  await label.tap({ force: true })
  const disabled = label.getByRole('switch', { name: '自動更新' })
  assert(await disabled.isDisabled() && !await disabled.isChecked(), 'Disabled switch changed')
  console.log('PASS: touch preview, draft, scroll position, landscape and switch')

  await page.goto(url + '#patterns/discover')
  await open.tap()
  const preview = page.locator('.preview-dialog[open]').frameLocator('iframe:not([hidden])')
  await preview.locator('[value=reel]').tap()
  const photo = preview.locator('article:first-child img')
  await photo.tap()
  await photo.tap()
  assert.equal(await preview.locator('#likes span').textContent(), '1')
  await preview.locator('#save').tap()
  await page.locator('.close-preview').tap()
  await closed.waitFor({ state: 'attached' })
  await open.tap()
  assert.equal(await preview.locator('#like').getAttribute('aria-pressed'), 'true')
  assert.equal(await preview.locator('#save').getAttribute('aria-pressed'), 'true')
  console.log('PASS: touch double tap and saved reactions after reopening Discover')
}
