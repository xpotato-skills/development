# READMEスキルの適用確認

実施日：2026-12-10（日本時間）。

新しいエージェントにスキルと対象ファイル、通常のREADME改善依頼を渡し、編集と検証を行いました。
期待する構成や正解のコマンドは渡していません。入力・出力は[cases.json](cases.json)に保存しています。
これは限定した3例への適用確認であり、人間によるユーザーテストや、全種類のREADMEへの品質保証ではありません。

## 架空プロジェクト2件

| 対象 | 確認結果 |
| --- | --- |
| Row Tally：未公開のCLI | privateなpackageと実装を確認し、存在しない公開インストール案内、subcommand、flag、根拠のない本番品質の記述を修正。ローカル実行と期待するJSONへ置き換えた |
| 数値計算ノート：資料集 | 資料への相対リンク、内容、対象者、読み順を整理。ソフトウェア向けの導入・build・deploy節を作らなかった |

Row Tallyでは、必要なソースと入力例だけの一時ディレクトリを使用しました。
Node.js 24.22.3 / npm 11.21.3で、READMEに記載した実行、help、`npm run sample`が成功しました。
通常例のJSONは`{"nonempty_lines":3}`です。CRLF、空行、空白だけの行を含む入力でも説明との一致を確認しました。

両プロジェクトとリンク先ノートの相対リンク10件は有効でした。編集前後のハッシュ比較で、変更は2つのREADMEのみでした。
Node.jsの最低要件である22上の実行、他OS、ブラウザの表示、人間による初見テストは行っていません。

## XDGへの適用

公開プロジェクト [Xpotato Development Governance](https://github.com/Xpotato1024/xpotato-dev-governance) の英日READMEへ適用しました。
本文の構成と利用例は現在の実装に基づき、長い実習や概念説明は既存のガイドへつないでいます。

READMEのshell blockをそのまま抽出し、空のディレクトリから公開clone、仮想環境の作成、通常の`pip install .`、
新しい例題プロジェクトの初期化と検証まで実行しました。英日でコードブロックが同一であることも確認しました。

Python 3.12.16で全手順が成功し、検証の`status=pass`、`source_unchanged=true`、
`program_completion_authorized=false`、報告とログの保存を確認しました。
対象の公開source revision、READMEのハッシュ、結果は[xdg-first-use.json](xdg-first-use.json)に記録しています。
この実行ではPythonの最低要件版やWSLを改めて検証していません。

## 検証の範囲

スキル形式の検証と、パッケージ内の参照・法的ファイルの確認も行いました。
リポジトリの既存unit testは、従来のリリースノート用の例と配布境界を確認するものです。
その成功を、READMEの内容品質の証明として数えていません。
