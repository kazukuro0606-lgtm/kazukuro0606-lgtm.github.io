# 黒川和輝 | Kazuki Kurokawa — Profile Site

洗足学園音楽大学トロンボーン専攻・黒川和輝のプロフィールおよびプライバシーポリシーを公開している静的 Web サイト（GitHub Pages）です。

- トップページ: https://kazukuro0606-lgtm.github.io/
- プライバシーポリシー: https://kazukuro0606-lgtm.github.io/privacy.html

## ファイル構成

- `index.html` — トップページ（プロフィール・経歴・活動・発信リンク・お問い合わせ）
- `privacy.html` — プライバシーポリシー（YouTube API 利用アプリ「zundamon-video uploader」向け）
- `.nojekyll` — GitHub Pages で Jekyll 処理をスキップし静的ファイルをそのまま配信するための設定ファイル
- `.gitignore` — 認証情報・macOS・エディタの不要ファイルを Git 管理から除外する設定ファイル

## サイトを更新するとき

`index.html` や `privacy.html` を編集したら、以下のコマンドで公開サイトに反映されます。

```bash
cd /Users/kazukikurokawa/.gemini/antigravity/scratch/kazuki-kurokawa-site
git add .
git commit -m "Update site"
git push
```
