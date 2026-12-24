/**
 * @file watch-site.js
 * @description サイトの見張り番。サイト・ゲーム・番付・ドメインが無事かを点検する。
 * GitHub Actions（.github/workflows/watch.yml）が毎朝実行する。手元では node tools/watch-site.js
 * 書きこみはしない。異常があれば report.md に理由を書いて、終了コード1で終わる。
 */
'use strict';
const fs = require('fs');
const path = require('path');

const SITE = 'https://kurokawakazuki.com/';
const DOMAIN = 'kurokawakazuki.com';
const ROOT = path.join(__dirname, '..');
/** 開くだけでなく、中身まで確かめるページ：[パス, 必ず入っている文字, 直し方の手がかり] */
const PAGES = [
  ['', '黒川', 'トップページ'],
  ['games/hibiki/', 'みんなの番付', 'ゲームの紹介ページ'],
  ['games/hibiki/play.html', 'online.js', 'ゲーム本体'],
  ['privacy.html', 'プライバシー', 'プライバシーポリシー'],
];
const bad = [];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/** 一時的な不調で騒がないように、間をあけて3回まで試す */
async function patient(job) {
  for (let i = 1; ; i++) {
    try { return await job(); } catch (e) { if (i === 3) throw e; await wait(15000 * i); }
  }
}
async function get(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(40000), headers: { 'User-Agent': 'kurokawakazuki-site-watch' } });
  const t = await r.text();
  if (!r.ok) throw new Error(`${r.status} が返ってきた`);
  return t;
}
/** 1項目を点検して、だめなら理由をためる */
async function check(name, job) {
  try { const memo = await patient(job); console.log(`OK  ${name}${memo ? `（${memo}）` : ''}`); }
  catch (e) { const why = e.cause?.code || e.message; console.log(`NG  ${name}：${why}`); bad.push(`- **${name}**：${why}`); }
}

(async () => {
  for (const [p, word, name] of PAGES) {
    await check(name, async () => { if (!(await get(SITE + p)).includes(word)) throw new Error(`開けるけど、「${word}」が見つからない`); });
  }

  const urls = [...fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  await check('サイトマップの全ページ', async () => {
    const lost = [], queue = urls.slice();
    await Promise.all(Array.from({ length: 6 }, async () => {
      for (let u; (u = queue.shift());) { try { await get(u); } catch (e) { lost.push(`${u}（${e.cause?.code || e.message}）`); } }
    }));
    if (lost.length) throw new Error(`${lost.length}ページが開けない：${lost.slice(0, 5).join('、')}`);
    return `${urls.length}ページ`;
  });

  await check('番付と感想の受付（Apps Script）', async () => {
    const url = /https:\/\/script\.google\.com\/[^']+/.exec(fs.readFileSync(path.join(ROOT, 'games/hibiki/server-url.js'), 'utf8'))[0];
    let d; try { d = JSON.parse(await get(url)); } catch (e) { throw e instanceof SyntaxError ? new Error('返事の形がおかしい。Apps Script の許可かデプロイを確認') : e; }
    if (!d.ok || !Array.isArray(d.sales)) throw new Error(d.error || '返事の形がおかしい');
    return `参加${d.players}人`;
  });

  await check('ドメイン', async () => {
    const d = JSON.parse(await get(`https://rdap.verisign.com/com/v1/domain/${DOMAIN}`));
    const hold = (d.status || []).filter((s) => /hold|pending delete|redemption/i.test(s));
    if (hold.length) throw new Error(`利用が止められている（${hold.join('、')}）。お名前.com でメール認証や支払いを確認`);
    const end = new Date(d.events.find((e) => e.eventAction === 'expiration').eventDate), days = Math.floor((end - Date.now()) / 864e5);
    if (days < 14) throw new Error(`期限まであと${days}日。お名前.com で更新されるか確認`);
    return `期限まで${days}日`;
  });

  if (process.env.WATCH_TEST === '1') bad.push('- **お知らせの練習**：わざと失敗させています。サイトは無事です');
  if (!bad.length) { console.log('全部無事'); return; }
  fs.writeFileSync('report.md', `見張り番が、サイトの異常を見つけました。\n\n${bad.join('\n')}\n\n直し方が分からなければ、この内容をそのままシャノン（Claude）に見せてください。直ったら、次の点検でこのお知らせは自動で閉じます。\n`);
  process.exitCode = 1;
})();
