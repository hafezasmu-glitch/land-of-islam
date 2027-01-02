// Prayer times for the visitor's place. Worked out on the device with the adhan library, so it also works offline.
window.LOITimes = (function () {
  'use strict';
  var NAMES = {
    fajr: ['ফজর', 'Fajr', 'الفجر'], sunrise: ['সূর্যোদয়', 'Sunrise', 'الشروق'], dhuhr: ['যোহর', 'Dhuhr', 'الظهر'],
    asr: ['আসর', 'Asr', 'العصر'], maghrib: ['মাগরিব', 'Maghrib', 'المغرب'], isha: ['ইশা', 'Isha', 'العشاء']
  };
  var KEYS = Object.keys(NAMES);
  // Settings each country's own authority or main timetable uses. A plain list is [Fajr angle, Isha angle, extra minutes at Maghrib].
  var METHODS = {
    Karachi: ['করাচি, ১৮° (বাংলাদেশ, ভারত, পাকিস্তান)', 'Karachi, 18° (Bangladesh, India, Pakistan)', 'كراتشي (بنغلاديش، الهند، باكستان)'],
    MuslimWorldLeague: ['মুসলিম ওয়ার্ল্ড লীগ (ইউরোপ)', 'Muslim World League (Europe)', 'رابطة العالم الإسلامي (أوروبا)'],
    UmmAlQura: ['উম্মুল কুরা (সৌদি আরব)', 'Umm al-Qura (Saudi Arabia)', 'أم القرى (السعودية)'],
    Egyptian: ['মিশরীয়', 'Egyptian', 'الهيئة المصرية'], Dubai: ['দুবাই', 'Dubai', 'دبي'], Qatar: ['কাতার', 'Qatar', 'قطر'], Kuwait: ['কুয়েত', 'Kuwait', 'الكويت'],
    Singapore: ['সিঙ্গাপুর, ইন্দোনেশিয়া, ব্রুনাই', 'Singapore, Indonesia, Brunei', 'سنغافورة وإندونيسيا وبروناي'], Malaysia: ['মালয়েশিয়া (জাকিম)', 'Malaysia (JAKIM)', 'ماليزيا (جاكيم)'],
    Turkey: ['তুরস্ক', 'Turkey', 'تركيا'], Tehran: ['তেহরান', 'Tehran', 'طهران'], Jordan: ['জর্ডান', 'Jordan', 'الأردن'],
    Morocco: ['মরক্কো', 'Morocco', 'المغرب'], Algeria: ['আলজেরিয়া', 'Algeria', 'الجزائر'], Tunisia: ['তিউনিসিয়া', 'Tunisia', 'تونس'],
    France: ['ফ্রান্স, ১২°', 'France, 12°', 'فرنسا'], Russia: ['রাশিয়া', 'Russia', 'روسيا'], NorthAmerica: ['উত্তর আমেরিকা (ISNA)', 'North America (ISNA)', 'أمريكا الشمالية']
  };
  var ANGLES = { Malaysia: [18, 18, 0], Jordan: [18, 18, 5], Morocco: [19, 17, 2], Algeria: [18, 17, 3], Tunisia: [18, 18, 2], France: [12, 12, 0], Russia: [16, 15, 0] };
  var BY_ZONE = [[/^Asia\/(Dhaka|Kolkata|Calcutta|Karachi|Kabul|Kathmandu|Katmandu|Colombo|Tashkent|Samarkand|Yangon|Rangoon)$|^Indian\/Maldives$/, 'Karachi'], [/^Asia\/(Riyadh|Aden|Bahrain)$/, 'UmmAlQura'], [/^Asia\/(Dubai|Muscat)$/, 'Dubai'], [/^Asia\/Qatar$/, 'Qatar'], [/^Asia\/Kuwait$/, 'Kuwait'],
    [/^Asia\/(Amman|Jerusalem|Hebron|Gaza)$/, 'Jordan'], [/^Asia\/(Beirut|Damascus|Baghdad)$|^Africa\/(Cairo|Tripoli|Khartoum)$/, 'Egyptian'], [/^(Europe|Asia)\/Istanbul$/, 'Turkey'], [/^Asia\/Tehran$/, 'Tehran'], [/^Asia\/(Kuala_Lumpur|Kuching)$/, 'Malaysia'],
    [/^Asia\/(Singapore|Jakarta|Pontianak|Makassar|Jayapura|Brunei)$/, 'Singapore'], [/^Africa\/Casablanca$/, 'Morocco'], [/^Africa\/Algiers$/, 'Algeria'], [/^Africa\/Tunis$/, 'Tunisia'], [/^Europe\/Paris$/, 'France'], [/^Europe\/(Moscow|Samara|Volgograd)$/, 'Russia'],
    [/^America\/(New_York|Detroit|Chicago|Denver|Phoenix|Boise|Los_Angeles|Anchorage|Toronto|Montreal|Vancouver|Edmonton|Winnipeg|Regina|Halifax|Moncton|St_Johns|Indiana\/.+|Kentucky\/.+)$|^Pacific\/Honolulu$/, 'NorthAmerica']];
  // Hanafi timetables use the later Asr; elsewhere the earlier one is the norm.
  var HANAFI = /^Asia\/(Dhaka|Kolkata|Calcutta|Karachi|Kabul|Kathmandu|Katmandu|Tashkent|Samarkand|Yangon|Rangoon)$/;
  // The Islamic Foundation works out iftar for the west edge of a district and the end of suhoor for the east edge.
  var CAREFUL = /^Asia\/Dhaka$/;
  var KEY = 'loi_prayer', subs = [], cache = {}, skew = 0;
  function fromPlace(p) { return { bn: p[0], en: p[1], lat: p[2], lng: p[3], tz: p[4] }; }
  function methodFor(tz) { var r = BY_ZONE.find(function (x) { return x[0].test(tz); }); return r ? r[1] : 'MuslimWorldLeague'; }
  function rules(tz) { return { method: methodFor(tz), hanafi: HANAFI.test(tz) }; }
  function deviceZone() { var z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; return z === 'Asia/Calcutta' ? 'Asia/Kolkata' : z; }
  // Until the visitor picks an area, start from the city that shares the time zone of their device.
  function guess() { var z = deviceZone(), p = LOI_PLACES.find(function (x) { return x[4] === z; }) || LOI_PLACES[0]; return Object.assign({ place: fromPlace(p), adjust: {}, chosen: false }, rules(p[4])); }
  var saved = LOI.load(KEY, null), s = guess();
  if (saved && saved.place && isFinite(saved.place.lat)) {
    Object.assign(s, { chosen: true }, saved);
    if (!METHODS[s.method]) s.method = methodFor(s.place.tz);
    if (!saved.v && !/^Asia\/(Dhaka|Kolkata|Karachi)$/.test(s.place.tz)) Object.assign(s, rules(s.place.tz)); // saved before each country had its own rules
  }
  s.v = 2;

  function set(patch) {
    Object.assign(s, patch, { chosen: true }); cache = {}; LOI.save(KEY, s);
    subs.forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  }
  function setPlace(p) { set(Object.assign({ place: p, adjust: {} }, rules(p.tz))); }
  // Hours from UTC, so that two zone names for the same clock count as equal.
  function shift(tz) { try { var o = {}, d = new Date(); new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour12: false, day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(d).forEach(function (x) { o[x.type] = x.value; }); return o.day + o.hour + o.minute; } catch (e) { return ''; } }
  // 'guess' = nobody picked an area yet; 'away' = the device is now in another time zone than the chosen area.
  function doubt() { return !s.chosen ? 'guess' : s.away !== deviceZone() && shift(s.place.tz) !== shift(deviceZone()) ? 'away' : ''; }
  function doubtText() {
    var d = doubt(), n = LOI.lang() === 'bn' ? s.place.bn : s.place.en;
    return !d ? '' : d === 'guess' ? LOI.pick('সময়গুলো ' + n + ' ধরে দেখানো হচ্ছে। সঠিক সময়ের জন্য আপনার এলাকা বাছুন।', 'These times are for ' + n + '. Choose your area for exact times.', 'هذه الأوقات لمدينة ' + n + '. اختر منطقتك للدقة.') :
      LOI.pick('আপনার ডিভাইসের সময় অঞ্চল ' + n + ' থেকে আলাদা। অন্য জায়গায় থাকলে এলাকা বদলে নিন।', 'Your device is in a different time zone from ' + n + '. If you have moved, change your area.', 'منطقة جهازك الزمنية تختلف عن ' + n + '. غيّر منطقتك إن كنت مسافرًا.');
  }
  // The device clock can be wrong, so compare it with the time the server sends. Date is the moment of the answer, also
  // when Vercel answers from its cache, so Age must never be added: that once put the clock hours ahead.
  // A copy with an old Date stands still, so a correction counts only if Date has moved on in a second answer.
  function clock() { return Date.now() + skew; }
  function setSkew(v) { if (v === skew) return; skew = v; subs.forEach(function (f) { try { f(); } catch (e) { console.error(e); } }); }
  function serverTime() {
    var a = Date.now();
    return fetch('/manifest.webmanifest?clock=' + a, { method: 'HEAD', cache: 'no-store' }).then(function (r) {
      var b = Date.now(), d = Date.parse(r.headers.get('date'));
      return r.ok && d && b - a <= 8000 ? { at: d, off: Math.round(d + 500 - (a + b) / 2) } : null;
    });
  }
  function syncClock() {
    return serverTime().then(function (x) {
      if (!x) return;
      if (Math.abs(x.off) <= 45000) return setSkew(0);
      return new Promise(function (ok) { setTimeout(ok, 4000); }).then(serverTime).then(function (y) {
        if (!y) return;
        setSkew(y.at - x.at >= 2000 && Math.abs(y.off) > 45000 ? y.off : 0);
      });
    }).catch(function () {});
  }

  // The calendar day at the chosen place, which can differ from the day on the visitor's clock.
  function dayAt(date) {
    var p = new Intl.DateTimeFormat('en-CA', { timeZone: s.place.tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date || new Date(clock())).split('-').map(Number);
    return { y: p[0], m: p[1], d: p[2] };
  }
  function forDay(y, m, d) {
    var base = new Date(y, m - 1, d, 12), id = base.toDateString();
    if (cache[id]) return cache[id];
    var c = new adhan.Coordinates(s.place.lat, s.place.lng), g = ANGLES[s.method], q = g ? adhan.CalculationMethod.Other() : adhan.CalculationMethod[s.method]();
    if (g) { q.fajrAngle = g[0]; q.ishaAngle = g[1]; q.methodAdjustments = Object.assign({}, q.methodAdjustments, { dhuhr: 1, maghrib: g[2] }); }
    q.madhab = s.hanafi ? adhan.Madhab.Hanafi : adhan.Madhab.Shafi;
    q.highLatitudeRule = adhan.HighLatitudeRule.recommended(c);
    q.polarCircleResolution = adhan.PolarCircleResolution.AqrabYaum;
    var careful = CAREFUL.test(s.place.tz), plus = {};
    if (careful) plus.maghrib = 2;
    // In Ramadan, Umm al-Qura puts Isha two hours after Maghrib instead of an hour and a half.
    if (s.method === 'UmmAlQura' && /^9\//.test(new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { timeZone: 'UTC', month: 'numeric', day: 'numeric' }).format(Date.UTC(y, m - 1, d)))) plus.isha = 30;
    KEYS.forEach(function (k) { q.adjustments[k] = (Number(s.adjust[k]) || 0) + (plus[k] || 0); });
    var t = new adhan.PrayerTimes(c, base, q), out = {};
    KEYS.forEach(function (k) { out[k] = t[k]; });
    out.suhoor = new Date(+t.fajr - (careful ? 6e4 : 0));
    return (cache[id] = out);
  }
  function day(offset) { var t = dayAt(); return forDay(t.y, t.m, t.d + (offset || 0)); }

  function now(at) {
    at = at || new Date(clock());
    var t = day(0), y = day(-1), cur = null, next = null, nextAt = null;
    // In far northern summers Isha can fall after midnight, so the night still belongs to yesterday.
    if (at < t.fajr && y.isha > at) return { current: 'maghrib', next: 'isha', nextAt: y.isha, today: t };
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
        var near = bd < 40, tz = deviceZone() || best[4];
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
    clock: clock, syncClock: syncClock, doubt: doubt, doubtText: doubtText, zone: deviceZone,
    onChange: function (f) { subs.push(f); }
  };
})();
