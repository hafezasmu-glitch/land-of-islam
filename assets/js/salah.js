// The visitor's own record of the five daily prayers.
// Saved as loi_salah: { "2027-01-01": { fajr: 1, asr: 1 } }. Nothing is ever counted as "missed".
window.LOISalah = (function () {
  'use strict';
  var P = LOI.pick, T = LOITimes, KEY = 'loi_salah', FIVE = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  var W = LOISalahWords, L = function () { return { bn: 0, en: 1, ar: 2 }[LOI.lang()] || 0; }; // the words are in salah-words.js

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
  // The one sentence that fits this moment.
  function words() {
    var d = today(), k = current(), at = T.clock();
    if (count(d) === 5) return P('আলহামদুলিল্লাহ, আজকের পাঁচ ওয়াক্তই আদায় হয়েছে।', 'Alhamdulillah, you have prayed all five today.', 'الحمد لله، أديت الصلوات الخمس اليوم.');
    if (!k) return done(d, 'fajr') ? P('ফজর দিয়ে দিনের শুরু হয়েছে। এবার যোহরের অপেক্ষা।', 'Your day began with Fajr. Next comes Dhuhr.', 'بدأ يومك بالفجر، والموعد القادم الظهر.')
      : P('ফজর ছুটে গেলে মন ভাঙবেন না। সূর্য ভালোভাবে উঠলে পড়ে নিন।', 'If you missed Fajr, do not lose heart. Pray it once the sun is well up.', 'إن فاتتك صلاة الفجر فلا تيأس، واقضها بعد ارتفاع الشمس.');
    if (done(d, k)) return P('আলহামদুলিল্লাহ, ' + T.name(k) + ' আদায় হয়েছে। আল্লাহ কবুল করুন।', 'Alhamdulillah, you have prayed ' + T.name(k) + '. May Allah accept it.', 'الحمد لله، أديت صلاة ' + T.name(k) + '. تقبّل الله منك.');
    var s = span(d, k);
    return at - s[0] > (s[1] - s[0]) * .6 ? W.late(k, L()) : W.begin(k, d, L());
  }
  return { FIVE: FIVE, KEY: KEY, today: today, add: add, span: span, current: current, done: done, count: count, mark: mark, words: words };
})();
