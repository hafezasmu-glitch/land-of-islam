// Hijri dates, the calendar page and the Ramadan planner. Bangladesh, India and Pakistan go by their own sighting, so the month
// start is worked out from when the crescent can be seen there (moon.js); other places use the Umm al-Qura calendar.
window.LOIHijri = (function () {
  'use strict';
  var MONTHS = [['মুহাররম', 'Muharram', 'محرم'], ['সফর', 'Safar', 'صفر'], ['রবিউল আউয়াল', 'Rabi al-Awwal', 'ربيع الأول'], ['রবিউস সানি', 'Rabi al-Thani', 'ربيع الآخر'],
    ['জমাদিউল আউয়াল', 'Jumada al-Ula', 'جمادى الأولى'], ['জমাদিউস সানি', 'Jumada al-Akhirah', 'جمادى الآخرة'], ['রজব', 'Rajab', 'رجب'], ['শাবান', 'Shaban', 'شعبان'],
    ['রমজান', 'Ramadan', 'رمضان'], ['শাওয়াল', 'Shawwal', 'شوال'], ['জিলকদ', 'Dhul Qadah', 'ذو القعدة'], ['জিলহজ', 'Dhul Hijjah', 'ذو الحجة']];
  var DAYS = [['মুহাররমের ১ তারিখ: হিজরি নববর্ষ', 'Hijri new year', 'رأس السنة الهجرية', 1, 1], ['আশুরা', 'Ashura', 'عاشوراء', 1, 10], ['রমজান শুরু', 'Ramadan begins', 'بداية رمضان', 9, 1],
    ['ঈদুল ফিতর', 'Eid al-Fitr', 'عيد الفطر', 10, 1], ['আরাফার দিন', 'Day of Arafah', 'يوم عرفة', 12, 9], ['ঈদুল আযহা', 'Eid al-Adha', 'عيد الأضحى', 12, 10]];
  var fmt = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { timeZone: 'UTC', year: 'numeric', month: 'numeric', day: 'numeric' });
  var P = LOI.pick, N = LOI.digits, DAY = 864e5;
  var SIGHT = { 'Asia/Dhaka': [23.81, 90.41], 'Asia/Kolkata': [28.61, 77.21], 'Asia/Kathmandu': [28.61, 77.21], 'Asia/Karachi': [24.86, 67.0] };
  var SEEN = .23; // matches all 30 month starts announced in Bangladesh from 2022 to 2026 that were checked
  var starts = {};
  function spot() { return SIGHT[LOITimes.settings.place.tz] || null; }
  function offset() { return LOI.load('loi_hijri_shift', 0); }
  function utc(y, m, d) { return Date.UTC(y, m - 1, d); }
  function umm(ms) { var o = {}; fmt.formatToParts(new Date(ms)).forEach(function (p) { o[p.type] = parseInt(p.value, 10); }); return { y: o.year, m: o.month, d: o.day }; }
  // First day of a month, counted as n = year * 12 + month - 1.
  function ummStart(n) {
    var guess = Date.UTC(622, 6, 19) + Math.round((Math.floor(n / 12) - 1) * 354.36707 + (n % 12) * 29.53059) * DAY;
    for (var i = 0; i < 4; i++) { var h = umm(guess), off = (n - h.y * 12 - h.m + 1) * 29.53 - (h.d - 1); if (Math.abs(off) < .5) return guess; guess += Math.round(off) * DAY; }
    for (i = -3; i < 4; i++) { h = umm(guess + i * DAY); if (h.d === 1 && h.y * 12 + h.m - 1 === n) return guess + i * DAY; }
    return null;
  }
  function seen(n, at) {
    var u = ummStart(n), eve = Math.floor(LOIMoon.conjunction(u - DAY) / DAY) * DAY;
    for (var i = 0; i < 4; i++, eve += DAY) if (LOIMoon.q(eve, at[0], at[1]) > SEEN) break;
    return eve + DAY;
  }
  function start(n) {
    var at = spot(), id = (at ? at.join() : 'u') + n; if (starts[id]) return starts[id];
    return (starts[id] = at ? Math.min(seen(n, at), seen(n - 1, at) + 30 * DAY) : ummStart(n));
  }
  function ofMs(ms) {
    var x = ms + offset() * DAY, h = umm(x), n = h.y * 12 + h.m;
    while (start(n) > x) n--;
    return { y: Math.floor(n / 12), m: n % 12 + 1, d: Math.round((x - start(n)) / DAY) + 1 };
  }
  function toMs(y, m, d) {
    var n = y * 12 + m - 1, a = start(n); if (!a || d < 1 || a + (d - 1) * DAY >= start(n + 1)) return null;
    return a + (d - 1 - offset()) * DAY;
  }
  function todayMs() { var t = LOITimes.dayAt(); return utc(t.y, t.m, t.d); }
  function month(m) { return P.apply(null, MONTHS[m - 1]); }
  function text(h) { return N(h.d) + ' ' + month(h.m) + ' ' + N(h.y) + P(' হিজরি', ' AH', ' هـ'); }
  function greg(ms, o) { return new Intl.DateTimeFormat(LOI.locale(), Object.assign({ timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }, o || {})).format(new Date(ms)); }
  // Bangla calendar of Bangladesh (Bangla Academy, as revised in 2019): 14 April is 1 Boishakh.
  var BN = ['বৈশাখ', 'জ্যৈষ্ঠ', 'আষাঢ়', 'শ্রাবণ', 'ভাদ্র', 'আশ্বিন', 'কার্তিক', 'অগ্রহায়ণ', 'পৌষ', 'মাঘ', 'ফাল্গুন', 'চৈত্র'];
  function bangla(ms) {
    var y = new Date(ms).getUTCFullYear(); if (ms < utc(y, 4, 14)) y--;
    var d = Math.round((ms - utc(y, 4, 14)) / DAY), leap = utc(y + 1, 3, 1) - utc(y + 1, 2, 28) > DAY, len = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, leap ? 30 : 29, 30], i = 0;
    while (d >= len[i]) d -= len[i++];
    return N(d + 1) + ' ' + BN[i] + ' ' + N(y - 593) + ' বঙ্গাব্দ';
  }
  // The Hijri day begins at sunset; the date on the page is the one for the daytime.
  function tonight() {
    var t = LOITimes.day(0), after = LOITimes.clock() >= +t.maghrib, h = ofMs(todayMs() + DAY);
    return after ? P('মাগরিব থেকে শুরু হয়েছে ', 'Since Maghrib it is ', 'بدأ منذ المغرب ') + text(h) : P('আজ মাগরিবে শুরু হবে ', 'At Maghrib today begins ', 'يبدأ عند المغرب ') + text(h);
  }
  function iso(ms) { return new Date(ms).toISOString().slice(0, 10); }

  /* ---------- Calendar page ---------- */
  var view = null, sel = null;
  function monthDays(y, m) { var a = toMs(y, m, 1), b = m === 12 ? toMs(y + 1, 1, 1) : toMs(y, m + 1, 1); return { start: a, n: Math.round((b - a) / DAY) }; }
  function calendar() {
    var root = document.getElementById('calendarRoot'), now = todayMs(), h = ofMs(now); if (!root) return;
    if (!view) view = { y: h.y, m: h.m };
    var md = monthDays(view.y, view.m), lead = new Date(md.start).getUTCDay(), cells = '', i;
    for (i = 0; i < 7; i++) cells += '<div class="cal-wd">' + greg(Date.UTC(2023, 0, 1 + i), { weekday: 'short', day: undefined, month: undefined, year: undefined }) + '</div>';
    for (i = 0; i < lead; i++) cells += '<div></div>';
    for (i = 1; i <= md.n; i++) {
      var ms = md.start + (i - 1) * DAY, ev = DAYS.find(function (e) { return e[3] === view.m && e[4] === i; });
      cells += '<button type="button" data-ms="' + ms + '" class="cal-day' + (ms === now ? ' is-today' : '') + (ev ? ' is-event' : '') + (sel === ms ? ' is-sel' : '') + '"><b>' + N(i) + '</b><small>' + greg(ms, { month: 'short', year: undefined }) + '</small>' + (ev ? '<em>' + P.apply(null, ev) + '</em>' : '') + '</button>';
    }
    var next = DAYS.map(function (e) { var ms = toMs(h.y, e[3], e[4]); if (ms < now) ms = toMs(h.y + 1, e[3], e[4]); return { e: e, ms: ms }; }).sort(function (a, b) { return a.ms - b.ms; });
    root.innerHTML = '<div class="cal-now"><p>' + P('আজ', 'Today', 'اليوم') + '</p><strong>' + text(h) + '</strong><span>' + greg(now, { weekday: 'long' }) + (LOI.lang() === 'bn' && spot() ? '<br>' + bangla(now) : '') + '</span><small>' + tonight() + '</small></div>' +
      '<div class="tool-grid"><div class="tool cal"><div class="cal-head"><button type="button" class="icon-btn" data-go="-1" aria-label="' + P('আগের মাস', 'Previous month', 'الشهر السابق') + '">' + chev(0) + '</button><h3>' + month(view.m) + ' ' + N(view.y) + '</h3><button type="button" class="icon-btn" data-go="1" aria-label="' + P('পরের মাস', 'Next month', 'الشهر التالي') + '">' + chev(1) + '</button></div><div class="cal-grid">' + cells + '</div></div>' +
      '<div class="tool-side"><div class="tool"><h3>' + P('সামনের বিশেষ দিন (সম্ভাব্য)', 'Coming days (expected)', 'الأيام القادمة (متوقعة)') + '</h3><ul class="rows">' + next.map(function (x) { var left = Math.round((x.ms - now) / DAY); return '<li><span>' + P.apply(null, x.e) + '<small>' + greg(x.ms) + '</small></span><b>' + (left ? N(left) + P(' দিন', ' days', ' يوم') : P('আজ', 'Today', 'اليوم')) + '</b></li>'; }).join('') + '</ul></div>' +
      '<div class="tool"><h3>' + P('তারিখ রূপান্তর', 'Convert a date', 'تحويل التاريخ') + '</h3><label class="field"><span>' + P('ইংরেজি তারিখ', 'Gregorian date', 'التاريخ الميلادي') + '</span><input type="date" id="cvG" min="1900-01-01" max="2070-12-31" value="' + iso(now) + '"></label><p class="cv-out" id="cvH">' + text(h) + '</p>' +
      '<div class="field"><span>' + P('হিজরি তারিখ', 'Hijri date', 'التاريخ الهجري') + '</span><div class="field-row"><input id="cvD" inputmode="numeric" aria-label="' + P('দিন', 'Day', 'اليوم') + '" value="' + N(h.d) + '"><select id="cvM" aria-label="' + P('মাস', 'Month', 'الشهر') + '">' + MONTHS.map(function (x, k) { return '<option value="' + (k + 1) + '"' + (k + 1 === h.m ? ' selected' : '') + '>' + P.apply(null, x) + '</option>'; }).join('') + '</select><input id="cvY" inputmode="numeric" aria-label="' + P('বছর', 'Year', 'السنة') + '" value="' + N(h.y) + '"></div></div><p class="cv-out" id="cvO">' + greg(now) + '</p></div>' +
      '<div class="tool"><label class="field"><span>' + P('চাঁদ দেখার পার্থক্য', 'Moon sighting difference', 'فرق رؤية الهلال') + '</span><select id="hjOff">' + [-2, -1, 0, 1, 2].map(function (v) { return '<option value="' + v + '"' + (v === offset() ? ' selected' : '') + '>' + (v ? (v > 0 ? '+' : '−') + N(Math.abs(v)) + P(' দিন', ' day', ' يوم') : P('হিসাব অনুযায়ী', 'As worked out', 'حسب الحساب')) + '</option>'; }).join('') + '</select></label><p class="note">' + (spot() ? P('আপনার দেশে নতুন চাঁদ কবে দেখা যাবে, তা হিসাব করে মাস শুরু ধরা হয়েছে। সামনের তারিখগুলো সম্ভাব্য। চূড়ান্ত হলো জাতীয় চাঁদ দেখা কমিটির ঘোষণা; না মিললে এখানে এক দিন কমান বা বাড়ান।', 'Months start when the new crescent can be seen in your country, by calculation. Coming dates are expected dates. The national moon sighting committee decides; if it differs, move the date by a day here.', 'تبدأ الشهور بحسب إمكان رؤية الهلال في بلدك. التواريخ القادمة متوقعة، والقرار لإعلان الرؤية الرسمي.') :
        P('উম্মুল কুরা (সৌদি) ক্যালেন্ডার ধরে হিসাব। আপনার দেশের ঘোষণার সাথে না মিললে এখানে এক দিন কমান বা বাড়ান।', 'Based on the Umm al-Qura (Saudi) calendar. If the announcement in your country differs, move it by a day here.', 'حسب تقويم أم القرى. عدّل يومًا إذا اختلف عن إعلان بلدك.')) + '</p></div></div></div>';
    root.querySelectorAll('[data-go]').forEach(function (b) { b.onclick = function () { view.m += Number(b.getAttribute('data-go')); if (view.m < 1) { view.m = 12; view.y--; } if (view.m > 12) { view.m = 1; view.y++; } calendar(); }; });
    var g = root.querySelector('#cvG'), out = root.querySelector('#cvH');
    g.oninput = function () { var v = g.value.split('-').map(Number); if (v.length === 3 && v[0] > 1899) out.textContent = text(ofMs(utc(v[0], v[1], v[2]))); };
    root.querySelectorAll('.cal-day').forEach(function (b) { b.onclick = function () { sel = Number(b.getAttribute('data-ms')); root.querySelectorAll('.is-sel').forEach(function (x) { x.classList.remove('is-sel'); }); b.classList.add('is-sel'); g.value = iso(sel); g.oninput(); }; });
    ['cvD', 'cvM', 'cvY'].forEach(function (id) { root.querySelector('#' + id).oninput = function () {
      var d = parseInt(LOI.latin(root.querySelector('#cvD').value), 10), m = Number(root.querySelector('#cvM').value), y = parseInt(LOI.latin(root.querySelector('#cvY').value), 10), ok = d > 0 && d < 31 && y > 1317 && y < 1500 ? toMs(y, m, d) : null;
      root.querySelector('#cvO').textContent = ok ? greg(ok, { weekday: 'long' }) : P('এই তারিখটি নেই। দিন ও বছর দেখে নিন।', 'There is no such date. Check the day and year.', 'لا يوجد تاريخ كهذا. راجع اليوم والسنة.');
    }; });
    root.querySelector('#hjOff').onchange = function () { LOI.save('loi_hijri_shift', Number(this.value)); view = null; calendar(); ramadan(); };
  }
  function chev(dir) { return '<svg class="li-ic flip" viewBox="0 0 24 24" aria-hidden="true"><path d="' + (dir ? 'm9 6 6 6-6 6' : 'm15 6-6 6 6 6') + '"/></svg>'; }

  /* ---------- Ramadan planner ---------- */
  var DEEDS = [['পাঁচ ওয়াক্ত নামাজ', 'Five prayers', 'الصلوات الخمس'], ['তারাবীহ', 'Tarawih', 'التراويح'], ['কুরআন তিলাওয়াত', 'Quran reading', 'تلاوة القرآن'], ['দান-সদকা', 'Charity', 'الصدقة'], ['যিকির ও ইস্তিগফার', 'Dhikr and istighfar', 'الذكر والاستغفار'], ['দোয়া', 'Dua', 'الدعاء']];
  var rDay = null;
  function ramadan() {
    var root = document.getElementById('ramadanRoot'); if (!root) return;
    var now = todayMs(), h = ofMs(now), y = h.m > 9 ? h.y + 1 : h.y, md = monthDays(y, 9), key = 'loi_ramadan_' + y, st = LOI.load(key, { fast: {}, deeds: {}, juz: {} });
    var left = Math.round((md.start - now) / DAY), today = left <= 0 ? 1 - left : 0;
    if (!rDay || rDay > md.n) rDay = today || 1;
    function save() { if (!LOI.save(key, st)) showToast(P('এই ব্রাউজারে হিসাব সংরক্ষণ করা যাচ্ছে না।', 'This browser does not allow saving.', 'لا يمكن الحفظ في هذا المتصفح.')); }
    function t(i) { var d = new Date(md.start + (i - 1) * DAY); return LOITimes.forDay(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()); }
    var rows = '', i; for (i = 1; i <= md.n; i++) { var x = t(i); rows += '<tr class="' + (i === today ? 'is-today' : '') + '"><td>' + N(i) + '</td><td>' + greg(md.start + (i - 1) * DAY, { month: 'short', year: undefined }) + ' <small>' + greg(md.start + (i - 1) * DAY, { weekday: 'short', day: undefined, month: undefined, year: undefined }) + '</small></td><td>' + LOITimes.fmt(x.suhoor) + '</td><td>' + LOITimes.fmt(x.maghrib) + '</td><td><input type="checkbox" data-fast="' + i + '"' + (st.fast[i] ? ' checked' : '') + ' aria-label="' + P('রোজা', 'Fast', 'صيام') + ' ' + N(i) + '"></td></tr>'; }
    var fasts = Object.keys(st.fast).filter(function (k) { return st.fast[k]; }).length, juz = Object.keys(st.juz).filter(function (k) { return st.juz[k]; }).length, dd = st.deeds[rDay] || {};
    var juzHtml = ''; for (i = 1; i <= 30; i++) juzHtml += '<button type="button" data-juz="' + i + '" aria-pressed="' + !!st.juz[i] + '">' + N(i) + '</button>';
    root.innerHTML = '<div class="cal-now"><p>' + month(9) + ' ' + N(y) + '</p><strong>' + (today ? P('আজ রমজানের ', 'Ramadan day ', 'اليوم ') + N(today) + P(' তারিখ', '', ' من رمضان') : P('রমজান আসতে ', '', 'بقي ') + N(left) + P(' দিন বাকি', ' days until Ramadan', ' يومًا على رمضان')) + '</strong><span>' + P('সম্ভাব্য শুরু: ', 'Expected start: ', 'البداية المتوقعة: ') + greg(md.start, { weekday: 'long' }) + '</span></div>' +
      '<div class="tool-grid"><div class="tool"><div class="tool-head"><h3>' + P('সাহরি ও ইফতার', 'Suhoor and iftar', 'السحور والإفطار') + ', ' + LOI.esc(LOITimes.placeName()) + '</h3><a href="/prayer">' + P('স্থান বদলান', 'Change place', 'تغيير المكان') + '</a></div><div class="table-wrap"><table class="times"><thead><tr><th>' + P('রোজা', 'Day', 'اليوم') + '</th><th>' + P('তারিখ', 'Date', 'التاريخ') + '</th><th>' + P('সাহরি শেষ', 'Suhoor ends', 'نهاية السحور') + '</th><th>' + P('ইফতার', 'Iftar', 'الإفطار') + '</th><th>' + P('রেখেছি', 'Fasted', 'صمت') + '</th></tr></thead><tbody>' + rows + '</tbody></table></div><p class="note">' + P('সাহরির সময় ফজরের শুরু এবং ইফতারের সময় সূর্যাস্ত ধরে হিসাব করা। বাংলাদেশে সতর্কতার জন্য সাহরি ১ মিনিট আগে ও ইফতার ২ মিনিট পরে ধরা হয়েছে। স্থানীয় মসজিদের সময়সূচির সাথে মিলিয়ে নিন।', 'Suhoor ends at the start of Fajr and iftar is at sunset. In Bangladesh suhoor ends 1 minute earlier and iftar is 2 minutes later, as a precaution. Check with the timetable of your local mosque.', 'ينتهي السحور بدخول الفجر والإفطار عند الغروب. راجع تقويم مسجدك.') + '</p></div>' +
      '<div class="tool-side"><div class="tool"><h3>' + P('আপনার রোজা', 'Your fasts', 'صيامك') + '</h3><p class="big">' + N(fasts) + '<small> / ' + N(md.n) + '</small></p><div class="bar"><i style="width:' + (fasts / md.n * 100) + '%"></i></div></div>' +
      '<div class="tool"><div class="tool-head"><h3>' + P('দিনের আমল', 'Deeds of the day', 'أعمال اليوم') + '</h3><select id="rmDay" aria-label="' + P('রোজা', 'Day', 'اليوم') + '">' + Array.from({ length: md.n }, function (_, k) { return '<option value="' + (k + 1) + '"' + (k + 1 === rDay ? ' selected' : '') + '>' + P('রোজা ', 'Day ', 'يوم ') + N(k + 1) + '</option>'; }).join('') + '</select></div>' + DEEDS.map(function (d, k) { return '<label class="check"><input type="checkbox" data-deed="' + k + '"' + (dd[k] ? ' checked' : '') + '><span>' + P.apply(null, d) + '</span></label>'; }).join('') + '</div>' +
      '<div class="tool"><h3>' + P('কুরআন খতম', 'Completing the Quran', 'ختم القرآن') + '</h3><p class="note">' + N(juz) + P(' পারা পড়া হয়েছে। পড়া শেষে পারার নম্বরে চাপুন।', ' juz read. Tap a juz when you finish it.', ' جزءًا. اضغط على الجزء عند إتمامه.') + '</p><div class="juz">' + juzHtml + '</div></div>' +
      '<div class="tool dua-iftar"><h3>' + P('ইফতারের দোয়া', 'Dua at iftar', 'دعاء الإفطار') + '</h3><p class="arabic" lang="ar" dir="rtl">ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ</p><p>' + P('পিপাসা দূরীভূত হয়েছে, শিরা-উপশিরাগুলো সিক্ত হয়েছে এবং ইনশাআল্লাহ প্রতিদানও নির্ধারিত হয়েছে।', 'Thirst has gone, the arteries are moist, and the reward is sure, if Allah wills.', '') + '</p><a href="/hadith?hadith=abudawud:2357" data-had="1">' + P('সুনান আবু দাউদ ২৩৫৭', 'Sunan Abi Dawud 2357', 'سنن أبي داود ٢٣٥٧') + '</a></div></div></div>';
    root.onchange = function (e) {
      var a = e.target; if (a.id === 'rmDay') { rDay = Number(a.value); return ramadan(); }
      if (a.hasAttribute('data-fast')) st.fast[a.getAttribute('data-fast')] = a.checked; else if (a.hasAttribute('data-deed')) { (st.deeds[rDay] = st.deeds[rDay] || {})[a.getAttribute('data-deed')] = a.checked; } else return;
      save(); if (a.hasAttribute('data-fast')) { var top = root.querySelector('.table-wrap').scrollTop; ramadan(); root.querySelector('.table-wrap').scrollTop = top; }
    };
    root.onclick = function (e) { var b = e.target.closest('[data-juz]'); if (b) { st.juz[b.getAttribute('data-juz')] = !st.juz[b.getAttribute('data-juz')]; save(); ramadan(); }
      var a = e.target.closest('[data-had]'); if (a && window.LOIHadith) { e.preventDefault(); LOIPages.go('hadith'); LOIHadith.goTo('abudawud', 2357); } };
    var cur = root.querySelector('tr.is-today'); if (cur) root.querySelector('.table-wrap').scrollTop = cur.offsetTop - 120;
  }
  function draw() { calendar(); ramadan(); }
  draw(); LOI.onLang(draw); LOITimes.onChange(draw); document.addEventListener('loi:data', ramadan);
  return { ofMs: ofMs, toMs: toMs, todayMs: todayMs, text: text, greg: greg, month: month, bangla: bangla };
})();
