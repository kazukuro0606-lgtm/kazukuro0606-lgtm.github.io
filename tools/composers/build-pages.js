/**
 * @file build-pages.js
 * @description 作曲家データ（composers-data.js）から全24名の個別ページ（composers/pages/<id>.html）を自動生成するスクリプト
 *
 * 使い方:
 *   node composers/build-pages.js
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { COMPOSERS } = require('./composers-data.js');
const COMPOSER_SOURCES = require('./sources-data.js');
const { TERMS } = require('../music-terms/terms-data.js');

const OUT_DIR = path.join(__dirname, 'pages');

function richText(str) {
  // データの **強調** を太字にする
  return escapeHtml(str).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderComposerPage(c, termMap) {
  const featuresHtml = c.features.map(function (f) {
    return `<li>${richText(f)}</li>`;
  }).join('\n        ');

  const tipsHtml = c.playingTips.map(function (t) {
    return `<li>${richText(t)}</li>`;
  }).join('\n        ');

  const worksHtml = c.majorWorks.map(function (w) {
    return `<li>${escapeHtml(w)}</li>`;
  }).join('\n        ');

  const sources = COMPOSER_SOURCES[c.id] || [];
  const sourcesHtml = sources.length > 0
    ? sources.map(function (s) {
        return `<li><a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)}</a> — ${escapeHtml(s.note)}</li>`;
      }).join('\n        ')
    : '<li>一次ソースを確認中（随時追記予定）</li>';

  const relatedTermsHtml = c.relatedTermIds
    .map(function (tid) {
      const term = termMap.get(tid);
      if (!term) return '';
      return `<a class="related-link" href="../../music-terms/terms/${encodeURIComponent(term.id)}.html">${escapeHtml(term.term)}（${escapeHtml(term.reading)}）</a>`;
    })
    .filter(Boolean)
    .join('\n        ');

  const title = `${c.name}（${c.originalName}）のプロフィール・作品の特徴・演奏上の注意点 | 黒川和輝`;
  const desc = `${c.name}（${c.years} / ${c.country}・${c.era}）のプロフィール、作風の特徴、吹奏楽・クラシックで演奏するうえでの注意点と代表作をわかりやすく解説。`;

  return `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <link rel="canonical" href="https://kurokawakazuki.com/tools/composers/pages/${c.id}.html" />
  <meta name="description" content="${escapeHtml(desc)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Kaisei+Tokumin:wght@500;800&family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../../assets/common.css" />
  <style>
    .breadcrumb {
      font-size: 0.84rem;
      color: var(--muted);
      margin-bottom: 14px;
    }
    .breadcrumb a {
      color: var(--muted);
    }
    .meta-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 10px;
    }
    .badge-era {
      font-size: 0.78rem;
      font-weight: 700;
      padding: 3px 10px;
      background: var(--matcha);
      color: var(--white);
    }
    .badge-sub {
      font-size: 0.78rem;
      font-weight: 700;
      padding: 3px 10px;
      background: var(--brass);
      color: var(--matcha);
    }
    .orig-name {
      font-family: var(--gothic);
      font-size: 0.96rem;
      color: var(--muted);
      margin: 0 0 8px;
    }
    .panel-box {
      background: var(--white);
      border-left: 4px solid var(--matcha);
      padding: 16px 18px;
    }
    .panel-box-tips {
      border-left-color: var(--brass);
    }
    .panel-box ul {
      margin: 0;
      padding-left: 1.3rem;
    }
    .panel-box li {
      margin-bottom: 8px;
      font-size: 0.95rem;
    }
    .related-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .related-link {
      display: inline-block;
      padding: 8px 14px;
      border: 1.5px solid var(--matcha);
      background: var(--white);
      color: var(--matcha);
      font-weight: 700;
      font-size: 0.88rem;
      text-decoration: none;
    }
    .related-link:hover {
      background: var(--brass);
      border-color: var(--brass);
      opacity: 1;
    }
  </style>
</head>
<body>
  <header class="site-header">
    <div class="site-header-inner">
      <a class="site-brand" href="../../index.html">黒川和輝 — Tools</a>
      <nav class="site-nav" aria-label="ツールナビゲーション">
        <a href="../../index.html">ツール一覧</a>
        <a href="../../chord-finder/index.html">和音判定＆音程ガイド</a>
        <a href="../../music-terms/index.html">音楽用語辞典</a>
        <a href="../index.html" aria-current="page">作曲家ガイド</a>
      </nav>
    </div>
  </header>

  <main class="container">
    <nav class="breadcrumb" aria-label="パンくずリスト">
      <a href="../../index.html">ツール一覧</a> &rsaquo;
      <a href="../index.html">作曲家ガイド</a> &rsaquo;
      <span>${escapeHtml(c.name)}</span>
    </nav>

    <section class="hero">
      <div class="meta-row">
        <span class="badge-era">${escapeHtml(c.era)}</span>
        <span class="badge-sub">${escapeHtml(c.years)} ／ ${escapeHtml(c.country)}</span>
      </div>
      <h1>${escapeHtml(c.name)}</h1>
      <p class="orig-name">${escapeHtml(c.originalName)} — ${escapeHtml(c.tagline)}</p>
    </section>

    <section class="card">
      <h2 class="card-title">1. プロフィール</h2>
      <p style="margin:0;">${richText(c.profile)}</p>
    </section>

    <section class="card">
      <h2 class="card-title">2. 作品の特徴</h2>
      <div class="panel-box">
        <ul>
        ${featuresHtml}
        </ul>
      </div>
    </section>

    <section class="card">
      <h2 class="card-title">3. 演奏するうえでの注意点</h2>
      <div class="panel-box panel-box-tips">
        <ul>
        ${tipsHtml}
        </ul>
      </div>
    </section>

    <section class="card">
      <h2 class="card-title">4. 代表作</h2>
      <div class="panel-box">
        <ul>
        ${worksHtml}
        </ul>
      </div>
      <p style="margin:14px 0 0;">
        <a class="btn btn-secondary btn-sm" href="https://www.youtube.com/results?search_query=${encodeURIComponent(c.originalName + ' ' + c.majorWorks[0])}" target="_blank" rel="noopener noreferrer">▶ YouTube で代表作の参考演奏を聴く</a>
      </p>
    </section>

    <section class="card">
      <h2 class="card-title">5. 一次ソース・公式参考資料</h2>
      <div class="panel-box">
        <ul>
        ${sourcesHtml}
        </ul>
        <p style="margin:10px 0 0;font-size:0.84rem;color:var(--muted);">※演奏上の注意点は一般的な演奏習慣・指導実践をもとに整理しています。個別の自筆譜・書簡・専門文献の出典は随時精査・追記しています。</p>
      </div>
    </section>

    <section class="card">
      <h2 class="card-title">あわせて確認したい関連音楽用語</h2>
      <div class="related-grid">
        ${relatedTermsHtml}
      </div>
      <p style="margin:16px 0 0;">
        <a class="btn btn-secondary btn-sm" href="../index.html">← 作曲家ガイドの一覧に戻る</a>
      </p>
    </section>
  </main>

  <footer class="site-footer">
    <div class="site-footer-inner">
      <p>&copy; Kazuki Kurokawa</p>
      <div class="footer-links">
        <a href="https://kurokawakazuki.com/">プロフィール</a>
        <a href="../../index.html">ツール一覧</a>
        <a href="../../chord-finder/index.html">和音判定＆音程ガイド</a>
        <a href="../../music-terms/index.html">音楽用語辞典</a>
        <a href="https://kurokawakazuki.com/about.html">運営者情報</a>
        <a href="https://kurokawakazuki.com/privacy.html">プライバシーポリシー</a>
      </div>
    </div>
  </footer>
  <script src="../../../ads-config.js"></script>
</body>
</html>
`;
}

function build() {
  if (!fs.existsSync(OUT_DIR)) {
    fs.mkdirSync(OUT_DIR, { recursive: true });
  }
  const termMap = new Map(TERMS.map(function (t) { return [t.id, t]; }));

  COMPOSERS.forEach(function (c) {
    const html = renderComposerPage(c, termMap);
    fs.writeFileSync(path.join(OUT_DIR, c.id + '.html'), html, 'utf8');
  });

  console.log('Generated ' + COMPOSERS.length + ' composer pages in ' + OUT_DIR);
}

build();
require('../apply-common.js').run();
