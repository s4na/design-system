export function calendarParts(part) {
  return [
    part('calendar', 'Calendar', 'カレンダー・日付選択', '日程',
      '日付を表に並べます。枠は今日、点は予定のある日を示します。日付を選ぶ場合は time を button に置き換え、選択中の日に aria-pressed="true" を付けます。', {
        週間: `<table class="mono-calendar" aria-label="2026年6月の第2週">
  <thead>
    <tr><th>日</th><th>月</th><th>火</th><th>水</th><th>木</th><th>金</th><th>土</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><time datetime="2026-06-07">7</time></td>
      <td><time datetime="2026-06-08" data-event aria-label="8日 予定あり">8</time></td>
      <td><time datetime="2026-06-09" aria-current="date">9</time></td>
      <td><time datetime="2026-06-10">10</time></td>
      <td><time datetime="2026-06-11" data-event aria-label="11日 予定あり">11</time></td>
      <td><time datetime="2026-06-12">12</time></td>
      <td><time datetime="2026-06-13">13</time></td>
    </tr>
  </tbody>
</table>`,
      }),
    part('date-tile', 'Date Tile', '日付の見出し', '日程',
      '月と日を縦に並べます。datetime に年を含め、読み上げ用のラベルにも年月日を指定します。', {
        基本: `<time class="mono-date-tile" datetime="2026-06-09" aria-label="2026年6月9日">
  <span>6月</span>
  <strong>9</strong>
</time>`,
      }),
    part('event', 'Event', '予定カード', '日程',
      '予定の時間と名前を組み合わせます。タップして詳細を開く場合は、article を button に変更します。', {
        時間指定: `<article class="mono-event">
  <span><time>10:00</time> – <time>10:30</time></span>
  <strong>表紙案のレビュー</strong>
</article>`,
        終日: `<article class="mono-event">
  <span>終日</span>
  <strong>休館日</strong>
</article>`,
      }),
    part('time-range', 'Time Range', '開始時刻と終了時刻', '日程',
      '幅が狭いときは開始と終了を縦に並べます。終了時刻が開始時刻より後かどうかは、保存時にアプリ側で確認します。', {
        基本: `<div class="mono-time-range">
  <label class="mono-field">開始
    <input class="mono-input" type="time" name="start" value="10:00" required>
  </label>
  <label class="mono-field">終了
    <input class="mono-input" type="time" name="end" value="10:30" required>
  </label>
</div>`,
      }),
  ]
}

export function dashboardParts(part) {
  return [
    part('metric', 'Metric', '指標と集計値', 'データ',
      '指標の名前と集計値を組み合わせます。集計期間や単位は数値の近くに添えます。', {
        基本: `<div class="mono-metric">
  <span>閲覧数</span>
  <strong>26,410</strong>
  <small>直近 4 週間</small>
</div>`,
      }),
    part('trend', 'Trend', '増減率', 'データ',
      '比較期間を明示し、増減の向きは符号と矢印で伝えます。比較対象がゼロの場合は率を計算せず「比較不可」と表示します。', {
        増加: '<span class="mono-trend">+12.5%（前週比）</span>',
        減少: '<span class="mono-trend mono-trend--down">−4.2%（前週比）</span>',
        横ばい: '<span class="mono-trend mono-trend--flat">0%（前週比）</span>',
      }),
    part('bars', 'Bar Chart', '棒グラフ', 'データ',
      '共通の上限に対する割合を --mono-value に指定します。読み上げ用に数値を添えます。ダッシュボードでは各棒をボタンにして週ごとの値を確認できます。', {
        基本: `<div class="mono-bars" role="img" aria-label="月曜から金曜の注文数は順に 4、6、5、9、8 件">
  <i style="--mono-value:40%"></i>
  <i style="--mono-value:60%"></i>
  <i style="--mono-value:50%"></i>
  <i style="--mono-value:90%"></i>
  <i style="--mono-value:80%"></i>
</div>`,
      }),
    part('sparkline', 'Sparkline', '推移を示す折れ線', 'データ',
      '一覧の中で値の推移を示します。比較する行の目盛りをそろえ、数値も読み上げられるようにします。', {
        基本: `<svg class="mono-sparkline" viewBox="0 0 96 32" role="img" aria-label="月ごとの注文数は 5、14、10、24、18、28 件">
  <polyline points="0,27 19,18 38,22 57,8 76,14 96,4"/>
</svg>`,
      }),
    part('sort', 'Sort Header', '表の並べ替え', 'データ',
      '列見出しのボタンで順序を切り替えます。並べ替えの基準になっている見出しだけに aria-sort を設定します。', {
        基本: `<table class="mono-table" aria-label="記事別の閲覧数">
  <thead>
    <tr>
      <th scope="col">記事</th>
      <th scope="col" aria-sort="descending">
        <button class="mono-sort" type="button">閲覧数</button>
      </th>
    </tr>
  </thead>
  <tbody>
    <tr><td>制作日誌</td><td>820</td></tr>
    <tr><td>編集後記</td><td>540</td></tr>
  </tbody>
</table>`,
      }, '<div aria-hidden="true"><button type="button" class="mono-sort">閲覧数</button></div>'),
    part('bulk', 'Bulk Actions', '選択と一括操作', 'データ',
      '選択件数と、選択した項目に対する操作をまとめます。全件の選択と表示中のページの選択は区別します。', {
        基本: `<div class="mono-bulk" role="group" aria-label="選択した記事">
  <strong role="status">3 件選択</strong>
  <button type="button" class="mono-button mono-button--small mono-button--ghost">解除</button>
  <button type="button" class="mono-button mono-button--small">CSV 保存</button>
</div>`,
      }),
  ]
}
