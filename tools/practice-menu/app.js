/**
 * @fileoverview 今日の練習メニュー
 * 楽器・時間・テーマからメニューを作り、タイマーで順番に進める。
 * 練習は日によって入れかわる（drills.js の3つから2つ）。
 */
(function () {
  'use strict';

  const DRILLS = window.PRACTICE_DRILLS;
  const $ = (id) => document.getElementById(id);
  const gInst = $('g-inst');
  const gTime = $('g-time');
  const gFocus = $('g-focus');
  const gPiece = $('g-piece');
  const SAVE_KEY = 'kk-practice-menu';
  const LOG_KEY = 'kk-practice-log';
  const fields = [gInst, gTime, gFocus, gPiece];

  /** 合計がぴったりになる時間の割り振り [準備, 練習1, 練習2, 曲, 終わり] */
  const MINUTES = { 15: [3, 4, 0, 6, 2], 30: [5, 7, 5, 10, 3], 45: [7, 10, 8, 16, 4], 60: [10, 12, 10, 23, 5], 90: [12, 18, 15, 38, 7] };

  let shift = 0;
  /** @type {{ min: number, phase: string, title: string, tip: string }[]} */
  let items = [];

  const today = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  /** 日付が変わると1つずつ進む番号 */
  const dayNumber = () => {
    const d = new Date();
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  };
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };

  function build() {
    const inst = gInst.value;
    const mins = MINUTES[gTime.value] || MINUTES[30];
    const n = dayNumber() + shift;
    const warm = DRILLS.warmup[inst][n % 3];
    const pool = DRILLS[gFocus.value][inst];
    const a = pool[n % 3];
    const b = pool[(n + 1) % 3];
    const piece = gPiece.value.trim();
    const stage = gFocus.value === 'stage';
    items = [
      { min: mins[0], phase: '準備', title: warm[0], tip: warm[1] },
      { min: mins[1], phase: '練習1', title: a[0], tip: a[1] }
    ];
    if (mins[2]) items.push({ min: mins[2], phase: '練習2', title: b[0], tip: b[1] });
    items.push({
      min: mins[3],
      phase: '曲',
      title: piece || (stage ? '本番の曲を、通して1回' : '吹けない2〜4小節だけ'),
      tip: stage
        ? '止まらずに通して録音します。残りの時間で、気になったところを1つだけ直します。'
        : 'まちがえない速さまで遅くします。3回続けてできたら、少しだけ速く。'
    });
    items.push(inst === 'perc'
      ? { min: mins[4], phase: '終わり', title: 'ゆっくり打って、片づける', tip: '小さい音で力を抜いてから、バチとカバーを元の場所へ。' }
      : { min: mins[4], phase: '終わり', title: '楽な音をのばして、片づける', tip: 'いちばん楽な音を小さく2、3回。そのあと、楽器の水分を取ります。' });
  }

  function render() {
    build();
    $('menu-total').textContent = `合計 ${gTime.value}分`;
    const list = $('menu-list');
    list.textContent = '';
    items.forEach((it, i) => {
      const li = el('li', 'menu-item');
      li.dataset.i = String(i);
      const box = el('div');
      const meta = el('div', 'menu-meta');
      meta.append(el('span', 'menu-min', `${it.min}分`), el('span', 'menu-phase', it.phase));
      box.append(meta, el('p', 'menu-title', it.title), el('p', 'menu-tip', it.tip));
      li.append(box);
      list.append(li);
    });
    $('copy-msg').textContent = '';
  }

  // ---- 練習した日 ----
  function showLog() {
    const log = Remember.load(LOG_KEY);
    const days = log && Array.isArray(log.days) ? log.days : [];
    const month = days.filter((d) => String(d).startsWith(today().slice(0, 7))).length;
    $('log').textContent = month ? `今月、最後までできた日：${month}日` : '';
  }
  function addLog() {
    const log = Remember.load(LOG_KEY);
    const days = log && Array.isArray(log.days) ? log.days : [];
    if (!days.includes(today())) days.push(today());
    Remember.save(LOG_KEY, { days: days.slice(-400) });
    showLog();
  }

  // ---- タイマー（終わる時刻から計算するので、画面を切りかえてもずれない） ----
  let idx = -1;
  let endAt = 0;
  let left = 0;
  let paused = false;
  let ticker = 0;
  let audio = null;
  let lock = null;

  function beep(times) {
    if (!audio || !$('t-sound').checked) return;
    for (let i = 0; i < times; i += 1) {
      const t = audio.currentTime + i * 0.35;
      const o = audio.createOscillator();
      const g = audio.createGain();
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.25, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      o.connect(g).connect(audio.destination);
      o.start(t);
      o.stop(t + 0.3);
    }
  }
  async function keepAwake(on) {
    try {
      if (on && navigator.wakeLock && !lock) lock = await navigator.wakeLock.request('screen');
      if (!on && lock) { await lock.release(); lock = null; }
    } catch (_) { lock = null; }
  }

  function paint() {
    const running = idx >= 0;
    $('timer').hidden = !running;
    $('btn-start').hidden = running;
    $('settings').disabled = running;
    $('btn-other').disabled = running;
    document.querySelectorAll('.menu-item').forEach((li) => {
      const i = Number(li.dataset.i);
      li.classList.toggle('is-now', running && i === idx);
      li.classList.toggle('is-done', running && i < idx);
    });
    if (!running) return;
    const s = Math.max(0, Math.ceil(left / 1000));
    $('t-left').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    $('t-phase').textContent = `${items[idx].phase}（${idx + 1}/${items.length}）`;
    $('t-title').textContent = items[idx].title;
    $('t-tip').textContent = items[idx].tip;
    $('t-next').textContent = idx + 1 < items.length ? `次：${items[idx + 1].title}` : 'これで最後です';
    $('btn-pause').textContent = paused ? '再開する' : '一時停止';
    $('btn-skip').textContent = idx + 1 < items.length ? '次へ進む' : '終わる';
  }
  function go(i, over) {
    idx = i;
    left = items[i].min * 60000 - (over || 0);
    endAt = Date.now() + left;
  }
  function stop(finished) {
    clearInterval(ticker);
    idx = -1;
    paused = false;
    keepAwake(false);
    paint();
    $('done-msg').textContent = finished ? 'おつかれさまでした！ 今日の練習は終わりです。' : '';
    if (finished) { beep(3); addLog(); }
  }
  function advance(over) {
    let i = idx + 1;
    let rest = over || 0;
    while (i < items.length && rest >= items[i].min * 60000) { rest -= items[i].min * 60000; i += 1; }
    if (i >= items.length) { stop(true); return; }
    go(i, rest);
    beep(2);
  }
  function tick() {
    if (paused || idx < 0) return;
    left = endAt - Date.now();
    if (left <= 0) advance(-left);
    if (idx >= 0) paint();
  }

  $('btn-start').addEventListener('click', () => {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      audio = audio || new AC();
      audio.resume();
    } catch (_) { audio = null; }
    $('done-msg').textContent = '';
    paused = false;
    go(0);
    clearInterval(ticker);
    ticker = setInterval(tick, 250);
    keepAwake(true);
    paint();
    $('timer').scrollIntoView({ block: 'start', behavior: 'instant' });
  });
  $('btn-pause').addEventListener('click', () => {
    if (paused) { endAt = Date.now() + left; } else { left = endAt - Date.now(); }
    paused = !paused;
    paint();
  });
  $('btn-skip').addEventListener('click', () => {
    paused = false;
    advance(0);
    paint();
  });
  $('btn-stop').addEventListener('click', () => stop(false));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible' || idx < 0) return;
    lock = null;
    keepAwake(true);
    tick();
  });

  // ---- 設定 ----
  Remember.restoreForm(SAVE_KEY, fields);
  fields.forEach((f) => f.addEventListener(f === gPiece ? 'input' : 'change', () => {
    Remember.saveForm(SAVE_KEY, fields);
    render();
  }));
  $('btn-other').addEventListener('click', () => { shift += 1; render(); });
  $('btn-copy').addEventListener('click', async () => {
    const text = [`今日の練習メニュー（${gTime.value}分）`, ...items.map((it) => `・${it.min}分　${it.title}\n　${it.tip}`)].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      $('copy-msg').textContent = 'コピーしました。';
    } catch (_) {
      $('copy-msg').textContent = 'コピーできませんでした。';
    }
  });

  render();
  showLog();
  paint();
})();
