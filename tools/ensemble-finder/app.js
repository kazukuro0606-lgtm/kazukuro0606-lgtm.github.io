/**
 * @fileoverview アンサンブルコンテスト曲 探索ツール
 * 編成カテゴリ・人数・難易度目安・雰囲気・キーワードでアンコン定番曲を絞り込む。
 */
(function () {
  'use strict';

  /**
   * @typedef {{
   *   title: string,
   *   composer: string,
   *   group: string,
   *   groupLabel: string,
   *   players: '3'|'4'|'5'|'6-8',
   *   playersLabel: string,
   *   instrumentation: string,
   *   grade: 'easy'|'mid'|'hard',
   *   gradeLabel: string,
   *   moods: string[],
   *   moodLabel: string,
   *   desc: string,
   *   ytQuery: string
   * }} EnsemblePiece
   */

  /** @type {EnsemblePiece[]} */
  const PIECES = [
    {
      title: '金管五重奏曲 第1番 変ロ短調 Op.5',
      composer: 'V. エヴァルド',
      group: 'brass',
      groupLabel: '金管',
      players: '5',
      playersLabel: '5重奏',
      instrumentation: 'Trp×2, Hrn, Trb, Tuba',
      grade: 'mid',
      gradeLabel: '中〜上級',
      moods: ['classic', 'lyrical', 'brilliant'],
      moodLabel: 'ロマン派名曲',
      desc: '金管五重奏の永遠のスタンダード。ロマンチックな旋律と豊かな響きが魅力で、第1楽章や第3楽章の抜粋がアンコンで定番。',
      ytQuery: 'エヴァルド 金管五重奏曲 第1番'
    },
    {
      title: '金管五重奏曲 第1番 Op.73',
      composer: 'M. アーノルド',
      group: 'brass',
      groupLabel: '金管',
      players: '5',
      playersLabel: '5重奏',
      instrumentation: 'Trp×2, Hrn, Trb, Tuba',
      grade: 'hard',
      gradeLabel: '上級',
      moods: ['brilliant', 'rhythmic', 'classic'],
      moodLabel: 'スリリング・名作',
      desc: 'イギリスらしいウィットと華麗な掛け合いが光る傑作。第1楽章・第3楽章の疾走感は圧巻で、金管5人の技巧とアンサンブル力を存分に示せます。',
      ytQuery: 'アーノルド 金管五重奏曲 第1番'
    },
    {
      title: '戦いの組曲（Battle Suite）',
      composer: 'S. シャイト ／ P. ジョーンズ編ほか',
      group: 'brass',
      groupLabel: '金管',
      players: '5',
      playersLabel: '5重奏',
      instrumentation: 'Trp×2, Hrn, Trb, Tuba',
      grade: 'easy',
      gradeLabel: '初〜中級',
      moods: ['brilliant', 'classic'],
      moodLabel: 'バロック・華やか',
      desc: 'バロック期の祝祭的な響きが楽しい名曲。クリアなハーモニーと軽快な掛け合いで、中高生のはじめての金管五重奏にもおすすめ。',
      ytQuery: 'シャイト 戦いの組曲 金管五重奏'
    },
    {
      title: '第7旋法による8声のカンツォン 第2番',
      composer: 'G. ガブリエリ',
      group: 'brass',
      groupLabel: '金管',
      players: '6-8',
      playersLabel: '8重奏',
      instrumentation: '金管8重奏（2群の対話）',
      grade: 'mid',
      gradeLabel: '中〜上級',
      moods: ['brilliant', 'classic'],
      moodLabel: '荘厳・ステレオ効果',
      desc: 'ヴェネツィア楽派の華麗な複合唱スタイル。左右2グループによる立体的な掛け合いがホールに響き渡る金管八重奏の王道。',
      ytQuery: 'ガブリエリ 第7旋法による8声のカンツォン 金管八重奏'
    },
    {
      title: 'てぃーちてぃーる〜沖縄民謡による',
      composer: '高 昌帥',
      group: 'brass',
      groupLabel: '金管',
      players: '6-8',
      playersLabel: '8重奏',
      instrumentation: 'Trp×3, Hrn, Trb×2, Euph, Tuba（等）',
      grade: 'hard',
      gradeLabel: '上級',
      moods: ['rhythmic', 'brilliant'],
      moodLabel: '沖縄・熱狂的',
      desc: '沖縄の音階とエネルギッシュなリズムが炸裂する金管八重奏の大人気曲。中間の美しい歌と終盤の爆発的な盛り上がりが魅力。',
      ytQuery: 'てぃーちてぃーる 高昌帥 金管八重奏'
    },
    {
      title: 'テルプシコーレ舞曲集より',
      composer: 'M. プレトリウス ／ 八木澤教司 編ほか',
      group: 'brass',
      groupLabel: '金管',
      players: '6-8',
      playersLabel: '8重奏',
      instrumentation: '金管8重奏',
      grade: 'easy',
      gradeLabel: '初〜中級',
      moods: ['brilliant', 'classic'],
      moodLabel: 'ルネサンス・祝祭',
      desc: '華やかで親しみやすいルネサンス舞曲。無理のない音域で堂々とした響きを作りやすく、中高生バンドの定番レパートリー。',
      ytQuery: 'テルプシコーレ 金管八重奏'
    },
    {
      title: 'トロンボーン四重奏曲',
      composer: 'P. M. デュボワ',
      group: 'brass',
      groupLabel: '金管',
      players: '4',
      playersLabel: '4重奏',
      instrumentation: 'Trb×4（Tenor×3, Bass×1）',
      grade: 'mid',
      gradeLabel: '中〜上級',
      moods: ['classic', 'rhythmic', 'brilliant'],
      moodLabel: 'フランス風・洒落た響き',
      desc: 'フランス音楽らしいエスプリと軽快な掛け合いが楽しいトロンボーン四重奏の名曲。4本のブレンドと機敏なスライドワークが映えます。',
      ytQuery: 'デュボワ トロンボーン四重奏曲'
    },
    {
      title: '3つの小品（Trois Pièces Brèves）',
      composer: 'J. イベール',
      group: 'woodwind',
      groupLabel: '木管',
      players: '5',
      playersLabel: '5重奏',
      instrumentation: 'Fl, Ob, Cl, Hrn, Bsn',
      grade: 'hard',
      gradeLabel: '上級',
      moods: ['brilliant', 'classic', 'rhythmic'],
      moodLabel: 'フランス・洒脱',
      desc: '木管五重奏の代名詞とも言える名作。機知に富んだリズム、美しい第2楽章、軽妙なフィナーレと、5人のキャラクターが生き生きと輝きます。',
      ytQuery: 'イベール 3つの小品 木管五重奏'
    },
    {
      title: '3つの船乗りの歌（Three Shanties）',
      composer: 'M. アーノルド',
      group: 'woodwind',
      groupLabel: '木管',
      players: '5',
      playersLabel: '5重奏',
      instrumentation: 'Fl, Ob, Cl, Hrn, Bsn',
      grade: 'mid',
      gradeLabel: '中〜上級',
      moods: ['rhythmic', 'brilliant'],
      moodLabel: 'ユーモア・軽快',
      desc: 'イギリスの船乗り歌を題材にしたユーモア満点の木管五重奏。おどけた掛け合いや抒情的な中間楽章で会場を笑顔にできます。',
      ytQuery: 'アーノルド 3つの船乗りの歌 木管五重奏'
    },
    {
      title: '木管五重奏曲 ト短調',
      composer: 'P. タファネル',
      group: 'woodwind',
      groupLabel: '木管',
      players: '5',
      playersLabel: '5重奏',
      instrumentation: 'Fl, Ob, Cl, Hrn, Bsn',
      grade: 'hard',
      gradeLabel: '上級',
      moods: ['classic', 'lyrical'],
      moodLabel: 'ロマン派・流麗',
      desc: 'ロマン派木管五重奏の最高峰。情熱的なメロディと流麗なパッセージが交錯し、木管ならではの繊細な歌心を存分に発揮できます。',
      ytQuery: 'タファネル 木管五重奏曲'
    },
    {
      title: 'ディヴェルティメント（クラリネット四重奏）',
      composer: 'A. ウール',
      group: 'clarinet',
      groupLabel: 'クラリネット',
      players: '4',
      playersLabel: '4重奏',
      instrumentation: 'B♭Cl×3, Bass Cl',
      grade: 'hard',
      gradeLabel: '上級',
      moods: ['rhythmic', 'classic'],
      moodLabel: 'スリリング・定番',
      desc: 'クラリネット四重奏の王道中の王道。バスクラリネットの機動力と3本のB♭クラリネットの鋭い対話が最高にカッコいい名作。',
      ytQuery: 'ウール ディヴェルティメント クラリネット四重奏'
    },
    {
      title: 'スリー・ラテン・ダンス',
      composer: 'P. ハイケティック ／ 編曲版ほか',
      group: 'clarinet',
      groupLabel: 'クラリネット',
      players: '4',
      playersLabel: '4重奏',
      instrumentation: 'B♭Cl×3, Bass Cl（等）',
      grade: 'mid',
      gradeLabel: '中〜上級',
      moods: ['rhythmic', 'brilliant'],
      moodLabel: 'ラテン・ノリ抜群',
      desc: 'リズミカルで華やかなラテン系アンサンブル。クラリネットの軽快なタンギングとグルーヴ感で、聴き映え抜群のステージに。',
      ytQuery: 'クラリネット四重奏 ラテン ダンス アンコン'
    },
    {
      title: 'サクソフォン四重奏曲 変ロ長調 Op.109',
      composer: 'A. グラズノフ',
      group: 'sax',
      groupLabel: 'サックス',
      players: '4',
      playersLabel: '4重奏',
      instrumentation: 'S.Sax, A.Sax, T.Sax, B.Sax',
      grade: 'hard',
      gradeLabel: '上級',
      moods: ['classic', 'lyrical'],
      moodLabel: '重厚・ロマン派',
      desc: 'サックス四重奏の古典的傑作。弦楽四重奏のような深い響きと豊かな歌心、華麗なフィナーレまで王道の魅力が詰まっています。',
      ytQuery: 'グラズノフ サクソフォン四重奏曲'
    },
    {
      title: 'サクソフォン四重奏曲（Quatuor）',
      composer: 'A. デザンクロ',
      group: 'sax',
      groupLabel: 'サックス',
      players: '4',
      playersLabel: '4重奏',
      instrumentation: 'S.Sax, A.Sax, T.Sax, B.Sax',
      grade: 'hard',
      gradeLabel: '上級',
      moods: ['lyrical', 'rhythmic', 'classic'],
      moodLabel: 'フランス近代・劇的',
      desc: 'フランス近代の洗練されたハーモニーと圧倒的な緊張感が特徴の名作。高度なアンサンブル力を試したい上級チームに人気。',
      ytQuery: 'デザンクロ サクソフォン四重奏曲'
    },
    {
      title: '笛吹きの休日（Flûtes en vacances）',
      composer: 'J. カステレード',
      group: 'flute',
      groupLabel: 'フルート',
      players: '4',
      playersLabel: '4重奏',
      instrumentation: 'Fl×4（一部3重奏抜粋可）',
      grade: 'mid',
      gradeLabel: '中〜上級',
      moods: ['lyrical', 'brilliant', 'classic'],
      moodLabel: '爽やか・フランス',
      desc: 'フルート四重奏の定番名曲。のびやかな牧歌調から軽快な舞曲まで、フルートの透明な響きと軽やかな表現が存分に活きます。',
      ytQuery: 'カステレード 笛吹きの休日 フルート四重奏'
    },
    {
      title: '夏山の一日（Jour d\'été à la montagne）',
      composer: 'E. ボザ',
      group: 'flute',
      groupLabel: 'フルート',
      players: '4',
      playersLabel: '4重奏',
      instrumentation: 'Fl×4',
      grade: 'hard',
      gradeLabel: '上級',
      moods: ['lyrical', 'classic'],
      moodLabel: '情景描写・透明感',
      desc: '山の朝・せせらぎ・森の歌・ロンドの4楽章で自然を描く名曲。繊細な音色変化と4本の完璧な音程が光ります。',
      ytQuery: 'ボザ 夏山の一日 フルート四重奏'
    },
    {
      title: '猫（Chats）',
      composer: 'M. ベルトミュー',
      group: 'flute',
      groupLabel: 'フルート',
      players: '4',
      playersLabel: '4重奏',
      instrumentation: 'Fl×4',
      grade: 'easy',
      gradeLabel: '初〜中級',
      moods: ['rhythmic', 'brilliant'],
      moodLabel: 'コミカル・愛らしい',
      desc: 'さまざまな猫の仕草を描くユーモラスな組曲。キャラクターの描き分けが楽しく、中高生のフルート四重奏で大人気。',
      ytQuery: 'ベルトミュー 猫 フルート四重奏'
    },
    {
      title: 'マリンバ・スピリチュアル',
      composer: '三木 稔',
      group: 'perc',
      groupLabel: '打楽器',
      players: '4',
      playersLabel: '4重奏',
      instrumentation: 'Marimba Solo + Perc×3',
      grade: 'hard',
      gradeLabel: '上級',
      moods: ['rhythmic', 'brilliant'],
      moodLabel: '圧巻・和の魂',
      desc: 'マリンバ独奏と3人の打楽器が織りなす日本が誇る傑作。静謐なレクイエムから熱狂的なリズムの奔流へと向かう構成は鳥肌もの。',
      ytQuery: 'マリンバ・スピリチュアル 三木稔'
    },
    {
      title: 'ブレーメンの音楽隊（フレキシブル）',
      composer: '広瀬 勇人',
      group: 'flex',
      groupLabel: '管楽・フレキシブル',
      players: '4',
      playersLabel: '4重奏（＋打楽器任意）',
      instrumentation: 'フレキシブル4重奏（木管・金管混成OK）',
      grade: 'easy',
      gradeLabel: '初〜中級',
      moods: ['brilliant', 'lyrical'],
      moodLabel: '物語・親しみやすい',
      desc: '楽器の組み合わせを自由に選べるフレキシブル編成の大定番。小編成バンドや異楽器メンバーでも楽しく物語を表現できます。',
      ytQuery: 'ブレーメンの音楽隊 広瀬勇人 フレキシブル'
    },
    {
      title: '文明開化の鐘（フレキシブル）',
      composer: '高橋 宏樹',
      group: 'flex',
      groupLabel: '管楽・フレキシブル',
      players: '5',
      playersLabel: '5重奏（〜7重奏版あり）',
      instrumentation: 'フレキシブル管楽・打楽器',
      grade: 'easy',
      gradeLabel: '初〜中級',
      moods: ['brilliant', 'rhythmic'],
      moodLabel: '和洋折衷・華やか',
      desc: '明治の華やかな息吹を感じる和洋折衷の人気曲。フレキシブル版なら部内の余りメンバーや混成チームでも聴き映え抜群！',
      ytQuery: '文明開化の鐘 高橋宏樹 アンサンブル'
    }
  ];

  const fGroup = document.getElementById('f-group');
  const fPlayers = document.getElementById('f-players');
  const fGrade = document.getElementById('f-grade');
  const fMood = document.getElementById('f-mood');
  const fKeyword = document.getElementById('f-keyword');
  const hitCount = document.getElementById('hit-count');
  const repGrid = document.getElementById('rep-grid');
  const btnReset = document.getElementById('btn-reset');

  /**
   * 絞り込み結果を描画する
   */
  function render() {
    const group = fGroup.value;
    const players = fPlayers.value;
    const grade = fGrade.value;
    const mood = fMood.value;
    const kw = fKeyword.value.trim().toLowerCase();

    const filtered = PIECES.filter((p) => {
      if (group !== 'all' && p.group !== group) return false;
      if (players !== 'all' && p.players !== players) return false;
      if (grade !== 'all' && p.grade !== grade) return false;
      if (mood !== 'all' && !p.moods.includes(mood)) return false;
      if (kw) {
        const hay = `${p.title} ${p.composer} ${p.instrumentation} ${p.desc} ${p.groupLabel}`.toLowerCase();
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
      return `
        <article class="rep-card">
          <div>
            <div class="rep-badges">
              <span class="rep-badge rep-badge-gold">${p.groupLabel}・${p.playersLabel}</span>
              <span class="rep-badge">${p.gradeLabel}</span>
              <span class="rep-badge">${p.moodLabel}</span>
            </div>
            <h2 class="rep-title">${p.title}</h2>
            <p class="rep-composer">${p.composer}</p>
            <p class="rep-inst">編成目安：${p.instrumentation}</p>
            <p class="rep-desc">${p.desc}</p>
          </div>
          <div class="rep-links">
            <a class="rep-link-btn" href="${ytUrl}" target="_blank" rel="noopener">▶ YouTubeで参考演奏を探す</a>
          </div>
        </article>
      `;
    }).join('');
  }

  [fGroup, fPlayers, fGrade, fMood].forEach((el) => el.addEventListener('change', render));
  fKeyword.addEventListener('input', render);

  btnReset.addEventListener('click', () => {
    fGroup.value = 'all';
    fPlayers.value = 'all';
    fGrade.value = 'all';
    fMood.value = 'all';
    fKeyword.value = '';
    render();
  });

  render();
})();
