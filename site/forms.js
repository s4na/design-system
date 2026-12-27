export function formParts(part) {
  return [
    part('steps', 'Steps', '入力の進み具合', '入力',
      '現在の手順に aria-current="step" を付けます。完了した手順には data-done を設定します。', {
        基本: `<ol class="mono-steps" aria-label="設定の手順">
  <li data-done>基本</li>
  <li aria-current="step">詳細</li>
  <li>確認</li>
</ol>`,
      }),
    part('option-card', 'Option Card', '説明付きの選択肢', '入力',
      '選択肢の違いを短く説明します。全体をラベルにすると、どこを押しても選択できます。', {
        単一選択: `<fieldset class="mono-field">
  <legend>利用範囲</legend>
  <label class="mono-option-card">
    <input name="scope" type="radio" value="self" checked>
    <span>個人<small>自分だけで管理します。</small></span>
  </label>
  <label class="mono-option-card">
    <input name="scope" type="radio" value="team">
    <span>チーム<small>複数人で作業します。</small></span>
  </label>
</fieldset>`,
        複数選択: `<label class="mono-option-card">
  <input type="checkbox" name="weekly">
  <span>週次レポート<small>毎週月曜日に受け取る</small></span>
</label>`,
      }, '<label class="mono-option-card"><input type="radio" checked><span>チーム<small>複数人で作業します。</small></span></label>'),
    part('input-group', 'Input Group', '単位・接頭辞付き入力', '入力',
      '単位を入力欄のそばに固定し、入力値には含めません。ラベルでも単位が分かるようにします。', {
        人数: `<label class="mono-input-group">
  <input type="number" min="1" value="5" aria-label="参加人数">
  人
</label>`,
        金額: `<label class="mono-input-group">
  ¥
  <input type="number" min="0" step="1" aria-label="金額（円）" placeholder="0">
</label>`,
      }),
    part('count', 'Character Count', '文字数・上限', '入力',
      '文字数を上限と並べて表示します。上限を超えたら data-over を付け、修正方法を示します。', {
        基本: `<label class="mono-field">
  <span class="mono-row">タイトル <span class="mono-count">3 / 40</span></span>
  <input class="mono-input" value="計画書" oninput="const count = this.parentElement.querySelector('.mono-count')
    const length = Array.from(this.value).length
    count.textContent = length + ' / 40'
    count.toggleAttribute('data-over', length > 40)">
</label>`,
        上限超過: '<span class="mono-count" data-over>42 / 40　あと 2 文字減らしてください。</span>',
      }),
    part('tags', 'Tags', 'タグの追加・削除', '入力',
      '選択した項目を並べます。削除するときは次の削除ボタンか入力欄へフォーカスを戻します。', {
        基本: `<ul class="mono-tags" aria-label="タグ">
  <li>企画</li>
  <li>デザイン</li>
  <li>開発</li>
</ul>`,
      }),
    part('error-list', 'Error Summary', '入力エラーの一覧', 'フィードバック',
      '送信時に問題がある項目をまとめ、先頭にフォーカスを移します。フォームの例では各メッセージから修正箇所に移動できます。', {
        基本: `<div class="mono-error-list" role="alert" tabindex="-1">
  <strong>入力を確認してください</strong>
  <ul>
    <li>プロジェクト名を入力してください。</li>
    <li>人数は 2 人以上にしてください。</li>
  </ul>
</div>`,
      }),
  ]
}
