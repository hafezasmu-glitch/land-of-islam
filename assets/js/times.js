// Prayer times for the visitor's place. Worked out on the device with the adhan library, so it also works offline.
window.LOITimes = (function () {
  'use strict';
  var NAMES = {
    fajr: ['ফজর', 'Fajr', 'الفجر'], sunrise: ['সূর্যোদয়', 'Sunrise', 'الشروق'], dhuhr: ['যোহর', 'Dhuhr', 'الظهر'],
    asr: ['আসর', 'Asr', 'العصر'], maghrib: ['মাগরিব', 'Maghrib', 'المغرب'], isha: ['ইশা', 'Isha', 'العشاء']
  };
  var KEYS = Object.keys(NAMES);
  var METHODS = {
    Karachi: ['করাচি (বাংলাদেশ, ভারত, পাকিস্তান)', 'Karachi (Bangladesh, India, Pakistan)', 'كراتشي (بنغلاديش، الهند، باكستان)'],
    MuslimWorldLeague: ['মুসলিম ওয়ার্ল্ড লীগ (ইউরোপ)', 'Muslim World League (Europe)', 'رابطة العالم الإسلامي (أوروبا)'],
    UmmAlQura: ['উম্মুল কুরা (সৌদি আরব)', 'Umm al-Qura (Saudi Arabia)', 'أم القرى (السعودية)'],
    Egyptian: ['মিশরীয়', 'Egyptian', 'الهيئة المصرية'], Dubai: ['দুবাই', 'Dubai', 'دبي'], Qatar: ['কাতার', 'Qatar', 'قطر'], Kuwait: ['কুয়েত', 'Kuwait', 'الكويت'],
    Singapore: ['সিঙ্গাপুর, মালয়েশিয়া', 'Singapore, Malaysia', 'سنغافورة وماليزيا'], Turkey: ['তুরস্ক', 'Turkey', 'تركيا'], NorthAmerica: ['উত্তর আমেরিকা (ISNA)', 'North America (ISNA)', 'أمريكا الشمالية']
  };
  var BY_ZONE = { 'Asia/Riyadh': 'UmmAlQura', 'Asia/Dubai': 'Dubai', 'Asia/Qatar': 'Qatar', 'Asia/Kuwait': 'Kuwait', 'Africa/Cairo': 'Egyptian', 'Europe/Istanbul': 'Turkey',
    'Asia/Singapore': 'Singapore', 'Asia/Kuala_Lumpur': 'Singapore', 'Asia/Jakarta': 'Singapore', 'America/New_York': 'NorthAmerica', 'America/Toronto': 'NorthAmerica', 'America/Los_Angeles': 'NorthAmerica' };
  var KEY = 'loi_prayer', subs = [], cache = {};
  function fromPlace(p) { return { bn: p[0], en: p[1], lat: p[2], lng: p[3], tz: p[4] }; }
  function methodFor(tz) { return BY_ZONE[tz] || (/^Asia\/(Dhaka|Kolkata|Karachi)$/.test(tz) ? 'Karachi' : 'MuslimWorldLeague'); }
  var s = Object.assign({ place: fromPlace(LOI_PLACES[0]), method: 'Karachi', hanafi: true, adjust: {} }, LOI.load(KEY, {}));

  function set(patch) {
    Object.assign(s, patch); cache = {}; LOI.save(KEY, s);
    subs.forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  }
  function setPlace(p) { set({ place: p, method: methodFor(p.tz) }); }

  // The calendar day at the chosen place, which can differ from the day on the visitor's clock.
  function dayAt(date) {
    var p = new Intl.DateTimeFormat('en-CA', { timeZone: s.place.tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date || new Date()).split('-').map(Number);
    return { y: p[0], m: p[1], d: p[2] };
  }
  function forDay(y, m, d) {
    var base = new Date(y, m - 1, d, 12), id = base.toDateString();
    if (cache[id]) return cache[id];
    var c = new adhan.Coordinates(s.place.lat, s.place.lng), q = adhan.CalculationMethod[s.method]();
    q.madhab = s.hanafi ? adhan.Madhab.Hanafi : adhan.Madhab.Shafi;
    q.highLatitudeRule = adhan.HighLatitudeRule.recommended(c);
    KEYS.forEach(function (k) { q.adjustments[k] = Number(s.adjust[k]) || 0; });
    var t = new adhan.PrayerTimes(c, base, q), out = {};
    KEYS.forEach(function (k) { out[k] = t[k]; });
    return (cache[id] = out);
  }
  function day(offset) { var t = dayAt(); return forDay(t.y, t.m, t.d + (offset || 0)); }

  function now(at) {
    at = at || new Date();
    var t = day(0), cur = null, next = null, nextAt = null;
    KEYS.forEach(function (k) { if (t[k] <= at) cur = k; });
    for (var i = 0; i < KEYS.length; i++) { var k = KEYS[i]; if (k !== 'sunrise' && t[k] > at) { next = k; nextAt = t[k]; break; } }
    if (!next) { next = 'fajr'; nextAt = day(1).fajr; }
    return { current: cur || 'isha', next: next, nextAt: nextAt, today: t };
  }
  function fmt(date, plain) {
    if (!date || isNaN(date)) return '–';
    var v = new Intl.DateTimeFormat('en-GB', { timeZone: s.place.tz, hour: 'numeric', minute: '2-digit', hour12: true }).formatToParts(date), o = {};
    v.forEach(function (x) { o[x.type] = x.value; });
    var h = String(Number(o.hour) % 12 || 12);
    return LOI.digits(h + ':' + o.minute) + (plain || LOI.lang() === 'bn' ? '' : ' ' + (/a/i.test(o.dayPeriod) ? LOI.pick('', 'AM', 'ص') : LOI.pick('', 'PM', 'م')));
  }
  function left(ms) {
    var n = Math.max(0, Math.floor(ms / 1000)), p = function (v) { return (v < 10 ? '0' : '') + v; };
    return LOI.digits(p(Math.floor(n / 3600)) + ':' + p(Math.floor(n / 60) % 60) + ':' + p(n % 60));
  }
  function locate() {
    return new Promise(function (ok, no) {
      if (!navigator.geolocation) return no(new Error('none'));
      navigator.geolocation.getCurrentPosition(function (g) {
        var la = g.coords.latitude, ln = g.coords.longitude, best = null, bd = 1e9;
        LOI_PLACES.forEach(function (p) { var k = Math.cos(la * Math.PI / 180), d = Math.hypot(p[2] - la, (p[3] - ln) * k) * 111; if (d < bd) { bd = d; best = p; } });
        var near = bd < 40, tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
        var name = near ? [best[0], best[1]] : ['আপনার অবস্থান', 'Your location'];
        setPlace({ bn: name[0], en: name[1], lat: +la.toFixed(3), lng: +ln.toFixed(3), tz: tz });
        ok();
      }, no, { timeout: 12000, maximumAge: 600000 });
    });
  }
  return {
    KEYS: KEYS, METHODS: METHODS, settings: s, set: set, setPlace: setPlace, fromPlace: fromPlace, dayAt: dayAt, forDay: forDay, day: day, now: now, fmt: fmt, left: left, locate: locate,
    name: function (k) { return LOI.pick.apply(null, NAMES[k]); },
    placeName: function () { return LOI.lang() === 'bn' ? s.place.bn : s.place.en; },
    qibla: function () { return adhan.Qibla(new adhan.Coordinates(s.place.lat, s.place.lng)); },
    onChange: function (f) { subs.push(f); }
  };
})();
