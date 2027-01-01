/* ============================================================
   LAND OF ISLAM — PHASE-1 UPGRADE
   supabase-client.js  (Upgrade 4 support)

   Thin wrapper around the Supabase JS client. Loads the SDK from
   a CDN only when SUPABASE_URL/SUPABASE_ANON_KEY are configured
   (assets/js/env.js) — otherwise the whole site simply runs in
   guest mode, which is a fully supported, fully functional state
   (see PRIMARY OBJECTIVE §4 in the master spec). Nothing here ever
   fabricates a "connected" or "signed in" state: isConfigured()
   and getSession() reflect exactly what Supabase itself reports.

   NEVER add a service-role key to this file or any other
   browser-shipped file. Server-side/reviewer/admin actions that
   truly need elevated privileges belong in a Supabase Edge
   Function (see docs/SUPABASE_SETUP.md) — this client always
   authenticates as the signed-in user and relies on Row Level
   Security to enforce what that user may read/write.
   ============================================================ */
(function () {
  'use strict';

  var env = window.LOI_ENV || {};
  var configured = !!(env.SUPABASE_URL && env.SUPABASE_ANON_KEY);
  var client = null;
  var readyPromise = null;
  // Listeners are attached the moment the client exists, so the one-off
  // PASSWORD_RECOVERY event from an emailed reset link is never missed.
  var authListeners = [], lastAuth = null, recovery = false;
  var linkError = /[#&?]error(_code|_description)?=/.test(window.location.hash + window.location.search);

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src; s.async = true;
      s.onload = resolve; s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function init() {
    if (!configured) return Promise.resolve(null);
    if (readyPromise) return readyPromise;
    readyPromise = loadScript('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js')
      .then(function () {
        client = window.supabase.createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, {
          auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
        });
        client.auth.onAuthStateChange(function (event, session) {
          if (event === 'PASSWORD_RECOVERY') recovery = true;
          lastAuth = [event, session];
          authListeners.forEach(function (cb) { cb(event, session); });
        });
        return client;
      })
      .catch(function (e) { console.warn('[LandOfIslam] Supabase SDK failed to load — continuing in guest mode.', e); configured = false; return null; });
    return readyPromise;
  }

  async function getClient() { return configured ? init() : null; }

  async function getSession() {
    var c = await getClient();
    if (!c) return null;
    try { var r = await c.auth.getSession(); return (r.data && r.data.session) || null; } catch (e) { return null; }
  }

  function onAuthStateChange(cb) {
    if (!configured) return function unsubscribe() {};
    authListeners.push(cb);
    if (lastAuth) cb(recovery ? 'PASSWORD_RECOVERY' : lastAuth[0], lastAuth[1]);
    init();
    return function unsubscribe() { authListeners = authListeners.filter(function (x) { return x !== cb; }); };
  }

  async function signUp(email, password) {
    var c = await getClient(); if (!c) throw new Error('not_configured');
    return c.auth.signUp({ email: email, password: password });
  }
  async function signInWithPassword(email, password) {
    var c = await getClient(); if (!c) throw new Error('not_configured');
    return c.auth.signInWithPassword({ email: email, password: password });
  }
  async function signInWithGoogle() {
    var c = await getClient(); if (!c) throw new Error('not_configured');
    return c.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.href.split('#')[0] } });
  }
  async function resetPassword(email) {
    var c = await getClient(); if (!c) throw new Error('not_configured');
    return c.auth.resetPasswordForEmail(email, { redirectTo: window.location.href.split('#')[0] });
  }
  async function updatePassword(password) {
    var c = await getClient(); if (!c) throw new Error('not_configured');
    var r = await c.auth.updateUser({ password: password });
    if (!r.error) recovery = false;
    return r;
  }
  async function signOut() {
    var c = await getClient(); if (!c) return;
    return c.auth.signOut();
  }

  /* ---------- Generic table helpers (all RLS-scoped to auth.uid()) ---------- */
  // Supabase reports failures in the result instead of throwing, so check them here.
  function must(r) { if (r.error) throw r.error; return r.data; }
  async function upsert(table, rows, onConflict) {
    var c = await getClient(); if (!c) throw new Error('not_configured');
    return must(await c.from(table).upsert(rows, { onConflict: onConflict }).select());
  }
  async function selectOwn(table, extra) {
    var c = await getClient(); if (!c) return [];
    var session = await getSession(); if (!session) return [];
    var q = c.from(table).select('*').eq('user_id', session.user.id);
    if (extra) q = extra(q);
    return must(await q) || [];
  }
  async function remove(table, match) {
    var c = await getClient(); if (!c) return;
    return c.from(table).delete().match(match);
  }
  async function insertReport(row) {
    var c = await getClient(); if (!c) throw new Error('not_configured');
    // content_reports RLS policy (see supabase/migrations/0005_content_verification.sql)
    // allows any authenticated OR anonymous insert but no read-back of
    // others' reports — this table is write-only from the client.
    return must(await c.from('content_reports').insert(row));
  }
  async function fetchApprovedReviews() {
    var c = await getClient(); if (!c) return [];
    return must(await c.from('content_reviews').select('content_id,status,reviewer_name,reviewed_at').eq('status', 'scholar_reviewed')) || [];
  }
  async function fetchContentSources() {
    var c = await getClient(); if (!c) return [];
    return must(await c.from('content_sources').select('content_id,status,last_verified_at').neq('status', 'source_pending')) || [];
  }

  window.LOISupabase = {
    isConfigured: function () { return configured; },
    init: init,
    getClient: getClient,
    getSession: getSession,
    onAuthStateChange: onAuthStateChange,
    signUp: signUp,
    signInWithPassword: signInWithPassword,
    signInWithGoogle: signInWithGoogle,
    resetPassword: resetPassword,
    updatePassword: updatePassword,
    isRecovery: function () { return recovery; },
    hasLinkError: function () { return linkError; },
    signOut: signOut,
    upsert: upsert,
    selectOwn: selectOwn,
    remove: remove,
    insertReport: insertReport,
    fetchApprovedReviews: fetchApprovedReviews,
    fetchContentSources: fetchContentSources
  };

  if (configured) init();
})();
