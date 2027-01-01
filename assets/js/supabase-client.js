/* ============================================================
   LAND OF ISLAM — PHASE-1 UPGRADE
   supabase-client.js  (Upgrade 4 support)

   Thin wrapper around the Supabase JS client. Loads the SDK
   (assets/vendor) only for visitors who sign in or are signed in,
   and only when SUPABASE_URL/SUPABASE_ANON_KEY are configured
   (scripts/build.js) — otherwise the whole site simply runs in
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
    readyPromise = loadScript('/assets/vendor/supabase-2.121.0.js')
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
      .catch(function (e) { console.warn('[LandOfIslam] Supabase SDK failed to load — continuing in guest mode.', e); readyPromise = null; return null; });
    return readyPromise;
  }

  async function getClient() { return configured ? init() : null; }

  function tokenKey() { return 'sb-' + new URL(env.SUPABASE_URL).hostname.split('.')[0] + '-auth-token'; }
  // Guests never download the SDK: it is needed only with a saved session or a link from Google or an email.
  function mayHaveSession() {
    if (client || readyPromise || linkError || /[#&]access_token=/.test(window.location.hash)) return true;
    try { return !!localStorage.getItem(tokenKey()); } catch (e) { return false; }
  }

  async function getSession() {
    if (!configured || !mayHaveSession()) return null;
    var c = await getClient();
    if (!c) return null;
    try { var r = await c.auth.getSession(); return (r.data && r.data.session) || null; } catch (e) { return null; }
  }

  function onAuthStateChange(cb) {
    if (!configured) return function unsubscribe() {};
    authListeners.push(cb);
    if (lastAuth) cb(recovery ? 'PASSWORD_RECOVERY' : lastAuth[0], lastAuth[1]);
    if (mayHaveSession()) init();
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
    var r = await c.auth.signOut({ scope: 'local' }); // other devices stay signed in
    if (r.error) { try { localStorage.removeItem(tokenKey()); } catch (e) {} window.location.reload(); } // offline: forget the session here
    return r;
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
  /* ---------- Saved items (public.user_items, used by sync.js) ---------- */
  async function fetchItems() {
    var c = await getClient(), out = {}, from = 0, rows; if (!c) throw new Error('not_configured');
    do { // the API returns at most 1000 rows at a time
      rows = must(await c.from('user_items').select('kind,item_id,value').order('kind').order('item_id').range(from, from + 999));
      rows.forEach(function (r) { out[r.kind + '|' + r.item_id] = r.value; });
      from += rows.length;
    } while (rows.length === 1000);
    return out;
  }
  async function saveItems(userId, rows) {
    var c = await getClient(); if (!c) throw new Error('not_configured');
    for (var i = 0; i < rows.length; i += 200) {
      must(await c.from('user_items').upsert(rows.slice(i, i + 200).map(function (r) { return Object.assign({ user_id: userId }, r); }), { onConflict: 'user_id,kind,item_id' }));
    }
  }
  // The library's own .in() does not escape quotes inside an id.
  function quoted(id) { return '"' + String(id).replace(/[\\"]/g, '\\$&') + '"'; }
  async function removeItems(rows) {
    var c = await getClient(), kinds = {}; if (!c) throw new Error('not_configured');
    rows.forEach(function (r) { (kinds[r.kind] = kinds[r.kind] || []).push(r.item_id); });
    for (var k in kinds) for (var i = 0; i < kinds[k].length; i += 50) must(await c.from('user_items').delete().eq('kind', k).filter('item_id', 'in', '(' + kinds[k].slice(i, i + 50).map(quoted).join(',') + ')'));
  }
  async function deleteAccount() {
    var c = await getClient(); if (!c) throw new Error('not_configured');
    must(await c.rpc('loi_delete_account'));
  }
  async function insertReport(row) {
    var c = await getClient(); if (!c) throw new Error('not_configured');
    // content_reports RLS policy (see supabase/migrations/0005_content_verification.sql)
    // allows any authenticated OR anonymous insert but no read-back of
    // others' reports — this table is write-only from the client.
    return must(await c.from('content_reports').insert(row));
  }
  // Public reads for everyone, without the SDK.
  async function publicGet(path) {
    if (!configured) return [];
    var r = await fetch(env.SUPABASE_URL + path, { headers: { apikey: env.SUPABASE_ANON_KEY } });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  }
  function fetchApprovedReviews() { return publicGet('/rest/v1/content_reviews?select=content_id,status,reviewer_name,reviewed_at&status=eq.scholar_reviewed'); }
  function fetchContentSources() { return publicGet('/rest/v1/content_sources?select=content_id,status,last_verified_at&status=neq.source_pending'); }

  // Which ways of signing in are open. Google follows the switch in Supabase. Email waits for
  // EMAIL_ACCOUNTS, because Supabase cannot send to visitors until custom SMTP is set up.
  var waysPromise = null;
  function signInWays() {
    if (!configured) return Promise.resolve({ google: false, email: false });
    if (!waysPromise) waysPromise = publicGet('/auth/v1/settings')
      .then(function (s) { return { google: !!(s.external && s.external.google), email: env.EMAIL_ACCOUNTS === 'true' && !!(s.external && s.external.email) }; })
      .catch(function () { waysPromise = null; return { google: false, email: false }; });
    return waysPromise;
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
    fetchItems: fetchItems,
    saveItems: saveItems,
    removeItems: removeItems,
    deleteAccount: deleteAccount,
    signInWays: signInWays,
    insertReport: insertReport,
    fetchApprovedReviews: fetchApprovedReviews,
    fetchContentSources: fetchContentSources
  };

  if (configured && mayHaveSession()) init();
})();
