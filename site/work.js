export function workParts(part) {
  return [
    part('completion', 'Completion', '完了件数と進捗バー', 'フィードバック',
      '完了件数を value、総件数を max に指定します。進捗が変わったら、表示する件数と読み上げ用の aria-valuetext も更新します。総件数が 0 のときはバーを省きます。', {
        基本: `<label class="mono-completion">
  <span>完了</span>
  <strong aria-hidden="true">3 / 5</strong>
  <progress class="mono-progress" value="3" max="5" aria-valuetext="5件中3件完了"></progress>
</label>`,
        完了: `<div class="mono-completion">
  <span>確認済み</span>
  <strong aria-hidden="true">12 / 12</strong>
  <progress class="mono-progress" aria-label="確認済みの項目"
    value="12" max="12" aria-valuetext="12件すべて確認済み"></progress>
</div>`,
        対象なし: `<span class="mono-completion">
  <span>確認する項目</span>
  <strong>対象なし</strong>
</span>`,
      }),
    part('view-tabs', 'View Tabs', 'ビューの切り替え・横スクロール', 'ナビゲーション',
      '矢印キーで選べます。幅が足りないときはタブの列だけを横にスクロールできます。ラジオボタンはグループごとに name を変え、change イベントで表示を切り替えます。role="tablist" の直下に button（role="tab"）を置く場合は、各タブとパネルを関連付けてください。矢印キーでの移動、aria-selected と tabindex の更新、パネルの切り替えはアプリ側で実装します。', {
        基本: `<div class="mono-view-tabs" role="radiogroup" aria-label="表示形式">
  <label><input type="radio" name="view" value="list" checked>リスト</label>
  <label><input type="radio" name="view" value="board">ボード</label>
  <label><input type="radio" name="view" value="calendar">カレンダー</label>
</div>`,
        件数付き: `<div class="mono-view-tabs" role="radiogroup" aria-label="表示する項目">
  <label><input type="radio" name="filter" value="all" checked>すべて <small>18件</small></label>
  <label><input type="radio" name="filter" value="mine">自分の担当 <small>6件</small></label>
  <label><input type="radio" name="filter" value="today">今日が締切 <small>2件</small></label>
  <label><input type="radio" name="filter" value="review">確認待ち <small>3件</small></label>
  <label><input type="radio" name="filter" value="done">完了 <small>7件</small></label>
</div>`,
      }),
    part('status', 'Status', 'タスクの状態', '表示',
      '丸印の塗り分けに、状態を表す短い言葉を添えます。作業を始めたら mono-status--active、終えたら mono-status--done に切り替えます。', {
        基本: `<div class="mono-row">
  <span class="mono-status">未着手</span>
  <span class="mono-status mono-status--active">進行中</span>
  <span class="mono-status mono-status--done">完了</span>
</div>`,
      }),
    part('deadline', 'Deadline', '締切・期限超過', '日程',
      '締切日を time の datetime に指定します。利用者のタイムゾーンを基準にアプリ側で日付を比べ、当日や期限を過ぎた場合は文言とクラスを変更します。', {
        基本: '<time class="mono-deadline" datetime="2026-06-12">締切 6月12日</time>',
        当日: '<time class="mono-deadline mono-deadline--today" datetime="2026-06-09T17:00">本日 17:00 締切</time>',
        期限超過: '<time class="mono-deadline mono-deadline--overdue" datetime="2026-06-08">期限超過（6月8日締切）</time>',
      }),
    part('metadata', 'Metadata', '担当者や更新日などの補足情報', '表示',
      'カードや見出しの下に短い情報を並べます。項目名と値を 1 組ずつ div で囲むと、幅に合わせて組ごとに折り返します。', {
        基本: `<dl class="mono-metadata">
  <div><dt>担当</dt><dd>XX XX</dd></div>
  <div><dt>更新</dt><dd><time datetime="2026-06-09">6月9日</time></dd></div>
</dl>`,
        長い表示名: `<dl class="mono-metadata">
  <div><dt>担当</dt><dd>XXXXXXXXXXXXXXXXXXXXXXXX YYYYYYYYYYYYYYYYYYYYYYYY</dd></div>
  <div><dt>更新</dt><dd><time datetime="2026-06-09">6月9日</time></dd></div>
</dl>`,
        複数項目: `<dl class="mono-metadata">
  <div><dt>部署</dt><dd>編集部</dd></div>
  <div><dt>担当</dt><dd>WW WW</dd></div>
  <div><dt>連絡先</dt><dd>editorial-team@example.com</dd></div>
</dl>`,
      }),
  ]
}
