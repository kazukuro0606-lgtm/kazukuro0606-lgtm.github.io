/**
 * @file app.js
 * @description 吹奏楽向け「構成音 → 和音判定＆音程ガイド」の画面制御および Web Audio 再生モジュール
 */

(function () {
  'use strict';

  const CE = window.ChordEngine;

  /** @type {Array<{id: string, partName: string, instrument: string, writtenPc: number, octave: number}>} */
  let entries = [];
  let selectedCandidateIndex = 0;
  let selectedInstrument = 'C';
  let selectedOctave = 4;
  let referenceA4 = 442;
  let playDurationSec = 3;
  let audioCtx = null;
  let activeNodes = [];
  let activeMasterGain = null;
  let autoStopTimer = null;
  let idCounter = 1;

  // DOM 要素参照
  const elInstrumentTabs = document.getElementById('instrument-tabs');
  const elNoteGrid = document.getElementById('note-grid');
  const elPartList = document.getElementById('part-list');
  const elPresetButtons = document.getElementById('preset-buttons');
  const elChordResult = document.getElementById('chord-result');
  const elCandidateTabs = document.getElementById('candidate-tabs');
  const elTuningTableBody = document.getElementById('tuning-table-body');
  const elTuningWrapper = document.getElementById('tuning-wrapper');
  const elEmptyResult = document.getElementById('empty-result');
  const elUnmatchedHint = document.getElementById('unmatched-hint');
  const elPlayJustBtn = document.getElementById('btn-play-just');
  const elPlayEqualBtn = document.getElementById('btn-play-equal');
  const elStopSoundBtn = document.getElementById('btn-stop-sound');
  const elClearBtn = document.getElementById('btn-clear-all');
  const elPitchSelect = document.getElementById('pitch-select');
  const elDurationSelect = document.getElementById('duration-select');
  const elOctaveSelect = document.getElementById('octave-select');
  const elPlayStatus = document.getElementById('play-status');
  const elInstrumentHint = document.getElementById('instrument-hint');

  /**
   * 初期化処理
   */
  function init() {
    renderInstrumentTabs();
    renderNoteGrid();
    renderPresets();
    bindGlobalControls();
    // 初期表示で吹奏楽定番の B♭メジャー を読み込んで使い方を直感的に示す
    loadPreset('bb-major');
  }

  /**
   * 移調楽器タブを描画する
   */
  function renderInstrumentTabs() {
    elInstrumentTabs.innerHTML = '';
    Object.keys(CE.INSTRUMENTS).forEach(function (key) {
      const inst = CE.INSTRUMENTS[key];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'inst-tab' + (selectedInstrument === key ? ' is-active' : '');
      btn.textContent = inst.name;
      btn.setAttribute('aria-pressed', selectedInstrument === key ? 'true' : 'false');
      btn.addEventListener('click', function () {
        selectedInstrument = key;
        renderInstrumentTabs();
        renderNoteGrid();
      });
      elInstrumentTabs.appendChild(btn);
    });
    const current = CE.INSTRUMENTS[selectedInstrument];
    elInstrumentHint.textContent = '対象楽器の例：' + current.examples + '（楽譜に書いてある音をそのまま押してください）';
  }

  /**
   * ピアノ鍵盤（白鍵7＋黒鍵5）を描画する（各鍵盤に記譜音と自動変換後の実音を表示）
   */
  function renderNoteGrid() {
    elNoteGrid.innerHTML = '';

    // 白鍵（7音: C, D, E, F, G, A, B）
    const whiteKeys = [0, 2, 4, 5, 7, 9, 11];
    // 黒鍵（5音と、白鍵7等分に対する水平位置%）
    const blackKeys = [
      { pc: 1, leftPct: 14.2857 },
      { pc: 3, leftPct: 28.5714 },
      { pc: 6, leftPct: 57.1429 },
      { pc: 8, leftPct: 71.4286 },
      { pc: 10, leftPct: 85.7143 }
    ];

    whiteKeys.forEach(function (pc) {
      const note = CE.NOTE_NAMES[pc];
      const concertPc = CE.writtenToConcertPc(pc, selectedInstrument);
      const concertLabel = CE.getNoteLabel(concertPc, false);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'piano-white';
      btn.setAttribute('aria-label', note.flat + '（実音 ' + concertLabel + '）');

      const mainSpan = document.createElement('span');
      mainSpan.className = 'key-written';
      mainSpan.textContent = note.flat;

      const subSpan = document.createElement('span');
      subSpan.className = 'key-concert';
      subSpan.textContent = selectedInstrument === 'C'
        ? note.solfege
        : '→' + concertLabel;

      btn.appendChild(mainSpan);
      btn.appendChild(subSpan);
      btn.addEventListener('click', function () {
        playPreviewNote(concertPc, selectedOctave);
        addEntry(selectedInstrument, pc, selectedOctave);
      });
      elNoteGrid.appendChild(btn);
    });

    blackKeys.forEach(function (bk) {
      const note = CE.NOTE_NAMES[bk.pc];
      const concertPc = CE.writtenToConcertPc(bk.pc, selectedInstrument);
      const concertLabel = CE.getNoteLabel(concertPc, false);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'piano-black';
      btn.style.left = bk.leftPct + '%';
      btn.setAttribute('aria-label', note.flat + '（実音 ' + concertLabel + '）');

      const mainSpan = document.createElement('span');
      mainSpan.className = 'key-written';
      mainSpan.textContent = note.flat;

      const subSpan = document.createElement('span');
      subSpan.className = 'key-concert';
      subSpan.textContent = selectedInstrument === 'C'
        ? note.solfege
        : '→' + concertLabel;

      btn.appendChild(mainSpan);
      btn.appendChild(subSpan);
      btn.addEventListener('click', function () {
        playPreviewNote(concertPc, selectedOctave);
        addEntry(selectedInstrument, bk.pc, selectedOctave);
      });
      elNoteGrid.appendChild(btn);
    });
  }

  /**
   * 鍵盤を押したときに単音のプレビュー音を軽く鳴らす
   * @param {number} concertPc 実音ピッチクラス
   * @param {number} octave オクターブ
   */
  function playPreviewNote(concertPc, octave) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!audioCtx) {
        audioCtx = new AudioCtx();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const now = audioCtx.currentTime;
      const freq = CE.pcToFrequency(concertPc, octave, 0, referenceA4);
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.38);
    } catch (_) {
      // 音声再生がブロックされた環境では無視
    }
  }

  /**
   * 定番プリセットボタンを描画する
   */
  function renderPresets() {
    elPresetButtons.innerHTML = '';
    CE.PRESETS.forEach(function (preset) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-secondary btn-sm';
      btn.textContent = preset.name;
      btn.addEventListener('click', function () {
        loadPreset(preset.id);
      });
      elPresetButtons.appendChild(btn);
    });
  }

  /**
   * プリセットを読み込む
   * @param {string} presetId
   */
  function loadPreset(presetId) {
    const found = CE.PRESETS.find(function (p) { return p.id === presetId; });
    if (!found) return;
    stopAllSounds();
    entries = found.entries.map(function (e) {
      return {
        id: 'p-' + (idCounter++),
        partName: e.partName,
        instrument: e.instrument,
        writtenPc: e.writtenPc,
        octave: e.octave
      };
    });
    selectedCandidateIndex = 0;
    renderAll();
  }

  /**
   * 新しいパート音を追加する
   * @param {string} instrument
   * @param {number} writtenPc
   * @param {number} octave
   */
  function addEntry(instrument, writtenPc, octave) {
    if (entries.length >= 8) {
      return;
    }
    const instInfo = CE.INSTRUMENTS[instrument];
    entries.push({
      id: 'p-' + (idCounter++),
      partName: instInfo.shortName + ' パート',
      instrument: instrument,
      writtenPc: writtenPc,
      octave: octave
    });
    selectedCandidateIndex = 0;
    renderAll();
  }

  /**
   * エントリを削除する
   * @param {string} entryId
   */
  function removeEntry(entryId) {
    entries = entries.filter(function (e) { return e.id !== entryId; });
    selectedCandidateIndex = 0;
    renderAll();
  }

  /**
   * 入力済みパート一覧と判定結果をすべて再描画する
   */
  function renderAll() {
    renderPartList();
    renderChordAnalysis();
  }

  /**
   * 入力済みパート一覧を描画する
   */
  function renderPartList() {
    elPartList.innerHTML = '';
    if (entries.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'muted-text';
      empty.textContent = '鍵盤を押すと、ここに音が並びます。2つ以上入れると和音が分かります。';
      elPartList.appendChild(empty);
      return;
    }

    entries.forEach(function (entry, idx) {
      const concertPc = CE.writtenToConcertPc(entry.writtenPc, entry.instrument);
      const chip = document.createElement('div');
      chip.className = 'part-chip';

      const info = document.createElement('div');
      info.className = 'part-chip-info';
      const instTag = CE.INSTRUMENTS[entry.instrument].shortName;
      const bassMark = idx === 0 ? ' <span class="bass-badge">最低音</span>' : '';
      info.innerHTML =
        '<strong>' + escapeHtml(entry.partName) + '</strong>' + bassMark +
        '<span>' + instTag + '：楽譜の <b>' + CE.getNoteLabel(entry.writtenPc, false) + '</b> → 鳴る音 <b>' +
        CE.getNoteLabel(concertPc, false) + entry.octave + '</b></span>';

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'chip-remove';
      removeBtn.setAttribute('aria-label', entry.partName + 'を削除');
      removeBtn.textContent = '×';
      removeBtn.addEventListener('click', function () {
        removeEntry(entry.id);
      });

      chip.appendChild(info);
      chip.appendChild(removeBtn);
      elPartList.appendChild(chip);
    });
  }

  /**
   * 和音判定結果および純正律音程ガイドを描画する
   */
  function renderChordAnalysis() {
    const concertPcs = entries.map(function (e) {
      return CE.writtenToConcertPc(e.writtenPc, e.instrument);
    });
    const bassPc = concertPcs.length > 0 ? concertPcs[0] : null;
    const candidates = CE.detectChords(concertPcs, bassPc);

    if (candidates.length === 0) {
      const uniqueCount = new Set(concertPcs).size;
      elChordResult.style.display = 'none';
      elTuningWrapper.style.display = 'none';
      elPlayJustBtn.disabled = true;
      elPlayEqualBtn.disabled = true;

      if (uniqueCount < 2) {
        elEmptyResult.style.display = 'block';
        elUnmatchedHint.style.display = 'none';
      } else {
        elEmptyResult.style.display = 'none';
        renderUnmatchedHints(concertPcs, bassPc);
        elUnmatchedHint.style.display = 'block';
      }
      return;
    }

    if (selectedCandidateIndex >= candidates.length) {
      selectedCandidateIndex = 0;
    }
    const active = candidates[selectedCandidateIndex];

    elEmptyResult.style.display = 'none';
    elUnmatchedHint.style.display = 'none';
    elChordResult.style.display = 'block';
    elTuningWrapper.style.display = 'block';
    elPlayJustBtn.disabled = false;
    elPlayEqualBtn.disabled = false;

    document.getElementById('result-symbol').textContent = active.symbol;
    document.getElementById('result-ja').textContent = active.template.jaName +
      (active.isSlash ? '＋和音の外の低音（分数コード）' : active.isInversion ? '（転回形：最低音がルート以外）' : '（基本形）');

    // 別解釈の候補タブ
    elCandidateTabs.innerHTML = '';
    if (candidates.length > 1) {
      candidates.slice(0, 8).forEach(function (cand, idx) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cand-tab' + (idx === selectedCandidateIndex ? ' is-active' : '');
        btn.textContent = cand.symbol;
        btn.addEventListener('click', function () {
          selectedCandidateIndex = idx;
          renderChordAnalysis();
        });
        elCandidateTabs.appendChild(btn);
      });
    }

    // パート別 純正律音程ガイド表
    const guideRows = CE.buildTuningGuide(entries, active.rootPc, active.template && active.template.id, active.isSlash ? active.bassPc : null);
    elTuningTableBody.innerHTML = '';

    guideRows.forEach(function (row) {
      const tr = document.createElement('tr');
      const centsText = row.tuning.cents === 0
        ? '±0 ct'
        : (row.tuning.cents > 0 ? '+' + row.tuning.cents + ' ct' : row.tuning.cents + ' ct');
      const badgeClass = 'tune-badge tune-' + row.tuning.direction;

      tr.innerHTML =
        '<td><strong>' + escapeHtml(row.partName) + '</strong><br><small>' +
          CE.INSTRUMENTS[row.instrument].shortName + '：楽譜の ' + row.writtenLabel + '</small></td>' +
        '<td><strong>' + row.concertLabel + '</strong><br><small>（' + row.solfege + '）</small></td>' +
        '<td>' + row.tuning.roleName + '<br><small>' + row.tuning.degree + '</small></td>' +
        '<td><span class="' + badgeClass + '">' + centsText + '</span></td>' +
        '<td class="advice-cell">' + escapeHtml(row.tuning.advice) + '</td>';

      elTuningTableBody.appendChild(tr);
    });
  }

  /**
   * 和音が判定できなかったときに、非和声音や入力ミスの可能性ヒントを描画する
   * @param {number[]} concertPcs
   * @param {number|null} bassPc
   */
  function renderUnmatchedHints(concertPcs, bassPc) {
    const nearMatches = CE.detectNearMatches(concertPcs, bassPc);
    elUnmatchedHint.innerHTML = '';

    const title = document.createElement('h3');
    title.textContent = '💡 標準的な和音に一致しませんでした（非和声音などのヒント）';
    elUnmatchedHint.appendChild(title);

    if (nearMatches.length > 0) {
      const lead = document.createElement('p');
      lead.textContent = 'メロディの経過音・掛留音・刺繍音などの「非和声音」が1音混ざっている可能性があります。次の1音を除くと、きれいに和音として成立します：';
      elUnmatchedHint.appendChild(lead);

      const list = document.createElement('div');
      list.className = 'near-match-list';

      nearMatches.forEach(function (nm) {
        const item = document.createElement('div');
        item.className = 'near-match-item';

        const text = document.createElement('div');
        text.innerHTML =
          '実音 <strong>' + escapeHtml(nm.excludedLabel) + '</strong> を非和声音とみなすと → ' +
          '<strong>' + escapeHtml(nm.chord.symbol) + '</strong>（' + escapeHtml(nm.chord.template.jaName) + '）';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn btn-primary btn-sm';
        btn.textContent = nm.excludedLabel + ' を除いて判定';
        btn.addEventListener('click', function () {
          entries = entries.filter(function (e) {
            return CE.writtenToConcertPc(e.writtenPc, e.instrument) !== nm.excludedPc;
          });
          selectedCandidateIndex = 0;
          renderAll();
        });

        item.appendChild(text);
        item.appendChild(btn);
        list.appendChild(item);
      });

      elUnmatchedHint.appendChild(list);
    } else {
      const lead = document.createElement('p');
      lead.textContent = '入力された音の組み合わせは、登録してある和音の型に当てはまりませんでした。';
      elUnmatchedHint.appendChild(lead);
    }

    const checklistTitle = document.createElement('p');
    checklistTitle.innerHTML = '<strong>あわせて確認してみてください：</strong>';
    elUnmatchedHint.appendChild(checklistTitle);

    const ul = document.createElement('ul');
    ul.className = 'hint-checklist';
    ul.innerHTML =
      '<li><strong>非和声音（経過音・掛留音・刺繍音・先取音）</strong>：メロディや対旋律の動く音が含まれていませんか？</li>' +
      '<li><strong>移調楽器の選択</strong>：B管・Es管・F管・C管のタブが正しいか確認してみてください。</li>' +
      '<li><strong>調号や臨時記号（♯・♭）</strong>：楽譜の調号による♭・♯を付け忘れていませんか？</li>' +
      '<li><strong>現代曲・特殊な響き</strong>：吹奏楽の現代曲では、意図的なクラスター（隣接音のぶつかり）や複調が使われることもあります。</li>';
    elUnmatchedHint.appendChild(ul);
  }

  /**
   * 再生・クリア・基準ピッチなどの共通コントロールを紐づける
   */
  function bindGlobalControls() {
    elPlayJustBtn.addEventListener('click', function () {
      playCurrentChord(true);
    });
    elPlayEqualBtn.addEventListener('click', function () {
      playCurrentChord(false);
    });
    elStopSoundBtn.addEventListener('click', stopAllSounds);
    elClearBtn.addEventListener('click', function () {
      stopAllSounds();
      entries = [];
      selectedCandidateIndex = 0;
      renderAll();
    });
    elPitchSelect.addEventListener('change', function (e) {
      referenceA4 = Number(e.target.value) || 442;
    });
    elDurationSelect.addEventListener('change', function (e) {
      playDurationSec = Number(e.target.value) || 3;
    });
    elOctaveSelect.addEventListener('change', function (e) {
      selectedOctave = Number(e.target.value) || 4;
    });
  }

  /**
   * Web Audio API で現在の和音を再生する（管楽器風の柔らかいサイン＋三角波合成）
   * @param {boolean} useJustIntonation true=純正律, false=平均律
   */
  function playCurrentChord(useJustIntonation) {
    stopAllSounds();
    const concertPcs = entries.map(function (e) {
      return CE.writtenToConcertPc(e.writtenPc, e.instrument);
    });
    const candidates = CE.detectChords(concertPcs, concertPcs[0]);
    if (candidates.length === 0) return;

    const active = candidates[selectedCandidateIndex] || candidates[0];
    const guideRows = CE.buildTuningGuide(entries, active.rootPc, active.template && active.template.id, active.isSlash ? active.bassPc : null);

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) {
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    const duration = playDurationSec;
    const masterGain = audioCtx.createGain();
    const perVoiceGain = Math.min(0.22, 0.7 / Math.max(1, guideRows.length));

    masterGain.gain.setValueAtTime(0.001, now);
    masterGain.gain.linearRampToValueAtTime(1.0, now + 0.1);
    masterGain.gain.setValueAtTime(1.0, now + Math.max(0.2, duration - 0.35));
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    masterGain.connect(audioCtx.destination);
    activeMasterGain = masterGain;

    guideRows.forEach(function (row) {
      const cents = useJustIntonation ? row.tuning.cents : 0;
      const freq = CE.pcToFrequency(row.concertPc, row.octave, cents, referenceA4);

      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      const voiceGain = audioCtx.createGain();

      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, now);
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, now);

      voiceGain.gain.setValueAtTime(perVoiceGain, now);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(voiceGain);
      voiceGain.connect(masterGain);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration + 0.05);
      osc2.stop(now + duration + 0.05);

      activeNodes.push(osc1, osc2);
    });

    elStopSoundBtn.disabled = false;
    elPlayStatus.textContent = (useJustIntonation ? '純正律' : '平均律') + 'で再生中（' + duration + '秒後に自動停止します）';

    autoStopTimer = setTimeout(function () {
      stopAllSounds();
    }, Math.round(duration * 1000) + 60);
  }

  /**
   * 再生中の音をすべて確実に停止し、UI状態を戻す
   */
  function stopAllSounds() {
    if (autoStopTimer) {
      clearTimeout(autoStopTimer);
      autoStopTimer = null;
    }
    if (activeMasterGain && audioCtx) {
      try {
        activeMasterGain.gain.cancelScheduledValues(audioCtx.currentTime);
        activeMasterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      } catch (_) { /* ignore */ }
      activeMasterGain = null;
    }
    activeNodes.forEach(function (node) {
      try {
        node.stop();
        node.disconnect();
      } catch (_) { /* すでに停止済み */ }
    });
    activeNodes = [];
    if (elStopSoundBtn) {
      elStopSoundBtn.disabled = true;
    }
    if (elPlayStatus) {
      elPlayStatus.textContent = '';
    }
  }

  /**
   * HTML エスケープ
   * @param {string} str
   * @returns {string}
   */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  init();
})();
