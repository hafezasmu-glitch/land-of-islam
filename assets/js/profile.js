// The visitor's name and picture. Kept as loi_profile { name, photo, ts } on the device and, when signed in,
// in the account (sync.js). The picture is made small here, so it needs no file storage and nobody else can open it.
window.LOIProfile = (function () {
  'use strict';
  var P = LOI.pick, KEY = 'loi_profile', W = 320, H = 400, MAX = 36000; // sync.js sends at most 40000 characters per item
  function google() { var s = window.LOIAuth && LOIAuth.getSession(), m = (s && s.user.user_metadata) || {}; return { name: m.full_name || m.name || '', photo: m.avatar_url || m.picture || '' }; }
  // photo: undefined = the picture from Google, '' = no picture
  function get() {
    var v = LOI.load(KEY, {}), g = google();
    return { name: v.name || g.name || LOI.load('loi_quiz_name', '') || '', photo: safe(v.photo === undefined ? g.photo : v.photo) };
  }
  function safe(u) { return /^(data:image\/jpeg;base64,|https:\/\/)/.test(u || '') ? u : ''; }
  function picture(p) {
    var first = p.name ? (window.Intl && Intl.Segmenter ? Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(p.name))[0].segment : Array.from(p.name)[0]) : '';
    return '<span class="pf-face" aria-hidden="true">' + (first ? '<b>' + LOI.esc(first) + '</b>' : '<svg class="li-ic" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c.6-3.8 3.4-5.8 7-5.8s6.4 2 7 5.8"/></svg>') +
      (p.photo ? '<img src="' + LOI.esc(p.photo) + '" alt="" referrerpolicy="no-referrer" onerror="this.remove()">' : '') + '</span>';
  }

  /* ---------- Editing ---------- */
  function edit() {
    var now = get(), img = null, photo, x = 0, y = 0, zoom = 1, drag = null, dlg = document.createElement('dialog');
    dlg.className = 'pf-dialog'; dlg.setAttribute('aria-labelledby', 'pfTitle');
    dlg.innerHTML = '<form method="dialog" novalidate><h2 id="pfTitle">' + P('প্রোফাইল সম্পাদনা', 'Edit profile', 'تعديل الملف الشخصي') + '</h2>' +
      '<div class="pf-photo"><div class="pf-arch" id="pfArch"></div><div class="pf-tools"><label class="btn btn-ghost">' + P('ছবি বাছুন', 'Choose a photo', 'اختر صورة') + '<input type="file" id="pfFile" accept="image/*"></label>' +
      '<button type="button" class="btn btn-ghost" id="pfRemove">' + P('ছবি সরান', 'Remove photo', 'إزالة الصورة') + '</button>' +
      '<label class="field" id="pfZoomRow" hidden><span>' + P('ছবি টেনে ঠিক জায়গায় আনুন, এখানে বড় করুন', 'Drag the photo into place and zoom here', 'اسحب الصورة لضبطها وكبّرها هنا') + '</span><input type="range" id="pfZoom" min="1" max="3" step="0.01" value="1"></label></div></div>' +
      '<label class="field"><span>' + P('আপনার নাম, যেকোনো ভাষায়', 'Your name, in any language', 'اسمك بأي لغة') + '</span><input id="pfName" dir="auto" maxlength="40" autocomplete="name" value="' + LOI.esc(now.name) + '"></label>' +
      '<p class="pf-err" id="pfErr" role="alert"></p><p class="note">' + (window.LOIAuth && LOIAuth.getSession() ? P('নাম ও ছবি আপনার অ্যাকাউন্টে থাকে। অন্য দর্শক দেখতে পান না।', 'Your name and photo are kept in your account. Other visitors cannot see them.', 'يُحفظ الاسم والصورة في حسابك ولا يراهما الزوار الآخرون.') : P('নাম ও ছবি শুধু এই ডিভাইসে থাকে।', 'Your name and photo stay on this device.', 'يبقى الاسم والصورة على هذا الجهاز فقط.')) + '</p>' +
      '<div class="pf-go"><button type="submit" class="btn btn-primary">' + P('সংরক্ষণ করুন', 'Save', 'حفظ') + '</button><button type="button" class="btn btn-ghost" id="pfCancel">' + P('বাতিল', 'Cancel', 'إلغاء') + '</button></div></form>';
    document.body.appendChild(dlg);
    function $(id) { return dlg.querySelector('#' + id); }
    function err(t) { $('pfErr').textContent = t || ''; }
    function still(p) { $('pfArch').innerHTML = picture(p); $('pfZoomRow').hidden = true; $('pfRemove').hidden = !p.photo; }
    function paint(cv) {
      var s = Math.max(W / img.naturalWidth, H / img.naturalHeight) * zoom, w = img.naturalWidth * s, h = img.naturalHeight * s, g = cv.getContext('2d');
      x = Math.max(-(w - W) / 2, Math.min((w - W) / 2, x)); y = Math.max(-(h - H) / 2, Math.min((h - H) / 2, y));
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.imageSmoothingQuality = 'high';
      g.drawImage(img, (W - w) / 2 + x, (H - h) / 2 + y, w, h);
    }
    function repaint() { var cv = $('pfArch').querySelector('canvas'); if (cv && img) paint(cv); }
    still(now);
    $('pfFile').onchange = function () {
      var f = this.files[0]; this.value = ''; if (!f) return; err();
      var im = new Image(), url = URL.createObjectURL(f);
      im.onload = function () {
        URL.revokeObjectURL(url); img = im; x = y = 0; zoom = 1; $('pfZoom').value = 1;
        $('pfArch').innerHTML = '<canvas width="' + W + '" height="' + H + '"></canvas>'; $('pfZoomRow').hidden = false; $('pfRemove').hidden = false; repaint();
      };
      im.onerror = function () { URL.revokeObjectURL(url); err(P('এই ছবিটি খোলা গেল না। JPG বা PNG ছবি বাছুন।', 'This picture could not be opened. Choose a JPG or PNG.', 'تعذّر فتح هذه الصورة. اختر صورة JPG أو PNG.')); };
      im.src = url;
    };
    $('pfRemove').onclick = function () { img = null; photo = ''; err(); still({ name: $('pfName').value.trim(), photo: '' }); };
    $('pfZoom').oninput = function () { zoom = Number(this.value); repaint(); };
    var a = $('pfArch');
    a.onpointerdown = function (e) { if (!img) return; drag = [e.clientX - x / k(), e.clientY - y / k()]; a.setPointerCapture(e.pointerId); };
    a.onpointermove = function (e) { if (!drag) return; x = (e.clientX - drag[0]) * k(); y = (e.clientY - drag[1]) * k(); repaint(); };
    a.onpointerup = a.onpointercancel = function () { drag = null; };
    function k() { return W / a.clientWidth; }
    $('pfName').oninput = function () { err(); };
    $('pfCancel').onclick = function () { dlg.close(); };
    dlg.onclick = function (e) { if (e.target === dlg) dlg.close(); };
    dlg.onclose = function () { dlg.remove(); };
    dlg.querySelector('form').onsubmit = function (e) {
      e.preventDefault();
      var name = $('pfName').value.replace(/\s+/g, ' ').trim(), v = LOI.load(KEY, {});
      if (!name) { err(P('আপনার নাম লিখুন।', 'Enter your name.', 'اكتب اسمك.')); return $('pfName').focus(); }
      if (img) {
        var cv = $('pfArch').querySelector('canvas'), q = .86; paint(cv); photo = cv.toDataURL('image/jpeg', q);
        while (photo.length > MAX && q > .3) { q -= .07; photo = cv.toDataURL('image/jpeg', q); }
      }
      v.name = name; v.ts = Date.now(); if (photo !== undefined) v.photo = photo;
      if (!LOI.save(KEY, v)) return err(P('এই ব্রাউজারে সংরক্ষণ করা যাচ্ছে না।', 'This browser does not allow saving.', 'لا يمكن الحفظ في هذا المتصفح.'));
      dlg.close(); document.dispatchEvent(new CustomEvent('loi:profile'));
      showToast(P('প্রোফাইল সংরক্ষিত হয়েছে', 'Profile saved', 'تم حفظ الملف الشخصي'));
    };
    dlg.showModal();
  }

  // The header button shows the visitor's picture.
  function badge() {
    var b = document.getElementById('navAuthBtn'), p = get(); if (!b) return;
    var old = b.querySelector('.pf-face,svg'), t = document.createElement('template');
    if (!p.name && !p.photo) { if (!old.matches('svg')) { t.innerHTML = '<svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6"/></svg>'; old.replaceWith(t.content); } return; }
    t.innerHTML = picture(p); old.replaceWith(t.content);
  }
  ['loi:profile', 'loi:data', 'loi:session'].forEach(function (n) { document.addEventListener(n, badge); });
  document.addEventListener('DOMContentLoaded', badge);
  return { get: get, picture: picture, edit: edit };
})();
