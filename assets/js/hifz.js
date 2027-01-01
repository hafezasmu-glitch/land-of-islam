// Hifz planner: keeps what the visitor has memorised in small portions and says which are due for revision today.
(function () {
  'use strict';
  var P = LOI.pick, N = LOI.digits, Q = LOIMushaf, KEY = 'loi_hifz', root = document.getElementById('hifzRoot');
  if (!root) return;
  // Days until the next revision. A portion moves one step up when it goes well and back to the start when it is forgotten.
  var STEP = [1, 2, 4, 7, 14, 30, 60], SHOW = 6, all, more = false, old = false, undo = null;
  // all: {"112:1-4": {n: step, due, add, at}}
  function load() { all = LOI.load(KEY, {}); }
  function save() { Q.keep(KEY, all); }
  function part(id) { var m = id.split(/[:-]/).map(Number); return { id: id, s: m[0], a: m[1], b: m[2], from: Q.index(m[0], m[1]), to: Q.index(m[0], m[2]), v: all[id] }; }
  function parts() { return Object.keys(all).filter(function (k) { return /^\d+:\d+-\d+$/.test(k); }).map(part).sort(function (x, y) { return x.from - y.from; }); }
  function days(n) { return N(n) + P(' দিন', n === 1 ? ' day' : ' days', ' يومًا'); }
  function count(n) { return N(n) + P(' আয়াত', n === 1 ? ' ayah' : ' ayahs', ' آية'); }

  // The ayahs after the last ones added; someone new starts at An-Naba, the beginning of juz 30.
  function next(list) {
    var l = list.slice().sort(function (x, y) { return (y.v.ts || 0) - (x.v.ts || 0) || y.from - x.from; })[0]; if (!l) return { s: 78, a: 1, b: 5 };
    var x = Q.index(l.s, l.b) + 1, k = 0, hit;
    while (k++ <= list.length && (hit = list.filter(function (p) { return p.from <= x % Q.ALL && x % Q.ALL <= p.to; })[0])) x = hit.to + 1;
    var n = Q.at(x % Q.ALL), s = n.s, a = n.a;
    return { s: s, a: a, b: Math.min(SURAHS[s - 1].ayahs, a + Math.max(1, l.b - l.a + 1) - 1) };
  }
  // A long range is cut where the pages of the mushaf end, so that each revision stays short.
  function cut(s, a, b) {
    var out = [], from = Q.index(s, a), to = Q.index(s, b), x = from;
    while (x <= to) { var end = Math.min(to, Q.pageStart(Q.page(x) + 1) - 1); out.push([Q.at(x).a, Q.at(end).a]); x = end + 1; }
    return out;
  }

  function row(p) {
    return '<li class="hz-row"><div><b>' + Q.range(p.from, p.to) + '</b><small>' + count(p.b - p.a + 1) + ', ' + P('পৃষ্ঠা ', 'page ', 'صفحة ') + N(Q.page(p.from)) + '</small></div><button type="button" class="btn btn-ghost" data-open="' + p.from + '">' + P('মিলিয়ে দেখুন', 'Check the text', 'راجع النص') + '</button>' +
      '<div class="hz-how" role="group" aria-label="' + P('কেমন হলো?', 'How did it go?', 'كيف كانت المراجعة؟') + '">' + [['good', P('ঠিক হয়েছে', 'Went well', 'متقن')], ['weak', P('কিছু ভুল হয়েছে', 'Some mistakes', 'بعض الأخطاء')], ['lost', P('মনে নেই', 'Forgotten', 'نسيته')]].map(function (g) { return '<button type="button" class="hz-' + g[0] + '" data-g="' + g[0] + '" data-id="' + p.id + '">' + g[1] + '</button>'; }).join('') + '</div></li>';
  }
  function draw() {
    load();
    var d = Q.today(), list = parts(), due = list.filter(function (p) { return p.v.due <= d; }).sort(function (x, y) { return x.v.due < y.v.due ? -1 : x.v.due > y.v.due ? 1 : x.from - y.from; });
    var ay = list.reduce(function (n, p) { return n + p.b - p.a + 1; }, 0), nx = next(list), week = '', max = 1, i, c = [];
    for (i = 1; i <= 7; i++) { var x = Q.addDays(d, i); c.push([x, list.filter(function (p) { return p.v.due === x; }).length]); max = Math.max(max, c[i - 1][1]); }
    week = c.map(function (w) { return '<li><b>' + N(w[1]) + '</b><i style="height:' + Math.round(w[1] / max * 56 + 3) + 'px"></i><span>' + LOIHijri.greg(Date.parse(w[0]), { weekday: 'short', day: undefined, month: undefined, year: undefined }) + '</span></li>'; }).join('');
    var doneToday = list.filter(function (p) { return p.v.at === d && p.v.due > d; }).length, groups = {};
    list.forEach(function (p) { (groups[p.s] = groups[p.s] || []).push(p); });
    var add = '<form class="tool" id="hzAdd"><h3>' + (list.length ? P('নতুন অংশ যোগ করুন', 'Add a portion', 'أضف مقطعًا') : P('প্রথম অংশ যোগ করুন', 'Add your first portion', 'أضف أول مقطع')) + '</h3><div class="seg" role="group"><button type="button" data-old="0" aria-pressed="' + !old + '">' + P('নতুন মুখস্থ করেছি', 'Just memorised', 'حفظ جديد') + '</button><button type="button" data-old="1" aria-pressed="' + old + '">' + P('আগে থেকেই মুখস্থ', 'Known already', 'محفوظ من قبل') + '</button></div>' +
      '<div class="fields hz-fields"><label class="field"><span>' + P('সূরা', 'Surah', 'السورة') + '</span><select id="hzS">' + Q.surahOptions(nx.s) + '</select></label><label class="field"><span>' + P('আয়াত থেকে', 'From ayah', 'من آية') + '</span><input id="hzA" inputmode="numeric" autocomplete="off" value="' + N(nx.a) + '"></label><label class="field"><span>' + P('আয়াত পর্যন্ত', 'To ayah', 'إلى آية') + '</span><input id="hzB" inputmode="numeric" autocomplete="off" value="' + N(nx.b) + '"></label></div>' +
      '<div class="kh-go"><button type="submit" class="btn btn-primary">' + P('রিভিশনে যোগ করুন', 'Add to revision', 'أضف إلى المراجعة') + '</button><button type="button" class="btn btn-ghost" id="hzWhole">' + P('পুরো সূরা', 'Whole surah', 'السورة كاملة') + '</button><button type="button" class="btn btn-ghost" id="hzRead">' + P('পড়ুন ও শুনুন', 'Read and listen', 'اقرأ واستمع') + '</button></div><p class="note">' + P('নতুন অংশ আগামীকাল থেকে রিভিশনে আসবে। বড় অংশ পৃষ্ঠা ধরে ছোট ভাগ হয়ে যায়।', 'A new portion comes up for revision tomorrow. Long ones are split by page.', 'يظهر المقطع الجديد للمراجعة غدًا، ويُقسم الطويل حسب الصفحات.') + '</p></form>';
    var now = '<div class="tool kh-today"><p class="kh-when">' + Q.date(d) + '</p>' + (!list.length ? '<h3 class="kh-range">' + P('যা মুখস্থ করেছেন তা যোগ করুন', 'Add what you have memorised', 'أضف ما حفظته') + '</h3><p class="note">' + P('এরপর কোন দিন কোন অংশ রিভিশন করতে হবে, এই পাতা তা মনে করিয়ে দেবে। ভালো মনে থাকলে রিভিশনের ব্যবধান বাড়ে, ভুলে গেলে আবার কাছাকাছি আসে।', 'This page then tells you what to revise each day. Portions you know well come up less often, forgotten ones come back soon.', 'ستخبرك هذه الصفحة بما تراجعه كل يوم. يتباعد ما أتقنته ويقترب ما نسيته.') + '</p>'
      : !due.length ? '<h3 class="kh-range">' + P('আজকের রিভিশন শেষ', "Today's revision is done", 'انتهت مراجعة اليوم') + '</h3><p class="note">' + (c[0][1] ? P('আগামীকাল রিভিশন আছে ', 'Portions due tomorrow: ', 'مقاطع الغد: ') + N(c[0][1]) + P('টি অংশের।', '.', '.') : P('আগামীকাল কোনো রিভিশন নেই।', 'Nothing is due tomorrow.', 'لا مراجعة غدًا.')) + '</p>'
      : '<h3 class="kh-range">' + P('আজ রিভিশন: ', 'To revise today: ', 'مراجعة اليوم: ') + N(due.length) + P('টি অংশ', due.length === 1 ? ' portion' : ' portions', ' مقطع') + '</h3><p class="note">' + P('না দেখে তিলাওয়াত করুন, তারপর মিলিয়ে দেখে জানান কেমন হলো।', 'Recite from memory, check the text, then say how it went.', 'اقرأ من حفظك ثم راجع النص واختر النتيجة.') + '</p><ul class="hz-list">' + due.slice(0, more ? 999 : SHOW).map(row).join('') + '</ul>' + (due.length > SHOW && !more ? '<button type="button" class="btn btn-ghost" id="hzMore">' + P('আরও ', 'Show ', 'عرض ') + N(due.length - SHOW) + P('টি দেখুন', ' more', ' أخرى') + '</button>' : '')) +
      (undo ? '<div class="kh-go"><button type="button" class="btn btn-ghost" id="hzUndo">' + P('শেষ উত্তর ফেরত নিন', 'Undo the last answer', 'تراجع') + '</button></div>' : '') + '</div>';
    var side = !list.length ? '' : '<div class="tool-side"><div class="tool"><h3>' + P('মোট মুখস্থ', 'Memorised', 'مجموع الحفظ') + '</h3><p class="big">' + N(ay) + '<small> / ' + N(Q.ALL) + P(' আয়াত', ' ayahs', ' آية') + '</small></p><div class="bar"><i style="width:' + ay / Q.ALL * 100 + '%"></i></div><ul class="rows"><li><span>' + P('অংশ', 'Portions', 'المقاطع') + '</span><b>' + N(list.length) + '</b></li><li><span>' + P('পাকা হয়েছে', 'Firm', 'راسخ') + '<small>' + P('রিভিশনের ব্যবধান ১৪ দিন বা বেশি', 'revised every 14 days or less often', 'تُراجع كل ١٤ يومًا أو أكثر') + '</small></span><b>' + N(list.filter(function (p) { return STEP[p.v.n] >= 14; }).length) + '</b></li><li><span>' + P('আজ রিভিশন হয়েছে', 'Revised today', 'روجع اليوم') + '</span><b>' + N(doneToday) + '</b></li></ul></div>' +
      '<div class="tool"><h3>' + P('আগামী ৭ দিনের রিভিশন', 'Revision in the next 7 days', 'مراجعة الأيام السبعة') + '</h3><ul class="hz-week">' + week + '</ul></div></div>';
    var mine = !list.length ? '' : '<details class="tool" id="hzMine"><summary>' + P('যা যা মুখস্থ আছে', 'Everything you have memorised', 'كل ما حفظته') + '</summary>' + Object.keys(groups).sort(function (x, y) { return x - y; }).map(function (s) {
      return '<h3>' + LOI.esc(Q.name(Number(s))) + '</h3><ul class="rows">' + groups[s].map(function (p) { return '<li><span>' + P('আয়াত ', 'Ayah ', 'آية ') + N(p.a === p.b ? p.a : p.a + '-' + p.b) + '<small>' + P('পরের রিভিশন: ', 'Next revision: ', 'المراجعة القادمة: ') + (p.v.due <= d ? P('আজ', 'today', 'اليوم') : LOIHijri.greg(Date.parse(p.v.due), { year: undefined })) + '</small></span><button type="button" class="btn btn-ghost" data-del="' + p.id + '">' + P('বাদ দিন', 'Remove', 'حذف') + '</button></li>'; }).join('') + '</ul>'; }).join('') + '</details>';
    var was = root.querySelector('#hzMine'), isOpen = was && was.open;
    root.innerHTML = (list.length ? '<div class="tool-grid"><div>' + now + add + mine + '</div>' + side + '</div>' : now + add) +
      '<p class="note">' + P('রিভিশনের ব্যবধান: ', 'Gaps between revisions: ', 'الفواصل بين المراجعات: ') + STEP.map(function (n) { return N(n); }).join(', ') + P(' দিন। এটি মনে রাখার একটি সাধারণ হিসাব, শরিয়তের নিয়ম নয়। উচ্চারণ ও তাজবীদ একজন শিক্ষকের কাছে শুনিয়ে নিন।', ' days. This is a common memory method, not a religious rule. Recite to a teacher to correct pronunciation and tajweed.', ' يومًا. هذه طريقة عامة للتذكر وليست حكمًا شرعيًا. اعرض قراءتك على معلم.') + '</p>';
    if (isOpen && list.length) root.querySelector('#hzMine').open = true;
  }
  function grade(id, g) {
    var v = all[id], d = Q.today(); if (!v) return;
    undo = { id: id, v: Object.assign({}, v) };
    var n = g === 'good' ? Math.min(STEP.length - 1, v.n + 1) : g === 'lost' ? 0 : v.n;
    all[id] = Object.assign({}, v, { n: n, at: d, due: Q.addDays(d, g === 'weak' ? Math.max(1, Math.floor(STEP[n] / 2)) : STEP[n]) });
    save(); draw();
    showToast(P('আবার আসবে ', 'Comes back in ', 'تعود بعد ') + days(Q.between(d, all[id].due)) + P(' পরে', '', ''));
  }
  function range() {
    var s = Number(root.querySelector('#hzS').value), a = Q.number(root.querySelector('#hzA')), b = Q.number(root.querySelector('#hzB')), n = SURAHS[s - 1].ayahs;
    if (!a || !b || a > b || b > n) { showToast(P('আয়াতের নম্বর ঠিক করুন। এই সূরায় আয়াত আছে ', 'Check the ayah numbers. Ayahs in this surah: ', 'تحقق من أرقام الآيات. عدد آيات السورة: ') + N(n) + P('টি', '', '')); return null; }
    return { s: s, a: a, b: b };
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-open')) return void Q.open(Number(b.getAttribute('data-open')));
    if (b.hasAttribute('data-g')) return grade(b.getAttribute('data-id'), b.getAttribute('data-g'));
    if (b.hasAttribute('data-old')) { old = b.getAttribute('data-old') === '1'; root.querySelectorAll('[data-old]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); return; }
    if (b.id === 'hzMore') { more = true; return draw(); }
    if (b.id === 'hzUndo' && undo) { if (undo.v) all[undo.id] = undo.v; undo = null; save(); return draw(); }
    if (b.id === 'hzWhole') { root.querySelector('#hzA').value = N(1); root.querySelector('#hzB').value = N(SURAHS[root.querySelector('#hzS').value - 1].ayahs); return; }
    if (b.id === 'hzRead') { var r = range(); return void (r && Q.open(Q.index(r.s, r.a))); }
    if (b.hasAttribute('data-del')) {
      var id = b.getAttribute('data-del');
      if (!b._sure) { b._sure = true; b.textContent = P('নিশ্চিত? আবার চাপুন', 'Sure? Press again', 'متأكد؟ اضغط ثانية'); return; }
      undo = { id: id, v: all[id] }; delete all[id]; save(); draw();
    }
  });
  root.addEventListener('change', function (e) { if (e.target.id === 'hzS') { root.querySelector('#hzA').value = N(1); root.querySelector('#hzB').value = N(Math.min(5, SURAHS[e.target.value - 1].ayahs)); } });
  root.addEventListener('submit', function (e) {
    e.preventDefault(); var r = range(); if (!r) return;
    if (parts().some(function (p) { return p.s === r.s && p.a <= r.b && r.a <= p.b; })) return showToast(P('এই আয়াতগুলোর কিছু আগেই যোগ করা আছে', 'Some of these ayahs are already added', 'بعض هذه الآيات مضاف من قبل'));
    var d = Q.today(), list = cut(r.s, r.a, r.b), known = old ? Object.keys(all).filter(function (k) { return all[k].add === d && all[k].old; }).length : 0;
    // What was known before is checked a few portions a day, not all at once.
    list.forEach(function (x, i) { all[r.s + ':' + x[0] + '-' + x[1]] = old ? { n: 3, due: Q.addDays(d, Math.floor((known + i) / 5)), add: d, ts: Date.now() + i, old: 1 } : { n: 0, due: Q.addDays(d, 1), add: d, ts: Date.now() + i }; });
    undo = null; save(); draw(); showToast(P('যোগ হয়েছে', 'Added', 'تمت الإضافة'));
  });
  Q.watch('hifz', draw);
})();
