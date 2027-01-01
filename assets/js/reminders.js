// Prayer reminders on this device. The times are worked out here, by the same code as the prayer page, and only the
// moments of the next 30 days go to the server (supabase/migrations/0007), never the visitor's place.
// Saved as loi_reminders { on, off: { fajr: 1 }, late, named }. Each device has its own setting.
window.LOIReminders = (function () {
  'use strict';
  var P = LOI.pick, T = LOITimes, S = LOISalah, KEY = 'loi_reminders', SENT = 'loi_reminders_sent', DAYS = 30, M = 60000, env = window.LOI_ENV || {}, busy = null, tm;
  var st = LOI.load(KEY, { on: false, off: {}, late: true });
  function save() { LOI.save(KEY, st); }
  function apple() { return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
  // ok, home = iPhone needs the site on the home screen first, blocked, none
  function can() {
    if (!env.SUPABASE_URL || !window.isSecureContext) return 'none';
    if (!('serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window)) return apple() ? 'home' : 'none';
    return Notification.permission === 'denied' ? 'blocked' : 'ok';
  }

  /* ---------- What to send and when ---------- */
  function lateAt(day, k) { // before the end of the time; for Isha before going to bed
    var s = S.span(day, k), a = +s[0], b = +s[1];
    if (k !== 'isha') return Math.max(a + (b - a) / 2, b - (k === 'fajr' ? 20 : 30) * M);
    var t = a + 150 * M, d = T.dayAt(new Date(t)), same = new Date(Date.UTC(d.y, d.m - 1, d.d)).toISOString().slice(0, 10) === day;
    return same ? t : 0;
  }
  function queue(first) {
    var q = [], now = T.clock(), d0 = S.today(), end = 0;
    for (var i = 0; i < DAYS; i++) {
      var day = S.add(d0, i);
      S.FIVE.forEach(function (k) {
        if (st.off[k] || S.done(day, k)) return;
        var a = +S.span(day, k)[0], b = st.late && lateAt(day, k);
        if (a > now) q.push([a, k, 'begin', day]);
        if (b && b > now) q.push([b, k, 'late', day]);
      });
      end = day;
    }
    q.sort(function (x, y) { return x[0] - y[0]; });
    if (q.length) q.push([q[q.length - 1][0] + 60 * M, '', 'end', end]);
    if (first) q.unshift([now, '', 'on', d0]);
    return q.map(function (e) { return [Math.ceil(e[0] / 1000), e[1], e[2], e[3]]; });
  }

  /* ---------- Talking to the server ---------- */
  function rpc(name, args) {
    var s = window.LOIAuth && LOIAuth.getSession(), h = { apikey: env.SUPABASE_ANON_KEY, 'Content-Type': 'application/json' };
    if (s) h.Authorization = 'Bearer ' + s.access_token;
    return fetch(env.SUPABASE_URL + '/rest/v1/rpc/' + name, { method: 'POST', headers: h, body: JSON.stringify(args || {}) }).then(function (r) { if (!r.ok) throw new Error(name + ' ' + r.status); return r.status === 204 ? null : r.json(); });
  }
  function bytes(s) { return Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), function (c) { return c.charCodeAt(0); }); }
  async function subscription(make) {
    var reg = await Promise.race([navigator.serviceWorker.ready, new Promise(function (ok, no) { setTimeout(no, 15000, new Error('no service worker')); })]), sub = await reg.pushManager.getSubscription();
    if (!sub && make) { var key = await rpc('loi_push_key'); if (!key) throw new Error('no key'); sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(key) }); }
    return sub;
  }
  async function send(first) {
    if (Notification.permission !== 'granted') return false;
    var sub = await subscription(true), j = sub.toJSON(), u = window.LOIAuth && LOIAuth.getSession(), q = queue(first);
    // Nothing new: the same moments as last time, sent less than a day ago.
    var id = JSON.stringify([j.endpoint, LOI.lang(), u ? u.user.id : '', st.named !== false, q.map(function (e) { return e[0]; })]), last = LOI.load(SENT, {});
    if (!first && last.id === id && Date.now() - last.at < 864e5) return true;
    await rpc('loi_push_save', { p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth, p_lang: LOI.lang(), p_queue: q, p_named: st.named !== false });
    LOI.save(SENT, { id: id, at: Date.now() });
    return true;
  }
  function refresh() { // after any change, and at every visit
    clearTimeout(tm);
    tm = setTimeout(function () { if (st.on && can() === 'ok') busy = (busy || Promise.resolve()).then(function () { return st.on && send(false); }).catch(function (e) { console.warn('[LandOfIslam] Reminders will be updated later.', e); }); }, 1500);
  }

  async function turnOn() {
    var c = can(); if (c !== 'ok') return c;
    if (await Notification.requestPermission() !== 'granted') return Notification.permission === 'denied' ? 'blocked' : 'asked';
    try { await send(true); } catch (e) { console.warn(e); return 'failed'; }
    st.on = true; save(); return 'on';
  }
  async function turnOff() {
    st.on = false; save(); LOI.save(SENT, {});
    try { var sub = await subscription(false); if (sub) { await rpc('loi_push_remove', { p_endpoint: sub.endpoint }).catch(function () {}); await sub.unsubscribe(); } } catch (e) {}
  }

  /* ---------- "I have prayed" pressed on a notification ---------- */
  async function collect() {
    if (!window.caches) return;
    var c = await caches.open('loi-prayed'), keys = await c.keys(), n = 0;
    for (var r of keys) { var m = /\/prayed\/(\d{4}-\d\d-\d\d)\/([a-z]+)$/.exec(r.url); if (m && S.FIVE.indexOf(m[2]) > -1) { S.mark(m[1], m[2], true); n++; } await c.delete(r); }
    if (n) document.dispatchEvent(new CustomEvent('loi:data'));
  }
  if (navigator.serviceWorker) navigator.serviceWorker.addEventListener('message', function (e) { if (e.data === 'loi-prayed') collect().catch(function () {}); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { collect().catch(function () {}); refresh(); } });
  window.addEventListener('load', function () { collect().catch(function () {}); refresh(); });
  ['loi:data', 'loi:session', 'loi:salah'].forEach(function (n) { document.addEventListener(n, refresh); });
  T.onChange(refresh); LOI.onLang(refresh);

  /* ---------- Settings on the dashboard ---------- */
  var say = '';
  function html() {
    var c = can(), on = st.on && c === 'ok' && Notification.permission === 'granted', h = '<h2>' + P('নামাজের রিমাইন্ডার', 'Prayer reminders', 'تذكير الصلاة') + '</h2>';
    if (on) return h + '<p>' + P('ওয়াক্ত শুরু হলে এই ডিভাইসে মনে করিয়ে দেওয়া হবে, সাইট বন্ধ থাকলেও।', 'This device reminds you when a prayer time begins, even when the site is closed.', 'يذكّرك هذا الجهاز عند دخول الوقت حتى لو كان الموقع مغلقًا.') + '</p><div class="rm-five" role="group">' +
      S.FIVE.map(function (k) { return '<label class="check"><input type="checkbox" data-rm="' + k + '"' + (st.off[k] ? '' : ' checked') + '><span>' + T.name(k) + '</span></label>'; }).join('') + '</div>' +
      '<label class="check"><input type="checkbox" data-rm="late"' + (st.late ? ' checked' : '') + '><span>' + P('পড়েছি না বললে, সময় শেষ হওয়ার আগে আরেকবার মনে করিয়ে দিন', 'If I have not marked it, remind me once more before the time ends', 'إن لم أسجّلها فذكّرني مرة أخرى قبل خروج الوقت') + '</span></label>' +
      naming() +
      '<div class="db-act"><button type="button" class="btn btn-ghost" data-rmdo="off">' + P('রিমাইন্ডার বন্ধ করুন', 'Turn reminders off', 'إيقاف التذكير') + '</button></div>' + note();
    if (c === 'home') return h + '<p>' + P('iPhone ও iPad-এ আগে সাইটটি হোম স্ক্রিনে যোগ করতে হয়:', 'On iPhone and iPad, first add the site to your home screen:', 'على iPhone وiPad أضف الموقع إلى الشاشة الرئيسية أولًا:') + '</p><ol class="plain">' +
      P('<li>Safari-তে নিচের শেয়ার বোতাম চাপুন।</li><li>"Add to Home Screen" বাছুন।</li><li>হোম স্ক্রিনের Land of Islam আইকন থেকে খুলে এই পাতায় আসুন।</li>', '<li>Press the Share button in Safari.</li><li>Choose "Add to Home Screen".</li><li>Open Land of Islam from the home screen and come back to this page.</li>', '<li>اضغط زر المشاركة في Safari.</li><li>اختر «إضافة إلى الشاشة الرئيسية».</li><li>افتح Land of Islam من الشاشة الرئيسية وعد إلى هذه الصفحة.</li>') + '</ol>';
    if (c === 'none') return h + '<p>' + P('এই ব্রাউজারে নোটিফিকেশন আসে না। ফোনের Chrome, Edge, Firefox বা Samsung Internet দিয়ে খুলুন।', 'This browser cannot receive notifications. Open the site in Chrome, Edge, Firefox or Samsung Internet.', 'لا يدعم هذا المتصفح الإشعارات. افتح الموقع في Chrome أو Edge أو Firefox أو Samsung Internet.') + '</p>';
    if (c === 'blocked') return h + '<p>' + P('এই সাইটের নোটিফিকেশন ব্রাউজারে বন্ধ করা আছে। ঠিকানার পাশের চিহ্নে চেপে নোটিফিকেশনের অনুমতি দিন, তারপর পাতাটি আবার খুলুন।', 'Notifications from this site are blocked in your browser. Press the icon beside the address, allow notifications, then reload the page.', 'إشعارات هذا الموقع محظورة في متصفحك. اضغط الرمز بجانب العنوان واسمح بالإشعارات ثم أعد تحميل الصفحة.') + '</p>';
    return h + '<p>' + P('প্রতি ওয়াক্তে ফোনে একটি ছোট্ট ডাক আসবে, আপনার এলাকার সময় ধরে। কোন কোন ওয়াক্তে চান, চালু করার পর বেছে নিতে পারবেন।', 'Get a gentle call on your phone at each prayer, at the times of your area. You can choose which prayers after turning it on.', 'يصلك تذكير لطيف على هاتفك عند كل صلاة حسب مواقيت منطقتك. يمكنك اختيار الصلوات بعد التفعيل.') + '</p>' +
      (T.doubt() ? '<p class="pray-warn"><span>' + LOI.esc(T.doubtText()) + '</span> <a class="btn btn-ghost" href="/prayer">' + P('এলাকা বাছুন', 'Choose area', 'اختر المنطقة') + '</a></p>' : '') +
      '<div class="db-act"><button type="button" class="btn btn-primary" data-rmdo="on">' + P('রিমাইন্ডার চালু করুন', 'Turn reminders on', 'تفعيل التذكير') + '</button></div>' + note();
  }
  function callName() { return LOI.load('loi_profile', {}).call || LOIProfile.get().name; }
  function sample() { // the next reminder, as it will read
    var k = S.FIVE.filter(function (x) { return !st.off[x]; })[0] || 'fajr', c = S.current(), i = S.FIVE.indexOf(c);
    for (var j = 1; c && j <= 5; j++) { var x = S.FIVE[(i + j) % 5]; if (!st.off[x]) { k = x; break; } }
    var n = LOISalahWords.note(k, 'begin', '2027-01-02', { bn: 0, en: 1, ar: 2 }[LOI.lang()] || 0, signed() && st.named !== false ? callName() : '');
    return '<img src="/icons/icon-96.png" alt="" width="40" height="40"><span><b>' + LOI.esc(n.title) + '</b><span>' + LOI.esc(n.body) + '</span></span>';
  }
  function signed() { return !!(window.LOIAuth && LOIAuth.getSession()); }
  function naming() {
    var on = st.named !== false, h = '<div class="rm-sample" id="rmSample">' + sample() + '</div>';
    if (!signed()) return h + '<p class="note">' + P('সাইন ইন করলে রিমাইন্ডারে আপনার নাম ধরে ডাকা হবে।', 'Sign in and the reminders will call you by your name.', 'سجّل الدخول ليناديك التذكير باسمك.') + '</p>';
    return '<label class="check"><input type="checkbox" data-rm="named"' + (on ? ' checked' : '') + '><span>' + P('আমার নাম ধরে ডাকুন। নামটি ফোনের লক স্ক্রিনেও দেখা যেতে পারে।', 'Call me by my name. It may also show on the lock screen.', 'نادني باسمي. قد يظهر الاسم على شاشة القفل أيضًا.') + '</span></label>' +
      '<label class="field rm-call" id="rmCall"' + (on ? '' : ' hidden') + '><span>' + P('কী নামে ডাকব?', 'What should we call you?', 'بماذا نناديك؟') + '</span><input data-rm="call" dir="auto" maxlength="40" value="' + LOI.esc(callName()) + '"></label>' + h;
  }
  function note() { return '<p class="rm-say" role="status">' + say + '</p>'; }
  function mount(el) { el.innerHTML = html(); say = ''; }
  document.addEventListener('click', async function (e) {
    var b = e.target.closest && e.target.closest('[data-rmdo]'); if (!b) return;
    var el = b.closest('.db-remind'); b.disabled = true;
    if (b.getAttribute('data-rmdo') === 'off') await turnOff();
    else {
      var r = await turnOn();
      say = r === 'on' ? P('চালু হয়েছে। এক-দুই মিনিটের মধ্যে একটি নোটিফিকেশন আসবে, সেটি এলে বুঝবেন সব ঠিক আছে।', 'It is on. A notification arrives within a minute or two, which shows that everything works.', 'تم التفعيل. سيصلك إشعار خلال دقيقة أو دقيقتين للتأكد من أن كل شيء يعمل.') :
        r === 'failed' ? P('চালু করা গেল না। ইন্টারনেট দেখে আবার চাপুন।', 'It could not be turned on. Check your connection and press again.', 'تعذّر التفعيل. تحقق من الاتصال واضغط مرة أخرى.') : r === 'asked' ? P('নোটিফিকেশনের অনুমতি দিলে তবেই রিমাইন্ডার আসবে।', 'Reminders need your permission for notifications.', 'يحتاج التذكير إلى إذنك بالإشعارات.') : '';
    }
    if (el) mount(el);
  });
  document.addEventListener('change', function (e) {
    var k = e.target.getAttribute && e.target.getAttribute('data-rm'); if (!k) return;
    if (k === 'call') { // kept with the profile, so it is the same on every device
      var v = LOI.load('loi_profile', {}), c = e.target.value.replace(/\s+/g, ' ').trim();
      if (c && c !== LOIProfile.get().name) v.call = c; else delete v.call;
      v.ts = Date.now(); LOI.save('loi_profile', v); e.target.value = callName();
      document.getElementById('rmSample').innerHTML = sample();
      return showToast(P('সংরক্ষণ হয়েছে', 'Saved', 'تم الحفظ'));
    }
    if (k === 'named') { st.named = e.target.checked; document.getElementById('rmCall').hidden = !st.named; }
    else if (k === 'late') st.late = e.target.checked; else if (e.target.checked) delete st.off[k]; else st.off[k] = 1;
    save(); refresh(); document.getElementById('rmSample').innerHTML = sample();
  });
  return { mount: mount, queue: queue, turnOn: turnOn, turnOff: turnOff };
})();
