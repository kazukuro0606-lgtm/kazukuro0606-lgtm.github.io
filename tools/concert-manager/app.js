/**
 * @file app.js
 * @description 演奏会・本番の幹事ツール（Concert Manager）画面制御モジュール
 *   - マトリクス表（日程×曲目・個人）で一目で全体を俯瞰
 *   - 月間カレンダーからクリックで候補日の追加・解除・確認が可能
 */

(function () {
  'use strict';

  const CM = window.ConcertEngine;
  const STORAGE_KEY = 'kazumuse_concert_manager_v1';

  const urlParams = new URLSearchParams(window.location.search);
  const isAnswerOnlyMode = urlParams.get('mode') === 'answer';

  let project = loadProject();
  let activeTab = isAnswerOnlyMode ? 'answer' : 'dashboard'; // 'dashboard' | 'answer' | 'setup' | 'schedule'
  let selectedMemberId = urlParams.get('member') || (project.members[0] ? project.members[0].id : '');
  let calYear = 2027;
  let calMonth = 0; // 0-indexed (0 = 1月)
  let newDayStart = '18:00';
  let newDayEnd = '21:00';
  let toastTimer = null;

  // 初期表示月は最初の候補日に合わせる
  if (project.days && project.days.length > 0 && project.days[0].date) {
    const parts = project.days[0].date.split('-');
    if (parts.length === 3) {
      calYear = Number(parts[0]);
      calMonth = Number(parts[1]) - 1;
    }
  }

  const elProjectTitle = document.getElementById('project-title-display');
  const elCountdown = document.getElementById('countdown-badge');
  const elTabs = document.getElementById('main-tabs');
  const elView = document.getElementById('tab-view');
  const elToast = document.getElementById('toast-msg');

  function loadProject() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.members) && Array.isArray(parsed.pieces) && Array.isArray(parsed.days)) {
          return parsed;
        }
      }
    } catch (_) { /* ignore */ }
    return CM.createDemoProject();
  }

  function saveProject() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
    } catch (_) { /* ignore */ }
  }

  function showToast(msg) {
    elToast.textContent = msg;
    elToast.style.display = 'block';
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      elToast.style.display = 'none';
    }, 2600);
  }

  function formatDateLabel(isoDate) {
    const d = new Date(isoDate + 'T00:00:00');
    const dows = ['日', '月', '火', '水', '木', '金', '土'];
    return (d.getMonth() + 1) + '/' + d.getDate() + '(' + dows[d.getDay()] + ')';
  }

  function sortDays() {
    project.days.sort(function (a, b) {
      return (a.date + a.start).localeCompare(b.date + b.start);
    });
  }

  function init() {
    renderHeader();
    renderTabs();
    renderActiveTab();
  }

  function renderHeader() {
    elProjectTitle.textContent = project.title || '演奏会・本番の幹事ツール';
    if (project.concertDate) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const target = new Date(project.concertDate + 'T00:00:00');
      const diffDays = Math.ceil((target - today) / (1000 * 60 * 60 * 24));
      elCountdown.textContent = diffDays >= 0
        ? '本番 ' + project.concertDate + '（あと ' + diffDays + ' 日）'
        : '本番 ' + project.concertDate;
    } else {
      elCountdown.textContent = '本番日未設定';
    }
  }

  function renderTabs() {
    if (isAnswerOnlyMode) {
      elTabs.innerHTML =
        '<div style="display:flex;align-items:center;justify-content:space-between;width:100%;flex-wrap:wrap;gap:8px;background:var(--foam);padding:10px 14px;border-left:4px solid var(--brass);">' +
          '<strong>📝 メンバー回答専用ページ（設定や決定操作は非表示）</strong>' +
          '<a class="btn btn-secondary btn-sm" href="./index.html">幹事画面へ戻る</a>' +
        '</div>';
      return;
    }
    const tabDefs = [
      { id: 'dashboard', label: '1. 幹事表＆カレンダー' },
      { id: 'answer', label: '2. メンバー回答（△なし4択）' },
      { id: 'setup', label: '3. カレンダー日程・曲目設定' },
      { id: 'schedule', label: '4. 決定スケジュール' }
    ];
    elTabs.innerHTML = '';
    tabDefs.forEach(function (t) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cm-tab' + (activeTab === t.id ? ' is-active' : '');
      btn.textContent = t.label;
      btn.addEventListener('click', function () {
        activeTab = t.id;
        renderTabs();
        renderActiveTab();
      });
      elTabs.appendChild(btn);
    });
  }

  function renderActiveTab() {
    renderHeader();
    if (activeTab === 'dashboard') {
      renderDashboard();
    } else if (activeTab === 'answer') {
      renderAnswerView();
    } else if (activeTab === 'setup') {
      renderSetupView();
    } else {
      renderScheduleView();
    }
  }

  /**
   * 共通：月間カレンダー HTML を生成する
   * @param {'view'|'edit'} mode view=ダッシュボード俯瞰（クリックで決定切替）, edit=候補日追加・削除
   * @returns {string}
   */
  function buildCalendarHtml(mode) {
    const firstDay = new Date(calYear, calMonth, 1);
    const startDow = firstDay.getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

    const dayByDate = new Map();
    project.days.forEach(function (d) {
      if (!dayByDate.has(d.date)) dayByDate.set(d.date, []);
      dayByDate.get(d.date).push(d);
    });

    const dows = ['日', '月', '火', '水', '木', '金', '土'];
    let cellsHtml = dows.map(function (dow, idx) {
      const cls = idx === 0 ? ' is-sun' : (idx === 6 ? ' is-sat' : '');
      return '<div class="cal-dow' + cls + '">' + dow + '</div>';
    }).join('');

    for (let i = 0; i < startDow; i++) {
      cellsHtml += '<div class="cal-cell is-empty"></div>';
    }

    for (let dayNum = 1; dayNum <= daysInMonth; dayNum++) {
      const iso = calYear + '-' + String(calMonth + 1).padStart(2, '0') + '-' + String(dayNum).padStart(2, '0');
      const matchedDays = dayByDate.get(iso) || [];
      const isConcert = project.concertDate === iso;
      const isDecided = matchedDays.some(function (d) {
        return (project.decidedDayIds || []).indexOf(d.id) !== -1;
      });

      let cls = 'cal-cell';
      let tag = '';
      if (isConcert) {
        cls += ' is-concert';
        tag = '★ 本番';
      } else if (isDecided) {
        cls += ' is-decided';
        tag = '✓ 決定 ' + matchedDays[0].start;
      } else if (matchedDays.length > 0) {
        cls += ' is-candidate';
        tag = '候補 ' + matchedDays[0].start;
      }

      cellsHtml +=
        '<button type="button" class="' + cls + '" data-cal-date="' + iso + '" data-cal-mode="' + mode + '">' +
          '<span class="cal-day-num">' + dayNum + '</span>' +
          (tag ? '<span class="cal-day-tag">' + escapeHtml(tag) + '</span>' : '') +
        '</button>';
    }

    const totalCells = startDow + daysInMonth;
    const remainder = totalCells % 7;
    if (remainder !== 0) {
      for (let k = 0; k < 7 - remainder; k++) {
        cellsHtml += '<div class="cal-cell is-empty"></div>';
      }
    }

    return '' +
      '<div class="cal-header">' +
        '<button type="button" class="btn btn-secondary btn-sm" id="cal-prev">◀ 前月</button>' +
        '<div class="cal-month-title">' + calYear + '年 ' + (calMonth + 1) + '月</div>' +
        '<button type="button" class="btn btn-secondary btn-sm" id="cal-next">次月 ▶</button>' +
      '</div>' +
      '<div class="cal-grid">' + cellsHtml + '</div>' +
      '<div class="cal-legend">' +
        '<span><span class="legend-dot" style="background:var(--foam);"></span>練習候補日</span>' +
        '<span><span class="legend-dot" style="background:var(--brass);"></span>決定済み練習日</span>' +
        '<span><span class="legend-dot" style="background:var(--matcha);"></span>★ 本番日</span>' +
      '</div>';
  }

  function bindCalendarEvents(mode) {
    const prevBtn = document.getElementById('cal-prev');
    const nextBtn = document.getElementById('cal-next');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        calMonth--;
        if (calMonth < 0) { calMonth = 11; calYear--; }
        renderActiveTab();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        calMonth++;
        if (calMonth > 11) { calMonth = 0; calYear++; }
        renderActiveTab();
      });
    }

    elView.querySelectorAll('[data-cal-date]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const iso = btn.getAttribute('data-cal-date');
        if (mode === 'edit') {
          toggleCandidateDate(iso);
        } else {
          // ダッシュボードでは候補日クリックで「決定」トグル
          const existing = project.days.find(function (d) { return d.date === iso; });
          if (existing) {
            toggleDecidedDay(existing.id);
          } else {
            // 候補日でない日をクリックしたらすぐ候補日として追加できる
            toggleCandidateDate(iso);
          }
        }
      });
    });
  }

  function toggleCandidateDate(iso) {
    const idx = project.days.findIndex(function (d) { return d.date === iso; });
    if (idx !== -1) {
      const removed = project.days[idx];
      project.days.splice(idx, 1);
      project.decidedDayIds = (project.decidedDayIds || []).filter(function (id) { return id !== removed.id; });
      saveProject();
      renderActiveTab();
      showToast(removed.label + ' を候補日から外しました。');
    } else {
      const newDay = {
        id: 'd-' + Date.now(),
        date: iso,
        label: formatDateLabel(iso),
        start: newDayStart,
        end: newDayEnd
      };
      project.days.push(newDay);
      sortDays();
      saveProject();
      renderActiveTab();
      showToast(newDay.label + ' ' + newDay.start + '〜' + newDay.end + ' を候補日に追加しました！');
    }
  }

  function toggleDecidedDay(dayId) {
    project.decidedDayIds = project.decidedDayIds || [];
    const idx = project.decidedDayIds.indexOf(dayId);
    if (idx === -1) {
      project.decidedDayIds.push(dayId);
      showToast('練習日に決定しました！「決定スケジュール」タブに反映されます。');
    } else {
      project.decidedDayIds.splice(idx, 1);
      showToast('決定を解除しました。');
    }
    saveProject();
    renderActiveTab();
  }

  // =========================================================================
  // Tab 1: 幹事ダッシュボード（マトリクス表 ＋ カレンダー ＋ タイムテーブル）
  // =========================================================================
  function renderDashboard() {
    sortDays();
    const dayEvals = project.days.map(function (d) {
      return CM.evaluateDay(d, project.pieces, project.members, project.responses);
    });

    // ヘッダー列（各候補日）
    const colHeaders = dayEvals.map(function (de) {
      const isDecided = (project.decidedDayIds || []).indexOf(de.day.id) !== -1;
      return '<th class="' + (isDecided ? 'is-decided-col' : '') + '">' +
        escapeHtml(de.day.label) + '<br><small>' + escapeHtml(de.day.start) + '〜' + escapeHtml(de.day.end) + '</small>' +
        (isDecided ? '<br><small>★決定</small>' : '') +
      '</th>';
    }).join('');

    // 曲目ごとの行
    const pieceRows = project.pieces.map(function (p) {
      const cells = dayEvals.map(function (de) {
        const pr = de.pieceResults.find(function (r) { return r.piece.id === p.id; });
        if (!pr) return '<td>-</td>';
        if (pr.status === 'full') {
          return '<td class="cell-ok">✅ 全時間<span class="cell-sub">' + escapeHtml(pr.overlapText) + '</span></td>';
        }
        if (pr.status === 'partial_full') {
          return '<td class="cell-partial">🕒 揃う<span class="cell-sub">' + escapeHtml(pr.overlapText) + '</span></td>';
        }
        if (pr.status === 'almost') {
          const who = pr.absentMembers[0]
            ? '欠:' + pr.absentMembers[0].member.name
            : (pr.pendingMembers[0] ? '未:' + pr.pendingMembers[0].member.name : '時間ズレ');
          return '<td class="cell-partial">⚠️ あと1名<span class="cell-sub">' + escapeHtml(who) + '</span></td>';
        }
        return '<td class="cell-no">× 不足' + pr.missingCount + '</td>';
      }).join('');
      return '<tr><th>' + escapeHtml(p.title) + '</th>' + cells + '</tr>';
    }).join('');

    // 個人ごとの行（名前のみでスッキリ一覧）
    const memberRows = project.members.map(function (m) {
      const cells = project.days.map(function (d) {
        const r = project.responses[d.id] && project.responses[d.id][m.id];
        if (!r) return '<td class="cell-pending">未回答</td>';
        if (r.status === 'ok') return '<td class="cell-ok">◎ OK</td>';
        if (r.status === 'partial') {
          return '<td class="cell-partial">🕒 ' + escapeHtml(r.from || d.start) + '〜' + escapeHtml(r.to || d.end) +
            (r.note ? '<span class="cell-sub">' + escapeHtml(r.note) + '</span>' : '') + '</td>';
        }
        if (r.status === 'pending') {
          return '<td class="cell-pending">❓ 未定' + (r.note ? '<span class="cell-sub">' + escapeHtml(r.note) + '</span>' : '') + '</td>';
        }
        return '<td class="cell-no">× 欠席' + (r.note ? '<span class="cell-sub">' + escapeHtml(r.note) + '</span>' : '') + '</td>';
      }).join('');
      return '<tr><th>' + escapeHtml(m.name) + '</th>' + cells + '</tr>';
    }).join('');

    // 操作行（決定トグル・LINEコピー・Googleカレンダー追加）
    const actionCells = dayEvals.map(function (de) {
      const isDecided = (project.decidedDayIds || []).indexOf(de.day.id) !== -1;
      const gcalUrl = CM.buildGoogleCalendarUrl(project, de);
      return '<td>' +
        '<div style="display:flex;flex-direction:column;gap:4px;">' +
          '<button type="button" class="btn ' + (isDecided ? 'btn-brass' : 'btn-secondary') + ' btn-sm" data-toggle-decide="' + escapeHtml(de.day.id) + '">' + (isDecided ? '✓ 決定済' : '決定にする') + '</button>' +
          '<button type="button" class="btn btn-primary btn-sm" data-copy-line="' + escapeHtml(de.day.id) + '">LINEコピー</button>' +
          '<a class="btn btn-secondary btn-sm" href="' + escapeHtml(gcalUrl) + '" target="_blank" rel="noopener noreferrer">📅 Googleカレンダー</a>' +
        '</div>' +
      '</td>';
    }).join('');

    // タイムテーブル案一覧
    const ttCards = dayEvals.map(function (de) {
      const ttList = de.timetable.length > 0
        ? '<ul>' + de.timetable.map(function (slot) {
            return '<li><strong>' + escapeHtml(slot.window) + '</strong>：' + escapeHtml(slot.pieceTitle) + ' <small>(' + escapeHtml(slot.note) + ')</small></li>';
          }).join('') + '</ul>'
        : '<p class="muted-small">全揃いの曲はありません（分奏・個別調整向き）。</p>';
      return '<div class="tt-box" style="margin-top:8px;"><strong>📅 ' + escapeHtml(de.day.label) + ' ' + escapeHtml(de.day.start) + '〜' + escapeHtml(de.day.end) + ' の練習メニュー案</strong>' + ttList + '</div>';
    }).join('');

    const baseUrl = window.location.origin + window.location.pathname;
    const answerLink = baseUrl + '?mode=answer';
    const adminLink = baseUrl;

    elView.innerHTML =
      '<section class="card">' +
        '<h2 class="card-title">🔗 共有リンク（回答用と幹事用を分けて保管）</h2>' +
        '<p class="muted-small"><strong>試作版のご注意：</strong>回答は、入力した人の端末の中にだけ保存されます。リンクを送っても、メンバーの回答は幹事の画面に届きません。今は幹事が聞き取って入力してください。</p>' +
        '<div class="form-grid">' +
          '<label>メンバー回答用リンク（LINEグループに共有）' +
            '<div style="display:flex;gap:6px;">' +
              '<input type="text" readonly value="' + escapeHtml(answerLink) + '" />' +
              '<button type="button" class="btn btn-primary btn-sm" id="btn-copy-answer-link">コピー</button>' +
              '<a class="btn btn-secondary btn-sm" href="' + escapeHtml(answerLink) + '" target="_blank" rel="noopener noreferrer">開く</a>' +
            '</div>' +
          '</label>' +
          '<label>幹事用管理リンク（自分だけで保管）' +
            '<div style="display:flex;gap:6px;">' +
              '<input type="text" readonly value="' + escapeHtml(adminLink) + '" />' +
              '<button type="button" class="btn btn-secondary btn-sm" id="btn-copy-admin-link">コピー</button>' +
            '</div>' +
          '</label>' +
        '</div>' +
      '</section>' +
      '<section class="card">' +
        '<h2 class="card-title">1. 日程 × 曲目・個人 ひとめ一覧表</h2>' +
        '<p class="muted-small" style="margin-bottom:10px;">上段が「どの曲が何時〜何時に通せるか」、下段が「誰が遅刻・早退・欠席か」の一覧表です。</p>' +
        '<div class="matrix-scroll">' +
          '<table class="matrix-table">' +
            '<thead><tr><th>曲目 / メンバー</th>' + colHeaders + '</tr></thead>' +
            '<tbody>' +
              '<tr class="section-row"><td colspan="' + (dayEvals.length + 1) + '">■ 曲目ごとの揃い判定（重なり時間帯）</td></tr>' +
              pieceRows +
              '<tr class="section-row"><td colspan="' + (dayEvals.length + 1) + '">■ メンバー別の回答（△なし）</td></tr>' +
              memberRows +
              '<tr class="section-row"><td colspan="' + (dayEvals.length + 1) + '">■ 幹事アクション</td></tr>' +
              '<tr><th>決定 / 連絡</th>' + actionCells + '</tr>' +
            '</tbody>' +
          '</table>' +
        '</div>' +
      '</section>' +
      '<section class="card">' +
        '<h2 class="card-title">2. カレンダーで確認・ワンクリック追加／決定</h2>' +
        '<p class="muted-small" style="margin-bottom:10px;">空き日をクリックすると候補日に追加、候補日をクリックすると「練習日決定」を切り替えられます。</p>' +
        buildCalendarHtml('view') +
      '</section>' +
      '<section class="card">' +
        '<h2 class="card-title">3. 日別の自動タイムテーブル案</h2>' +
        ttCards +
      '</section>';

    bindCalendarEvents('view');

    const btnCopyAns = document.getElementById('btn-copy-answer-link');
    const btnCopyAdm = document.getElementById('btn-copy-admin-link');
    if (btnCopyAns) {
      btnCopyAns.addEventListener('click', function () {
        copyToClipboard(answerLink);
      });
    }
    if (btnCopyAdm) {
      btnCopyAdm.addEventListener('click', function () {
        copyToClipboard(adminLink);
      });
    }

    elView.querySelectorAll('[data-toggle-decide]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toggleDecidedDay(btn.getAttribute('data-toggle-decide'));
      });
    });

    elView.querySelectorAll('[data-copy-line]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const dayId = btn.getAttribute('data-copy-line');
        const targetEval = dayEvals.find(function (de) { return de.day.id === dayId; });
        if (!targetEval) return;
        copyToClipboard(CM.buildLineMessage(project, targetEval));
      });
    });
  }

  // =========================================================================
  // Tab 2: メンバー回答（「△」のない4択回答UI）
  // =========================================================================
  function renderAnswerView() {
    if (!project.members.some(function (m) { return m.id === selectedMemberId; })) {
      selectedMemberId = project.members[0] ? project.members[0].id : '';
    }

    const memberOptions = project.members.map(function (m) {
      return '<option value="' + escapeHtml(m.id) + '"' + (m.id === selectedMemberId ? ' selected' : '') + '>' +
        escapeHtml(m.name) + '</option>';
    }).join('');

    const daysHtml = project.days.map(function (d) {
      const resp = (project.responses[d.id] && project.responses[d.id][selectedMemberId]) || { status: 'ok' };
      const st = resp.status;

      return '<div class="answer-day-card" data-day-id="' + escapeHtml(d.id) + '">' +
        '<div class="answer-day-title"><strong>' + escapeHtml(d.label) + '</strong> ' + escapeHtml(d.start) + '〜' + escapeHtml(d.end) + '</div>' +
        '<div class="choice-grid">' +
          '<button type="button" class="choice-btn' + (st === 'ok' ? ' is-selected is-ok' : '') + '" data-status="ok">◎ 参加OK<br><small>全時間いける</small></button>' +
          '<button type="button" class="choice-btn' + (st === 'partial' ? ' is-selected is-partial' : '') + '" data-status="partial">🕒 一部OK<br><small>遅刻・早退あり</small></button>' +
          '<button type="button" class="choice-btn' + (st === 'pending' ? ' is-selected is-pending' : '') + '" data-status="pending">❓ 未定<br><small>シフト・予定待ち</small></button>' +
          '<button type="button" class="choice-btn' + (st === 'no' ? ' is-selected is-no' : '') + '" data-status="no">× 欠席<br><small>参加できない</small></button>' +
        '</div>' +
        (st === 'partial'
          ? '<div class="extra-input-row">' +
              '<label>参加できる時間：<input type="time" class="inp-from" value="' + escapeHtml(resp.from || d.start) + '" /> 〜 <input type="time" class="inp-to" value="' + escapeHtml(resp.to || d.end) + '" /></label>' +
              '<label>メモ：<input type="text" class="inp-note" placeholder="例：19時合流、20時早退" value="' + escapeHtml(resp.note || '') + '" /></label>' +
            '</div>'
          : '') +
        (st === 'pending' || st === 'no'
          ? '<div class="extra-input-row">' +
              '<label>メモ（任意）：<input type="text" class="inp-note" placeholder="' + (st === 'pending' ? '例：1/5にシフト確定' : '例：授業・本番被り') + '" value="' + escapeHtml(resp.note || '') + '" /></label>' +
            '</div>'
          : '') +
      '</div>';
    }).join('');

    elView.innerHTML =
      '<section class="card">' +
        '<h2 class="card-title">メンバーの回答を入力・変更する（「△」なしの4択）</h2>' +
        '<p class="muted-small">回答を変えると「幹事表＆カレンダー」の表とタイムテーブルが即座に更新されます。</p>' +
        '<div class="member-select-bar">' +
          '<label>回答するメンバー：<select id="member-select">' + memberOptions + '</select></label>' +
        '</div>' +
        daysHtml +
      '</section>';

    document.getElementById('member-select').addEventListener('change', function (e) {
      selectedMemberId = e.target.value;
      renderAnswerView();
    });

    elView.querySelectorAll('.answer-day-card').forEach(function (card) {
      const dayId = card.getAttribute('data-day-id');
      const day = project.days.find(function (d) { return d.id === dayId; });

      card.querySelectorAll('.choice-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const newStatus = btn.getAttribute('data-status');
          if (!project.responses[dayId]) project.responses[dayId] = {};
          const prev = project.responses[dayId][selectedMemberId] || {};
          project.responses[dayId][selectedMemberId] = {
            status: newStatus,
            from: newStatus === 'partial' ? (prev.from || day.start) : undefined,
            to: newStatus === 'partial' ? (prev.to || day.end) : undefined,
            note: prev.note || ''
          };
          saveProject();
          renderAnswerView();
        });
      });

      const inpFrom = card.querySelector('.inp-from');
      const inpTo = card.querySelector('.inp-to');
      const inpNote = card.querySelector('.inp-note');

      if (inpFrom) {
        inpFrom.addEventListener('change', function () {
          project.responses[dayId][selectedMemberId].from = inpFrom.value;
          saveProject();
        });
      }
      if (inpTo) {
        inpTo.addEventListener('change', function () {
          project.responses[dayId][selectedMemberId].to = inpTo.value;
          saveProject();
        });
      }
      if (inpNote) {
        inpNote.addEventListener('input', function () {
          project.responses[dayId][selectedMemberId].note = inpNote.value;
          saveProject();
        });
      }
    });
  }

  // =========================================================================
  // Tab 3: カレンダー日程・曲目・メンバー設定
  // =========================================================================
  function renderSetupView() {
    const presetBtns = CM.ENSEMBLE_PRESETS.map(function (p) {
      return '<button type="button" class="btn btn-secondary btn-sm" data-preset="' + escapeHtml(p.id) + '">＋ ' + escapeHtml(p.name) + 'を追加</button>';
    }).join('');

    const membersHtml = project.members.map(function (m) {
      return '<span class="setup-chip">' + escapeHtml(m.name) +
        '<button type="button" class="chip-x" data-del-member="' + escapeHtml(m.id) + '" aria-label="削除">×</button></span>';
    }).join('');

    const piecesHtml = project.pieces.map(function (p) {
      const checks = project.members.map(function (m) {
        const checked = p.memberIds.indexOf(m.id) !== -1;
        return '<label class="member-check"><input type="checkbox" data-piece="' + escapeHtml(p.id) + '" data-member="' + escapeHtml(m.id) + '"' + (checked ? ' checked' : '') + ' /> ' +
          escapeHtml(m.name) + '</label>';
      }).join('');
      return '<div class="setup-piece-card">' +
        '<div class="setup-piece-head"><strong>' + escapeHtml(p.title) + '</strong>' +
        '<button type="button" class="btn btn-secondary btn-sm" data-del-piece="' + escapeHtml(p.id) + '">曲を削除</button></div>' +
        '<div class="check-grid">' + checks + '</div>' +
      '</div>';
    }).join('');

    elView.innerHTML =
      '<section class="card">' +
        '<h2 class="card-title">カレンダーで練習候補日を選ぶ（タップで追加・解除）</h2>' +
        '<div class="cal-time-bar">' +
          '<label>追加する時間帯：<input type="time" id="cal-start-time" value="' + escapeHtml(newDayStart) + '" /> 〜 <input type="time" id="cal-end-time" value="' + escapeHtml(newDayEnd) + '" /></label>' +
          '<button type="button" class="btn btn-secondary btn-sm" data-time-preset="18:00-21:00">夜 18:00-21:00</button>' +
          '<button type="button" class="btn btn-secondary btn-sm" data-time-preset="13:00-17:00">昼 13:00-17:00</button>' +
          '<button type="button" class="btn btn-secondary btn-sm" data-time-preset="09:00-12:00">朝 09:00-12:00</button>' +
        '</div>' +
        buildCalendarHtml('edit') +
      '</section>' +
      '<section class="card">' +
        '<h2 class="card-title">基本情報（本番・会場）</h2>' +
        '<div class="form-grid">' +
          '<label>本番・演奏会名<input id="inp-title" type="text" value="' + escapeHtml(project.title) + '" /></label>' +
          '<label>本番日<input id="inp-date" type="date" value="' + escapeHtml(project.concertDate || '') + '" /></label>' +
          '<label>主な練習場所<input id="inp-venue" type="text" value="' + escapeHtml(project.venue || '') + '" /></label>' +
        '</div>' +
        '<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" id="btn-save-meta" class="btn btn-primary btn-sm">基本情報を保存</button>' +
          '<button type="button" id="btn-reset-demo" class="btn btn-secondary btn-sm">デモデータに戻す</button>' +
        '</div>' +
      '</section>' +
      '<section class="card">' +
        '<h2 class="card-title">メンバー管理</h2>' +
        '<div class="setup-chips">' + membersHtml + '</div>' +
        '<div class="inline-add-row">' +
          '<input id="new-member-name" type="text" placeholder="メンバー名（例：山田）" />' +
          '<button type="button" id="btn-add-member" class="btn btn-primary btn-sm">メンバー追加</button>' +
        '</div>' +
      '</section>' +
      '<section class="card">' +
        '<h2 class="card-title">曲目と出演メンバー（定番編成プリセット対応）</h2>' +
        '<div class="preset-bar">' + presetBtns + '</div>' +
        '<div class="inline-add-row" style="margin-bottom:14px;">' +
          '<input id="new-piece-title" type="text" placeholder="新しい曲名（例：曲D：序曲）" />' +
          '<button type="button" id="btn-add-piece" class="btn btn-primary btn-sm">曲を追加</button>' +
        '</div>' +
        piecesHtml +
      '</section>';

    bindCalendarEvents('edit');

    document.getElementById('cal-start-time').addEventListener('change', function (e) {
      newDayStart = e.target.value || '18:00';
    });
    document.getElementById('cal-end-time').addEventListener('change', function (e) {
      newDayEnd = e.target.value || '21:00';
    });
    elView.querySelectorAll('[data-time-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const pair = btn.getAttribute('data-time-preset').split('-');
        newDayStart = pair[0];
        newDayEnd = pair[1];
        document.getElementById('cal-start-time').value = newDayStart;
        document.getElementById('cal-end-time').value = newDayEnd;
      });
    });

    document.getElementById('btn-save-meta').addEventListener('click', function () {
      project.title = document.getElementById('inp-title').value.trim() || '演奏会';
      project.concertDate = document.getElementById('inp-date').value;
      project.venue = document.getElementById('inp-venue').value.trim();
      saveProject();
      renderHeader();
      renderSetupView();
      showToast('基本情報を保存しました。');
    });

    document.getElementById('btn-reset-demo').addEventListener('click', function () {
      project = CM.createDemoProject();
      selectedMemberId = project.members[0].id;
      calYear = 2027;
      calMonth = 0;
      saveProject();
      renderActiveTab();
      showToast('デモデータに戻しました。');
    });

    document.getElementById('btn-add-member').addEventListener('click', function () {
      const name = document.getElementById('new-member-name').value.trim();
      if (!name) return;
      project.members.push({ id: 'm-' + Date.now(), name: name });
      saveProject();
      renderSetupView();
      showToast(name + ' を追加しました。');
    });

    elView.querySelectorAll('[data-del-member]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const mid = btn.getAttribute('data-del-member');
        project.members = project.members.filter(function (m) { return m.id !== mid; });
        project.pieces.forEach(function (p) {
          p.memberIds = p.memberIds.filter(function (id) { return id !== mid; });
        });
        saveProject();
        renderSetupView();
      });
    });

    document.getElementById('btn-add-piece').addEventListener('click', function () {
      const title = document.getElementById('new-piece-title').value.trim();
      if (!title) return;
      project.pieces.push({
        id: 'p-' + Date.now(),
        title: title,
        memberIds: project.members.map(function (m) { return m.id; })
      });
      saveProject();
      renderSetupView();
      showToast('「' + title + '」を追加しました。');
    });

    elView.querySelectorAll('[data-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const pid = btn.getAttribute('data-preset');
        const preset = CM.ENSEMBLE_PRESETS.find(function (p) { return p.id === pid; });
        if (!preset) return;
        const addedIds = [];
        preset.parts.forEach(function (part, idx) {
          const id = 'm-' + Date.now() + '-' + idx;
          project.members.push({ id: id, name: 'メンバー' + (project.members.length + 1) });
          addedIds.push(id);
        });
        project.pieces.push({
          id: 'p-' + Date.now(),
          title: preset.name + '（新曲）',
          memberIds: addedIds
        });
        saveProject();
        renderSetupView();
        showToast(preset.name + 'の編成と曲目を一括追加しました！');
      });
    });

    elView.querySelectorAll('[data-del-piece]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const pid = btn.getAttribute('data-del-piece');
        project.pieces = project.pieces.filter(function (p) { return p.id !== pid; });
        saveProject();
        renderSetupView();
      });
    });

    elView.querySelectorAll('input[type="checkbox"][data-piece]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        const pid = cb.getAttribute('data-piece');
        const mid = cb.getAttribute('data-member');
        const piece = project.pieces.find(function (p) { return p.id === pid; });
        if (!piece) return;
        if (cb.checked && piece.memberIds.indexOf(mid) === -1) {
          piece.memberIds.push(mid);
        } else if (!cb.checked) {
          piece.memberIds = piece.memberIds.filter(function (id) { return id !== mid; });
        }
        saveProject();
      });
    });
  }

  // =========================================================================
  // Tab 4: 決定スケジュール共有ビュー（Googleカレンダー / .ics 連携付き）
  // =========================================================================
  function renderScheduleView() {
    const decided = project.days.filter(function (d) {
      return (project.decidedDayIds || []).indexOf(d.id) !== -1;
    });

    if (decided.length === 0) {
      elView.innerHTML = '<section class="card"><p style="margin:0;">まだ決定済みの練習日がありません。「幹事表＆カレンダー」から決定にするとここにまとまります。</p></section>';
      return;
    }

    const decidedEvals = decided.map(function (d) {
      return CM.evaluateDay(d, project.pieces, project.members, project.responses);
    });

    const cardsHtml = decidedEvals.map(function (de) {
      const msg = CM.buildLineMessage(project, de);
      const gcalUrl = CM.buildGoogleCalendarUrl(project, de);
      return '<section class="card">' +
        '<h2 class="card-title">📅 ' + escapeHtml(de.day.label) + ' ' + escapeHtml(de.day.start) + '〜' + escapeHtml(de.day.end) + '</h2>' +
        '<pre class="line-preview">' + escapeHtml(msg) + '</pre>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
          '<button type="button" class="btn btn-primary btn-sm" data-copy-text="' + escapeHtml(de.day.id) + '">LINE連絡文をコピー</button>' +
          '<a class="btn btn-brass btn-sm" href="' + escapeHtml(gcalUrl) + '" target="_blank" rel="noopener noreferrer">📅 Googleカレンダーに登録</a>' +
        '</div>' +
      '</section>';
    }).join('');

    elView.innerHTML =
      '<section class="card">' +
        '<h2 class="card-title">カレンダー一括取り込み（Googleカレンダー / iPhone 対応）</h2>' +
        '<p class="muted-small" style="margin-bottom:10px;">決定済みの練習日（' + decided.length + '日）と本番日をまとめて .ics ファイルで書き出せます。</p>' +
        '<button type="button" id="btn-download-ics" class="btn btn-primary btn-sm">⬇ 決定日＋本番日を .ics で一括ダウンロード</button>' +
      '</section>' +
      cardsHtml;

    document.getElementById('btn-download-ics').addEventListener('click', function () {
      const ics = CM.buildIcsContent(project, decidedEvals);
      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ensemble-schedule.ics';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('.ics ファイルを書き出しました！GoogleカレンダーやiPhoneに取り込めます。');
    });

    elView.querySelectorAll('[data-copy-text]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const dayId = btn.getAttribute('data-copy-text');
        const target = decidedEvals.find(function (de) { return de.day.id === dayId; });
        if (target) copyToClipboard(CM.buildLineMessage(project, target));
      });
    });
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast('LINE 連絡文をコピーしました！そのままグループに貼り付けられます。');
      }).catch(function () {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('LINE 連絡文をコピーしました！');
    } catch (_) {
      showToast('コピーに失敗しました。画面のテキストを手動でコピーしてください。');
    }
    document.body.removeChild(ta);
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
