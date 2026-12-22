/**
 * @fileoverview 吹奏楽部の悩みサポート
 * 文章は index.html に直接書いてある（JavaScript が動かなくても全部読める）。
 * ここでは、悩みの切り替え、伝え方の文、緊張カード、整理メモだけを扱う。
 * 悩みの内容は人に見られたくないので、保存も送信もしない。
 */
(function () {
  'use strict';

  const root = document.documentElement;
  const worries = Array.from(document.querySelectorAll('.worry'));
  const $ = (id) => document.getElementById(id);
  root.classList.add('js');

  // ---- 悩みの切り替え（URL の # で決める。スマホの「戻る」も使える） ----
  function route(moveFocus) {
    const id = location.hash.slice(1);
    if (id === 'soudan' || id === 'okuru') return;
    const open = worries.find((w) => w.id === id) || null;
    worries.forEach((w) => w.classList.toggle('is-open', w === open));
    root.classList.toggle('has-open', !!open);
    if (open) {
      open.scrollIntoView({ block: 'start', behavior: 'instant' });
      if (moveFocus) open.querySelector('h2').focus({ preventScroll: true });
    } else if (moveFocus) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }
  window.addEventListener('hashchange', () => route(true));

  // ---- コピー ----
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('.js-copy');
    if (!btn) return;
    const text = btn.parentElement.querySelector('.say-text').textContent;
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = 'コピーしました';
    } catch (_) {
      btn.textContent = 'コピーできませんでした';
    }
    setTimeout(() => { btn.textContent = 'コピー'; }, 2000);
  });

  // ---- 注意・お願いの伝え方 ----
  const PHRASES = {
    tempo: {
      place: true,
      tip: '「走ってる」とだけ言うより、「一緒に確かめよう」まで言うと、次にやることが分かります。',
      senior: '{p}で、テンポがそろっていない気がします。メトロノームで一度、合わせてもらえませんか？',
      peer: '{p}、だんだん速くなってるかも。録音して、一緒に聴いてみない？',
      junior: '{p}で少し速くなってるよ。まずゆっくりのテンポで、一緒にやってみよう。',
      teacher: '{p}で、パートのテンポがそろいません。どの音を聴いて合わせるといいですか？'
    },
    volume: {
      place: true,
      tip: '「小さくして」より「何を聴かせたいか」を言うと、どのくらい下げるかを相手が考えられます。',
      senior: '{p}で、メロディーが少し聴こえにくいです。伴奏の音量を、一度そろえてもらえませんか？',
      peer: '{p}、メロディーが隠れてるかも。伴奏を少しおさえて、もう一回やってみない？',
      junior: '{p}は、メロディーが主役だよ。メロディーが聴こえるくらいの音量で吹いてみよう。',
      teacher: '{p}で、私たちの音は大きすぎませんか？ 客席でどう聴こえるか、教えてください。'
    },
    pitch: {
      place: true,
      tip: 'だれか1人のせいにせず、2人ずつ音をのばして、どこでずれるかを一緒に探します。',
      senior: '{p}の音が、うまく合いません。一緒に音をのばして、確かめてもらえませんか？',
      peer: '{p}の音、うなって聴こえる。2人ずつのばして、確かめてみない？',
      junior: '{p}の音、少しずれてるみたい。私も吹くから、一緒にのばして合わせてみよう。',
      teacher: '{p}の和音が合いません。どの音を基準にすればいいですか？'
    },
    chat: {
      place: false,
      tip: '「静かにして」だけだと、いつまでか分かりません。終わりの時間を付けます。',
      senior: 'すみません、あと10分だけ合わせてもらえませんか？ 終わらせたいところがあります。',
      peer: 'あと10分だけ集中しよう。終わったら、続き聞かせて。',
      junior: '今は音を聴きたいから、終わるまで待ってね。10分たったら休けいにしよう。',
      teacher: 'パート練で集中が続きません。時間の区切り方を、相談してもいいですか？'
    },
    basics: {
      place: false,
      tip: '「基礎練が足りない」ではなく、曲のどこが楽になるかを一緒に言います。',
      senior: 'パート練の最初に5分だけ、ロングトーンを入れてもいいですか？ 曲の出だしをそろえたいです。',
      peer: '出だしがそろわないから、最初の5分だけロングトーンしない？',
      junior: '曲の前に5分だけ、ロングトーンを一緒にやろう。出だしの音が出しやすくなるよ。',
      teacher: '出だしをそろえたいです。パート練の最初の5分で、何をするといいですか？'
    },
    late: {
      place: false,
      tip: '先に理由を聞きます。塾や体調など、本人にはどうにもできない事情があるかもしれません。',
      senior: '最近、先輩がいない日が多くて心配しています。来られる曜日を教えてもらえると、練習を組みやすいです。',
      peer: '最近、来られない日が多いけど、何かあった？ 来られる日に合わせて、練習を決めたいな。',
      junior: '最近、遅れることが多いけど、何かあった？ 困っていることがあったら教えてね。',
      teacher: 'パートで、休みが続いている人がいます。どう声をかけたらいいか、相談してもいいですか？'
    }
  };
  function updatePhrase() {
    const t = PHRASES[$('p-topic').value];
    const place = $('p-place').value.trim() || 'ここ';
    $('p-out').textContent = t[$('p-target').value].split('{p}').join(place);
    $('p-tip').textContent = t.tip;
    $('p-place-field').hidden = !t.place;
  }
  ['p-target', 'p-topic'].forEach((id) => $(id).addEventListener('change', updatePhrase));
  $('p-place').addEventListener('input', updatePhrase);
  updatePhrase();

  // ---- 緊張カード ----
  const NERVES = {
    shake: ['階段を上がってすぐ、息がはずんだまま最初の8小節を吹いてみる', '肩を上げて5秒力を入れ、ストンと落とす。3回', 'ふるえていても、息は前に送る'],
    breath: ['4つ数えて吸い、8つ数えて吐く。毎日3回', 'まず、ゆっくり全部吐く', '吐いてから吸う'],
    dry: ['本番の日に飲む水を用意しておく', '舞台に出る前に、水をひと口', 'つばを飲んでから、楽器を構える'],
    blank: ['楽譜の3か所に、大きな目印を書く（出だし、息を吸うところ、戻るところ）', '最初の1小節だけ、頭の中で歌う', '止まったら、次の目印から入る'],
    fear: ['家族や友だちの前で、一度通して吹く', '「ワクワクしてきた」と口に出す', '間違えても、次の音へ']
  };
  $('n-checks').addEventListener('change', () => {
    const keys = Array.from($('n-checks').querySelectorAll(':checked')).map((c) => c.value);
    const part = (title, i) => `■ ${title}\n${keys.map((k) => `・${NERVES[k][i]}`).join('\n')}`;
    $('n-out').hidden = keys.length === 0;
    $('n-empty').hidden = keys.length > 0;
    $('n-card').textContent = [part('前の日まで', 0), part('舞台に出る前', 1), part('舞台の上で', 2)].join('\n\n');
  });

  // ---- 整理メモ ----
  const PICKS = [['rel', '人間関係'], ['tech', '上達や、オーディション'], ['time', '勉強との両立、体力'], ['policy', '先生や部の方針']];
  $('o-picks').innerHTML = PICKS.map(([k, label]) => `
    <fieldset class="pick"><legend>${label}</legend><div class="pick-row">
      ${['なし', '少しつらい', 'かなりつらい'].map((t, i) => `<label><input type="radio" name="o-${k}" value="${i}"${i === 0 ? ' checked' : ''} />${t}</label>`).join('')}
    </div></fieldset>`).join('');

  function updateOrg() {
    const level = (k) => Number(document.querySelector(`input[name="o-${k}"]:checked`).value);
    const names = (n) => PICKS.filter(([k]) => level(k) === n).map((p) => p[1]).join('、');
    const body = Array.from($('o-body').querySelectorAll(':checked')).map((c) => c.value);
    const memo = $('o-memo').value.trim();
    const want = $('o-want').value;
    const lines = [];
    if (names(2)) lines.push(`かなりつらいこと：${names(2)}`);
    if (names(1)) lines.push(`少しつらいこと：${names(1)}`);
    if (body.length) lines.push(`体のこと：${body.join('、')}`);
    if (memo) lines.push(`伝えたいこと：${memo}`);
    if (want) lines.push(`今の気持ち：${want}`);
    $('o-body-note').hidden = body.length === 0;
    $('o-out').hidden = lines.length === 0;
    $('o-text').textContent = ['部活のことで、話を聞いてほしいです。', ...lines, want ? 'これからどうするか、一緒に考えてほしいです。' : 'まだ気持ちは決まっていません。一緒に考えてほしいです。'].join('\n');
  }
  $('yameru').addEventListener('input', updateOrg);
  $('yameru').addEventListener('change', updateOrg);
  updateOrg();

  // ---- 質問フォーム（form-url.js に回答用URLが入っているときだけ出す） ----
  const formUrl = String(window.KK_FORM_URL || '');
  if (/^https:\/\/(docs\.google\.com\/forms\/|forms\.gle\/)/.test(formUrl) && !/\/edit(\b|$)/.test(formUrl)) {
    $('okuru-link').href = formUrl;
    $('okuru').hidden = false;
  }

  route(false);
})();
