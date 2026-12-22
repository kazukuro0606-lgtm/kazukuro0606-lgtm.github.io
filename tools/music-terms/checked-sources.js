/**
 * @file checked-sources.js
 * @description 語源と元の意味を、辞書の項目で確かめた用語（2026-12-22）。
 *   ここに載せた語のページだけを検索エンジンに出す（ほかの語は noindex。サイト内では全部読める）。
 *   資料で確かめた語が増えたら、ここに足して build-pages.js を実行する。
 */
'use strict';

const T = 'https://www.treccani.it/vocabolario/';

module.exports = {
  allegro: { url: T + 'allegro/', note: '陽気な人や楽しい時間に使う日常語。速度としては、プレストとアンダンテの間。' },
  andante: { url: T + 'andante/', note: '動詞 andare（行く）から来た言葉。速度は、アレグレットとラルゲットの間。' },
  adagio: { url: T + 'adagio/', note: '急がず、ていねいに行う様子を表す日常語。速度は、アンダンテとラルゴの間。' },
  largo: { url: T + 'largo/', note: 'ラテン語 largus が元。日常では、幅や服のゆとりに使う。アダージョより遅いとされる。' },
  vivace: { url: T + 'vivace/', note: 'ラテン語の「生きる」につながる言葉。速度は、アレグロとプレストの間。' },
  crescendo: { url: T + 'crescendo/', note: '動詞 crescere（育つ、増える）の形。拍手や歓声が強まる様子にも使う。' },
  cantabile: { url: T + 'cantabile/', note: '動詞 cantare（歌う）から来た言葉。歌いやすい詩にも使う。' },
  dolce: { url: T + 'dolce/', note: '味の甘さのほか、心地よい音、おだやかな気候、ゆるい坂にも使う。' },
  rubato: { url: T + 'rubato/', note: '動詞 rubare（盗む）から来た言葉。' },
  staccato: { url: T + 'staccato/', note: '動詞 staccare（切り離す）から来た言葉。' },
  marcato: { url: T + 'marcato/', note: '動詞 marcare（印をつける）から来た言葉。輪郭やなまりが目立つ様子にも使う。' },
  fermata: { url: T + 'fermata/', note: '動詞 fermare（止める）から来た言葉。バスや路面電車の停留所にも使う。' }
};
