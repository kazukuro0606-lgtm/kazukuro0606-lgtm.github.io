/**
 * @fileoverview 吹奏楽コンクール 自由曲 探索ツール（全80曲対応）
 * 編成規模・グレード目安・バンドの強み・雰囲気・作曲家タグ・キーワードで絞り込む。
 */
(function () {
  'use strict';

  const PIECES = window.CONTEST_PIECES || [];

  const fSize = document.getElementById('f-size');
  const fGrade = document.getElementById('f-grade');
  const fStrength = document.getElementById('f-strength');
  const fMood = document.getElementById('f-mood');
  const fKeyword = document.getElementById('f-keyword');
  const hitCount = document.getElementById('hit-count');
  const repGrid = document.getElementById('rep-grid');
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
        const hay = `${p.title} ${p.composer} ${p.desc} ${p.moodLabel} ${p.sizeLabel}`.toLowerCase();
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
