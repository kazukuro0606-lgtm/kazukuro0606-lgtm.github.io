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
  ] },

  // 2026-12-23 第19版で確認。組み合わせの言葉は、もとになる単語の項目で確かめた
  "tenuto": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「tenere」", url: "https://www.treccani.it/vocabolario/tenere/", note: "動詞 tenere（手に持つ、離さない）の過去分詞。物や子どもを落とさないように抱える、という意味で使う動詞。" }
  ] },
  "diminuendo": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「diminuire」", url: "https://www.treccani.it/vocabolario/diminuire/", note: "動詞 diminuire の形で、ラテン語 minuere（小さくする）につながる。値段や人数が減るときにも使う。" }
  ] },
  "forte": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「forte」", url: "https://www.treccani.it/vocabolario/forte1/", note: "ラテン語 fortis が元。体や気持ちがたくましく、つらさに耐えられる人にも使う。" }
  ] },
  "fp": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「forte」", url: "https://www.treccani.it/vocabolario/forte1/", note: "forte は、たくましい人にも使う言葉。" },
    { name: "Treccani イタリア語辞典「piano」", url: "https://www.treccani.it/vocabolario/piano1/", note: "piano は「平らな」が元で、そっと、小さな声で、の意味でも使う。" }
  ] },
  "mezzo-forte": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「mezzo」", url: "https://www.treccani.it/vocabolario/mezzo1/", note: "mezzo は、ラテン語 medius が元。半ダース、半リットルのように「半分」を表す。" },
    { name: "Treccani イタリア語辞典「forte」", url: "https://www.treccani.it/vocabolario/forte1/", note: "forte は、たくましい人にも使う言葉。" }
  ] },
  "mezzo-piano": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「mezzo」", url: "https://www.treccani.it/vocabolario/mezzo1/", note: "mezzo は、ラテン語 medius が元。半ダース、半リットルのように「半分」を表す。" },
    { name: "Treccani イタリア語辞典「piano」", url: "https://www.treccani.it/vocabolario/piano1/", note: "piano は「平らな」が元で、そっと、小さな声で、の意味でも使う。" }
  ] },
  "prestissimo": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「presto」", url: "https://www.treccani.it/vocabolario/presto1/", note: "presto の最上級。速さの指示の中で、ふつういちばん速いものとしている。" }
  ] },
  "fine": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「fine」", url: "https://www.treccani.it/vocabolario/fine2/", note: "ラテン語 finis（境目、終わり）が元。月の終わりや、本の終わりにも使う。" }
  ] },
  "molto": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「molto」", url: "https://www.treccani.it/vocabolario/molto/", note: "ラテン語 multus が元。人、雪、時間など、数や量が多いときに広く使う。" }
  ] },
  "poco": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「poco」", url: "https://www.treccani.it/vocabolario/poco/", note: "ラテン語 paucus が元。molto の反対で、数や量が少ないときに使う。" }
  ] },
  "sempre": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「sempre」", url: "https://www.treccani.it/vocabolario/sempre/", note: "ラテン語 semper が元。とぎれずに続くことを表す。" }
  ] },
  "senza": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「senza」", url: "https://www.treccani.it/vocabolario/senza/", note: "ラテン語 absentia（いないこと）につながる言葉。仕事や家など、何かがない状態に使う。" }
  ] },
  "senza-tempo": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「ad libitum」", url: "https://www.treccani.it/vocabolario/ad-libitum/", note: "ad libitum はラテン語で「好きなように」。演奏を奏者の自由に任せるほか、省いてもよいパートを示す場合もある。" },
    { name: "Treccani イタリア語辞典「senza」", url: "https://www.treccani.it/vocabolario/senza/", note: "senza は「〜なしで」を表す言葉。" }
  ] },
  "semplice": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「semplice」", url: "https://www.treccani.it/vocabolario/semplice1/", note: "ラテン語 simplex が元で、「1つ」と「折る、編む」を表す部分からできている。1重の糸や、1回結びにも使う。" }
  ] },
  "leggiero": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「leggero」", url: "https://www.treccani.it/vocabolario/leggero/", note: "leggero と leggiero は、同じ言葉の2つの書き方。古いフランス語を通ってきた言葉で、薄い服や、軽い荷物に使う。" }
  ] },
  "nobile": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「nobile」", url: "https://www.treccani.it/vocabolario/nobile/", note: "ラテン語 nobilis（よく知られた）が元。貴族の家柄にも使う。" }
  ] },
  "assai": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「assai」", url: "https://www.treccani.it/vocabolario/assai/", note: "ラテン語 ad satis（十分に）が元。古い詩では「足りるだけ」の意味もあるが、「とても」の意味で使うほうが多い。" }
  ] },
  "attacca": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「attaccare」", url: "https://www.treccani.it/vocabolario/attaccare/", note: "動詞 attaccare（くっつける）につながる言葉。切手をはる、ボタンをつける、ときにも使う。" }
  ] },
  "arco": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「arco」", url: "https://www.treccani.it/vocabolario/arco/", note: "ラテン語 arcus が元。矢を射る弓も、同じ言葉で表す。" }
  ] },
  "con-fuoco": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「fuoco」", url: "https://www.treccani.it/vocabolario/fuoco/", note: "fuoco は、ラテン語 focus（かまど）が元。古い時代から、火や炎も指すようになった。" }
  ] },
  "con-moto": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「mosso」", url: "https://www.treccani.it/vocabolario/mosso/", note: "「andante con moto」を、andante mosso と同じ、動きのある速さとして説明している。" }
  ] },
  "con-sordino": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「sordina」", url: "https://www.treccani.it/vocabolario/sordina/", note: "sordo（聞こえにくい）から来た言葉。昔は sordino とも書いた。管楽器ではベルに差しこむ、音を小さくする道具。" }
  ] },
  "da-capo": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「capo」", url: "https://www.treccani.it/vocabolario/capo/", note: "capo は、ラテン語 caput（頭）が元。" }
  ] },
  "dal-segno": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「segno」", url: "https://www.treccani.it/vocabolario/segno/", note: "segno は、ラテン語 signum（しるし）が元。雨の前ぶれや、病気のきざしにも使う。" }
  ] },
  "a-tempo": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「tempo」", url: "https://www.treccani.it/vocabolario/tempo/", note: "tempo は、ラテン語 tempus（時）が元。日常では「時間」のほか「天気」にも使う。" },
    { name: "Treccani イタリア語辞典「accelerando」", url: "https://www.treccani.it/vocabolario/accelerando/", note: "accelerando の説明の中で、速さを戻す合図として a tempo をあげている。" }
  ] },
  "tempo-primo": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「primo」", url: "https://www.treccani.it/vocabolario/primo/", note: "primo は「1番目の」。" },
    { name: "Treccani イタリア語辞典「accelerando」", url: "https://www.treccani.it/vocabolario/accelerando/", note: "accelerando の説明の中で、速さを戻す合図として tempo primo をあげている。" }
  ] },
  "tempo-di-marcia": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「marcia」", url: "https://www.treccani.it/vocabolario/marcia2/", note: "marcia は、動詞 marciare（行進する）から来た言葉。走るのとは違い、そろった足どりで進むこと。" }
  ] },
  "ma-non-troppo": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「troppo」", url: "https://www.treccani.it/vocabolario/troppo/", note: "troppo は、フランス語 trop を取り入れた言葉。ちょうどよい程度をこえた様子に使う。" }
  ] },
  "tacet": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「tacet」", url: "https://www.treccani.it/vocabolario/tacet/", note: "ラテン語で「黙っている」。書かれた小節数だけ休む指示。「tacet al fine」なら、そこから曲の終わりまで休む。" }
  ] },
  "tranquillo": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「tranquillo」", url: "https://www.treccani.it/vocabolario/tranquillo_(Sinonimi-e-Contrari)/", note: "ラテン語 tranquillus が元。波のない海、静かな宿、心配ごとのない気持ちに使う。" }
  ] },
  "ruhig": { date: "2026年12月23日", refs: [
    { name: "DWDS ドイツ語辞典「ruhig」", url: "https://www.dwds.de/wb/ruhig", note: "Ruhe（静けさ）から来た言葉。動かない海、物音のない場所、あわてない様子に使う。" }
  ] },
  "schnell": { date: "2026年12月23日", refs: [
    { name: "DWDS ドイツ語辞典「schnell」", url: "https://www.dwds.de/wb/schnell", note: "短い時間で進むことや、終わることに使う。" }
  ] },
  "mit-daempfer": { date: "2026年12月23日", refs: [
    { name: "DWDS ドイツ語辞典「Dämpfer」", url: "https://www.dwds.de/wb/D%C3%A4mpfer", note: "動詞 dämpfen（弱める）から来た言葉。弦楽器では駒にのせ、金管楽器ではベルに差しこむ。音量だけでなく、音色を変える道具としても説明している。" }
  ] },
  "lent": { date: "2026年12月23日", refs: [
    { name: "CNRTL フランス語辞典「lent」", url: "https://www.cnrtl.fr/etymologie/lent", note: "ラテン語 lentus が元。ラテン語では、しなやかな、のんびりした、の意味もあった。" },
    { name: "CNRTL フランス語辞典「modéré」", url: "https://www.cnrtl.fr/definition/mod%C3%A9r%C3%A9", note: "行きすぎない人や、ほどほどの風、値段にも使う。音楽では moderato と同じ意味で、vif の反対としている。" },
    { name: "CNRTL フランス語辞典「modérer」", url: "https://www.cnrtl.fr/etymologie/mod%C3%A9rer", note: "modéré のもとの動詞。ラテン語 moderari（程よくおさえる）から来た言葉で、modus（ものさし、程度）につながる。" }
  ] },
  "glissando": { date: "2026年12月23日", refs: [
    { name: "Treccani イタリア語辞典「glissando」", url: "https://www.treccani.it/vocabolario/glissando/", note: "strisciando（すべらせて）と同じ意味の指示としている。" },
    { name: "CNRTL フランス語辞典「glisser」", url: "https://www.cnrtl.fr/etymologie/glisser", note: "なめらかな面の上を、止まらずに動くこと。氷の上をすべるときにも使う。" }
  ] },
  "adagietto": { date: "2026年12月23日", refs: [
    { name: "Merriam-Webster 英語辞典「adagietto」", url: "https://www.merriam-webster.com/dictionary/adagietto", note: "イタリア語 adagio に「小さい」を表す語尾がついた形。速さの指示ではアダージョほど遅くなく、曲の名前としては短いアダージョを指す。" },
    { name: "Treccani イタリア語辞典「adagio」", url: "https://www.treccani.it/vocabolario/adagio/", note: "もとになる adagio は、アンダンテとラルゴの間の、とてもおだやかな速さ。" }
  ] },
  "fortissimo": { date: "2026年12月23日", refs: [
    { name: "Merriam-Webster 英語辞典「fortissimo」", url: "https://www.merriam-webster.com/dictionary/fortissimo", note: "イタリア語 forte の最上級。とても大きな音の指示。" },
    { name: "Treccani イタリア語辞典「forte」", url: "https://www.treccani.it/vocabolario/forte1/", note: "f よりも強さがほしいときの指示で、ff や fff と略すとしている。" }
  ] },
  "larghissimo": { date: "2026年12月23日", refs: [
    { name: "Merriam-Webster 英語辞典「larghissimo」", url: "https://www.merriam-webster.com/dictionary/larghissimo", note: "ラテン語 largus の最上級 largissimus（たっぷりある）につながる言葉。できるかぎり遅くする指示で、メトロノームの数字は書かれていない。" },
    { name: "Treccani イタリア語辞典「largo」", url: "https://www.treccani.it/vocabolario/largo/", note: "もとになる largo は、日常では幅や服のゆとりに使う。" }
  ] },
  "staccatissimo": { date: "2026年12月23日", refs: [
    { name: "Merriam-Webster 英語辞典「staccatissimo」", url: "https://www.merriam-webster.com/dictionary/staccatissimo", note: "イタリア語 staccato に、程度の高さを表す語尾 -issimo がついた形。ふつうのスタッカートより鋭く切り離す。" },
    { name: "Treccani イタリア語辞典「staccato」", url: "https://www.treccani.it/vocabolario/staccato/", note: "もとになる staccato は、音と音の間に休符があるように離すこと。点のほかに、縦線の記号も紹介している。" }
  ] }
};
