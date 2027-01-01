// The visitor's own record of the five daily prayers, and the words of the prayer reminders.
// Saved as loi_salah: { "2027-01-01": { fajr: 1, asr: 1 } }. Nothing is ever counted as "missed".
window.LOISalah = (function () {
  'use strict';
  var P = LOI.pick, T = LOITimes, KEY = 'loi_salah', FIVE = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  var OF = { fajr: 'ফজরের', dhuhr: 'যোহরের', asr: 'আসরের', maghrib: 'মাগরিবের', isha: 'ইশার' };
  // When a prayer time begins: [Bangla, English, Arabic]
  var BEGIN = {
    fajr: ['ঘুমের চেয়ে নামাজ উত্তম। উঠুন, দিনটা রবের নামে শুরু হোক।', 'Prayer is better than sleep. Rise, and begin the day with your Lord.', 'الصلاة خير من النوم. قم وابدأ يومك باسم ربك.'],
    dhuhr: ['ব্যস্ততা একটু থামুক। রব আপনাকে ডাকছেন।', 'Let the rush pause for a moment. Your Lord is calling you.', 'دع مشاغلك قليلًا، فربك يناديك.'],
    jumuah: ['আজ জুমার দিন। কাজ রেখে আল্লাহর স্মরণে ছুটে চলুন।', 'It is Friday. Leave your work and hurry to the remembrance of Allah.', 'اليوم الجمعة. اترك عملك واسعَ إلى ذكر الله.'],
    asr: ['দিন ফুরিয়ে আসছে। আসরটা যেন ছুটে না যায়।', 'The day is running out. Do not let Asr slip away.', 'النهار يمضي، فلا تفتك صلاة العصر.'],
    maghrib: ['সূর্য ডুবেছে। এবার সিজদায় মনটা হালকা করুন।', 'The sun has set. Lay your heart down in sujood.', 'غابت الشمس. أرح قلبك في السجود.'],
    isha: ['আজকের শেষ কথাটা হোক আপনার রবের সাথে।', 'Let the last words of your day be with your Lord.', 'ليكن آخر حديث يومك مع ربك.']
  };

  function iso(y, m, d) { return new Date(Date.UTC(y, m - 1, d)).toISOString().slice(0, 10); }
  function add(day, n) { return new Date(Date.parse(day) + n * 864e5).toISOString().slice(0, 10); }
  function times(day) { var v = day.split('-').map(Number); return T.forDay(v[0], v[1], v[2]); }
  // Until Fajr the night still belongs to the day before, so Isha can be marked after midnight.
  function today() { var t = T.dayAt(), d = iso(t.y, t.m, t.d); return T.clock() < +times(d).fajr ? add(d, -1) : d; }
  function span(day, k) { var t = times(day); return [t[k], k === 'fajr' ? t.sunrise : k === 'dhuhr' ? t.asr : k === 'asr' ? t.maghrib : k === 'maghrib' ? t.isha : times(add(day, 1)).fajr]; }
  function current() { // null between sunrise and Dhuhr
    var d = today(), at = T.clock();
    return FIVE.filter(function (k) { var s = span(d, k); return +s[0] <= at && at < +s[1]; })[0] || null;
  }
  function all() { return LOI.load(KEY, {}); }
  function done(day, k) { var d = all()[day]; return !!(d && d[k]); }
  function count(day) { var d = all()[day] || {}; return FIVE.filter(function (k) { return d[k]; }).length; }
  function mark(day, k, on) {
    var a = all(), d = a[day] || (a[day] = {});
    if (on) d[k] = 1; else delete d[k];
    if (!Object.keys(d).length) delete a[day];
    return LOI.save(KEY, a);
  }
  function friday(day) { return new Date(Date.parse(day)).getUTCDay() === 5; }
  function begin(day, k) { return P.apply(null, BEGIN[k === 'dhuhr' && friday(day) ? 'jumuah' : k]); }
  function late(k) {
    var n = T.name(k);
    return P('আপনার কি ' + OF[k] + ' নামাজের কথা মনে আছে? সময় থাকতে পড়ে নিন।', 'Have you remembered ' + n + '? Pray while there is still time.', 'هل تذكرت صلاة ' + n + '؟ صلِّها قبل خروج وقتها.');
  }
  // The one sentence that fits this moment.
  function words() {
    var d = today(), k = current(), at = T.clock();
    if (count(d) === 5) return P('আলহামদুলিল্লাহ, আজকের পাঁচ ওয়াক্তই আদায় হয়েছে।', 'Alhamdulillah, you have prayed all five today.', 'الحمد لله، أديت الصلوات الخمس اليوم.');
    if (!k) return done(d, 'fajr') ? P('ফজর দিয়ে দিনের শুরু হয়েছে। এবার যোহরের অপেক্ষা।', 'Your day began with Fajr. Next comes Dhuhr.', 'بدأ يومك بالفجر، والموعد القادم الظهر.')
      : P('ফজর ছুটে গেলে মন ভাঙবেন না। সূর্য ভালোভাবে উঠলে পড়ে নিন।', 'If you missed Fajr, do not lose heart. Pray it once the sun is well up.', 'إن فاتتك صلاة الفجر فلا تيأس، واقضها بعد ارتفاع الشمس.');
    if (done(d, k)) return P('আলহামদুলিল্লাহ, ' + T.name(k) + ' আদায় হয়েছে। আল্লাহ কবুল করুন।', 'Alhamdulillah, you have prayed ' + T.name(k) + '. May Allah accept it.', 'الحمد لله، أديت صلاة ' + T.name(k) + '. تقبّل الله منك.');
    var s = span(d, k);
    return at - s[0] > (s[1] - s[0]) * .6 ? late(k) : begin(d, k);
  }
  return { FIVE: FIVE, KEY: KEY, today: today, add: add, span: span, current: current, done: done, count: count, mark: mark, begin: begin, late: late, words: words };
})();
