/**
 * @fileoverview 吹奏楽「代奏・持ち替え」移調＆音域チェッカー
 * 元の楽譜の楽器と代奏楽器の移調差・調号変化・実用音域判定をリアルタイム算出する。
 */
(function () {
  'use strict';

  /**
   * @typedef {{
   *   id: string,
   *   name: string,
   *   keyLabel: string,
   *   writtenToConcert: number,
   *   fifthsOffset: number,
   *   minConcert: number,
   *   maxConcert: number,
   *   comfortMin: number,
   *   comfortMax: number,
   *   defaultLowWritten: [number, number],
   *   defaultHighWritten: [number, number]
   * }} InstSpec
   */

  /** @type {InstSpec[]} */
  const INSTRUMENTS = [
    { id: 'flute', name: 'フルート（C管）', keyLabel: 'in C', writtenToConcert: 0, fifthsOffset: 0, minConcert: 60, maxConcert: 96, comfortMin: 65, comfortMax: 91, defaultLowWritten: [0, 4], defaultHighWritten: [7, 6] },
    { id: 'piccolo', name: 'ピッコロ（C管・1オクターブ上）', keyLabel: 'in C (8va)', writtenToConcert: 12, fifthsOffset: 0, minConcert: 74, maxConcert: 108, comfortMin: 79, comfortMax: 103, defaultLowWritten: [2, 4], defaultHighWritten: [7, 6] },
    { id: 'oboe', name: 'オーボエ（C管）', keyLabel: 'in C', writtenToConcert: 0, fifthsOffset: 0, minConcert: 58, maxConcert: 91, comfortMin: 62, comfortMax: 84, defaultLowWritten: [2, 4], defaultHighWritten: [0, 6] },
    { id: 'clarinet-bb', name: 'B管クラリネット', keyLabel: 'in B', writtenToConcert: -2, fifthsOffset: 2, minConcert: 50, maxConcert: 91, comfortMin: 53, comfortMax: 82, defaultLowWritten: [4, 3], defaultHighWritten: [0, 6] },
    { id: 'bass-cl', name: 'バスクラリネット（B管・ト音記譜）', keyLabel: 'in B (-8va)', writtenToConcert: -14, fifthsOffset: 2, minConcert: 37, maxConcert: 70, comfortMin: 40, comfortMax: 65, defaultLowWritten: [4, 3], defaultHighWritten: [7, 5] },
    { id: 'bassoon', name: 'ファゴット（C管・ヘ音）', keyLabel: 'in C', writtenToConcert: 0, fifthsOffset: 0, minConcert: 34, maxConcert: 72, comfortMin: 38, comfortMax: 67, defaultLowWritten: [5, 2], defaultHighWritten: [5, 4] },
    { id: 'soprano-sax', name: 'ソプラノサックス（B管）', keyLabel: 'in B', writtenToConcert: -2, fifthsOffset: 2, minConcert: 56, maxConcert: 87, comfortMin: 60, comfortMax: 82, defaultLowWritten: [0, 4], defaultHighWritten: [0, 6] },
    { id: 'alto-sax', name: 'アルトサックス（Es管）', keyLabel: 'in Es', writtenToConcert: -9, fifthsOffset: 3, minConcert: 49, maxConcert: 80, comfortMin: 53, comfortMax: 77, defaultLowWritten: [0, 4], defaultHighWritten: [0, 6] },
    { id: 'tenor-sax', name: 'テナーサックス（B管）', keyLabel: 'in B (-8va)', writtenToConcert: -14, fifthsOffset: 2, minConcert: 44, maxConcert: 75, comfortMin: 48, comfortMax: 72, defaultLowWritten: [0, 4], defaultHighWritten: [0, 6] },
    { id: 'bari-sax', name: 'バリトンサックス（Es管）', keyLabel: 'in Es (-8va)', writtenToConcert: -21, fifthsOffset: 3, minConcert: 37, maxConcert: 68, comfortMin: 41, comfortMax: 65, defaultLowWritten: [0, 4], defaultHighWritten: [0, 6] },
    { id: 'trumpet', name: 'B管トランペット', keyLabel: 'in B', writtenToConcert: -2, fifthsOffset: 2, minConcert: 52, maxConcert: 82, comfortMin: 55, comfortMax: 77, defaultLowWritten: [7, 3], defaultHighWritten: [7, 5] },
    { id: 'horn', name: 'Fホルン', keyLabel: 'in F', writtenToConcert: -7, fifthsOffset: 1, minConcert: 35, maxConcert: 77, comfortMin: 43, comfortMax: 72, defaultLowWritten: [7, 3], defaultHighWritten: [7, 5] },
    { id: 'trombone', name: 'トロンボーン（C管・ヘ音）', keyLabel: 'in C', writtenToConcert: 0, fifthsOffset: 0, minConcert: 40, maxConcert: 70, comfortMin: 41, comfortMax: 65, defaultLowWritten: [5, 2], defaultHighWritten: [5, 4] },
    { id: 'euphonium', name: 'ユーフォニアム（C管・ヘ音）', keyLabel: 'in C', writtenToConcert: 0, fifthsOffset: 0, minConcert: 40, maxConcert: 70, comfortMin: 41, comfortMax: 65, defaultLowWritten: [5, 2], defaultHighWritten: [5, 4] },
    { id: 'tuba', name: 'チューバ（C管・ヘ音）', keyLabel: 'in C', writtenToConcert: 0, fifthsOffset: 0, minConcert: 29, maxConcert: 65, comfortMin: 32, comfortMax: 58, defaultLowWritten: [5, 1], defaultHighWritten: [5, 3] }
  ];

  const NOTE_NAMES_FLAT = ['C', 'Des', 'D', 'Es', 'E', 'F', 'Ges', 'G', 'As', 'A', 'B', 'H'];
  const NOTE_NAMES_JA = ['ド', 'レ♭', 'レ', 'ミ♭', 'ミ', 'ファ', 'ソ♭', 'ソ', 'ラ♭', 'ラ', 'シ♭', 'シ'];

  /** 半音差(0..11)の日本語音程名 */
  const INTERVAL_JA = [
    '同度（移調なし）',
    '短2度',
    '長2度',
    '短3度',
    '長3度',
    '完全4度',
    '増4度／減5度',
    '完全5度',
    '短6度',
    '長6度',
    '短7度',
    '長7度'
  ];

  const PRESETS = {
    'ob-ssax': { orig: 'oboe', target: 'soprano-sax', low: [2, 4], high: [0, 6], oct: 0 },
    'hrn-asax': { orig: 'horn', target: 'alto-sax', low: [7, 3], high: [7, 5], oct: 0 },
    'bsn-euph': { orig: 'bassoon', target: 'euphonium', low: [5, 2], high: [5, 4], oct: 0 },
    'bcl-bsax': { orig: 'bass-cl', target: 'bari-sax', low: [4, 3], high: [7, 5], oct: 0 },
    'trb-tsax': { orig: 'trombone', target: 'tenor-sax', low: [5, 2], high: [5, 4], oct: 0 }
  };

  const origSel = document.getElementById('orig-inst');
  const targetSel = document.getElementById('target-inst');
  const lowPcSel = document.getElementById('low-pc');
  const lowOctSel = document.getElementById('low-oct');
  const highPcSel = document.getElementById('high-pc');
  const highOctSel = document.getElementById('high-oct');
  const octShiftSel = document.getElementById('oct-shift');

  /**
   * MIDI番号を「C4（ド）」形式で返す
   * @param {number} midi
   * @returns {string}
   */
  function formatMidi(midi) {
    const pc = ((midi % 12) + 12) % 12;
    const oct = Math.floor(midi / 12) - 1;
    return `${NOTE_NAMES_FLAT[pc]}${oct}（${NOTE_NAMES_JA[pc]}）`;
  }

  /**
   * 半音差を分かりやすい日本語の移調表現にする
   * @param {number} diff 代奏記譜音 - 元記譜音
   * @returns {string}
   */
  function describeShift(diff) {
    if (diff === 0) return 'そのまま同じ音で読んでOK（移調なし）';
    const dir = diff > 0 ? '上' : '下';
    const abs = Math.abs(diff);
    const oct = Math.floor(abs / 12);
    const rem = abs % 12;
    if (oct === 0) {
      return `元譜より「${INTERVAL_JA[rem]} ${dir}」（半音${abs}つ${dir}）で読む`;
    }
    if (rem === 0) {
      return `元譜より「${oct}オクターブ ${dir}」で読む`;
    }
    return `元譜より「${oct}オクターブ＋${INTERVAL_JA[rem]} ${dir}」（半音${abs}つ${dir}）で読む`;
  }

  /**
   * 調号変化を説明する
   * @param {number} deltaFifths target.fifthsOffset - orig.fifthsOffset
   * @returns {string}
   */
  function describeKeySig(deltaFifths) {
    if (deltaFifths === 0) return '調号（♯・♭の数）は変わりません。';
    if (deltaFifths > 0) {
      return `調号は「♯が${deltaFifths}つ増える（または♭が${deltaFifths}つ減る）」方向へ変わります。`;
    }
    const n = Math.abs(deltaFifths);
    return `調号は「♭が${n}つ増える（または♯が${n}つ減る）」方向へ変わります。`;
  }

  /**
   * 選択肢を初期化する
   */
  function initSelects() {
    INSTRUMENTS.forEach((inst) => {
      origSel.add(new Option(inst.name, inst.id));
      targetSel.add(new Option(inst.name, inst.id));
    });
    NOTE_NAMES_FLAT.forEach((n, i) => {
      lowPcSel.add(new Option(`${n}（${NOTE_NAMES_JA[i]}）`, String(i)));
      highPcSel.add(new Option(`${n}（${NOTE_NAMES_JA[i]}）`, String(i)));
    });
    for (let o = 1; o <= 7; o += 1) {
      lowOctSel.add(new Option(`${o}（オクターブ${o}）`, String(o)));
      highOctSel.add(new Option(`${o}（オクターブ${o}）`, String(o)));
    }
  }

  /**
   * 計算・画面更新
   */
  function update() {
    const orig = INSTRUMENTS.find((i) => i.id === origSel.value) || INSTRUMENTS[0];
    const target = INSTRUMENTS.find((i) => i.id === targetSel.value) || INSTRUMENTS[1];

    let lowW = (Number(lowOctSel.value) + 1) * 12 + Number(lowPcSel.value);
    let highW = (Number(highOctSel.value) + 1) * 12 + Number(highPcSel.value);
    if (lowW > highW) {
      const tmp = lowW;
      lowW = highW;
      highW = tmp;
    }

    const octShift = Number(octShiftSel.value);
    const lowConcert = lowW + orig.writtenToConcert + octShift;
    const highConcert = highW + orig.writtenToConcert + octShift;

    const lowTargetW = lowConcert - target.writtenToConcert;
    const highTargetW = highConcert - target.writtenToConcert;
    const writtenDiff = (orig.writtenToConcert - target.writtenToConcert) + octShift;
    const deltaFifths = target.fifthsOffset - orig.fifthsOffset;

    document.getElementById('sum-kicker').textContent = `${orig.name} → ${target.name}`;
    document.getElementById('sum-main').textContent = describeShift(writtenDiff);
    document.getElementById('sum-sub').textContent = describeKeySig(deltaFifths);

    // 音域判定
    const statusEl = document.getElementById('range-status');
    const detailEl = document.getElementById('range-detail');

    const belowMin = lowConcert < target.minConcert;
    const aboveMax = highConcert > target.maxConcert;
    const inComfort = lowConcert >= target.comfortMin && highConcert <= target.comfortMax;

    if (belowMin || aboveMax) {
      statusEl.innerHTML = '<span class="status-pill status-ng">音域外あり（オクターブ調整が必要）</span>';
      const reasons = [];
      if (belowMin) reasons.push(`最低音が${target.name}の下限（実音 ${formatMidi(target.minConcert)}）を下回っています。`);
      if (aboveMax) reasons.push(`最高音が${target.name}の上限（実音 ${formatMidi(target.maxConcert)}）を超えています。`);
      detailEl.textContent = reasons.join(' ') + ' 上の「オクターブ調整」を切り替えて試してみてください。';
    } else if (inComfort) {
      statusEl.innerHTML = '<span class="status-pill status-ok">◎ 快適音域内（無理なく代奏OK）</span>';
      detailEl.textContent = `${target.name}の鳴りやすい快適音域（実音 ${formatMidi(target.comfortMin)} 〜 ${formatMidi(target.comfortMax)}）にきれいに収まっています。`;
    } else {
      statusEl.innerHTML = '<span class="status-pill status-warn">△ 吹けるがやや高音／低音がきつめ</span>';
      detailEl.textContent = `実用音域内ですが、一部が端の音域に入ります。息の支えや音程に注意し、きつければオクターブ調整も検討してください。`;
    }

    document.getElementById('pitch-detail').innerHTML =
      `<strong>元譜（記譜）：</strong>${formatMidi(lowW)} 〜 ${formatMidi(highW)}<br>` +
      `<strong>鳴る実音：</strong>${formatMidi(lowConcert)} 〜 ${formatMidi(highConcert)}<br>` +
      `<strong>代奏譜（記譜）：</strong>${formatMidi(lowTargetW)} 〜 ${formatMidi(highTargetW)}`;

    // 12音早見表
    const modDiff = ((writtenDiff % 12) + 12) % 12;
    const headerRow = NOTE_NAMES_FLAT.map((n) => `<th>${n}</th>`).join('');
    const targetRow = NOTE_NAMES_FLAT.map((_, i) => `<td><strong>${NOTE_NAMES_FLAT[(i + modDiff) % 12]}</strong></td>`).join('');
    document.getElementById('mapping-table').innerHTML =
      `<thead><tr><th>元譜の音</th>${headerRow}</tr></thead>` +
      `<tbody><tr><th>代奏で読む音</th>${targetRow}</tr></tbody>`;
  }

  /**
   * プリセットを適用する
   * @param {string} key
   */
  function applyPreset(key) {
    const p = PRESETS[key];
    if (!p) return;
    origSel.value = p.orig;
    targetSel.value = p.target;
    lowPcSel.value = String(p.low[0]);
    lowOctSel.value = String(p.low[1]);
    highPcSel.value = String(p.high[0]);
    highOctSel.value = String(p.high[1]);
    octShiftSel.value = String(p.oct);
    update();
  }

  const SAVE_KEY = 'kk-transpose-checker';
  const fields = [origSel, targetSel, lowPcSel, lowOctSel, highPcSel, highOctSel, octShiftSel];

  initSelects();
  applyPreset('ob-ssax');
  if (Remember.restoreForm(SAVE_KEY, fields)) update();

  fields.forEach((el) => {
    el.addEventListener('change', () => {
      Remember.saveForm(SAVE_KEY, fields);
      update();
    });
  });

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyPreset(btn.getAttribute('data-preset'));
      Remember.saveForm(SAVE_KEY, fields);
    });
  });
})();
