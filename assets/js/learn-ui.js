/* ============================================================
   LAND OF ISLAM — PHASE-1 UPGRADE
   learn-ui.js  (Upgrade 2 — Learning Paths UI)

   Renders the Learn hub / course / lesson viewer inside a single
   modal (#learnModal), following the same content-swap pattern
   already used by #prophetModal and #nameModal elsewhere in this
   project. Reuses the existing global bookmark store
   (isBookmarked/toggleBookmark/bookmarks — see index.html ~line
   6094) so lesson bookmarks live in the SAME `loi_bookmarks` key
   as every other bookmark on the site, not a separate one.
   ============================================================ */
(function () {
  'use strict';

  function tr(key) { return window.t ? window.t(key) : key; }
  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML; }

  var state = { view: 'hub', pathId: null, stepIndex: 0 };

  function ensureModal() {
    if (document.getElementById('learnModal')) return;
    var el = document.createElement('div');
    el.id = 'learnModal';
    el.innerHTML =
      '<div class="loi-modal-panel" role="dialog" aria-modal="true" aria-labelledby="learnModalTitle">' +
        '<div class="loi-modal-head"><h3 id="learnModalTitle"><svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5Z"/><path d="M12 6v13"/></svg> <span id="learnModalTitleText">' + tr('learn_hub_title') + '</span></h3>' +
          '<button type="button" class="icon-btn loi-modal-close" id="learnModalClose" aria-label="Close"><svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18"/></svg></button>' +
        '</div>' +
        '<div class="loi-breadcrumb" id="learnBreadcrumb"></div>' +
        '<div id="learnModalBody"></div>' +
      '</div>';
    document.body.appendChild(el);
    document.getElementById('learnModalClose').addEventListener('click', close);
    el.addEventListener('click', function (e) { if (e.target === el) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && el.classList.contains('open')) close(); });
  }

  function open(view, pathId, stepIndex) {
    ensureModal();
    state = { view: view || 'hub', pathId: pathId || null, stepIndex: stepIndex || 0 };
    document.getElementById('learnModal').classList.add('open');
    render();
  }
  function close() {
    var el = document.getElementById('learnModal');
    if (el) el.classList.remove('open');
  }
  function openHub() { open('hub'); }
  function openCourse(pathId) { open('course', pathId); }
  function openLesson(pathId, stepIndex) {
    window.LOILearn.setLastOpened(pathId, stepIndex);
    open('lesson', pathId, stepIndex);
  }
  window.LOILearn && (window.LOILearn._openLesson = openLesson); // used by homepage widgets

  function breadcrumb() {
    var bc = document.getElementById('learnBreadcrumb');
    if (!bc) return;
    var parts = ['<button data-nav="hub">' + esc(tr('learn_hub_title')) + '</button>'];
    if (state.view !== 'hub' && state.pathId) {
      var pd = window.LOILearn.PATHS.find(function (p) { return p.id === state.pathId; });
      parts.push('<span>›</span><button data-nav="course">' + esc(pd ? tr(pd.titleKey) : '') + '</button>');
    }
    if (state.view === 'lesson') {
      parts.push('<span>›</span><span>' + esc(window.LOILearn.lessonTitle(currentPathDef().steps[state.stepIndex])) + '</span>');
    }
    bc.innerHTML = parts.join('');
    bc.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.dataset.nav === 'hub') openHub(); else if (b.dataset.nav === 'course') openCourse(state.pathId);
      });
    });
  }

  function currentPathDef() { return window.LOILearn.PATHS.find(function (p) { return p.id === state.pathId; }); }

  function levelPillHTML(level) {
    return '<span class="loi-pill lv-' + level + '">' + tr('learn_level_' + level) + '</span>';
  }

  function pathCardHTML(pd) {
    var pct = window.LOILearn.pathProgressPct(pd);
    return '<button type="button" class="loi-path-card" data-path="' + pd.id + '">' +
      '<span class="loi-path-icon"><svg class="li-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">' + pd.icon + '</svg></span>' +
      '<span class="loi-path-title">' + esc(tr(pd.titleKey)) + '</span>' +
      '<span class="loi-path-desc">' + esc(tr(pd.descKey)) + '</span>' +
      '<span class="loi-path-meta">' + levelPillHTML(pd.level) + '<span>' + pd.steps.length + ' ' + tr('learn_lessons_count') + '</span></span>' +
      (pct > 0 ? '<span class="loi-path-progress-track"><span style="width:' + pct + '%"></span></span>' : '') +
      '</button>';
  }

  function renderHub(container) {
    document.getElementById('learnModalTitleText').textContent = tr('learn_hub_title');
    container.innerHTML =
      '<p class="loi-section-sub" style="margin-bottom:18px;">' + esc(tr('learn_hub_sub')) + '</p>' +
      '<div class="loi-paths-grid">' + window.LOILearn.PATHS.map(pathCardHTML).join('') + '</div>';
    container.querySelectorAll('[data-path]').forEach(function (btn) {
      btn.addEventListener('click', function () { openCourse(btn.getAttribute('data-path')); });
    });
  }

  function stepStatusIcon(pd, i) {
    var pp = window.LOILearn.progress()[pd.id];
    var done = pp && pp.done && pp.done[i];
    return done ? '✓' : (i + 1);
  }

  function renderCourse(container) {
    var pd = currentPathDef();
    if (!pd) { openHub(); return; }
    document.getElementById('learnModalTitleText').textContent = tr(pd.titleKey);
    var pct = window.LOILearn.pathProgressPct(pd);
    var pp = window.LOILearn.progress()[pd.id];
    var nextStep = pp ? Math.min(pp.lastStep + (pp.done[pp.lastStep] ? 1 : 0), pd.steps.length - 1) : 0;
    container.innerHTML =
      '<div class="loi-course-meta-row">' + levelPillHTML(pd.level) +
        '<span class="loi-pill">' + pd.steps.length + ' ' + tr('learn_lessons_count') + '</span>' +
        '<span class="loi-pill">' + tr('learn_duration') + ': ~' + (pd.steps.length * 8) + ' ' + (window.LOILearn.pick('মিনিট', 'min', 'دقيقة')) + '</span>' +
      '</div>' +
      '<p class="loi-section-sub" style="margin-bottom:14px;">' + esc(tr(pd.descKey)) + '</p>' +
      (pct > 0 ? '<div class="loi-path-progress-track" style="margin-bottom:16px;"><span style="width:' + pct + '%"></span></div>' : '') +
      '<button type="button" class="btn btn-primary" id="courseContinueBtn" style="margin-bottom:20px;">' + (pct > 0 ? tr('learn_continue') : tr('learn_start')) + '</button>' +
      '<div class="loi-course-block"><h4>' + tr('learn_outline') + '</h4><div class="loi-outline-list">' +
        pd.steps.map(function (step, i) {
          var done = pp && pp.done && pp.done[i];
          return '<button type="button" class="loi-outline-item' + (done ? ' done' : '') + '" data-step="' + i + '">' +
            '<span class="oi-icon">' + stepStatusIcon(pd, i) + '</span>' +
            '<span class="oi-title">' + esc(window.LOILearn.lessonTitle(step)) + '</span>' +
            '<span class="oi-dur">~8 ' + (window.LOILearn.pick('মিনিট', 'min', 'د')) + '</span>' +
          '</button>';
        }).join('') +
      '</div></div>';
    container.querySelectorAll('[data-step]').forEach(function (btn) {
      btn.addEventListener('click', function () { openLesson(pd.id, parseInt(btn.getAttribute('data-step'), 10)); });
    });
    document.getElementById('courseContinueBtn').addEventListener('click', function () { openLesson(pd.id, nextStep); });
  }

  function evidenceCardHTML(ayah, refLabel) {
    return '<div class="loi-evidence-card"><div class="ar arabic">' + ayah.ar + '</div><div>' + esc(ayah.en) + '</div><div>' + esc(ayah.bn) + '</div>' +
      '<div class="loi-evidence-ref">' + esc(refLabel) + '</div></div>';
  }

  async function renderArticleLesson(container, article, step) {
    var quranHTML = '', hadithHTML = '';
    if (article.quran && article.quran.length && window.fetchSurahAyahs) {
      try {
        var s0 = article.quran[0].surah;
        var ayahs = await fetchSurahAyahs(s0);
        var refs = article.quran.filter(function (q) { return q.surah === s0; });
        var cards = refs.map(function (q) {
          var ayah = ayahs.find(function (x) { return x.num === q.ayah; });
          if (!ayah) return '';
          var surahName = (typeof surahDisplayName === 'function' && typeof SURAHS !== 'undefined') ? surahDisplayName(SURAHS.find(function (s) { return s.n === s0; })) : ('Surah ' + s0);
          return evidenceCardHTML(ayah, surahName + ' ' + s0 + ':' + q.ayah);
        }).join('');
        quranHTML = '<div class="loi-course-block"><h4>' + tr('lesson_evidence_quran') + '</h4>' + cards + (article.quranNote ? '<p style="font-size:.82rem;color:var(--text-faint);">' + esc(article.quranNote) + '</p>' : '') + '</div>';
      } catch (e) { quranHTML = ''; }
    }
    if (article.hadith && article.hadith.length && window.fetchHadith) {
      try {
        var hItems = await Promise.all(article.hadith.map(function (h) { return fetchHadith({ collection: h.collection, number: h.number }).catch(function () { return null; }); }));
        hadithHTML = '<div class="loi-course-block"><h4>' + tr('lesson_evidence_hadith') + '</h4>' +
          hItems.map(function (h, i) {
            if (!h) return '';
            var note = article.hadith[i].note || '';
            return '<div class="loi-evidence-card"><div class="ar arabic">' + h.ar + '</div><div>' + esc(h.en) + '</div>' +
              '<div class="loi-evidence-ref">' + esc(h.collection) + ' #' + h.number + (h.grade ? ' • ' + esc(h.grade) : '') + '</div>' +
              (note ? '<p style="font-size:.8rem;color:var(--text-faint);margin-top:6px;">' + esc(note) + '</p>' : '') + '</div>';
          }).join('') + '</div>';
      } catch (e) { hadithHTML = ''; }
    }
    var badgeId = 'article:' + article.id;
    container.innerHTML =
      '<div style="margin-bottom:10px;">' + window.LOIVerify.badgeFor(badgeId, 'source_pending', (article.sources || []).map(function (s) { return s.label; }).join(' · ')) + '</div>' +
      '<h2 style="font-size:1.3rem;margin-bottom:10px;">' + esc(article.title) + '</h2>' +
      '<div class="loi-course-block"><h4>' + tr('lesson_objectives') + '</h4><p class="loi-lesson-body">' + esc(article.summary || article.intro || '') + '</p></div>' +
      quranHTML + hadithHTML +
      '<div class="loi-course-block"><h4>' + tr('lesson_explanation') + '</h4><p class="loi-lesson-body">' + esc(article.explanation || '').split('\n').join('</p><p class="loi-lesson-body">') + '</p></div>' +
      (article.lessons && article.lessons.length ? '<div class="loi-course-block"><h4>' + tr('lesson_key_points') + '</h4><ul class="loi-key-points">' + article.lessons.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul></div>' : '') +
      (article.practice && article.practice.length ? '<div class="loi-course-block"><h4>' + tr('lesson_application') + '</h4><ul class="loi-key-points">' + article.practice.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul></div>' : '') +
      quizBlockHTML(article.catKey, article.id) +
      actionsHTML(article.id) +
      navHTML();
    wireCommonLessonActions(article.id);
  }

  function renderCustomLesson(container, custom, step) {
    var badgeId = 'article:custom-' + step.customId;
    var quranBlock = '';
    container.innerHTML =
      '<div id="customLessonEvidence"></div>' +
      '<h2 style="font-size:1.3rem;margin-bottom:10px;">' + esc(window.LOILearn.pick(custom.titleBn, custom.titleEn, custom.titleAr)) + '</h2>' +
      '<div class="loi-course-block"><h4>' + tr('lesson_objectives') + '</h4><p class="loi-lesson-body">' + esc(window.LOILearn.pick(custom.objectivesBn, custom.objectivesEn, custom.objectivesAr)) + '</p></div>' +
      '<div id="customQuranSlot"></div>' +
      '<div class="loi-course-block"><h4>' + tr('lesson_explanation') + '</h4><p class="loi-lesson-body">' + esc(window.LOILearn.pick(custom.bodyBn, custom.bodyEn, custom.bodyAr)) + '</p></div>' +
      '<div class="loi-course-block"><h4>' + tr('lesson_key_points') + '</h4><ul class="loi-key-points">' + window.LOILearn.pick(custom.keyPointsBn, custom.keyPointsEn, custom.keyPointsAr).map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul></div>' +
      (custom.quizCatKey ? quizBlockHTML(custom.quizCatKey, step.customId) : '') +
      actionsHTML('custom-' + step.customId) +
      navHTML();
    var badgeWrap = document.createElement('div');
    badgeWrap.style.marginBottom = '10px';
    badgeWrap.innerHTML = window.LOIVerify.badgeFor(badgeId, 'source_pending', 'Al Quran Cloud (api.alquran.cloud)');
    container.insertBefore(badgeWrap, container.firstChild);
    wireCommonLessonActions('custom-' + step.customId);

    if (custom.quranRef && window.fetchSurahAyahs) {
      var slot = container.querySelector('#customQuranSlot');
      fetchSurahAyahs(custom.quranRef.surah).then(function (ayahs) {
        var range = custom.quranRef.ayahRange;
        var list = ayahs.filter(function (a) { return a.num >= range[0] && a.num <= range[1]; });
        var surahName = (typeof surahDisplayName === 'function' && typeof SURAHS !== 'undefined') ? surahDisplayName(SURAHS.find(function (s) { return s.n === custom.quranRef.surah; })) : ('Surah ' + custom.quranRef.surah);
        slot.innerHTML = '<div class="loi-course-block"><h4>' + tr('lesson_evidence_quran') + '</h4>' +
          list.map(function (a) { return evidenceCardHTML(a, surahName + ' ' + custom.quranRef.surah + ':' + a.num); }).join('') + '</div>';
      }).catch(function () {});
    }
  }

  function renderPlannedLesson(container, plannedId) {
    var meta = window.LOILearn.PLANNED_META[plannedId] || {};
    container.innerHTML =
      '<h2 style="font-size:1.3rem;margin-bottom:14px;">' + esc(window.LOILearn.pick(meta.titleBn, meta.titleEn, meta.titleAr)) + '</h2>' +
      '<div class="loi-planned-banner"><svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 8v.01M12 11v5"/></svg>' +
      '<span>' + tr('lesson_planned') + ' — ' + tr('lesson_awaiting_review') + '. ' + tr('home_recent_sub') + '</span></div>' +
      navHTML(true);
    wireNav(true);
  }

  function quizBlockHTML(catKey, seed) {
    var q = window.LOILearn.pickQuiz(catKey, seed);
    if (!q) return '';
    return '<div class="loi-course-block" id="lessonQuizBlock" data-qid="' + q.id + '"><h4>' + tr('lesson_quiz') + '</h4>' +
      '<p class="loi-lesson-body">' + esc(q.q) + '</p>' +
      '<div class="loi-quiz-opts" style="display:flex;flex-direction:column;gap:8px;">' +
        q.opts.map(function (o, i) { return '<button type="button" class="btn btn-outline lq-opt" data-i="' + i + '" style="text-align:start;">' + esc(o) + '</button>'; }).join('') +
      '</div><div id="lessonQuizResult" style="margin-top:10px;font-size:.84rem;"></div></div>';
  }
  function wireQuiz(container) {
    var block = container.querySelector('#lessonQuizBlock');
    if (!block) return;
    var seed = block.getAttribute('data-qid');
    var catKeyGuess = null;
    // re-derive the same question object deterministically
    block.querySelectorAll('.lq-opt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var q = findQuestionForBlock(block);
        if (!q) return;
        var chosen = parseInt(btn.getAttribute('data-i'), 10);
        var correct = q.a === chosen;
        block.querySelectorAll('.lq-opt').forEach(function (b, i) {
          b.disabled = true;
          if (i === q.a) b.style.borderColor = '#5FAF82';
          if (i === chosen && !correct) b.style.borderColor = '#D65A5A';
        });
        document.getElementById('lessonQuizResult').innerHTML = '<strong style="color:' + (correct ? '#5FAF82' : '#D65A5A') + ';">' + (correct ? '✓' : '✗') + '</strong> ' + esc(q.explanation) + '<br><em style="color:var(--text-faint);">' + tr('lesson_evidence_hadith').replace(tr('lesson_evidence_hadith'), '') + esc(q.source) + '</em>';
      });
    });
  }
  function findQuestionForBlock(block) {
    var id = block.getAttribute('data-qid');
    var list = (typeof QUIZ_QUESTIONS !== 'undefined') ? QUIZ_QUESTIONS : [];
    for (var i = 0; i < list.length; i++) if (String(list[i].id) === id) return list[i];
    return null;
  }

  function actionsHTML(contentId) {
    var bId = 'lesson-' + contentId;
    var isSaved = (typeof isBookmarked === 'function') && isBookmarked(bId);
    return '<div class="loi-lesson-actions">' +
      '<button type="button" class="btn btn-outline" id="lessonBookmarkBtn" data-bid="' + bId + '">' + (isSaved ? '★ ' : '☆ ') + tr('lesson_bookmark') + '</button>' +
      '<button type="button" class="btn btn-primary" id="lessonCompleteBtn">' + tr('lesson_mark_complete') + '</button>' +
    '</div>' +
    '<div class="loi-course-block loi-lesson-note-box"><h4>' + tr('lesson_note') + '</h4><textarea id="lessonNoteArea" placeholder="' + tr('lesson_note_ph') + '">' + esc((window.LOILearn.loadNotes()[contentId] || '')) + '</textarea></div>';
  }

  function navHTML(hidePrevNext) {
    return '<div class="loi-lesson-nav">' +
      '<button type="button" class="btn btn-ghost" id="lessonPrevBtn">← ' + tr('lesson_prev') + '</button>' +
      '<button type="button" class="btn btn-ghost" id="lessonNextBtn">' + tr('lesson_next') + ' →</button>' +
    '</div>';
  }

  function wireNav(skipComplete) {
    var pd = currentPathDef();
    var prevBtn = document.getElementById('lessonPrevBtn');
    var nextBtn = document.getElementById('lessonNextBtn');
    if (prevBtn) { prevBtn.disabled = state.stepIndex <= 0; prevBtn.addEventListener('click', function () { openLesson(pd.id, state.stepIndex - 1); }); }
    if (nextBtn) { nextBtn.disabled = state.stepIndex >= pd.steps.length - 1; nextBtn.addEventListener('click', function () { openLesson(pd.id, state.stepIndex + 1); }); }
  }

  function wireCommonLessonActions(contentId) {
    wireQuiz(document.getElementById('learnModalBody'));
    wireNav();
    var bBtn = document.getElementById('lessonBookmarkBtn');
    if (bBtn) bBtn.addEventListener('click', function () {
      if (typeof toggleBookmark === 'function') {
        toggleBookmark(bBtn.getAttribute('data-bid'));
        var saved = isBookmarked(bBtn.getAttribute('data-bid'));
        bBtn.innerHTML = (saved ? '★ ' : '☆ ') + tr('lesson_bookmark');
        window.showToast && showToast(tr(saved ? 'bookmarked' : 'bookmark_removed'));
      }
    });
    var cBtn = document.getElementById('lessonCompleteBtn');
    if (cBtn) cBtn.addEventListener('click', function () {
      window.LOILearn.markStepDone(state.pathId, state.stepIndex);
      cBtn.textContent = '✓ ' + tr('learn_completed');
      cBtn.disabled = true;
    });
    var noteArea = document.getElementById('lessonNoteArea');
    if (noteArea) {
      var t0;
      noteArea.addEventListener('input', function () {
        clearTimeout(t0);
        t0 = setTimeout(function () {
          var notes = window.LOILearn.loadNotes();
          notes[contentId] = noteArea.value;
          window.LOILearn.saveNotes(notes);
        }, 500);
      });
    }
  }

  async function renderLesson(container) {
    var pd = currentPathDef();
    if (!pd) { openHub(); return; }
    document.getElementById('learnModalTitleText').textContent = tr(pd.titleKey);
    var step = pd.steps[state.stepIndex];
    container.innerHTML = '<p style="text-align:center;padding:30px 0;color:var(--text-faint);">' + tr('home_daily_loading') + '</p>';
    if (step.type === 'article') {
      var art = getArticleSafe(step.articleId);
      if (!art) { renderPlannedLesson(container, step.articleId); return; }
      await renderArticleLesson(container, art, step);
    } else if (step.type === 'custom') {
      renderCustomLesson(container, window.LOILearn.CUSTOM_LESSONS[step.customId], step);
    } else {
      renderPlannedLesson(container, step.plannedId);
    }
  }
  function getArticleSafe(id) { return window.LOILearn.getArticle(id); }

  function render() {
    breadcrumb();
    var body = document.getElementById('learnModalBody');
    if (state.view === 'hub') renderHub(body);
    else if (state.view === 'course') renderCourse(body);
    else if (state.view === 'lesson') renderLesson(body);
  }

  window.LOILearnUI = { open: open, openHub: openHub, openCourse: openCourse, openLesson: openLesson, close: close, pathCardHTML: pathCardHTML, rerender: function () { if (document.getElementById('learnModal') && document.getElementById('learnModal').classList.contains('open')) render(); } };

  var origRefresh = window.refreshDynamicSections;
  window.refreshDynamicSections = function () {
    if (origRefresh) origRefresh();
    window.LOILearnUI.rerender();
  };
})();
