// Zakat calculator. Prices are typed in by the visitor, because gold and silver prices change every day.
(function () {
  'use strict';
  var P = LOI.pick, N = LOI.digits, root = document.getElementById('zakatRoot'), KEY = 'loi_zakat', TOLA = 11.664;
  var v = Object.assign({ unit: 'tola', basis: 'silver' }, LOI.load(KEY, {}));
  var ASSETS = [['cash', 'হাতে ও ব্যাংকে নগদ টাকা', 'Cash in hand and bank', 'النقد'], ['owed', 'পাওনা টাকা (ফেরত পাওয়ার আশা আছে)', 'Money owed to you that you expect back', 'ديون مرجوة لك'], ['goods', 'ব্যবসার পণ্যের বর্তমান মূল্য', 'Current value of goods for sale', 'عروض التجارة'], ['invest', 'শেয়ার, সঞ্চয়পত্র ও অন্যান্য বিনিয়োগ', 'Shares, savings and other investments', 'الأسهم والاستثمارات']];
  function num(k) { var n = parseFloat(LOI.latin(v[k] || '').replace(/,/g, '')); return n > 0 ? n : 0; }
  function money(n) { return '৳ ' + new Intl.NumberFormat(LOI.locale(), { maximumFractionDigits: 0 }).format(Math.round(n)); }
  function field(k, label, hint) { return '<label class="field"><span>' + label + '</span><input inputmode="decimal" autocomplete="off" data-z="' + k + '" value="' + LOI.esc(v[k] || '') + '" placeholder="' + N(0) + '">' + (hint ? '<small>' + hint + '</small>' : '') + '</label>'; }
  function draw() {
    if (!root) return;
    var u = v.unit === 'tola' ? P('ভরি', 'tola', 'تولة') : P('গ্রাম', 'grams', 'غرام');
    root.innerHTML = '<div class="tool-grid"><form class="tool" onsubmit="return false"><h3>' + P('সোনা ও রুপা', 'Gold and silver', 'الذهب والفضة') + '</h3><div class="seg" role="group"><button type="button" data-unit="tola" aria-pressed="' + (v.unit === 'tola') + '">' + P('ভরি', 'Tola', 'تولة') + '</button><button type="button" data-unit="gram" aria-pressed="' + (v.unit === 'gram') + '">' + P('গ্রাম', 'Gram', 'غرام') + '</button></div>' +
      '<div class="fields">' + field('gold', P('সোনা', 'Gold', 'الذهب') + ' (' + u + ')') + field('goldP', P('সোনার আজকের দাম, প্রতি ', "Today's gold price per ", 'سعر الذهب لكل ') + u, P('আপনার সোনার ক্যারেট অনুযায়ী', 'For the carat you own', 'حسب العيار')) + field('silver', P('রুপা', 'Silver', 'الفضة') + ' (' + u + ')') + field('silverP', P('রুপার আজকের দাম, প্রতি ', "Today's silver price per ", 'سعر الفضة لكل ') + u) + '</div>' +
      '<h3>' + P('টাকা ও সম্পদ', 'Money and assets', 'المال والأصول') + '</h3><div class="fields">' + ASSETS.map(function (a) { return field(a[0], P(a[1], a[2], a[3])); }).join('') + '</div>' +
      '<h3>' + P('দেনা', 'Debts', 'الديون') + '</h3><div class="fields">' + field('debt', P('এখনই শোধ করতে হবে এমন ঋণ', 'Debts due now', 'ديون حالّة')) + '</div>' +
      '<h3>' + P('নিসাব কোনটি ধরবেন?', 'Which nisab?', 'أي نصاب؟') + '</h3><div class="seg" role="group"><button type="button" data-basis="silver" aria-pressed="' + (v.basis === 'silver') + '">' + P('রুপা (সাড়ে ৫২ ভরি)', 'Silver (52.5 tola)', 'الفضة') + '</button><button type="button" data-basis="gold" aria-pressed="' + (v.basis === 'gold') + '">' + P('সোনা (সাড়ে ৭ ভরি)', 'Gold (7.5 tola)', 'الذهب') + '</button></div></form>' +
      '<div class="tool-side"><div class="tool zk-out" id="zkOut" aria-live="polite"></div><div class="tool"><h3>' + P('মনে রাখুন', 'Keep in mind', 'تذكّر') + '</h3><ul class="plain"><li>' + P('নিসাব পরিমাণ সম্পদ এক হিজরি বছর থাকলে শতকরা আড়াই ভাগ যাকাত দিতে হয়।', 'Zakat is 2.5% of wealth that stays at or above the nisab for one Hijri year.', 'الزكاة ٢٫٥٪ من المال إذا بلغ النصاب وحال عليه الحول.') + '</li><li>' + P('বসবাসের বাড়ি, ব্যবহারের গাড়ি, কাপড় ও ঘরের জিনিস এখানে যোগ করবেন না।', 'Leave out the home you live in, your car, clothes and household items.', 'لا تُحسب دار السكن والسيارة والثياب وأثاث البيت.') + '</li><li>' + P('মিশ্র সম্পদ, গহনা ও ঋণের বিষয়ে মাযহাবভেদে মত আলাদা। শেষ সিদ্ধান্তের আগে একজন আলেমকে জিজ্ঞাসা করুন।', 'Schools differ on mixed wealth, jewellery and debts. Ask a scholar before you decide.', 'تختلف المذاهب في الحلي والديون وضم الأموال. اسأل عالمًا.') + '</li><li>' + P('আপনার লেখা সংখ্যা শুধু এই ডিভাইসে থাকে।', 'The numbers you type stay on this device.', 'الأرقام تبقى على جهازك فقط.') + '</li></ul></div></div></div>';
    calc();
  }
  function calc() {
    var g = num('gold') * num('goldP'), s = num('silver') * num('silverP'), sum = g + s; ASSETS.forEach(function (a) { sum += num(a[0]); });
    var net = Math.max(0, sum - num('debt')), per = v.unit === 'tola' ? 1 : TOLA, price = v.basis === 'gold' ? num('goldP') : num('silverP'), nisab = (v.basis === 'gold' ? 7.5 : 52.5) * per * price, o = document.getElementById('zkOut'), html;
    var missing = (num('gold') && !num('goldP')) || (num('silver') && !num('silverP'));
    if (missing || !price) html = '<h3>' + P('আপনার যাকাত', 'Your zakat', 'زكاتك') + '</h3><p>' + (missing ? P('সোনা বা রুপার দাম লিখুন, তাহলে হিসাব দেখা যাবে।', 'Type the price of your gold or silver to see the result.', 'اكتب سعر الذهب أو الفضة لرؤية النتيجة.') : v.basis === 'gold' ? P('নিসাব বের করতে সোনার আজকের দাম লিখুন।', "Type today's gold price to work out the nisab.", 'اكتب سعر الذهب اليوم لحساب النصاب.') : P('নিসাব বের করতে রুপার আজকের দাম লিখুন।', "Type today's silver price to work out the nisab.", 'اكتب سعر الفضة اليوم لحساب النصاب.')) + '</p>';
    else html = '<h3>' + P('আপনার যাকাত', 'Your zakat', 'زكاتك') + '</h3><p class="big">' + money(net >= nisab ? net * .025 : 0) + '</p><p>' + (net >= nisab ? P('আপনার সম্পদ নিসাবের সমান বা বেশি।', 'Your wealth is at or above the nisab.', 'مالك بلغ النصاب.') : P('আপনার সম্পদ নিসাবের কম, তাই যাকাত ফরজ হয়নি।', 'Your wealth is below the nisab, so zakat is not due.', 'مالك دون النصاب فلا زكاة عليك.')) + '</p>';
    o.innerHTML = html + '<ul class="rows"><li><span>' + P('মোট সম্পদ', 'Total assets', 'مجموع الأصول') + '</span><b>' + money(sum) + '</b></li><li><span>' + P('দেনা বাদ', 'Less debts', 'ناقص الديون') + '</span><b>' + money(num('debt')) + '</b></li><li><span>' + P('যাকাতযোগ্য সম্পদ', 'Zakatable wealth', 'المال الزكوي') + '</span><b>' + money(net) + '</b></li><li><span>' + P('নিসাব', 'Nisab', 'النصاب') + '</span><b>' + (price ? money(nisab) : '–') + '</b></li></ul>';
  }
  if (root) {
    root.addEventListener('input', function (e) { var k = e.target.getAttribute('data-z'); if (!k) return; v[k] = e.target.value; LOI.save(KEY, v); calc(); });
    root.addEventListener('click', function (e) { var b = e.target.closest('[data-unit],[data-basis]'); if (!b) return;
      if (b.hasAttribute('data-unit')) { var u = b.getAttribute('data-unit'); if (u !== v.unit) { ['gold', 'silver'].forEach(function (k) { var w = num(k), p = num(k + 'P'); if (w) v[k] = String(+(u === 'gram' ? w * TOLA : w / TOLA).toFixed(3)); if (p) v[k + 'P'] = String(+(u === 'gram' ? p / TOLA : p * TOLA).toFixed(2)); }); v.unit = u; } } else v.basis = b.getAttribute('data-basis');
      LOI.save(KEY, v); draw(); });
  }
  draw(); LOI.onLang(draw);
})();
