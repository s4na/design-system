import { parts, groups } from './catalog.js'
import { componentCSS, subset } from './subset.js'
import { icon } from './icons.js'
import { codeBlock, download } from './docs.js'

async function source(path) {
  const response = await fetch(path)
  if (!response.ok) throw new Error(path)
  return response.text()
}

function save(data, type, filename) {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([data], { type }))
  link.download = filename
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

export async function savePart(part) {
  const css = componentCSS(await source('./mono.css'), [part])
  save(css, 'text/css', `mono-${part.id}.css`)
}

export async function standaloneHTML(path) {
  const [css, html] = await Promise.all([source('./mono.css'), source(path)])
  const link = '<link rel="stylesheet" href="./mono.css">'
  if (!html.includes(link)) throw new Error('Missing local stylesheet')
  return html.replace(link, () => `<style>\n${subset(css, html)}</style>`)
}

export async function savePattern(path) {
  save(await standaloneHTML(path), 'text/html', path.split('/').pop())
}

// Keep the selection during navigation, without storing any user data on disk.
const selected = new Set()

export async function customize(main) {
  main.innerHTML = `<article class="docs customize" tabindex="-1">
    <h1>Build CSS</h1>
    <p class="lead">選んだ部品の使用例に必要なスタイルと変数を CSS にまとめます。サイト用の CSS や JavaScript は含みません。</p>
    <div class="build-bar">
      <div class="build-filters">
        <input type="search" class="mono-input" aria-label="部品を絞り込む" placeholder="部品を検索…">
        <button type="button" class="chosen-only" aria-pressed="false">選択中のみ</button>
      </div>
      <div role="status" class="build-size">読み込み中…</div>
      <button type="button" class="clear">選択解除</button>
      <button type="button" class="mono-button build" disabled>${icon('download', 16)} CSS を保存</button>
    </div>
    <div class="build-list">
    ${groups.slice(1).map(group => `<fieldset>
      <legend>${group}</legend>
      <div class="options">
      ${parts.filter(p => p.group === group).map(p => `<label>
        <input class="mono-check" type="checkbox" value="${p.id}" ${selected.has(p.id) ? 'checked' : ''}>
        <span>${p.name}<small>${p.label}</small></span>
      </label>`).join('')}
      </div>
    </fieldset>`).join('')}
    <p class="no-results" hidden>該当する部品がありません。</p>
    </div>
    <h2>プロジェクトに追加する</h2>
    <p>保存した mono.custom.css を HTML と同じ場所に置き、head から読み込みます。すでに mono.css や単品の CSS を読み込んでいる場合は、使う部品をまとめて選び、読み込みを次の 1 行に置き換えます。</p>
    ${codeBlock('<link rel="stylesheet" href="./mono.custom.css">')}
    <p>リポジトリで同じ構成を作るには、Node.js 22.12 以降で次のコマンドを実行します。選択に合わせてコマンドも変わります。</p>
    ${codeBlock('node scripts/export.mjs --list', 'Shell', 'build-command')}
    <p>全体版には ${parts.length} 種類の部品を収録しています。</p>
    ${download}
  </article>`
  const view = main.querySelector('.customize')
  const build = view.querySelector('.build')
  const size = view.querySelector('.build-size')
  const clear = view.querySelector('.clear')
  const choices = [...view.querySelectorAll('input[type=checkbox]')]
  const query = view.querySelector('[type=search]')
  const chosenOnly = view.querySelector('.chosen-only')
  const indexes = new Map(parts.map(p => [p.id, [p.name, p.id, p.label, p.group].join(' ').toLowerCase()]))
  function filter() {
    const term = query.value.trim().toLowerCase()
    const onlySelected = chosenOnly.getAttribute('aria-pressed') === 'true'
    for (const box of choices) {
      box.parentElement.hidden = (onlySelected && !box.checked) || !indexes.get(box.value).includes(term)
    }
    for (const field of view.querySelectorAll('fieldset')) field.hidden = !field.querySelector('label:not([hidden])')
    view.querySelector('.no-results').hidden = !!view.querySelector('fieldset:not([hidden])')
  }
  function showMatches() {
    filter()
    const bar = query.closest('.build-bar')
    const list = view.querySelector('.build-list')
    const delta = list.getBoundingClientRect().top - bar.getBoundingClientRect().bottom
    if (delta < 0) window.scrollBy(0, delta)
  }
  query.oninput = showMatches
  chosenOnly.onclick = () => {
    chosenOnly.setAttribute('aria-pressed', chosenOnly.getAttribute('aria-pressed') !== 'true')
    showMatches()
  }
  let full, output

  function update() {
    const chosen = parts.filter(p => selected.has(p.id))
    const ids = chosen.map(p => p.id).join(' ')
    view.querySelector('#build-command').textContent = 'node scripts/export.mjs ' + (ids ? ids + ' > mono.custom.css' : '--list')
    clear.disabled = !ids
    if (!full) return
    output = ids ? componentCSS(full, chosen) : ''
    const kb = data => (new Blob([data]).size / 1024).toFixed(1)
    size.textContent = `${chosen.length} 件選択　${kb(output)} KiB（全体 ${kb(full)} KiB）`
    build.disabled = !output
  }

  for (const box of choices) box.onchange = () => {
    if (box.checked) selected.add(box.value)
    else selected.delete(box.value)
    update()
    filter()
    if (box.parentElement.hidden) chosenOnly.focus()
  }
  clear.onclick = () => {
    selected.clear()
    choices.forEach(el => el.checked = false)
    chosenOnly.setAttribute('aria-pressed', 'false')
    update()
    showMatches()
  }
  build.onclick = () => save(output, 'text/css', 'mono.custom.css')
  try {
    full = await source('./mono.css')
    update()
  } catch {
    size.textContent = 'CSS を取得できませんでした。ページを再読み込みしてください。'
  }
}
