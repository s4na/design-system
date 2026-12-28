# Mono の開発ルール

## 外部の SVG アイコン

- 実行時の依存はゼロに保つ。既存の図形は `site/icons.js` から再利用する。外部アイコンを使うときは、公式の配布元、対象ファイル、版、著作権表示とライセンスを確認する。出典が不明な図形やロゴは使わない。
- 現在の対象は Heroicons の `24/outline/arrow-up.svg` だけ。元の SVG を貼り付けたり、ブラウザーに読み込ませたりしない。`scripts/icons/arrow.mjs` でファイル全体が確認済みの形式に一致することを確かめ、必要な座標だけを数値に変換する。範囲と形を検査し、Mono 側の固定の描画命令と属性で SVG を組み立てる。
- 文字、コメント、メタデータ、文字参照、DOCTYPE、スクリプト、イベント属性、スタイル、外部参照、埋め込みデータ、想定外の要素・属性・描画命令が一つでもあれば、書き込み前に中止する。不要な部分を削って残りを通さない。形式や対象を増やす場合は、許可する構造と数値の範囲を図形ごとに限定し、拒否する例をテストに追加する。
- パッケージ内のコードを実行しない。`node_modules`、元の SVG、アイコン一式を配布物に含めない。ボタンには操作名を付け、装飾用の SVG は `aria-hidden="true"` とする。

## Dependabot の更新 PR を確認する

[Dependabot](.github/dependabot.yml) は週に一度、公開から 7 日以上たった通常のバージョン更新を提案する。自動マージはしない。

1. [公式リリース](https://github.com/tailwindlabs/heroicons/releases) と PR の差分を照合する。`scripts/icons/` の開発用依存が固定版の `heroicons` だけであること、npm 公式レジストリの URL、SHA-512 の整合性情報、ライセンスを確認する。
2. リポジトリのルートで次を実行する。パッケージを取得する前に設定を検査する。

   ```sh
   node scripts/icons/check-source.mjs
   node --test scripts/icons/arrow.test.mjs
   npm ci --prefix scripts/icons --ignore-scripts --no-bin-links --no-audit --no-fund
   node scripts/icons/sync.mjs
   ```

3. 座標が変わった場合は、公式の同じ版の SVG と照合する。変更を採用するときだけ `node scripts/icons/sync.mjs --write` を実行し、`site/icons.js` と `site/chat.html` の差分を確認する。検査に失敗した場合は原因を調べ、検査を無効にしない。
4. ライセンスが変わったら再配布条件を確認する。文面は自動で取り込まない。README、[Pages のライセンス全文](site/licenses.txt)、導入ガイド、コピー用 HTML、単体チャットの表記を揃える。Mono の [LICENSE](LICENSE) は維持する。
5. `node scripts/icons/sync.mjs` と `node scripts/check.mjs` を実行する。スマホと PC の両テーマで送信前、送信可能時、停止時を確認する。GitHub Actions の `icons` と各ブラウザーの検査が通ったことを確認してからマージする。
