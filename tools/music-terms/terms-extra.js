/**
 * @file terms-extra.js
 * @description 音楽用語大辞典の拡張データ（70語：既存30語と合わせて全100語）
 *   - テンポ・速度変化・強弱・発想性格・奏法アーティキュレーション・修飾語/構成・独仏語を網羅
 *   - 各語に原語・語源・作曲家別の違い・吹奏楽演奏ヒント・参考演奏曲データを収録
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.MusicTermsExtra = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const EXTRA_TERMS = [
    // === テンポ（追加7語） ===
    {
      id: 'larghissimo',
      term: 'Larghissimo',
      reading: 'ラルギッシモ',
      lang: 'イタリア語',
      category: 'テンポ',
      dictionaryMeaning: '極めて幅広く、最も遅く',
      originalWord: '伊 largo ＋ 最上級 -issimo ＝「この上なく広い」',
      coreNuance: 'Largo の最上級。時間が止まったかのような圧倒的な広がりと静謐さ・荘厳さを表します。',
      composerDiffs: [
        { composer: 'ロマン派後期・現代音楽', note: 'BPM 20〜40台の極限の遅さで、空間そのものを響かせる演出として使われる。' }
      ],
      bandTip: '息が途切れないよう循環呼吸やカンニングブレス（パート内でずらして吸う）を事前に相談しておくと安心です。',
      relatedIds: ['largo', 'grave', 'adagio'],
      pieces: [{ title: 'ピアノ協奏曲第2番・緩徐表現／現代吹奏楽の極限緩徐部', composer: '各作曲家', point: '極限の遅さの中で和音の響きを空間に満たす表現です。', youtubeId: '', searchQuery: 'Larghissimo classical music' }]
    },
    {
      id: 'larghetto',
      term: 'Larghetto',
      reading: 'ラルゲット',
      lang: 'イタリア語',
      category: 'テンポ',
      dictionaryMeaning: 'やや幅広く、Largo より少し速く',
      originalWord: '伊 largo ＋ 縮小辞 -etto ＝「少し広めに」',
      coreNuance: 'Largo の幅広さを保ちつつ、少しだけ軽やかで流れるような歩みを持ったテンポです。',
      composerDiffs: [
        { composer: 'バロック・古典派（ヘンデル、モーツァルト、ベートーヴェン）', note: '交響曲第2番第2楽章（ベートーヴェン）のように、気品と歌心に満ちた緩徐楽章に多い。' }
      ],
      bandTip: '重たくなりすぎないよう、音と音の間に優しい空気の流れを意識しましょう。',
      relatedIds: ['largo', 'adagio', 'andante'],
      pieces: [{ title: '交響曲第2番 ニ長調 第2楽章（Larghetto）', composer: 'L. v. ベートーヴェン', point: 'Largo ほどの重さはなく、気品ある歌心が流れるお手本です。', youtubeId: '', searchQuery: 'Beethoven Symphony No 2 2nd movement Larghetto' }]
    },
    {
      id: 'adagietto',
      term: 'Adagietto',
      reading: 'アダージェット',
      lang: 'イタリア語',
      category: 'テンポ',
      dictionaryMeaning: 'ややゆるやかに（Adagio より少し軽め）',
      originalWord: '伊 adagio ＋ 縮小辞 -etto ＝「小さなアダージョ・ややくつろいで」',
      coreNuance: 'Adagio ほど重厚すぎず、親密で繊細な美しさを持つ緩徐テンポです。',
      composerDiffs: [
        { composer: 'マーラー（交響曲第5番第4楽章）', note: '「アダージェット」の名を世界に広めた名曲。弦とハープだけの親密な愛の歌として書かれた。' }
      ],
      bandTip: '大音量で押し出すのではなく、室内楽のように繊細に息を寄せ合うと美しさが際立ちます。',
      relatedIds: ['adagio', 'langsam', 'dolce'],
      pieces: [{ title: '交響曲第5番 第4楽章「アダージェット」', composer: 'G. マーラー', point: '親密さと深い呼吸が共存する Adagietto の代名詞です。', youtubeId: '', searchQuery: 'Mahler Symphony No 5 Adagietto' }]
    },
    {
      id: 'andantino',
      term: 'Andantino',
      reading: 'アンダンティーノ',
      lang: 'イタリア語',
      category: 'テンポ',
      dictionaryMeaning: 'Andante よりやや速く（時代によりやや遅く）',
      originalWord: '伊 andante ＋ 縮小辞 -ino ＝「小さなアンダンテ」',
      coreNuance: '語源的には「歩く度合いが小さい（＝遅い）」とも「軽やかな歩み（＝速い）」とも取れるため、時代によって解釈が揺れた珍しい用語です。',
      composerDiffs: [
        { composer: '18世紀（古典派）', note: 'Andante より少し遅めと解釈されるケースもあった。' },
        { composer: '19世紀以降（ロマン派〜現代）', note: 'ほぼ一貫して「Andante よりやや速く・軽やかに」の意味で使われる。' }
      ],
      bandTip: '曲の時代や雰囲気を見て、軽やかな歩幅を保つのが現代吹奏楽での基本です。',
      relatedIds: ['andante', 'moderato', 'allegretto'],
      pieces: [{ title: 'アルルの女 第1組曲より「アダージェット / アンダンティーノ」系緩徐楽章', composer: 'G. ビゼー', point: '軽やかで愛らしい歩みの感覚が掴めます。', youtubeId: '', searchQuery: 'Bizet L Arlesienne Suite' }]
    },
    {
      id: 'prestissimo',
      term: 'Prestissimo',
      reading: 'プレスティッシモ',
      lang: 'イタリア語',
      category: 'テンポ',
      dictionaryMeaning: 'できる限り速く',
      originalWord: '伊 presto ＋ 最上級 -issimo ＝「この上なく素早く」',
      coreNuance: 'Presto の最上級。スリルと疾走感の極限を表すテンポ指示です。',
      composerDiffs: [
        { composer: 'ベートーヴェン（月光ソナタ第3楽章等）', note: '激情が爆発するような圧倒的スピード感。' }
      ],
      bandTip: '音を1つずつ追うと転びます。フレーズの着地点（強拍）だけを狙って軽く駆け抜けましょう。',
      relatedIds: ['presto', 'vivace', 'accelerando'],
      pieces: [{ title: 'ピアノ・ソナタ第14番「月光」第3楽章（Presto agitato）', composer: 'L. v. ベートーヴェン', point: '極限のスピードと切迫感のお手本です。', youtubeId: '', searchQuery: 'Beethoven Moonlight Sonata 3rd movement' }]
    },
    {
      id: 'tempo-di-marcia',
      term: 'Tempo di marcia',
      reading: 'テンポ・ディ・マルチャ',
      lang: 'イタリア語',
      category: 'テンポ',
      dictionaryMeaning: '行進曲の速さで',
      originalWord: '伊 tempo（拍子・速度）＋ di marcia（行進の）',
      coreNuance: '兵隊やパレードが行進する自然な歩調（おおむね BPM 108〜120前後）と、きびきびしたリズム感を求めます。',
      composerDiffs: [
        { composer: 'スーザ・エルガー・吹奏楽マーチ', note: 'イギリス式はやや堂々と（BPM 108〜116）、アメリカ式（スーザ等）は軽快（BPM 120前後）な傾向がある。' }
      ],
      bandTip: '2拍目・4拍目（裏打ち）が重くならないように軽く刻むと、足取りの軽い行進曲になります。',
      relatedIds: ['maestoso', 'moderato', 'allegro'],
      pieces: [{ title: '行進曲《星条旗よ永遠なれ》', composer: 'J. P. スーザ', point: '吹奏楽マーチの王道テンポと躍動感のお手本です。', youtubeId: '', searchQuery: 'Sousa Stars and Stripes Forever wind band' }]
    },
    {
      id: 'tempo-primo',
      term: 'Tempo I (Tempo primo)',
      reading: 'テンポ・プリモ',
      lang: 'イタリア語',
      category: 'テンポ',
      dictionaryMeaning: '曲の最初の速さで',
      originalWord: '伊 tempo（速度）＋ primo（第1の・最初の）',
      coreNuance: 'A tempo が「直前のテンポ」へ戻るのに対し、Tempo I は「楽章・曲の一番最初の基準テンポ」へ大きく戻る指示です。',
      composerDiffs: [
        { composer: '全時代共通', note: '中間部でテンポが大きく変わったあと、再現部で冒頭のテーマが帰ってくる瞬間に頻出。' }
      ],
      bandTip: '曲冒頭のテンポを頭の中で一瞬思い出してから入ると、再現部がダレずにピシッと決まります。',
      relatedIds: ['a-tempo', 'ritardando', 'accelerando'],
      pieces: [{ title: '吹奏楽のための第1組曲（テーマ再現部）', composer: 'G. ホルスト', point: '冒頭の基準テンポへ戻ることで曲全体の統一感が生まれます。', youtubeId: '', searchQuery: 'Holst First Suite in E-flat' }]
    },

    // === 速度変化（追加8語） ===
    {
      id: 'stringendo',
      term: 'Stringendo (string.)',
      reading: 'ストリンジェンド',
      lang: 'イタリア語',
      category: '速度変化',
      dictionaryMeaning: 'だんだんせき込んで速く',
      originalWord: '伊 stringere ＝「きつく締める」「押し詰める」',
      coreNuance: 'accelerando よりも**緊張感や切迫感が増して、息が詰まるように前へせき込む**ニュアンスが強い加速です。',
      composerDiffs: [
        { composer: 'ヴェルディ・プッチーニ・ロマン派〜吹奏楽', note: 'クライマックス直前で感情が抑えきれなくなる場面でよく使われる。' }
      ],
      bandTip: '単なるスピードアップではなく、音の張りやクレッシェンドも一緒に高めると迫力が出ます。',
      relatedIds: ['accelerando', 'agitato', 'con-fuoco'],
      pieces: [{ title: '歌劇《運命の力》序曲（緊迫した展開部）', composer: 'G. ヴェルディ', point: '息を呑むような切迫感ある加速（stringendo）が印象的です。', youtubeId: '', searchQuery: 'Verdi La forza del destino overture' }]
    },
    {
      id: 'piu-mosso',
      term: 'Più mosso',
      reading: 'ピウ・モッソ',
      lang: 'イタリア語',
      category: '速度変化',
      dictionaryMeaning: '今までより速く（動きを増して）',
      originalWord: '伊 più（もっと）＋ mosso（動かされた・動きのある）',
      coreNuance: 'accelerando のように徐々にではなく、**その場所から一段階ギアを上げて動きを増す**指示です。',
      composerDiffs: [
        { composer: 'ロマン派〜現代吹奏楽', note: '同じ主題が2回目に出てくるときにテンションを一段上げる定番手法。' }
      ],
      bandTip: 'ギアを上げすぎて次の展開が破綻しないよう、「一段だけ前向きにする」バランスが大切です。',
      relatedIds: ['meno-mosso', 'animato', 'con-moto'],
      pieces: [{ title: '組曲《展覧会の絵》またはロマン派交響曲の展開部', composer: '各作曲家', point: '場面転換で一段階推進力を増す定番指示です。', youtubeId: '', searchQuery: 'Piu mosso classical music' }]
    },
    {
      id: 'meno-mosso',
      term: 'Meno mosso',
      reading: 'メノ・モッソ',
      lang: 'イタリア語',
      category: '速度変化',
      dictionaryMeaning: '今までより遅く（動きを抑えて）',
      originalWord: '伊 meno（より少なく）＋ mosso（動きのある）',
      coreNuance: 'Più mosso の反対。その地点からスッと動きを落ち着かせ、ゆとりあるテンポへ切り替えます。',
      composerDiffs: [
        { composer: 'ロマン派・吹奏楽コンクール曲', note: '激しい部分のあとに抒情的な歌が現れる場面で非常に多く使われる。' }
      ],
      bandTip: '急にブレーキを踏んで重くなるのではなく、息を深く吸って豊かな空間を作るイメージで切り替えましょう。',
      relatedIds: ['piu-mosso', 'tranquillo', 'a-tempo'],
      pieces: [{ title: 'アルメニアン・ダンス パート1（抒情的な中間部）', composer: 'A. リード', point: '活発な踊りから落ち着いた歌へ切り替わる対比が鮮やかです。', youtubeId: '', searchQuery: 'Alfred Reed Armenian Dances Part 1' }]
    },
    {
      id: 'ritenuto',
      term: 'Ritenuto (riten.)',
      reading: 'リテヌート',
      lang: 'イタリア語',
      category: '速度変化',
      dictionaryMeaning: 'ただちに遅く（引き止めて）',
      originalWord: '伊 ritenere ＝「引き止める」「抑える」',
      coreNuance: 'ritardando（だんだん遅く）と混同されやすいですが、本来は**「その瞬間からすぐにテンポをグッと引き止める」**指示です。',
      composerDiffs: [
        { composer: 'ベートーヴェン・ブラームス・現代曲', note: '数拍だけグッと踏みとどまって強調し、すぐ a tempo に戻る劇的な使い方がある。' }
      ],
      bandTip: '楽譜に `rit.` ではなく `riten.` と書いてあったら、「だんだん」ではなく「すぐ引き止める」意図がないか指揮者と確認しましょう。',
      relatedIds: ['ritardando', 'a-tempo', 'cedez'],
      pieces: [{ title: 'ブラームス交響曲・室内楽曲の強調箇所', composer: 'J. ブラームス', point: '一瞬踏みとどまることでフレーズの重みが増します。', youtubeId: '', searchQuery: 'Brahms Symphony No 1' }]
    },
    {
      id: 'calando',
      term: 'Calando',
      reading: 'カランド',
      lang: 'イタリア語',
      category: '速度変化',
      dictionaryMeaning: 'だんだん遅く、しかも弱く',
      originalWord: '伊 calare ＝「沈む」「下がる」「日が暮れる」',
      coreNuance: '太陽が地平線へ沈んでいくように、**音量（dim.）とテンポ（rall.）が同時に静まっていく**指示です。',
      composerDiffs: [
        { composer: '古典派〜ロマン派', note: 'Morendo（死にゆく）より穏やかで、自然に場面が落ち着いていく終結感。' }
      ],
      bandTip: 'テンポだけ落ちたり音量だけ落ちたりしないよう、息のエネルギー全体を夕暮れのように穏やかに収めましょう。',
      relatedIds: ['morendo', 'smorzando', 'rallentando'],
      pieces: [{ title: 'ハイドン・ベートーヴェンのソナタ終結部', composer: 'L. v. ベートーヴェン', point: '音量と速度が同時に落ち着いていく自然な幕引きです。', youtubeId: '', searchQuery: 'Beethoven Piano Sonata calando' }]
    },
    {
      id: 'smorzando',
      term: 'Smorzando (smorz.)',
      reading: 'ズモルツァンド',
      lang: 'イタリア語',
      category: '速度変化',
      dictionaryMeaning: 'だんだん消えるように（火を消すように）',
      originalWord: '伊 smorzare ＝「（火や明かりを）消す」「和らげる」',
      coreNuance: 'ロウソクの火がふっと弱まって消えるように、音量もテンポも音色の輝きも静かに消していく表現です。',
      composerDiffs: [
        { composer: 'ショパン・リスト・後期ロマン派', note: '余韻を大切にしながら明かりを落とすような繊細なエンディングで使われる。' }
      ],
      bandTip: '音の明るさ（倍音）を少しずつ丸くして、温かい静寂へ着地させましょう。',
      relatedIds: ['morendo', 'calando', 'perdendosi'],
      pieces: [{ title: 'ショパンのノクターン・バラード終結部', composer: 'F. ショパン', point: 'ロウソクの火が消えるような繊細な減衰が聴けます。', youtubeId: '', searchQuery: 'Chopin Nocturne smorzando' }]
    },
    {
      id: 'fermata',
      term: 'Fermata',
      reading: 'フェルマータ',
      lang: 'イタリア語',
      category: '速度変化',
      dictionaryMeaning: 'その音をほどよく伸ばす',
      originalWord: '伊 fermare ＝「止める」「留める」（イタリアのバス停も fermata！）',
      coreNuance: 'バス停でいったん停車するように、拍の進行を一時停止して音や休符をたっぷり味わう記号です。',
      composerDiffs: [
        { composer: 'バッハ（コラール）', note: 'フレーズの区切り目を示す目印として書かれており、必ずしも長く伸ばさない場合がある。' },
        { composer: '古典派〜現代吹奏楽', note: '指揮者の合図でたっぷりと響きを保つ、緊張や感動の頂点として使われる。' }
      ],
      bandTip: '伸ばしている最中に音が下がったり死んだりしないよう、**「伸ばしている間も音楽が前に流れている」**つもりで息を送り続け、指揮者の切り（カットオフ）を見ましょう。',
      relatedIds: ['a-tempo', 'allargando', 'tenuto'],
      pieces: [{ title: '交響曲第5番「運命」第1楽章 冒頭', composer: 'L. v. ベートーヴェン', point: '有名な「ジャジャジャジャーン」の最後の音につく劇的なフェルマータです。', youtubeId: '', searchQuery: 'Beethoven Symphony No 5 opening fermata' }]
    },
    {
      id: 'senza-tempo',
      term: 'Senza tempo / Ad libitum',
      reading: 'センツァ・テンポ / アド・リビトゥム',
      lang: 'イタリア語',
      category: '速度変化',
      dictionaryMeaning: '拍子・テンポにとらわれず自由に',
      originalWord: '伊 senza（〜なしに）＋ tempo（時間）／羅 ad libitum（意のままに）',
      coreNuance: 'メトロノームの枠を外して、奏者の呼吸や語り口に完全に委ねる指示です（カデンツァや独奏ソロで頻出）。',
      composerDiffs: [
        { composer: '協奏曲・現代吹奏楽', note: 'ソリストの個性や即興的な語り口を最大限に引き出す場面で使われる。' }
      ],
      bandTip: '自由＝デタラメではありません。言葉で語りかけるように「どこを聴かせたいか」を自分の中で決めて吹くと説得力が出ます。',
      relatedIds: ['rubato', 'espressivo', 'a-tempo'],
      pieces: [{ title: 'ラプソディ・イン・ブルー 冒頭クラリネットソロ', composer: 'G. ガーシュウィン', point: '語りかけるような自由な間合いの代表例です。', youtubeId: '', searchQuery: 'Gershwin Rhapsody in Blue clarinet solo' }]
    },

    // === 強弱（追加8語） ===
    {
      id: 'pianissimo',
      term: 'Pianissimo (pp)',
      reading: 'ピアニッシモ',
      lang: 'イタリア語',
      category: '強弱',
      dictionaryMeaning: '極めて弱く',
      originalWord: '伊 piano（平らな・静かな）＋ 最上級 -issimo',
      coreNuance: 'ただ消え入りそうな弱い音ではなく、**遠くの客席までピンと張りつめて届く、透明で芯のある静けさ**です。',
      composerDiffs: [
        { composer: 'チャイコフスキー・マーラー', note: 'pppp や ppppp など極限の弱音を指定し、聴き手が息を呑む緊張感を作り出した。' }
      ],
      bandTip: '息をケチると音がかすれて音程も崩れます。「細いけれど速い息」を使うと美しい pp が鳴ります。',
      relatedIds: ['piano', 'morendo', 'sotto-voce'],
      pieces: [{ title: '交響曲第6番「悲愴」第1楽章 ファゴットソロ（pppppp）', composer: 'P. I. チャイコフスキー', point: '極限の弱音が生む緊張感の代表例です。', youtubeId: '', searchQuery: 'Tchaikovsky Symphony No 6 bassoon solo pppppp' }]
    },
    {
      id: 'piano',
      term: 'Piano (p)',
      reading: 'ピアノ',
      lang: 'イタリア語',
      category: '強弱',
      dictionaryMeaning: '弱く',
      originalWord: '伊 piano ＝「平らな」「穏やかな」「静かに」（日常で「ゆっくり気をつけて！」も Piano!）',
      coreNuance: '波風が立っていない穏やかな水面のような、落ち着いた音量と柔らかい音色を表します。',
      composerDiffs: [
        { composer: '全時代共通', note: 'ピアノ（楽器）の本来の名前 pianoforte は「弱くも強くも弾ける楽器」という意味。' }
      ],
      bandTip: '伴奏の p とメロディの p は役割が違います。メロディの p は「小さいけれどよく通る音色」で歌いましょう。',
      relatedIds: ['pianissimo', 'mezzo-piano', 'dolce'],
      pieces: [{ title: 'モーツァルトの管楽セレナード各種', composer: 'W. A. モーツァルト', point: '透明で穏やかな弱音の美しさが学べます。', youtubeId: '', searchQuery: 'Mozart Gran Partita Serenade' }]
    },
    {
      id: 'mezzo-piano',
      term: 'Mezzo piano (mp)',
      reading: 'メゾ・ピアノ',
      lang: 'イタリア語',
      category: '強弱',
      dictionaryMeaning: 'やや弱く',
      originalWord: '伊 mezzo ＝「半分」「中間」（英語 middle に近い）＋ piano',
      coreNuance: 'p よりは少し余裕があり、日常会話の落ち着いた声量くらいの心地よい弱音です。',
      composerDiffs: [
        { composer: '19世紀以降〜現代吹奏楽', note: 'バロック・古典派ではあまり使われず、繊細なグラデーションを求めたロマン派以降に普及した。' }
      ],
      bandTip: 'mf との差が曖昧になりやすいので、バンド全体で「mp は息の圧力を少し抜いた柔らかい音」と共有すると立体感が出ます。',
      relatedIds: ['piano', 'mezzo-forte', 'dolce'],
      pieces: [{ title: '吹奏楽のコラール・ポップスバラード冒頭', composer: '各作曲家', point: '会話するような自然な弱音の基準になります。', youtubeId: '', searchQuery: 'wind band chorale warm up' }]
    },
    {
      id: 'mezzo-forte',
      term: 'Mezzo forte (mf)',
      reading: 'メゾ・フォルテ',
      lang: 'イタリア語',
      category: '強弱',
      dictionaryMeaning: 'やや強く',
      originalWord: '伊 mezzo（半分・中間）＋ forte（強い）',
      coreNuance: '楽器が一番無理なく自然に響く、豊かな標準音量。ここから f へも p へも動きやすい基準点です。',
      composerDiffs: [
        { composer: 'ロマン派〜現代吹奏楽', note: '吹奏楽譜で最も登場回数が多く、フレーズの基準値として機能する。' }
      ],
      bandTip: 'ずっと mf の一本調子にならないよう、フレーズの中で自然な山と谷を作ると音楽が生き生きします。',
      relatedIds: ['mezzo-piano', 'forte', 'espressivo'],
      pieces: [{ title: '吹奏楽のための第2組曲 ヘ長調', composer: 'G. ホルスト', point: '自然な響きの mf から f への立体的な対比が聴けます。', youtubeId: '', searchQuery: 'Holst Second Suite in F wind band' }]
    },
    {
      id: 'forte',
      term: 'Forte (f)',
      reading: 'フォルテ',
      lang: 'イタリア語',
      category: '強弱',
      dictionaryMeaning: '強く',
      originalWord: '伊 forte ＝「強い」「丈夫な」「たくましい」（英語 fort「砦」と同語源）',
      coreNuance: 'ただうるさい音ではなく、**芯が太く堂々と響き渡る、充実した豊かな音**を意味します。',
      composerDiffs: [
        { composer: 'モーツァルト vs マーラー', note: 'モーツァルトの f は上品で明るい輝き、マーラーやワーグナーの f はホールを揺るがす重厚な響きと、時代でスケールが大きく異なる。' }
      ],
      bandTip: '音が割れたりキンキンしたらそれは「うるさい」だけで f ではありません。口の中を広く保ち、太い息で豊かな響きを作りましょう。',
      relatedIds: ['fortissimo', 'maestoso', 'mezzo-forte'],
      pieces: [{ title: '祝典序曲 Op.96', composer: 'D. ショスタコーヴィチ', point: '金管の輝かしく芯のある f の響きのお手本です。', youtubeId: '', searchQuery: 'Shostakovich Festive Overture wind band' }]
    },
    {
      id: 'fortissimo',
      term: 'Fortissimo (ff)',
      reading: 'フォルティッシモ',
      lang: 'イタリア語',
      category: '強弱',
      dictionaryMeaning: '極めて強く',
      originalWord: '伊 forte ＋ 最上級 -issimo ＝「この上なく強く」',
      coreNuance: '曲のクライマックスで全エネルギーを解放する、圧倒的な響きです。',
      composerDiffs: [
        { composer: 'ロマン派・吹奏楽コンクール曲', note: '単なる最大音量ではなく、低音の支えと純正律のハーモニーが噛み合って初めて「鳥肌の立つ ff」になる。' }
      ],
      bandTip: 'ff のときほどチューニング（特に第3音）が上ずりやすいです。和音がピタッとハモると、力まなくても1.5倍くらい大きく聞こえます！',
      relatedIds: ['forte', 'maestoso', 'allargando'],
      pieces: [{ title: '組曲《展覧会の絵》より「キエフの大門」', composer: 'M. ムソルグスキー', point: '力みではなくハーモニーの厚みで鳴り響く壮大な ff です。', youtubeId: '', searchQuery: 'Mussorgsky Great Gate of Kiev' }]
    },
    {
      id: 'rinforzando',
      term: 'Rinforzando (rfz / rf)',
      reading: 'リンフォルツァンド',
      lang: 'イタリア語',
      category: '強弱',
      dictionaryMeaning: '急に強めて（数音をまとめて強調）',
      originalWord: '伊 rinforzare ＝「補強する」「力を増強する」（英語 reinforce と同語源）',
      coreNuance: 'sfz が「1音だけ」への鋭いアクセントなのに対し、rfz は**「数音〜短いフレーズ全体をグッと補強して押し出す」**ニュアンスを持ちます。',
      composerDiffs: [
        { composer: 'ハイドン・ベートーヴェン・ロマン派', note: '短い急激なクレッシェンドのように、フレーズに熱いエネルギーを注ぎ込む場面で使われる。' }
      ],
      bandTip: '1音目を叩いてすぐ抜くのではなく、続く数音にも太い息を足して押し上げましょう。',
      relatedIds: ['sforzando', 'crescendo', 'fp'],
      pieces: [{ title: 'ベートーヴェンの弦楽四重奏曲・交響曲各曲', composer: 'L. v. ベートーヴェン', point: '数音にわたる熱い補強感がよく現れます。', youtubeId: '', searchQuery: 'Beethoven Symphony No 3 rinforzando' }]
    },
    {
      id: 'perdendosi',
      term: 'Perdendosi',
      reading: 'ペルデンドージ',
      lang: 'イタリア語',
      category: '強弱',
      dictionaryMeaning: '消え去るように、見失うように',
      originalWord: '伊 perdere（失う）＋ si（自分自身を）＝「自分を見失いながら消えていく」',
      coreNuance: '遠くへ離れていって輪郭がぼやけ、やがて静寂の中に溶けて見えなくなっていく表現です。',
      composerDiffs: [
        { composer: 'ショパン・リスト・後期ロマン派', note: 'Morendo（死にゆく）よりも「遠くへ消え去る・溶け込む」ような幻想的イメージで使われることが多い。' }
      ],
      bandTip: '音のエッジを消し、遠くの霧の中へフェードアウトしていくように息を細く保ちましょう。',
      relatedIds: ['morendo', 'smorzando', 'diminuendo'],
      pieces: [{ title: '交響詩《フィンランディア》静かな部分／ロマン派ピアノ曲終結部', composer: '各作曲家', point: '輪郭が静寂に溶けていく余韻の表現です。', youtubeId: '', searchQuery: 'perdendosi classical music' }]
    },
    {
      id: 'sotto-voce',
      term: 'Sotto voce',
      reading: 'ソット・ヴォーチェ',
      lang: 'イタリア語',
      category: '強弱',
      dictionaryMeaning: '声をひそめて、ささやくように',
      originalWord: '伊 sotto（下に）＋ voce（声）＝「声の下で＝ひそひそ声で」',
      coreNuance: '日常イタリア語でも「内緒話をするように小声で」という意味。ただの p ではなく、**秘密を打ち明けるような親密さと緊張感**があります。',
      composerDiffs: [
        { composer: 'モーツァルト・ベートーヴェン・ヴェルディ（オペラ）', note: 'オペラで登場人物が傍白（心の声）を歌う場面から器楽曲へ広がった表現。' }
      ],
      bandTip: '少し息の成分を含んだ柔らかな音色で、聴き手が思わず耳を澄ませたくなる空気を作ると最高です。',
      relatedIds: ['pianissimo', 'misterioso', 'dolce'],
      pieces: [{ title: '弦楽四重奏曲やオペラの密やかなアンサンブル場面', composer: 'W. A. モーツァルト / G. ヴェルディ', point: '聴き手が耳を澄ますような「内緒話」のニュアンスが学べます。', youtubeId: '', searchQuery: 'sotto voce classical music' }]
    },

    // === 発想・性格（追加16語） ===
    {
      id: 'agitato',
      term: 'Agitato',
      reading: 'アジタート',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '激しく、興奮して、落ち着きなく',
      originalWord: '伊 agitare ＝「かき混ぜる」「揺さぶる」（英語 agitate と同語源）',
      coreNuance: '心が嵐のようにかき乱され、じっとしていられない焦燥感や激しい感情のうねりを表します。',
      composerDiffs: [
        { composer: 'ベートーヴェン・ショパン・メンデルスゾーン', note: '短調の急速な楽章（Presto agitato 等）で、切迫したドラマを描く定番語。' }
      ],
      bandTip: '細かい音符の輪郭をはっきり出し、少し前傾姿勢のような切迫したリズム感で吹きましょう。',
      relatedIds: ['con-fuoco', 'furioso', 'stringendo'],
      pieces: [{ title: 'ピアノ・ソナタ第14番「月光」第3楽章（Presto agitato）', composer: 'L. v. ベートーヴェン', point: '心の嵐が吹き荒れるような Agitato の象徴です。', youtubeId: '', searchQuery: 'Beethoven Moonlight Sonata 3rd movement Presto agitato' }]
    },
    {
      id: 'appassionato',
      term: 'Appassionato',
      reading: 'アパッショナート',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '情熱的に',
      originalWord: '伊 passione ＝「情熱」「受難・強い感情」（英語 passion と同語源）',
      coreNuance: '胸の奥からあふれ出す熱い想いを込めて歌い上げる表現。ただ激しいだけでなく、深い愛や切なさも含みます。',
      composerDiffs: [
        { composer: 'ベートーヴェン・ラフマニノフ・チャイコフスキー', note: '豊かなビブラートや息の濃いレガートで、メロディを熱く歌い込む場面に頻出。' }
      ],
      bandTip: 'フレーズの頂点に向かってたっぷり息を使い、音と音の間を途切れさせず熱く繋ぎましょう。',
      relatedIds: ['espressivo', 'con-fuoco', 'cantabile'],
      pieces: [{ title: 'ピアノ・ソナタ第23番「熱情（Appassionata）」', composer: 'L. v. ベートーヴェン', point: '情熱とドラマが溢れ出す名作です。', youtubeId: '', searchQuery: 'Beethoven Piano Sonata No 23 Appassionata' }]
    },
    {
      id: 'brillante',
      term: 'Brillante',
      reading: 'ブリランテ',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '華やかに、輝かしく',
      originalWord: '伊 brillare ＝「宝石のように輝く・きらめく」（英語 brilliant と同語源）',
      coreNuance: 'ダイヤモンドが光を反射するような、明るく華やかで技巧的なきらめきを表します。',
      composerDiffs: [
        { composer: 'ショパン・リスト・吹奏楽の華やかな序曲', note: '木管の華麗なパッセージやトランペットの輝かしいファンファーレでよく使われる。' }
      ],
      bandTip: '音が暗くこもらないよう、明るい母音（イ・エに近い口内イメージ）でツヤのある音色を狙いましょう。',
      relatedIds: ['vivace', 'giocoso', 'con-brio'],
      pieces: [{ title: '華麗なる大円舞曲（Grande Valse Brillante）', composer: 'F. ショパン', point: '華やかできらめく Brillante のイメージそのものです。', youtubeId: '', searchQuery: 'Chopin Grande Valse Brillante' }]
    },
    {
      id: 'con-brio',
      term: 'Con brio',
      reading: 'コン・ブリオ',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '生き生きと、元気よく、力強く',
      originalWord: '伊 con（〜とともに）＋ brio（活気・気迫・勢い）',
      coreNuance: '単なる明るさ以上に、**みなぎる気迫・エネルギー・キレのある勢い**を伴う言葉です。',
      composerDiffs: [
        { composer: 'ベートーヴェン', note: '交響曲第3番「英雄」や第5番「運命」の第1楽章に Allegro con brio を愛用した。' }
      ],
      bandTip: 'アタック（音の立ち上がり）を明快にし、休符にもエネルギーを込めて演奏すると気迫が出ます。',
      relatedIds: ['allegro', 'energico', 'con-fuoco'],
      pieces: [{ title: '交響曲第3番「英雄」第1楽章（Allegro con brio）', composer: 'L. v. ベートーヴェン', point: '力強い気迫と前進するエネルギーのお手本です。', youtubeId: '', searchQuery: 'Beethoven Symphony No 3 1st movement Allegro con brio' }]
    },
    {
      id: 'con-fuoco',
      term: 'Con fuoco',
      reading: 'コン・フォーコ',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '火のように熱く、情熱的に',
      originalWord: '伊 con（〜とともに）＋ fuoco（火・炎）',
      coreNuance: '燃え上がる炎のような激しさと熱いエネルギー。ためらいなく突き進む情熱を表します。',
      composerDiffs: [
        { composer: 'ドヴォルザーク（新世界より第4楽章）・現代吹奏楽', note: 'Allegro con fuoco の形で、燃えるようなクライマックスやフィナーレに使われる。' }
      ],
      bandTip: 'アクセントを鋭く立て、低音から高音まで一体になって燃え上がるようなダイナミクスを作りましょう。',
      relatedIds: ['agitato', 'appassionato', 'furioso'],
      pieces: [{ title: '交響曲第9番「新世界より」第4楽章（Allegro con fuoco）', composer: 'A. ドヴォルザーク', point: '金管が燃え上がるように主題を吹き上げる Con fuoco の最高峰です。', youtubeId: '', searchQuery: 'Dvorak Symphony No 9 4th movement Allegro con fuoco' }]
    },
    {
      id: 'con-moto',
      term: 'Con moto',
      reading: 'コン・モート',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '動きをもって',
      originalWord: '伊 con（〜とともに）＋ moto（動き・運動、英語 motion と同語源）',
      coreNuance: 'Andante con moto のように他の速度記号に添えて、「重く止まらず、前へ進む流れを保って」と指示する表現です。',
      composerDiffs: [
        { composer: 'ベートーヴェン（交響曲第5番第2楽章等）', note: '緩徐楽章が重くなりすぎるのを防ぐために頻繁に書き添えた。' }
      ],
      bandTip: '「速くする」というより「流れを止めない」意識でフレーズを繋ぐと綺麗に収まります。',
      relatedIds: ['andante', 'piu-mosso', 'animato'],
      pieces: [{ title: '交響曲第5番「運命」第2楽章（Andante con moto）', composer: 'L. v. ベートーヴェン', point: 'ゆったりしながらも確かな推進力がある名楽章です。', youtubeId: '', searchQuery: 'Beethoven Symphony No 5 2nd movement Andante con moto' }]
    },
    {
      id: 'con-sordino',
      term: 'Con sordino / Senza sordino',
      reading: 'コン・ソルディーノ / センツァ・ソルディーノ',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '弱音器（ミュート）を付けて／外して',
      originalWord: '伊 sordo ＝「音の鈍い・聞こえにくい」→ sordino（弱音器）',
      coreNuance: '単に音量を下げるだけでなく、**遠くから聞こえるような幻想的な音色や、鋭く金属的な音色（ストレートミュート等）へ劇的に変える**ための指示です。',
      composerDiffs: [
        { composer: '現代吹奏楽・ジャズ系作品', note: 'Straight / Cup / Harmon などミュートの種類まで細かく指定されることが多い。' }
      ],
      bandTip: 'ミュートを付けると音程が上ずりやすい（特に金管）ため、チューニング管を少し抜くなど事前に確認しておきましょう。',
      relatedIds: ['mit-daempfer', 'avec-sourdine', 'misterioso'],
      pieces: [{ title: '組曲《展覧会の絵》より「サミュエル・ゴールデンベルクとシュミュイレ」', composer: 'M. ムソルグスキー（ラヴェル編曲）', point: 'トランペットのミュートによる鮮烈なキャラクター表現の名場面です。', youtubeId: '', searchQuery: 'Pictures at an Exhibition Samuel Goldenberg trumpet mute' }]
    },
    {
      id: 'energico',
      term: 'Energico',
      reading: 'エネルジコ',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '力強く、精力的（エネルギッシュ）に',
      originalWord: '伊 energia ＝「エネルギー・活力」',
      coreNuance: '迷いのない力強いアタックと、しっかりしたリズムの芯を持った精力的な演奏を求めます。',
      composerDiffs: [
        { composer: '吹奏楽オリジナル作品全般', note: 'オープニングのファンファーレや力強いリズム主題で非常に頻繁に登場する。' }
      ],
      bandTip: '音の立ち上がりをぼやかさず、強い息のサポートで1音1音に張りを持たせましょう。',
      relatedIds: ['con-brio', 'risoluto', 'marcato'],
      pieces: [{ title: '吹奏楽のファンファーレ・序曲作品全般', composer: '各作曲家', point: '明快なアタックと力強い推進力がポイントです。', youtubeId: '', searchQuery: 'concert band fanfare energico' }]
    },
    {
      id: 'furioso',
      term: 'Furioso',
      reading: 'フリオーソ',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '荒れ狂うように、激怒して',
      originalWord: '伊 furia ＝「激怒・狂乱」（英語 furious と同語源）',
      coreNuance: '理性を超えた激しい怒りや嵐のような荒々しさを表します。',
      composerDiffs: [
        { composer: 'リスト・チャイコフスキー・現代吹奏楽', note: '圧倒的なフォルティッシモと激しいアクセント、不協和音を伴う劇的な場面で使われる。' }
      ],
      bandTip: '荒々しさを出しつつも、バンド全体の縦（リズム）が揃っているほど聴き手には圧倒的な迫力として届きます。',
      relatedIds: ['agitato', 'con-fuoco', 'fortissimo'],
      pieces: [{ title: '交響詩や吹奏楽の劇的な戦闘・嵐のシーン', composer: '各作曲家', point: '激しいアクセントと迫力の対比が聴きどころです。', youtubeId: '', searchQuery: 'furioso orchestral music' }]
    },
    {
      id: 'giocoso',
      term: 'Giocoso',
      reading: 'ジョコーソ',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '楽しく、陽気に、おどけて',
      originalWord: '伊 gioco ＝「遊び・ゲーム」（英語 joke と同語源）',
      coreNuance: 'ゲームや遊びを楽しむような、明るく無邪気でウキウキした気分を表します。',
      composerDiffs: [
        { composer: 'ハイドン・モーツァルト・吹奏楽の軽快な舞曲', note: '弾むリズムやユーモラスな掛け合いにぴったりなキャラクター指示。' }
      ],
      bandTip: '表情まで少し笑顔になるくらいの明るい音色で、軽やかに弾むリズムを楽しみましょう。',
      relatedIds: ['scherzando', 'allegro', 'leggiero'],
      pieces: [{ title: '管弦楽組曲や吹奏楽の軽快なスケルツォ・舞曲', composer: '各作曲家', point: '遊び心のある軽快なリズムが魅力です。', youtubeId: '', searchQuery: 'giocoso classical music' }]
    },
    {
      id: 'grazioso',
      term: 'Grazioso',
      reading: 'グラツィオーソ',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '優雅に、気品をもって',
      originalWord: '伊 grazia ＝「優雅さ・気品・感謝」（英語 grace と同語源）',
      coreNuance: 'バレエダンサーやワルツのステップのような、しなやかで品のある美しさを表します。',
      composerDiffs: [
        { composer: 'モーツァルト・ブラームス・チャイコフスキー', note: '3拍子の優雅な舞曲や可憐なメロディに好んで使われる。' }
      ],
      bandTip: '音がドスンと着地しないよう、フレーズの終わりをふわりと優しく収めると上品さが出ます。',
      relatedIds: ['dolce', 'leggiero', 'cantabile'],
      pieces: [{ title: 'バレエ音楽《くるみ割り人形》より「花のワルツ」', composer: 'P. I. チャイコフスキー', point: 'しなやかで優雅な3拍子の流れのお手本です。', youtubeId: '', searchQuery: 'Tchaikovsky Waltz of the Flowers' }]
    },
    {
      id: 'leggiero',
      term: 'Leggiero (legg.)',
      reading: 'レッジェーロ',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '軽く、軽やかに',
      originalWord: '伊 leggero ＝「（重さが）軽い」「身軽な」',
      coreNuance: '羽根のように重力を感じさせない軽やかさ。速いパッセージでも指や息を力ませず、さらりと吹き抜けるイメージです。',
      composerDiffs: [
        { composer: 'メンデルスゾーン（真夏の夜の夢等）', note: '妖精が飛び交うような超軽快なパッセージの代名詞。' }
      ],
      bandTip: '音量を少し抑えめにして、舌を軽く素早く動かすと重たさが消えます。',
      relatedIds: ['staccato', 'grazioso', 'scherzando'],
      pieces: [{ title: '《真夏の夜の夢》より「スケルツォ」', composer: 'F. メンデルスゾーン', point: 'フルートや木管が羽根のように舞う Leggiero の極致です。', youtubeId: '', searchQuery: 'Mendelssohn Midsummer Night Dream Scherzo' }]
    },
    {
      id: 'mesto',
      term: 'Mesto',
      reading: 'メスト',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '悲しげに、物寂しく',
      originalWord: '伊 mesto ＝「悲しみに沈んだ」「憂鬱な」',
      coreNuance: '大声で泣き叫ぶのではなく、静かにうつむいて深い悲しみを噛みしめるような、内向きの哀愁を表します。',
      composerDiffs: [
        { composer: 'ベートーヴェン・バルトーク・吹奏楽の挽歌系作品', note: '静かな短調のソロやコラールで、深い哀悼の空気を作るために使われる。' }
      ],
      bandTip: '音色を少し暗め・柔らかめに作り、語尾をそっと落とすように吹くと哀愁が滲みます。',
      relatedIds: ['grave', 'morendo', 'dolce'],
      pieces: [{ title: 'ピアノ・ソナタ第7番 第2楽章（Largo e mesto）', composer: 'L. v. ベートーヴェン', point: '深く静かな悲しみを湛えた名楽章です。', youtubeId: '', searchQuery: 'Beethoven Piano Sonata No 7 Largo e mesto' }]
    },
    {
      id: 'misterioso',
      term: 'Misterioso',
      reading: 'ミステリオーソ',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '神秘的に、謎めいて',
      originalWord: '伊 mistero ＝「神秘・謎」（英語 mystery と同語源）',
      coreNuance: '霧の中に何かが潜んでいるような、不思議でミステリアスな空気感を表します。',
      composerDiffs: [
        { composer: '現代吹奏楽コンクール曲', note: '曲の冒頭で低音楽器の持続音やミュート付き金管、特殊奏法とともに頻出する定番指示。' }
      ],
      bandTip: 'はっきり元気よく吹きすぎず、少し遠くから響くような抑えた音色でミステリアスな緊張感を保ちましょう。',
      relatedIds: ['sotto-voce', 'con-sordino', 'pianissimo'],
      pieces: [{ title: '組曲《惑星》より「海王星（神秘をもたらす者）」', composer: 'G. ホルスト', point: '宇宙の神秘と静寂を描く最高の参考演奏です。', youtubeId: '', searchQuery: 'Holst The Planets Neptune' }]
    },
    {
      id: 'nobile',
      term: 'Nobile / Nobilmente',
      reading: 'ノービレ / ノビルメンテ',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '高貴に、気高く',
      originalWord: '伊 nobile ＝「高貴な・貴族の」（英語 noble と同語源）',
      coreNuance: 'エルガーが愛した言葉としても有名。大げさに誇張せず、背筋がピンと伸びた高潔さと品格のある響きを表します。',
      composerDiffs: [
        { composer: 'エルガー（エニグマ変奏曲・威風堂々等）', note: 'エルガーの代名詞ともいえる指示語 Nobilmente は、英国的な気品と深い誇りを象徴する。' }
      ],
      bandTip: '品格を保つため、音程を丁寧に合わせ、雑なアタックを避けて豊かなレガートで歌い上げましょう。',
      relatedIds: ['maestoso', 'sostenuto', 'largo'],
      pieces: [{ title: 'エニグマ変奏曲より「ニムロッド（Nimrod）」', composer: 'E. エルガー', point: '気高く胸に迫る Nobilmente の精神が凝縮された名曲です。', youtubeId: '', searchQuery: 'Elgar Enigma Variations Nimrod' }]
    },
    {
      id: 'pesante',
      term: 'Pesante',
      reading: 'ペザンテ',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '重々しく、ずっしりと',
      originalWord: '伊 pesare ＝「重さを量る・重い」',
      coreNuance: '巨人が一歩ずつ大地を踏みしめるような、ずっしりとした重量感と重厚な響きを表します。',
      composerDiffs: [
        { composer: 'ムソルグスキー・ショスタコーヴィチ・吹奏楽', note: '低音楽器や金管のユニゾンで、圧倒的な重みと迫力を出す場面に多い。' }
      ],
      bandTip: '1音1音を短く切らず、たっぷりの音価と太い息の柱で重心を低く保って吹き切りましょう。',
      relatedIds: ['grave', 'marcato', 'maestoso'],
      pieces: [{ title: '組曲《展覧会の絵》より「ビドロ（牛車）」', composer: 'M. ムソルグスキー（ラヴェル編曲）', point: '重い車輪が軋みながら進むような重量感（Pesante）のお手本です。', youtubeId: '', searchQuery: 'Mussorgsky Pictures at an Exhibition Bydlo' }]
    },
    {
      id: 'risoluto',
      term: 'Risoluto',
      reading: 'リゾルート',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '決然と、きっぱりと',
      originalWord: '伊 risolvere ＝「決心する・解決する」（英語 resolute と同語源）',
      coreNuance: '迷いを断ち切って「よし、行くぞ！」と決意したような、明快で芯の通った力強い表現です。',
      composerDiffs: [
        { composer: 'ロマン派・吹奏楽のフィナーレ', note: '曖昧な歌い回しをやめ、はっきりしたリズムと強い意志で突き進む場面に使われる。' }
      ],
      bandTip: '付点リズムやシンコペーションの輪郭をくっきりさせ、語尾まで曖昧にせず言い切りましょう。',
      relatedIds: ['energico', 'marcato', 'con-brio'],
      pieces: [{ title: '吹奏楽のための第1組曲 第3楽章「マーチ」', composer: 'G. ホルスト', point: 'きっぱりと迷いのない主題の提示が爽快です。', youtubeId: '', searchQuery: 'Holst First Suite in E-flat March' }]
    },
    {
      id: 'semplice',
      term: 'Semplice',
      reading: 'センプリチェ',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '素朴に、飾らずに',
      originalWord: '伊 semplice ＝「単純な・飾らない」（英語 simple と同語源）',
      coreNuance: '過度なビブラートや大げさなルバートを控え、民謡や子どもの歌のようにまっすぐ純粋に吹く表現です。',
      composerDiffs: [
        { composer: 'モーツァルト・ブラームス・ラヴェル', note: '装飾を削ぎ落とした素朴さゆえに、かえって深い感動を生む場面で使われる。' }
      ],
      bandTip: '無理に「うまく歌おう」と揺らしすぎず、澄んだまっすぐな音色と素直なフレージングを心がけましょう。',
      relatedIds: ['dolce', 'tranquillo', 'cantabile'],
      pieces: [{ title: '組曲《マ・メール・ロワ》より「眠れる森の美女のパヴァーヌ」', composer: 'M. ラヴェル', point: '飾らない素朴さが生む純粋な美しさが聴けます。', youtubeId: '', searchQuery: 'Ravel Ma Mere l Oye Pavane' }]
    },
    {
      id: 'sostenuto',
      term: 'Sostenuto (sost.)',
      reading: 'ソステヌート',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '音を十分に保って、支えて',
      originalWord: '伊 sostenere ＝「支える・持ちこたえる」（英語 sustain と同語源）',
      coreNuance: '音の途中が痩せたり隙間が空いたりしないよう、**1音1音の長さ（音価）と響きを最後までしっかり支え切る**表現です。',
      composerDiffs: [
        { composer: '全時代共通', note: 'テンポを少しどっしり落ち着かせるニュアンス（Andante sostenuto 等）も含むことがある。' }
      ],
      bandTip: '次の音へ移るギリギリまで息の圧力を保ち、音の隙間ができないように繋ぎましょう。',
      relatedIds: ['tenuto', 'legato', 'nobile'],
      pieces: [{ title: '交響曲第1番 第1楽章 序奏（Un poco sostenuto）', composer: 'J. ブラームス', point: 'ティンパニの連打の上で分厚い響きが保たれる壮大な Sostenuto です。', youtubeId: '', searchQuery: 'Brahms Symphony No 1 opening Un poco sostenuto' }]
    },
    {
      id: 'tranquillo',
      term: 'Tranquillo',
      reading: 'トランクィッロ',
      lang: 'イタリア語',
      category: '発想・性格',
      dictionaryMeaning: '静かに、穏やかに、安らかに',
      originalWord: '伊 tranquillo ＝「穏やかな・安心した」（英語 tranquil と同語源）',
      coreNuance: '心配事のない静かな湖畔のような、心がスッと落ち着く安らぎの表現です。',
      composerDiffs: [
        { composer: 'ロマン派〜現代吹奏楽', note: '激しい展開のあとに訪れる癒やしの中間部や、穏やかなコーダで非常によく使われる。' }
      ],
      bandTip: '肩の力を抜いて、急がず焦らず、温かい息で穏やかな空気を広げましょう。',
      relatedIds: ['dolce', 'semplice', 'meno-mosso'],
      pieces: [{ title: '吹奏楽の緩徐楽章・コラール場面', composer: '各作曲家', point: '心の安らぎを感じる穏やかなハーモニーがポイントです。', youtubeId: '', searchQuery: 'wind band tranquillo chorale' }]
    },

    // === 奏法・アーティキュレーション（12語） ===
    {
      id: 'legato',
      term: 'Legato',
      reading: 'レガート',
      lang: 'イタリア語',
      category: '奏法・アーティキュレーション',
      dictionaryMeaning: '音をなめらかに繋げて',
      originalWord: '伊 legare ＝「結ぶ・縛る・繋ぐ」',
      coreNuance: '音と音の切れ目を感じさせず、1本の絹糸のように滑らかに結びつける奏法です。',
      composerDiffs: [
        { composer: '全時代共通', note: '管楽器（特にトロンボーン）では、スライド移動とソフトタンギング（レガートタンギング）の組み合わせが技術の要になる。' }
      ],
      bandTip: '息の流れを1ミリも止めないことが最優先！舌は「音を切る」のではなく「息の流れの上をそっと撫でる」感覚です。',
      relatedIds: ['cantabile', 'sostenuto', 'portato'],
      pieces: [{ title: '白鳥（《動物の謝肉祭》より）', composer: 'C. サン＝サーンス', point: '水面を滑るように途切れない究極のレガートのお手本です。', youtubeId: '', searchQuery: 'Saint-Saens The Swan cello' }]
    },
    {
      id: 'staccato',
      term: 'Staccato (stacc.)',
      reading: 'スタッカート',
      lang: 'イタリア語',
      category: '奏法・アーティキュレーション',
      dictionaryMeaning: '音を短く切って',
      originalWord: '伊 staccare ＝「切り離す・剥がす」（legato の反対）',
      coreNuance: '「とにかく極限まで短く叩く」のではなく、**「前の音と次の音を切り離して、間に空間（すき間）を作る」**のが本来の意味です。',
      composerDiffs: [
        { composer: '古典派 vs ロマン派・吹奏楽', note: '曲のテンポや性格（軽い曲か重い曲か）によって、スタッカートの長さ・丸みは大きく変わる。' }
      ],
      bandTip: '音の終わりを舌で「ツッ！」と止めると汚く聞こえます。息で自然に放して、響きのある短い音を作りましょう。',
      relatedIds: ['staccatissimo', 'leggiero', 'marcato'],
      pieces: [{ title: '交響曲第101番「時計」第2楽章', composer: 'F. J. ハイドン', point: '時計の振り子のように軽やかで響きのあるスタッカートが学べます。', youtubeId: '', searchQuery: 'Haydn Symphony No 101 Clock 2nd movement' }]
    },
    {
      id: 'staccatissimo',
      term: 'Staccatissimo',
      reading: 'スタッカティッシモ',
      lang: 'イタリア語',
      category: '奏法・アーティキュレーション',
      dictionaryMeaning: '極めて短く鋭く切って',
      originalWord: '伊 staccato ＋ 最上級 -issimo ＝「この上なく切り離して」',
      coreNuance: 'くさび形（▼）で表記され、通常のスタッカートよりもさらに短く鋭いキレを求めます。',
      composerDiffs: [
        { composer: '古典派〜現代曲', note: 'モーツァルトの自筆譜のくさび記号は、単なる短さだけでなくアクセント的な強調を含む場合がある。' }
      ],
      bandTip: '鋭いキレを出しつつも、音が潰れないよう芯のある響きを残しましょう。',
      relatedIds: ['staccato', 'marcato', 'scherzando'],
      pieces: [{ title: 'モーツァルトの協奏曲・序曲のキレのある主題', composer: 'W. A. モーツァルト', point: '鋭く弾むアーティキュレーションの対比が聴けます。', youtubeId: '', searchQuery: 'Mozart Marriage of Figaro Overture' }]
    },
    {
      id: 'tenuto',
      term: 'Tenuto (ten.)',
      reading: 'テヌート',
      lang: 'イタリア語',
      category: '奏法・アーティキュレーション',
      dictionaryMeaning: 'その音の長さを十分に保って',
      originalWord: '伊 tenere ＝「持つ・保つ・握り続ける」',
      coreNuance: '音符の上下に横棒（―）で書かれ、その音の重みや長さをたっぷり大切に味わう指示です。',
      composerDiffs: [
        { composer: 'ロマン派〜吹奏楽', note: 'スタッカートと対比させて「ここは大事にたっぷり！」と強調する場面で頻出。' }
      ],
      bandTip: '頭を強く叩くのではなく、音の真ん中から終わりまでたっぷりの息で満たしましょう。',
      relatedIds: ['sostenuto', 'legato', 'portato'],
      pieces: [{ title: '吹奏楽のコラール・マーチのトリオ旋律', composer: '各作曲家', point: '横棒（テヌート）の音にたっぷりの響きが乗ると歌心がぐっと増します。', youtubeId: '', searchQuery: 'tenuto articulation brass' }]
    },
    {
      id: 'marcato',
      term: 'Marcato (marc.)',
      reading: 'マルカート',
      lang: 'イタリア語',
      category: '奏法・アーティキュレーション',
      dictionaryMeaning: '1音1音をはっきり強調して',
      originalWord: '伊 marcare ＝「印をつける・目立たせる」（英語 mark と同語源）',
      coreNuance: '山形の記号（^）や文字で書かれ、1音1音に明確な輪郭と力強い存在感をつける奏法です。',
      composerDiffs: [
        { composer: 'クラシック〜ジャズ・吹奏楽', note: 'ジャズやポップス吹奏楽では山形記号（^）を「強く短めに（ダッ！）」と処理する慣習もある。' }
      ],
      bandTip: 'クラシック曲かジャズ/ポップス曲かで音の長さが変わるので、曲のジャンルに合わせて吹き分けましょう。',
      relatedIds: ['energico', 'pesante', 'staccato'],
      pieces: [{ title: '吹奏楽のファンファーレ・ビッグバンド系ポップス', composer: '各作曲家', point: '1音1音の明確な輪郭が迫力を生みます。', youtubeId: '', searchQuery: 'marcato articulation concert band' }]
    },
    {
      id: 'portato',
      term: 'Portato / Loure',
      reading: 'ポルタート',
      lang: 'イタリア語',
      category: '奏法・アーティキュレーション',
      dictionaryMeaning: 'レガートとスタッカートの中間（優しく区切って）',
      originalWord: '伊 portare ＝「運ぶ・担ぐ」',
      coreNuance: 'スラーの下にスタッカート点（またはテヌート）が付く表記。音をブツ切りにせず、**1音ずつ優しく息のクッションで運び分ける**奏法です。',
      composerDiffs: [
        { composer: 'バロック・古典派〜ロマン派', note: '弦楽器が1弓の中でそっと音を区切る表現が由来で、管楽器でも優雅な表現として使われる。' }
      ],
      bandTip: '「ドゥ・ドゥ・ドゥ」と柔らかい発音で、音の長さは7〜8割ほど保ちながら優しく区切ると綺麗です。',
      relatedIds: ['legato', 'tenuto', 'staccato'],
      pieces: [{ title: 'モーツァルトやベートーヴェンの緩徐楽章伴奏・旋律', composer: 'W. A. モーツァルト', point: 'スラー＋ドットによる上品な運び方が学べます。', youtubeId: '', searchQuery: 'portato articulation classical music' }]
    },
    {
      id: 'glissando',
      term: 'Glissando (gliss.)',
      reading: 'グリッサンド',
      lang: 'イタリア語',
      category: '奏法・アーティキュレーション',
      dictionaryMeaning: '滑るように音高を移動する',
      originalWord: '仏 glisser（滑る）にイタリア語風語尾を付けた音楽用語',
      coreNuance: '2つの音の間を途切れなく滑らかに駆け上がる（駆け下りる）華やかで劇的な効果です。',
      composerDiffs: [
        { composer: 'ガーシュウィン・ラヴェル・トロンボーン作品', note: 'トロンボーンはスライドによって真の連続グリッサンドができる唯一の管楽器として大活躍する！' }
      ],
      bandTip: 'トロンボーンのグリッサンドは、スライドを動かすスピードを一定にし、息をたっぷり保ち続けると綺麗に繋がります。',
      relatedIds: ['legato', 'scherzando', 'brillante'],
      pieces: [{ title: 'ラプソディ・イン・ブルー（クラリネット冒頭）＆《ボレロ》（トロンボーンソロ）', composer: 'G. ガーシュウィン / M. ラヴェル', point: '管楽器グリッサンドの二大名場面です。', youtubeId: '', searchQuery: 'Ravel Bolero trombone solo glissando' }]
    },
    {
      id: 'pizzicato',
      term: 'Pizzicato (pizz.)',
      reading: 'ピッツィカート',
      lang: 'イタリア語',
      category: '奏法・アーティキュレーション',
      dictionaryMeaning: '（弦楽器で）弦を指ではじいて',
      originalWord: '伊 pizzicare ＝「つねる・はじく」（ピザ pizza とも関連する日常語）',
      coreNuance: '弓を使わず指で弦をはじく、軽快でリズム感のある奏法。吹奏楽ではコントラバスに頻出します。',
      composerDiffs: [
        { composer: 'チャイコフスキー（交響曲第4番第3楽章）', note: '弦楽器全員が全編ピッツィカートだけで演奏する有名な楽章がある。' }
      ],
      bandTip: '吹奏楽でコントラバスが pizz. のとき、管楽器の低音や打楽器もその軽快な余韻に合わせてバランスを取ると一体感が出ます。',
      relatedIds: ['arco', 'staccato', 'leggiero'],
      pieces: [{ title: '交響曲第4番 第3楽章（Scherzo: Pizzicato ostinato）', composer: 'P. I. チャイコフスキー', point: 'ピッツィカートの魅力が全開の名楽章です。', youtubeId: '', searchQuery: 'Tchaikovsky Symphony No 4 3rd movement pizzicato' }]
    },
    {
      id: 'arco',
      term: 'Arco',
      reading: 'アルコ',
      lang: 'イタリア語',
      category: '奏法・アーティキュレーション',
      dictionaryMeaning: '（弦楽器で）再び弓で弾いて',
      originalWord: '伊 arco ＝「弓」「アーチ」（英語 arch と同語源）',
      coreNuance: 'pizzicato（指ではじく）のあと、「ここからまた弓に戻して弾く」合図です。',
      composerDiffs: [
        { composer: '全時代共通（弦楽器・吹奏楽コントラバス）', note: 'pizz. と必ずペアで使われる基本指示。' }
      ],
      bandTip: 'コントラバスが pizz. から arco に切り替わる瞬間は、低音の響きが急に豊かになるのでバンド全体で支えを感じ取りましょう。',
      relatedIds: ['pizzicato', 'legato', 'sostenuto'],
      pieces: [{ title: '吹奏楽のコントラバスを含むシンフォニック作品', composer: '各作曲家', point: 'pizz. から arco への音色変化が場面転換の合図になります。', youtubeId: '', searchQuery: 'double bass pizzicato to arco' }]
    },
    {
      id: 'tremolo',
      term: 'Tremolo (trem.)',
      reading: 'トレモロ',
      lang: 'イタリア語',
      category: '奏法・アーティキュレーション',
      dictionaryMeaning: '音を細かく震わせて（反復・交代）',
      originalWord: '伊 tremare ＝「震える」（英語 tremble と同語源）',
      coreNuance: '同じ音を高速反復したり、2音を高速で交互に鳴らしたりして、緊張感・きらめき・嵐のようなうねりを生みます。',
      composerDiffs: [
        { composer: 'ロマン派・映画音楽・現代吹奏楽', note: '打楽器のロールや木管の指トレモロ、金管のフラッター等でドラマチックな背景を作る。' }
      ],
      bandTip: 'トレモロは「音の粒を数える」のではなく「途切れない響きのベール」を作る意識で滑らかに回しましょう。',
      relatedIds: ['trillo', 'vibrato', 'misterioso'],
      pieces: [{ title: '交響曲第9番 第1楽章 冒頭（弦のトレモロ）', composer: 'L. v. ベートーヴェン', point: '宇宙の始まりを思わせる神秘的なトレモロです。', youtubeId: '', searchQuery: 'Beethoven Symphony No 9 opening tremolo' }]
    },
    {
      id: 'trillo',
      term: 'Trillo (tr)',
      reading: 'トリル',
      lang: 'イタリア語',
      category: '奏法・アーティキュレーション',
      dictionaryMeaning: '隣の音と素早く交互に鳴らす装飾音',
      originalWord: '伊 trillare ＝「震えるように鳴る・さえずる」',
      coreNuance: '書かれた音とそのすぐ上の音を素早く交互に鳴らし、鳥のさえずりのような華やかさや緊張感を加えます。',
      composerDiffs: [
        { composer: 'バロック〜古典派', note: '上の補助音から始めるのが当時の基本ルールだった。' },
        { composer: '19世紀（ロマン派）以降', note: '書かれた実音から始めるのが一般的になった。' }
      ],
      bandTip: '指やリップトリルに力が入ると逆に遅くなります。リラックスして一定の速さ（または後半にかけて加速）を保ちましょう。',
      relatedIds: ['tremolo', 'brillante', 'leggiero'],
      pieces: [{ title: 'モーツァルトの協奏曲カデンツァ終止部', composer: 'W. A. モーツァルト', point: '終止へ向かう華やかなトリルの定番です。', youtubeId: '', searchQuery: 'Mozart Horn Concerto cadenza trill' }]
    },
    {
      id: 'vibrato',
      term: 'Vibrato (vib.)',
      reading: 'ビブラート',
      lang: 'イタリア語',
      category: '奏法・アーティキュレーション',
      dictionaryMeaning: '音に心地よい揺れ（表情）をつけて',
      originalWord: '伊 vibrare ＝「振動する・揺れる」（英語 vibrate と同語源）',
      coreNuance: '音程や音量にごくわずかな周期的揺れを与え、人間の声のような温かみや歌心を生み出します。',
      composerDiffs: [
        { composer: 'ソロ・ロマン派 vs 吹奏楽のハーモニー', note: 'ソロ旋律では豊かな表情になる一方、全員が和音を合わせるコラールでは non vibrato（ノンビブラート）で純粋にハモらせるのが基本。' }
      ],
      bandTip: '「かけっぱなし」にせず、音の頭はまっすぐ入ってから途中からふんわりかけると上品に聞こえます。',
      relatedIds: ['cantabile', 'espressivo', 'dolce'],
      pieces: [{ title: '管楽器ソロ曲・ジャズバラードの名演', composer: '各作曲家', point: 'まっすぐな音とビブラートの使い分けが表現の鍵になります。', youtubeId: '', searchQuery: 'trombone solo vibrato ballad' }]
    },

    // === 修飾語・構成（11語） ===
    {
      id: 'molto',
      term: 'Molto',
      reading: 'モルト',
      lang: 'イタリア語',
      category: '修飾語・構成',
      dictionaryMeaning: '非常に、とても',
      originalWord: '伊 molto ＝「たくさんの・とても」（英語の multi- と同語源）',
      coreNuance: '他の音楽用語を強調するブースター語（例：molto espressivo＝非常に表情豊かに、molto rit.＝大きく遅く）。',
      composerDiffs: [
        { composer: '全時代共通', note: '作曲家が「普通じゃ足りない、思い切ってやって！」と伝えたいときの強いサイン。' }
      ],
      bandTip: 'molto を見たら、自分では「ちょっとやりすぎかな？」と思うくらい変化をつけてちょうど客席に伝わります。',
      relatedIds: ['poco', 'assai', 'espressivo'],
      pieces: [{ title: '交響曲第40番 第1楽章（Molto allegro）', composer: 'W. A. モーツァルト', point: '疾走感あふれる Molto allegro の名曲です。', youtubeId: '', searchQuery: 'Mozart Symphony No 40 1st movement Molto allegro' }]
    },
    {
      id: 'poco',
      term: 'Poco / Un poco',
      reading: 'ポーコ / ウン・ポーコ',
      lang: 'イタリア語',
      category: '修飾語・構成',
      dictionaryMeaning: '少し、わずかに',
      originalWord: '伊 poco ＝「少しの」（poco a poco ＝「少しずつ」）',
      coreNuance: 'やりすぎを防ぎ、繊細で上品な変化を求める修飾語。poco a poco cresc. は「急がずじわじわ育てて」の意味になります。',
      composerDiffs: [
        { composer: 'ブラームス・ドビュッシー', note: '繊細なニュアンスを好む作曲家が多用する。' }
      ],
      bandTip: 'poco a poco を見たら、最初のうちは「変化が分からないくらい小さく始める」のが成功の秘訣です。',
      relatedIds: ['molto', 'ma-non-troppo', 'crescendo'],
      pieces: [{ title: 'ボレロやブラームス交響曲の poco a poco cresc.', composer: 'M. ラヴェル / J. ブラームス', point: '長いスパンで少しずつ変化させる構成美が学べます。', youtubeId: '', searchQuery: 'Brahms Symphony poco a poco crescendo' }]
    },
    {
      id: 'assai',
      term: 'Assai',
      reading: 'アッサイ',
      lang: 'イタリア語',
      category: '修飾語・構成',
      dictionaryMeaning: '非常に、十分に（かなり）',
      originalWord: '伊 assai ＝「十分に・かなり・非常に」（仏 assez と同語源）',
      coreNuance: '現代イタリア語では「非常に（molto に近い）」の意味で使われます（例：Allegro assai＝非常に速く）。',
      composerDiffs: [
        { composer: 'ベートーヴェン', note: '非常に速い・非常に遅いなど、強い強調語として Allegro assai / Adagio assai を多用した。' }
      ],
      bandTip: 'molto と同様に、曲のキャラクターをしっかり振り切って演奏する合図と捉えましょう。',
      relatedIds: ['molto', 'allegro', 'adagio'],
      pieces: [{ title: '交響曲第3番「英雄」第2楽章（Marcia funebre: Adagio assai）', composer: 'L. v. ベートーヴェン', point: '深い厳粛さを持つ Adagio assai の代表作です。', youtubeId: '', searchQuery: 'Beethoven Symphony No 3 2nd movement Adagio assai' }]
    },
    {
      id: 'sempre',
      term: 'Sempre',
      reading: 'センプレ',
      lang: 'イタリア語',
      category: '修飾語・構成',
      dictionaryMeaning: '常に、ずっとそのまま',
      originalWord: '伊 sempre ＝「いつも・絶えず」（英語の常緑 evergreen のような継続感）',
      coreNuance: '「途中で気を抜いて元に戻さないで、ずっと維持して！」という念押しです（例：sempre p、sempre staccato）。',
      composerDiffs: [
        { composer: '全時代共通', note: '何度も記号を書き続ける代わりに、1語「sempre」で継続を指示する。' }
      ],
      bandTip: 'sempre p はクレッシェンドしがちな場面への注意喚起です。意識して音量を抑え続けましょう。',
      relatedIds: ['piano', 'staccato', 'senza'],
      pieces: [{ title: 'ショパンやベートーヴェンの継続的アーティキュレーション箇所', composer: 'L. v. ベートーヴェン', point: '一定のキャラクターを貫く緊張感が味わえます。', youtubeId: '', searchQuery: 'sempre piano classical music' }]
    },
    {
      id: 'senza',
      term: 'Senza',
      reading: 'センツァ',
      lang: 'イタリア語',
      category: '修飾語・構成',
      dictionaryMeaning: '〜なしで（con の反対）',
      originalWord: '伊 senza ＝「〜なしに」（レストランで「氷なしで」も senza ghiaccio）',
      coreNuance: 'con（〜とともに）の反対語。senza sordino（ミュートを外して）、senza rit.（遅くしないで）のように使われます。',
      composerDiffs: [
        { composer: '全時代共通', note: 'senza rall. / senza rit. は「ここは感情的になって遅くしがちだけど、インテンポで突っ切って！」という重要な指示。' }
      ],
      bandTip: '「senza rit.」を見落として遅くしてしまうミスは合奏あるある！赤ペンで丸をつけておくと安心です。',
      relatedIds: ['con-sordino', 'sempre', 'ritardando'],
      pieces: [{ title: '吹奏楽譜の senza sord. / senza rit. 指定箇所', composer: '各作曲家', point: '「〜しない」という否定の指示は特に見逃し厳禁です。', youtubeId: '', searchQuery: 'senza sordino brass' }]
    },
    {
      id: 'ma-non-troppo',
      term: 'Ma non troppo',
      reading: 'マ・ノン・トロッポ',
      lang: 'イタリア語',
      category: '修飾語・構成',
      dictionaryMeaning: 'しかし、はなはだしくなく（やりすぎずに）',
      originalWord: '伊 ma（しかし）＋ non（〜ない）＋ troppo（〜しすぎ）',
      coreNuance: '「速く、でもやりすぎないでね（Allegro ma non troppo）」のように、上品さやバランスを守るブレーキ役です。',
      composerDiffs: [
        { composer: 'ベートーヴェン（交響曲第6番「田園」・第9番第1楽章）', note: '勢いだけでなく重厚さや歌心も失わせないため、好んで書き添えた。' }
      ],
      bandTip: 'Allegro ma non troppo を猛スピードで吹くと曲の品格が崩れます。少し余裕を持った快活さを保ちましょう。',
      relatedIds: ['allegro', 'moderato', 'poco'],
      pieces: [{ title: '交響曲第9番 第1楽章（Allegro ma non troppo, un poco maestoso）', composer: 'L. v. ベートーヴェン', point: '速すぎないからこそ生まれる壮大な威厳のお手本です。', youtubeId: '', searchQuery: 'Beethoven Symphony No 9 1st movement' }]
    },
    {
      id: 'da-capo',
      term: 'Da capo (D.C.)',
      reading: 'ダ・カーポ',
      lang: 'イタリア語',
      category: '修飾語・構成',
      dictionaryMeaning: '曲の一番最初から繰り返す',
      originalWord: '伊 da（〜から）＋ capo（頭・先頭）＝「頭から」',
      coreNuance: '楽譜の最初へ戻る反復記号。D.C. al Fine なら「頭に戻って Fine で終わる」、D.C. al Coda なら「Coda へ飛ぶ」の意味です。',
      composerDiffs: [
        { composer: 'バロック（ダ・カーポ・アリア）〜現代マーチ', note: 'バロックのオペラでは、D.C. で頭に戻ったときに歌手が即興の装飾を加えて歌うのが粋とされた。' }
      ],
      bandTip: '合奏で迷子になりやすいので、戻る先のページめくりや Fine の位置を事前に鉛筆で印をつけておきましょう。',
      relatedIds: ['dal-segno', 'fine', 'coda'],
      pieces: [{ title: '吹奏楽マーチ・古典派メヌエット（トリオ後の D.C.）', composer: 'W. A. モーツァルト / J. P. スーザ', point: 'メヌエット→トリオ→D.C. でメヌエットへ戻る三部形式の基本です。', youtubeId: '', searchQuery: 'Mozart Minuet Trio Da Capo' }]
    },
    {
      id: 'dal-segno',
      term: 'Dal segno (D.S.)',
      reading: 'ダル・セーニョ',
      lang: 'イタリア語',
      category: '修飾語・構成',
      dictionaryMeaning: 'セーニョ記号（𝄋）へ戻る',
      originalWord: '伊 dal（〜から）＋ segno（印・サイン、英語 sign と同語源）',
      coreNuance: '曲の最初ではなく、途中にあるセーニョ記号（𝄋）の場所へ戻る指示です。',
      composerDiffs: [
        { composer: 'ポップス吹奏楽・映画音楽アレンジ', note: 'イントロを飛ばしてAメロ（𝄋）へ戻る構成でほぼ毎回登場する。' }
      ],
      bandTip: 'D.C.（頭）と D.S.（𝄋）を本番で取り違える事故を防ぐため、戻り先に大きく蛍光ペンや鉛筆でマークしておくと安全です。',
      relatedIds: ['da-capo', 'coda', 'fine'],
      pieces: [{ title: '吹奏楽ポップスアレンジ作品全般', composer: '各編曲家', point: 'イントロを省いて構成をスッキリさせる定番の進行です。', youtubeId: '', searchQuery: 'Dal Segno al Coda explained' }]
    },
    {
      id: 'fine',
      term: 'Fine',
      reading: 'フィーネ',
      lang: 'イタリア語',
      category: '修飾語・構成',
      dictionaryMeaning: '終わり（曲の終止点）',
      originalWord: '伊 fine ＝「終わり・終点」（英語 finish / final と同語源）',
      coreNuance: 'D.C. や D.S. で戻ってきたあと、最終的に曲を終えるゴール地点を示します。',
      composerDiffs: [
        { composer: '全時代共通', note: '1回目に通るときは素通りし、繰り返して戻ってきたときに Fine で終わる。' }
      ],
      bandTip: '「1回目で間違えて止まってしまう」のを防ぐため、繰り返しの流れをパート全員で確認しておきましょう。',
      relatedIds: ['da-capo', 'dal-segno', 'coda'],
      pieces: [{ title: '古典派メヌエット・吹奏楽マーチ', composer: '各作曲家', point: 'D.C. al Fine で美しく完結する基本構成です。', youtubeId: '', searchQuery: 'Da Capo al Fine music' }]
    },
    {
      id: 'coda',
      term: 'Coda',
      reading: 'コーダ',
      lang: 'イタリア語',
      category: '修飾語・構成',
      dictionaryMeaning: '終結部（曲のしめくくり）',
      originalWord: '伊 coda ＝「しっぽ・尾」（動物のしっぽ！）',
      coreNuance: '曲の最後に付く「しっぽ＝締めくくりのパート」。To Coda（⊕）の記号から Coda（⊕）へワープしてフィナーレを迎えます。',
      composerDiffs: [
        { composer: 'ベートーヴェン', note: '単なる付け足しだったコーダを、第2の展開部のような壮大なクライマックスへ発展させた。' }
      ],
      bandTip: 'To Coda から Coda へ飛ぶ直前のブレスとテンポ感を揃えると、フィナーレへの切り替わりが鮮やかに決まります。',
      relatedIds: ['dal-segno', 'da-capo', 'attacca'],
      pieces: [{ title: '交響曲第5番「運命」第4楽章 コーダ', composer: 'L. v. ベートーヴェン', point: '圧倒的なスケールで畳みかけるベートーヴェン流コーダの極致です。', youtubeId: '', searchQuery: 'Beethoven Symphony No 5 4th movement coda' }]
    },
    {
      id: 'attacca',
      term: 'Attacca',
      reading: 'アタッカ',
      lang: 'イタリア語',
      category: '修飾語・構成',
      dictionaryMeaning: '切れ目なく続けて次の楽章へ',
      originalWord: '伊 attaccare ＝「くっつける・取り付ける」（英語 attach と同語源）',
      coreNuance: '楽章と楽章の間に休憩や拍手を挟まず、**緊張感や余韻を保ったまま次の楽章へ直結させる**指示です。',
      composerDiffs: [
        { composer: 'ベートーヴェン（交響曲第5番 第3→第4楽章）', note: '暗いスケルツォから切れ目なく歓喜のフィナーレへ突入する劇的演出で歴史を変えた。' }
      ],
      bandTip: '楽器を下ろしたり譜面をガサガサめくったりする暇がありません！事前に譜めくりを工夫し、指揮者の合図に集中しましょう。',
      relatedIds: ['tacet', 'coda', 'subito'],
      pieces: [{ title: '交響曲第5番「運命」第3楽章 → 第4楽章（Attacca）', composer: 'L. v. ベートーヴェン', point: '鳥肌が立つほどの劇的な楽章連結（アタッカ）です。', youtubeId: '', searchQuery: 'Beethoven Symphony No 5 transition 3rd to 4th movement' }]
    },
    {
      id: 'tacet',
      term: 'Tacet',
      reading: 'タセット',
      lang: 'イタリア語',
      category: '修飾語・構成',
      dictionaryMeaning: 'その楽章（または指定区間）は休み',
      originalWord: '羅 tacere ＝「黙っている・沈黙する」（ラテン語由来）',
      coreNuance: '「この楽章ではあなたの楽器は1音も吹きません」という表示。長い休符の小節数を数える代わりに Tacet と書かれます。',
      composerDiffs: [
        { composer: '交響曲・吹奏楽の多楽章組曲', note: '金管楽器や特殊打楽器が静かな第2楽章だけ Tacet になるケースが多い。' }
      ],
      bandTip: 'Tacet の楽章中は静かに待機しつつ、次の楽章の頭で楽器が冷えすぎて音程が下がらないよう準備しておきましょう。',
      relatedIds: ['attacca', 'fine', 'fermata'],
      pieces: [{ title: '交響曲第5番「運命」第1〜3楽章のトロンボーン（第4楽章で初登場）', composer: 'L. v. ベートーヴェン', point: '第1〜3楽章をずっと沈黙して待ち、第4楽章冒頭で爆発する歴史的名演出です。', youtubeId: '', searchQuery: 'Beethoven Symphony No 5 4th movement trombone entrance' }]
    },

    // === ドイツ語・フランス語（追加9語） ===
    {
      id: 'schnell',
      term: 'Schnell',
      reading: 'シュネル',
      lang: 'ドイツ語',
      category: 'テンポ',
      dictionaryMeaning: '速く（Allegro / Presto 相当）',
      originalWord: '独 schnell ＝「速い・素早い」',
      coreNuance: 'シューマン、ワーグナー、マーラーなどドイツ系作曲家が「Allegro」の代わりに用いた速度表示です。',
      composerDiffs: [
        { composer: 'シューマン・マーラー', note: 'So rasch wie möglich（できるだけ速く）や Sehr schnell（非常に速く）など細かく書き分けられる。' }
      ],
      bandTip: 'イタリア語の Allegro〜Presto に相当します。重厚なドイツ音楽の中でもキレと軽快さを失わないようにしましょう。',
      relatedIds: ['langsam', 'lebhaft', 'allegro'],
      pieces: [{ title: 'シューマン《交響曲》やR.シュトラウス管弦楽曲', composer: 'R. シューマン / R. シュトラウス', point: 'ドイツ語標語ならではの明快なスピード感が味わえます。', youtubeId: '', searchQuery: 'Schumann Symphony schnell' }]
    },
    {
      id: 'lebhaft',
      term: 'Lebhaft',
      reading: 'レープハフト',
      lang: 'ドイツ語',
      category: '発想・性格',
      dictionaryMeaning: '生き生きと、活発に（Vivace 相当）',
      originalWord: '独 Leben（生命・生きること）＋ -haft ＝「生命にあふれた」',
      coreNuance: 'イタリア語の Vivace と語源までそっくり！命が躍動するような活気と明るさを表します。',
      composerDiffs: [
        { composer: 'シューマン（交響曲第3番「ライン」第1楽章等）', note: 'Lebhaft の一語で、ライン川の雄大な流れと躍動感を表現した。' }
      ],
      bandTip: 'リズムの弾みと明るい音色を意識して、生命力いっぱいに演奏しましょう。',
      relatedIds: ['vivace', 'animato', 'schnell'],
      pieces: [{ title: '交響曲第3番「ライン」第1楽章（Lebhaft）', composer: 'R. シューマン', point: 'ホルンや金管が躍動する Lebhaft の名曲です。', youtubeId: '', searchQuery: 'Schumann Symphony No 3 Rhenish 1st movement Lebhaft' }]
    },
    {
      id: 'ruhig',
      term: 'Ruhig',
      reading: 'ルーイヒ',
      lang: 'ドイツ語',
      category: '発想・性格',
      dictionaryMeaning: '静かに、穏やかに（Tranquillo 相当）',
      originalWord: '独 Ruhe（安らぎ・静けさ）→ ruhig ＝「落ち着いた・静かな」',
      coreNuance: '心が静かに落ち着いている状態。マーラーの交響曲などで、激しい嵐のあとの深い安らぎを表すときによく登場します。',
      composerDiffs: [
        { composer: 'マーラー・ブラームス・ワーグナー', note: 'Ruhig fließend（静かに流れるように）の形で美しい緩徐旋律に使われる。' }
      ],
      bandTip: 'イタリア語の Tranquillo と同じ気持ちで、力みを抜いて穏やかに響かせましょう。',
      relatedIds: ['tranquillo', 'langsam', 'semplice'],
      pieces: [{ title: 'マーラー交響曲第4番 第3楽章（Ruhevoll＝安らかに満ちて）', composer: 'G. マーラー', point: '深い安らぎに包まれるドイツ音楽の静謐さです。', youtubeId: '', searchQuery: 'Mahler Symphony No 4 3rd movement Ruhevoll' }]
    },
    {
      id: 'ausdrucksvoll',
      term: 'Ausdrucksvoll',
      reading: 'アウスドルックスフォル',
      lang: 'ドイツ語',
      category: '発想・性格',
      dictionaryMeaning: '表情豊かに（Espressivo 相当）',
      originalWord: '独 Ausdruck（表現＝外へ押し出すこと）＋ voll（満ちた）',
      coreNuance: 'Espressivo をそのままドイツ語に訳したような言葉。内面から湧き上がる感情をいっぱいに込めて演奏する指示です。',
      composerDiffs: [
        { composer: 'マーラー・ワーグナー・R.シュトラウス', note: '深い心理描写や歌い込みを求める場面で頻出する。' }
      ],
      bandTip: 'フレーズの頂点に向かって息の濃さを増し、1音1音に想いを込めましょう。',
      relatedIds: ['espressivo', 'appassionato', 'langsam'],
      pieces: [{ title: 'R.シュトラウスやマーラーの抒情的な管楽器ソロ', composer: 'G. マーラー', point: '内面から溢れ出す表現力のお手本です。', youtubeId: '', searchQuery: 'Mahler Symphony ausdrucksvoll' }]
    },
    {
      id: 'mit-daempfer',
      term: 'Mit Dämpfer / Ohne Dämpfer',
      reading: 'ミット・デンプファー / オーネ・デンプファー',
      lang: 'ドイツ語',
      category: '発想・性格',
      dictionaryMeaning: '弱音器（ミュート）を付けて／外して',
      originalWord: '独 mit（〜と）／ohne（〜なしに）＋ Dämpfer（音を和らげるもの）',
      coreNuance: 'イタリア語の con sordino / senza sordino と同じ指示。ドイツ系作曲家（マーラー、ワーグナー、R.シュトラウス等）のスコアに出ます。',
      composerDiffs: [
        { composer: 'マーラー・R.シュトラウス', note: '金管のミュート音色を非常に巧みに使い、皮肉・神秘・遠景などを描き分けた。' }
      ],
      bandTip: '「Ohne Dämpfer」を見落とすとミュートを付けっぱなしにしてしまうので要注意！',
      relatedIds: ['con-sordino', 'avec-sourdine', 'misterioso'],
      pieces: [{ title: '交響詩《ティル・オイレンシュピーゲルの愉快ないたずら》', composer: 'R. シュトラウス', point: 'ミュートを使ったユーモラスで鮮やかな金管表現が聴けます。', youtubeId: '', searchQuery: 'Richard Strauss Till Eulenspiegel' }]
    },
    {
      id: 'doux',
      term: 'Doux / Doucement',
      reading: 'ドゥー / ドゥースマン',
      lang: 'フランス語',
      category: '発想・性格',
      dictionaryMeaning: '優しく、甘く、静かに（Dolce 相当）',
      originalWord: '仏 doux ＝「甘い・優しい・やわらかい」',
      coreNuance: 'イタリア語の Dolce と同語源。ドビュッシーやラヴェルの繊細な色彩感の中で、シルクのように柔らかい音色を求める言葉です。',
      composerDiffs: [
        { composer: 'ドビュッシー・ラヴェル・フォーレ', note: 'Très doux（とても優しく）の形で、溶け合うような透明な響きを指示する。' }
      ],
      bandTip: 'アタックの輪郭を完全に溶かし、息に包まれた柔らかなフランス風の音色を目指しましょう。',
      relatedIds: ['dolce', 'cedez', 'sotto-voce'],
      pieces: [{ title: '牧神の午後への前奏曲（Très doux）', composer: 'C. ドビュッシー', point: 'フルートソロから始まる夢のように柔らかい音色のお手本です。', youtubeId: '', searchQuery: 'Debussy Prelude to the Afternoon of a Faun' }]
    },
    {
      id: 'vif',
      term: 'Vif',
      reading: 'ヴィフ',
      lang: 'フランス語',
      category: 'テンポ',
      dictionaryMeaning: '活発に、生き生きと（Vivace 相当）',
      originalWord: '仏 vif ＝「生きている・鮮やかな・機敏な」',
      coreNuance: 'イタリア語の Vivace と同語源。フランス音楽ならではの小粋なキレと鮮やかさ、軽快なスピード感を表します。',
      composerDiffs: [
        { composer: 'ラヴェル・ドビュッシー・プーランク', note: '色彩がパッと弾けるような軽妙でシャープな快速楽章に使われる。' }
      ],
      bandTip: '重たく力まず、歯切れのよいタンギングと明るい音色で軽快に駆け抜けましょう。',
      relatedIds: ['vivace', 'leggiero', 'brillante'],
      pieces: [{ title: '弦楽四重奏曲 ヘ長調 第2楽章（Assez vif — Très rythmé）', composer: 'M. ラヴェル', point: '鮮やかで機敏なフランス風の快活さのお手本です。', youtubeId: '', searchQuery: 'Ravel String Quartet 2nd movement Assez vif' }]
    },
    {
      id: 'lent',
      term: 'Lent / Modéré',
      reading: 'ラン / モデレ',
      lang: 'フランス語',
      category: 'テンポ',
      dictionaryMeaning: '遅く（Lento）／中くらいの速さで（Moderato）',
      originalWord: '仏 lent（遅い）／ modéré（節度のある・ほどよい）',
      coreNuance: 'フランス語表記の定番テンポ。ドビュッシー、ラヴェル、サティ、フランス系吹奏楽作品で頻出します。',
      composerDiffs: [
        { composer: 'サティ・ドビュッシー・ラヴェル', note: 'サティの《ジムノペディ》は Lent et douloureux（遅く、悲しみを込めて）など詩的なフランス語指示で有名。' }
      ],
      bandTip: 'フランス音楽の Lent は重苦しく引きずらず、透明な響きと美しい色彩の変化を味わうのがコツです。',
      relatedIds: ['lento', 'moderato', 'cedez'],
      pieces: [{ title: 'ジムノペディ 第1番（Lent et douloureux）', composer: 'E. サティ', point: '透明で静謐なフランス風の緩徐テンポです。', youtubeId: '', searchQuery: 'Satie Gymnopedie No 1' }]
    },
    {
      id: 'avec-sourdine',
      term: 'Avec sourdine / Sans sourdine',
      reading: 'アヴェック・スルディーヌ / サン・スルディーヌ',
      lang: 'フランス語',
      category: '発想・性格',
      dictionaryMeaning: '弱音器（ミュート）を付けて／外して',
      originalWord: '仏 avec（〜とともに）／sans（〜なしに）＋ sourdine（弱音器）',
      coreNuance: 'イタリア語の con sordino、ドイツ語の mit Dämpfer にあたるフランス語表記。印象派の色彩豊かなオーケストレーションで多用されます。',
      composerDiffs: [
        { composer: 'ドビュッシー・ラヴェル', note: '木管・弦・金管のミュート音色をパレットの絵の具のように混ぜ合わせる手法が特徴。' }
      ],
      bandTip: 'ラヴェル編曲《展覧会の絵》やドビュッシー作品で頻出します。`Ôtez la sourdine`（ミュートを外して）もあわせて覚えておくと完璧です！',
      relatedIds: ['con-sordino', 'mit-daempfer', 'doux'],
      pieces: [{ title: '夜想曲より「祭り（Fêtes）」（遠くから近づくミュート付きトランペット）', composer: 'C. ドビュッシー', point: 'ミュートが生み出す幻想的な遠近感の名場面です。', youtubeId: '', searchQuery: 'Debussy Nocturnes Fetes muted trumpets' }]
    },
    {
      id: 'en-animant',
      term: 'En animant / En retenant',
      reading: 'アン・ナニマン / アン・ルトゥナン',
      lang: 'フランス語',
      category: '速度変化',
      dictionaryMeaning: 'だんだん生き生きと速く／だんだん引き止めて遅く',
      originalWord: '仏 animer（命を吹き込む・活気づける）／ retenir（引き止める）',
      coreNuance: 'イタリア語の animando（accelerando系）と ritenendo（ritardando系）に対応するフランス語の定番表現です。',
      composerDiffs: [
        { composer: 'ドビュッシー・ラヴェル・フォーレ', note: '自然な波の満ち引きのように、呼吸と連動した繊細なテンポ変化を求める。' }
      ],
      bandTip: '機械的にギアチェンジするのではなく、波が寄せては返すような滑らかなテンポのうねりを意識しましょう。',
      relatedIds: ['cedez', 'animato', 'ritenuto'],
      pieces: [{ title: '交響詩《海》または《ダフニスとクロエ》', composer: 'C. ドビュッシー / M. ラヴェル', point: '波のように自然なテンポの伸縮が体感できます。', youtubeId: '', searchQuery: 'Debussy La Mer orchestra' }]
    }
  ];

  return EXTRA_TERMS;
});
