/**
 * @file engine.js
 * @description 演奏会・本番の幹事ツール（Concert Manager）コア判定エンジン
 *
 * 主な責務:
 * 1. 「△」を廃止した4択回答（ok / partial / pending / no）から、各メンバーの参加可能時間帯を算出
 * 2. 候補日×曲目ごとに、出演メンバー全員が揃う時間帯（オーバーラップ）と欠けメンバー（個人名＋パート）を判定
 * 3. その日の重なり時間帯から練習タイムテーブル案と LINE 共有用アナウンス文を自動生成
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ConcertEngine = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /**
   * "HH:MM" 形式の時刻文字列を分（0..1440）へ変換する
   * @param {string} hhmm
   * @returns {number}
   */
  function timeToMin(hhmm) {
    if (!hhmm || typeof hhmm !== 'string') return 0;
    const parts = hhmm.split(':');
    if (parts.length < 2) return 0;
    return Number(parts[0]) * 60 + Number(parts[1]);
  }

  /**
   * 分（0..1440）を "HH:MM" 形式へ変換する
   * @param {number} min
   * @returns {string}
   */
  function minToTime(min) {
    const h = Math.floor(min / 60);
    const m = min % 60;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  }

  /**
   * 特定の候補日における1曲の練習可否・重なり時間帯・欠けメンバーを判定する
   * @param {object} day - { id, date, start, end, label }
   * @param {object} piece - { id, title, memberIds: string[] }
   * @param {Array<{id: string, name: string, part: string}>} members
   * @param {Record<string, Record<string, {status: 'ok'|'partial'|'pending'|'no', from?: string, to?: string, note?: string}>>} responses
   * @returns {object}
   */
  function evaluatePieceOnDay(day, piece, members, responses) {
    const dayStart = timeToMin(day.start);
    const dayEnd = timeToMin(day.end);
    const memberMap = new Map(members.map(function (m) { return [m.id, m]; }));
    const dayResp = responses[day.id] || {};

    let overlapStart = dayStart;
    let overlapEnd = dayEnd;

    const okMembers = [];
    const partialMembers = [];
    const pendingMembers = [];
    const absentMembers = [];
    const unansweredMembers = [];

    piece.memberIds.forEach(function (mid) {
      const member = memberMap.get(mid);
      if (!member) return;
      const r = dayResp[mid];

      if (!r) {
        unansweredMembers.push(member);
        return;
      }

      if (r.status === 'ok') {
        okMembers.push(member);
      } else if (r.status === 'partial') {
        const fromMin = Math.max(dayStart, timeToMin(r.from || day.start));
        const toMin = Math.min(dayEnd, timeToMin(r.to || day.end));
        partialMembers.push({
          member: member,
          from: minToTime(fromMin),
          to: minToTime(toMin),
          note: r.note || '',
          isLate: fromMin > dayStart,
          isEarlyLeave: toMin < dayEnd
        });
        overlapStart = Math.max(overlapStart, fromMin);
        overlapEnd = Math.min(overlapEnd, toMin);
      } else if (r.status === 'pending') {
        pendingMembers.push({ member: member, note: r.note || '' });
      } else {
        absentMembers.push({ member: member, note: r.note || '' });
      }
    });

    const missingCount = absentMembers.length + pendingMembers.length + unansweredMembers.length;
    const hasOverlap = overlapEnd - overlapStart >= 30;

    let status = 'ng'; // 'full' | 'partial_full' | 'almost' | 'ng'
    let summaryText = '';

    if (piece.memberIds.length === 0) {
      status = 'ng';
      summaryText = '出演メンバー未設定';
    } else if (missingCount === 0 && hasOverlap) {
      if (partialMembers.length === 0) {
        status = 'full';
        summaryText = '全員・全時間OK（' + day.start + '〜' + day.end + '）';
      } else {
        status = 'partial_full';
        summaryText = minToTime(overlapStart) + '〜' + minToTime(overlapEnd) + ' 全員揃い（一部参加あり）';
      }
    } else if (missingCount === 0 && !hasOverlap) {
      status = 'almost';
      summaryText = '全員参加だが時間帯が重ならない（遅刻・早退のすれ違い）';
    } else if (missingCount === 1) {
      status = 'almost';
      summaryText = 'あと1名で全員揃い';
    } else {
      status = 'ng';
      summaryText = '不足 ' + missingCount + '名';
    }

    return {
      piece: piece,
      status: status,
      summaryText: summaryText,
      overlapStart: overlapStart,
      overlapEnd: overlapEnd,
      overlapText: hasOverlap ? minToTime(overlapStart) + '〜' + minToTime(overlapEnd) : '',
      okMembers: okMembers,
      partialMembers: partialMembers,
      pendingMembers: pendingMembers,
      absentMembers: absentMembers,
      unansweredMembers: unansweredMembers,
      missingCount: missingCount
    };
  }

  /**
   * ある候補日の全体評価（全曲の判定・欠席/遅刻個人一覧・自動タイムテーブル案）を生成する
   * @param {object} day
   * @param {Array} pieces
   * @param {Array} members
   * @param {object} responses
   * @returns {object}
   */
  function evaluateDay(day, pieces, members, responses) {
    const pieceResults = pieces.map(function (p) {
      return evaluatePieceOnDay(day, p, members, responses);
    });

    const playablePieces = pieceResults
      .filter(function (pr) { return pr.status === 'full' || pr.status === 'partial_full'; })
      .sort(function (a, b) {
        if (a.overlapStart !== b.overlapStart) return a.overlapStart - b.overlapStart;
        return (a.overlapEnd - a.overlapStart) - (b.overlapEnd - b.overlapStart);
      });

    // その日の個人別ステータス（欠席・遅刻早退・未定を埋もれさせない）
    const dayResp = responses[day.id] || {};
    const dayStart = timeToMin(day.start);
    const dayEnd = timeToMin(day.end);
    const exceptions = {
      partial: [],
      pending: [],
      absent: [],
      unanswered: []
    };

    members.forEach(function (m) {
      const r = dayResp[m.id];
      if (!r) {
        exceptions.unanswered.push(m);
      } else if (r.status === 'partial') {
        const fromMin = Math.max(dayStart, timeToMin(r.from || day.start));
        const toMin = Math.min(dayEnd, timeToMin(r.to || day.end));
        exceptions.partial.push({
          member: m,
          from: minToTime(fromMin),
          to: minToTime(toMin),
          note: r.note || ''
        });
      } else if (r.status === 'pending') {
        exceptions.pending.push({ member: m, note: r.note || '' });
      } else if (r.status === 'no') {
        exceptions.absent.push({ member: m, note: r.note || '' });
      }
    });

    // 自動タイムテーブル案の生成（全員揃う曲を重なり順に並べる）
    const timetable = playablePieces.map(function (pr) {
      const noteParts = pr.partialMembers.map(function (pm) {
        return pm.member.name + ' ' + pm.from + '〜' + pm.to;
      });
      return {
        pieceTitle: pr.piece.title,
        window: pr.overlapText,
        note: noteParts.length > 0 ? '一部参加: ' + noteParts.join(' / ') : '全時間OK'
      };
    });

    return {
      day: day,
      pieceResults: pieceResults,
      playableCount: playablePieces.length,
      exceptions: exceptions,
      timetable: timetable
    };
  }

  /**
   * LINE グループにそのまま貼れる決定連絡文を生成する
   * @param {object} project
   * @param {object} dayEval - evaluateDay の結果
   * @returns {string}
   */
  function buildLineMessage(project, dayEval) {
    const lines = [];
    lines.push('【練習連絡】' + project.title);
    lines.push('日時：' + dayEval.day.label + ' ' + dayEval.day.start + '〜' + dayEval.day.end);
    if (project.venue) {
      lines.push('場所：' + project.venue);
    }
    lines.push('');

    if (dayEval.timetable.length > 0) {
      lines.push('■ 練習予定の曲（全員揃う時間帯）');
      dayEval.timetable.forEach(function (slot) {
        lines.push('・' + slot.window + '　' + slot.pieceTitle + (slot.note !== '全時間OK' ? '（' + slot.note + '）' : ''));
      });
    } else {
      lines.push('■ 練習予定：分奏・個人確認（全揃い曲なし）');
    }

    if (dayEval.exceptions.partial.length > 0) {
      lines.push('');
      lines.push('■ 遅刻・早退（一部参加）');
      dayEval.exceptions.partial.forEach(function (p) {
        lines.push('・' + p.member.name + '：' + p.from + '〜' + p.to + (p.note ? ' ' + p.note : ''));
      });
    }

    if (dayEval.exceptions.absent.length > 0) {
      lines.push('');
      lines.push('■ 欠席');
      dayEval.exceptions.absent.forEach(function (a) {
        lines.push('・' + a.member.name);
      });
    }

    if (dayEval.exceptions.pending.length > 0) {
      lines.push('');
      lines.push('■ 確認待ち（未定）');
      dayEval.exceptions.pending.forEach(function (u) {
        lines.push('・' + u.member.name + (u.note ? '：' + u.note : ''));
      });
    }

    return lines.join('\n');
  }

  /**
   * "YYYY-MM-DD" + "HH:MM" を Google カレンダー / ICS 用の "YYYYMMDDTHHMMSS" へ整形する
   * @param {string} isoDate
   * @param {string} hhmm
   * @returns {string}
   */
  function toCompactDateTime(isoDate, hhmm) {
    const d = (isoDate || '').replace(/-/g, '');
    const t = (hhmm || '00:00').replace(/:/g, '') + '00';
    return d + 'T' + t;
  }

  /**
   * 1タップで Google カレンダー予定登録画面を開く公式 URL を生成する
   * @param {object} project
   * @param {object} dayEval
   * @returns {string}
   */
  function buildGoogleCalendarUrl(project, dayEval) {
    const startDt = toCompactDateTime(dayEval.day.date, dayEval.day.start);
    const endDt = toCompactDateTime(dayEval.day.date, dayEval.day.end);
    const title = '【練習】' + (project.title || 'アンサンブル練習');
    const details = buildLineMessage(project, dayEval);
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: title,
      dates: startDt + '/' + endDt,
      ctz: 'Asia/Tokyo',
      details: details,
      location: project.venue || ''
    });
    return 'https://calendar.google.com/calendar/render?' + params.toString();
  }

  /**
   * 決定済み練習日＋本番日をまとめて取り込める .ics（iCalendar）テキストを生成する
   * @param {object} project
   * @param {Array} dayEvals
   * @returns {string}
   */
  function buildIcsContent(project, dayEvals) {
    const esc = function (s) {
      return String(s || '')
        .replace(/\\/g, '\\\\')
        .replace(/\r?\n/g, '\\n')
        .replace(/,/g, '\\,')
        .replace(/;/g, '\\;');
    };

    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//kurokawakazuki.com//ConcertManager//JP',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH'
    ];

    dayEvals.forEach(function (de) {
      const startDt = toCompactDateTime(de.day.date, de.day.start);
      const endDt = toCompactDateTime(de.day.date, de.day.end);
      lines.push('BEGIN:VEVENT');
      lines.push('UID:' + de.day.id + '@kurokawakazuki.com');
      lines.push('DTSTART;TZID=Asia/Tokyo:' + startDt);
      lines.push('DTEND;TZID=Asia/Tokyo:' + endDt);
      lines.push('SUMMARY:' + esc('【練習】' + project.title));
      if (project.venue) lines.push('LOCATION:' + esc(project.venue));
      lines.push('DESCRIPTION:' + esc(buildLineMessage(project, de)));
      lines.push('END:VEVENT');
    });

    if (project.concertDate) {
      const dCompact = project.concertDate.replace(/-/g, '');
      lines.push('BEGIN:VEVENT');
      lines.push('UID:concert-' + dCompact + '@kurokawakazuki.com');
      lines.push('DTSTART;VALUE=DATE:' + dCompact);
      lines.push('SUMMARY:' + esc('★【本番】' + project.title));
      if (project.venue) lines.push('LOCATION:' + esc(project.venue));
      lines.push('END:VEVENT');
    }

    lines.push('END:VCALENDAR');
    return lines.join('\r\n');
  }

  /**
   * 定番アンサンブル編成プリセット
   */
  const ENSEMBLE_PRESETS = [
    {
      id: 'trb-quartet',
      name: 'トロンボーン四重奏',
      parts: ['1st Trb', '2nd Trb', '3rd Trb', 'Bass Trb']
    },
    {
      id: 'brass-quintet',
      name: '金管五重奏',
      parts: ['1st Tp', '2nd Tp', 'Horn', 'Trombone', 'Tuba']
    },
    {
      id: 'woodwind-quintet',
      name: '木管五重奏',
      parts: ['Flute', 'Oboe', 'Clarinet', 'Horn', 'Bassoon']
    },
    {
      id: 'sax-quartet',
      name: 'サックス四重奏',
      parts: ['S.Sax', 'A.Sax', 'T.Sax', 'B.Sax']
    }
  ];

  /**
   * 起動時にすぐ強みを体感できるリアルなデモプロジェクト
   */
  function createDemoProject() {
    return {
      title: '春のアンサンブル演奏会 2027',
      concertDate: '2027-02-14',
      venue: '第2合奏室 / 練習室B',
      decidedDayIds: ['d1'],
      members: [
        { id: 'm1', name: '佐藤' },
        { id: 'm2', name: '鈴木' },
        { id: 'm3', name: '高橋' },
        { id: 'm4', name: '田中' },
        { id: 'm5', name: '伊藤' },
        { id: 'm6', name: '黒川' },
        { id: 'm7', name: '渡辺' }
      ],
      pieces: [
        { id: 'p1', title: '曲A：金管五重奏（アーノルド）', memberIds: ['m1', 'm2', 'm3', 'm4', 'm7'] },
        { id: 'p2', title: '曲B：トロンボーン三重奏（ボザ）', memberIds: ['m4', 'm5', 'm6'] },
        { id: 'p3', title: '曲C：全員アンサンブル（ファンファーレ）', memberIds: ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'] }
      ],
      days: [
        { id: 'd1', date: '2027-01-10', label: '1/10(日)', start: '18:00', end: '21:00' },
        { id: 'd2', date: '2027-01-14', label: '1/14(木)', start: '18:00', end: '21:00' },
        { id: 'd3', date: '2027-01-17', label: '1/17(日)', start: '13:00', end: '17:00' }
      ],
      responses: {
        d1: {
          m1: { status: 'ok' },
          m2: { status: 'ok' },
          m3: { status: 'partial', from: '18:00', to: '20:00', note: '20時早退（バイト）' },
          m4: { status: 'ok' },
          m5: { status: 'ok' },
          m6: { status: 'partial', from: '19:00', to: '21:00', note: '19時合流（指導帰り）' },
          m7: { status: 'ok' }
        },
        d2: {
          m1: { status: 'no', note: '授業' },
          m2: { status: 'ok' },
          m3: { status: 'pending', note: 'シフト1/5確定' },
          m4: { status: 'ok' },
          m5: { status: 'ok' },
          m6: { status: 'ok' },
          m7: { status: 'ok' }
        },
        d3: {
          m1: { status: 'ok' },
          m2: { status: 'ok' },
          m3: { status: 'ok' },
          m4: { status: 'ok' },
          m5: { status: 'no', note: '本番被り' },
          m6: { status: 'ok' },
          m7: { status: 'ok' }
        }
      }
    };
  }

  return {
    timeToMin: timeToMin,
    minToTime: minToTime,
    evaluatePieceOnDay: evaluatePieceOnDay,
    evaluateDay: evaluateDay,
    buildLineMessage: buildLineMessage,
    buildGoogleCalendarUrl: buildGoogleCalendarUrl,
    buildIcsContent: buildIcsContent,
    ENSEMBLE_PRESETS: ENSEMBLE_PRESETS,
    createDemoProject: createDemoProject
  };
});
