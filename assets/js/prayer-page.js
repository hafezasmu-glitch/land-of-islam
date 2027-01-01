// Prayer times page: today, qibla compass, the month and the settings.
(function () {
  'use strict';
  var T = LOITimes, P = LOI.pick, N = LOI.digits, root = document.getElementById('prayerRoot'), heading = null, listening = false;
  function opts(list, cur) { return list.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === cur ? ' selected' : '') + '>' + LOI.esc(x[1]) + '</option>'; }).join(''); }
  function draw() {
    if (!root) return;
    var s = T.settings, n = T.now(), q = T.qibla(), d = T.dayAt(), pl = LOI.lang() === 'bn' ? 0 : 1, mine = -1;
    var places = LOI_PLACES.map(function (p, i) { if (p[1] === s.place.en) mine = i; return [String(i), p[pl]]; });
    if (mine < 0) places.unshift(['-1', T.placeName()]);
    var byName = function (a, b) { return a[1].localeCompare(b[1], pl ? 'en' : 'bn'); }, home = [], far = [];
    places.forEach(function (x) { (x[0] !== '-1' && LOI_PLACES[x[0]][4] === 'Asia/Dhaka' ? home : far).push(x); });
    home.sort(byName); far.sort(function (a, b) { return (b[0] === '-1') - (a[0] === '-1') || byName(a, b); });
    var group = function (t, l) { return '<optgroup label="' + t + '">' + opts(l, String(mine)) + '</optgroup>'; }, bd = group(P('বাংলাদেশের ৬৪ জেলা', 'Bangladesh, 64 districts', 'بنغلاديش'), home), out = group(P('অন্যান্য শহর', 'Other cities', 'مدن أخرى'), far);
    var areas = T.zone() === 'Asia/Dhaka' || s.place.tz === 'Asia/Dhaka' ? bd + out : out + bd, warn = T.doubtText();
    var days = new Date(d.y, d.m, 0).getDate(), rows = '';
    for (var i = 1; i <= days; i++) { var x = T.forDay(d.y, d.m, i); rows += '<tr class="' + (i === d.d ? 'is-today' : '') + '"><td>' + N(i) + '</td>' + T.KEYS.map(function (k) { return '<td>' + T.fmt(x[k], true) + '</td>'; }).join('') + '</tr>'; }
    var ticks = ''; for (i = 0; i < 72; i++) ticks += '<path d="M0 -' + (i % 6 ? 112 : 106) + 'V-117" transform="rotate(' + i * 5 + ')"/>';
    root.innerHTML = (warn ? '<p class="pray-warn" role="status">' + LOI.esc(warn) + ' <button type="button" class="btn btn-ghost" id="prYes">' + P(T.placeName() + ' ঠিক আছে', 'Keep ' + T.placeName(), 'إبقاء ' + T.placeName()) + '</button></p>' : '') + '<div class="pray-place"><label class="field"><span>' + P('আপনার এলাকা', 'Your area', 'منطقتك') + '</span><select id="prPlace">' + areas + '</select></label><button type="button" class="btn btn-primary" id="prLocate">' + P('আমার অবস্থান ব্যবহার করুন', 'Use my location', 'استخدم موقعي') + '</button></div>' +
      '<div class="tool-grid pray-grid"><div class="tool"><div class="tool-head"><h3>' + LOIHijri.greg(LOIHijri.todayMs(), { weekday: 'long' }) + '</h3><span>' + LOIHijri.text(LOIHijri.ofMs(LOIHijri.todayMs())) + '</span></div><div class="pray-next"><span>' + T.name(n.next) + P(' পর্যন্ত বাকি', ' in', ' بعد') + '</span><strong id="prCount" role="timer"></strong></div>' +
      '<ul class="pray-list">' + T.KEYS.map(function (k) { return '<li class="' + (k === n.current && k !== 'sunrise' ? 'is-now' : '') + (k === n.next ? ' is-next' : '') + '"><span>' + T.name(k) + '</span><b>' + T.fmt(n.today[k]) + '</b></li>'; }).join('') + '</ul></div>' +
      '<div class="tool qibla"><h3>' + P('কিবলার দিক', 'Qibla direction', 'اتجاه القبلة') + '</h3><svg viewBox="-152 -152 304 304" role="img" aria-label="' + P('কিবলা', 'Qibla', 'القبلة') + ' ' + Math.round(q) + '°"><circle class="qb-ring" r="121"/><g id="qbDial"><g class="qb-ticks">' + ticks + '</g><text y="-130">' + P('উ', 'N', 'ش') + '</text><text x="138" y="7">' + P('পূ', 'E', 'ق') + '</text><text y="145">' + P('দ', 'S', 'ج') + '</text><text x="-138" y="7">' + P('প', 'W', 'غ') + '</text><g transform="rotate(' + q.toFixed(1) + ')"><path class="qb-needle" d="M0 -68 12 14 0 4 -12 14z"/><g transform="translate(0 -88)"><rect class="qb-kaaba" x="-13" y="-13" width="26" height="26" rx="2"/><path class="qb-band" d="M-13 -5h26"/></g></g></g><circle class="qb-pin" r="5"/></svg>' +
      '<p class="qb-deg" id="qbText"></p><button type="button" class="btn btn-ghost" id="qbStart">' + P('কম্পাস চালু করুন', 'Start the compass', 'شغّل البوصلة') + '</button><p class="note" id="qbNote">' + P('মোবাইলে কম্পাস চালু করে ফোন সমান করে ধরুন। কম্পিউটারে উত্তর দিক থেকে কোণ দেখে নিন।', 'On a phone, start the compass and hold the phone flat. On a computer, use the angle from north.', 'على الهاتف شغّل البوصلة وأمسكه أفقيًا. على الحاسوب استخدم الزاوية من الشمال.') + '</p></div></div>' +
      '<details class="tool"><summary>' + P('এই মাসের সময়সূচি', 'This month', 'جدول الشهر') + '</summary><div class="table-wrap"><table class="times"><thead><tr><th>' + P('তারিখ', 'Date', 'التاريخ') + '</th>' + T.KEYS.map(function (k) { return '<th>' + T.name(k) + '</th>'; }).join('') + '</tr></thead><tbody>' + rows + '</tbody></table></div></details>' +
      '<details class="tool"><summary>' + P('হিসাবের নিয়ম বদলান', 'Change how times are worked out', 'تغيير طريقة الحساب') + '</summary><div class="pray-set"><label class="field"><span>' + P('পদ্ধতি', 'Method', 'الطريقة') + '</span><select id="prMethod">' + opts(Object.keys(T.METHODS).map(function (k) { return [k, P.apply(null, T.METHODS[k])]; }), s.method) + '</select></label>' +
      '<label class="field"><span>' + P('আসরের সময়', 'Asr time', 'وقت العصر') + '</span><select id="prAsr">' + opts([['1', P('হানাফি', 'Hanafi', 'الحنفي')], ['0', P('শাফেয়ি, মালিকি, হাম্বলি', 'Shafi, Maliki, Hanbali', 'الشافعي والمالكي والحنبلي')]], s.hanafi ? '1' : '0') + '</select></label>' +
      T.KEYS.map(function (k) { return '<label class="field"><span>' + T.name(k) + P(' (± মিনিট)', ' (± minutes)', ' (± دقيقة)') + '</span><input type="number" min="-30" max="30" data-adj="' + k + '" value="' + (s.adjust[k] || 0) + '"></label>'; }).join('') + '</div><p class="note">' + P('স্থানীয় মসজিদের সময়ের সাথে কয়েক মিনিট পার্থক্য হলে এখানে মিলিয়ে নিন।', 'If your local mosque differs by a few minutes, adjust it here.', 'إذا اختلف توقيت مسجدك بضع دقائق فعدّله هنا.') + '</p></details>';
    drawn = n.next; qibla(); tick();
    root.querySelector('#prPlace').onchange = function () { var i = Number(this.value); if (i >= 0) T.setPlace(T.fromPlace(LOI_PLACES[i])); };
    var yes = root.querySelector('#prYes'); if (yes) yes.onclick = function () { T.set({ away: T.zone() }); };
    root.querySelector('#prMethod').onchange = function () { T.set({ method: this.value }); };
    root.querySelector('#prAsr').onchange = function () { T.set({ hanafi: this.value === '1' }); };
    root.querySelectorAll('[data-adj]').forEach(function (x) { x.onchange = function () { var a = Object.assign({}, s.adjust); a[x.getAttribute('data-adj')] = Math.max(-30, Math.min(30, parseInt(x.value, 10) || 0)); var open = true; T.set({ adjust: a }); root.querySelectorAll('details')[1].open = open; }; });
    root.querySelector('#prLocate').onclick = function () {
      var b = this; b.disabled = true; b.textContent = P('খোঁজা হচ্ছে…', 'Finding…', 'جارٍ البحث…');
      T.locate().catch(function () { showToast(P('অবস্থান পাওয়া যায়নি। ব্রাউজারে লোকেশনের অনুমতি দিন অথবা তালিকা থেকে এলাকা বাছুন।', 'Location not found. Allow location in the browser or pick an area from the list.', 'تعذّر تحديد الموقع. اسمح بالموقع أو اختر من القائمة.')); draw(); });
    };
    root.querySelector('#qbStart').onclick = start;
    if (listening) root.querySelector('#qbStart').hidden = true;
  }
  var drawn = null;
  function tick() { var el = document.getElementById('prCount'); if (!el) return; var n = T.now(); if (n.next !== drawn) return draw(); el.textContent = T.left(n.nextAt - T.clock()); }
  function qibla() {
    var q = T.qibla(), dial = document.getElementById('qbDial'), txt = document.getElementById('qbText'); if (!dial) return;
    if (heading === null) { txt.textContent = P('উত্তর থেকে ', '', '') + N(Math.round(q)) + P('° ঘড়ির কাঁটার দিকে', '° clockwise from north', '° من الشمال باتجاه عقارب الساعة'); return; }
    dial.setAttribute('transform', 'rotate(' + (-heading).toFixed(1) + ')');
    var off = ((q - heading + 540) % 360) - 180;
    txt.classList.toggle('is-ok', Math.abs(off) < 5);
    txt.textContent = Math.abs(off) < 5 ? P('আপনি কিবলামুখী আছেন', 'You are facing the qibla', 'أنت باتجاه القبلة') : (off > 0 ? P('ডানে ঘুরুন ', 'Turn right ', 'استدر يمينًا ') : P('বামে ঘুরুন ', 'Turn left ', 'استدر يسارًا ')) + N(Math.round(Math.abs(off))) + '°';
  }
  function onTurn(e) {
    var h = null;
    if (typeof e.webkitCompassHeading === 'number') h = e.webkitCompassHeading;
    else if (e.absolute && e.alpha !== null) h = (360 - e.alpha + ((screen.orientation && screen.orientation.angle) || 0)) % 360;
    if (h === null) return;
    heading = h; qibla();
  }
  function start() {
    var none = function () { if (heading === null) { listening = false; var n = document.getElementById('qbNote'), b = document.getElementById('qbStart'); if (b) b.hidden = false; if (n) n.textContent = P('এই ডিভাইসে কম্পাস পাওয়া যায়নি। উপরের কোণ ধরে উত্তর দিক থেকে কিবলা মিলিয়ে নিন।', 'No compass was found on this device. Use the angle above, measured from north.', 'لم يتم العثور على بوصلة. استخدم الزاوية أعلاه من الشمال.'); } };
    var go = function () { listening = true; window.addEventListener('deviceorientationabsolute', onTurn); window.addEventListener('deviceorientation', onTurn); document.getElementById('qbStart').hidden = true; setTimeout(none, 2500); };
    if (window.DeviceOrientationEvent && DeviceOrientationEvent.requestPermission) DeviceOrientationEvent.requestPermission(true).then(go, go); // 'true' asks for compass readings; without them the note appears
    else go();
  }
  draw(); T.onChange(draw); LOI.onLang(draw);
  setInterval(function () { if (!document.hidden && LOIPages.current() === 'prayer') tick(); }, 1000);
})();
