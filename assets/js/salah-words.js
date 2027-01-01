// The words of the prayer reminders, used by the dashboard and by the service worker when a reminder arrives.
// l = language: 0 Bangla, 1 English, 2 Arabic.
self.LOISalahWords = (function () {
  'use strict';
  var NAMES = { fajr: ['ফজর', 'Fajr', 'الفجر'], dhuhr: ['যোহর', 'Dhuhr', 'الظهر'], asr: ['আসর', 'Asr', 'العصر'], maghrib: ['মাগরিব', 'Maghrib', 'المغرب'], isha: ['ইশা', 'Isha', 'العشاء'] };
  var OF = { fajr: 'ফজরের', dhuhr: 'যোহরের', asr: 'আসরের', maghrib: 'মাগরিবের', isha: 'ইশার' };
  // When a prayer time begins
  var BEGIN = {
    fajr: ['ঘুমের চেয়ে নামাজ উত্তম। উঠুন, দিনটা রবের নামে শুরু হোক।', 'Prayer is better than sleep. Rise, and begin the day with your Lord.', 'الصلاة خير من النوم. قم وابدأ يومك باسم ربك.'],
    dhuhr: ['ব্যস্ততা একটু থামুক। রব আপনাকে ডাকছেন।', 'Let the rush pause for a moment. Your Lord is calling you.', 'دع مشاغلك قليلًا، فربك يناديك.'],
    jumuah: ['আজ জুমার দিন। কাজ রেখে আল্লাহর স্মরণে ছুটে চলুন।', 'It is Friday. Leave your work and hurry to the remembrance of Allah.', 'اليوم الجمعة. اترك عملك واسعَ إلى ذكر الله.'],
    asr: ['দিন ফুরিয়ে আসছে। আসরটা যেন ছুটে না যায়।', 'The day is running out. Do not let Asr slip away.', 'النهار يمضي، فلا تفتك صلاة العصر.'],
    maghrib: ['সূর্য ডুবেছে। এবার সিজদায় মনটা হালকা করুন।', 'The sun has set. Lay your heart down in sujood.', 'غابت الشمس. أرح قلبك في السجود.'],
    isha: ['আজকের শেষ কথাটা হোক আপনার রবের সাথে।', 'Let the last words of your day be with your Lord.', 'ليكن آخر حديث يومك مع ربك.']
  };
  function begin(k, day, l) { return BEGIN[k === 'dhuhr' && new Date(Date.parse(day)).getUTCDay() === 5 ? 'jumuah' : k][l]; }
  function late(k, l) { return ['আপনার কি ' + OF[k] + ' নামাজের কথা মনে আছে? সময় থাকতে পড়ে নিন।', 'Have you remembered ' + NAMES[k][1] + '? Pray while there is still time.', 'هل تذكرت صلاة ' + NAMES[k][2] + '؟ صلِّها قبل خروج وقتها.'][l]; }
  // The notification for one queue entry (reminders.js); n: begin, late, on = just switched on, end = the last one in the queue
  // name: how a signed-in visitor is addressed. A long name goes before the sentence, because phones cut long titles.
  function note(k, n, day, l, name) {
    var x = plain(k, n, day, l), who = String(name || '').replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40), comma = l === 2 ? '، ' : ', ';
    if (who) { var at = who.length > 22 ? 'body' : 'title'; x[at] = who + comma + x[at]; }
    return x;
  }
  function plain(k, n, day, l) {
    if (n === 'begin' && NAMES[k]) return { title: [OF[k] + ' সময় হয়েছে', 'It is time for ' + NAMES[k][1], 'حان وقت صلاة ' + NAMES[k][2]][l], body: begin(k, day, l) };
    if (n === 'late' && NAMES[k]) return { title: [NAMES[k][0] + ' পড়েছেন?', 'Have you prayed ' + NAMES[k][1] + '?', 'هل صليت ' + NAMES[k][2] + '؟'][l], body: late(k, l) };
    if (n === 'end') return { title: ['রিমাইন্ডার চালু রাখুন', 'Keep your reminders on', 'أبقِ التذكير مفعّلًا'][l], body: ['অনেক দিন সাইটে আসেননি। একবার খুললে আগামী ৩০ দিনের নামাজের সময় আবার ঠিক হয়ে যাবে।', 'It has been a while. Open the site once to set the prayer times for the next 30 days.', 'مضى وقت طويل. افتح الموقع مرة واحدة لضبط مواقيت الثلاثين يومًا القادمة.'][l] };
    return { title: ['নামাজের রিমাইন্ডার চালু হয়েছে', 'Prayer reminders are on', 'تم تفعيل تذكير الصلاة'][l], body: ['পরের ওয়াক্তে আপনাকে মনে করিয়ে দেব, ইনশাআল্লাহ।', 'We will remind you at the next prayer, in sha Allah.', 'سنذكّرك عند الصلاة القادمة إن شاء الله.'][l] };
  }
  return { begin: begin, late: late, note: note, done: ['পড়েছি', 'I have prayed', 'صليت'] };
})();
