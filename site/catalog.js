import { discoveryParts } from './discovery.js'
import { mediaParts } from './media.js'
import { ratingParts } from './rating.js'
import { tagFieldParts } from './tagfield.js'
import { formParts } from './forms.js'
import { icon } from './icons.js'
import { calendarParts, dashboardParts } from './data.js'
import { modernParts } from './modern.js'
import { workParts } from './work.js'

// Each example is both the live demo and the HTML copied by the reader.
function part(id, name, label, group, guidance, examples, thumbnail) {
  return { id, name, label, group, guidance, examples, thumbnail: thumbnail ?? Object.values(examples)[0] }
}

export const groups = ['すべて', 'チャット', 'アプリ', 'データ', 'コレクション', '日程', '入力', '表示', 'ナビゲーション', 'フィードバック']

const emailInput = `<label class="mono-input-icon">
  ${icon('mail', 17)}
  <input class="mono-input" type="email" name="email" aria-label="Email"
    autocomplete="email" placeholder="name@example.com">
</label>`

export const parts = [
  ...modernParts(part),
  ...workParts(part),
  ...dashboardParts(part),
  ...calendarParts(part),
  ...discoveryParts(part),
  ...mediaParts(part),
  ...ratingParts(part),
  ...tagFieldParts(part),
  ...formParts(part),
  part('button', 'Button', 'ボタン', '入力',
    '画面で最も優先する操作に塗りつぶしたボタンを使います。フォームを送信しない場合は type="button" を指定します。', {
      基本: `<button class="mono-button" type="button">Primary</button>
<button class="mono-button mono-button--outline" type="button">Secondary</button>`,
      アイコン付き: `<button class="mono-button" type="button">
  ${icon('plus', 16)}
  追加する
</button>`,
      アイコンのみ: `<button class="mono-button mono-button--icon" type="button" aria-label="追加">
  ${icon('plus')}
</button>`,
      小さめ: '<button class="mono-button mono-button--small" type="button">保存</button>',
      控えめ: '<button class="mono-button mono-button--ghost" type="button">キャンセル</button>',
      無効: '<button class="mono-button" type="button" disabled>保存</button>',
    }),
  part('input', 'Input', '入力欄', '入力',
    '入力する内容をラベルで示します。エラーの理由を文章で伝え、aria-describedby で入力欄と結び付けます。', {
      基本: `<label class="mono-field">
  <span class="mono-label">Email</span>
  <input class="mono-input" type="email" name="email"
    autocomplete="email" placeholder="name@example.com">
</label>`,
      アイコン付き: emailInput,
      エラー: `<div class="mono-field">
  <label class="mono-label" for="email">メールアドレス</label>
  <input class="mono-input" type="email" id="email" name="email"
    aria-invalid="true" aria-describedby="error" value="name@">
  <span class="mono-error" id="error">ドメイン名を入力してください。</span>
</div>`,
      無効: '<input class="mono-input" aria-label="ユーザー名" value="guest" disabled>',
    }, emailInput),
  part('avatar', 'Avatar', 'アバター', '表示',
    '利用者を表します。写真を使う場合は img に mono-avatar を付け、名前が隣にない場合は alt に名前を入れます。', {
      グループ: `<div class="mono-avatars">
  <span class="mono-avatar mono-avatar--stripe" role="img" aria-label="ＸＸＸＸ　ＸＸＸ"></span>
  <span class="mono-avatar mono-avatar--sphere" role="img" aria-label="ＸＸＸ　ＸＸ"></span>
  <span class="mono-avatar mono-avatar--check" role="img" aria-label="Ｘ　ＸＸ"></span>
  <span class="mono-avatar">+3</span>
</div>`,
      単体: '<span class="mono-avatar" role="img" aria-label="ＸＸＸＸ　ＸＸＸ">ＸＸ</span>',
    }),
  part('switch', 'Switch', 'スイッチ', '入力',
    '切り替えるとすぐに反映される設定に使います。状態が変わっても項目名は変えません。', {
      基本: `<label class="mono-switch">
  <input type="checkbox" role="switch" name="notifications" checked>
  通知を受け取る
</label>`,
      無効: `<label class="mono-switch">
  <input type="checkbox" role="switch" disabled>
  自動更新
</label>`,
    }, `<div class="mono-row">
      <label class="mono-switch"><input type="checkbox" role="switch" aria-label="オン" checked></label>
      <label class="mono-switch"><input type="checkbox" role="switch" aria-label="オフ"></label>
    </div>`),
  part('badge', 'Badge', 'バッジ', '表示',
    '短い言葉で状態や分類を伝えます。塗りと枠線の違いで強弱を付けます。', {
      基本: `<div class="mono-row">
  <span class="mono-badge">New</span>
  <span class="mono-badge mono-badge--soft">Beta</span>
  <span class="mono-badge mono-badge--outline">Draft</span>
</div>`,
    }),
  part('slider', 'Slider', 'スライダー', '入力',
    '範囲内で大まかな値を選ぶための入力欄です。矢印キーで動かす幅は step で指定します。', {
      基本: '<input class="mono-range" type="range" aria-label="音量" name="volume" min="0" max="100" value="64">',
      段階: '<input class="mono-range" type="range" aria-label="拡大率" min="50" max="200" step="25" value="100">',
    }),
  part('checkbox', 'Checkbox', 'チェックボックス', '入力',
    '複数の候補を個別に選ぶときや、同意を求めるときに使います。ラベルを押しても選択できます。', {
      基本: `<label class="mono-choice">
  <input class="mono-check" type="checkbox" name="remember" checked>
  Remember me
</label>`,
      無効: `<label class="mono-choice">
  <input class="mono-check" type="checkbox" disabled>
  設定を同期する
</label>`,
    }),
  part('radio', 'Radio', 'ラジオボタン', '入力',
    '選択肢が少なく、ひとつだけ選ぶときに使います。同じグループの input に同じ name を指定します。', {
      基本: `<div class="mono-row" role="group" aria-label="プラン">
  <label class="mono-choice">
    <input class="mono-check" type="radio" name="plan" value="free" checked>
    Free
  </label>
  <label class="mono-choice">
    <input class="mono-check" type="radio" name="plan" value="pro">
    Pro
  </label>
</div>`,
    }),
  part('select', 'Select', 'セレクトボックス', '入力',
    '複数の候補からひとつを選びます。端末やブラウザーの標準メニューが開きます。', {
      基本: `<select class="mono-input" name="language" aria-label="言語">
  <option value="ja">日本語</option>
  <option value="en">English</option>
  <option value="fr">Français</option>
</select>`,
    }),
  part('textarea', 'Textarea', 'テキストエリア', '入力',
    '複数行の文章を入力する欄です。想定する文章の長さに合わせて rows を調整します。', {
      基本: `<textarea class="mono-input" aria-label="コメント" name="comment"
  placeholder="Write a message…" rows="3"></textarea>`,
    }),
  part('card', 'Card', 'カード', '表示',
    '関連する情報をひとつにまとめます。見出しのレベルはページの構成に合わせます。', {
      基本: `<article class="mono-card">
  <h2 class="mono-heading">Mono Studio</h2>
  <span class="mono-muted">Design &amp; Development</span>
</article>`,
    }),
  part('accordion', 'Accordion', 'アコーディオン', '表示',
    '補足やよくある質問を折りたたみます。最初から内容を見せる場合は details に open を付けます。', {
      基本: `<details class="mono-accordion">
  <summary>対応環境</summary>
  <p>最新のブラウザーで使えます。</p>
</details>`,
      展開: `<details class="mono-accordion" open>
  <summary>導入方法</summary>
  <p>mono.css を読み込みます。</p>
</details>`,
    }),
  part('breadcrumb', 'Breadcrumb', 'パンくずリスト', 'ナビゲーション',
    '上の階層から現在地までを並べます。移動先の URL と項目名はサイトに合わせて変更してください。', {
      基本: `<nav class="mono-breadcrumb" aria-label="パンくず">
  <a href="#home">Home</a>
  <span aria-hidden="true">/</span>
  <a href="#components">Library</a>
  <span aria-hidden="true">/</span>
  <span aria-current="page">Item</span>
</nav>`,
    }),
  part('pagination', 'Pagination', 'ページ送り', 'ナビゲーション',
    '複数ページに分かれた一覧で使います。現在のページにだけ aria-current="page" を指定し、各リンクを実際のページに置き換えます。', {
      基本: `<nav class="mono-pagination" aria-label="ページ送り">
  <a href="?page=1">1</a>
  <a href="?page=2" aria-current="page">2</a>
  <a href="?page=3">3</a>
  <a href="?page=4">4</a>
</nav>`,
    }),
  part('link', 'Link', 'リンク', 'ナビゲーション',
    '別のページやページ内の見出しへの移動に使います。リンク先が分かる言葉を選びます。', {
      基本: '<a class="mono-link" href="#guide">使い方を見る</a>',
      ボタン型: '<a class="mono-button" href="#guide">使い方を見る</a>',
    }),
  part('alert', 'Alert', 'お知らせ・エラー', 'フィードバック',
    '操作の結果や注意事項を伝えます。赤は対応が必要なエラーに限り、対処方法を併記します。', {
      基本: `<div class="mono-alert" role="status">
  ${icon('info', 20)}
  <span>変更を保存しました。</span>
</div>`,
      エラー: `<div class="mono-alert mono-alert--error" role="alert">
  ${icon('info', 20)}
  <span>保存できませんでした。接続を確認してください。</span>
</div>`,
    }),
  part('progress', 'Progress', '進捗バー', 'フィードバック',
    '全体の処理量が分かる場合に使います。進み具合に合わせて value を更新します。', {
      基本: '<progress class="mono-progress" aria-label="処理の進捗" max="100" value="72">72%</progress>',
    }),
  part('spinner', 'Spinner', '読み込み中', 'フィードバック',
    '完了までの時間が分からない場合に使います。端末で視差効果を減らす設定が有効な場合は回転が止まります。', {
      基本: `<div class="mono-row" role="status">
  <span class="mono-spinner" aria-hidden="true"></span>
  Loading…
</div>`,
    }),
  part('skeleton', 'Skeleton', '読み込み枠', 'フィードバック',
    '読み込み中の領域を確保します。内容が届いたら実際の要素に置き換え、aria-busy を false にします。', {
      基本: `<div class="mono-stack" role="group" aria-busy="true" aria-label="読み込み中">
  <div class="mono-skeleton"></div>
  <div class="mono-skeleton"></div>
</div>`,
    }),
  part('table', 'Table', 'テーブル・表', '表示',
    '見出しとセルの対応は scope で指定します。列が多いときは mono-table-scroll で囲むと、表の中だけを横にスクロールできます。表の最小幅は --mono-table-min で調整できます。', {
      基本: `<table class="mono-table" aria-label="ファイル">
  <thead>
    <tr><th scope="col">Name</th><th scope="col">Type</th></tr>
  </thead>
  <tbody>
    <tr><td>Logo</td><td>SVG</td></tr>
    <tr><td>Photo</td><td>JPG</td></tr>
  </tbody>
</table>`,
      横スクロール: `<div class="mono-table-scroll" role="region" aria-label="ファイル一覧" tabindex="0">
  <table class="mono-table">
    <thead>
      <tr>
        <th scope="col">ファイル名</th>
        <th scope="col">形式</th>
        <th scope="col">容量</th>
        <th scope="col">更新日</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Header</td><td>SVG</td><td>12 KB</td><td>2026-12-18</td></tr>
      <tr><td>Cover</td><td>PNG</td><td>360 KB</td><td>2026-12-21</td></tr>
    </tbody>
  </table>
</div>`,
    }),
  part('kbd', 'Kbd', 'キー表示', '表示',
    'キーボードの操作方法を示します。ショートカットの割り当てはアプリ側で実装します。', {
      基本: `<div class="mono-row">
  <kbd class="mono-kbd">⌘</kbd>
  <kbd class="mono-kbd">Shift</kbd>
  <kbd class="mono-kbd">K</kbd>
</div>`,
    }),
  part('divider', 'Divider', '区切り線', '表示',
    '話題の切り替わりを示します。見た目だけの区切りには aria-hidden="true" を付けます。', {
      基本: '<hr class="mono-divider">',
    }),
  part('typography', 'Typography', '見出し・本文', '表示',
    '見出しと本文、補足にそれぞれの文字スタイルを使います。文書の構造に合わせて見出しのタグを選びます。', {
      基本: `<div class="mono-stack">
  <h2 class="mono-heading">Typography</h2>
  <p class="mono-text">読みやすい本文</p>
  <span class="mono-muted">補足のテキスト</span>
</div>`,
    }),
  part('stack', 'Stack', 'レイアウト・整列', '表示',
    '縦に並べるには mono-stack、横に並べるには mono-row を使います。mono-row--fill を加えると、要素を等幅に広げ、横に収まらないときは縦に並べます。折り返す基準は --mono-item-min で調整できます。', {
      縦: `<div class="mono-stack">
  <button class="mono-button" type="button">Save</button>
  <button class="mono-button mono-button--outline" type="button">Cancel</button>
</div>`,
      横: `<div class="mono-row">
  <button class="mono-button" type="button">Save</button>
  <button class="mono-button mono-button--outline" type="button">Cancel</button>
</div>`,
      幅に合わせる: `<div class="mono-row mono-row--fill">
  <button class="mono-button" type="button">変更を保存</button>
  <button class="mono-button mono-button--outline" type="button">キャンセル</button>
</div>`,
    }),
  part('grid', 'Grid', 'レイアウト・グリッド', '表示',
    'カードを等幅で並べます。親要素の幅に合わせて列数が変わります。列の最小幅は --mono-column-min で指定でき、初期値は 14rem です。', {
      基本: `<div class="mono-grid">
  <div class="mono-card">Design</div>
  <div class="mono-card">Development</div>
</div>`,
    }),
  part('description', 'Description List', '項目と値の一覧', '表示',
    '項目名と値を対にして並べます。一覧の幅が 20rem 以下になると、項目名の下に値を表示します。', {
      基本: `<dl class="mono-description">
  <dt>Plan</dt>
  <dd>Standard</dd>
  <dt>Cycle</dt>
  <dd>Monthly</dd>
</dl>`,
    }),
  part('popover', 'Popover', 'ポップオーバー', '表示',
    'ブラウザー標準の popover で補足を表示します。外側のクリックや Esc キーで閉じます。複数使う場合は、id と popovertarget の組み合わせを分けてください。', {
      基本: `<button class="mono-button mono-button--outline" type="button" popovertarget="help">
  詳細を見る
</button>
<div class="mono-popover" popover id="help">
  この操作にはアカウントが必要です。
</div>`,
    }, '<button class="mono-button mono-button--outline" type="button">詳細を見る</button>'),
]
