# Mono Design System

[カタログ](https://s4na.github.io/design-system/) · [導入ガイド](https://s4na.github.io/design-system/#guide) · [デザイントークン](https://s4na.github.io/design-system/#tokens) · [CSS を入手](https://s4na.github.io/design-system/mono.css)

Mono は HTML と CSS で使えるモノクロのデザインシステムです。ボタン、フォーム、ナビゲーション、表、レスポンシブグリッドなど、27 種類の部品を収録しています。配布物は [mono.css](site/mono.css) だけです。JavaScript、外部フォント、パッケージのインストール、ビルドは不要です。

## 使い始める

`mono.css` を保存し、同じフォルダーの HTML から読み込みます。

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

試すだけなら、`href="https://s4na.github.io/design-system/mono.css"` でも読み込めます。この URL は `main` の更新に合わせて変わるため、同じバージョンを使い続けたい場合はファイルを保存してください。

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
| [入力欄やカード](https://s4na.github.io/design-system/#component/grid) | `mono-grid` で囲むと、列の最小幅 `--mono-column-min`（初期値 `14rem`）を基準に列数が変わります。 |
| [ボタン](https://s4na.github.io/design-system/#component/stack) | `mono-row mono-row--fill` で等幅に広げ、収まらなければ折り返します。折り返す基準は `--mono-item-min`（初期値 `10rem`）です。常に縦に並べる場合は `mono-stack` を使います。 |
| [項目名と値](https://s4na.github.io/design-system/#component/description) | `mono-description` の幅が `20rem` 以下になると、項目名の下に値を表示します。 |
| [列の多い表](https://s4na.github.io/design-system/#component/table) | `mono-table` を `mono-table-scroll` で囲むと表だけが横にスクロールします。表の最小幅は `--mono-table-min`（初期値 `32rem`）です。 |

PC では[導入ガイド](https://s4na.github.io/design-system/#guide)の「プレビューの幅を 320px にする」で、入力欄が縦に並ぶ様子を試せます。

## 開発と検証

カタログは `site/` の静的ファイルで構成しています。カタログの検索やコピーには JavaScript を使います。ローカルで確認する場合は HTTP サーバーで配信し、[localhost:8000](http://localhost:8000/) を開きます。

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

部品を追加する場合は `site/mono.css` にスタイルを、`site/catalog.js` に使い方と HTML を追加します。各使用例の HTML をプレビューとコピーの両方に使います。

Node.js 22 以降と Chrome を用意すると、次のコマンドで配布用 CSS の外部参照とライセンスを確認できます。さらに幅 320px、768px、1280px で使用例、折り返し、テーマの切り替え、ページ遷移を検証します。必要に応じて環境変数 `CHROME` にブラウザーの実行ファイルを指定してください。

```sh
node scripts/check.mjs
```

[GitHub Actions](.github/workflows/ci.yml) は PR と `main` の更新時にこの検証と `actionlint`、`ghalint` を実行します。`main` で検証に成功すると `site/` が GitHub Pages に公開されます。

## ライセンス

[MIT](LICENSE) です。再配布するときは `mono.css` 冒頭の著作権表示とライセンス文を残してください。
