// The homepage scene: a mosque in the style of Bagerhat's Sixty Dome Mosque, under a sky that follows the prayer times.
(function () {
  'use strict';
  var T = LOITimes, root = document.documentElement, preview = null;

  function mosque() {
    var o = '', i, x, L = 300, W = 1000, top = function (px) { var u = (px - L) / W; return 404 - 44 * 4 * u * (1 - u); };
    function dome(cx, r, lift, cls) {
      var y = top(cx) - lift;
      return '<path class="' + cls + '" d="M' + (cx - r) + ' ' + (y + 12) + 'v-10C' + (cx - r) + ' ' + (y - r * .78) + ' ' + (cx - r * .42) + ' ' + (y - r * .98) + ' ' + cx + ' ' + (y - r * 1.06) + 'C' + (cx + r * .42) + ' ' + (y - r * .98) + ' ' + (cx + r) + ' ' + (y - r * .78) + ' ' + (cx + r) + ' ' + (y + 2) + 'v10z"/>' +
        '<path class="sk-fin" d="M' + cx + ' ' + (y - r * 1.04) + 'v-13"/><circle class="sk-knob" cx="' + cx + '" cy="' + (y - r * 1.04 - 14) + '" r="2.6"/>';
    }
    for (i = 0; i < 11; i++) { x = 350 + i * 90; if (i !== 5) o += dome(x + (i < 5 ? 22 : -22), 30, 15, 'sk-dome2'); }
    for (i = 0; i < 11; i++) { x = 350 + i * 90; if (i !== 5) o += dome(x, 37, 0, 'sk-dome'); }
    // The middle roof is a four-sided hut shape, as on the real building.
    var cy = top(800);
    o += '<path class="sk-dome" d="M742 ' + (cy + 8) + 'C760 ' + (cy - 30) + ' 782 ' + (cy - 58) + ' 800 ' + (cy - 64) + 'C818 ' + (cy - 58) + ' 840 ' + (cy - 30) + ' 858 ' + (cy + 8) + 'z"/><path class="sk-fin" d="M800 ' + (cy - 62) + 'v-20"/><circle class="sk-knob" cx="800" cy="' + (cy - 84) + '" r="3.4"/>';
    o += '<path class="sk-wall" d="M300 530V404Q800 316 1300 404V530z"/>';
    o += '<path class="sk-cornice" d="M300 410Q800 322 1300 410M300 422Q800 334 1300 422"/>';
    for (i = 0; i < 11; i++) {
      x = 350 + i * 90; var big = i === 5, w = big ? 27 : 19, h = big ? 104 : 78;
      o += '<path class="sk-frame" d="' + arch(x, 530, w + 9, h + 15) + '"/><path class="sk-door" d="' + arch(x, 530, w, h) + '"/>';
    }
    [300, 1300].forEach(function (cx) {
      o += '<path class="sk-tower" d="M' + (cx - 31) + ' 530L' + (cx - 27) + ' 348H' + (cx + 27) + 'L' + (cx + 31) + ' 530z"/>';
      [372, 398, 440, 486].forEach(function (y) { o += '<path class="sk-cornice" d="M' + (cx - 29) + ' ' + y + 'h58"/>'; });
      o += '<path class="sk-door" d="' + arch(cx, 368, 9, 16) + '"/><path class="sk-dome" d="M' + (cx - 30) + ' 350C' + (cx - 30) + ' 322 ' + (cx - 13) + ' 311 ' + cx + ' 306C' + (cx + 13) + ' 311 ' + (cx + 30) + ' 322 ' + (cx + 30) + ' 350z"/><path class="sk-fin" d="M' + cx + ' 308v-16"/><circle class="sk-knob" cx="' + cx + '" cy="290" r="3"/>';
    });
    return o;
  }
  function arch(cx, base, w, h) {
    var s = base - h * .58, t = base - h;
    return 'M' + (cx - w) + ' ' + base + 'V' + s + 'C' + (cx - w) + ' ' + (t + h * .16) + ' ' + (cx - w * .4) + ' ' + (t + h * .07) + ' ' + cx + ' ' + t + 'C' + (cx + w * .4) + ' ' + (t + h * .07) + ' ' + (cx + w) + ' ' + (t + h * .16) + ' ' + (cx + w) + ' ' + s + 'V' + base + 'z';
  }
  function palm(x, h, lean, k) {
    var tx = x + lean, ty = 530 - h, o = '<path class="sk-trunk" d="M' + x + ' 532Q' + (x + lean * .2) + ' ' + (530 - h * .55) + ' ' + tx + ' ' + ty + '" stroke-width="' + 6 * k + '"/>';
    [-172, -148, -118, -90, -62, -32, -8, 14, 166].forEach(function (a, i) {
      var r = a * Math.PI / 180, l = (74 + (i % 3) * 9) * k, ex = tx + Math.cos(r) * l, ey = ty + Math.sin(r) * l * .62 + 34 * k, mx = tx + Math.cos(r) * l * .55, my = ty + Math.sin(r) * l * .8 - 8 * k;
      o += '<path class="sk-frond" d="M' + tx + ' ' + ty + 'Q' + mx + ' ' + my + ' ' + ex + ' ' + ey + 'Q' + (mx + 2) + ' ' + (my + 17 * k) + ' ' + tx + ' ' + ty + 'z"/>';
    });
    return '<g>' + o + '</g>';
  }
  function stars() {
    var o = '', seed = 7, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (var i = 0; i < 90; i++) o += '<i style="left:' + (rnd() * 100).toFixed(1) + '%;top:' + (rnd() * 62).toFixed(1) + '%;--s:' + (1 + rnd() * 1.8).toFixed(1) + 'px;--d:' + (rnd() * 6).toFixed(1) + 's"></i>';
    return o;
  }
  // Lit part of the moon tonight, from the time since a known new moon.
  function moonPath() {
    var age = ((Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % 29.530588 / 29.530588, r = 20, k = Math.cos(age * 2 * Math.PI), rx = Math.abs(k) * r;
    var wax = age < .5; if (age < .06 || age > .94) { k = .8; rx = .8 * r; }
    return '<path transform="scale(' + (wax ? 1 : -1) + ',1) rotate(-18)" d="M0 -' + r + 'A' + r + ' ' + r + ' 0 0 1 0 ' + r + 'A' + rx.toFixed(1) + ' ' + r + ' 0 0 ' + (k > 0 ? 0 : 1) + ' 0 -' + r + 'z"/>';
  }
  // The drawn scene is the fallback for when a rendered picture cannot load, for example offline.
  function land() {
    var ripples = ''; for (var i = 0; i < 9; i++) ripples += '<path class="sk-ripple" style="--d:' + (i * .7) + 's" d="M' + (240 + (i * 173) % 820) + ' ' + (552 + i * 17) + 'h' + (110 + (i * 61) % 190) + '"/>';
    return '<svg class="sk-land" viewBox="0 0 1600 720" preserveAspectRatio="xMidYMax slice" focusable="false"><defs><linearGradient id="skWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky3)"/><stop offset="1" stop-color="var(--sky1)"/></linearGradient><linearGradient id="skFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="skMask"><rect y="536" width="1600" height="184" fill="url(#skFade)"/></mask>' +
      '<g id="skAll">' + palm(196, 210, -26, 1.05) + palm(118, 168, 22, .9) + palm(1408, 226, 30, 1.1) + palm(1492, 170, -18, .9) + mosque() + '</g></defs>' +
      '<path class="sk-far" d="M0 530v-26q60-22 130-10 70-26 150-4 90-20 160 2h720q80-24 170-4 90-22 150 2 60-16 120 4v36z"/><use href="#skAll"/><rect class="sk-water" y="536" width="1600" height="190" fill="url(#skWater)"/><g mask="url(#skMask)"><use href="#skAll" transform="matrix(1 0 0 -1 0 1070)"/></g><path class="sk-bank" d="M0 528h1600v8q-400 7-800 5t-800-5z"/>' + ripples + '</svg>';
  }
  var DISC = '<image href="/assets/scene/moon.webp" x="-20" y="-20" width="40" height="40"';
  function build() {
    var host = document.getElementById('skyScene'); if (!host) return;
    host.innerHTML = '<div class="sk-stars">' + stars() + '</div><div class="sk-clouds"></div><div class="sk-shade"></div><div class="sk-orb" id="skOrb"><svg viewBox="-30 -30 60 60"><defs><clipPath id="skPhase">' + moonPath() + '</clipPath></defs><g class="sk-moon">' + DISC + ' opacity=".12"/>' + DISC + ' clip-path="url(#skPhase)"/></g></svg></div>' +
      '<div class="sk-shots" id="skShots"></div>';
  }
  // One rendered picture per prayer time, with its own light; a new one fades in over the last.
  var small = window.matchMedia('(max-width:600px)'), shown = '';
  function shot(k) {
    var host = document.getElementById('skShots'), src = '/assets/scene/' + k + (small.matches ? '-m' : '') + '.webp';
    if (!host || src === shown || (window.LOIPages && LOIPages.current() !== 'home')) return; shown = src;
    var im = new Image(); im.alt = ''; im.decoding = 'async'; im.fetchPriority = 'high';
    im.onload = function () {
      if (shown !== src) return;
      var old = [].slice.call(host.children); host.appendChild(im); void im.offsetWidth; im.className = 'is-on';
      setTimeout(function () { old.forEach(function (e) { e.remove(); }); }, 1300);
    };
    im.onerror = function () { if (shown === src && !host.children.length) host.innerHTML = land(); };
    im.src = src;
  }
  (small.addEventListener ? small.addEventListener.bind(small, 'change') : small.addListener.bind(small))(function () { paint(); });

  function phase(at, t) {
    var m = 6e4;
    if (at < t.fajr || at >= t.isha) return 'isha';
    if (at < t.sunrise) return 'fajr';
    if (+at < +t.sunrise + 50 * m) return 'sunrise';
    if (at < t.asr) return 'dhuhr';
    if (+at < +t.maghrib - 25 * m) return 'asr';
    return 'maghrib';
  }
  function paint() {
    var t = T.day(0), at = preview ? new Date(+t[preview] + 15 * 6e4) : new Date(T.clock()), p = phase(at, t);
    root.setAttribute('data-waqt', p); shot(p);
    var orb = document.getElementById('skOrb'); if (!orb) return;
    var sun = at >= t.sunrise && at < t.maghrib, a, b;
    if (sun) { a = +t.sunrise; b = +t.maghrib; } else if (at < t.sunrise) { a = +T.day(-1).maghrib; b = +t.sunrise; } else { a = +t.maghrib; b = +T.day(1).sunrise; }
    var f = Math.min(1, Math.max(0, (at - a) / (b - a)));
    orb.className = 'sk-orb ' + (sun ? 'is-sun' : 'is-moon');
    orb.style.setProperty('--f', f.toFixed(3));
    orb.style.setProperty('--h', Math.sin(Math.PI * f).toFixed(3));
  }
  var ribbon, nextBox;
  function draw() {
    ribbon = document.getElementById('skyRibbon'); nextBox = document.getElementById('skyNext'); if (!ribbon) return;
    var n = T.now();
    ribbon.innerHTML = T.KEYS.map(function (k) {
      return '<button type="button" data-k="' + k + '" class="' + (k === n.current && k !== 'sunrise' ? 'is-now' : '') + '" aria-pressed="' + (preview === k) + '"><span>' + T.name(k) + '</span><b>' + T.fmt(n.today[k], true) + '</b></button>';
    }).join('');
    var place = LOI.esc(T.placeName());
    nextBox.innerHTML = '<p>' + LOI.pick('পরের নামাজ', 'Next prayer', 'الصلاة القادمة') + '</p><strong>' + T.name(n.next) + ' <span>' + T.fmt(n.nextAt) + '</span></strong><div class="sky-count" id="skyCount" role="timer"></div>' + (T.doubt() ? '<a class="sky-warn" href="/prayer">' + (T.doubt() === 'guess' ? LOI.pick('সময় ' + place + ' ধরে, আপনার এলাকা বাছুন', 'Times for ' + place + ', choose your area', 'الأوقات لمدينة ' + place + '، اختر منطقتك') : LOI.pick('সময় ' + place + ' ধরে, এলাকা বদলাবেন?', 'Times for ' + place + ', have you moved?', 'الأوقات لمدينة ' + place + '، هل انتقلت؟')) :
      '<a href="/prayer">' + place + ', ' + LOI.pick('স্থান বদলান', 'change place', 'تغيير المكان')) + '</a>';
    drawn = n.next + n.current; tick();
  }
  var drawn = '', back;
  // Another time's sky is only a short look; the real one comes back by itself.
  function live() { clearTimeout(back); preview = null; paint(); draw(); }
  function tick() {
    var el = document.getElementById('skyCount'); if (!el) return;
    var n = T.now(); if (drawn && n.next + n.current !== drawn) { paint(); return draw(); }
    el.textContent = T.left(n.nextAt - T.clock());
  }
  // The same scene as a picture, for the shareable images.
  var COLOURS = { fajr: ['#1A2350', '#5A4A86', '#EAA78F', '#6A4450', '#4D3043', '#F4C877', '#1D2C44'], dhuhr: ['#0F5C9E', '#3A8BC4', '#BFE3F0', '#B5673F', '#8D4729', '#3B1D18', '#1F6048'],
    maghrib: ['#2A1B4D', '#9C3A5F', '#F79B57', '#5A2A3C', '#3F1C31', '#FFC56B', '#26173A'], isha: ['#060C20', '#0D2342', '#1F4A60', '#24384D', '#17283B', '#F6C365', '#0B1B2B'] };
  window.LOISky = { colours: COLOURS, picture: function (k) {
    var c = COLOURS[k];
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="60 240 1480 300" width="1480" height="300"><style>.sk-wall,.sk-tower,.sk-dome{fill:' + c[3] + '}.sk-dome,.sk-tower{stroke:' + c[4] + ';stroke-width:1.5}.sk-dome2,.sk-frame{fill:' + c[4] + '}.sk-door{fill:' + c[5] + '}.sk-cornice{fill:none;stroke:' + c[4] + ';stroke-width:4}.sk-fin{stroke:' + c[4] + ';stroke-width:2.4}.sk-knob{fill:#DDB65C}.sk-trunk{fill:none;stroke:' + c[6] + ';stroke-linecap:round}.sk-frond{fill:' + c[6] + '}</style>' + palm(196, 210, -26, 1.05) + palm(118, 168, 22, .9) + palm(1408, 226, 30, 1.1) + palm(1492, 170, -18, .9) + mosque() + '<path fill="' + c[6] + '" d="M0 528h1600v20H0z"/></svg>';
  } };
  build(); paint(); draw();
  document.addEventListener('loi:page', function (e) { if (e.detail === 'home') paint(); });
  document.getElementById('skyRibbon').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var k = b.getAttribute('data-k'); preview = preview === k ? null : k; paint(); draw();
    clearTimeout(back); if (preview) back = setTimeout(live, 8000);
  });
  setInterval(function () { if (!document.hidden && LOIPages.current() === 'home') tick(); }, 1000);
  setInterval(paint, 60000);
  T.onChange(live);
  LOI.onLang(draw);
  T.syncClock(); document.addEventListener('visibilitychange', function () { if (!document.hidden) { T.syncClock(); live(); } });
})();
