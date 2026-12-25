/**
 * @file chord-engine.js
 * @description 吹奏楽向け「移調変換・和音判定・純正律音程ガイド」コアエンジン
 *
 * 主な責務:
 * 1. 移調楽器（C管 / B♭管 / E♭管 / F管）の記譜音から実音（コンサートピッチ）への変換
 * 2. 実音のピッチクラス集合から和音（コード名・転回形・構成音の役割）を判定
 * 3. 平均律に対する純正律のセント補正値（-14ct, +16ct, +2ct, -31ct 等）を算出
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ChordEngine = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /**
   * 12音の表記（flat / sharp はドイツ音名、chord はコードネーム用の英語表記）
   * @type {Array<{pc: number, flat: string, sharp: string, solfege: string}>}
   */
  const NOTE_NAMES = [
    { pc: 0, flat: 'C', sharp: 'C', chord: 'C', solfege: 'ド' },
    { pc: 1, flat: 'Des', sharp: 'Cis', chord: 'D♭', solfege: 'レ♭' },
    { pc: 2, flat: 'D', sharp: 'D', chord: 'D', solfege: 'レ' },
    { pc: 3, flat: 'Es', sharp: 'Dis', chord: 'E♭', solfege: 'ミ♭' },
    { pc: 4, flat: 'E', sharp: 'E', chord: 'E', solfege: 'ミ' },
    { pc: 5, flat: 'F', sharp: 'F', chord: 'F', solfege: 'ファ' },
    { pc: 6, flat: 'Ges', sharp: 'Fis', chord: 'G♭', solfege: 'ソ♭' },
    { pc: 7, flat: 'G', sharp: 'G', chord: 'G', solfege: 'ソ' },
    { pc: 8, flat: 'As', sharp: 'Gis', chord: 'A♭', solfege: 'ラ♭' },
    { pc: 9, flat: 'A', sharp: 'A', chord: 'A', solfege: 'ラ' },
    { pc: 10, flat: 'B', sharp: 'Ais', chord: 'B♭', solfege: 'シ♭' },
    { pc: 11, flat: 'H', sharp: 'H', chord: 'B', solfege: 'シ' }
  ];

  /**
   * 吹奏楽の代表的な移調楽器定義
   * semitoneShift: 記譜音から実音への半音差（例: B♭管は記譜C→実音Bなので -2）
   * @type {Record<string, {id: string, name: string, shortName: string, examples: string, semitoneShift: number}>}
   */
  const INSTRUMENTS = {
    C: {
      id: 'C',
      name: 'C管（実音）',
      shortName: 'C管',
      examples: 'Fl, Ob, Fg, Trb, Euph, Tuba, Perc',
      semitoneShift: 0
    },
    Bb: {
      id: 'Bb',
      name: 'B管',
      shortName: 'B管',
      examples: 'Cl, Tp, T.Sax, B.Cl',
      semitoneShift: -2
    },
    Eb: {
      id: 'Eb',
      name: 'Es管',
      shortName: 'Es管',
      examples: 'A.Sax, B.Sax, EsCl',
      semitoneShift: 3
    },
    F: {
      id: 'F',
      name: 'F管',
      shortName: 'F管',
      examples: 'Hr（ホルン）',
      semitoneShift: 5
    }
  };

  /**
   * ルートからの半音差ごとの純正律補正ガイド
   * @type {Record<number, {degree: string, roleName: string, cents: number, direction: 'zero'|'flat'|'sharp', advice: string}>}
   */
  const INTERVAL_TUNING = {
    0: {
      degree: '1 (Root)',
      roleName: '根音（ルート）',
      cents: 0,
      direction: 'zero',
      advice: '和音の土台。チューナーの0（基準）にまっすぐ合わせる'
    },
    1: {
      degree: '♭9',
      roleName: '短9度',
      cents: 12,
      direction: 'sharp',
      advice: '緊張感のある音。やや高め（+12ct目安）で響きを確認'
    },
    2: {
      degree: '9 / 2',
      roleName: '長2度（9th）',
      cents: 4,
      direction: 'sharp',
      advice: 'ほんの少しだけ高め（+4ct目安）。基本は0付近でOK'
    },
    3: {
      degree: 'm3',
      roleName: '短3度',
      cents: 16,
      direction: 'sharp',
      advice: '暗く濁りやすいので「やや高め（+16ct）」に取ると美しくハモる'
    },
    4: {
      degree: 'M3',
      roleName: '長3度',
      cents: -14,
      direction: 'flat',
      advice: '最重要！平均律のまま吹くと高すぎるため「低め（-14ct）」に取る'
    },
    5: {
      degree: 'P4',
      roleName: '完全4度',
      cents: -2,
      direction: 'flat',
      advice: 'ごくわずかに低め（-2ct）。ほぼ0に合わせる感覚でOK'
    },
    6: {
      degree: '♭5 / ♯4',
      roleName: '減5度・増4度',
      cents: -10,
      direction: 'flat',
      advice: '不安定な響き。次の進行先の音（解決音）を意識して調整'
    },
    7: {
      degree: 'P5',
      roleName: '完全5度',
      cents: 2,
      direction: 'sharp',
      advice: 'ごくわずかに高め（+2ct）。根音と溶け合うポイントを探す'
    },
    8: {
      degree: '♯5 / m6',
      roleName: '増5度・短6度',
      cents: 14,
      direction: 'sharp',
      advice: 'やや高め（+14ct目安）で聴き合いながら調整'
    },
    9: {
      degree: '6',
      roleName: '長6度',
      cents: -16,
      direction: 'flat',
      advice: '長3度と同様に「低め（-16ct）」に取るとクリアに響く'
    },
    10: {
      degree: 'm7',
      roleName: '短7度（属七）',
      cents: -31,
      direction: 'flat',
      advice: '自然7度の響きでは「かなり低め（-31ct目安）」にするとうなりが消える（※曲に合わせて調整）'
    },
    11: {
      degree: 'M7',
      roleName: '長7度',
      cents: -12,
      direction: 'flat',
      advice: 'やや低め（-12ct目安）に取ると透明感のある響きになる'
    }
  };

  /**
   * 和音の種類によって補正が変わる音（同じ半音差でも、和音の中での役割が違うため）
   * m7・m9 の短7度は短3度の完全5度上（9/5 ≒ +18ct）、
   * 増三和音の増5度は純正長3度の積み重ね（25/16 ≒ -27ct）、
   * 半減七・減三和音の減5度は 7/5 ≒ -17ct、減七の和音は純正の形が1つに決まらない。
   * @type {Record<string, Record<number, object>>}
   */
  const MINOR_SEVENTH = { degree: 'm7', roleName: '短7度', cents: 18, direction: 'sharp', advice: '短3度と完全5度の関係になる音。「やや高め（+18ct目安）」で短3度の音と合わせる' };
  const DIM_FIFTH = { degree: '♭5', roleName: '減5度', cents: -17, direction: 'flat', advice: '「やや低め（-17ct目安）」。次に進む音も意識して調整' };
  const CHORD_TUNING_OVERRIDES = {
    m7: { 10: MINOR_SEVENTH },
    m9: { 10: MINOR_SEVENTH },
    m7b5: { 6: DIM_FIFTH, 10: MINOR_SEVENTH },
    dim: { 6: DIM_FIFTH },
    aug: { 8: { degree: '♯5', roleName: '増5度', cents: -27, direction: 'flat', advice: '長3度を2つ重ねた音なので「低め（-27ct目安）」。響きを聴きながら調整' } },
    dim7: {
      6: { degree: '♭5', roleName: '減5度', cents: 0, direction: 'zero', advice: '減七の和音は純正の形が1つに決まらない。まず平均律で合わせ、次に進む音を意識する' },
      9: { degree: '°7', roleName: '減7度', cents: 0, direction: 'zero', advice: '減七の和音は純正の形が1つに決まらない。まず平均律で合わせ、次に進む音を意識する' }
    }
  };

  // テンションなど、同じ半音差でも役割の名前や目安が変わる音
  const SHARP_NINTH = { degree: '♯9', roleName: '増9度', cents: 0, direction: 'zero', advice: '長3度とぶつかるのが持ち味の音。まず平均律で合わせ、長3度のほうを低めに取る' };
  const FLAT_FIFTH = { degree: '♭5', roleName: '減5度', cents: -10, direction: 'flat', advice: '「やや低め（-10ct目安）」。次に進む音も意識して調整' };
  const SHARP_ELEVENTH = { degree: '♯11', roleName: '増11度', cents: -10, direction: 'flat', advice: '「やや低め（-10ct目安）」。長3度や長7度の音と聴き合って合わせる' };
  const ELEVENTH = { degree: '11', roleName: '完全11度', cents: -2, direction: 'flat', advice: 'ほぼ0に合わせる感覚でOK。根音とまっすぐ合わせる' };
  const THIRTEENTH = { degree: '13', roleName: '長13度', cents: -16, direction: 'flat', advice: '長3度と同じように「低め（-16ct目安）」に取る' };
  const FLAT_THIRTEENTH = { degree: '♭13', roleName: '短13度', cents: 14, direction: 'sharp', advice: '「やや高め（+14ct目安）」。5度の音とぶつかるので、聴き合いながら調整' };
  const SUS_SEVENTH = { degree: 'm7', roleName: '短7度', cents: -4, direction: 'flat', advice: '4度の音と完全4度の関係になる音。「ほんの少し低め（-4ct目安）」で4度の音と合わせる' };
  const AUG_FIFTH = CHORD_TUNING_OVERRIDES.aug[8];

  function addTuning(ids, interval, tuning) {
    ids.forEach(function (id) {
      CHORD_TUNING_OVERRIDES[id] = CHORD_TUNING_OVERRIDES[id] || {};
      CHORD_TUNING_OVERRIDES[id][interval] = tuning;
    });
  }
  addTuning(['m7_11', 'm11', 'm13', 'm9b5', 'm11b5'], 10, MINOR_SEVENTH);
  addTuning(['7sus4', '9sus4', '7sus4b9', '13sus4'], 10, SUS_SEVENTH);
  addTuning(['dimM7', 'm9b5', 'm11b5'], 6, DIM_FIFTH);
  addTuning(['7b5', 'M7b5', '9b5', '7b5b9'], 6, FLAT_FIFTH);
  addTuning(['adds11', '7s11', 'M7s11', 'M9s11', '9s11'], 6, SHARP_ELEVENTH);
  addTuning(['aug7', 'augM7', '9s5', '7s5b9', '7s5s9'], 8, AUG_FIFTH);
  addTuning(['7b13', '7b9b13'], 8, FLAT_THIRTEENTH);
  addTuning(['7s9', '7s5s9'], 3, SHARP_NINTH);
  addTuning(['7_11', 'm7_11', 'm11b5', '11', 'm11'], 5, ELEVENTH);
  addTuning(['7_13', 'M7_13', '13', 'M13', 'm13', '13sus4', '7b9_13'], 9, THIRTEENTH);

  /** 分数コードで、上の和音に含まれない低音の目安 */
  const SLASH_BASS_TUNING = { degree: '低音', roleName: '和音の外の低音', cents: 0, direction: 'zero', advice: '上の和音とは別の音。低音はまっすぐ伸ばし、上の和音どうしを先に合わせる' };

  /** 分数コードの上に乗せる和音（よく使う形だけ） */
  const SLASH_UPPER_IDS = ['maj', 'min', '7', 'maj7', 'm7', 'dim', 'aug', 'm7b5', 'dim7'];

  /**
   * 判定対象の和音テンプレート（優先度順）
   * @type {Array<{id: string, suffix: string, jaName: string, intervals: number[], priority: number}>}
   */
  const CHORD_TEMPLATES = [
    { id: 'maj', suffix: '', jaName: '長三和音（メジャー）', intervals: [0, 4, 7], priority: 100 },
    { id: 'min', suffix: 'm', jaName: '短三和音（マイナー）', intervals: [0, 3, 7], priority: 98 },
    { id: '7', suffix: '7', jaName: '属七の和音（セブンス）', intervals: [0, 4, 7, 10], priority: 95 },
    { id: 'maj7', suffix: 'M7', jaName: '長七の和音（メジャーセブンス）', intervals: [0, 4, 7, 11], priority: 94 },
    { id: 'm7', suffix: 'm7', jaName: '短七の和音（マイナーセブンス）', intervals: [0, 3, 7, 10], priority: 93 },
    { id: 'sus4', suffix: 'sus4', jaName: 'サスフォー', intervals: [0, 5, 7], priority: 90 },
    { id: 'dim', suffix: 'dim', jaName: '減三和音（ディミニッシュ）', intervals: [0, 3, 6], priority: 89 },
    { id: 'aug', suffix: 'aug', jaName: '増三和音（オーギュメント）', intervals: [0, 4, 8], priority: 88 },
    { id: 'm7b5', suffix: 'm7(♭5)', jaName: '半減七の和音（ハーフディミニッシュ）', intervals: [0, 3, 6, 10], priority: 87 },
    { id: 'dim7', suffix: 'dim7', jaName: '減七の和音（ディミニッシュセブンス）', intervals: [0, 3, 6, 9], priority: 86 },
    { id: 'add9', suffix: 'add9', jaName: 'アドナインス', intervals: [0, 2, 4, 7], priority: 84 },
    { id: 'madd9', suffix: 'm(add9)', jaName: 'マイナーアドナインス', intervals: [0, 2, 3, 7], priority: 83 },
    { id: '6', suffix: '6', jaName: 'シックス', intervals: [0, 4, 7, 9], priority: 82 },
    { id: 'm6', suffix: 'm6', jaName: 'マイナーシックス', intervals: [0, 3, 7, 9], priority: 81 },
    { id: 'sus2', suffix: 'sus2', jaName: 'サスツー', intervals: [0, 2, 7], priority: 80 },
    { id: '7sus4', suffix: '7sus4', jaName: 'セブンスサスフォー', intervals: [0, 5, 7, 10], priority: 79 },
    { id: '9', suffix: '9', jaName: 'ナインス', intervals: [0, 2, 4, 7, 10], priority: 76 },
    { id: 'maj9', suffix: 'M9', jaName: 'メジャーナインス', intervals: [0, 2, 4, 7, 11], priority: 75 },
    { id: 'm9', suffix: 'm9', jaName: 'マイナーナインス', intervals: [0, 2, 3, 7, 10], priority: 74 },
    // 変化和音・テンション（音が多いものほど優先度を下げる）
    { id: 'mM7', suffix: 'm(M7)', jaName: 'マイナーメジャーセブンス', intervals: [0, 3, 7, 11], priority: 73 },
    { id: 'aug7', suffix: '7(♯5)', jaName: '増5度の属七（オーギュメントセブンス）', intervals: [0, 4, 8, 10], priority: 72 },
    { id: 'augM7', suffix: 'M7(♯5)', jaName: '増5度の長七', intervals: [0, 4, 8, 11], priority: 71 },
    { id: '7b5', suffix: '7(♭5)', jaName: '減5度の属七', intervals: [0, 4, 6, 10], priority: 70 },
    { id: 'M7b5', suffix: 'M7(♭5)', jaName: '減5度の長七', intervals: [0, 4, 6, 11], priority: 62 },
    { id: 'dimM7', suffix: 'dim(M7)', jaName: 'ディミニッシュメジャーセブンス', intervals: [0, 3, 6, 11], priority: 62 },
    { id: 'M7sus4', suffix: 'M7sus4', jaName: 'メジャーセブンスサスフォー', intervals: [0, 5, 7, 11], priority: 61 },
    { id: 'add4', suffix: 'add4', jaName: 'アドフォー', intervals: [0, 4, 5, 7], priority: 61 },
    { id: 'madd4', suffix: 'm(add4)', jaName: 'マイナーアドフォー', intervals: [0, 3, 5, 7], priority: 60 },
    { id: 'adds11', suffix: 'add♯11', jaName: 'アドシャープイレブンス', intervals: [0, 4, 6, 7], priority: 60 },
    { id: '69', suffix: '6(9)', jaName: 'シックスナインス', intervals: [0, 2, 4, 7, 9], priority: 69 },
    { id: 'm69', suffix: 'm6(9)', jaName: 'マイナーシックスナインス', intervals: [0, 2, 3, 7, 9], priority: 68 },
    { id: '7b9', suffix: '7(♭9)', jaName: '短9度の属九（フラットナインス）', intervals: [0, 1, 4, 7, 10], priority: 69 },
    { id: '7s9', suffix: '7(♯9)', jaName: '増9度の属九（シャープナインス）', intervals: [0, 3, 4, 7, 10], priority: 68 },
    { id: '9sus4', suffix: '9sus4', jaName: 'ナインスサスフォー', intervals: [0, 2, 5, 7, 10], priority: 67 },
    { id: '7sus4b9', suffix: '7sus4(♭9)', jaName: 'セブンスサスフォー＋短9度', intervals: [0, 1, 5, 7, 10], priority: 64 },
    { id: 'mM9', suffix: 'm(M9)', jaName: 'マイナーメジャーナインス', intervals: [0, 2, 3, 7, 11], priority: 66 },
    { id: '7_11', suffix: '7(11)', jaName: '属七＋11度', intervals: [0, 4, 5, 7, 10], priority: 63 },
    { id: 'm7_11', suffix: 'm7(11)', jaName: '短七＋11度', intervals: [0, 3, 5, 7, 10], priority: 66 },
    { id: '7s11', suffix: '7(♯11)', jaName: '属七＋増11度', intervals: [0, 4, 6, 7, 10], priority: 65 },
    { id: 'M7s11', suffix: 'M7(♯11)', jaName: '長七＋増11度', intervals: [0, 4, 6, 7, 11], priority: 65 },
    { id: '7_13', suffix: '7(13)', jaName: '属七＋13度', intervals: [0, 4, 7, 9, 10], priority: 66 },
    { id: 'M7_13', suffix: 'M7(13)', jaName: '長七＋13度', intervals: [0, 4, 7, 9, 11], priority: 63 },
    { id: '7b13', suffix: '7(♭13)', jaName: '属七＋短13度', intervals: [0, 4, 7, 8, 10], priority: 64 },
    { id: '9s5', suffix: '9(♯5)', jaName: '増5度の属九', intervals: [0, 2, 4, 8, 10], priority: 62 },
    { id: '9b5', suffix: '9(♭5)', jaName: '減5度の属九', intervals: [0, 2, 4, 6, 10], priority: 61 },
    { id: '7s5b9', suffix: '7(♯5, ♭9)', jaName: '増5度・短9度の属九', intervals: [0, 1, 4, 8, 10], priority: 61 },
    { id: '7s5s9', suffix: '7(♯5, ♯9)', jaName: '増5度・増9度の属九', intervals: [0, 3, 4, 8, 10], priority: 60 },
    { id: '7b5b9', suffix: '7(♭5, ♭9)', jaName: '減5度・短9度の属九', intervals: [0, 1, 4, 6, 10], priority: 60 },
    { id: 'm9b5', suffix: 'm9(♭5)', jaName: '半減七＋長9度', intervals: [0, 2, 3, 6, 10], priority: 62 },
    { id: 'm11b5', suffix: 'm7(♭5, 11)', jaName: '半減七＋11度', intervals: [0, 3, 5, 6, 10], priority: 61 },
    { id: '11', suffix: '11', jaName: 'イレブンス', intervals: [0, 2, 4, 5, 7, 10], priority: 56 },
    { id: 'm11', suffix: 'm11', jaName: 'マイナーイレブンス', intervals: [0, 2, 3, 5, 7, 10], priority: 57 },
    { id: 'M9s11', suffix: 'M9(♯11)', jaName: 'メジャーナインス＋増11度', intervals: [0, 2, 4, 6, 7, 11], priority: 55 },
    { id: '9s11', suffix: '9(♯11)', jaName: 'ナインス＋増11度', intervals: [0, 2, 4, 6, 7, 10], priority: 55 },
    { id: '13', suffix: '13', jaName: 'サーティーンス（11度なし）', intervals: [0, 2, 4, 7, 9, 10], priority: 56 },
    { id: 'M13', suffix: 'M13', jaName: 'メジャーサーティーンス（11度なし）', intervals: [0, 2, 4, 7, 9, 11], priority: 54 },
    { id: 'm13', suffix: 'm13', jaName: 'マイナーサーティーンス（11度なし）', intervals: [0, 2, 3, 7, 9, 10], priority: 53 },
    { id: '13sus4', suffix: '13sus4', jaName: 'サーティーンスサスフォー', intervals: [0, 2, 5, 7, 9, 10], priority: 54 },
    { id: '7b9b13', suffix: '7(♭9, ♭13)', jaName: '属七＋短9度＋短13度', intervals: [0, 1, 4, 7, 8, 10], priority: 54 },
    { id: '7b9_13', suffix: '7(♭9, 13)', jaName: '属七＋短9度＋13度', intervals: [0, 1, 4, 7, 9, 10], priority: 54 },

    // 5度を省略した形（合奏ではよく省かれる）。base は音程の目安を引き継ぐ元の和音
    { id: '7no5', base: '7', omitted: true, suffix: '7（5度省略）', jaName: '属七の和音（5度省略）', intervals: [0, 4, 10], priority: 68 },
    { id: 'maj7no5', base: 'maj7', omitted: true, suffix: 'M7（5度省略）', jaName: '長七の和音（5度省略）', intervals: [0, 4, 11], priority: 67 },
    { id: 'm7no5', base: 'm7', omitted: true, suffix: 'm7（5度省略）', jaName: '短七の和音（5度省略）', intervals: [0, 3, 10], priority: 66 },
    { id: 'mM7no5', base: 'mM7', omitted: true, suffix: 'm(M7)（5度省略）', jaName: 'マイナーメジャーセブンス（5度省略）', intervals: [0, 3, 11], priority: 55 },
    { id: 'add9no5', base: 'add9', omitted: true, suffix: 'add9（5度省略）', jaName: 'アドナインス（5度省略）', intervals: [0, 2, 4], priority: 56 },
    { id: 'madd9no5', base: 'madd9', omitted: true, suffix: 'm(add9)（5度省略）', jaName: 'マイナーアドナインス（5度省略）', intervals: [0, 2, 3], priority: 55 },
    { id: '9no5', base: '9', omitted: true, suffix: '9（5度省略）', jaName: 'ナインス（5度省略）', intervals: [0, 2, 4, 10], priority: 59 },
    { id: 'maj9no5', base: 'maj9', omitted: true, suffix: 'M9（5度省略）', jaName: 'メジャーナインス（5度省略）', intervals: [0, 2, 4, 11], priority: 58 },
    { id: 'm9no5', base: 'm9', omitted: true, suffix: 'm9（5度省略）', jaName: 'マイナーナインス（5度省略）', intervals: [0, 2, 3, 10], priority: 57 },
    { id: '7b9no5', base: '7b9', omitted: true, suffix: '7(♭9)（5度省略）', jaName: 'フラットナインス（5度省略）', intervals: [0, 1, 4, 10], priority: 56 },
    { id: '7s9no5', base: '7s9', omitted: true, suffix: '7(♯9)（5度省略）', jaName: 'シャープナインス（5度省略）', intervals: [0, 3, 4, 10], priority: 55 },
    { id: '9sus4no5', base: '9sus4', omitted: true, suffix: '9sus4（5度省略）', jaName: 'ナインスサスフォー（5度省略）', intervals: [0, 2, 5, 10], priority: 51 },
    { id: '7_13no5', base: '7_13', omitted: true, suffix: '7(13)（5度省略）', jaName: '属七＋13度（5度省略）', intervals: [0, 4, 9, 10], priority: 56 },
    { id: '13no5', base: '13', omitted: true, suffix: '13（5度省略）', jaName: 'サーティーンス（5度省略）', intervals: [0, 2, 4, 9, 10], priority: 52 },
    // 3度を省略した形
    { id: '7no3', base: '7', omitted: true, suffix: '7（3度省略）', jaName: '七の和音（3度省略）', intervals: [0, 7, 10], priority: 54 },
    { id: 'M7no3', base: 'maj7', omitted: true, suffix: 'M7（3度省略）', jaName: '長七の和音（3度省略）', intervals: [0, 7, 11], priority: 53 },

    // 2音だけのときの補助判定
    { id: 'power5', suffix: '5（完全5度）', jaName: '根音＋完全5度（3度省略）', intervals: [0, 7], priority: 60 },
    { id: 'dyadM3', suffix: '（長3度・5度省略）', jaName: '長三和音の一部（根音＋長3度）', intervals: [0, 4], priority: 58 },
    { id: 'dyadm3', suffix: 'm（短3度・5度省略）', jaName: '短三和音の一部（根音＋短3度）', intervals: [0, 3], priority: 57 },
    { id: 'dyad7', base: '7', omitted: true, suffix: '7（3度・5度省略）', jaName: '七の和音の一部（根音＋短7度）', intervals: [0, 10], priority: 50 },
    { id: 'dyadM7', base: 'maj7', omitted: true, suffix: 'M7（3度・5度省略）', jaName: '長七の和音の一部（根音＋長7度）', intervals: [0, 11], priority: 49 },
    { id: 'dyadb5', base: 'dim', omitted: true, suffix: 'dim（3度省略）', jaName: '減三和音の一部（根音＋減5度）', intervals: [0, 6], priority: 48 }
  ];

  /**
   * 記譜音のピッチクラス (0..11) を指定楽器の実音ピッチクラス (0..11) へ変換する
   * @param {number} writtenPc 記譜音のピッチクラス (0=C .. 11=B)
   * @param {string} instrumentId 楽器ID ('C' | 'Bb' | 'Eb' | 'F')
   * @returns {number} 実音のピッチクラス (0..11)
   */
  function writtenToConcertPc(writtenPc, instrumentId) {
    const inst = INSTRUMENTS[instrumentId] || INSTRUMENTS.C;
    return (((writtenPc + inst.semitoneShift) % 12) + 12) % 12;
  }

  /**
   * ピッチクラスから音名ラベルを取得する
   * @param {number} pc ピッチクラス (0..11)
   * @param {boolean} [preferSharp=false] シャープ表記を優先するか
   * @returns {string} 音名 (例: 'B'＝シ♭)
   */
  function getNoteLabel(pc, preferSharp) {
    const norm = ((pc % 12) + 12) % 12;
    return preferSharp ? NOTE_NAMES[norm].sharp : NOTE_NAMES[norm].flat;
  }

  /**
   * コードネーム用の根音の表記（コードネームは英語式で書くのが一般的なので、音名とは分ける）
   * @param {number} pc ピッチクラス (0..11)
   * @returns {string} 例: 'B♭'（シ♭）、'B'（シ）
   */
  function getChordRootLabel(pc) {
    return NOTE_NAMES[((pc % 12) + 12) % 12].chord;
  }

  /**
   * 実音ピッチクラス配列から和音候補を判定する
   * @param {number[]} concertPcs 入力された実音ピッチクラス配列
   * @param {number|null} [bassPc=null] 最低音の実音ピッチクラス（転回形判定用）
   * @returns {Array<{symbol: string, rootPc: number, rootName: string, template: object, isInversion: boolean, bassPc: number|null, intervals: number[], score: number}>}
   */
  function matchTemplates(concertPcs, bassPc) {
    const uniquePcs = Array.from(new Set(concertPcs.map(function (pc) {
      return ((pc % 12) + 12) % 12;
    }))).sort(function (a, b) { return a - b; });

    if (uniquePcs.length < 2) {
      return [];
    }

    const candidates = [];

    for (let i = 0; i < uniquePcs.length; i++) {
      const rootPc = uniquePcs[i];
      const relIntervals = uniquePcs
        .map(function (pc) { return (pc - rootPc + 12) % 12; })
        .sort(function (a, b) { return a - b; });

      for (let t = 0; t < CHORD_TEMPLATES.length; t++) {
        const tmpl = CHORD_TEMPLATES[t];
        if (tmpl.intervals.length !== relIntervals.length) {
          continue;
        }
        let exactMatch = true;
        for (let k = 0; k < tmpl.intervals.length; k++) {
          if (tmpl.intervals[k] !== relIntervals[k]) {
            exactMatch = false;
            break;
          }
        }
        if (exactMatch) {
          const isInversion = bassPc !== null && bassPc !== undefined && bassPc !== rootPc;
          const rootName = getChordRootLabel(rootPc);
          const bassName = isInversion ? getChordRootLabel(bassPc) : '';
          const symbol = isInversion
            ? rootName + tmpl.suffix + ' / ' + bassName
            : rootName + tmpl.suffix;

          // 最低音がルートと一致する場合は大きく加点
          const bassBonus = !isInversion && bassPc === rootPc ? 20 : 0;
          candidates.push({
            symbol: symbol,
            rootPc: rootPc,
            rootName: rootName,
            template: tmpl,
            isInversion: isInversion,
            bassPc: bassPc !== undefined ? bassPc : null,
            intervals: relIntervals,
            score: tmpl.priority + bassBonus
          });
        }
      }
    }

    candidates.sort(function (a, b) { return b.score - a.score; });
    return candidates;
  }

  /**
   * 低音だけが和音の外にある形（分数コード・ペダル音。例: A♭ / B♭）を探す
   * @param {number[]} concertPcs
   * @param {number|null} bassPc
   * @returns {object[]} detectChords と同じ形の候補（isSlash: true）
   */
  function detectSlashChords(concertPcs, bassPc) {
    if (bassPc === null || bassPc === undefined) {
      return [];
    }
    const upper = concertPcs.filter(function (pc) { return pc !== bassPc; });
    return matchTemplates(upper, null).filter(function (c) {
      return SLASH_UPPER_IDS.indexOf(c.template.id) !== -1;
    }).map(function (c) {
      return Object.assign({}, c, {
        symbol: c.symbol + ' / ' + getChordRootLabel(bassPc),
        bassPc: bassPc,
        isSlash: true,
        score: c.template.intervals.length === 3 ? 72 : 62
      });
    });
  }

  /**
   * 実音ピッチクラス配列から和音候補を判定する（型との一致＋分数コード）
   * @param {number[]} concertPcs 入力された実音ピッチクラス配列
   * @param {number|null} [bassPc=null] 最低音の実音ピッチクラス
   * @returns {object[]} 優先度順の候補
   */
  function detectChords(concertPcs, bassPc) {
    const matches = matchTemplates(concertPcs, bassPc);
    // 最低音を根音とする名前があれば分数コードは省く（C7 を「Edim / C」とも出さない）。
    // sus4系だけは「A♭ / B♭」のような書き方も多いので両方出す
    const rooted = matches.some(function (m) {
      return !m.isInversion && m.template.id.indexOf('sus4') === -1;
    });
    if (rooted) {
      return matches;
    }
    return matches.concat(detectSlashChords(concertPcs, bassPc))
      .sort(function (a, b) { return b.score - a.score; });
  }

  /**
   * 完全一致の和音が見つからないときに、1音だけ除いた「非和声音（経過音・掛留音・刺繍音等）候補」を探す
   * @param {number[]} concertPcs 入力された実音ピッチクラス配列
   * @param {number|null} [bassPc=null] 最低音の実音ピッチクラス
   * @returns {Array<{excludedPc: number, excludedLabel: string, chord: object}>}
   */
  function detectNearMatches(concertPcs, bassPc) {
    const uniquePcs = Array.from(new Set(concertPcs.map(function (pc) {
      return ((pc % 12) + 12) % 12;
    })));

    if (uniquePcs.length < 3) {
      return [];
    }

    const suggestions = [];
    const seenKeys = new Set();

    for (let i = 0; i < uniquePcs.length; i++) {
      const excludedPc = uniquePcs[i];
      const remaining = uniquePcs.filter(function (pc) { return pc !== excludedPc; });
      const effectiveBass = bassPc === excludedPc ? remaining[0] : bassPc;
      const matches = detectChords(remaining, effectiveBass);

      // 3音以上のちゃんとした和音（2音のみの補助判定は除外）を優先提案
      const solidMatches = matches.filter(function (m) {
        return m.template.intervals.length >= 3 && !m.template.omitted && !m.isSlash;
      });

      if (solidMatches.length > 0) {
        const best = solidMatches[0];
        const key = excludedPc + ':' + best.symbol;
        if (!seenKeys.has(key)) {
          seenKeys.add(key);
          suggestions.push({
            excludedPc: excludedPc,
            excludedLabel: getNoteLabel(excludedPc, false),
            chord: best
          });
        }
      }
    }

    suggestions.sort(function (a, b) { return b.chord.score - a.chord.score; });
    return suggestions.slice(0, 4);
  }

  /**
   * パート入力リストに対して、選択された和音ルートに基づく純正律ガイドを付与する
   * @param {Array<{id: string, partName: string, instrument: string, writtenPc: number, octave: number}>} entries
   * @param {number} rootPc 基準となる和音のルート実音ピッチクラス
   * @param {string} [chordId] 和音の種類（CHORD_TEMPLATES の id）。種類で変わる補正に使う
   * @param {number|null} [slashBassPc] 分数コードのとき、和音の外にある低音
   * @returns {Array<{id: string, partName: string, instrument: string, writtenPc: number, writtenLabel: string, concertPc: number, concertLabel: string, solfege: string, interval: number, tuning: object, octave: number}>}
   */
  function buildTuningGuide(entries, rootPc, chordId, slashBassPc) {
    const template = CHORD_TEMPLATES.find(function (t) { return t.id === chordId; });
    const overrides = CHORD_TUNING_OVERRIDES[(template && template.base) || chordId] || {};
    return entries.map(function (entry) {
      const concertPc = writtenToConcertPc(entry.writtenPc, entry.instrument);
      const interval = (concertPc - rootPc + 12) % 12;
      const tuning = (concertPc === slashBassPc && SLASH_BASS_TUNING) || overrides[interval] || INTERVAL_TUNING[interval] || INTERVAL_TUNING[0];
      return {
        id: entry.id,
        partName: entry.partName,
        instrument: entry.instrument,
        writtenPc: entry.writtenPc,
        writtenLabel: getNoteLabel(entry.writtenPc, false),
        concertPc: concertPc,
        concertLabel: getNoteLabel(concertPc, false),
        solfege: NOTE_NAMES[concertPc].solfege,
        interval: interval,
        tuning: tuning,
        octave: entry.octave || 4
      };
    });
  }

  /**
   * 平均律および純正律の周波数 (Hz, A4=442Hz 吹奏楽標準) を計算する
   * @param {number} pc 実音ピッチクラス (0..11)
   * @param {number} octave オクターブ (例: 4 -> C4=261.6Hz前後)
   * @param {number} [centsOffset=0] 純正律補正セント値
   * @param {number} [a4Hz=442] 基準ピッチ (吹奏楽標準は 442Hz)
   * @returns {number} 周波数 (Hz)
   */
  function pcToFrequency(pc, octave, centsOffset, a4Hz) {
    const refA4 = a4Hz || 442;
    const midi = (octave + 1) * 12 + pc;
    const eqFreq = refA4 * Math.pow(2, (midi - 69) / 12);
    const offset = centsOffset || 0;
    return eqFreq * Math.pow(2, offset / 1200);
  }

  /**
   * 吹奏楽部で定番のプリセット和音
   */
  const PRESETS = [
    {
      id: 'bb-major',
      name: 'Bの長三和音（B♭）',
      entries: [
        { partName: 'Tuba / Trb', instrument: 'C', writtenPc: 10, octave: 3 },
        { partName: 'Tp / Cl', instrument: 'Bb', writtenPc: 4, octave: 4 }, // 記譜E -> 実音D (長3度)
        { partName: 'A.Sax', instrument: 'Eb', writtenPc: 2, octave: 4 },   // 記譜D -> 実音F (完全5度)
        { partName: 'Hr', instrument: 'F', writtenPc: 5, octave: 4 }        // 記譜F -> 実音B (根音)
      ]
    },
    {
      id: 'eb-major',
      name: 'Esの長三和音（E♭）',
      entries: [
        { partName: 'Tuba / Trb', instrument: 'C', writtenPc: 3, octave: 3 },
        { partName: 'Tp / Cl', instrument: 'Bb', writtenPc: 9, octave: 4 }, // 記譜A -> 実音G (長3度)
        { partName: 'Hr', instrument: 'F', writtenPc: 5, octave: 4 },       // 記譜F -> 実音B (完全5度)
        { partName: 'A.Sax', instrument: 'Eb', writtenPc: 0, octave: 4 }    // 記譜C -> 実音Es (根音)
      ]
    },
    {
      id: 'c-minor',
      name: 'Cの短三和音（Cm）',
      entries: [
        { partName: 'Trb / Euph', instrument: 'C', writtenPc: 0, octave: 3 },
        { partName: 'A.Sax', instrument: 'Eb', writtenPc: 0, octave: 4 },   // 記譜C -> 実音Es (短3度 +16ct)
        { partName: 'Tp / Cl', instrument: 'Bb', writtenPc: 9, octave: 4 }  // 記譜A -> 実音G (完全5度 +2ct)
      ]
    },
    {
      id: 'f7',
      name: 'Fの属七の和音（F7）',
      entries: [
        { partName: 'Tuba / Trb', instrument: 'C', writtenPc: 5, octave: 3 },
        { partName: 'Tp / Cl', instrument: 'Bb', writtenPc: 11, octave: 4 }, // 記譜B -> 実音A (長3度 -14ct)
        { partName: 'Hr', instrument: 'F', writtenPc: 7, octave: 4 },        // 記譜G -> 実音C (完全5度 +2ct)
        { partName: 'A.Sax', instrument: 'Eb', writtenPc: 0, octave: 4 }     // 記譜C -> 実音Es (短7度 -31ct)
      ]
    }
  ];

  return {
    NOTE_NAMES: NOTE_NAMES,
    INSTRUMENTS: INSTRUMENTS,
    INTERVAL_TUNING: INTERVAL_TUNING,
    CHORD_TEMPLATES: CHORD_TEMPLATES,
    PRESETS: PRESETS,
    writtenToConcertPc: writtenToConcertPc,
    getNoteLabel: getNoteLabel,
    detectChords: detectChords,
    detectNearMatches: detectNearMatches,
    buildTuningGuide: buildTuningGuide,
    pcToFrequency: pcToFrequency
  };
});
