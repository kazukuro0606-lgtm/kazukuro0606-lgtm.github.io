/**
 * @fileoverview 演奏会「MC・曲紹介」台本ジェネレーター
 * 演奏会タイプ・トーン・尺・曲調・聴きどころから、そのまま読めるMC台本と推定秒数を生成する。
 */
(function () {
  'use strict';

  const PRESETS = {
    merry: {
      event: 'teien', tone: 'formal', length: 'standard', mood: 'brilliant',
      title: '喜歌劇《メリー・ウィドウ》セレクション',
      composer: 'レハール作曲、鈴木英史編曲',
      highlight: 'ウィーンの華やかなワルツと、切なく美しい「ヴィリアの歌」の対比にご注目ください。',
      clap: false, encore: false
    },
    tanabata: {
      event: 'teien', tone: 'warm', length: 'standard', mood: 'story',
      title: 'たなばた（The Seventh Night of July）',
      composer: '酒井格作曲',
      highlight: '織姫と彦星の出会いを描くユーフォニアムやアルトサックスの美しいソロをお楽しみください。',
      clap: false, encore: false
    },
    omens: {
      event: 'irai', tone: 'bright', length: 'standard', mood: 'pop',
      title: 'オーメンズ・オブ・ラブ',
      composer: '和泉宏隆作曲、真島俊夫編曲',
      highlight: '吹奏楽ポップスの大定番！爽快なリズムと輝かしいブラスサウンドで会場を盛り上げます！',
      clap: true, encore: false
    },
    encore: {
      event: 'teien', tone: 'bright', length: 'short', mood: 'pop',
      title: '宝島',
      composer: '和泉宏隆作曲、真島俊夫編曲',
      highlight: '部員全員の感謝を込めて、最後まで笑顔でお届けします！',
      clap: true, encore: true
    }
  };

  const OPENINGS = {
    teien: {
      formal: '改めまして、本日は定期演奏会にお越しいただき、誠にありがとうございます。',
      bright: 'みなさん、こんにちは！定期演奏会、楽しんでいただけていますか？',
      warm: '改めまして、今日は私たちの定期演奏会に足を運んでくださり、本当にありがとうございます。'
    },
    irai: {
      formal: '本日はこのような素敵な演奏の機会をいただき、心より御礼申し上げます。',
      bright: 'みなさん、こんにちは！今日はみなさんと一緒に音楽を楽しめるのをすごく楽しみにしてきました！',
      warm: '今日はあたたかく迎えてくださりありがとうございます。みなさんと一緒に楽しい時間を過ごせたら嬉しいです。'
    },
    ensemble: {
      formal: '本日はアンサンブル発表会をご鑑賞いただき、誠にありがとうございます。',
      bright: 'みなさん、こんにちは！ここからは少人数ならではの息の合ったサウンドをお届けします！',
      warm: '少人数だからこそ聞こえてくる楽器同士の会話や響きを、どうぞリラックスしてお楽しみください。'
    },
    recital: {
      formal: '本日はご来場いただき、誠にありがとうございます。',
      bright: '今日は会場にお越しいただき本当にありがとうございます！',
      warm: 'お忙しい中お越しいただき感謝いたします。ここからまた少し空気を変えてお届けします。'
    }
  };

  const MOOD_LINES = {
    brilliant: {
      formal: '華やかで祝祭的な響きに満ちた一曲です。',
      bright: '会場が一気にパッと明るくなる、とっても華やかなナンバーです！',
      warm: '胸が弾むような華やかさと輝きを感じていただける一曲です。'
    },
    dramatic: {
      formal: '壮大なスケールと劇的な展開が印象的な作品です。',
      bright: '聴いているだけで鳥肌が立つような、大迫力のドラマチックな曲です！',
      warm: '静かな場面から一気に広がる、感情豊かなドラマを味わっていただけます。'
    },
    lyrical: {
      formal: '繊細で美しい旋律が心に深く染みわたる作品です。',
      bright: 'ここからは少し雰囲気を変えて、うっとりするような美しいメロディをお届けします。',
      warm: '忙しい日常をふっと忘れるような、やさしく温かい響きに耳を傾けてみてください。'
    },
    pop: {
      formal: '軽快なリズムと親しみやすいメロディで会場を彩る人気曲です。',
      bright: '思わず体が動き出しちゃうような、ノリノリで楽しい曲をお届けします！',
      warm: '聴いているだけで自然と笑顔になれる、軽快で明るい一曲です。'
    },
    story: {
      formal: '豊かな情景描写と物語性が魅力の作品です。',
      bright: 'まるで映画を観ているみたいに、いろんな場面が目の前に浮かんでくる曲です！',
      warm: '音色の移り変わりから、ひとつの物語を想像しながら聴いていただけると嬉しいです。'
    }
  };

  const LONG_BRIDGE = {
    formal: 'この曲に向けて、メンバー一同、フレーズの一音一音や響きのバランスを大切に練習を重ねてまいりました。それぞれの楽器が織りなす色彩の変化にもぜひご注目ください。',
    bright: 'この曲、実は練習のときに細かいリズムやハーモニーを合わせるのにみんなで何度も試行錯誤した思い入れのある曲なんです！ステージ上でアイコンタクトしながら吹く姿にも注目してくださいね！',
    warm: '練習を重ねるうちに、最初は難しかった箇所も少しずつ仲間と息が合うようになり、今では全員が大好きな一曲になりました。その温かさも客席まで届けられたら嬉しいです。'
  };

  const CLAP_LINE = {
    formal: 'よろしければ、演奏に合わせてあたたかい手拍子でご参加いただけますと幸いです。',
    bright: 'みなさんもぜひ、手拍子で一緒に盛り上がってくださいね！',
    warm: 'もしよろしければ、手拍子などで一緒に音楽に参加していただけたら嬉しいです。'
  };

  const ENCORE_OPEN = {
    formal: 'あたたかいアンコールの拍手をいただき、誠にありがとうございます。感謝の気持ちを込めて、最後にもう一曲お届けいたします。',
    bright: 'たくさんのアンコール、本当にありがとうございます！！感謝の気持ちを込めて、最後にもう一曲全力でお届けします！',
    warm: 'あたたかい拍手をありがとうございます。みなさんとまだもう少しだけ一緒にいたくて、最後にもう一曲用意しました。'
  };

  const mEvent = document.getElementById('m-event');
  const mTone = document.getElementById('m-tone');
  const mLength = document.getElementById('m-length');
  const mMood = document.getElementById('m-mood');
  const mTitle = document.getElementById('m-title');
  const mComposer = document.getElementById('m-composer');
  const mHighlight = document.getElementById('m-highlight');
  const optClap = document.getElementById('opt-clap');
  const optEncore = document.getElementById('opt-encore');
  const optPause = document.getElementById('opt-pause');
  const scriptBody = document.getElementById('script-body');
  const mChars = document.getElementById('m-chars');
  const mSec = document.getElementById('m-sec');
  const copyMsg = document.getElementById('copy-msg');

  /**
   * 現在の入力値からMC台本を組み立てる
   */
  function generate() {
    const ev = mEvent.value;
    const tone = mTone.value;
    const len = mLength.value;
    const mood = mMood.value;
    const title = mTitle.value.trim() || '〇〇（曲名）';
    const composer = mComposer.value.trim();
    const highlight = mHighlight.value.trim();
    const pauseMark = optPause.checked ? '［間］' : '';

    const parts = [];

    // 1. 導入
    if (optEncore.checked) {
      parts.push(ENCORE_OPEN[tone]);
    } else if (len !== 'short') {
      parts.push(OPENINGS[ev][tone]);
    }

    // 2. 曲紹介の本体
    const introLead = optEncore.checked
      ? (tone === 'formal' ? 'アンコールにお届けいたしますのは、' : 'アンコールにお届けするのは、')
      : (tone === 'formal' ? '続いてお届けいたしますのは、' : tone === 'bright' ? '続いてお届けするのは、' : '次にお届けするのは、');

    const compPart = composer ? `${composer}、` : '';
    const moodSentence = MOOD_LINES[mood][tone];

    if (len === 'short') {
      parts.push(`${introLead}${pauseMark}${compPart}「${title}」です。${moodSentence}`);
      if (highlight) parts.push(highlight);
    } else {
      parts.push(optEncore.checked ? moodSentence : `続いての曲をご紹介します。${moodSentence}`);
      if (highlight) parts.push(highlight);
      if (len === 'long') parts.push(LONG_BRIDGE[tone]);
    }

    if (optClap.checked) {
      parts.push(CLAP_LINE[tone]);
    }

    // 3. 締めの曲名コール
    if (len === 'short') {
      parts.push(tone === 'formal' ? 'それでは、どうぞお聴きください。' : 'それでは、どうぞお聴きください！');
    } else {
      const closing = tone === 'formal'
        ? `それではお聴きください。${pauseMark}${compPart}「${title}」です。`
        : tone === 'bright'
          ? `それではお聴きください！${pauseMark}${compPart}「${title}」！`
          : `それでは、どうぞお聴きください。${pauseMark}${compPart}「${title}」です。`;
      parts.push(closing);
    }

    const fullText = parts.join('\n\n');
    scriptBody.textContent = fullText;

    // ガイド記号を除いた純粋文字数から読み上げ秒数を算出（約5文字/秒）
    const cleanLen = fullText.replace(/［間］|\s/g, '').length;
    const estSec = Math.max(5, Math.round(cleanLen / 4.8));
    mChars.textContent = `${cleanLen}文字`;
    mSec.textContent = `目安 約${estSec}秒`;
    copyMsg.textContent = '';
  }

  function applyPreset(key) {
    const p = PRESETS[key];
    if (!p) return;
    mEvent.value = p.event;
    mTone.value = p.tone;
    mLength.value = p.length;
    mMood.value = p.mood;
    mTitle.value = p.title;
    mComposer.value = p.composer;
    mHighlight.value = p.highlight;
    optClap.checked = p.clap;
    optEncore.checked = p.encore;
    generate();
  }

  const SAVE_KEY = 'kk-mc-script';
  const fields = [mEvent, mTone, mLength, mMood, mTitle, mComposer, mHighlight, optClap, optEncore, optPause];
  Remember.restoreForm(SAVE_KEY, fields);

  fields.forEach((el) => {
    el.addEventListener(el.matches('select, [type="checkbox"]') ? 'change' : 'input', () => {
      Remember.saveForm(SAVE_KEY, fields);
      generate();
    });
  });

  document.getElementById('btn-forget').addEventListener('click', () => {
    Remember.clear(SAVE_KEY);
    applyPreset('merry');
    optPause.checked = true;
    generate();
    copyMsg.textContent = '保存した入力を消しました。';
  });

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyPreset(btn.getAttribute('data-preset'));
      Remember.saveForm(SAVE_KEY, fields);
    });
  });

  document.getElementById('btn-copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(scriptBody.textContent);
      copyMsg.textContent = '台本をコピーしたよ！そのまま印刷やLINE共有に使えます。';
    } catch (_) {
      copyMsg.textContent = 'コピーに失敗しました。';
    }
  });

  generate();
})();
