import { parts, groups } from './catalog.js'
import { componentCSS, subset, inlineStyles, inlineMedia } from './subset.js'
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
  const html = await source(path)
  // Pages publishes the same self-contained HTML that the local preview builds.
  if (html.includes('<style data-mono-styles>')) return html
  return inlineMedia(inlineStyles(await source('./mono.css'), html), async asset => {
    const response = await fetch(asset)
    if (!response.ok) throw new Error(asset)
    const bytes = new Uint8Array(await response.arrayBuffer())
    let binary = ''
    for (const byte of bytes) binary += String.fromCharCode(byte)
    return btoa(binary)
  })
}

export async function savePattern(path) {
  save(await standaloneHTML(path), 'text/html', path.split('/').pop())
}

// Keep the selection during navigation, without storing any user data on disk.
const selected = new Set()

export function selectionLink(id) {
  const ids = new Set(selected)
  if (id) ids.add(id)
  return ids.size ? '#customize?parts=' + [...ids].join(',') : '#customize'
}

export async function customize(main) {
  const params = new URLSearchParams(location.hash.split('?')[1])
  const requested = params.get('parts')
  const unknown = []
  if (requested !== null) {
    selected.clear()
    for (const id of requested.split(',')) {
      if (parts.some(part => part.id === id)) selected.add(id)
      else unknown.push(id)
    }
  }
  main.innerHTML = `<article class="docs customize" tabindex="-1">
    <h1>Build CSS</h1>
    <p class="lead">選んだ部品の使用例に必要なスタイルと変数を CSS にまとめます。サイト用の CSS や JavaScript は含みません。</p>
    <details class="from-source">
      <summary>HTML から CSS を作る</summary>
      <p>HTML、JSX、TSX を貼り付けてください。ブラウザー内でクラス名を読み取ります。下のチェック項目とは別に書き出します。</p>
      <textarea class="mono-input" aria-label="CSS を抽出する HTML" spellcheck="false" placeholder='&lt;button class="mono-button"&gt;保存&lt;/button&gt;'></textarea>
      <div class="mono-row"><span role="status"></span><button type="button" class="mono-button from-save" disabled>抽出した CSS を保存</button></div>
      <p>コード内の mono- で始まる名前を検索するため、コメント中の部品も含む場合があります。変数で組み立てるクラスは完全な名前で記載してください。入力は保存・送信しません。</p>
    </details>
    ${unknown.length ? '<p role="alert">URL に不明な部品が含まれています。選択内容を確認してください。</p>' : ''}
    <div class="build-bar">
      <div class="build-filters">
        <input type="search" class="mono-input" aria-label="部品を絞り込む" placeholder="部品を検索…">
        <button type="button" class="chosen-only" aria-pressed="false">選択中のみ</button>
      </div>
      <div role="status" class="build-size">読み込み中…</div>
      <button type="button" class="share" data-copy disabled>URL をコピー</button>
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
  const share = view.querySelector('.share')
  const kb = data => (new Blob([data]).size / 1024).toFixed(1)
  const markup = view.querySelector('textarea')
  const extract = view.querySelector('.from-save')
  const result = view.querySelector('.from-source [role=status]')
  function scan() {
    extract.disabled = true
    result.textContent = ''
    if (!full || !markup.value.trim()) return
    try {
      const styles = subset(full, markup.value)
      result.textContent = kb(styles) + ' KiB'
      extract.onclick = () => save(styles, 'text/css', 'mono.custom.css')
      extract.disabled = false
    } catch {
      result.textContent = '使用する部品のクラス名が見つかりません。'
    }
  }
  markup.oninput = scan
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

  function update(writeHash = true) {
    const chosen = parts.filter(p => selected.has(p.id))
    const ids = chosen.map(p => p.id).join(' ')
    view.querySelector('#build-command').textContent = 'node scripts/export.mjs ' + (ids ? ids + ' > mono.custom.css' : '--list')
    clear.disabled = share.disabled = !ids
    share.dataset.copy = new URL(selectionLink(), location.href).href
    if (writeHash && view.isConnected && location.hash !== selectionLink()) {
      history.replaceState(null, '', selectionLink())
    }
    if (!full) return
    output = ids ? componentCSS(full, chosen) : ''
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
    update(requested === null)
    scan()
  } catch {
    size.textContent = 'CSS を取得できませんでした。ページを再読み込みしてください。'
  }
}
