# 操作部品だけの記号チェック

[ui-symbols.mjs](../scripts/ui-symbols.mjs) は、開発者が指定したUI部分の規則を調べる補助検査。ページ全文から絵文字を探したり、画像の内容を推測したりしない。

~~~html
<button data-qa-copy>
  <svg aria-hidden="true" data-qa-icon="decorative" viewBox="0 0 24 24">…</svg>
  結果をコピー
</button>

<button data-qa-action="icon" aria-label="閉じる">
  <svg aria-hidden="true" data-qa-icon="decorative" viewBox="0 0 24 24">…</svg>
</button>

<svg data-qa-icon="informative" role="img" aria-labelledby="flow-caption" viewBox="0 0 180 90">…</svg>
<span id="flow-caption">入力から保存までの流れ</span>
~~~

ブラウザまたはテストで `auditUiSymbols(対象要素)` を呼ぶ。各対象を文書順に数え、指摘コードと番号だけを返す。入力値をコピーしたり、自動修正したりしない。

| マーク | 確認すること |
| --- | --- |
| `data-qa-copy` | UI側が書いたラベルの文字と aria-label に装飾の絵文字が含まれない。普通の数字、矢印、数式記号は禁止しない。 |
| `data-qa-icon="decorative"` | SVGを重複して読まないようにする。ラベルを含む操作全体を隠していないかは別に実操作で確認する。 |
| `data-qa-icon="informative"` | 図を装飾扱いで隠さず、図に名前がある。説明内容の正しさは検査できない。 |
| `data-qa-action="icon"` | アイコンだけにした操作には、ボタン自体に aria-label または参照できる名前を置く。この規則は明示的なラベル契約で、全アクセシブルネーム計算の再現ではない。 |
| `data-qa-content` | 記事・コメント・ファイル名など利用者側の内容は検査対象から外す。フォーム値・編集領域も対象外。ラベルと入力内容が混じるときは境界を先に分ける。 |

CSS生成内容、外部の画像内文字、Shadow DOMの内部、支援技術の実際の読上げまでは自動判定しない。対象数ゼロを「合格」にしない。fixtureでは対象の正常例に加え、装飾SVGの隠し忘れ、図名の欠落、参照切れ、hoverだけの名前などを意図的に入れ、想定した指摘が一件だけ出ることを確かめる。