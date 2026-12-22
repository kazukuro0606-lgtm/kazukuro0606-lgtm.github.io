/**
 * @fileoverview 吹奏楽 楽器診断（性格×部活での役割）ロジック
 * 10問の回答から吹奏楽の主要13パートの適性スコアを算出し、上位3パートを提示する。
 */
(function () {
  'use strict';

  /** @typedef {{ id: string, name: string, group: string, catchCopy: string, why: string, pros: string, cons: string }} InstrumentInfo */

  /** @type {InstrumentInfo[]} */
  const INSTRUMENTS = [
    {
      id: 'flute',
      name: 'フルート・ピッコロ',
      group: '木管（高音）',
      catchCopy: '透明感と華やかさでバンドを照らす、繊細なトップランナー',
      why: '細やかな気配りや美意識が高く、軽やかで美しい表現を目指すあなたにぴったり。高音域でメロディや装飾を彩る華やかさと、息のコントロールを突き詰めるストイックさの両方を楽しめます。',
      pros: 'メロディや華やかなソロ・装飾パッセージが多く、音色の美しさが際立つ。楽器が軽くて持ち運びもラク。',
      cons: '息の消費が多く最初は酸欠気味になりやすい。高音域の音程合わせには繊細な耳が必要。'
    },
    {
      id: 'oboe',
      name: 'オーボエ',
      group: '木管（ダブルリード）',
      catchCopy: '一音でホールの空気を変える、孤高のストーリーテラー',
      why: '周りに流されず自分の世界観を大切にできる職人肌タイプ。人数が少ないパートだからこそ、1人で重要なソロを託されたときに静かに燃える気質にぴったりです。',
      pros: '歌心あふれる名ソロが圧倒的に多く、吹奏楽に気品と物語性を与える唯一無二の存在。',
      cons: 'リード管理や音程コントロールが繊細で、コツコツ向き合う根気が求められる。'
    },
    {
      id: 'clarinet',
      name: 'クラリネット',
      group: '木管（中・高音）',
      catchCopy: 'オーケストラの弦楽器のような役割も担う、万能で頼れるバンドの心臓',
      why: '協調性と向上心のバランスがよく、チームで一つの響きを作り上げることに喜びを感じるあなたに最適。メロディも伴奏も速い連符もこなすオールラウンダー気質にハマります。',
      pros: '音域が広く出番が途切れない。仲間が多く、パート内で音を溶け合わせる楽しさが抜群。',
      cons: '人数が多いぶんパート内での音色・指の粒揃えがシビア。連符の練習量は多め。'
    },
    {
      id: 'bassoon',
      name: 'ファゴット',
      group: '木管（低音・ダブルリード）',
      catchCopy: 'ユーモアと深みを併せ持つ、知る人ぞ知る通好みの名脇役',
      why: '派手に目立ちすぎるのは照れるけれど、実は大事な場面で光りたいこだわり派。木管の低音から哀愁あるテノール音域のソロまで、奥深い表現に惹かれるタイプです。',
      pros: '温かく渋い音色で木管と低音の橋渡しができる。人数が少なく大切にされやすい。',
      cons: '運指がやや複雑で、ダブルリード特有のケアが必要。楽器も少し大きめ。'
    },
    {
      id: 'sax',
      name: 'サクソフォン（アルト／テナー／バリトン）',
      group: '木管（艶・万能）',
      catchCopy: 'クラシックもポップスも自在に操る、表現力豊かなムードメーカー',
      why: '人を楽しませることが好きで、ジャンルを問わずノリよく対応できる柔軟派。木管の機動性と金管に負けない存在感の両方を活かして、バンドの色彩を一気に広げられます。',
      pros: '比較的早く音が出て楽しく、ソロもハーモニーも大活躍。ポップス・ジャズ系でも花形！',
      cons: '音がよく鳴るぶん、クラシック曲では木管やホルンに「溶け込ませる」繊細さも必要。'
    },
    {
      id: 'trumpet',
      name: 'トランペット',
      group: '金管（高音・花形）',
      catchCopy: 'バンドの先頭を切って空気を一変させる、情熱のリーダー気質',
      why: 'ここぞという本番でスイッチが入り、プレッシャーをエネルギーに変えられるタイプ。明快なリーダーシップや「自分が引っ張る！」という前向きな姿勢がそのまま音に出ます。',
      pros: 'ファンファーレや主旋律などバンド一番の花形。決まったときの爽快感は格別！',
      cons: '高音とスタミナの維持には毎日の地道な基礎練が不可欠。ミスも目立ちやすい。'
    },
    {
      id: 'horn',
      name: 'ホルン',
      group: '金管（中音・橋渡し）',
      catchCopy: '木管と金管を包み込む、ドラマチックで奥深い名役者',
      why: '周囲の空気をよく読み、人と人をつなぐ調整役が得意なあなたにぴったり。裏打ちでバンドを弾ませたかと思えば、次の瞬間には壮大なソロで感動を呼ぶ二面性が魅力です。',
      pros: '温かく豊かな響きで、木管にも金管にも溶け込める。映画音楽や壮大な曲で主役級の活躍。',
      cons: '倍音の間隔が狭く「音の当てやすさ」は金管屈指の難易度。でも乗り越えたときの沼が深い！'
    },
    {
      id: 'trombone',
      name: 'トロンボーン',
      group: '金管（中低音・スライド）',
      catchCopy: 'ハーモニーの芯も豪快な咆哮も操る、バンドの頼れる兄貴・姉御肌',
      why: '理屈や構造を考えるのが好きで、同時に熱い場面ではしっかり盛り上げられるバランス型。スライドで純正律の完璧なハモリを作れる面白さにハマるはずです。',
      pros: '重厚なハーモニー、裏打ちのキレ、豪快なグリッサンドやソロまで表情の幅がとにかく広い。',
      cons: 'ピストンがなく耳とスライド位置で音程を作るため、最初はポジション感覚の習得がカギ。'
    },
    {
      id: 'euphonium',
      name: 'ユーフォニアム',
      group: '金管（中低音・歌い手）',
      catchCopy: '人の声に一番近い温もりで、裏メロを歌い上げる優しい実力派',
      why: '表立って主張するより、そっと寄り添って支えたり、裏で美しいメロディを紡ぐことに喜びを感じるタイプ。穏やかな人柄と確かな実力を兼ね備えたパートです。',
      pros: '甘く柔らかな音色で、対旋律（裏メロ）や泣けるソロが多い。吹奏楽ならではの主役級パート。',
      cons: '低音にもメロディにも回るため、細かい連符と豊かな息の支えの両方が求められる。'
    },
    {
      id: 'tuba',
      name: 'チューバ',
      group: '金管（最低音）',
      catchCopy: 'バンド全体の響きと安心感を一手に背負う、どっしりとした大黒柱',
      why: '細かいことに一喜一憂せず、全体を俯瞰して落ち着いて支えられる包容力タイプ。あなたが安定しているだけで、バンド全体の音程とテンポが見違えるほど安定します。',
      pros: 'バンドの「響きの土台」を作る最重要パート。低音でホールを揺らす快感は唯一無二。',
      cons: '楽器が大きくて重く、移動や運搬がちょっと大変。息の量もたっぷり必要。'
    },
    {
      id: 'contrabass',
      name: 'コントラバス（弦バス）',
      group: '弦楽器（最低音）',
      catchCopy: '管楽器にない「木の響き」とリズムの芯を添える、クールな職人',
      why: '人と同じより少しユニークなポジションが好きで、静かに全体のリズムと音程を見守る観察眼の持ち主。弓の深い響きとピッツィカートのグルーヴを使い分けるカッコよさが光ります。',
      pros: '吹奏楽唯一の弦楽器として、管楽器だけの音色にない温かみと輪郭を与えられる。息継ぎ不要！',
      cons: '運搬が大きく、左手の押さえ方・弓の扱いなど管楽器とは違う基礎をコツコツ磨く必要がある。'
    },
    {
      id: 'perc-rhythm',
      name: 'パーカッション（リズム・ティンパニ系）',
      group: '打楽器（リズム核）',
      catchCopy: 'バンドの鼓動とスピード感を支配する、頼れるリズム司令塔',
      why: '体を動かすことやテンポ感が好きで、チーム全体の流れをコントロールする頼もしさがあるタイプ。ティンパニやドラムで曲の迫力とグルーヴを一瞬で変えられます。',
      pros: '曲の推進力・クライマックスの迫力を直接作れる。担当する楽器の種類が多く飽きない！',
      cons: '楽器のセッティング・片付けが多く、休符を正確に数える集中力が求められる。'
    },
    {
      id: 'perc-mallet',
      name: 'パーカッション（鍵盤・小物系）',
      group: '打楽器（色彩・装飾）',
      catchCopy: 'キラキラした魔法のひと振りで場面を変える、センス抜群の演出家',
      why: '細部のこだわりや色彩感覚が豊かで、「この一音で曲の世界が変わる！」という瞬間にワクワクするタイプ。マリンバやグロッケン、トライアングルなど多彩な表現が楽しめます。',
      pros: 'ピアノ経験も活かしやすく、曲の雰囲気を一瞬で華やか・幻想的に彩る名演出家になれる。',
      cons: '持ち替えや立ち位置の移動が多く、曲全体の流れを頭に入れて段取りする力が必要。'
    }
  ];

  /** @typedef {{ label: string, weights: Record<string, number> }} Option */
  /** @typedef {{ question: string, options: Option[] }} Question */

  /** @type {Question[]} */
  const QUESTIONS = [
    {
      question: 'Q1. 文化祭やクラス行事、あなたが一番ワクワクする役割は？',
      options: [
        { label: 'ステージの真ん中でみんなを引っ張る主役・進行役', weights: { trumpet: 3, flute: 3, sax: 2, clarinet: 1 } },
        { label: '主役を引き立てつつ、裏で重要な見せ場を作る名脇役', weights: { horn: 3, trombone: 3, euphonium: 3, oboe: 2 } },
        { label: '全体の土台や進行をどっしり支える裏方・縁の下の力持ち', weights: { tuba: 3, contrabass: 3, bassoon: 2, 'perc-rhythm': 2 } },
        { label: '照明や小道具など、ここぞの演出で空気をガラッと変える役', weights: { 'perc-mallet': 3, oboe: 2, 'perc-rhythm': 2, sax: 1 } }
      ]
    },
    {
      question: 'Q2. 音楽を聴くとき、思わず耳が追いかけてしまうのはどの音？',
      options: [
        { label: 'キラキラと透き通る高いメロディライン', weights: { flute: 3, clarinet: 2, oboe: 2, 'perc-mallet': 2 } },
        { label: '胸にグッとくる艶のある中音・ハモリ・裏メロ', weights: { sax: 3, horn: 3, euphonium: 3, trombone: 2 } },
        { label: 'お腹にズシンと響く重厚なベース音・低音', weights: { tuba: 3, contrabass: 3, bassoon: 3, trombone: 2 } },
        { label: '体が勝手に揺れるドラムやリズムのキレ', weights: { 'perc-rhythm': 3, 'perc-mallet': 2, contrabass: 2, trumpet: 1 } }
      ]
    },
    {
      question: 'Q3. 友達や部活内でのあなたのキャラクターに近いのは？',
      options: [
        { label: '明るくエネルギッシュ！場の空気を盛り上げるムードメーカー', weights: { trumpet: 3, sax: 3, 'perc-rhythm': 2, trombone: 2 } },
        { label: 'おだやかで聞き上手。誰とでも仲良くなれる調和タイプ', weights: { clarinet: 3, euphonium: 3, horn: 2, flute: 1 } },
        { label: '落ち着いていてマイペース。気づくとみんなに頼られている', weights: { tuba: 3, contrabass: 2, trombone: 2, bassoon: 2 } },
        { label: 'こだわり強めの職人肌。少人数でじっくり極めるのが好き', weights: { oboe: 3, bassoon: 3, 'perc-mallet': 3, horn: 2 } }
      ]
    },
    {
      question: 'Q4. 練習するなら、どんな作業が一番ハマりそう？',
      options: [
        { label: '速いパッセージや細かい指回しをゲームみたいにクリアしていく', weights: { clarinet: 3, flute: 3, sax: 2, 'perc-mallet': 2 } },
        { label: '息のスピードや音色を突き詰めて「いい音」を極める', weights: { oboe: 3, horn: 3, euphonium: 2, flute: 2 } },
        { label: 'ハーモニーの響きや音程を耳でピタッと合わせる快感', weights: { trombone: 3, tuba: 3, horn: 2, clarinet: 2 } },
        { label: 'リズム感・タイミング・体の使い方でグルーヴを作る', weights: { 'perc-rhythm': 3, contrabass: 3, 'perc-mallet': 2, trombone: 1 } }
      ]
    },
    {
      question: 'Q5. パートの人数構成、どれが一番居心地よさそう？',
      options: [
        { label: '大人数でワイワイ！みんなで音を合わせる一体感が好き', weights: { clarinet: 3, flute: 2, trumpet: 2, sax: 2 } },
        { label: '3〜5人くらいのちょうどいいチームで連携したい', weights: { trombone: 3, horn: 3, 'perc-rhythm': 2, 'perc-mallet': 2 } },
        { label: '1〜2人の少数精鋭！自分の音に責任を持ちたい', weights: { oboe: 3, bassoon: 3, contrabass: 3, euphonium: 2 } },
        { label: '人数はあまり気にしない。どっしり自分の役割を果たせればOK', weights: { tuba: 3, euphonium: 2, bassoon: 2, 'perc-rhythm': 2 } }
      ]
    },
    {
      question: 'Q6. 本番で「全員が静かになって、あなたのソロ！」と言われたら？',
      options: [
        { label: '最高に燃える！一番おいしい場面をカッコよく決めたい', weights: { trumpet: 3, sax: 3, flute: 2, oboe: 2 } },
        { label: '緊張するけど、歌うように丁寧に届けたい', weights: { euphonium: 3, oboe: 3, horn: 3, clarinet: 1 } },
        { label: 'ソロより、みんなで迫力ある合奏を作るほうが好きかも', weights: { tuba: 3, clarinet: 2, trombone: 2, contrabass: 2 } },
        { label: 'ソロより「ここぞの一撃」や場面転換を決めるのが快感', weights: { 'perc-rhythm': 3, 'perc-mallet': 3, bassoon: 2, trombone: 2 } }
      ]
    },
    {
      question: 'Q7. 楽器の大きさや持ち運びについて、正直な気持ちは？',
      options: [
        { label: 'できればコンパクトで軽い楽器がうれしい', weights: { flute: 3, clarinet: 2, oboe: 2, trumpet: 2 } },
        { label: '普通サイズなら全然OK！見た目のかっこよさ重視', weights: { sax: 3, horn: 2, trombone: 2, euphonium: 2 } },
        { label: '大きくても存在感がある楽器にロマンを感じる！', weights: { tuba: 3, contrabass: 3, bassoon: 2, euphonium: 2 } },
        { label: 'いろんな種類の楽器をセッティングして操るのが楽しそう', weights: { 'perc-rhythm': 3, 'perc-mallet': 3 } }
      ]
    },
    {
      question: 'Q8. 吹奏楽で特に吹いてみたい（やってみたい）ジャンルは？',
      options: [
        { label: 'クラシックの名曲や、繊細で美しいコンクール自由曲', weights: { oboe: 3, flute: 2, clarinet: 2, horn: 2, bassoon: 2 } },
        { label: '映画音楽みたいな壮大でドラマチックなサウンド', weights: { horn: 3, trombone: 3, tuba: 2, euphonium: 2, 'perc-rhythm': 2 } },
        { label: 'ジャズ・ポップス・アニメ曲などノリのいい曲！', weights: { sax: 3, trumpet: 3, trombone: 2, 'perc-rhythm': 2, contrabass: 2 } },
        { label: 'キラキラしたファンタジー系や、多彩な音色が飛び交う曲', weights: { 'perc-mallet': 3, flute: 3, clarinet: 2, euphonium: 1 } }
      ]
    },
    {
      question: 'Q9. ちょっとしたハプニングが起きたとき、あなたはどう動く？',
      options: [
        { label: 'とっさに前へ出て、勢いと明るさで場を引っ張る', weights: { trumpet: 3, sax: 2, 'perc-rhythm': 2 } },
        { label: '周りの様子を見て、足りないところをさりげなくフォローする', weights: { horn: 3, clarinet: 3, euphonium: 3, bassoon: 2 } },
        { label: '慌てずどっしり構えて、みんなの安心感を作る', weights: { tuba: 3, contrabass: 3, trombone: 2 } },
        { label: '状況を冷静に分析して、ピンポイントで的確な手を打つ', weights: { oboe: 2, 'perc-mallet': 3, flute: 2, trombone: 2 } }
      ]
    },
    {
      question: 'Q10. もし楽器を「人の声」に例えるなら、一番なりたいのは？',
      options: [
        { label: '透き通るソプラノ（高音で伸びやかに歌う）', weights: { flute: 3, oboe: 2, clarinet: 2, trumpet: 2 } },
        { label: '温かく表現力豊かなアルト／テノール（心に染みる中音）', weights: { euphonium: 3, horn: 3, sax: 3, trombone: 2 } },
        { label: '頼もしく深いバス（すべてを包み込む重低音）', weights: { tuba: 3, contrabass: 3, bassoon: 3, trombone: 2 } },
        { label: '声というより「リズムと魔法の効果音」で世界を彩りたい', weights: { 'perc-rhythm': 3, 'perc-mallet': 3 } }
      ]
    }
  ];

  let currentIdx = 0;
  /** @type {(number | null)[]} */
  let answers = new Array(QUESTIONS.length).fill(null);

  const quizCard = document.getElementById('quiz-card');
  const resultCard = document.getElementById('result-card');
  const qCounter = document.getElementById('q-counter');
  const qPercent = document.getElementById('q-percent');
  const progressFill = document.getElementById('progress-fill');
  const qTitle = document.getElementById('q-title');
  const qOptions = document.getElementById('q-options');
  const btnPrev = document.getElementById('btn-prev');
  const btnResetMid = document.getElementById('btn-reset-mid');
  const btnRetry = document.getElementById('btn-retry');
  const btnCopy = document.getElementById('btn-copy-result');
  const copyFeedback = document.getElementById('copy-feedback');

  const SAVE_KEY = 'kk-instrument-finder';
  const LABELS = ['A', 'B', 'C', 'D'];
  let lastResultText = '';

  /**
   * 現在の質問を描画する
   */
  function renderQuestion() {
    const q = QUESTIONS[currentIdx];
    const pct = Math.round(((currentIdx + 1) / QUESTIONS.length) * 100);
    qCounter.textContent = `質問 ${currentIdx + 1} / ${QUESTIONS.length}`;
    qPercent.textContent = `${pct}%`;
    progressFill.style.width = `${pct}%`;
    qTitle.textContent = q.question;
    btnPrev.disabled = currentIdx === 0;

    qOptions.innerHTML = '';
    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'q-opt' + (answers[currentIdx] === idx ? ' is-selected' : '');
      btn.innerHTML = `<span class="q-opt-key">${LABELS[idx]}</span><span>${opt.label}</span>`;
      btn.addEventListener('click', () => {
        answers[currentIdx] = idx;
        if (currentIdx < QUESTIONS.length - 1) {
          currentIdx += 1;
          renderQuestion();
        } else {
          showResult();
        }
      });
      qOptions.appendChild(btn);
    });
  }

  /**
   * 全回答から各楽器のスコアを集計し、降順で返す
   * @returns {Array<{ inst: InstrumentInfo, score: number, matchPct: number }>}
   */
  function calculateRanking() {
    /** @type {Record<string, number>} */
    const scores = {};
    INSTRUMENTS.forEach((inst) => { scores[inst.id] = 0; });

    answers.forEach((ansIdx, qIdx) => {
      if (ansIdx === null) return;
      const weights = QUESTIONS[qIdx].options[ansIdx].weights;
      Object.keys(weights).forEach((instId) => {
        if (scores[instId] !== undefined) {
          scores[instId] += weights[instId];
        }
      });
    });

    // 選択肢への登場回数が楽器ごとに違うため、「でたらめに選んだときの平均とばらつき」で補正する
    const ranked = INSTRUMENTS.map((inst) => {
      let mean = 0;
      let variance = 0;
      QUESTIONS.forEach((q) => {
        const ws = q.options.map((o) => o.weights[inst.id] || 0);
        const m = ws.reduce((a, b) => a + b, 0) / ws.length;
        mean += m;
        variance += ws.reduce((a, b) => a + (b - m) * (b - m), 0) / ws.length;
      });
      return { inst, score: 10 + (3 * (scores[inst.id] - mean)) / Math.sqrt(variance || 1) };
    }).sort((a, b) => b.score - a.score);

    const topScore = Math.max(ranked[0].score, 1);
    return ranked.map((item, idx) => {
      // 1位は88〜98%の自然な範囲にマッピングし、2位以降は1位比で算出
      const baseTop = Math.min(98, Math.max(88, 76 + Math.round(topScore * 0.9)));
      const matchPct = idx === 0
        ? baseTop
        : Math.max(60, Math.min(baseTop - 3, Math.round((item.score / topScore) * baseTop)));
      return { ...item, matchPct };
    });
  }

  /**
   * 診断結果を描画する
   */
  function showResult() {
    Remember.save(SAVE_KEY, { answers: answers });
    const ranking = calculateRanking();
    const first = ranking[0];
    const subs = ranking.slice(1, 3);

    document.getElementById('res-name').textContent = `${first.inst.name}（${first.inst.group}）`;
    document.getElementById('res-catch').textContent = first.inst.catchCopy;
    document.getElementById('res-score').textContent = `相性度：${first.matchPct}% ／ 吹奏楽13パート中 第1位`;
    document.getElementById('res-why').textContent = first.inst.why;

    const realList = document.getElementById('res-real');
    realList.innerHTML = `
      <li><strong>魅力：</strong>${first.inst.pros}</li>
      <li><strong>大変なところ：</strong>${first.inst.cons}</li>
    `;

    const subWrap = document.getElementById('res-sub-ranks');
    subWrap.innerHTML = subs.map((s, i) => `
      <div class="sub-rank-card">
        <span class="sub-rank-label">第${i + 2}位（相性 ${s.matchPct}%）</span>
        <h4>${s.inst.name}</h4>
        <p>${s.inst.catchCopy}</p>
      </div>
    `).join('');

    lastResultText =
      `【吹奏楽 楽器診断の結果】\n` +
      `1位：${first.inst.name}（相性 ${first.matchPct}%）\n` +
      `「${first.inst.catchCopy}」\n` +
      `2位：${subs[0].inst.name}（${subs[0].matchPct}%）\n` +
      `3位：${subs[1].inst.name}（${subs[1].matchPct}%）\n` +
      `https://kurokawakazuki.com/tools/instrument-finder/`;

    copyFeedback.textContent = '';
    quizCard.classList.add('hidden');
    resultCard.classList.remove('hidden');
    resultCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /**
   * 診断をリセットする
   */
  function resetQuiz() {
    currentIdx = 0;
    answers = new Array(QUESTIONS.length).fill(null);
    resultCard.classList.add('hidden');
    quizCard.classList.remove('hidden');
    offerLastResult();
    renderQuestion();
  }

  /**
   * 前回の答えが残っていれば「前回の結果を見る」ボタンを出す
   */
  function offerLastResult() {
    const btnLast = document.getElementById('btn-last-result');
    const saved = Remember.load(SAVE_KEY);
    const ok = saved && Array.isArray(saved.answers) && saved.answers.length === QUESTIONS.length &&
      saved.answers.every((a, i) => Number.isInteger(a) && a >= 0 && a < QUESTIONS[i].options.length);
    btnLast.classList.toggle('hidden', !ok);
    if (ok) {
      btnLast.onclick = () => {
        answers = saved.answers.slice();
        showResult();
      };
    }
  }

  btnPrev.addEventListener('click', () => {
    if (currentIdx > 0) {
      currentIdx -= 1;
      renderQuestion();
    }
  });

  btnResetMid.addEventListener('click', resetQuiz);
  btnRetry.addEventListener('click', resetQuiz);

  btnCopy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(lastResultText);
      copyFeedback.textContent = 'コピーしたよ！そのままLINEやSNSに貼り付けられます。';
    } catch (_) {
      copyFeedback.textContent = 'コピーに失敗しました。手動で選択してコピーしてください。';
    }
  });

  offerLastResult();
  renderQuestion();
})();
