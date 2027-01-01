// Small helpers shared by the newer pages.
window.LOI = (function () {
  'use strict';
  function lang() { return typeof LANG !== 'undefined' ? LANG : 'bn'; }
  function pick(bn, en, ar) { var l = lang(); return l === 'en' ? en : l === 'ar' ? ar : bn; }
  function digits(s) {
    var l = lang(); if (l === 'en') return String(s);
    return String(s).replace(/\d/g, function (d) { return (l === 'bn' ? '০১২৩৪৫৬৭৮৯' : '٠١٢٣٤٥٦٧٨٩')[d]; });
  }
  function latin(s) {
    return String(s).replace(/[০-৯]/g, function (d) { return d.charCodeAt(0) - 0x9E6; }).replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 0x660; });
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function load(key, fallback) { try { var v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; } catch (e) { return fallback; } }
  function save(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); return true; } catch (e) { return false; } }
  var subs = [];
  function onLang(fn) { subs.push(fn); }
  // Adds texts to the site's own translation table: { key: [bn, en, ar] }
  function addText(rows) {
    Object.keys(rows).forEach(function (k) { I18N_UI[k] = { bn: rows[k][0], en: rows[k][1], ar: rows[k][2] }; });
    try { applyStaticI18n(); } catch (e) {}
  }
  var locale = function () { return pick('bn-BD', 'en-GB', 'ar-EG'); };
  var before = window.refreshDynamicSections;
  window.refreshDynamicSections = function () { before && before.apply(this, arguments); subs.forEach(function (f) { try { f(); } catch (e) { console.error(e); } }); };
  return { lang: lang, pick: pick, digits: digits, latin: latin, esc: esc, load: load, save: save, onLang: onLang, addText: addText, locale: locale };
})();
