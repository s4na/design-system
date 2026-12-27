const compact = '<span class="mono-rating mono-rating--compact" role="img" aria-label="5段階中4">★★★★☆</span>'

export function ratingParts(part) {
  return [
    part('rating', 'Rating', '星評価・5段階評価', '入力',
      '星を押すか、矢印キーで評価を選びます。「解除」を選ぶと未評価（値は 0）に戻ります。評価欄が複数ある場合は、欄ごとに異なる name を指定してください。', {
        基本: `<div class="mono-rating" role="radiogroup" aria-label="評価（5段階）">
  <label><input type="radio" name="rating" value="0" aria-label="解除（未評価）" checked>解除</label>
  <label><input type="radio" name="rating" value="1" aria-label="星1つ"><span aria-hidden="true"></span></label>
  <label><input type="radio" name="rating" value="2" aria-label="星2つ"><span aria-hidden="true"></span></label>
  <label><input type="radio" name="rating" value="3" aria-label="星3つ"><span aria-hidden="true"></span></label>
  <label><input type="radio" name="rating" value="4" aria-label="星4つ"><span aria-hidden="true"></span></label>
  <label><input type="radio" name="rating" value="5" aria-label="星5つ"><span aria-hidden="true"></span></label>
</div>`,
        表示のみ: compact,
      }, compact),
  ]
}
