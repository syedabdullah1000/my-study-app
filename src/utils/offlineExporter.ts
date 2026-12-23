import { CHAPTERS } from '../data/chapters';
import { DIAGRAM_MAP } from '../data/diagrams';
import { FLASHCARDS, SHORTCUTS } from '../data/extras';
import { PRACTICALS } from '../data/practicals';

function safeJson(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export function buildOfflineHtml(): string {
  const payload = safeJson({
    chapters: CHAPTERS,
    diagrams: DIAGRAM_MAP,
    practicals: PRACTICALS,
    flashcards: FLASHCARDS,
    shortcuts: SHORTCUTS,
  });

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>PBTE DIT 1st Semester — MS Office 2016 Bilingual Study Book (Offline)</title>
<style>
  :root {
    --bg: #f8fafc;
    --surface: #ffffff;
    --surface-2: #f1f5f9;
    --border: #e2e8f0;
    --text: #0f172a;
    --muted: #475569;
    --subtle: #64748b;
    --primary: #0369a1;
    --primary-bg: #e0f2fe;
    --ok: #047857;
    --ok-bg: #ecfdf5;
    --err: #be123c;
    --err-bg: #fff1f2;
    --word: #1d4ed8;
    --excel: #047857;
    --ppt: #c2410c;
    --access: #be123c;
  }
  .dark {
    --bg: #020617;
    --surface: #0f172a;
    --surface-2: #1e293b;
    --border: #1e293b;
    --text: #f1f5f9;
    --muted: #cbd5e1;
    --subtle: #94a3b8;
    --primary: #38bdf8;
    --primary-bg: #0c4a6e55;
    --ok: #34d399;
    --ok-bg: #064e3b55;
    --err: #fb7185;
    --err-bg: #88133755;
    --word: #60a5fa;
    --excel: #34d399;
    --ppt: #fb923c;
    --access: #fb7185;
  }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: var(--bg); color: var(--text); font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; line-height: 1.55; }
  button, input { font-family: inherit; }
  .urdu {
    direction: rtl;
    text-align: right;
    font-family: 'Noto Naskh Arabic', 'Segoe UI', 'Tahoma', 'Arial', sans-serif;
    line-height: 2.05;
  }
  .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-variant-numeric: tabular-nums; }
  header.topbar {
    position: sticky; top: 0; z-index: 40;
    background: var(--surface); border-bottom: 1px solid var(--border);
    padding: 0 16px;
  }
  .topbar-inner {
    max-width: 1280px; margin: 0 auto; min-height: 56px;
    display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
  }
  .brand { font-weight: 700; font-size: 15px; display: flex; align-items: center; gap: 8px; white-space: nowrap; }
  .brand-mark {
    width: 28px; height: 28px; border-radius: 7px; background: var(--primary); color: #fff;
    display: inline-flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 800;
  }
  nav.main-nav { display: flex; gap: 4px; flex-wrap: wrap; }
  nav.main-nav button {
    border: none; background: transparent; color: var(--muted); font-size: 13px; font-weight: 600;
    padding: 8px 11px; border-radius: 7px; cursor: pointer; white-space: nowrap;
  }
  nav.main-nav button:hover { background: var(--surface-2); color: var(--text); }
  nav.main-nav button.active { background: var(--primary-bg); color: var(--primary); }
  .controls {
    background: var(--surface); border-bottom: 1px solid var(--border); padding: 8px 16px;
  }
  .controls-inner {
    max-width: 1280px; margin: 0 auto;
    display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
  }
  .seg { display: inline-flex; border: 1px solid var(--border); border-radius: 8px; overflow: hidden; }
  .seg button {
    border: none; background: var(--surface); color: var(--muted); padding: 5px 10px; font-size: 12px; font-weight: 600; cursor: pointer;
  }
  .seg button.active { background: var(--primary); color: #fff; }
  .btn {
    border: 1px solid var(--border); background: var(--surface); color: var(--text);
    padding: 6px 11px; border-radius: 8px; font-size: 12px; font-weight: 600; cursor: pointer;
  }
  .btn:hover { background: var(--surface-2); }
  .btn-primary { background: var(--primary); color: #fff; border-color: transparent; }
  .btn-primary:hover { opacity: 0.92; background: var(--primary); }
  .btn-ok { background: var(--ok); color: #fff; border-color: transparent; }
  input.search {
    border: 1px solid var(--border); background: var(--bg); color: var(--text);
    padding: 6px 10px; border-radius: 8px; font-size: 12px; min-width: 220px;
  }
  .layout {
    max-width: 1280px; margin: 0 auto; display: flex; min-height: calc(100vh - 108px);
  }
  aside.sidebar {
    width: 290px; flex-shrink: 0; border-right: 1px solid var(--border);
    background: var(--surface); padding: 14px 10px; overflow-y: auto; max-height: calc(100vh - 108px);
    position: sticky; top: 104px;
  }
  aside.sidebar h4 { margin: 12px 6px 4px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--subtle); }
  .t-btn {
    width: 100%; text-align: left; border: none; background: transparent; color: var(--muted);
    padding: 7px 8px; border-radius: 7px; font-size: 12.5px; cursor: pointer;
    display: flex; align-items: flex-start; gap: 7px;
  }
  .t-btn:hover { background: var(--surface-2); color: var(--text); }
  .t-btn.active { background: var(--primary-bg); color: var(--primary); font-weight: 600; }
  main.content { flex: 1; padding: 24px 20px 60px; max-width: 960px; margin: 0 auto; width: 100%; }
  .card {
    background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 18px; margin-bottom: 14px;
  }
  .tabs { display: flex; gap: 4px; border-bottom: 1px solid var(--border); margin: 18px 0; overflow-x: auto; }
  .tabs button {
    border: none; border-bottom: 2px solid transparent; background: transparent; color: var(--subtle);
    padding: 10px 14px; font-size: 13px; font-weight: 600; cursor: pointer; white-space: nowrap;
  }
  .tabs button.active { color: var(--primary); border-bottom-color: var(--primary); }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  th, td { border-bottom: 1px solid var(--border); padding: 8px 10px; text-align: left; vertical-align: top; }
  th { background: var(--surface-2); font-weight: 600; }
  .diagram-grid { display: grid; grid-template-columns: 1.7fr 1fr; gap: 14px; align-items: start; }
  .svg-wrap { border: 1px solid var(--border); border-radius: 10px; padding: 8px; background: #fff; overflow: hidden; }
  .svg-wrap svg { width: 100%; height: auto; display: block; }
  .svg-wrap [data-hs] { cursor: pointer; }
  .hs-list { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 8px; }
  .hs-btn {
    border: 1px solid var(--border); background: var(--surface-2); color: var(--text);
    padding: 3px 8px; border-radius: 6px; font-size: 11px; font-weight: 600; cursor: pointer;
  }
  .hs-btn.active { background: var(--primary); color: #fff; border-color: transparent; }
  .mcq-opt {
    display: block; width: 100%; text-align: left; padding: 9px 12px; border-radius: 8px;
    border: 1px solid var(--border); background: var(--bg); color: var(--text);
    font-size: 13px; cursor: pointer; margin-bottom: 7px;
  }
  .mcq-opt:hover { background: var(--surface-2); }
  .mcq-opt.selected { border-color: var(--primary); background: var(--primary-bg); }
  .mcq-opt.correct { border-color: var(--ok); background: var(--ok-bg); color: var(--ok); font-weight: 600; }
  .mcq-opt.wrong { border-color: var(--err); background: var(--err-bg); color: var(--err); }
  .kbd {
    display: inline-block; padding: 2px 7px; border-radius: 5px; border: 1px solid var(--border);
    background: var(--surface-2); font-family: ui-monospace, monospace; font-size: 12px; font-weight: 600;
  }
  .flashcard {
    border: 1px solid var(--border); background: var(--surface); border-radius: 14px;
    padding: 40px 26px; min-height: 220px; display: flex; flex-direction: column;
    justify-content: center; align-items: center; text-align: center; cursor: pointer;
  }
  .muted { color: var(--muted); }
  .subtle { color: var(--subtle); }
  .small { font-size: 12px; }
  .row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .between { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
  .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 10px; }
  .print-only { display: none; }
  @media (max-width: 900px) {
    .layout { flex-direction: column; }
    aside.sidebar { width: 100%; max-height: 260px; position: static; border-right: none; border-bottom: 1px solid var(--border); }
    .diagram-grid { grid-template-columns: 1fr; }
  }
  @media print {
    header.topbar, .controls, aside.sidebar, .no-print { display: none !important; }
    .print-only { display: block !important; margin-bottom: 14px; border-bottom: 2px solid #0f172a; padding-bottom: 8px; }
    body, .card { background: #fff !important; color: #0f172a !important; }
    main.content { max-width: 100% !important; padding: 0 !important; }
    .card { break-inside: avoid; border-color: #cbd5e1 !important; }
  }
</style>
</head>
<body>
<header class="topbar no-print">
  <div class="topbar-inner">
    <div class="brand"><span class="brand-mark">MS</span>PBTE DIT · MS Office 2016 <span class="subtle small mono">Offline</span></div>
    <nav class="main-nav" id="mainNav"></nav>
  </div>
</header>
<div class="controls no-print">
  <div class="controls-inner">
    <div class="row">
      <div class="seg" id="langSeg"></div>
      <input class="search" id="globalSearch" type="search" placeholder="Search topics, practicals, shortcuts..." />
    </div>
    <div class="row">
      <span class="small mono subtle" id="progressSummary"></span>
      <button class="btn" id="themeBtn" type="button">Dark</button>
      <button class="btn btn-primary" id="printBtn" type="button">Print / PDF</button>
    </div>
  </div>
</div>
<div class="print-only">
  <h2 style="margin:0;">PBTE 2-Year DIT (1st Semester) — MS Office 2016 Bilingual Study Book</h2>
  <div style="font-size:12px;color:#475569;">75 Theory Marks · 25 Practical Marks · 5 Chapters · 26 Official Topics · 60 Practicals</div>
</div>
<div id="root"></div>

<script id="bookData" type="application/json">${payload}</script>
<script>
(function(){
  const DATA = JSON.parse(document.getElementById('bookData').textContent);
  const STORAGE_KEY = 'pbte-dit-offline-v1';
  const ALL_TOPICS = DATA.chapters.flatMap(ch => ch.topics.map(t => ({ chapter: ch, topic: t })));

  function loadState() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch { return {}; }
  }
  const saved = loadState();
  const state = {
    view: 'book',
    lang: saved.lang || 'both',
    theme: saved.theme || 'light',
    topicId: saved.topicId || (ALL_TOPICS[0] && ALL_TOPICS[0].topic.id) || '',
    tab: 'learn',
    completedTopics: Array.isArray(saved.completedTopics) ? saved.completedTopics : [],
    completedPracticals: Array.isArray(saved.completedPracticals) ? saved.completedPracticals : [],
    mcqAnswers: saved.mcqAnswers || {},
    flashStatus: saved.flashStatus || {},
    examHistory: Array.isArray(saved.examHistory) ? saved.examHistory : [],
    search: '',
    pApp: 'all',
    pExpanded: 1,
    sApp: 'All',
    fCh: 'all',
    fIdx: 0,
    fFlip: false,
    hsActive: {},
    exam: { started: false, paused: false, submitted: false, secLeft: 9000, mcq: {}, short: {}, long: {}, showS: {}, showL: {} }
  };

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        lang: state.lang, theme: state.theme, topicId: state.topicId,
        completedTopics: state.completedTopics, completedPracticals: state.completedPracticals,
        mcqAnswers: state.mcqAnswers, flashStatus: state.flashStatus, examHistory: state.examHistory
      }));
    } catch {}
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function bi(obj, enCls, urCls) {
    if (!obj) return '';
    let html = '';
    if (state.lang !== 'ur') html += '<div class="' + (enCls || '') + '">' + esc(obj.en) + '</div>';
    if (state.lang !== 'en') html += '<div class="urdu ' + (urCls || '') + '" style="margin-top:3px;">' + esc(obj.ur) + '</div>';
    return html;
  }

  function applyTheme() {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
    const tb = document.getElementById('themeBtn');
    if (tb) tb.textContent = state.theme === 'dark' ? 'Light' : 'Dark';
  }

  function fmtTime(s) {
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
    return [h, m, r].map(n => String(n).padStart(2, '0')).join(':');
  }

  function pickEven(arr, count) {
    if (arr.length <= count) return arr;
    const out = [];
    for (let i = 0; i < count; i++) out.push(arr[Math.floor((i * (arr.length - 1)) / Math.max(1, count - 1))]);
    return out;
  }

  const MOCK_PAPER = {
    mcqs: pickEven(ALL_TOPICS.flatMap(x => x.topic.mcqs), 15),
    shortQAs: pickEven(ALL_TOPICS.flatMap(x => x.topic.shortQAs), 10),
    longQAs: [
      (ALL_TOPICS.find(x => x.topic.id === 't1-1') || {}).topic?.longQAs[0],
      (ALL_TOPICS.find(x => x.topic.id === 't3-4') || {}).topic?.longQAs[0],
      (ALL_TOPICS.find(x => x.topic.id === 't5-2') || {}).topic?.longQAs[0],
    ].filter(Boolean)
  };

  let timerId = null;
  function syncTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
    if (state.exam.started && !state.exam.paused && !state.exam.submitted) {
      timerId = setInterval(() => {
        if (state.exam.secLeft <= 1) {
          state.exam.secLeft = 0;
          state.exam.submitted = true;
          syncTimer();
          render();
        } else {
          state.exam.secLeft--;
          const el = document.getElementById('examTimer');
          if (el) el.textContent = fmtTime(state.exam.secLeft);
        }
      }, 1000);
    }
  }

  function renderHeader() {
    const navItems = [
      ['book', 'Study Book'],
      ['practicals', 'Practicals (60)'],
      ['mock', 'Mock Exam (75)'],
      ['flashcards', 'Flashcards'],
      ['shortcuts', 'Shortcuts'],
    ];
    document.getElementById('mainNav').innerHTML = navItems.map(([id, label]) =>
      '<button type="button" data-nav="' + id + '" class="' + (state.view === id ? 'active' : '') + '">' + label + '</button>'
    ).join('');

    const langs = [['both', 'Both'], ['en', 'EN'], ['ur', 'اردو']];
    document.getElementById('langSeg').innerHTML = langs.map(([id, label]) =>
      '<button type="button" data-lang="' + id + '" class="' + (state.lang === id ? 'active' : '') + '">' + label + '</button>'
    ).join('');

    const mcqDone = Object.keys(state.mcqAnswers).length;
    const allMcqs = ALL_TOPICS.flatMap(x => x.topic.mcqs);
    const mcqCorrect = allMcqs.filter(m => state.mcqAnswers[m.id] === m.correctIndex).length;
    const pct = mcqDone ? Math.round((mcqCorrect / mcqDone) * 100) : 0;
    document.getElementById('progressSummary').textContent =
      state.completedTopics.length + '/' + ALL_TOPICS.length + ' Topics · ' +
      state.completedPracticals.length + '/60 Labs' + (mcqDone ? ' · MCQ ' + pct + '%' : '');
  }

  function renderSearchResults() {
    const q = state.search.trim().toLowerCase();
    if (!q) return '';
    const tHits = ALL_TOPICS.filter(x =>
      x.topic.number.toLowerCase().includes(q) ||
      x.topic.title.en.toLowerCase().includes(q) ||
      x.topic.title.ur.includes(q)
    ).slice(0, 6);
    const pHits = DATA.practicals.filter(p =>
      String(p.number).includes(q) || p.title.en.toLowerCase().includes(q) || p.title.ur.includes(q)
    ).slice(0, 5);
    const sHits = DATA.shortcuts.filter(s =>
      s.keys.toLowerCase().includes(q) || s.action.en.toLowerCase().includes(q)
    ).slice(0, 5);
    return '<div class="card no-print" style="margin:12px auto;max-width:960px;">' +
      '<div class="between"><strong>Search Results for "' + esc(state.search) + '"</strong><button class="btn" data-clear-search="1">Clear</button></div>' +
      '<div class="grid-2" style="margin-top:10px;">' +
      '<div><div class="small subtle">Topics (' + tHits.length + ')</div>' +
      tHits.map(x => '<button class="t-btn" data-jump-topic="' + esc(x.topic.id) + '">' + esc(x.topic.number + ' ' + x.topic.title.en) + '</button>').join('') +
      '</div><div><div class="small subtle">Practicals (' + pHits.length + ')</div>' +
      pHits.map(p => '<button class="t-btn" data-jump-lab="' + p.number + '">#' + p.number + ' ' + esc(p.title.en) + '</button>').join('') +
      '</div><div><div class="small subtle">Shortcuts (' + sHits.length + ')</div>' +
      sHits.map(s => '<div style="padding:4px 0;font-size:12px;"><span class="kbd">' + esc(s.keys) + '</span> ' + esc(s.action.en) + '</div>').join('') +
      '</div></div></div>';
  }

  function renderDiagram(dId) {
    const d = DATA.diagrams[dId];
    if (!d) return '';
    const activeHsId = state.hsActive[dId] || (d.hotspots[0] && d.hotspots[0].id);
    const hs = d.hotspots.find(h => h.id === activeHsId) || d.hotspots[0];
    return '<div class="card">' +
      '<div style="margin-bottom:8px;"><strong>' + esc(d.title.en) + '</strong>' +
      (state.lang !== 'en' ? '<div class="urdu small muted">' + esc(d.title.ur) + '</div>' : '') + '</div>' +
      '<div class="diagram-grid">' +
      '<div class="svg-wrap" data-svg-diag="' + esc(dId) + '">' + d.svg + '</div>' +
      '<div style="border:1px solid var(--border);border-radius:10px;padding:12px;background:var(--bg);">' +
      '<div class="hs-list">' + d.hotspots.map(h =>
        '<button type="button" class="hs-btn ' + (h.id === activeHsId ? 'active' : '') + '" data-hs-diag="' + esc(dId) + '" data-hs-id="' + esc(h.id) + '">' + esc(h.label) + '</button>'
      ).join('') + '</div>' +
      (hs ? (bi(hs.title, 'small', 'small') + '<div style="margin-top:6px;">' + bi(hs.description, 'small muted', 'small muted') + '</div>' +
        (hs.shortcut ? '<div style="margin-top:8px;"><span class="kbd">' + esc(hs.shortcut) + '</span></div>' : '') +
        (hs.examTip ? '<div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border);" class="small"><strong>Exam Tip:</strong> ' + bi(hs.examTip, 'small', 'small') + '</div>' : '')) : '') +
      '</div></div>' +
      '<div class="small subtle" style="margin-top:8px;">' + esc(d.caption.en) + '</div></div>';
  }

  function renderBook() {
    const idx = ALL_TOPICS.findIndex(x => x.topic.id === state.topicId);
    const entry = ALL_TOPICS[idx >= 0 ? idx : 0];
    const ch = entry.chapter, t = entry.topic;
    const isDone = state.completedTopics.includes(t.id);
    const prev = ALL_TOPICS[idx - 1], next = ALL_TOPICS[idx + 1];

    const sidebar = '<aside class="sidebar">' +
      DATA.chapters.map(c =>
        '<h4>Ch ' + c.number + ' · ' + esc(c.title.en) + '</h4>' +
        c.topics.map(tp => {
          const done = state.completedTopics.includes(tp.id);
          return '<button type="button" class="t-btn ' + (tp.id === t.id ? 'active' : '') + '" data-topic="' + esc(tp.id) + '">' +
            '<span class="mono small">' + (done ? '✓' : '○') + '</span>' +
            '<span><strong class="mono">' + esc(tp.number) + '</strong> ' + esc(tp.title.en) + '</span></button>';
        }).join('')
      ).join('') +
      '</aside>';

    const tabs = [
      ['learn', 'Learn & Diagrams'],
      ['short', 'Short Q&As (' + t.shortQAs.length + ')'],
      ['long', '10-Mark Long (' + t.longQAs.length + ')'],
      ['mcqs', 'Topic MCQs (' + t.mcqs.length + ')'],
    ];

    let bodyHtml = '';
    if (state.tab === 'learn') {
      bodyHtml += t.diagramIds.map(renderDiagram).join('');
      bodyHtml += t.sections.map(sec =>
        '<div class="card">' +
        (sec.outlineCode ? '<div class="mono small subtle">Outline ' + esc(sec.outlineCode) + '</div>' : '') +
        '<h3 style="margin:2px 0 8px;">' + esc(sec.title.en) + '</h3>' +
        (state.lang !== 'en' ? '<div class="urdu" style="margin-bottom:8px;font-weight:600;">' + esc(sec.title.ur) + '</div>' : '') +
        (sec.intro ? '<div style="margin-bottom:10px;">' + bi(sec.intro, 'muted', 'muted') + '</div>' : '') +
        sec.points.map(pt =>
          '<div style="padding:8px 0;border-top:1px solid var(--border);">' +
          '<strong>' + esc(pt.heading.en) + '</strong>' +
          (state.lang !== 'en' ? '<div class="urdu small" style="font-weight:600;">' + esc(pt.heading.ur) + '</div>' : '') +
          bi(pt.body, 'muted small', 'muted') +
          (pt.code ? '<div style="margin-top:4px;"><span class="kbd">' + esc(pt.code) + '</span></div>' : '') +
          '</div>'
        ).join('') +
        (sec.example ? '<div style="margin-top:10px;padding:10px;border-radius:8px;background:var(--surface-2);"><strong>Example: ' + esc(sec.example.title.en) + '</strong>' + bi(sec.example.body, 'small', 'small') + (sec.example.formula ? '<div style="margin-top:4px;"><span class="kbd">' + esc(sec.example.formula) + '</span></div>' : '') + '</div>' : '') +
        (sec.note ? '<div style="margin-top:8px;padding:10px;border-radius:8px;background:var(--primary-bg);"><strong>Important Note:</strong>' + bi(sec.note, 'small', 'small') + '</div>' : '') +
        '</div>'
      ).join('');
      if (t.tables && t.tables.length) {
        bodyHtml += t.tables.map(tbl =>
          '<div class="card" style="overflow-x:auto;"><h4 style="margin:0 0 8px;">' + esc(tbl.title.en) + '</h4>' +
          '<table><thead><tr>' + tbl.headers.map(h => '<th>' + esc(h) + '</th>').join('') + '</tr></thead><tbody>' +
          tbl.rows.map(r => '<tr>' + r.map(c => '<td>' + esc(c) + '</td>').join('') + '</tr>').join('') +
          '</tbody></table></div>'
        ).join('');
      }
      if (t.keyPoints && t.keyPoints.length) {
        bodyHtml += '<div class="card"><h4 style="margin:0 0 8px;">Key Points to Memorize</h4>' +
          t.keyPoints.map(kp => '<div style="padding:5px 0;border-top:1px solid var(--border);">' + bi(kp, 'small', 'small') + '</div>').join('') +
          '</div>';
      }
    } else if (state.tab === 'short') {
      bodyHtml += t.shortQAs.map((sq, i) =>
        '<div class="card"><div class="between"><span class="mono small subtle">Q' + (i + 1) + ' · ' + esc(sq.outlineRef) + '</span><span class="mono small subtle">' + sq.marks + ' marks</span></div>' +
        '<div style="margin-top:6px;">' + bi(sq.question, '', '') + '</div>' +
        '<div style="margin-top:8px;padding:10px;border-radius:8px;background:var(--surface-2);">' + bi(sq.answer, 'small', 'small') +
        (sq.shortcut ? '<div style="margin-top:6px;"><span class="kbd">' + esc(sq.shortcut) + '</span></div>' : '') +
        (sq.example ? '<div class="small mono" style="margin-top:6px;">' + esc(sq.example) + '</div>' : '') +
        '</div></div>'
      ).join('');
    } else if (state.tab === 'long') {
      bodyHtml += t.longQAs.map(lq =>
        '<div class="card"><div class="between"><strong>10-Mark Exam Question</strong><span class="mono small subtle">' + lq.marks + ' marks</span></div>' +
        '<div style="margin:8px 0 12px;">' + bi(lq.question, '', '') + '</div>' +
        '<div style="margin-bottom:10px;">' + bi(lq.intro, 'small muted', 'small muted') + '</div>' +
        lq.sections.map(s =>
          '<div style="margin-top:10px;"><strong>' + esc(s.heading.en) + '</strong>' +
          (state.lang !== 'en' ? '<div class="urdu small" style="font-weight:600;">' + esc(s.heading.ur) + '</div>' : '') +
          '<ul>' + s.points.map(p => '<li>' + bi(p, 'small', 'small') + '</li>').join('') + '</ul></div>'
        ).join('') +
        (lq.table ? '<div style="overflow-x:auto;margin-top:10px;"><table><thead><tr>' + lq.table.headers.map(h => '<th>' + esc(h) + '</th>').join('') + '</tr></thead><tbody>' + lq.table.rows.map(r => '<tr>' + r.map(c => '<td>' + esc(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>' : '') +
        '<div style="margin-top:10px;">' + bi(lq.conclusion, 'small', 'small') + '</div>' +
        '<div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border);"><div class="small mono subtle">PBTE Marking Guide</div>' +
        '<div class="grid-2" style="margin-top:6px;">' + lq.markingGuide.map(mg => '<div class="between small"><span>' + esc(mg.part) + '</span><span class="mono">' + mg.marks + 'm</span></div>').join('') + '</div></div>' +
        '</div>'
      ).join('');
    } else if (state.tab === 'mcqs') {
      const letters = ['A', 'B', 'C', 'D'];
      bodyHtml += '<div class="between no-print" style="margin-bottom:10px;"><span class="small muted">Click an option to check instantly.</span><button class="btn" data-reset-topic-mcqs="1">Reset Topic MCQs</button></div>';
      bodyHtml += t.mcqs.map((m, i) => {
        const picked = state.mcqAnswers[m.id];
        const answered = picked !== undefined;
        return '<div class="card"><div class="between"><span class="mono small subtle">MCQ ' + (i + 1) + ' · ' + m.difficulty + '</span></div>' +
          '<div style="margin:6px 0 10px;">' + bi(m.question, '', '') + '</div>' +
          m.options.map((opt, oi) => {
            let cls = 'mcq-opt';
            if (answered) {
              if (oi === m.correctIndex) cls += ' correct';
              else if (oi === picked) cls += ' wrong';
            }
            return '<button type="button" class="' + cls + '" data-mcq="' + esc(m.id) + '" data-opt="' + oi + '"><span class="mono">' + letters[oi] + '.</span> ' + esc(opt) + '</button>';
          }).join('') +
          (answered ? '<div style="margin-top:8px;padding:9px;border-radius:8px;background:var(--surface-2);"><strong>Answer ' + letters[m.correctIndex] + ':</strong>' + bi(m.explanation, 'small', 'small') + '</div>' : '') +
          '</div>';
      }).join('');
    }

    return '<div class="layout">' + sidebar + '<main class="content">' +
      '<div class="between" style="border-bottom:1px solid var(--border);padding-bottom:14px;">' +
      '<div><div class="mono small subtle">Chapter ' + ch.number + ' · Topic ' + esc(t.number) + ' · ' + esc(ch.practicalRange) + '</div>' +
      '<h1 style="margin:4px 0;">' + esc(t.title.en) + '</h1>' +
      (state.lang !== 'en' ? '<div class="urdu" style="font-size:19px;color:var(--muted);">' + esc(t.title.ur) + '</div>' : '') +
      '<div class="small muted" style="margin-top:6px;">' + esc(t.summary.en) + '</div></div>' +
      '<button type="button" class="btn no-print ' + (isDone ? 'btn-ok' : '') + '" data-toggle-topic="' + esc(t.id) + '">' + (isDone ? 'Completed ✓' : 'Mark Complete') + '</button></div>' +
      '<div class="tabs no-print">' + tabs.map(([id, label]) =>
        '<button type="button" data-tab="' + id + '" class="' + (state.tab === id ? 'active' : '') + '">' + label + '</button>'
      ).join('') + '</div>' +
      bodyHtml +
      '<div class="between no-print" style="margin-top:24px;padding-top:14px;border-top:1px solid var(--border);">' +
      (prev ? '<button class="btn" data-topic="' + esc(prev.topic.id) + '">← ' + esc(prev.topic.number + ' ' + prev.topic.title.en) + '</button>' : '<span></span>') +
      (next ? '<button class="btn btn-primary" data-topic="' + esc(next.topic.id) + '">' + esc(next.topic.number + ' ' + next.topic.title.en) + ' →</button>' : '<span></span>') +
      '</div></main></div>';
  }

  function renderPracticals() {
    const apps = [['all','All (60)'],['intro','Intro (1–2)'],['word','Word (3–20)'],['excel','Excel (21–45)'],['ppt','PowerPoint (46–50)'],['access','Access (51–60)']];
    const list = DATA.practicals.filter(p => state.pApp === 'all' || p.app === state.pApp);
    return '<main class="content" style="max-width:1040px;">' +
      '<div class="between"><div><div class="mono small subtle">Official PBTE Lab Manual · 25 Practical Marks</div><h1 style="margin:4px 0;">All 60 Official Practicals</h1></div>' +
      '<span class="mono small">' + state.completedPracticals.length + '/60 completed</span></div>' +
      '<div class="row no-print" style="margin:14px 0;">' + apps.map(([id, lbl]) =>
        '<button class="btn ' + (state.pApp === id ? 'btn-primary' : '') + '" data-papp="' + id + '">' + lbl + '</button>'
      ).join('') + '</div>' +
      list.map(p => {
        const done = state.completedPracticals.includes(p.number);
        const open = state.pExpanded === p.number;
        return '<div class="card"><div class="between">' +
          '<button type="button" style="border:none;background:transparent;color:var(--text);text-align:left;cursor:pointer;flex:1;" data-popen="' + p.number + '">' +
          '<span class="mono small subtle">Practical #' + p.number + '</span> ' + (done ? '✓ ' : '') + '<strong>' + esc(p.title.en) + '</strong>' +
          (state.lang !== 'en' ? '<div class="urdu small muted">' + esc(p.title.ur) + '</div>' : '') +
          '</button>' +
          '<button type="button" class="btn no-print ' + (done ? 'btn-ok' : '') + '" data-ptoggle="' + p.number + '">' + (done ? 'Done' : 'Mark Done') + '</button></div>' +
          (open ? '<div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border);">' +
            '<div><strong>Objective:</strong>' + bi(p.objective, 'small muted', 'small muted') + '</div>' +
            '<div style="margin-top:8px;"><strong>Steps:</strong><ol>' + p.steps.map(st => '<li>' + bi(st, 'small', 'small') + '</li>').join('') + '</ol></div>' +
            '<div style="margin-top:8px;"><strong>Expected Output:</strong>' + bi(p.expectedOutput, 'small muted', 'small muted') + '</div>' +
            (p.keyRef ? '<div style="margin-top:8px;"><span class="kbd">' + esc(p.keyRef) + '</span></div>' : '') +
            p.viva.map(v => '<div style="margin-top:10px;padding:10px;border-radius:8px;background:var(--surface-2);"><strong>Viva Q:</strong>' + bi(v.q, 'small', 'small') + '<div style="margin-top:4px;"><strong>Ans:</strong>' + bi(v.a, 'small muted', 'small muted') + '</div></div>').join('') +
          '</div>' : '') + '</div>';
      }).join('') + '</main>';
  }

  function renderMockExam() {
    const ex = state.exam;
    const mcqScore = MOCK_PAPER.mcqs.reduce((s, q) => s + (ex.mcq[q.id] === q.correctIndex ? 1 : 0), 0);
    const shortScore = MOCK_PAPER.shortQAs.reduce((s, q) => s + (Number(ex.short[q.id]) || 0), 0);
    const longScore = MOCK_PAPER.longQAs.reduce((s, q) => s + (Number(ex.long[q.id]) || 0), 0);
    const total = mcqScore + shortScore + longScore;
    const letters = ['A', 'B', 'C', 'D'];

    return '<main class="content" style="max-width:1000px;">' +
      '<div class="between" style="border-bottom:1px solid var(--border);padding-bottom:12px;margin-bottom:14px;">' +
      '<div><div class="mono small subtle">PBTE Model Paper Simulator · 15 MCQs + 10 Short + 3 Long = 75 Marks</div><h1 style="margin:4px 0;">75-Mark Timed Mock Exam</h1></div>' +
      '<div class="row no-print"><span class="kbd mono" id="examTimer">' + fmtTime(ex.secLeft) + '</span>' +
      (!ex.started && !ex.submitted ? '<button class="btn btn-primary" data-exam-act="start">Start Exam</button>' : '') +
      (ex.started && !ex.submitted ? '<button class="btn" data-exam-act="pause">' + (ex.paused ? 'Resume' : 'Pause') + '</button><button class="btn btn-ok" data-exam-act="finish">Finish & Grade</button>' : '') +
      ((ex.started || ex.submitted) ? '<button class="btn" data-exam-act="reset">Reset</button>' : '') +
      '</div></div>' +
      (ex.submitted ? '<div class="card" style="background:var(--ok-bg);border-color:var(--ok);"><div class="between"><div><strong>Total Score: <span class="mono">' + total + ' / 75</span> (' + Math.round((total / 75) * 100) + '%)</strong><div class="small mono">MCQs ' + mcqScore + '/15 · Short ' + shortScore + '/30 · Long ' + longScore + '/30</div></div><button class="btn btn-ok no-print" data-exam-act="save">Save Attempt</button></div></div>' : '') +
      '<h3>Section A: 15 MCQs (15 Marks)</h3>' +
      MOCK_PAPER.mcqs.map((m, i) => {
        const picked = ex.mcq[m.id];
        return '<div class="card"><div class="small mono subtle">Q' + (i + 1) + '</div>' + bi(m.question, '', '') +
          '<div style="margin-top:8px;">' + m.options.map((opt, oi) => {
            let cls = 'mcq-opt';
            if (ex.submitted) {
              if (oi === m.correctIndex) cls += ' correct';
              else if (oi === picked) cls += ' wrong';
            } else if (oi === picked) cls += ' selected';
            return '<button type="button" class="' + cls + '" data-ex-mcq="' + esc(m.id) + '" data-opt="' + oi + '" ' + (ex.submitted ? 'disabled' : '') + '>' + letters[oi] + '. ' + esc(opt) + '</button>';
          }).join('') + '</div>' +
          (ex.submitted ? '<div class="small muted"><strong>Answer ' + letters[m.correctIndex] + ':</strong> ' + esc(m.explanation.en) + '</div>' : '') + '</div>';
      }).join('') +
      '<h3>Section B: 10 Short Questions (30 Marks)</h3>' +
      MOCK_PAPER.shortQAs.map((sq, i) =>
        '<div class="card"><div class="between"><span class="mono small subtle">S' + (i + 1) + ' · 3 marks</span><div class="row no-print"><button class="btn" data-ex-shows="' + esc(sq.id) + '">' + (ex.showS[sq.id] ? 'Hide' : 'Reveal Answer') + '</button>' +
        [0,1,2,3].map(n => '<button class="btn ' + (Number(ex.short[sq.id]) === n && ex.short[sq.id] !== undefined ? 'btn-ok' : '') + '" data-ex-ss="' + esc(sq.id) + '" data-val="' + n + '">' + n + '</button>').join('') +
        '</div></div>' + bi(sq.question, '', '') +
        (ex.showS[sq.id] ? '<div style="margin-top:8px;padding:10px;border-radius:8px;background:var(--surface-2);">' + bi(sq.answer, 'small', 'small') + '</div>' : '') + '</div>'
      ).join('') +
      '<h3>Section C: 3 Long Questions (30 Marks)</h3>' +
      MOCK_PAPER.longQAs.map((lq, i) =>
        '<div class="card"><div class="between"><span class="mono small subtle">L' + (i + 1) + ' · 10 marks</span><div class="row no-print"><button class="btn" data-ex-showl="' + esc(lq.id) + '">' + (ex.showL[lq.id] ? 'Hide Rubric' : 'Reveal Answer & Rubric') + '</button><label class="small">Score: <input type="number" min="0" max="10" value="' + (ex.long[lq.id] || 0) + '" data-ex-ls="' + esc(lq.id) + '" style="width:54px;padding:4px;" /></label></div></div>' +
        bi(lq.question, '', '') +
        (ex.showL[lq.id] ? '<div style="margin-top:8px;padding:10px;border-radius:8px;background:var(--surface-2);">' + bi(lq.intro, 'small', 'small') +
          lq.sections.map(s => '<div style="margin-top:8px;"><strong>' + esc(s.heading.en) + '</strong><ul>' + s.points.map(p => '<li class="small">' + esc(p.en) + '</li>').join('') + '</ul></div>').join('') +
          '<div style="margin-top:8px;border-top:1px solid var(--border);padding-top:6px;">' + lq.markingGuide.map(mg => '<div class="between small"><span>' + esc(mg.part) + '</span><span class="mono">' + mg.marks + 'm</span></div>').join('') + '</div></div>' : '') + '</div>'
      ).join('') +
      (state.examHistory.length ? '<div class="card"><h4>Saved Attempts</h4><table><thead><tr><th>Date</th><th>MCQs</th><th>Short</th><th>Long</th><th>Total</th></tr></thead><tbody>' +
        state.examHistory.map(h => '<tr><td>' + esc(h.date) + '</td><td class="mono">' + h.mcq + '/15</td><td class="mono">' + h.short + '/30</td><td class="mono">' + h.long + '/30</td><td class="mono"><strong>' + h.total + '/75</strong></td></tr>').join('') +
        '</tbody></table></div>' : '') + '</main>';
  }

  function renderFlashcards() {
    const chs = [['all','All'],['ch1','Ch 1'],['ch2','Ch 2 · Word'],['ch3','Ch 3 · Excel'],['ch4','Ch 4 · PPT'],['ch5','Ch 5 · Access']];
    const deck = state.fCh === 'all' ? DATA.flashcards : DATA.flashcards.filter(c => c.chapterId === state.fCh);
    const idx = Math.min(state.fIdx, Math.max(0, deck.length - 1));
    const card = deck[idx];
    const mastered = deck.filter(c => state.flashStatus[c.id] === 'mastered').length;
    return '<main class="content" style="max-width:760px;">' +
      '<div class="between"><div><div class="mono small subtle">Active Recall · ' + mastered + '/' + deck.length + ' Mastered</div><h1 style="margin:4px 0;">Flashcards Deck</h1></div></div>' +
      '<div class="row" style="margin:12px 0;">' + chs.map(([id, lbl]) => '<button class="btn ' + (state.fCh === id ? 'btn-primary' : '') + '" data-fch="' + id + '">' + lbl + '</button>').join('') + '</div>' +
      (card ? '<div class="flashcard" data-fflip="1"><div class="small mono subtle" style="margin-bottom:10px;">Card ' + (idx + 1) + ' of ' + deck.length + ' · ' + (state.fFlip ? 'ANSWER (Click to flip back)' : 'QUESTION (Click to reveal)') + '</div>' +
        bi(state.fFlip ? card.back : card.front, '', '') +
        (state.fFlip && card.code ? '<div style="margin-top:12px;"><span class="kbd">' + esc(card.code) + '</span></div>' : '') + '</div>' +
        '<div class="between" style="margin-top:14px;">' +
        '<button class="btn" data-fprev="1" ' + (idx <= 0 ? 'disabled' : '') + '>← Prev</button>' +
        '<div class="row"><button class="btn" data-fmark="review" data-fid="' + esc(card.id) + '">Needs Review</button><button class="btn btn-ok" data-fmark="mastered" data-fid="' + esc(card.id) + '">Mastered ✓</button></div>' +
        '<button class="btn" data-fnext="1" ' + (idx >= deck.length - 1 ? 'disabled' : '') + '>Next →</button></div>' : '') + '</main>';
  }

  function renderShortcuts() {
    const apps = ['All','Word','Excel','PowerPoint','Access','Windows & Urdu'];
    const list = DATA.shortcuts.filter(s => state.sApp === 'All' || s.app === state.sApp);
    return '<main class="content" style="max-width:960px;">' +
      '<div class="mono small subtle">Quick Reference · ' + DATA.shortcuts.length + ' Shortcuts</div><h1 style="margin:4px 0 12px;">Shortcut Keys Cheat Sheet</h1>' +
      '<div class="row" style="margin-bottom:12px;">' + apps.map(a => '<button class="btn ' + (state.sApp === a ? 'btn-primary' : '') + '" data-sapp="' + esc(a) + '">' + esc(a) + '</button>').join('') + '</div>' +
      '<div class="card" style="overflow-x:auto;"><table><thead><tr><th>Keys</th><th>App</th><th>Action</th><th>Priority</th></tr></thead><tbody>' +
      list.map(s => '<tr><td><span class="kbd">' + esc(s.keys) + '</span></td><td class="small">' + esc(s.app) + '</td><td>' + bi(s.action, 'small', 'small') + '</td><td class="mono small">' + esc(s.frequency) + '</td></tr>').join('') +
      '</tbody></table></div></main>';
  }

  function bindSvgHotspots() {
    document.querySelectorAll('[data-svg-diag]').forEach(wrap => {
      const dId = wrap.getAttribute('data-svg-diag');
      wrap.querySelectorAll('[data-hs]').forEach(node => {
        node.addEventListener('click', () => {
          state.hsActive[dId] = node.getAttribute('data-hs');
          render();
        });
      });
    });
  }

  function render() {
    applyTheme();
    renderHeader();
    let main = '';
    if (state.view === 'book') main = renderBook();
    else if (state.view === 'practicals') main = renderPracticals();
    else if (state.view === 'mock') main = renderMockExam();
    else if (state.view === 'flashcards') main = renderFlashcards();
    else if (state.view === 'shortcuts') main = renderShortcuts();
    document.getElementById('root').innerHTML = renderSearchResults() + main;
    bindSvgHotspots();
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('button, .flashcard');
    if (!btn) return;
    if (btn.dataset.nav) { state.view = btn.dataset.nav; render(); return; }
    if (btn.dataset.lang) { state.lang = btn.dataset.lang; persist(); render(); return; }
    if (btn.dataset.clearSearch) { state.search = ''; document.getElementById('globalSearch').value = ''; render(); return; }
    if (btn.dataset.jumpTopic) { state.view = 'book'; state.topicId = btn.dataset.jumpTopic; state.tab = 'learn'; state.search = ''; document.getElementById('globalSearch').value = ''; persist(); render(); return; }
    if (btn.dataset.jumpLab) { state.view = 'practicals'; state.pApp = 'all'; state.pExpanded = Number(btn.dataset.jumpLab); state.search = ''; document.getElementById('globalSearch').value = ''; render(); return; }
    if (btn.dataset.topic) { state.topicId = btn.dataset.topic; state.tab = 'learn'; persist(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    if (btn.dataset.tab) { state.tab = btn.dataset.tab; render(); return; }
    if (btn.dataset.toggleTopic) {
      const id = btn.dataset.toggleTopic;
      state.completedTopics = state.completedTopics.includes(id) ? state.completedTopics.filter(x => x !== id) : state.completedTopics.concat(id);
      persist(); render(); return;
    }
    if (btn.dataset.hsDiag) { state.hsActive[btn.dataset.hsDiag] = btn.dataset.hsId; render(); return; }
    if (btn.dataset.mcq) { state.mcqAnswers[btn.dataset.mcq] = Number(btn.dataset.opt); persist(); render(); return; }
    if (btn.dataset.resetTopicMcqs) {
      const entry = ALL_TOPICS.find(x => x.topic.id === state.topicId);
      if (entry) entry.topic.mcqs.forEach(m => delete state.mcqAnswers[m.id]);
      persist(); render(); return;
    }
    if (btn.dataset.papp) { state.pApp = btn.dataset.papp; render(); return; }
    if (btn.dataset.popen) { const n = Number(btn.dataset.popen); state.pExpanded = state.pExpanded === n ? null : n; render(); return; }
    if (btn.dataset.ptoggle) {
      const n = Number(btn.dataset.ptoggle);
      state.completedPracticals = state.completedPracticals.includes(n) ? state.completedPracticals.filter(x => x !== n) : state.completedPracticals.concat(n);
      persist(); render(); return;
    }
    if (btn.dataset.fch) { state.fCh = btn.dataset.fch; state.fIdx = 0; state.fFlip = false; render(); return; }
    if (btn.dataset.fflip) { state.fFlip = !state.fFlip; render(); return; }
    if (btn.dataset.fprev) { state.fIdx = Math.max(0, state.fIdx - 1); state.fFlip = false; render(); return; }
    if (btn.dataset.fnext) { state.fIdx = state.fIdx + 1; state.fFlip = false; render(); return; }
    if (btn.dataset.fmark) { state.flashStatus[btn.dataset.fid] = btn.dataset.fmark; persist(); render(); return; }
    if (btn.dataset.sapp) { state.sApp = btn.dataset.sapp; render(); return; }
    if (btn.dataset.exMcq) { state.exam.mcq[btn.dataset.exMcq] = Number(btn.dataset.opt); render(); return; }
    if (btn.dataset.exShows) { state.exam.showS[btn.dataset.exShows] = !state.exam.showS[btn.dataset.exShows]; render(); return; }
    if (btn.dataset.exShowl) { state.exam.showL[btn.dataset.exShowl] = !state.exam.showL[btn.dataset.exShowl]; render(); return; }
    if (btn.dataset.exSs) { state.exam.short[btn.dataset.exSs] = Number(btn.dataset.val); render(); return; }
    if (btn.dataset.examAct) {
      const a = btn.dataset.examAct;
      if (a === 'start') { state.exam.started = true; state.exam.paused = false; syncTimer(); }
      else if (a === 'pause') { state.exam.paused = !state.exam.paused; syncTimer(); }
      else if (a === 'finish') { state.exam.submitted = true; syncTimer(); }
      else if (a === 'reset') { state.exam = { started: false, paused: false, submitted: false, secLeft: 9000, mcq: {}, short: {}, long: {}, showS: {}, showL: {} }; syncTimer(); }
      else if (a === 'save') {
        const mS = MOCK_PAPER.mcqs.reduce((s, q) => s + (state.exam.mcq[q.id] === q.correctIndex ? 1 : 0), 0);
        const sS = MOCK_PAPER.shortQAs.reduce((s, q) => s + (Number(state.exam.short[q.id]) || 0), 0);
        const lS = MOCK_PAPER.longQAs.reduce((s, q) => s + (Number(state.exam.long[q.id]) || 0), 0);
        state.examHistory.unshift({ date: new Date().toLocaleDateString(), mcq: mS, short: sS, long: lS, total: mS + sS + lS });
        persist();
      }
      render();
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'globalSearch') { state.search = e.target.value; render(); }
    if (e.target.dataset && e.target.dataset.exLs) {
      state.exam.long[e.target.dataset.exLs] = Math.max(0, Math.min(10, Number(e.target.value) || 0));
    }
  });

  document.getElementById('themeBtn').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    persist(); applyTheme();
  });
  document.getElementById('printBtn').addEventListener('click', () => window.print());

  render();
})();
</script>
</body>
</html>`;
}

export function downloadOfflineStudyBook(): void {
  const html = buildOfflineHtml();
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'PBTE_DIT_MS_Office_2016_Bilingual_Study_Book.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
