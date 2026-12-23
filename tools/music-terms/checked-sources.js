/**
 * @file checked-sources.js
 * @description 語源と元の意味を、辞書の項目で確かめた用語。
 *   url と note だけの語は Treccani（イタリア語辞典）で確認。複数の資料がある語は refs に並べる。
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
  fermata: { url: T + 'fermata/', note: '動詞 fermare（止める）から来た言葉。バスや路面電車の停留所にも使う。' },
  
  // 2026-12-23 に確認
  lento: { date: '2026年12月23日', url: T + 'lento/', note: 'ラテン語 lentus が元。日常では、動きや流れがゆっくりな様子、弱い火にも使う。' },
  moderato: { date: '2026年12月23日', url: T + 'moderato/', note: '動詞 moderare（ほどほどにする）から来た言葉。音楽では、ややゆっくりした速さと説明している。' },
  maestoso: { date: '2026年12月23日', url: T + 'maestoso/', note: '名詞 maestà（威厳）から来た言葉。単独で書かれたときは、アンダンテより少し遅め。' },
  espressivo: { date: '2026年12月23日', url: T + 'espressivo/', note: '動詞 esprimere（表す）につながる言葉。言葉や目つきが、気持ちをよく伝える様子にも使う。' },
  ritardando: { date: '2026年12月23日', url: T + 'ritardando/', note: '動詞 ritardare（遅らせる）から来た言葉。少しずつ遅くする指示。' },
  rallentando: { date: '2026年12月23日', url: T + 'rallentando/', note: '動詞 rallentare（ゆるめる）から来た言葉。テンポを少しずつ遅くする指示。' },
  morendo: { date: '2026年12月23日', url: T + 'morendo/', note: '動詞 morire（死ぬ）から来た言葉。音を少しずつ弱める指示で、テンポの説明はない。' },
  sforzando: { date: '2026年12月23日', url: T + 'sforzando/', note: '動詞 sforzare（力を込める）から来た言葉。書かれた音や音のまとまりを強くする指示。' },
  rinforzando: { date: '2026年12月23日', url: T + 'rinforzando/', note: '動詞 rinforzare（強める）から来た言葉。フレーズ全体やその一部を、急に短く強めていく指示。' },
  giocoso: { date: '2026年12月23日', refs: [
    { name: 'Treccani イタリア語辞典「giocoso」', url: T + 'giocoso/', note: 'ラテン語 iocus（冗談）につながる言葉。喜劇的なオペラの呼び名にも使う。' },
    { name: 'Merriam-Webster 英語辞典「giocoso」', url: 'https://www.merriam-webster.com/dictionary/giocoso', note: '音楽の指示として、陽気でおどけた様子を表す。' }
  ] },
  cedez: { date: '2026年12月23日', refs: [
    { name: 'CNRTL フランス語辞典「céder」', url: 'https://www.cnrtl.fr/definition/c%C3%A9der', note: 'ラテン語 cedere が元。譲ることや、押されて弱まることに使う。' },
    { name: 'OnMusic Dictionary「Tempo Terminology」', url: 'https://dictionary.onmusic.org/appendix/topics/tempo-terminology', note: '音楽では poco ritardando にあたる、わずかな減速。' }
  ] },
  'en-animant': { date: '2026年12月23日', refs: [
    { name: 'CNRTL フランス語辞典「animer」', url: 'https://www.cnrtl.fr/definition/animer', note: 'ラテン語 anima（魂、命）につながる言葉。命や動きを与えること。' },
    { name: 'CNRTL フランス語辞典「retenir」', url: 'https://www.cnrtl.fr/definition/retenir', note: 'ラテン語 retinere が元。動きや勢いを抑えること。' },
    { name: 'musictheory.org.uk「French Musical Terms」', url: 'https://www.musictheory.org.uk/res-musical-terms/french-musical-terms.php', note: '楽譜での意味を、2つとも確認。' }
  ] }
};
