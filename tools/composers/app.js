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
    elCount.textContent = items.length + '人（全部で' + CD.COMPOSERS.length + '人）';
    elList.innerHTML = '';

    if (items.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'card';
      empty.innerHTML = '<p style="margin:0;color:var(--muted);">該当する作曲家が見つかりませんでした。名前・代表曲・国名（例：ベートーヴェン、新世界、イギリス）などで試してみてください。</p>';
      elList.appendChild(empty);
      return;
    }

    CD.ERAS.forEach(function (era) {
      const group = items.filter(function (c) { return c.era === era; });
      if (group.length === 0) return;
      const title = document.createElement('h2');
      title.className = 'era-title';
      title.textContent = era;
      elList.appendChild(title);
      group.forEach(function (c) {
        const a = document.createElement('a');
        a.className = 'composer-link';
        a.href = './pages/' + encodeURIComponent(c.id) + '.html';
        a.innerHTML = '<span><strong>' + escapeHtml(c.name) + '</strong><small>' + escapeHtml(c.years) + ' ／ ' + escapeHtml(c.tagline) + '</small></span>';
        elList.appendChild(a);
      });
    });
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
