/**
 * @file apply-common.js
 * @description 全ページのメニュー・アイコン・共有用の情報（OGP）をそろえる。
 *
 * 使い方：node tools/apply-common.js
 * メニューを変えたいときは、下の LINKS を直して、もう一度実行する。何度実行しても同じ結果になる。
 * 辞典と作曲家のページは、build-pages.js の最後に自動で実行される。
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://kurokawakazuki.com/';
const SITE_NAME = 'kurokawakazuki.com';

/** [表示名, ルートからのリンク先, 「今いる場所」と見なすページ] */
const LINKS = [
  ['ツール一覧', 'tools/index.html', /^(tools\/|games\/|hamori\/|trainer\/|merry-widow-db\/|omens-of-love-db\/)/],
  ['和音判定', 'tools/chord-finder/index.html', /^tools\/chord-finder\//],
  ['用語辞典', 'tools/music-terms/index.html', /^tools\/music-terms\//],
  ['コラム', 'tools/index.html#columns', /^articles\//],
  ['プロフィール', 'profile/index.html', /^(profile\/|about\.html$)/],
];

function listHtml(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name.startsWith('.') || e.name === 'node_modules') return [];
    const p = path.join(dir, e.name);
    return e.isDirectory() ? listHtml(p) : (e.name.endsWith('.html') ? [p] : []);
  });
}

function renderNav(rel, up) {
  // いちばん具体的に合うものを「今いる場所」にする（後ろの項目を優先し、ツール一覧は最後の候補）
  const specific = LINKS.slice(1).findIndex((l) => l[2].test(rel));
  const current = specific >= 0 ? specific + 1 : (LINKS[0][2].test(rel) ? 0 : -1);
  const links = LINKS.map(([label, href], i) =>
    `<a href="${up}${href}"${i === current ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  return `<!-- site-nav --><nav class="kk-nav" aria-label="サイト共通メニュー"><div class="kk-nav-inner"><a class="kk-brand" href="${up}index.html">${SITE_NAME}</a><div class="kk-links">${links}</div></div></nav><!-- /site-nav -->`;
}

function attr(html, re) {
  const m = html.match(re);
  return m ? m[1] : '';
}

function renderMeta(html, up) {
  const title = attr(html, /<title>([^<]*)<\/title>/).trim();
  const desc = attr(html, /<meta\s+name="description"\s+content="([^"]*)"/);
  const url = attr(html, /<link\s+rel="canonical"\s+href="([^"]*)"/);
  const has = (key) => new RegExp(`(property|name)="${key}"`).test(html);
  const q = (s) => s.replace(/"/g, '&quot;');
  const out = [
    `<link rel="stylesheet" href="${up}site-nav.css" />`,
    `<link rel="icon" href="${up}favicon.svg" type="image/svg+xml" />`,
    `<link rel="apple-touch-icon" href="${up}apple-touch-icon.png" />`,
  ];
  if (!has('og:title')) out.push(`<meta property="og:title" content="${q(title)}" />`);
  if (!has('og:description') && desc) out.push(`<meta property="og:description" content="${desc}" />`);
  if (!has('og:type')) out.push('<meta property="og:type" content="website" />');
  if (!has('og:url') && url) out.push(`<meta property="og:url" content="${url}" />`);
  if (!has('og:site_name')) out.push(`<meta property="og:site_name" content="${SITE_NAME}" />`);
  if (!has('og:image')) out.push(`<meta property="og:image" content="${SITE}ogp.png" />`);
  if (!has('twitter:card')) out.push('<meta name="twitter:card" content="summary_large_image" />');
  return `<!-- site-meta -->\n  ${out.join('\n  ')}\n  <!-- /site-meta -->`;
}

function apply(file) {
  const rel = path.relative(ROOT, file).split(path.sep).join('/');
  const up = '../'.repeat(rel.split('/').length - 1);
  const before = fs.readFileSync(file, 'utf8');
  const eol = before.includes('\r\n') ? '\r\n' : '\n';
  let html = before.replace(/\r\n/g, '\n');

  html = html.replace(/\s*<!-- site-meta -->[\s\S]*?<!-- \/site-meta -->/, '');
  html = html.replace(/<\/head>/, () => `  ${renderMeta(html, up)}\n</head>`);

  const nav = renderNav(rel, up);
  const old = [
    /<!-- site-nav -->[\s\S]*?<!-- \/site-nav -->/,
    /<header class="site-header">[\s\S]*?<\/header>/,
    /<nav class="km-nav">[\s\S]*?<\/nav>/,
    /<nav class="gnav"[\s\S]*?<\/nav>/,
  ].find((re) => re.test(html));
  html = old ? html.replace(old, () => nav) : html.replace(/<body[^>]*>/, (m) => `${m}\n${nav}`);

  html = html.replace(/\n/g, eol);
  if (html !== before) fs.writeFileSync(file, html, 'utf8');
  return html !== before;
}

function run() {
  // ゲーム本体は画面いっぱいに出すので、メニューを差し込まない
  const files = listHtml(ROOT).filter((f) => !/games[\\/][^\\/]+[\\/](play|src[\\/].*)\.html$/.test(f));
  const changed = files.filter(apply).length;
  console.log(`共通部分を確認：${files.length}ページ中 ${changed}ページを更新`);
}

module.exports = { run };
if (require.main === module) run();
