// The line of prophets on /prophets (names only, no pictures) and the map of Islamic history on /history.
(function () {
  'use strict';
  var P = LOI.pick, N = LOI.digits;
  function line() {
    var root = document.getElementById('prophetLine'); if (!root) return;
    root.innerHTML = '<h3>' + P('টাইমলাইন', 'Timeline', 'الخط الزمني') + '</h3><p class="note">' + P('নবীগণের প্রচলিত ক্রম। কয়েকজনের ক্রম ও সময় নিয়ে মতভেদ আছে, তাই সাল দেওয়া হয়নি।', 'The commonly given order. Scholars differ about the order and dates of some, so no years are shown.', 'الترتيب المشهور. في ترتيب بعضهم وأزمنتهم خلاف، لذلك لم تُذكر سنوات.') + '</p><div class="pl-scroll" tabindex="0"><ol>' + PROPHETS.map(function (p, i) {
      return '<li class="' + (p.ululAzm ? 'is-azm' : '') + '"><button type="button" data-p="' + p.id + '"><span class="pl-ar" lang="ar">' + p.arabic + '</span><i></i><b>' + LOI.esc(LOI.lang() === 'bn' ? p.name : LOI.lang() === 'ar' ? N(i + 1) : p.translit) + '</b></button></li>'; }).join('') + '</ol></div><p class="pl-key"><i></i>' + P('উলুল আযম নবীগণ', 'Ulul Azm prophets', 'أولو العزم') + '</p>';
    root.onclick = function (e) { var b = e.target.closest('[data-p]'); if (b) openProphetModal(Number(b.getAttribute('data-p'))); };
  }

  // [year, lat, lng, zoom, place, title, text]; each text is [Bangla, English, Arabic].
  var E = [
    [610, 21.457, 39.859, 5, ['হেরা গুহা, মক্কা', 'Cave of Hira, Makkah', 'غار حراء، مكة'], ['প্রথম ওহী', 'The first revelation', 'أول الوحي'], ['জিবরীল (আঃ)-এর মাধ্যমে সূরা আলাকের প্রথম আয়াতগুলো নাযিল হয়।', 'The first verses of Surah al-Alaq were revealed through Jibril.', 'نزلت أوائل سورة العلق بواسطة جبريل عليه السلام.']],
    [615, 14.13, 38.72, 3, ['আকসুম, হাবশা', 'Aksum, Abyssinia', 'أكسوم، الحبشة'], ['হাবশায় হিজরত', 'Migration to Abyssinia', 'الهجرة إلى الحبشة'], ['মক্কার নির্যাতন থেকে বাঁচতে একদল সাহাবী ন্যায়পরায়ণ বাদশাহ নাজাশীর দেশে আশ্রয় নেন।', 'A group of companions took refuge with the just king, the Najashi.', 'لجأ جمع من الصحابة إلى النجاشي الملك العادل.']],
    [622, 24.467, 39.611, 5, ['মদীনা', 'Madinah', 'المدينة المنورة'], ['হিজরত', 'The Hijrah', 'الهجرة النبوية'], ['রাসূলুল্লাহ ﷺ মক্কা থেকে মদীনায় হিজরত করেন। এই বছর থেকেই হিজরি সন গণনা করা হয়।', 'The Messenger of Allah ﷺ migrated from Makkah to Madinah. The Hijri calendar counts from this year.', 'هاجر رسول الله ﷺ من مكة إلى المدينة، ومنها يبدأ التقويم الهجري.']],
    [624, 23.78, 38.79, 6, ['বদর', 'Badr', 'بدر'], ['বদর যুদ্ধ', 'Battle of Badr', 'غزوة بدر'], ['মুসলিম ও কুরাইশদের প্রথম বড় যুদ্ধ। অল্পসংখ্যক মুসলিম বিজয়ী হন।', 'The first major battle with the Quraysh, won by a much smaller Muslim force.', 'أول معركة كبرى مع قريش، وانتصر فيها المسلمون مع قلتهم.']],
    [625, 24.503, 39.612, 7, ['উহুদ পাহাড়', 'Mount Uhud', 'جبل أحد'], ['উহুদ যুদ্ধ', 'Battle of Uhud', 'غزوة أحد'], ['মদীনার পাশে উহুদ পাহাড়ের কাছে এই যুদ্ধ হয়। হামযা (রাঃ) এখানে শহীদ হন।', 'Fought beside Mount Uhud near Madinah. Hamzah was martyred here.', 'وقعت عند جبل أحد قرب المدينة، واستشهد فيها حمزة رضي الله عنه.']],
    [627, 24.48, 39.595, 7, ['মদীনা', 'Madinah', 'المدينة المنورة'], ['খন্দকের যুদ্ধ', 'Battle of the Trench', 'غزوة الخندق'], ['সালমান ফারসী (রাঃ)-এর পরামর্শে পরিখা খুঁড়ে মদীনা রক্ষা করা হয়।', 'Madinah was defended with a trench, on the advice of Salman al-Farisi.', 'حُفر الخندق لحماية المدينة بمشورة سلمان الفارسي رضي الله عنه.']],
    [628, 21.44, 39.62, 6, ['হুদাইবিয়া', 'Hudaybiyah', 'الحديبية'], ['হুদাইবিয়ার সন্ধি', 'Treaty of Hudaybiyah', 'صلح الحديبية'], ['কুরাইশদের সাথে দশ বছরের শান্তিচুক্তি হয়।', 'A ten-year peace treaty was made with the Quraysh.', 'عُقد صلح مع قريش لمدة عشر سنين.']],
    [630, 21.4225, 39.826, 6, ['মক্কা', 'Makkah', 'مكة المكرمة'], ['মক্কা বিজয়', 'Conquest of Makkah', 'فتح مكة'], ['প্রায় বিনা রক্তপাতে মক্কা বিজয় হয় এবং রাসূলুল্লাহ ﷺ সাধারণ ক্ষমা ঘোষণা করেন।', 'Makkah was taken almost without bloodshed and the Prophet ﷺ declared a general pardon.', 'فُتحت مكة بلا قتال يُذكر وأعلن النبي ﷺ العفو العام.']],
    [632, 24.467, 39.611, 5, ['মদীনা', 'Madinah', 'المدينة المنورة'], ['বিদায় হজ ও ইন্তেকাল', 'The farewell pilgrimage and his passing', 'حجة الوداع ووفاته ﷺ'], ['বিদায় হজের কয়েক মাস পর রাসূলুল্লাহ ﷺ মদীনায় ইন্তেকাল করেন। আবু বকর (রাঃ) প্রথম খলিফা হন।', 'A few months after the farewell pilgrimage the Prophet ﷺ passed away in Madinah. Abu Bakr became the first caliph.', 'توفي النبي ﷺ في المدينة بعد حجة الوداع بأشهر، وبويع أبو بكر رضي الله عنه.']],
    [636, 32.73, 35.95, 4, ['ইয়ারমুক', 'Yarmouk', 'اليرموك'], ['ইয়ারমুকের যুদ্ধ', 'Battle of Yarmouk', 'معركة اليرموك'], ['বাইজেন্টাইন বাহিনীর বিরুদ্ধে এই বিজয়ে শাম অঞ্চলের পথ খুলে যায়।', 'This victory over the Byzantine army opened the way to greater Syria.', 'انتصار على البيزنطيين فتح الطريق إلى بلاد الشام.']],
    [637, 31.778, 35.235, 5, ['জেরুজালেম', 'Jerusalem', 'القدس'], ['জেরুজালেমে উমার (রাঃ)', 'Umar in Jerusalem', 'عمر رضي الله عنه في القدس'], ['৬৩৭ বা ৬৩৮ সালে শহরটি শান্তিপূর্ণভাবে হস্তান্তর হয় এবং বাসিন্দাদের নিরাপত্তা দেওয়া হয়।', 'In 637 or 638 the city was handed over peacefully and its people were given safety.', 'سُلّمت المدينة صلحًا سنة ٦٣٧ أو ٦٣٨ وأُعطي أهلها الأمان.']],
    [641, 30.005, 31.23, 4, ['ফুসতাত, মিশর', 'Fustat, Egypt', 'الفسطاط، مصر'], ['মিশরে ইসলাম', 'Islam reaches Egypt', 'الإسلام في مصر'], ['আমর ইবনুল আস (রাঃ)-এর নেতৃত্বে মিশর বিজয় হয় এবং ফুসতাত শহর গড়ে ওঠে।', 'Egypt came under Muslim rule under Amr ibn al-As, and Fustat was founded.', 'فُتحت مصر بقيادة عمرو بن العاص رضي الله عنه وأُسست الفسطاط.']],
    [711, 36.14, -5.35, 3, ['জিব্রাল্টার', 'Gibraltar', 'جبل طارق'], ['আন্দালুসে প্রবেশ', 'Entry into al-Andalus', 'دخول الأندلس'], ['তারিক ইবনে যিয়াদের বাহিনী স্পেনে প্রবেশ করে। জাবাল তারিক থেকেই জিব্রাল্টার নাম।', 'The army of Tariq ibn Ziyad crossed to Spain. Gibraltar is named after Jabal Tariq.', 'عبر جيش طارق بن زياد إلى الأندلس، وباسمه سُمي جبل طارق.']],
    [712, 24.75, 67.52, 3, ['সিন্ধু', 'Sindh', 'السند'], ['সিন্ধুতে ইসলাম', 'Islam in Sindh', 'الإسلام في السند'], ['মুহাম্মাদ ইবনে কাসিমের অভিযানে সিন্ধু মুসলিম শাসনে আসে।', 'Sindh came under Muslim rule through the campaign of Muhammad ibn Qasim.', 'دخلت السند في الحكم الإسلامي بحملة محمد بن القاسم.']],
    [762, 33.315, 44.366, 4, ['বাগদাদ', 'Baghdad', 'بغداد'], ['বাগদাদ প্রতিষ্ঠা', 'Baghdad founded', 'تأسيس بغداد'], ['আব্বাসী খলিফা আল-মানসুর বাগদাদ গড়েন। পরে এটি জ্ঞানচর্চার বড় কেন্দ্র হয়।', 'The Abbasid caliph al-Mansur founded Baghdad, later a great centre of learning.', 'أسس الخليفة العباسي المنصور بغداد، ثم صارت مركزًا كبيرًا للعلم.']],
    [859, 34.064, -4.973, 4, ['ফেজ, মরক্কো', 'Fez, Morocco', 'فاس، المغرب'], ['আল-কারাউইয়্যিন', 'Al-Qarawiyyin', 'جامع القرويين'], ['প্রচলিত বর্ণনায় ফাতিমা আল-ফিহরি এই মসজিদ প্রতিষ্ঠা করেন, যা পরে বিখ্যাত বিদ্যাপীঠ হয়।', 'By tradition Fatima al-Fihri founded this mosque, which became a famous place of study.', 'أسسته فاطمة الفهرية بحسب الرواية المشهورة، ثم صار جامعة مشهورة.']],
    [972, 30.0457, 31.2627, 5, ['কায়রো', 'Cairo', 'القاهرة'], ['আল-আযহার', 'Al-Azhar', 'الجامع الأزهر'], ['আল-আযহার মসজিদ চালু হয়। আজও এটি ইসলামী শিক্ষার অন্যতম প্রধান কেন্দ্র।', 'Al-Azhar mosque opened. It is still one of the main centres of Islamic learning.', 'افتُتح الجامع الأزهر، ولا يزال من أهم مراكز العلم الإسلامي.']],
    [1187, 31.778, 35.235, 5, ['জেরুজালেম', 'Jerusalem', 'القدس'], ['সালাহউদ্দীনের জেরুজালেম বিজয়', 'Salahuddin retakes Jerusalem', 'تحرير القدس'], ['হিত্তিনের যুদ্ধের পর সালাহউদ্দীন আইয়ুবী জেরুজালেম পুনরুদ্ধার করেন।', 'After the battle of Hattin, Salahuddin al-Ayyubi retook Jerusalem.', 'استعاد صلاح الدين الأيوبي القدس بعد معركة حطين.']],
    [1204, 23.41, 88.37, 4, ['নদিয়া, বাংলা', 'Nadia, Bengal', 'ناديا، البنغال'], ['বাংলায় মুসলিম শাসনের শুরু', 'Muslim rule begins in Bengal', 'بداية الحكم الإسلامي في البنغال'], ['বখতিয়ার খলজির অভিযানের মাধ্যমে বাংলায় মুসলিম শাসন শুরু হয় (আনুমানিক ১২০৪ সাল)।', 'Muslim rule in Bengal began with the campaign of Bakhtiyar Khalji (about 1204).', 'بدأ الحكم الإسلامي في البنغال بحملة بختيار خلجي (نحو ١٢٠٤).']],
    [1258, 33.315, 44.366, 4, ['বাগদাদ', 'Baghdad', 'بغداد'], ['মঙ্গোলদের হাতে বাগদাদের পতন', 'Baghdad falls to the Mongols', 'سقوط بغداد بيد المغول'], ['হালাকু খানের বাহিনী বাগদাদ ধ্বংস করে। সেখানকার আব্বাসী খিলাফতের অবসান হয়।', 'The army of Hulagu destroyed Baghdad and ended the Abbasid caliphate there.', 'دمّر جيش هولاكو بغداد وانتهت الخلافة العباسية فيها.']],
    [1453, 41.01, 28.96, 4, ['কনস্টান্টিনোপল', 'Constantinople', 'القسطنطينية'], ['কনস্টান্টিনোপল বিজয়', 'Conquest of Constantinople', 'فتح القسطنطينية'], ['উসমানী সুলতান দ্বিতীয় মুহাম্মাদ শহরটি জয় করেন। এখন এর নাম ইস্তাম্বুল।', 'The Ottoman sultan Mehmed II took the city, now called Istanbul.', 'فتحها السلطان العثماني محمد الثاني، وتُعرف اليوم بإسطنبول.']],
    [1459, 22.6745, 89.7419, 5, ['বাগেরহাট, বাংলাদেশ', 'Bagerhat, Bangladesh', 'باغيرهات، بنغلاديش'], ['ষাট গম্বুজ মসজিদ', 'The Sixty Dome Mosque', 'مسجد الستين قبة'], ['পনেরো শতকে খান জাহান আলী এই মসজিদ গড়েন। তিনি ১৪৫৯ সালে ইন্তেকাল করেন। এই সাইটের হোমপেজের মসজিদটি এর আদলে আঁকা।', 'Built in the 15th century by Khan Jahan Ali, who died in 1459. The mosque on this site’s homepage is drawn after it.', 'بناه خان جهان علي في القرن الخامس عشر، وتوفي سنة ١٤٥٩. رُسم مسجد الصفحة الرئيسية على مثاله.']]
  ];
  var CITY = [['মক্কা', 'Makkah', 'مكة', 21.4225, 39.826], ['মদীনা', 'Madinah', 'المدينة', 24.467, 39.611], ['জেরুজালেম', 'Jerusalem', 'القدس', 31.778, 35.235], ['বাগদাদ', 'Baghdad', 'بغداد', 33.315, 44.366], ['কায়রো', 'Cairo', 'القاهرة', 30.03, 31.23], ['ঢাকা', 'Dhaka', 'دكا', 23.81, 90.41], ['ইস্তাম্বুল', 'Istanbul', 'إسطنبول', 41.01, 28.96], ['কর্ডোবা', 'Cordoba', 'قرطبة', 37.88, -4.78]];
  var cur = -1, vb = null, anim = 0;
  function box(i) {
    var M = LOI_MAP; if (i < 0) return [0, 0, M.w, M.h];
    var xy = M.xy(E[i][1], E[i][2]), z = E[i][3], w = M.w / z, h = M.h / z;
    return [Math.max(0, Math.min(M.w - w, xy[0] - w / 2)), Math.max(0, Math.min(M.h - h, xy[1] - h / 2)), w, h];
  }
  function apply(v) {
    vb = v; var svg = document.getElementById('hmSvg'); if (!svg) return;
    var k = svg.clientWidth ? 1 / Math.max(svg.clientWidth / v[2], svg.clientHeight / v[3]) : v[2] / LOI_MAP.w; svg.setAttribute('viewBox', v.map(function (n) { return n.toFixed(2); }).join(' '));
    svg.querySelectorAll('[data-at]').forEach(function (g) { g.setAttribute('transform', 'translate(' + g.getAttribute('data-at') + ') scale(' + k.toFixed(4) + ')'); });
  }
  function fly(to) {
    cancelAnimationFrame(anim); if (matchMedia('(prefers-reduced-motion: reduce)').matches || !vb) return apply(to);
    var from = vb, t0 = performance.now();
    (function step(t) { var p = Math.min(1, Math.max(0, (t - t0) / 900)), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; apply(from.map(function (a, i) { return a + (to[i] - a) * e; })); if (p < 1) anim = requestAnimationFrame(step); })(t0);
  }
  function map() {
    var root = document.getElementById('historyMap'); if (!root) return; var M = LOI_MAP;
    root.innerHTML = '<div class="hm-frame"><svg id="hmSvg" role="group" aria-label="' + P('ইতিহাসের মানচিত্র', 'Map of history', 'خريطة التاريخ') + '" preserveAspectRatio="xMidYMid slice"><path class="hm-land" d="' + M.land + '"/>' +
      CITY.map(function (c) { return '<g class="hm-city" data-at="' + M.xy(c[3], c[4]).map(function (n) { return n.toFixed(1); }) + '"><circle r="3"/><text x="9" y="5">' + P(c[0], c[1], c[2]) + '</text></g>'; }).join('') +
      E.map(function (e, i) { return '<g class="hm-pin" data-i="' + i + '" data-at="' + M.xy(e[1], e[2]).map(function (n) { return n.toFixed(1); }) + '" tabindex="0" role="button" aria-label="' + LOI.esc(P.apply(null, e[5])) + '"><circle class="hm-hit" r="20"/><path d="M0 0C-11 -13 -14 -18 -14 -25a14 14 0 1 1 28 0c0 7 -3 12 -14 25z"/><circle class="hm-dot" cy="-25" r="5"/></g>'; }).join('') + '</svg><button type="button" class="btn btn-light hm-all" data-step="all">' + P('পুরো মানচিত্র', 'Whole map', 'الخريطة كاملة') + '</button><div class="hm-card" id="hmCard" aria-live="polite"></div></div><div class="hm-years" id="hmYears">' + E.map(function (e, i) { return '<button type="button" data-i="' + i + '"><b>' + N(e[0]) + '</b><span>' + P.apply(null, e[5]) + '</span></button>'; }).join('') + '</div>';
    apply(box(cur)); card();
  }
  function card() {
    var c = document.getElementById('hmCard'), e = E[cur], root = document.getElementById('historyMap');
    c.innerHTML = e ? '<p>' + N(e[0]) + P(' খ্রিষ্টাব্দ', ' CE', ' م') + ', ' + P.apply(null, e[4]) + '</p><h3>' + P.apply(null, e[5]) + '</h3><div>' + P.apply(null, e[6]) + '</div><div class="hm-step"><button type="button" class="btn btn-ghost" data-step="-1"' + (cur ? '' : ' disabled') + '>' + P('আগেরটি', 'Previous', 'السابق') + '</button><button type="button" class="btn btn-primary" data-step="1"' + (cur < E.length - 1 ? '' : ' disabled') + '>' + P('পরেরটি', 'Next', 'التالي') + '</button></div>' :
      '<h3>' + P('মানচিত্রে ইতিহাস', 'History on the map', 'التاريخ على الخريطة') + '</h3><div>' + P('একটি চিহ্ন বা সাল বেছে নিন, অথবা শুরু থেকে একে একে দেখুন।', 'Pick a pin or a year, or go through them from the start.', 'اختر علامة أو سنة، أو ابدأ من الأول.') + '</div><div class="hm-step"><button type="button" class="btn btn-primary" data-step="1">' + P('৬১০ সাল থেকে শুরু করুন', 'Start from 610', 'ابدأ من سنة ٦١٠') + '</button></div>';
    root.querySelectorAll('[data-i]').forEach(function (x) { x.classList.toggle('is-on', Number(x.getAttribute('data-i')) === cur); });
    var on = root.querySelector('.hm-pin.is-on'); if (on && on.nextSibling) on.parentNode.appendChild(on);
    var y = root.querySelector('.hm-years .is-on'), s = document.getElementById('hmYears'); if (y) s.scrollTo({ left: y.offsetLeft - s.clientWidth / 2 + y.clientWidth / 2, behavior: 'smooth' });
  }
  function pick(i) { cur = i; fly(box(i)); card(); }
  var hm = document.getElementById('historyMap');
  if (hm) {
    hm.addEventListener('click', function (e) { var s = e.target.closest('[data-step]'), p = e.target.closest('[data-i]'); if (s) { var v = s.getAttribute('data-step'); pick(v === 'all' ? -1 : Math.max(0, Math.min(E.length - 1, cur + Number(v)))); } else if (p) pick(Number(p.getAttribute('data-i'))); });
    hm.addEventListener('keydown', function (e) { var p = e.target.closest('.hm-pin'); if (p && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(Number(p.getAttribute('data-i'))); } });
  }
  document.addEventListener('loi:page', function (e) { if (e.detail === 'history' && vb) apply(vb); });
  window.addEventListener('resize', function () { if (vb) apply(vb); });
  line(); map(); LOI.onLang(function () { line(); map(); });
})();
