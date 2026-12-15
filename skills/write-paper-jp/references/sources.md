# 出典と採用した考え方

参照日：2026年12月15日。外部の本文、プロンプト、テンプレート、スクリプトは同梱しない。参照先へのリンクは採用理由を示すもので、依存ライブラリや外部サービスの起動指示ではない。論文にスキルの作者表記を強制しない。投稿先のAI開示・引用・第三者の権利は別に守る。

| 参照 | 採用した考え方と適用限界 |
| --- | --- |
| [nihongo 3.1.1](https://github.com/AnIT012/nihongo/blob/main/nihongo/SKILL.md) | 用途と相手に合う語順、意味と確信度の保持、不足の明示。既存文に縛られない改稿では、原文でなく事実・出典・適用条件を守る。 |
| [natural-japanese](https://github.com/coji/natural-japanese/blob/main/skills/natural-japanese/SKILL.md) | 段落の最初の文で筋を追い、翻訳調や根拠のない接続・付け足しを避ける。読みやすさの自動点数を合格条件にはしない。 |
| [K-Dense Scientific Writing](https://github.com/K-Dense-AI/claude-scientific-writer/blob/main/scientific_writer/.claude/skills/scientific-writing/SKILL.md) と [Citation Management](https://github.com/K-Dense-AI/claude-scientific-writer/blob/main/.claude/skills/citation-management/SKILL.md) | 章ごとの問い、学術上の誠実さ、文献の実在と使用箇所の検証。本スキルは特定の外部AI、API、章の形式を要求しない。 |
| [KalarisLabs Research Paper workflow](https://github.com/KalarisLabs/research-agent-skills/blob/main/docs/guides/write-a-research-paper.md) | 主張と対応する図表を先に設計し、再現性・公開条件・様式を切り分ける。外部製の手順やテンプレートを原文転載・自動導入しない。 |
| [IEEE Author Center: Structure Your Article](https://journals.ieeeauthorcenter.ieee.org/create-your-ieee-journal-article/create-the-text-of-your-article/structure-your-article/) と [数式の組版](https://journals.ieeeauthorcenter.ieee.org/wp-content/uploads/sites/7/Editing-Mathematics.pdf) | 式を文とつないで読み、参照や表記を点検する。IEEE固有の仕様を他会場や学内規則へ上書きしない。 |
| [BIPM SI Brochure](https://www.bipm.org/en/publications/si-brochure) | 物理量と単位、数値・単位記号を区別する。実験固有の符号や軸は原本で確かめる。 |
| [Ten Simple Rules for Better Figures](https://doi.org/10.1371/journal.pcbi.1003833)、[How to write a scientific paper in fifteen steps](https://doi.org/10.1371/journal.pcbi.1013505) | 図を問いの証拠として設計し、キャプションに必要な読み方・技術情報を置く。図の数や色などの一律ルールにはしない。 |

既存の Xpotato 系スキルからは、記事作成の読者想定・具体的な場面・説明を切らない分量判断、日本語案内の操作主体と対象の照合、紙面の独立読者点検、手順書と研究発表の結果区分を採用した。記事のSEO、手順書の実行指示、発表の投影書式は論文に持ち込まない。手順書・研究発表スライドの参照先は、[比較時点のDraft PR #5](https://github.com/xpotato-skills/development/pull/5) であり、新スキルの導入要件ではない。