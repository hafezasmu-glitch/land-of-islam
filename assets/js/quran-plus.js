// Quran reader extras: word by word meaning, tajweed colours, listening to a whole surah and ayah images.
// Word meanings and tajweed marks come from api.quran.com. The verified text of the reader stays in place if they cannot be loaded.
(function () {
  'use strict';
  var P = LOI.pick, N = LOI.digits, KEY = 'loi_quran_plus', set = Object.assign({ words: false, tajweed: false }, LOI.load(KEY, {})), mem = {}, pane = document.getElementById('readerPane');
  if (!pane) return;
  var ICON = { play: '<path d="M8 5.5v13l11-6.5z"/>', pause: '<path d="M8 5v14M16 5v14"/>', prev: '<path d="M18 6v12l-9-6zM6 6v12"/>', next: '<path d="M6 6v12l9-6zM18 6v12"/>', stop: '<path d="M6 6 18 18M18 6 6 18"/>', image: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="m5 17 5-5 4 4 2-2 4 4M15.5 9.5v.1"/>' };
  function ic(k) { return '<svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true">' + ICON[k] + '</svg>'; }

  /* Tajweed rules, grouped by colour: css class, api names, [Bangla, English, Arabic] */
  var RULES = [
    ['gh', ['ghunnah'], ['গুন্নাহ', 'Ghunnah', 'غنة']],
    ['ik', ['ikhafa', 'ikhafa_shafawi'], ['ইখফা', 'Ikhfa', 'إخفاء']],
    ['iq', ['iqlab'], ['ইকলাব', 'Iqlab', 'إقلاب']],
    ['ig', ['idgham_ghunnah', 'idgham_shafawi', 'idgham_wo_ghunnah', 'idgham_mutajanisayn', 'idgham_mutaqaribayn'], ['ইদগাম', 'Idgham', 'إدغام']],
    ['qa', ['qalaqah'], ['কলকলা', 'Qalqalah', 'قلقلة']],
    ['m2', ['madda_normal'], ['স্বাভাবিক মদ্দ', 'Natural madd', 'مد طبيعي']],
    ['m4', ['madda_permissible'], ['মদ্দে জায়েয', 'Permissible madd', 'مد جائز']],
    ['m5', ['madda_obligatory', 'madda_obligatory_mottasel', 'madda_obligatory_monfasel'], ['মদ্দে ওয়াজিব', 'Obligatory madd', 'مد واجب']],
    ['m6', ['madda_necessary'], ['মদ্দে লাযিম', 'Necessary madd', 'مد لازم']],
    ['si', ['ham_wasl', 'laam_shamsiyah', 'slnt'], ['উচ্চারিত হয় না', 'Not pronounced', 'لا يُنطق']]
  ], CLS = {};
  RULES.forEach(function (r) { r[1].forEach(function (n) { CLS[n] = 'tj-' + r[0]; }); });
  // Only known rule names become markup; everything else is treated as plain text.
  function colour(s) {
    return String(s).replace(/<span class="?end"?>.*?<\/span>/g, '').split(/(<[^>]*>)/).map(function (x) {
      if (x.charAt(0) !== '<') return LOI.esc(x);
      if (/^<\//.test(x)) return '</span>';
      var m = x.match(/class="?'?([a-z_]+)/); return '<span class="' + ((m && CLS[m[1]]) || '') + '">';
    }).join('');
  }

  async function getJson(path) {
    var urls = ['https://api.quran.com/api/v4/' + path]; if (/^https?:$/.test(location.protocol)) urls.push('/api/quran/' + path);
    var store = null; try { store = await caches.open('loi-quran-words-v1'); var hit = await store.match(urls[0]); if (hit) return hit.json(); } catch (e) {}
    for (var i = 0; i < urls.length; i++) { try { var r = await fetch(urls[i]); if (r.ok) { var copy = r.clone(), d = await r.json(); if (!d.verses) continue; try { store && await store.put(urls[0], copy); } catch (e) {} return d; } } catch (e) {} }
    throw new Error('quran words unavailable');
  }
  function words(n) {
    var l = LOI.lang() === 'bn' ? 'bn' : 'en', k = n + l;
    if (!mem[k]) { mem[k] = (async function () { var out = {}, page = 1, more = true; while (more) { var d = await getJson('verses/by_chapter/' + n + '?language=' + l + '&words=true&per_page=50&page=' + page + '&word_fields=text_uthmani,text_uthmani_tajweed&fields=text_uthmani_tajweed'); d.verses.forEach(function (v) { out[v.verse_number] = v; }); page = d.pagination && d.pagination.next_page; more = !!page; } return out; })(); mem[k].catch(function () { delete mem[k]; }); }
    return mem[k];
  }

  var busy = 0;
  async function decorate() {
    var blocks = pane.querySelectorAll('.ayah-block'), surah = currentSurah, me = ++busy; if (!blocks.length) return;
    blocks.forEach(function (b) { var ar = b.querySelector('.ayah-ar'); if (b._plain === undefined) b._plain = ar.innerHTML; });
    var msg = document.getElementById('qpMsg'); msg && (msg.hidden = true);
    if (!set.words && !set.tajweed) { blocks.forEach(function (b) { b.querySelector('.ayah-ar').innerHTML = b._plain; b.classList.remove('is-words'); }); return; }
    var data; try { data = await words(surah.n); } catch (e) { if (me === busy && msg) { msg.hidden = false; msg.textContent = P('শব্দের অর্থ ও তাজবীদের তথ্য এখন আনা যাচ্ছে না। ইন্টারনেট সংযোগ দেখে আবার চাপুন।', 'Word meanings and tajweed could not be loaded. Check your connection and try again.', 'تعذّر تحميل معاني الكلمات والتجويد. تحقق من الاتصال.'); } return; }
    if (me !== busy || surah !== currentSurah) return;
    blocks.forEach(function (b) {
      var v = data[Number(b.dataset.n)], ar = b.querySelector('.ayah-ar'); if (!v) return;
      b.classList.toggle('is-words', set.words);
      if (set.words) ar.innerHTML = v.words.filter(function (w) { return w.char_type_name === 'word'; }).map(function (w) {
        return '<button type="button" class="qw" data-audio="' + LOI.esc(w.audio_url || '') + '"><span>' + (set.tajweed && w.text_uthmani_tajweed ? colour(w.text_uthmani_tajweed) : LOI.esc(w.text_uthmani || w.text)) + '</span><small dir="auto">' + LOI.esc(w.translation ? w.translation.text : '') + '</small></button>'; }).join('');
      else ar.innerHTML = v.text_uthmani_tajweed ? colour(v.text_uthmani_tajweed) : b._plain;
    });
  }

  /* ---------- Toolbar ---------- */
  function bar() {
    var tb = document.getElementById('readerToolbar'); if (!tb) return;
    var old = document.getElementById('qpBar'); if (old) old.remove();
    var sel = document.getElementById('rpReciter'), d = document.createElement('div'); d.id = 'qpBar';
    d.innerHTML = '<div class="qp-row"><button type="button" class="btn btn-primary" data-qp="surah">' + ic('play') + P('পুরো সূরা শুনুন', 'Listen to the surah', 'استمع إلى السورة') + '</button><label class="qp-rec"><span>' + P('ক্বারী', 'Reciter', 'القارئ') + '</span><select id="qpReciter">' + (sel ? sel.innerHTML : '') + '</select></label></div><div class="qp-row"><button type="button" class="rt-btn" data-qp="words" aria-pressed="' + set.words + '">' + P('শব্দে শব্দে অর্থ', 'Word by word', 'كلمة بكلمة') + '</button><button type="button" class="rt-btn" data-qp="tajweed" aria-pressed="' + set.tajweed + '">' + P('তাজবীদের রং', 'Tajweed colours', 'ألوان التجويد') + '</button></div>' +
      '<ul class="qp-legend" id="qpLegend"' + (set.tajweed ? '' : ' hidden') + '>' + RULES.map(function (r) { return '<li><i class="tj-' + r[0] + '"></i>' + P.apply(null, r[2]) + '</li>'; }).join('') + '</ul><p class="note" id="qpMsg" role="status" hidden></p>';
    tb.parentNode.insertBefore(d, tb);
    var mine = d.querySelector('#qpReciter');
    if (sel) { mine.value = sel.value; mine.onchange = function () { sel.value = mine.value; sel.dispatchEvent(new Event('change')); if (run) play(run.i); }; sel.addEventListener('change', function () { mine.value = sel.value; }); }
    d.onclick = function (e) {
      var b = e.target.closest('[data-qp]'); if (!b) return; var k = b.getAttribute('data-qp');
      if (k === 'surah') return listen(0);
      set[k] = !set[k]; LOI.save(KEY, set); b.setAttribute('aria-pressed', set[k]); d.querySelector('#qpLegend').hidden = !set.tajweed; decorate();
    };
  }

  /* ---------- Listening to a whole surah ---------- */
  var run = null, box = null;
  function stop() { if (!run) return; var a = run.audio; run = null; a && a.pause(); pane.querySelectorAll('.is-playing').forEach(function (x) { x.classList.remove('is-playing'); }); box.classList.remove('open'); document.body.classList.remove('has-player'); }
  async function listen(i) {
    stop(); var s = currentSurah, list; try { list = await fetchSurahAyahs(s.n); } catch (e) { return showToast(t('quran_text_fail')); }
    if (!box) { box = document.createElement('div'); box.id = 'qpPlayer'; document.body.appendChild(box); box.onclick = function (e) { var b = e.target.closest('[data-p]'); if (!b || !run) return; var k = b.getAttribute('data-p'); if (k === 'stop') stop(); else if (k === 'toggle') run.audio.paused ? run.audio.play() : run.audio.pause(); else play(run.i + (k === 'next' ? 1 : -1)); }; }
    run = { s: s, list: list, i: i }; box.classList.add('open'); document.body.classList.add('has-player'); play(i);
  }
  function play(i) {
    if (!run) return; if (i < 0) i = 0; if (i >= run.list.length) return stop();
    var old = run.audio; run.audio = null; if (old) old.pause();
    var me = run, a = run.list[i], au = new Audio(ayahAudioUrl(a.globalNum)); run.i = i; run.audio = au; au.playbackRate = LOIReaderPrefs.get().speed || 1; window.currentAyahAudio = au;
    var paint = function () { if (run === me && me.audio === au) ui(); };
    au.onplay = paint; au.onpause = paint;
    au.onended = function () { if (run === me && me.audio === au) play(i + 1); };
    au.onerror = function () { if (run === me && me.audio === au) { showToast(t('audio_load_fail')); stop(); } };
    au.play().catch(function () {}); ui();
    if (currentSurah === run.s) { pane.querySelectorAll('.is-playing').forEach(function (x) { x.classList.remove('is-playing'); }); var b = pane.querySelector('.ayah-block[data-n="' + a.num + '"]'); if (b) { b.classList.add('is-playing'); if (LOIPages.current() === 'quran') b.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }
  }
  function ui() {
    var pz = run.audio && !run.audio.paused;
    box.innerHTML = '<div><b>' + LOI.esc(surahDisplayName(run.s)) + '</b><span>' + P('আয়াত ', 'Ayah ', 'الآية ') + N(run.list[run.i].num) + ' / ' + N(run.list.length) + '</span></div><div class="qp-btns">' + [['prev', 'prev', P('আগের আয়াত', 'Previous ayah', 'الآية السابقة')], ['toggle', pz ? 'pause' : 'play', pz ? P('থামান', 'Pause', 'إيقاف') : P('চালান', 'Play', 'تشغيل')], ['next', 'next', P('পরের আয়াত', 'Next ayah', 'الآية التالية')], ['stop', 'stop', P('বন্ধ করুন', 'Close', 'إغلاق')]].map(function (x) { return '<button type="button" class="icon-btn" data-p="' + x[0] + '" aria-label="' + x[2] + '">' + ic(x[1]) + '</button>'; }).join('') + '</div>';
  }

  var word = null;
  pane.addEventListener('click', function (e) {
    var w = e.target.closest('.qw'); if (w && w.dataset.audio) { if (word) word.pause(); if (window.currentAyahAudio) window.currentAyahAudio.pause(); word = new Audio('https://audio.qurancdn.com/' + w.dataset.audio); word.play().catch(function () { showToast(t('audio_load_fail')); }); return; }
    var im = e.target.closest('[data-image]'); if (!im) return; var n = Number(im.closest('.ayah-block').dataset.n), s = currentSurah;
    fetchSurahAyahs(s.n).then(function (l) { var a = l.find(function (x) { return x.num === n; }); LOIShareImage.open({ ar: a.ar, tr: P(a.bn, a.en, ''), ref: P('সূরা ', 'Surah ', 'سورة ') + P(surahDisplayName(s), surahDisplayName(s), s.ar) + ' ' + N(s.n + ':' + n), kind: P('কুরআনের আয়াত', 'From the Quran', 'من القرآن الكريم') }); });
  });
  function setup() {
    var fresh = pane.querySelectorAll('.ayah-block:not([data-qp])'); if (!fresh.length) return;
    fresh.forEach(function (b) { b.setAttribute('data-qp', '1'); var x = b.querySelector('.ayah-num-badge'); x.textContent = N(b.dataset.n);
      b.querySelector('.ayah-actions').insertAdjacentHTML('beforeend', '<button type="button" data-image aria-label="' + P('ছবি বানান', 'Make an image', 'أنشئ صورة') + '">' + ic('image') + '</button>'); });
    decorate();
  }
  new MutationObserver(setup).observe(pane, { childList: true });
  (function wait(n) { if (document.getElementById('readerToolbar')) { bar(); setup(); } else if (n) setTimeout(function () { wait(n - 1); }, 300); })(40);
  renderSurahList(); LOI.onLang(function () { bar(); });
})();
