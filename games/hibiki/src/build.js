/**
 * @file build.js
 * @description src/ の部品をつないで、games/hibiki/play.html（ゲーム本体）を作る。
 *
 * 使い方：node games/hibiki/src/build.js
 * play.html は直接直さない。src/ を直してから、もう一度これを実行する。
 *   head.html … 見た目（CSS）と画面の骨組み / data.js … 値段・工程・研究・計算 / art.js … 絵
 *   snd.js … 効果音 / bgm.js … 曲 / view.js … 表示と操作
 */
'use strict';
const fs = require('fs');
const path = require('path');
const read = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8');

const HEAD = `<title>ひびき工房をあそぶ | kurokawakazuki.com</title>
<meta name="description" content="大昔の角笛からサックスまで、管楽器を作って売る無料の放置ゲーム「ひびき工房」のプレイ画面。">
<link rel="canonical" href="https://kurokawakazuki.com/games/hibiki/">
<meta name="robots" content="noindex,follow">
<link rel="icon" href="../../favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="../../apple-touch-icon.png">
<script src="./server-url.js"></script>
<script src="./online.js"></script>
<script src="../../ads-config.js" defer></script>`;

let html = ['head.html', 'data.js', 'art.js', 'snd.js', 'bgm.js', 'view.js'].map(read).join('');
html = html.replace(/<title>[\s\S]*?<\/title>\s*<meta name="claude:search"[^>]*>/, () => HEAD);
if (!html.includes('./online.js')) throw new Error('head.html の <title> が見つからない');
new Function(html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>')));
fs.writeFileSync(path.join(__dirname, '..', 'play.html'), html, 'utf8');
console.log('play.html を作りました');
