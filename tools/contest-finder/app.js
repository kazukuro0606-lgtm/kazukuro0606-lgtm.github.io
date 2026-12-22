/**
 * @fileoverview 吹奏楽コンクール 自由曲 探索ツール
 * 種類（自由曲／課題曲・マーチ）・編成規模・グレード目安・バンドの強み・雰囲気・作曲家タグ・キーワードで絞り込む。
 */
(function () {
  'use strict';

  const PIECES = window.CONTEST_PIECES || [];

  const fKind = document.getElementById('f-kind');
  const fSize = document.getElementById('f-size');
  const fGrade = document.getElementById('f-grade');
  const fStrength = document.getElementById('f-strength');
  const fMood = document.getElementById('f-mood');
  const fKeyword = document.getElementById('f-keyword');
  const hitCount = document.getElementById('hit-count');
  const repGrid = document.getElementById('rep-grid');
  const kindHint = document.getElementById('kind-hint');
  const btnMore = document.getElementById('btn-more');
  const btnReset = document.getElementById('btn-reset');
  const quickChips = document.getElementById('quick-chips');

  const QUICK_COMPOSERS = ['樽屋', '福島', '鈴木英史', '八木澤', '広瀬', '片岡', 'リード', 'スパーク', 'ヴァン＝デル・ロースト', 'バーンズ', 'レスピーギ'];

  if (quickChips) {
    quickChips.innerHTML = QUICK_COMPOSERS.map((name) =>
      `<button type="button" class="chip-btn" data-kw="${name}">${name}</button>`
    ).join('');
    quickChips.querySelectorAll('.chip-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        fKeyword.value = btn.getAttribute('data-kw') || '';
        render();
      });
    });
  }

  const KIND_NAMES = { free: '自由曲', set: '課題曲・マーチ' };

  const PAGE_SIZE = 20;
  let shown = PAGE_SIZE;

  /**
   * 現在のフィルタ条件で曲一覧を絞り込み描画する
   */
  function render(keepShown) {
    if (keepShown !== true) shown = PAGE_SIZE;
    const kind = fKind.value;
    const size = fSize.value;
    const grade = fGrade.value;
    const strength = fStrength.value;
    const mood = fMood.value;
    const kw = fKeyword.value.trim().toLowerCase();

    const matched = PIECES.filter((p) => {
      if (size !== 'all' && !p.sizes.includes(size)) return false;
      if (grade !== 'all' && p.grade !== grade) return false;
      if (strength !== 'all' && !p.strengths.includes(strength)) return false;
      if (mood !== 'all' && !p.moods.includes(mood)) return false;
      if (kw) {
        const hay = `${p.title} ${p.composer} ${p.desc} ${p.moodLabel} ${p.sizeLabel}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    const inKind = (p) => kind === 'all' || p.kinds.includes(kind);
    const filtered = matched.filter(inKind);
    const total = PIECES.filter(inKind).length;
    const kindName = KIND_NAMES[kind] || '';

    hitCount.textContent = `${filtered.length}件ヒット（${kindName || '全'}${total}曲中）`;

    // 曲名や作曲家で探したとき、もう一方の種類にだけある曲を見落とさないように知らせる
    const hidden = matched.length - filtered.length;
    kindHint.hidden = !(kw && hidden > 0);
    if (!kindHint.hidden) {
      kindHint.textContent = `「${KIND_NAMES[kind === 'free' ? 'set' : 'free']}」にも${hidden}件あります。すべて表示する`;
    }

    if (filtered.length === 0) {
      btnMore.hidden = true;
      repGrid.innerHTML = '<div class="empty-state">条件に合う曲が見つかりませんでした。条件を少し広げて試してみてください！</div>';
      return;
    }

    repGrid.innerHTML = filtered.slice(0, shown).map((p) => {
      const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(p.ytQuery)}`;
      const dbLink = p.dbUrl
        ? `<a class="rep-link-btn rep-link-btn-primary" href="${p.dbUrl}">楽曲データベースを見る</a>`
        : '';
      return `
        <article class="rep-card">
          <div>
            <div class="rep-badges">
              ${p.kindLabel ? `<span class="rep-badge rep-badge-kind">${p.kindLabel}</span>` : ''}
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

    const rest = filtered.length - shown;
    btnMore.hidden = rest <= 0;
    btnMore.textContent = `もっと見る（あと${rest}件）`;
  }

  btnMore.addEventListener('click', () => {
    const from = shown;
    shown += PAGE_SIZE;
    render(true);
    const next = repGrid.children[from];
    if (next) {
      next.tabIndex = -1;
      next.focus({ preventScroll: true });
    }
  });

  [fKind, fSize, fGrade, fStrength, fMood].forEach((el) => el.addEventListener('change', () => render()));
  fKeyword.addEventListener('input', () => render());

  kindHint.addEventListener('click', () => {
    fKind.value = 'all';
    render();
    fKind.focus();
  });

  btnReset.addEventListener('click', () => {
    fKind.value = 'free';
    fSize.value = 'all';
    fGrade.value = 'all';
    fStrength.value = 'all';
    fMood.value = 'all';
    fKeyword.value = '';
    render();
  });

  render();
})();
