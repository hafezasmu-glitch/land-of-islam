// Turns an ayah, hadith or dua into a picture that can be saved or shared. Drawn in the browser; the text is never shortened.
window.LOIShareImage = (function () {
  'use strict';
  var P = LOI.pick, box, item, st = { theme: 'isha', size: 'post' }, SIZES = { post: [1080, 1350], story: [1080, 1920], square: [1080, 1080] }, turn = 0;
  function picture(svg) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); }); }
  function wrap(g, text, width) {
    var out = []; String(text).split(/\n+/).forEach(function (para) { var line = ''; para.split(/\s+/).forEach(function (w) { var t = line ? line + ' ' + w : w; if (line && g.measureText(t).width > width) { out.push(line); line = w; } else line = t; }); if (line) out.push(line); });
    return out;
  }
  async function draw(canvas) {
    var me = ++turn, s = SIZES[st.size], W = s[0], H = s[1], c = LOISky.colours[st.theme], g = canvas.getContext('2d');
    var bnText = /[ঀ-৿]/.test(item.tr || ''), trFont = '"Tiro Bangla","Noto Naskh Arabic",serif', arFont = '"Scheherazade New",serif';
    await Promise.all([document.fonts.load('40px "Tiro Bangla"', item.tr || 'a'), document.fonts.load('40px "Tiro Bangla"', 'abc'), document.fonts.load('60px "Scheherazade New"', item.ar || 'ا'), document.fonts.load('600 40px "Anek Bangla"', 'কabc')]);
    var scene = await picture(LOISky.picture(st.theme)); if (me !== turn) return null;
    canvas.width = W; canvas.height = H;
    var gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, c[0]); gr.addColorStop(.62, c[1]); gr.addColorStop(1, c[2]); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    if (st.theme === 'isha' || st.theme === 'fajr') { g.fillStyle = '#fff'; for (var i = 0; i < 70; i++) { g.globalAlpha = .25 + (i * 37 % 60) / 100; g.beginPath(); g.arc((i * 397) % W, (i * 211) % (H * .6), 1 + i % 3, 0, 7); g.fill(); } g.globalAlpha = 1; }
    var sh = W * 300 / 1480 * 1.1, ground = H - 104; g.drawImage(scene, -W * .05, ground - sh, W * 1.1, sh); g.fillStyle = c[6]; g.fillRect(0, ground - 8, W, H);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.direction = 'ltr'; g.font = '600 34px "Anek Bangla",sans-serif'; g.fillText('Land of Islam', W / 2, H - 56); g.globalAlpha = .8; g.font = '400 24px "Anek Bangla",sans-serif'; g.fillText(WEBSITE_URL.replace(/^https?:\/\//, ''), W / 2, H - 22); g.globalAlpha = 1;
    var top = 84, bottom = ground - sh - 26, width = W - 150, fits = false, ar, tr, a, b, total;
    for (var k = 1; k > .3; k -= .04) {
      a = Math.round(72 * k); b = Math.round(42 * k); if (b < 22) break;
      g.font = a + 'px ' + arFont; ar = item.ar ? wrap(g, item.ar, width) : []; g.font = b + 'px ' + trFont; tr = item.tr ? wrap(g, item.tr, width) : [];
      total = ar.length * a * 1.75 + (ar.length && tr.length ? b * 1.1 : 0) + tr.length * b * 1.6 + 92;
      if (total <= bottom - top) { fits = true; break; }
    }
    if (!fits) return false;
    var y = top + (bottom - top - total) / 2; g.fillStyle = '#fff'; g.shadowColor = 'rgba(0,10,30,.45)'; g.shadowBlur = 14;
    g.font = a + 'px ' + arFont; g.direction = 'rtl'; ar.forEach(function (l) { y += a * 1.75; g.fillText(l, W / 2, y - a * .5); });
    if (ar.length) y += b * 1.1; g.direction = LOI.lang() === 'ar' && !bnText ? 'rtl' : 'ltr'; g.font = b + 'px ' + trFont; tr.forEach(function (l) { y += b * 1.6; g.fillText(l, W / 2, y - b * .5); });
    g.direction = 'ltr'; g.fillStyle = '#FFE0A0'; g.font = '600 32px "Anek Bangla","Noto Naskh Arabic",sans-serif'; g.fillText(item.ref, W / 2, y + 66); g.shadowBlur = 0;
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
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('open')) close(); });
    }
    box.classList.add('open'); render().then(function () { var b = box.querySelector('[data-close]'); b && b.focus(); });
  }
  return { open: open };
})();
