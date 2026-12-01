# 表示と段階図の動く作例

架空のCMS操作を3場面で示す例と、クエット流れの軸対称性を同じ座標系の3枚で示す例。サイト共通の厳密な配色指定ではなく、セマンティック変数を使う参考実装です。実製品のCMS撮影・GIFファイルの生成は含めません。

1. このフォルダで `python -m http.server 8764 --bind 127.0.0.1` を実行し、ブラウザで `http://127.0.0.1:8764` を開きます。
2. `node verify-media-fixtures.mjs` で正例2件と誤りを加えた5件を確認します。
3. ブラウザの回帰確認は、ローカルHTTPサービスを起動した状態で `CHROME_BIN=/path/to/chromium PLAYWRIGHT_PATH=/path/to/playwright node verify-browser.cjs`。Chromiumで320/1280px、再生開始、停止/再開、ループなし、段間の位置不変、はみ出しなし、動作軽減、JSなしを確認済み。iPhone実機は未確認。

メディアの判断基準と作例を文章で確認する場合は `media-examples.md` を開いてください。
