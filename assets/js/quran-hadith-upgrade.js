/* ============================================================
   LAND OF ISLAM — PHASE-1 UPGRADE
   quran-hadith-upgrade.js  (Upgrade 5 — reader + hadith improvements)

   Everything here wraps the EXISTING renderReader/ayahAudioUrl/
   playAyahAudio/renderHadithGrid functions (top-level `function`
   declarations in the main script, hence reassignable — the same
   pattern the project's own "OFFLINE / PWA SYSTEM" comments use
   for fetchSurahAyahs/fetchHadith/fetchDuas) rather than editing
   them, so their original behaviour and signature are untouched
   and every existing caller keeps working unchanged. No Quran or
   Hadith text is ever generated, altered, or reconstructed here —
   only new reading controls around the same verified text.
   ============================================================ */
(function () {
  'use strict';

  function tr(key) { return window.t ? window.t(key) : key; }

  var PREFS_KEY = 'loi_quran_reader_prefs';
  var LASTREAD_KEY = 'loi_quran_last_read';
  var NOTES_KEY = 'loi_quran_ayah_notes';

  var defaultPrefs = { arFont: 34, lineHeight: 2.2, trFont: 18, showBn: !(typeof LANG !== 'undefined' && LANG === 'en'), showEn: !(typeof LANG !== 'undefined' && LANG === 'bn'), arabicOnly: false, reciter: 'ar.alafasy', speed: 1, repeat: 1, sleepMin: 0, memorize: false };
  function loadPrefs() { try { return Object.assign({}, defaultPrefs, JSON.parse(localStorage.getItem(PREFS_KEY) || '{}')); } catch (e) { return Object.assign({}, defaultPrefs); } }
  function savePrefs(p) { try { localStorage.setItem(PREFS_KEY, JSON.stringify(p)); } catch (e) {} }
  var prefs = loadPrefs();

  var RECITERS = [
    { id: 'ar.alafasy', label: 'Mishary Alafasy' },
    { id: 'ar.husary', label: 'Mahmoud Al-Husary' },
    { id: 'ar.abdulbasitmurattal', label: 'Abdul Basit (Murattal)' },
    { id: 'ar.muhammadayyoub', label: 'Muhammad Ayyoub' },
    { id: 'ar.mahermuaiqly', label: 'Maher Al-Muaiqly' }
  ];
  // All served from cdn.islamic.network — the exact same, already-whitelisted
  // audio CDN the project's own ayahAudioUrl() already uses for Alafasy.

  function readerToolbarHTML() {
    return '<div class="loi-reader-toolbar" id="readerToolbar">' +
      '<button type="button" class="rt-btn" id="rtSettingsBtn"><svg class="li-ic" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M4 6h10M4 12h16M4 18h7"/></svg> ' + tr('reader_settings') + '</button>' +
      '<button type="button" class="rt-btn' + (!prefs.showBn && !prefs.showEn ? ' active' : '') + '" id="rtArabicOnly">' + tr('reader_arabic_only') + '</button>' +
      '<button type="button" class="rt-btn" id="rtMemorize">' + tr('reader_memorize_mode') + '</button>' +
    '</div>' +
    '<div class="loi-reader-panel" id="readerSettingsPanel">' +
      '<div class="rp-row"><span>' + tr('reader_font_size') + '</span><input type="range" id="rpArFont" min="22" max="60" value="' + prefs.arFont + '"></div>' +
      '<div class="rp-row"><span>' + tr('reader_line_height') + '</span><input type="range" id="rpLineHeight" min="15" max="30" value="' + Math.round(prefs.lineHeight * 10) + '"></div>' +
      '<div class="rp-row"><span>' + tr('reader_translation_size') + '</span><input type="range" id="rpTrFont" min="14" max="28" value="' + prefs.trFont + '"></div>' +
      '<div class="rp-row"><span>' + tr('reader_translation_toggle') + '</span><span><label style="margin-inline-end:10px;"><input type="checkbox" id="rpShowBn" ' + (prefs.showBn ? 'checked' : '') + '> বাং</label><label><input type="checkbox" id="rpShowEn" ' + (prefs.showEn ? 'checked' : '') + '> EN</label></span></div>' +
      '<div class="rp-row"><span>' + tr('reader_reciter') + '</span><select id="rpReciter">' + RECITERS.map(function (r) { return '<option value="' + r.id + '"' + (prefs.reciter === r.id ? ' selected' : '') + '>' + r.label + '</option>'; }).join('') + '</select></div>' +
      '<div class="rp-row"><span>' + tr('reader_speed') + '</span><select id="rpSpeed">' + [0.75, 1, 1.25, 1.5, 2].map(function (s) { return '<option value="' + s + '"' + (prefs.speed === s ? ' selected' : '') + '>' + s + '×</option>'; }).join('') + '</select></div>' +
      '<div class="rp-row"><span>' + tr('reader_repeat') + '</span><select id="rpRepeat">' + [1, 3, 5, 10, 'inf'].map(function (n) { return '<option value="' + n + '"' + (String(prefs.repeat) === String(n) ? ' selected' : '') + '>' + (n === 'inf' ? tr('reader_repeat_continuous') : n) + '</option>'; }).join('') + '</select></div>' +
      '<div class="rp-row"><span>' + tr('reader_sleep_timer') + '</span><select id="rpSleep">' + [0, 5, 10, 15, 30].map(function (m) { return '<option value="' + m + '"' + (prefs.sleepMin === m ? ' selected' : '') + '>' + (m === 0 ? tr('reader_sleep_off') : LOI.digits(m) + LOI.pick(' মিনিট', ' min', ' دقيقة')) + '</option>'; }).join('') + '</select></div>' +
    '</div>';
  }

  function applyPrefsToDOM() {
    var pane = document.getElementById('readerPane');
    if (!pane) return;
    pane.style.setProperty('--loi-ar-size', prefs.arFont + 'px');
    pane.style.setProperty('--loi-ar-lh', prefs.lineHeight);
    pane.style.setProperty('--loi-tr-size', prefs.trFont + 'px');
    var css = document.getElementById('loiReaderDynStyle');
    if (!css) { css = document.createElement('style'); css.id = 'loiReaderDynStyle'; document.head.appendChild(css); }
    css.textContent = '#readerPane .ayah-ar{font-size:var(--loi-ar-size) !important;line-height:var(--loi-ar-lh) !important;}' +
      '#readerPane .ayah-bn,#readerPane .ayah-en{font-size:var(--loi-tr-size) !important;}' +
      (prefs.showBn ? '' : '#readerPane .ayah-bn{display:none !important;}') +
      (prefs.showEn ? '' : '#readerPane .ayah-en{display:none !important;}') +
      (prefs.memorize ? '#readerPane .ayah-bn,#readerPane .ayah-en{filter:blur(5px);transition:filter .2s;} #readerPane .ayah-bn:hover,#readerPane .ayah-en:hover,#readerPane .ayah-bn:focus,#readerPane .ayah-en:focus{filter:none;}' : '');
    var arOnlyBtn = document.getElementById('rtArabicOnly');
    if (arOnlyBtn) arOnlyBtn.classList.toggle('active', !prefs.showBn && !prefs.showEn);
    var memBtn = document.getElementById('rtMemorize');
    if (memBtn) memBtn.classList.toggle('active', prefs.memorize);
  }

  function wireToolbar() {
    var settingsBtn = document.getElementById('rtSettingsBtn');
    var panel = document.getElementById('readerSettingsPanel');
    if (settingsBtn && panel) settingsBtn.addEventListener('click', function () { panel.classList.toggle('open'); settingsBtn.classList.toggle('active', panel.classList.contains('open')); });
    var arOnly = document.getElementById('rtArabicOnly');
    if (arOnly) arOnly.addEventListener('click', function () {
      var isOn = !prefs.showBn && !prefs.showEn;
      if (isOn) { prefs.showBn = true; prefs.showEn = true; } else { prefs.showBn = false; prefs.showEn = false; }
      savePrefs(prefs); applyPrefsToDOM();
      var bnBox = document.getElementById('rpShowBn'), enBox = document.getElementById('rpShowEn');
      if (bnBox) bnBox.checked = prefs.showBn; if (enBox) enBox.checked = prefs.showEn;
    });
    var mem = document.getElementById('rtMemorize');
    if (mem) mem.addEventListener('click', function () { prefs.memorize = !prefs.memorize; savePrefs(prefs); applyPrefsToDOM(); });
    bind('rpArFont', 'input', function (v) { prefs.arFont = parseInt(v, 10); savePrefs(prefs); applyPrefsToDOM(); });
    bind('rpLineHeight', 'input', function (v) { prefs.lineHeight = parseInt(v, 10) / 10; savePrefs(prefs); applyPrefsToDOM(); });
    bind('rpTrFont', 'input', function (v) { prefs.trFont = parseInt(v, 10); savePrefs(prefs); applyPrefsToDOM(); });
    bindCheck('rpShowBn', function (c) { prefs.showBn = c; savePrefs(prefs); applyPrefsToDOM(); });
    bindCheck('rpShowEn', function (c) { prefs.showEn = c; savePrefs(prefs); applyPrefsToDOM(); });
    bind('rpReciter', 'change', function (v) { prefs.reciter = v; savePrefs(prefs); });
    bind('rpSpeed', 'change', function (v) { prefs.speed = parseFloat(v); savePrefs(prefs); });
    bind('rpRepeat', 'change', function (v) { prefs.repeat = v === 'inf' ? 'inf' : parseInt(v, 10); savePrefs(prefs); });
    bind('rpSleep', 'change', function (v) { prefs.sleepMin = parseInt(v, 10); savePrefs(prefs); armSleepTimer(); });
  }
  function bind(id, evt, cb) { var el = document.getElementById(id); if (el) el.addEventListener(evt, function () { cb(el.value); }); }
  function bindCheck(id, cb) { var el = document.getElementById(id); if (el) el.addEventListener('change', function () { cb(el.checked); }); }

  var sleepTimeout = null;
  function armSleepTimer() {
    if (sleepTimeout) { clearTimeout(sleepTimeout); sleepTimeout = null; }
    if (prefs.sleepMin > 0) {
      sleepTimeout = setTimeout(function () { if (window.currentAyahAudio) { try { window.currentAyahAudio.pause(); } catch (e) {} } }, prefs.sleepMin * 60000);
    }
  }

  function insertToolbarOnce() {
    var pane = document.getElementById('readerPane');
    if (!pane || document.getElementById('readerToolbar')) return;
    pane.insertAdjacentHTML('beforebegin', readerToolbarHTML());
    wireToolbar();
    applyPrefsToDOM();
  }

  /* ---------- Reciter / speed / repeat wrapping ---------- */
  var origAyahAudioUrl = window.ayahAudioUrl;
  window.ayahAudioUrl = function (globalNum) {
    // This reciter is only published at 192 kbps.
    return 'https://cdn.islamic.network/quran/audio/' + (prefs.reciter === 'ar.abdulbasitmurattal' ? 192 : 128) + '/' + (prefs.reciter || 'ar.alafasy') + '/' + globalNum + '.mp3';
  };

  var origPlayAyahAudio = window.playAyahAudio;
  window.playAyahAudio = function (globalNum, btn) {
    var wasOn = btn && btn.classList.contains('on');
    if (window.currentAyahAudio) { try { window.currentAyahAudio.pause(); } catch (e) {} window.currentAyahAudio = null; }
    document.querySelectorAll('.ayah-play.on').forEach(function (b) { b.classList.remove('on'); });
    if (wasOn) return;
    var playsLeft = prefs.repeat === 'inf' ? Infinity : (parseInt(prefs.repeat, 10) || 1);
    function playOnce() {
      var audio = new Audio(window.ayahAudioUrl(globalNum));
      audio.playbackRate = prefs.speed || 1;
      window.currentAyahAudio = audio;
      audio.play().catch(function () { window.showToast && showToast(tr('audio_load_fail')); });
      if (btn) btn.classList.add('on');
      audio.addEventListener('pause', function () { if (!audio.ended && btn) btn.classList.remove('on'); });
      audio.addEventListener('ended', function () {
        playsLeft--;
        if (playsLeft > 0) { playOnce(); } else if (btn) { btn.classList.remove('on'); }
      });
    }
    playOnce();
    armSleepTimer();
  };

  /* ---------- Last-read tracking ---------- */
  function recordLastRead() {
    try {
      var s = currentSurah; // bare reference: `let currentSurah` in the main script, shared global scope
      if (!s) return;
      localStorage.setItem(LASTREAD_KEY, JSON.stringify({ surah: s.n, name: (typeof surahDisplayName === 'function') ? surahDisplayName(s) : ('Surah ' + s.n), ts: Date.now() }));
    } catch (e) {}
  }
  function getLastRead() { try { return JSON.parse(localStorage.getItem(LASTREAD_KEY) || 'null'); } catch (e) { return null; } }

  var origRenderReader = window.renderReader;
  window.renderReader = async function () {
    await origRenderReader.apply(this, arguments);
    if (document.body.getAttribute('data-page') !== 'quran') return; // drawn when the page is opened
    insertToolbarOnce();
    applyPrefsToDOM();
    recordLastRead();
  };

  /* ---------- Hadith filter bar (collection + Bangla-availability + saved) ---------- */
  var hFilters = { collection: 'ALL', bnOnly: false, savedOnly: false };
  function insertHadithFilterBarOnce() {
    var pills = document.getElementById('hadithPills');
    // The hadith library (hadith-library.js) replaces this bar: browsing and search cover all six books.
    if (window.LOI_HADITH_INDEX || !pills || document.getElementById('hadithFilterBar')) return;
    var bar = document.createElement('div');
    bar.className = 'loi-hadith-filters';
    bar.id = 'hadithFilterBar';
    bar.innerHTML =
      '<select id="hfCollection"><option value="ALL">' + tr('hadith_filter_collection') + ': ' + tr('search_filter_all') + '</option><option value="bukhari">Sahih al-Bukhari</option><option value="abudawud">Sunan Abu Dawud</option></select>' +
      '<label class="loi-pill" style="cursor:pointer;"><input type="checkbox" id="hfBnOnly" style="margin-inline-end:5px;">' + tr('hadith_filter_lang') + ': বাং</label>' +
      '<label class="loi-pill" style="cursor:pointer;"><input type="checkbox" id="hfSavedOnly" style="margin-inline-end:5px;">' + tr('hadith_filter_saved') + '</label>';
    pills.insertAdjacentElement('afterend', bar);
    document.getElementById('hfCollection').addEventListener('change', function (e) { hFilters.collection = e.target.value; applyHadithFilters(); });
    document.getElementById('hfBnOnly').addEventListener('change', function (e) { hFilters.bnOnly = e.target.checked; applyHadithFilters(); });
    document.getElementById('hfSavedOnly').addEventListener('change', function (e) { hFilters.savedOnly = e.target.checked; applyHadithFilters(); });
  }
  function applyHadithFilters() {
    var grid = document.getElementById('hadithGrid');
    if (!grid) return;
    grid.querySelectorAll('.h-card').forEach(function (card) {
      var text = card.textContent;
      var show = true;
      if (hFilters.collection !== 'ALL') {
        var collLabel = hFilters.collection === 'bukhari' ? 'বুখারী' : 'আবু দাউদ';
        // fall back to English labels too since the label text is localized
        var enLabel = hFilters.collection === 'bukhari' ? 'Bukhari' : 'Abu Dawud';
        if (text.indexOf(collLabel) === -1 && text.indexOf(enLabel) === -1) show = false;
      }
      if (show && hFilters.bnOnly && card.querySelector('.h-bn') && card.querySelector('.h-bn').style.fontStyle === 'italic') show = false;
      if (show && hFilters.savedOnly && !card.querySelector('.h-actions button.saved')) show = false;
      card.style.display = show ? '' : 'none';
    });
  }
  (function watchHadithGrid() {
    var grid = document.getElementById('hadithGrid');
    if (!grid) { setTimeout(watchHadithGrid, 400); return; }
    insertHadithFilterBarOnce();
    new MutationObserver(function () { insertHadithFilterBarOnce(); applyHadithFilters(); }).observe(grid, { childList: true, subtree: false });
  })();

  /* ---------- Per-ayah personal notes ---------- */
  function loadAyahNotes() { try { return JSON.parse(localStorage.getItem(NOTES_KEY) || '{}'); } catch (e) { return {}; } }
  function saveAyahNotes(n) { try { localStorage.setItem(NOTES_KEY, JSON.stringify(n)); } catch (e) {} }
  var openNotePop = null;
  function closeNotePop() { if (openNotePop) { openNotePop.remove(); openNotePop = null; } }
  function enhanceAyahNotes() {
    var pane = document.getElementById('readerPane');
    if (!pane) return;
    pane.querySelectorAll('.ayah-block:not([data-loi-note-ready])').forEach(function (block) {
      block.setAttribute('data-loi-note-ready', '1');
      var actions = block.querySelector('.ayah-actions');
      var numEl = block.querySelector('.ayah-num-badge');
      if (!actions || !numEl || typeof currentSurah === 'undefined' || !currentSurah) return;
      var id = 'q-' + currentSurah.n + '-' + (block.getAttribute('data-n') || numEl.textContent.trim());
      var notes = loadAyahNotes();
      var btn = document.createElement('button');
      btn.setAttribute('aria-label', 'Note');
      btn.innerHTML = notes[id] ? '📝' : '<svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h13l3 3v13H4Z"/><path d="M8 9h9M8 13h9M8 17h5"/></svg>';
      btn.addEventListener('click', function () {
        closeNotePop();
        var pop = document.createElement('div');
        pop.className = 'loi-verify-pop open';
        pop.style.position = 'absolute';
        var r = btn.getBoundingClientRect();
        pop.style.top = (window.scrollY + r.bottom + 6) + 'px';
        pop.style.left = Math.max(8, window.scrollX + r.left - 200) + 'px';
        pop.innerHTML = '<textarea style="width:100%;min-height:70px;background:var(--surface);border:1px solid var(--border);border-radius:8px;color:var(--text);padding:8px;font-family:inherit;" placeholder="' + tr('reader_note_ph') + '">' + LOI.esc(loadAyahNotes()[id] || '') + '</textarea>' +
          '<button type="button" class="btn btn-outline" style="margin-top:8px;width:100%;">OK</button>';
        document.body.appendChild(pop);
        var ta = pop.querySelector('textarea');
        pop.querySelector('button').addEventListener('click', function () {
          var n2 = loadAyahNotes(); n2[id] = ta.value; saveAyahNotes(n2);
          btn.innerHTML = ta.value ? '📝' : '<svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h13l3 3v13H4Z"/><path d="M8 9h9M8 13h9M8 17h5"/></svg>';
          closeNotePop();
        });
        openNotePop = pop;
      });
      actions.appendChild(btn);
    });
  }
  (function watchReaderNotes() {
    var pane = document.getElementById('readerPane');
    if (!pane) { setTimeout(watchReaderNotes, 400); return; }
    new MutationObserver(enhanceAyahNotes).observe(pane, { childList: true });
    enhanceAyahNotes();
  })();
  document.addEventListener('click', function (e) { if (openNotePop && !openNotePop.contains(e.target)) closeNotePop(); });

  /* ---------- Public API for dashboard ---------- */
  window.LOIReaderPrefs = { get: function () { return prefs; }, getLastRead: getLastRead, loadAyahNotes: loadAyahNotes };

  document.addEventListener('DOMContentLoaded', function () { insertToolbarOnce(); insertHadithFilterBarOnce(); });
  setTimeout(function () { insertToolbarOnce(); insertHadithFilterBarOnce(); }, 800);
})();
