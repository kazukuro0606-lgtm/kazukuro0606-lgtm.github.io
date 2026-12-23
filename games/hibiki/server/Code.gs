/**
 * ひびき工房：みんなの番付と感想の保存先（Google Apps Script）
 * スプレッドシートの「拡張機能 → Apps Script」に貼り付けて、ウェブアプリとしてデプロイする。手順は README.md。
 * @OnlyCurrentDoc … このスプレッドシート以外は読み書きしない
 */
const SHEETS = {
  番付: ['id', '名前', '売上の合計', '全楽器までの秒数', '時代', '更新', '隠す'],
  感想: ['id', '名前', '星', '感想', '送信', '載せる'],
};
const NAME_MAX = 12, TEXT_MAX = 300, ROWS_MAX = 5000;

/** 最初に1回だけ実行する：2枚のシートを用意する */
function setup() {
  const book = SpreadsheetApp.getActive();
  for (const name in SHEETS) {
    if (book.getSheetByName(name)) continue;
    const s = book.insertSheet(name), head = SHEETS[name];
    s.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold');
    s.setFrozenRows(1);
    s.getRange(2, head.length, s.getMaxRows() - 1, 1).insertCheckboxes();
  }
}

const reply = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
/** 見出しを除いた、idのある行 */
function rows(name) {
  const s = SpreadsheetApp.getActive().getSheetByName(name), n = lastRow(s);
  return n < 2 ? [] : s.getRange(2, 1, n - 1, SHEETS[name].length).getValues();
}
/** チェックボックスだけの行を数えないための、id列の最後の行 */
function lastRow(s) {
  const ids = s.getRange(1, 1, s.getMaxRows(), 1).getValues();
  let n = ids.length;
  while (n > 1 && !ids[n - 1][0]) n--;
  return n;
}
const hash = (id) => Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, id)).slice(0, 32);
/** 改行・制御文字・URLを取り、数式として動かない文字にする */
function clean(v, max) {
  const t = String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e]+/g, ' ').replace(/https?:\/\/\S+|www\.\S+/gi, '').trim();
  return Array.from(t).slice(0, max).join('').replace(/^[=+\-@']/, '・');
}

function doGet() {
  try { return reply({ ok: true, ...board() }); } catch (e) { return fail(e); }
}
/** 表示用のまとめ。60秒は同じ結果を使い回す。idの元の値は外に出さない */
function board() {
  const cache = CacheService.getScriptCache(), hit = cache.get('board');
  if (hit) return JSON.parse(hit);
  const R = rows('番付').filter((r) => r[6] !== true), V = rows('感想');
  const stars = V.map((r) => Number(r[2])).filter((n) => n >= 1 && n <= 5);
  const out = {
    players: R.length,
    sales: R.slice().sort((a, b) => b[2] - a[2]).slice(0, 30).map((r) => ({ key: r[0].slice(0, 10), name: String(r[1]), sum: Number(r[2]), era: Number(r[4]) })),
    fast: R.filter((r) => r[3] > 0).sort((a, b) => a[3] - b[3]).slice(0, 10).map((r) => ({ key: r[0].slice(0, 10), name: String(r[1]), all: Number(r[3]) })),
    reviews: V.filter((r) => r[5] === true && r[3]).slice(-30).reverse().map((r) => ({ name: String(r[1]), star: Number(r[2]), text: String(r[3]), at: new Date(r[4]).getTime() })),
    stars: { count: stars.length, avg: stars.length ? Math.round(stars.reduce((a, b) => a + b, 0) / stars.length * 10) / 10 : 0 },
  };
  cache.put('board', JSON.stringify(out), 60);
  return out;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const raw = e && e.postData ? e.postData.contents : '';
    if (!raw || raw.length > 3000) throw new UserError('送る内容が正しくありません。');
    const q = JSON.parse(raw);
    if (!/^[0-9a-f]{36}$/.test(String(q.id))) throw new UserError('送る内容が正しくありません。');
    const id = hash(q.id);
    throttle(q.kind + id);
    lock.waitLock(10000);
    if (q.kind === 'score') score(id, q);
    else if (q.kind === 'review') review(id, q);
    else if (q.kind === 'leave') leave(id);
    else throw new UserError('送る内容が正しくありません。');
    SpreadsheetApp.flush();
    CacheService.getScriptCache().remove('board');
    return reply({ ok: true, key: id.slice(0, 10) });
  } catch (err) { return fail(err); } finally { lock.releaseLock(); }
}
/** 同じ人は10秒に1回、全体では1分に120回まで */
function throttle(k) {
  const c = CacheService.getScriptCache(), all = 'n' + Math.floor(Date.now() / 60000), n = Number(c.get(all)) || 0;
  if (c.get(k) || n >= 120) throw new UserError('少し待ってから、もう一度送ってください。');
  c.put(k, '1', 10); c.put(all, String(n + 1), 120);
}
/** 記録：売上はいちばん多い値、速さはいちばん短い値を残す */
function score(id, q) {
  const name = clean(q.name, NAME_MAX), sum = Number(q.sum), era = Number(q.era), all = q.all == null ? '' : Number(q.all);
  if (!name) throw new UserError('ニックネームを入れてください。');
  if (!(sum >= 0 && sum < 1e40) || !(era >= 0 && era <= 5 && era % 1 === 0) || (all !== '' && !(all >= 900 && all < 1e9))) throw new UserError('記録を確かめられませんでした。');
  const s = SpreadsheetApp.getActive().getSheetByName('番付'), at = find(s, id), old = at ? s.getRange(at, 1, 1, 6).getValues()[0] : null;
  const best = old && old[3] ? (all === '' ? old[3] : Math.min(old[3], all)) : all;
  write(s, at, [id, name, Math.max(sum, old ? Number(old[2]) : 0), best, Math.max(era, old ? Number(old[4]) : 0), new Date()]);
}
/** 感想：1人1つ。書き直すと、もう一度確認するまで載らない */
function review(id, q) {
  const star = Number(q.star), text = clean(q.text, TEXT_MAX), name = clean(q.name, NAME_MAX) || '名無しの職人';
  if (!(star >= 1 && star <= 5 && star % 1 === 0)) throw new UserError('星を選んでください。');
  const s = SpreadsheetApp.getActive().getSheetByName('感想'), at = find(s, id);
  write(s, at, [id, name, star, text, new Date(), false]);
}
function leave(id) {
  const s = SpreadsheetApp.getActive().getSheetByName('番付'), at = find(s, id);
  if (at) s.deleteRow(at);
}
function find(s, id) {
  const n = lastRow(s);
  if (n < 2) return 0;
  const i = s.getRange(2, 1, n - 1, 1).getValues().findIndex((r) => r[0] === id);
  return i < 0 ? 0 : i + 2;
}
function write(s, at, v) {
  const to = at || lastRow(s) + 1;
  if (to > ROWS_MAX) throw new UserError('ただいま満員です。');
  if (to > s.getMaxRows()) s.insertRowsAfter(s.getMaxRows(), 100);
  s.getRange(to, 1, 1, v.length).setValues([v]);
}
class UserError extends Error {}
function fail(e) {
  if (!(e instanceof UserError)) console.error(e);
  return reply({ ok: false, error: e instanceof UserError ? e.message : 'サーバーでエラーが起きました。時間をおいて試してください。' });
}
