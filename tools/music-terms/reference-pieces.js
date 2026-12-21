/**
 * @file reference-pieces.js
 * @description 各音楽用語に対応する参考演奏（名曲・聴きどころ・YouTube連携）データベース
 *
 * 運用メモ:
 * - youtubeId に YouTube の動画ID（例: "dQw4w9WgXcQ"）を入れると、
 *   build-pages.js 実行時に自動で YouTube 公式埋め込みプレイヤーが生成されます。
 * - youtubeId が空文字のときは、安全に「YouTube で参考演奏を検索」ボタンが表示されます。
 *
 * @typedef {Object} ReferencePiece
 * @property {string} title - 曲名・楽章
 * @property {string} composer - 作曲家名
 * @property {string} point - この用語がどう活きているかの聴きどころ
 * @property {string} youtubeId - 埋め込み用 YouTube 動画ID（任意）
 * @property {string} searchQuery - YouTube 検索用クエリ
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ReferencePieces = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /** @type {Record<string, ReferencePiece[]>} */
  const REFERENCE_PIECES = {
    allegro: [
      {
        title: 'アイネ・クライネ・ナハトムジーク K.525 第1楽章（Allegro）',
        composer: 'W. A. モーツァルト',
        point: '古典派らしい「明るく弾む快活さ」。重くならず軽やかに前へ進む Allegro のお手本です。',
        youtubeId: '',
        searchQuery: 'Mozart Eine kleine Nachtmusik 1st movement Allegro'
      },
      {
        title: '交響曲第5番 ハ短調「運命」第1楽章（Allegro con brio）',
        composer: 'L. v. ベートーヴェン',
        point: '同じ Allegro でも con brio が付くことで、陽気さではなく激しい推進力と緊迫感に変わります。',
        youtubeId: '',
        searchQuery: 'Beethoven Symphony No 5 1st movement Allegro con brio'
      }
    ],
    allegretto: [
      {
        title: '交響曲第7番 イ長調 第2楽章（Allegretto）',
        composer: 'L. v. ベートーヴェン',
        point: '有名な厳粛な行進曲。「遅くしすぎず、一定の歩みで前へ進める」ための Allegretto です。',
        youtubeId: '',
        searchQuery: 'Beethoven Symphony No 7 2nd movement Allegretto'
      }
    ],
    andante: [
      {
        title: '交響曲第5番 ホ短調 第2楽章（Andante cantabile）',
        composer: 'P. I. チャイコフスキー',
        point: 'ホルンソロで有名な名旋律。ゆったり歌い込みながらも歩みが止まらない Andante です。',
        youtubeId: '',
        searchQuery: 'Tchaikovsky Symphony No 5 2nd movement Andante cantabile'
      }
    ],
    adagio: [
      {
        title: '弦楽のためのアダージョ（Adagio for Strings）',
        composer: 'S. バーバー',
        point: '深い呼吸と長いフレーズでじわじわと感情が高まる、現代でも最も有名な Adagio の一つです。',
        youtubeId: '',
        searchQuery: 'Samuel Barber Adagio for Strings'
      }
    ],
    largo: [
      {
        title: '交響曲第9番「新世界より」第2楽章（Largo）',
        composer: 'A. ドヴォルザーク',
        point: 'イングリッシュホルンの名旋律。金管のコラール冒頭も含め、幅広さと温かさが際立ちます。',
        youtubeId: '',
        searchQuery: 'Dvorak Symphony No 9 2nd movement Largo'
      },
      {
        title: '歌劇《セルセ》より「オンブラ・マイ・フ」（Larghetto / 通称ヘンデルのラルゴ）',
        composer: 'G. F. ヘンデル',
        point: 'バロック時代の「堂々とした広がり」を体感できる名曲です。',
        youtubeId: '',
        searchQuery: 'Handel Ombra mai fu Largo'
      }
    ],
    lento: [
      {
        title: '24の前奏曲 Op.28 第4番 ホ短調（Largo / 緩徐表現の比較）および練習曲「別れの曲」（Lento ma non troppo）',
        composer: 'F. ショパン',
        point: '「別れの曲」では Lento ma non troppo（遅く、しかし遅すぎず）という絶妙な静けさが味わえます。',
        youtubeId: '',
        searchQuery: 'Chopin Etude Op 10 No 3 Lento ma non troppo'
      }
    ],
    moderato: [
      {
        title: '組曲《展覧会の絵》プロムナード（Allegro giusto, nel modo russico / 歩みの節度）',
        composer: 'M. ムソルグスキー（ラヴェル編曲）',
        point: 'トランペットのソロで始まる堂々とした歩み。速すぎず遅すぎない節度感が活きています。',
        youtubeId: '',
        searchQuery: 'Mussorgsky Pictures at an Exhibition Promenade brass'
      }
    ],
    presto: [
      {
        title: '交響曲第9番「合唱付き」第2楽章（Molto vivace — Presto）',
        composer: 'L. v. ベートーヴェン',
        point: '1小節を大きな1拍で捉える圧倒的なスピード感とキレを体感できます。',
        youtubeId: '',
        searchQuery: 'Beethoven Symphony No 9 2nd movement Presto'
      }
    ],
    vivace: [
      {
        title: 'ハンガリー舞曲 第5番（Allegro — Vivace）',
        composer: 'J. ブラームス',
        point: '場面が切り替わった瞬間の弾けるような生命力とテンポの躍動が分かりやすい名曲です。',
        youtubeId: '',
        searchQuery: 'Brahms Hungarian Dance No 5 Vivace'
      }
    ],
    grave: [
      {
        title: 'ピアノ・ソナタ第8番「悲愴」第1楽章 冒頭（Grave）',
        composer: 'L. v. ベートーヴェン',
        point: '重い和音と付点リズムによる劇的で荘厳な序奏。Grave の「重力感」の代名詞です。',
        youtubeId: '',
        searchQuery: 'Beethoven Piano Sonata No 8 Pathetique 1st movement Grave'
      }
    ],
    ritardando: [
      {
        title: 'アルメニアン・ダンス パート1（終止部・場面転換の rit.）',
        composer: 'A. リード',
        point: '吹奏楽の超名曲。フレーズの終わりに計画的にブレーキをかけて次の場面へ繋ぐお手本です。',
        youtubeId: '',
        searchQuery: 'Alfred Reed Armenian Dances Part 1 wind band'
      }
    ],
    rallentando: [
      {
        title: '組曲《惑星》より「木星」中間部コラールの終わり',
        composer: 'G. ホルスト',
        point: '力強い歌のあとに自然に力が抜けてやわらかく収束していく減速感が印象的です。',
        youtubeId: '',
        searchQuery: 'Holst The Planets Jupiter middle section'
      }
    ],
    allargando: [
      {
        title: 'エル・カミーノ・レアル（終盤クライマックスの Allargando）',
        composer: 'A. リード',
        point: '音量を落とさずスケールをぐっと広げながら圧倒的なフィナーレを作る吹奏楽の定番です。',
        youtubeId: '',
        searchQuery: 'Alfred Reed El Camino Real wind band'
      }
    ],
    accelerando: [
      {
        title: '歌劇《ウィリアム・テル》序曲 フィナーレ（または《山の魔王の宮殿にて》）',
        composer: 'E. グリーグ（《ペール・ギュント》より）',
        point: '《山の魔王の宮殿にて》は曲全体を通してクレッシェンド＋アッチェレランドで興奮を高めていく最高のお手本です。',
        youtubeId: '',
        searchQuery: 'Grieg In the Hall of the Mountain King accelerando'
      }
    ],
    rubato: [
      {
        title: 'ノクターン（夜想曲）第2番 変ホ長調 Op.9-2',
        composer: 'F. ショパン',
        point: '伴奏の流れを保ちながら、メロディが呼吸するように伸び縮みする Rubato の定番曲です。',
        youtubeId: '',
        searchQuery: 'Chopin Nocturne Op 9 No 2 rubato'
      }
    ],
    'a-tempo': [
      {
        title: '歌劇《カヴァレリア・ルスティカーナ》間奏曲',
        composer: 'P. マスカーニ',
        point: '歌い込んで少し揺らしたあと、スッと元のテンポ（a tempo）へ戻る自然な呼吸が学べます。',
        youtubeId: '',
        searchQuery: 'Mascagni Cavalleria Rusticana Intermezzo'
      }
    ],
    subito: [
      {
        title: '交響曲第5番「運命」や第9番の劇的な subito p',
        composer: 'L. v. ベートーヴェン',
        point: '盛り上げきった直後に一瞬で静寂へ落とす、ベートーヴェン特有のドラマチックな対比です。',
        youtubeId: '',
        searchQuery: 'Beethoven Symphony No 5 subito piano'
      }
    ],
    sforzando: [
      {
        title: '交響曲第3番「英雄」第1楽章（不規則な拍の sfz）',
        composer: 'L. v. ベートーヴェン',
        point: '弱拍に鋭い sfz を置くことで、聴き手の予想を裏切る強烈なエネルギーを生んでいます。',
        youtubeId: '',
        searchQuery: 'Beethoven Symphony No 3 Eroica 1st movement'
      }
    ],
    fp: [
      {
        title: '吹奏楽のための第1組曲 変ホ長調 第1楽章「シャコンヌ」',
        composer: 'G. ホルスト',
        point: '金管の重厚な響きと、fp からのクレッシェンドによる立体的な音量変化が学べます。',
        youtubeId: '',
        searchQuery: 'Holst First Suite in E-flat Chaconne wind band'
      }
    ],
    morendo: [
      {
        title: '交響曲第6番「悲愴」第4楽章 終結部',
        composer: 'P. I. チャイコフスキー',
        point: '低弦の響きが文字通り息絶えるように無音へ溶けていく、歴史上もっとも有名な消えゆく終結です。',
        youtubeId: '',
        searchQuery: 'Tchaikovsky Symphony No 6 4th movement ending'
      }
    ],
    crescendo: [
      {
        title: 'ボレロ（曲全体を使った巨大なクレッシェンド）',
        composer: 'M. ラヴェル',
        point: '前半はじっと我慢し、楽器を重ねながら最後まで伸び続ける理想的なクレッシェンド構成です。',
        youtubeId: '',
        searchQuery: 'Ravel Bolero orchestra'
      }
    ],
    diminuendo: [
      {
        title: '組曲《惑星》より「海王星」終結部',
        composer: 'G. ホルスト',
        point: '宇宙の彼方へ遠ざかっていくような、息のコントロールが光る美しいディミヌエンドです。',
        youtubeId: '',
        searchQuery: 'Holst The Planets Neptune ending'
      }
    ],
    dolce: [
      {
        title: '歌劇《トゥーランドット》より「誰も寝てはならぬ」／吹奏楽アレンジ',
        composer: 'G. プッチーニ',
        point: '温かく包み込むようなイタリア的な甘い音色（Dolce）のイメージを掴むのにぴったりです。',
        youtubeId: '',
        searchQuery: 'Puccini Nessun Dorma wind band'
      }
    ],
    cantabile: [
      {
        title: 'パガニーニの主題による狂詩曲 第18変奏（Andante cantabile）',
        composer: 'S. ラフマニノフ',
        point: '楽器が人間の声のように朗々と歌い上げる、究極の Cantabile を体感できます。',
        youtubeId: '',
        searchQuery: 'Rachmaninoff Rhapsody on a Theme of Paganini Variation 18'
      }
    ],
    espressivo: [
      {
        title: '交響曲第3番 ヘ長調 第3楽章（Poco allegretto）',
        composer: 'J. ブラームス',
        point: 'チェロやホルンが内面から絞り出すように歌う、深い Espressivo の名旋律です。',
        youtubeId: '',
        searchQuery: 'Brahms Symphony No 3 3rd movement'
      }
    ],
    maestoso: [
      {
        title: '行進曲《威風堂々》第1番（トリオ再現部の Maestoso）',
        composer: 'E. エルガー',
        point: '気品と堂々たるスケール感を持つ、まさに Maestoso（威厳をもって）の代表曲です。',
        youtubeId: '',
        searchQuery: 'Elgar Pomp and Circumstance March No 1'
      }
    ],
    animato: [
      {
        title: '喜歌劇《軽騎兵》序曲（ファンファーレ後の Animato / 軽快な展開）',
        composer: 'F. v. スッペ',
        point: '音楽に一気に命が吹き込まれて駆け出すような、前向きなエネルギーが感じられます。',
        youtubeId: '',
        searchQuery: 'Suppe Light Cavalry Overture'
      }
    ],
    scherzando: [
      {
        title: '交響的物語《ピーターと狼》',
        composer: 'S. プロコフィエフ',
        point: '各楽器のキャラクターがユーモラスに掛け合う、遊び心あふれる Scherzando のお手本です。',
        youtubeId: '',
        searchQuery: 'Prokofiev Peter and the Wolf orchestra'
      }
    ],
    langsam: [
      {
        title: '交響曲第5番 嬰ハ短調 第4楽章「アダージェット」（Sehr langsam）',
        composer: 'G. マーラー',
        point: 'マーラーがドイツ語で「非常にゆっくりと」と指示した、深い祈りと愛に満ちた名楽章です。',
        youtubeId: '',
        searchQuery: 'Mahler Symphony No 5 Adagietto Sehr langsam'
      }
    ],
    cedez: [
      {
        title: 'ベルガマスク組曲より「月の光」（Un peu cédez 等）',
        composer: 'C. ドビュッシー',
        point: '強くブレーキを踏むのではなく、そっと身を引くように時間がたわむフランス音楽の粋が聴けます。',
        youtubeId: '',
        searchQuery: 'Debussy Clair de Lune'
      }
    ]
  };

  return REFERENCE_PIECES;
});
