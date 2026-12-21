/**
 * @fileoverview 吹奏楽コンクール 自由曲 探索ツール
 * 編成規模・グレード目安・バンドの強み・雰囲気・キーワードで定番自由曲を絞り込む。
 */
(function () {
  'use strict';

  /**
   * @typedef {{
   *   title: string,
   *   composer: string,
   *   sizes: string[],
   *   sizeLabel: string,
   *   grade: 'easy'|'mid'|'hard',
   *   gradeLabel: string,
   *   strengths: string[],
   *   moods: string[],
   *   moodLabel: string,
   *   desc: string,
   *   dbUrl?: string,
   *   ytQuery: string
   * }} ContestPiece
   */

  /** @type {ContestPiece[]} */
  const PIECES = [
    {
      title: '喜歌劇《メリー・ウィドウ》セレクション',
      composer: 'F. レハール ／ 鈴木英史 編曲',
      sizes: ['small', 'medium', 'large'],
      sizeLabel: '小〜大編成（版あり）',
      grade: 'mid',
      gradeLabel: '中〜上級（Grade 3.5〜4）',
      strengths: ['balance', 'woodwind'],
      moods: ['classic', 'lyrical', 'dramatic'],
      moodLabel: 'クラシック・オペレッタ',
      desc: 'ウィーンの華やかなワルツと名曲「ヴィリアの歌」、軽妙な行進曲が詰まった人気作。小編成版（YDAL-A01）と大編成版（YDAL-A02）があり幅広いバンドに対応。',
      dbUrl: '../../merry-widow-db/index.html',
      ytQuery: 'メリー・ウィドウ セレクション 鈴木英史 吹奏楽'
    },
    {
      title: 'アルメニアン・ダンス パートI',
      composer: 'A. リード',
      sizes: ['medium', 'large'],
      sizeLabel: '中〜大編成',
      grade: 'hard',
      gradeLabel: '上級（Grade 4.5〜5）',
      strengths: ['balance', 'brass', 'woodwind'],
      moods: ['folk', 'dramatic'],
      moodLabel: '民族調・壮大',
      desc: 'アルメニア民謡に基づく吹奏楽屈指の名曲。変拍子（5/8）の推進力と、中間の美しい歌心のコントラストでバンドの総合力が存分に発揮できます。',
      ytQuery: 'アルメニアン・ダンス パート1 リード 吹奏楽'
    },
    {
      title: 'エル・カミーノ・レアル',
      composer: 'A. リード',
      sizes: ['medium', 'large'],
      sizeLabel: '中〜大編成',
      grade: 'hard',
      gradeLabel: '上級（Grade 5）',
      strengths: ['brass', 'woodwind'],
      moods: ['folk', 'dramatic'],
      moodLabel: 'ラテン・情熱的',
      desc: 'スペインのフラメンコの熱気を詰め込んだラテン幻想曲。圧倒的な金管の迫力と木管の高速パッセージ、中間の甘美なホタが聴衆を釘付けにします。',
      ytQuery: 'エル・カミーノ・レアル リード 吹奏楽'
    },
    {
      title: '春の猟犬',
      composer: 'A. リード',
      sizes: ['medium', 'large'],
      sizeLabel: '中〜大編成',
      grade: 'hard',
      gradeLabel: '上級（Grade 4.5〜5）',
      strengths: ['woodwind', 'balance'],
      moods: ['dramatic', 'lyrical'],
      moodLabel: '疾走感・叙情',
      desc: '春を告げる爽快な冒頭から、中間の息を呑むほど美しいカンタービレへ。木管の機動性と金管の輝かしさをバランスよく披露できる名作。',
      ytQuery: '春の猟犬 リード 吹奏楽'
    },
    {
      title: 'たなばた（The Seventh Night of July）',
      composer: '酒井 格',
      sizes: ['medium', 'large'],
      sizeLabel: '中〜大編成',
      grade: 'mid',
      gradeLabel: '中〜上級（Grade 4）',
      strengths: ['balance', 'woodwind'],
      moods: ['story', 'lyrical'],
      moodLabel: '物語・ロマンチック',
      desc: '織姫と彦星の物語を描く日本の吹奏楽の金字塔。ユーフォニアムやアルトサックスのソロが光り、親しみやすい旋律で客席の心をつかみます。',
      ytQuery: 'たなばた 酒井格 吹奏楽'
    },
    {
      title: 'マードックからの最後の手紙',
      composer: '樽屋 雅徳',
      sizes: ['small', 'medium', 'large'],
      sizeLabel: '小〜大編成（版あり）',
      grade: 'mid',
      gradeLabel: '中〜上級（Grade 3.5〜4.5）',
      strengths: ['balance', 'woodwind'],
      moods: ['story', 'dramatic', 'folk'],
      moodLabel: '物語・アイリッシュ',
      desc: 'タイタニック号の一等航海士を題材にしたドラマチックな名曲。アイリッシュ風の軽快な場面から感動的なフィナーレまで、起伏に富んだ構成が魅力。',
      ytQuery: 'マードックからの最後の手紙 樽屋雅徳 吹奏楽'
    },
    {
      title: 'マゼランの未知なる大陸への挑戦',
      composer: '樽屋 雅徳',
      sizes: ['medium', 'large'],
      sizeLabel: '中〜大編成',
      grade: 'mid',
      gradeLabel: '中〜上級（Grade 4）',
      strengths: ['brass', 'balance'],
      moods: ['story', 'dramatic'],
      moodLabel: '冒険・壮大',
      desc: '大航海時代のロマンと荒波を描く迫力満点の作品。金管の力強いファンファーレと重厚なハーモニーが得意なバンドにぴったり。',
      ytQuery: 'マゼランの未知なる大陸への挑戦 樽屋雅徳 吹奏楽'
    },
    {
      title: '斐伊川に流るるクシナダ姫の涙',
      composer: '樽屋 雅徳',
      sizes: ['small', 'medium'],
      sizeLabel: '小〜中編成',
      grade: 'easy',
      gradeLabel: '初〜中級（Grade 3）',
      strengths: ['woodwind', 'few-perc', 'balance'],
      moods: ['folk', 'story', 'lyrical'],
      moodLabel: '和風・物語',
      desc: 'ヤマタノオロチ神話をモチーフにした小編成コンクールの大定番。少ない人数でも響きが充実しやすく、和の情緒と劇的な盛り上がりを作れます。',
      ytQuery: '斐伊川に流るるクシナダ姫の涙 樽屋雅徳'
    },
    {
      title: '梁塵秘抄〜熊野古道の幻想',
      composer: '福島 弘和',
      sizes: ['small', 'medium'],
      sizeLabel: '小〜中編成',
      grade: 'easy',
      gradeLabel: '初〜中級（Grade 3）',
      strengths: ['balance', 'few-perc'],
      moods: ['folk', 'story'],
      moodLabel: '和風・幻想的',
      desc: '平安時代の今様集を題材にした、小編成コンクールで圧倒的人気を誇る作品。日本の伝統的な音階と現代的な響きが美しく融合します。',
      ytQuery: '梁塵秘抄 熊野古道の幻想 福島弘和'
    },
    {
      title: 'ラッキードラゴン〜第五福竜丸の記憶',
      composer: '福島 弘和',
      sizes: ['medium', 'large'],
      sizeLabel: '中〜大編成',
      grade: 'mid',
      gradeLabel: '中〜上級（Grade 4）',
      strengths: ['balance', 'brass'],
      moods: ['story', 'dramatic', 'lyrical'],
      moodLabel: '物語・深い祈り',
      desc: '平和への祈りを込めた重厚なドラマ。静寂の表現から激しい葛藤、温かな希望のコラールまで、バンドの表現力を深く掘り下げられます。',
      ytQuery: 'ラッキードラゴン 福島弘和 吹奏楽'
    },
    {
      title: '大いなる約束の大地〜チンギス・ハーン',
      composer: '鈴木 英史',
      sizes: ['small', 'medium'],
      sizeLabel: '小〜中編成',
      grade: 'mid',
      gradeLabel: '中〜上級（Grade 3.5）',
      strengths: ['brass', 'balance', 'few-perc'],
      moods: ['folk', 'dramatic', 'story'],
      moodLabel: '草原・壮大',
      desc: '広大なモンゴル草原を駆け抜ける疾走感と雄大なメロディ。小編成でも迫力のあるサウンドが作りやすく、コンクールで映える定番曲。',
      ytQuery: '大いなる約束の大地 チンギス・ハーン 鈴木英史'
    },
    {
      title: '復興',
      composer: '保科 洋',
      sizes: ['medium', 'large'],
      sizeLabel: '中〜大編成',
      grade: 'hard',
      gradeLabel: '上級（Grade 4.5）',
      strengths: ['balance', 'brass', 'woodwind'],
      moods: ['dramatic', 'lyrical'],
      moodLabel: 'ドラマチック・希望',
      desc: '繊細な導入から力強い再生へと向かう感動の大作。保科洋ならではの緻密なエネルギー設計と豊かな和声のうねりを味わえます。',
      ytQuery: '復興 保科洋 吹奏楽'
    },
    {
      title: 'センチュリア',
      composer: 'J. スウェアリンジェン',
      sizes: ['small', 'medium'],
      sizeLabel: '小〜中編成',
      grade: 'easy',
      gradeLabel: '初〜中級（Grade 3）',
      strengths: ['balance', 'few-perc'],
      moods: ['dramatic', 'lyrical'],
      moodLabel: '王道序曲・爽快',
      desc: '吹奏楽の王道「急―緩―急」スタイルを学べる名序曲。無理のない音域でバンド全体が気持ちよく鳴り、初めてのコンクールにも最適。',
      ytQuery: 'センチュリア スウェアリンジェン 吹奏楽'
    },
    {
      title: 'インヴィクタ序曲',
      composer: 'J. スウェアリンジェン',
      sizes: ['small', 'medium'],
      sizeLabel: '小〜中編成',
      grade: 'easy',
      gradeLabel: '初〜中級（Grade 3）',
      strengths: ['brass', 'balance', 'few-perc'],
      moods: ['dramatic'],
      moodLabel: '力強い王道序曲',
      desc: '力強い打楽器と金管の掛け合いがカッコいい定番序曲。リズムのキレとハーモニーの充実感をバランスよく狙えます。',
      ytQuery: 'インヴィクタ序曲 スウェアリンジェン 吹奏楽'
    },
    {
      title: '吹奏楽のための第一組曲（変ホ長調）',
      composer: 'G. ホルスト',
      sizes: ['small', 'medium', 'large'],
      sizeLabel: '小〜大編成',
      grade: 'mid',
      gradeLabel: '中〜上級（Grade 3.5〜4）',
      strengths: ['balance', 'few-perc', 'brass'],
      moods: ['classic', 'dramatic'],
      moodLabel: '吹奏楽古典・王道',
      desc: 'シャコンヌ・インテルメッツォ・マーチの3楽章からなる吹奏楽の原点的名作。打楽器が少なめでも成立し、純粋な響きと音楽性で勝負できます。',
      ytQuery: 'ホルスト 吹奏楽のための第一組曲'
    },
    {
      title: '吹奏楽のための第二組曲（ヘ長調）',
      composer: 'G. ホルスト',
      sizes: ['small', 'medium', 'large'],
      sizeLabel: '小〜大編成',
      grade: 'mid',
      gradeLabel: '中〜上級（Grade 4）',
      strengths: ['woodwind', 'balance', 'few-perc'],
      moods: ['classic', 'folk'],
      moodLabel: 'イギリス民謡・軽快',
      desc: 'イギリス民謡の親しみやすさとユーモアが満載の名作。ユーフォニアムの活躍や、第4楽章の掛け合いなど、アンサンブルの楽しさが詰まっています。',
      ytQuery: 'ホルスト 吹奏楽のための第二組曲'
    },
    {
      title: '朝鮮民謡の主題による変奏曲',
      composer: 'J. B. チャンス',
      sizes: ['medium', 'large'],
      sizeLabel: '中〜大編成',
      grade: 'mid',
      gradeLabel: '中〜上級（Grade 4）',
      strengths: ['balance', 'woodwind', 'brass'],
      moods: ['folk', 'dramatic'],
      moodLabel: '変奏曲・多彩',
      desc: '民謡「アリラン」が次々と姿を変える名変奏曲。木管の繊細な変奏から重厚なフーガ・フィナーレまで、全パートに見せ場があります。',
      ytQuery: '朝鮮民謡の主題による変奏曲 チャンス'
    },
    {
      title: '交響的断章（Symphonic Movement）',
      composer: 'V. ネリベル',
      sizes: ['medium', 'large'],
      sizeLabel: '中〜大編成',
      grade: 'mid',
      gradeLabel: '中〜上級（Grade 4）',
      strengths: ['brass', 'balance'],
      moods: ['dramatic'],
      moodLabel: '緊張感・重厚',
      desc: '鋭いリズムと重厚な金管の響きが圧倒的な迫力を生む名作。少ない音数でも強烈なエネルギーを出せるため、金管・打楽器が強いバンドに最適。',
      ytQuery: '交響的断章 ネリベル 吹奏楽'
    },
    {
      title: '歌劇《トゥーランドット》より',
      composer: 'G. プッチーニ ／ 後藤洋 編曲',
      sizes: ['medium', 'large'],
      sizeLabel: '中〜大編成',
      grade: 'mid',
      gradeLabel: '中〜上級（Grade 4）',
      strengths: ['brass', 'balance'],
      moods: ['classic', 'dramatic', 'lyrical'],
      moodLabel: 'オペラ・壮麗',
      desc: '名アリア「誰も寝てはならぬ」を含む圧倒的なスケール感。歌心のあるレガートと、ホールを震わせるクライマックスの響きが魅力です。',
      ytQuery: 'トゥーランドット 後藤洋 吹奏楽'
    },
    {
      title: '歌劇《カヴァレリア・ルスティカーナ》より',
      composer: 'P. マスカーニ ／ 宍倉晃 編曲',
      sizes: ['medium', 'large'],
      sizeLabel: '中〜大編成',
      grade: 'mid',
      gradeLabel: '中〜上級（Grade 4）',
      strengths: ['woodwind', 'balance'],
      moods: ['classic', 'lyrical', 'dramatic'],
      moodLabel: 'オペラ・叙情',
      desc: '有名な「間奏曲」を中心に、イタリア・オペラの濃厚な歌心と劇的な情熱を味わえる名アレンジ。息の長いフレージングが得意なバンドに◎。',
      ytQuery: 'カヴァレリア・ルスティカーナ 宍倉晃 吹奏楽'
    },
    {
      title: 'バレエ音楽《シバの女王ベルキス》',
      composer: 'O. レスピーギ ／ 木村吉宏 編曲',
      sizes: ['large'],
      sizeLabel: '大編成',
      grade: 'hard',
      gradeLabel: '上級（Grade 5）',
      strengths: ['brass', 'woodwind', 'balance'],
      moods: ['classic', 'dramatic', 'folk'],
      moodLabel: 'エキゾチック・超大作',
      desc: '色彩豊かな管弦楽法と「戦いの踊り」の凄まじいエネルギーで知られるコンクールの王道大曲。大編成の豪華なサウンドを最大限に活かせます。',
      ytQuery: 'シバの女王ベルキス 吹奏楽 木村吉宏'
    },
    {
      title: '交響詩《ローマの松》より',
      composer: 'O. レスピーギ ／ 鈴木英史 編曲',
      sizes: ['large'],
      sizeLabel: '大編成',
      grade: 'hard',
      gradeLabel: '上級（Grade 5）',
      strengths: ['brass', 'balance'],
      moods: ['classic', 'dramatic', 'story'],
      moodLabel: '壮麗・フィナーレ圧巻',
      desc: '「アッピア街道の松」の荘厳なクレッシェンドは吹奏楽史に残る感動のフィナーレ。金管セクションの厚みとスタミナを存分に発揮できます。',
      ytQuery: 'ローマの松 鈴木英史 吹奏楽'
    },
    {
      title: '組曲《展覧会の絵》より',
      composer: 'M. ムソルグスキー ／ 高橋徹 編曲ほか',
      sizes: ['medium', 'large'],
      sizeLabel: '中〜大編成',
      grade: 'hard',
      gradeLabel: '上級（Grade 4.5〜5）',
      strengths: ['brass', 'balance'],
      moods: ['classic', 'story', 'dramatic'],
      moodLabel: '絵画描写・荘厳',
      desc: '「プロムナード」や「キエフの大門」など、多彩なキャラクターの描き分けが楽しい定番クラシック編曲。各パートのソロも豊富です。',
      ytQuery: '展覧会の絵 吹奏楽 コンクール'
    },
    {
      title: 'バレエ音楽《ダフニスとクロエ》第2組曲',
      composer: 'M. ラヴェル ／ 森田一浩 編曲ほか',
      sizes: ['large'],
      sizeLabel: '大編成',
      grade: 'hard',
      gradeLabel: '上級（Grade 5）',
      strengths: ['woodwind'],
      moods: ['classic', 'lyrical', 'dramatic'],
      moodLabel: '色彩美・木管圧巻',
      desc: '「夜明け」の極上のグラデーションとフルートの大ソロ、熱狂の「全員の踊り」。木管セクションの技巧と色彩感を極限まで引き出す名曲。',
      ytQuery: 'ダフニスとクロエ 第2組曲 吹奏楽'
    }
  ];

  const fSize = document.getElementById('f-size');
  const fGrade = document.getElementById('f-grade');
  const fStrength = document.getElementById('f-strength');
  const fMood = document.getElementById('f-mood');
  const fKeyword = document.getElementById('f-keyword');
  const hitCount = document.getElementById('hit-count');
  const repGrid = document.getElementById('rep-grid');
  const btnReset = document.getElementById('btn-reset');

  /**
   * 現在のフィルタ条件で曲一覧を絞り込み描画する
   */
  function render() {
    const size = fSize.value;
    const grade = fGrade.value;
    const strength = fStrength.value;
    const mood = fMood.value;
    const kw = fKeyword.value.trim().toLowerCase();

    const filtered = PIECES.filter((p) => {
      if (size !== 'all' && !p.sizes.includes(size)) return false;
      if (grade !== 'all' && p.grade !== grade) return false;
      if (strength !== 'all' && !p.strengths.includes(strength)) return false;
      if (mood !== 'all' && !p.moods.includes(mood)) return false;
      if (kw) {
        const hay = `${p.title} ${p.composer} ${p.desc} ${p.moodLabel}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    hitCount.textContent = `${filtered.length}件ヒット（全${PIECES.length}曲中）`;

    if (filtered.length === 0) {
      repGrid.innerHTML = '<div class="empty-state">条件に合う曲が見つかりませんでした。条件を少し広げて試してみてください！</div>';
      return;
    }

    repGrid.innerHTML = filtered.map((p) => {
      const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(p.ytQuery)}`;
      const dbLink = p.dbUrl
        ? `<a class="rep-link-btn rep-link-btn-primary" href="${p.dbUrl}">楽曲データベースを見る</a>`
        : '';
      return `
        <article class="rep-card">
          <div>
            <div class="rep-badges">
              <span class="rep-badge rep-badge-gold">${p.sizeLabel}</span>
              <span class="rep-badge">${p.gradeLabel}</span>
              <span class="rep-badge">${p.moodLabel}</span>
            </div>
            <h2 class="rep-title">${p.title}</h2>
            <p class="rep-composer">${p.composer}</p>
            <p class="rep-desc">${p.desc}</p>
          </div>
          <div class="rep-links">
            ${dbLink}
            <a class="rep-link-btn" href="${ytUrl}" target="_blank" rel="noopener">▶ YouTubeで参考演奏を探す</a>
          </div>
        </article>
      `;
    }).join('');
  }

  [fSize, fGrade, fStrength, fMood].forEach((el) => el.addEventListener('change', render));
  fKeyword.addEventListener('input', render);

  btnReset.addEventListener('click', () => {
    fSize.value = 'all';
    fGrade.value = 'all';
    fStrength.value = 'all';
    fMood.value = 'all';
    fKeyword.value = '';
    render();
  });

  render();
})();
