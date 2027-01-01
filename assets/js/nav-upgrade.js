/* ============================================================
   LAND OF ISLAM — PHASE-1 UPGRADE
   nav-upgrade.js  (Upgrade 1 — nav interactions)

   Wires up the Explore mega-menu and the new mobile bottom nav.
   The nav markup itself lives directly in index.html (edited by
   hand, not injected) so there is no first-paint flash; this file
   only adds behaviour. Every existing nav destination keeps its
   original id/anchor — nothing here removes or renames a route.
   ============================================================ */
(function () {
  'use strict';

  function tr(key) { return window.t ? window.t(key) : key; }

  /* ---------- Explore mega-menu ---------- */
  function initExploreMenu() {
    var btn = document.getElementById('exploreBtn');
    var menu = document.getElementById('exploreMenu');
    if (!btn || !menu || btn.getAttribute('data-loi-wired')) return;
    btn.setAttribute('data-loi-wired', '1');
    function openMenu() { menu.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    function closeMenu() { menu.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      menu.classList.contains('open') ? closeMenu() : openMenu();
    });
    document.addEventListener('click', function (e) {
      if (!menu.contains(e.target) && e.target !== btn) closeMenu();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  }

  /* ---------- Mobile bottom nav ---------- */
  function initBottomNav() {
    var bar = document.getElementById('bottomNav');
    if (!bar || bar.getAttribute('data-loi-wired')) return;
    bar.setAttribute('data-loi-wired', '1');
    var searchBtn = bar.querySelector('[data-bn="search"]');
    if (searchBtn) searchBtn.addEventListener('click', function () {
      var modal = document.getElementById('searchModal');
      var input = document.getElementById('globalSearchInput');
      if (modal) { modal.classList.add('open'); setTimeout(function () { input && input.focus(); }, 100); }
    });
    var dashBtn = bar.querySelector('[data-bn="dashboard"]');
    if (dashBtn) dashBtn.addEventListener('click', function () {
      if (window.LOIAuth) { window.LOIAuth.openDashboard(); }
    });
    var learnBtn = bar.querySelector('[data-bn="learn"]');
    if (learnBtn) learnBtn.addEventListener('click', function (e) {
      e.preventDefault();
      document.getElementById('learn') && document.getElementById('learn').scrollIntoView({ behavior: 'smooth' });
    });

    var anchorBtns = bar.querySelectorAll('a[href^="#"]');
    window.addEventListener('scroll', function () {
      var current = '';
      var secs = document.querySelectorAll('section[id]');
      secs.forEach(function (sec) { if (window.scrollY >= sec.offsetTop - 140) current = sec.id; });
      anchorBtns.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + current); });
    }, { passive: true });
  }

  /* ---------- Drawer additions: Learn link, a group heading, Dashboard/Sign-in ----------
     Inserted via JS rather than hand-edited into index.html: the drawer is
     off-canvas (transform:translateX(100%)) until opened, so there is no
     first-paint flash from adding these after DOMContentLoaded. */
  function enhanceDrawer() {
    var drawer = document.getElementById('drawer');
    if (!drawer || drawer.getAttribute('data-loi-enhanced')) return;
    drawer.setAttribute('data-loi-enhanced', '1');
    var homeLink = drawer.querySelector('a[href="#home"]');
    if (homeLink) {
      var learnLink = document.createElement('a');
      learnLink.href = '#learn';
      learnLink.innerHTML = '<svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6c2.5-1 5-1 8 .5V19c-3-1.5-5.5-1.5-8-.5Z"/><path d="M19 6c-2.5-1-5-1-8 .5V19c3-1.5 5.5-1.5 8-.5Z"/></svg> <span data-i18n="nav_learn">' + tr('nav_learn') + '</span>';
      homeLink.insertAdjacentElement('afterend', learnLink);
      learnLink.addEventListener('click', function () { drawer.classList.remove('open'); });
    }
    var historyLink = drawer.querySelector('a[href="#history"]');
    if (historyLink) {
      var heading = document.createElement('div');
      heading.className = 'drawer-group-heading';
      heading.setAttribute('data-i18n', 'explore_menu_title');
      heading.textContent = tr('explore_menu_title');
      historyLink.insertAdjacentElement('beforebegin', heading);
    }
    var offlineBtn = document.getElementById('offlineLibDrawerBtn');
    if (offlineBtn) {
      var authHeading = document.createElement('div');
      authHeading.className = 'drawer-group-heading';
      authHeading.textContent = tr('dash_title');
      var authLink = document.createElement('button');
      authLink.type = 'button';
      authLink.className = 'loi-offline-drawer-btn';
      authLink.id = 'drawerAuthBtn';
      authLink.innerHTML = '<svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6"/></svg> <span id="drawerAuthLabel">' + tr('nav_dashboard') + '</span>';
      offlineBtn.insertAdjacentElement('beforebegin', authHeading);
      offlineBtn.insertAdjacentElement('beforebegin', authLink);
      authLink.addEventListener('click', function () {
        drawer.classList.remove('open');
        if (window.LOIAuth) { window.LOIAuth.openDashboard(); }
      });
    }
  }
  function syncDrawerAuthLabel() {
    var label = document.getElementById('drawerAuthLabel');
    if (label && window.LOIAuth) label.textContent = tr('nav_dashboard');
  }
  var origRefreshNav = window.refreshDynamicSections;
  window.refreshDynamicSections = function () {
    if (origRefreshNav) origRefreshNav();
    syncDrawerAuthLabel();
  };
  setInterval(syncDrawerAuthLabel, 2000);

  function wireExploreOfflineShortcut() {
    var btn = document.getElementById('exploreOfflineLibBtn2');
    var real = document.getElementById('offlineLibBtn');
    if (btn && real && !btn._wired) { btn._wired = true; btn.addEventListener('click', function () { real.click(); }); }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initExploreMenu();
    initBottomNav();
    enhanceDrawer();
    wireExploreOfflineShortcut();
  });
  setTimeout(function () { initExploreMenu(); initBottomNav(); enhanceDrawer(); wireExploreOfflineShortcut(); }, 300);
})();
