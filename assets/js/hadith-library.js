/* ============================================================
   LAND OF ISLAM: hadith-library.js
   Reader for the six major hadith books (Kutub al-Sittah).

   Text, numbering and grades come from hadith-api (fawazahmed0),
   one chapter at a time, and are shown exactly as the source gives
   them. Opened chapters are kept on the device for offline reading.
   The book and chapter list is assets/data/hadith-index.js.
   ============================================================ */
(function () {
  'use strict';

  var BOOKS = window.LOI_HADITH_INDEX || [];
  var SOURCES = [
    'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/',
    'https://raw.githubusercontent.com/fawazahmed0/hadith-api/1/editions/'
  ];
  var CACHE = 'loi-hadith-library-v1', PAGE = 20;
  var EDITION = { ar: 'ara', bn: 'ben', en: 'eng' };
  var LAST_KEY = 'loi_hadith_last', SHOW_KEY = 'loi_hadith_show';

  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML.replace(/"/g, '&quot;'); }
  function lang() { try { return LANG; } catch (e) { return 'bn'; } }
  function pick(bn, en, ar) { return lang() === 'en' ? en : lang() === 'ar' ? ar : bn; }
  function num(n) {
    var s = String(n);
    if (lang() === 'bn') return s.replace(/\d/g, function (d) { return '০১২৩৪৫৬৭৮৯'[d]; });
    if (lang() === 'ar') return s.replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; });
    return s;
  }
  function latin(s) { return String(s).replace(/[০-৯]/g, function (d) { return '০১২৩৪৫৬৭৮৯'.indexOf(d); }).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
  // For matching only: ignores case, Arabic vowel marks and letter variants.
  function fold(s) { return latin(s || '').toLowerCase().replace(/[\u064B-\u065F\u0670\u0640\u00AD]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').normalize('NFC'); }
  function T(k) {
    var x = {
      six: ['হাদীসের ছয়টি প্রসিদ্ধ গ্রন্থ', 'The Six Major Hadith Books', 'الكتب الستة'],
      sixSub: ['কুতুবুস সিত্তাহ: আরবি, বাংলা ও ইংরেজিতে অধ্যায় ধরে পড়ুন।', 'Kutub al-Sittah: read by chapter in Arabic, Bangla and English.', 'اقرأ الكتب الستة حسب الأبواب بالعربية والبنغالية والإنجليزية.'],
      picked: ['বিষয়ভিত্তিক নির্বাচিত হাদীস', 'Selected Hadith by Topic', 'أحاديث مختارة حسب الموضوع'],
      hadith: ['হাদীস', 'hadith', 'حديث'], chapters: ['অধ্যায়', 'chapters', 'كتابًا'],
      resume: ['যেখানে ছিলেন সেখান থেকে পড়ুন', 'Continue reading', 'متابعة القراءة'],
      saved: ['সংরক্ষিত হাদীস', 'Saved hadith', 'الأحاديث المحفوظة'], savedNone: ['এখনো কোনো হাদীস সংরক্ষণ করেননি।', 'You have not saved any hadith yet.', 'لم تحفظ أي حديث بعد.'],
      findCh: ['অধ্যায় খুঁজুন', 'Find a chapter', 'ابحث عن كتاب'],
      go: ['যান', 'Go', 'اذهب'], goPh: ['হাদীস নম্বর', 'Hadith number', 'رقم الحديث'],
      noNum: ['এই নম্বরের হাদীস পাওয়া যায়নি।', 'No hadith with that number was found.', 'لا يوجد حديث بهذا الرقم.'],
      searchBook: ['পুরো বইয়ে খুঁজুন', 'Search the whole book', 'ابحث في الكتاب كله'],
      searchPh: ['শব্দ লিখুন', 'Type a word', 'اكتب كلمة'],
      searchNote: ['প্রথমবার খুঁজলে বইটি ডাউনলোড হবে (প্রায় ১ থেকে ৩ MB)।', 'The first search downloads the book (about 1 to 3 MB).', 'أول بحث ينزّل الكتاب (حوالي ١ إلى ٣ ميغابايت).'],
      results: ['টি ফলাফল', 'results', 'نتيجة'], none: ['কিছু পাওয়া যায়নি।', 'Nothing found.', 'لا توجد نتائج.'],
      filterPh: ['এই অধ্যায়ে খুঁজুন', 'Search in this chapter', 'ابحث في هذا الكتاب'],
      loading: ['লোড হচ্ছে…', 'Loading…', 'جارٍ التحميل…'],
      fail: ['হাদীস লোড করা যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।', 'The hadith could not load. Check your connection and try again.', 'تعذّر تحميل الأحاديث. تحقق من الاتصال وحاول مرة أخرى.'],
      retry: ['আবার চেষ্টা করুন', 'Try again', 'أعد المحاولة'], more: ['আরও দেখুন', 'Show more', 'عرض المزيد'],
      noBn: ['এই হাদীসের বাংলা অনুবাদ উৎসে নেই।', 'The source has no Bangla translation for this hadith.', 'لا تتوفر ترجمة بنغالية لهذا الحديث في المصدر.'],
      noEn: ['এই হাদীসের ইংরেজি অনুবাদ উৎসে নেই।', 'The source has no English translation for this hadith.', 'لا تتوفر ترجمة إنجليزية لهذا الحديث في المصدر.'],
      noAr: ['এই হাদীসের আরবি পাঠ উৎসে নেই।', 'The source has no Arabic text for this hadith.', 'لا يتوفر النص العربي لهذا الحديث في المصدر.'],
      grades: ['মান', 'Grading', 'الدرجة'], arNo: ['আরবি নম্বর', 'Arabic no.', 'الترقيم العربي'],
      save: ['সংরক্ষণ', 'Save', 'حفظ'], isSaved: ['সংরক্ষিত', 'Saved', 'محفوظ'], copy: ['কপি', 'Copy', 'نسخ'], share: ['শেয়ার', 'Share', 'مشاركة'], report: ['ভুল জানান', 'Report', 'إبلاغ'],
      prev: ['আগের অধ্যায়', 'Previous chapter', 'الكتاب السابق'], next: ['পরের অধ্যায়', 'Next chapter', 'الكتاب التالي'],
      source: ['উৎস: hadith-api (fawazahmed0)। অধ্যায়ের বাংলা ও আরবি নাম এখনো কোনো আলিম যাচাই করেননি।', 'Source: hadith-api (fawazahmed0). The Bangla and Arabic chapter names have not been checked by a scholar yet.', 'المصدر: hadith-api (fawazahmed0). لم يراجع عالم أسماء الكتب بالبنغالية والعربية بعد.']
    }[k];
    return pick(x[0], x[1], x[2]);
  }
  function book(id) { return BOOKS.find(function (b) { return b.id === id; }); }
  function bookName(b) { return b[lang()] || b.bn; }
  function chapter(b, n) { return b.chapters.find(function (c) { return c[0] === n; }); }
  function chName(c) { return pick(c[1], c[2], c[3]); }
  function read(key, fb) { try { return JSON.parse(localStorage.getItem(key)) || fb; } catch (e) { return fb; } }
  function write(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
  function toast(m) { if (typeof showToast === 'function') showToast(m); }

  /* ---------- Loading ---------- */
  var memory = {};
  function load(path) {
    if (memory[path]) return memory[path];
    memory[path] = fetchJSON(path).catch(function (e) { delete memory[path]; throw e; });
    return memory[path];
  }
  async function fetchJSON(path) {
    var store = null, key = SOURCES[0] + path;
    try { store = await caches.open(CACHE); var hit = await store.match(key); if (hit) return await hit.json(); } catch (e) { /* no Cache API (e.g. opened as a file) */ }
    var error;
    for (var i = 0; i < SOURCES.length; i++) {
      try {
        var r = await fetch(SOURCES[i] + path);
        if (r.status === 404) { error = new Error('not_found'); continue; }
        if (!r.ok) throw new Error('http ' + r.status);
        var copy = r.clone(), data = await r.json();
        if (store) store.put(key, copy).catch(function () {});
        return data;
      } catch (e) { if (!error) error = e; }
    }
    throw error;
  }
  // Joins the Arabic text with the chosen translations by hadith number.
  async function loadSet(bookId, tail, langs) {
    var sets = await Promise.all(langs.map(function (l) { return load(EDITION[l] + '-' + bookId + tail); }));
    var by = {}, order = [];
    sets.forEach(function (set, i) {
      set.hadiths.forEach(function (h) {
        var k = h.hadithnumber, row = by[k];
        if (!row) { row = by[k] = { n: k, arNo: h.arabicnumber, ch: h.reference.book, grades: h.grades || [], text: {} }; order.push(row); }
        row.text[langs[i]] = (h.text || '').trim();
      });
    });
    return order.filter(function (r) { return langs.some(function (l) { return r.text[l]; }); });
  }

  /* ---------- State ---------- */
  var st = { view: 'chapters', book: null, ch: null, rows: [], shown: PAGE, filter: '', query: '', focus: null }, token = 0, lastFocus = null;
  function shownLangs() {
    var d = { bn: lang() === 'bn', en: lang() === 'en' }, s = read(SHOW_KEY, {});
    return ['ar'].concat(['bn', 'en'].filter(function (l) { return s[l] === undefined ? d[l] : s[l]; }));
  }

  /* ---------- Homepage shelf ---------- */
  function renderShelf() {
    var grid = document.getElementById('hadithGrid');
    if (!grid || !BOOKS.length) return;
    var host = document.getElementById('hadithShelf');
    if (!host) {
      host = document.createElement('div'); host.id = 'hadithShelf';
      var pills = document.getElementById('hadithPills');
      pills.parentNode.insertBefore(host, pills);
      host.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.dataset.book) openBook(b.dataset.book);
        else if (b.id === 'hlResume') { var l = read(LAST_KEY, null); if (l) openChapter(l.book, l.ch, l.n); }
        else if (b.id === 'hlSaved') openSaved();
      });
    }
    var last = read(LAST_KEY, null), lb = last && book(last.book), lc = lb && chapter(lb, last.ch);
    host.innerHTML = '<div class="hl-head"><div><h3 class="loi-section-title">' + T('six') + '</h3><p class="loi-section-sub">' + T('sixSub') + '</p></div>' +
      '<div class="hl-head-actions">' + (lc ? '<button type="button" class="btn btn-primary" id="hlResume">' + T('resume') + ': ' + esc(bookName(lb)) + ', ' + esc(chName(lc)) + '</button>' : '') +
      '<button type="button" class="btn btn-outline" id="hlSaved">' + T('saved') + '</button></div></div>' +
      '<div class="hl-shelf">' + BOOKS.map(function (b) {
        return '<button type="button" class="hl-book" data-book="' + b.id + '"><span class="hl-book-ar arabic" lang="ar" dir="rtl">' + esc(b.ar) + '</span>' +
          (lang() === 'ar' ? '' : '<span class="hl-book-name">' + esc(bookName(b)) + '</span>') +
          '<span class="hl-book-by">' + esc(pick(b.byBn, b.byEn, b.byAr)) + '</span>' +
          '<span class="hl-book-meta"><span>' + num(b.count) + ' ' + T('hadith') + '</span><span>' + num(b.chapters.length) + ' ' + T('chapters') + '</span></span></button>';
      }).join('') + '</div><h3 class="loi-section-title hl-picked">' + T('picked') + '</h3>';
  }

  /* ---------- Modal ---------- */
  function modal() {
    var el = document.getElementById('hadithLibModal');
    if (el) return el;
    el = document.createElement('div'); el.id = 'hadithLibModal';
    el.innerHTML = '<div class="loi-modal-panel hl-panel" role="dialog" aria-modal="true" aria-labelledby="hlTitle" tabindex="-1">' +
      '<div class="loi-modal-head hl-modal-head"><div><div class="loi-breadcrumb" id="hlCrumb"></div><h3 id="hlTitle"></h3></div>' +
      '<button type="button" class="icon-btn loi-modal-close" id="hlClose" aria-label="Close"><svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18"/></svg></button></div>' +
      '<div id="hlTools"></div><div id="hlBody" aria-live="polite"></div><p class="hl-source" id="hlSource"></p></div>';
    document.body.appendChild(el);
    document.getElementById('hlClose').addEventListener('click', close);
    el.addEventListener('click', function (e) { if (e.target === el) close(); else onClick(e); });
    el.addEventListener('submit', onSubmit);
    el.addEventListener('input', onInput);
    el.addEventListener('change', onChange);
    document.addEventListener('keydown', function (e) {
      if (!el.classList.contains('open') || document.querySelector('#reportModal.open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {
        var f = [].filter.call(el.querySelectorAll('button,input,a[href]'), function (x) { return !x.disabled && x.offsetParent; });
        if (!f.length) return;
        if (e.shiftKey && (document.activeElement === f[0] || !el.contains(document.activeElement))) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    return el;
  }
  function panel() { return modal().firstChild; }
  function show() {
    var el = modal();
    if (!el.classList.contains('open')) { lastFocus = document.activeElement; document.documentElement.style.overflow = 'hidden'; }
    el.classList.add('open'); panel().scrollTop = 0; panel().focus({ preventScroll: true });
    document.getElementById('hlSource').textContent = T('source');
  }
  function close() {
    token++; modal().classList.remove('open'); document.documentElement.style.overflow = '';
    renderShelf();
    if (lastFocus && lastFocus.isConnected) lastFocus.focus({ preventScroll: true });
  }
  function head(crumbs, title) {
    document.getElementById('hlCrumb').innerHTML = crumbs; document.getElementById('hlTitle').textContent = title;
  }
  function message(html) { document.getElementById('hlBody').innerHTML = '<div class="hl-message">' + html + '</div>'; }
  var retry = null;
  function failed(again) { retry = again; message(T('fail') + '<br><button type="button" class="btn btn-outline" data-act="retry">' + T('retry') + '</button>'); }

  function openBook(id) {
    var b = book(id); if (!b) return;
    token++; st = { view: 'chapters', book: id, rows: [], shown: PAGE, filter: '', query: '' };
    show(); head('', bookName(b));
    document.getElementById('hlTools').innerHTML =
      '<div class="hl-tools"><input type="search" id="hlFindCh" placeholder="' + T('findCh') + '" aria-label="' + T('findCh') + '">' +
      '<form id="hlGo"><input id="hlGoNum" inputmode="numeric" autocomplete="off" placeholder="' + T('goPh') + '" aria-label="' + T('goPh') + '"><button class="btn btn-outline">' + T('go') + '</button></form></div>' +
      '<form id="hlSearch" class="hl-tools hl-search"><input type="search" id="hlSearchQ" placeholder="' + T('searchPh') + '" aria-label="' + T('searchBook') + '"><button class="btn btn-primary">' + T('searchBook') + '</button><small>' + T('searchNote') + '</small></form>';
    renderChapters('');
  }
  function renderChapters(q) {
    var b = book(st.book), f = fold(q);
    var list = b.chapters.filter(function (c) { return !f || fold(c[1] + ' ' + c[2] + ' ' + c[3]).indexOf(f) !== -1; });
    if (!list.length) { message(T('none')); return; }
    document.getElementById('hlBody').innerHTML = '<div class="hl-chapters">' + list.map(function (c) {
      return '<button type="button" class="hl-ch" data-ch="' + c[0] + '"><span class="hl-ch-n">' + num(c[0]) + '</span><span class="hl-ch-t">' + esc(chName(c)) +
        '</span><span class="hl-ch-c">' + num(c[4]) + ' ' + T('hadith') + '</span></button>';
    }).join('') + '</div>';
  }

  function listTools() {
    var on = shownLangs();
    document.getElementById('hlTools').innerHTML = '<div class="hl-tools hl-sticky">' +
      (st.view === 'chapter' ? '<input type="search" id="hlFilter" placeholder="' + T('filterPh') + '" aria-label="' + T('filterPh') + '" value="' + esc(st.filter) + '">' : '<span class="hl-grow"></span>') +
      '<label class="hl-check"><input type="checkbox" data-show="bn"' + (on.indexOf('bn') > 0 ? ' checked' : '') + '> বাংলা</label>' +
      '<label class="hl-check"><input type="checkbox" data-show="en"' + (on.indexOf('en') > 0 ? ' checked' : '') + '> English</label></div>';
  }
  function crumbBook(b) { return '<button type="button" data-act="book">' + esc(bookName(b)) + '</button>'; }

  async function openChapter(id, ch, focusN) {
    var b = book(id), c = b && chapter(b, ch); if (!c) return;
    var my = ++token;
    st = { view: 'chapter', book: id, ch: ch, rows: [], shown: PAGE, filter: '', query: '', focus: focusN || null };
    show(); head(crumbBook(b), chName(c)); listTools(); message(T('loading'));
    try { var rows = await loadSet(id, '/sections/' + ch + '.min.json', shownLangs()); } catch (e) { if (my === token) failed(function () { openChapter(id, ch, focusN); }); return; }
    if (my !== token) return;
    st.rows = rows;
    if (focusN) { var at = rows.findIndex(function (r) { return r.n === focusN; }); if (at >= 0) st.shown = Math.max(PAGE, at + 5); }
    write(LAST_KEY, { book: id, ch: ch, n: focusN || null });
    renderRows();
    if (focusN) { var card = panel().querySelector('[data-n="' + focusN + '"]'); if (card) { card.classList.add('hl-focus'); card.scrollIntoView({ block: 'center' }); } }
  }
  async function goTo(id, n) {
    var my = ++token, row;
    try { row = (await load('ara-' + id + '/' + n + '.min.json')).hadiths[0]; } catch (e) { if (my === token) { toast(T(e.message === 'not_found' ? 'noNum' : 'fail')); } return false; }
    if (my !== token) return false;
    await openChapter(id, row.reference.book, row.hadithnumber);
    return true;
  }
  async function searchBook(q) {
    var b = book(st.book), my = ++token, l = lang(), f = fold(q);
    st = { view: 'search', book: b.id, rows: [], shown: PAGE, filter: '', query: q };
    show(); head(crumbBook(b), '"' + q + '"'); listTools(); message(T('loading'));
    try { var rows = await loadSet(b.id, '.min.json', shownLangs()); } catch (e) { if (my === token) failed(function () { searchBook(q); }); return; }
    if (my !== token) return;
    st.rows = rows.filter(function (r) { return Object.keys(r.text).some(function (k) { return fold(r.text[k]).indexOf(f) !== -1; }); });
    renderRows();
  }
  function savedIds() {
    return read('loi_bookmarks', []).map(function (x) { var m = String(x).match(/^hadith-([a-z]+)-([\d.]+)$/); return m && book(m[1]) ? [m[1], Number(m[2])] : null; }).filter(Boolean);
  }
  async function openSaved() {
    var my = ++token, ids = savedIds(), langs = shownLangs();
    st = { view: 'saved', book: null, rows: [], shown: PAGE, filter: '', query: '' };
    show(); head('', T('saved')); listTools();
    if (!ids.length) { message(T('savedNone')); return; }
    message(T('loading'));
    var sets = await Promise.all(ids.map(function (x) {
      return loadSet(x[0], '/' + x[1] + '.min.json', langs).then(function (r) { if (r[0]) r[0].book = x[0]; return r[0]; }).catch(function () { return null; });
    }));
    if (my !== token) return;
    st.rows = sets.filter(Boolean);
    if (!st.rows.length) { failed(openSaved); return; }
    renderRows();
  }

  /* ---------- Hadith cards ---------- */
  function isSaved(id) { return typeof isBookmarked === 'function' && isBookmarked(id); }
  function card(r) {
    var b = book(r.book || st.book), id = 'hadith-' + b.id + '-' + r.n, saved = isSaved(id), c = chapter(b, r.ch);
    var where = st.view === 'chapter' || !c ? '' : '<button type="button" class="hl-where" data-act="open" data-b="' + b.id + '" data-c="' + r.ch + '" data-at="' + r.n + '">' + esc(bookName(b) + ', ' + chName(c)) + '</button>';
    return '<article class="hl-card" data-n="' + r.n + '" data-b="' + b.id + '"><div class="hl-card-top"><strong>' + T('hadith') + ' ' + num(r.n) + '</strong>' +
      (String(r.arNo) !== String(r.n) && r.arNo ? '<span class="hl-arno">' + T('arNo') + ' ' + num(r.arNo) + '</span>' : '') + where +
      (window.LOIVerify ? window.LOIVerify.badgeFor('hadith:' + b.id + ':' + r.n, 'source_pending', b.en + ' #' + r.n) : '') + '</div>' +
      '<div class="hl-ar arabic" lang="ar" dir="rtl">' + (esc(r.text.ar) || '<span class="hl-missing">' + T('noAr') + '</span>') + '</div>' +
      ('bn' in r.text ? '<div class="hl-tr" lang="bn" dir="ltr">' + (esc(r.text.bn) || '<span class="hl-missing">' + T('noBn') + '</span>') + '</div>' : '') +
      ('en' in r.text ? '<div class="hl-tr" lang="en" dir="ltr">' + (esc(r.text.en) || '<span class="hl-missing">' + T('noEn') + '</span>') + '</div>' : '') +
      (r.grades.length ? '<div class="hl-grades"><span>' + T('grades') + ':</span>' + r.grades.map(function (g) { return '<span class="hl-grade" dir="ltr"><b>' + esc(g.grade) + '</b> ' + esc(g.name) + '</span>'; }).join('') + '</div>' : '') +
      '<div class="hl-actions"><button type="button" data-act="save" aria-pressed="' + saved + '">' + (saved ? '★ ' + T('isSaved') : '☆ ' + T('save')) + '</button>' +
      '<button type="button" data-act="copy">' + T('copy') + '</button><button type="button" data-act="share">' + T('share') + '</button><button type="button" data-act="image">' + LOI.pick('ছবি বানান', 'Make image', 'صورة') + '</button><button type="button" data-act="report">' + T('report') + '</button></div></article>';
  }
  function visible() {
    var f = fold(st.filter);
    return f ? st.rows.filter(function (r) { return String(r.n) === f || Object.keys(r.text).some(function (k) { return fold(r.text[k]).indexOf(f) !== -1; }); }) : st.rows;
  }
  function renderRows() {
    var rows = visible();
    if (!rows.length) { message(T('none')); return; }
    var html = (st.filter || st.view === 'search' ? '<p class="hl-count">' + num(rows.length) + ' ' + T('results') + '</p>' : '') + rows.slice(0, st.shown).map(card).join('');
    if (rows.length > st.shown) html += '<button type="button" class="btn btn-outline hl-more" data-act="more">' + T('more') + ' (' + num(rows.length - st.shown) + ')</button>';
    else if (st.view === 'chapter') {
      var cs = book(st.book).chapters, i = cs.findIndex(function (c) { return c[0] === st.ch; });
      html += '<div class="hl-nav">' + (i > 0 ? '<button type="button" class="btn btn-ghost" data-ch="' + cs[i - 1][0] + '">' + T('prev') + '</button>' : '<span></span>') +
        (i < cs.length - 1 ? '<button type="button" class="btn btn-primary" data-ch="' + cs[i + 1][0] + '">' + T('next') + ': ' + esc(chName(cs[i + 1])) + '</button>' : '') + '</div>';
    }
    document.getElementById('hlBody').innerHTML = html;
  }
  function link(b, n) { return location.origin + location.pathname + '?hadith=' + b + ':' + n; }

  /* ---------- Events ---------- */
  function onClick(e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.ch !== undefined) { openChapter(st.book, Number(b.dataset.ch)); return; }
    var act = b.dataset.act; if (!act) return;
    if (act === 'retry') { retry && retry(); return; }
    if (act === 'book') { openBook(st.book); return; }
    if (act === 'more') { var y = panel().scrollTop; st.shown += PAGE; renderRows(); panel().scrollTop = y; return; }
    if (act === 'open') { openChapter(b.dataset.b, Number(b.dataset.c), Number(b.dataset.at)); return; }
    var el = b.closest('.hl-card'), bid = el.dataset.b, n = Number(el.dataset.n), bk = book(bid);
    var r = st.rows.find(function (x) { return x.n === n && (x.book || st.book) === bid; });
    var ref = bookName(bk) + ', ' + T('hadith') + ' ' + num(n);
    var body = [r.text.ar, r.text.bn, r.text.en].filter(Boolean).join('\n\n');
    if (act === 'save') {
      toggleBookmark('hadith-' + bid + '-' + n);
      var s = isSaved('hadith-' + bid + '-' + n);
      b.setAttribute('aria-pressed', s); b.textContent = s ? '★ ' + T('isSaved') : '☆ ' + T('save');
    } else if (act === 'copy') {
      navigator.clipboard.writeText(body + '\n\n' + ref + '\n' + link(bid, n)).then(function () { toast(t('copied')); }, function () { toast(t('copy_failed')); });
    } else if (act === 'image') LOIShareImage.open({ ar: r.text.ar, tr: LOI.pick(r.text.bn || r.text.en, r.text.en, ''), ref: ref });
    else if (act === 'share') loiShare(ref, body + '\n\n' + link(bid, n));
    else if (act === 'report') window.LOIReport.open({ contentId: 'hadith:' + bid + ':' + n, reference: bk.en + ' #' + n });
  }
  function onSubmit(e) {
    e.preventDefault();
    if (e.target.id === 'hlGo') {
      var n = latin(document.getElementById('hlGoNum').value).trim();
      if (/^\d+$/.test(n)) goTo(st.book, Number(n)); else toast(T('noNum'));
    } else if (e.target.id === 'hlSearch') {
      var q = document.getElementById('hlSearchQ').value.trim();
      if (q.length > 1) searchBook(q);
    }
  }
  var timer;
  function onInput(e) {
    if (e.target.id === 'hlFindCh') renderChapters(e.target.value);
    if (e.target.id === 'hlFilter') { var v = e.target.value; clearTimeout(timer); timer = setTimeout(function () { if (st.view !== 'chapter' || !st.rows.length) return; st.filter = v.trim(); st.shown = PAGE; renderRows(); }, 200); }
  }
  function onChange(e) {
    var l = e.target.dataset.show; if (!l) return;
    var s = { bn: shownLangs().indexOf('bn') > 0, en: shownLangs().indexOf('en') > 0 };
    s[l] = e.target.checked; write(SHOW_KEY, s); reopen();
  }
  function reopen() {
    if (st.view === 'chapter') openChapter(st.book, st.ch);
    else if (st.view === 'search') searchBook(st.query);
    else if (st.view === 'saved') openSaved();
    else if (st.book) openBook(st.book);
  }

  /* ---------- Site search, language changes, shared links ---------- */
  var origIndex = window.buildSearchIndex;
  window.buildSearchIndex = function () {
    var idx = origIndex ? origIndex() : [], type = T('hadith');
    BOOKS.forEach(function (b) {
      idx.push({ type: type, title: bookName(b), sub: b.en + ' ' + b.ar, target: '#hadith', action: function () { openBook(b.id); } });
      b.chapters.forEach(function (c) { idx.push({ type: type, title: chName(c), sub: bookName(b) + ' · ' + c[2], target: '#hadith', action: function () { openChapter(b.id, c[0]); } }); });
    });
    return idx;
  };
  try { SEARCH_INDEX = window.buildSearchIndex(); } catch (e) {}

  var origRefresh = window.refreshDynamicSections;
  window.refreshDynamicSections = function () {
    if (origRefresh) origRefresh();
    renderShelf();
    try { SEARCH_INDEX = window.buildSearchIndex(); } catch (e) {}
    var el = document.getElementById('hadithLibModal');
    if (el && el.classList.contains('open')) reopen();
  };
  renderShelf();
  var m = new URLSearchParams(location.search).get('hadith');
  if (m && /^[a-z]+:\d+$/.test(m) && book(m.split(':')[0])) {
    var p = m.split(':');
    openBook(p[0]); goTo(p[0], Number(p[1]));
  }

  window.LOIHadith = { openBook: openBook, openChapter: openChapter, goTo: goTo, openSaved: openSaved, searchBook: function (id, q) { st.book = id; return searchBook(q); } };
})();
