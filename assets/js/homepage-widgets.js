/* ============================================================
   LAND OF ISLAM — PHASE-1 UPGRADE
   homepage-widgets.js  (Upgrade 1 — restructured homepage content)

   Fills the new homepage sections added in index.html (Continue
   Learning, Learning Paths preview, Quran shortcut, Daily Ayah/
   Hadith/Dua, Daily Routine, Popular Lessons, Quiz Challenge,
   Recently Added) using ONLY existing data/functions — the same
   fetchSurahAyahs/fetchDuas/DUA_CATS/KNOWLEDGE_ARTICLES the rest of the site already uses.
   ============================================================ */
(function () {
  'use strict';

  function tr(key) { return window.t ? window.t(key) : key; }
  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML; }
  function safe(fn, fb) { try { return fn(); } catch (e) { return fb; } }
  function todayKey() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  // The day changes at midnight where the visitor is.
  function dayIndex(mod) { var d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000) % mod; }

  /* ---------- Continue Learning ---------- */
  function renderContinue() {
    var host = document.getElementById('homeContinueCard');
    if (!host || !window.LOILearn) return;
    var recent = window.LOILearn.mostRecentActivity();
    if (!recent) {
      host.innerHTML = '<div class="loi-continue-card"><span class="loi-continue-icon"><svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5Z"/></svg></span>' +
        '<div class="loi-continue-body"><div class="loi-continue-title">' + tr('home_continue_empty') + '</div></div>' +
        '<button type="button" class="btn btn-primary" id="startLearningBtn">' + tr('home_start_cta') + '</button></div>';
      var b = document.getElementById('startLearningBtn'); if (b) b.addEventListener('click', function () { window.LOILearnUI.openHub(); });
      return;
    }
    var pd = window.LOILearn.PATHS.find(function (p) { return p.id === recent.pathId; });
    var pct = pd ? window.LOILearn.pathProgressPct(pd) : 0;
    host.innerHTML = '<div class="loi-continue-card"><span class="loi-continue-icon"><svg class="li-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' + (pd ? pd.icon : '') + '</svg></span>' +
      '<div class="loi-continue-body"><div class="loi-continue-title">' + esc(pd ? tr(pd.titleKey) : '') + '</div>' +
      '<div class="loi-continue-sub">' + esc(window.LOILearn.lessonTitle(pd.steps[recent.stepIndex])) + '</div>' +
      '<div class="loi-continue-progress"><span style="width:' + pct + '%"></span></div></div>' +
      '<button type="button" class="btn btn-primary" id="continueLearningBtn">' + tr('home_continue_cta') + '</button></div>';
    document.getElementById('continueLearningBtn').addEventListener('click', function () { window.LOILearnUI.openLesson(recent.pathId, recent.stepIndex); });
  }

  /* ---------- Learning paths preview grid ---------- */
  function renderPathsPreview() {
    var host = document.getElementById('homePathsGrid');
    if (!host || !window.LOILearn || !window.LOILearnUI) return;
    host.innerHTML = window.LOILearn.PATHS.map(window.LOILearnUI.pathCardHTML).join('');
    host.querySelectorAll('[data-path]').forEach(function (btn) {
      btn.addEventListener('click', function () { window.LOILearnUI.openCourse(btn.getAttribute('data-path')); });
    });
    var viewAll = document.getElementById('homePathsViewAll');
    if (viewAll && !viewAll._wired) { viewAll._wired = true; viewAll.addEventListener('click', function () { window.LOILearnUI.openHub(); }); }
  }

  /* ---------- Quran shortcut ---------- */
  function renderQuranShortcut() {
    var host = document.getElementById('homeQuranShortcut');
    if (!host) return;
    var lastRead = window.LOIReaderPrefs ? window.LOIReaderPrefs.getLastRead() : null;
    host.innerHTML = '<h3><svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5Z"/></svg>' + tr('home_quran_shortcut_title') + '</h3>' +
      (lastRead ? '<p style="font-size:.82rem;color:var(--text-faint);margin-bottom:12px;">' + tr('home_quran_last_read') + ': ' + esc(lastRead.name) + '</p>' : '') +
      '<a href="#quran" class="btn btn-outline" style="width:100%;text-align:center;">' + tr('home_quran_shortcut_cta') + '</a>';
  }

  /* ---------- Daily Ayah / Hadith / Dua widget ---------- */
  var dailyTab = 'ayah';
  function renderDailyWidget() {
    var host = document.getElementById('homeDailyWidget');
    if (!host) return;
    host.innerHTML = '<h3><svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 15 6 19 6 19 10 22 12 19 14 19 18 15 18 12 21 9 18 5 18 5 14 2 12 5 10 5 6 9 6Z"/></svg>' + tr('home_daily_title') + '</h3>' +
      '<div class="loi-daily-tabs">' +
        '<button data-tab="ayah" class="' + (dailyTab === 'ayah' ? 'active' : '') + '">' + tr('home_daily_tab_ayah') + '</button>' +
        '<button data-tab="hadith" class="' + (dailyTab === 'hadith' ? 'active' : '') + '">' + tr('home_daily_tab_hadith') + '</button>' +
        '<button data-tab="dua" class="' + (dailyTab === 'dua' ? 'active' : '') + '">' + tr('home_daily_tab_dua') + '</button>' +
      '</div><div class="loi-daily-body" id="loiDailyBody">' + tr('home_daily_loading') + '</div>';
    host.querySelectorAll('[data-tab]').forEach(function (b) { b.addEventListener('click', function () { dailyTab = b.getAttribute('data-tab'); renderDailyWidget(); }); });
    loadDailyContent();
  }
  function imageButton(el, item) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-ghost daily-image'; b.textContent = LOI.pick('ছবি বানিয়ে শেয়ার করুন', 'Share as an image', 'شارك كصورة');
    b.addEventListener('click', function () { LOIShareImage.open(item); }); el.appendChild(b);
  }
  var dailyData = null;
  function loadDaily() {
    if (!dailyData) dailyData = new Promise(function (done, fail) {
      var s = document.createElement('script'); s.src = '/assets/data/daily.js';
      s.onload = function () { if (window.LOI_DAILY) done(window.LOI_DAILY); else fail(new Error('daily data')); };
      s.onerror = function () { fail(new Error('daily data')); };
      document.head.appendChild(s);
    }).catch(function (e) { dailyData = null; throw e; });
    return dailyData;
  }
  async function loadDailyContent() {
    var el = document.getElementById('loiDailyBody');
    if (!el) return;
    try {
      if (dailyTab !== 'dua') {
        var tab = dailyTab, rows = await loadDaily(), day = rows[dayIndex(rows.length)], v = day[2], h = day[3], ar, text, ref, id;
        if (tab === 'ayah') {
          var ayahs = (await fetchSurahAyahs(v[0])).slice(v[1] - 1, v[2]);
          ar = ayahs.map(function (a) { return a.ar + (v[2] > v[1] ? ' \u06DD' + String(a.num).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }) : ''); }).join(' ');
          text = ayahs.map(function (a) { return LOI.pick(a.bn, a.en, ''); }).join('\n');
          ref = duaRef(['quran'].concat(v)); id = 'quran:' + v[0] + ':' + v[1];
        } else {
          ar = day[4]; text = LOI.pick(day[5], day[6], ''); ref = duaRef([h[0], h[1], h[2]]); id = 'hadith:' + h[0] + ':' + h[2];
        }
        if (tab !== dailyTab || !el.isConnected) return; // another tab was opened while this was loading
        el.innerHTML = '<p class="daily-theme">' + esc(LOI.pick.apply(null, day[1])) + '</p>' +
          '<div class="ar arabic' + (ar.length > 260 ? ' daily-long' : '') + '" lang="ar" dir="rtl">' + esc(ar) + '</div><div>' + esc(text).replace(/\n/g, '<br>') + '</div>' +
          '<div class="daily-src"><button type="button" class="dua-ref" data-open="' + ref[1] + '">' + esc(ref[0]) + '</button>' + window.LOIVerify.badgeFor(id, 'source_pending', ref[0]) + '</div>' +
          '<div class="daily-step"><b>' + LOI.pick('আজকে থেকে করণীয়', 'From today on', 'من اليوم فصاعدًا') + '</b><p>' + esc(LOI.pick.apply(null, day[7])) + '</p></div>';
        el.querySelector('[data-open]').addEventListener('click', function () { openRef(ref[1]); });
        imageButton(el, { ar: ar, tr: text, ref: ref[0], theme: LOI.pick.apply(null, day[1]), kind: tab === 'ayah' ? LOI.pick('আজকের আয়াত', 'Ayah of the day', 'آية اليوم') : LOI.pick('আজকের হাদিস', 'Hadith of the day', 'حديث اليوم') });
      } else {
        var cats = safe(function () { return DUA_CATS; }, []);
        if (!cats.length) throw new Error('no data');
        var cat = cats[dayIndex(cats.length)];
        var items = (await fetchDuas(cat)).filter(function (d) { return d.ar.length < 260; }); // longer ones do not fit here
        if (!items.length) throw new Error('no data');
        var di = dayIndex(items.length), d = items[di];
        el.innerHTML = '<div class="ar arabic">' + esc(d.ar).replace(/\n/g, '<br>') + '</div><div>' + esc(LOI.pick(d.bn, d.en, '')).replace(/\n/g, '<br>') + '</div>' +
          '<div class="loi-evidence-ref">' + esc(d.source) + '</div>' +
          window.LOIVerify.badgeFor('dua:id:' + d.id, 'source_pending', d.source);
        imageButton(el, { ar: d.ar, tr: LOI.pick(d.bn, d.en, ''), ref: d.source, kind: LOI.pick('আজকের দোয়া', 'Dua of the day', 'دعاء اليوم') });
      }
    } catch (e) {
      el.innerHTML = '<p style="color:var(--text-faint);">' + tr('home_daily_offline') + '</p>';
    }
  }

  /* ---------- Daily routine checklist ---------- */
  var ROUTINE_ITEMS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha', 'quran', 'dhikr', 'dua'];
  function routineKey() { return 'loi_daily_routine_' + todayKey(); }
  function loadRoutine() { return safe(function () { return JSON.parse(localStorage.getItem(routineKey()) || '{}'); }, {}); }
  function saveRoutine(r) { try { localStorage.setItem(routineKey(), JSON.stringify(r)); } catch (e) {} }
  function renderRoutine() {
    var host = document.getElementById('homeRoutineCard');
    if (!host) return;
    var state = loadRoutine();
    host.innerHTML = '<h3><svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 8v4l3 2"/></svg>' + tr('home_routine_title') + '</h3>' +
      '<p style="font-size:.76rem;color:var(--text-faint);margin-bottom:10px;">' + tr('home_routine_sub') + '</p>' +
      '<div class="loi-routine-list">' + ROUTINE_ITEMS.map(function (key) {
        var done = !!state[key];
        return '<div class="loi-routine-item' + (done ? ' done' : '') + '"><input type="checkbox" id="routine-' + key + '" ' + (done ? 'checked' : '') + '><label for="routine-' + key + '">' + tr('routine_' + key) + '</label></div>';
      }).join('') + '</div>';
    ROUTINE_ITEMS.forEach(function (key) {
      var box = document.getElementById('routine-' + key);
      if (box) box.addEventListener('change', function () {
        var s = loadRoutine(); s[key] = box.checked; saveRoutine(s);
        box.closest('.loi-routine-item').classList.toggle('done', box.checked);
      });
    });
  }

  /* ---------- Popular / recommended lessons ---------- */
  function renderPopularLessons() {
    var host = document.getElementById('homePopularLessons');
    if (!host || !window.LOILearn) return;
    var picks = [];
    window.LOILearn.PATHS.forEach(function (pd) { if (pd.steps.length) picks.push({ pathId: pd.id, stepIndex: 0, pathTitleKey: pd.titleKey }); });
    picks = picks.slice(0, 6);
    host.innerHTML = picks.map(function (p) {
      var pd = window.LOILearn.PATHS.find(function (x) { return x.id === p.pathId; });
      return '<button type="button" class="loi-lesson-mini" data-path="' + p.pathId + '" data-step="' + p.stepIndex + '">' +
        '<div class="loi-lesson-mini-title">' + esc(window.LOILearn.lessonTitle(pd.steps[p.stepIndex])) + '</div>' +
        '<div class="loi-lesson-mini-meta">' + esc(tr(pd.titleKey)) + '</div></button>';
    }).join('');
    host.querySelectorAll('[data-path]').forEach(function (btn) {
      btn.addEventListener('click', function () { window.LOILearnUI.openLesson(btn.getAttribute('data-path'), parseInt(btn.getAttribute('data-step'), 10)); });
    });
  }

  /* ---------- Quiz challenge shortcut (reuses the EXISTING daily-challenge feature in #quiz) ---------- */
  function renderQuizChallenge() {
    var host = document.getElementById('homeQuizChallenge');
    if (!host) return;
    var streak = safe(function () { return JSON.parse(localStorage.getItem('loi_quiz_streak') || '{}'); }, {});
    var doneToday = streak.lastDate === safe(function () { return todayISO(); }, '');
    host.innerHTML = '<span class="loi-continue-icon"><svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h11a2 2 0 0 1 2 2V19H6a2 2 0 0 1-2-2Z"/></svg></span>' +
      '<div class="qc-body"><div class="loi-continue-title">' + tr('home_quiz_challenge_title') + '</div><div class="loi-continue-sub">' + tr('home_quiz_challenge_sub') + '</div></div>' +
      '<a href="#quiz" class="btn ' + (doneToday ? 'btn-ghost' : 'btn-primary') + '">' + tr('home_quiz_challenge_cta') + '</a>';
  }

  /* ---------- Recently added & verified content ---------- */
  function renderRecent() {
    var host = document.getElementById('homeRecentList');
    if (!host) return;
    var articles = safe(function () { return KNOWLEDGE_ARTICLES; }, []).slice(-5).reverse().map(function (x) { return window.LOILearn.getArticle(x.id); });
    host.innerHTML = articles.map(function (a) {
      return '<div class="loi-recent-item"><span class="ri-title">' + esc(a.title) + '</span>' + window.LOIVerify.badgeFor('article:' + a.id, 'source_pending', (a.sources || []).map(function (s) { return s.label; }).join(' · ')) + '</div>';
    }).join('') || '<span class="loi-dash-empty">' + tr('dash_empty') + '</span>';
  }

  function renderAll() {
    try { renderContinue(); } catch (e) {}
    try { renderPathsPreview(); } catch (e) {}
    try { renderQuranShortcut(); } catch (e) {}
    try { renderDailyWidget(); } catch (e) {}
    try { renderRoutine(); } catch (e) {}
    try { renderPopularLessons(); } catch (e) {}
    try { renderQuizChallenge(); } catch (e) {}
    try { renderRecent(); } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', function () { setTimeout(renderAll, 60); });
  window.addEventListener('online', renderAll);

  var origRefresh = window.refreshDynamicSections;
  window.refreshDynamicSections = function () {
    if (origRefresh) origRefresh();
    renderAll();
  };

  window.LOIHomeWidgets = { renderAll: renderAll };
})();
