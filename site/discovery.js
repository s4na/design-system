import { icon } from './icons.js'

// Keep the copyable snippets self-contained, including the artwork.
const scene = (sky, sun, land) => `<svg aria-hidden="true" viewBox="0 0 180 120">
    <rect width="180" height="120" fill="${sky}"/>
    <circle cx="106" cy="44" r="23" fill="${sun}"/>
    <path d="M0 96 55 45 102 84 140 62 180 93V120H0Z" fill="${land}"/>
  </svg>`
const dawn = scene('#ddd', '#fff', '#333')
const night = scene('#444', '#eee', '#111')
const frame = art => `<div class="mono-cover">${art}</div>`
const deck = `<div class="mono-swipe-deck" style="width: min(100%, 14rem)">
  <article class="mono-card" aria-current="true">${frame(dawn)}朝の湖</article>
  <article class="mono-card" inert>${frame(night)}月明かり</article>
</div>`
const progress = `<ol class="mono-story-progress" aria-label="3 件中 2 件目" style="width: 12rem">
  <li></li><li aria-current="step"></li><li></li>
</ol>`

export function discoveryParts(part) {
  return [
    part('swipe-deck', 'Swipe Deck', 'マッチング・左右スワイプ', 'コレクション',
      '手前のカードに aria-current="true"、背面に inert を指定します。スワイプの判定には JavaScript を使います。Discover の initSwipeDeck に左右の操作を渡し、ボタンからも同じ処理を呼び出します。', {
        基本: `<div class="mono-stack">
  ${deck}
  <div class="mono-row">
    <button type="button" class="mono-button mono-button--outline">スキップ</button>
    <button type="button" class="mono-button">いいね</button>
  </div>
</div>`,
      }, deck),
    part('reel', 'Reel', 'ショート動画・写真の縦送りフィード', 'コレクション',
      '上下にスクロールすると、1 件ずつ表示位置が揃います。高さは --mono-reel-height で指定します。動画を使う場合は再生と一時停止のボタンを用意し、表示を切り替えたら再生を止めます。', {
        縦送り: `<div class="mono-reel" role="region" aria-label="風景画" tabindex="0"
  style="--mono-reel-height: 10rem; width: min(100%, 15rem)">
  <div class="mono-cover" role="img" aria-label="朝の山">${dawn}</div>
  <div class="mono-cover" role="img" aria-label="夜の山">${night}</div>
</div>`,
      }, `<div class="mono-reel" style="--mono-reel-height: 6rem; width: 9rem">${frame(dawn)}${frame(night)}</div>`),
    part('reaction', 'Reaction', 'いいね・ブックマーク・保存', '入力',
      'ボタンのラベルはそのままで、選択状態に合わせて aria-pressed を切り替えます。アイコンだけを表示するときは aria-label で操作を説明します。', {
        いいね: `<button type="button" class="mono-reaction" aria-pressed="false">
  ${icon('heart', 20)} いいね
</button>`,
        保存済み: `<button type="button" class="mono-reaction" aria-label="あとで見る" aria-pressed="true">
  ${icon('bookmark', 20)}
</button>`,
      }),
    part('stories', 'Stories', 'ストーリー一覧・横スクロール', 'ナビゲーション',
      '丸いサムネイルにタイトルを添え、現在の項目に aria-current="true" を指定します。サイズは --mono-story-size で変更できます。', {
        一覧: `<div class="mono-stories" role="group" aria-label="風景を選ぶ">
  <button type="button" aria-current="true">${dawn}朝の湖</button>
  <button type="button">${night}月明かり</button>
</div>`,
      }),
    part('story-progress', 'Story Progress', 'ストーリーの進み具合', 'フィードバック',
      '項目の数だけ li を並べます。表示中の項目に aria-current="step" を付け、何件目かを aria-label にも書きます。色と横幅は親要素に合わせられます。', {
        途中: progress,
        最後: progress.replace('2 件目', '3 件目').replace('<li aria-current="step"></li><li></li>', '<li></li><li aria-current="step"></li>'),
      }),
  ]
}
