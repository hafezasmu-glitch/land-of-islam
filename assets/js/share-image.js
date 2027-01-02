// Turns an ayah, hadith or dua into a picture that can be saved or shared. Drawn in the browser; the text is never shortened.
window.LOIShareImage = (function () {
  'use strict';
  var P = LOI.pick, box, item, st = { theme: 'isha', size: 'post' }, SIZES = { post: [1080, 1350], story: [1080, 1920], square: [1080, 1080] }, turn = 0, art = {};
  function picture(svg) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); }); }
  function wrap(g, text, width) {
    var out = []; String(text).split(/\n+/).forEach(function (para) { var line = ''; para.split(/\s+/).forEach(function (w) { var t = line ? line + ' ' + w : w; if (line && g.measureText(t).width > width) { out.push(line); line = w; } else line = t; }); if (line) out.push(line); });
    return out;
  }
  function shot(src) { return art[src] = art[src] || new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { delete art[src]; ok(null); }; i.src = src; }); }
  function girih() { var m = getComputedStyle(document.documentElement).getPropertyValue('--girih').match(/url\("?(.*?)"?\)\s*$/); return m ? shot(m[1].replace(/\\"/g, '"')) : null; }
  // Breaks the text into the same number of lines at the narrowest width, so no line is left with one word.
  function balance(g, text, width) { var best = wrap(g, text, width), n = best.length, w = width, t; while (n > 1 && (w -= width * .03) > width * .55) { t = wrap(g, text, w); if (t.length > n) break; best = t; } return best; }
  function star(g, x, y, r) { g.beginPath(); for (var i = 0; i < 16; i++) { var a = Math.PI * i / 8, k = i % 2 ? r * .62 : r; g.lineTo(x + Math.sin(a) * k, y - Math.cos(a) * k); } g.closePath(); }
  // The pointed arch that frames the poster; "in" moves the line inwards.
  function arch(g, W, H, rise, inset) {
    var l = 40 + inset, r = W - l, t = 40 + inset * 1.25, s = t + rise, c = W / 2, w = c - l, f = H - 40 - inset;
    g.beginPath(); g.moveTo(l, f); g.lineTo(l, s); g.bezierCurveTo(l, t + rise * .42, c - w * .46, t + rise * .3, c, t); g.bezierCurveTo(c + w * .46, t + rise * .3, r, t + rise * .42, r, s); g.lineTo(r, f); g.closePath();
  }
  function pill(g, x, y, w, h) { var r = h / 2; g.beginPath(); g.arc(x + r, y + r, r, Math.PI / 2, Math.PI * 1.5); g.arc(x + w - r, y + r, r, -Math.PI / 2, Math.PI / 2); g.closePath(); }
  function tinted(im, w, h, colour) { var c = document.createElement('canvas'), g = c.getContext('2d'); c.width = w; c.height = h; g.drawImage(im, 0, 0, w, h); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = .6; g.fillStyle = colour; g.fillRect(0, 0, w, h); return c; }

  // Sky from top to horizon, frame, text veil, cloud colour and strength, sun or moon.
  var LOOK = {
    fajr: { sky: ['#171A45', '#43386F', '#A8658A', '#F0B08E'], frame: '#21183C', veil: '20,16,52', cloud: '#E79BA0', c: .5, moon: 1 },
    dhuhr: { sky: ['#07467C', '#1768A4', '#4C9DCB', '#CDE9F0'], frame: '#07403C', veil: '4,48,88', cloud: '#FFFFFF', c: .75 },
    maghrib: { sky: ['#2B1443', '#6C2550', '#C2503F', '#FFB25E'], frame: '#35101F', veil: '52,14,48', cloud: '#FF9A62', c: .6 },
    isha: { sky: ['#040A1C', '#08203C', '#0E3B54', '#1F6672'], frame: '#05292A', veil: '4,14,32', cloud: '#7FB4C8', c: .22, moon: 1 }
  };
  // Three layouts, from a large picture with large letters to a small one for long texts. The first that fits is used.
  var LAYOUTS = [{ rise: 330, scene: 'near', top: 560, min: .86, max: 1.3 }, { rise: 250, scene: 'far', top: 400, min: .6, max: 1.1 }, { rise: 150, scene: 'far', top: 176, min: .3, max: .7, veil: .8 }];

  async function draw(canvas) {
    var me = ++turn, s = SIZES[st.size], W = s[0], H = s[1], c = W / 2, L = LOOK[st.theme], g = canvas.getContext('2d');
    var UI = '"Anek Bangla","Noto Naskh Arabic",sans-serif', AR = '"Scheherazade New",serif', all = [item.tr, item.ref, item.kind, item.theme].join(' ') + 'কabc০1';
    var got = await Promise.all([shot('/assets/scene/' + st.theme + '-m.webp'), shot('/assets/scene/' + st.theme + '.webp'), shot('/assets/scene/clouds.webp'), shot('/icons/icon-192.png'), girih()].concat(
      ['500', '600', '700', '800'].map(function (w) { return document.fonts.load(w + ' 40px "Anek Bangla"', all); }), [document.fonts.load('600 40px "Noto Naskh Arabic"', all + 'ا'), document.fonts.load('60px "Scheherazade New"', item.ar || 'ا')]));
    var near = got[0], far = got[1], cloud = got[2], logo = got[3], tile = got[4], drawn = near && far ? null : await picture(LOISky.picture(st.theme)); if (me !== turn) return null;

    /* Measure first, so the picture can make room for the text */
    var lay, a, b, ar, tr, th, head, total, k, i, width, t0, t1, ok = false;
    for (i = 0; i < LAYOUTS.length && !ok; i++) {
      lay = LAYOUTS[i]; if (st.size === 'square' && !i) continue;
      width = W - (i === 2 ? 170 : 210); t0 = i === 2 ? 128 : lay.rise * .5 + 14; t1 = H - lay.top;
      if (st.size === 'story') { t0 += i === 2 ? 40 : 90; }
      for (k = lay.max; k >= lay.min; k -= .03) {
        a = Math.round(76 * k); b = Math.round(44 * k); if (b < 21) break;
        g.font = '800 ' + Math.round(Math.max(40, 58 * Math.min(1, k))) + 'px ' + UI; th = item.theme ? balance(g, item.theme, i === 2 ? 760 : 640) : [];
        g.font = a + 'px ' + AR; ar = item.ar ? balance(g, item.ar, width) : []; g.font = '600 ' + b + 'px ' + UI; tr = item.tr ? balance(g, item.tr, width) : [];
        head = (item.kind ? 62 : 0) + th.length * Math.max(40, 58 * Math.min(1, k)) * 1.28 + 20;
        total = head + ar.length * a * 1.72 + (ar.length && tr.length ? b * .9 : 0) + tr.length * b * 1.46 + 96;
        if (total <= t1 - t0) { ok = true; break; }
      }
    }
    if (!ok) return false;

    canvas.width = W; canvas.height = H; g.lineJoin = 'round';
    /* Sky */
    var horizon = H - (lay.scene === 'near' ? 330 : 250), gr = g.createLinearGradient(0, 0, 0, horizon); L.sky.forEach(function (x, j) { gr.addColorStop([0, .38, .74, 1][j], x); }); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    if (L.moon) { g.fillStyle = '#fff'; for (i = 0; i < 110; i++) { var sy = (i * 211.7) % (horizon * .8); g.globalAlpha = (.2 + (i * 37 % 60) / 100) * (1 - sy / horizon); g.beginPath(); g.arc((i * 397.3) % W, sy, .8 + i % 4 * .55, 0, 7); g.fill(); } g.globalAlpha = 1; }
    if (cloud) { var cl = tinted(cloud, 1620, 590, L.cloud); g.globalAlpha = L.c; g.drawImage(cl, -330, horizon - 620); g.globalAlpha = L.c * .5; g.drawImage(cl, -60, horizon - 980); g.globalAlpha = 1; }
    var gx = c, gy = L.moon ? 150 : horizon - 120, gl = g.createRadialGradient(gx, gy, 0, gx, gy, L.moon ? 430 : 620); gl.addColorStop(0, L.moon ? 'rgba(150,190,255,.2)' : 'rgba(255,240,200,.6)'); gl.addColorStop(1, L.moon ? 'rgba(150,190,255,0)' : 'rgba(255,230,180,0)'); g.fillStyle = gl; g.fillRect(0, 0, W, H);

    /* Mosque and lake */
    if (drawn) { var dh = W * 300 / 1480 * 1.1, dy = H - 190; g.drawImage(drawn, -W * .05, dy - dh, W * 1.1, dh); g.fillStyle = LOISky.colours[st.theme][6]; g.fillRect(0, dy - 8, W, H); }
    else if (lay.scene === 'near') g.drawImage(near, 0, H - 960);
    else g.drawImage(far, c - 1920 * .612 * .76, H - 1080 * .76, 1920 * .76, 1080 * .76);
    var fg = g.createLinearGradient(0, H - 250, 0, H); fg.addColorStop(0, 'rgba(' + L.veil + ',0)'); fg.addColorStop(.6, 'rgba(' + L.veil + ',.72)'); fg.addColorStop(1, 'rgba(' + L.veil + ',.92)'); g.fillStyle = fg; g.fillRect(0, H - 250, W, 250);

    /* Veil that keeps the text easy to read */
    var y = t0 + Math.max(0, (t1 - t0 - total) * (st.size === 'story' ? .42 : .4)), v = lay.veil || .5, vg = g.createLinearGradient(0, y - 60, 0, y + total + 90);
    vg.addColorStop(0, 'rgba(' + L.veil + ',0)'); vg.addColorStop(.2, 'rgba(' + L.veil + ',' + v + ')'); vg.addColorStop(.85, 'rgba(' + L.veil + ',' + v + ')'); vg.addColorStop(1, 'rgba(' + L.veil + ',0)'); g.fillStyle = vg; g.fillRect(0, y - 60, W, total + 150);

    /* Frame: everything outside the arch, with the girih pattern and gold lines */
    var gold = g.createLinearGradient(0, 0, W, H); ['#B98A35', '#F7E2A4', '#C99B45', '#FFF1C6', '#B98A35'].forEach(function (x, j) { gold.addColorStop(j / 4, x); });
    g.save(); arch(g, W, H, lay.rise, 0); g.rect(W, 0, -W, H); g.clip('evenodd'); g.fillStyle = L.frame; g.fillRect(0, 0, W, H);
    if (tile) { g.globalAlpha = .5; g.fillStyle = g.createPattern(tile, 'repeat'); g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
    g.restore(); g.strokeStyle = gold; g.lineWidth = 7; arch(g, W, H, lay.rise, 0); g.stroke(); g.lineWidth = 2; arch(g, W, H, lay.rise, 15); g.stroke(); g.lineWidth = 2; g.strokeRect(16, 16, W - 32, H - 32);
    g.fillStyle = gold; [[78, 78], [W - 78, 78]].forEach(function (q) { star(g, q[0], q[1], 24); g.fill(); g.strokeStyle = gold; g.lineWidth = 2; g.beginPath(); g.arc(q[0], q[1], 34, 0, 7); g.stroke(); });

    if (lay.scene === 'near' && L.moon) { g.save(); g.translate(c, 142); g.rotate(-.5); g.shadowColor = 'rgba(255,226,150,.8)'; g.shadowBlur = 34; g.fillStyle = '#FFE9B4'; g.beginPath(); g.arc(0, 0, 32, .899, Math.PI * 2 - .899); g.arc(13, 0, 26, -1.302, 1.302, true); g.closePath(); g.fill(); g.restore(); }

    /* Text */
    g.textAlign = 'center'; g.shadowColor = 'rgba(0,8,24,.5)'; g.shadowBlur = 16;
    var rtl = LOI.lang() === 'ar', dir = function (t) { return rtl && !/[ঀ-৿a-z]/i.test(t) ? 'rtl' : 'ltr'; };
    if (item.kind) { g.direction = dir(item.kind); g.font = '700 27px ' + UI; var pw = g.measureText(item.kind).width + 56; g.save(); g.shadowBlur = 0; pill(g, c - pw / 2, y, pw, 48); g.fillStyle = gold; g.fill(); g.restore(); g.save(); g.shadowBlur = 0; g.fillStyle = L.frame; g.fillText(item.kind, c, y + 33); g.restore(); y += 62; }
    var hs = Math.round(Math.max(40, 58 * Math.min(1, k))); g.fillStyle = '#FFE3A3'; g.font = '800 ' + hs + 'px ' + UI; th.forEach(function (l) { g.direction = dir(l); y += hs * 1.28; g.fillText(l, c, y - hs * .3); }); y += 20;
    g.fillStyle = '#fff'; g.font = a + 'px ' + AR; g.direction = 'rtl'; ar.forEach(function (l) { y += a * 1.72; g.fillText(l, c, y - a * .5); });
    if (ar.length && tr.length) y += b * .9; g.font = '600 ' + b + 'px ' + UI; tr.forEach(function (l) { g.direction = dir(l); y += b * 1.46; g.fillText(l, c, y - b * .42); });
    g.direction = dir(item.ref); g.fillStyle = '#FFE3A3'; var rs = 36; do { g.font = '700 ' + rs + 'px ' + UI; } while (g.measureText(item.ref).width > W - 330 && --rs > 20); var rw = g.measureText(item.ref).width / 2 + 26; g.fillText(item.ref, c, y + 66);
    g.shadowBlur = 0; g.strokeStyle = gold; g.lineWidth = 2; [-1, 1].forEach(function (d) { var x = c + d * (rw + 8); star(g, x, y + 54, 9); g.fillStyle = gold; g.fill(); g.beginPath(); g.moveTo(x + d * 18, y + 54); g.lineTo(x + d * 64, y + 54); g.stroke(); });

    /* Name and address */
    g.direction = 'ltr'; g.font = '700 36px ' + UI; var nw = g.measureText('Land of Islam').width, x0 = c - (nw + 84) / 2, fy = H - 104; g.textAlign = 'left';
    if (logo) { g.save(); g.beginPath(); g.arc(x0 + 32, fy, 32, 0, 7); g.clip(); g.drawImage(logo, x0, fy - 32, 64, 64); g.restore(); g.lineWidth = 2; g.beginPath(); g.arc(x0 + 32, fy, 33, 0, 7); g.stroke(); }
    g.fillStyle = '#fff'; g.fillText('Land of Islam', x0 + 82, fy - 1); g.font = '500 23px ' + UI; g.globalAlpha = .88; g.fillText(WEBSITE_URL.replace(/^https?:\/\//, ''), x0 + 82, fy + 28); g.globalAlpha = 1;
    return true;
  }
  function seg(name, list) { return '<div class="seg" role="group">' + list.map(function (x) { return '<button type="button" data-' + name + '="' + x[0] + '" aria-pressed="' + (st[name] === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>'; }
  async function render() {
    box.innerHTML = '<div class="si-panel"><div class="si-prev"><canvas id="siCanvas"></canvas><p class="si-msg" id="siMsg" hidden></p></div><div class="si-side"><div class="tool-head"><h3>' + P('ছবি বানান', 'Make an image', 'أنشئ صورة') + '</h3><button type="button" class="icon-btn" data-close aria-label="' + P('বন্ধ করুন', 'Close', 'إغلاق') + '"><svg class="li-ic" viewBox="0 0 24 24"><path d="M6 6 18 18M18 6 6 18"/></svg></button></div><p class="si-l">' + P('আকাশ', 'Sky', 'السماء') + '</p>' + seg('theme', [['fajr', LOITimes.name('fajr')], ['dhuhr', LOITimes.name('dhuhr')], ['maghrib', LOITimes.name('maghrib')], ['isha', LOITimes.name('isha')]]) + '<p class="si-l">' + P('মাপ', 'Size', 'الحجم') + '</p>' + seg('size', [['post', P('পোস্ট', 'Post', 'منشور')], ['story', P('স্টোরি', 'Story', 'قصة')], ['square', P('চারকোনা', 'Square', 'مربع')]]) + '<div class="si-go"><button type="button" class="btn btn-primary" id="siShare">' + P('শেয়ার করুন', 'Share', 'مشاركة') + '</button><button type="button" class="btn btn-ghost" id="siSave">' + P('ছবি নামান', 'Download', 'تنزيل') + '</button></div></div></div>';
    var ok = null; try { ok = await draw(box.querySelector('#siCanvas')); } catch (e) { console.error(e); ok = 'err'; }
    if (ok === null) return;
    var m = box.querySelector('#siMsg'), bad = ok !== true; m.hidden = !bad; box.querySelector('#siCanvas').hidden = bad; box.querySelectorAll('.si-go button').forEach(function (b) { b.disabled = bad; });
    if (bad) m.textContent = ok === 'err' ? P('ছবি বানানো যায়নি। আবার চেষ্টা করুন।', 'The image could not be made. Try again.', 'تعذّر إنشاء الصورة.') : st.size === 'story' ? P('লেখাটি একটি ছবির জন্য বেশি বড়। এটি লেখা হিসেবে শেয়ার করুন।', 'This text is too long for one image. Share it as text.', 'النص أطول من أن يناسب صورة واحدة. شاركه نصًا.') : P('লেখাটি এই মাপে ধরছে না। “স্টোরি” মাপ বেছে দেখুন।', 'The text does not fit this size. Try Story.', 'النص لا يناسب هذا الحجم. جرّب القصة.');
  }
  function blob() { return new Promise(function (ok) { box.querySelector('#siCanvas').toBlob(ok, 'image/png'); }); }
  function save(b) { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'land-of-islam.png'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); showToast(P('ছবি নামানো হয়েছে', 'Image downloaded', 'تم تنزيل الصورة')); }
  function close() { box.classList.remove('open'); box.innerHTML = ''; }
  function open(x) {
    item = x; if (!box) {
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
