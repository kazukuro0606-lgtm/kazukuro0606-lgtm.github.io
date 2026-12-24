# 第三音楽室 — 吹奏楽の無料ツールとデータベース（kurokawakazuki.com）

黒川和輝（洗足学園音楽大学トロンボーン専攻）が作る、無料ツール、辞典、コラム、紹介ページを公開している静的 Web サイト（GitHub Pages）です。

- トップページ: https://kurokawakazuki.com/
- プライバシーポリシー: https://kurokawakazuki.com/privacy.html

## ファイル構成

- `index.html` — トップページ（無料ツールとデータベースの入口・困りごと別の案内・記事と教材・お問い合わせ）
- `profile/index.html` — 黒川和輝の紹介ページ（活動・レッスン・自己紹介・経歴・演奏歴）
- `privacy.html` — プライバシーポリシー（YouTube API 利用アプリ「zundamon-video uploader」向け）
- `.nojekyll` — GitHub Pages で Jekyll 処理をスキップし静的ファイルをそのまま配信するための設定ファイル
- `.gitignore` — 認証情報・macOS・エディタの不要ファイルを Git 管理から除外する設定ファイル

- `tools/` — 無料ツールと辞典。`articles/` — コラム
- `games/hibiki/` — 放置ゲーム「ひびき工房」。`src/` を直して `node games/hibiki/src/build.js` を実行すると `play.html` ができる。番付と感想の保存先は `server/README.md`
- `tools/watch-site.js` — サイトの見張り番。毎朝 GitHub Actions が実行し、異常があれば Issue で知らせる
- `site-nav.css` / `tools/apply-common.js` — 全ページ共通のメニュー、アイコン、共有用の情報

## サイトを更新するとき

1. 用語や作曲家のデータを直したら、`node tools/music-terms/build-pages.js` または `node tools/composers/build-pages.js` を実行する
2. ページを足したり、メニューを変えたりしたら、`node tools/apply-common.js` を実行する
3. 表示を確認してからコミットし、`main` に push すると公開される
