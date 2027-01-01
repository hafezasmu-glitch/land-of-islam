// Shows one page at a time and gives each page its own address, without reloading.
(function () {
  'use strict';
  var R = LOI_ROUTES, byPath = {}, L3 = { bn: 0, en: 1, ar: 2 };
  Object.keys(R).forEach(function (k) { byPath[R[k].path] = k; });
  var names = {};
  Object.keys(R).forEach(function (k) { names['page_' + k] = R[k].name; });
  LOI.addText(names);
  var web = /^https?:$/.test(location.protocol);
  var current = null, scrolls = {};

  function lang() { return typeof LANG !== 'undefined' ? LANG : 'bn'; }
  function routeOf(path) { return byPath[path.replace(/(index)?\.html$/, '').replace(/(.)\/$/, '$1') || '/'] || null; }
  function routesOf(el) { return (el.getAttribute('data-route') || '').split(' '); }

  function paint(route) {
    current = route;
    document.body.setAttribute('data-page', route);
    document.querySelectorAll('section[data-route]').forEach(function (s) { s.hidden = routesOf(s).indexOf(route) === -1; });
    document.querySelectorAll('a[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === route) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    setTitle();
    document.dispatchEvent(new CustomEvent('loi:page', { detail: route }));
  }
  function setTitle() {
    var t = R[current].title[L3[lang()]];
    document.title = current === 'home' ? t : t + ' | Land of Islam';
  }

  function go(route, opts) {
    opts = opts || {};
    if (!R[route]) return;
    if (route !== current) {
      scrolls[current] = window.scrollY;
      if (web) { try { history.pushState({ route: route }, '', R[route].path + (opts.query || '')); } catch (e) {} }
      paint(route);
      if (!opts.keepScroll) window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (!opts.keepScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Opens the page that holds an element, then scrolls to the element.
  function show(target) {
    var el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return;
    var sec = el.closest('section[data-route]');
    if (!sec) return el.scrollIntoView({ behavior: 'smooth' });
    var own = R[sec.id] ? sec.id : routesOf(sec)[0];
    if (sec === el) return go(own);
    if (sec.hidden) go(own, { keepScroll: true });
    requestAnimationFrame(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
    var href = a.getAttribute('href'), r = null, q = '';
    if (/^#./.test(href) && R[href.slice(1)]) r = href.slice(1);
    else if (href.charAt(0) === '/') { q = href.indexOf('?') > -1 ? href.slice(href.indexOf('?')) : ''; r = routeOf(href.split(/[?#]/)[0]); }
    if (!r) return;
    e.preventDefault();
    go(r, { query: q });
  });
  window.addEventListener('popstate', function () {
    var r = routeOf(location.pathname) || 'home';
    if (r === current) return;
    paint(r);
    window.scrollTo({ top: scrolls[r] || 0, behavior: 'instant' });
  });

  window.LOIPages = { go: go, show: show, current: function () { return current; }, name: function (r) { return R[r].name[L3[lang()]]; } };

  // Old links such as /#quran keep working.
  var hash = location.hash.slice(1), first = routeOf(location.pathname) || 'home';
  if (R[hash] && hash !== first) {
    first = hash;
    if (web) { try { history.replaceState({}, '', R[hash].path + location.search); } catch (e) {} }
  }
  paint(first);
  LOI.onLang(setTitle);
  try { SEARCH_INDEX = buildSearchIndex(); } catch (e) {} // now that the page list is known
})();
