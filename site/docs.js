import { icon } from './icons.js'

export const download = `<a class="mono-button mono-button--outline" href="./mono.css" download>
  ${icon('download', 17)} 全体版の CSS を保存</a>`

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
    <a class="mono-button" href="#customize">CSS を選ぶ ${icon('right', 17)}</a>

    <h2>1. 使う部品を選ぶ</h2>
    <p><a href="#customize">Build CSS</a> で必要な部品にチェックを入れて、CSS を保存します。手順 2 と 3 の例には Button、Input、Card、Grid を選んでください。部品が 1 つなら、各部品のページからも保存できます。</p>
    <p>保存した mono.custom.css を HTML と同じ場所に置いて、head に次の行を追加します。単品で保存したときは href をそのファイル名に変更します。</p>
    ${codeBlock(`<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="./mono.custom.css">`)}
    <p>viewport の指定がすでにある場合は、link 要素だけを追加してください。</p>
    <p>選択版には部品の使用例に必要なスタイルと変数が入っています。本番ではこの 1 ファイルを読み込みます。サイトの JavaScript や全体版の CSS を追加する必要はありません。</p>
    <details class="guide-full"><summary>全体版を使う場合</summary>
    <p>全体版を保存して href を ./mono.css に変更します。すぐに試す場合は、常に最新版を指す次の URL からも読み込めます。</p>
    ${download}
    ${codeBlock('<link rel="stylesheet" href="https://s4na.github.io/design-system/mono.css">')}
    </details>

    <details class="guide-full"><summary>ボタンだけを直接読み込む</summary>
    <p>各部品の詳細ページに専用の URL があります。ボタンだけを試す場合は次の 2 行を使えます。この URL は最新版を指します。</p>
    ${codeBlock(`<link rel="stylesheet" href="https://s4na.github.io/design-system/css/button.css">
<button type="button" class="mono-button">保存</button>`)}
    </details>
    <details class="guide-full"><summary>HTML、JSX、TSX から CSS を抽出する</summary>
    <p>Build CSS の「HTML から CSS を作る」に貼り付けると、ブラウザー内でクラス名を読み取ります。class と className の両方に対応しています。リポジトリでは、必要なファイルだけを指定して次のように生成できます。文字列を組み合わせて作るクラス名は完全な名前を列挙してください。</p>
    ${codeBlock('node scripts/export.mjs --from index.html account.html > mono.custom.css\nnode scripts/export.mjs --from src/Gallery.tsx src/Editor.jsx > src/mono.custom.css', 'Shell')}
    <p>生成した CSS を使う画面からだけ読み込みます。カタログのコードやほかの部品は読み込まれません。入力は実行されませんが、コメントの中に書いたクラス名が含まれることがあります。</p>
    </details>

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

    <h2>4. スマートフォンと PC の幅に合わせる</h2>
    <p>本文の最大幅と余白は <a href="#component/container">Container</a>、本文と補足欄の配置は <a href="#component/split">Split Layout</a> で調整できます。この 2 つを選択に追加して CSS を保存し、次の HTML を使います。</p>
    ${codeBlock(`<div class="mono-container mono-split project">
  <section class="mono-card">プロジェクトの概要</section>
  <aside class="mono-card">担当者</aside>
</div>`)}
    <p>CSS を読み込んだ後に、次の設定を追加します。左右の余白は画面幅に応じて 1rem から 2rem まで変わります。本文と補足欄の幅に間隔を足した分が収まると横並びになり、狭い場所では縦に並びます。</p>
    ${codeBlock(`.project {
  --mono-content-max: 72rem;
  --mono-gutter: clamp(1rem, 4vw, 2rem);
  --mono-main-min: 24rem;
  --mono-aside: 16rem;
}`, 'CSS')}
    <p><a href="#patterns/chat">画面例</a>では、PC からスマートフォン幅（390px）、タブレット幅（768px）、表示領域いっぱいの幅を切り替えられます。チャットでは、幅が 42rem 以下になると会話履歴がメニューに移ります。広い画面での履歴欄の幅は --mono-rail で変更できます。</p>

    <details class="guide-full"><summary>タスク一覧に進捗と締切を表示する</summary>
    <p><a href="#customize?parts=completion,view-tabs,status,deadline,metadata">タスク一覧の部品を選ぶ</a>と、表示の切り替え、件数付き進捗、状態、締切、補足情報をまとめて保存できます。例の 2 部品だけを使うなら、<a href="#customize?parts=completion,deadline">進捗と締切の CSS</a> を保存してください。</p>
    ${codeBlock(`<label class="mono-completion">
  <span>確認済み</span>
  <strong aria-hidden="true">3 / 5</strong>
  <progress class="mono-progress" value="3" max="5" aria-valuetext="5件中3件確認済み"></progress>
</label>
<time class="mono-deadline" datetime="2026-06-12">締切 6月12日</time>`)}
    <p>絞り込んだら、対象の件数を数え直し、表示と読み上げ用の値を一緒に更新します。対象が 0 件のときはバーを省き、「0件」と表示します。締切は利用者の現地日付と比較し、未完了で期限を過ぎたときは「期限超過」と明記します。<a href="#patterns/board">制作ボードで試す</a></p>
    </details>

    <details class="guide-full"><summary>画像一覧を狭い列やサイドバーに組み込む</summary>
    <p><a href="#customize?parts=media-grid,media-card,cover">画像一覧に使う CSS を選択</a>して保存します。次の例では、列幅を 12rem 以上に保ちながら画像を並べます。それより狭い親要素の中では、使える幅に収まる 1 列になります。画像のパスと名前は手元のものに置き換えてください。</p>
    ${codeBlock(`<div class="mono-media-grid" data-view="grid" style="--mono-media-min: 12rem">
  <article class="mono-media-card">
    <span class="mono-cover" style="--mono-fit: contain">
      <img src="./poster.png" loading="lazy" alt="">
    </span>
    <div><strong>展示ポスター</strong><small>印刷用</small></div>
  </article>
</div>`)}
    <p>data-view を list に変えると、画像と説明が横に並びます。<a href="#component/rating">星評価</a>にはラジオボタンを使います。<a href="#component/tag-field">タグ入力</a>の候補表示と編集には、使用例の JavaScript を使うか、アプリの処理をつないでください。<a href="#patterns/library">素材ライブラリ</a>で一連の操作とコードを確認できます。</p>
    </details>

    <details class="guide-full"><summary>カードを左右に送る・ショート動画を縦に送る</summary>
    <p><a href="#patterns/discover">Discover</a> の「コード」から、写真、動画、操作用の JavaScript を含む HTML をコピーできます。見た目だけを使うときは <a href="#customize?parts=swipe-deck,reel,reaction,stories,story-progress">5 部品の CSS</a> を選びます。</p>
    <p>縦送りには <a href="#component/reel">Reel</a> を使います。左右のスワイプには <a href="#component/swipe-deck">Swipe Deck</a> と initSwipeDeck を使い、指を離したときに実行する処理を渡します。スワイプが難しい人のために、同じ操作ができるボタンも用意します。</p>
    </details>

    <h2>5. 配色や余白を調整する</h2>
    <p>背景と文字には <a href="#tokens">デザイントークン</a>を使います。読み込んだ CSS の後で CSS 変数を上書きすると、全体の見た目を調整できます。</p>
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

    <h2>画面全体を試す</h2>
    <p><a href="#patterns/chat">Patterns</a> で画面を選び、保存アイコンから HTML を取得します。<a href="#patterns/dashboard">集計結果の CSV 保存</a>、<a href="#patterns/calendar">予定の登録</a>、<a href="#patterns/setup">複数ステップの入力と JSON 保存</a>も試せます。画面ごとに使う CSS と操作用の JavaScript が含まれ、オフラインでも動きます。入力内容はメモリー上にだけ保持します。チャットは端末内でメモを整形する例です。実際のサービスに組み込む場合は、通信や保存の処理を追加してください。</p>

    <h2>利用と再配布</h2>
    <p>Mono の CSS は MIT ライセンスで、商用利用や変更も可能です。再配布するときは、CSS 冒頭の著作権表示とライセンス文を残してください。</p>
    <p><a href="#component/composer">Composer</a> とチャット画面の送信ボタンには、Heroicons の矢印を使っています。この矢印を含む HTML を再配布するときは、Heroicons の著作権表示と MIT ライセンス文を記したコメントも残してください。</p>
    <p><a href="./licenses.txt">Mono と Heroicons のライセンス全文</a></p>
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

// Ratios are exported in rem so browser font preferences still apply.
const controls = [
  ['sm', '部品の文字サイズ', 12, 20, 14],
  ['space-3', '部品の間隔', 4, 28, 12],
  ['radius', 'ボタンと入力欄の角丸', 0, 24, 8],
  ['control', '操作領域の最小の高さ', 36, 60, 40],
]
const values = new Map()

export function showTokens(main) {
  main.innerHTML = tokens()
  const editor = main.querySelector('.editor')
  const inputs = [...editor.querySelectorAll('input[type=range]')]
  const preview = editor.querySelector('.token-preview')
  function render() {
    const lines = []
    for (const input of inputs) {
      const name = '--mono-' + input.name
      const value = input.valueAsNumber / 16 + 'rem'
      input.nextElementSibling.value = value
      values.set(input.name, input.value)
      preview.style.setProperty(name, value)
      lines.push('  ' + name + ': ' + value + ';')
    }
    main.querySelector('#overrides').textContent = [':root {', ...lines, '}'].join('\n')
  }
  for (const input of inputs) input.oninput = render
  editor.querySelector('.reset-tokens').onclick = () => {
    for (const input of inputs) input.value = input.dataset.initial
    render()
  }
  render()
}

function tokens() {
  return `<article class="docs" tabindex="-1">
    <h1>Tokens</h1>
    <p class="lead">色や文字サイズ、余白を CSS 変数で管理します。行を選ぶと var() の形式でコピーできます。</p>
    <h2>サイズを試す</h2>
    <p>スライダーで調整し、生成した CSS を Mono の後に追加します。タッチ操作ではボタンと入力欄の高さを 44px 以上に保ちます。</p>
    <div class="editor">
      <div class="token-controls">
        ${controls.map(([key, label, min, max, initial]) => `<label>${label}
          <input class="mono-range" name="${key}" type="range" aria-label="${label}" min="${min}" max="${max}" data-initial="${initial}" value="${values.get(key) ?? initial}">
          <output></output>
        </label>`).join('')}
        <button class="mono-button mono-button--outline mono-button--small reset-tokens" type="button">初期値に戻す</button>
      </div>
      <div class="token-preview">
        <form class="mono-card">
          <strong class="mono-heading">ワークスペース</strong>
          <label class="mono-field">表示名
            <input class="mono-input" value="Design Studio">
          </label>
          <button class="mono-button" type="submit">変更を保存</button>
        </form>
      </div>
    </div>
    ${codeBlock('', 'CSS', 'overrides')}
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
