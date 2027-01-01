// Keeps what a signed-in visitor saves the same on all their devices.
// The site's own localStorage keys stay the working copy; this file turns them into small
// items, compares them with the last agreed state and with public.user_items, and merges.
window.LOISync = (function () {
  'use strict';
  var META = 'loi_sync', STASH = 'loi_sync_guest', GAP = 60000;
  var uid = null, running = null, pulledAt = 0, seen = null;

  /* ---------- What is kept: localStorage key <-> items ---------- */
  function hash(s) { var h = 5381, i; for (i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }
  function ids(kind, prefix) {
    return { read: function (v, put) { (v || []).forEach(function (x) { put(kind, prefix + x, true); }); } };
  }
  function map(key, kind) {
    return { key: key,
      read: function (v, put) { Object.keys(v || {}).forEach(function (k) { if (v[k]) put(kind, k, v[k]); }); },
      write: function (items) { var o = {}; items(kind).forEach(function (x) { o[x[0]] = x[1]; }); return o; } };
  }
  function log(key, kind, id, max, newestFirst) {
    return { key: key,
      read: function (v, put) { (v || []).forEach(function (x) { put(kind, id(x), x); }); },
      write: function (items) {
        var a = items(kind).map(function (x) { return x[1]; });
        function at(x) { return x.at || (typeof x.date === 'number' ? x.date : Date.parse(x.date)) || 0; }
        a.sort(function (x, y) { return newestFirst ? at(y) - at(x) : at(x) - at(y); });
        return newestFirst ? a.slice(0, max) : a.slice(-max);
      } };
  }
  function list(key, kind) {
    return { key: key, read: ids(kind, '').read,
      write: function (items, old) { // keep the order on this device, add new ones at the end
        var all = items(kind).map(function (x) { return x[0]; });
        return (old || []).filter(function (x) { return all.indexOf(String(x)) > -1; }).concat(all.filter(function (x) { return (old || []).map(String).indexOf(x) < 0; }));
      } };
  }
  function whole(key, name) {
    return { key: key,
      read: function (v, put) { if (v != null) put('state', name, v); },
      write: function (items) { var f = items('state').filter(function (x) { return x[0] === name; })[0]; return f && f[1]; } };
  }
  var STORES = [
    list('loi_bookmarks', 'bookmark'),
    map('loi_learn_notes', 'lesson-note'),
    map('loi_quran_ayah_notes', 'ayah-note'),
    log('loi_quiz_history', 'quiz', function (x) { return x.at ? String(x.at) : hash(canon(x)); }, 50, false),
    log('loi_quiz_badges', 'badge', function (x) { return String(x.date); }, 12, true),
    list('loi_quiz_achievements', 'achievement'),
    { key: 'loi_names_progress',
      read: function (v, put) { ids('name', 'e:').read(v && v.explored, put); ids('name', 'l:').read(v && v.listened, put); },
      write: function (items) {
        function part(p) { return items('name').filter(function (x) { return x[0].indexOf(p) === 0; }).map(function (x) { var s = x[0].slice(2); return /^\d+$/.test(s) ? Number(s) : s; }); }
        return { explored: part('e:'), listened: part('l:') };
      } },
    whole('loi_quiz_progress', 'quiz-progress'),
    whole('loi_quiz_streak', 'quiz-streak'),
    whole('loi_quiz_name', 'quiz-name'),
    whole('loi_quran_last_read', 'last-read'),
    whole('loi_tasbih', 'tasbih'),
    whole('loi_khatm', 'khatm'),
    whole('loi_profile', 'profile'),
    map('loi_salah', 'salah'),
    map('loi_hifz', 'hifz')
  ];
  function stores() { // one Ramadan planner per year
    var all = STORES.slice(), years = {};
    try { for (var i = 0; i < localStorage.length; i++) years[localStorage.key(i)] = 1; } catch (e) {}
    Object.keys(years).forEach(function (k) { if (/^loi_ramadan_\d+$/.test(k)) all.push(whole(k, k.slice(4))); });
    return all;
  }

  /* ---------- Comparing ---------- */
  // The database returns object keys in another order, so always compare sorted text.
  function canon(v) {
    if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
    if (v && typeof v === 'object') return '{' + Object.keys(v).sort().filter(function (k) { return v[k] !== undefined; }).map(function (k) { return JSON.stringify(k) + ':' + canon(v[k]); }).join(',') + '}';
    return JSON.stringify(v === undefined ? null : v);
  }
  function obj(v) { return v && typeof v === 'object' && !Array.isArray(v); }
  // Both sides changed: numbers that only count up are added together, the rest takes this device's change.
  function blend(b, l, c, count) {
    if (obj(l) && obj(c)) {
      var out = {};
      Object.keys(Object.assign({}, l, c)).forEach(function (k) {
        var x = blend(obj(b) ? b[k] : undefined, l[k], c[k], count);
        if (x !== undefined) out[k] = x;
      });
      return out;
    }
    if (count && typeof l === 'number' && typeof c === 'number') return l + c - (typeof b === 'number' ? b : 0);
    return canon(l) === canon(b) ? c : l;
  }
  function streakOf(l, c) {
    var days = Object.assign({}, c.days, l.days), last = [l.lastDate, c.lastDate].filter(Boolean).sort().pop() || null, n = 0;
    for (var t = Date.parse(last); last && days[new Date(t).toISOString().slice(0, 10)]; t -= 864e5) n++;
    return { current: n, longest: Math.max(n, l.longest || 0, c.longest || 0), lastDate: last, days: days };
  }
  function merge(key, b, l, c) {
    if (key === 'state|quiz-progress') {
      var p = blend(b, l, c, true);
      p.bestScore = Math.max(l.bestScore || 0, c.bestScore || 0); p.hasPerfect = !!(l.hasPerfect || c.hasPerfect);
      return p;
    }
    if (key === 'state|tasbih') return blend(b, l, c, true);
    if (key === 'state|quiz-streak') return streakOf(l, c);
    if (key.indexOf('hifz|') === 0) return (l.at || l.add || '') >= (c.at || c.add || '') ? l : c; // the latest revision counts
    if (key === 'state|last-read' || key === 'state|khatm' || key === 'state|profile') return (l.ts || 0) >= (c.ts || 0) ? l : c;
    if (key.indexOf('state|ramadan_') === 0 || key.indexOf('salah|') === 0) return blend(b, l, c, false);
    if (/^(lesson|ayah)-note\|/.test(key)) return l.indexOf(c) > -1 ? l : c.indexOf(l) > -1 ? c : c + '\n' + l; // never lose a note
    return l;
  }

  /* ---------- This device ---------- */
  function read(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
  function write(key, v) { try { if (v == null) localStorage.removeItem(key); else localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
  function readAll() {
    var out = {};
    stores().forEach(function (s) { try { s.read(read(s.key), function (kind, id, v) { if (id && id.length <= 200) out[kind + '|' + id] = v; }); } catch (e) {} });
    return out;
  }
  function writeAll(all) {
    function items(kind) { return Object.keys(all).filter(function (k) { return k.indexOf(kind + '|') === 0; }).map(function (k) { return [k.slice(kind.length + 1), all[k]]; }); }
    var list = stores(), have = list.map(function (s) { return s.key; }), changed = false;
    items('state').forEach(function (x) { if (/^ramadan_\d+$/.test(x[0]) && have.indexOf('loi_' + x[0]) < 0) list.push(whole('loi_' + x[0], x[0])); });
    list.forEach(function (s) {
      var old = read(s.key), now = s.write(items, old);
      if (old == null && (now == null || canon(now) === '[]' || canon(now) === '{}' || canon(now) === '{"explored":[],"listened":[]}')) return;
      if (canon(old) !== canon(now)) { write(s.key, now); changed = true; }
    });
    if (changed) tell();
  }
  function snapshot() { return stores().map(function (s) { try { return s.key + localStorage.getItem(s.key); } catch (e) { return ''; } }).join('\n'); }
  // Scripts that hold a copy in memory read localStorage again on this event.
  function tell() { document.dispatchEvent(new CustomEvent('loi:data')); }
  function wipe() { stores().forEach(function (s) { write(s.key, null); }); write(META, null); }

  /* ---------- One round ---------- */
  function sb() { return window.LOISupabase; }
  function locked(fn) { return navigator.locks ? navigator.locks.request('loi-sync', fn) : fn(); }
  async function round() {
    var me = uid; if (!me) return true;
    var cloud = await sb().fetchItems();
    if (uid !== me) return false;
    var meta = read(META), first = !meta || meta.uid !== me;
    if (meta && meta.uid !== me) { wipe(); meta = null; } // left behind by another account
    if (first) {
      var guest = readAll(), ask = Object.keys(guest).length && Object.keys(cloud).length;
      if (ask) {
        var yes = await new Promise(function (ok) { window.LOIModals.confirmMerge(ok, me); });
        if (uid !== me) return false;
        if (!yes) { var keep = {}; stores().forEach(function (s) { keep[s.key] = read(s.key); }); write(STASH, keep); wipe(); }
      }
    }
    // No waiting from here until the merged copy is written, so nothing typed meanwhile is lost.
    var local = readAll(), base = (meta && meta.base) || {}, out = {}, put = [], del = [], tooBig = [];
    Object.keys(Object.assign({}, local, base, cloud)).forEach(function (k) {
      var l = local[k], b = base[k], c = cloud[k], L = l === undefined ? '' : canon(l), B = b === undefined ? '' : canon(b), C = c === undefined ? '' : canon(c), v;
      if (L === C || L === B) v = c;
      else if (C === B) v = l;
      else v = l === undefined ? c : c === undefined ? l : merge(k, b, l, c);
      if (v !== undefined) out[k] = v;
      var V = v === undefined ? '' : canon(v);
      if (V !== C) { var i = k.indexOf('|'), row = { kind: k.slice(0, i), item_id: k.slice(i + 1) }; if (V) { row.value = v; if (V.length < 40000) put.push(row); else tooBig.push(k); } else del.push(row); }
    });
    write(META, { uid: me, base: cloud });
    writeAll(out);
    var then = snapshot(); // anything typed while the next lines wait counts as a new change
    if (put.length) await sb().saveItems(me, put);
    if (del.length) await sb().removeItems(del);
    if (uid !== me) return false;
    tooBig.forEach(function (k) { if (cloud[k] === undefined) delete out[k]; else out[k] = cloud[k]; }); // stays on this device only
    write(META, { uid: me, base: out });
    seen = then; pulledAt = Date.now();
    return true;
  }
  function sync() {
    if (!uid) return Promise.resolve(true);
    if (!running) running = locked(round).catch(function (e) { console.warn('[LandOfIslam] Saved on this device; the account copy will be tried again.', e); return false; }).finally(function () { running = null; });
    return running;
  }
  function dirty() { return uid && snapshot() !== seen; }

  /* ---------- When ---------- */
  function setUser(id) {
    if (id === uid) return;
    uid = id; seen = null;
    if (id) sync();
  }
  var wait = 0;
  setInterval(function () {
    if (!uid || running || document.hidden || Date.now() < wait || !dirty()) return;
    sync().then(function (ok) { wait = ok ? 0 : Date.now() + GAP; });
  }, 4000);
  document.addEventListener('visibilitychange', function () {
    if (!uid) return;
    if (document.hidden ? dirty() : Date.now() - pulledAt > GAP) sync();
  });
  window.addEventListener('online', function () { wait = 0; sync(); });
  window.addEventListener('storage', function (e) { if (!e.key || stores().some(function (s) { return s.key === e.key; })) tell(); }); // another tab

  return {
    setUser: setUser,
    // Before signing out: true once everything on this device is in the account.
    finish: function () {
      if (navigator.onLine === false) return Promise.resolve(!dirty());
      var slow = new Promise(function (ok) { setTimeout(ok, 12000, false); });
      return Promise.race([slow, (async function () { if (running) await running; return await sync() && !dirty(); })()]);
    },
    // After signing out: remove the account's copy from this device and bring back what a guest had.
    clear: function () {
      uid = null; wipe();
      var g = read(STASH) || {}; Object.keys(g).forEach(function (k) { write(k, g[k]); });
      write(STASH, null); tell();
    }
  };
})();
