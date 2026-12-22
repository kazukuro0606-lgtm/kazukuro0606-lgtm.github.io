/**
 * @file app.js
 * @description 音楽用語「本来の語源＆作曲家別ニュアンス」辞典の検索・フィルタ・描画モジュール
 */

(function () {
  'use strict';

  const MTD = window.MusicTermsData;

  let currentQuery = '';
  let currentCategory = 'すべて';
  let currentLang = 'すべて';
  let currentInitial = 'ALL';

  const elSearchInput = document.getElementById('term-search');
  const elClearSearch = document.getElementById('btn-clear-search');
  const elQuickChips = document.getElementById('quick-chips');
  const elCategoryTabs = document.getElementById('category-tabs');
  const elLangSelect = document.getElementById('lang-select');
  const elAzBar = document.getElementById('az-bar');
  const elResultCount = document.getElementById('result-count');
  const elTermList = document.getElementById('term-list');

  /**
   * 初期化
   */
  function init() {
    renderQuickChips();
    renderCategoryTabs();
    renderLangSelect();
    renderAzBar();
    bindEvents();
    renderList();
  }

  /**
   * A〜Z アルファベット頭文字索引バーを描画
   */
  function renderAzBar() {
    elAzBar.innerHTML = '';
    const letters = Array.from(new Set(MTD.TERMS.map(function (t) {
      return t.term.normalize('NFD').replace(/[\u0300-\u036f]/g, '').charAt(0).toUpperCase();
    }))).sort();

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'az-btn' + (currentInitial === 'ALL' ? ' is-active' : '');
    allBtn.textContent = 'ALL';
    allBtn.addEventListener('click', function () {
      currentInitial = 'ALL';
      renderAzBar();
      renderList();
    });
    elAzBar.appendChild(allBtn);

    letters.forEach(function (ch) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'az-btn' + (currentInitial === ch ? ' is-active' : '');
      btn.textContent = ch;
      btn.addEventListener('click', function () {
        currentInitial = ch;
        renderAzBar();
        renderList();
      });
      elAzBar.appendChild(btn);
    });
  }

  /**
   * 定番用語のクイック検索チップを描画
   */
  function renderQuickChips() {
    elQuickChips.innerHTML = '';
    MTD.QUICK_IDS.forEach(function (id) {
      const item = MTD.TERMS.find(function (t) { return t.id === id; });
      if (!item) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quick-chip';
      btn.textContent = item.term;
      btn.addEventListener('click', function () {
        currentQuery = item.term;
        currentCategory = 'すべて';
        currentLang = 'すべて';
        currentInitial = 'ALL';
        elSearchInput.value = item.term;
        elLangSelect.value = 'すべて';
        renderCategoryTabs();
        renderAzBar();
        renderList();
      });
      elQuickChips.appendChild(btn);
    });
  }

  /**
   * カテゴリフィルタタブを描画
   */
  function renderCategoryTabs() {
    elCategoryTabs.innerHTML = '';
    MTD.CATEGORIES.forEach(function (cat) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-tab' + (currentCategory === cat ? ' is-active' : '');
      btn.textContent = cat;
      btn.addEventListener('click', function () {
        currentCategory = cat;
        renderCategoryTabs();
        renderList();
      });
      elCategoryTabs.appendChild(btn);
    });
  }

  /**
   * 言語フィルタの選択肢を描画
   */
  function renderLangSelect() {
    elLangSelect.innerHTML = '';
    MTD.LANGUAGES.forEach(function (lang) {
      const opt = document.createElement('option');
      opt.value = lang;
      opt.textContent = lang === 'すべて' ? '言語：すべて' : lang;
      elLangSelect.appendChild(opt);
    });
  }

  /**
   * イベント設定
   */
  function bindEvents() {
    elSearchInput.addEventListener('input', function (e) {
      currentQuery = e.target.value;
      renderList();
    });
    elClearSearch.addEventListener('click', function () {
      currentQuery = '';
      currentCategory = 'すべて';
      currentLang = 'すべて';
      currentInitial = 'ALL';
      elSearchInput.value = '';
      elLangSelect.value = 'すべて';
      renderCategoryTabs();
      renderAzBar();
      renderList();
    });
    elLangSelect.addEventListener('change', function (e) {
      currentLang = e.target.value;
      renderList();
    });
  }

  /**
   * 検索結果カード一覧を描画
   */
  const PAGE_SIZE = 20;
  let shown = PAGE_SIZE;

  function renderList(keepShown) {
    if (keepShown !== true) shown = PAGE_SIZE;
    const items = MTD.filterTerms(currentQuery, currentCategory, currentLang, currentInitial);
    elResultCount.textContent = items.length + '件の用語が見つかりました（全' + MTD.TERMS.length + '語収録）';
    elTermList.innerHTML = '';

    if (items.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'card';
      empty.innerHTML = '<p style="margin:0;color:var(--text-muted);">該当する用語が見つかりませんでした。スペルやカタカナ（例：アレグロ、dolce、歩く）を変えて試してみてください。</p>';
      elTermList.appendChild(empty);
      return;
    }

    items.slice(0, shown).forEach(function (item) {
      const card = document.createElement('article');
      card.className = 'card term-card';
      card.id = 'term-' + item.id;

      const composerListHtml = item.composerDiffs.map(function (c) {
        return '<li><strong>' + escapeHtml(c.composer) + '</strong>：' + richText(c.note) + '</li>';
      }).join('');

      const relatedHtml = item.relatedIds
        .map(function (rid) {
          const found = MTD.TERMS.find(function (t) { return t.id === rid; });
          if (!found) return '';
          return '<button type="button" class="related-btn" data-jump="' + escapeHtml(found.term) + '">' + escapeHtml(found.term) + '</button>';
        })
        .join('');

      card.innerHTML =
        '<div class="term-header">' +
          '<div>' +
            '<h2 class="term-title"><a href="./terms/' + encodeURIComponent(item.id) + '.html">' + escapeHtml(item.term) + '</a> <span class="term-reading">（' + escapeHtml(item.reading) + '）</span></h2>' +
            '<p class="term-dict">一般的な訳：<strong>' + escapeHtml(item.dictionaryMeaning) + '</strong></p>' +
          '</div>' +
          '<div class="term-badges">' +
            '<span class="badge-lang">' + escapeHtml(item.lang) + '</span>' +
            '<span class="badge-cat">' + escapeHtml(item.category) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="origin-box">' +
          '<div class="origin-label">語源・元の言葉の意味</div>' +
          '<p class="origin-word">' + escapeHtml(item.originalWord) + '</p>' +
          '<p class="origin-desc">' + richText(item.coreNuance) + '</p>' +
        '</div>' +
        '<div class="term-section">' +
          '<h3>時代・作曲家による使い方の違い</h3>' +
          '<ul class="composer-list">' + composerListHtml + '</ul>' +
        '</div>' +
        '<div class="tip-box">' +
          '<strong>🎺 吹奏楽での演奏ヒント：</strong>' + richText(item.bandTip) +
        '</div>' +
        '<div class="card-footer-row">' +
          (relatedHtml ? '<div class="related-row"><span>関連用語：</span>' + relatedHtml + '</div>' : '<div></div>') +
          '<a class="btn btn-primary btn-sm" href="./terms/' + encodeURIComponent(item.id) + '.html">参考演奏・詳細ページへ →</a>' +
        '</div>';

      card.querySelectorAll('.related-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const targetTerm = btn.getAttribute('data-jump') || '';
          currentQuery = targetTerm;
          currentCategory = 'すべて';
          currentLang = 'すべて';
          currentInitial = 'ALL';
          elSearchInput.value = targetTerm;
          elLangSelect.value = 'すべて';
          renderCategoryTabs();
          renderAzBar();
          renderList();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });

      elTermList.appendChild(card);
    });

    const rest = items.length - shown;
    if (rest > 0) {
      const more = document.createElement('button');
      more.type = 'button';
      more.className = 'btn btn-secondary';
      more.style.cssText = 'display:flex;width:100%;min-height:48px;margin-top:16px;';
      more.textContent = 'もっと見る（あと' + rest + '語）';
      more.addEventListener('click', function () {
        const from = shown;
        shown += PAGE_SIZE;
        renderList(true);
        const next = elTermList.children[from];
        if (next) {
          next.tabIndex = -1;
          next.focus({ preventScroll: true });
        }
      });
      elTermList.appendChild(more);
    }
  }

  /**
   * HTML エスケープ
   * @param {string} str
   * @returns {string}
   */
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
