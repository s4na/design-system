import { initSwipeDeck } from './swipe.js'
import { showOverlay } from './overlay.js'
import { initTagField, tagFieldExample } from './tagfield.js'
import { groups, parts } from './catalog.js'
import { icon } from './icons.js'
import { codeBlock, guide, showTokens, widthOption } from './docs.js'
import { customize, savePart, selectionLink } from './downloads.js'
import { patterns, patternSection, selectPattern, syncTheme } from './patterns.js'

const app = document.querySelector('main')
// Keep live examples mounted while reading component details or the guide.
const overview = document.createElement('div')
const reference = document.createElement('div')
app.append(overview, reference)
let main
const menu = document.querySelector('.menu')
const dialog = document.querySelector('.search-dialog')
const query = dialog.querySelector('input')
const results = dialog.querySelector('.results')
const theme = document.querySelector('[data-theme-toggle]')
const notice = document.querySelector('.notice')
let group = groups[0]
let layout = 'grid'
let timer

function switchPattern(hash) {
  // Switching examples is a tab change, not a jump back to the heading.
  if (location.hash !== hash) {
    // The landing page URL can refer to any previously mounted example.
    const example = overview.querySelector('.example-links [aria-current]').hash
    history.replaceState({ ...history.state, example }, '')
    history.pushState(null, '', hash)
  }
  route(true)
}

function home() {
  main.innerHTML = `<section class="hero">
    <div>
      <h1>Mono Design System</h1>
      <p>白と黒を基調にした、依存ゼロのデザインシステム。<br>必要な部品だけを、1 つの CSS で使えます。</p>
      <div class="hero-actions">
        <a class="mono-button" href="#customize">CSS を選ぶ ${icon('right', 17)}</a>
        <a class="mono-button mono-button--outline" href="#guide">使い方を見る</a>
      </div>
    </div>
    <img src="./layers.svg" alt="" width="480" height="328">
  </section>
  ${patternSection()}
  <section id="components" tabindex="-1">
    <div class="controls">
      <h2>Components <span aria-live="polite"></span></h2>
      <label class="gallery-search">
        ${icon('search', 17)}
        <input aria-label="部品を検索" type="search" placeholder="名前・用途・クラスで検索">
      </label>
      <div class="filters" role="group" aria-label="カテゴリー">
        ${groups.map(label => `<button data-group="${label}">${label}</button>`).join('')}
      </div>
      <select class="category" aria-label="カテゴリー">
        ${groups.map(label => `<option value="${label}">${label === groups[0] ? 'すべてのカテゴリー' : label}</option>`).join('')}
      </select>
      <div class="views" role="group" aria-label="表示形式">
        <button class="tool" aria-label="グリッド表示" data-view="grid">${icon('grid', 17)}</button>
        <button class="tool" aria-label="リスト表示" data-view="list">${icon('list', 17)}</button>
      </div>
    </div>
    <div id="gallery"></div>
  </section>`
  const selector = main.querySelector('.pattern-select')
  selector.onchange = () => switchPattern('#patterns/' + selector.value)
  main.querySelector('.gallery-search input').oninput = showGallery
  main.querySelector('.category').onchange = e => {
    group = e.target.value
    showGallery()
  }
  showGallery()
}

function showGallery() {
  const gallery = main.querySelector('#gallery')
  const category = group === groups[0] ? components : components.filter(p => p.group === group)
  const visible = matches(category, main.querySelector('.gallery-search input').value)
  main.querySelector('.controls h2 span').textContent = visible.length
  main.querySelector('.category').value = group
  main.querySelectorAll('[data-group]').forEach(b => b.setAttribute('aria-pressed', b.dataset.group === group))
  main.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === layout))
  gallery.className = layout
  gallery.innerHTML = visible.map(p => `<article class="tile">
    <div class="sample sample-${p.id}" inert>${p.thumbnail}</div>
    <a href="${p.url}"><strong>${p.name}</strong><span>${p.label}</span>${icon('diagonal', 16)}</a>
  </article>`).join('') || '<div class="mono-empty"><strong>一致する部品がありません</strong><button class="mono-button mono-button--outline" type="button">条件を解除</button></div>'
  const clear = gallery.querySelector(':scope > .mono-empty button')
  if (clear) clear.onclick = () => {
    group = groups[0]
    const input = main.querySelector('.gallery-search input')
    input.value = ''
    input.focus()
    showGallery()
  }
}

function detail(part) {
  const pattern = patterns.find(p => p.parts.includes(part.id))
  const variants = Object.keys(part.examples)
  main.innerHTML = `<article class="docs" tabindex="-1" data-part="${part.id}">
    <a href="#components" class="return">${icon('left', 16)} Components</a>
    <h1>${part.name}</h1>
    <p class="lead">${part.guidance}</p>
    <div class="part-actions">
      <button class="mono-button save-part" type="button">${icon('download', 16)} この部品の CSS</button>
      <a href="${selectionLink(part.id)}">この部品を含めて選ぶ</a>
      ${pattern ? `<a href="#patterns/${pattern.id}">${pattern.name} で試す ${icon('right', 15)}</a>` : ''}
    </div>
    ${variants.length > 1 ? `<div class="filters" role="group" aria-label="バリエーション">
      ${variants.map(v => `<button data-variant="${v}">${v}</button>`).join('')}
    </div>` : ''}
    ${['grid', 'stack', 'table', 'description', 'shell', 'board', 'container', 'split', 'media-grid', 'inspector', 'tag-field'].includes(part.id) ? widthOption : ''}
    <div class="demo" id="preview"></div>
    ${codeBlock('', 'HTML', 'source')}
    <p class="tip">保存した mono-${part.id}.css を <a href="#guide">導入ガイド</a>の手順で読み込み、HTML を貼り付けてください。全体版や選択版にこの部品が含まれる場合は、HTML だけで使えます。</p>
    <details class="guide-full">
      <summary>この部品の CSS を URL から読み込む</summary>
      ${codeBlock(`<link rel="stylesheet" href="https://s4na.github.io/design-system/css/${part.id}.css">`)}
      <p>この URL は最新版を指します。バージョンを固定するには、CSS を保存して自分のサイトから配信します。</p>
    </details>
  </article>`
  main.querySelector('.save-part').onclick = () => savePart(part).catch(() => notify('CSS を保存できませんでした'))
  function preview(key) {
    main.querySelector('#preview').innerHTML = part.examples[key]
    if (part.id === 'tag-field') initTagField(main.querySelector('#preview .mono-tag-field'), tagFieldExample)
    for (const facet of main.querySelectorAll('#preview .mono-facets button, #preview .mono-reaction')) {
      facet.onclick = () => facet.setAttribute('aria-pressed', facet.getAttribute('aria-pressed') !== 'true')
    }
    const stories = main.querySelector('#preview .mono-stories')
    if (stories) for (const button of stories.children) {
      button.onclick = () => {
        stories.querySelector('[aria-current]').removeAttribute('aria-current')
        button.setAttribute('aria-current', 'true')
      }
    }
    const deck = main.querySelector('#preview .mono-swipe-deck')
    if (deck) {
      function choose(direction) {
        const card = deck.firstElementChild
        notify(card.textContent.trim() + (direction === 'right' ? ' にいいねしました' : ' をスキップしました'))
        deck.append(card)
        card.inert = true
        card.removeAttribute('aria-current')
        deck.firstElementChild.inert = false
        deck.firstElementChild.setAttribute('aria-current', 'true')
      }
      initSwipeDeck(deck, choose)
      const [skip, like] = main.querySelectorAll('#preview button')
      skip.onclick = () => choose('left')
      like.onclick = () => choose('right')
    }
    main.querySelector('#source').textContent = part.examples[key]
    main.querySelectorAll('[data-variant]').forEach(b => b.setAttribute('aria-pressed', b.dataset.variant === key))
  }
  main.querySelectorAll('[data-variant]').forEach(b => b.onclick = () => preview(b.dataset.variant))
  preview(variants[0])

  // Keep pagination in the example instead of navigating away from the docs.
  main.querySelectorAll('.mono-pagination a').forEach(link => {
    link.onclick = e => {
      e.preventDefault()
      main.querySelector('.mono-pagination [aria-current]').removeAttribute('aria-current')
      link.setAttribute('aria-current', 'page')
      main.querySelector('#source').textContent = main.querySelector('#preview').innerHTML
    }
  })
}

function route(keepPosition = false) {
  const preview = overview.querySelector('.preview-dialog[open]')
  if (preview) preview.close()
  notice.textContent = ''
  const hash = location.hash.split('?')[0]
  const part = parts.find(p => hash === `#component/${p.id}`)
  const pattern = patterns.find(p => hash === '#patterns/' + p.id || (p === patterns[0] && hash === '#patterns'))
  const titles = { '#tokens': 'Tokens', '#guide': 'Guide', '#customize': 'Build CSS', '#components': 'Components' }
  const title = part?.name || pattern?.name || titles[hash]
  document.title = title ? `${title} · Mono Design System` : 'Mono Design System'

  const showDocs = !!part || ['#tokens', '#guide', '#customize'].includes(hash)
  // Hidden radio inputs and datalists still participate in document-wide groups.
  // Recreate only the inert thumbnails, never the running example frames.
  if (showDocs) overview.querySelector('#gallery')?.replaceChildren()
  overview.hidden = showDocs
  reference.hidden = !showDocs
  main = showDocs ? reference : overview
  const tile = history.state?.tile
  const returning = tile && tile.hash === '#component/' + reference.firstElementChild?.dataset.part
  if (!showDocs) reference.replaceChildren()
  if (part) detail(part)
  else if (hash === '#tokens') showTokens(main)
  else if (hash === '#guide') main.innerHTML = guide()
  else if (hash === '#customize') customize(main)
  else {
    const mounted = main.querySelector('#patterns')
    if (!mounted) home()
    else if (!main.querySelector('#gallery').childElementCount) showGallery()
    const previous = patterns.find(p => history.state?.example === '#patterns/' + p.id)
    if (!mounted || pattern || previous) selectPattern(pattern || previous || patterns[0], parts, notify)
  }

  const active = part ? '#components' : pattern ? '#patterns/chat' : hash
  for (const link of document.querySelectorAll('.nav a')) {
    if (link.hash === active) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
  }
  if (keepPosition) return
  if (returning && !showDocs) {
    const link = [...main.querySelectorAll('.tile > a')].find(a => a.hash === tile.hash)
    if (link) {
      // Wait for the browser's #components jump before restoring the rebuilt link.
      requestAnimationFrame(() => {
        if (!link.isConnected) return
        link.focus({ preventScroll: true })
        const header = document.querySelector('.masthead').getBoundingClientRect().bottom
        const visible = tile.top >= header && tile.top + link.offsetHeight <= innerHeight
        const top = visible ? tile.top : (innerHeight + header - link.offsetHeight) / 2
        window.scrollBy(0, link.getBoundingClientRect().top - top)
      })
      return
    }
  }
  const section = pattern ? '#patterns' : hash === '#components' ? hash : null
  const target = main.querySelector(section || '.docs')
  target?.focus({ preventScroll: true })
  if (section) target.scrollIntoView()
  else window.scrollTo(0, 0)
}

function setTheme(mode) {
  const dark = mode === 'dark'
  document.documentElement.dataset.monoTheme = dark ? 'dark' : 'light'
  overview.querySelectorAll('#patterns iframe').forEach(syncTheme)
  theme.innerHTML = icon(dark ? 'sun' : 'moon', 20)
  theme.title = dark ? 'ライトテーマ' : 'ダークテーマ'
  theme.setAttribute('aria-label', theme.title + 'に切り替える')
}

function notify(message) {
  notice.textContent = message
  clearTimeout(timer)
  timer = setTimeout(() => notice.textContent = '', 2500)
}

async function copy(button) {
  const code = button.closest('.code-block')?.querySelector('code')
  const value = code?.textContent || button.dataset.copy
  try {
    await navigator.clipboard.writeText(value)
    notify('コピーしました')
  } catch {
    if (code) {
      window.getSelection().selectAllChildren(code)
      notify('選択されたコードを手動でコピーしてください')
    } else {
      window.prompt('この値をコピーしてください', value)
    }
  }
}

// Index the example classes once for both the gallery and site search.
const components = parts.map(p => {
  const source = [p.guidance, ...Object.values(p.examples)].join(' ')
  const classes = new Set(source.match(/mono-[\w-]+/g))
  return { ...p, url: '#component/' + p.id, classes, tags: [p.group, p.id, ...classes].join(' ') }
})
const pages = [
  ...patterns.map(p => ({ name: p.name, label: p.label, url: '#patterns/' + p.id, tags: 'patterns 画面例 ' + p.info })),
  { name: 'Build CSS', label: '必要な部品だけ保存', url: '#customize', tags: '選択 部分 軽量 ダウンロード カスタム' },
  ...components,
  { name: 'Tokens', label: 'デザイントークン', url: '#tokens', tags: 'カラー 色 余白 サイズ color spacing radius' },
  { name: 'Guide', label: '導入ガイド', url: '#guide', tags: '使い方 インストール css ダウンロード' },
]

function matches(items, value) {
  const term = value.normalize('NFKC').trim().toLowerCase().replace(/^\.(?=mono-)/, '')
  if (!term) return items
  // Enter opens the first result. Prefer the component itself over examples that use it.
  const exact = [], byClass = [], names = [], related = []
  for (const p of items) {
    const name = p.name.toLowerCase()
    const label = p.label.toLowerCase()
    const classMatch = p.classes?.has(term)
    const ownClass = classMatch && (term === 'mono-' + p.id || term.startsWith('mono-' + p.id + '--'))
    if (term === name || term === label || term === p.id || ownClass) exact.push(p)
    else if (classMatch) byClass.push(p)
    else if (name.includes(term) || label.includes(term)) names.push(p)
    else if (p.tags.toLowerCase().includes(term)) related.push(p)
  }
  return exact.concat(byClass, names, related)
}

function search() {
  results.innerHTML = matches(pages, query.value)
    .map(p => `<a href="${p.url}">${p.name} <span>${p.label}</span>${icon('right', 16)}</a>`)
    .join('') || '<p role="status">一致する項目がありません。</p>'
  results.scrollTop = 0
}

function openSearch() {
  query.value = ''
  search()
  showOverlay(dialog)
  query.focus()
}

function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open)
  menu.innerHTML = icon(open ? 'close' : 'menu')
  document.querySelector('.nav').classList.toggle('open', open)
  if (open) document.querySelector('.nav a').focus()
}

matchMedia('(max-width: 760px)').addEventListener('change', () => toggleMenu(false))

document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon))
if (!/Mac|iPhone|iPad/.test(navigator.platform)) document.querySelector('.search-trigger kbd').textContent = 'Ctrl K'
try { setTheme(localStorage.getItem('mono-theme')) } catch { setTheme('light') }
theme.onclick = () => {
  setTheme(document.documentElement.dataset.monoTheme === 'dark' ? 'light' : 'dark')
  try { localStorage.setItem('mono-theme', document.documentElement.dataset.monoTheme) } catch { /* storage disabled */ }
  if (location.hash === '#tokens') showTokens(main)
}

document.querySelector('.search-trigger').onclick = openSearch
dialog.querySelector('button').onclick = () => dialog.close()
dialog.onclick = e => {
  if (e.target === dialog) dialog.close()
  else if (e.target.closest('a')) dialog.close('navigate')
}
query.oninput = search
dialog.onkeydown = e => {
  if (e.isComposing || e.keyCode === 229) return
  const links = [...results.querySelectorAll('a')]
  const index = links.indexOf(document.activeElement)
  if (e.key === 'Enter' && e.target === query) {
    // Closing the dialog restores focus to its trigger before Enter's default action.
    e.preventDefault()
    links[0]?.click()
  }
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    const next = e.key === 'ArrowDown' ? index + 1 : index - 1
    const target = links[next] || query
    target.focus()
  }
}
document.addEventListener('keydown', e => {
  if (e.isComposing || e.keyCode === 229) return
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    if (!dialog.open) openSearch()
  }
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false)
    menu.focus()
  }
})

document.addEventListener('focusin', e => {
  if (menu.getAttribute('aria-expanded') === 'true' && !e.target.closest('.masthead')) toggleMenu(false)
})

document.addEventListener('click', e => {
  const button = e.target.closest('button')
  const link = e.target.closest('a')
  if (button === menu) toggleMenu(menu.getAttribute('aria-expanded') !== 'true')
  else if (menu.getAttribute('aria-expanded') === 'true') toggleMenu(false)
  if (link?.hash && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
    if (link.matches('.tile > a')) {
      e.preventDefault()
      const tile = { hash: link.hash, top: link.getBoundingClientRect().top }
      history.replaceState({ ...history.state, tile }, '')
      history.pushState({ fromGallery: true }, '', link.hash)
      route()
    } else if (link.matches('.return') && history.state?.fromGallery) {
      e.preventDefault()
      history.back()
    } else if (link.closest('.example-links')) {
      e.preventDefault()
      switchPattern(link.hash)
    } else if (link.hash === location.hash) {
      e.preventDefault()
      route()
    }
  }
  if (!button) return
  if (button.hasAttribute('data-copy')) copy(button)
  if (button.dataset.group) { group = button.dataset.group; showGallery() }
  if (button.dataset.view) { layout = button.dataset.view; showGallery() }
})

app.addEventListener('submit', e => {
  if (e.target.method === 'dialog') return
  e.preventDefault()
  notify('フォームの入力例です。送信は行いません。')
})

// Capture the row before a phone rotates. A change of column count can
// otherwise move the reader dozens of cards away from the one in view.
let readingAnchor
window.addEventListener('orientationchange', () => {
  if (overview.hidden || !scrollY || document.querySelector(':modal')) return
  const edge = () => Math.max(0, document.querySelector('.masthead').getBoundingClientRect().bottom)
  const top = edge()
  const sections = overview.querySelectorAll('.examples-heading, .screens, .example-info, .controls, .tile')
  const first = [...sections].find(el => el.getBoundingClientRect().bottom > top)
  if (!first || first.getBoundingClientRect().top > top + 32) return
  // Keep the original column when rotating back without leaving the row.
  if (!readingAnchor?.isConnected || readingAnchor.offsetTop !== first.offsetTop) readingAnchor = first
  const anchor = readingAnchor
  const before = anchor.getBoundingClientRect()
  const fraction = (before.top - top) / before.height
  requestAnimationFrame(() => {
    if (!anchor.isConnected || overview.hidden) return
    const after = anchor.getBoundingClientRect()
    window.scrollBy(0, after.top - edge() - fraction * after.height)
  })
})

// Render before the browser restores the previous scroll position. A
// hashchange listener runs afterwards and would overwrite that restoration.
window.addEventListener('popstate', () => route())
route()
