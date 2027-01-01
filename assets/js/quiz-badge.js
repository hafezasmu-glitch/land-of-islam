// The quiz badge: asks for a name before the quiz and draws a badge with that name afterwards.
// Everything stays in the browser. Names can be in any script.
window.LOIQuizBadge = (function () {
  'use strict';
  var P = LOI.pick, N = LOI.digits, W = 1080, H = 1350, CX = 540, CY = 500, NAME = 'loi_quiz_name', KEEP = 'loi_quiz_badges', art = {};
  var UI = '"Anek Bangla","Noto Naskh Arabic",system-ui,sans-serif';
  var TIERS = {
    gold: { metal: ['#8C6A1F', '#F3DC94', '#C0902F', '#FFF3C4', '#94701F'], sky: 'isha', label: ['সোনালি ব্যাজ', 'Gold badge', 'الوسام الذهبي'], stars: 3 },
    silver: { metal: ['#687780', '#EEF3F6', '#9CABB5', '#FFFFFF', '#6C7B85'], sky: 'fajr', label: ['রুপালি ব্যাজ', 'Silver badge', 'الوسام الفضي'], stars: 2 },
    bronze: { metal: ['#7A4526', '#E9B78C', '#AE683B', '#FFDCBD', '#7A4526'], sky: 'maghrib', label: ['ব্রোঞ্জ ব্যাজ', 'Bronze badge', 'الوسام البرونزي'], stars: 1 },
    part: { metal: ['#0C5A4C', '#A9E0CC', '#3A947D', '#DDF6EC', '#0F6455'], sky: 'dhuhr', label: ['অংশগ্রহণ ব্যাজ', 'Participation badge', 'وسام المشاركة'], stars: 0 }
  };
  function tier(d) { var p = d.total ? d.correct / d.total : 1; return p >= .9 ? 'gold' : p >= .75 ? 'silver' : p >= .5 ? 'bronze' : 'part'; }
  function load(svg) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); }); }
  function girih() { var m = getComputedStyle(document.documentElement).getPropertyValue('--girih').match(/url\("?(.*?)"?\)\s*$/); return new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = m ? m[1].replace(/\\"/g, '"') : ''; }); }
  function metal(g, c, x0, y0, x1, y1) { var l = g.createLinearGradient(x0, y0, x1, y1); c.forEach(function (x, i) { l.addColorStop(i / (c.length - 1), x); }); return l; }
  function scallop(g, r, n, depth) { g.beginPath(); for (var i = 0; i <= 720; i++) { var a = i / 720 * Math.PI * 2, k = r - depth * (1 - Math.abs(Math.sin(a * n / 2))); g.lineTo(CX + Math.sin(a) * k, CY - Math.cos(a) * k); } g.closePath(); }
  function star(g, x, y, r, n, inner) { g.beginPath(); for (var i = 0; i < n * 2; i++) { var a = Math.PI * i / n, k = i % 2 ? r * inner : r; g.lineTo(x + Math.sin(a) * k, y - Math.cos(a) * k); } g.closePath(); }
  function ring(g, r) { g.beginPath(); g.arc(CX, CY, r, 0, 7); }
  function arc(g, text, r, size) {
    g.save(); g.font = '650 ' + size + 'px ' + UI; g.textAlign = 'center'; g.direction = 'ltr'; var gap = size * .2, w = 0, L = text.split(''); L.forEach(function (c) { w += g.measureText(c).width + gap; }); var a = -w / r / 2;
    L.forEach(function (c) { var cw = g.measureText(c).width + gap; a += cw / r / 2; g.save(); g.translate(CX + Math.sin(a) * r, CY - Math.cos(a) * r); g.rotate(a); g.fillText(c, 0, size * .34); g.restore(); a += cw / r / 2; }); g.restore();
  }
  // Largest size at which a line fits; the text itself is never cut.
  function fit(g, text, weight, size, max) { do { g.font = weight + ' ' + size + 'px ' + UI; if (g.measureText(text).width <= max) break; size -= 2; } while (size > 20); return size; }

  async function draw(canvas, d) {
    var k = tier(d), t = TIERS[k], c = LOISky.colours[t.sky], name = d.name || P('আপনার নাম', 'Your name', 'اسمك'), me = canvas._turn = (canvas._turn || 0) + 1;
    await Promise.all(['700 80px', '600 44px', '400 30px'].map(function (f) { return document.fonts.load(f + ' "Anek Bangla"', name + 'কabc০1'); }).concat([document.fonts.load('700 80px "Noto Naskh Arabic"', name), document.fonts.load('600 44px "Noto Naskh Arabic"', 'ا')]));
    art[t.sky] = art[t.sky] || load(LOISky.picture(t.sky)); art.g = art.g || girih();
    var scene = await art[t.sky], tile = await art.g; if (canvas._turn !== me) return;
    var scale = (d.width || W) / W; canvas.width = W * scale; canvas.height = H * scale; var g = canvas.getContext('2d'), i; g.scale(scale, scale); g.textAlign = 'center'; g.lineJoin = 'round';
    var bg = g.createRadialGradient(CX, CY, 120, CX, CY, 980); bg.addColorStop(0, '#12705F'); bg.addColorStop(.55, '#0A4A40'); bg.addColorStop(1, '#052B26'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    if (tile) { g.globalAlpha = .13; g.fillStyle = g.createPattern(tile, 'repeat'); g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
    g.strokeStyle = metal(g, t.metal, 0, 0, W, H); g.lineWidth = 5; g.strokeRect(34, 34, W - 68, H - 68); g.lineWidth = 1.5; g.strokeRect(46, 46, W - 92, H - 92);
    // Medallion
    g.save(); g.shadowColor = 'rgba(0,16,14,.6)'; g.shadowBlur = 50; g.shadowOffsetY = 22; scallop(g, 424, 24, 20); g.fillStyle = metal(g, t.metal, 150, 110, 930, 900); g.fill(); g.restore();
    scallop(g, 408, 24, 19); g.strokeStyle = 'rgba(60,34,8,.4)'; g.lineWidth = 2; g.stroke();
    ring(g, 380); g.fillStyle = '#8C4128'; g.fill();
    g.save(); ring(g, 380); g.clip(); if (tile) { g.globalAlpha = .22; g.fillStyle = g.createPattern(tile, 'repeat'); g.fillRect(0, 0, W, H); } g.restore();
    for (i = 0; i < 60; i++) { var a = i * Math.PI / 30; g.beginPath(); g.arc(CX + Math.sin(a) * 369, CY - Math.cos(a) * 369, 4.5, 0, 7); g.fillStyle = metal(g, t.metal, 150, 110, 930, 900); g.fill(); }
    g.fillStyle = '#FFF4D6'; arc(g, 'LAND OF ISLAM', 329, 46);
    star(g, CX - 312, CY + 30, 17, 8, .62); g.fill(); star(g, CX + 312, CY + 30, 17, 8, .62); g.fill();
    ring(g, 288); g.fillStyle = metal(g, t.metal, 930, 110, 150, 900); g.fill();
    g.save(); ring(g, 275); g.clip(); var s = g.createLinearGradient(0, CY - 275, 0, CY + 200); s.addColorStop(0, c[0]); s.addColorStop(.6, c[1]); s.addColorStop(1, c[2]); g.fillStyle = s; g.fillRect(200, 200, 700, 700);
    g.fillStyle = '#fff'; if (k !== 'part') for (i = 0; i < 34; i++) { g.globalAlpha = .3 + (i * 37 % 60) / 100; g.beginPath(); g.arc(270 + (i * 197) % 540, 236 + (i * 89) % 210, 1.3 + i % 3 * .7, 0, 7); g.fill(); } g.globalAlpha = 1;
    g.fillStyle = '#FFF0C4'; g.beginPath(); g.arc(CX, CY - 168, 46, 0, 7); g.fill(); if (k !== 'part') { g.fillStyle = c[0]; g.beginPath(); g.arc(CX + 19, CY - 180, 40, 0, 7); g.fill(); }
    g.drawImage(scene, CX - 400, CY - 70, 800, 800 * 300 / 1480); g.fillStyle = c[6]; g.fillRect(200, CY + 84, 700, 300); g.restore();
    // Ribbon with the name
    var y = 610, h = 168, tail = '#5E2716';
    g.fillStyle = tail; [[-1, 62], [1, W - 62]].forEach(function (q) { var x = q[1], o = -q[0]; g.beginPath(); g.moveTo(x, y + 40); g.lineTo(x + o * 170, y + 40); g.lineTo(x + o * 170, y + h + 34); g.lineTo(x, y + h + 34); g.lineTo(x + o * 46, y + h / 2 + 37); g.closePath(); g.fill(); });
    g.fillStyle = '#3E170B'; [[138, 1], [W - 138, -1]].forEach(function (q) { g.beginPath(); g.moveTo(q[0], y + h); g.lineTo(q[0] + q[1] * 94, y + h); g.lineTo(q[0] + q[1] * 94, y + h + 34); g.closePath(); g.fill(); });
    g.save(); g.shadowColor = 'rgba(0,10,8,.45)'; g.shadowBlur = 22; g.shadowOffsetY = 8; g.fillStyle = metal(g, t.metal, 138, y, W - 138, y + h); g.fillRect(138, y, W - 276, h); g.restore();
    g.fillStyle = '#A04A2C'; g.fillRect(138, y + 8, W - 276, h - 16); g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(138, y + 8, W - 276, (h - 16) / 2);
    g.fillStyle = '#fff'; g.direction = /[\u0590-\u08FF]/.test(name) ? 'rtl' : 'ltr'; var fs = fit(g, name, 700, 92, W - 350), lines = [name], words = name.split(' '); g.textBaseline = 'middle';
    if (fs < 62 && words.length > 1) { // long names go on two lines, split where the halves are most even
      var best = 1, gap = 1e9; for (i = 1; i < words.length; i++) { var df = Math.abs(words.slice(0, i).join(' ').length - words.slice(i).join(' ').length); if (df < gap) { gap = df; best = i; } }
      lines = [words.slice(0, best).join(' '), words.slice(best).join(' ')]; fs = Math.min(fit(g, lines[0], 700, 62, W - 340), fit(g, lines[1], 700, 62, W - 340)); g.font = '700 ' + fs + 'px ' + UI;
    }
    lines.forEach(function (x, j) { g.fillText(x, CX, y + h / 2 + fs * .05 + (j - (lines.length - 1) / 2) * fs * 1.14); }); g.textBaseline = 'alphabetic';
    // Words below
    g.direction = LOI.lang() === 'ar' ? 'rtl' : 'ltr';
    for (i = 0; i < (d.sample ? 0 : t.stars); i++) { star(g, CX + (i - (t.stars - 1) / 2) * 74, 968, 25, 8, .62); g.fillStyle = metal(g, t.metal, CX - 110, 940, CX + 110, 995); g.fill(); }
    var lab = d.sample ? P('আপনার কুইজ ব্যাজ', 'Your quiz badge', 'وسامك') : P.apply(null, t.label); g.fillStyle = '#FFF4D6'; fit(g, lab, 700, 62, 860); g.fillText(lab, CX, 1062);
    var line = d.sample ? d.cat : d.cat + P(' কুইজ সম্পন্ন করেছেন', ' quiz completed', '، اكتمل الاختبار'); g.fillStyle = '#fff'; fit(g, line, 500, 44, 880); g.fillText(line, CX, 1126);
    if (d.total && k !== 'part') { var sc = P(N(d.total) + 'টি প্রশ্নের মধ্যে ' + N(d.correct) + 'টি সঠিক', d.correct + ' of ' + d.total + ' correct', N(d.correct) + ' صحيحة من ' + N(d.total)); g.globalAlpha = .92; fit(g, sc, 400, 38, 860); g.fillText(sc, CX, 1180); g.globalAlpha = 1; }
    g.globalAlpha = .82; g.font = '400 29px ' + UI; var day = new Intl.DateTimeFormat(LOI.locale(), { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(d.date || Date.now())); g.fillText(day, CX, 1238); g.direction = 'ltr'; g.fillText(WEBSITE_URL.replace(/^https?:\/\//, ''), CX, 1278); g.globalAlpha = 1;
  }

  /* ---------- Name step ---------- */
  function ask(host, cat, start, back) {
    host.innerHTML = '<div class="qa-view qb-ask"><form class="qb-form"><h3>' + P('ব্যাজে কোন নাম থাকবে?', 'Which name goes on your badge?', 'ما الاسم الذي يظهر على وسامك؟') + '</h3><p>' + P('কুইজ শেষ করলে এই নামে একটি Land of Islam ব্যাজ পাবেন।', 'Finish the quiz and you get a Land of Islam badge with this name.', 'أكمل الاختبار لتحصل على وسام أرض الإسلام بهذا الاسم.') + '</p><label class="field"><span>' + P('আপনার নাম, যেকোনো ভাষায়', 'Your name, in any language', 'اسمك بأي لغة') + '</span><input id="qbName" dir="auto" maxlength="40" autocomplete="name" required value="' + LOI.esc(LOI.load(NAME, '') || (window.LOIProfile ? LOIProfile.get().name : '')) + '"></label><p class="qb-err" id="qbErr" role="alert" hidden>' + P('নাম লিখে শুরু করুন।', 'Type your name to start.', 'اكتب اسمك للبدء.') + '</p><div class="qb-go"><button class="btn btn-primary">' + P('কুইজ শুরু করুন', 'Start the quiz', 'ابدأ الاختبار') + '</button><button type="button" class="btn btn-ghost" data-back>' + P('ফিরে যান', 'Go back', 'رجوع') + '</button></div><p class="note">' + (window.LOIAuth && LOIAuth.getSession() ? P('নামটি আপনার অ্যাকাউন্টে থাকে, অন্য কেউ দেখতে পায় না।', 'The name is kept in your account. Nobody else can see it.', 'يُحفظ الاسم في حسابك ولا يراه أحد غيرك.') : P('নামটি শুধু এই ডিভাইসে থাকে।', 'The name stays on this device.', 'يبقى الاسم على هذا الجهاز فقط.')) + '</p></form><canvas class="qb-canvas" role="img" aria-label="' + P('ব্যাজের নমুনা', 'Badge preview', 'معاينة الوسام') + '"></canvas></div>';
    var input = host.querySelector('#qbName'), cv = host.querySelector('canvas'), f = host.querySelector('form'), tm;
    function paint() { draw(cv, { name: clean(input.value), cat: cat, sample: true, width: 540 }); }
    f.noValidate = true; paint(); input.oninput = function () { host.querySelector('#qbErr').hidden = true; clearTimeout(tm); tm = setTimeout(paint, 120); };
    f.onsubmit = function (e) { e.preventDefault(); var n = clean(input.value); if (!n) { host.querySelector('#qbErr').hidden = false; input.focus(); return; } LOI.save(NAME, n); start(n); };
    host.querySelector('[data-back]').onclick = back; if (matchMedia('(min-width:900px)').matches) input.focus({ preventScroll: true });
  }
  function clean(s) { return String(s).replace(/[\u0000-\u001F\u007F<>]/g, '').replace(/\s+/g, ' ').trim(); }

  /* ---------- Badge with buttons ---------- */
  function show(host, d) {
    host.innerHTML = '<canvas class="qb-canvas" role="img" aria-label="' + LOI.esc(P('ব্যাজ: ', 'Badge: ', 'وسام: ') + d.name) + '"></canvas><div class="qb-go"><button type="button" class="btn btn-primary" data-share>' + P('ব্যাজ শেয়ার করুন', 'Share the badge', 'شارك الوسام') + '</button><button type="button" class="btn btn-ghost" data-save>' + P('ব্যাজ নামান', 'Download the badge', 'نزّل الوسام') + '</button></div>';
    var cv = host.querySelector('canvas'), ready = draw(cv, d); ready.then(function () { cv.classList.add('is-in'); });
    async function file() { await ready; return new Promise(function (ok) { cv.toBlob(ok, 'image/png'); }); }
    function save(b) { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'land-of-islam-badge.png'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); showToast(P('ব্যাজ নামানো হয়েছে', 'Badge downloaded', 'تم تنزيل الوسام')); }
    host.querySelector('[data-save]').onclick = async function () { save(await file()); };
    host.querySelector('[data-share]').onclick = async function () { var b = await file(), f = new File([b], 'land-of-islam-badge.png', { type: 'image/png' }); if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f] }).catch(function () {}); else save(b); };
  }
  function keep(d) { LOI.save(KEEP, [d].concat(LOI.load(KEEP, [])).slice(0, 12)); }
  function shelf(host) {
    var all = LOI.load(KEEP, []);
    host.innerHTML = '<h3 class="qa-h2">' + P('আপনার কুইজ ব্যাজ', 'Your quiz badges', 'أوسمتك') + '</h3>' + (all.length ? '<div class="qb-shelf">' + all.map(function (d, i) { return '<button type="button" data-i="' + i + '" aria-label="' + LOI.esc(d.name + ', ' + d.cat) + '"><canvas></canvas></button>'; }).join('') + '</div><div class="qb-one"></div>' : '<p class="note">' + P('একটি কুইজ শেষ করলে আপনার নামের ব্যাজ এখানে থাকবে।', 'Finish a quiz and your badge appears here.', 'أكمل اختبارًا ليظهر وسامك هنا.') + '</p>');
    host.querySelectorAll('[data-i]').forEach(function (b) { var d = all[Number(b.getAttribute('data-i'))]; draw(b.querySelector('canvas'), Object.assign({}, d, { width: 360 })); b.onclick = function () { var o = host.querySelector('.qb-one'); show(o, d); o.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; });
  }
  return { draw: draw, ask: ask, show: show, keep: keep, shelf: shelf };
})();
