# Mono Design System

[カタログ](https://s4na.github.io/design-system/) · [導入ガイド](https://s4na.github.io/design-system/#guide) · [デザイントークン](https://s4na.github.io/design-system/#tokens) · [CSS を選ぶ](https://s4na.github.io/design-system/#customize) · [全体版 CSS](https://s4na.github.io/design-system/mono.css)

Mono は白と黒を基調にしたレスポンシブなデザインシステムです。ボタンやフォームからチャットの入力欄、コマンドパレットまで、88 種類の部品を収録しています。HTML から CSS を 1 ファイル読み込むだけで使えます。JavaScript、外部フォント、パッケージのインストール、ビルドは不要です。

## 10 種類の画面例を試す

| 画面 | 試せる操作 |
| --- | --- |
| [チャット](https://s4na.github.io/design-system/#patterns/chat) | メモや添付したテキストをチェックリストに変換します。回答の形式変更、停止、再編集、Markdown 保存、履歴の検索、改名、削除の取り消しができます。 |
| [スワイプとショート動画](https://s4na.github.io/design-system/#patterns/discover) | カードを右に送ると「いいね」、左でスキップします。「ショート」では写真と動画を縦に送り、ダブルタップで「いいね」できます。 |
| [素材ライブラリ](https://s4na.github.io/design-system/#patterns/library) | 画像をドロップ、貼り付け、または選択して追加します。名前・タグ・メモの検索、星評価、並べ替え、削除の取り消しを試せます。 |
| [ダッシュボード](https://s4na.github.io/design-system/#patterns/dashboard) | 記事のサンプルデータを期間別に集計します。検索や並べ替えの後、複数ページから選んだ行を CSV で保存できます。 |
| [カレンダー](https://s4na.github.io/design-system/#patterns/calendar) | キーボードやタップで日付を選び、予定を追加、変更、削除できます。 |
| [フォーム](https://s4na.github.io/design-system/#patterns/setup) | 入力と確認を行き来し、プロジェクトの設定を JSON ファイルに保存できます。 |
| [受信トレイ](https://s4na.github.io/design-system/#patterns/inbox) | 未読の通知だけを表示し、詳細を開いて既読と未読を切り替えます。スマートフォンでは一覧と詳細を別々に表示します。 |
| [カンバン](https://s4na.github.io/design-system/#patterns/board) | ボードと一覧を切り替え、担当者やタスク名で絞り込めます。締切を設定したり、カードの移動や編集で進捗を更新したりできます。 |
| [ファイル管理](https://s4na.github.io/design-system/#patterns/files) | ファイルを選択して検索や並べ替えを試せます。画面内で `⌘ K` または `Ctrl K` を押すと操作を検索できます。ファイルの内容は読み取りません。 |
| [設定](https://s4na.github.io/design-system/#patterns/settings) | プロフィールの編集や入力エラーの表示、通知のオン・オフを試せます。実際の通知は届きません。 |

画面例はブラウザー内の JavaScript で動きます。入力内容やファイルは外部に送信せず、ガイドや部品の詳細から戻ると作業中の画面を再表示します。再読み込みすると初期状態に戻ります。チャットは改行や読点でメモを区切って整形します。AI や外部 API は使いません。

スマートフォンでは画面例の上からスワイプして、ページを読み進められます。タップすると画面例が全画面で開きます。「閉じる」で元の場所に戻り、入力した内容も残ります。

PC では画面例の中をクリックするか Tab キーで中に移動すると、その画面例をスクロールできます。画面例の外をクリックすると、ページのスクロールに戻ります。画面例の上にある端末アイコンから、表示領域いっぱいの幅、タブレット幅（768px）、スマートフォン幅（390px）を試せます。

「単体 HTML を保存」で、必要な CSS と JavaScript を含む HTML をダウンロードできます。「コード」から同じ内容をコピーして使えます。どちらも HTML だけで動きます。

### スワイプとショート動画を試す

[Discover を直接開く](https://s4na.github.io/design-system/discover.html)と、風景写真 4 枚と 6 秒の無音動画を試せます。

- 「カード」では左右のスワイプ、ドラッグ、矢印キー、ボタンで選びます。カードの幅の 4 分の 1 以上を横に動かして離すと確定します。「元に戻す」で直前の選択を取り消せます。
- 「ショート」では上下のスワイプ、スクロール、矢印キー、ボタンで 1 件ずつ移動します。ダブルタップで「いいね」が付き、ハートのボタンで解除できます。動画を自動再生するのは「ショート」で動きを減らす設定がオフのときだけです。
- 「あとで見る」は「いいね」と別に保存されます。件数を押すと、選んだ作品を一覧から開けます。再読み込みすると選択は消えます。

[5 部品の CSS を選ぶ](https://s4na.github.io/design-system/#customize?parts=swipe-deck,reel,reaction,stories,story-progress)と、カード、縦送り、リアクション、サムネイル一覧、進み具合のスタイルを取得できます。縦送りには CSS のスクロールスナップを使っています。左右の判定に使う [initSwipeDeck](site/swipe.js) は、確定時に `'left'` または `'right'` をコールバックに渡します。ボタンや動画の制御を含む実装は [discover.html](site/discover.html) を参照してください。

## 使い始める

[Build CSS](https://s4na.github.io/design-system/#customize?parts=card,switch) から Card と Switch を選んだ CSS を保存します。次の HTML と同じフォルダーに置いてください。

```html
<!doctype html>
<html lang="ja">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Mono の使用例</title>
    <link rel="stylesheet" href="./mono.custom.css">
  </head>
  <body>
    <div class="mono-card">
      <h1 class="mono-heading">通知設定</h1>
      <label class="mono-switch">
        <input type="checkbox" role="switch" name="email" checked>
        メールで受け取る
      </label>
    </div>
  </body>
</html>
```

[コンポーネント一覧](https://s4na.github.io/design-system/#components)で部品を選ぶと、見た目や状態を試して HTML をコピーできます。フォームの送信先や、ボタンを押したときの処理はアプリ側で指定します。Popover などの操作にはブラウザー標準の機能を使います。

全体版を使うときは [mono.css](https://s4na.github.io/design-system/mono.css) を保存して `href="./mono.css"` に変更します。配信内容は `main` の更新に合わせて変わるため、同じバージョンを使い続けたい場合はファイルを保存してください。

## 必要な部品だけを使う

[CSS を選ぶ](https://s4na.github.io/design-system/#customize)で使う部品にチェックを入れると、ファイルサイズと生成コマンドが表示されます。「CSS を保存」で `mono.custom.css` を取得できます。「URL をコピー」で同じ選択を共有できます。1 種類だけなら部品の詳細ページから「この部品の CSS」で保存できます。

[タスク一覧に使う 5 部品](https://s4na.github.io/design-system/#customize?parts=completion,view-tabs,status,deadline,metadata)を選んだ状態から、不要な部品のチェックを外して保存できます。例えば、[件数付き進捗](https://s4na.github.io/design-system/#component/completion)だけを使う場合は、`css/completion.css` にバーのスタイルも含まれます。件数の集計や締切の判定はアプリ側で行います。

1 部品だけなら、直接読み込むこともできます。次の例ではボタン用の CSS だけを取得します。ファイル名には部品 ID を使います。

```html
<link rel="stylesheet" href="https://s4na.github.io/design-system/css/button.css">
<button class="mono-button" type="button">保存</button>
```

リポジトリのルートから Node.js 22.12 以降で同じ CSS を生成できます。最初のコマンドで部品の ID を確認し、次のコマンドで上の通知設定に使う 2 種類を書き出します。

```sh
node scripts/export.mjs --list
node scripts/export.mjs card switch > mono.custom.css
```

出力には選んだ部品の使用例で使うクラス、その部品のバリエーション、必要な CSS 変数が含まれます。各部品の CSS を別々に読み込むと共通の設定が重複するので、複数使う場合はまとめて生成してください。

### 既存の HTML、JSX、TSX から CSS を抽出する

Build CSS の「HTML から CSS を作る」にコードを貼り付けるか、CLI でファイルを指定します。`class` と `className` のどちらでも使えます。標準入力には `-` を使います。

```sh
node scripts/export.mjs --from index.html account.html > mono.custom.css
node scripts/export.mjs --from src/Gallery.tsx src/Editor.jsx > src/mono.custom.css
```

文字列として書かれた `mono-` から始まるクラス名を拾います。コメント中のクラスも含む場合があります。動的なクラス名は完全な名前を列挙してください。入力コードを実行したり、外部へ送信したりする処理はありません。

たとえば、次の JSX から生成すると `mono-media-grid`、`mono-media-card`、`mono-cover` のスタイルと共通の設定だけが入ります。画面ごとに必要なファイルを指定し、生成した CSS をその画面からだけ読み込んでください。画像の URL と名前はアプリ側から渡します。

```jsx
export function Gallery({ images, view, onOpen }) {
  return (
    <div className="mono-media-grid" data-view={view}>
      {images.map(image => (
        <button key={image.id} type="button" className="mono-media-card" onClick={() => onOpen(image)}>
          <span className="mono-cover"><img src={image.url} alt="" loading="lazy" /></span>
          <span><strong>{image.name}</strong></span>
        </button>
      ))}
    </div>
  )
}
```

- `view` に `"grid"` または `"list"` を渡すと、同じ要素をグリッド表示とリスト表示で使えます。
- [星評価](https://s4na.github.io/design-system/#component/rating)はラジオボタンです。未評価の値は `0`、評価の値は `1` から `5` です。評価欄ごとに別の `name` を指定します。
- [タグ入力](https://s4na.github.io/design-system/#component/tag-field)の候補表示と編集には JavaScript を使います。操作を自分で実装する場合は CSS だけで済みます。付属の例を使う場合は、初期値を `tags`、候補を `suggestions` に渡し、`onChange` で変更後の配列を受け取れます。
- [素材ライブラリの単体 HTML](https://s4na.github.io/design-system/library.html) は必要な CSS と操作用の JavaScript を埋め込んでいます。読み込める形式は PNG、JPEG、WebP で、1 ファイルあたり 10 MiB までです。詳細画面では入力欄の外で左右の矢印キーを押すと、開いた時点の並び順で前後の画像に移れます。

## 見た目を変える

[Tokens](https://s4na.github.io/design-system/#tokens) で文字サイズ、余白、角丸、操作領域を調整し、プレビューに使った CSS をコピーできます。

クラスには `mono-`、CSS 変数には `--mono-` を付けています。既存のページ全体をリセットしません。次の例では背景色と文字色をページ全体に適用し、ボタンや入力欄の角を小さくします。読み込んだ CSS の後に書いてください。

```css
:root {
  --mono-radius: 0.25rem;
}

body {
  background: var(--mono-bg);
  color: var(--mono-fg);
  font-family: var(--mono-font);
}
```

- 初期設定はライトテーマです。`<html data-mono-theme="dark">` でダークテーマに切り替えられます。画面の一部にも `data-mono-theme="light"` または `"dark"` を指定できます。
- エラーにだけ赤を使い、理由や対処方法を文字で添えます。[入力エラーの例](https://s4na.github.io/design-system/#component/input)で確認できます。

## 画面幅に合わせて配置する

HTML の `head` に上の例のように `viewport` を指定します。部品は親要素の幅に合わせて配置が変わるため、PC のサイドバーのように狭い場所でも使えます。

| 用途 | 使い方 |
| --- | --- |
| [ページ全体](https://s4na.github.io/design-system/#component/container) | `mono-container` の最大幅を `--mono-content-max`、左右の余白を `--mono-gutter` で設定できます。 |
| [本文と補足欄](https://s4na.github.io/design-system/#component/split) | `mono-split` の本文と補足欄の基準幅は `--mono-main-min` と `--mono-aside` で調整します。間隔を含めて収まらない場合は縦に並びます。 |
| [アプリのサイドバー](https://s4na.github.io/design-system/#component/shell) | `mono-shell` が `42rem` 以下になるとサイドバーが隠れます。表示時の幅は `--mono-rail` で調整できます。 |
| [入力欄やカード](https://s4na.github.io/design-system/#component/grid) | `mono-grid` で囲むと、列の最小幅 `--mono-column-min`（初期値 `14rem`）を基準に列数が変わります。 |
| [画像の一覧](https://s4na.github.io/design-system/#component/media-grid) | `--mono-media-min` で最小列幅、`--mono-media-gap` で間隔を調整します。画像の縦横比には `--mono-aspect`、画像全体を収める場合は `--mono-fit: contain` を指定します。 |
| [プレビューと編集欄](https://s4na.github.io/design-system/#component/inspector) | `--mono-preview-min` と `--mono-panel-min` に間隔を加えた幅が収まらない場合は縦に並びます。 |
| [ボタン](https://s4na.github.io/design-system/#component/stack) | `mono-row mono-row--fill` で等幅に広げ、収まらなければ折り返します。折り返す基準は `--mono-item-min`（初期値 `10rem`）です。常に縦に並べる場合は `mono-stack` を使います。 |
| [項目名と値](https://s4na.github.io/design-system/#component/description) | `mono-description` の幅が `20rem` 以下になると、項目名の下に値を表示します。 |
| [列の多い表](https://s4na.github.io/design-system/#component/table) | `mono-table` を `mono-table-scroll` で囲むと表だけが横にスクロールします。表の最小幅は `--mono-table-min`（初期値 `32rem`）です。 |

PC では[導入ガイド](https://s4na.github.io/design-system/#guide)の「プレビューの幅を 320px にする」で、入力欄が縦に並ぶ様子を試せます。

## 開発と検証

実装項目と確認内容は [PLAN.md](PLAN.md) にまとめています。カタログは `site/` の静的ファイルで構成しています。カタログの検索やコピーには JavaScript を使います。ローカルで確認する場合は HTTP サーバーで配信し、[localhost:8000](http://localhost:8000/) を開きます。

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

部品を追加するときは、次の規約に従います。

- [site/mono.css](site/mono.css) では、スタイルの直前に `/* @part button */` のようなコメントを行頭から 1 行で書きます。`mono-` を除いたクラス名を指定し、組み合わせて使うスタイルには `/* @part table-scroll table */` のように複数の名前を並べます。この場合は両方のクラスを使うときだけ出力します。次の `@part` までのルールをまとめて書き出すので、関連するメディアクエリも同じ範囲に置きます。
- [site/catalog.js](site/catalog.js) または [site/modern.js](site/modern.js) に部品の ID、使い方、HTML を追加します。使用例の HTML はプレビュー、コピー、CSS の抽出に使うため、必要なクラス名を明記します。
- アイコンは [site/icons.js](site/icons.js) の図形を再利用し、コピー用 HTML と単体画面には必要な SVG だけを埋め込みます。アイコンだけのボタンは、ボタンに操作名を示す `aria-label`、SVG に `aria-hidden="true"` を指定します。外部のアイコンを追加・更新するときは、[SVG の検査と更新手順](AGENTS.md)に従ってください。

Node.js 22.12 以降と Chrome を用意し、次のコマンドで検証します。必要に応じて環境変数 `CHROME` にブラウザーの実行ファイルを指定してください。

```sh
node scripts/check.mjs
```

全体版と部品ごとに生成した CSS の外部参照やライセンス、使用例に必要なクラスと変数を確認します。Chrome では幅 320px、768px、1280px でカタログと 10 種類の画面例を表示し、折り返しやテーマの切り替え、検索結果が詳細から一覧に戻っても残ることを検証します。表示中の操作要素にラベルがない場合、ID が重複している場合、ラベルや ARIA 属性、ポップオーバーの参照先が存在しない場合も検査に失敗します。

### Safari・Firefox と操作の回帰テスト

追加の検証には Node.js 24.22.1 以降の 24 系を推奨します。テスト用パッケージは `scripts/browser/` 内だけにインストールします。上記の Chrome 検証や CSS の生成には不要です。

```sh
npm ci --prefix scripts/browser --ignore-scripts
scripts/browser/node_modules/.bin/playwright install --with-deps firefox webkit
node scripts/check.mjs firefox
node scripts/check.mjs webkit
```

macOS では同じ `npm ci` の後、Safari の「開発」メニューでリモートオートメーションを許可し、`node scripts/check.mjs safari` を実行します。

| 対象 | 自動で確認する内容 |
| --- | --- |
| Chrome、Safari、Firefox、WebKit | 320・768・1280px で全 88 種類・135 例と単体画面 10 件を確認します。部品や使用例が減った場合や表示を確認できなかった場合も失敗します。 |
| Firefox、WebKit | キーボードで検索を開き、Tab、Escape、矢印キー、Enter でフォーカスの移動と復帰、ページ遷移を確認します。Space でチェックボックスを操作します。Discover ではドラッグの方向と取り消し、矢印キー、動きを減らす設定を検証します。 |
| Firefox | 全使用例に `mono.css` を適用し、ライト・ダーク両テーマで axe-core の WCAG 2.0〜2.2 A・AA に対応する自動検査を実行します。 |
| WebKit のタッチ端末設定 | 画面例をタップして開閉し、下書きとスクロール位置の保持、横向きでの操作、スイッチのラベルの高さと有効・無効時の反応を確認します。Discover ではダブルタップと画面を開き直した後の選択を検証します。 |

Safari は macOS の実ブラウザーで検証します。iPhone 実機のソフトウェアキーボードや読み上げの確認は別途必要です。自動検査だけで WCAG への適合は判断できません。

[GitHub Actions](.github/workflows/ci.yml) は PR と `main` の更新時に全ブラウザーの検証と `actionlint`、`ghalint` を実行します。`node scripts/pages.mjs <新しい出力先>` で配信用のファイルを生成します。各画面には必要な CSS だけを埋め込み、部品ごとの CSS は `css/` に出力します。`main` ですべての検証に成功すると生成したファイルが GitHub Pages に公開されます。

## ライセンス

Mono は [MIT ライセンス](LICENSE) で配布しています。部品を選んで生成した CSS や単体 HTML を再配布する場合も、著作権表示とライセンス文を残してください。

Composer とチャット画面の送信ボタンには、Tailwind Labs の [Heroicons](https://github.com/tailwindlabs/heroicons)（MIT）を使っています。`24/outline/arrow-up.svg` から矢印の座標だけを取り込み、線幅を 1.5 から 2.5 に変更しました。開発時に使うバージョンは [scripts/icons/package.json](scripts/icons/package.json) で固定しています。

送信アイコンを含む HTML を再配布するときは、Heroicons の著作権表示とライセンス文も残してください。[Mono と Heroicons のライセンス全文](site/licenses.txt)を確認できます。
