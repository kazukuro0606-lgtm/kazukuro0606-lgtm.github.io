/**
 * @fileoverview 吹奏楽部の悩み解決サポート（全部まとめ版）
 * 1) 角が立たない伝え方変換 2) パートの空気改善台本 3) 緊張タイプ別対策カード 4) モヤモヤ整理シート
 */
(function () {
  'use strict';

  // =========================================================
  // タブ切り替え
  // =========================================================
  const modeBtns = document.querySelectorAll('.mode-btn');
  const panels = document.querySelectorAll('.panel');

  function setMode(mode) {
    modeBtns.forEach((b) => {
      const active = b.getAttribute('data-mode') === mode;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    panels.forEach((p) => {
      p.classList.toggle('is-active', p.id === `panel-${mode}`);
    });
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.getAttribute('data-mode')));
  });

  // =========================================================
  // 共通コピー処理
  // =========================================================
  async function copyText(text, msgEl, okMsg) {
    try {
      await navigator.clipboard.writeText(text);
      msgEl.textContent = okMsg;
    } catch (_) {
      msgEl.textContent = 'コピーに失敗しました。手動で選択してコピーしてください。';
    }
  }

  // =========================================================
  // モード1：角が立たない伝え方変換
  // =========================================================
  const PHRASE_DATA = {
    tempo: {
      point: '「あなたが走ってる」と個人を責めず、「メトロノーム・曲のここ」を主語にすると角が立ちません。',
      ng: 'NG例：「そこ毎回走ってるよ」「テンポ合ってないから気をつけて」',
      senior: {
        spoken: '「先輩、今さらっと合わせた〇〇小節のあたり、私ちょっとテンポが揺れちゃってる気がして…一度メトロノームありで一緒に確認させてもらってもいいですか？」',
        line: 'お疲れ様です！今日のパート練ありがとうございました。〇〇小節のテンポ感、私がまだ掴みきれていない気がするので、明日メトロノームで一緒に確認させていただけると嬉しいです！'
      },
      peer: {
        spoken: '「〇〇小節のところ、お互いテンション上がって少し速くなりがちだよね！一回メトロノーム鳴らして縦を揃えてみない？」',
        line: 'お疲れ！〇〇小節のところ、みんなで勢いつくとテンポ動きやすいから、明日メトロノームでゆっくり一回合わせてみよう〜！'
      },
      junior: {
        spoken: '「音すごく良くなってきたね！〇〇小節はワクワクする場面だから少し速くなりやすいんだ。1回メトロノームと合わせて、今のいい音のままテンポをピタッと決めよう！」',
        line: 'お疲れ様！今日の〇〇すごく良くなってたよ！あとは〇〇小節のテンポが揃うとさらにカッコよくなるから、明日メトロノームで一緒に確認しようね！'
      },
      teacher: {
        spoken: '「先生、〇〇小節のあたりでパート内のテンポが少し揺れてしまうのですが、どのパートの刻みを基準に聴くのが一番合いやすいでしょうか？」',
        line: 'お疲れ様です。〇〇パートの〇〇です。〇〇小節のテンポがまだ安定しきれていないため、次回の合奏で基準にすべき音や練習方法をご相談させてください。'
      }
    },
    volume: {
      point: '「うるさい・大きい」ではなく「主旋律がもっと聴こえるように・響きを混ぜたい」と音楽的な目的に言い換えます。',
      ng: 'NG例：「音デカすぎ」「ちょっとうるさいから小さく吹いて」',
      senior: {
        spoken: '「先輩、すごく迫力あってカッコいいです！〇〇のメロディがもうちょっと前に出るとさらに映えそうなので、ここのバランス一度みんなで聴き合ってみてもいいですか？」',
        line: 'お疲れ様です！〇〇小節の迫力すごく良かったです。メロディとのバランスをさらに良くしたいので、明日パート全体で音量の重なりを確認してもいいでしょうか？'
      },
      peer: {
        spoken: '「ここ迫力出てきたね！ただ〇〇のメロディが少し隠れちゃってるかもだから、伴奏組はもう一段音色を柔らかくして試してみない？」',
        line: 'お疲れ！〇〇小節、いい感じに鳴ってきたね！メロディがもっと浮き出るように、明日バランスちょっと調整してみよう！'
      },
      junior: {
        spoken: '「しっかり息が入って音が飛ぶようになってきたね！ここは〇〇パートが主役だから、今の豊かな響きのまま1段階だけ寄り添う音量にすると、ぐっとプロっぽくなるよ！」',
        line: 'お疲れ様！音がすごくしっかり鳴るようになってきたね！明日は「主役を引き立てるバランス」も一緒に試してみよう！'
      },
      teacher: {
        spoken: '「先生、〇〇小節で私たちのパートが少し前に出すぎている気がするのですが、どのくらいの音量バランスを目指せばよいでしょうか？」',
        line: 'お疲れ様です。〇〇小節の音量バランスについて、メロディを覆ってしまっていないか気になっています。次回の合奏で客席側からの聴こえ方を教えていただけると助かります。'
      }
    },
    pitch: {
      point: '「音程が外れてる」は一番傷つきやすい言葉。「和音の響き・うなりを消す」という共同作業にすると受け入れられやすくなります。',
      ng: 'NG例：「音程低いよ」「そこ毎回外れてる」',
      senior: {
        spoken: '「先輩、〇〇小節のハーモニーすごく綺麗になりそうなので、一度チューナーと和音で響きをピタッと合わせる時間を作ってもらってもいいですか？」',
        line: 'お疲れ様です！〇〇小節の和音、ピタッとハモったら絶対気持ちいいと思うので、明日ゆっくり響き合わせをさせていただけると嬉しいです！'
      },
      peer: {
        spoken: '「〇〇の和音、あとほんのちょっとでうなり消えそうだよね！第3音と第5音のバランス、一回ゆっくり伸ばして探してみない？」',
        line: 'お疲れ！〇〇小節のハーモニー、あと少しでバッチリ決まりそうだね！明日ロングトーンで響き合わせしよう！'
      },
      junior: {
        spoken: '「音色すごく良くなってきたよ！この和音は〇〇の音をほんの少しだけ高め（／低め）に聴くと、うなりがスッと消えてめっちゃ気持ちよくハモるから一緒に試そう！」',
        line: 'お疲れ様！今日の音すごく良かったよ！明日は〇〇小節のハモリがピタッと決まるポイントを一緒に探そうね！'
      },
      teacher: {
        spoken: '「先生、〇〇小節の和音でうなりが残ってしまうのですが、どのパートの音を基準に合わせるのがベストでしょうか？」',
        line: 'お疲れ様です。〇〇小節のハーモニーの合わせ方について、基準にすべき音や練習法をご相談させてください。'
      }
    },
    rest: {
      point: '「感謝＋理由（簡潔でOK）＋リカバリーの意思」の3点セットで伝えると、誠実さが伝わって角が立ちません。',
      ng: 'NG例：「今日無理なんで休みます」（理由・フォローなし）',
      senior: {
        spoken: '「先輩、急で申し訳ないのですが、本日〇〇（体調／家庭の用事など）のためお休みさせていただけますでしょうか。練習内容や連絡事項があれば後で必ず確認します！」',
        line: 'お疲れ様です。〇〇です。急なご連絡で申し訳ありませんが、本日〇〇のため練習をお休み（／早退）させていただきたいです。合奏での指示や連絡事項があれば教えていただけると助かります。よろしくお願いいたします。'
      },
      peer: {
        spoken: '「ごめん、今日〇〇の理由で休ませてもらうね！合奏で決まったこととかあったら後で教えてもらえるとめちゃくちゃ助かる！」',
        line: 'ごめん！今日〇〇のため部活休みます。何か連絡事項や変更点があったら教えてもらえると助かる！いつもありがとう！'
      },
      junior: {
        spoken: '「ごめんね、今日〇〇のためお休み（／早退）するね。今日のパート練は〇〇をお願いしてもいい？終わったら様子教えてくれると嬉しい！」',
        line: 'お疲れ様！今日〇〇のためお休み（／早退）になります。今日の練習メニューは〇〇で進めておいてね。よろしく頼みます！'
      },
      teacher: {
        spoken: '「先生、申し訳ありません。本日〇〇のため部活をお休み（／〇時に早退）させていただいてもよろしいでしょうか。次回の練習までに遅れた分は確認しておきます。」',
        line: '〇〇先生、お疲れ様です。〇〇パートの〇〇です。大変申し訳ありませんが、本日〇〇のため練習をお休み（／〇時に早退）させていただきたくご連絡いたしました。連絡事項はパート仲間から引き継ぎます。よろしくお願いいたします。'
      }
    },
    chat: {
      point: '「静かにして！」と叱るより、「あと〇分だけ集中しよう」「この1回を本番モードで！」と区切りを作ると空気が壊れません。',
      ng: 'NG例：「ちょっとうるさいんだけど」「やる気ないなら帰って」',
      senior: {
        spoken: '「先輩、残り時間があと〇分なので、今のうちに〇〇小節だけ1回集中して通しておきませんか？終わったらまたゆっくり話したいです！」',
        line: 'お疲れ様です！限られた練習時間を活かしたいので、明日は「最初の15分は集中タイム→休憩5分」みたいにメリハリをつけて進めてみるのはいかがでしょうか？'
      },
      peer: {
        spoken: '「ごめん、あと10分しかないから一旦ここだけ本気モードで終わらせちゃおう！終わったら続き聞かせて！」',
        line: 'お疲れ！明日のパート練、時間短いから「練習タイム」と「おしゃべり休憩」をタイマーで区切ってみない？その方がお互い楽だし進みそう！'
      },
      junior: {
        spoken: '「仲良くていい雰囲気だね！じゃあ今から10分だけ本番モードで一気に〇〇を仕上げて、そのあと2分休憩にしよう！」',
        line: 'お疲れ様！パートの雰囲気明るくていいね！明日はメリハリをつけるために、15分集中→少し休憩のリズムでやってみよう！'
      },
      teacher: {
        spoken: '「先生、パート練の集中力に少し波があるので、時間割を決めて進めてみようと思うのですが、アドバイスをいただけますでしょうか？」',
        line: 'お疲れ様です。パート練習のメリハリを良くするため、タイムスケジュールを組んで進めてみたいと考えています。進め方についてご相談させてください。'
      }
    },
    basics: {
      point: '「曲練ばかりはダメ」と否定せず、「曲のここを楽にするために、この基礎練を5分だけ」と結びつけると全員納得します。',
      ng: 'NG例：「基礎練やらないから下手なんだよ」「曲ばっかり意味ない」',
      senior: {
        spoken: '「先輩、〇〇曲の難しい箇所がもう少し楽に吹けるように、最初の5分だけ〇〇の基礎練を入れてみるのはどうでしょうか？」',
        line: 'お疲れ様です！曲の仕上がりをもう一段上げたくて、パート練の最初の5〜10分だけ曲に直結する基礎練を取り入れてみませんか？メニュー案も考えてみます！'
      },
      peer: {
        spoken: '「〇〇曲の連符（／高音）きつくない？最初の5分だけそれに効く基礎練やってから曲に入ってみない？」',
        line: 'お疲れ！曲の難所をラクにするために、明日パート練の最初の5分だけ基礎練タイム作ってみない？'
      },
      junior: {
        spoken: '「今の曲をもっと気持ちよく吹けるように、最初の5分だけ魔法の基礎練（ロングトーン／リップスラー）を一緒にやろう！」',
        line: 'お疲れ様！曲がもっと吹きやすくなるように、明日からは最初の5分だけ基礎練をセットでやってみようね！'
      },
      teacher: {
        spoken: '「先生、曲の完成度を上げるためにパート練で基礎練の時間を10分ほど確保したいのですが、いま最優先すべき基礎メニューを教えていただけますか？」',
        line: 'お疲れ様です。曲の演奏を安定させるため、パート練に基礎練の時間を組み込みたいと考えています。今のパートに一番必要な基礎項目をアドバイスいただけますでしょうか。'
      }
    },
    burden: {
      point: '限界まで我慢して爆発する前に、「今抱えている量」を具体的に見せて「ここだけお願いできる？」と小さく分担をお願いするのがコツ。',
      ng: 'NG例：「私ばっかりやってて不公平！」「もう全部やりたくない」',
      senior: {
        spoken: '「先輩、いま〇〇と〇〇を同時に進めていて少しキャパがいっぱいになってしまっていて…もしよろしければ〇〇の部分だけ手伝っていただくことはできますか？」',
        line: 'お疲れ様です。少しご相談があります。いま〇〇と〇〇が重なっていて一人だとギリギリになってしまっているため、〇〇の部分だけ分担をご相談させていただけると助かります。'
      },
      peer: {
        spoken: '「ちょっと相談！いま〇〇と〇〇で手がいっぱいになっちゃってて、〇〇の作業だけ一緒に分担してもらえるとめっちゃ助かる…！」',
        line: 'ちょっと相談いい？いま〇〇と〇〇が重なってて少しパンクしかけてるんだ…。もし余裕あれば〇〇だけ手伝ってもらえると本当に助かります！'
      },
      junior: {
        spoken: '「いつも助かってるよ！実は今ちょっと作業が重なっていて、〇〇の仕事をお願いしてもいいかな？やり方は最初に一緒に確認するね！」',
        line: 'お疲れ様！いつもありがとう。いま少し準備が重なっていて、〇〇の担当を一緒にお願いできるとすごく助かります！明日やり方説明するね！'
      },
      teacher: {
        spoken: '「先生、少しご相談があります。現在〇〇と〇〇の業務が集中していて学業との両立が少し厳しいため、係の分担を見直してもよろしいでしょうか？」',
        line: '〇〇先生、お疲れ様です。少しご相談があります。現在担当している〇〇と〇〇の負担が大きく、体調や学業との両立が難しくなってきています。パート内で役割分担を調整させていただいてもよろしいでしょうか。'
      }
    }
  };

  const pTarget = document.getElementById('p-target');
  const pTopic = document.getElementById('p-topic');
  const pSpoken = document.getElementById('p-spoken');
  const pLine = document.getElementById('p-line');
  const pPoint = document.getElementById('p-point');
  const pNg = document.getElementById('p-ng');

  function updatePhrase() {
    const topic = PHRASE_DATA[pTopic.value];
    const item = topic[pTarget.value];
    pSpoken.textContent = item.spoken;
    pLine.textContent = item.line;
    pPoint.textContent = `ポイント：${topic.point}`;
    pNg.textContent = topic.ng;
    document.getElementById('msg-phrase').textContent = '';
  }

  pTarget.addEventListener('change', updatePhrase);
  pTopic.addEventListener('change', updatePhrase);
  document.getElementById('btn-copy-phrase').addEventListener('click', () => {
    const text = `【口頭用】\n${pSpoken.textContent}\n\n【LINE用】\n${pLine.textContent}`;
    copyText(text, document.getElementById('msg-phrase'), '言い換え文をコピーしたよ！');
  });
  updatePhrase();

  // =========================================================
  // モード2：パートの空気改善診断
  // =========================================================
  const LEADER_DATA = {
    gap: {
      voice: '「みんな部活の楽しみ方や目標は少しずつ違っていいと思う！ただ、合奏の〇〇分だけは『みんなでいい音を作る時間』として同じ方向を向こう。その代わり休憩はしっかりゆるくいこうね！」',
      ng: 'NG：「もっとやる気出して！」と気持ちを変えようとすること → 代わりに「気持ち」ではなく「この15分だけやること（行動）」を小さく揃えるとうまくいきます。',
      script: [
        'まず感謝：「いつも練習お疲れ様！みんなそれぞれ忙しい中きてくれてありがとう」',
        '目標の共有：「次の本番（コンクール）で、客席にこれだけは届けたいっていう1つの目標を決めよう」',
        '小さな約束：「練習の最初の15分だけ全員集中モード、あとは気楽に質問し合う時間にしよう」',
        '意見募集：「今の練習で『ここがキツい・こうしたい』ってことある？」'
      ]
    },
    tense: {
      voice: '「さっきはちょっと言い方キツくなっちゃってごめんね！みんなのことを責めたいんじゃなくて、この曲を最高にカッコよくしたいだけなんだ。よかった所から一緒に確認しよう！」',
      ng: 'NG：ダメ出しを3つ連続で言うこと → 代わりに「よかった点1つ＋直したい点1つだけ」のルールにすると、空気が一気に柔らかくなります。',
      script: [
        'リセット宣言：「ちょっと真面目になりすぎて空気重かったね、一回深呼吸しよう！」',
        '良い点出し：「今日の演奏で『ここ良かった！』って場所を1人1個言ってみよう」',
        '課題は1つだけ：「じゃあ今日は〇〇小節の1か所だけ良くして終わりにしよう」',
        '締め：「よし、いい感じで終われたね！お疲れ様！」'
      ]
    },
    wall: {
      voice: '「私もまだ吹けないところいっぱいあるから、分からないことはどんどん聞いてね！むしろ後輩からの『ここ聴きづらいです』って意見が一番助かるんだ！」',
      ng: 'NG：「何でも聞いてね！」と言うだけ（後輩は聞きづらい） → 代わりに「今日の〇〇小節、吹きにくい人いる？」「指使いこれで合ってる？」と先輩側から2択で聞くと話しやすくなります。',
      script: [
        '雑談30秒：「最近のマイブームとかテストどうだった？軽く話そう」',
        '先輩の弱み開示：「実は私、〇〇小節の指回しめっちゃ苦手なんだよね」',
        '2択で質問：「みんなは『テンポ』と『音程』どっちが今の課題だと思う？」',
        'ペア練習：「じゃあ5分だけ学年混ぜてペアで吹き合ってみよう！」'
      ]
    },
    before: {
      voice: '「本番前だから焦るよね、私も緊張してる！でも全部完璧にしようとすると苦しくなるから、今日は『絶対に外さない大事な3か所』だけ確認して自信をつけよう！」',
      ng: 'NG：直前に新しいダメ出しを増やすこと → 代わりに「すでにできていること」を言葉にして安心感を作るほうが本番のパフォーマンスは上がります。',
      script: [
        '安心の言葉：「ここまで本当に積み上げてきたから大丈夫！」',
        'できたこと確認：「1か月前より明らかに良くなった場所を共有しよう」',
        '最終確認：「本番で絶対揃える合図（ブレス・アイコンタクト）だけ3つ確認」',
        '笑顔で締め：「最後は一番楽しいフレーズを思いっきり吹いて終わろう！」'
      ]
    },
    sandwich: {
      voice: '「（顧問／部長へ）パートのみんなも頑張っているのですが、いま少し負担や不安が溜まっている様子なので、優先順位を2つに絞って伝えてもよろしいでしょうか？」',
      ng: 'NG：上の厳しい言葉をそのまま下に丸投げすること（板挟みで自分が潰れる） → あなたは「翻訳係」。厳しい要求を「具体的な1ステップ」に噛み砕いて渡し、下の本音も1つに絞って上へ上げましょう。',
      script: [
        '自分の限界を認める：「1人で全部背負わなくていい」と紙に書く',
        '相談相手を1人決める：同級生や副リーダーに「ちょっと板挟みでしんどい」と5分だけ話す',
        '要求を翻訳する：顧問の指示を「今週はこれ1個だけやる」に絞る',
        '役割を1つ手放す：出欠管理・チューナー係などを他のメンバーにお願いする'
      ]
    }
  };

  const lScene = document.getElementById('l-scene');
  const lVoice = document.getElementById('l-voice');
  const lNg = document.getElementById('l-ng');
  const lScript = document.getElementById('l-script');

  function updateLeader() {
    const d = LEADER_DATA[lScene.value];
    lVoice.textContent = d.voice;
    lNg.textContent = d.ng;
    lScript.innerHTML = d.script.map((s) => `<li>${s}</li>`).join('');
    document.getElementById('msg-leader').textContent = '';
  }

  lScene.addEventListener('change', updateLeader);
  document.getElementById('btn-copy-leader').addEventListener('click', () => {
    const d = LEADER_DATA[lScene.value];
    const text = `【声かけ】\n${d.voice}\n\n【5分ミーティング台本】\n${d.script.map((s, i) => `${i + 1}. ${s}`).join('\n')}`;
    copyText(text, document.getElementById('msg-leader'), '声かけ＆台本をコピーしたよ！');
  });
  updateLeader();

  // =========================================================
  // モード3：緊張タイプ別 対策カード
  // =========================================================
  const NERVES_RULES = {
    shake: {
      prep: '心拍数を上げた状態（軽く階段を上った直後など）で冒頭8小節だけ吹く練習をしておくと、本番に近い感覚に慣れておけます。',
      just: '肩をギュッと5秒すくめて一気にストンと落とす「筋弛緩法」を3回。指先を温めておきましょう。',
      stage: '「震えても息を前に流し続ければ音は絶対に鳴る！」'
    },
    breath: {
      prep: '「4秒吸って→8秒細く吐く」呼吸法を毎晩3セット。吸うことより「先に吐き切る」クセをつけましょう。',
      just: '本番5分前に、口をすぼめてゆっくり息を吐き切る（吐き切ると、次の息が入りやすくなります）。',
      stage: '「吸おうと力まず、まずフーッと吐いてから自然に入れる」'
    },
    dry: {
      prep: '本番当日はカフェイン（コーヒー・濃いお茶）を控えめにし、こまめに常温の水を飲む習慣を作ります。',
      just: '口を閉じて、舌を歯ぐきに沿ってゆっくり回す。飲める場所なら、水をひと口飲んでおく。',
      stage: '「口が少し乾いていても、息のスピードがあれば発音できる」'
    },
    blank: {
      prep: '楽譜に「息を吸う場所」「見るべき指揮・仲間」など、パッと見て1秒で分かる大きな目印を3か所だけ書いておく。',
      just: '楽器を吹かず、頭の中で「冒頭のテンポと最初の1音」だけを3回ゆっくり再生する。',
      stage: '「もし1音飛んでも止まらず、次の小節の頭から涼しい顔で合流すればOK！」'
    },
    fear: {
      prep: '「ミスしない目標」ではなく「客席の一番後ろに温かい音を届ける」など、行動の目標に書き換えておく。',
      just: '「緊張してる＝本気で大事に思ってる証拠。今のドキドキは集中力の燃料！」と声に出さず唱える。',
      stage: '「完璧じゃなくていい。今の自分にできる精一杯の音楽を届けよう」'
    }
  };

  const nChecks = document.querySelectorAll('#n-checks input[type="checkbox"]');
  const nPrep = document.getElementById('n-prep');
  const nJust = document.getElementById('n-just');
  const nStage = document.getElementById('n-stage');

  function updateNerves() {
    const selected = Array.from(nChecks).filter((c) => c.checked).map((c) => c.value);
    const keys = selected.length > 0 ? selected : ['breath', 'fear'];
    nPrep.innerHTML = keys.map((k) => `<li>${NERVES_RULES[k].prep}</li>`).join('');
    nJust.innerHTML = keys.map((k) => `<li>${NERVES_RULES[k].just}</li>`).join('');
    nStage.innerHTML = keys.map((k) => `<li><strong>${NERVES_RULES[k].stage}</strong></li>`).join('');
    document.getElementById('msg-nerves').textContent = '';
  }

  nChecks.forEach((c) => c.addEventListener('change', updateNerves));
  document.getElementById('btn-copy-nerves').addEventListener('click', () => {
    const selected = Array.from(nChecks).filter((c) => c.checked).map((c) => c.value);
    const keys = selected.length > 0 ? selected : ['breath', 'fear'];
    const text =
      `【マイ本番緊張対策カード】\n` +
      `■ 1週間前〜前日\n${keys.map((k) => `・${NERVES_RULES[k].prep}`).join('\n')}\n\n` +
      `■ 本番直前30分〜5分\n${keys.map((k) => `・${NERVES_RULES[k].just}`).join('\n')}\n\n` +
      `■ ステージ上のお守り\n${keys.map((k) => `・${NERVES_RULES[k].stage}`).join('\n')}`;
    copyText(text, document.getElementById('msg-nerves'), '対策カードをコピーしたよ！スマホのメモに保存してお守りにしてね。');
  });
  updateNerves();

  // =========================================================
  // モード4：モヤモヤ整理シート
  // =========================================================
  const orgInputs = document.querySelectorAll('[data-org]');
  const oMemo = document.getElementById('o-memo');
  const oBars = document.getElementById('o-bars');
  const oAdvice = document.getElementById('o-advice');
  const oSummary = document.getElementById('o-summary');

  const ORG_LABELS = {
    rel: '人間関係・上下関係',
    tech: '技術・上達のプレッシャー',
    time: '勉強・体力・時間の限界',
    policy: '顧問・部の方針への違和感'
  };

  function updateOrg() {
    /** @type {Record<string, number>} */
    const vals = {};
    orgInputs.forEach((el) => {
      const k = el.getAttribute('data-org');
      const v = Number(el.value);
      vals[k] = v;
      document.getElementById(`val-${k}`).textContent = `${v} / 5`;
    });

    const stressKeys = ['rel', 'tech', 'time', 'policy'];
    const sorted = stressKeys.map((k) => ({ k, label: ORG_LABELS[k], v: vals[k] })).sort((a, b) => b.v - a.v);

    oBars.innerHTML = sorted.map((item) => `
      <div class="bar-row">
        <div class="bar-label"><span>${item.label}</span><span>${item.v} / 5</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${(item.v / 5) * 100}%"></div></div>
      </div>
    `).join('');

    const top = sorted[0];
    const love = vals.love;
    let advice = '';
    if (top.v <= 1) {
      advice = '数字では、負担は小さめに出ています。まずはしっかり休んでみましょう。数字に出ないつらさがあるときは、それも大事なサインです。一人で抱えず、話しやすい人に伝えてみてください。';
    } else if (love >= 3) {
      advice = `いちばん負担になっているのは「${top.label}」ですが、音楽自体への気持ち（${love}/5）はまだ残っています。「辞める／続ける」の0か100かで即決せず、まずは「${top.label}」の負担を少し減らす相談（休養・頻度調整・距離感の見直し）から試すのがおすすめです。`;
    } else {
      advice = `「${top.label}」の負担が大きく、気力も消耗しているサインです。無理に我慢を続ける必要はありません。下の相談メモを使って、まずは保護者の方や信頼できる大人に今の正直な気持ちを共有してみてください。`;
    }
    oAdvice.textContent = advice;

    const memoText = oMemo.value.trim();
    oSummary.textContent =
      `【今の自分の気持ち整理メモ】\n` +
      `いま部活のことで少し悩んでいて、話を聞いてもらいたいです。\n` +
      `一番しんどく感じていること：${top.label}（${top.v}/5）\n` +
      `その他の負担：${sorted.slice(1).map((x) => `${x.label}(${x.v}/5)`).join('・')}\n` +
      `音楽自体を続けたい気持ち：${love}/5\n` +
      (memoText ? `気になっていること：${memoText}\n` : '') +
      `今すぐ結論を出したいわけではなく、少し負担を減らせる方法や今後のことを一緒に相談したいです。`;

    document.getElementById('msg-org').textContent = '';
  }

  orgInputs.forEach((el) => el.addEventListener('input', updateOrg));
  oMemo.addEventListener('input', updateOrg);
  document.getElementById('btn-copy-org').addEventListener('click', () => {
    copyText(oSummary.textContent, document.getElementById('msg-org'), '相談メモをコピーしたよ！そのまま親や信頼できる人に見せてもOK。');
  });
  updateOrg();
})();
