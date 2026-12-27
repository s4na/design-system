import { showOverlay } from './overlay.js'
import { codeBlock } from './docs.js'
import { icon } from './icons.js'
import { savePattern, standaloneHTML } from './downloads.js'

export const patterns = [
  {
    id: 'chat', name: 'Chat', label: 'チャット・会話',
    info: 'メモや添付したテキストをリストに整理し、回答形式の変更や Markdown 保存ができます。履歴の検索、改名、削除と取り消しも試せます。処理はブラウザー内で完結し、AI や外部 API は使いません。',
    parts: ['message', 'thread', 'composer', 'suggestion', 'typing', 'attachment', 'code-block', 'nav', 'shell', 'toolbar', 'drawer'],
  },
  {
    id: 'discover', name: 'Discover', label: 'スワイプ・ショート動画',
    info: 'マッチングアプリのように、カードを右に送ると「いいね」、左でスキップできます。「ショート」では上下に写真や動画を送り、ダブルタップで「いいね」できます。あとで見たい作品は保存できます。',
    parts: ['swipe-deck', 'reel', 'reaction', 'stories', 'story-progress'],
  },
  {
    id: 'library', name: 'Library', label: '素材ライブラリ',
    info: '画像を追加して、タグや評価で絞り込めます。詳細ではメモやタグを編集でき、削除した画像は元に戻せます。ファイルは端末内で処理し、編集内容は再読み込みで消えます。',
    parts: ['media-grid', 'media-card', 'cover', 'facets', 'inspector', 'queue', 'rating', 'tag-field'],
  },
  {
    id: 'dashboard', name: 'Dashboard', label: '記事のアクセス分析',
    info: '集計期間を選び、棒グラフで週ごとの閲覧数を確認できます。記事の検索、並べ替え、複数ページの選択、CSV 保存を試せます。',
    parts: ['metric', 'trend', 'bars', 'sparkline', 'sort', 'bulk', 'table', 'pagination'],
  },
  {
    id: 'calendar', name: 'Calendar', label: 'カレンダー・予定管理',
    info: '日付を選んで予定を追加、変更、削除できます。矢印キーで日付を移動し、Page Up と Page Down で月を切り替えられます。',
    parts: ['calendar', 'date-tile', 'event', 'time-range'],
  },
  {
    id: 'setup', name: 'Form', label: '複数ステップのフォーム',
    info: 'プロジェクトの設定を入力し、確認画面から JSON ファイルに保存できます。入力エラーの一覧、条件に応じた追加項目、タグや入力内容の修正を試せます。',
    parts: ['steps', 'option-card', 'input-group', 'count', 'tags', 'error-list', 'description'],
  },
  {
    id: 'inbox', name: 'Inbox', label: '通知一覧・受信トレイ',
    info: '通知を開き、既読と未読を切り替えます。スマートフォンでは一覧と詳細を切り替え、広い画面では左右に並べます。',
    parts: ['notification', 'segmented', 'empty', 'avatar'],
  },
  {
    id: 'board', name: 'Board', label: 'カンバン・タスク管理',
    info: 'ボードと一覧を切り替えても、絞り込みはそのままです。検索結果の完了件数と締切を確認し、タスクを開いて担当者や進捗を変更できます。',
    parts: ['board', 'view-tabs', 'completion', 'status', 'deadline', 'metadata', 'select', 'input'],
  },
  {
    id: 'files', name: 'Files', label: 'ファイル管理',
    info: '端末のファイルやサンプルを一覧で管理します。画面内で ⌘ K または Ctrl K を押すと、操作を検索できます。ファイルはアップロードされません。',
    parts: ['dropzone', 'file', 'command', 'kbd'],
  },
  {
    id: 'settings', name: 'Settings', label: '設定・プロフィール',
    info: 'プロフィール編集や入力エラー、通知設定を試せます。スマートフォンでは編集画面が下から開きます。',
    parts: ['setting', 'switch', 'dialog', 'toast'],
  },
]

export function patternSection() {
  return `<section id="patterns" tabindex="-1">
    <div class="examples-heading">
      <h2>Patterns</h2>
      <nav class="example-links" aria-label="画面例">
        ${patterns.map(p => `<a href="#patterns/${p.id}">${p.name}</a>`).join('')}
      </nav>
      <select class="pattern-select" aria-label="画面例を選ぶ">
        ${patterns.map(p => `<option value="${p.id}">${p.name}　${p.label}</option>`).join('')}
      </select>
      <div class="example-tools">
        <div class="preview-sizes" role="group" aria-label="プレビューの幅">
          <button type="button" class="tool" data-size="auto" aria-pressed="true" aria-label="利用できる幅いっぱいに表示" title="幅に合わせる">${icon('desktop')}</button>
          <button type="button" class="tool" data-size="tablet" aria-pressed="false" aria-label="タブレット幅で表示" title="タブレット 768px">${icon('tablet')}</button>
          <button type="button" class="tool" data-size="phone" aria-pressed="false" aria-label="スマートフォン幅で表示" title="スマートフォン 390px">${icon('phone')}</button>
        </div>
        <button type="button" class="show-source" aria-pressed="false">${icon('code')} コード</button>
        <button type="button" class="tool save-example" aria-label="単体 HTML を保存" title="必要な CSS を含む HTML を保存">${icon('download')}</button>
        <a class="tool open-example" target="_blank" rel="noopener" aria-label="別タブで開く" title="別タブで開く">${icon('diagonal')}</a>
      </div>
    </div>
    <div class="screens"></div>
    <div class="example-info">
      <p></p>
      <details>
        <summary>使い方と関連する部品</summary>
        <p>タッチ端末では画面例をタップすると全画面で操作できます。PC では画面例の中をクリックするか Tab キーで移動すると、その中をスクロールできます。</p>
        <p>保存またはコピーした HTML には、この画面で使う CSS と JavaScript が含まれます。ファイルをそのままブラウザーで開けます。入力内容はページを再読み込みすると消えます。</p>
        <nav aria-label="関連する部品"></nav>
      </details>
    </div>
  </section>`
}

export function syncTheme(frame) {
  const root = frame.contentDocument?.documentElement
  if (root) root.dataset.monoTheme = document.documentElement.dataset.monoTheme
}

// A swipe over a touch preview should scroll the catalog. Open the same
// frame in the top layer for interaction, so closing it keeps the user's work.
function setupPreview(screens) {
  if (!matchMedia('(pointer: coarse)').matches) return
  screens.innerHTML = `<dialog class="preview-dialog" aria-labelledby="preview-name" inert>
    <header><strong id="preview-name"></strong>
      <button type="button" class="close-preview">閉じる ${icon('close', 16)}</button>
    </header>
  </dialog>
  <button type="button" class="start-preview" aria-haspopup="dialog">
    <span>${icon('expand', 16)} 画面例を操作する</span>
  </button>`
  const panel = screens.querySelector('.preview-dialog')
  const start = screens.querySelector('.start-preview')
  start.onclick = () => {
    panel.inert = false
    showOverlay(panel)
  }
  panel.querySelector('.close-preview').onclick = () => panel.close()
  panel.onclose = () => {
    if (panel.open) return
    panel.inert = true
    panel.querySelector('iframe:not([hidden])')?.contentDocument?.querySelectorAll('video').forEach(video => video.pause())
  }
}

// An unfocused embedded page can otherwise capture the next wheel gesture
// midway through scrolling the catalog. Leave zoom and horizontal pans alone.
function forwardWheel(frame, event) {
  if (document.activeElement === frame || !event.cancelable || event.defaultPrevented ||
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
      Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return
  const unit = event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? innerHeight :
    event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1
  event.preventDefault()
  window.scrollBy(0, event.deltaY * unit)
}

export function selectPattern(pattern, parts, notify) {
  const area = document.querySelector('#patterns')
  const path = `./${pattern.id}.html`
  for (const link of area.querySelectorAll('.example-links a')) {
    if (link.hash === '#patterns/' + pattern.id) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
  }
  const select = area.querySelector('.pattern-select')
  select.value = pattern.id
  const screens = area.querySelector('.screens')
  if (!screens.childElementCount) setupPreview(screens)
  const panel = screens.querySelector('.preview-dialog')
  if (panel) panel.querySelector('strong').textContent = pattern.label
  const toggle = area.querySelector('.show-source')
  const sizes = area.querySelectorAll('[data-size]')
  for (const size of sizes) {
    size.disabled = false
    size.onclick = () => {
      screens.dataset.size = size.dataset.size
      for (const option of sizes) option.setAttribute('aria-pressed', option === size)
    }
  }
  const code = screens.querySelector('.code-block')
  code?.remove()
  toggle.setAttribute('aria-pressed', 'false')
  for (const previous of screens.querySelectorAll('iframe')) previous.hidden = true
  // Lazy creation preserves drafts while switching between examples.
  let frame = screens.querySelector(`iframe[src="${path}"]`)
  if (!frame) {
    frame = document.createElement('iframe')
    frame.title = pattern.label + 'の操作例'
    frame.onload = () => {
      syncTheme(frame)
      if (!panel) {
        frame.contentWindow.addEventListener('wheel', event => forwardWheel(frame, event), { passive: false })
      }
    }
    frame.loading = 'lazy'
    frame.src = path
    const host = panel || screens
    host.append(frame)
  }
  frame.hidden = false
  area.querySelector('.example-info p').textContent = pattern.info
  area.querySelector('.example-info nav').innerHTML = pattern.parts.map(id =>
    `<a href="#component/${id}">${parts.find(p => p.id === id).name}</a>`).join('')
  area.querySelector('.open-example').href = path
  area.querySelector('.save-example').onclick = () => savePattern(path).catch(() => notify('HTML を保存できませんでした'))
  toggle.onclick = async () => {
    const show = toggle.getAttribute('aria-pressed') !== 'true'
    toggle.setAttribute('aria-pressed', show)
    screens.querySelector('.code-block')?.remove()
    frame.hidden = show
    for (const size of sizes) size.disabled = show
    if (!show) return
    screens.insertAdjacentHTML('beforeend', codeBlock('読み込み中…', 'HTML + CSS + JavaScript'))
    const target = screens.querySelector('code')
    try {
      target.textContent = await standaloneHTML(path)
    } catch {
      target.textContent = 'コードを取得できませんでした。もう一度お試しください。'
    }
  }
}
