import assert from 'node:assert/strict'

// Accept only the reviewed Heroicons 24/outline/arrow-up.svg format. Never
// parse arbitrary XML, render the input or copy its attributes into the site.
const start = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="`
const end = '"/>\n</svg>\n'
const number = String.raw`(\d{1,2}(?:\.\d{1,3})?)`
const path = new RegExp(`^M${number} ${number} 12 ${number}m0 0 ${number} ${number}M12 ${number}v${number}$`)

export function arrowPath(svg) {
  assert(svg.length <= 512 && svg.startsWith(start) && svg.endsWith(end), 'Unexpected SVG structure')
  const match = path.exec(svg.slice(start.length, -end.length))
  assert(match, 'Unexpected arrow path')
  const [left, shoulder, tip, dx, dy, top, height] = match.slice(1).map(Number)
  assert(left >= 2 && left <= 6 && tip >= 2 && tip <= 6 && shoulder > tip && shoulder <= 14,
    'Arrow outside the expected bounds')
  assert(left + dx === 12 && tip + dy === shoulder && top === tip && top * 2 + height === 24,
    'Expected a centered, symmetric up arrow')
  return `M${left} ${shoulder}L12 ${tip} ${24 - left} ${shoulder}M12 ${top}V${24 - top}`
}
