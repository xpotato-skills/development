# README作成スキルの調査記録

調査日：2026-12-10（日本時間）。

人気OSSのREADME、README作成用のAgent Skills、文書作成ガイドを比較し、構成と検証手順を整理しました。
以下の固定URLは調査時に確認した版です。調査日を過ぎた機能・公開状態の根拠として、そのまま使わないでください。

## 調査方法と限界

- CLI、ライブラリ、フレームワークから、広く利用されるOSSを5件選びました。網羅的なランキングではありません。
- 人気やstar数をREADMEの品質、利用率、因果関係の証拠として扱っていません。
- 冒頭、節の配置、導入、コード例、結果、図、詳細文書への入口を比較しました。
- 既存スキルは作者のupstreamにある実際のSKILL.mdを読み、現行パスとライセンスを確認しました。
- 「参考元で実際に採られている構成」と「今回のスキルで採用する判断」を分けています。
- ユーザー実験は行っていません。以下は文書の比較に基づく設計判断です。

## OSSのREADME

| 参考元・固定版 | 観察した構成 | 採用する考え方 |
| --- | --- | --- |
| [uv](https://github.com/astral-sh/uv/blob/6fb60d87fb39b3e0e83f1083058817d4584d3c11/README.md) | 短い製品定義、特徴、導入、文書案内、機能別のコマンドと出力 | 導入と利用経路を見つけやすくし、各機能から詳細文書へ接続する |
| [ripgrep](https://github.com/BurntSushi/ripgrep/blob/ec5b085980a704c78b66e2bee88bd943c51db6c7/README.md) | 検索対象と既定の除外動作を冒頭に記載。採用・不採用の理由、比較、導入、buildを掲載 | 採否を左右する条件を隠さない。質問形式の見出しを一律に禁止しない |
| [just](https://github.com/casey/just/blob/ef763dab5ee905a8dca8873239a91831fbbdf43d/README.md) | README自体が詳しいマニュアル。多くの例、出力、目次、masterとreleaseの差への案内 | 短さを普遍条件にしない。文書が対象とする版と、必要な情報への移動を重視する |
| [FastAPI](https://github.com/fastapi/fastapi/blob/26236510996a0101ac2f164a40ee1c35cf68d6e0/README.md) | 定義と文書案内、特徴、前提、導入、アプリのコード、起動、URL、結果と画面 | 入力から観測できる結果まで示す。スポンサーや宣伝的な段落は他repoへ自動的に移さない |
| [HTTPX](https://github.com/encode/httpx/blob/4fb9528c2f5ac000441c3634d297e77da23067cd/README.md) | 冒頭近くに導入と短いコード・出力。機能、詳しい導入、文書案内を続ける | 説明を読むだけでなく、最初の操作を実行できる入口を設ける |

これらの共通点から、用途と利用経路の見つけやすさを重視しました。
長さ、見出しの語形、画像の有無を単独の合否条件にする根拠は得られていません。

## 既存のREADME作成スキル

| スキル・固定版 | 参考にした手順 | そのまま採用しない部分 |
| --- | --- | --- |
| [adewale/good-readme](https://github.com/adewale/good-readme/blob/17c42e29537ab9316339b73d57cbc74316cf01bd/skills/good-readme/SKILL.md) | READMEのAPI・CLI・設定を抽出し、公開定義と照合する。古い説明を修正し、実行例を確認する | 毎回の読者確認や草案承認、固定のstep上限は要求しない |
| [pkuppens/readme-authoring](https://github.com/pkuppens/skills/blob/c69f35b056554b28d646fe378e83bd475d482287/skills/readme-authoring/SKILL.md) | 実remote、前提、local developmentとdeploymentの区別、正しい既存情報の保持 | 全repoに同じ節やすべての読者層を要求しない。version pinの理由を証拠なしで補わない |
| [github/awesome-copilot/create-readme](https://github.com/github/awesome-copilot/blob/b7868e42cc27a36125db6cbdf79a3ab1c1ba158a/skills/create-readme/SKILL.md) | repo確認、GFM、簡潔な説明 | LICENSEやCONTRIBUTINGへの案内を一律には除外しない。実装照合と利用例の実行は追加する |

3スキルはいずれもMITで提供されていることを確認しました。
`pkuppens/skills`には異なる条件のディレクトリもあるため、ここでは`skills/`に適用される条件を確認しています。
このパッケージの文章・手順は独自に作成しており、上記のSKILL.mdやスクリプトを同梱していません。
原文やコードを今後取り込む場合は、取り込み範囲に必要な著作権表示と許諾表示も保持してください。

### 発見用一覧は正本ではない

調査時、一覧サイトに残っていた`mblode/agent-skills/readme-creator`の旧パスは存在しませんでした。
upstreamの[retired-names.tsv](https://github.com/mblode/agent-skills/blob/6e591042c56b80dab013822d4d17f4cb0d143dcc/maintenance/retired-names.tsv)では、
`readme-creator`と`docs-writing`が`ghostwriter`へ統合されています。
旧スキルを現行スキルとして比較したり、一覧の説明だけで導入したりしないため、実ファイルまで確認しました。

## ガイド・仕様

| 出典 | 確認した内容と適用範囲 |
| --- | --- |
| [GitHub公式：About READMEs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes) | 目的、有用性、開始方法、支援先などの入口としてREADMEを説明。長い文書の分離とrepo内相対リンクの方針を参考にする |
| [Standard Readme](https://github.com/RichardLitt/standard-readme/blob/5d18ad4db6a39fde5dc845258828153eda9828e8/spec.md) | 主にOSSライブラリ向けの規格。資料repoではInstallとUsageの省略を認める。順序や文字数を独自スキルの普遍要件にはしない |
| [Best-README-Template](https://github.com/othneildrew/Best-README-Template/blob/fc444eb7b04b2e4863f6080b1507a219e95103fa/README.md) | 構成候補の参考。単一templateが全projectへ適合するとはしていない。架空のAPI key、設定、SNS連絡先等の例を実repoの事実として転用しない |
| [Diátaxis](https://diataxis.fr/) | tutorial、how-to、reference、explanationを目的で区別する枠組み。README専用規格としてではなく、詳細文書への配置判断に使う |

## このスキルで加えた判断

1. **実装と配布を別に照合する。** package名の存在だけではregistry公開済みと分からない。release、公開状態、対応環境、運用成熟度も個別に確認する。
2. **READMEの文体を目的から判断する。** 長い問題提起や体験談は入口を遅らせる場合に整理する。丁寧語、質問見出し、背景説明そのものは禁止しない。
3. **リポジトリの種類から構成を選ぶ。** スキル集・資料集にも、ソフトウェア向けのInstall/Run/Deployを強制しない。
4. **別プロジェクトの事情を混入させない。** 過去の会話や連携先の情報を、対象の機能・依存へ自動的に移さない。
5. **検証と承認の境界を守る。** 例の実行と、公開・deploy・破壊的操作を区別する。既存の作業許可を活かし、不要な承認待ちを増やさない。
6. **形式だけで完了にしない。** 読者が最初の行動と結果を理解できるかを確かめる。別エージェントの確認は、その種類を明示する。
