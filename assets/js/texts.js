// Interface texts for the redesigned pages: [Bangla, English, Arabic]
LOI.addText({
  history_sub: ['গুরুত্বপূর্ণ ঘটনা মানচিত্রে ও টাইমলাইনে দেখুন। বিস্তারিত জানতে নির্ভরযোগ্য সীরাত ও ইতিহাসের বই পড়ুন।', 'Key events on a map and a timeline. For detail, read a reliable book of seerah or history.', 'أحداث مهمة على الخريطة والخط الزمني. للتفصيل راجع كتب السيرة والتاريخ الموثوقة.'],
  quiz_sub: ['নিজের নাম লিখে কুইজ দিন, শেষে আপনার নামসহ একটি Land of Islam ব্যাজ পাবেন।', 'Type your name, take a quiz and get a Land of Islam badge with your name on it.', 'اكتب اسمك وأجب عن الأسئلة واحصل على وسام يحمل اسمك.'],
  quran_sub: ['সূরা বেছে পড়ুন, শুনুন ও শব্দের অর্থ দেখুন।', 'Choose a surah to read, listen and see the meaning of each word.', 'اختر سورة للقراءة والاستماع ومعرفة معاني الكلمات.'],
  prayer_sub: ['আজকের সময়, পরের নামাজের কাউন্টডাউন, মাসের সময়সূচি ও কিবলার দিক।', "Today's times, a countdown, the month and the qibla.", 'مواقيت اليوم والعد التنازلي وجدول الشهر واتجاه القبلة.'],
  calendar_sub: ['আজকের হিজরি তারিখ, সামনের বিশেষ দিন ও তারিখ রূপান্তর।', "Today's Hijri date, coming days and a date converter.", 'التاريخ الهجري والأيام القادمة وتحويل التاريخ.'],
  khatm_sub: ['কত দিনে পুরো কুরআন পড়তে চান ঠিক করুন, প্রতিদিনের অংশ নিজে থেকে ভাগ হয়ে যাবে।', 'Choose how long you want to take and get a share to read each day.', 'اختر المدة ويقسم لك ورد كل يوم.'],
  hifz_sub: ['যা মুখস্থ করেছেন তা লিখে রাখুন, আর কোন দিন কোন অংশ রিভিশন করবেন তা দেখুন।', 'Keep a record of what you have memorised and see what to revise each day.', 'سجّل ما حفظته واعرف ما تراجعه كل يوم.'],
  ramadan_sub: ['সাহরি ও ইফতারের সময়, রোজা, কুরআন খতম ও প্রতিদিনের আমল এক জায়গায়।', 'Suhoor and iftar times, fasts, Quran reading and daily deeds in one place.', 'مواقيت السحور والإفطار والصيام وختم القرآن والأعمال اليومية.'],
  zakat_sub: ['আপনার সম্পদের পরিমাণ লিখুন, কত যাকাত দিতে হবে দেখুন।', 'Enter what you own and see how much zakat is due.', 'أدخل أموالك لتعرف مقدار الزكاة.'],
  videos_sub: ['Land of Islam-এর ইসলামিক ভিডিও এক জায়গায়।', 'Islamic videos from Land of Islam in one place.', 'فيديوهات أرض الإسلام في مكان واحد.'],
  menu_all: ['সব পাতা', 'All pages', 'كل الصفحات'],
  menu_read: ['পড়ুন ও শিখুন', 'Read and learn', 'اقرأ وتعلّم'],
  menu_worship: ['ইবাদত', 'Worship', 'العبادة'],
  menu_story: ['আরও দেখুন', 'More', 'المزيد'],
  nav_prayer_short: ['নামাজ', 'Prayer', 'الصلاة'],
  home_h1: ['কুরআন ও সুন্নাহর আলোকে ইসলামকে জানুন', 'Know Islam through the Quran and Sunnah', 'تعرّف على الإسلام بنور القرآن والسنة'],
  home_read_quran: ['কুরআন পড়ুন', 'Read the Quran', 'اقرأ القرآن'],
  home_read_hadith: ['হাদীস পড়ুন', 'Read hadith', 'اقرأ الحديث'],
  home_today: ['আজকের পাঠ', "Today's reading", 'قراءة اليوم'],
  home_quran_t: ['কুরআন', 'Quran', 'القرآن'],
  home_quran_d: ['১১৪ সূরা, বাংলা ও ইংরেজি অনুবাদ, তাজবীদের রং ও তিলাওয়াত', '114 surahs with Bangla and English translation, tajweed colours and recitation', '١١٤ سورة مع الترجمة وألوان التجويد والتلاوة'],
  home_hadith_t: ['হাদীসের ছয় গ্রন্থ', 'The six hadith books', 'الكتب الستة'],
  home_hadith_d: ['বুখারী, মুসলিম, আবু দাউদ, তিরমিযী, নাসাঈ ও ইবনে মাজাহ', 'Bukhari, Muslim, Abu Dawud, Tirmidhi, Nasai and Ibn Majah', 'البخاري ومسلم وأبو داود والترمذي والنسائي وابن ماجه'],
  home_paths_all: ['সব পাথ দেখুন', 'See all paths', 'كل المسارات'],
  home_all_articles: ['সব নিবন্ধ দেখুন', 'See all articles', 'كل المقالات']
});
if (document.body.hasAttribute('data-missing')) setTimeout(function () { showToast(LOI.pick('এই পাতাটি পাওয়া যায়নি। হোমপেজ দেখানো হচ্ছে।', 'That page was not found. Showing the home page.', 'الصفحة غير موجودة. هذه الصفحة الرئيسية.')); }, 1200);
// Until a WhatsApp number is set, the contact form sends to the site's own database.
if (!WHATSAPP_NUMBER) LOI.addText({ contact_wa_hint: ['আপনার নাম, ইমেইল ও বার্তা আমাদের কাছে জমা থাকবে, যাতে আমরা উত্তর দিতে পারি।', 'We keep your name, email and message so that we can answer.', 'نحتفظ باسمك وبريدك ورسالتك لنتمكن من الرد.'] });
