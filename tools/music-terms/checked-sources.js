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
  ] },
  // 2026-12-23 第18版で確認（イタリア語は Treccani、ドイツ語は DWDS、フランス語は CNRTL）
  "presto": { date: '2026年12月23日', url: T + 'presto1/', note: 'ラテン語 praestus（用意のできた）が元。日常では「すぐに」「早い時間に」の意味でも使う。速度は、アレグロ・モルトより速く、プレスティッシモより遅い。' },
  "legato": { date: '2026年12月23日', url: T + 'legato1/', note: '動詞 legare（結ぶ）から来た言葉。ひもで縛ったもの、製本した本、続け字にも使う。音楽では、切れ目を感じさせずに次の音へ移ること。' },
  "accelerando": { date: '2026年12月23日', url: T + 'accelerando/', note: '動詞 accelerare（速める）の形。別の速さの指示や a tempo が出てくるまで、一様に速くしていく。' },
  "allegretto": { date: '2026年12月23日', url: T + 'allegretto/', note: 'allegro に「小さい」を表す語尾がついた形。アレグロより遅い速さ。' },
  "andantino": { date: '2026年12月23日', url: T + 'andantino/', note: 'andante に「小さい」を表す語尾がついた形。この辞書では、アンダンテより少し遅い速さと説明している。' },
  "agitato": { date: '2026年12月23日', url: T + 'agitato/', note: '動詞 agitare（揺さぶる）から来た言葉。荒れた海や、落ち着かない人にも使う。' },
  "sostenuto": { date: '2026年12月23日', url: T + 'sostenuto/', note: '動詞 sostenere（支える）から来た言葉。もとは音を長さいっぱい保つ指示で、19世紀からは meno mosso に近い意味でも使われた。' },
  "stringendo": { date: '2026年12月23日', url: T + 'stringendo/', note: '動詞 stringere（締める）の形。テンポを速めながら、気持ちの高ぶりも強める。' },
  "larghetto": { date: '2026年12月23日', url: T + 'larghetto/', note: 'largo に「小さい」を表す語尾がついた形。ラルゴほど遅くも荘厳でもない速さで、18世紀の初めから使われている。' },
  "allargando": { date: '2026年12月23日', url: T + 'allargando/', note: '動詞 allargare（広げる）の形。この辞書の説明は、テンポを少しずつ遅くすることだけで、音量にはふれていない。' },
  "calando": { date: '2026年12月23日', url: T + 'calando/', note: '動詞 calare（下がる）の形。この辞書では、ディミヌエンドと同じ意味としている。' },
  "ritenuto": { date: '2026年12月23日', url: T + 'ritenuto/', note: '動詞 ritenere（引き止める）から来た言葉。この辞書では、ラレンタンドやリタルダンドと同じ意味としている。' },
  "smorzando": { date: '2026年12月23日', url: T + 'smorzando/', note: '動詞 smorzare（消す、弱める）の形。音が消えるまで弱める指示で、テンポも遅くなることがある。曲の途中にも書かれる。' },
  "perdendosi": { date: '2026年12月23日', url: T + 'perdendosi/', note: '動詞 perdersi（見えなくなる、消える）の形。音をだんだん弱めて、最後は消す。' },
  "scherzando": { date: '2026年12月23日', url: T + 'scherzando/', note: '動詞 scherzare（ふざける）の形。楽章全体の性格を表すこともある。' },
  "pizzicato": { date: '2026年12月23日', url: T + 'pizzicato/', note: '動詞 pizzicare（つまむ）から来た言葉。弓の代わりに指の腹で弦を鳴らす。' },
  "animato": { date: '2026年12月23日', url: T + 'animato/', note: '動詞 animare（命を吹き込む）から来た言葉。にぎやかな通りや、はずんだ会話にも使う。音楽では、たいてい速めの生き生きした演奏。' },
  "appassionato": { date: '2026年12月23日', url: T + 'appassionato/', note: '動詞 appassionare（夢中にさせる）から来た言葉。何かの熱心な愛好家を指すときにも使う。' },
  "grazioso": { date: '2026年12月23日', url: T + 'grazioso/', note: 'ラテン語 gratiosus が元で、gratia（優美さ、好意）につながる。日常では、かわいらしい人や物にも使う。' },
  "portato": { date: '2026年12月23日', url: T + 'portato/', note: '動詞 portare（運ぶ）から来た言葉。バイオリンやビオラで、ひと弓の中で音をつなげすぎずに運ぶ弾き方として説明している。' },
  "tremolo": { date: '2026年12月23日', url: T + 'tremolo/', note: 'tremulo（ふるえる）の別の形。1つの音の速いくり返しで、離れた2つの音を行き来する場合もある。' },
  "trillo": { date: '2026年12月23日', url: T + 'trillo/', note: '動詞 trillare から来た言葉。書かれた音と2度となりの音をすばやく行き来する。鳥の声やベルの音にも使う。' },
  "vibrato": { date: '2026年12月23日', url: T + 'vibrato/', note: '動詞 vibrare（振動する）から来た言葉。管楽器では、息の出し方を細かく変えて作ると説明している。' },
  "pianissimo": { date: '2026年12月23日', url: T + 'pianissimo/', note: 'piano の最上級。とても抑えた音量で演奏する指示。' },
  "piano": { date: '2026年12月23日', url: T + 'piano1/', note: 'ラテン語 planus（平らな）が元。日常では、ゆっくり、そっと、小さな声で、の意味でも使う。' },
  "grave": { date: '2026年12月23日', url: T + 'grave/', note: 'ラテン語 gravis（重い）が元。深刻な病気や、いかめしい態度にも使う。速さの指示としては、いちばん遅い。' },
  "risoluto": { date: '2026年12月23日', url: T + 'risoluto/', note: '動詞 risolvere（決める）から来た言葉。迷いのない人にも使う。音楽では、きっぱりと力のある演奏。' },
  "sotto-voce": { date: '2026年12月23日', url: T + 'sottovoce/', note: '「声」の「下」と書く言葉。日常では、小声で話す様子に使う。楽譜では、ごく控えめな演奏を求める。' },
  "piu-mosso": { date: '2026年12月23日', url: T + 'mosso/', note: 'mosso は動詞 muovere（動かす）から来た言葉で、波のある海にも使う。più mosso は、前の部分の動きと比べた指示。' },
  "meno-mosso": { date: '2026年12月23日', url: T + 'mosso/', note: 'mosso は動詞 muovere（動かす）から来た言葉で、波のある海にも使う。meno mosso は、前の部分の動きと比べた指示。' },
  "brillante": { date: '2026年12月23日', url: T + 'brillante1/', note: '動詞 brillare（輝く）から来た言葉。見事な成績や、機転のきく話し手にも使う。' },
  "energico": { date: '2026年12月23日', url: T + 'energico/', note: 'energia（エネルギー）から来た言葉。意志の強い人や、思い切った対策にも使う。' },
  "mesto": { date: '2026年12月23日', url: T + 'mesto/', note: 'ラテン語 maestus（悲しんでいる）が元。沈んだ顔つきや、寂しい景色にも使う。' },
  "misterioso": { date: '2026年12月23日', url: T + 'misterioso/', note: 'mistero（謎）につながる言葉。理由の分からない出来事や、秘密めいた人にも使う。' },
  "furioso": { date: '2026年12月23日', url: T + 'furioso/', note: 'ラテン語 furiosus が元で、furia（激しい怒り）につながる。暴れる牛や、激しい嵐にも使う。' },
  "pesante": { date: '2026年12月23日', url: T + 'pesante/', note: '動詞 pesare（重さがある）から来た言葉。厚い上着、消化に悪い食べ物、深い眠りにも使う。' },
  "coda": { date: '2026年12月23日', url: T + 'coda/', note: 'ラテン語 cauda（しっぽ）が元。動物の尾のほか、ドレスのすそや、文章の結びにも使う。' },
  "con-brio": { date: '2026年12月23日', url: T + 'brio/', note: 'brio はスペイン語を通った言葉で、もとはケルト語の「力」。明るく活発な様子を表す。' },
  "subito": { date: '2026年12月23日', url: T + 'subito1/', note: 'ラテン語 subitus（突然の）が元。日常では「今すぐ」の意味でよく使う。' },
  "langsam": { date: '2026年12月23日', refs: [
    { name: 'DWDS ドイツ語辞典「langsam」', url: 'https://www.dwds.de/wb/langsam', note: 'lang（長い）と同じ仲間の言葉。時間のかかる様子や、鈍い動きに使う。' }
  ] },
  "lebhaft": { date: '2026年12月23日', refs: [
    { name: 'DWDS ドイツ語辞典「lebhaft」', url: 'https://www.dwds.de/wb/lebhaft', note: 'leben（生きる）から来た言葉。人通りの多さ、活発な話し合い、あざやかな色にも使う。' }
  ] },
  "ausdrucksvoll": { date: '2026年12月23日', refs: [
    { name: 'DWDS ドイツ語辞典「ausdrucksvoll」', url: 'https://www.dwds.de/wb/ausdrucksvoll', note: 'Ausdruck（表現）と voll（いっぱいの）を合わせた言葉。心のこもった朗読や演奏に使う。' }
  ] },
  "doux": { date: '2026年12月23日', refs: [
    { name: 'CNRTL フランス語辞典「doux」', url: 'https://www.cnrtl.fr/etymologie/doux', note: 'ラテン語 dulcis（甘い）が元。' }
  ] },
  "vif": { date: '2026年12月23日', refs: [
    { name: 'CNRTL フランス語辞典「vif」', url: 'https://www.cnrtl.fr/definition/vif', note: '「生きている」が古くからの意味。はつらつとした人や、とがった角にも使う。' }
  ] },
  "avec-sourdine": { date: '2026年12月23日', refs: [
    { name: 'CNRTL フランス語辞典「sourdine」', url: 'https://www.cnrtl.fr/etymologie/sourdine', note: 'イタリア語 sordina から来た言葉で、元は sordo（聞こえにくい、音のこもった）。1611年には、トランペットに入れて音をこもらせる道具の意味で載っている。' }
  ] }
};
