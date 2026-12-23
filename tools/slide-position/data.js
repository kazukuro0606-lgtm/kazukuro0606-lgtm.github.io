/**
 * @fileoverview トロンボーンのポジション早見の元データと、音名・五線の位置の計算。
 * 画面（app.js）と検証（check.js）の両方から読む。数字を直したら `node tools/slide-position/check.js` を実行する。
 *
 * NOTES の1行：[MIDI番号, 基本, 替え, F管のレバーを押すとき]
 *   ポジションは [番号, 倍音]。F管は「F管で数えた番号」。
 *   ここには、画面に出してよいと決めたものだけを書く。
 */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SlideData = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const NOTES = [
    [34, [1, 1], [], []],
    [35, null, [], []], // H：F管1つではスライドの長さが足りない
    [36, null, [], [[6, 2]]],
    [37, null, [], [[5, 2]]],
    [38, null, [], [[4, 2]]],
    [39, null, [], [[3, 2]]],
    [40, [7, 2], [], [[2, 2]]],
    [41, [6, 2], [], [[1, 2]]],
    [42, [5, 2], [], []],
    [43, [4, 2], [], []],
    [44, [3, 2], [], []],
    [45, [2, 2], [], []],
    [46, [1, 2], [], []],
    [47, [7, 3], [], [[2, 3]]],
    [48, [6, 3], [], [[1, 3]]],
    [49, [5, 3], [], []],
    [50, [4, 3], [], []],
    [51, [3, 3], [], []],
    [52, [2, 3], [], []],
    [53, [1, 3], [[6, 4]], []],
    [54, [5, 4], [], []],
    [55, [4, 4], [], []],
    [56, [3, 4], [], []],
    [57, [2, 4], [[6, 5]], []],
    [58, [1, 4], [[5, 5]], []],
    [59, [4, 5], [[7, 6]], []],
    [60, [3, 5], [[6, 6]], []],
    [61, [2, 5], [[5, 6]], []],
    [62, [1, 5], [[4, 6]], []],
    [63, [3, 6], [], []],
    [64, [2, 6], [[5, 7]], []],
    [65, [1, 6], [[4, 7]], []],
    [66, [3, 7], [[5, 8]], []],
    [67, [2, 7], [[4, 8]], []],
    [68, [3, 8], [], []],
    [69, [2, 8], [], []],
    [70, [1, 8], [], []],
  ].map(function (r) {
    const place = function (p) { return p && { pos: p[0], partial: p[1] }; };
    return { midi: r[0], main: place(r[1]), alts: r[2].map(place), f: r[3].map(place) };
  });

  /** F管で数えた番号 → ふつうの番号でいうとどのあたりか（言葉） */
  const F_PLACE = {
    1: '1と同じ所',
    2: '2より少し遠く',
    3: '3と4の間',
    4: '5のあたり',
    5: '6のあたり',
    6: '7のあたり。いっぱいまで伸ばす',
  };

  /** 1ポジションから見た、管の伸びの割合。遠いほど間隔が広がる */
  function stretch(pos) { return Math.pow(2, (pos - 1) / 12) - 1; }

  /** F管で数えた番号を、ふつうのポジションの番号（小数）に直す。管の長さの比 2^(5/12) から計算 */
  function fToSlide(fpos) {
    return 1 + 12 * Math.log2(1 + Math.pow(2, 5 / 12) * stretch(fpos));
  }

  // ---- 音名と五線の位置。step は五線のいちばん下の線（G）を 0 とした段の数 ----
  const SEMI = [0, 2, 4, 5, 7, 9, 11];
  const GERMAN = {
    '-1': ['Ces', 'Des', 'Es', 'Fes', 'Ges', 'As', 'B'],
    '0': ['C', 'D', 'E', 'F', 'G', 'A', 'H'],
    '1': ['Cis', 'Dis', 'Eis', 'Fis', 'Gis', 'Ais', 'His'],
  };
  const DOREMI = ['ド', 'レ', 'ミ', 'ファ', 'ソ', 'ラ', 'シ'];
  const MIN = NOTES[0].midi;
  const MAX = NOTES[NOTES.length - 1].midi;

  function letterOf(step) { return ((step + 18) % 7 + 7) % 7; }
  function midiOf(step, acc) {
    const d = step + 18; // C0 から数えた段
    return 12 * (Math.floor(d / 7) + 1) + SEMI[letterOf(step)] + acc;
  }
  function inRange(step, acc) {
    const m = midiOf(step, acc);
    return m >= MIN && m <= MAX;
  }
  function nameOf(step, acc, doremi) {
    const l = letterOf(step);
    return doremi ? DOREMI[l] + (acc < 0 ? '♭' : acc > 0 ? '♯' : '') : GERMAN[acc][l];
  }
  /** その高さの書き方を全部返す。はじめが、このツールでふだん使う書き方（♭） */
  function spellings(midi) {
    const out = [];
    [0, -1, 1].forEach(function (acc) {
      for (let s = -7; s <= 18; s++) if (midiOf(s, acc) === midi) out.push({ step: s, acc: acc });
    });
    return out;
  }
  function find(midi) { return NOTES[midi - MIN] || null; }

  /** 五線上の位置を言葉にする */
  function staffPlace(step) {
    if (step >= 0 && step <= 8) {
      const n = Math.floor(step / 2) + 1;
      return step % 2 === 0 ? '下から' + n + '本目の線の上' : '下から' + n + '番目の線と線の間';
    }
    if (step === -1) return '五線のすぐ下';
    if (step === 9) return '五線のすぐ上';
    const up = step > 8;
    const over = up ? step - 8 : -step;
    const n = Math.floor(over / 2);
    const side = up ? '上' : '下';
    return over % 2 === 0
      ? '五線の' + side + '、短い線（加線）の' + n + '本目に重なる'
      : '五線の' + side + '、短い線（加線）の' + n + '本目のすぐ' + side;
  }

  /** 倍音ごとの音程のくせ */
  function habit(place) {
    if (place.partial === 5) {
      return place.pos === 1
        ? { short: true, label: '低くなりやすい', text: '低くなりやすい音です。1より短くはできないので、替えの4も試してみてください。' }
        : { short: true, label: '短めに', text: '低くなりやすい音です。いつもの位置より少し短め（手前）に。' };
    }
    if (place.partial === 7) {
      return { short: true, label: 'もっと短めに', text: 'かなり低くなりやすい音です。はっきり短め（手前）に。' };
    }
    return null;
  }

  /**
   * あるポジションで出せる音（このツールにのせているもの）
   * @param {number} pos
   * @param {boolean} valve - F管のレバーを押すか
   */
  function notesAt(pos, valve) {
    const out = [];
    NOTES.forEach(function (n) {
      const add = function (p, kind) { if (p && p.pos === pos) out.push({ midi: n.midi, place: p, kind: kind }); };
      if (valve) n.f.forEach(function (p) { add(p, 'f'); });
      else { add(n.main, 'main'); n.alts.forEach(function (p) { add(p, 'alt'); }); }
    });
    return out;
  }

  return { NOTES: NOTES, F_PLACE: F_PLACE, MIN: MIN, MAX: MAX, stretch: stretch, fToSlide: fToSlide, letterOf: letterOf, midiOf: midiOf, inRange: inRange, nameOf: nameOf, spellings: spellings, find: find, staffPlace: staffPlace, habit: habit, notesAt: notesAt };
});
