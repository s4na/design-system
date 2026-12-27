const artwork = `<svg viewBox="0 0 180 120" aria-hidden="true">
    <rect width="180" height="120" fill="#111"/>
    <circle cx="90" cy="60" r="48" fill="#ddd"/>
    <circle cx="109" cy="50" r="38" fill="#111"/>
  </svg>`
const cover = `<span class="mono-cover">
  ${artwork}
</span>`
const card = `<article class="mono-media-card">
  ${cover}
  <div><strong>Moon</strong><small>ポスター · 2026</small></div>
</article>`
const blocks = `<div class="mono-cover">01</div>
  <div class="mono-cover">02</div>
  <div class="mono-cover">03</div>`
const grid = `<div class="mono-media-grid" style="--mono-media-min: 9rem">
  ${blocks}
</div>`
const inspector = `<div class="mono-inspector">
  ${cover}
  <div>
    <strong>Moon</strong>
    <p>夜の空をテーマにしたポスターです。</p>
  </div>
</div>`

export function mediaParts(part) {
  const group = 'コレクション'
  return [
    part('media-grid', 'Media Grid', '画像の一覧・列幅の調整', group,
      '列の最小幅を --mono-media-min で設定します。空いている列も確保するので、検索結果が 1 件になっても画像の幅が変わりません。data-view="list" で 1 列にし、Media Card の画像を左に寄せられます。', {
        複数列: grid,
        リスト: `<div class="mono-media-grid" data-view="list">
  ${card}
</div>`,
      }, grid.replace('9rem', '3rem')),
    part('media-card', 'Media Card', '画像と説明のカード', group,
      '先頭の子要素に画像、最後の子要素に説明を置きます。全体を押せるようにする場合は、カード自体をリンクやボタンにします。カード内に別の操作がある場合は article を使います。', {
        基本: card,
        リンク: `<a class="mono-media-card" href="#patterns/library">
  ${cover}
  <span><strong>素材ライブラリを開く</strong><small>画像を選ぶ</small></span>
</a>`,
      }, card),
    part('cover', 'Cover', '画像・動画のサムネイル', group,
      '画像を読み込む前に表示領域を確保します。縦横比は --mono-aspect、写真や動画全体を収めるときは --mono-fit: contain を指定します。読み込みに失敗したときは、アプリ側で画像を説明文に置き換えます。', {
        基本: cover,
        正方形: cover.replace('class="mono-cover"', 'class="mono-cover" style="--mono-aspect: 1"'),
        読み込み中: '<span class="mono-cover" role="status">画像を読み込み中…</span>',
        エラー: '<span class="mono-cover" data-state="error">画像を表示できません</span>',
      }),
    part('facets', 'Facets', '複数の絞り込み条件', group,
      '選択中の条件を aria-pressed で示します。ボタンを押したときの状態変更とデータの絞り込みは、素材ライブラリの実装を参照してください。', {
        選択: `<div class="mono-facets" role="group" aria-label="カテゴリ">
  <button type="button" aria-pressed="true">写真</button>
  <button type="button" aria-pressed="false">図版</button>
  <button type="button" aria-pressed="false">ロゴ</button>
</div>`,
      }),
    part('queue', 'Queue', '処理の進捗とエラー', group,
      '処理した件数は progress の value、合計は max で示します。エラーの行には、対象の名前と次にできる操作を添えます。', {
        進捗: `<section class="mono-queue" aria-label="画像の読み込み">
  <div role="status"><strong>読み込み中</strong><span>6 / 10</span></div>
  <progress aria-label="読み込んだ件数" value="6" max="10"></progress>
</section>`,
        エラー: `<section class="mono-queue" aria-label="処理結果">
  <div data-state="error" role="alert">
    <span>poster.tif を読み込めません。PNG または JPEG を選んでください。</span>
  </div>
</section>`,
      }),
    part('inspector', 'Inspector', 'プレビューと詳細の編集', group,
      'プレビューと編集欄を横に並べます。親要素の幅が足りないと自動で縦に並びます。左右の最小幅は --mono-preview-min と --mono-panel-min で変更できます。', {
        詳細: inspector,
        編集: `<div class="mono-inspector">
  ${cover}
  <label>説明<textarea class="mono-input" rows="4">月の満ち欠け</textarea></label>
</div>`,
      }, inspector),
  ]
}
