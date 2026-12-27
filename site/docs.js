import { icon } from './icons.js'

export const download = `<a class="mono-button mono-button--outline" href="./mono.css" download>
  ${icon('download', 17)} CSS をダウンロード</a>`

export const widthOption = `<label class="mono-switch width-option">
  <input type="checkbox" role="switch">
  プレビューの幅を 320px にする
</label>`

function escapeHTML(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

export function codeBlock(text, language = 'HTML', id = '') {
  return `<div class="code-block">
    <div class="code-bar"><span>${language}</span>
      <button type="button" data-copy>${icon('copy', 15)} コピー</button>
    </div>
    <pre tabindex="0"><code ${id ? `id="${id}"` : ''}>${escapeHTML(text)}</code></pre>
  </div>`
}

export function guide() {
  return `<article class="docs" tabindex="-1">
    <h1>Guide</h1>
    <p class="lead">Mono は CSS ファイルひとつで使えます。ビルドもパッケージのインストールも必要ありません。</p>
    ${download}

    <h2>1. CSS を読み込む</h2>
    <p>ダウンロードした mono.css を HTML と同じフォルダーに置いて、head に次の行を追加します。</p>
    ${codeBlock(`<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="./mono.css">`)}
    <p>viewport の指定がすでにある場合は、link 要素だけを追加してください。</p>
    <p>すぐに試す場合は、公開 URL から直接読み込めます。この URL は最新版を指すため、本番環境ではファイルを保存して使うことをおすすめします。</p>
    ${codeBlock('<link rel="stylesheet" href="https://s4na.github.io/design-system/mono.css">')}

    <h2>2. コンポーネントを組み合わせる</h2>
    <p><a href="#components">一覧</a>で部品を選び、HTML をコピーして body に貼り付けます。たとえば、入力欄とボタンをカードの中に並べると、次のようになります。</p>
    <div class="demo">${sample}</div>
    ${codeBlock(sample)}
    <p>送信先の /subscribe は自分のサイトに合わせて変更してください。フォームの送信処理やデータの保存はアプリ側で実装します。</p>

    <h2>3. 使える幅に合わせて並べる</h2>
    <p><a href="#component/grid">mono-grid</a> は親要素の幅に合わせて列数を変えます。下の例では、入力欄 2 つと間隔が収まる幅があれば横に並びます。スマートフォンや狭いサイドバーでは縦に並びます。</p>
    ${widthOption}
    <div class="demo">${responsiveFields}</div>
    ${codeBlock(responsiveFields)}
    <p>列の最小幅は --mono-column-min で指定します。初期値は 14rem です。ボタンを並べるときは <a href="#component/stack">mono-row--fill</a>、列が多い表では <a href="#component/table">mono-table-scroll</a> を使えます。</p>

    <h2>4. 配色や余白を調整する</h2>
    <p>背景と文字には <a href="#tokens">デザイントークン</a>を使います。mono.css の後で CSS 変数を上書きすると、全体の見た目を調整できます。</p>
    ${codeBlock(`:root {
  --mono-radius: 0.25rem;
  --mono-space-3: 1rem;
}

body {
  background: var(--mono-bg);
  color: var(--mono-fg);
  font-family: var(--mono-font);
}`, 'CSS')}
    <p>初期設定はライトテーマです。html 要素や特定の範囲に data-mono-theme="dark" を付けると、ダークテーマに切り替わります。明るい配色に戻すには "light" を指定します。</p>
    ${codeBlock('<html lang="ja" data-mono-theme="dark">')}

    <h2>利用と再配布</h2>
    <p><a href="https://github.com/s4na/design-system/blob/main/LICENSE">MIT ライセンス</a>で公開しています。商用利用や変更も可能です。再配布する場合は CSS 冒頭の著作権表示とライセンス文を残してください。</p>
  </article>`
}

const sample = `<form class="mono-card" action="/subscribe" method="post">
  <h2 class="mono-heading">更新のお知らせ</h2>
  <label class="mono-field">
    <span class="mono-label">メールアドレス</span>
    <input class="mono-input" type="email" name="email"
      placeholder="name@example.com" required>
  </label>
  <button class="mono-button" type="submit">登録する</button>
</form>`

const responsiveFields = `<div class="mono-grid">
  <label class="mono-field">
    <span class="mono-label">姓</span>
    <input class="mono-input" name="family" autocomplete="family-name">
  </label>
  <label class="mono-field">
    <span class="mono-label">名</span>
    <input class="mono-input" name="given" autocomplete="given-name">
  </label>
</div>`

const colors = { bg: '背景', fg: '文字・主な操作', muted: '補足', subtle: '薄い背景', border: '境界線', outline: '入力欄の枠', error: 'エラー' }
const scales = {
  Typography: ['xs', 'sm', 'base', 'lg', 'xl'],
  Spacing: ['space-1', 'space-2', 'space-3', 'space-4', 'space-5', 'space-6'],
  Radius: ['radius-sm', 'radius', 'radius-lg', 'pill'],
}

function token(key, visual) {
  const name = `--mono-${key}`
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return `<button class="token" data-copy="var(${name})" title="var(${name}) をコピー">
    ${visual}<code>${name}</code><code>${escapeHTML(value)}</code>${icon('copy', 15)}
  </button>`
}

export function tokens() {
  return `<article class="docs" tabindex="-1">
    <h1>Tokens</h1>
    <p class="lead">色や文字サイズ、余白を CSS 変数で管理します。行を選ぶと var() の形式でコピーできます。</p>
    <h2>Color</h2>
    <p>エラーの赤以外は無彩色を使います。ヘッダーでテーマを切り替えると、各色の値を確認できます。</p>
    ${Object.entries(colors).map(([name, label]) => token(name,
      `<span class="color"><i style="background:var(--mono-${name})"></i>${label}</span>`)).join('')}
    ${Object.entries(scales).map(([title, names]) => `<h2>${title}</h2>
      ${names.map(name => token(name, `<span class="${title}" style="--value:var(--mono-${name})">${title === 'Typography' ? 'Aa あ' : ''}</span>`)).join('')}`).join('')}
    <h2>Control &amp; Shadow</h2>
    ${token('control', '<span>操作領域の高さ</span>')}
    ${token('shadow', '<span class="shadow">影</span>')}
    <h2>Font family</h2>
    ${token('font', '<span>本文</span>')}
    ${token('code', '<span>コード</span>')}
  </article>`
}
