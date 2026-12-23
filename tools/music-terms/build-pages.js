/**
 * @file build-pages.js
 * @description 音楽用語データ（terms-data.js）＋参考演奏データ（reference-pieces.js）から、
 *              1用語＝1専用ページ（music-terms/terms/<id>.html）を自動生成するビルドスクリプト。
 *
 * 使い方:
 *   node music-terms/build-pages.js
 *
 * メリット:
 * - 用語を50語・100語に増やしても、データファイルを編集してこのスクリプトを1回実行するだけで
 *   全ページの HTML（SEOメタタグ・パンくず・YouTube埋め込み/検索・関連語リンク付き）が一括生成される。
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { TERMS } = require('./terms-data.js');
const REFERENCE_PIECES = require('./reference-pieces.js');
const CHECKED = require('./checked-sources.js');

const OUT_DIR = path.join(__dirname, 'terms');

/**
 * HTML 特殊文字をエスケープする
 * @param {string} str
 * @returns {string}
 */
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

/**
 * 参考演奏セクションの HTML を生成する
 * @param {Array<{title: string, composer: string, point: string, youtubeId: string, searchQuery: string}>} pieces
 * @returns {string}
 */
function renderReferencePiecesHtml(pieces) {
  if (!pieces || pieces.length === 0) {
    return '<p class="muted-text">参考演奏は、確認できた曲から追加します。</p>';
  }

  return pieces.map(function (p) {
    const mediaHtml = p.youtubeId
      ? `<div class="video-wrap"><iframe src="https://www.youtube.com/embed/${encodeURIComponent(p.youtubeId)}" title="${escapeHtml(p.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`
      : `<a class="btn btn-secondary btn-sm" href="https://www.youtube.com/results?search_query=${encodeURIComponent(p.searchQuery)}" target="_blank" rel="noopener noreferrer">▶ YouTube で参考演奏を聴く</a>`;

    return `
      <div class="piece-card">
        <div class="piece-head">
          <strong>${escapeHtml(p.title)}</strong>
          <span class="piece-composer">${escapeHtml(p.composer)}</span>
        </div>
        <p class="piece-point">${richText(p.point)}</p>
        ${mediaHtml}
      </div>`;
  }).join('\n');
}

/**
 * 言語ごとの一次辞典ソース情報を生成する
 * @param {'イタリア語'|'ドイツ語'|'フランス語'} lang
 * @param {string} term
 * @param {string} id
 * @returns {string}
 */
function renderTermSourcesHtml(lang, term, id) {
  if (CHECKED[id]) {
    const c = CHECKED[id];
    const refs = c.refs || [{ name: 'Treccani イタリア語辞典「' + term + '」', url: c.url, note: c.note }];
    return refs.map(function (r) {
      return `
      <li><a href="${r.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.name)}</a>（${c.date || '2026年12月22日'}に確認）<br>${escapeHtml(r.note)}</li>`;
    }).join('');
  }
  const headword = term.split(/[\s(/]/)[0].trim();
  if (lang === 'イタリア語') {
    return `
      <li><a href="https://www.treccani.it/vocabolario/ricerca/${encodeURIComponent(headword.toLowerCase())}/" target="_blank" rel="noopener noreferrer">Vocabolario Treccani（イタリア百科事典研究所 公式辞典）</a> — 「${escapeHtml(headword)}」を引く（まだ照合していません）</li>`;
  }
  if (lang === 'ドイツ語') {
    return `
      <li><a href="https://www.dwds.de/wb/${encodeURIComponent(headword)}" target="_blank" rel="noopener noreferrer">DWDS（ベルリン・ブランデンブルク科学アカデミー ドイツ語辞典）</a> — 「${escapeHtml(headword)}」を引く（まだ照合していません）</li>`;
  }
  return `
    <li><a href="https://www.cnrtl.fr/definition/${encodeURIComponent(headword.toLowerCase())}" target="_blank" rel="noopener noreferrer">CNRTL / TLFi（フランス国立言語資源センター 公式辞典）</a> — 「${escapeHtml(headword)}」を引く（まだ照合していません）</li>`;
}

/**
 * 1用語分の専用 HTML ページを生成する
 * @param {object} item - MusicTerm
 * @param {Map<string, object>} termMap
 * @returns {string}
 */
function renderTermPage(item, termMap) {
  const pieces = REFERENCE_PIECES[item.id] || item.pieces || [];
  const composerListHtml = item.composerDiffs.map(function (c) {
    return `<li><strong>${escapeHtml(c.composer)}</strong>：${richText(c.note)}</li>`;
  }).join('\n          ');

  const relatedLinksHtml = item.relatedIds
    .map(function (rid) {
      const target = termMap.get(rid);
      if (!target) return '';
      return `<a class="related-link" href="./${encodeURIComponent(target.id)}.html">${escapeHtml(target.term)}（${escapeHtml(target.reading)}）</a>`;
    })
    .filter(Boolean)
    .join('\n        ');

  const pageTitle = `${item.term}（${item.reading}）の意味｜楽譜での使い方と元の言葉 | kurokawakazuki.com`;
  const metaDesc = `音楽用語 ${item.term}（${item.reading}）の意味は「${item.dictionaryMeaning}」。元の${item.lang}の意味、曲での使われ方、吹奏楽で演奏するときのヒントをまとめました。`;

  return `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(pageTitle)}</title>
  <link rel="canonical" href="https://kurokawakazuki.com/tools/music-terms/terms/${item.id}.html" />
  <meta name="description" content="${escapeHtml(metaDesc)}" />${CHECKED[item.id] ? '' : '\n  <meta name="robots" content="noindex,follow" />'}
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Kaisei+Tokumin:wght@500;800&family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../../assets/common.css" />
  <style>
    .breadcrumb {
      font-size: 0.84rem;
      color: var(--text-muted);
      margin-bottom: 14px;
    }
    .breadcrumb a {
      color: var(--text-muted);
    }
    .term-badges {
      display: flex;
      gap: 8px;
      margin-bottom: 10px;
    }
    .badge-lang {
      font-size: 0.78rem;
      font-weight: 700;
      padding: 3px 10px;
      border-radius: 0;
      background: var(--matcha);
      color: var(--white);
    }
    .badge-cat {
      font-size: 0.78rem;
      font-weight: 700;
      padding: 3px 10px;
      border-radius: 0;
      background: var(--brass);
      color: var(--matcha);
    }
    .dict-summary {
      font-size: 1rem;
      color: var(--muted);
      margin: 6px 0 0;
    }
    .origin-box {
      background: var(--white);
      border-left: 4px solid var(--brass);
      border-radius: 0;
      padding: 16px;
      margin-bottom: 20px;
    }
    .origin-label {
      font-size: 0.8rem;
      font-weight: 800;
      color: var(--matcha);
      margin-bottom: 4px;
    }
    .origin-word {
      font-size: 1.08rem;
      font-weight: 800;
      margin: 0 0 8px;
    }
    .origin-desc {
      margin: 0;
      font-size: 0.96rem;
    }
    .composer-list {
      margin: 0;
      padding-left: 1.3rem;
    }
    .composer-list li {
      margin-bottom: 8px;
      font-size: 0.95rem;
    }
    .tip-box {
      background: var(--white);
      border-left: 4px solid var(--matcha);
      border-radius: 0;
      padding: 14px 16px;
      font-size: 0.95rem;
    }
    .piece-card {
      border: 1px solid var(--line);
      border-radius: 0;
      padding: 16px;
      margin-bottom: 14px;
      background: var(--white);
    }
    .piece-card:last-child {
      margin-bottom: 0;
    }
    .piece-head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 6px;
      margin-bottom: 6px;
      font-size: 0.98rem;
    }
    .piece-composer {
      font-size: 0.86rem;
      color: var(--muted);
      font-weight: 600;
    }
    .piece-point {
      margin: 0 0 12px;
      font-size: 0.92rem;
    }
    .video-wrap {
      position: relative;
      width: 100%;
      padding-top: 56.25%;
      border-radius: 0;
      overflow: hidden;
      background: #000000;
    }
    .video-wrap iframe {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 0;
    }
    .related-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .related-link {
      display: inline-block;
      padding: 8px 14px;
      border-radius: 0;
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
        <a href="../index.html" aria-current="page">音楽用語辞典</a>
        <a href="../../composers/index.html">作曲家ガイド</a>
      </nav>
    </div>
  </header>

  <main class="container">
    <nav class="breadcrumb" aria-label="パンくずリスト">
      <a href="../../index.html">ツール一覧</a> &rsaquo;
      <a href="../index.html">音楽用語・語源辞典</a> &rsaquo;
      <span>${escapeHtml(item.term)}</span>
    </nav>

    <section class="hero">
      <div class="term-badges">
        <span class="badge-lang">${escapeHtml(item.lang)}</span>
        <span class="badge-cat">${escapeHtml(item.category)}</span>
      </div>
      <h1>${escapeHtml(item.term)}（${escapeHtml(item.reading)}）</h1>
      <p class="dict-summary">一般的な辞書訳：<strong>${escapeHtml(item.dictionaryMeaning)}</strong></p>
    </section>

    <section class="card">
      <h2 class="card-title">1. 本来の語源とニュアンス</h2>
      <div class="origin-box">
        <div class="origin-label">元の言葉の意味</div>
        <p class="origin-word">${escapeHtml(item.originalWord)}</p>
        <p class="origin-desc">${richText(item.coreNuance)}</p>
      </div>

      <h2 class="card-title">2. 時代・作曲家による使い方の違い</h2>
      <ul class="composer-list">
          ${composerListHtml}
      </ul>
    </section>

    <section class="card">
      <h2 class="card-title">3. 吹奏楽での演奏ヒント</h2>
      <div class="tip-box">
        🎺 ${richText(item.bandTip)}
      </div>
    </section>

    <section class="card">
      <h2 class="card-title">4. 雰囲気をつかむ参考演奏</h2>
      <p class="muted-text">用語の雰囲気をつかむための曲です。その言葉が楽譜に書かれているとは限りません。</p>
      ${renderReferencePiecesHtml(pieces)}
    </section>

    <section class="card">
      <h2 class="card-title">${CHECKED[item.id] ? '5. 確かめた資料' : '5. 辞書で調べる'}</h2>
      <div class="piece-card">
        <ul class="composer-list" style="margin:0;">
          ${renderTermSourcesHtml(item.lang, item.term, item.id)}
        </ul>
        <p style="margin:10px 0 0;font-size:0.84rem;color:var(--muted);">※${CHECKED[item.id] ? '元の意味と語源は、上の辞書で確かめました。' : 'このページの内容は、まだ資料と1つずつ照合していません。'}作曲家ごとの違いと演奏ヒントは、練習の参考としてまとめたものです。</p>
      </div>
    </section>

    <section class="card">
      <h2 class="card-title">あわせて調べたい関連用語</h2>
      <div class="related-grid">
        ${relatedLinksHtml}
      </div>
      <p style="margin:16px 0 0;">
        <a class="btn btn-secondary btn-sm" href="../index.html">← 音楽用語辞典の一覧に戻る</a>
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
        <a href="../index.html">音楽用語・語源辞典</a>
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

/**
 * サイトマップの用語ページを、資料で確かめた語だけにそろえる
 */
function updateSitemap() {
  const file = path.join(__dirname, '../../sitemap.xml');
  const base = 'https://kurokawakazuki.com/tools/music-terms/terms/';
  const xml = fs.readFileSync(file, 'utf8')
    .replace(/[ \t]*<url>(?:(?!<\/url>)[\s\S])*?music-terms\/terms\/[\s\S]*?<\/url>\r?\n/g, '');
  const urls = Object.keys(CHECKED).sort().map(function (id) {
    return `  <url>\n    <loc>${base}${id}.html</loc>\n    <lastmod>2026-12-23</lastmod>\n    <priority>0.6</priority>\n  </url>\n`;
  }).join('');
  fs.writeFileSync(file, xml.replace('</urlset>', urls + '</urlset>'), 'utf8');
}

/**
 * メイン実行処理
 */
function build() {
  if (!fs.existsSync(OUT_DIR)) {
    fs.mkdirSync(OUT_DIR, { recursive: true });
  }
  const termMap = new Map(TERMS.map(function (t) { return [t.id, t]; }));

  TERMS.forEach(function (item) {
    const html = renderTermPage(item, termMap);
    const outPath = path.join(OUT_DIR, item.id + '.html');
    fs.writeFileSync(outPath, html, 'utf8');
  });

  updateSitemap();
  console.log('Generated ' + TERMS.length + ' term pages in ' + OUT_DIR);
}

build();
require('../apply-common.js').run();
