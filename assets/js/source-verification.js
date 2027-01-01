/* ============================================================
   LAND OF ISLAM — PHASE-1 UPGRADE
   source-verification.js  (Upgrade 3)

   Adds a transparent, truthful content-trust layer on top of the
   EXISTING "✓ VERIFIED SOURCE" / "✓ VERIFIED SET" tags already
   present on Quran/Hadith/Dua cards (those are left completely
   untouched — this only adds a richer, clickable badge next to
   them plus a shared "Report an Error" workflow).

   Design choice: rather than editing the large existing render
   functions (renderReader/renderHadithGrid/renderDuaGrid), this
   file progressively enhances their output with a MutationObserver,
   so it keeps working no matter when/why those functions re-render
   (language switch, surah change, category filter, etc.) without
   touching a single line of the original rendering code.

   Verification statuses implemented, matching the spec exactly:
     source_pending | source_verified | translation_checked |
     scholar_review_pending | scholar_reviewed | needs_correction | archived

   IMPORTANT / honesty notes (see docs/SOURCE_VERIFICATION.md):
   - Nothing here is ever auto-labeled "Scholar Reviewed". That
     status only comes from a content_reviews row, which the database
     accepts from scholar_reviewer/admin accounts only.
     No such reviewer exists yet in this delivery, so nothing on
     the live site currently carries that status.
   - Every item starts as "Source Pending". It only changes when a real
     row exists in content_sources or content_reviews.
   - Content ids are stable: quran:2:255, hadith:bukhari:1,
     dua:morning:0, article:tawheed. Use these same ids in the database.
   ============================================================ */
(function () {
  'use strict';

  var STATUS_META = {
    source_pending:      { cls: 'vb-pending',     icon: 'circle',  key: 'verify_source_pending',      meaningKey: 'verify_meaning_source_pending' },
    source_verified:     { cls: 'vb-verified',    icon: 'check',   key: 'verify_source_verified',      meaningKey: 'verify_meaning_source_verified' },
    translation_checked: { cls: 'vb-translation', icon: 'check',   key: 'verify_translation_checked',  meaningKey: 'verify_meaning_translation_checked' },
    scholar_review_pending:      { cls: 'vb-pending',     icon: 'clock',   key: 'verify_scholar_review_pending',      meaningKey: 'verify_meaning_scholar_review_pending' },
    scholar_reviewed:     { cls: 'vb-scholar',     icon: 'shield',  key: 'verify_scholar_reviewed',     meaningKey: 'verify_meaning_scholar_reviewed' },
    needs_correction:     { cls: 'vb-correction',  icon: 'alert',   key: 'verify_needs_correction',     meaningKey: 'verify_meaning_needs_correction' },
    archived:             { cls: 'vb-archived',    icon: 'archive', key: 'verify_archived',             meaningKey: 'verify_meaning_archived' }
  };

  var ICONS = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 13 10 18 19 7"/></svg>',
    circle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8.5"/><path d="M12 8v4l3 2"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6Z"/><path d="m9 12 2 2 4-4"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4 21 19H3Z"/><path d="M12 10v4M12 16.5v.1"/></svg>',
    archive: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16v3H4Z"/><path d="M6 10v9h12v-9M10 14h4"/></svg>'
  };

  // In-memory registry of reviewer overrides (populated from Supabase
  // content_reviews table when a backend is connected; empty/guest-mode
  // safe otherwise — see LOIVerify.loadReviewOverrides()).
  var overrides = {}; // contentId -> {status, reviewer, reviewedAt}

  function tr(key) { try { return window.t ? window.t(key) : key; } catch (e) { return key; } }

  function statusFor(contentId, defaultStatus) {
    var o = overrides[contentId];
    return (o && o.status) || defaultStatus || 'source_pending';
  }

  function badgeHTML(status, contentId) {
    var meta = STATUS_META[status] || STATUS_META.source_pending;
    return '<button type="button" class="loi-verify-badge ' + meta.cls + '" data-loi-content-id="' + contentId + '" data-loi-status="' + status + '" aria-haspopup="dialog">' +
      ICONS[meta.icon] + '<span class="vb-label">' + tr(meta.key) + '</span></button>';
  }

  var activePop = null;
  function closePopover() {
    if (activePop) { activePop.remove(); activePop = null; }
    document.removeEventListener('click', onDocClick, true);
    document.removeEventListener('keydown', onDocKey, true);
  }
  function onDocClick(e) {
    if (activePop && !activePop.contains(e.target) && !(e.target.closest && e.target.closest('.loi-verify-badge'))) closePopover();
  }
  function onDocKey(e) { if (e.key === 'Escape') closePopover(); }

  function openPopover(btn) {
    closePopover();
    var status = btn.getAttribute('data-loi-status');
    var contentId = btn.getAttribute('data-loi-content-id');
    var meta = STATUS_META[status] || STATUS_META.source_pending;
    var o = overrides[contentId];
    var reference = btn.getAttribute('data-loi-reference') || '';
    var pop = document.createElement('div');
    pop.className = 'loi-verify-pop';
    pop.setAttribute('role', 'dialog');
    pop.innerHTML =
      '<dt>' + tr('verify_popover_meaning') + '</dt><dd>' + tr(meta.meaningKey) + '</dd>' +
      (reference ? '<dt>' + tr('verify_popover_reference') + '</dt><dd>' + escapeHTML(reference) + '</dd>' : '') +
      (o && o.checkedAt ? '<dt>' + tr('verify_popover_last_checked') + '</dt><dd>' + escapeHTML(String(o.checkedAt).slice(0, 10)) + '</dd>' : '') +
      '<dt>' + tr('verify_popover_reviewer') + '</dt><dd>' + (o && o.reviewer ? escapeHTML(o.reviewer) + (o.reviewedAt ? ' — ' + escapeHTML(String(o.reviewedAt).slice(0, 10)) : '') : tr('verify_popover_reviewer_none')) + '</dd>' +
      '<button type="button" class="btn btn-outline vp-report-btn">' + tr('verify_report_btn') + '</button>';
    document.body.appendChild(pop);
    var r = btn.getBoundingClientRect();
    var top = window.scrollY + r.bottom + 8;
    var left = Math.min(window.scrollX + r.left, window.scrollX + document.documentElement.clientWidth - 316);
    pop.style.top = top + 'px';
    pop.style.left = Math.max(8, left) + 'px';
    requestAnimationFrame(function () { pop.classList.add('open'); });
    pop.querySelector('.vp-report-btn').addEventListener('click', function () {
      closePopover();
      window.LOIReport && window.LOIReport.open({ contentId: contentId, reference: reference });
    });
    activePop = pop;
    document.addEventListener('click', onDocClick, true);
    document.addEventListener('keydown', onDocKey, true);
  }

  function escapeHTML(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.loi-verify-badge');
    if (btn) { e.preventDefault(); e.stopPropagation(); openPopover(btn); }
  });

  /* ---------- Progressive enhancement of existing cards ---------- */
  function enhanceReader() {
    var pane = document.getElementById('readerPane');
    if (!pane) return;
    var headEl = pane.querySelector('.reader-head h3');
    var headText = headEl ? headEl.textContent.trim() : '';
    pane.querySelectorAll('.ayah-block:not([data-loi-verified])').forEach(function (block) {
      block.setAttribute('data-loi-verified', '1');
      var numEl = block.querySelector('.ayah-num-badge');
      var num = block.getAttribute('data-n') || (numEl ? numEl.textContent.trim() : '');
      var actions = block.querySelector('.ayah-actions');
      if (!actions) return;
      var id = 'quran:' + (typeof currentSurah !== 'undefined' && currentSurah ? currentSurah.n : '0') + ':' + num;
      var span = document.createElement('span');
      span.style.cssText = 'display:inline-flex;align-items:center;margin-inline-start:4px;';
      span.innerHTML = badgeHTML(statusFor(id), id);
      span.querySelector('.loi-verify-badge').setAttribute('data-loi-reference', headText + ' — ' + tr('ayah_of') + ' ' + num);
      actions.appendChild(span);
    });
  }

  // Stable id, read from the card's own bookmark id (hadith-bukhari-1, dua-<category>-0).
  function cardId(card, prefix, i) {
    var bm = card.querySelector('[onclick*="toggleBookmark"]');
    var m = bm && bm.getAttribute('onclick').match(/toggleBookmark\('([^']+)'\)/);
    var raw = m ? m[1] : '';
    var h = raw.match(/^hadith-([a-z]+)-(\d+)$/);
    if (prefix === 'hadith' && h) return 'hadith:' + h[1] + ':' + h[2];
    var d = raw.match(/^dua-(.+)-(\d+)$/);
    if (prefix === 'dua' && d) return 'dua:' + ((typeof DUA_SHORTCUTS !== 'undefined' && DUA_SHORTCUTS[d[1]]) || d[1]) + ':' + d[2];
    return prefix + ':' + i;
  }

  function enhanceCardGrid(gridId, prefix) {
    var grid = document.getElementById(gridId);
    if (!grid) return;
    grid.querySelectorAll('.h-card:not([data-loi-verified])').forEach(function (card, i) {
      card.setAttribute('data-loi-verified', '1');
      var sourceSpan = card.querySelector('.h-source > span');
      var refText = sourceSpan ? sourceSpan.textContent.trim() : '';
      var actions = card.querySelector('.h-actions');
      if (!actions) return;
      var id = cardId(card, prefix, i);
      var span = document.createElement('span');
      span.style.cssText = 'display:inline-flex;align-items:center;margin-inline-start:4px;';
      span.innerHTML = badgeHTML(statusFor(id), id);
      span.querySelector('.loi-verify-badge').setAttribute('data-loi-reference', refText);
      actions.appendChild(span);
    });
  }

  function enhanceAll() {
    try { enhanceReader(); } catch (e) {}
    try { enhanceCardGrid('hadithGrid', 'hadith'); } catch (e) {}
    try { enhanceCardGrid('duaGrid', 'dua'); } catch (e) {}
  }

  ['readerPane', 'hadithGrid', 'duaGrid'].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    new MutationObserver(function () { enhanceAll(); }).observe(el, { childList: true, subtree: false });
  });
  document.addEventListener('DOMContentLoaded', enhanceAll);
  window.addEventListener('load', enhanceAll);
  setTimeout(enhanceAll, 800);

  /* ---------- Public API used by learning-paths.js / homepage-widgets.js ---------- */
  function badgeFor(contentId, defaultStatus, reference) {
    var status = statusFor(contentId, defaultStatus);
    var html = badgeHTML(status, contentId);
    return html.replace('data-loi-status="' + status + '"', 'data-loi-status="' + status + '" data-loi-reference="' + escapeHTML(reference || '').replace(/"/g, '&quot;') + '"');
  }

  // Pure merge of database rows into badge states (kept separate so it can be tested).
  function applyRecords(sources, reviews) {
    (sources || []).forEach(function (r) {
      // "Scholar Reviewed" must come from a real review row, never from this table alone.
      var status = r.status === 'scholar_reviewed' ? 'scholar_review_pending' : r.status;
      overrides[r.content_id] = { status: status, checkedAt: r.last_verified_at };
    });
    (reviews || []).forEach(function (r) {
      var cur = overrides[r.content_id];
      if (cur && (cur.status === 'needs_correction' || cur.status === 'archived')) return;
      if (cur && cur.reviewedAt && cur.reviewedAt > r.reviewed_at) return;
      overrides[r.content_id] = { status: 'scholar_reviewed', reviewer: r.reviewer_name, reviewedAt: r.reviewed_at, checkedAt: r.reviewed_at };
    });
    refreshBadges();
  }
  function refreshBadges() {
    enhanceAll();
    document.querySelectorAll('.loi-verify-badge').forEach(function (btn) {
      var id = btn.getAttribute('data-loi-content-id'), status = statusFor(id);
      if (btn.getAttribute('data-loi-status') === status) return;
      var tmp = document.createElement('div');
      tmp.innerHTML = badgeFor(id, null, btn.getAttribute('data-loi-reference') || '');
      btn.replaceWith(tmp.firstChild);
    });
  }

  async function loadReviewOverrides() {
    if (!window.LOISupabase || !window.LOISupabase.isConfigured()) return;
    try {
      var rows = await Promise.all([window.LOISupabase.fetchContentSources(), window.LOISupabase.fetchApprovedReviews()]);
      applyRecords(rows[0], rows[1]);
    } catch (e) { /* offline: badges stay "Source Pending" */ }
  }

  window.LOIVerify = {
    STATUS_META: STATUS_META,
    badgeFor: badgeFor,
    enhanceAll: enhanceAll,
    applyRecords: applyRecords,
    loadReviewOverrides: loadReviewOverrides,
    closePopover: closePopover
  };

  var origRefresh = window.refreshDynamicSections;
  window.refreshDynamicSections = function () {
    if (origRefresh) origRefresh();
    setTimeout(enhanceAll, 50);
  };

  loadReviewOverrides();
})();
