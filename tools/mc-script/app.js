/**
 * @fileoverview 曲紹介の台本づくり
 * 書いてもらった内容だけで台本を組み立てる。書いていないことは足さない。
 */
(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const ids = ['m-event', 'm-tone', 'm-target', 'm-title', 'm-composer', 'm-about', 'm-reason', 'm-hard', 'm-highlight', 'opt-first', 'opt-clap', 'opt-encore', 'opt-pause'];
  const fields = ids.map($);
  const SAVE_KEY = 'kk-mc-script-2';

  const PRESETS = {
    merry: {
      'm-event': 'teien', 'm-tone': 'formal', 'm-target': '45',
      'm-title': '喜歌劇《メリー・ウィドウ》セレクション',
      'm-composer': 'レハール作曲、鈴木英史編曲',
      'm-about': 'パリを舞台に、大金持ちの未亡人ハンナと、昔の恋人ダニロの恋を描いた喜歌劇です。',
      'm-reason': '',
      'm-hard': '場面ごとに音楽の表情が変わるので、出だしの音色をそろえる練習をくり返しました。',
      'm-highlight': '華やかなワルツと、静かに歌う「ヴィリアの歌」の違いを、お楽しみください。',
      'opt-first': false, 'opt-clap': false, 'opt-encore': false
    },
    omens: {
      'm-event': 'irai', 'm-tone': 'bright', 'm-target': '30',
      'm-title': 'オーメンズ・オブ・ラブ',
      'm-composer': '和泉宏隆作曲、真島俊夫編曲',
      'm-about': 'フュージョンバンド、T-SQUAREの曲を、吹奏楽に編曲したものです。',
      'm-reason': '',
      'm-hard': '',
      'm-highlight': '終わりの近くで、曲の明るさがぱっと変わるところを、聴いてみてください。',
      'opt-first': false, 'opt-clap': true, 'opt-encore': false
    }
  };

  const GREET = {
    teien: {
      formal: '本日は、私たちの定期演奏会にお越しいただき、ありがとうございます。',
      bright: 'みなさん、こんにちは！ 今日は定期演奏会に来てくださって、ありがとうございます！',
      warm: '今日は、私たちの定期演奏会に来てくださって、ありがとうございます。'
    },
    irai: {
      formal: '本日は、演奏の機会をいただき、ありがとうございます。',
      bright: 'みなさん、こんにちは！ 今日は呼んでくださって、ありがとうございます！',
      warm: '今日は、演奏を聴きに来てくださって、ありがとうございます。'
    },
    ensemble: {
      formal: '本日は、アンサンブル発表会にお越しいただき、ありがとうございます。',
      bright: 'みなさん、こんにちは！ 今日は少ない人数での演奏をお届けします！',
      warm: '今日は、少ない人数での演奏を、近くでゆっくり聴いていってください。'
    },
    recital: {
      formal: '本日は、ご来場いただき、ありがとうございます。',
      bright: 'みなさん、こんにちは！ 今日は来てくださって、ありがとうございます！',
      warm: '今日は、お越しいただき、ありがとうございます。'
    }
  };
  const ENCORE = {
    formal: 'あたたかい拍手を、ありがとうございます。最後に、もう1曲お送りいたします。',
    bright: 'たくさんの拍手、ありがとうございます！ 最後に、もう1曲演奏します！',
    warm: 'たくさんの拍手を、ありがとうございます。最後に、もう1曲だけ聴いてください。'
  };
  const LEAD = {
    formal: (t) => `次の曲は、${t}です。`,
    bright: (t) => `次の曲は、${t}です！`,
    warm: (t) => `次は、${t}です。`
  };
  const CLAP = {
    formal: 'よろしければ、手拍子でご参加ください。',
    bright: 'ぜひ、手拍子で一緒に参加してください！',
    warm: 'よかったら、手拍子で参加してくださいね。'
  };
  const CLOSE = {
    formal: (t) => `それでは、${t}。お聴きください。`,
    bright: (t) => `それでは聴いてください。${t}！`,
    warm: (t) => `それでは、お聴きください。${t}です。`
  };

  /** 文の終わりに「。」がなければ足す */
  const sentence = (s) => {
    const t = s.trim().replace(/\s*\n+\s*/g, '');
    return !t || /[。！？!?」』）)]$/.test(t) ? t : `${t}。`;
  };

  function make() {
    const tone = $('m-tone').value;
    const v = (id) => $(id).value.trim();
    const rawTitle = v('m-title') || '（曲名）';
    const title = /[《》「」『』]/.test(rawTitle) ? rawTitle : `「${rawTitle}」`;
    const pause = $('opt-pause').checked ? '［間］' : '';
    const by = v('m-composer') ? `${v('m-composer')}、` : '';
    const parts = [];
    if ($('opt-encore').checked) parts.push(ENCORE[tone]);
    else if ($('opt-first').checked) parts.push(GREET[$('m-event').value][tone]);
    parts.push(LEAD[tone](`${pause}${by}${title}`));
    ['m-about', 'm-reason', 'm-hard', 'm-highlight'].forEach((id) => { if (v(id)) parts.push(sentence(v(id))); });
    if ($('opt-clap').checked) parts.push(CLAP[tone]);
    parts.push(CLOSE[tone](`${pause}${title}`));
    return parts.join('\n\n');
  }

  /** 1秒に約5文字で計算し、［間］は1秒ずつ足す */
  function seconds(text) {
    const pauses = (text.match(/［間］/g) || []).length;
    const chars = text.replace(/［間］|\s/g, '').length;
    return { chars, sec: Math.round(chars / 5) + pauses };
  }

  function advice(sec, target) {
    const diff = target - sec;
    if (diff > 7) {
      const names = { 'm-about': 'どんな曲？', 'm-reason': 'この曲を選んだ理由', 'm-hard': '練習で大変だったところ', 'm-highlight': '聴いてほしいところ' };
      const empty = Object.keys(names).filter((id) => !$(id).value.trim()).map((id) => `「${names[id]}」`);
      return `あと約${diff}秒ぶん話せます。${empty.length ? `${empty.slice(0, 2).join('か')}を書き足してみてください。` : '具体的な思い出を1文足してみてください。'}`;
    }
    if (diff < -7) return `約${-diff}秒長いです。いちばん伝えたいことを残して、1つ減らしてみてください。`;
    return 'ちょうどいい長さです。';
  }

  function update() {
    const text = make();
    const { chars, sec } = seconds(text);
    $('script-body').textContent = text;
    $('m-chars').textContent = `${chars}文字`;
    $('m-sec').textContent = `読むと約${sec}秒`;
    $('m-advice').textContent = advice(sec, Number($('m-target').value));
    $('copy-msg').textContent = '';
  }

  function fill(values) {
    fields.forEach((f) => {
      if (!(f.id in values)) return;
      if (f.type === 'checkbox') f.checked = values[f.id];
      else f.value = values[f.id];
    });
    update();
  }

  if (!Remember.restoreForm(SAVE_KEY, fields)) fill(PRESETS.merry);
  fields.forEach((f) => f.addEventListener(f.matches('select, [type="checkbox"]') ? 'change' : 'input', () => {
    Remember.saveForm(SAVE_KEY, fields);
    update();
  }));
  document.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => {
    fill(PRESETS[b.dataset.preset]);
    Remember.saveForm(SAVE_KEY, fields);
  }));
  $('btn-forget').addEventListener('click', () => {
    ['m-title', 'm-composer', 'm-about', 'm-reason', 'm-hard', 'm-highlight'].forEach((id) => { $(id).value = ''; });
    ['opt-first', 'opt-clap', 'opt-encore'].forEach((id) => { $(id).checked = false; });
    Remember.saveForm(SAVE_KEY, fields);
    update();
    $('m-title').focus();
  });
  $('btn-copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText($('script-body').textContent);
      $('copy-msg').textContent = 'コピーしました。';
    } catch (_) {
      $('copy-msg').textContent = 'コピーできませんでした。';
    }
  });
  update();
})();
