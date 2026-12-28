import { icon } from './icons.js'

const typing = '<span class="mono-typing" role="status" aria-label="応答中"><i></i><i></i><i></i></span>'
const thumbnail = label => `<button type="button" class="mono-button mono-button--outline">${label}</button>`
const open = (id, label) => `<button class="mono-button mono-button--outline" type="button" onclick="document.getElementById('${id}').showModal()">${label}</button>`

export function modernParts(part) {
  return [
    part('message', 'Message', 'メッセージ・吹き出し', 'チャット',
      '送信側を右、応答側を左に置きます。読み上げでも話者が分かるように名前を示します。', {
        応答: `<article class="mono-message">
  <span class="mono-avatar mono-avatar--sphere" aria-hidden="true"></span>
  <div class="mono-message-body">
    <strong>Mono</strong>
    <p>レビューの準備ができました。</p>
  </div>
</article>`,
        送信: '<div class="mono-message mono-message--self" aria-label="自分のメッセージ">更新内容を教えてください。</div>',
      }),
    part('composer', 'Composer', 'メッセージ入力・送信', 'チャット',
      '複数行の入力欄と送信操作をまとめます。送信先はアプリに合わせて設定してください。チャット画面の例には日本語の変換中に送信しない処理も含めています。', {
        基本: `<form class="mono-composer" method="post">
  <textarea name="message" rows="1" aria-label="メッセージ" placeholder="メッセージを入力…" required></textarea>
  <div class="mono-composer-tools">
    <button type="submit" class="mono-send" aria-label="送信">
      ${icon('up', 24, 2.5)}
    </button>
  </div>
</form>
<!--
Heroicons (24/outline/arrow-up.svg)
https://github.com/tailwindlabs/heroicons

MIT License

Copyright (c) Tailwind Labs, Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
-->`,
        応答中: `<div class="mono-composer">
  <textarea rows="1" aria-label="次のメッセージ" placeholder="次のメッセージを入力…"></textarea>
  <div class="mono-composer-tools">
    ${typing}
    <button type="button" class="mono-send" aria-label="停止">
      ${icon('stop', 24)}
    </button>
  </div>
</div>`,
      }),
    part('thread', 'Thread', '会話履歴・スレッド', 'チャット',
      '会話は古い順に追加します。role="log" で新着を伝え、過去の発言を読んでいる間は強制スクロールを避けます。', {
        基本: `<div class="mono-thread" role="log" aria-label="会話" tabindex="0">
  <div class="mono-message mono-message--self">次の作業は？</div>
  <div class="mono-message">
    <div class="mono-message-body"><strong>Mono</strong><p>表紙の確認です。</p></div>
  </div>
</div>`,
      }, `<div class="mono-thread"><div class="mono-message mono-message--self">Hello!</div>${typing}</div>`),
    part('typing', 'Typing Indicator', '入力中・応答待ち', 'チャット',
      '入力中の短い待ち時間を示します。応答が届いたら取り除きます。動きを減らす設定にも対応しています。', { 基本: typing }),
    part('suggestion', 'Suggestion', '入力候補・プロンプト', 'チャット',
      '次の操作や質問を短い文で示します。入力候補は編集できる状態で入力欄に追加し、利用者が確認してから送信します。', {
        基本: '<button type="button" class="mono-suggestion">議事録を整理する</button>',
      }),
    part('attachment', 'Attachment', '添付ファイル', 'チャット',
      '添付中のファイル名と削除操作を並べます。削除したときは送信データからも取り除きます。', {
        基本: `<div class="mono-attachment">
  <span>release-notes.md</span>
  <button type="button" class="mono-button mono-button--small mono-button--ghost" aria-label="添付を外す">${icon('close', 16)}</button>
</div>`,
      }),
    part('code-block', 'Code Block', 'コード・Markdown', 'チャット',
      '整形済みのテキストを表示します。入力されたコードを表示するときは textContent を使います。', {
        基本: `<pre class="mono-code-block" tabindex="0"><code>const theme = 'light'
console.log(theme)</code></pre>`,
      }),
    part('container', 'Container', '本文の最大幅・余白', '表示',
      '本文を中央に配置します。最大幅は --mono-content-max（初期値 80rem）、左右の余白は --mono-gutter で調整します。', {
        基本: `<div class="mono-container">
  <h2 class="mono-heading">プロジェクト</h2>
  <p class="mono-text">本文の幅と左右の余白をそろえます。</p>
</div>`,
        読み物: `<article class="mono-container" style="--mono-content-max: 40rem">
  <h2 class="mono-heading">リリースノート</h2>
  <p class="mono-text">長い文章には読みやすい行幅を設定します。</p>
</article>`,
      }),
    part('split', 'Split Layout', '本文と補足欄・2 カラム', '表示',
      '本文、補足欄の順に並べます。本文の基準幅 --mono-main-min と補足欄の基準幅 --mono-aside が間隔を含めて収まらない場合は、縦に並びます。', {
        基本: `<div class="mono-split">
  <section class="mono-card">プロジェクトの概要</section>
  <aside class="mono-card">担当者</aside>
</div>`,
      }, '<div class="mono-split" style="--mono-main-min: 6rem; --mono-aside: 5rem"><div class="mono-card">本文</div><div class="mono-card">補足</div></div>'),
    part('shell', 'App Shell', 'アプリの画面構成', 'アプリ',
      'サイドバーと本文を並べます。親要素の幅が 42rem 以下になるとサイドバーが隠れます。「ドロワー付き」で幅を切り替えると、狭い画面でメニューを開けます。', {
        基本: `<div class="mono-shell">
  <aside class="mono-sidebar">履歴</aside>
  <div class="mono-pane">
    <header class="mono-toolbar"><strong>プロジェクト</strong></header>
  </div>
</div>`,
        ドロワー付き: `<div class="mono-shell">
  <aside class="mono-sidebar">
    <a class="mono-link" href="#patterns/chat">会話履歴</a>
  </aside>
  <div class="mono-pane">
    <header class="mono-toolbar">
      <button type="button" class="mono-button mono-button--outline mono-drawer-trigger"
        aria-haspopup="dialog" onclick="document.getElementById('history-menu').showModal()">メニュー</button>
      <strong>ワークスペース</strong>
    </header>
  </div>
  <dialog class="mono-drawer" id="history-menu" aria-label="メニュー">
    <form class="mono-sidebar" method="dialog">
      <button class="mono-button mono-button--outline">閉じる</button>
      <a class="mono-link" href="#patterns/chat">会話履歴</a>
    </form>
  </dialog>
</div>`,
      }),
    part('nav', 'Sidebar Navigation', 'サイドバー・ナビゲーション', 'ナビゲーション',
      '現在開いている場所に aria-current="page" を付けます。', {
        基本: `<nav class="mono-nav" aria-label="ワークスペース">
  <a href="#patterns/chat" aria-current="page">チャット</a>
  <a href="#patterns/inbox">通知一覧</a>
  <a href="#patterns/settings">設定</a>
</nav>`,
      }),
    part('toolbar', 'Toolbar', 'ツールバー', 'アプリ',
      '見出しと、その画面で使う操作をまとめます。幅が足りない場合は見出しの末尾が省略されます。', {
        基本: `<header class="mono-toolbar">
  <strong>ワークスペース</strong>
  <a href="#patterns/settings" class="mono-button mono-button--small mono-button--outline">設定</a>
</header>`,
      }),
    part('drawer', 'Drawer', 'ドロワー・サイドパネル', 'ナビゲーション',
      '狭い画面で一覧や補助操作を開くときに使います。dialog の開閉には標準の showModal() と method="dialog" を使います。', {
        基本: `${open('side-panel', 'パネルを開く')}
<dialog class="mono-drawer" id="side-panel" aria-label="ワークスペース">
  <form method="dialog" class="mono-sidebar">
    <strong>ワークスペース</strong>
    <button class="mono-button mono-button--outline">閉じる</button>
  </form>
</dialog>`,
      }, thumbnail('パネルを開く')),
    part('segmented', 'Segmented Control', '表示の切り替え', 'アプリ',
      '互いに排他的な表示を切り替えます。矢印キーで移動できるラジオボタンを使います。', {
        基本: `<div class="mono-segmented" role="group" aria-label="期間">
  <label><input type="radio" name="period" checked>日</label>
  <label><input type="radio" name="period">週</label>
  <label><input type="radio" name="period">月</label>
</div>`,
      }),
    part('notification', 'Notification', '通知・未読', 'アプリ',
      '通知の要約と時刻を並べます。既読にしたら未読の印と読み上げ用のラベルを取り除きます。', {
        未読: `<a class="mono-notification" href="#patterns/inbox">
  <span class="mono-avatar mono-avatar--stripe" aria-hidden="true"></span>
  <span class="mono-notification-body">
    <strong>レビュー依頼</strong>
    <span>表紙案を確認してください。</span>
  </span>
  <time datetime="10:30">10:30</time>
  <span class="mono-unread" role="img" aria-label="未読"></span>
</a>`,
      }),
    part('empty', 'Empty State', '空の状態・結果なし', 'フィードバック',
      '表示できる項目がない理由と、必要に応じて次の操作を伝えます。', {
        基本: `<div class="mono-empty">
  ${icon('mail', 22)}
  <strong>未読の通知はありません</strong>
</div>`,
        検索: `<div class="mono-empty" role="status">
  <strong>一致するファイルがありません</strong>
  <span>別のキーワードをお試しください。</span>
</div>`,
      }),
    part('setting', 'Setting Row', '設定項目', 'アプリ',
      '設定名と操作を一行にまとめます。ラベル全体を押して切り替えられます。', {
        基本: `<label class="mono-setting">
  <span>メンションの通知</span>
  <span class="mono-switch"><input type="checkbox" role="switch" checked></span>
</label>`,
      }),
    part('dialog', 'Dialog', 'モーダル・ボトムシート', 'アプリ',
      '開くボタンと dialog を組み合わせます。mono-dialog--sheet を追加すると幅 30rem 以下で画面下に表示します。Esc キーでも閉じられます。', Object.fromEntries(
        ['中央', 'ボトムシート'].map((name, i) => [name, `${open('confirm', 'ダイアログを開く')}
<dialog class="mono-dialog${i ? ' mono-dialog--sheet' : ''}" id="confirm" aria-labelledby="dialog-title">
  <form method="dialog" class="mono-stack">
    <h2 class="mono-heading" id="dialog-title">確認</h2>
    <span>入力した内容を確認してください。</span>
    <button class="mono-button">戻る</button>
  </form>
</dialog>`])),
      thumbnail('ダイアログを開く')),
    part('toast', 'Toast', 'トースト・操作の結果', 'フィードバック',
      '短い完了通知に使います。画面下に固定するには mono-toast--floating を追加します。対応が必要なエラーは消えない位置に表示します。', {
        基本: `<div class="mono-toast" role="status">${icon('check', 16)} 変更を保存しました</div>`,
      }),
    part('board', 'Kanban Board', 'カンバン・進捗管理', 'アプリ',
      '列の最小幅は --mono-lane-min で調整します。初期値は 13rem です。ドラッグ以外でも進捗を変更できるようにします。', {
        基本: `<div class="mono-board">
  <section class="mono-lane">
    <header><strong>進行中</strong></header>
    <article class="mono-task"><strong>表紙を調整</strong><small>ＸＸＸ　ＸＸ</small></article>
  </section>
  <section class="mono-lane">
    <header><strong>完了</strong></header>
    <article class="mono-task"><strong>原稿を確認</strong><small>ＸＸＸＸ　ＸＸＸ</small></article>
  </section>
</div>`,
      }, '<article class="mono-task"><strong>表紙を調整</strong><small>ＸＸＸ　ＸＸ</small></article>'),
    part('dropzone', 'Dropzone', 'ファイル選択・ドロップ', '入力',
      'ファイル選択ダイアログとドロップの両方で使えます。ファイル画面の例では選択内容を一覧で確認できます。', {
        基本: `<label class="mono-dropzone">
  <input type="file" multiple>
  ${icon('plus', 20)}
  ファイルを選択
</label>`,
      }),
    part('file', 'File Item', 'ファイル情報', 'アプリ',
      '形式、ファイル名、サイズを表示します。末尾に削除ボタンなどを追加できます。', {
        基本: `<div class="mono-file">
  <span>SVG</span>
  <span><strong>cover.svg</strong><small>240 KB</small></span>
</div>`,
      }),
    part('command', 'Command Palette', 'コマンドパレット・操作一覧', 'アプリ',
      '操作を選ぶダイアログです。キーボード操作や検索、実際にコマンドを実行する例はファイル画面にあります。', {
        基本: `${open('commands', 'コマンドを選ぶ')}
<dialog class="mono-dialog" id="commands" aria-label="操作">
  <form class="mono-command" method="dialog">
    <button value="open">開く</button>
    <button value="save">保存する</button>
    <button value="cancel">閉じる</button>
  </form>
</dialog>`,
      }, '<div class="mono-command"><button type="button">操作を選択 <kbd class="mono-kbd">⌘ K</kbd></button></div>'),
    part('tabs', 'Tabs', 'タブナビゲーション', 'ナビゲーション',
      '関連するページを切り替えるリンクを並べます。表示中のリンクを下線で示します。', {
        基本: `<nav class="mono-tabs" aria-label="画面">
  <a href="#patterns/chat" aria-current="page">会話</a>
  <a href="#patterns/inbox">通知</a>
  <a href="#patterns/files">資料</a>
</nav>`,
      }),
    part('chip', 'Filter Chip', '絞り込み・複数選択', '入力',
      '複数の条件を組み合わせるときに使います。チェックボックスに値を持たせます。', {
        基本: `<div class="mono-row">
  <label class="mono-chip"><input type="checkbox" name="tag" value="design" checked>Design</label>
  <label class="mono-chip"><input type="checkbox" name="tag" value="code">Code</label>
</div>`,
      }),
    part('menu', 'Dropdown Menu', 'ドロップダウンメニュー', 'ナビゲーション',
      'リンク一覧を折りたたみます。summary を押すと開閉します。', {
        基本: `<details class="mono-menu">
  <summary>画面を選ぶ</summary>
  <nav aria-label="移動先">
    <a href="#patterns/chat">チャット</a>
    <a href="#patterns/board">ボード</a>
  </nav>
</details>`,
      }),
    part('timeline', 'Timeline', 'タイムライン・活動履歴', '表示',
      'イベントを時系列で表示します。各時刻は time 要素で表します。', {
        基本: `<ol class="mono-timeline">
  <li>ファイルを追加<time datetime="09:00">09:00</time></li>
  <li>レビュー完了<time datetime="10:30">10:30</time></li>
</ol>`,
      }),
  ]
}
