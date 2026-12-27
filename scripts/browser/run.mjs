import { accessibility, keyboard, touch } from './interactions.mjs'
import { firefox, webkit } from 'playwright'
import { Builder } from 'selenium-webdriver'

// The same instrumented frames and pass/fail rules run in every browser.
function readResults() {
  const results = [...document.querySelectorAll('output')].map(el => el.textContent)
  return results.length && results.every(Boolean) ? results : null
}

async function safariResults(url) {
  const driver = await new Builder().forBrowser('safari').build()
  try {
    await driver.get(url)
    return await driver.wait(() => driver.executeScript(readResults), 60000, 'Safari smoke tests')
  } finally {
    await driver.quit()
  }
}

export async function run(url, name) {
  if (name === 'safari') return safariResults(url)
  const browser = await ({ firefox, webkit })[name].launch()
  try {
    const page = await browser.newPage()
    await page.goto(url)
    const results = await page.waitForFunction(readResults, null, { timeout: 60000 })
    const values = await results.jsonValue()
    await page.close()
    const site = url + 'design-system/'
    const desktop = await browser.newPage()
    await keyboard(desktop, site)
    await desktop.close()
    if (name === 'firefox') await accessibility(await browser.newPage(), site)
    if (name === 'webkit') {
      const mobile = await browser.newPage({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })
      await touch(mobile, site)
    }
    return values
  } finally {
    await browser.close()
  }
}
