/**
 * @file terms-data.js
 * @description 音楽用語「本来の語源・ニュアンス＆作曲家別ニュアンス」辞典データベース
 *
 * 各エントリの構造:
 * @typedef {Object} MusicTerm
 * @property {string} id - 一意の識別子
 * @property {string} term - 楽譜上の表記（例: "Allegro"）
 * @property {string} reading - カタカナ読み
 * @property {'イタリア語'|'ドイツ語'|'フランス語'} lang - 元の言語
 * @property {'テンポ'|'速度変化'|'強弱'|'発想・性格'} category - カテゴリ
 * @property {string} dictionaryMeaning - 一般的な辞書訳
 * @property {string} originalWord - 原語とその日常的な意味・語源
 * @property {string} coreNuance - 本来のニュアンス解説
 * @property {Array<{composer: string, note: string}>} composerDiffs - 時代・作曲家による使い方の違い
 * @property {string} bandTip - 吹奏楽の演奏での表現ヒント
 * @property {string[]} relatedIds - 関連用語の id 配列
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.MusicTermsData = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /** @type {MusicTerm[]} */
  const TERMS = [
    {
      id: 'allegro',
      term: 'Allegro',
      reading: 'アレグロ',
      lang: 'イタリア語',
      category: 'テンポ',
      dictionaryMeaning: '速く',
      originalWord: '伊 allegro ＝「陽気な」「快活な」「ご機嫌な」',
      coreNuance: '本来は「スピード」ではなく「明るく生き生きした気分」を表す言葉です。ただ焦って速く吹くのではなく、足取りが軽く弾むようなエネルギーが本質です。',
      composerDiffs: [
        { composer: 'バロック〜古典派（モーツァルト等）', note: '軽やかで透明感のある快活さ。重すぎないアーティキュレーションが基本。' },
        { composer: 'ベートーヴェン', note: 'Allegro con brio（生き生きと力強く）のように、単なる陽気さを超えたドラマチックな推進力を持つことが多い。' },
        { composer: 'ロマン派〜現代吹奏楽', note: 'BPM 120〜144前後の「速いテンポ」全般を指すことが増え、悲劇的・緊迫した場面でも Allegro agitato のように使われる。' }
      ],
      bandTip: 'メトロノームの数字だけ追うと音が重くなりやすいです。「拍の頭だけでなく、次の拍へ向かう前向きな息」を意識すると Allegro らしさが出ます。',
      relatedIds: ['allegretto', 'vivace', 'presto']
    },
    {
      id: 'allegretto',
      term: 'Allegretto',
      reading: 'アレグレット',
      lang: 'イタリア語',
      category: 'テンポ',
      dictionaryMeaning: 'やや速く',
      originalWord: '伊 allegro ＋ 縮小辞 -etto ＝「少し陽気に」「可愛らしく軽快に」',
      coreNuance: 'イタリア語の -etto は「小さくて愛らしい」ニュアンスを添えます。Allegro より少し落ち着きつつ、軽妙さやチャーミングさがあるテンポです。',
      composerDiffs: [
        { composer: 'ハイドン・モーツァルト', note: '優雅で軽やかな舞曲やメヌエット風の楽章に多い。重く引きずらないのがコツ。' },
        { composer: 'ベートーヴェン（交響曲第7番第2楽章など）', note: '「やや速く」というより、悲劇的で厳粛な行進を「遅くしすぎない」ための指示として使われることもある。' }
      ],
      bandTip: '「Allegro の遅い版」と思うとダレがちです。音の立ち上がりを軽くして、ステップを踏むような軽快さを保つと綺麗にまとまります。',
      relatedIds: ['allegro', 'moderato', 'andante']
    },
    {
      id: 'andante',
      term: 'Andante',
      reading: 'アンダンテ',
      lang: 'イタリア語',
      category: 'テンポ',
      dictionaryMeaning: '歩くような速さで',
      originalWord: '伊 andare（歩く・進む）の現在分詞 ＝「歩いている」「進みながら」',
      coreNuance: '「遅い」という意味ではなく、「立ち止まらず、自然な歩幅で前に進んでいる」状態を指します。止まってしまわない流れが命です。',
      composerDiffs: [
        { composer: '古典派（モーツァルト等）', note: '現代の感覚よりやや軽快な「歩くテンポ」で演奏されることも多く、流れを重視する。' },
        { composer: 'ロマン派（チャイコフスキー等）', note: '歌い込みが深くなり、Andante cantabile のようにゆったり情緒的に扱われる場面が増える。' }
      ],
      bandTip: '吹奏楽の緩徐楽章で Andante が出たら、1拍ずつ重く区切らず「2小節・4小節の大きな歩幅」でフレーズをつなぐと音楽が停滞しません。',
      relatedIds: ['adagio', 'moderato', 'cantabile']
    },
    {
      id: 'adagio',
      term: 'Adagio',
      reading: 'アダージョ',
      lang: 'イタリア語',
      category: 'テンポ',
      dictionaryMeaning: 'ゆるやかに',
      originalWord: '伊 ad agio ＝「くつろいで」「気楽に」「ゆったりと」',
      coreNuance: '「急がず、たっぷりと余裕を持って」という意味が語源です。単なる低速ではなく、深い呼吸と豊かな響きを味わう時間感覚を表します。',
      composerDiffs: [
        { composer: 'バロック〜古典派', note: '装飾音を優雅に歌い込むための余裕あるテンポ。' },
        { composer: 'マーラー・ブルックナー等（後期ロマン派）', note: '非常に遅く、深い祈りや荘厳さを伴う極限の緩徐楽章として書かれることが多い。' }
      ],
      bandTip: 'テンポが遅いほど息の支えが抜けて音程が下がりやすいです。音の終わり（リリース）まで息のスピードを保ち、次の音へ橋をかけるように吹きましょう。',
      relatedIds: ['largo', 'lento', 'andante']
    },
    {
      id: 'largo',
      term: 'Largo',
      reading: 'ラルゴ',
      lang: 'イタリア語',
      category: 'テンポ',
      dictionaryMeaning: '幅広く、ゆるやかに',
      originalWord: '伊 largo ＝「広い」「幅広の」「ゆったりした」',
      coreNuance: '日常イタリア語では道幅や服のサイズの「広い」を指します。音の粒を小さくまとめるのではなく、ホールいっぱいに広がる大きなスケール感が求められます。',
      composerDiffs: [
        { composer: 'ヘンデル（オンブラ・マイ・フ等）', note: '現代ほど極端に遅くなく、威厳と広がりのある自然な歩みで演奏されることも多い。' },
        { composer: 'ドヴォルザーク（新世界より第2楽章）', note: '郷愁と雄大さを持つ、非常にゆったりとした深いテンポ。' }
      ],
      bandTip: '音量が小さい Largo でも、音を細くせず「太く温かい息の柱」で響かせると幅広さが出ます。',
      relatedIds: ['adagio', 'grave', 'allargando']
    },
    {
      id: 'lento',
      term: 'Lento',
      reading: 'レント',
      lang: 'イタリア語',
      category: 'テンポ',
      dictionaryMeaning: '遅く',
      originalWord: '伊 lento ＝「遅い」「のろい」「ゆるやかな」',
      coreNuance: '川がゆっくり流れる様子や、弱い火にも使う日常の言葉です。Adagio や Largo との速さの順番は、本によって違います。数字だけで決めず、曲の雰囲気に合わせます。',
      composerDiffs: [
        { composer: 'ショパン・ドビュッシー等', note: '静寂や内省的な空気感を出すために好んで使われる。' },
        { composer: '吹奏楽の現代曲', note: '曲の冒頭やコーダで、場面を一気に静める指示として頻繁に登場する。' }
      ],
      bandTip: '拍を細分化（8分音符や16分音符を心の中で刻む）しておくと、遅いテンポでも縦のズレや走り・遅れを防げます。',
      relatedIds: ['adagio', 'largo', 'langsam']
    },
    {
      id: 'moderato',
      term: 'Moderato',
      reading: 'モデラート',
      lang: 'イタリア語',
      category: 'テンポ',
      dictionaryMeaning: '中くらいの速さで',
      originalWord: '伊 moderato ＝「節度のある」「控えめな」「穏健な」',
      coreNuance: '「やりすぎない」という意味の言葉です。日本では「中くらいの速さ」と習いますが、イタリア語辞典では「ややゆっくり」と説明されています。Allegro などに付くと、「速くしすぎない」という意味になります。',
      composerDiffs: [
        { composer: '単独表記 vs 複合表記', note: 'Allegro moderato（ほどよく快活に）のように他の語に添えて「やりすぎない」ブレーキ役として使われることも非常に多い。' }
      ],
      bandTip: '「中途半端なテンポ」になりやすいので、曲の性格（行進曲風か、歌謡風か）をスコアから読み取って表現を決めましょう。',
      relatedIds: ['allegretto', 'andante', 'allegro']
    },
    {
      id: 'presto',
      term: 'Presto',
      reading: 'プレスト',
      lang: 'イタリア語',
      category: 'テンポ',
      dictionaryMeaning: '極めて速く',
      originalWord: '伊 presto ＝「早く」「すぐに」「素早く」（日常で A presto! ＝「またすぐね！」）',
      coreNuance: 'キレと瞬発力のあるスピード感を表します。力任せに吹き飛ばすのではなく、軽快さと鋭い反応速度がポイントです。',
      composerDiffs: [
        { composer: '古典派（ハイドン・モーツァルト）', note: 'フィナーレでウィットと軽やかさを見せる「1小節1拍」感覚の快速テンポ。' },
        { composer: 'ベートーヴェン・ロマン派', note: '嵐のような切迫感や劇的なクライマックスを作るための猛スピード。' }
      ],
      bandTip: '速い曲ほど舌（タンギング）や指に力が入って逆に遅れます。小節の頭だけを意識して「大きな1拍」で捉えるとスムーズに回ります。',
      relatedIds: ['allegro', 'vivace', 'accelerando']
    },
    {
      id: 'vivace',
      term: 'Vivace',
      reading: 'ヴィヴァーチェ',
      lang: 'イタリア語',
      category: 'テンポ',
      dictionaryMeaning: '活発に、速く',
      originalWord: '伊 vivace ＝「生き生きした」「生命力にあふれた」（ラテン語 vivere「生きる」由来）',
      coreNuance: 'Allegro よりもさらに「生命の躍動・きらめき・弾ける元気」が強い言葉です。',
      composerDiffs: [
        { composer: 'バロック〜古典派', note: '速度記号というより「生き生きした性格」の発想記号として Allegro vivace のように併用されることも多い。' },
        { composer: '19世紀以降', note: 'Allegro と Presto の間に位置する、勢いのある快速テンポとして定着。' }
      ],
      bandTip: '語尾（音の切り際）が重く垂れないように、少し跳ねるような明るい音色と軽いリリースを意識すると Vivace らしくなります。',
      relatedIds: ['allegro', 'presto', 'animato']
    },
    {
      id: 'grave',
      term: 'Grave',
      reading: 'グラーヴェ',
      lang: 'イタリア語',
      category: 'テンポ',
      dictionaryMeaning: '重々しく、極めて遅く',
      originalWord: '伊 grave ＝「重い」「重大な」「深刻な」（英語 gravity「重力」と同語源）',
      coreNuance: '重力がぐっとかかるような重厚さと厳粛さを表します。単なる遅さではなく「重みと威厳」が不可欠です。',
      composerDiffs: [
        { composer: 'フランス風序曲（バロック）〜ベートーヴェン（悲愴ソナタ等）', note: '付点リズムを伴う劇的で荘厳な序奏として使われる定番のスタイル。' }
      ],
      bandTip: '低音楽器（チューバ・バストロンボーン・バスクラリネット等）がどっしりとした土台を作り、音の芯を深く鳴らすことがカギになります。',
      relatedIds: ['largo', 'maestoso', 'adagio']
    },
    {
      id: 'ritardando',
      term: 'Ritardando (rit.)',
      reading: 'リタルダンド',
      lang: 'イタリア語',
      category: '速度変化',
      dictionaryMeaning: 'だんだん遅く',
      originalWord: '伊 ritardare ＝「遅らせる」「引き延ばす」（tardo「遅い」が語源）',
      coreNuance: 'だんだん遅くする、いちばんよく使う言葉です。rallentando とは元の言葉が違いますが、イタリア語辞典の説明はどちらも「少しずつ遅くする」で、はっきりした差はありません。',
      composerDiffs: [
        { composer: '古典派〜現代全般', note: 'フレーズの終わりや終止（カデンツ）に向かって、計画的に減速する場面で最も広く使われる。' }
      ],
      bandTip: '合奏では「rit. の文字を見た瞬間に急にガクッと遅くする」失敗がよく起きます。終わり地点のテンポを想像して、なめらかな坂道のように減速しましょう。',
      relatedIds: ['rallentando', 'allargando', 'a-tempo']
    },
    {
      id: 'rallentando',
      term: 'Rallentando (rall.)',
      reading: 'ラレンタンド',
      lang: 'イタリア語',
      category: '速度変化',
      dictionaryMeaning: 'だんだんゆるやかに',
      originalWord: '伊 rallentare ＝「ゆるめる」「勢いを弱める」（lento「遅い」が語源）',
      coreNuance: '元の言葉は「ゆるめる」です。イタリア語辞典の説明は ritardando と同じ「少しずつ遅くする」で、はっきりした差はありません。どのくらい遅くするかは、曲の流れと指揮で決めます。',
      composerDiffs: [
        { composer: 'ロマン派・印象派', note: '曲の余韻を残して静かに収束していく場面や、diminuendo とセットで使われることが多い。' }
      ],
      bandTip: '元の「ゆるめる」という意味を思い浮かべて、息は止めずに流したまま遅くします。どこまで遅くするかは、合奏で先に決めておくとそろいます。',
      relatedIds: ['ritardando', 'morendo', 'cedez']
    },
    {
      id: 'allargando',
      term: 'Allargando (allarg.)',
      reading: 'アラルガンド',
      lang: 'イタリア語',
      category: '速度変化',
      dictionaryMeaning: 'だんだん遅く、幅広く',
      originalWord: '伊 allargare ＝「広げる」「拡大する」（largo「広い」が語源）',
      coreNuance: '単に遅くなるだけでなく、**音の幅やスケール感をぐっと広げながら**ゆったりしていく指示です。クレッシェンドや力強い響きといっしょに使われることもありますが、言葉そのものは「テンポを少しずつ遅くする」ことを表します。',
      composerDiffs: [
        { composer: 'ロマン派〜吹奏楽コンクール曲', note: 'クライマックスの頂点へ向かって堂々とテンポを広げ、圧倒的なフィナーレを作る場面の超定番。' }
      ],
      bandTip: '前後の強弱記号を確かめたうえで、1音1音をたっぷりと長く保って吹き切ると壮大な Allargando になります。',
      relatedIds: ['largo', 'maestoso', 'ritardando']
    },
    {
      id: 'accelerando',
      term: 'Accelerando (accel.)',
      reading: 'アッチェレランド',
      lang: 'イタリア語',
      category: '速度変化',
      dictionaryMeaning: 'だんだん速く',
      originalWord: '伊 accelerare ＝「加速する」（英語 accelerate と同語源）',
      coreNuance: '車のアクセルを踏み込むように、期待感や興奮を高めながらスピードを上げていく表現です。',
      composerDiffs: [
        { composer: 'ロッシーニ・ロマン派〜現代曲', note: 'crescendo とセットにして感情のうねりや劇的な盛り上がりを作る定番手法。' }
      ],
      bandTip: '最初から飛ばしすぎると後半で加速する余地がなくなります。指揮者の打点をよく見ながら、段階的にテンションを上げていきましょう。',
      relatedIds: ['presto', 'animato', 'a-tempo']
    },
    {
      id: 'rubato',
      term: 'Rubato',
      reading: 'ルバート',
      lang: 'イタリア語',
      category: '速度変化',
      dictionaryMeaning: 'テンポを自由に揺らして',
      originalWord: '伊 rubare ＝「盗む」（tempo rubato ＝「盗まれた時間」）',
      coreNuance: '「好き勝手にテンポを崩す」のではなく、**ある音で少し時間を借りたら（伸ばしたら）、別の音で返して（詰めて）全体のバランスを保つ**、という考え方がよく知られています。',
      composerDiffs: [
        { composer: 'モーツァルト・ショパン', note: '伴奏（左手）は一定の脈拍を保ちつつ、メロディだけが自由に歌うスタイルを重視したとされる。' },
        { composer: '後期ロマン派〜現代', note: 'フレーズ全体のテンポをしなやかに伸縮させる表現として広く使われる。' }
      ],
      bandTip: 'ソロで Rubato を吹くときは、伴奏パートが迷子にならないようブレス（息継ぎ）や体の動きで「ここで戻すよ」と合図を出すと一体感が出ます。',
      relatedIds: ['espressivo', 'cantabile', 'a-tempo']
    },
    {
      id: 'a-tempo',
      term: 'A tempo',
      reading: 'ア・テンポ',
      lang: 'イタリア語',
      category: '速度変化',
      dictionaryMeaning: '元の速さで',
      originalWord: '伊 a（〜へ）＋ tempo（時間・拍子）＝「元の時間感覚へ戻って」',
      coreNuance: 'rit. や accel. で変化していたテンポを、直前の基準テンポへスッと戻す合図です。',
      composerDiffs: [
        { composer: '全時代共通', note: 'なお、曲の最初のテンポへ戻す場合は Tempo I（テンポ・プリモ）と書き分けられる。' }
      ],
      bandTip: 'A tempo の1拍目だけでなく、その直前のブレスの速さを「元のテンポ」に合わせて吸い込むと、全員のタイミングがピタッと揃います。',
      relatedIds: ['ritardando', 'accelerando', 'rubato']
    },
    {
      id: 'subito',
      term: 'Subito (sub.)',
      reading: 'スビト',
      lang: 'イタリア語',
      category: '強弱',
      dictionaryMeaning: 'すぐに、突然に',
      originalWord: '伊 subito ＝「ただちに」「急に」「一瞬で」',
      coreNuance: 'gradually（だんだん）の真逆。**前触れゼロで、スイッチを切り替えるように一瞬で変化させる**指示です（例：subito p、subito f）。',
      composerDiffs: [
        { composer: 'ベートーヴェン', note: 'クレッシェンドで極限まで盛り上げた直後に subito p を置く「肩透かし・劇的対比」を非常に好んだ。' },
        { composer: '現代吹奏楽', note: '聴衆をハッとさせる場面転換の定番テクニックとして頻出。' }
      ],
      bandTip: 'subito p の直前で無意識に音量を落としてしまうと効果が半減します。直前の音までしっかり吹き切り、次の音の瞬間だけ一気に息の圧力を変えましょう。',
      relatedIds: ['fp', 'sforzando', 'crescendo']
    },
    {
      id: 'sforzando',
      term: 'Sforzando (sfz / sf)',
      reading: 'スフォルツァンド',
      lang: 'イタリア語',
      category: '強弱',
      dictionaryMeaning: 'その音を特に強く',
      originalWord: '伊 sforzare ＝「力を込める」「無理に押し出す」（forza「力」が語源）',
      coreNuance: '書かれた音、または音のまとまりを、とくに強くします。どのくらい強くするかは、まわりの音量に合わせます。',
      composerDiffs: [
        { composer: '古典派（ハイドン・ベートーヴェン）', note: '弱拍（2拍目や4拍目）に置いて、リズムの意外性や緊張感を生み出すことが多い。' },
        { composer: 'ロマン派・吹奏楽', note: '曲の文脈（p の中の sfz か、ff の中の sfz か）によって強さの度合いを変えるのが鉄則。' }
      ],
      bandTip: 'p のフレーズの中に出てくる sfz を ff で吹くと浮いてしまいます。「今の音量より一段階〜二段階鋭く際立たせる」意識が大切です。',
      relatedIds: ['fp', 'subito', 'espressivo']
    },
    {
      id: 'fp',
      term: 'Forte-piano (fp)',
      reading: 'フォルテ・ピアノ',
      lang: 'イタリア語',
      category: '強弱',
      dictionaryMeaning: '強く、すぐ弱く',
      originalWord: '伊 forte（強い）＋ piano（弱い・平らな）',
      coreNuance: '音の立ち上がり（アタック）だけ強く鳴らし、間髪入れずにスッと p まで引くドラマチックな表現です。',
      composerDiffs: [
        { composer: '古典派〜現代吹奏楽', note: '吹奏楽では fp の直後にクレッシェンド（fp < ff）が続く「鐘のような響き＋盛り上がり」の定番パターンが多い。' }
      ],
      bandTip: 'p に落とした瞬間に息の支えまで抜くと音程が下がったり音が途切れたりします。息のスピードを保ったまま音量だけ素早く引きましょう。',
      relatedIds: ['sforzando', 'subito', 'crescendo']
    },
    {
      id: 'morendo',
      term: 'Morendo',
      reading: 'モレンド',
      lang: 'イタリア語',
      category: '強弱',
      dictionaryMeaning: '消え入るように',
      originalWord: '伊 morire（死ぬ）の現在分詞 ＝「死にゆくように」「息絶えるように」',
      coreNuance: 'だんだん弱くして、最後はとても小さな音まで落とします。イタリア語辞典の説明は音の強さだけで、テンポのことは書かれていません。テンポもゆるめるかどうかは、曲の流れと指揮で決めます。',
      composerDiffs: [
        { composer: 'ロマン派（ショパン・マーラー・チャイコフスキー等）', note: '楽章の終結部で、聴き手が「いつ音が消えたか分からない」ほどの極限の静寂を作るために使われる。' }
      ],
      bandTip: '音を途中でブツッと舌で止めず、息の柱を細くしながら空間に溶け込ませるように消すと美しい Morendo になります。',
      relatedIds: ['diminuendo', 'rallentando', 'lento']
    },
    {
      id: 'crescendo',
      term: 'Crescendo (cresc.)',
      reading: 'クレッシェンド',
      lang: 'イタリア語',
      category: '強弱',
      dictionaryMeaning: 'だんだん強く',
      originalWord: '伊 crescere ＝「育つ」「成長する」「増える」（英語 crescent「三日月」と同語源）',
      coreNuance: '「音量を大きくする」だけでなく、**音楽のエネルギーや音色の輝きが芽吹いて育っていく**イメージです。',
      composerDiffs: [
        { composer: 'ロッシーニ', note: '同じフレーズを繰り返しながら楽器を増やして巨大化させる「ロッシーニ・クレッシェンド」で有名。' },
        { composer: 'ブラームス・ワーグナー', note: '内声のうねりと和声の緊張感を伴う、息の長いクレッシェンドが多い。' }
      ],
      bandTip: '多くのバンドで「最初の2拍で大きくなりすぎて最後が頭打ちになる」現象が起きます。**最初の半分は我慢して、後半で一気に広げる**と劇的に聞こえます。',
      relatedIds: ['diminuendo', 'accelerando', 'fp']
    },
    {
      id: 'diminuendo',
      term: 'Diminuendo (dim.)',
      reading: 'ディミヌエンド',
      lang: 'イタリア語',
      category: '強弱',
      dictionaryMeaning: 'だんだん弱く',
      originalWord: '伊 diminuire ＝「減らす」「少なくする」（英語 diminish と同語源）',
      coreNuance: '音のエネルギーを少しずつ手放して静めていく表現です。decrescendo（育つの反対＝しぼむ）とほぼ同義で使われます。',
      composerDiffs: [
        { composer: '全時代共通', note: '管楽器は音量を下げると音程が変わりやすい。上がるか下がるかは楽器や奏者で違うので、自分のクセを知っておきたい。' }
      ],
      bandTip: '小さくしようとして口（アンブシュア）を緩めると音色がぼやけます。口の焦点は保ったまま、息の量だけをコントロールしましょう。',
      relatedIds: ['crescendo', 'morendo', 'dolce']
    },
    {
      id: 'dolce',
      term: 'Dolce',
      reading: 'ドルチェ',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '甘く、柔らかく',
      originalWord: '伊 dolce ＝「甘い」（イタリアンのデザート「ドルチェ」と同じ単語！）',
      coreNuance: '単に「弱く（p）」という意味ではなく、**トゲのない温かさ・優しさ・包み込むような甘い音色**を表します。f や mf に dolce が付くこともあります。',
      composerDiffs: [
        { composer: 'モーツァルト・シューベルト', note: '澄んだ優しさと自然な歌心。' },
        { composer: 'チャイコフスキー・プッチーニ等', note: '少し甘美で情感たっぷりな、心を溶かすような表現。' }
      ],
      bandTip: 'タンギングを鋭い「T」ではなく柔らかい「D」や「L」に近い発音にし、息をたっぷり混ぜた温かい音色を作ると Dolce らしくなります。',
      relatedIds: ['cantabile', 'espressivo', 'diminuendo']
    },
    {
      id: 'cantabile',
      term: 'Cantabile',
      reading: 'カンタービレ',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '歌うように',
      originalWord: '伊 cantare（歌う）＋ -bile（〜できる）＝「歌えるように」「朗々と歌って」',
      coreNuance: 'イタリアはオペラの国。楽器を機械的に鳴らすのではなく、**人間の声（オペラ歌手）が息を吸って言葉を紡ぐように**演奏してほしいという願いが込められています。',
      composerDiffs: [
        { composer: 'ベートーヴェン〜ロマン派', note: '伴奏よりもメロディを少し浮かび上がらせ、フレーズの頂点に向かって自然な抑揚（ニュアンス）をつける。' }
      ],
      bandTip: '楽譜に書かれたメロディを実際に声で歌ってみましょう。無意識に大きくした場所や息を吸った場所をそのまま楽器で再現すると一気に歌えます。',
      relatedIds: ['dolce', 'espressivo', 'andante']
    },
    {
      id: 'espressivo',
      term: 'Espressivo (espr.)',
      reading: 'エスプレッシーヴォ',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '表情豊かに',
      originalWord: '伊 esprimere ＝「言い表す」「外に出す」',
      coreNuance: 'イタリア語では、気持ちがよく伝わる話し方や目つきにも使う言葉です。楽譜では、とくに旋律を、気持ちがはっきり伝わるように演奏します。',
      composerDiffs: [
        { composer: 'ロマン派・後期ロマン派（ブラームス・マーラー等）', note: '単なる美しい演奏を超えて、わずかな間の取り方や音色の濃淡、ビブラート等を駆使した深い表現を求める。' }
      ],
      bandTip: '同じ強弱記号（例：mf）の中でも、音が高くなるときや和声が変わるときにわずかな息の濃さの変化をつけると、聴き手に表情が伝わります。',
      relatedIds: ['cantabile', 'dolce', 'rubato']
    },
    {
      id: 'maestoso',
      term: 'Maestoso',
      reading: 'マエストーソ',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '威厳をもって、堂々と',
      originalWord: '伊 maestà ＝「威厳」「王の風格」（英語 majesty と同語源）',
      coreNuance: '山や大きな建物の、厳かで立派な様子にも使う言葉です。落ち着いて、重みのある演奏をします。この言葉だけが書かれているときは、Andante より少し遅めが目安です。',
      composerDiffs: [
        { composer: 'エルガー（威風堂々）・吹奏楽マーチ／序曲', note: '堂々とした歩みと豊かな金管の響きで、聴き手を圧倒する荘厳な場面の象徴。' }
      ],
      bandTip: '音を割らず、1音1音の頭をはっきり揃えつつ、音価（長さ）を十分に保って堂々と吹き切ると威厳が出ます。',
      relatedIds: ['grave', 'allargando', 'largo']
    },
    {
      id: 'animato',
      term: 'Animato',
      reading: 'アニマート',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '生き生きと、元気に',
      originalWord: '伊 anima ＝「魂」「命」「息」（アニメ animation と同語源！）',
      coreNuance: '「魂を吹き込む」「息を吹き返す」という意味が語源です。音楽にパッと血が通って動き出すような、前向きなエネルギーを表します（少しテンポが前向きになることも多い）。',
      composerDiffs: [
        { composer: 'ロマン派〜現代吹奏楽', note: '静かな場面から一気に場面がひらける転換点で、少しテンポを前に進める合図としても使われる。' }
      ],
      bandTip: '音色を一気に明るくして、休符の間も止まらず次のフレーズへ飛び出すような呼吸をすると Animato の生命感が出ます。',
      relatedIds: ['vivace', 'accelerando', 'allegro']
    },
    {
      id: 'scherzando',
      term: 'Scherzando',
      reading: 'スケルツァンド',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: 'おどけて、軽妙に',
      originalWord: '伊 scherzare ＝「冗談を言う」「ふざける」「いたずらする」',
      coreNuance: '真面目くさって堅く吹くのではなく、ユーモアや遊び心、ちょっとしたいたずらっぽさを持って軽やかに遊ぶ表現です。',
      composerDiffs: [
        { composer: 'ハイドン・ベートーヴェン・プロコフィエフ等', note: '鋭いスタッカートや意外なアクセント、掛け合いの面白さを楽しむ場面で頻出。' }
      ],
      bandTip: 'スタッカートを重く止めず、弾むボールのように軽く処理し、他パートとの掛け合いを楽しみながら吹きましょう。',
      relatedIds: ['allegretto', 'vivace', 'subito']
    },
    {
      id: 'langsam',
      term: 'Langsam',
      reading: 'ラングザーム',
      lang: 'ドイツ語',
      category: 'テンポ',
      dictionaryMeaning: 'ゆっくりと',
      originalWord: '独 langsam ＝「ゆっくりした」「緩慢な」（lang「長い」と関係のある言葉）',
      coreNuance: 'ドイツ語の音楽用語は、イタリア語より直接的で内面的なニュアンスを伝えるために19世紀以降の作曲家が好んで使いました。',
      composerDiffs: [
        { composer: 'ワーグナー・マーラー・シューマン', note: 'マーラーは「引きずらずに（nicht schleppend）」のような細かい演奏指示を、ドイツ語で書き込んだ。' }
      ],
      bandTip: '吹奏楽のアレンジ曲でもマーラーやR.シュトラウス等の作品にはドイツ語指示が残っていることがあります。イタリア語の Adagio / Lento に相当する落ち着いた呼吸で臨みましょう。',
      relatedIds: ['lento', 'adagio', 'largo']
    },
    {
      id: 'cedez',
      term: 'Cédez',
      reading: 'セデ',
      lang: 'フランス語',
      category: '速度変化',
      dictionaryMeaning: '少しゆるめて（rit.）',
      originalWord: '仏 céder ＝「譲る」「（押されて）ゆるむ」',
      coreNuance: '席や順番を譲るときにも使う言葉です。楽譜では、**ほんの少しテンポをゆるめます**。イタリア語の poco ritardando（少しだけ遅く）に近い指示です。',
      composerDiffs: [
        { composer: 'ドビュッシー・ラヴェル・フランス吹奏楽曲', note: 'Un peu cédez（ほんの少しゆるめて）の形で、色彩の変化やフレーズの移ろいを優雅に描くために多用される。' }
      ],
      bandTip: 'やりすぎると野暮ったくなります。「ほんのわずかに時間がたわむ」くらいの繊細な変化と、柔らかい音色を意識するとフランス音楽らしくなります。',
      relatedIds: ['rallentando', 'ritardando', 'morendo']
    }
  ];

  // 拡張データ（terms-extra.js）が読み込まれていれば統合する
  let extraTerms = [];
  if (typeof module === 'object' && module.exports) {
    try {
      extraTerms = require('./terms-extra.js');
    } catch (_) {
      extraTerms = [];
    }
  } else if (typeof self !== 'undefined' && Array.isArray(self.MusicTermsExtra)) {
    extraTerms = self.MusicTermsExtra;
  } else if (typeof window !== 'undefined' && Array.isArray(window.MusicTermsExtra)) {
    extraTerms = window.MusicTermsExtra;
  }

  const ALL_TERMS = TERMS.concat(extraTerms).sort(function (a, b) {
    return a.term.localeCompare(b.term, 'en');
  });

  const CATEGORIES = ['すべて', 'テンポ', '速度変化', '強弱', '発想・性格', '奏法・アーティキュレーション', '修飾語・構成'];
  const LANGUAGES = ['すべて', 'イタリア語', 'ドイツ語', 'フランス語'];
  const QUICK_IDS = ['allegro', 'andante', 'dolce', 'subito', 'morendo', 'sforzando', 'legato', 'staccato', 'fermata', 'cedez'];

  /** 大文字小文字とアクセント記号のちがいをなくす（cedez で Cédez を探せるようにする） */
  function fold(text) {
    return String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }

  /**
   * 検索クエリ・カテゴリ・言語・頭文字で用語を絞り込む
   * @param {string} query 検索文字列（英字・カタカナ・日本語）
   * @param {string} category カテゴリ名（'すべて' で全件）
   * @param {string} lang 言語名（'すべて' で全件）
   * @param {string} [initial='ALL'] アルファベット頭文字（'ALL' で全件）
   * @returns {MusicTerm[]}
   */
  function filterTerms(query, category, lang, initial) {
    const q = fold((query || '').trim());
    const init = (initial || 'ALL').toUpperCase();
    return ALL_TERMS.filter(function (item) {
      if (category && category !== 'すべて' && item.category !== category) {
        return false;
      }
      if (lang && lang !== 'すべて' && item.lang !== lang) {
        return false;
      }
      if (init && init !== 'ALL') {
        const firstChar = item.term.normalize('NFD').replace(/[\u0300-\u036f]/g, '').charAt(0).toUpperCase();
        if (firstChar !== init) {
          return false;
        }
      }
      if (!q) {
        return true;
      }
      const haystack = fold([
        item.term,
        item.reading,
        item.dictionaryMeaning,
        item.originalWord,
        item.coreNuance,
        item.bandTip,
        item.composerDiffs.map(function (c) { return c.composer + ' ' + c.note; }).join(' ')
      ].join(' '));
      return haystack.indexOf(q) !== -1;
    });
  }

  return {
    TERMS: ALL_TERMS,
    CATEGORIES: CATEGORIES,
    LANGUAGES: LANGUAGES,
    QUICK_IDS: QUICK_IDS,
    filterTerms: filterTerms
  };
});
