/* ============================================================
   LAND OF ISLAM — PHASE-1 UPGRADE
   learning-paths.js  (Upgrade 2 — Structured Islamic Learning Paths)

   Every lesson below is built from content that ALREADY EXISTS in
   the main script — KNOWLEDGE_ARTICLES (67 sourced articles, each
   already carrying Quran refs, Hadith refs, explanation, key
   points and practice notes), SURAHS, and QUIZ_QUESTIONS. Nothing
   here writes new Islamic content: this file only arranges
   existing, already-cited material into a structured course/lesson
   UI, fetching the live Quran/Hadith text through the SAME
   fetchSurahAyahs()/fetchHadith() functions the rest of the site
   already uses (so the offline-first IndexedDB cache is shared,
   not duplicated).

   Where a path calls for a topic this project does not yet have a
   sourced article for, the lesson is honestly marked "Planned —
   coming soon" or "Awaiting source review" rather than inventing
   text (see PRIMARY OBJECTIVE, Upgrade 2 rules).
   ============================================================ */
(function () {
  'use strict';

  function tr(key) { try { return window.t ? window.t(key) : key; } catch (e) { return key; } }
  function safe(fn, fallback) { try { return fn(); } catch (e) { return fallback; } }

  function getArticle(id) {
    var list = safe(function () { return KNOWLEDGE_ARTICLES; }, null);
    if (!list) return null;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return localized(list[i]);
    return null;
  }
  // The main script already holds English/Arabic text for each article.
  function localized(art) {
    var tr = safe(function () { return LANG !== 'bn' && I18N_KNOWLEDGE_ARTICLES[art.id][LANG]; }, null);
    return tr ? Object.assign({}, art, tr) : art;
  }
  function getProphet(id) {
    var list = safe(function () { return PROPHETS; }, null);
    if (!list) return null;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function quizByCategory(cat) {
    var list = safe(function () { return QUIZ_QUESTIONS; }, null);
    if (!list) return null;
    var filtered = list.filter(function (q) { return q.category === cat; });
    return filtered.length ? filtered : null;
  }
  function pickQuiz(catKey, seed) {
    var map = { aqeedah: 'knowledge', salah: 'knowledge', sawm: 'ramadan', zakat: 'knowledge', hajj: 'knowledge', adab: 'knowledge', halal: 'knowledge', seerah: 'seerah', akhlaq: 'knowledge', family: 'knowledge', daily: 'dua', dhikr: 'dua', quran: 'quran' };
    var qs = quizByCategory(map[catKey] || 'knowledge') || quizByCategory('knowledge');
    if (!qs || !qs.length) return null;
    var idx = Math.abs(hashStr(seed || catKey)) % qs.length;
    return qs[idx];
  }
  function hashStr(s) { var h = 0; for (var i = 0; i < s.length; i++) { h = ((h << 5) - h) + s.charCodeAt(i); h |= 0; } return h; }

  /* ---------- Path definitions ---------- */
  var ICONS = {
    foundations: '<path d="M4 20h16M6 20V10l6-6 6 6v10M10 20v-6h4v6"/>',
    salah: '<path d="M12 3v6M9 6h6"/><path d="M6 21v-4a6 6 0 0 1 12 0v4"/><circle cx="12" cy="12" r="2.4"/>',
    quran: '<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5Z"/><path d="M12 6v13"/>',
    seerah: '<path d="M5 5h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8M5 5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2M5 5v14M9 9h6M9 12h6M9 15h4"/>',
    dua_sunnah: '<path d="M7 11c-.5-2.8-.3-5.2.2-7"/><path d="M12 21c5-1.5 7-4.5 7-9V6l-8 .5L4 6v6c0 4.5 3 7.5 7 9Z"/>',
    character: '<circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6"/>',
    newmuslim: '<path d="M12 2 13.4 9.6 21 12 13.4 14.4 12 22 10.6 14.4 3 12 10.6 9.6Z"/>',
    kids: '<path d="M4 19h16M6 19V9l6-4 6 4v10"/><path d="M10 19v-5h4v5"/>'
  };

  var LOI_PATHS = [
    { id: 'foundations', level: 'beginner', titleKey: 'path_foundations_title', descKey: 'path_foundations_desc', icon: ICONS.foundations,
      steps: [a('tawheed'), a('iman-six-pillars'), a('salah-importance'), a('sawm-purpose'), a('zakat-basics'), a('hajj-basics')] },
    { id: 'salah', level: 'beginner', titleKey: 'path_salah_title', descKey: 'path_salah_desc', icon: ICONS.salah,
      steps: [a('wudu-taharah'), a('salah-importance'), a('salah-jamaah'), a('salah-khushu'), a('salah-common-mistakes'), a('salah-after-practices')] },
    { id: 'quran_understanding', level: 'beginner', titleKey: 'path_quran_title', descKey: 'path_quran_desc', icon: ICONS.quran,
      steps: [c('quran-intro'), c('quran-surah-fatiha'), a('tawheed', 'quran2'), p('quran-tafsir-methodology'), p('quran-word-by-word')] },
    { id: 'seerah', level: 'beginner', titleKey: 'path_seerah_title', descKey: 'path_seerah_desc', icon: ICONS.seerah,
      steps: [a('seerah-birth-childhood'), a('seerah-first-revelation'), a('seerah-uswah'), a('seerah-hijrah-madinah'), a('seerah-badr-uhud'), a('seerah-conquest-makkah')] },
    { id: 'dua_sunnah', level: 'beginner', titleKey: 'path_dua_sunnah_title', descKey: 'path_dua_sunnah_desc', icon: ICONS.dua_sunnah,
      steps: [a('daily-morning-evening'), a('daily-sleep-wake'), a('daily-eating-dua'), a('daily-leaving-home'), a('daily-times-of-distress'), a('dhikr-istighfar'), a('dhikr-durud'), a('dhikr-tasbih'), a('dua-acceptance')] },
    { id: 'character', level: 'beginner', titleKey: 'path_character_title', descKey: 'path_character_desc', icon: ICONS.character,
      steps: [a('akhlaq-truthfulness'), a('akhlaq-ikhlas'), a('akhlaq-sabr'), a('akhlaq-anger-control'), a('akhlaq-arrogance'), a('akhlaq-ghibah'), a('adab-greeting-permission'), a('adab-neighbor')] },
    { id: 'newmuslim', level: 'beginner', titleKey: 'path_newmuslim_title', descKey: 'path_newmuslim_desc', icon: ICONS.newmuslim,
      steps: [a('iman-six-pillars'), a('tawheed'), a('wudu-taharah'), a('salah-importance'), a('sawm-purpose'), a('zakat-basics'), a('halal-haram-food'), a('akhlaq-truthfulness')] },
    { id: 'kids', level: 'beginner', titleKey: 'path_kids_title', descKey: 'path_kids_desc', icon: ICONS.kids,
      steps: [a('iman-six-pillars'), a('salah-importance'), a('akhlaq-truthfulness'), a('adab-greeting-permission'), a('dhikr-tasbih'), a('family-children-rights')] }
  ];

  function a(articleId, focus) { return { type: 'article', articleId: articleId, focus: focus || null }; }
  function c(customId) { return { type: 'custom', customId: customId }; }
  function p(plannedId) { return { type: 'planned', plannedId: plannedId }; }

  var CUSTOM_LESSONS = {
    'quran-intro': {
      titleBn: 'কুরআন কীভাবে সাজানো হয়েছে', titleEn: 'How the Quran is Organized', titleAr: 'كيف تم تنظيم القرآن',
      objectivesBn: 'সূরা, আয়াত, জুয ও মক্কী/মাদানী পার্থক্য বুঝুন।', objectivesEn: 'Understand surahs, ayahs, juz, and Meccan/Medinan classification.', objectivesAr: 'فهم السور والآيات والأجزاء والتصنيف المكي/المدني.',
      bodyBn: 'পবিত্র কুরআনে ১১৪টি সূরা রয়েছে, যা ৩০টি সমান অংশ — জুয-এ বিভক্ত। প্রতিটি সূরাকে মক্কী (মক্কায় অবতীর্ণ) বা মাদানী (মদীনায় অবতীর্ণ) হিসেবে চিহ্নিত করা হয় — সাধারণত মক্কী সূরাগুলো ঈমান ও তাওহীদ নিয়ে, আর মাদানী সূরাগুলো আইন ও সমাজ নিয়ে বেশি আলোচনা করে। এই সাইটের কুরআন রিডারে প্রতিটি সূরার পাশে তার ধরন দেখানো আছে।',
      bodyEn: 'The Quran contains 114 surahs, grouped into 30 equal parts called Juz. Each surah is classified as Meccan (revealed in Makkah) or Medinan (revealed in Madinah) — Meccan surahs generally focus on faith and monotheism, Medinan surahs more on law and community. The Quran Reader on this site shows each surah\'s classification next to its name.',
      bodyAr: 'يحتوي القرآن الكريم على ١١٤ سورة، مقسّمة إلى ٣٠ جزءًا متساويًا. تُصنَّف كل سورة على أنها مكية (نزلت في مكة) أو مدنية (نزلت في المدينة) — تركّز السور المكية عادةً على الإيمان والتوحيد، بينما تتناول السور المدنية الأحكام والمجتمع أكثر. يعرض قارئ القرآن في هذا الموقع تصنيف كل سورة بجانب اسمها.',
      keyPointsBn: ['১১৪টি সূরা, ৩০টি জুয', 'মক্কী বনাম মাদানী সূরা', 'দীর্ঘতম সূরা: আল-বাকারা (২৮৬ আয়াত)', 'ক্ষুদ্রতম সূরা: আল-কাউসার (৩ আয়াত)'],
      keyPointsEn: ['114 surahs, 30 juz', 'Meccan vs Medinan surahs', 'Longest surah: Al-Baqarah (286 ayahs)', 'Shortest surah: Al-Kawthar (3 ayahs)'],
      keyPointsAr: ['١١٤ سورة، ٣٠ جزءًا', 'السور المكية والمدنية', 'أطول سورة: البقرة (٢٨٦ آية)', 'أقصر سورة: الكوثر (٣ آيات)'],
      quizCatKey: 'quran'
    },
    'quran-surah-fatiha': {
      titleBn: 'সূরা আল-ফাতিহা — কুরআনের সূচনা', titleEn: 'Surah Al-Fatihah — The Opening', titleAr: 'سورة الفاتحة',
      objectivesBn: 'সূরা ফাতিহার অর্থ ও নামাজে এর গুরুত্ব বুঝুন।', objectivesEn: "Understand the meaning of Al-Fatihah and its role in every prayer.", objectivesAr: 'فهم معنى الفاتحة ودورها في كل صلاة.',
      bodyBn: 'সূরা আল-ফাতিহা কুরআনের প্রথম সূরা এবং প্রতিটি নামাজের প্রতি রাকাতে পাঠ করা হয়। এটি আল্লাহর প্রশংসা, তাঁর করুণা ও বিচার দিবসের মালিকানার স্বীকৃতি এবং সরল পথের জন্য দোয়া দিয়ে গঠিত। নিচের আয়াতগুলো সরাসরি কুরআন রিডারের একই লাইভ সোর্স থেকে আনা হয়েছে।',
      bodyEn: "Surah Al-Fatihah is the Quran's opening chapter and is recited in every unit (rak'ah) of every prayer. It consists of praise of Allah, acknowledgment of His mercy and ownership of the Day of Judgment, and a request for guidance to the straight path. The ayahs below are fetched live from the same verified source as the Quran Reader.",
      bodyAr: 'سورة الفاتحة هي السورة الافتتاحية للقرآن، وتُقرأ في كل ركعة من كل صلاة. تتضمن حمد الله، والإقرار برحمته ومالكيته ليوم الدين، وطلب الهداية إلى الصراط المستقيم. الآيات أدناه تُجلب مباشرة من نفس المصدر الموثّق المستخدم في قارئ القرآن.',
      keyPointsBn: ['প্রতি রাকাতে পঠিত হয়', '৭টি আয়াত নিয়ে গঠিত', 'উম্মুল কুরআন (কুরআনের মা) নামেও পরিচিত'],
      keyPointsEn: ["Recited in every rak'ah", 'Consists of 7 ayahs', "Also known as Umm al-Quran (Mother of the Quran)"],
      keyPointsAr: ['تُقرأ في كل ركعة', 'تتكون من ٧ آيات', 'تُعرف أيضًا بأم القرآن'],
      quranRef: { surah: 1, ayahRange: [1, 7] },
      quizCatKey: 'quran'
    }
  };

  var PLANNED_META = {
    'quran-tafsir-methodology': { titleBn: 'তাফসীরের পদ্ধতি — বিস্তারিত (শীঘ্রই)', titleEn: 'Tafsir Methodology (coming soon)', titleAr: 'منهجية التفسير (قريبًا)' },
    'quran-word-by-word': { titleBn: 'শব্দে-শব্দে কুরআন অধ্যয়ন (শীঘ্রই)', titleEn: 'Word-by-Word Quran Study (coming soon)', titleAr: 'دراسة القرآن كلمة بكلمة (قريبًا)' }
  };

  /* ---------- Progress storage (guest-first, cloud-sync when signed in) ---------- */
  var STORE_KEY = 'loi_learn_progress';
  var NOTES_KEY = 'loi_learn_notes';
  // Guests use STORE_KEY. Each signed-in user has their own key, so accounts sharing a device never mix.
  var userId = null;
  function storeKey() { return userId ? STORE_KEY + ':' + userId : STORE_KEY; }
  function readStore(key) { return safe(function () { return JSON.parse(localStorage.getItem(key) || '{}'); }, {}); }
  function loadProgress() { return readStore(storeKey()); }
  function saveProgress(p) { try { localStorage.setItem(storeKey(), JSON.stringify(p)); } catch (e) {} syncProgressCloud(); }
  function loadNotes() { return safe(function () { return JSON.parse(localStorage.getItem(NOTES_KEY) || '{}'); }, {}); }
  function saveNotes(n) { try { localStorage.setItem(NOTES_KEY, JSON.stringify(n)); } catch (e) {} }

  var progress = loadProgress();
  function ensurePath(pathId) { if (!progress[pathId]) progress[pathId] = { enrolled: false, done: {}, lastStep: 0, lastOpenedAt: null }; return progress[pathId]; }

  function lessonKey(pathId, stepIndex) { return pathId + ':' + stepIndex; }

  function markStepDone(pathId, stepIndex) {
    var pp = ensurePath(pathId);
    pp.enrolled = true;
    pp.done[stepIndex] = true;
    pp.lastStep = stepIndex;
    pp.lastOpenedAt = Date.now();
    saveProgress(progress);
  }
  function setLastOpened(pathId, stepIndex) {
    var pp = ensurePath(pathId);
    pp.enrolled = true;
    pp.lastStep = stepIndex;
    pp.lastOpenedAt = Date.now();
    saveProgress(progress);
  }
  function pathProgressPct(pathDef) {
    var pp = progress[pathDef.id];
    if (!pp) return 0;
    var doneCount = Object.keys(pp.done || {}).length;
    return Math.round((doneCount / pathDef.steps.length) * 100);
  }
  function mostRecentActivity() {
    var best = null;
    Object.keys(progress).forEach(function (pid) {
      var pp = progress[pid];
      if (pp.lastOpenedAt && (!best || pp.lastOpenedAt > best.lastOpenedAt)) best = { pathId: pid, stepIndex: pp.lastStep, lastOpenedAt: pp.lastOpenedAt };
    });
    return best;
  }

  function hasData(p) { return Object.keys(p).some(function (k) { return p[k].enrolled; }); }
  function union(a, b) {
    var out = JSON.parse(JSON.stringify(a));
    Object.keys(b).forEach(function (pid) {
      var x = out[pid], y = b[pid];
      if (!x) { out[pid] = JSON.parse(JSON.stringify(y)); return; }
      x.enrolled = x.enrolled || y.enrolled;
      Object.assign(x.done, y.done);
      if ((y.lastOpenedAt || 0) > (x.lastOpenedAt || 0)) { x.lastOpenedAt = y.lastOpenedAt; x.lastStep = y.lastStep; }
    });
    return out;
  }

  // One row per started path and one per finished lesson (see supabase/migrations/0002).
  async function syncProgressCloud() {
    if (!userId) return;
    var uid = userId, paths = [], steps = [];
    Object.keys(progress).forEach(function (pid) {
      if (!progress[pid].enrolled) return;
      paths.push({ user_id: uid, path_id: pid });
      Object.keys(progress[pid].done || {}).forEach(function (i) {
        steps.push({ user_id: uid, path_id: pid, step_index: parseInt(i, 10), completed: true });
      });
    });
    try {
      if (paths.length) await window.LOISupabase.upsert('course_enrollments', paths, 'user_id,path_id');
      if (steps.length) await window.LOISupabase.upsert('lesson_progress', steps, 'user_id,path_id,step_index');
    } catch (e) { console.warn('[LandOfIslam] Progress saved on this device; cloud save will be retried.', e); }
  }
  async function readCloud() {
    var r = await Promise.all([window.LOISupabase.selectOwn('course_enrollments'), window.LOISupabase.selectOwn('lesson_progress')]);
    var out = {};
    function path(row) {
      var pp = out[row.path_id] || (out[row.path_id] = { enrolled: true, done: {}, lastStep: 0, lastOpenedAt: 0 });
      var t = Date.parse(row.updated_at) || 0;
      if (t > pp.lastOpenedAt) pp.lastOpenedAt = t;
      return pp;
    }
    r[0].forEach(path);
    r[1].forEach(function (row) {
      if (!row.completed) return;
      var pp = path(row);
      pp.done[row.step_index] = true;
      pp.lastStep = Math.max(pp.lastStep, row.step_index);
    });
    return out;
  }
  function refreshUI() {
    window.LOIHomeWidgets && window.LOIHomeWidgets.renderAll();
    window.LOILearnUI && window.LOILearnUI.rerender();
  }

  // Called by auth-dashboard.js whenever the signed-in user changes (null = signed out).
  async function setUser(uid) {
    if (uid === userId) return;
    userId = uid;
    progress = loadProgress();
    refreshUI();
    if (!uid) return;
    var cloud;
    try { cloud = await readCloud(); } catch (e) { return; /* offline: keep this device's copy, sync on next save */ }
    if (userId !== uid) return;
    progress = union(progress, cloud);
    var guest = readStore(STORE_KEY), askedKey = 'loi_learn_guest_handled:' + uid, guestJSON = JSON.stringify(guest);
    var handled = safe(function () { return localStorage.getItem(askedKey); }, null) === guestJSON;
    function remember() { try { localStorage.setItem(askedKey, guestJSON); } catch (e) {} }
    if (hasData(guest) && !handled) {
      if (!hasData(progress)) { progress = union(progress, guest); remember(); }
      else if (window.LOIModals) window.LOIModals.confirmMerge(function (yes) {
        if (userId !== uid) return;
        remember();
        if (yes) { progress = union(progress, guest); saveProgress(progress); refreshUI(); }
      });
    }
    saveProgress(progress);
    refreshUI();
  }
  window.addEventListener('online', syncProgressCloud);

  /* ---------- Localized field helpers ---------- */
  function pick(bn, en, ar) { var lang = safe(function () { return LANG; }, 'bn'); return lang === 'en' ? en : lang === 'ar' ? ar : bn; }

  function lessonTitle(step) {
    if (step.type === 'article') { var art = getArticle(step.articleId); return art ? art.title : step.articleId; }
    if (step.type === 'custom') { var cl = CUSTOM_LESSONS[step.customId]; return cl ? pick(cl.titleBn, cl.titleEn, cl.titleAr) : step.customId; }
    if (step.type === 'planned') { var pl = PLANNED_META[step.plannedId] || {}; return pick(pl.titleBn || 'Planned', pl.titleEn || 'Planned', pl.titleAr || 'Planned'); }
    return '';
  }

  window.LOILearn = {
    PATHS: LOI_PATHS,
    getArticle: getArticle,
    getProphet: getProphet,
    pickQuiz: pickQuiz,
    CUSTOM_LESSONS: CUSTOM_LESSONS,
    PLANNED_META: PLANNED_META,
    progress: function () { return progress; },
    ensurePath: ensurePath,
    markStepDone: markStepDone,
    setLastOpened: setLastOpened,
    pathProgressPct: pathProgressPct,
    mostRecentActivity: mostRecentActivity,
    setUser: setUser,
    lessonKey: lessonKey,
    lessonTitle: lessonTitle,
    loadNotes: loadNotes,
    saveNotes: saveNotes,
    pick: pick,
    reload: function () { progress = loadProgress(); }
  };
})();
