/**
 * @fileoverview 入力や選択をこのブラウザに保存し、次に開いたときに戻す共通処理。
 * 保存できない環境（プライベートモードなど）では、何もせずそのまま動く。
 */
(function (root) {
  'use strict';

  /** @param {string} key */
  function load(key) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || 'null');
      return v && typeof v === 'object' ? v : null;
    } catch (_) {
      return null;
    }
  }

  /** @param {string} key @param {object} value */
  function save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) { /* 保存できなくても使える */ }
  }

  /** @param {string} key */
  function clear(key) {
    try {
      localStorage.removeItem(key);
    } catch (_) { /* 何もしない */ }
  }

  /**
   * フォーム部品の値を集めて保存する
   * @param {string} key
   * @param {HTMLElement[]} els - id を持つ input / select / textarea
   */
  function saveForm(key, els) {
    const data = {};
    els.forEach(function (el) {
      data[el.id] = el.type === 'checkbox' ? el.checked : el.value;
    });
    save(key, data);
  }

  /**
   * 保存した値を戻す。今は無い選択肢は無視する
   * @param {string} key
   * @param {HTMLElement[]} els
   * @returns {boolean} 戻したかどうか
   */
  function restoreForm(key, els) {
    const data = load(key);
    if (!data) return false;
    els.forEach(function (el) {
      const v = data[el.id];
      if (el.type === 'checkbox') {
        if (typeof v === 'boolean') el.checked = v;
      } else if (typeof v === 'string') {
        if (el.tagName === 'SELECT' && !Array.from(el.options).some(function (o) { return o.value === v; })) return;
        el.value = v;
      }
    });
    return true;
  }

  root.Remember = { load: load, save: save, clear: clear, saveForm: saveForm, restoreForm: restoreForm };
})(window);
