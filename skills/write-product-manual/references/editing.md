# 製品マニュアルの編集例と参照資料

## 架空例：ファイルを端末に出力する

元の案内：「適切に設定したら出力を実施してください。正常に保存されます。」

改稿前に、対象版の［出力］という名称、保存先、完了表示、既存ファイルを書き換えるかを確認する。次はそれらが確認できた架空例。

1. 履歴画面で［CSVを出力］を選びます。
2. 保存先を選び、［保存］を押します。
3. 「出力しました」と表示されたら、選んだ保存先にCSVがあることを確かめます。

同名ファイルの確認が出る場合は上書き確認より前に影響を書き、元のファイルを残す選択肢を示す。表示されない場合の対処は、対象版で再現または確認できた案内だけを書く。

## 参照した資料

- [freee Developers Hub：製品マニュアルの書き方をAIに教えた記事](https://developers.freee.co.jp/entry/freee-qa-advent-calendar2026-day9)：操作主体と自動処理の区別、曖昧な語と重複の削減、引用原文の維持。文面・ルールの丸写しはしていない。受動態を義務にせず、読み手から主体と結果が分かるかで判定する。
- [Google Developer Documentation Style Guide: Procedures](https://developers.google.com/style/procedures)、[Microsoft Writing step-by-step instructions](https://learn.microsoft.com/en-us/style-guide/procedures-instructions/writing-step-by-step-instructions)：場所と操作の順、手順の区切り、結果を置く位置の比較。
- [Diátaxis](https://diataxis.fr/)／[OSS ソース](https://github.com/evildmp/diataxis-documentation-framework)：手順と背景・仕様を分ける判断に利用。
- [日本語の技術文書向け textlint プリセット](https://github.com/textlint-ja/textlint-rule-preset-ja-technical-writing)：導入済みなら重複などの補助検査に利用できる。入っていない環境へ必須導入はしない。文体の検査は製品動作・警告・順序の検証の代わりにはならない。
- 既存の日本語操作案内・文書可読性監査から、プロジェクト固有の手順を優先すること、実物と原稿を照合すること、注意の順序、紙面を最終確認することを継承。特定プロジェクトの文言や事情は含めない。
