/**
 * @fileoverview 調号（♯・♭）＆移調 一発判定・30秒クイズ
 * 15調の正確な五線譜SVG描画、吹奏楽の移調楽器別調号変換、30秒タイムアタッククイズを提供する。
 */
(function () {
  'use strict';

  /**
   * 15調のマスターデータ（fifths: -7 〜 +7）
   */
  const KEYS = [
    { fifths: -7, label: '♭7', majEn: 'C♭ Major', majDe: 'Ces-dur', majJa: '変ハ長調', minEn: 'A♭ minor', minDe: 'as-moll', minJa: '変イ短調' },
    { fifths: -6, label: '♭6', majEn: 'G♭ Major', majDe: 'Ges-dur', majJa: '変ト長調', minEn: 'E♭ minor', minDe: 'es-moll', minJa: '変ホ短調' },
    { fifths: -5, label: '♭5', majEn: 'D♭ Major', majDe: 'Des-dur', majJa: '変ニ長調', minEn: 'B♭ minor', minDe: 'b-moll', minJa: '変ロ短調' },
    { fifths: -4, label: '♭4', majEn: 'A♭ Major', majDe: 'As-dur', majJa: '変イ長調', minEn: 'F minor', minDe: 'f-moll', minJa: 'ヘ短調' },
    { fifths: -3, label: '♭3', majEn: 'E♭ Major', majDe: 'Es-dur', majJa: '変ホ長調', minEn: 'C minor', minDe: 'c-moll', minJa: 'ハ短調' },
    { fifths: -2, label: '♭2', majEn: 'B♭ Major', majDe: 'B-dur', majJa: '変ロ長調', minEn: 'G minor', minDe: 'g-moll', minJa: 'ト短調' },
    { fifths: -1, label: '♭1', majEn: 'F Major', majDe: 'F-dur', majJa: 'ヘ長調', minEn: 'D minor', minDe: 'd-moll', minJa: 'ニ短調' },
    { fifths: 0, label: 'なし', majEn: 'C Major', majDe: 'C-dur', majJa: 'ハ長調', minEn: 'A minor', minDe: 'a-moll', minJa: 'イ短調' },
    { fifths: 1, label: '♯1', majEn: 'G Major', majDe: 'G-dur', majJa: 'ト長調', minEn: 'E minor', minDe: 'e-moll', minJa: 'ホ短調' },
    { fifths: 2, label: '♯2', majEn: 'D Major', majDe: 'D-dur', majJa: 'ニ長調', minEn: 'B minor', minDe: 'h-moll', minJa: 'ロ短調' },
    { fifths: 3, label: '♯3', majEn: 'A Major', majDe: 'A-dur', majJa: 'イ長調', minEn: 'F♯ minor', minDe: 'fis-moll', minJa: '嬰ヘ短調' },
    { fifths: 4, label: '♯4', majEn: 'E Major', majDe: 'E-dur', majJa: 'ホ長調', minEn: 'C♯ minor', minDe: 'cis-moll', minJa: '嬰ハ短調' },
    { fifths: 5, label: '♯5', majEn: 'B Major', majDe: 'H-dur', majJa: 'ロ長調', minEn: 'G♯ minor', minDe: 'gis-moll', minJa: '嬰ト短調' },
    { fifths: 6, label: '♯6', majEn: 'F♯ Major', majDe: 'Fis-dur', majJa: '嬰ヘ長調', minEn: 'D♯ minor', minDe: 'dis-moll', minJa: '嬰ニ短調' },
    { fifths: 7, label: '♯7', majEn: 'C♯ Major', majDe: 'Cis-dur', majJa: '嬰ハ長調', minEn: 'A♯ minor', minDe: 'ais-moll', minJa: '嬰イ短調' }
  ];

  const SHARP_ORDER = ['ファ', 'ド', 'ソ', 'レ', 'ラ', 'ミ', 'シ'];
  const FLAT_ORDER = ['シ', 'ミ', 'ラ', 'レ', 'ソ', 'ド', 'ファ'];

  // ト音記号の五線（y = 28, 40, 52, 64, 76）に対する各調号の正確なY座標
  const SHARP_Y = [28, 46, 22, 40, 58, 34, 52];
  const FLAT_Y = [52, 34, 58, 40, 64, 46, 70];

  const BAND_GROUPS = [
    { name: 'C管（Fl・Ob・Trb・Euph・Tuba 等）', offset: 0 },
    { name: 'B♭管（Cl・Trp・T.Sax・S.Sax 等）', offset: 2 },
    { name: 'E♭管（A.Sax・B.Sax・E♭Cl 等）', offset: 3 },
    { name: 'F管（ホルン）', offset: 1 }
  ];

  /**
   * 五度圏の値を -7..+7 に正規化して対応する調オブジェクトを返す
   * @param {number} f
   */
  function getKeyByFifths(f) {
    let norm = f;
    while (norm > 7) norm -= 12;
    while (norm < -7) norm += 12;
    return KEYS.find((k) => k.fifths === norm) || KEYS[7];
  }

  /**
   * ト音記号＋指定調号数の五線譜SVGを生成する
   * @param {number} fifths -7..+7
   * @returns {string}
   */
  function renderStaffSvg(fifths) {
    const lines = [28, 40, 52, 64, 76]
      .map((y) => `<line x1="16" y1="${y}" x2="284" y2="${y}" stroke="#1b2410" stroke-width="1.4" />`)
      .join('');

    let symbols = '';
    if (fifths > 0) {
      for (let i = 0; i < fifths; i += 1) {
        const x = 76 + i * 22;
        const y = SHARP_Y[i] + 7;
        symbols += `<text x="${x}" y="${y}" font-size="24" font-weight="700" fill="#43561a" font-family="serif">♯</text>`;
      }
    } else if (fifths < 0) {
      const n = Math.abs(fifths);
      for (let i = 0; i < n; i += 1) {
        const x = 76 + i * 20;
        const y = FLAT_Y[i] + 6;
        symbols += `<text x="${x}" y="${y}" font-size="26" font-weight="700" fill="#43561a" font-family="serif">♭</text>`;
      }
    } else {
      symbols = `<text x="112" y="57" font-size="14" font-weight="700" fill="#4a5738">（調号なし）</text>`;
    }

    return `
      <svg viewBox="0 0 300 104" width="300" height="104" role="img" aria-label="調号の五線譜">
        ${lines}
        <text x="22" y="74" font-size="68" fill="#1b2410" font-family="serif">𝄞</text>
        ${symbols}
      </svg>
    `;
  }

  // =========================================================
  // タブ切り替え
  // =========================================================
  const tabBtns = document.querySelectorAll('.tab-btn');
  const panes = document.querySelectorAll('.pane');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      panes.forEach((p) => p.classList.toggle('is-active', p.id === `pane-${target}`));
    });
  });

  // =========================================================
  // タブ2：一発早見盤
  // =========================================================
  const keyPicker = document.getElementById('key-picker');
  const lookupStaff = document.getElementById('lookup-staff');
  const lkMajor = document.getElementById('lk-major');
  const lkMajorSub = document.getElementById('lk-major-sub');
  const lkMinor = document.getElementById('lk-minor');
  const lkMinorSub = document.getElementById('lk-minor-sub');
  const lkAcc = document.getElementById('lk-acc');
  const lkAccSub = document.getElementById('lk-acc-sub');
  const lkTransTbody = document.getElementById('lk-trans-tbody');

  let currentLookupFifths = -2; // デフォルトは吹奏楽定番の B♭ Major

  function renderLookup(fifths) {
    currentLookupFifths = fifths;
    const k = getKeyByFifths(fifths);

    keyPicker.querySelectorAll('.key-chip').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.getAttribute('data-f')) === fifths);
    });

    lookupStaff.innerHTML = renderStaffSvg(fifths);
    lkMajor.textContent = `${k.majEn}（${k.majJa}）`;
    lkMajorSub.textContent = `ドイツ語：${k.majDe}`;
    lkMinor.textContent = `${k.minEn}（${k.minJa}）`;
    lkMinorSub.textContent = `ドイツ語：${k.minDe}`;

    if (fifths === 0) {
      lkAcc.textContent = 'なし';
      lkAccSub.textContent = '白鍵のみ（ドレミファソラシ）';
    } else if (fifths > 0) {
      lkAcc.textContent = `♯が${fifths}つ`;
      lkAccSub.textContent = SHARP_ORDER.slice(0, fifths).join('・');
    } else {
      const n = Math.abs(fifths);
      lkAcc.textContent = `♭が${n}つ`;
      lkAccSub.textContent = FLAT_ORDER.slice(0, n).join('・');
    }

    lkTransTbody.innerHTML = BAND_GROUPS.map((g) => {
      const tk = getKeyByFifths(fifths + g.offset);
      return `
        <tr>
          <td><strong>${g.name}</strong></td>
          <td><strong>${tk.label}</strong></td>
          <td>${tk.majEn}（${tk.majJa}）</td>
          <td>${tk.minEn}（${tk.minJa}）</td>
        </tr>
      `;
    }).join('');
  }

  KEYS.forEach((k) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'key-chip';
    btn.setAttribute('data-f', String(k.fifths));
    btn.textContent = k.label;
    btn.addEventListener('click', () => renderLookup(k.fifths));
    keyPicker.appendChild(btn);
  });
  renderLookup(currentLookupFifths);

  // =========================================================
  // タブ1：30秒タイムアタック・クイズ
  // =========================================================
  const STORAGE_BEST = 'kazumuse_keysig_best_v1';
  let selectedCourse = 'beginner';
  let score = 0;
  let combo = 0;
  let maxCombo = 0;
  let timeLeft = 30;
  let timerId = null;
  let currentAnswer = '';
  let lockChoice = false;

  const startView = document.getElementById('quiz-start-view');
  const playView = document.getElementById('quiz-play-view');
  const resultView = document.getElementById('quiz-result-view');
  const bestLabel = document.getElementById('best-score-label');
  const hudScore = document.getElementById('hud-score');
  const hudCombo = document.getElementById('hud-combo');
  const hudTime = document.getElementById('hud-time');
  const quizStaff = document.getElementById('quiz-staff');
  const quizPrompt = document.getElementById('quiz-prompt');
  const quizChoices = document.getElementById('quiz-choices');
  const quizFeedback = document.getElementById('quiz-feedback');

  function getBestScores() {
    try { return JSON.parse(localStorage.getItem(STORAGE_BEST) || '{}'); } catch (_) { return {}; }
  }
  function updateBestLabel() {
    const b = getBestScores()[selectedCourse] || 0;
    bestLabel.textContent = b > 0 ? `このコースの自己ベスト：${b}問正解` : 'まだ記録がありません';
  }

  document.querySelectorAll('.course-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedCourse = btn.getAttribute('data-course');
      document.querySelectorAll('.course-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      updateBestLabel();
    });
  });
  updateBestLabel();

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function nextQuestion() {
    lockChoice = false;
    quizFeedback.textContent = '';

    let pool;
    let isMinor = false;
    let promptText = '';
    let staffFifths = 0;
    let correctText = '';
    let optionPool = [];

    if (selectedCourse === 'beginner') {
      pool = KEYS.filter((k) => k.fifths >= -4 && k.fifths <= 2);
      const q = pool[Math.floor(Math.random() * pool.length)];
      staffFifths = q.fifths;
      promptText = `この調号（${q.label}）の【長調】はどれ？`;
      correctText = `${q.majEn}（${q.majJa}）`;
      optionPool = pool.map((x) => `${x.majEn}（${x.majJa}）`);
    } else if (selectedCourse === 'standard') {
      pool = KEYS;
      const q = pool[Math.floor(Math.random() * pool.length)];
      isMinor = Math.random() < 0.5;
      staffFifths = q.fifths;
      promptText = `この調号（${q.label}）の【${isMinor ? '短調' : '長調'}】はどれ？`;
      correctText = isMinor ? `${q.minEn}（${q.minJa}）` : `${q.majEn}（${q.majJa}）`;
      optionPool = pool.map((x) => (isMinor ? `${x.minEn}（${x.minJa}）` : `${x.majEn}（${x.majJa}）`));
    } else {
      // 移調コース
      pool = KEYS.filter((k) => k.fifths >= -4 && k.fifths <= 1);
      const concert = pool[Math.floor(Math.random() * pool.length)];
      const insts = BAND_GROUPS.slice(1); // B♭ / E♭ / F
      const inst = insts[Math.floor(Math.random() * insts.length)];
      const written = getKeyByFifths(concert.fifths + inst.offset);
      staffFifths = concert.fifths;
      promptText = `実音が ${concert.majEn}（${concert.label}）のとき、${inst.name.split('（')[0]}の楽譜は？`;
      correctText = `${written.majEn}（${written.label}）`;
      optionPool = KEYS.filter((k) => k.fifths >= -3 && k.fifths <= 5).map((x) => `${x.majEn}（${x.label}）`);
    }

    currentAnswer = correctText;
    const wrongs = shuffle(optionPool.filter((t) => t !== correctText)).slice(0, 3);
    const choices = shuffle([correctText, ...wrongs]);

    quizStaff.innerHTML = renderStaffSvg(staffFifths);
    quizPrompt.textContent = promptText;
    quizChoices.innerHTML = '';

    choices.forEach((txt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.textContent = txt;
      btn.addEventListener('click', () => handleAnswer(btn, txt));
      quizChoices.appendChild(btn);
    });
  }

  function handleAnswer(btn, picked) {
    if (lockChoice) return;
    lockChoice = true;
    const isOk = picked === currentAnswer;
    if (isOk) {
      score += 1;
      combo += 1;
      maxCombo = Math.max(maxCombo, combo);
      btn.classList.add('is-correct');
      quizFeedback.style.color = '#2e6b27';
      quizFeedback.textContent = '正解！ナイススピード！';
    } else {
      combo = 0;
      btn.classList.add('is-wrong');
      quizFeedback.style.color = '#a82020';
      quizFeedback.textContent = `惜しい！正解は「${currentAnswer}」`;
      quizChoices.querySelectorAll('.choice-btn').forEach((b) => {
        if (b.textContent === currentAnswer) b.classList.add('is-correct');
      });
    }
    hudScore.textContent = String(score);
    hudCombo.textContent = String(combo);
    setTimeout(() => {
      if (timeLeft > 0) nextQuestion();
    }, isOk ? 280 : 650);
  }

  function finishQuiz() {
    clearInterval(timerId);
    timerId = null;
    playView.classList.add('hidden');
    resultView.classList.remove('hidden');

    let rank = 'C';
    if (score >= 16) rank = 'SS';
    else if (score >= 12) rank = 'S';
    else if (score >= 8) rank = 'A';
    else if (score >= 5) rank = 'B';

    const bests = getBestScores();
    const isNewRecord = score > (bests[selectedCourse] || 0);
    if (isNewRecord) {
      bests[selectedCourse] = score;
      try { localStorage.setItem(STORAGE_BEST, JSON.stringify(bests)); } catch (_) { /* ignore */ }
    }

    document.getElementById('res-rank').textContent = `ランク ${rank}`;
    document.getElementById('res-detail').textContent =
      `30秒で ${score}問正解！（最大連続 ${maxCombo}コンボ）${isNewRecord ? ' ★自己ベスト更新！' : ''}`;
    document.getElementById('res-copy-msg').textContent = '';
    updateBestLabel();
  }

  function startQuiz() {
    score = 0;
    combo = 0;
    maxCombo = 0;
    timeLeft = 30;
    hudScore.textContent = '0';
    hudCombo.textContent = '0';
    hudTime.textContent = '30';
    startView.classList.add('hidden');
    resultView.classList.add('hidden');
    playView.classList.remove('hidden');

    nextQuestion();
    clearInterval(timerId);
    timerId = setInterval(() => {
      timeLeft -= 1;
      hudTime.textContent = String(Math.max(0, timeLeft));
      if (timeLeft <= 0) finishQuiz();
    }, 1000);
  }

  document.getElementById('btn-start-quiz').addEventListener('click', startQuiz);
  document.getElementById('btn-retry-quiz').addEventListener('click', () => {
    resultView.classList.add('hidden');
    startView.classList.remove('hidden');
  });

  document.getElementById('btn-copy-score').addEventListener('click', async () => {
    const courseNames = { beginner: '初級（吹奏楽定番）', standard: '中級（全15調）', transpose: '上級（移調チャレンジ）' };
    const rank = document.getElementById('res-rank').textContent;
    const txt = `【調号＆移調 30秒クイズ】\nコース：${courseNames[selectedCourse]}\n結果：${rank}（${score}問正解・最大${maxCombo}連続）\nhttps://kurokawakazuki.com/tools/key-signature/`;
    try {
      await navigator.clipboard.writeText(txt);
      document.getElementById('res-copy-msg').textContent = '結果をコピーしたよ！部活仲間と競ってみてね。';
    } catch (_) {
      document.getElementById('res-copy-msg').textContent = 'コピーに失敗しました。';
    }
  });
})();
