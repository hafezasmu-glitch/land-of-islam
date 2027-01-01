// Video page. Nothing is loaded from YouTube until the visitor presses play.
(function () {
  'use strict';
  var P = LOI.pick, root = document.getElementById('videosRoot'), topic = null;
  var PLAY = '<span class="vid-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.500v13l11-6.500z"/></svg></span>'.replace(/500/g, '5');
  function frame(src, title) { return '<iframe src="' + src + '" title="' + LOI.esc(title) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>'; }
  function draw() {
    if (!root) return;
    var all = LOI_VIDEOS, topics = all.map(function (v) { return v.topic; }).filter(function (t, i, a) { return t && a.indexOf(t) === i; }), list = topic ? all.filter(function (v) { return v.topic === topic; }) : all;
    root.innerHTML = '<div class="vid-main"><button type="button" class="vid-poster" data-src="https://www.youtube-nocookie.com/embed/videoseries?list=' + LOI_CHANNEL.uploads + '&autoplay=1">' + PLAY + '<b>' + P('চ্যানেলের নতুন ভিডিও চালান', 'Play the newest videos', 'شغّل أحدث الفيديوهات') + '</b></button><div><h3>' + P('আমাদের ইউটিউব চ্যানেল', 'Our YouTube channel', 'قناتنا على يوتيوب') + '</h3><p>' + P('চ্যানেলে নতুন ভিডিও এলে এখানে নিজে থেকেই যুক্ত হয়।', 'New uploads on the channel appear here by themselves.', 'تظهر الفيديوهات الجديدة هنا تلقائيًا.') + '</p><a class="btn btn-primary" href="' + LOI_CHANNEL.url + '" target="_blank" rel="noopener">' + P('চ্যানেল খুলুন', 'Open the channel', 'افتح القناة') + '</a></div></div>' +
      (all.length ? '<div class="pill-row">' + (topics.length > 1 ? [null].concat(topics).map(function (t) { return '<button type="button" class="pill' + (t === topic ? ' active' : '') + '" data-topic="' + LOI.esc(t || '') + '">' + LOI.esc(t || P('সব', 'All', 'الكل')) + '</button>'; }).join('') : '') + '</div><div class="vid-grid">' + list.map(function (v) { return '<article><button type="button" class="vid-poster" style="background-image:url(https://i.ytimg.com/vi/' + encodeURIComponent(v.id) + '/hqdefault.jpg)" data-src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) + '?autoplay=1" aria-label="' + LOI.esc(v.title) + '">' + PLAY + '</button><h3>' + LOI.esc(v.title) + '</h3></article>'; }).join('') + '</div>' : '');
  }
  if (root) root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-src]'), t = e.target.closest('[data-topic]');
    if (t) { topic = t.getAttribute('data-topic') || null; return draw(); }
    if (b) { var d = document.createElement('div'); d.className = 'vid-frame'; d.innerHTML = frame(b.getAttribute('data-src'), b.getAttribute('aria-label') || 'YouTube'); b.replaceWith(d); }
  });
  draw(); LOI.onLang(draw);
})();
