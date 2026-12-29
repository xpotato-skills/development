# Development Skills

初めて使う人に導入手順を示すときは [write-project-readme](skills/write-project-readme/SKILL.md) で、実装と配布先を確認し、最初の操作と結果をREADMEにまとめます。
既存ユーザーに更新を案内するときは [japanese-release-notes](skills/japanese-release-notes/SKILL.md) で、前の版からの変更点と入手先を日本語で伝えます。

## 収録スキル

| スキル | 目的 | 状態 |
| --- | --- | --- |
| [japanese-release-notes](skills/japanese-release-notes/SKILL.md) | 利用者に変更点を伝え、配布物と導入・更新へ案内する | 収録済み |
| [write-project-readme](skills/write-project-readme/SKILL.md) | 実装と配布状態を確認し、用途・始め方・結果が分かるREADMEを作成・改善・翻訳・監査する | 収録済み |
| [write-product-manual](skills/write-product-manual/SKILL.md) | 利用者が操作・完了確認・復旧を迷わず進める手順を書く | 収録済み |
| [write-experiment-protocol](skills/write-experiment-protocol/SKILL.md) | 条件、測定、記録、中断・再開を担当者が再現できる手順を書く | 収録済み |
| [write-research-slides](skills/write-research-slides/SKILL.md) | 口頭発表で問いと証拠を結び、投影・配布の両方を確かめる | 収録済み |
| `write-pr-description` | レビュアーに問題・変更・結果・検証を説明する | 追加候補・未実装 |
| `write-commit-message` | コミットに含む一つの変更単位を記録する | 追加候補・未実装 |
| `name-branch` | 作業目的が分かる有効なブランチ名を作る | 追加候補・未実装 |

リリースノート、README、PR説明、コミットメッセージ、ブランチ名は同じ開発カテゴリで管理し、用途ごとに独立したスキルとして選択します。同じカテゴリであることを理由に全スキルを連鎖させません。

## マニュアル・手順書・スライドを選ぶ

READMEは利用するか判断して最初の一歩へ進む入口です。製品マニュアルは操作中に完了や復旧を判断するため、実験手順書は測定と記録の再現のため、研究発表スライドは初めて聞く人が問いと証拠を追うために使います。短い画面文言の依頼は、むやみに文書全体へ広げません。

それぞれのディレクトリを参照資料と配布条件ごと取得します。プロジェクト専用のテンプレートと手順が先です。参照した公開資料と適用限界は各スキルに記録し、[確認用ケース](evaluations/writing-workflows/cases.md)で使い分けを点検できます。

## 共通に守ること

1. 対象プロジェクトのスキル、編集規則、用語、既存のテンプレートを先に確認します。共通版の採用は差分をレビューして行い、プロジェクトで育てた手順を自動上書きしません。
2. 変更の根拠と、読み手にとっての結果を説明します。ファイル名や作業経緯を列挙するだけで済ませません。
3. 実装・テスト・ビルド・配布・実機確認を区別します。古い版の検証を現在の成功として報告しません。
4. 版番号、パス、識別子、URL、既存の重要な注意を正確に保持します。Conventional Commits等の形式は対象プロジェクトが採用している場合に従います。
5. 文面や識別名の作成と、投稿・公開・コミット・ブランチ作成の操作を区別します。操作権限はその時点の依頼と環境から確認します。

| 用途 | 根拠にする範囲 |
| --- | --- |
| リリースノート | 前回の配布版から対象版への変更、実際の配布物、互換性情報 |
| README | 現在の実装・公開インターフェース、配布状態、動作要件、既存文書、実行した利用例 |
| PR説明 | 固定したbase/headで定まるレビュー対象差分と、その版に対する検証記録 |
| コミットメッセージ | 実際にコミットへ含める差分。無関係な未ステージ変更を混ぜない |
| ブランチ名 | これから行う依頼の目的と既存の命名規則。完成差分は要求しない |

## AIサービスと実行環境

通常のスキルはChatGPT・Claude・Geminiのいずれかを必須にしません。必要な読取・調査・検証には、その環境で許可された同等の機能を使います。特定のMCP、保存API、CLIを共通手順の唯一の入口にしません。

ChatGPT Sitesなど特定サービスの運用そのものが目的なら、`update-chatgpt-sites-preview` のように対象サービスが分かる名前にします。これは対象サービスの識別であり、実行エージェントを不要に限定する規則ではありません。PythonやGit等の実行環境要件も、AIサービス依存と分けて明記します。

`agents/openai.yaml` はOpenAI向けの配布設定です。他環境への対応は、その環境の正式な導入方法と設定で行います。ファイル形式の共通化だけで、各サービスの自動選択・接続・実行まで検証済みとは扱いません。

## 日本語リリースノートを使う

[スキル本体](skills/japanese-release-notes/SKILL.md)と[テンプレート](skills/japanese-release-notes/references/template.md)を使用します。Minecraft Release Changelogsの見渡しやすさを参考にした構成で、他製品の文面・ロゴ・固有表現は含みません。

1. `skills/japanese-release-notes` ディレクトリを、参照資料・配布設定・LICENSE・NOTICE・OUTPUT-PERMISSION.mdを含めて取得します。
2. 利用する環境の正式なスキル導入手順に従い、認識された名前と版を確認します。既存の同名スキルは差分を確認してから更新します。
3. 対象プロジェクトの制作手順を確認し、必要なスキルを明示的に指定します。環境が明示呼出し専用の設定を提供する場合は、その設定も適用します。

依頼例：

> japanese-release-notes を使って、対象版の変更点と配布物を確認し、日本語のリリースノートを作成してください。

GitHub Releaseの本文を更新する場合は、対象Releaseの編集権限と依頼が必要です。このスキルは新規公開、タグ変更、配布物の差し替え、ソフトの実行を許可するものではありません。

## READMEを作成・改善する

[write-project-readme](skills/write-project-readme/SKILL.md)は、新しいREADMEの作成、既存READMEの改善・翻訳・監査に使います。CLI、ライブラリ、アプリ、資料集、スキル集など、リポジトリの種類に合わせて、用途・最初の行動・結果・詳細文書への入口を整理します。

人が読む[READMEの書き方](skills/write-project-readme/references/writing-guide.md)には、構成の選び方、文章例、利用例の確認方法をまとめています。[調査記録](skills/write-project-readme/references/research.md)には、参考にしたOSS・既存スキル・文書作成ガイドの固定URLと、採用した考え方を記載しています。

`skills/write-project-readme/`を、参照資料・配布設定・LICENSE・NOTICE・OUTPUT-PERMISSION.mdを含めて取得し、利用する環境の正式な手順で導入します。認識された名前と版を確認し、既存の同名スキルは差分を確認してから更新します。対象プロジェクトの専用手順を先に確認し、このスキルを明示的に指定します。

改善の依頼例：

> write-project-readme を使って、このリポジトリの実装と配布状態を確認し、READMEを改善してください。正しい既存情報を保ち、冒頭でどの作業に役立つかを具体的に伝え、最小の利用例と結果までたどれる構成にしてください。

監査の依頼例：

> write-project-readme を使って、このREADMEを監査してください。ファイルは編集せず、記述と実装の不一致、利用開始を妨げる情報不足、修正案を根拠とともに示してください。

## リポジトリの整理

旧 `xpotato-skills/japanese-release-notes-skill` をこの開発カテゴリへ改名しました。既存の `japanese-release-notes` というスキル名、`skills/japanese-release-notes` の配置と履歴を維持しています。新しい参照には `xpotato-skills/development` を使用します。

## ライセンスと表示の範囲

収録スキルの配布物には **AGPL-3.0-only** を適用します。クレジットは **Xpotato.net / Xpotato1024** です。[LICENSE](LICENSE)の正式全文と、各スキルに同梱するNOTICE・出力方針を参照してください。再配布・改変時に適用される条件と必要な表示を保持してください。第三者の権利を変更しません。

| スキル | 配布時の表示 | 生成物の利用方針・追加許諾 |
| --- | --- | --- |
| japanese-release-notes | [NOTICE](skills/japanese-release-notes/NOTICE) | [OUTPUT-PERMISSION.md](skills/japanese-release-notes/OUTPUT-PERMISSION.md) |
| write-project-readme | [NOTICE](skills/write-project-readme/NOTICE) | [OUTPUT-PERMISSION.md](skills/write-project-readme/OUTPUT-PERMISSION.md) |
| write-product-manual | [NOTICE](skills/write-product-manual/NOTICE) | [OUTPUT-PERMISSION.md](skills/write-product-manual/OUTPUT-PERMISSION.md) |
| write-experiment-protocol | [NOTICE](skills/write-experiment-protocol/NOTICE) | [OUTPUT-PERMISSION.md](skills/write-experiment-protocol/OUTPUT-PERMISSION.md) |
| write-research-slides | [NOTICE](skills/write-research-slides/NOTICE) | [OUTPUT-PERMISSION.md](skills/write-research-slides/OUTPUT-PERMISSION.md) |

スキル自身の作者クレジットや配布ライセンスは、生成するリリースノートやREADMEへ追加しません。利用したという理由だけで、生成物への作者帰属・AGPL適用・クレジットを要求せず、スキル作者の権利を主張しません。所有するテンプレートや例文を生成文書へ組み込む場合の追加許諾は、各スキルの出力方針に記載しています。ユーザーや第三者の既存権利は変更しません。

対象ソフトウェア自身の必要な著作権・ライセンス・第三者通知は保持します。架空プロジェクトの [入力例](tests/fixtures/maple-release.json) と [出力例](examples/maple-v1.4.0.md) でこの境界を確認できます。これらは実在する製品・配布物の告知ではありません。

## 検証

Python 標準ライブラリのみで、`python -m unittest discover -s tests -v` を実行できます。架空例の事実・対象プロジェクトの表示保持・SKILL クレジットの非混入・配布時の法的メタデータ保持を検証します。

READMEスキルは、未公開のCLI、資料集、公開プロジェクトXDGへの適用で確認しています。[適用確認の記録](evaluations/write-project-readme/results.md)に入力、出力、実行した手順と確認範囲を記載しています。既存のunit testはリリースノート用であり、READMEの内容品質を自動判定するものではありません。
