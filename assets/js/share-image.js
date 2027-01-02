// Turns an ayah, hadith or dua into a picture that can be saved or shared. Drawn in the browser; the text is never shortened.
window.LOIShareImage = (function () {
  'use strict';
  var P = LOI.pick, box, item, st = { theme: 'isha', size: 'post' }, SIZES = { post: [1080, 1350], story: [1080, 1920], square: [1080, 1080] }, turn = 0;
  function wrap(g, text, width) {
    var out = []; String(text).split(/\n+/).forEach(function (para) { var line = ''; para.split(/\s+/).forEach(function (w) { var t = line ? line + ' ' + w : w; if (line && g.measureText(t).width > width) { out.push(line); line = w; } else line = t; }); if (line) out.push(line); });
    return out;
  }
  // Breaks the text into the same number of lines at the narrowest width, so no line is left with one word.
  function balance(g, text, width) { var best = wrap(g, text, width), n = best.length, w = width, t; while (n > 1 && (w -= width * .03) > width * .55) { t = wrap(g, text, w); if (t.length > n) break; best = t; } return best; }
  // One flat colour world for each prayer: paper from top to bottom, ink, accent, sun or moon, land.
  var LOOK = {
    fajr: { bg: ['#E6E1F0', '#F7DACB'], ink: '#2C2450', hi: '#9A4560', disc: '#F3A58B', land: '#3A2F60' },
    dhuhr: { bg: ['#F7F3E8', '#DDEBE3'], ink: '#103C36', hi: '#9A6408', disc: '#F4C444', land: '#14574C' },
    asr: { bg: ['#FBEBCB', '#F3CF95'], ink: '#46270F', hi: '#9A4312', disc: '#EC8F38', land: '#6B3A1A' },
    maghrib: { bg: ['#7A2345', '#C4503A'], ink: '#FFF4E4', hi: '#FFD08A', disc: '#FFB75E', land: '#3D1230' },
    isha: { bg: ['#0B1830', '#15365A'], ink: '#F6F0E1', hi: '#F2D48B', disc: '#F2D48B', land: '#060E1E' }
  };
  function waqt() { var k = LOITimes.now().current; return k === 'sunrise' ? 'dhuhr' : LOOK[k] ? k : 'isha'; }
  // A small one-domed mosque with the curved Bengal roof line, as one flat shape.
  function mosque(g, x, y, k, colour, light) {
    g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = colour;
    g.beginPath(); g.moveTo(-150, 4); g.lineTo(-150, -92); g.quadraticCurveTo(0, -132, 150, -92); g.lineTo(150, 4); g.fill();
    g.beginPath(); g.moveTo(-84, -104); g.bezierCurveTo(-96, -190, -30, -206, 0, -236); g.bezierCurveTo(30, -206, 96, -190, 84, -104); g.fill();
    g.fillRect(-2.5, -276, 5, 50); g.beginPath(); g.arc(0, -258, 7, 0, 7); g.fill();
    [-1, 1].forEach(function (d) { g.fillRect(d * 150 - 13, -128, 26, 132); g.beginPath(); g.moveTo(d * 150 - 15, -126); g.quadraticCurveTo(d * 150 - 15, -148, d * 150, -162); g.quadraticCurveTo(d * 150 + 15, -148, d * 150 + 15, -126); g.fill(); });
    g.fillStyle = light; [[-82, 17, 54], [0, 23, 70], [82, 17, 54]].forEach(function (q) { g.beginPath(); g.moveTo(q[0] - q[1], 5); g.lineTo(q[0] - q[1], -q[2] * .55); g.quadraticCurveTo(q[0] - q[1], -q[2] * .85, q[0], -q[2] - 8); g.quadraticCurveTo(q[0] + q[1], -q[2] * .85, q[0] + q[1], -q[2] * .55); g.lineTo(q[0] + q[1], 5); g.fill(); });
    g.restore();
  }

  async function draw(canvas) {
    var me = ++turn, s = SIZES[st.size], W = s[0], H = s[1], M = 92, L = LOOK[st.theme], g = canvas.getContext('2d');
    var UI = '"Hind Siliguri","Noto Naskh Arabic",sans-serif', AR = '"Scheherazade New",serif', all = [item.tr, item.ref, item.kind, item.theme].join(' ') + 'কabc০1';
    await Promise.all([document.fonts.load('500 40px "Hind Siliguri"', all), document.fonts.load('700 40px "Hind Siliguri"', all), document.fonts.load('600 40px "Noto Naskh Arabic"', all + 'ا'), document.fonts.load('60px "Scheherazade New"', item.ar || 'ا')]); if (me !== turn) return null;

    /* Measure first: a long text gets smaller letters and a smaller picture, and is never cut */
    var story = st.size === 'story', top = story ? 190 : 88, a, b, hs, th, ar, tr, head, body, foot, k, ok = false;
    for (k = story ? 1.3 : 1.2; k > .3; k -= .03) {
      a = Math.round(78 * k); b = Math.round(46 * k); if (b < 21) break; hs = Math.round(Math.max(38, 54 * Math.min(1, k)));
      foot = k > .8 ? (story ? 470 : 400) : k > .6 ? 290 : 190;
      g.font = '700 ' + hs + 'px ' + UI; th = item.theme ? wrap(g, item.theme, W - 2 * M) : [];
      g.font = a + 'px ' + AR; ar = item.ar ? balance(g, item.ar, W - 2 * M) : []; g.font = '500 ' + b + 'px ' + UI; tr = item.tr ? balance(g, item.tr, W - 2 * M) : [];
      head = (item.kind ? 46 : 0) + th.length * hs * 1.25 + 24; body = ar.length * a * 1.72 + (ar.length && tr.length ? b * .7 : 0) + tr.length * b * 1.5 + 66;
      if (top + head + body <= H - foot) { ok = true; break; }
    }
    if (!ok) return false;

    canvas.width = W; canvas.height = H;
    var gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, L.bg[0]); gr.addColorStop(1, L.bg[1]); g.fillStyle = gr; g.fillRect(0, 0, W, H);

    /* Picture: one sun or moon, one mosque, one line of land */
    var q = foot > 380 ? 1 : foot > 250 ? .66 : .36, ground = H - 112, mx = W - 92 - 165 * q, r = 168 * q;
    g.fillStyle = L.disc; g.beginPath();
    if (st.theme === 'isha') { var cx = mx - 205 * q, cy = ground - 205 * q, R = 52 * q; g.save(); g.translate(cx, cy); g.rotate(-.5); g.scale(R / 32, R / 32); g.arc(0, 0, 32, .899, Math.PI * 2 - .899); g.arc(13, 0, 26, -1.302, 1.302, true); g.closePath(); g.fill(); g.restore(); }
    else { g.arc(mx, ground - { fajr: 40, dhuhr: 150, asr: 112, maghrib: 70 }[st.theme] * q, r, 0, 7); g.fill(); }
    mosque(g, mx, ground, q * .92, L.land, st.theme === 'isha' ? L.disc : st.theme === 'maghrib' ? '#FFB75E' : L.bg[1]);
    g.fillStyle = L.land; g.fillRect(0, ground, W, H - ground);

    /* Text: Arabic from the right edge, the translation from the left */
    var rtl = LOI.lang() === 'ar', y = top, put = function (t) { var right = rtl && !/[ঀ-৿a-z]/i.test(t); g.direction = right ? 'rtl' : 'ltr'; g.textAlign = right ? 'right' : 'left'; return right ? W - M : M; };
    if (item.kind) { g.fillStyle = L.hi; g.font = '500 32px ' + UI; g.fillText(item.kind, put(item.kind), y + 26); y += 46; }
    g.fillStyle = L.ink; g.font = '700 ' + hs + 'px ' + UI; th.forEach(function (l) { y += hs * 1.25; g.fillText(l, put(l), y - hs * .24); }); y += 24;
    y += Math.max(0, (H - foot - y - body) * .5);
    g.font = a + 'px ' + AR; g.direction = 'rtl'; g.textAlign = 'right'; ar.forEach(function (l) { y += a * 1.72; g.fillText(l, W - M, y - a * .5); });
    if (ar.length && tr.length) y += b * .7; g.font = '500 ' + b + 'px ' + UI; tr.forEach(function (l) { y += b * 1.5; g.fillText(l, put(l), y - b * .42); });
    g.fillStyle = L.hi; var rs = 34; do { g.font = '700 ' + rs + 'px ' + UI; } while (g.measureText(item.ref).width > W - 2 * M && --rs > 20); g.fillText(item.ref, put(item.ref), y + 56);

    g.direction = 'ltr'; g.fillStyle = '#FFF6E6'; g.textAlign = 'left'; g.font = '700 32px ' + UI; g.fillText('Land of Islam', M, H - 45); g.globalAlpha = .8; g.textAlign = 'right'; g.font = '500 25px ' + UI; g.fillText(WEBSITE_URL.replace(/^https?:\/\//, ''), W - M, H - 46); g.globalAlpha = 1; g.textAlign = 'left';
    return true;
  }
  function seg(name, list) { return '<div class="seg" role="group">' + list.map(function (x) { return '<button type="button" data-' + name + '="' + x[0] + '" aria-pressed="' + (st[name] === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>'; }
  async function render() {
    box.innerHTML = '<div class="si-panel"><div class="si-prev"><canvas id="siCanvas"></canvas><p class="si-msg" id="siMsg" hidden></p></div><div class="si-side"><div class="tool-head"><h3>' + P('ছবি বানান', 'Make an image', 'أنشئ صورة') + '</h3><button type="button" class="icon-btn" data-close aria-label="' + P('বন্ধ করুন', 'Close', 'إغلاق') + '"><svg class="li-ic" viewBox="0 0 24 24"><path d="M6 6 18 18M18 6 6 18"/></svg></button></div><p class="si-l">' + P('আকাশ', 'Sky', 'السماء') + '</p>' + seg('theme', [['fajr', LOITimes.name('fajr')], ['dhuhr', LOITimes.name('dhuhr')], ['asr', LOITimes.name('asr')], ['maghrib', LOITimes.name('maghrib')], ['isha', LOITimes.name('isha')]]) + '<p class="si-l">' + P('মাপ', 'Size', 'الحجم') + '</p>' + seg('size', [['post', P('পোস্ট', 'Post', 'منشور')], ['story', P('স্টোরি', 'Story', 'قصة')], ['square', P('চারকোনা', 'Square', 'مربع')]]) + '<div class="si-go"><button type="button" class="btn btn-primary" id="siShare">' + P('শেয়ার করুন', 'Share', 'مشاركة') + '</button><button type="button" class="btn btn-ghost" id="siSave">' + P('ছবি নামান', 'Download', 'تنزيل') + '</button></div></div></div>';
    var ok = null; try { ok = await draw(box.querySelector('#siCanvas')); } catch (e) { console.error(e); ok = 'err'; }
    if (ok === null) return;
    var m = box.querySelector('#siMsg'), bad = ok !== true; m.hidden = !bad; box.querySelector('#siCanvas').hidden = bad; box.querySelectorAll('.si-go button').forEach(function (b) { b.disabled = bad; });
    if (bad) m.textContent = ok === 'err' ? P('ছবি বানানো যায়নি। আবার চেষ্টা করুন।', 'The image could not be made. Try again.', 'تعذّر إنشاء الصورة.') : st.size === 'story' ? P('লেখাটি একটি ছবির জন্য বেশি বড়। এটি লেখা হিসেবে শেয়ার করুন।', 'This text is too long for one image. Share it as text.', 'النص أطول من أن يناسب صورة واحدة. شاركه نصًا.') : P('লেখাটি এই মাপে ধরছে না। “স্টোরি” মাপ বেছে দেখুন।', 'The text does not fit this size. Try Story.', 'النص لا يناسب هذا الحجم. جرّب القصة.');
  }
  function blob() { return new Promise(function (ok) { box.querySelector('#siCanvas').toBlob(ok, 'image/png'); }); }
  function save(b) { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'land-of-islam.png'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); showToast(P('ছবি নামানো হয়েছে', 'Image downloaded', 'تم تنزيل الصورة')); }
  function close() { box.classList.remove('open'); box.innerHTML = ''; }
  function open(x) {
    item = x; st.theme = waqt(); if (!box) { // the colours of the prayer time it is now, where the visitor is
     
      box = document.createElement('div'); box.id = 'shareImage'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); document.body.appendChild(box);
      box.addEventListener('click', async function (e) {
        var t = e.target; if (t === box || t.closest('[data-close]')) return close();
        ['theme', 'size'].forEach(function (k) { var b = t.closest('button[data-' + k + ']'); if (b) { st[k] = b.getAttribute('data-' + k); render(); } });
        if (t.closest('#siSave')) save(await blob());
        if (t.closest('#siShare')) { var b = await blob(), f = new File([b], 'land-of-islam.png', { type: 'image/png' }); if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f] }).catch(function () {}); else save(b); }
      });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('open')) { e.stopPropagation(); close(); } }, true);
    }
    box.classList.add('open'); render().then(function () { var b = box.querySelector('[data-close]'); b && b.focus(); });
  }
  return { open: open };
})();
