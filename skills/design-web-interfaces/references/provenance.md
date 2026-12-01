# 由来と適用範囲

下記は公開済み Xpotato Site の固定版 (`480229efbc1b040297efe1e22f1df43037051be8`) を観察したもの。画面全体の品質が検証済みという意味ではない。色値、画像、記事、アイコンパスはこのスキルに移植していない。

| 公開ソース | 観察したこと → このスキルでの判断 |
| --- | --- |
| [tokens.css](https://github.com/Xpotato1024/xpotato-site/blob/480229efbc1b040297efe1e22f1df43037051be8/packages/design-system/src/tokens.css) | 本文・補助文字・区切り線と入力境界・フォーカスを分ける。固定の色そのものではなく役割を共有する。 |
| [Demo.astro](https://github.com/Xpotato1024/xpotato-site/blob/480229efbc1b040297efe1e22f1df43037051be8/apps/site/src/features/tools/components/Demo.astro) | 埋込みルートでホストの値をツール用の変数に渡し、本文の見出し構造を保ちながら視覚的な重複を避ける。 |
| [CMSの操作部品](https://github.com/Xpotato1024/xpotato-site/blob/480229efbc1b040297efe1e22f1df43037051be8/apps/editor/src/ui/controls.css)・[作業画面](https://github.com/Xpotato1024/xpotato-site/blob/480229efbc1b040297efe1e22f1df43037051be8/apps/editor/src/features/workspace/workspace.css) | ホストと共有する色・文字と、CMS固有の密度・操作群を分離。アイコン・見出し・項目に共通の起点を持たせている。 |
| [WorkspaceIcon.tsx](https://github.com/Xpotato1024/xpotato-site/blob/480229efbc1b040297efe1e22f1df43037051be8/apps/editor/src/components/WorkspaceIcon.tsx)・[EditorActions.tsx](https://github.com/Xpotato1024/xpotato-site/blob/480229efbc1b040297efe1e22f1df43037051be8/apps/editor/src/components/EditorActions.tsx) | 線のSVGをラベルに添え、公開範囲の違いを操作群の近くに置く。「短いこと」だけを目指して意味のある注意を消さない。 |
| [記事の図版・情報構造](https://github.com/Xpotato1024/xpotato-site/blob/480229efbc1b040297efe1e22f1df43037051be8/.agents/skills/japanese-technical-blog/references/visual-structure.md) | 空間・時間・数量・分岐で図版を選ぶ。構造や段階の判断だけを抽出し、記事の制作・承認は各プロジェクトに返す。 |

ゲームの盤面保護、幾何比較の手順、動画・講義用の段階例は適用案・合成例。この表のコードにすべてが実装されているという主張ではない。