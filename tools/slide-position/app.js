/**
 * @fileoverview トロンボーンのポジション早見＆さがしの画面。
 * 選んでいる音は「五線の段（step）」と「♭♮♯（acc）」で持ち、そこから高さを計算する。
 */
(function () {
  'use strict';
  const D = window.SlideData;
  const $ = (id) => document.getElementById(id);
  const STORE = 'slide-position:v1';
  const state = { step: 9, acc: -1, valve: false, doremi: false, tab: 'note', oct: 1, pos: 1, lever: false };

  const midi = () => D.midiOf(state.step, state.acc);
  const name = (s) => D.nameOf(s.step, s.acc, state.doremi);
  const speakAcc = (t) => t.replace('♭', 'のフラット').replace('♯', 'のシャープ');

  // ---- 五線 ----
  const GAP = 6; // 1段の高さ
  const yOf = (step) => 110 - step * GAP;

  /** 五線・ヘ音記号・音符を1つ描く。from, to は見せる段の範囲 */
  function staffSvg(s, from, to, width) {
    const y = yOf(s.step);
    const x = width * 0.66;
    let g = '';
    for (let i = 0; i <= 8; i += 2) g += `<path d="M6 ${yOf(i)}H${width - 6}" stroke="#4a5738" stroke-width="1.2"/>`;
    for (let i = 10; i <= s.step; i += 2) g += `<path d="M${x - 14} ${yOf(i)}H${x + 14}" stroke="#1b2410" stroke-width="1.5"/>`;
    for (let i = -2; i >= s.step; i -= 2) g += `<path d="M${x - 14} ${yOf(i)}H${x + 14}" stroke="#1b2410" stroke-width="1.5"/>`;
    // ヘ音記号（2つの点の間が F の線）
    const f = yOf(6);
    g += `<g fill="#1b2410"><circle cx="16" cy="${f}" r="4"/><path d="M12.2 ${f - 1}C12.5 ${f - 9} 18 ${f - 12.5} 24 ${f - 12.5}C32.5 ${f - 12.5} 37 ${f - 7} 37 ${f + 1}C37 ${f + 14} 27 ${f + 23} 11 ${f + 29}L10.4 ${f + 27.8}C23 ${f + 21.5} 31 ${f + 13} 31 ${f + 1}C31 ${f - 6.5} 28.5 ${f - 11} 23 ${f - 11}C18.5 ${f - 11} 15 ${f - 8.5} 13.8 ${f - 3.2}Z"/><circle cx="42.5" cy="${f - 6}" r="2.3"/><circle cx="42.5" cy="${f + 6}" r="2.3"/></g>`;
    // 臨時記号
    const ax = x - 20;
    if (s.acc < 0) g += `<path d="M${ax - 3} ${y - 17}V${y + 6}C${ax + 9} ${y - 1} ${ax + 6} ${y - 9} ${ax - 3} ${y - 2}" fill="none" stroke="#1b2410" stroke-width="1.8"/>`;
    if (s.acc > 0) g += `<path d="M${ax - 2.5} ${y - 10}V${y + 12}M${ax + 2.5} ${y - 12}V${y + 10}M${ax - 6} ${y - 2}L${ax + 6} ${y - 5.5}M${ax - 6} ${y + 5.5}L${ax + 6} ${y + 2}" fill="none" stroke="#1b2410" stroke-width="1.8"/>`;
    // 全音符
    g += `<ellipse cx="${x}" cy="${y}" rx="8.6" ry="5.8" fill="#1b2410"/><ellipse cx="${x}" cy="${y}" rx="3.4" ry="4.6" fill="#fff" transform="rotate(-25 ${x} ${y})"/>`;
    const top = yOf(to);
    return `<svg viewBox="0 0 ${width} ${yOf(from) - top}" aria-hidden="true" focusable="false"><g transform="translate(0 ${-top})">${g}</g></svg>`;
  }

  // ---- スライドの目盛り ----
  const xOf = (pos) => 24 + D.stretch(pos) / D.stretch(7.5) * 300;

  /** @param {{at:number, kind:string}[]} marks - kind: main / alt / f */
  function rulerSvg(marks) {
    const label = { main: '基本', alt: '替え', f: 'F管' };
    let g = '<path d="M14 46H336" stroke="#43561a" stroke-width="3"/>';
    for (let p = 1; p <= 7; p++) g += `<path d="M${xOf(p)} 38V54" stroke="#43561a" stroke-width="2"/><text x="${xOf(p)}" y="70" text-anchor="middle" font-size="14" font-weight="700" fill="#1b2410">${p}</text>`;
    marks.forEach((m) => {
      const x = xOf(m.at);
      const fill = m.kind === 'main' ? '#43561a' : '#fff';
      const shape = m.kind === 'f' ? `M${x - 7} 22H${x + 7}V36H${x - 7}Z` : `M${x - 9} 22H${x + 9}L${x} 38Z`;
      g += `<path d="${shape}" fill="${fill}" stroke="#43561a" stroke-width="2"/><text x="${x}" y="15" text-anchor="middle" font-size="13" font-weight="700" fill="#1b2410">${label[m.kind]}</text>`;
    });
    g += '<text x="14" y="88" font-size="12" fill="#4a5738">手前（短い）</text><text x="336" y="88" text-anchor="end" font-size="12" fill="#4a5738">遠い（長い）</text>';
    return `<svg viewBox="0 0 350 94" aria-hidden="true" focusable="false">${g}</svg>`;
  }

  // ---- 音 → ポジション ----
  function renderNote() {
    const n = D.find(midi());
    const cur = { step: state.step, acc: state.acc };
    $('staff').innerHTML = staffSvg(cur, -8, 18.5, 150);
    $('note-name').textContent = name(cur);
    // 白い鍵盤の音をふつうに書いたときは、Fes などの珍しい書き方を出さない
    const usual = D.spellings(n.midi)[0];
    const same = usual.acc === 0 && state.acc === 0 ? [] : D.spellings(n.midi).filter((s) => s.step !== cur.step).map(name);
    $('note-same').textContent = same.length ? `${same.join('、')} と同じ高さ` : '';
    $('note-place').textContent = D.staffPlace(state.step);

    document.querySelectorAll('input[name="acc"]').forEach((el) => {
      el.checked = +el.value === state.acc;
      el.disabled = !D.inRange(state.step, +el.value);
    });
    $('up').disabled = !canMove(1);
    $('down').disabled = !canMove(-1);

    const f = state.valve ? n.f : [];
    const marks = [];
    if (n.main) marks.push({ at: n.main.pos, kind: 'main' });
    n.alts.forEach((p) => marks.push({ at: p.pos, kind: 'alt' }));
    f.forEach((p) => marks.push({ at: D.fToSlide(p.pos), kind: 'f' }));

    let html = '';
    const speak = [];
    const row = (label, big, sub, cls) => `<div class="ans ${cls}"><dt>${label}</dt><dd><strong>${big}</strong>${sub ? `<span>${sub}</span>` : ''}</dd></div>`;
    if (n.main) {
      const h = D.habit(n.main);
      const low = n.main.partial === 1 ? 'ペダルトーン（いちばん下の音）' : `第${n.main.partial}倍音`;
      html += row('基本', n.main.pos, h ? `${low}。${h.text}` : low, 'ans-main');
      speak.push(`基本は${n.main.pos}ポジション${h ? '。' + h.text : ''}`);
    }
    n.alts.forEach((p) => {
      const h = D.habit(p);
      html += row('替え', p.pos, `第${p.partial}倍音。${h ? h.text : ''}`, '');
      speak.push(`替えは${p.pos}ポジション`);
    });
    f.forEach((p) => {
      html += row('F管', `F${p.pos}`, `レバーを押して、${D.F_PLACE[p.pos]}（目安）`, '');
      speak.push(`F管のレバーを押すと、${D.F_PLACE[p.pos]}`);
    });
    if (!marks.length) {
      const msg = !state.valve && n.f.length
        ? 'F管なしのテナーでは出せない音です。F管つきなら出せます。'
        : state.valve
          ? 'F管が1つの楽器では、スライドの長さが足りない音です。'
          : 'F管なしのテナーでは出せない音です。';
      html = `<div class="ans ans-none"><dt>出せない音</dt><dd><span>${msg}</span></dd></div>`;
      speak.push(msg);
    } else if (!state.valve && n.f.length) {
      html += '<p class="hint">F管つきの楽器なら、レバーを使う吹き方もあります。</p>';
    }
    $('answer').innerHTML = html;
    $('ruler').innerHTML = marks.length ? rulerSvg(marks) : '';
    $('ruler').hidden = !marks.length;
    say(`${speakAcc(name(cur))}、${D.staffPlace(state.step)}。${speak.join('。')}`);
    renderKeys();
  }

  let ready = false;
  function say(text) { if (ready) $('live').textContent = text; }

  /** 五線の上で1段動かす。動かした先は ♮ にもどす */
  function target(dir) {
    const step = state.step + dir;
    const acc = [0, -1].find((a) => D.inRange(step, a));
    return acc === undefined ? null : { step, acc };
  }
  function canMove(dir) { return !!target(dir); }
  function pick(s) {
    state.step = s.step;
    state.acc = s.acc;
    state.oct = octOf(midi());
    renderNote();
    save();
  }
  function octOf(m) { return m < 48 ? 0 : m < 60 ? 1 : 2; }

  // ---- 鍵盤 ----
  const OCTS = [[34, 47, 8], [48, 59, 7], [60, 70, 7]];
  const BLACK = [1, 3, 6, 8, 10];
  function buildKeys() {
    $('keys').innerHTML = OCTS.map(([from, to, units], i) => {
      let x = 0;
      let html = '';
      for (let m = from; m <= to; m++) {
        const black = BLACK.includes(m % 12);
        const left = black ? Math.max(0, x - 0.36) : x;
        html += `<button type="button" class="key ${black ? 'key-b' : 'key-w'}" data-midi="${m}" style="left:${left / units * 100}%;width:${(black ? 0.72 : 1) / units * 100}%"><span></span></button>`;
        if (!black) x++;
      }
      return `<div class="oct" data-oct="${i}" style="--u:${units}">${html}</div>`;
    }).join('');
    $('keys').addEventListener('click', (e) => {
      const b = e.target.closest('[data-midi]');
      if (b) pick(D.spellings(+b.dataset.midi)[0]);
    });
  }
  const OCT_LABEL = ['低い', 'まんなか', '高い'];
  function renderKeys() {
    document.querySelectorAll('.key').forEach((b) => {
      const m = +b.dataset.midi;
      const n = D.find(m);
      const s = D.spellings(m)[0];
      const no = !n.main && !(state.valve && n.f.length);
      b.firstChild.textContent = name(s);
      b.classList.toggle('is-none', no);
      b.setAttribute('aria-pressed', String(m === midi()));
      b.setAttribute('aria-label', `${speakAcc(name(s))}、${OCT_LABEL[octOf(m)]}音${no ? '、出せない音' : ''}`);
    });
    document.querySelectorAll('.oct').forEach((o) => o.classList.toggle('is-shown', +o.dataset.oct === state.oct));
    document.querySelectorAll('input[name="oct"]').forEach((el) => { el.checked = +el.value === state.oct; });
  }

  // ---- ポジション → 音 ----
  function renderPos() {
    const lever = state.valve && state.lever;
    $('lever-box').hidden = !state.valve;
    document.querySelectorAll('input[name="lever"]').forEach((el) => { el.checked = (el.value === '1') === lever; });
    document.querySelectorAll('input[name="pos"]').forEach((el) => {
      el.disabled = lever && +el.value === 7;
      el.checked = +el.value === state.pos;
    });
    const list = D.notesAt(state.pos, lever);
    $('pos-title').textContent = lever ? `F${state.pos}（レバーを押す）で出せる音` : `${state.pos}ポジションで出せる音`;
    $('pos-note').textContent = lever
      ? `${D.F_PLACE[state.pos]}（目安）。F管は管が長いので、番号ごとの間隔も広くなります。`
      : '低い音から順に並べています。';
    $('pos-list').innerHTML = list.map((r) => {
      const s = D.spellings(r.midi)[0];
      const h = D.habit(r.place);
      const kind = r.kind === 'main' ? '基本' : r.kind === 'alt' ? '替え' : 'F管';
      const part = r.place.partial === 1 ? 'ペダル' : `第${r.place.partial}倍音`;
      return `<li><button type="button" class="note-card" data-step="${s.step}" data-acc="${s.acc}" aria-label="${speakAcc(name(s))}、${D.staffPlace(s.step)}、${kind}、${part}${h ? '、' + h.label : ''}。くわしく見る">
        ${staffSvg(s, -6.5, 18.5, 120)}<strong>${name(s)}</strong><span class="kind kind-${r.kind}">${kind}</span><small>${part}${h ? `<br>${h.label}` : ''}</small></button></li>`;
    }).join('');
    $('pos-ruler').innerHTML = rulerSvg([{ at: lever ? D.fToSlide(state.pos) : state.pos, kind: lever ? 'f' : 'main' }]).replace('>基本<', '>ここ<');
    if (state.tab === 'pos') say(`${$('pos-title').textContent}、${list.length}個`);
  }

  // ---- 音を鳴らす（和音判定と同じ、小さめの三角波） ----
  let audio = null;
  function play() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audio) audio = new AC();
    if (audio.state === 'suspended') audio.resume();
    const t = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = 'triangle';
    osc.frequency.value = 442 * Math.pow(2, (midi() - 69) / 12);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.18, t + 0.03);
    gain.gain.setValueAtTime(0.18, t + 0.9);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 1.2);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(t);
    osc.stop(t + 1.25);
  }

  // ---- 切りかえ ----
  function showTab(tab, focus) {
    state.tab = tab;
    ['note', 'pos'].forEach((k) => {
      const on = k === tab;
      const b = $('tab-' + k);
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
      $('pane-' + k).hidden = !on;
      if (on && focus) b.focus();
    });
  }
  function renderAll() {
    document.querySelectorAll('input[name="inst"]').forEach((el) => { el.checked = (el.value === 'f') === state.valve; });
    document.querySelectorAll('input[name="naming"]').forEach((el) => { el.checked = (el.value === 'doremi') === state.doremi; });
    renderNote();
    renderPos();
    document.querySelectorAll('[data-scale]').forEach((el) => {
      el.querySelector('span').textContent = name(D.spellings(+el.dataset.scale)[0]);
    });
  }
  function save() { window.Remember.save(STORE, { valve: state.valve, doremi: state.doremi }); }
  function onRadio(group, fn) {
    document.querySelectorAll(`input[name="${group}"]`).forEach((el) => el.addEventListener('change', () => { if (el.checked) fn(el.value); }));
  }

  const saved = window.Remember.load(STORE);
  if (saved) { state.valve = saved.valve === true; state.doremi = saved.doremi === true; }
  buildKeys();

  onRadio('inst', (v) => { state.valve = v === 'f'; if (!state.valve) state.lever = false; renderAll(); save(); });
  onRadio('naming', (v) => { state.doremi = v === 'doremi'; renderAll(); save(); });
  onRadio('acc', (v) => pick({ step: state.step, acc: +v }));
  onRadio('oct', (v) => { state.oct = +v; renderKeys(); });
  onRadio('pos', (v) => { state.pos = +v; renderPos(); });
  onRadio('lever', (v) => { state.lever = v === '1'; if (state.lever && state.pos === 7) state.pos = 6; renderPos(); });
  $('up').addEventListener('click', () => { const t = target(1); if (t) pick(t); });
  $('down').addEventListener('click', () => { const t = target(-1); if (t) pick(t); });
  $('play').addEventListener('click', play);
  $('staff').addEventListener('click', (e) => {
    const r = $('staff').firstChild.getBoundingClientRect();
    const step = Math.round(18.5 - (e.clientY - r.top) / r.height * 26.5);
    const acc = [0, -1].find((a) => D.inRange(step, a));
    if (acc !== undefined) pick({ step, acc });
  });
  $('pos-list').addEventListener('click', (e) => {
    const b = e.target.closest('.note-card');
    if (!b) return;
    showTab('note', true);
    pick({ step: +b.dataset.step, acc: +b.dataset.acc });
  });
  ['note', 'pos'].forEach((k) => {
    $('tab-' + k).addEventListener('click', () => showTab(k));
    $('tab-' + k).addEventListener('keydown', (e) => {
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
        e.preventDefault();
        showTab(e.key === 'Home' ? 'note' : e.key === 'End' ? 'pos' : k === 'note' ? 'pos' : 'note', true);
      }
    });
  });

  state.oct = octOf(midi());
  showTab('note');
  renderAll();
  ready = true;
})();
