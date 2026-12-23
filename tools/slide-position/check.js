/**
 * @fileoverview data.js のポジションが、倍音列の計算と合っているかを確かめる。
 * 使い方：node tools/slide-position/check.js （まちがいがあれば、終了コード1で止まる）
 *
 * 計算のしかた：B管の1ポジションの倍音列（B1 から数えて第1〜8倍音）を、1ポジションごとに半音下げる。
 * F管は、F1 から始まる倍音列で別に計算する。
 */
'use strict';
const fs = require('fs');
const path = require('path');
const D = require('./data.js');

const errors = [];
const ok = (c, msg) => { if (!c) errors.push(msg); };

// 倍音番号 → 半音の数。表を写さず、周波数の比から出す
const semis = (partial) => Math.round(12 * Math.log2(partial));
const B_BASE = 34; // ペダルB
const F_BASE = 29; // F管にしたときの、いちばん低い音
const pitch = (base, p) => base - (p.pos - 1) + semis(p.partial);

// 1. 音の抜けがないこと、のせたポジションが全部計算と合うこと
ok(D.NOTES.length === 37, `音の数が37ではない: ${D.NOTES.length}`);
let places = 0;
D.NOTES.forEach((n, i) => {
  ok(n.midi === 34 + i, `並びがずれている: ${n.midi}`);
  [n.main, ...n.alts].filter(Boolean).forEach((p) => {
    places++;
    ok(p.pos >= 1 && p.pos <= 7, `${n.midi}: B管のポジションが範囲の外 ${p.pos}`);
    ok(pitch(B_BASE, p) === n.midi, `${n.midi}: B管 ${p.pos}・第${p.partial}倍音は ${pitch(B_BASE, p)} になる`);
  });
  n.f.forEach((p) => {
    places++;
    ok(p.pos >= 1 && p.pos <= 6, `${n.midi}: F管のポジションが範囲の外 ${p.pos}`);
    ok(pitch(F_BASE, p) === n.midi, `${n.midi}: F管 ${p.pos}・第${p.partial}倍音は ${pitch(F_BASE, p)} になる`);
  });
  const all = [n.main, ...n.alts].filter(Boolean).map((p) => p.pos);
  ok(new Set(all).size === all.length, `${n.midi}: 同じポジションが2回ある`);
  // F管なしで出せない音は、計算でも出せないこと
  const playable = [2, 3, 4, 5, 6, 7, 8].some((h) => [1, 2, 3, 4, 5, 6, 7].some((pos) => pitch(B_BASE, { pos, partial: h }) === n.midi));
  if (!n.main) ok(!playable, `${n.midi}: 計算では出せるのに、基本がない`);
});

// 2. F管の番号を、ふつうの番号に直した言葉
const near = { 1: [1, 1], 2: [2.2, 2.45], 3: [3.4, 3.7], 4: [4.8, 5.1], 5: [5.9, 6.3], 6: [7, 7.5] };
Object.keys(near).forEach((k) => {
  const v = D.fToSlide(+k);
  ok(v >= near[k][0] - 1e-9 && v <= near[k][1] + 1e-9 && D.F_PLACE[k], `F管${k}の場所の言葉が計算（${v.toFixed(2)}）と合わない`);
});
ok(D.fToSlide(7) > 8, 'F管7は届く計算になった');

// 3. trainer の37音と、基本の番号・倍音が同じこと
const html = fs.readFileSync(path.join(__dirname, '../../trainer/index.html'), 'utf8');
const T = new Function(`return ${html.match(/const TROMBONE_MAP = (\{[\s\S]*?\n {6}\});/)[1]}`)();
const altDiff = [];
D.NOTES.forEach((n) => {
  const t = T[n.midi];
  if (t.fValve) {
    ok(!n.main, `${n.midi}: trainer ではF管だけの音`);
    if (!t.beyondSlide) ok(n.f.some((p) => p.pos === t.fPos && p.partial === t.partial), `${n.midi}: F管の番号が trainer と違う`);
    else ok(!n.f.length, `${n.midi}: trainer では届かない音`);
  } else {
    ok(n.main && n.main.pos === t.pos && n.main.partial === t.partial, `${n.midi}: 基本が trainer と違う`);
    const f = t.fTrigger ? [+t.fTrigger.match(/^F(\d)/)[1]] : [];
    ok(String(f) === String(n.f.map((p) => p.pos)), `${n.midi}: F管の替えが trainer と違う`);
    const a = t.alt ? [t.alt.match(/替(\d)Pos\(第(\d)/).slice(1).join('-')] : [];
    const mine = n.alts.map((p) => `${p.pos}-${p.partial}`);
    if (String(a) !== String(mine)) altDiff.push(`${n.midi}: trainer=${a} このツール=${mine}`);
  }
});

// 4. 音名と五線の位置
const G = (m) => D.spellings(m).map((s) => D.nameOf(s.step, s.acc, false));
ok(G(58)[0] === 'B' && G(59)[0] === 'H' && G(51)[0] === 'Es' && G(56)[0] === 'As' && G(54).includes('Fis'), '音名がおかしい');
ok(D.midiOf(0, 0) === 43 && D.midiOf(8, 0) === 57 && D.midiOf(6, 0) === 53 && D.midiOf(10, 0) === 60, '五線の位置がおかしい');
D.NOTES.forEach((n) => D.spellings(n.midi).forEach((s) => ok(D.midiOf(s.step, s.acc) === n.midi, `${n.midi}: 音名と高さが合わない`)));

// 5. 「ポジション → 音」と「音 → ポジション」が同じ中身であること
let back = 0;
for (let p = 1; p <= 7; p++) [false, true].forEach((v) => { back += D.notesAt(p, v).length; });
ok(back === places, `逆引きの数が合わない: ${back} / ${places}`);

// 6. 説明文の「B-dur の音階」の番号が、データと合うこと
const page = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const scale = [...page.matchAll(/data-scale="(\d+)"[^>]*>[\s\S]*?<b>(\d)<\/b>/g)].map((m) => [+m[1], +m[2]]);
ok(scale.length === 8, `音階の音が8つではない: ${scale.length}`);
scale.forEach(([m, p]) => ok(D.find(m).main.pos === p, `音階の ${m} の番号が違う`));

console.log(`音 ${D.NOTES.length}、ポジション ${places}か所を計算と照合`);
console.log(altDiff.length ? `替えポジションが trainer と違う音（のせるか確認中）：\n  ${altDiff.join('\n  ')}` : '替えポジションも trainer と同じ');
if (errors.length) { console.error('まちがい：\n' + errors.join('\n')); process.exit(1); }
console.log('まちがいなし');
