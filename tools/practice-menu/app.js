/**
 * @fileoverview 今日の練習メニュー自動ジェネレーター（お試し版）
 * 楽器グループ×持ち時間×テーマから、合計時間がぴったり一致する実践メニューを生成する。
 */
(function () {
  'use strict';

  /** @typedef {{ phase: string, title: string, tip: string, weight: number }} MenuTemplate */

  /** 楽器別ウォームアップ */
  const WARMUP = {
    'low-brass': {
      phase: 'ウォームアップ',
      title: 'ブレス＆マウスピース・バズィング〜中音域ロングトーン',
      tip: '力まず深い息を吸って、B〜Fあたりの中音域を豊かな響きで8拍ずつ伸ばす。喉を開けて「ホー」の口で。'
    },
    'high-brass': {
      phase: 'ウォームアップ',
      title: 'ブレス＆リラックス・ロングトーン（中低音スタート）',
      tip: 'いきなり高音を出さず、楽に出る中音域から半音ずつ下へ降りて、唇を慣らす。'
    },
    woodwind: {
      phase: 'ウォームアップ',
      title: 'ロングトーン（チューナーなし→あり）＆リード／アンブシュア調整',
      tip: 'まずは耳で真っ直ぐな息の流れを確認し、そのあとチューナーで音程のクセを軽くチェック。'
    },
    perc: {
      phase: 'ウォームアップ',
      title: 'シングルストローク＆リバウンド確認（♩=60→90）',
      tip: '手首や指を固めず、スティックの自然な跳ね返りを活かして左右の音質・高さを揃える。'
    }
  };

  /** テーマ別・基礎メニュー（2項目） */
  const FOCUS_DRILLS = {
    balance: {
      'low-brass': [
        { phase: '基礎①', title: 'リップスラー（倍音移動）＆タンギング基礎', tip: '息のスピードを保ったまま滑らかに移動。スライド・ピストンのタイミングを息と一致させる。' },
        { phase: '基礎②', title: '長音階（B・Es・F・As）スラー＆スタッカート', tip: '各調の響きの違いを感じながら、音程と音色を均一に揃える。' }
      ],
      'high-brass': [
        { phase: '基礎①', title: 'リップスラー＆柔軟性トレーニング', tip: '口を締めすぎず、舌の位置（アー→イー）と息のスピードで倍音を滑らかにつなぐ。' },
        { phase: '基礎②', title: 'メジャースケール＆アルペジオ（発音の粒揃え）', tip: 'ソフトタンギングと明確なアタックの両方をテンポ♩=80〜100で丁寧に確認。' }
      ],
      woodwind: [
        { phase: '基礎①', title: '半音階・レジスター跨ぎの滑らかな連結', tip: '音域が切り替わる手前から息の支えを先回りして準備し、音色の段差をなくす。' },
        { phase: '基礎②', title: 'スケール＆アーティキュレーション（2つスラー2つ切る等）', tip: '指と舌のタイミングをメトロノームで揃える。' }
      ],
      perc: [
        { phase: '基礎①', title: 'ルーディメンツ（ダブルストローク／パラディドル）', tip: 'アクセントとタップの高さの差をはっきりつけ、脱力して粒を揃える。' },
        { phase: '基礎②', title: 'スケール・アルペジオ（マレット）またはロール持続練習', tip: '音量のグラデーション（pp〜ff）をコントロールする。' }
      ]
    },
    tone: {
      'low-brass': [
        { phase: '音色特化①', title: 'リミントン系ロングトーン（半音下降＋音色統一）', tip: '1音目の豊かな響きを次の音へそのまま引き継ぐイメージ。倍音が鳴っているか耳で聴く。' },
        { phase: '音色特化②', title: 'ペダルトーン〜低音域の息の通り道チェック', tip: '低い音をたっぷり鳴らすと中〜高音域の響きも一気に広がる。' }
      ],
      'high-brass': [
        { phase: '音色特化①', title: 'クレッシェンド・デクレッシェンド（メッサ・ディ・ヴォーチェ）', tip: 'p→f→p で音程がぶら下がったり音色が硬くならないよう、息のスピードを一定に保つ。' },
        { phase: '音色特化②', title: 'スロー・メロディ（歌うエチュード／コラール）', tip: '言葉をつけて歌うようにフレーズの頂点と語尾の処理を丁寧に行う。' }
      ],
      woodwind: [
        { phase: '音色特化①', title: '音域別ロングトーン（p〜fのダイナミクス変化）', tip: '弱奏でも音が痩せないよう、息の圧力を保ったまま柔らかい音色を作る。' },
        { phase: '音色特化②', title: 'スラーによる跳躍練習（5度・オクターブ）', tip: '高い音へ飛んでも喉を締めず、響きの空間を広く保つ。' }
      ],
      perc: [
        { phase: '音色特化①', title: '打点とマレット選びによる音色研究', tip: 'ヘッドの中心・エッジ、鍵盤の叩く位置で響きがどう変わるか耳で聴き比べる。' },
        { phase: '音色特化②', title: 'pp〜ff のロール・クレッシェンド練習', tip: '粒が見えず、滑らかな響きの帯になるスピードを探る。' }
      ]
    },
    pitch: {
      'low-brass': [
        { phase: '音程特化①', title: 'ドローン（持続音）に合わせた純正律3度・5度合わせ', tip: 'うなり（ビート）がスッと消えるポイントを耳とスライド／リップで探す。' },
        { phase: '音程特化②', title: '自分の楽器の音程クセ表チェック（特に高音・替え指）', tip: '上がりやすい音・下がりやすい音を把握し、ポジションや息で即補正できるようにする。' }
      ],
      'high-brass': [
        { phase: '音程特化①', title: 'ドローン音に合わせた長3度（-14ct）・完全5度（+2ct）練習', tip: 'チューナーを見続けず、まず耳でうなりを消してから答え合わせする。' },
        { phase: '音程特化②', title: '替え指・トリガー（抜差管）の調整確認', tip: '1+3番管や1+2+3番管など上がりやすい運指の補正を習慣化。' }
      ],
      woodwind: [
        { phase: '音程特化①', title: 'ドローンに合わせた主要三和音の分散和音', tip: 'ppとffでの音程差（特に高音域の上ずり・低音域のぶら下がり）をコントロールする。' },
        { phase: '音程特化②', title: 'ユニゾン＆オクターブ合わせ（録音セルフチェック）', tip: 'スマホで10秒録音して聴くと、吹いている最中には気づかない音程のクセが一発で分かる。' }
      ],
      perc: [
        { phase: '音程特化①', title: 'ティンパニ・チューニング耳トレ（基準音から4度・5度）', tip: '音叉やピアノのAから声で歌って音程を取り、素早くペダルで合わせる。' },
        { phase: '音程特化②', title: 'マレット音板のバランス＆和音タッチ揃え', tip: '和音（2本・4本マレット）で第3音が強くなりすぎないよう音量バランスを整える。' }
      ]
    },
    high: {
      'low-brass': [
        { phase: '高音・耐久①', title: '上行リップスラー＆アルペジオ（休みを挟みながら）', tip: 'マウスピースを押しつけず、お腹の支えと速い息でスッと乗せる。30秒吹いたら30秒休む！' },
        { phase: '高音・耐久②', title: '中低音へのクールダウン交互練習', tip: '高音のあとに低い音と休みをはさみ、疲れをためないようにする。' }
      ],
      'high-brass': [
        { phase: '高音・耐久①', title: '音階上行トレーニング（無理な音域の2音手前を丁寧に）', tip: '限界ギリギリを力んで吹くより、1〜2音下の音を楽に美しく鳴らすほうが高音域は広がる。' },
        { phase: '高音・耐久②', title: 'ペダル・低音リラックス挟み込み', tip: '高音練習と休憩・低音をセットにして、唇の弾力をキープする。' }
      ],
      woodwind: [
        { phase: '高音・耐久①', title: '高音域（フラジオ・クラリオン上）の息のスピード強化', tip: '噛みすぎると音が詰まる。息を遠くへ真っ直ぐ送り、指の支えを安定させる。' },
        { phase: '高音・耐久②', title: '長フレーズのブレス配分＆アンブシュア持久トレ', tip: '8小節フレーズを息切れせず語尾まで保つ練習。' }
      ],
      perc: [
        { phase: '耐久・速度①', title: '脱力連打（BPMを少しずつ上げて限界の8割でキープ）', tip: '腕に力が入ったらすぐテンポを落とす。リラックスした速さを体に覚えさせる。' },
        { phase: '耐久・速度②', title: '長時間ロール＆大音量でのコントロール', tip: 'ffでも叩きつけず、楽器が一番鳴る高さをキープする。' }
      ]
    },
    tech: {
      'low-brass': [
        { phase: '技巧特化①', title: 'シングル／ダブルタンギング（メトロノーム段階アップ）', tip: '「Tu-Ku」の「Ku」が弱くならないよう、まずは「Ku」だけ単独で練習するのも効果的。' },
        { phase: '技巧特化②', title: '速いパッセージの付点リズム変奏練習', tip: '「タータ・タータ」「タ・タータ・タ」とリズムを変えて吹くと、スライドと舌が一気に揃う。' }
      ],
      'high-brass': [
        { phase: '技巧特化①', title: 'シングル・ダブル・トリプルタンギング粒揃え', tip: '息を止めず、舌の動きを最小限にして軽快な発音をキープ。' },
        { phase: '技巧特化②', title: '半音階＆指回し（付点リズム変奏）', tip: '薬指がもたつく箇所をゆっくり確実につぶしてからテンポを上げる。' }
      ],
      woodwind: [
        { phase: '技巧特化①', title: '苦手運指の2〜4音だけ切り出し反復', tip: '指をキーから離しすぎない（バタつかせない）ことでスピードと正確性が劇的に上がる。' },
        { phase: '技巧特化②', title: '付点リズム変奏＆ソフトタンギング連符', tip: '速い連符は硬いTではなくD寄りの軽いタンギングで流れを作る。' }
      ],
      perc: [
        { phase: '技巧特化①', title: 'リズム変奏＆アクセント移動トレーニング', tip: '4つの16分音符の、1つ目・2つ目・3つ目・4つ目それぞれにアクセントを移してコントロールを磨く。' },
        { phase: '技巧特化②', title: 'マレット跳躍・移動の目線先読み練習', tip: '次の音板をコンマ数秒早く見るだけでミスタッチが激減する。' }
      ]
    },
    stage: {
      'low-brass': [
        { phase: '本番仕上げ①', title: '曲中の最重要箇所（ソロ・難所・出だし）を一発勝負で吹く', tip: '「やり直しなし」で1回目に決められるかをチェック。スマホ録音して客観的に聴く。' },
        { phase: '本番仕上げ②', title: 'テンポ転換・強弱のコントラスト確認', tip: 'pとfの差を客席に届くスケールまで広げる。' }
      ],
      'high-brass': [
        { phase: '本番仕上げ①', title: '出だしの1音目＆ソロの「一発本番シミュレーション」', tip: '少し休んで心拍数を落ち着けてから、本番と同じ呼吸で一発目に当てられるか確認。' },
        { phase: '本番仕上げ②', title: 'ミュート付け替え・持ち替えの段取り確認', tip: '本番で慌てないよう、楽譜に大きく印をつけて動作まで通す。' }
      ],
      woodwind: [
        { phase: '本番仕上げ①', title: 'リード選抜＆難所の1発チェック（録音つき）', tip: '本番用リードの吹き心地を確認し、速いパッセージの入りと着地を一発で決める。' },
        { phase: '本番仕上げ②', title: 'カンニングブレス＆ダイナミクス幅の最終確認', tip: '特にppの音色とffの響きのバランスをホール基準でイメージする。' }
      ],
      perc: [
        { phase: '本番仕上げ①', title: '持ち替え・移動・バチ置き場の動線通し', tip: '音のミスより怖い「バチの持ち替え遅れ」をゼロにするため、動き込みで通す。' },
        { phase: '本番仕上げ②', title: '休符のカウント＆曲の入り（一発決め）チェック', tip: '指揮者の予備拍をイメージして、最初の1打を最高の音色で決める。' }
      ]
    }
  };

  const gInst = document.getElementById('g-inst');
  const gTime = document.getElementById('g-time');
  const gFocus = document.getElementById('g-focus');
  const menuTitle = document.getElementById('menu-title');
  const menuTotal = document.getElementById('menu-total');
  const menuList = document.getElementById('menu-list');
  const relatedBox = document.getElementById('related-box');
  const copyMsg = document.getElementById('copy-msg');

  let currentItems = [];

  /**
   * 持ち時間に応じて各フェーズの分数をきれいに配分する
   * @param {number} totalMin
   * @returns {number[]} [warmup, drill1, drill2, piece, cooldown]
   */
  function allocateMinutes(totalMin) {
    if (totalMin <= 15) return [3, 4, 0, 6, 2];
    if (totalMin <= 30) return [5, 7, 5, 10, 3];
    if (totalMin <= 45) return [7, 10, 8, 16, 4];
    if (totalMin <= 60) return [10, 12, 10, 23, 5];
    return [12, 18, 15, 38, 7];
  }

  /**
   * メニューを生成して描画する
   */
  function generate() {
    const inst = gInst.value;
    const totalMin = Number(gTime.value) || 30;
    const focus = gFocus.value;
    const mins = allocateMinutes(totalMin);

    const wu = WARMUP[inst];
    const drills = FOCUS_DRILLS[focus][inst];

    const items = [
      { min: mins[0], phase: wu.phase, title: wu.title, tip: wu.tip },
      { min: mins[1], phase: drills[0].phase, title: drills[0].title, tip: drills[0].tip }
    ];
    if (mins[2] > 0) {
      items.push({ min: mins[2], phase: drills[1].phase, title: drills[1].title, tip: drills[1].tip });
    }
    items.push({
      min: mins[3],
      phase: '曲練習（部分練習）',
      title: focus === 'stage' ? '通し練習＋録音セルフチェック' : '苦手な2〜4小節のピンポイント集中攻略',
      tip: focus === 'stage'
        ? '本番と同じ流れで通し、気になった箇所だけ最後にゆっくり確認する。'
        : '最初から通さず、一番引っかかる数小節だけ取り出して「ゆっくり3回連続成功」を目指す。'
    });
    items.push({
      min: mins[4],
      phase: 'クールダウン',
      title: inst === 'perc' ? 'ゆっくりのストローク＆楽器・バチの片付け' : 'リラックス・中音域ロングトーン＆楽器ケア',
      tip: inst === 'perc'
        ? '力を抜いたゆっくりのストロークで終え、手首や腕を休める。カバーやバチの置き場所も確認する。'
        : '疲れたまま終わらず、心地よい音で締めてから、管の水分をとって片付ける。'
    });

    currentItems = items;

    const focusText = gFocus.options[gFocus.selectedIndex].text;
    menuTitle.textContent = `今日のメニュー：${focusText}`;
    menuTotal.textContent = `合計 ${totalMin}分`;

    menuList.innerHTML = '';
    items.forEach((item, idx) => {
      const li = document.createElement('li');
      li.className = 'menu-item';
      li.innerHTML = `
        <input type="checkbox" id="m-chk-${idx}" />
        <div>
          <div class="menu-meta">
            <span class="menu-min">${item.min}分</span>
            <span class="menu-phase">${item.phase}</span>
          </div>
          <p class="menu-title">${item.title}</p>
          <p class="menu-tip">${item.tip}</p>
        </div>
      `;
      const cb = li.querySelector('input[type="checkbox"]');
      cb.addEventListener('change', () => {
        li.classList.toggle('is-done', cb.checked);
      });
      menuList.appendChild(li);
    });

    // 関連ツール案内
    const links = [];
    if (focus === 'pitch') {
      links.push('<a href="../chord-finder/index.html">和音判定＆純正律ガイド</a>');
      links.push('<a href="../../hamori/index.html">うなり消しハモリゲーム</a>');
    }
    if (inst === 'low-brass') {
      links.push('<a href="https://kazumuse.booth.pm/" target="_blank" rel="noopener">BOOTH「kazumuse」トロンボーン練習教材</a>');
      links.push('<a href="../../articles/trombone-care.html">トロンボーン手入れコラム</a>');
    }
    links.push('<a href="../music-terms/index.html">音楽用語・語源辞典</a>');

    relatedBox.innerHTML = `<strong>あわせて使えるおすすめツール・資料：</strong> ${links.join(' ／ ')}`;
    copyMsg.textContent = '';
  }

  const SAVE_KEY = 'kk-practice-menu';
  const fields = [gInst, gTime, gFocus];
  Remember.restoreForm(SAVE_KEY, fields);

  fields.forEach((el) => el.addEventListener('change', () => {
    Remember.saveForm(SAVE_KEY, fields);
    generate();
  }));

  document.getElementById('btn-uncheck').addEventListener('click', () => {
    menuList.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.checked = false;
      cb.closest('.menu-item').classList.remove('is-done');
    });
  });

  document.getElementById('btn-copy').addEventListener('click', async () => {
    const instText = gInst.options[gInst.selectedIndex].text;
    const lines = [
      `【${menuTitle.textContent}（${menuTotal.textContent}）】`,
      `対象：${instText}`,
      '---'
    ];
    currentItems.forEach((it) => {
      lines.push(`□ [${it.min}分] ${it.phase}：${it.title}`);
    });
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      copyMsg.textContent = 'コピーしたよ！メモ帳や部活ノートに貼って使ってね。';
    } catch (_) {
      copyMsg.textContent = 'コピーに失敗しました。';
    }
  });

  generate();
})();
