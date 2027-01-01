/* ============================================================
   LAND OF ISLAM — PHASE-1 UPGRADE
   report-modal.js  (Upgrade 3 — "Report an Error" workflow)

   Injects the #reportModal markup at runtime (kept out of the
   large index.html on purpose — see docs/CHANGELOG.md) and wires
   up submission. Without Supabase, the report opens in WhatsApp, the
   same way the contact form does. With Supabase, it is queued in
   localStorage (`loi_reports_queue`) and only leaves the queue once
   the `content_reports` table has accepted it. Reports are never
   readable from the client after submission (write-only from the
   browser's point of view) — see the RLS policy in
   supabase/migrations/0005_content_verification.sql.
   ============================================================ */
(function () {
  'use strict';

  var QUEUE_KEY = 'loi_reports_queue';

  function tr(key) { try { return window.t ? window.t(key) : key; } catch (e) { return key; } }

  function loadQueue() { try { return JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]'); } catch (e) { return []; } }
  function saveQueue(q) { try { localStorage.setItem(QUEUE_KEY, JSON.stringify(q)); } catch (e) {} }

  function cloud() { return !!(window.LOISupabase && window.LOISupabase.isConfigured()); }
  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, function () { return Math.floor(Math.random() * 16).toString(16); });
  }

  var TYPES = ['arabic', 'translation', 'reference', 'typo', 'audio', 'link', 'other'];

  function ensureModal() {
    if (document.getElementById('reportModal')) return;
    var el = document.createElement('div');
    el.id = 'reportModal';
    el.innerHTML =
      '<div class="loi-modal-panel narrow" role="dialog" aria-modal="true" aria-labelledby="reportModalTitle">' +
        '<div class="loi-modal-head"><h3 id="reportModalTitle">' +
          '<svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 21 19H3Z"/><path d="M12 10v4M12 16.5v.1"/></svg> ' +
          '<span data-i18n="report_modal_title">' + tr('report_modal_title') + '</span></h3>' +
          '<button type="button" class="icon-btn loi-modal-close" aria-label="Close" id="reportModalClose"><svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18"/></svg></button>' +
        '</div>' +
        '<form id="reportForm">' +
          '<div class="loi-form-row"><label for="reportType">' + tr('report_type_label') + '</label>' +
            '<select id="reportType">' + TYPES.map(function (ty) { return '<option value="' + ty + '">' + tr('report_type_' + ty) + '</option>'; }).join('') + '</select>' +
          '</div>' +
          '<div class="loi-form-row"><label for="reportDesc">' + tr('report_desc_label') + '</label>' +
            '<textarea id="reportDesc" placeholder="' + tr('report_desc_ph') + '" required></textarea>' +
          '</div>' +
          '<div class="loi-form-row"><label for="reportEmail">' + tr('report_email_label') + '</label>' +
            '<input type="email" id="reportEmail" placeholder="you@example.com">' +
          '</div>' +
          '<p class="loi-auth-note">' + tr(cloud() ? 'report_offline_note' : 'report_whatsapp_note') + '</p>' +
          '<div id="reportSuccessMsg" class="loi-auth-success"></div>' +
          '<div class="loi-form-actions">' +
            '<button type="button" class="btn btn-ghost" id="reportCancelBtn">' + tr('report_cancel') + '</button>' +
            '<button type="submit" class="btn btn-primary">' + tr('report_submit') + '</button>' +
          '</div>' +
        '</form>' +
      '</div>';
    document.body.appendChild(el);

    var current = {};
    document.getElementById('reportModalClose').addEventListener('click', close);
    document.getElementById('reportCancelBtn').addEventListener('click', close);
    el.addEventListener('click', function (e) { if (e.target === el) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && el.classList.contains('open')) close(); });

    document.getElementById('reportForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      var report = {
        id: uuid(),
        content_id: current.contentId || null,
        content_type: current.contentType || (current.contentId ? current.contentId.split(':')[0] : 'other'),
        page_url: window.location.href,
        reference: current.reference || '',
        report_type: document.getElementById('reportType').value,
        description: document.getElementById('reportDesc').value.trim(),
        contact_email: document.getElementById('reportEmail').value.trim() || null,
        created_at: new Date().toISOString()
      };
      if (!report.description) return;
      var msg = document.getElementById('reportSuccessMsg'), key, done = true;
      if (!cloud()) {
        done = openWhatsApp(report);
        key = done ? 'report_whatsapp_opened' : 'report_whatsapp_blocked';
      } else {
        var btn = e.target.querySelector('[type=submit]');
        btn.disabled = true;
        var q = loadQueue(); q.push(report); saveQueue(q);
        await flushQueue();
        btn.disabled = false;
        key = loadQueue().some(function (x) { return x.id === report.id; }) ? 'report_saved_offline' : 'report_success';
      }
      if (done) document.getElementById('reportForm').reset();
      msg.textContent = tr(key); msg.classList.add('show');
      clearTimeout(closeTimer);
      if (done) closeTimer = setTimeout(close, 3500);
    });

    window.LOIReport._el = el;
    window.LOIReport._setCurrent = function (c) { current = c || {}; };
  }

  var closeTimer = null;
  function open(ctx) {
    clearTimeout(closeTimer); // a delayed close must not shut a form that was reopened
    ensureModal();
    window.LOIReport._setCurrent(ctx);
    var el = document.getElementById('reportModal');
    document.getElementById('reportSuccessMsg').classList.remove('show');
    el.classList.add('open');
    setTimeout(function () { var f = el.querySelector('#reportType'); f && f.focus(); }, 80);
  }
  function close() {
    var el = document.getElementById('reportModal');
    if (el) el.classList.remove('open');
  }

  function openWhatsApp(r) {
    if (!WHATSAPP_NUMBER) return false;
    var text = ['Land of Islam - Error report', 'Type: ' + r.report_type, 'Content: ' + (r.content_id || '-'),
      'Reference: ' + (r.reference || '-'), 'Page: ' + r.page_url, r.contact_email ? 'Email: ' + r.contact_email : '', '', r.description]
      .filter(function (l, i) { return l || i === 6; }).join('\n');
    // No "noopener" feature here: with it, window.open always returns null and a blocked pop-up can't be detected.
    var w = window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text), '_blank');
    if (w) { try { w.opener = null; } catch (e) {} }
    return !!w;
  }

  var flushing = null;
  function flushQueue() {
    if (!flushing) flushing = sendQueue().finally(function () { flushing = null; });
    return flushing;
  }
  async function sendQueue() {
    if (!cloud() || !loadQueue().length) return;
    var session = await window.LOISupabase.getSession();
    var tried = {}, next;
    while ((next = loadQueue().find(function (r) { return !tried[r.id]; }))) {
      tried[next.id] = true;
      try {
        await window.LOISupabase.insertReport(Object.assign({}, next, { reporter_id: session ? session.user.id : null }));
      } catch (e) {
        if (!e || e.code !== '23505') continue; // 23505 = already delivered earlier
      }
      saveQueue(loadQueue().filter(function (r) { return r.id !== next.id; }));
    }
  }

  window.addEventListener('online', flushQueue);
  document.addEventListener('DOMContentLoaded', function () { setTimeout(flushQueue, 1500); });

  window.LOIReport = { open: open, close: close, flushQueue: flushQueue, _pendingCount: function () { return loadQueue().length; } };
})();
