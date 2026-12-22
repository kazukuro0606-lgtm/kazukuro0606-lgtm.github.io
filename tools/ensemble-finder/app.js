/**
 * @fileoverview アンサンブルコンテスト曲 探索ツール
 * 編成カテゴリ・人数（3〜8重奏）・難易度目安・雰囲気・キーワードで絞り込む。
 */
(function () {
  'use strict';

  const PIECES = window.ENSEMBLE_PIECES || [];

  const fGroup = document.getElementById('f-group');
  const fPlayers = document.getElementById('f-players');
  const fGrade = document.getElementById('f-grade');
  const fMood = document.getElementById('f-mood');
  const fKeyword = document.getElementById('f-keyword');
  const hitCount = document.getElementById('hit-count');
  const repGrid = document.getElementById('rep-grid');
  const btnMore = document.getElementById('btn-more');
  const btnReset = document.getElementById('btn-reset');

  const PAGE_SIZE = 20;
  let shown = PAGE_SIZE;

  /**
   * 絞り込み結果を描画する
   */
  function render(keepShown) {
    if (keepShown !== true) shown = PAGE_SIZE;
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
      btnMore.hidden = true;
      repGrid.innerHTML = '<div class="empty-state">条件に合う曲が見つかりませんでした。条件を少し広げて試してみてください！</div>';
      return;
    }

    repGrid.innerHTML = filtered.slice(0, shown).map((p) => {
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
            ${/編曲版|編$/.test(p.composer) ? '<p class="rep-desc" style="font-size:0.8rem;">※編曲もの。楽譜の有無と編成は、楽譜店で確認してください。</p>' : ''}
          </div>
          <div class="rep-links">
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

  [fGroup, fPlayers, fGrade, fMood].forEach((el) => el.addEventListener('change', () => render()));
  fKeyword.addEventListener('input', () => render());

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
