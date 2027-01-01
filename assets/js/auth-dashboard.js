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
  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML; }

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
    var bottom = document.getElementById('bottomNavAuth');
    if (bottom) bottom.querySelector('.bn-label') && (bottom.querySelector('.bn-label').textContent = tr('nav_dashboard'));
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
  function close() { var el = document.getElementById('authModal'); if (el) el.classList.remove('open'); var d = document.getElementById('dashboardModal'); if (d) d.classList.remove('open'); }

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

  /* ---------- Dashboard ---------- */
  function ensureDashboardModal() {
    if (document.getElementById('dashboardModal')) return;
    var el = document.createElement('div');
    el.id = 'dashboardModal';
    el.innerHTML = '<div class="loi-modal-panel" role="dialog" aria-modal="true" aria-labelledby="dashModalTitle">' +
      '<div class="loi-modal-head"><h3 id="dashModalTitle"><svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6"/></svg> ' + tr('dash_title') + '</h3>' +
        '<button type="button" class="icon-btn loi-modal-close" id="dashModalClose" aria-label="Close"><svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18"/></svg></button>' +
      '</div><div id="dashboardBody"></div></div>';
    document.body.appendChild(el);
    document.getElementById('dashModalClose').addEventListener('click', close);
    el.addEventListener('click', function (e) { if (e.target === el) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && el.classList.contains('open')) close(); });
  }

  function dashboardOpen() { var d = document.getElementById('dashboardModal'); return !!d && d.classList.contains('open'); }
  function openDashboard() {
    ensureDashboardModal(); renderDashboard(); document.getElementById('dashboardModal').classList.add('open');
    if (!currentSession) loadWays().then(function () { if (!currentSession && dashboardOpen()) renderDashboard(); });
  }
  document.addEventListener('loi:data', function () { if (dashboardOpen()) renderDashboard(); });

  function bookmarkCounts() {
    var b = safeBookmarks();
    var count = function (prefix) { return b.filter(function (id) { return id.indexOf(prefix) === 0; }).length; };
    return { verses: count('q-'), hadith: count('hadith-') + count('khadith-'), dua: count('dua-'), names: count('name-'), lessons: count('lesson-'), other: count('prophet-') + count('article-') };
  }
  function safeBookmarks() { try { return JSON.parse(localStorage.getItem('loi_bookmarks') || '[]'); } catch (e) { return []; } }
  function safeJSON(key, fb) { try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fb)); } catch (e) { return fb; } }

  function renderDashboard() {
    var body = document.getElementById('dashboardBody');
    var email = currentSession ? currentSession.user.email : null;
    var counts = bookmarkCounts();
    var quiz = safeJSON('loi_quiz_progress', { xp: 0, totalQuizzes: 0 });
    var achievements = safeJSON('loi_quiz_achievements', []);
    var streak = safeJSON('loi_quiz_streak', { current: 0 });
    var learnProgress = window.LOILearn ? window.LOILearn.progress() : {};
    var enrolledPaths = window.LOILearn ? window.LOILearn.PATHS.filter(function (p) { return learnProgress[p.id] && learnProgress[p.id].enrolled; }) : [];
    var lastRead = window.LOIReaderPrefs ? window.LOIReaderPrefs.getLastRead() : null;
    var learnNotes = window.LOILearn ? window.LOILearn.loadNotes() : {};
    var recent = window.LOILearn ? window.LOILearn.mostRecentActivity() : null;

    if (!email) {
      var canSignIn = ways.google || ways.email;
      body.innerHTML = '<p class="loi-auth-note" style="margin:20px 0;">' + tr('dash_local_note') + (canSignIn ? ' ' + tr('dash_signin_prompt') : '') + '</p>' +
        (canSignIn ? '<button type="button" class="btn btn-primary" id="dashSignInBtn">' + tr('nav_signin') + '</button>' : '') +
        dashboardLocalSection(counts, quiz, achievements, streak, enrolledPaths, lastRead, learnNotes, recent);
      var b = document.getElementById('dashSignInBtn'); if (b) b.addEventListener('click', function () { close(); openAuth('login'); });
      return;
    }

    body.innerHTML =
      '<p class="loi-dash-greeting">' + tr('dash_greeting') + (email ? ', ' + esc(email.split('@')[0]) : '') + '</p>' +
      '<p style="font-size:.8rem;color:var(--text-faint);">' + esc(email) + '</p>' +
      '<p class="loi-auth-note" style="text-align:start;">' + tr('dash_synced_note') + '</p>' +
      '<button type="button" class="btn btn-outline" id="dashSignOutBtn" style="margin-top:10px;">' + tr('auth_signout') + '</button>' +
      '<div class="loi-auth-error" id="dashError" role="alert" style="margin-top:12px;"></div>' +
      dashboardLocalSection(counts, quiz, achievements, streak, enrolledPaths, lastRead, learnNotes, recent) +
      '<div class="loi-auth-error" id="dashDeleteNote" role="alert" style="margin:22px 0 0;"></div><p style="margin-top:14px;text-align:center;"><button type="button" id="dashDeleteBtn" class="loi-link-more" style="background:none;border:none;color:#D65A5A;">' + tr('auth_delete') + '</button></p>';
    var out = document.getElementById('dashSignOutBtn'), del = document.getElementById('dashDeleteBtn');
    function say(key, where) { var e = document.getElementById(where || 'dashError'); if (e) { e.textContent = tr(key); e.classList.add('show'); e.scrollIntoView({ block: 'nearest' }); } }
    out.addEventListener('click', async function () {
      var uid = currentSession.user.id;
      if (!out.hasAttribute('data-sure')) { // everything must be in the account before it leaves this device
        out.disabled = true;
        var saved = await window.LOISync.finish();
        out.disabled = false;
        if (!saved) { out.setAttribute('data-sure', ''); out.textContent = tr('auth_signout_anyway'); return say('auth_signout_unsaved'); }
      }
      await leave(uid);
    });
    del.addEventListener('click', async function () {
      if (!del.hasAttribute('data-sure')) { del.setAttribute('data-sure', ''); del.textContent = tr('auth_delete_sure'); return say('auth_delete_warning', 'dashDeleteNote'); }
      var uid = currentSession.user.id;
      del.disabled = true;
      try { await window.LOISupabase.deleteAccount(); } catch (e) { del.disabled = false; return say('auth_error_generic', 'dashDeleteNote'); }
      await leave(uid);
      window.showToast && showToast(tr('auth_deleted'));
    });
  }
  async function leave(uid) {
    window.LOISync.clear();
    try { localStorage.removeItem('loi_learn_progress:' + uid); localStorage.removeItem('loi_learn_guest_handled:' + uid); } catch (e) {}
    await window.LOISupabase.signOut();
    close();
  }

  function dashboardLocalSection(counts, quiz, achievements, streak, enrolledPaths, lastRead, learnNotes, recent) {
    var pathsHTML = enrolledPaths.length ? enrolledPaths.map(function (p) {
      return '<div>' + tr(p.titleKey) + ' — ' + window.LOILearn.pathProgressPct(p) + '%</div>';
    }).join('') : '<span class="loi-dash-empty">' + tr('dash_empty') + '</span>';
    var notesCount = Object.keys(learnNotes || {}).filter(function (k) { return learnNotes[k]; }).length;
    return '<div class="loi-dash-grid">' +
      card('dash_continue_learning', recent ? ('<button class="btn btn-outline" id="dashContinueBtn">' + tr('home_continue_cta') + '</button>') : '<span class="loi-dash-empty">' + tr('home_continue_empty') + '</span>') +
      card('dash_enrolled_paths', '<div class="loi-dash-list">' + pathsHTML + '</div>') +
      card('dash_quran_progress', '<div class="loi-dash-list">' + (lastRead ? ('<div>' + tr('dash_last_read') + ': ' + esc(lastRead.name) + '</div>') : '<span class="loi-dash-empty">' + tr('dash_empty') + '</span>') + '</div>') +
      card('dash_saved_verses', '<div class="loi-dash-stat">' + counts.verses + '</div>') +
      card('dash_saved_hadith', '<div class="loi-dash-stat">' + counts.hadith + '</div>') +
      card('dash_saved_dua', '<div class="loi-dash-stat">' + counts.dua + '</div>') +
      card('dash_saved_names', '<div class="loi-dash-stat">' + counts.names + '</div>') +
      card('dash_bookmarked_lessons', '<div class="loi-dash-stat">' + counts.lessons + '</div>') +
      card('dash_notes', '<div class="loi-dash-stat">' + notesCount + '</div>') +
      card('dash_quiz_history', '<div class="loi-dash-stat">' + (quiz.totalQuizzes || 0) + '</div>') +
      card('dash_xp_achievements', '<div class="loi-dash-stat">' + (quiz.xp || 0) + ' XP</div><div class="loi-xp-bar-track"><span style="width:' + Math.min(100, ((achievements || []).length / 8) * 100) + '%"></span></div>') +
      card('dash_streak', '<div class="loi-dash-stat">' + (streak.current || 0) + '</div>') +
      card('dash_offline_downloads', '<span class="loi-dash-empty" id="dashOfflineStatus">' + tr('dash_empty') + '</span>') +
      '</div>';
  }
  function card(titleKey, innerHTML) {
    return '<div class="loi-dash-card"><h4>' + tr(titleKey) + '</h4>' + innerHTML + '</div>';
  }

  document.addEventListener('click', function (e) {
    if (e.target && e.target.id === 'dashContinueBtn') {
      var recent = window.LOILearn.mostRecentActivity();
      if (recent) { close(); window.LOILearnUI.openLesson(recent.pathId, recent.stepIndex); }
    }
  });

  /* ---------- Session lifecycle ---------- */
  function tellUser() {
    var id = currentSession ? currentSession.user.id : null;
    window.LOILearn && window.LOILearn.setUser(id);
    window.LOISync && window.LOISync.setUser(id);
  }
  async function refreshSession() {
    currentSession = window.LOISupabase ? await window.LOISupabase.getSession() : null;
    updateNavAuthButton();
    tellUser();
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
          if (dashboardOpen()) renderDashboard();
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

  window.LOIAuth = { open: openAuth, openDashboard: openDashboard, close: close, getSession: function () { return currentSession; } };
})();
