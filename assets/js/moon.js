// Works out when a new crescent can first be seen from a place (Yallop's visibility test), to predict
// the start of a Hijri month in countries that go by their own sighting. Sun and moon after Meeus, shortened.
window.LOIMoon = (function () {
  'use strict';
  var R = Math.PI / 180, DAY = 864e5, sin = function (x) { return Math.sin(x * R); }, cos = function (x) { return Math.cos(x * R); };
  function jd(ms) { return ms / DAY + 2440587.5; }
  // Days from 1 January 2000, 12:00 terrestrial time (about 70 seconds ahead of clock time).
  function cent(ms) { return (jd(ms) - 2451545 + 70 / 86400) / 36525; }
  function sun(t) {
    var m = 357.5291 + 35999.0503 * t, l = 280.4665 + 36000.7698 * t + (1.9146 - .0048 * t) * sin(m) + .02 * sin(2 * m) + .0003 * sin(3 * m);
    return { l: l - .0057, b: 0 };
  }
  var LON = [[6.28875, 0, 0, 1, 0], [1.274018, 2, 0, -1, 0], [.658309, 2, 0, 0, 0], [.213616, 0, 0, 2, 0], [-.185596, 0, 1, 0, 0], [-.114336, 0, 0, 0, 2], [.058793, 2, 0, -2, 0], [.057212, 2, -1, -1, 0], [.05332, 2, 0, 1, 0], [.045874, 2, -1, 0, 0],
    [.041024, 0, -1, 1, 0], [-.034718, 1, 0, 0, 0], [-.030465, 0, 1, 1, 0], [.015326, 2, 0, 0, -2], [-.012528, 0, 0, 1, 2], [.01098, 0, 0, 1, -2], [.010674, 4, 0, -1, 0], [.010034, 0, 0, 3, 0], [.008548, 4, 0, -2, 0], [-.00791, 2, 1, -1, 0], [-.006783, 2, 1, 0, 0], [-.005162, 1, 0, -1, 0], [.005, 1, 1, 0, 0], [.004049, 2, -1, 1, 0], [.003996, 2, 0, 2, 0]];
  var LAT = [[5.128189, 0, 0, 0, 1], [.280606, 0, 0, 1, 1], [.277693, 0, 0, 1, -1], [.173238, 2, 0, 0, -1], [.055413, 2, 0, -1, 1], [.046272, 2, 0, -1, -1], [.032573, 2, 0, 0, 1], [.017198, 0, 0, 2, 1], [.009267, 2, 0, 1, -1], [.008823, 0, 0, 2, -1], [.008247, 2, -1, 0, -1], [.004323, 2, 0, -2, -1], [.0042, 2, 0, 1, 1]];
  var PAR = [[.051818, 0, 0, 1, 0], [.009531, 2, 0, -1, 0], [.007843, 2, 0, 0, 0], [.002824, 0, 0, 2, 0], [.000857, 2, 0, 1, 0], [.000533, 2, -1, 0, 0], [.000401, 2, -1, -1, 0], [.00032, 0, -1, 1, 0]];
  function moon(t) {
    var D = 297.8502 + 445267.1115 * t, M = 357.5291 + 35999.0503 * t, A = 134.9634 + 477198.8676 * t, F = 93.2721 + 483202.0175 * t;
    function sum(list, f) { return list.reduce(function (s, x) { return s + x[0] * f(x[1] * D + x[2] * M + x[3] * A + x[4] * F); }, 0); }
    return { l: 218.3165 + 481267.8813 * t + sum(LON, sin), b: sum(LAT, sin), p: .950724 + sum(PAR, cos) };
  }
  // Altitude and azimuth (from south) without refraction or parallax.
  function place(p, ms, lat, lng) {
    var t = cent(ms), e = 23.4393 - .013 * t, x = cos(p.b) * cos(p.l), y = cos(e) * cos(p.b) * sin(p.l) - sin(e) * sin(p.b), z = sin(e) * cos(p.b) * sin(p.l) + cos(e) * sin(p.b);
    var ra = Math.atan2(y, x) / R, dec = Math.asin(z) / R, h = 280.46062 + 360.98564737 * (jd(ms) - 2451545) + lng - ra;
    return { alt: Math.asin(sin(lat) * sin(dec) + cos(lat) * cos(dec) * cos(h)) / R, az: Math.atan2(sin(h), cos(h) * sin(lat) - Math.tan(dec * R) * cos(lat)) / R };
  }
  function sunset(day, lat, lng) {
    var lo = day + (12 - lng / 15) * 36e5, hi = lo + 11 * 36e5;
    for (var i = 0; i < 26; i++) { var m = (lo + hi) / 2; if (place(sun(cent(m)), m, lat, lng).alt > -.833) lo = m; else hi = m; }
    return lo;
  }
  function moonAlt(ms, lat, lng) { var m = moon(cent(ms)); return place(m, ms, lat, lng).alt - Math.asin(sin(m.p) * cos(place(m, ms, lat, lng).alt)) / R; }
  // Yallop's q on the evening of a date (day = midnight UTC of that date): above about 0 the crescent is easy to see.
  function q(day, lat, lng) {
    var s = sunset(day, lat, lng), lo = s, hi = s + 3 * 36e5;
    if (moonAlt(s, lat, lng) < 0) return -9;
    for (var i = 0; i < 20; i++) { var x = (lo + hi) / 2; if (moonAlt(x, lat, lng) > -.5) lo = x; else hi = x; }
    var best = s + (lo - s) * 4 / 9, t = cent(best), m = moon(t), u = sun(t), pm = place(m, best, lat, lng), ps = place(u, best, lat, lng);
    var arcl = Math.acos(cos(m.b) * cos(m.l - u.l)) / R, arcv = pm.alt - ps.alt, w;
    w = .27245 * m.p * 60 * (1 + sin(pm.alt) * sin(m.p)) * (1 - cos(arcl));
    return (arcv - (11.8371 - 6.3226 * w + .7319 * w * w - .1018 * w * w * w)) / 10;
  }
  // Time of the new moon nearest to a date.
  function conjunction(near) {
    var ms = near;
    for (var i = 0; i < 6; i++) { var t = cent(ms), d = ((moon(t).l - sun(t).l) % 360 + 540) % 360 - 180; ms -= d / 12.190749 * DAY; }
    return ms;
  }
  return { q: q, conjunction: conjunction, sunset: sunset };
})();
