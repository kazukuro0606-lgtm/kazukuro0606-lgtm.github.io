/**
 * @file online.js
 * @description みんなの番付と感想の送受信。ゲーム（play.html）と紹介ページ（index.html）の両方で使う。
 * 保存先が空なら window.HIBIKI.on が false になり、通信はいっさいしない。
 */
(function () {
  'use strict';
  const url = String(window.HIBIKI_SERVER || '');
  const on = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url);
  const KEY = 'hibiki-online';
  /** このブラウザの登録。id=本人だけが知る合言葉（画面には出さない） / key=番付で自分を見分ける印 */
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const save = (o) => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch { /* 保存できなくても遊べる */ } };
  const me = load();
  const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(18)), (b) => b.toString(16).padStart(2, '0')).join('');

  async function call(init) {
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), 20000);
    try {
      const r = await fetch(url, { ...init, signal: stop.signal });
      const d = await r.json();
      if (!d.ok) throw new Error(d.error || 'うまく送れませんでした。');
      return d;
    } catch (e) {
      throw e instanceof TypeError || e instanceof SyntaxError || e.name === 'AbortError' ? new Error('つながりませんでした。時間をおいて試してください。') : e;
    } finally { clearTimeout(t); }
  }
  /** 番付と感想を読む：{sales:[{name,sum,era,key}], fast:[{name,all,key}], players, reviews:[{name,star,text,at}], stars:{avg,count}} */
  const read = () => call({});
  /** 書きこむ。Content-Type を text/plain にすると、事前確認の通信なしで送れる */
  async function send(kind, data) {
    if (!me.id) { me.id = newId(); save(me); }
    const d = await call({ method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ kind, id: me.id, ...data }) });
    if (d.key) me.key = d.key;
    if (kind === 'score') me.name = data.name;
    if (kind === 'leave') delete me.name;
    save(me);
    return d;
  }
  window.HIBIKI = { on, me, read, send };
})();
