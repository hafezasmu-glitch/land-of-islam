// Places in the Quran (pages, juz, surah and ayah) and the planner for reading all of it by a chosen day.
window.LOIMushaf = (function () {
  'use strict';
  var P = LOI.pick, N = LOI.digits, M = LOI_MUSHAF, ALL = 6236, first = [], n = 0;
  SURAHS.forEach(function (s) { first.push(n); n += s.ayahs; });
  function last(list, x) { var i = 0; while (i + 1 < list.length && list[i + 1] <= x) i++; return i; }
  // An ayah is counted as the number of ayahs before it, 0 to 6235.
  function at(x) { var i = last(first, x); return { s: i + 1, a: x - first[i] + 1 }; }
  function index(s, a) { return first[s - 1] + a - 1; }
  function page(x) { return last(M.pages, x) + 1; }
  function juz(x) { return last(M.juz, x) + 1; }
  function pageStart(p) { return p > M.pages.length ? ALL : M.pages[p - 1]; }
  // Pages read when x ayahs are finished, with the part of the page that is open.
  function pagesDone(x) { if (x >= ALL) return 604; var p = page(x), a = pageStart(p), b = pageStart(p + 1); return p - 1 + (x - a) / (b - a); }
  function name(s) { return surahDisplayName(SURAHS[s - 1]); }
  function label(x) { var p = at(x); return name(p.s) + ' ' + N(p.a); }
  function range(from, to) { // from and to are both read
    var a = at(from), b = at(to);
    return a.s === b.s ? name(a.s) + ', ' + P('আয়াত ', 'ayah ', 'آية ') + N(a.a === b.a ? a.a : a.a + '-' + b.a) : label(from) + P(' থেকে ', ' to ', ' إلى ') + label(to);
  }
  function surahOptions(sel) { return SURAHS.map(function (s) { return '<option value="' + s.n + '"' + (s.n === sel ? ' selected' : '') + '>' + N(s.n) + '. ' + LOI.esc(surahDisplayName(s)) + '</option>'; }).join(''); }
  function open(x) {
    var p = at(x); currentSurah = SURAHS[p.s - 1]; renderSurahList(document.getElementById('surahSearch').value || '');
    LOIPages.go('quran');
    return window.renderReader().then(function () {
      var b = p.a > 1 && document.querySelector('#readerPane .ayah-block[data-n="' + p.a + '"]');
      (b || document.getElementById('readerPane')).scrollIntoView({ block: 'start', behavior: 'instant' });
    });
  }
  function iso(ms) { return new Date(ms).toISOString().slice(0, 10); }
  function today() { return iso(LOIHijri.todayMs()); }
  function addDays(d, k) { return iso(Date.parse(d) + k * 864e5); }
  function between(a, b) { return Math.round((Date.parse(b) - Date.parse(a)) / 864e5); }
  function date(d) { return LOIHijri.greg(Date.parse(d), { weekday: 'long', year: undefined }); }
  function fullDate(d) { return LOIHijri.greg(Date.parse(d)); }
  function number(el) { var x = parseInt(LOI.latin(el ? el.value : ''), 10); return x > 0 ? x : 0; }
  function keep(key, v) { if (!LOI.save(key, v)) showToast(P('এই ব্রাউজারে হিসাব সংরক্ষণ করা যাচ্ছে না।', 'This browser does not allow saving.', 'لا يمكن الحفظ في هذا المتصفح.')); }
  // Draws again when the page opens, the language changes, the day changes or another device sent news.
  function watch(route, draw) {
    var day = today();
    draw(); LOI.onLang(draw); document.addEventListener('loi:data', draw);
    document.addEventListener('loi:page', function (e) { if (e.detail === route) draw(); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden && today() !== day) { day = today(); draw(); } });
  }
  return { ALL: ALL, at: at, index: index, page: page, juz: juz, pageStart: pageStart, pagesDone: pagesDone, name: name, label: label, range: range, surahOptions: surahOptions, open: open, today: today, addDays: addDays, between: between, date: date, fullDate: fullDate, number: number, keep: keep, watch: watch };
})();

(function () {
  'use strict';
  var P = LOI.pick, N = LOI.digits, Q = LOIMushaf, KEY = 'loi_khatm', root = document.getElementById('khatmRoot');
  if (!root) return;
  var PRESET = [7, 15, 30, 60, 90, 180, 365], form = null, editing = false, st;
  // {start, goal, from, pos: ayahs finished, day: {d, from, to}, log: {date: ayahs}, prev, done: [{start, end}], ts}
  function load() { st = LOI.load(KEY, {}); st.done = st.done || []; st.log = st.log || {}; }
  function save() { st.ts = Date.now(); Q.keep(KEY, st); }
  function pagesText(n) { var r = Math.round(n * 2) / 2; return n > 0 && r < 1 ? P('১ পৃষ্ঠার কম', 'less than a page', 'أقل من صفحة') : N(LOI.lang() === 'en' ? r : String(r)) + P(' পৃষ্ঠা', r === 1 ? ' page' : ' pages', ' صفحة'); }

  // The share of a day is fixed in the morning, so it does not move while the visitor reads.
  function today() {
    var d = Q.today();
    if (!st.day || st.day.d !== d || st.day.goal !== st.goal) {
      var left = Math.max(1, Q.between(d, st.goal) + 1), done = Q.pagesDone(st.pos), to = Math.min(604, Math.ceil(done + (604 - done) / left - 1e-6));
      st.day = { d: d, goal: st.goal, from: st.pos, to: Math.max(Math.min(st.pos + 1, Q.ALL), Q.pageStart(to + 1)) };
      Q.keep(KEY, st); // not a change by the visitor, so the time of the last change stays
    }
    return st.day;
  }
  function move(pos) {
    var d = Q.today(), n = pos - st.pos;
    st.prev = { pos: st.pos, log: st.log[d] || 0 };
    st.pos = pos; st.log[d] = Math.max(0, (st.log[d] || 0) + n); if (!st.log[d]) delete st.log[d];
    if (pos >= Q.ALL) st.done.push({ start: st.start, end: d });
    save(); draw();
  }

  /* ---------- Making or changing a plan ---------- */
  function setup(change) {
    if (!form) form = { days: change ? 0 : 30, goal: change ? st.goal : '', s: 1, a: 1 };
    var d = Q.today(), goal = form.days ? Q.addDays(d, form.days - 1) : form.goal;
    return '<form class="tool kh-form" id="khForm"><h3>' + (change ? P('পরিকল্পনা বদলান', 'Change the plan', 'تعديل الخطة') : P('কত দিনে খতম করতে চান?', 'How long do you want to take?', 'في كم يوم تريد الختم؟')) + '</h3>' +
      '<div class="seg" role="group" aria-label="' + P('দিন', 'Days', 'أيام') + '">' + PRESET.map(function (n) { return '<button type="button" data-days="' + n + '" aria-pressed="' + (form.days === n) + '">' + N(n) + P(' দিন', ' days', ' يومًا') + '</button>'; }).join('') + '</div>' +
      '<div class="fields"><label class="field"><span>' + P('যে তারিখে শেষ করতে চান', 'Finish on', 'تاريخ الختم') + '</span><input type="date" id="khGoal" required min="' + d + '" value="' + goal + '"></label></div>' +
      (change ? '' : '<h3>' + P('কোথা থেকে শুরু করবেন?', 'Where do you start?', 'من أين تبدأ؟') + '</h3><div class="fields"><label class="field"><span>' + P('সূরা', 'Surah', 'السورة') + '</span><select id="khS">' + Q.surahOptions(form.s) + '</select></label><label class="field"><span>' + P('আয়াত', 'Ayah', 'الآية') + '</span><input id="khA" inputmode="numeric" autocomplete="off" value="' + N(form.a) + '"></label></div>') +
      '<p class="kh-share" id="khShare" aria-live="polite"></p><div class="kh-go"><button type="submit" class="btn btn-primary">' + (change ? P('পরিকল্পনা সংরক্ষণ করুন', 'Save the plan', 'حفظ الخطة') : P('খতম শুরু করুন', 'Start', 'ابدأ')) + '</button>' + (change ? '<button type="button" class="btn btn-ghost" data-kh="cancel">' + P('বাতিল', 'Cancel', 'إلغاء') + '</button>' : '') + '</div></form>';
  }
  function startPos() { var s = Number(root.querySelector('#khS').value), a = Q.number(root.querySelector('#khA')); return a >= 1 && a <= SURAHS[s - 1].ayahs ? Q.index(s, a) : -1; }
  function preview() {
    var out = root.querySelector('#khShare'); if (!out) return;
    var goal = root.querySelector('#khGoal').value, days = goal ? Q.between(Q.today(), goal) + 1 : 0, pos = root.querySelector('#khS') ? startPos() : st.pos;
    if (pos < 0) { out.textContent = P('এই সূরায় আয়াত আছে ', 'This surah has ', 'عدد آيات السورة: ') + N(SURAHS[root.querySelector('#khS').value - 1].ayahs) + P('টি। সঠিক আয়াত লিখুন।', ' ayahs. Type a number up to that.', ''); return; }
    if (days < 1) { out.textContent = P('আজ বা তার পরের একটি তারিখ বাছুন।', 'Choose today or a later day.', 'اختر اليوم أو يومًا بعده.'); return; }
    var per = (604 - Q.pagesDone(pos)) / days;
    out.innerHTML = P('প্রতিদিন প্রায় ', 'About ', 'حوالي ') + '<b>' + pagesText(per) + '</b>' + P('', ' a day', ' يوميًا') + (per >= 2.5 ? P('। পাঁচ ওয়াক্ত নামাজের পর ভাগ করে পড়লে প্রতিবার প্রায় ', '. Split over the five prayers, about ', '. بعد كل صلاة حوالي ') + pagesText(per / 5) + P('।', ' each time.', '.') : P('।', '.', '.'));
  }

  /* ---------- The running plan ---------- */
  function running() {
    var t = today(), d = t.d, done = Q.pagesDone(st.pos), left = Q.between(d, st.goal), finished = st.pos >= t.to, rest = t.to - st.pos, pages = Q.pagesDone(t.to) - done, part = (st.pos - t.from) / (t.to - t.from);
    var days = '', i; for (i = 13; i >= 0; i--) { var x = Q.addDays(d, -i); days += '<i class="' + (st.log[x] ? 'on' : '') + (i ? '' : ' now') + '" title="' + Q.date(x) + '"></i>'; }
    var juzNow = Q.juz(st.pos), grid = ''; for (i = 1; i <= 30; i++) { var a = LOI_MUSHAF.juz[i - 1], b = i < 30 ? LOI_MUSHAF.juz[i] : Q.ALL, f = Math.max(0, Math.min(1, (st.pos - a) / (b - a))); grid += '<button type="button" data-open="' + a + '" class="' + (f >= 1 ? 'full' : i === juzNow ? 'now' : '') + '" style="--f:' + Math.round(f * 100) + '%" aria-label="' + P('পারা ', 'Juz ', 'الجزء ') + N(i) + ', ' + N(Math.round(f * 100)) + '%">' + N(i) + '</button>'; }
    var mark = Q.at(Math.max(0, (finished ? st.pos : t.to) - 1));
    return '<div class="tool-grid"><div><div class="tool kh-today"><p class="kh-when">' + Q.date(d) + '</p>' +
      (left < 0 ? '<p class="pray-warn">' + P('শেষ করার তারিখ পার হয়ে গেছে। নিচে নতুন তারিখ দিন, পড়া আগের জায়গা থেকেই চলবে।', 'The finishing day has passed. Choose a new one below; your place is kept.', 'انقضى تاريخ الختم. اختر تاريخًا جديدًا وسيبقى موضعك محفوظًا.') + '</p>' : '') +
      (finished ? '<h3 class="kh-range">' + P('আজকের অংশ শেষ হয়েছে', "Today's share is done", 'أتممت ورد اليوم') + '</h3><p class="note">' + P('আগামীকাল শুরু হবে ', 'Tomorrow starts at ', 'تبدأ غدًا من ') + Q.label(st.pos) + P(' থেকে।', '.', '.') + '</p>'
        : '<p class="big">' + pagesText(pages) + '</p><h3 class="kh-range">' + Q.range(st.pos, t.to - 1) + '</h3><p class="note">' + P('পারা ', 'Juz ', 'الجزء ') + N(juzNow) + ', ' + P('পৃষ্ঠা ', 'page ', 'صفحة ') + N(Q.page(st.pos) === Q.page(t.to - 1) ? Q.page(st.pos) : Q.page(st.pos) + '-' + Q.page(t.to - 1)) + (part > 0 ? P('। আজকের অংশের ', '. ', '. ') + N(Math.round(part * 100)) + P('% পড়া হয়েছে।', "% of today's share is read.", '٪ من ورد اليوم.') : '') + '</p>') +
      '<div class="kh-go">' + (finished ? '<button type="button" class="btn btn-ghost" data-open="' + st.pos + '">' + P('আরও পড়ুন', 'Read on', 'تابع القراءة') + '</button>' : '<button type="button" class="btn btn-primary" data-kh="done">' + P('আজকের অংশ পড়েছি', "I have read today's share", 'قرأت ورد اليوم') + '</button><button type="button" class="btn btn-ghost" data-open="' + st.pos + '">' + P('এখান থেকে পড়ুন', 'Read from here', 'اقرأ من هنا') + '</button>') + (st.prev ? '<button type="button" class="btn btn-ghost" data-kh="undo">' + P('শেষ চিহ্ন ফেরত নিন', 'Undo the last mark', 'تراجع') + '</button>' : '') + '</div></div>' +
      '<form class="tool" id="khMark"><h3>' + P('অন্য কোথাও পর্যন্ত পড়েছেন?', 'Stopped somewhere else?', 'توقفت في موضع آخر؟') + '</h3><p class="note">' + P('যে আয়াত পর্যন্ত পড়া শেষ হয়েছে, সেটি লিখুন।', 'Enter the last ayah you have read.', 'اكتب آخر آية قرأتها.') + '</p><div class="fields"><label class="field"><span>' + P('সূরা', 'Surah', 'السورة') + '</span><select id="khMs">' + Q.surahOptions(mark.s) + '</select></label><label class="field"><span>' + P('আয়াত', 'Ayah', 'الآية') + '</span><input id="khMa" inputmode="numeric" autocomplete="off" value="' + N(mark.a) + '"></label></div><div class="kh-go"><button type="submit" class="btn btn-ghost">' + P('এই পর্যন্ত পড়েছি', 'I have read up to here', 'قرأت إلى هنا') + '</button></div></form>' +
      (editing || left < 0 ? setup(true) : '') + '</div>' +
      '<div class="tool-side"><div class="tool"><h3>' + P('এই খতম', 'This reading', 'هذه الختمة') + '</h3><p class="big">' + N(Math.floor(done / 604 * 100)) + '%</p><div class="bar"><i style="width:' + done / 604 * 100 + '%"></i></div><ul class="rows"><li><span>' + P('পড়া হয়েছে', 'Read', 'المقروء') + '</span><b>' + N(Math.floor(done)) + ' / ' + N(604) + P(' পৃষ্ঠা', ' pages', ' صفحة') + '</b></li><li><span>' + P('শেষ করার তারিখ', 'Finishing day', 'تاريخ الختم') + '</span><b>' + Q.fullDate(st.goal) + '</b></li>' + (left >= 0 ? '<li><span>' + P('বাকি', 'Left', 'المتبقي') + '</span><b>' + (left ? N(left) + P(' দিন', left === 1 ? ' day' : ' days', ' يومًا') : P('আজই শেষ দিন', 'today is the last day', 'اليوم هو الأخير')) + '</b></li>' : '') + (st.done.length ? '<li><span>' + P('আগে সম্পন্ন খতম', 'Completed before', 'ختمات سابقة') + '</span><b>' + N(st.done.length) + '</b></li>' : '') + '</ul>' +
      '<p class="kh-days-t">' + P('গত ১৪ দিনের পড়া', 'The last 14 days', 'آخر ١٤ يومًا') + '</p><div class="kh-days">' + days + '</div>' + (editing || left < 0 ? '' : '<div class="kh-go"><button type="button" class="btn btn-ghost" data-kh="edit">' + P('তারিখ বদলান', 'Change the date', 'تغيير التاريخ') + '</button></div>') + '</div>' +
      '<div class="tool"><h3>' + P('৩০ পারা', 'The 30 juz', 'الأجزاء الثلاثون') + '</h3><p class="note">' + P('পারায় চাপলে সেখান থেকে পড়া শুরু হয়।', 'Tap a juz to open it.', 'اضغط على الجزء لفتحه.') + '</p><div class="juz kh-juz">' + grid + '</div></div></div></div>' + foot(true);
  }
  function foot(run) {
    return '<p class="note">' + P('পৃষ্ঠার হিসাব ৬০৪ পৃষ্ঠার মদিনা মুসহাফ ধরে। আপনার কুরআনে পৃষ্ঠা আলাদা হলে সূরা ও আয়াতের নম্বর দেখে পড়ুন। কোনো দিন কম পড়া হলে বাকি দিনগুলোতে নিজে থেকেই ভাগ হয়ে যায়।', 'Pages follow the 604-page Madinah mushaf. If yours differs, go by the surah and ayah numbers. If you read less one day, the rest is spread over the days that are left.', 'الصفحات وفق مصحف المدينة (٦٠٤ صفحات). إن اختلف مصحفك فاعتمد رقم السورة والآية. وما فاتك يوزع على الأيام المتبقية.') + '</p>' +
      (run ? '<button type="button" class="kh-stop" data-kh="stop">' + P('এই খতম বাদ দিয়ে নতুন করে শুরু করুন', 'Drop this reading and start again', 'إلغاء هذه الختمة والبدء من جديد') + '</button>' : '');
  }
  function finished() {
    var d = st.done[st.done.length - 1] || {};
    return '<div class="tool kh-today"><p class="big">' + P('আলহামদুলিল্লাহ, খতম সম্পন্ন হয়েছে', 'Alhamdulillah, you have completed the Quran', 'الحمد لله، أتممت ختم القرآن') + '</p><p class="note">' + (d.start ? Q.fullDate(d.start) + P(' থেকে ', ' to ', ' إلى ') + Q.fullDate(d.end) : '') + P('। মোট সম্পন্ন খতম: ', '. Completed in all: ', '. مجموع الختمات: ') + N(st.done.length) + '</p><div class="kh-go"><button type="button" class="btn btn-ghost" data-kh="undo">' + P('শেষ চিহ্ন ফেরত নিন', 'Undo the last mark', 'تراجع') + '</button></div></div>' + setup(false) + foot(false);
  }
  function draw() {
    load();
    root.innerHTML = !st.goal ? setup(false) + (st.done.length ? '<p class="note">' + P('আগে সম্পন্ন খতম: ', 'Completed before: ', 'ختمات سابقة: ') + N(st.done.length) + '</p>' : '') + foot(false) : st.pos >= Q.ALL ? finished() : running();
    preview();
  }

  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-open')) return void Q.open(Math.min(Q.ALL - 1, Number(b.getAttribute('data-open'))));
    if (b.hasAttribute('data-days')) { var n = Number(b.getAttribute('data-days')); form.days = n; root.querySelector('#khGoal').value = Q.addDays(Q.today(), n - 1); root.querySelectorAll('[data-days]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); return preview(); }
    var k = b.getAttribute('data-kh');
    if (k === 'done') { move(today().to); var h = root.querySelector('.kh-range,.big'); h && h.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    else if (k === 'undo' && st.prev) { var d = Q.today(); if (st.pos >= Q.ALL) st.done.pop(); st.pos = st.prev.pos; if (st.prev.log) st.log[d] = st.prev.log; else delete st.log[d]; delete st.prev; if (st.day && st.pos < st.day.from) delete st.day; save(); draw(); }
    else if (k === 'edit' || k === 'cancel') { editing = k === 'edit'; form = null; draw(); var f = root.querySelector('#khForm'); f && f.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    else if (k === 'stop') { // asks once more on the button itself
      if (!b._sure) { b._sure = true; b.textContent = P('নিশ্চিত? আবার চাপলে এই খতমের হিসাব মুছে যাবে', 'Sure? Press again to erase the record of this reading', 'متأكد؟ اضغط مرة أخرى لحذف هذه الختمة'); return; }
      st = { done: st.done, log: {} }; form = null; editing = false; save(); draw(); window.scrollTo({ top: 0 });
    }
  });
  root.addEventListener('input', function (e) {
    if (!e.target.closest('#khForm')) return;
    if (e.target.id === 'khGoal') { form.days = 0; form.goal = e.target.value; root.querySelectorAll('[data-days]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); }
    if (e.target.id === 'khS') { form.s = Number(e.target.value); form.a = 1; root.querySelector('#khA').value = N(1); }
    if (e.target.id === 'khA') form.a = Q.number(e.target);
    preview();
  });
  root.addEventListener('submit', function (e) {
    e.preventDefault();
    if (e.target.id === 'khMark') {
      var s = Number(root.querySelector('#khMs').value), a = Q.number(root.querySelector('#khMa'));
      if (!a || a > SURAHS[s - 1].ayahs) return showToast(P('এই সূরায় আয়াত আছে ', 'Ayahs in this surah: ', 'عدد آيات السورة: ') + N(SURAHS[s - 1].ayahs) + P('টি', '', ''));
      var x = Q.index(s, a) + 1; if (x !== st.pos) move(x); return showToast(P('সংরক্ষণ হয়েছে', 'Saved', 'تم الحفظ'));
    }
    var goal = root.querySelector('#khGoal').value, d = Q.today(); if (!goal || goal < d) return preview();
    if (root.querySelector('#khS')) { var pos = startPos(); if (pos < 0) return preview(); st = { start: d, goal: goal, from: pos, pos: pos, log: {}, done: st.done }; }
    else { st.goal = goal; }
    form = null; editing = false; save(); draw(); LOIPages.show(root);
  });
  root.addEventListener('change', function (e) { if (e.target.id === 'khMs') root.querySelector('#khMa').value = N(SURAHS[e.target.value - 1].ayahs); });
  Q.watch('khatm', draw);
})();
