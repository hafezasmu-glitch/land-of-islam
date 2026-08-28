/* ============================================================
   LAND OF ISLAM — OFFLINE / PWA SYSTEM
   offline-manager.js
   Added without modifying existing visual/content architecture.

   Responsibilities:
     - Register the service worker (app-shell offline support)
     - Track/announce online <-> offline transitions (subtle badge)
     - Drive the "Offline Library" modal: resumable, concurrency-
       limited, retry-with-backoff downloads of Quran / Hadith / Dua
       data into IndexedDB (via offline-db.js), using the SAME
       fetchSurahAyahs / fetchHadith / fetchDuas functions the rest
       of the site already calls — this file adds no second copy of
       the network/parsing logic, so there is exactly one place that
       talks to the Al Quran Cloud / hadith-api / api.islamic.app
       sources, and it is the same one that existed before this
       upgrade (now made offline-first in index.html).
     - Storage usage / persistence, "check for updates", "remove
       offline downloads" (never touches bookmarks/theme/lang/
       tasbih/quiz progress — those stay in localStorage untouched).

   Everything in this file is defensive: a missing DOM element, a
   missing global function, an unsupported API, a network failure —
   none of it should ever throw an uncaught error that could affect
   the rest of the page.
   ============================================================ */
(function () {
  'use strict';

  /* ---------------------------------------------------------------
     0. i18n strings for the new offline UI only. t() (defined in the
     main script) already checks window.I18N_OFFLINE as a fallback
     source, so every data-i18n="..." attribute added to the markup
     and every t('...') call below resolves normally.
  --------------------------------------------------------------- */
  window.I18N_OFFLINE = {
    offline_library_title: { bn: "অফলাইন লাইব্রেরি", en: "Offline Library", ar: "المكتبة غير المتصلة" },
    offline_library_desc: {
      bn: "কুরআন, হাদীস ও দোয়া ডাউনলোড করে রাখুন — ইন্টারনেট ছাড়াই পড়ুন।",
      en: "Download the Quran, Hadith and Dua library so you can read without internet.",
      ar: "نزّل القرآن والحديث والدعاء لتقرأها بدون إنترنت."
    },
    offline_by_section: { bn: "সেকশন অনুযায়ী ডাউনলোড", en: "Download by Section", ar: "تنزيل حسب القسم" },
    download_all: { bn: "অফলাইনে ব্যবহারের জন্য সব ডাউনলোড করুন", en: "Download All for Offline", ar: "تنزيل الكل للاستخدام دون اتصال" },
    preparing_library: { bn: "অফলাইন লাইব্রেরি প্রস্তুত হচ্ছে…", en: "Preparing Offline Library…", ar: "جارٍ تحضير المكتبة غير المتصلة…" },
    overall_label: { bn: "সর্বমোট", en: "Overall", ar: "الإجمالي" },
    downloading_label: { bn: "ডাউনলোড হচ্ছে", en: "Downloading", ar: "جارٍ التنزيل" },
    completed_label: { bn: "সম্পন্ন", en: "Completed", ar: "مكتمل" },
    status_not_downloaded: { bn: "ডাউনলোড হয়নি", en: "Not downloaded", ar: "غير منزّل" },
    status_partial: { bn: "আংশিক ডাউনলোড", en: "Partially downloaded", ar: "تنزيل جزئي" },
    status_complete: { bn: "অফলাইনে সংরক্ষিত", en: "Available Offline", ar: "متاح دون اتصال" },
    status_failed: { bn: "ডাউনলোড ব্যর্থ", en: "Download failed", ar: "فشل التنزيل" },
    status_update: { bn: "নতুন কনটেন্ট আছে", en: "Update available", ar: "يتوفر تحديث" },
    status_embedded: { bn: "অ্যাপের সাথেই অফলাইনে আছে", en: "Available Offline", ar: "متاح دون اتصال" },
    download_btn: { bn: "ডাউনলোড", en: "Download", ar: "تنزيل" },
    resume_btn: { bn: "চালিয়ে যান", en: "Resume", ar: "استئناف" },
    update_btn: { bn: "আপডেট করুন", en: "Update", ar: "تحديث" },
    retry_btn: { bn: "আবার চেষ্টা করুন", en: "Retry", ar: "إعادة المحاولة" },
    check_updates: { bn: "আপডেট আছে কিনা দেখুন", en: "Check for Updates", ar: "التحقق من التحديثات" },
    checking_updates: { bn: "আপডেট পরীক্ষা হচ্ছে…", en: "Checking for updates…", ar: "جارٍ التحقق من التحديثات…" },
    up_to_date: { bn: "অফলাইন লাইব্রেরি হালনাগাদ আছে।", en: "Offline Library is up to date.", ar: "المكتبة غير المتصلة محدّثة." },
    update_available_msg: { bn: "নতুন অফলাইন কনটেন্ট পাওয়া যাচ্ছে।", en: "New offline content is available.", ar: "يتوفر محتوى جديد غير متصل." },
    remove_downloads: { bn: "অফলাইন ডাউনলোড মুছে ফেলুন", en: "Remove Offline Downloads", ar: "إزالة التنزيلات غير المتصلة" },
    remove_confirm: {
      bn: "ডাউনলোড করা কুরআন/হাদীস/দোয়া লাইব্রেরি মুছে ফেলা হবে। আপনার বুকমার্ক, তাসবিহ, কুইজ ও সেটিংস অপরিবর্তিত থাকবে। এগিয়ে যাবেন?",
      en: "This removes the downloaded Quran/Hadith/Dua library. Your bookmarks, Tasbih, quiz progress and settings are not affected. Continue?",
      ar: "سيؤدي هذا إلى إزالة مكتبة القرآن/الحديث/الدعاء المنزّلة. لن تتأثر إشاراتك المرجعية والتسبيح وتقدّم الاختبار والإعدادات. هل تريد المتابعة؟"
    },
    removed_msg: { bn: "অফলাইন ডাউনলোড মুছে ফেলা হয়েছে।", en: "Offline downloads removed.", ar: "تمت إزالة التنزيلات غير المتصلة." },
    offline_mode_label: { bn: "অফলাইন", en: "Offline", ar: "غير متصل" },
    back_online_label: { bn: "পুনরায় সংযুক্ত", en: "Back Online", ar: "متصل مجددًا" },
    storage_used_label: { bn: "সংরক্ষণাগার ব্যবহৃত", en: "Storage used", ar: "المساحة المستخدمة" },
    last_updated_label: { bn: "সর্বশেষ হালনাগাদ", en: "Last updated", ar: "آخر تحديث" },
    never_label: { bn: "কখনও না", en: "Never", ar: "أبدًا" },
    success_ready_msg: { bn: "Land of Islam এখন অফলাইনে ব্যবহারের জন্য প্রস্তুত।", en: "Land of Islam is ready for offline reading.", ar: "أرض الإسلام جاهز الآن للقراءة دون اتصال." },
    some_failed_msg: { bn: "কিছু আইটেম ডাউনলোড হয়নি — ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।", en: "Some items could not be downloaded — check your connection and retry.", ar: "تعذّر تنزيل بعض العناصر — تحقق من اتصالك وأعد المحاولة." },
    section_note_quran: { bn: "১১৪টি সূরা — আরবি, বাংলা ও ইংরেজি অনুবাদসহ", en: "All 114 Surahs — Arabic, Bengali & English translation", ar: "١١٤ سورة — عربي وبنغالي وإنجليزي" },
    section_note_hadith: { bn: "নির্বাচিত হাদীস (আরবি/ইংরেজি, উপলভ্য হলে বাংলা)। পূর্ণ সংকলনভিত্তিক ডাউনলোডের জন্য হাদীস সেকশন দেখুন।", en: "Featured hadiths (Arabic/English, Bengali where available). See the Hadith section for full per-collection downloads.", ar: "أحاديث مختارة. راجع قسم الحديث لتنزيل مجموعات كاملة." },
    hadith_lib_manage_link: { bn: "হাদীস সংকলন পরিচালনা করুন →", en: "Manage Hadith Collections →", ar: "إدارة مجموعات الحديث ←" },
    section_note_dua: { bn: "সকল দোয়া বিভাগ — আরবি ও অনুবাদসহ", en: "All dua categories — Arabic & translation", ar: "جميع فئات الدعاء" },
    section_note_knowledge: { bn: "নিবন্ধের লেখা অফলাইনে আছে; কুরআন/হাদীস প্রমাণ কার্ড উপরের দুটি ডাউনলোড থেকে লোড হয়", en: "Article text is offline; Quran/Hadith evidence cards load from the downloads above", ar: "نص المقالة متاح دون اتصال" },
    not_available_offline: { bn: "এই কনটেন্টটি এখনও অফলাইনে উপলভ্য নয়।", en: "This content is not available offline yet.", ar: "هذا المحتوى غير متاح دون اتصال بعد." },
    downloaded_at_label: { bn: "ডাউনলোড হয়েছে", en: "Downloaded", ar: "تم التنزيل" }
  };

  // The main script already ran applyStaticI18n() once (synchronously,
  // before this file loaded) to localize every existing [data-i18n]
  // element — at that point window.I18N_OFFLINE didn't exist yet, so the
  // new offline-UI elements (added with the same data-i18n pattern) were
  // left showing their raw key. Re-running the SAME existing function now
  // (it's idempotent — it's also what language-switching already calls)
  // localizes those new elements too, without touching anything else.
  try { window.applyStaticI18n && window.applyStaticI18n(); } catch (e) {}

  /* ---------------------------------------------------------------
     1. Service worker registration (app-shell offline support)
  --------------------------------------------------------------- */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      // Registration path/scope derived from this script's own location,
      // so it works whether the site is deployed at a root domain or a
      // sub-path on Netlify, without hardcoding an absolute path.
      try {
        const scopePath = location.pathname.replace(/[^/]*$/, '');
        navigator.serviceWorker.register(scopePath + 'service-worker.js', { scope: scopePath })
          .then(function (reg) {
            // Silent, safe update check — does not disrupt the current page.
            reg.update().catch(function () {});
          })
          .catch(function () { /* SW unsupported/blocked (e.g. some private modes) — site works online-only */ });
      } catch (e) { /* never let this break page load */ }
    });
  }

  /* ---------------------------------------------------------------
     2. Online / offline status badge
  --------------------------------------------------------------- */
  const badge = document.getElementById('loiOfflineBadge');
  const badgeText = document.getElementById('loiOfflineBadgeText');
  let backOnlineTimer = null;

  function setBadge(state) {
    if (!badge || !badgeText) return;
    badge.classList.remove('is-offline', 'is-online');
    if (state === 'offline') {
      badge.classList.add('show', 'is-offline');
      badgeText.textContent = (window.t ? window.t('offline_mode_label') : 'Offline');
    } else if (state === 'online') {
      badge.classList.add('show', 'is-online');
      badgeText.textContent = (window.t ? window.t('back_online_label') : 'Back Online');
      clearTimeout(backOnlineTimer);
      backOnlineTimer = setTimeout(function () { badge.classList.remove('show'); }, 3500);
    } else {
      badge.classList.remove('show');
    }
  }

  // navigator.onLine is a hint, not proof — a real request failure/success
  // is what actually flips download/retry logic, but it's fine for this
  // lightweight visual indicator.
  if (typeof navigator !== 'undefined' && navigator.onLine === false) setBadge('offline');
  window.addEventListener('offline', function () { setBadge('offline'); });
  window.addEventListener('online', function () {
    setBadge('online');
    // A real connection came back — safe, silent update check (no popups).
    checkForUpdates(true).catch(function () {});
  });

  /* ---------------------------------------------------------------
     3. Small async helpers: retry-with-backoff + a concurrency pool
  --------------------------------------------------------------- */
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  async function withRetry(fn, attempts, baseDelayMs) {
    attempts = attempts || 3;
    baseDelayMs = baseDelayMs || 700;
    let lastErr;
    for (let i = 0; i < attempts; i++) {
      try { return await fn(); }
      catch (e) {
        lastErr = e;
        if (i < attempts - 1) await sleep(baseDelayMs * Math.pow(2, i));
      }
    }
    throw lastErr;
  }

  // Runs `worker(item)` over `items` with at most `limit` in flight at
  // once (politeness toward the free public APIs this site depends on),
  // calling onEach(item, result|null, error|null) after each settles.
  async function runPool(items, limit, worker, onEach) {
    let idx = 0;
    let active = 0;
    return new Promise((resolve) => {
      if (!items.length) { resolve(); return; }
      function next() {
        if (idx >= items.length && active === 0) { resolve(); return; }
        while (active < limit && idx < items.length) {
          const item = items[idx++];
          active++;
          Promise.resolve()
            .then(() => worker(item))
            .then((res) => { active--; onEach(item, res, null); next(); })
            .catch((err) => { active--; onEach(item, null, err); next(); });
        }
      }
      next();
    });
  }

  /* ---------------------------------------------------------------
     4. Build the canonical set of Hadith references to offer for
     offline download: the main Hadith section's HADITH_REFS PLUS
     every hadith cited as evidence inside Knowledge Library articles
     (KNOWLEDGE_ARTICLES[].hadith), deduplicated. Read live off the
     site's own existing data arrays so this never drifts out of sync
     as the (growing) library changes — nothing here is hardcoded.
  --------------------------------------------------------------- */
  function getAllHadithRefs() {
    const seen = {};
    const out = [];
    function add(ref) {
      if (!ref || !ref.collection || !ref.number) return;
      const key = ref.collection + '-' + ref.number;
      if (seen[key]) return;
      seen[key] = true;
      out.push({ collection: ref.collection, number: ref.number, cat: ref.cat || null, label: ref.label || null });
    }
    /* NOTE: SURAHS / HADITH_REFS / DUA_CATS / KNOWLEDGE_ARTICLES are declared
       with `const` at the top level of the main inline <script> in
       index.html. Top-level let/const/class bindings in a classic script
       are NOT added to `window` — they only exist as bare identifiers in
       the shared global lexical scope that later classic <script> tags on
       the same page (this file included) can still see directly. So these
       must be referenced by bare name here, not via `window.*`. */
    try { (typeof HADITH_REFS !== 'undefined' ? HADITH_REFS : []).forEach(add); } catch (e) {}
    try {
      (typeof KNOWLEDGE_ARTICLES !== 'undefined' ? KNOWLEDGE_ARTICLES : []).forEach(function (a) {
        (a.hadith || []).forEach(add);
      });
    } catch (e) {}
    return out;
  }

  function getSurahList() {
    try { return typeof SURAHS !== 'undefined' ? SURAHS : []; } catch (e) { return []; }
  }
  function getDuaCatList() {
    try { return typeof DUA_CATS !== 'undefined' ? DUA_CATS : []; } catch (e) { return []; }
  }

  /* ---------------------------------------------------------------
     5. Resumable download manifest helpers
  --------------------------------------------------------------- */
  function DB() { return window.LOIOfflineDB; }

  async function loadManifest() {
    if (!DB()) return null;
    const m = await DB().getManifest();
    // Keep totals in sync with the site's live data (handles library growth).
    m.quran = m.quran || { completed: [], status: 'not-downloaded' };
    m.hadith = m.hadith || { completed: [], status: 'not-downloaded' };
    m.duas = m.duas || { completed: [], status: 'not-downloaded' };
    m.quran.total = getSurahList().length;
    m.hadith.total = getAllHadithRefs().length;
    m.duas.total = getDuaCatList().length;
    return m;
  }

  function sectionStatus(sec) {
    if (!sec || !sec.total) return 'not-downloaded';
    const done = (sec.completed || []).length;
    if (done <= 0) return 'not-downloaded';
    if (done >= sec.total) return 'complete';
    return 'partial';
  }

  async function saveManifest(m) {
    if (!DB()) return;
    m.quran.status = sectionStatus(m.quran);
    m.hadith.status = sectionStatus(m.hadith);
    m.duas.status = sectionStatus(m.duas);
    await DB().putManifest(m);
  }

  /* ---------------------------------------------------------------
     6. The actual downloaders. Each reuses the page's own
     fetchSurahAyahs / fetchHadith / fetchDuas (already offline-first
     + IndexedDB-writing — see index.html) so there is exactly ONE
     place in the whole app that talks to each external API. This
     file only adds: skip-if-already-downloaded (resume), retry with
     backoff, controlled concurrency, and progress/manifest bookkeeping.
  --------------------------------------------------------------- */
  const CONCURRENCY = 3;

  // Persists the manifest's current in-memory state to IndexedDB without
  // blocking the download pipeline. Safe to fire-and-forget: `completed`
  // arrays only ever grow during a run, so every write is an idempotent
  // superset of the last — a slightly-stale overwrite from an in-flight
  // checkpoint can never lose an already-recorded item. This is what makes
  // interrupted downloads (TEST 3) actually resumable: if the browser
  // closes/loses connection mid-batch, the LAST successfully checkpointed
  // item list survives in IndexedDB, not just whatever was in memory.
  function checkpoint(manifest) {
    if (!DB()) return;
    manifest.quran.status = sectionStatus(manifest.quran);
    manifest.hadith.status = sectionStatus(manifest.hadith);
    manifest.duas.status = sectionStatus(manifest.duas);
    DB().putManifest(manifest).catch(function () {});
  }

  async function downloadQuran(manifest, onProgress) {
    const surahs = getSurahList();
    const done = new Set(manifest.quran.completed);
    const pending = surahs.filter(function (s) { return !done.has(s.n); });
    let failed = 0;
    await runPool(pending, CONCURRENCY, function (s) {
      return withRetry(function () { return window.fetchSurahAyahs(s.n); }, 3, 700).then(function (ayahs) {
        if (!ayahs || !ayahs.length || ayahs.length !== s.ayahs) {
          throw new Error('Surah ' + s.n + ' validation failed (expected ' + s.ayahs + ' ayahs)');
        }
        return ayahs;
      });
    }, function (s, res, err) {
      if (res) { done.add(s.n); manifest.quran.completed = Array.from(done); checkpoint(manifest); }
      else { failed++; }
      onProgress && onProgress('quran', done.size, surahs.length, failed);
    });
    return failed;
  }

  async function downloadHadith(manifest, onProgress) {
    const refs = getAllHadithRefs();
    const done = new Set(manifest.hadith.completed);
    const pending = refs.filter(function (r) { return !done.has(r.collection + '-' + r.number); });
    let failed = 0;
    await runPool(pending, CONCURRENCY, function (r) {
      return withRetry(function () { return window.fetchHadith(r); }, 3, 700);
    }, function (r, res, err) {
      const key = r.collection + '-' + r.number;
      if (res && res.ar && res.en) { done.add(key); manifest.hadith.completed = Array.from(done); checkpoint(manifest); }
      else { failed++; }
      onProgress && onProgress('hadith', done.size, refs.length, failed);
    });
    return failed;
  }

  async function downloadDuas(manifest, onProgress) {
    const cats = getDuaCatList();
    const done = new Set(manifest.duas.completed);
    const pending = cats.filter(function (c) { return !done.has(c); });
    let failed = 0;
    await runPool(pending, CONCURRENCY, function (c) {
      return withRetry(function () { return window.fetchDuas(c); }, 3, 700).then(function (items) {
        if (!items || !items.length) throw new Error('Dua category "' + c + '" returned no items');
        return items;
      });
    }, function (c, res, err) {
      if (res) { done.add(c); manifest.duas.completed = Array.from(done); checkpoint(manifest); }
      else { failed++; }
      onProgress && onProgress('duas', done.size, cats.length, failed);
    });
    return failed;
  }

  let downloadInFlight = false;

  async function downloadSection(sectionKey, onProgress) {
    if (!DB() || downloadInFlight) return;
    downloadInFlight = true;
    try {
      const manifest = await loadManifest();
      let failed = 0;
      if (sectionKey === 'quran') failed = await downloadQuran(manifest, onProgress);
      else if (sectionKey === 'hadith') failed = await downloadHadith(manifest, onProgress);
      else if (sectionKey === 'duas') failed = await downloadDuas(manifest, onProgress);
      await saveManifest(manifest);
      return { manifest: manifest, failed: failed };
    } finally {
      downloadInFlight = false;
    }
  }

  async function downloadAll(onProgress) {
    if (!DB() || downloadInFlight) return;
    downloadInFlight = true;
    try {
      const manifest = await loadManifest();
      const totalAll = manifest.quran.total + manifest.hadith.total + manifest.duas.total;
      let doneAll = manifest.quran.completed.length + manifest.hadith.completed.length + manifest.duas.completed.length;
      let failedAll = 0;
      function combinedProgress(section, doneCount, totalCount, failedCount) {
        // recompute doneAll fresh each tick from the manifest's live arrays
        doneAll = manifest.quran.completed.length + manifest.hadith.completed.length + manifest.duas.completed.length;
        onProgress && onProgress({
          section: section,
          sectionDone: doneCount, sectionTotal: totalCount, sectionFailed: failedCount,
          overallDone: doneAll, overallTotal: totalAll
        });
      }
      failedAll += await downloadQuran(manifest, combinedProgress);
      await saveManifest(manifest);
      failedAll += await downloadHadith(manifest, combinedProgress);
      await saveManifest(manifest);
      failedAll += await downloadDuas(manifest, combinedProgress);
      await saveManifest(manifest);

      if (failedAll === 0 && DB()) {
        // Meaningful completed user action -> now is an appropriate,
        // non-intrusive moment to ask the browser to persist storage.
        try { await DB().requestPersistentStorage(); } catch (e) {}
      }
      return { manifest: manifest, failed: failedAll, totalAll: totalAll, doneAll: doneAll };
    } finally {
      downloadInFlight = false;
    }
  }

  async function removeOfflineDownloads() {
    if (!DB()) return false;
    return DB().clearOfflineLibrary();
  }

  async function checkForUpdates(silent) {
    if (!DB()) return null;
    const manifest = await loadManifest();
    const result = {
      quranUpdate: manifest.quran.completed.length > 0 && manifest.quran.completed.length < manifest.quran.total,
      hadithUpdate: manifest.hadith.completed.length > 0 && manifest.hadith.completed.length < manifest.hadith.total,
      duasUpdate: manifest.duas.completed.length > 0 && manifest.duas.completed.length < manifest.duas.total
    };
    result.anyUpdate = result.quranUpdate || result.hadithUpdate || result.duasUpdate;
    if (!silent) renderModal();
    const dot = document.getElementById('offlineLibBtn');
    if (dot) dot.classList.toggle('has-update', !!result.anyUpdate);
    return result;
  }

  /* ---------------------------------------------------------------
     7. Modal UI wiring — mirrors the existing #searchModal open/close
     pattern exactly (same class toggling, backdrop click, Escape).
  --------------------------------------------------------------- */
  const modal = document.getElementById('offlineModal');
  const openBtn = document.getElementById('offlineLibBtn');
  const openBtnDrawer = document.getElementById('offlineLibDrawerBtn');
  const closeBtn = document.getElementById('closeOfflineModal');
  const downloadAllBtn = document.getElementById('loiDownloadAllBtn');
  const overallFill = document.getElementById('loiOverallFill');
  const overallLabel = document.getElementById('loiOverallLabel');
  const rowList = document.getElementById('loiRowList');
  const successNote = document.getElementById('loiSuccessNote');
  const successNoteText = document.getElementById('loiSuccessNoteText');
  const storageNote = document.getElementById('loiStorageNote');
  const checkUpdatesBtn = document.getElementById('loiCheckUpdatesBtn');
  const removeBtn = document.getElementById('loiRemoveBtn');

  function tt(key) { return window.t ? window.t(key) : key; }

  function fmtBytes(n) {
    if (!n && n !== 0) return '—';
    const units = ['B', 'KB', 'MB', 'GB'];
    let i = 0;
    while (n >= 1024 && i < units.length - 1) { n /= 1024; i++; }
    return n.toFixed(n < 10 && i > 0 ? 1 : 0) + ' ' + units[i];
  }

  function chip(statusKey, labelKey) {
    return '<span class="loi-status-chip ' + statusKey + '">' + tt(labelKey) + '</span>';
  }

  function statusChipHtml(status) {
    if (status === 'complete') return chip('st-complete', 'status_complete');
    if (status === 'partial') return chip('st-partial', 'status_partial');
    if (status === 'failed') return chip('st-failed', 'status_failed');
    return chip('st-none', 'status_not_downloaded');
  }

  const SECTION_ICONS = {
    quran: '<svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5Z"/><path d="M12 6v13"/></svg>',
    hadith: '<svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5h9a3 3 0 0 1 3 3V19a2.5 2.5 0 0 0-2.5-2.5H5Z"/><path d="M8 8.3h6M8 11.3h6M8 14.3h4"/></svg>',
    duas: '<svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11c-.5-2.8-.3-5.2.2-7"/><path d="M3.8 13.8c3.6-1.3 5.4-.5 6.1 2"/></svg>',
    embedded: '<svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13 10 18 19 7"/></svg>'
  };

  let lastManifest = null;

  async function renderModal() {
    if (!modal) return;
    if (!DB() || !DB().isSupported()) {
      if (rowList) rowList.innerHTML = '<div class="search-empty">' + tt('not_available_offline') + '</div>';
      if (downloadAllBtn) downloadAllBtn.disabled = true;
      return;
    }
    const manifest = await loadManifest();
    lastManifest = manifest;
    const updates = await checkForUpdates(true);

    const rows = [
      { key: 'quran', titleKey: 'nav_quran', noteKey: 'section_note_quran', sec: manifest.quran, hasUpdate: updates && updates.quranUpdate },
      { key: 'hadith', titleKey: 'nav_hadith', noteKey: 'section_note_hadith', sec: manifest.hadith, hasUpdate: updates && updates.hadithUpdate },
      { key: 'duas', titleKey: 'nav_dua_full', noteKey: 'section_note_dua', sec: manifest.duas, hasUpdate: updates && updates.duasUpdate }
    ];

    let html = rows.map(function (r) {
      const status = r.hasUpdate && r.sec.status === 'complete' ? 'update' : r.sec.status;
      const statusHtml = status === 'update' ? chip('st-update', 'status_update') : statusChipHtml(status);
      const btnLabel = status === 'not-downloaded' ? 'download_btn' : (status === 'partial' ? 'resume_btn' : (status === 'update' ? 'update_btn' : 'download_btn'));
      const showBtn = status !== 'complete';
      return '<div class="loi-row" data-section="' + r.key + '">' +
        '<div class="loi-row-icon">' + SECTION_ICONS[r.key] + '</div>' +
        '<div class="loi-row-main">' +
          '<div class="loi-row-title">' + tt(r.titleKey) + '</div>' +
          '<div class="loi-row-sub">' + tt(r.noteKey) + ' &middot; ' + r.sec.completed.length + '/' + r.sec.total +
            (r.key === 'hadith' ? ' &middot; <a href="#hadith" class="loi-hadith-lib-link" style="color:var(--accent);text-decoration:underline;">' + tt('hadith_lib_manage_link') + '</a>' : '') +
          '</div>' +
        '</div>' +
        '<div class="loi-row-actions">' + statusHtml +
          (showBtn ? '<button type="button" class="loi-mini-btn loi-section-dl" data-section="' + r.key + '">' + tt(btnLabel) + '</button>' : '') +
        '</div>' +
      '</div>';
    }).join('');

    const embedded = [
      { titleKey: 'nav_knowledge_full', noteKey: 'section_note_knowledge' },
      { titleKey: 'nav_history_full' },
      { titleKey: 'nav_prophets_full' },
      { titleKey: 'nav_names_full' },
      { titleKey: 'nav_quiz_full' },
      { titleKey: 'nav_tasbih_full' }
    ];
    html += embedded.map(function (r) {
      return '<div class="loi-row">' +
        '<div class="loi-row-icon">' + SECTION_ICONS.embedded + '</div>' +
        '<div class="loi-row-main">' +
          '<div class="loi-row-title">' + tt(r.titleKey) + '</div>' +
          (r.noteKey ? '<div class="loi-row-sub">' + tt(r.noteKey) + '</div>' : '') +
        '</div>' +
        '<div class="loi-row-actions">' + chip('st-complete', 'status_embedded') + '</div>' +
      '</div>';
    }).join('');

    if (rowList) rowList.innerHTML = html;

    const overallDone = manifest.quran.completed.length + manifest.hadith.completed.length + manifest.duas.completed.length;
    const overallTotal = manifest.quran.total + manifest.hadith.total + manifest.duas.total;
    const pct = overallTotal ? Math.round((overallDone / overallTotal) * 100) : 0;
    if (overallFill) overallFill.style.width = pct + '%';
    if (overallLabel) overallLabel.textContent = tt('overall_label') + ' — ' + pct + '% (' + overallDone + '/' + overallTotal + ')';
    if (downloadAllBtn) downloadAllBtn.disabled = downloadInFlight;

    if (successNote) successNote.style.display = (overallTotal && overallDone >= overallTotal) ? 'flex' : 'none';
    if (successNote && overallDone >= overallTotal && overallTotal) successNoteText.textContent = tt('success_ready_msg');

    // Storage usage + last updated
    if (storageNote) {
      const est = await DB().estimateStorage();
      const usedStr = est ? fmtBytes(est.usage) + (est.quota ? ' / ' + fmtBytes(est.quota) : '') : '—';
      const last = [manifest.quran, manifest.hadith, manifest.duas]
        .map(function () { return manifest.updatedAt; })
        .filter(Boolean)[0];
      const lastStr = manifest.updatedAt ? new Date(manifest.updatedAt).toLocaleString(document.documentElement.lang === 'bn' ? 'bn-BD' : undefined) : tt('never_label');
      storageNote.innerHTML = tt('storage_used_label') + ': ' + usedStr + ' &middot; ' + tt('last_updated_label') + ': ' + lastStr;
    }
  }

  function openModal() {
    if (!modal) return;
    modal.classList.add('open');
    renderModal();
  }
  function closeModal() { if (modal) modal.classList.remove('open'); }

  if (openBtn) openBtn.addEventListener('click', openModal);
  if (openBtnDrawer) openBtnDrawer.addEventListener('click', function () {
    const drawer = document.getElementById('drawer');
    if (drawer) drawer.classList.remove('open');
    openModal();
  });
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal && modal.classList.contains('open')) closeModal(); });

  function progressToUI(p) {
    const pct = p.overallTotal ? Math.round((p.overallDone / p.overallTotal) * 100) : 0;
    if (overallFill) overallFill.style.width = pct + '%';
    if (overallLabel) {
      const sectionLabelKey = p.section === 'quran' ? 'nav_quran' : (p.section === 'hadith' ? 'nav_hadith' : 'nav_dua_full');
      overallLabel.textContent = tt(sectionLabelKey) + ' — ' + p.sectionDone + '/' + p.sectionTotal +
        (p.sectionFailed ? ' (' + p.sectionFailed + ' failed)' : '') +
        ' &middot; ' + tt('overall_label') + ' ' + pct + '%';
    }
  }

  if (downloadAllBtn) downloadAllBtn.addEventListener('click', async function () {
    if (downloadInFlight) return;
    downloadAllBtn.disabled = true;
    if (window.showToast) window.showToast(tt('preparing_library'));
    try {
      const result = await downloadAll(progressToUI);
      await renderModal();
      if (window.showToast) {
        window.showToast(result.failed ? tt('some_failed_msg') : tt('success_ready_msg'));
      }
    } catch (e) {
      if (window.showToast) window.showToast(tt('some_failed_msg'));
    } finally {
      downloadAllBtn.disabled = false;
    }
  });

  if (rowList) rowList.addEventListener('click', async function (e) {
    if (e.target.closest('.loi-hadith-lib-link')) { closeModal(); return; }
    const btn = e.target.closest('.loi-section-dl');
    if (!btn) return;
    const section = btn.getAttribute('data-section');
    btn.disabled = true;
    if (window.showToast) window.showToast(tt('preparing_library'));
    try {
      await downloadSection(section, progressToUI);
      await renderModal();
    } catch (e2) {
      if (window.showToast) window.showToast(tt('some_failed_msg'));
    }
  });

  if (checkUpdatesBtn) checkUpdatesBtn.addEventListener('click', async function () {
    checkUpdatesBtn.disabled = true;
    if (window.showToast) window.showToast(tt('checking_updates'));
    try {
      const res = await checkForUpdates(true);
      await renderModal();
      if (window.showToast) window.showToast(res && res.anyUpdate ? tt('update_available_msg') : tt('up_to_date'));
    } finally {
      checkUpdatesBtn.disabled = false;
    }
  });

  if (removeBtn) removeBtn.addEventListener('click', async function () {
    if (!window.confirm(tt('remove_confirm'))) return;
    removeBtn.disabled = true;
    try {
      await removeOfflineDownloads();
      await renderModal();
      if (window.showToast) window.showToast(tt('removed_msg'));
      const dot = document.getElementById('offlineLibBtn');
      if (dot) dot.classList.remove('has-update');
    } finally {
      removeBtn.disabled = false;
    }
  });

  // Quiet background check once on load if a library already exists,
  // so the header dot can reflect "update available" without the user
  // having to open the modal first. Never shows a popup on its own.
  window.addEventListener('load', function () {
    setTimeout(function () { checkForUpdates(true).catch(function () {}); }, 2500);
  });
})();
