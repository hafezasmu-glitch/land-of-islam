// The visitor's own page: profile, today's five prayers, what to go on with, and everything saved.
(function () {
  'use strict';
  var P = LOI.pick, N = LOI.digits, T = LOITimes, S = LOISalah, Q = LOIMushaf, root = document.getElementById('dashRoot');
  if (!root) return;
  var sel = null, drawn = '', ways = { google: false, email: false }, sure = '';
  function here() { return LOIPages.current() === 'dashboard'; }
  function weekday(d, o) { return LOIHijri.greg(Date.parse(d), Object.assign({ weekday: 'long', day: undefined, month: undefined, year: undefined }, o || {})); }
  function user() { var s = window.LOIAuth && LOIAuth.getSession(); return s ? s.user : null; }

  /* ---------- Profile ---------- */
  function hero() {
    var p = LOIProfile.get(), u = user(), w = document.documentElement.getAttribute('data-waqt') || 'dhuhr', can = ways.google || ways.email;
    return '<div class="db-hero"><picture class="db-scene"><source media="(max-width:600px)" srcset="/assets/scene/' + w + '-m.webp"><img src="/assets/scene/' + w + '.webp" alt=""></picture><div class="container db-who">' +
      '<div class="db-portrait">' + LOIProfile.picture(p) + '</div><div class="db-id"><p>' + P('আসসালামু আলাইকুম', 'Assalamu alaikum', 'السلام عليكم') + '</p><h1 dir="auto">' + LOI.esc(p.name || P('প্রিয় অতিথি', 'Dear guest', 'ضيفنا الكريم')) + '</h1>' +
      '<p>' + LOIHijri.text(LOIHijri.ofMs(LOIHijri.todayMs())) + '</p>' +
      '<div class="db-act">' + (!u && can ? '<button type="button" class="btn btn-light" data-do="signin">' + P('Google দিয়ে সাইন ইন করুন', 'Sign in with Google', 'سجّل الدخول عبر Google') + '</button>' : '') +
      '<button type="button" class="btn ' + (!u && can ? 'btn-clear' : 'btn-light') + '" data-do="edit">' + (p.name ? P('প্রোফাইল সম্পাদনা', 'Edit profile', 'تعديل الملف الشخصي') : P('নাম ও ছবি দিন', 'Add your name and photo', 'أضف اسمك وصورتك')) + '</button></div></div></div></div>';
  }

  /* ---------- Five prayers: each doorway lights up when it has been prayed ---------- */
  function words() {
    if (sel !== S.today()) return '<h2>' + P(weekday(sel) + 'ের নামাজ', 'Prayers of ' + weekday(sel), 'صلوات ' + weekday(sel)) + '</h2><p>' + P('যা পড়েছেন, সেই দরজায় আলো জ্বালিয়ে রাখুন। ', 'Light the doorways of the prayers you prayed. ', 'أضئ أبواب الصلوات التي صليتها. ') + '<button type="button" class="db-link" data-do="today">' + P('আজকের নামাজে ফিরুন', 'Back to today', 'العودة إلى اليوم') + '</button></p>';
    return '<h2>' + LOI.esc(S.words()) + '</h2><p id="dbLeft"></p>';
  }
  function left() {
    var el = document.getElementById('dbLeft'); if (!el) return;
    var k = S.current(), at = T.clock(), n = T.now();
    el.textContent = k ? P(T.name(k) + ' শেষ হতে বাকি ', T.name(k) + ' ends in ', 'ينتهي وقت ' + T.name(k) + ' بعد ') + T.left(S.span(S.today(), k)[1] - at) : P(T.name(n.next) + ' শুরু হতে বাকি ', T.name(n.next) + ' begins in ', 'يبدأ وقت ' + T.name(n.next) + ' بعد ') + T.left(n.nextAt - at);
  }
  function door(k) {
    var s = S.span(sel, k), at = T.clock(), now = +s[0] <= at && at < +s[1], ahead = at < +s[0], on = S.done(sel, k);
    return '<button type="button" class="db-door' + (now ? ' is-now' : '') + '" data-k="' + k + '" aria-pressed="' + on + '"' + (ahead ? ' disabled' : '') + '><span class="db-arch"><svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span><b>' + T.name(k) + '</b><span>' + T.fmt(s[0]) + '</span><small>' + state(on, ahead) + '</small></button>';
  }
  function state(on, ahead) { return on ? P('পড়েছি', 'Prayed', 'صليت') : ahead ? P('এখনো হয়নি', 'Not yet', 'لم يحن بعد') : P('পড়লে চাপুন', 'Tap when prayed', 'اضغط بعد الصلاة'); }
  function week() {
    var t = S.today(), o = '';
    for (var i = 6; i >= 0; i--) {
      var d = S.add(t, -i), c = S.count(d);
      o += '<li><button type="button" data-day="' + d + '" aria-pressed="' + (d === sel) + '" aria-label="' + LOI.esc(weekday(d, { day: 'numeric', month: 'long' }) + ', ' + P(N(c) + ' ওয়াক্ত', c + ' of 5', N(c) + ' من ٥')) + '"><span>' + (i ? weekday(d, { weekday: 'short' }) : P('আজ', 'Today', 'اليوم')) + '</span><i>' + S.FIVE.map(function (k) { return '<u' + (S.done(d, k) ? ' class="on"' : '') + '></u>'; }).join('') + '</i></button></li>';
    }
    return o;
  }
  function prayers() {
    return '<section class="db-salah" aria-label="' + P('আজকের নামাজ', "Today's prayers", 'صلوات اليوم') + '"><div class="db-words" id="dbWords" aria-live="polite">' + words() + '</div>' +
      '<div class="db-wall">' + S.FIVE.map(door).join('') + '</div><ul class="db-week" id="dbWeek">' + week() + '</ul>' +
      '<p class="db-place">' + P('সময় ' + LOI.esc(T.placeName()) + ' ধরে। ', 'Times for ' + LOI.esc(T.placeName()) + '. ', 'الأوقات لمدينة ' + LOI.esc(T.placeName()) + '. ') + '<a href="/prayer">' + P('এলাকা বদলান', 'Change area', 'تغيير المنطقة') + '</a></p></section>';
  }

  /* ---------- Going on, and saved things ---------- */
  function item(title, text, what, attrs) { return '<li><div><b>' + title + '</b><small>' + text + '</small></div><button type="button" class="btn btn-ghost" ' + attrs + '>' + what + '</button></li>'; }
  function goOn() {
    var o = '', read = P('পড়ুন', 'Read', 'اقرأ'), last = LOI.load('loi_quran_last_read', null), kh = LOI.load('loi_khatm', {}), hz = LOI.load('loi_hifz', {}), d = Q.today();
    if (kh.goal && kh.pos < Q.ALL) o += item(P('কুরআন খতম', 'Quran reading plan', 'ختم القرآن'), N(Math.floor(Q.pagesDone(kh.pos) / 604 * 100)) + P('% পড়া হয়েছে, এবার ', '% read, next is ', '٪ قرأتها، التالي ') + LOI.esc(Q.label(kh.pos)), read, 'data-ayah="' + kh.pos + '"');
    if (last && SURAHS[last.surah - 1]) o += item(P('সর্বশেষ পড়া সূরা', 'Last surah you read', 'آخر سورة قرأتها'), LOI.esc(Q.name(last.surah)), read, 'data-ayah="' + Q.index(last.surah, 1) + '"');
    var due = Object.keys(hz).filter(function (k) { return hz[k] && hz[k].due <= d; }).length;
    if (due) o += item(P('হিফজ রিভিশন', 'Hifz revision', 'مراجعة الحفظ'), P('আজ ' + N(due) + 'টি অংশ বাকি', due + (due === 1 ? ' portion' : ' portions') + ' due today', N(due) + ' مقطع لليوم'), P('রিভিশন করুন', 'Revise', 'راجع'), 'data-go="hifz"');
    var r = LOILearn.mostRecentActivity(), path = r && LOILearn.PATHS.filter(function (p) { return p.id === r.pathId; })[0];
    if (path) o += item(t(path.titleKey), N(LOILearn.pathProgressPct(path)) + P('% শেষ হয়েছে', '% complete', '٪ مكتمل'), P('চালিয়ে যান', 'Continue', 'تابع'), 'data-do="lesson"');
    if (!o) o = item(P('কুরআন দিয়ে শুরু করুন', 'Begin with the Quran', 'ابدأ بالقرآن'), P('যেখানে থামবেন, পরেরবার এখান থেকেই শুরু করতে পারবেন।', 'Next time you can go on from here.', 'يمكنك المتابعة من هنا في المرة القادمة.'), read, 'data-go="quran"') +
      item(P('খতমের পরিকল্পনা করুন', 'Plan a full reading', 'خطط لختمة'), P('প্রতিদিন কতটুকু পড়বেন, ভাগ করে দেওয়া হবে।', 'Get a share to read each day.', 'ورد مقسّم لكل يوم.'), P('পরিকল্পনা', 'Plan', 'خطط'), 'data-go="khatm"');
    return '<section class="db-part"><h2>' + P('যেখানে থেমেছিলেন', 'Where you left off', 'تابع من حيث توقفت') + '</h2><ul class="rows db-rows">' + o + '</ul></section>';
  }
  function saved() {
    var b = LOI.load('loi_bookmarks', []).map(String), notes = LOI.load('loi_learn_notes', {}), anotes = LOI.load('loi_quran_ayah_notes', {});
    function n() { var a = [].slice.call(arguments); return b.filter(function (x) { return a.some(function (p) { return x.indexOf(p) === 0; }); }).length; }
    var ayahs = b.map(function (x) { var m = /^q-(\d+)-(\d+)$/.exec(LOI.latin(x)); return m && SURAHS[m[1] - 1] && Q.index(+m[1], +m[2]); }).filter(function (x) { return typeof x === 'number'; }).sort(function (x, y) { return x - y; });
    var noted = [notes, anotes].reduce(function (s, o) { return s + Object.keys(o).filter(function (k) { return o[k]; }).length; }, 0);
    var rows = [[P('হাদীস', 'Hadith', 'أحاديث'), n('hadith-', 'khadith-'), 'data-do="hadith"'], [P('দোয়া', 'Duas', 'أدعية'), n('dua-'), 'data-go="dua"'], [P('আল্লাহর নাম', 'Names of Allah', 'أسماء الله'), n('name-'), 'data-go="names"'],
      [P('নবীদের জীবনী', 'Prophets', 'الأنبياء'), n('prophet-'), 'data-go="prophets"'], [P('পাঠ ও নিবন্ধ', 'Lessons and articles', 'دروس ومقالات'), n('lesson-', 'article-'), 'data-go="learn"']].filter(function (r) { return r[1]; });
    var h = '<section class="db-part"><h2>' + P('আপনার সংরক্ষণ', 'Saved by you', 'محفوظاتك') + '</h2>';
    if (!ayahs.length && !rows.length && !noted) return h + '<p class="note">' + P('কোনো আয়াত, হাদীস বা দোয়ার পাশের বুকমার্ক চিহ্নে চাপুন, সেটি এখানে জমা থাকবে।', 'Press the bookmark beside an ayah, hadith or dua and it will be kept here.', 'اضغط علامة الحفظ بجانب آية أو حديث أو دعاء ليظهر هنا.') + '</p></section>';
    if (ayahs.length) h += '<h3>' + P('আয়াত', 'Ayahs', 'آيات') + ' <small>' + N(ayahs.length) + '</small></h3><div class="db-ayahs">' + ayahs.slice(0, 12).map(function (x) { return '<button type="button" data-ayah="' + x + '">' + LOI.esc(Q.label(x)) + '</button>'; }).join('') + '</div>' +
      (ayahs.length > 12 ? '<details><summary>' + P('বাকি ' + N(ayahs.length - 12) + 'টি দেখুন', 'Show ' + (ayahs.length - 12) + ' more', 'عرض ' + N(ayahs.length - 12) + ' أخرى') + '</summary><div class="db-ayahs">' + ayahs.slice(12).map(function (x) { return '<button type="button" data-ayah="' + x + '">' + LOI.esc(Q.label(x)) + '</button>'; }).join('') + '</div></details>' : '');
    return h + '<ul class="db-counts">' + rows.map(function (r) { return '<li><button type="button" ' + r[2] + '><span>' + r[0] + '</span><b>' + N(r[1]) + '</b></button></li>'; }).join('') + (noted ? '<li><div><span>' + P('আপনার নোট', 'Your notes', 'ملاحظاتك') + '</span><b>' + N(noted) + '</b></div></li>' : '') + '</ul></section>';
  }
  function badges() {
    var all = LOI.load('loi_quiz_badges', []), q = LOI.load('loi_quiz_progress', {});
    return '<section class="db-part db-badges"><div id="dbShelf"></div>' + (q.totalQuizzes ? '<p class="note">' + P(N(q.totalQuizzes) + 'টি কুইজ, ' + N(q.xp || 0) + ' পয়েন্ট', q.totalQuizzes + (q.totalQuizzes === 1 ? ' quiz, ' : ' quizzes, ') + (q.xp || 0) + ' points', N(q.totalQuizzes) + ' اختبار، ' + N(q.xp || 0) + ' نقطة') + '</p>' : '') + (all.length ? '' : '<button type="button" class="btn btn-ghost" data-go="quiz">' + P('কুইজ দিন', 'Take a quiz', 'ابدأ اختبارًا') + '</button>') + '</section>';
  }

  /* ---------- Account ---------- */
  function account() {
    var u = user();
    if (!u) return '<section class="db-part db-account"><h2>' + P('আপনার তথ্য', 'Your data', 'بياناتك') + '</h2><p>' + t('dash_local_note') + (ways.google || ways.email ? ' ' + t('dash_signin_prompt') : '') + '</p></section>';
    return '<section class="db-part db-account"><h2>' + P('অ্যাকাউন্ট', 'Account', 'الحساب') + '</h2><p><b dir="ltr">' + LOI.esc(u.email || '') + '</b></p><p>' + t('dash_synced_note') + '</p><p class="loi-auth-error' + (sure ? ' show' : '') + '" id="dbSay" role="alert">' + (sure ? t(sure === 'out' ? 'auth_signout_unsaved' : 'auth_delete_warning') : '') + '</p>' +
      '<div class="db-act"><button type="button" class="btn btn-ghost" data-do="signout">' + t(sure === 'out' ? 'auth_signout_anyway' : 'auth_signout') + '</button><button type="button" class="btn db-delete" data-do="delete">' + t(sure === 'del' ? 'auth_delete_sure' : 'auth_delete') + '</button></div></section>';
  }

  /* ---------- Drawing ---------- */
  function mark() { return S.today() + S.current() + T.settings.place.lat; }
  function draw() {
    if (!here()) return;
    var t0 = S.today(); if (!sel || sel > t0 || sel < S.add(t0, -6)) sel = t0;
    root.innerHTML = hero() + '<div class="container">' + prayers() + '<section class="db-part db-remind"></section><div class="db-two">' + goOn() + saved() + '</div>' + badges() + account() + '</div>';
    LOIReminders.mount(root.querySelector('.db-remind'));
    LOIQuizBadge.shelf(root.querySelector('#dbShelf'));
    drawn = mark(); left();
  }
  function soft() { root.querySelector('#dbWords').innerHTML = words(); root.querySelector('#dbWeek').innerHTML = week(); left(); }

  root.addEventListener('click', async function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var k = b.getAttribute('data-k'), d = b.getAttribute('data-do');
    if (k) {
      var on = !S.done(sel, k);
      if (!S.mark(sel, k, on)) return showToast(P('এই ব্রাউজারে হিসাব সংরক্ষণ করা যাচ্ছে না।', 'This browser does not allow saving.', 'لا يمكن الحفظ في هذا المتصفح.'));
      b.setAttribute('aria-pressed', on); b.querySelector('small').textContent = state(on); document.dispatchEvent(new CustomEvent('loi:salah')); return soft();
    }
    if (b.hasAttribute('data-day') || d === 'today') {
      sel = b.getAttribute('data-day') || S.today(); root.querySelector('.db-wall').innerHTML = S.FIVE.map(door).join(''); soft();
      var f = root.querySelector('[data-day="' + sel + '"]'); return void (f && f.focus({ preventScroll: true }));
    }
    if (b.hasAttribute('data-ayah')) return void Q.open(Number(b.getAttribute('data-ayah')));
    if (b.hasAttribute('data-go')) return LOIPages.go(b.getAttribute('data-go'));
    if (d === 'edit') return LOIProfile.edit();
    if (d === 'signin') return void LOIAuth.open('login');
    if (d === 'hadith') { LOIPages.go('hadith'); return void LOIHadith.openSaved(); }
    if (d === 'lesson') { var r = LOILearn.mostRecentActivity(); return void (r && LOILearnUI.openLesson(r.pathId, r.stepIndex)); }
    if (d === 'signout') { // everything must be in the account before it leaves this device
      b.disabled = true;
      var ok = await LOIAuth.signOut(sure === 'out'); sure = ok ? '' : 'out'; return draw();
    }
    if (d === 'delete') {
      if (sure !== 'del') { sure = 'del'; draw(); return root.querySelector('[data-do="delete"]').focus(); }
      b.disabled = true;
      try { await LOIAuth.deleteAccount(); } catch (x) { b.disabled = false; var s = root.querySelector('#dbSay'); s.textContent = t('auth_error_generic'); return; }
      sure = ''; draw(); showToast(t('auth_deleted'));
    }
  });
  ['loi:data', 'loi:profile', 'loi:session'].forEach(function (n) { document.addEventListener(n, draw); });
  document.addEventListener('loi:page', function (e) { if (e.detail !== 'dashboard') { root.innerHTML = ''; return; } sel = null; sure = ''; open(); });
  LOI.onLang(draw); T.onChange(draw);
  setInterval(function () { if (!here() || document.hidden || !drawn) return; if (mark() !== drawn) draw(); else left(); }, 1000);
  function open() { draw(); LOIAuth.ways().then(function (w) { var was = ways.google || ways.email; ways = w; if (!was && (w.google || w.email) && !user()) draw(); }); }
  if (here()) open();
})();
