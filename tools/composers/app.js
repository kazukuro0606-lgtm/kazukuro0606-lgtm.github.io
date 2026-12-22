/**
 * @file app.js
 * @description 作曲家プロフィール・作風・演奏注意点辞典の検索・時代フィルタ・描画モジュール
 */

(function () {
  'use strict';

  const CD = window.ComposersData;

  let currentQuery = '';
  let currentEra = 'すべて';

  const elSearch = document.getElementById('composer-search');
  const elClear = document.getElementById('btn-clear-composer');
  const elEraTabs = document.getElementById('era-tabs');
  const elCount = document.getElementById('composer-count');
  const elList = document.getElementById('composer-list');

  function init() {
    renderEraTabs();
    bindEvents();
    renderList();
  }

  function renderEraTabs() {
    elEraTabs.innerHTML = '';
    CD.ERAS.forEach(function (era) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-tab' + (currentEra === era ? ' is-active' : '');
      btn.textContent = era;
      btn.addEventListener('click', function () {
        currentEra = era;
        renderEraTabs();
        renderList();
      });
      elEraTabs.appendChild(btn);
    });
  }

  function bindEvents() {
    elSearch.addEventListener('input', function (e) {
      currentQuery = e.target.value;
      renderList();
    });
    elClear.addEventListener('click', function () {
      currentQuery = '';
      currentEra = 'すべて';
      elSearch.value = '';
      renderEraTabs();
      renderList();
    });
  }

  function renderList() {
    const items = CD.filterComposers(currentQuery, currentEra);
    elCount.textContent = items.length + '名の作曲家が見つかりました（全' + CD.COMPOSERS.length + '名収録）';
    elList.innerHTML = '';

    if (items.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'card';
      empty.innerHTML = '<p style="margin:0;color:var(--muted);">該当する作曲家が見つかりませんでした。名前・代表曲・国名（例：ベートーヴェン、新世界、イギリス）などで試してみてください。</p>';
      elList.appendChild(empty);
      return;
    }

    items.forEach(function (c) {
      const card = document.createElement('article');
      card.className = 'card composer-card';

      const featuresHtml = c.features.map(function (f) {
        return '<li>' + richText(f) + '</li>';
      }).join('');

      const tipsHtml = c.playingTips.map(function (t) {
        return '<li>' + richText(t) + '</li>';
      }).join('');

      const worksHtml = c.majorWorks.map(function (w) {
        return '<span class="work-chip">' + escapeHtml(w) + '</span>';
      }).join('');

      card.innerHTML =
        '<div class="composer-header">' +
          '<div>' +
            '<h2 class="composer-name"><a href="./pages/' + encodeURIComponent(c.id) + '.html">' + escapeHtml(c.name) + '</a> <span class="composer-orig">' + escapeHtml(c.originalName) + '</span></h2>' +
            '<p class="composer-meta">' + escapeHtml(c.years) + ' ／ ' + escapeHtml(c.country) + ' — <strong>' + escapeHtml(c.tagline) + '</strong></p>' +
          '</div>' +
          '<span class="badge-era">' + escapeHtml(c.era) + '</span>' +
        '</div>' +
        '<p class="composer-profile">' + richText(c.profile) + '</p>' +
        '<div class="composer-grid">' +
          '<div class="sub-panel">' +
            '<h3>作品の特徴</h3>' +
            '<ul>' + featuresHtml + '</ul>' +
          '</div>' +
          '<div class="sub-panel sub-panel-tips">' +
            '<h3>🎺 演奏するうえでの注意点</h3>' +
            '<ul>' + tipsHtml + '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="composer-footer">' +
          '<div class="works-row"><span>代表作：</span>' + worksHtml + '</div>' +
          '<a class="btn btn-primary btn-sm" href="./pages/' + encodeURIComponent(c.id) + '.html">詳細ページへ →</a>' +
        '</div>';

      elList.appendChild(card);
    });
  }

  function richText(str) {
    return escapeHtml(str).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  init();
})();
