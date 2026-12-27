import { codeBlock } from './docs.js'
import { icon } from './icons.js'
import { savePattern, standaloneHTML } from './downloads.js'

export const patterns = [
  {
    id: 'chat', name: 'Chat', label: 'チャット・会話',
    info: 'メモを改行や読点で区切り、チェックリストや箇条書きに変換します。テキスト添付、停止、再編集、Markdown のコピーと保存を試せます。AI や外部 API は使いません。',
    parts: ['message', 'thread', 'composer', 'suggestion', 'typing', 'attachment', 'code-block', 'nav', 'shell', 'toolbar', 'drawer'],
  },
  {
    id: 'inbox', name: 'Inbox', label: '通知一覧・受信トレイ',
    info: '通知を開き、既読と未読を切り替えます。スマートフォンでは一覧と詳細を切り替え、広い画面では左右に並べます。',
    parts: ['notification', 'segmented', 'empty', 'avatar'],
  },
  {
    id: 'board', name: 'Board', label: 'カンバン・タスク管理',
    info: 'タスクを追加し、担当者や進捗を変更できます。カードを開くと、ドラッグせずに移動できます。',
    parts: ['container', 'board', 'badge', 'select', 'input'],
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

export function selectPattern(pattern, parts, notify) {
  const area = document.querySelector('#patterns')
  const path = `./${pattern.id}.html`
  for (const link of area.querySelectorAll('.example-links a')) {
    if (link.hash === '#patterns/' + pattern.id) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
  }
  const screens = area.querySelector('.screens')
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
    frame.onload = () => syncTheme(frame)
    frame.loading = 'lazy'
    frame.src = path
    screens.append(frame)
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
