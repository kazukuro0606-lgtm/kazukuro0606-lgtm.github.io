/**
 * @fileoverview コンクール「制限時間・カット」シミュレーター
 * セクションごとの小節数・拍子・テンポから演奏時間を正確に算出し、カット案やテンポ変動を比較する。
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'kazumuse_cut_timer_v1';

  /**
   * @typedef {{
   *   active: boolean,
   *   name: string,
   *   bars: number,
   *   meter: string,
   *   unit: 'q'|'dq'|'e'|'h',
   *   bpm: number
   * }} SectionRow
   */

  /** 拍子選択肢と1小節の四分音符換算数 */
  const METERS = [
    { value: '4/4', quarters: 4 },
    { value: '3/4', quarters: 3 },
    { value: '2/4', quarters: 2 },
    { value: '2/2', quarters: 4 },
    { value: '6/8', quarters: 3 },
    { value: '9/8', quarters: 4.5 },
    { value: '12/8', quarters: 6 },
    { value: '3/8', quarters: 1.5 },
    { value: '5/8', quarters: 2.5 },
    { value: '5/4', quarters: 5 },
    { value: '7/8', quarters: 3.5 }
  ];

  /** テンポ単位の四分音符換算数 */
  const UNIT_QUARTERS = {
    q: 1,
    dq: 1.5,
    e: 0.5,
    h: 2
  };

  const SAMPLE_CONTEST = {
    limitSec: 420,
    rows: [
      { active: true, name: '冒頭〜[A] 導入ファンファーレ', bars: 24, meter: '4/4', unit: 'q', bpm: 132 },
      { active: true, name: '[A]〜[C] 第1主題', bars: 64, meter: '4/4', unit: 'q', bpm: 136 },
      { active: false, name: '[C]〜[D] 展開部（カット候補）', bars: 60, meter: '3/4', unit: 'q', bpm: 120 },
      { active: true, name: '[D]〜[F] 緩徐部（歌い上げ）', bars: 40, meter: '4/4', unit: 'q', bpm: 72 },
      { active: true, name: '[F]〜[H] 再現・盛り上がり', bars: 64, meter: '6/8', unit: 'dq', bpm: 112 },
      { active: true, name: '[H]〜Fine フィナーレ', bars: 48, meter: '2/4', unit: 'q', bpm: 152 }
    ]
  };

  const SAMPLE_ENSEMBLE = {
    limitSec: 300,
    rows: [
      { active: true, name: '第1楽章 冒頭〜[B]', bars: 42, meter: '4/4', unit: 'q', bpm: 126 },
      { active: true, name: '第2楽章 抜粋（しっとり）', bars: 24, meter: '3/4', unit: 'q', bpm: 76 },
      { active: true, name: '第3楽章 フィナーレ', bars: 64, meter: '2/4', unit: 'q', bpm: 144 }
    ]
  };

  /** @type {SectionRow[]} */
  let rows = [];

  const tbody = document.getElementById('sec-tbody');
  const limitPreset = document.getElementById('limit-preset');
  const limitSecInput = document.getElementById('limit-sec');
  const tempoScaleInput = document.getElementById('tempo-scale');
  const tempoScaleLabel = document.getElementById('tempo-scale-label');
  const totalTimeEl = document.getElementById('total-time');
  const diffBadgeEl = document.getElementById('diff-badge');
  const timeBarFill = document.getElementById('time-bar-fill');
  const meterSubEl = document.getElementById('meter-sub');
  const copyMsgEl = document.getElementById('copy-msg');

  /**
   * 1セクションの所要秒数を算出する
   * @param {SectionRow} r
   * @param {number} scalePct テンポ倍率(%)
   * @returns {number}
   */
  function calcRowSeconds(r, scalePct) {
    const meterObj = METERS.find((m) => m.value === r.meter) || METERS[0];
    const unitQ = UNIT_QUARTERS[r.unit] || 1;
    const effectiveBpm = Math.max(20, (Number(r.bpm) || 120) * (scalePct / 100));
    const beatsPerBar = meterObj.quarters / unitQ;
    const secPerBar = (60 / effectiveBpm) * beatsPerBar;
    return secPerBar * Math.max(0, Number(r.bars) || 0);
  }

  /**
   * 秒数を「M分SS秒」形式にフォーマットする
   * @param {number} sec
   * @returns {string}
   */
  function formatTime(sec) {
    const rounded = Math.round(Math.max(0, sec));
    const m = Math.floor(rounded / 60);
    const s = rounded % 60;
    return `${m}分${String(s).padStart(2, '0')}秒`;
  }

  /**
   * 状態を localStorage へ保存する
   */
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        limitSec: Number(limitSecInput.value) || 420,
        rows
      }));
    } catch (_) { /* ignore */ }
  }

  /**
   * 合計時間・メーター表示を更新する
   */
  function updateSummary() {
    const scalePct = Number(tempoScaleInput.value) || 100;
    tempoScaleLabel.textContent = `${scalePct}%`;

    const limitSec = Math.max(30, Number(limitSecInput.value) || 420);
    let activeSec = 0;
    let fullSec = 0;
    let cutCount = 0;

    rows.forEach((r, idx) => {
      const s = calcRowSeconds(r, scalePct);
      fullSec += s;
      if (r.active) {
        activeSec += s;
      } else {
        cutCount += 1;
      }
      const cell = document.getElementById(`row-sec-${idx}`);
      if (cell) cell.textContent = formatTime(s);
    });

    totalTimeEl.textContent = formatTime(activeSec);
    const diff = limitSec - activeSec;
    const ratio = Math.min(100, (activeSec / limitSec) * 100);
    timeBarFill.style.width = `${ratio}%`;
    timeBarFill.classList.toggle('is-over', diff < 0);

    if (diff < 0) {
      diffBadgeEl.className = 'diff-badge diff-over';
      diffBadgeEl.textContent = `${formatTime(Math.abs(diff))} オーバー！`;
    } else if (diff < 20) {
      diffBadgeEl.className = 'diff-badge diff-warn';
      diffBadgeEl.textContent = `あと ${formatTime(diff)}（ややギリギリ）`;
    } else {
      diffBadgeEl.className = 'diff-badge diff-ok';
      diffBadgeEl.textContent = `あと ${formatTime(diff)} 余裕あり`;
    }

    const savedSec = fullSec - activeSec;
    meterSubEl.textContent =
      `制限時間：${formatTime(limitSec)} ／ フル演奏時：${formatTime(fullSec)}` +
      (cutCount > 0 ? `（${cutCount}区間カットで −${formatTime(savedSec)} 短縮中）` : '（カットなし）');

    saveState();
  }

  /**
   * テーブル全体を描画する
   */
  function renderTable() {
    tbody.innerHTML = '';
    rows.forEach((r, idx) => {
      const tr = document.createElement('tr');
      if (!r.active) tr.classList.add('is-cut');

      const meterOpts = METERS.map((m) =>
        `<option value="${m.value}"${m.value === r.meter ? ' selected' : ''}>${m.value}</option>`
      ).join('');

      tr.innerHTML = `
        <td data-label="演奏する" style="text-align:center;">
          <input type="checkbox" ${r.active ? 'checked' : ''} aria-label="演奏に含める" />
        </td>
        <td data-label="セクション名"><input type="text" aria-label="セクション名" value="${r.name.replace(/"/g, '&quot;')}" /></td>
        <td data-label="小節数"><input type="number" inputmode="numeric" aria-label="小節数" min="1" max="999" value="${r.bars}" /></td>
        <td data-label="拍子"><select class="m-sel" aria-label="拍子">${meterOpts}</select></td>
        <td data-label="テンポ単位">
          <select class="u-sel" aria-label="テンポの単位">
            <option value="q"${r.unit === 'q' ? ' selected' : ''}>♩=</option>
            <option value="dq"${r.unit === 'dq' ? ' selected' : ''}>♩.=</option>
            <option value="h"${r.unit === 'h' ? ' selected' : ''}>𝅗𝅥=</option>
            <option value="e"${r.unit === 'e' ? ' selected' : ''}>♪=</option>
          </select>
        </td>
        <td data-label="BPM"><input type="number" inputmode="numeric" aria-label="BPM" min="24" max="300" value="${r.bpm}" /></td>
        <td data-label="時間" id="row-sec-${idx}" style="text-align:right; font-weight:700; white-space:nowrap;">0分00秒</td>
        <td class="cell-del" style="text-align:center;"><button type="button" class="del-btn">削除</button></td>
      `;

      const cb = tr.querySelector('input[type="checkbox"]');
      const nameIn = tr.querySelector('input[type="text"]');
      const barsIn = tr.querySelectorAll('input[type="number"]')[0];
      const bpmIn = tr.querySelectorAll('input[type="number"]')[1];
      const meterSel = tr.querySelector('.m-sel');
      const unitSel = tr.querySelector('.u-sel');
      const delBtn = tr.querySelector('.del-btn');

      cb.addEventListener('change', () => {
        r.active = cb.checked;
        tr.classList.toggle('is-cut', !r.active);
        updateSummary();
      });
      nameIn.addEventListener('input', () => { r.name = nameIn.value; saveState(); });
      barsIn.addEventListener('input', () => { r.bars = Number(barsIn.value) || 0; updateSummary(); });
      bpmIn.addEventListener('input', () => { r.bpm = Number(bpmIn.value) || 60; updateSummary(); });
      meterSel.addEventListener('change', () => { r.meter = meterSel.value; updateSummary(); });
      unitSel.addEventListener('change', () => { r.unit = unitSel.value; updateSummary(); });
      delBtn.addEventListener('click', () => {
        rows.splice(idx, 1);
        renderTable();
        updateSummary();
      });

      tbody.appendChild(tr);
    });
    updateSummary();
  }

  /**
   * 初期データの読み込み
   */
  function loadInitial() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.rows) && parsed.rows.length > 0) {
          rows = parsed.rows;
          limitSecInput.value = String(parsed.limitSec || 420);
          syncPresetSelect();
          renderTable();
          return;
        }
      }
    } catch (_) { /* ignore */ }
    loadSample(SAMPLE_CONTEST);
  }

  function syncPresetSelect() {
    const v = limitSecInput.value;
    if (v === '420' || v === '720' || v === '300') {
      limitPreset.value = v;
    } else {
      limitPreset.value = 'custom';
    }
  }

  function loadSample(sample) {
    rows = sample.rows.map((r) => ({ ...r }));
    limitSecInput.value = String(sample.limitSec);
    tempoScaleInput.value = '100';
    syncPresetSelect();
    renderTable();
  }

  limitPreset.addEventListener('change', () => {
    if (limitPreset.value !== 'custom') {
      limitSecInput.value = limitPreset.value;
      updateSummary();
    }
  });
  limitSecInput.addEventListener('input', () => {
    syncPresetSelect();
    updateSummary();
  });
  tempoScaleInput.addEventListener('input', updateSummary);

  document.getElementById('btn-add-row').addEventListener('click', () => {
    rows.push({ active: true, name: `セクション ${rows.length + 1}`, bars: 32, meter: '4/4', unit: 'q', bpm: 120 });
    renderTable();
  });

  document.getElementById('btn-sample-contest').addEventListener('click', () => loadSample(SAMPLE_CONTEST));
  document.getElementById('btn-sample-ensemble').addEventListener('click', () => loadSample(SAMPLE_ENSEMBLE));

  document.getElementById('btn-copy-summary').addEventListener('click', async () => {
    const scalePct = Number(tempoScaleInput.value) || 100;
    const lines = [
      `【コンクール演奏時間・カット試算】`,
      `合計時間：${totalTimeEl.textContent}（${diffBadgeEl.textContent}）`,
      `テンポ倍率：${scalePct}%`,
      '---'
    ];
    rows.forEach((r) => {
      const s = formatTime(calcRowSeconds(r, scalePct));
      lines.push(`${r.active ? '●' : '×[CUT]'} ${r.name}｜${r.bars}小節 (${r.meter}, BPM ${r.bpm}) → ${s}`);
    });
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      copyMsgEl.textContent = 'コピーしたよ！そのまま選曲会議メモやLINEに貼れます。';
    } catch (_) {
      copyMsgEl.textContent = 'コピーに失敗しました。';
    }
  });

  loadInitial();
})();
