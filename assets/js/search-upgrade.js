/* ============================================================
   LAND OF ISLAM — PHASE-1 UPGRADE
   search-upgrade.js  (Upgrade 5 — Intelligent Global Search)

   Extends the existing global search (#searchModal / SEARCH_INDEX /
   buildSearchIndex — untouched) with: multilingual synonyms,
   transliteration, Arabic diacritic-insensitive matching, Bangla/
   English numeral normalization, exact reference detection
   (e.g. "2:255"), typo tolerance, recent searches, type filters,
   and indexing of the new Learning Paths / Lessons. It runs as a
   second 'input' listener on the same #globalSearchInput (added
   after the original), so it always has the final say on what's
   rendered into #searchResults — the original listener's own
   render is simply overwritten, never removed.
   ============================================================ */
(function () {
  'use strict';

  function tr(key) { return window.t ? window.t(key) : key; }
  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML; }

  /* ---------- Extend the search index with Learning Paths + Lessons ---------- */
  var origBuildSearchIndex = window.buildSearchIndex;
  window.buildSearchIndex = function () {
    var idx = origBuildSearchIndex ? origBuildSearchIndex() : [];
    if (window.LOILearn) {
      window.LOILearn.PATHS.forEach(function (pd) {
        idx.push({ type: tr('search_type_learn'), title: tr(pd.titleKey), sub: tr(pd.descKey), target: '#learn', action: function () { window.LOILearnUI.openCourse(pd.id); } });
        pd.steps.forEach(function (step, i) {
          idx.push({ type: tr('search_type_lesson'), title: window.LOILearn.lessonTitle(step), sub: tr(pd.titleKey), target: '#learn', action: function () { window.LOILearnUI.openLesson(pd.id, i); } });
        });
      });
    }
    return idx;
  };
  try { if (typeof SEARCH_INDEX !== 'undefined') SEARCH_INDEX = window.buildSearchIndex(); } catch (e) {}

  /* ---------- Normalization helpers ---------- */
  var BN_DIGITS = '০১২৩৪৫৬৭৮৯';
  function normalizeNumerals(s) {
    return s.replace(/[০-৯]/g, function (d) { return String(BN_DIGITS.indexOf(d)); })
            .replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); });
  }
  function stripArabicDiacritics(s) {
    return s.replace(/[ً-ْٰۖ-ۭ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
  }
  function normalize(s) {
    s = String(s || '').toLowerCase();
    s = normalizeNumerals(s);
    s = stripArabicDiacritics(s);
    return s.trim();
  }

  // Common cross-language synonym/transliteration groups. Each group is
  // treated as mutually matching: typing any term in a group also matches
  // items containing any OTHER term in that same group.
  var SYNONYM_GROUPS = [
    ['রোজা', 'সাওম', 'siyam', 'sawm', 'fasting', 'صوم', 'صيام'],
    ['নামাজ', 'সালাত', 'salah', 'salat', 'prayer', 'namaz', 'صلاة'],
    ['দোয়া', 'দুয়া', 'dua', 'du\'a', 'supplication', 'دعاء'],
    ['যাকাত', 'zakat', 'zakah', 'charity', 'زكاة'],
    ['হজ্জ', 'হজ', 'hajj', 'pilgrimage', 'حج'],
    ['তাওহীদ', 'tawheed', 'tawhid', 'monotheism', 'توحيد'],
    ['হাদীস', 'হাদিস', 'hadith', 'حديث'],
    ['কুরআন', 'কোরআন', 'quran', "qur'an", 'koran', 'قرآن'],
    ['নবী', 'রাসূল', 'prophet', 'messenger', 'nabi', 'rasul', 'نبي', 'رسول'],
    ['তাসবিহ', 'জিকির', 'dhikr', 'zikr', 'tasbih', 'ذكر', 'تسبيح'],
    ['ঈমান', 'iman', 'faith', 'belief', 'إيمان'],
    ['অজু', 'ওযু', 'wudu', 'wudhu', 'ablution', 'وضوء']
  ];
  var TERM_TO_GROUP = {};
  SYNONYM_GROUPS.forEach(function (g, gi) { g.forEach(function (term) { TERM_TO_GROUP[normalize(term)] = gi; }); });

  function expandQueryTerms(q) {
    var norm = normalize(q);
    var terms = [norm];
    Object.keys(TERM_TO_GROUP).forEach(function (term) {
      if (norm.indexOf(term) !== -1 || term.indexOf(norm) !== -1) {
        var gi = TERM_TO_GROUP[term];
        SYNONYM_GROUPS[gi].forEach(function (syn) { terms.push(normalize(syn)); });
      }
    });
    return Array.from(new Set(terms));
  }

  // Very small Levenshtein-distance-based typo tolerance for short queries.
  function levenshtein(a, b) {
    if (Math.abs(a.length - b.length) > 3) return 99;
    var dp = [];
    for (var i = 0; i <= a.length; i++) dp[i] = [i];
    for (var j = 0; j <= b.length; j++) dp[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) {
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
    return dp[a.length][b.length];
  }

  function referenceMatch(q) {
    var m = normalizeNumerals(q).match(/^(\d{1,3})\s*[:٫,]\s*(\d{1,3})$/);
    if (!m) return null;
    return { surah: parseInt(m[1], 10), ayah: parseInt(m[2], 10) };
  }

  /* ---------- Recent searches ---------- */
  var RECENT_KEY = 'loi_recent_searches';
  function loadRecent() { try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); } catch (e) { return []; } }
  function pushRecent(q) {
    if (!q || q.length < 2) return;
    var list = loadRecent().filter(function (x) { return x !== q; });
    list.unshift(q);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 8))); } catch (e) {}
  }
  function clearRecent() { try { localStorage.removeItem(RECENT_KEY); } catch (e) {} }

  /* ---------- Matching + rendering ---------- */
  var activeFilter = 'ALL';
  var lastQuery = '';

  function scoreItem(item, terms, rawQ) {
    var hay = normalize(item.title + ' ' + item.sub);
    var best = 99;
    terms.forEach(function (term) {
      if (!term) return;
      if (hay.indexOf(term) !== -1) { best = Math.min(best, 0); return; }
      // typo tolerance: compare against each word in the haystack
      hay.split(/\s+/).forEach(function (word) {
        if (word.length < 3) return;
        var d = levenshtein(word, term);
        if (d <= 1) best = Math.min(best, 1);
        else if (d <= 2 && term.length > 4) best = Math.min(best, 2);
      });
    });
    return best;
  }

  function typeFilterChips(matches) {
    var types = Array.from(new Set(matches.map(function (m) { return m.type; })));
    var chips = ['<button data-f="ALL" class="' + (activeFilter === 'ALL' ? 'active' : '') + '">' + tr('search_filter_all') + '</button>']
      .concat(types.map(function (ty) { return '<button data-f="' + esc(ty) + '" class="' + (activeFilter === ty ? 'active' : '') + '">' + esc(ty) + '</button>'; }));
    return '<div class="loi-search-filters">' + chips.join('') + '</div>';
  }

  function runSearch(q) {
    var results = document.getElementById('searchResults');
    if (!results) return;
    if (!navigator.onLine) {
      var offlineNote = '<div class="loi-search-offline-note">' + tr('search_offline') + '</div>';
    } else { offlineNote = ''; }

    if (!q) {
      var recent = loadRecent();
      results.innerHTML = offlineNote + (recent.length ?
        '<div class="loi-recent-chips-wrap"><strong style="font-size:.76rem;color:var(--text-faint);">' + tr('search_recent') + '</strong> <button class="loi-search-clear-hist" id="clearRecentBtn">' + tr('search_clear_history') + '</button>' +
        '<div class="loi-recent-chips">' + recent.map(function (r) { return '<button data-recent="' + esc(r) + '">' + esc(r) + '</button>'; }).join('') + '</div></div>'
        : '<div class="search-empty">' + tr('search_start_typing') + '</div>');
      var clearBtn = document.getElementById('clearRecentBtn');
      if (clearBtn) clearBtn.addEventListener('click', function () { clearRecent(); runSearch(''); });
      results.querySelectorAll('[data-recent]').forEach(function (b) {
        b.addEventListener('click', function () { document.getElementById('globalSearchInput').value = b.getAttribute('data-recent'); runSearch(b.getAttribute('data-recent')); });
      });
      return;
    }

    var ref = referenceMatch(q);
    var terms = expandQueryTerms(q);
    var all = safe(function () { return SEARCH_INDEX; }, []) || [];
    var scored = all.map(function (item) { return { item: item, score: scoreItem(item, terms, q) }; })
      .filter(function (x) { return x.score < 90; })
      .sort(function (a, b) { return a.score - b.score; })
      .map(function (x) { return x.item; });

    if (ref) {
      var refSurahName = safe(function () { return surahDisplayName(SURAHS.find(function (s) { return s.n === ref.surah; })); }, 'Surah ' + ref.surah);
      scored.unshift({
        type: tr('search_ref_detected'), title: refSurahName + ' ' + ref.surah + ':' + ref.ayah, sub: tr('search_type_quran'), target: '#quran',
        action: function () {
          safe(function () {
            currentSurah = SURAHS.find(function (s) { return s.n === ref.surah; }) || currentSurah;
            renderSurahList(); renderReader();
          }, null);
        }
      });
    }

    var allMatched = scored;
    if (activeFilter !== 'ALL') scored = scored.filter(function (m) { return m.type === activeFilter; });
    scored = scored.slice(0, 30);

    var filtersHTML = typeFilterChips(allMatched);
    if (!scored.length) { results.innerHTML = offlineNote + filtersHTML + '<div class="search-empty">' + tr('search_no_results') + '</div>'; return; }

    results.innerHTML = offlineNote + filtersHTML + scored.map(function (m, i) {
      return '<div class="search-result" data-i="' + i + '"><span class="badge">' + esc(m.type) + '</span>' +
        '<strong>' + highlightText(m.title, terms) + '</strong>' +
        '<span style="color:var(--text-faint);font-size:.8rem;">' + highlightText(m.sub, terms) + '</span></div>';
    }).join('');

    results.querySelectorAll('.loi-search-filters button').forEach(function (b) {
      b.addEventListener('click', function () { activeFilter = b.getAttribute('data-f'); runSearch(q); });
    });
    results.querySelectorAll('.search-result').forEach(function (el) {
      el.addEventListener('click', function () {
        var m = scored[parseInt(el.getAttribute('data-i'), 10)];
        pushRecent(q);
        if (m.action) m.action();
        var targetEl = m.target && document.querySelector(m.target);
        targetEl && targetEl.scrollIntoView({ behavior: 'smooth' });
        document.getElementById('searchModal').classList.remove('open');
      });
    });
  }
  function safe(fn, fb) { try { return fn(); } catch (e) { return fb; } }

  function highlightText(text, terms) {
    var out = esc(text);
    terms.filter(function (t) { return t && t.length > 1; }).slice(0, 3).forEach(function (term) {
      try {
        var re = new RegExp('(' + term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
        out = out.replace(re, '<mark class="loi-hl">$1</mark>');
      } catch (e) {}
    });
    return out;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var input = document.getElementById('globalSearchInput');
    if (!input) return;
    input.addEventListener('input', function () {
      lastQuery = input.value.trim();
      activeFilter = 'ALL';
      runSearch(lastQuery);
    });
    input.addEventListener('focus', function () { if (!input.value.trim()) runSearch(''); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') pushRecent(input.value.trim());
    });
  });
})();
