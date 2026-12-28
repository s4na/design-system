import assert from 'node:assert/strict'
import { test } from 'node:test'
import { arrowPath } from './arrow.mjs'

const svg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 11 12 3m0 0 7.5 8M12 3v18"/>
</svg>
`

test('rebuild only absolute coordinates for the send arrow', () => {
  assert.equal(arrowPath(svg), 'M4.5 11L12 3 19.5 11M12 3V21')
  const changed = svg.replace('4.5 11', '5 10').replace('7.5 8', '7 7')
  assert.equal(arrowPath(changed), 'M5 10L12 3 19 10M12 3V21')
})

test('reject all extra markup, character data, attributes and references', () => {
  for (const extra of [
    'text', '<text>X</text>', '<title>X</title>', '<desc>X</desc>', '<metadata/>',
    '<!-- comment -->', '<![CDATA[X]]>', '<script/>', '<style/>', '<foreignObject/>',
    '<use href="#id"/>', '<image href="data:,"/>', '<animate/>', '<path d="M1 2"/>',
  ]) {
    assert.throws(() => arrowPath(svg.replace('</svg>', extra + '</svg>')))
  }
  for (const attr of ['onload="x"', 'style="fill:red"', 'href="#id"', 'id="x"', 'd="M1 2"']) {
    assert.throws(() => arrowPath(svg.replace('<svg ', `<svg ${attr} `)))
    assert.throws(() => arrowPath(svg.replace('<path ', `<path ${attr} `)))
    assert.throws(() => arrowPath(svg.replace('"/>', `" ${attr}/>`)))
  }
  assert.throws(() => arrowPath('<!DOCTYPE svg>' + svg))
  assert.throws(() => arrowPath(svg + '<svg/>'))
  assert.throws(() => arrowPath(svg.replace('currentColor', 'url(https://example.invalid/)')))
})

test('reject malformed, oversized, off-center and out-of-bounds geometry', () => {
  for (const value of ['&#52;.5', '4.5Z', '4.5e0', '4.5\0', '4.5000', 'NaN', '-2', '20', '5', '1'.repeat(513)]) {
    assert.throws(() => arrowPath(svg.replace('4.5', value)))
  }
  assert.throws(() => arrowPath(svg.replace('v18', 'v19')))
  assert.throws(() => arrowPath(svg.replace('v18', 'v18M12 3')))
})
