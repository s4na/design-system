# Mono Design System

[カタログ](https://s4na.github.io/design-system/) · [導入ガイド](https://s4na.github.io/design-system/#guide) · [デザイントークン](https://s4na.github.io/design-system/#tokens) · [CSS を選ぶ](https://s4na.github.io/design-system/#customize) · [全体版 CSS](https://s4na.github.io/design-system/mono.css)

Mono は白と黒を基調にしたレスポンシブなデザインシステムです。ボタンやフォームからチャットの入力欄、コマンドパレットまで、54 種類の部品を収録しています。HTML から CSS を 1 ファイル読み込むだけで使えます。JavaScript、外部フォント、パッケージのインストール、ビルドは不要です。

## 5 つの画面例を試す

| 画面 | 試せる操作 |
| --- | --- |
| [チャット](https://s4na.github.io/design-system/#patterns/chat) | メモや添付したテキストをチェックリストに変換します。途中で止めたり、再編集したり、会話を Markdown で保存したりできます。 |
| [受信トレイ](https://s4na.github.io/design-system/#patterns/inbox) | 未読の通知だけを表示し、詳細を開いて既読と未読を切り替えます。スマートフォンでは一覧と詳細を別々に表示します。 |
| [カンバン](https://s4na.github.io/design-system/#patterns/board) | タスクを追加し、担当者を変更します。ドラッグでカードを移動できるほか、編集画面からも進捗を変更できます。 |
| [ファイル管理](https://s4na.github.io/design-system/#patterns/files) | ファイルを選択して検索や並べ替えを試せます。画面内で `⌘ K` または `Ctrl K` を押すと操作を検索できます。ファイルの内容は読み取りません。 |
| [設定](https://s4na.github.io/design-system/#patterns/settings) | プロフィールの編集や入力エラーの表示、通知のオン・オフを試せます。実際の通知は届きません。 |

画面例はブラウザー内の JavaScript で動きます。入力内容やファイルは外部に送信せず、再読み込みすると初期状態に戻ります。チャットは改行や読点でメモを区切って整形します。AI や外部 API は使いません。

PC では画面例の上にある端末アイコンから、表示領域いっぱいの幅、タブレット幅（768px）、スマートフォン幅（390px）を試せます。

「単体 HTML を保存」で、必要な CSS と JavaScript を含む HTML をダウンロードできます。「コード」から同じ内容をコピーして使えます。どちらも HTML だけで動きます。

## 使い始める

[全体版の mono.css](https://s4na.github.io/design-system/mono.css) を保存し、同じフォルダーの HTML から読み込みます。

```html
<!doctype html>
<html lang="ja">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Mono の使用例</title>
    <link rel="stylesheet" href="./mono.css">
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

試すだけなら、`href="https://s4na.github.io/design-system/mono.css"` でも読み込めます。配信内容は `main` の更新に合わせて変わるため、同じバージョンを使い続けたい場合はファイルを保存してください。

## 必要な部品だけを使う

[CSS を選ぶ](https://s4na.github.io/design-system/#customize)で使う部品にチェックを入れると、ファイルサイズと生成コマンドが表示されます。「CSS を保存」で `mono.custom.css` を保存し、上の例の `href` を `./mono.custom.css` に変えてください。1 種類だけなら部品の詳細ページから「この部品の CSS」で保存できます。

リポジトリのルートから Node.js 22.12 以降で同じ CSS を生成できます。最初のコマンドで部品の ID を確認し、次のコマンドで上の通知設定に使う 2 種類を書き出します。

```sh
node scripts/export.mjs --list
node scripts/export.mjs card switch > mono.custom.css
```

出力には選んだ部品の使用例で使うクラス、その部品のバリエーション、必要な CSS 変数が含まれます。各部品の CSS を別々に読み込むと共通の設定が重複するので、複数使う場合はまとめて生成してください。

## 見た目を変える

クラスには `mono-`、CSS 変数には `--mono-` を付けています。既存のページ全体をリセットしません。次の例では背景色と文字色をページ全体に適用し、ボタンや入力欄の角を小さくします。`mono.css` の後に書いてください。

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

- [site/mono.css](site/mono.css) では、スタイルの直前に `/* @part button */` のようなコメントを行頭から 1 行で書きます。`mono-` を除いたクラス名を指定し、組み合わせて使うスタイルには `/* @part task avatar */` のように複数の名前を並べます。この場合は両方のクラスを使うときだけ出力します。次の `@part` までのルールをまとめて書き出すので、関連するメディアクエリも同じ範囲に置きます。
- [site/catalog.js](site/catalog.js) または [site/modern.js](site/modern.js) に部品の ID、使い方、HTML を追加します。使用例の HTML はプレビュー、コピー、CSS の抽出に使うため、必要なクラス名を明記します。

Node.js 22.12 以降と Chrome を用意し、次のコマンドで検証します。必要に応じて環境変数 `CHROME` にブラウザーの実行ファイルを指定してください。

```sh
node scripts/check.mjs
```

全体版と部品ごとに生成した CSS の外部参照やライセンス、使用例に必要なクラスと変数を確認します。Chrome では幅 320px、768px、1280px でカタログと 5 つの画面例を表示し、折り返しやテーマの切り替え、ページ遷移を検証します。

[GitHub Actions](.github/workflows/ci.yml) は PR と `main` の更新時にこの検証と `actionlint`、`ghalint` を実行します。`main` で検証に成功すると `site/` が GitHub Pages に公開されます。

## ライセンス

[MIT ライセンス](LICENSE) です。部品を選んで生成した CSS や単体 HTML を再配布する場合も、著作権表示とライセンス文を残してください。
