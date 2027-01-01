/* ============================================================
   LAND OF ISLAM — PHASE-1 UPGRADE
   auth-dashboard.js  (Upgrade 4 — Login + Personal Dashboard)

   Real Supabase auth wiring with a fully-functional guest-mode
   fallback. Sign-in is offered only when supabase-client.js reports
   an open way (Google or email); otherwise the site stays in guest
   mode. Nothing here ever fakes a signed-in session.
   ============================================================ */
(function () {
  'use strict';

  function tr(key) { return window.t ? window.t(key) : key; }

  var currentSession = null;
  var authMode = 'login'; // login | register | reset | newpass

  /* ---------- Nav auth button ---------- */
  function ensureNavAuthButton() {
    var toolsHost = document.querySelector('.nav-tools');
    if (!toolsHost || document.getElementById('navAuthBtn')) return;
    var btn = document.createElement('button');
    btn.type = 'button'; btn.id = 'navAuthBtn'; btn.className = 'nav-auth-btn';
    btn.innerHTML = '<svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6"/></svg><span class="nb-label">' + tr('nav_dashboard') + '</span>';
    btn.addEventListener('click', openDashboard); // guests get their own on-device dashboard
    toolsHost.insertBefore(btn, toolsHost.firstChild);

    // Same control surfaced inside the mobile drawer + bottom nav (added by nav-upgrade.js via id lookups)
  }
  function updateNavAuthButton() {
    var btn = document.getElementById('navAuthBtn');
    if (btn) btn.querySelector('.nb-label').textContent = tr('nav_dashboard');
  }

  /* ---------- Auth modal ---------- */
  function ensureAuthModal() {
    if (document.getElementById('authModal')) return;
    var el = document.createElement('div');
    el.id = 'authModal';
    el.innerHTML =
      '<div class="loi-modal-panel narrow" role="dialog" aria-modal="true" aria-labelledby="authModalTitle">' +
        '<div class="loi-modal-head"><h3 id="authModalTitle"><span id="authModalTitleText"></span></h3>' +
          '<button type="button" class="icon-btn loi-modal-close" id="authModalClose" aria-label="Close"><svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18"/></svg></button>' +
        '</div>' +
        '<div class="loi-auth-tabs" id="authTabs">' +
          '<button type="button" data-mode="login">' + tr('auth_title_login') + '</button>' +
          '<button type="button" data-mode="register">' + tr('auth_title_register') + '</button>' +
        '</div>' +
        '<div class="loi-auth-error" id="authError"></div>' +
        '<div class="loi-auth-success" id="authSuccess"></div>' +
        '<div id="authNotConfiguredNote" class="loi-auth-note" style="display:none;">' + tr('auth_not_configured') + '</div>' +
        '<button type="button" class="loi-google-btn" id="authGoogleBtn"><svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.5 29.6 4.5 24 4.5 13.2 4.5 4.5 13.2 4.5 24S13.2 43.5 24 43.5c10.1 0 19.5-7.4 19.5-19.5 0-1.3-.1-2.3-.4-3.5Z"/></svg>' + tr('auth_google_btn') + '</button>' +
        '<div class="loi-auth-divider" id="authDivider">' + tr('auth_or') + '</div>' +
        '<form id="authForm">' +
          '<div class="loi-form-row" id="authEmailRow"><label for="authEmail">' + tr('auth_email') + '</label><input type="email" id="authEmail" required></div>' +
          '<div class="loi-form-row" id="authPasswordRow"><label for="authPassword">' + tr('auth_password') + '</label><input type="password" id="authPassword" required minlength="6"></div>' +
          '<div class="loi-form-row" id="authConfirmRow" style="display:none;"><label for="authConfirm">' + tr('auth_confirm_password') + '</label><input type="password" id="authConfirm" minlength="6"></div>' +
          '<div style="text-align:end;margin:-8px 0 14px;"><button type="button" id="authForgotBtn" class="loi-link-more" style="background:none;border:none;font-size:.76rem;">' + tr('auth_forgot_password') + '</button></div>' +
          '<button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;" id="authSubmitBtn">' + tr('auth_login_btn') + '</button>' +
        '</form>' +
        '<p class="loi-auth-note">' + tr('auth_guest_note') + '</p>' +
      '</div>';
    document.body.appendChild(el);

    document.getElementById('authModalClose').addEventListener('click', close);
    el.addEventListener('click', function (e) { if (e.target === el) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && el.classList.contains('open')) close(); });

    el.querySelectorAll('#authTabs button').forEach(function (b) {
      b.addEventListener('click', function () { setMode(b.getAttribute('data-mode')); });
    });
    document.getElementById('authForgotBtn').addEventListener('click', function () { setMode('reset'); });
    document.getElementById('authGoogleBtn').addEventListener('click', onGoogle);
    document.getElementById('authForm').addEventListener('submit', onSubmit);

  }

  function setMode(mode) {
    authMode = mode;
    document.querySelectorAll('#authTabs button').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-mode') === mode); });
    document.getElementById('authModalTitleText').textContent = tr('auth_title_' + mode);
    // A hidden field that is still "required" silently blocks the form, so disable what is hidden.
    var off = !ways.email && mode !== 'newpass';
    document.getElementById('authForm').style.display = off ? 'none' : '';
    document.getElementById('authNotConfiguredNote').style.display = ways.email || ways.google || mode === 'newpass' ? 'none' : 'block';
    function field(rowId, inputId, shown) {
      var input = document.getElementById(inputId);
      document.getElementById(rowId).style.display = shown ? '' : 'none';
      input.disabled = off || !shown; input.required = shown;
    }
    var fresh = mode === 'register' || mode === 'newpass';
    field('authEmailRow', 'authEmail', mode !== 'newpass');
    field('authPasswordRow', 'authPassword', mode !== 'reset');
    field('authConfirmRow', 'authConfirm', fresh);
    document.getElementById('authPassword').value = document.getElementById('authConfirm').value = '';
    document.getElementById('authForgotBtn').style.display = mode === 'login' ? '' : 'none';
    var google = ways.google && mode !== 'newpass' && mode !== 'reset';
    document.getElementById('authDivider').style.display = google && ways.email ? '' : 'none';
    document.getElementById('authGoogleBtn').style.display = google ? '' : 'none';
    document.getElementById('authSubmitBtn').textContent = tr(mode === 'login' ? 'auth_login_btn' : mode === 'register' ? 'auth_register_btn' : mode === 'newpass' ? 'auth_newpass_btn' : 'auth_reset_btn');
    document.getElementById('authTabs').style.display = off || mode === 'reset' || mode === 'newpass' ? 'none' : 'flex';
    hideMsgs();
  }
  function hideMsgs() { document.getElementById('authError').classList.remove('show'); document.getElementById('authSuccess').classList.remove('show'); }
  function showError(msg) { var e = document.getElementById('authError'); e.textContent = msg || tr('auth_error_generic'); e.classList.add('show'); }
  function showSuccess(msg) { var e = document.getElementById('authSuccess'); e.textContent = msg; e.classList.add('show'); }

  async function onSubmit(e) {
    e.preventDefault();
    hideMsgs();
    if (!window.LOISupabase || !window.LOISupabase.isConfigured()) { showError(tr('auth_not_configured')); return; }
    var email = document.getElementById('authEmail').value.trim();
    var password = document.getElementById('authPassword').value;
    var btn = document.getElementById('authSubmitBtn');
    btn.disabled = true; var origText = btn.textContent; btn.textContent = tr('auth_loading');
    try {
      if (authMode === 'login') {
        var r = await window.LOISupabase.signInWithPassword(email, password);
        if (r.error) throw r.error;
        close();
      } else if (authMode === 'register') {
        var confirm = document.getElementById('authConfirm').value;
        if (password !== confirm) throw new Error(tr('auth_password_mismatch'));
        var r2 = await window.LOISupabase.signUp(email, password);
        if (r2.error) throw r2.error;
        showSuccess(tr('auth_success_check_email'));
      } else if (authMode === 'reset') {
        var r3 = await window.LOISupabase.resetPassword(email);
        if (r3.error) throw r3.error;
        showSuccess(tr('auth_reset_sent'));
      } else if (authMode === 'newpass') {
        if (password !== document.getElementById('authConfirm').value) throw new Error(tr('auth_password_mismatch'));
        var r4 = await window.LOISupabase.updatePassword(password);
        if (r4.error) throw r4.error;
        showSuccess(tr('auth_newpass_done'));
        setTimeout(close, 2000);
      }
    } catch (err) {
      showError(explain(err));
    } finally {
      btn.disabled = false; btn.textContent = origText;
    }
  }
  async function onGoogle() {
    if (!window.LOISupabase || !window.LOISupabase.isConfigured()) { showError(tr('auth_not_configured')); return; }
    try { sessionStorage.setItem('loi_signing_in', '1'); } catch (e) {}
    try { await window.LOISupabase.signInWithGoogle(); } catch (e) { showError(tr('auth_error_generic')); }
  }

  // Supabase answers in English, so common cases get a text in the visitor's language.
  function explain(err) {
    var key = { invalid_credentials: 'auth_err_login', email_not_confirmed: 'auth_err_confirm', user_already_exists: 'auth_err_exists', weak_password: 'auth_err_weak', over_email_send_rate_limit: 'auth_err_wait', over_request_rate_limit: 'auth_err_wait' }[err && err.code];
    return key ? tr(key) : (err && !err.code && !err.status && err.message) || tr('auth_error_generic');
  }

  // Which ways of signing in are open (see supabase-client.js). Nothing is offered until at least one is.
  var ways = { google: false, email: false };
  async function loadWays() { if (window.LOISupabase) ways = await window.LOISupabase.signInWays(); return ways; }
  async function openAuth(mode) { await loadWays(); ensureAuthModal(); setMode(mode || 'login'); document.getElementById('authModal').classList.add('open'); }
  function close() { var el = document.getElementById('authModal'); if (el) el.classList.remove('open'); }

  /* ---------- Merge confirmation dialog (used by learning-paths.js) ---------- */
  // Lessons and saved items both ask; the visitor answers once per sign-in.
  var mergeAnswers = {};
  function confirmMerge(cb, userId) {
    var id = userId || (currentSession && currentSession.user.id) || '';
    if (!mergeAnswers[id]) mergeAnswers[id] = new Promise(askMerge);
    mergeAnswers[id].then(cb);
  }
  function askMerge(cb) {
    var el = document.createElement('div');
    el.id = 'mergeConfirmModal';
    el.style.cssText = 'position:fixed;inset:0;z-index:3300;background:rgba(2,8,6,.8);display:flex;align-items:center;justify-content:center;padding:20px;';
    el.innerHTML = '<div class="loi-modal-panel narrow"><h3 style="margin-bottom:10px;">' + tr('merge_progress_title') + '</h3>' +
      '<p style="font-size:.86rem;color:var(--text-dim);line-height:1.6;margin-bottom:18px;">' + tr('merge_progress_body') + '</p>' +
      '<div class="loi-form-actions" style="justify-content:stretch;"><button class="btn btn-ghost" id="mergeNoBtn" style="flex:1;">' + tr('merge_progress_no') + '</button><button class="btn btn-primary" id="mergeYesBtn" style="flex:1;">' + tr('merge_progress_yes') + '</button></div></div>';
    document.body.appendChild(el);
    document.getElementById('mergeYesBtn').addEventListener('click', function () { el.remove(); cb(true); });
    document.getElementById('mergeNoBtn').addEventListener('click', function () { el.remove(); cb(false); });
  }
  window.LOIModals = { confirmMerge: confirmMerge };

  /* ---------- Dashboard (assets/js/dashboard.js draws the page) ---------- */
  function openDashboard() { close(); LOIPages.go('dashboard'); }
  function told() { document.dispatchEvent(new CustomEvent('loi:session')); }
  // Signing out: false when something could not be saved in the account yet.
  async function signOut(anyway) {
    var uid = currentSession && currentSession.user.id; if (!uid) return true;
    if (!anyway && !await window.LOISync.finish()) return false;
    await leave(uid);
    return true;
  }
  async function deleteAccount() {
    var uid = currentSession.user.id;
    await window.LOISupabase.deleteAccount();
    await leave(uid);
  }
  async function leave(uid) {
    window.LOISync.clear();
    try { localStorage.removeItem('loi_learn_progress:' + uid); localStorage.removeItem('loi_learn_guest_handled:' + uid); } catch (e) {}
    await window.LOISupabase.signOut();
  }

  /* ---------- Session lifecycle ---------- */
  function tellUser() {
    var id = currentSession ? currentSession.user.id : null;
    window.LOILearn && window.LOILearn.setUser(id);
    window.LOISync && window.LOISync.setUser(id);
  }
  // True once, on the first page after coming back from Google's sign-in.
  function backFromGoogle() { try { var x = sessionStorage.getItem('loi_signing_in'); sessionStorage.removeItem('loi_signing_in'); return !!x; } catch (e) { return false; } }
  async function refreshSession() {
    currentSession = window.LOISupabase ? await window.LOISupabase.getSession() : null;
    updateNavAuthButton();
    tellUser();
    told();
  }

  document.addEventListener('DOMContentLoaded', function () {
    ensureNavAuthButton();
    refreshSession();
    if (window.LOISupabase) {
      window.LOISupabase.onAuthStateChange(function (event, session) {
        currentSession = session;
        updateNavAuthButton();
        // Deferred: Supabase must not be called from inside its own auth callback.
        setTimeout(function () {
          tellUser();
          if (session && backFromGoogle()) LOIPages.go('dashboard');
          told();
          if (event === 'PASSWORD_RECOVERY') openAuth('newpass');
        }, 0);
      });
      if (window.LOISupabase.isConfigured() && window.LOISupabase.hasLinkError()) openAuth('reset').then(function () { showError(tr('auth_link_expired')); });
    }
  });
  setTimeout(ensureNavAuthButton, 500);

  var origRefresh = window.refreshDynamicSections;
  window.refreshDynamicSections = function () {
    if (origRefresh) origRefresh();
    updateNavAuthButton();
  };

  window.LOIAuth = { open: openAuth, openDashboard: openDashboard, close: close, ways: loadWays, signOut: signOut, deleteAccount: deleteAccount, getSession: function () { return currentSession; } };
})();
