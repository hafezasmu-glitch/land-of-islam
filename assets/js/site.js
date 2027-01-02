/* ============================================================
   LAND OF ISLAM — application script
   All religious content below is CLEARLY MARKED DEMO/PLACEHOLDER
   data for interface demonstration only, except the 99 Names
   section which uses the standard, well-established Asma-ul-Husna
   names/transliterations/meanings.
=============================================================== */

const I18N_UI = {"brand_tagline": {"bn": "লার্ন · লিভ · শেয়ার", "en": "learn · live · share", "ar": "تعلّم · عِش · شارك"}, "nav_home": {"bn": "হোম", "en": "Home", "ar": "الرئيسية"}, "nav_quran": {"bn": "কুরআন", "en": "Quran", "ar": "القرآن"}, "nav_hadith": {"bn": "হাদীস", "en": "Hadith", "ar": "الحديث"}, "nav_dua": {"bn": "দোয়া", "en": "Dua", "ar": "الدعاء"}, "nav_history": {"bn": "ইতিহাস", "en": "History", "ar": "التاريخ"}, "nav_prophets": {"bn": "নবীগণ", "en": "Prophets", "ar": "الأنبياء"}, "nav_knowledge": {"bn": "জ্ঞান", "en": "Knowledge", "ar": "المعرفة"}, "nav_quiz": {"bn": "কুইজ", "en": "Quiz", "ar": "الاختبار"}, "nav_tasbih": {"bn": "তাসবিহ", "en": "Tasbih", "ar": "التسبيح"}, "nav_names": {"bn": "৯৯ নাম", "en": "99 Names", "ar": "الأسماء الحسنى"}, "nav_about": {"bn": "আমাদের সম্পর্কে", "en": "About", "ar": "من نحن"}, "nav_contact": {"bn": "যোগাযোগ", "en": "Contact", "ar": "اتصل بنا"}, "nav_dua_full": {"bn": "দোয়া ও আমল", "en": "Dua & Amal", "ar": "الدعاء والعمل"}, "nav_history_full": {"bn": "ইসলামের ইতিহাস", "en": "Islamic History", "ar": "التاريخ الإسلامي"}, "nav_prophets_full": {"bn": "নবী ও রাসূলগণ", "en": "Prophets & Messengers", "ar": "الأنبياء والرسل"}, "nav_knowledge_full": {"bn": "ইসলামিক জ্ঞান", "en": "Islamic Knowledge", "ar": "المعرفة الإسلامية"}, "nav_quiz_full": {"bn": "ইসলামিক কুইজ", "en": "Islamic Quiz", "ar": "الاختبار الإسلامي"}, "nav_tasbih_full": {"bn": "ডিজিটাল তাসবিহ", "en": "Digital Tasbih", "ar": "السبحة الرقمية"}, "nav_names_full": {"bn": "আল্লাহর ৯৯ নাম", "en": "99 Names of Allah", "ar": "أسماء الله الحسنى"}, "search_title": {"bn": "অনুসন্ধান", "en": "Search", "ar": "بحث"}, "theme_toggle": {"bn": "থিম পরিবর্তন করুন", "en": "Toggle theme", "ar": "تبديل المظهر"}, "menu_open": {"bn": "মেনু খুলুন", "en": "Open menu", "ar": "فتح القائمة"}, "menu_close": {"bn": "মেনু বন্ধ করুন", "en": "Close menu", "ar": "إغلاق القائمة"}, "loading": {"bn": "LAND OF ISLAM লোড হচ্ছে…", "en": "Loading LAND OF ISLAM…", "ar": "جارٍ تحميل LAND OF ISLAM…"}, "hero_kicker": {"bn": "ইসলাম শিখুন • ইসলাম পালন করুন • ইসলাম ছড়িয়ে দিন", "en": "Learn Islam • Live Islam • Share Islam", "ar": "تعلّم الإسلام • عِش الإسلام • شارك الإسلام"}, "hero_sub": {"bn": "কুরআন ও সুন্নাহর আলোকে ইসলামকে জানুন", "en": "Know Islam through the light of the Qur'an and Sunnah", "ar": "تعرّف على الإسلام في ضوء القرآن والسنة"}, "hero_tagline": {"bn": "পড়া, শেখা ও চিন্তা করার জন্য একটি শান্ত, আধুনিক পরিসর", "en": "A calm, modern space to read, learn and reflect", "ar": "مساحة عصرية وهادئة للقراءة والتعلم والتأمل"}, "hero_cta_quran": {"bn": "কুরআন পড়ুন", "en": "Read the Quran", "ar": "اقرأ القرآن"}, "hero_cta_learn": {"bn": "ইসলাম শিখুন", "en": "Learn Islam", "ar": "تعلّم الإسلام"}, "stat_surah": {"bn": "সূরা", "en": "Surahs", "ar": "سورة"}, "stat_names": {"bn": "আল্লাহর নাম", "en": "Names of Allah", "ar": "اسم لله"}, "stat_dua_cats": {"bn": "দোয়ার বিভাগ", "en": "Dua Categories", "ar": "فئات الدعاء"}, "stat_lang": {"bn": "ভাষা", "en": "Languages", "ar": "لغات"}, "hero_scroll": {"bn": "স্ক্রল করুন", "en": "Scroll", "ar": "مرر للأسفل"}, "hub_quran": {"bn": "কুরআন", "en": "Quran", "ar": "القرآن"}, "hub_names": {"bn": "আসমাউল হুসনা", "en": "Asma-ul-Husna", "ar": "أسماء الله الحسنى"}, "hub_hadith": {"bn": "হাদিস", "en": "Hadith", "ar": "الحديث"}, "hub_dua": {"bn": "দোয়া", "en": "Dua", "ar": "الدعاء"}, "hub_history": {"bn": "ইসলামের ইতিহাস", "en": "Islamic History", "ar": "التاريخ الإسلامي"}, "hub_prophets": {"bn": "নবী-রাসূলদের জীবন", "en": "Lives of the Prophets", "ar": "سِيَر الأنبياء"}, "hub_knowledge": {"bn": "ইসলামিক জ্ঞান", "en": "Islamic Knowledge", "ar": "المعرفة الإسلامية"}, "hub_quiz": {"bn": "ইসলামিক কুইজ", "en": "Islamic Quiz", "ar": "الاختبار الإسلامي"}, "hub_tasbih": {"bn": "ডিজিটাল তাসবিহ", "en": "Digital Tasbih", "ar": "السبحة الرقمية"}, "hub_about": {"bn": "আমাদের সম্পর্কে", "en": "About Us", "ar": "من نحن"}, "hub_contact": {"bn": "যোগাযোগ", "en": "Contact", "ar": "اتصل بنا"}, "hub_quran_desc": {"bn": "সূরা পড়ুন ও শুনুন", "en": "Read & listen to Surahs", "ar": "اقرأ واستمع للسور"}, "hub_names_desc": {"bn": "আল্লাহর ৯৯ নাম জানুন", "en": "Learn Allah's 99 Names", "ar": "تعرّف على أسماء الله الحسنى"}, "hub_hadith_desc": {"bn": "হাদীসের ছয়টি প্রসিদ্ধ গ্রন্থ", "en": "The six major hadith books", "ar": "الكتب الستة"}, "hub_dua_desc": {"bn": "দৈনন্দিন দোয়া ও আমল", "en": "Daily duas & good deeds", "ar": "أدعية وأعمال يومية"}, "hub_history_desc": {"bn": "গুরুত্বপূর্ণ ঘটনাবলীর টাইমলাইন", "en": "Timeline of key events", "ar": "جدول زمني للأحداث المهمة"}, "hub_prophets_desc": {"bn": "নবী-রাসূলদের সংক্ষিপ্ত জীবনী", "en": "Brief lives of the Prophets", "ar": "سِيَر موجزة للأنبياء"}, "hub_knowledge_desc": {"bn": "ধাপে ধাপে ইসলাম শিখুন", "en": "Learn Islam step by step", "ar": "تعلّم الإسلام خطوة بخطوة"}, "hub_quiz_desc": {"bn": "নিজেকে যাচাই করুন", "en": "Test your knowledge", "ar": "اختبر معرفتك"}, "hub_tasbih_desc": {"bn": "জিকির গণনা করুন", "en": "Count your dhikr", "ar": "احسب أذكارك"}, "hub_about_desc": {"bn": "আমাদের লক্ষ্য জানুন", "en": "Our mission & goals", "ar": "تعرّف على رسالتنا"}, "hub_contact_desc": {"bn": "মতামত পাঠান", "en": "Send us feedback", "ar": "أرسل لنا رأيك"}, "eyebrow_quran": {"bn": "পবিত্র কুরআন", "en": "The Noble Qur'an", "ar": "القرآن الكريم"}, "quran_title": {"bn": "সম্পূর্ণ কুরআন", "en": "The Complete Quran", "ar": "القرآن الكريم كاملاً"}, "quran_sub": {"bn": "সূরা খুঁজুন, পড়ুন এবং প্রিয় আয়াত সংরক্ষণ করুন।", "en": "Search Surahs, read them, and bookmark your favourite ayahs.", "ar": "ابحث عن السور، اقرأها، واحفظ آياتك المفضّلة."}, "live_data_tag": {"bn": "লাইভ ডেটা", "en": "LIVE DATA", "ar": "بيانات مباشرة"}, "verified_set_tag": {"bn": "উৎস উল্লেখিত", "en": "SOURCE CITED", "ar": "المصدر مذكور"}, "quran_sub2": {"bn": "আরবি (উসমানী রসম), ইংরেজি (Saheeh International) ও বাংলা (মুহিউদ্দীন খান) অনুবাদ সরাসরি Al Quran Cloud API থেকে যাচাইকৃত সোর্স হিসেবে লোড হয়।", "en": "Arabic (Uthmani script), English (Saheeh International) and Bangla (Muhiuddin Khan) translations are loaded live from the Al Quran Cloud API as verified sources.", "ar": "يتم تحميل النص العربي (الرسم العثماني) والترجمة الإنجليزية (صحيح إنترناشونال) والبنغالية (محي الدين خان) مباشرةً من واجهة Al Quran Cloud API كمصدر موثّق."}, "surah_search_ph": {"bn": "সূরা খুঁজুন...", "en": "Search a Surah...", "ar": "ابحث عن سورة..."}, "eyebrow_hadith": {"bn": "হাদীস গ্রন্থাগার", "en": "Hadith Library", "ar": "مكتبة الحديث"}, "hadith_title": {"bn": "হাদীস সংকলন", "en": "Hadith Collection", "ar": "مجموعة الأحاديث"}, "hadith_sub": {"bn": "গ্রন্থ ও অধ্যায় অনুযায়ী হাদীস পড়ুন।", "en": "Read hadith by book and chapter.", "ar": "اقرأ الأحاديث حسب الكتاب والباب."}, "hadith_sub2": {"bn": "সহীহ বুখারী, সহীহ মুসলিম, আবু দাউদ, তিরমিযী, নাসাঈ ও ইবনে মাজাহ থেকে আরবি, বাংলা ও ইংরেজি পাঠ সরাসরি hadith-api থেকে লোড হয়।", "en": "Arabic, Bangla and English text from Bukhari, Muslim, Abu Dawud, Tirmidhi, Nasa'i and Ibn Majah loads directly from hadith-api.", "ar": "تُحمَّل نصوص البخاري ومسلم وأبي داود والترمذي والنسائي وابن ماجه بالعربية والبنغالية والإنجليزية مباشرة من hadith-api."}, "eyebrow_dua": {"bn": "দোয়া ও আমল", "en": "Dua & Amal", "ar": "الدعاء والعمل"}, "dua_title": {"bn": "দোয়া ও আমল", "en": "Dua & Amal", "ar": "الأدعية والأذكار"}, "dua_sub": {"bn": "কুরআন ও হাদীসের ২১৫টি দোয়া: আরবি, বাংলা উচ্চারণ, অর্থ ও সূত্রসহ।", "en": "215 duas from the Quran and hadith, with Arabic, pronunciation, meaning and source.", "ar": "٢١٥ دعاءً من القرآن والسنة مع ذكر المصدر."}, "dua_sub2": {"bn": "সূত্রে চাপলে মূল আয়াত বা হাদীস খুলবে। বাংলা উচ্চারণ পুরোপুরি আরবির মতো হয় না, তাই আরবি দেখে পড়া উত্তম।", "en": "Tap a source to open the verse or hadith. Transliteration is only an aid, so read from the Arabic when you can.", "ar": "اضغط على المصدر لفتح الآية أو الحديث."}, "eyebrow_history": {"bn": "ইসলামের ইতিহাস", "en": "Islamic History", "ar": "التاريخ الإسلامي"}, "history_title": {"bn": "ইসলামের ইতিহাস", "en": "Islamic History", "ar": "التاريخ الإسلامي"}, "history_sub": {"bn": "গুরুত্বপূর্ণ ঘটনাবলীর সংক্ষিপ্ত টাইমলাইন, প্রতিটি এন্ট্রিতে সূত্র উল্লেখসহ। বিস্তারিত তথ্যের জন্য নির্ভরযোগ্য সীরাত ও ইতিহাস গ্রন্থ দেখুন — বিস্তারিত নিবন্ধ পাতা শীঘ্রই যুক্ত হবে।", "en": "A brief timeline of key events, each entry with its source. For full detail consult trusted seerah and history books — detailed article pages are coming soon.", "ar": "جدول زمني موجز لأهم الأحداث مع مصدر كل حدث. للتفاصيل الكاملة راجع كتب السيرة والتاريخ الموثوقة — صفحات المقالات التفصيلية قريبًا."}, "eyebrow_prophets": {"bn": "নবী ও রাসূলগণ", "en": "Prophets & Messengers", "ar": "الأنبياء والرسل"}, "prophets_title": {"bn": "নবী ও রাসূলগণ", "en": "Prophets & Messengers", "ar": "الأنبياء والرسل"}, "prophets_sub": {"bn": "সম্মানজনক শিক্ষামূলক পরিচিতি — কোনো চিত্র বা প্রতিকৃতি ছাড়াই। প্রতিটি সারাংশ কুরআনে উল্লেখিত তথ্যের উপর ভিত্তি করে তৈরি; বিস্তারিত ঐতিহ্যগত বর্ণনা ইচ্ছাকৃতভাবে বাদ দেওয়া হয়েছে যেগুলোর সত্যতা নিয়ে মতভেদ আছে।", "en": "A respectful, educational introduction — with no images or depictions. Every summary is based strictly on facts mentioned in the Quran; disputed traditional narrations are intentionally omitted.", "ar": "تعريف تعليمي محترم — بلا صور أو تجسيد. كل ملخص مبني حصراً على ما ورد في القرآن الكريم؛ تم استبعاد الروايات التقليدية المختلف في صحتها عمداً."}, "prophets_search_ph": {"bn": "নবী ও রাসূলগণ খুঁজুন…", "en": "Search Prophets & Messengers…", "ar": "ابحث عن الأنبياء والرسل…"}, "prophets_search_label": {"bn": "নবী ও রাসূলগণ অনুসন্ধান করুন", "en": "Search Prophets & Messengers", "ar": "البحث عن الأنبياء والرسل"}, "filter_group_label": {"bn": "ফিল্টার", "en": "Filter", "ar": "تصفية"}, "filter_all": {"bn": "সকল নবী", "en": "All Prophets", "ar": "جميع الأنبياء"}, "filter_ululazm": {"bn": "উলুল আযম", "en": "Ulul Azm", "ar": "أولو العزم"}, "filter_saved": {"bn": "আমার সংরক্ষিত নবীগণ", "en": "My Saved Prophets", "ar": "الأنبياء المحفوظون"}, "pm_overview": {"bn": "সারসংক্ষেপ", "en": "Overview", "ar": "نظرة عامة"}, "pm_life_mission": {"bn": "জীবন ও দায়িত্ব", "en": "Life & Mission", "ar": "الحياة والرسالة"}, "pm_major_events": {"bn": "গুরুত্বপূর্ণ ঘটনা", "en": "Major Events", "ar": "أحداث رئيسية"}, "pm_key_lessons": {"bn": "মূল শিক্ষা", "en": "Key Lessons", "ar": "دروس مستفادة"}, "pm_quran_refs": {"bn": "কুরআনিক রেফারেন্স", "en": "Qur'anic References", "ar": "مراجع قرآنية"}, "pm_hadith_hist": {"bn": "প্রামাণ্য হাদীস / ঐতিহাসিক তথ্যসূত্র", "en": "Authentic Hadith / Historical References", "ar": "مراجع حديثية وتاريخية موثقة"}, "pm_references": {"bn": "তথ্যসূত্র", "en": "References", "ar": "المراجع"}, "pm_save_bio": {"bn": "জীবনী সংরক্ষণ করুন", "en": "Save Biography", "ar": "حفظ السيرة"}, "pm_share": {"bn": "শেয়ার করুন", "en": "Share", "ar": "مشاركة"}, "pm_copy_link": {"bn": "লিংক কপি করুন", "en": "Copy Link", "ar": "نسخ الرابط"}, "pm_prev": {"bn": "পূর্ববর্তী নবী", "en": "Previous Prophet", "ar": "النبي السابق"}, "pm_next": {"bn": "পরবর্তী নবী", "en": "Next Prophet", "ar": "النبي التالي"}, "pm_ululazm_badge": {"bn": "উলুল আযম", "en": "Ulul Azm", "ar": "أولو العزم"}, "close": {"bn": "বন্ধ করুন", "en": "Close", "ar": "إغلاق"}, "eyebrow_knowledge": {"bn": "ইসলামিক জ্ঞান", "en": "Islamic Knowledge", "ar": "المعرفة الإسلامية"}, "knowledge_title": {"bn": "ইসলামিক জ্ঞান ভাণ্ডার", "en": "Islamic Knowledge Library", "ar": "مكتبة المعرفة الإسلامية"}, "knowledge_sub": {"bn": "কুরআন ও নির্ভরযোগ্য ইসলামী সূত্রের আলোকে জানুন, শিখুন ও আমল করুন।", "en": "Know, learn and practice — in the light of the Quran and reliable Islamic sources.", "ar": "تعرّف وتعلّم واعمل — في ضوء القرآن والمصادر الإسلامية الموثوقة."}, "knowledge_sub2": {"bn": "প্রতিটি নিবন্ধের কুরআন আয়াত ও হাদিস সরাসরি যাচাইকৃত API থেকে লোড হয়; কোনো ধর্মীয় টেক্সট AI দ্বারা রচিত নয়।", "en": "Every article's Quranic verses and hadith load directly from verified APIs; no religious text is AI-written.", "ar": "تُحمَّل آيات القرآن والأحاديث في كل مقال مباشرةً من واجهات برمجية موثقة؛ لا يوجد نص ديني من تأليف الذكاء الاصطناعي."}, "eyebrow_quiz": {"bn": "ইসলামিক কুইজ এরিনা", "en": "Islamic Quiz Arena", "ar": "ساحة الاختبار الإسلامي"}, "quiz_title": {"bn": "ইসলামিক কুইজ এরিনা", "en": "Islamic Quiz Arena", "ar": "ساحة الاختبار الإسلامي"}, "quiz_sub": {"bn": "শিখুন, নিজেকে যাচাই করুন এবং প্রামাণ্য প্রশ্নের মাধ্যমে ইসলামী জ্ঞান বৃদ্ধি করুন।", "en": "Learn, test yourself, and grow your Islamic knowledge through authentic questions.", "ar": "تعلّم، اختبر نفسك، ونمِّ معرفتك الإسلامية من خلال أسئلة موثوقة."}, "eyebrow_tasbih": {"bn": "ডিজিটাল তাসবিহ", "en": "Digital Tasbih", "ar": "السبحة الرقمية"}, "tasbih_title": {"bn": "ডিজিটাল তাসবীহ", "en": "Digital Tasbih", "ar": "السبحة الرقمية"}, "tasbih_sub": {"bn": "আপনার জিকির গণনা করুন — নিরিবিলি ও মনোযোগ সহকারে।", "en": "Count your dhikr — quietly and mindfully.", "ar": "احسب أذكارك — بهدوء وتركيز."}, "tasbih_tap": {"bn": "গণনা করতে চাপুন", "en": "TAP TO COUNT", "ar": "اضغط للعد"}, "tasbih_reset": {"bn": "রিসেট", "en": "Reset", "ar": "إعادة تعيين"}, "tasbih_sound": {"bn": "সাউন্ড", "en": "Sound", "ar": "الصوت"}, "tasbih_vibrate": {"bn": "ভাইব্রেশন", "en": "Vibrate", "ar": "الاهتزاز"}, "tasbih_total": {"bn": "আজকের মোট", "en": "Total Today", "ar": "إجمالي اليوم"}, "tasbih_sessions": {"bn": "সেশন", "en": "Sessions", "ar": "الجلسات"}, "tasbih_target": {"bn": "লক্ষ্যমাত্রা", "en": "Target", "ar": "الهدف"}, "eyebrow_names": {"bn": "আসমাউল হুসনা", "en": "Asma-ul-Husna", "ar": "أسماء الله الحسنى"}, "names_title": {"bn": "আল্লাহর ৯৯টি সুন্দর নাম", "en": "The 99 Beautiful Names of Allah", "ar": "أسماء الله الحسنى التسعة والتسعون"}, "names_bangla_label": {"bn": "আল্লাহর ৯৯টি সুন্দর নাম", "en": "Allah's 99 Beautiful Names", "ar": "أسماء الله الحسنى"}, "names_sub": {"bn": "নাম, অর্থ ও শিক্ষা জানুন • তাৎপর্য অনুধাবন করুন • প্রতিফলন করুন — এই বিভাগটি সাজানো হয়েছে যাতে আপনি প্রতিটি নামের অর্থ, প্রেক্ষাপট ও দৈনন্দিন জীবনের শিক্ষা সহজে জানতে পারেন।", "en": "Know the names, meanings and lessons • Understand their significance • Reflect — this section is arranged so you can easily learn the meaning, context and everyday lesson of every name.", "ar": "تعرّف على الأسماء ومعانيها ودروسها • افهم دلالتها • تأمّل — تم تنظيم هذا القسم لتتعرف بسهولة على معنى كل اسم وسياقه ودرسه اليومي."}, "name_of_day": {"bn": "আজকের নাম", "en": "Name of the Day", "ar": "اسم اليوم"}, "explore_name": {"bn": "এই নামটি জানুন", "en": "Explore This Name", "ar": "استكشف هذا الاسم"}, "learning_progress": {"bn": "আপনার শেখার অগ্রগতি", "en": "Your Learning Progress", "ar": "تقدّمك في التعلّم"}, "names_explored_of": {"bn": "৯৯টির মধ্যে ০টি নাম জানা হয়েছে", "en": "0 / 99 Names Explored", "ar": "٠ / ٩٩ اسمًا تم استكشافه"}, "stat_explored": {"bn": "জানা হয়েছে", "en": "Explored", "ar": "تم الاستكشاف"}, "stat_bookmarked": {"bn": "সংরক্ষিত", "en": "Bookmarked", "ar": "محفوظ"}, "stat_listened": {"bn": "শোনা হয়েছে", "en": "Listened", "ar": "تم الاستماع"}, "names_search_ph": {"bn": "আল্লাহর নাম খুঁজুন... (আরবি, ইংরেজি, বাংলা)", "en": "Search Allah's Names... (Arabic, English, Bangla)", "ar": "ابحث عن أسماء الله... (عربي، إنجليزي، بنغالي)"}, "names_search_label": {"bn": "আল্লাহর নাম খুঁজুন", "en": "Search Allah's Names", "ar": "البحث عن أسماء الله"}, "clear_search": {"bn": "অনুসন্ধান মুছুন", "en": "Clear search", "ar": "مسح البحث"}, "name_categories": {"bn": "নামের বিভাগসমূহ", "en": "Name categories", "ar": "فئات الأسماء"}, "no_names_found": {"bn": "কোনো নাম পাওয়া যায়নি। অন্য কিছু দিয়ে খুঁজুন।", "en": "No names found. Try another search.", "ar": "لم يتم العثور على أسماء. جرّب بحثًا آخر."}, "test_knowledge": {"bn": "আপনার জ্ঞান যাচাই করুন", "en": "Test Your Knowledge", "ar": "اختبر معرفتك"}, "nm_meaning": {"bn": "অর্থ ও ব্যাখ্যা", "en": "Meaning & Explanation", "ar": "المعنى والشرح"}, "nm_quran_source": {"bn": "কুরআন ও সূত্র ভিত্তি", "en": "Qur'an & Source Basis", "ar": "الأساس القرآني والمصدر"}, "nm_reflect": {"bn": "এই নাম নিয়ে ভাবুন", "en": "Reflect on This Name", "ar": "تأمّل في هذا الاسم"}, "nm_lesson": {"bn": "জীবনের শিক্ষা", "en": "Lesson for Life", "ar": "درس للحياة"}, "nm_bookmark": {"bn": "বুকমার্ক", "en": "Bookmark", "ar": "حفظ"}, "nm_listen": {"bn": "শুনুন", "en": "Listen", "ar": "استماع"}, "nm_share": {"bn": "শেয়ার", "en": "Share", "ar": "مشاركة"}, "nm_copy": {"bn": "কপি", "en": "Copy", "ar": "نسخ"}, "nm_prev": {"bn": "পূর্ববর্তী", "en": "Previous", "ar": "السابق"}, "nm_next": {"bn": "পরবর্তী", "en": "Next", "ar": "التالي"}, "eyebrow_about": {"bn": "আমাদের সম্পর্কে", "en": "About Us", "ar": "من نحن"}, "about_title": {"bn": "LAND OF ISLAM সম্পর্কে", "en": "About LAND OF ISLAM", "ar": "عن LAND OF ISLAM"}, "about_p": {"bn": "LAND OF ISLAM একটি আধুনিক ইসলামিক শিক্ষামূলক প্ল্যাটফর্ম, যার লক্ষ্য কুরআন ও সুন্নাহর সঠিক জ্ঞান সহজভাবে সবার কাছে পৌঁছে দেওয়া। আমরা বিশ্বাসযোগ্য উৎস, আধুনিক প্রযুক্তি এবং শ্রদ্ধাপূর্ণ উপস্থাপনার মাধ্যমে একটি নির্ভরযোগ্য ডিজিটাল ইসলামিক লাইব্রেরি গড়ে তুলছি।", "en": "LAND OF ISLAM is a modern Islamic educational platform whose goal is to bring the correct knowledge of the Quran and Sunnah to everyone in a simple way. We are building a trustworthy digital Islamic library through reliable sources, modern technology and respectful presentation.", "ar": "LAND OF ISLAM منصة تعليمية إسلامية حديثة هدفها إيصال المعرفة الصحيحة للقرآن والسنة إلى الجميع بطريقة مبسّطة. نبني مكتبة إسلامية رقمية موثوقة من خلال مصادر موثقة وتقنية حديثة وعرض يليق بالاحترام."}, "about_goal_h": {"bn": "লক্ষ্য", "en": "Goal", "ar": "الهدف"}, "about_goal_p": {"bn": "সঠিক ও যাচাইকৃত ইসলামিক জ্ঞান সহজলভ্য করা", "en": "Making correct, verified Islamic knowledge easily accessible", "ar": "إتاحة المعرفة الإسلامية الصحيحة والموثقة للجميع"}, "about_trust_h": {"bn": "বিশ্বাসযোগ্যতা", "en": "Trustworthiness", "ar": "الموثوقية"}, "about_trust_p": {"bn": "প্রতিটি রেফারেন্স যাচাই করে প্রকাশ করা", "en": "Every reference is verified before publishing", "ar": "يتم التحقق من كل مرجع قبل نشره"}, "eyebrow_contact": {"bn": "যোগাযোগ", "en": "Contact", "ar": "اتصل بنا"}, "contact_title": {"bn": "যোগাযোগ করুন", "en": "Get in Touch", "ar": "تواصل معنا"}, "contact_sub": {"bn": "আপনার মতামত ও পরামর্শ আমাদের কাছে গুরুত্বপূর্ণ।", "en": "Your feedback and suggestions matter to us.", "ar": "رأيك واقتراحاتك مهمة بالنسبة لنا."}, "contact_name_ph": {"bn": "আপনার নাম", "en": "Your Name", "ar": "اسمك"}, "contact_email_ph": {"bn": "ইমেইল ঠিকানা", "en": "Email Address", "ar": "البريد الإلكتروني"}, "contact_msg_ph": {"bn": "আপনার বার্তা...", "en": "Your message...", "ar": "رسالتك..."}, "contact_send": {"bn": "বার্তা পাঠান", "en": "Send Message", "ar": "إرسال الرسالة"}, "contact_wa_hint": {"bn": "এই বার্তাটি সরাসরি WhatsApp-এ পাঠানো হবে — কোনো তথ্য আমাদের সার্ভারে সংরক্ষণ করা হয় না।", "en": "This message will be sent directly to WhatsApp — no data is stored on our servers.", "ar": "سيتم إرسال هذه الرسالة مباشرةً عبر واتساب — لا يتم تخزين أي بيانات على خوادمنا."}, "yt_h": {"bn": "আমাদের ইউটিউবে ফলো করুন", "en": "Follow Us on YouTube", "ar": "تابعنا على يوتيوب"}, "yt_p": {"bn": "কুরআন তিলাওয়াত, ইসলামিক আলোচনা ও অনুপ্রেরণামূলক রিমাইন্ডার দেখুন — উম্মাহর সাথে যুক্ত থাকতে সাবস্ক্রাইব করুন।", "en": "Watch Quran recitations, Islamic lectures & inspiring reminders — subscribe to stay connected with the Ummah.", "ar": "شاهد تلاوات القرآن والمحاضرات الإسلامية والتذكيرات الملهمة — اشترك لتبقى على تواصل مع الأمة."}, "yt_btn": {"bn": "আমাদের ইউটিউব চ্যানেল দেখুন", "en": "Visit Our YouTube Channel", "ar": "زُر قناتنا على يوتيوب"}, "footer_tagline": {"bn": "“Learn Islam • Live Islam • Share Islam” — একটি শ্রদ্ধাপূর্ণ, আধুনিক ইসলামিক শিক্ষা প্ল্যাটফর্ম।", "en": "“Learn Islam • Live Islam • Share Islam” — a respectful, modern Islamic education platform.", "ar": "“تعلّم الإسلام • عِش الإسلام • شارك الإسلام” — منصة تعليمية إسلامية عصرية تليق بالاحترام."}, "footer_quick_links": {"bn": "দ্রুত লিংক", "en": "Quick Links", "ar": "روابط سريعة"}, "footer_explore": {"bn": "এক্সপ্লোর করুন", "en": "Explore", "ar": "استكشف"}, "footer_company": {"bn": "কোম্পানি", "en": "Company", "ar": "الشركة"}, "footer_privacy": {"bn": "গোপনীয়তা নীতি", "en": "Privacy Policy", "ar": "سياسة الخصوصية"}, "footer_terms": {"bn": "শর্তাবলী", "en": "Terms", "ar": "الشروط"}, "footer_rights": {"bn": "সর্বস্বত্ব সংরক্ষিত।", "en": "All rights reserved.", "ar": "جميع الحقوق محفوظة."}, "footer_made_by": {"bn": "যত্নসহকারে তৈরি — Hafeez Abu Saleh Md Usman", "en": "Made with care by Hafeez Abu Saleh Md Usman", "ar": "صُنع بعناية بواسطة Hafeez Abu Saleh Md Usman"}, "journey_heading": {"bn": "🌙 আমাদের যাত্রা শুরু হয়েছে", "en": "🌙 Our Journey Began", "ar": "🌙 بدأت رحلتنا"}, "journey_date": {"bn": "১৬ আগস্ট, ২০২৬", "en": "16 August, 2026", "ar": "١٦ أغسطس ٢٠٢٦"}, "journey_caption": {"bn": "\"আল্লাহ যেন এই ক্ষুদ্র প্রচেষ্টা কবুল করেন এবং সবার জন্য উপকারী করে দেন। আমীন।\"", "en": "\"May Allah accept this humble effort and make it beneficial for everyone. Ameen.\"", "ar": "\"اللهم تقبّل هذا الجهد المتواضع واجعله نافعًا للجميع، آمين.\""}, "search_ph": {"bn": "Quran, Hadith, Dua, History, Knowledge, Names খুঁজুন...", "en": "Search Quran, Hadith, Dua, History, Knowledge, Names...", "ar": "ابحث في القرآن، الحديث، الدعاء، التاريخ، المعرفة، الأسماء..."}, "search_close": {"bn": "অনুসন্ধান বন্ধ করুন", "en": "Close search", "ar": "إغلاق البحث"}, "search_start_typing": {"bn": "টাইপ করা শুরু করুন...", "en": "Start typing...", "ar": "ابدأ الكتابة..."}, "search_no_results": {"bn": "কোনো ফলাফল পাওয়া যায়নি", "en": "No results found", "ar": "لم يتم العثور على نتائج"}, "back_to_top": {"bn": "উপরে যান", "en": "Back to top", "ar": "العودة للأعلى"}, "toast_lang_bn": {"bn": "ভাষা: বাংলা", "en": "Language: Bangla", "ar": "اللغة: البنغالية"}, "toast_lang_en": {"bn": "ভাষা: ইংরেজি", "en": "Language: English", "ar": "اللغة: الإنجليزية"}, "toast_lang_ar": {"bn": "ভাষা: আরবি", "en": "Language: Arabic", "ar": "اللغة: العربية"}, "notice_growing_title": {"bn": "আমাদের ইসলামিক জ্ঞানভাণ্ডার ক্রমেই সমৃদ্ধ হচ্ছে", "en": "Our Islamic Knowledge Library is Growing", "ar": "مكتبتنا للمعرفة الإسلامية تنمو باستمرار"}, "notice_growing_sub": {"bn": "আমরা নিয়মিতভাবে যাচাই-বাছাই করা ও নির্ভরযোগ্য সূত্রভিত্তিক নতুন নিবন্ধ যুক্ত করছি। আরও উপকারী জ্ঞানসমৃদ্ধ কনটেন্ট শীঘ্রই আসছে, ইন শা আল্লাহ।", "en": "We are continuously adding carefully researched articles. More beneficial content is coming soon, In Sha Allah.", "ar": "نواصل إضافة مقالات علمية موثقة ومراجعة بعناية. المزيد من المحتوى النافع قادم قريبًا، إن شاء الله."}, "notice_growing_cta": {"bn": "জ্ঞানভাণ্ডার দেখুন", "en": "Explore Knowledge", "ar": "استكشف المعرفة"}, "kprog_title": {"bn": "জ্ঞানভাণ্ডারের অগ্রগতি", "en": "Knowledge Library Progress", "ar": "تقدم مكتبة المعرفة"}, "kprog_complete_suffix": {"bn": "সম্পন্ন", "en": "Library Complete", "ar": "اكتمال المكتبة"}, "kprog_published": {"bn": "প্রকাশিত", "en": "Published", "ar": "منشورة"}, "kprog_pending": {"bn": "শীঘ্রই আসছে", "en": "Coming Soon", "ar": "قريبًا"}, "kprog_total": {"bn": "মোট পরিকল্পিত", "en": "Total Planned", "ar": "الإجمالي المخطط له"}, "k_disclaimer_text": {"bn": "এই নিবন্ধগুলো কুরআন ও নির্ভরযোগ্য ইসলামী সূত্রের আলোকে শিক্ষামূলকভাবে প্রস্তুত করা হয়েছে। যেখানে ফিকহি মতভেদ রয়েছে, তা যথাসম্ভব স্পষ্টভাবে উল্লেখ করা হয়েছে। ব্যক্তিগত ফতোয়া বা জটিল শরয়ি বিষয়ে যোগ্য আলেমের পরামর্শ নিন।", "en": "These articles are prepared for educational purposes in light of the Qur'an and reliable Islamic sources. Where genuine scholarly differences exist, they are identified where appropriate. For personal fatwas or complex legal matters, consult a qualified scholar.", "ar": "أُعدّت هذه المقالات لأغراض تعليمية في ضوء القرآن والمصادر الإسلامية الموثوقة. وعند وجود اختلاف معتبر بين العلماء، يُشار إليه بقدر الإمكان. وفي مسائل الفتوى الشخصية أو الأحكام المعقدة، يُرجى الرجوع إلى عالم مؤهل."}, "scholarly_difference_h": {"bn": "আলেমদের মতামতে পার্থক্য", "en": "Scholarly Difference", "ar": "اختلاف العلماء"}};
const I18N_T2 = {"dua_search": {"bn": "দোয়া খুঁজুন: যেমন সফর, ঋণ, রোগ", "en": "Search duas: travel, debt, illness", "ar": "ابحث عن دعاء"}, "dua_meaning": {"bn": "অর্থ:", "en": "Meaning:", "ar": ""}, "dua_say": {"bn": "উচ্চারণ:", "en": "Say:", "ar": ""}, "all_categories": {"bn": "সব বিভাগ", "en": "ALL", "ar": "الكل"}, "hadith_loading": {"bn": "হাদীস লোড হচ্ছে (যাচাইকৃত সোর্স থেকে)…", "en": "Loading hadith (from verified sources)…", "ar": "جارٍ تحميل الحديث (من مصادر موثقة)…"}, "hadith_load_fail": {"bn": "হাদীস এই মুহূর্তে লোড করা যাচ্ছে না।", "en": "Hadith could not be loaded right now.", "ar": "تعذّر تحميل الحديث حاليًا."}, "retry": {"bn": "আবার চেষ্টা করুন", "en": "Retry", "ar": "إعادة المحاولة"}, "bn_translation_soon": {"bn": "বাংলা অনুবাদ শীঘ্রই যুক্ত হবে (সোর্সে এখনো উপলব্ধ নয়)", "en": "Bangla translation coming soon (not yet available in source)", "ar": "الترجمة البنغالية قريبًا (غير متوفرة بعد في المصدر)"}, "book_label": {"bn": "কিতাব", "en": "Book", "ar": "كتاب"}, "hadith_label": {"bn": "হাদীস", "en": "Hadith", "ar": "حديث"}, "bookmark_updated": {"bn": "বুকমার্ক আপডেট হয়েছে", "en": "Bookmark updated", "ar": "تم تحديث الحفظ"}, "copied": {"bn": "কপি করা হয়েছে", "en": "Copied", "ar": "تم النسخ"}, "no_verified_hadith": {"bn": "এই বিভাগে এখনো যাচাইকৃত হাদীস যুক্ত হয়নি — শীঘ্রই আসছে", "en": "No verified hadith added to this category yet — coming soon", "ar": "لم تُضَف أحاديث موثقة لهذه الفئة بعد — قريبًا"}, "dua_loading": {"bn": "দোয়া লোড হচ্ছে…", "en": "Loading duas…", "ar": "جارٍ تحميل الأدعية…"}, "dua_load_fail": {"bn": "দোয়া এই মুহূর্তে লোড করা যাচ্ছে না।", "en": "Dua could not be loaded right now.", "ar": "تعذّر تحميل الدعاء حاليًا."}, "no_dua_yet": {"bn": "এই বিভাগে এখনো দোয়া পাওয়া যায়নি", "en": "No dua found in this category yet", "ar": "لا توجد أدعية في هذه الفئة بعد"}, "source_label": {"bn": "উৎস", "en": "Source", "ar": "المصدر"}, "times_suffix": {"bn": "বার", "en": "times", "ar": "مرة"}, "read_biography": {"bn": "জীবনী পড়ুন", "en": "Read Biography", "ar": "اقرأ السيرة"}, "no_saved_prophets": {"bn": "এখনো কোনো নবীর জীবনী সংরক্ষণ করা হয়নি। যেকোনো জীবনীতে", "en": "No prophet biographies saved yet. Press", "ar": "لم يتم حفظ أي سيرة نبي بعد. اضغط"}, "no_prophets_found": {"bn": "কোনো নবী পাওয়া যায়নি। ভিন্ন নাম দিয়ে খুঁজুন।", "en": "No prophets found. Try a different name.", "ar": "لم يتم العثور على أنبياء. جرّب اسمًا آخر."}, "ayah_load_fail": {"bn": "আয়াত এই মুহূর্তে লোড করা যাচ্ছে না।", "en": "Ayah could not be loaded right now.", "ar": "تعذّر تحميل الآية حاليًا."}, "copied_to_clipboard": {"bn": "ক্লিপবোর্ডে কপি হয়েছে", "en": "Copied to clipboard", "ar": "تم النسخ إلى الحافظة"}, "share_copy_failed": {"bn": "শেয়ার/কপি করা যায়নি", "en": "Could not share/copy", "ar": "تعذّرت المشاركة/النسخ"}, "link_copied": {"bn": "লিংক কপি করা হয়েছে", "en": "Link copied", "ar": "تم نسخ الرابط"}, "copy_failed": {"bn": "কপি করা যায়নি", "en": "Could not copy", "ar": "تعذّر النسخ"}, "bookmarked": {"bn": "বুকমার্ক করা হয়েছে", "en": "Bookmarked", "ar": "تم الحفظ"}, "bookmark_removed": {"bn": "বুকমার্ক সরানো হয়েছে", "en": "Bookmark removed", "ar": "تمت إزالة الحفظ"}, "today_knowledge": {"bn": "আজকের জ্ঞান", "en": "Today's Knowledge", "ar": "معرفة اليوم"}, "read": {"bn": "পড়ুন", "en": "Read", "ar": "اقرأ"}, "learn_step_by_step": {"bn": "ইসলাম শিখুন ধাপে ধাপে", "en": "Learn Islam Step by Step", "ar": "تعلّم الإسلام خطوة بخطوة"}, "beginner": {"bn": "সূচনা (Beginner)", "en": "Beginner", "ar": "مبتدئ"}, "intermediate": {"bn": "মধ্যম (Intermediate)", "en": "Intermediate", "ar": "متوسط"}, "advanced": {"bn": "উচ্চতর (Advanced)", "en": "Advanced", "ar": "متقدم"}, "diff_beginner": {"bn": "সূচনা", "en": "Beginner", "ar": "مبتدئ"}, "diff_intermediate": {"bn": "মধ্যম", "en": "Intermediate", "ar": "متوسط"}, "diff_advanced": {"bn": "উচ্চতর", "en": "Advanced", "ar": "متقدم"}, "popular_topics": {"bn": "জনপ্রিয় বিষয়", "en": "Popular Topics", "ar": "مواضيع شائعة"}, "all_topics": {"bn": "সকল বিভাগ", "en": "All Categories", "ar": "جميع الفئات"}, "no_topics_found": {"bn": "কোনো বিষয় পাওয়া যায়নি", "en": "No topics found", "ar": "لم يتم العثور على مواضيع"}, "topic_search_ph": {"bn": "বিষয় খুঁজুন...", "en": "Search topics...", "ar": "ابحث عن موضوع..."}, "articles_suffix": {"bn": "টি নিবন্ধ", "en": "articles", "ar": "مقالات"}, "coming_soon_suffix": {"bn": "টি শীঘ্রই আসছে", "en": "coming soon", "ar": "قريبًا"}, "knowledge_library": {"bn": "জ্ঞান ভাণ্ডার", "en": "Knowledge Library", "ar": "مكتبة المعرفة"}, "toggle_sound_on": {"bn": "সাউন্ড চালু", "en": "Sound on", "ar": "الصوت مفعّل"}, "toggle_sound_off": {"bn": "সাউন্ড বন্ধ", "en": "Sound off", "ar": "الصوت متوقف"}, "toggle_vibrate_on": {"bn": "ভাইব্রেশন চালু", "en": "Vibration on", "ar": "الاهتزاز مفعّل"}, "toggle_vibrate_off": {"bn": "ভাইব্রেশন বন্ধ", "en": "Vibration off", "ar": "الاهتزاز متوقف"}, "goal_completed": {"bn": "লক্ষ্য সম্পন্ন হয়েছে!", "en": "Goal completed!", "ar": "تم إنجاز الهدف!"}, "count_reset": {"bn": "গণনা রিসেট হয়েছে", "en": "Count reset", "ar": "تمت إعادة تعيين العدّ"}, "contact_empty_msg": {"bn": "অনুগ্রহ করে আপনার বার্তা লিখুন।", "en": "Please write your message.", "ar": "يرجى كتابة رسالتك."}, "contact_empty_name": {"bn": "অনুগ্রহ করে আপনার নাম লিখুন।", "en": "Please enter your name.", "ar": "يرجى إدخال اسمك."}, "contact_invalid_email": {"bn": "অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।", "en": "Please enter a valid email address.", "ar": "يرجى إدخال بريد إلكتروني صحيح."}, "wa_ready": {"bn": "WhatsApp-এ বার্তা পাঠানোর জন্য প্রস্তুত", "en": "Ready to send your message on WhatsApp", "ar": "جاهز لإرسال رسالتك عبر واتساب"}, "type_quran": {"bn": "কুরআন", "en": "Quran", "ar": "القرآن"}, "type_hadith": {"bn": "হাদীস", "en": "Hadith", "ar": "الحديث"}, "type_dua": {"bn": "দোয়া", "en": "Dua", "ar": "الدعاء"}, "type_history": {"bn": "ইতিহাস", "en": "History", "ar": "التاريخ"}, "type_prophet": {"bn": "নবী", "en": "Prophet", "ar": "نبي"}, "type_knowledge": {"bn": "জ্ঞান", "en": "Knowledge", "ar": "معرفة"}, "type_knowledge_article": {"bn": "জ্ঞান নিবন্ধ", "en": "Knowledge Article", "ar": "مقال معرفي"}, "type_names99": {"bn": "৯৯ নাম", "en": "99 Names", "ar": "الأسماء الحسنى"}, "related_hadith_suffix": {"bn": "সংক্রান্ত হাদীস", "en": "related hadith", "ar": "أحاديث متعلقة"}, "verified_dua_from": {"bn": "থেকে যাচাইকৃত দোয়া সংকলন", "en": "— verified dua collection from Hisn al-Muslim", "ar": "— مجموعة أدعية موثقة من حصن المسلم"}, "ayah_suffix": {"bn": "আয়াত", "en": "ayahs", "ar": "آية"}, "kh_islam_iman": {"bn": "ইসলাম কী ও ঈমান কী?", "en": "What is Islam and What is Iman?", "ar": "ما هو الإسلام وما هو الإيمان؟"}, "kh_salah_word": {"bn": "নামাজ", "en": "Prayer", "ar": "الصلاة"}, "kh_sawm_word": {"bn": "রোজা", "en": "Fasting", "ar": "الصيام"}, "kh_5pillars": {"bn": "ইসলামের ৫টি স্তম্ভ", "en": "The 5 Pillars of Islam", "ar": "أركان الإسلام الخمسة"}, "kh_tawheed_word": {"bn": "তাওহীদ", "en": "Tawheed", "ar": "التوحيد"}, "kh_sunnah_seerah": {"bn": "সুন্নাহ ও সীরাত", "en": "Sunnah & Seerah", "ar": "السنة والسيرة"}, "kh_akhlaq_word": {"bn": "আখলাক", "en": "Akhlaq (Character)", "ar": "الأخلاق"}, "kh_akhirah_dua": {"bn": "আখিরাত ও দোয়া", "en": "The Hereafter & Dua", "ar": "الآخرة والدعاء"}, "kh_detailed_aqeedah": {"bn": "বিস্তারিত আকীদা", "en": "Detailed Aqeedah", "ar": "العقيدة المفصّلة"}, "kh_fiqh_halal_haram": {"bn": "ফিকহ (হালাল-হারাম)", "en": "Fiqh (Halal & Haram)", "ar": "الفقه (الحلال والحرام)"}, "kh_seerah_history": {"bn": "সীরাত ও ইসলামি ইতিহাস", "en": "Seerah & Islamic History", "ar": "السيرة والتاريخ الإسلامي"}, "surah_loaded_toast": {"bn": "সূরা {name} লোড হয়েছে", "en": "Surah {name} loaded", "ar": "تم تحميل سورة {name}"}, "quran_text_loading": {"bn": "কুরআন টেক্সট লোড হচ্ছে (Al Quran Cloud API থেকে যাচাইকৃত সোর্স)…", "en": "Loading Quran text (from Al Quran Cloud API, a verified source)…", "ar": "جارٍ تحميل نص القرآن (من Al Quran Cloud API، مصدر موثّق)…"}, "quran_text_fail": {"bn": "কুরআন টেক্সট এই মুহূর্তে লোড করা যাচ্ছে না (নেটওয়ার্ক সমস্যা)। কিছুক্ষণ পর আবার চেষ্টা করুন।", "en": "The Quran text could not be loaded right now (network issue). Please try again shortly.", "ar": "تعذّر تحميل نص القرآن حاليًا (مشكلة في الشبكة). يرجى المحاولة مرة أخرى بعد قليل."}, "verified_source_tag": {"bn": "উৎস উল্লেখিত", "en": "SOURCE CITED", "ar": "المصدر مذكور"}, "quran_source_line": {"bn": "উৎস: আরবি — কিং ফাহাদ কুরআন প্রিন্টিং কমপ্লেক্স (উসমানী রসম) • ইংরেজি — Saheeh International • বাংলা — মুহিউদ্দীন খান, সরবরাহকারী: Al Quran Cloud API (api.alquran.cloud)", "en": "Source: Arabic — King Fahad Quran Printing Complex (Uthmani script) • English — Saheeh International • Bangla — Muhiuddin Khan, supplied by Al Quran Cloud API (api.alquran.cloud)", "ar": "المصدر: العربية — مجمع الملك فهد لطباعة المصحف (الرسم العثماني) • الإنجليزية — صحيح إنترناشونال • البنغالية — محي الدين خان، عبر Al Quran Cloud API (api.alquran.cloud)"}, "audio_load_fail": {"bn": "অডিও লোড করা যায়নি", "en": "Could not load audio", "ar": "تعذّر تحميل الصوت"}, "ayah_of": {"bn": "আয়াত", "en": "Ayah", "ar": "آية"}, "source_land_of_islam": {"bn": "সূত্র: Al Quran Cloud (King Fahad Quran Complex Uthmani script) — Land of Islam", "en": "Source: Al Quran Cloud (King Fahad Quran Complex Uthmani script) — Land of Islam", "ar": "المصدر: Al Quran Cloud (الرسم العثماني، مجمع الملك فهد) — أرض الإسلام"}, "source_land_of_islam2": {"bn": "সূত্র: Al Quran Cloud — Land of Islam", "en": "Source: Al Quran Cloud — Land of Islam", "ar": "المصدر: Al Quran Cloud — أرض الإسلام"}, "no_surah_found": {"bn": "কোনো সূরা পাওয়া যায়নি", "en": "No Surah found", "ar": "لم يتم العثور على سورة"}, "meccan": {"bn": "মক্কী", "en": "Meccan", "ar": "مكية"}, "medinan": {"bn": "মাদানী", "en": "Medinan", "ar": "مدنية"}, "copied_to_clipboard2": {"bn": "কপি করা হয়েছে", "en": "Copied to clipboard", "ar": "تم النسخ إلى الحافظة"}, "names_all": {"bn": "সব", "en": "All", "ar": "الكل"}, "names_favorites": {"bn": "প্রিয়", "en": "Favorites", "ar": "المفضلة"}, "names_saved_count": {"bn": "টি সংরক্ষিত নাম", "en": "saved names", "ar": "اسمًا محفوظًا"}, "names_found_count": {"bn": "টি নাম পাওয়া গেছে", "en": "names found", "ar": "اسمًا تم العثور عليه"}, "load_more_names": {"bn": "আরও নাম দেখুন", "en": "Load more names", "ar": "عرض المزيد من الأسماء"}, "view_details": {"bn": "বিস্তারিত দেখুন", "en": "View Details", "ar": "عرض التفاصيل"}, "listen_pronunciation": {"bn": "উচ্চারণ শুনুন", "en": "Listen to pronunciation", "ar": "استمع للنطق"}, "share_this_name": {"bn": "এই নামটি শেয়ার করুন", "en": "Share this name", "ar": "شارك هذا الاسم"}, "audio_not_supported": {"bn": "এই ডিভাইসে অডিও উচ্চারণ সমর্থিত নয়", "en": "Audio pronunciation is not supported on this device", "ar": "النطق الصوتي غير مدعوم على هذا الجهاز"}, "audio_play_issue": {"bn": "অডিও চালাতে সমস্যা হয়েছে", "en": "There was a problem playing the audio", "ar": "حدثت مشكلة في تشغيل الصوت"}, "nm_source_ref": {"bn": "সোর্স / রেফারেন্স", "en": "Source / Reference", "ar": "المصدر / المرجع"}, "nm_source_note": {"bn": "ইসলামিক তথ্যের নির্ভুলতা যাচাই করা হয়েছে প্রচলিত ও গৃহীত সূত্র অনুযায়ী; কোনো হাদীস নম্বর বা আয়াত রেফারেন্স কল্পনাপ্রসূতভাবে যুক্ত করা হয়নি।", "en": "The accuracy of this Islamic information has been verified against widely accepted sources; no hadith number or ayah reference has been fabricated.", "ar": "تم التحقق من دقة هذه المعلومات الإسلامية وفق مصادر معتمدة وموثوقة؛ ولم تُختلق أي أرقام أحاديث أو مراجع آيات."}, "cat_mercy": {"bn": "রহমত ও দয়া", "en": "Mercy & Compassion", "ar": "الرحمة والرأفة"}, "cat_forgiveness": {"bn": "ক্ষমা", "en": "Forgiveness", "ar": "المغفرة"}, "cat_knowledge": {"bn": "জ্ঞান ও প্রজ্ঞা", "en": "Knowledge & Wisdom", "ar": "العلم والحكمة"}, "cat_power": {"bn": "শক্তি ও মহিমা", "en": "Power & Majesty", "ar": "القوة والعظمة"}, "cat_creation": {"bn": "সৃষ্টি", "en": "Creation", "ar": "الخلق"}, "cat_provision": {"bn": "রিযিক", "en": "Provision", "ar": "الرزق"}, "cat_protection": {"bn": "হেফাজত", "en": "Protection", "ar": "الحماية"}, "cat_justice": {"bn": "ন্যায়বিচার", "en": "Justice", "ar": "العدل"}, "cat_guidance": {"bn": "হিদায়াত", "en": "Guidance", "ar": "الهداية"}, "ka_bookmark": {"bn": "বুকমার্ক", "en": "Bookmark", "ar": "حفظ"}, "ka_share": {"bn": "শেয়ার", "en": "Share", "ar": "مشاركة"}, "ka_copy": {"bn": "কপি", "en": "Copy", "ar": "نسخ"}, "ka_font_size": {"bn": "ফন্ট সাইজ", "en": "Font Size", "ar": "حجم الخط"}, "ka_dark_mode": {"bn": "ডার্ক মোড", "en": "Dark Mode", "ar": "الوضع الداكن"}, "ka_report": {"bn": "রিপোর্ট করুন", "en": "Report", "ar": "إبلاغ"}, "ka_in_light_quran": {"bn": "কুরআনের আলোকে", "en": "In Light of the Quran", "ar": "في ضوء القرآن"}, "ka_in_light_hadith": {"bn": "হাদিসের আলোকে", "en": "In Light of Hadith", "ar": "في ضوء الحديث"}, "ka_understand_simply": {"bn": "সহজভাবে বুঝুন", "en": "Understand It Simply", "ar": "افهمها ببساطة"}, "ka_key_lessons": {"bn": "মূল শিক্ষা", "en": "Key Lessons", "ar": "الدروس الأساسية"}, "ka_how_to_practice": {"bn": "বাস্তব জীবনে কীভাবে আমল করবেন", "en": "How to Practice in Daily Life", "ar": "كيف تطبقها في حياتك اليومية"}, "ka_scholarly_diff": {"bn": "আলেমদের মতামতে পার্থক্য", "en": "Difference in Scholarly Opinion", "ar": "اختلاف آراء العلماء"}, "ka_agreed_on": {"bn": "ঐকমত্যের বিষয়:", "en": "Point of consensus:", "ar": "محل الاتفاق:"}, "ka_differ_on": {"bn": "মতভেদের বিষয়:", "en": "Point of difference:", "ar": "محل الاختلاف:"}, "ka_related_content": {"bn": "সম্পর্কিত কন্টেন্ট", "en": "Related Content", "ar": "محتوى ذو صلة"}, "ka_read_surah": {"bn": "পড়ুন", "en": "Read Surah", "ar": "اقرأ سورة"}, "ka_see_more_hadith": {"bn": "আরও হাদিস দেখুন", "en": "See More Hadith", "ar": "عرض المزيد من الأحاديث"}, "ka_related_dua": {"bn": "সম্পর্কিত দোয়া", "en": "Related Dua", "ar": "دعاء ذو صلة"}, "ka_names99_link": {"bn": "আল্লাহর ৯৯ নাম", "en": "99 Names of Allah", "ar": "أسماء الله الحسنى"}, "ka_history_link": {"bn": "ইসলামের ইতিহাস", "en": "Islamic History", "ar": "التاريخ الإسلامي"}, "ka_take_quiz": {"bn": "সংশ্লিষ্ট কুইজ দিন", "en": "Take the Related Quiz", "ar": "أجرِ الاختبار ذا الصلة"}, "ka_more_in_category": {"bn": "এই বিভাগের আরও নিবন্ধ", "en": "More Articles in This Category", "ar": "مزيد من المقالات في هذه الفئة"}, "ka_sources_refs": {"bn": "সোর্স ও রেফারেন্স", "en": "SOURCES & REFERENCES", "ar": "المصادر والمراجع"}, "ka_quran_label": {"bn": "কুরআন:", "en": "Quran:", "ar": "القرآن:"}, "ka_hadith_label": {"bn": "হাদিস:", "en": "Hadith:", "ar": "الحديث:"}, "ka_source_colon": {"bn": "উৎস:", "en": "Source:", "ar": "المصدر:"}, "ka_sources_verified_note": {"bn": "সংশ্লিষ্ট কুরআন, হাদিস ও স্কলারলি সূত্রের বিপরীতে সোর্সসমূহ যাচাই করা হয়েছে।", "en": "Sources verified against the referenced Quran, Hadith and scholarly sources.", "ar": "تم التحقق من المصادر بمقارنتها بالآيات القرآنية والأحاديث والمصادر العلمية المرجعية."}, "ka_report_error": {"bn": "কোনো ভুল চোখে পড়লে রিপোর্ট করুন", "en": "If you notice an error, report it", "ar": "إذا لاحظت خطأً، أبلغ عنه"}, "bukhari_name": {"bn": "সহিহ আল-বুখারি", "en": "Sahih al-Bukhari", "ar": "صحيح البخاري"}, "abudawud_name": {"bn": "সুনান আবু দাউদ", "en": "Sunan Abu Dawud", "ar": "سنن أبي داود"}, "hadith_no": {"bn": "হাদিস নং", "en": "Hadith no.", "ar": "رقم الحديث"}, "ka_in_brief": {"bn": "সংক্ষেপে", "en": "In Brief", "ar": "باختصار"}, "article_copied": {"bn": "নিবন্ধ কপি করা হয়েছে", "en": "Article copied", "ar": "تم نسخ المقال"}, "report_submitted": {"bn": "রিপোর্ট জমা নেওয়া হয়েছে — ধন্যবাদ! আমরা শীঘ্রই পর্যালোচনা করব।", "en": "Your report has been submitted — thank you! We'll review it soon.", "ar": "تم إرسال بلاغك — شكرًا لك! سنراجعه قريبًا."}};
const I18N_SURAH_TAG = {"মক্কী": {"en": "Meccan", "ar": "مكية"}, "মাদানী": {"en": "Medinan", "ar": "مدنية"}};
const I18N_HADITH_CATS = {"ঈমান ও নিয়ত": {"en": "Faith & Intention", "ar": "الإيمان والنية"}, "নামাজ": {"en": "Prayer", "ar": "الصلاة"}, "রোজা": {"en": "Fasting", "ar": "الصيام"}, "যাকাত": {"en": "Zakat", "ar": "الزكاة"}};
const I18N_HADITH_LABELS = {"সহীহ বুখারী, হাদীস ১ (কিতাবুল ওয়াহী)": {"en": "Sahih al-Bukhari, Hadith 1 (Book of Revelation)", "ar": "صحيح البخاري، حديث ١ (كتاب بدء الوحي)"}, "সুনান আবু দাউদ, কিতাবুস সালাত (নামাজ অধ্যায়ের প্রথম হাদীস)": {"en": "Sunan Abu Dawud, Book of Prayer (first hadith of the prayer chapter)", "ar": "سنن أبي داود، كتاب الصلاة (أول حديث في باب الصلاة)"}, "সুনান আবু দাউদ, কিতাবুস সিয়াম (রোজা অধ্যায়ের প্রথম হাদীস)": {"en": "Sunan Abu Dawud, Book of Fasting (first hadith of the fasting chapter)", "ar": "سنن أبي داود، كتاب الصيام (أول حديث في باب الصيام)"}, "সুনান আবু দাউদ, কিতাবুয যাকাত (যাকাত অধ্যায়ের প্রথম হাদীস)": {"en": "Sunan Abu Dawud, Book of Zakat (first hadith of the zakat chapter)", "ar": "سنن أبي داود، كتاب الزكاة (أول حديث في باب الزكاة)"}};
const I18N_DUA_CATS = {"ঘুমানোর": {"en": "Before sleep", "ar": "النوم"}, "সকাল-সন্ধ্যা": {"en": "Morning & evening", "ar": "الصباح والمساء"}, "ঘুম থেকে ওঠার": {"en": "Waking up", "ar": "الاستيقاظ"}, "নামাজের": {"en": "Prayer", "ar": "الصلاة"}, "নামাজের পরের": {"en": "After prayer", "ar": "بعد الصلاة"}, "কুনুত ও ইস্তিখারার": {"en": "Night prayer & istikhara", "ar": "الوتر والاستخارة"}, "ওজু ও পবিত্রতার": {"en": "Wudu & purity", "ar": "الوضوء والطهارة"}, "আজান ও মসজিদের": {"en": "Adhan & mosque", "ar": "الأذان والمسجد"}, "ঘর ও পোশাকের": {"en": "Home & clothes", "ar": "المنزل واللباس"}, "খাবারের": {"en": "Food", "ar": "الطعام"}, "রোজা ও চাঁদের": {"en": "Fasting & new moon", "ar": "الصيام والهلال"}, "বিপদের": {"en": "Distress", "ar": "الشدائد"}, "রিজিক ও ঋণের": {"en": "Provision & debt", "ar": "الرزق والدين"}, "ক্ষমা চাওয়ার": {"en": "Forgiveness", "ar": "الاستغفار"}, "আশ্রয় ও হেফাজতের": {"en": "Protection", "ar": "التعوذ والحفظ"}, "অসুস্থতার": {"en": "Illness", "ar": "المرض والرقية"}, "পরিবারের": {"en": "Family", "ar": "الأسرة"}, "সফরের": {"en": "Travel", "ar": "السفر"}, "আচার-ব্যবহারের": {"en": "Manners", "ar": "الآداب"}, "বৃষ্টি ও প্রকৃতির": {"en": "Rain & nature", "ar": "المطر والطبيعة"}, "জানাজা ও কবরের": {"en": "Funeral & graves", "ar": "الجنازة والقبور"}, "হজ ও কুরবানির": {"en": "Hajj & sacrifice", "ar": "الحج والأضحية"}, "কুরআনের দোয়া": {"en": "Duas of the Quran", "ar": "أدعية القرآن"}, "সব কল্যাণের": {"en": "Duas of the Prophet ﷺ", "ar": "أدعية نبوية جامعة"}, "যিকির ও তাসবীহ": {"en": "Dhikr", "ar": "الذكر والتسبيح"}};
const I18N_HISTORY = [{"en": {"year": "570 CE (approx., the Year of the Elephant)", "title": "Birth of the Messenger of Allah ﷺ", "desc": "He was born in Makkah, in Banu Hashim, after the death of his father Abdullah. Seerah scholars differ on the exact date. Source: seerah works (Ibn Hisham; Safiur Rahman Mubarakpuri's Ar-Raheeq al-Makhtum)."}, "ar": {"year": "٥٧٠م تقريبًا (عام الفيل)", "title": "مولد رسول الله ﷺ", "desc": "وُلد في مكة، من بني هاشم، بعد وفاة والده عبد الله. اختلف علماء السيرة في التاريخ الدقيق. المصدر: كتب السيرة (ابن هشام؛ الرحيق المختوم لصفي الرحمن المباركفوري)."}}, {"en": {"year": "610 CE (age 40)", "title": "The First Revelation", "desc": "While meditating in the cave of Hira near Makkah, the angel Jibreel brought the first verses of Surah Al-Alaq — the start of prophethood. Source: Sahih al-Bukhari, Hadith 3 (Book of Revelation); Ibn Hisham."}, "ar": {"year": "٦١٠م (في الأربعين من عمره)", "title": "نزول الوحي الأول", "desc": "أثناء تعبده في غار حراء قرب مكة، نزل جبريل عليه السلام بأوائل آيات سورة العلق — بداية النبوة. المصدر: صحيح البخاري، حديث ٣ (كتاب بدء الوحي)؛ ابن هشام."}}, {"en": {"year": "622 CE (1 AH)", "title": "The Hijrah (Migration)", "desc": "Facing persecution in Makkah, the Prophet ﷺ and his companions migrated to Yathrib (later called Madinah). The Islamic (Hijri) calendar begins from this event. Source: seerah works; Sahih al-Bukhari, chapters on Hijrah."}, "ar": {"year": "٦٢٢م (١ هـ)", "title": "الهجرة", "desc": "أمام الاضطهاد في مكة، هاجر النبي ﷺ وأصحابه إلى يثرب (التي سُمّيت لاحقًا المدينة). ومن هذا الحدث بدأ التقويم الهجري. المصدر: كتب السيرة؛ صحيح البخاري، أبواب الهجرة."}}, {"en": {"year": "2 AH (624 CE)", "title": "The Battle of Badr", "desc": "The first major military confrontation between the Muslims and the Quraysh of Makkah, fought at Badr and ending in a Muslim victory. The Quran mentions this battle (Surah Aal-e-Imran 3:123). Source: Ibn Hisham; Sahih al-Bukhari."}, "ar": {"year": "٢ هـ (٦٢٤م)", "title": "غزوة بدر", "desc": "أول مواجهة عسكرية كبرى بين المسلمين وقريش، وقعت في بدر وانتهت بانتصار المسلمين. ذكر القرآن هذه الغزوة (آل عمران ٣:١٢٣). المصدر: ابن هشام؛ صحيح البخاري."}}, {"en": {"year": "3 AH (625 CE)", "title": "The Battle of Uhud", "desc": "The second major battle with the Quraysh, fought near Mount Uhud by Madinah, where early success was followed by setbacks due to a tactical error. The Quran draws lessons from this battle (Surah Aal-e-Imran 3:121-179). Source: Ibn Hisham."}, "ar": {"year": "٣ هـ (٦٢٥م)", "title": "غزوة أُحد", "desc": "المعركة الكبرى الثانية مع قريش، وقعت قرب جبل أحد بالمدينة، وشهدت نجاحًا مبدئيًا ثم انتكاسة بسبب خطأ تكتيكي. استخلص القرآن منها دروسًا (آل عمران ٣:١٢١-١٧٩). المصدر: ابن هشام."}}, {"en": {"year": "5 AH (627 CE)", "title": "The Battle of the Trench (Al-Ahzab)", "desc": "On the advice of Salman al-Farisi (RA), a defensive trench was dug to protect Madinah, which foiled the combined enemy forces. The Quran refers to this event in Surah Al-Ahzab. Source: Ibn Hisham."}, "ar": {"year": "٥ هـ (٦٢٧م)", "title": "غزوة الخندق (الأحزاب)", "desc": "بمشورة سلمان الفارسي رضي الله عنه، حُفر خندق دفاعي لحماية المدينة، ما أفشل قوات الأحزاب المتحالفة. أشار القرآن لهذا الحدث في سورة الأحزاب. المصدر: ابن هشام."}}, {"en": {"year": "6 AH (628 CE)", "title": "The Treaty of Hudaybiyyah", "desc": "A ten-year peace treaty with the Quraysh of Makkah that initially seemed unfavourable to the Muslims but later opened the way for the spread of Islam. The Quran calls it a 'clear victory' (Surah Al-Fath 48:1). Source: Sahih al-Bukhari, Hadith 2731-32; Ibn Hisham."}, "ar": {"year": "٦ هـ (٦٢٨م)", "title": "صلح الحديبية", "desc": "معاهدة سلام لعشر سنوات مع قريش بدت في ظاهرها غير مواتية للمسلمين، لكنها مهّدت لاحقًا لانتشار الإسلام. سمّاه القرآن 'فتحًا مبينًا' (الفتح ٤٨:١). المصدر: صحيح البخاري، حديث ٢٧٣١-٣٢؛ ابن هشام."}}, {"en": {"year": "8 AH (630 CE)", "title": "The Conquest of Makkah", "desc": "After the Quraysh broke the treaty, the Prophet ﷺ conquered Makkah almost without bloodshed and declared a general amnesty; the Kaaba was cleared of idols. Source: Sahih al-Bukhari; Ibn Hisham."}, "ar": {"year": "٨ هـ (٦٣٠م)", "title": "فتح مكة", "desc": "بعد نقض قريش للمعاهدة، فتح النبي ﷺ مكة دون إراقة دماء تقريبًا وأعلن عفوًا عامًا؛ وطُهّرت الكعبة من الأصنام. المصدر: صحيح البخاري؛ ابن هشام."}}, {"en": {"year": "11-40 AH", "title": "The Era of the Rightly-Guided Caliphs", "desc": "After the Prophet's ﷺ passing, Abu Bakr, Umar, Uthman and Ali (RA) successively served as caliph — this period is known in Sunni tradition as the era of the 'Rashidun', the rightly-guided caliphate. Source: Tarikh al-Tabari; Al-Bidayah wan-Nihayah (Ibn Kathir)."}, "ar": {"year": "١١-٤٠ هـ", "title": "عصر الخلفاء الراشدين", "desc": "بعد وفاة النبي ﷺ، تولى الخلافة تباعًا أبو بكر وعمر وعثمان وعلي رضي الله عنهم — وتُعرف هذه الحقبة في التراث السني بعصر الخلافة الراشدة. المصدر: تاريخ الطبري؛ البداية والنهاية لابن كثير."}}];
const I18N_KNOWLEDGE_CATS = {"aqeedah": {"en": {"title": "Aqeedah", "desc": "An introduction to the core principles of Islamic belief."}, "ar": {"title": "العقيدة", "desc": "مدخل إلى أصول الاعتقاد الإسلامي."}}, "salah": {"en": {"title": "Salah", "desc": "The rules, importance and etiquette of prayer."}, "ar": {"title": "الصلاة", "desc": "أحكام الصلاة وأهميتها وآدابها."}}, "sawm": {"en": {"title": "Sawm", "desc": "The rulings and virtues of fasting."}, "ar": {"title": "الصيام", "desc": "أحكام الصيام وفضائله."}}, "zakat": {"en": {"title": "Zakat", "desc": "The rights of wealth and the rules of zakat."}, "ar": {"title": "الزكاة", "desc": "حق المال وأحكام الزكاة."}}, "hajj": {"en": {"title": "Hajj", "desc": "The steps and significance of Hajj."}, "ar": {"title": "الحج", "desc": "خطوات الحج ومكانته."}}, "adab": {"en": {"title": "Islamic Etiquette", "desc": "Islamic manners for everyday life."}, "ar": {"title": "الآداب الإسلامية", "desc": "الآداب الإسلامية في الحياة اليومية."}}, "halal": {"en": {"title": "Halal & Haram", "desc": "Basic guidance on what is lawful and unlawful."}, "ar": {"title": "الحلال والحرام", "desc": "إرشادات أساسية حول الحلال والحرام."}}, "seerah": {"en": {"title": "Seerah", "desc": "Lessons from the biography of the Messenger of Allah ﷺ."}, "ar": {"title": "السيرة", "desc": "دروس من سيرة رسول الله ﷺ."}}, "akhlaq": {"en": {"title": "Islamic Ethics", "desc": "Character-building and social responsibility."}, "ar": {"title": "الأخلاق الإسلامية", "desc": "بناء الشخصية والمسؤولية الاجتماعية."}}, "family": {"en": {"title": "Family & Society", "desc": "Family bonds and social teachings."}, "ar": {"title": "الأسرة والمجتمع", "desc": "الروابط الأسرية والتعاليم الاجتماعية."}}, "daily": {"en": {"title": "Daily Practice", "desc": "Guidance for everyday Islamic living."}, "ar": {"title": "العبادات اليومية", "desc": "إرشادات للحياة الإسلامية اليومية."}}, "dhikr": {"en": {"title": "Dhikr & Dua", "desc": "The importance of remembering Allah and supplication."}, "ar": {"title": "الذكر والدعاء", "desc": "أهمية ذكر الله والدعاء."}}};
const I18N_KNOWLEDGE_ARTICLES = {}, I18N_PROPHETS = {}; // filled by assets/data/translations.js
const I18N_PROPHET_HADITHNOTE = {"en": "This biography is based strictly on the Quran. Specific hadith references will be added later, subject to verification.", "ar": "هذه السيرة مبنية حصريًا على القرآن. ستُضاف مراجع حديثية محددة لاحقًا بعد التحقق."};
const I18N_PROPHET_SOURCES = {"en": ["Quran — Al Quran Cloud API", "Quran-based summary prepared by the site's editorial team"], "ar": ["القرآن الكريم — Al Quran Cloud API", "ملخص قرآني أعده فريق تحرير الموقع"]};
const I18N_QUIZ_Q = [{"en": {"q": "How many pillars (arkan) does Islam have?", "opts": ["3", "4", "5", "6"], "explanation": "Islam has five pillars — Shahadah (testimony), Salat (prayer), Sawm (fasting), Zakat, and Hajj. These are considered the foundation of a Muslim's life.", "source": "A well-known hadith narrated in Sahih al-Bukhari and Sahih Muslim (on the five pillars of Islam)", "hint": "Count Shahadah, Salat, Sawm, Zakat and Hajj — five items."}, "ar": {"q": "كم عدد أركان الإسلام؟", "opts": ["٣", "٤", "٥", "٦"], "explanation": "للإسلام خمسة أركان — الشهادة، والصلاة، والصوم، والزكاة، والحج. وتُعد هذه الأركان أساس حياة المسلم.", "source": "حديث مشهور رواه البخاري ومسلم (في أركان الإسلام الخمسة)", "hint": "عدّ الشهادة والصلاة والصوم والزكاة والحج — خمسة أمور."}}, {"en": {"q": "How many Surahs are there in the Quran in total?", "opts": ["100", "110", "114", "120"], "explanation": "The Holy Quran contains a total of 114 Surahs, divided into Meccan and Medinan chapters.", "source": "The Holy Quran — general structural information", "hint": "The number is more than 100 and less than 120."}, "ar": {"q": "كم عدد سور القرآن الكريم؟", "opts": ["١٠٠", "١١٠", "١١٤", "١٢٠"], "explanation": "يحتوي القرآن الكريم على ١١٤ سورة إجمالًا، مقسّمة إلى مكية ومدنية.", "source": "القرآن الكريم — معلومات هيكلية عامة", "hint": "العدد أكبر من ١٠٠ وأقل من ١٢٠."}}, {"en": {"q": "In which month is Sawm (fasting) observed?", "opts": ["Shawwal", "Ramadan", "Rajab", "Sha'ban"], "explanation": "Obligatory fasting is observed in the month of Ramadan on the Hijri calendar, one of the five pillars of Islam.", "source": "Quran, Surah Al-Baqarah — verses on the rulings of fasting (2:183-185)", "hint": "The Quran was revealed in this very month."}, "ar": {"q": "في أي شهر يُصام رمضان؟", "opts": ["شوال", "رمضان", "رجب", "شعبان"], "explanation": "يُفرض الصيام في شهر رمضان من التقويم الهجري، وهو أحد أركان الإسلام الخمسة.", "source": "القرآن، سورة البقرة — آيات أحكام الصيام (٢:١٨٣-١٨٥)", "hint": "في هذا الشهر نزل القرآن."}}, {"en": {"q": "In which city was the Messenger of Allah ﷺ born?", "opts": ["Madinah", "Ta'if", "Makkah", "Jerusalem"], "explanation": "The Prophet Muhammad ﷺ was born in the city of Makkah, historically around 570 CE (before the Hijrah).", "source": "Seerah literature — the widely accepted historical account", "hint": "The Holy Kaaba is located in this city."}, "ar": {"q": "في أي مدينة وُلد رسول الله ﷺ؟", "opts": ["المدينة", "الطائف", "مكة", "القدس"], "explanation": "وُلد النبي محمد ﷺ في مكة المكرمة، تاريخيًا حوالي عام ٥٧٠م (قبل الهجرة).", "source": "كتب السيرة — الرواية التاريخية المتفق عليها عمومًا", "hint": "في هذه المدينة تقع الكعبة المشرّفة."}}, {"en": {"q": "In which month is Hajj performed?", "opts": ["Muharram", "Dhul-Hijjah", "Ramadan", "Shawwal"], "explanation": "Hajj is performed in Dhul-Hijjah, the last month of the Hijri year, specifically between the 8th and 13th days.", "source": "The Quran and Islamic Shariah — general knowledge on the rulings of Hajj", "hint": "It is the last month of the Hijri year."}, "ar": {"q": "في أي شهر يُؤدَّى الحج؟", "opts": ["محرم", "ذو الحجة", "رمضان", "شوال"], "explanation": "يُؤدَّى الحج في ذي الحجة، آخر أشهر السنة الهجرية، تحديدًا بين اليوم الثامن والثالث عشر.", "source": "القرآن والشريعة الإسلامية — معلومات عامة عن أحكام الحج", "hint": "إنه آخر أشهر السنة الهجرية."}}, {"en": {"q": "Which is the first pillar of Islam?", "opts": ["Salat", "Shahadah", "Zakat", "Sawm"], "explanation": "Shahadah — bearing witness to the Oneness of Allah and the prophethood of Muhammad ﷺ — is the first and foundational pillar of Islam, through which a person enters Islam.", "source": "A well-known hadith narrated in Sahih al-Bukhari and Sahih Muslim (on the five pillars of Islam)", "hint": "It is the pillar of bearing witness with the tongue and the heart."}, "ar": {"q": "ما هو الركن الأول من أركان الإسلام؟", "opts": ["الصلاة", "الشهادة", "الزكاة", "الصوم"], "explanation": "الشهادة — أي الشهادة بتوحيد الله ونبوة محمد ﷺ — هي الركن الأول والأساسي في الإسلام، ومنها يدخل المرء في الإسلام.", "source": "حديث مشهور رواه البخاري ومسلم (في أركان الإسلام الخمسة)", "hint": "هو ركن الشهادة باللسان والقلب."}}, {"en": {"q": "Which is the longest Surah in the Quran?", "opts": ["Al-Baqarah", "An-Nisa", "Al-Kahf", "Ya-Sin"], "explanation": "Surah Al-Baqarah (with 286 verses) is the longest Surah in the Holy Quran, and the second Surah overall.", "source": "The Holy Quran — general structural information", "hint": "The Surah is named after an animal, connected to the history of the Children of Israel."}, "ar": {"q": "ما هي أطول سورة في القرآن الكريم؟", "opts": ["البقرة", "النساء", "الكهف", "يس"], "explanation": "سورة البقرة (٢٨٦ آية) هي أطول سورة في القرآن الكريم، وثاني سورة فيه.", "source": "القرآن الكريم — معلومات هيكلية عامة", "hint": "اسم السورة اسم حيوان، مرتبط بتاريخ بني إسرائيل."}}];
const I18N_QUIZ_CAT_DESC = {"quran": {"en": "Test your knowledge of the Holy Quran", "ar": "اختبر معرفتك بالقرآن الكريم"}, "seerah": {"en": "Questions from the biography of the Messenger of Allah ﷺ", "ar": "أسئلة من سيرة رسول الله ﷺ"}, "knowledge": {"en": "The basic pillars and rulings of Islam", "ar": "أركان الإسلام وأحكامه الأساسية"}, "ramadan": {"en": "Questions on Ramadan and fasting", "ar": "أسئلة عن رمضان والصيام"}, "mixed": {"en": "Mixed questions from all categories", "ar": "أسئلة متنوعة من جميع الفئات"}, "hadith": {"en": "Verified hadith-based questions coming soon", "ar": "أسئلة موثقة من الحديث قريبًا"}, "history": {"en": "History-based questions coming soon", "ar": "أسئلة تاريخية قريبًا"}, "prophets": {"en": "Coming soon — see the detailed biography section", "ar": "قريبًا — راجع قسم السِّيَر التفصيلي"}, "sahabah": {"en": "Coming soon", "ar": "قريبًا"}, "asma": {"en": "A separate quiz is available in the 99 Names section", "ar": "يتوفر اختبار مستقل في قسم الأسماء الحسنى"}, "dua": {"en": "Coming soon", "ar": "قريبًا"}};
const I18N_QUIZ_DIFF_DESC = {"beginner": {"name": "Beginner", "en": "Beginner", "ar_name": "مبتدئ", "desc_en": "Basic knowledge of Islam", "desc_ar": "معرفة أساسية بالإسلام"}, "intermediate": {"name": "Intermediate", "en": "Intermediate", "ar_name": "متوسط", "desc_en": "Broader knowledge of Quran, Hadith and Seerah", "desc_ar": "معرفة أوسع بالقرآن والحديث والسيرة"}, "advanced": {"name": "Advanced", "en": "Advanced", "ar_name": "متقدم", "desc_en": "Detailed Islamic knowledge", "desc_ar": "معرفة إسلامية تفصيلية"}, "expert": {"name": "Expert", "en": "Expert", "ar_name": "خبير", "desc_en": "Challenging, reference-based questions", "desc_ar": "أسئلة صعبة قائمة على مراجع"}};
const I18N_QUIZ_MODES = {"learning": {"name_en": "Learning Mode", "name_ar": "وضع التعلّم", "desc_en": "No time limit — see the explanation and source after every answer", "desc_ar": "بلا حد زمني — اطّلع على الشرح والمصدر بعد كل إجابة"}, "timed": {"name_en": "Timed Challenge", "name_ar": "تحدي الوقت", "desc_en": "Answer each question within the given time", "desc_ar": "أجب عن كل سؤال ضمن الوقت المحدد"}, "speed": {"name_en": "Speed Mode", "name_ar": "وضع السرعة", "desc_en": "10 seconds per question — bonus XP for fast correct answers", "desc_ar": "١٠ ثوانٍ لكل سؤال — نقاط خبرة إضافية للإجابات السريعة الصحيحة"}, "survival": {"name_en": "Survival Mode", "name_ar": "وضع البقاء", "desc_en": "Start with 3 lives — the game ends after 3 wrong answers", "desc_ar": "ابدأ بثلاث محاولات — تنتهي اللعبة بعد ٣ إجابات خاطئة"}, "perfect": {"name_en": "Perfect Mode", "name_ar": "الوضع المثالي", "desc_en": "One wrong answer ends the run — aim for a flawless score", "desc_ar": "إجابة خاطئة واحدة تنهي الجولة — اهدف لعلامة كاملة"}};
const I18N_QUIZ_ACHV = {"first_step": {"name_en": "First Step", "name_ar": "الخطوة الأولى", "desc_en": "Complete your first quiz", "desc_ar": "أكمل أول اختبار لك"}, "quran_explorer": {"name_en": "Quran Explorer", "name_ar": "مستكشف القرآن", "desc_en": "Complete one quiz in the Quran category", "desc_ar": "أكمل اختبارًا واحدًا في فئة القرآن"}, "knowledge_seeker": {"name_en": "Knowledge Seeker", "name_ar": "طالب المعرفة", "desc_en": "Answer a total of 50 questions", "desc_ar": "أجب عن ٥٠ سؤالًا إجمالًا"}, "perfect_score": {"name_en": "Perfect Score", "name_ar": "العلامة الكاملة", "desc_en": "Score 100% on any quiz", "desc_ar": "احصل على ١٠٠٪ في أي اختبار"}, "streak_7": {"name_en": "7-Day Streak", "name_ar": "سلسلة ٧ أيام", "desc_en": "Complete the daily challenge for 7 consecutive days", "desc_ar": "أكمل التحدي اليومي لسبعة أيام متتالية"}, "quiz_master": {"name_en": "Quiz Master", "name_ar": "سيد الاختبارات", "desc_en": "Complete a total of 10 quizzes", "desc_ar": "أكمل ١٠ اختبارات إجمالًا"}, "mistake_fixer": {"name_en": "Review Champion", "name_ar": "بطل المراجعة", "desc_en": "Practice reviewing wrong answers once", "desc_ar": "راجع الإجابات الخاطئة مرة واحدة"}, "daily_learner": {"name_en": "Daily Learner", "name_ar": "المتعلّم اليومي", "desc_en": "Complete 3 daily challenges", "desc_ar": "أكمل ٣ تحديات يومية"}};
const I18N_NAMES_CAT_KEY = {"mercy": "cat_mercy", "forgiveness": "cat_forgiveness", "knowledge": "cat_knowledge", "power": "cat_power", "creation": "cat_creation", "provision": "cat_provision", "protection": "cat_protection", "justice": "cat_justice", "guidance": "cat_guidance"};
/* ============================================================
   I18N ENGINE — LAND OF ISLAM (bn default / en / ar with RTL)
   All translation data is declared above (I18N_UI, I18N_T2, etc.)
=============================================================== */
let LANG = 'bn';
try{ LANG = localStorage.getItem('loi_lang') || 'bn'; }catch(e){}

const LOI_FONT_MAP = {
  bn: "'Anek Bangla','Noto Naskh Arabic',system-ui,sans-serif",
  en: "'Anek Bangla',system-ui,sans-serif",
  ar: "'Noto Naskh Arabic','Anek Bangla',serif"
};
const LOI_TITLE_MAP = {
  bn: "LAND OF ISLAM — শিখুন • বাঁচুন • ছড়িয়ে দিন",
  en: "LAND OF ISLAM — Learn • Live • Share",
  ar: "أرض الإسلام — تعلّم • عِش • شارك"
};

function t(key){
  /* OFFLINE / PWA SYSTEM: also check window.I18N_OFFLINE (defined in
     offline-manager.js) so new offline-UI strings translate the same
     way as every existing string, without duplicating I18N_UI/I18N_T2. */
  const row = (I18N_UI && I18N_UI[key]) || (I18N_T2 && I18N_T2[key]) || (window.I18N_OFFLINE && window.I18N_OFFLINE[key]);
  if(!row) return key;
  return row[LANG] || row.bn || key;
}
window.t = t;

/* Pick a localized field off a data item that already carries
   bn/en/ar (or bn/en only) variants — falls back gracefully so
   nothing ever renders blank. */
function L(item, field){
  if(!item) return '';
  const key = field + (LANG === 'bn' ? '' : '_' + LANG);
  if(item[key] !== undefined) return item[key];
  if(item[field] !== undefined) return item[field];
  return '';
}
window.L = L;

/* Look up a translated row from one of the I18N_* maps keyed by
   the original Bangla string (used for small fixed vocab like
   surah tags, hadith categories, dua categories). */
function LMap(map, bnValue){
  const row = map && map[bnValue];
  if(!row) return bnValue;
  return row[LANG] || bnValue;
}
window.LMap = LMap;

/* ============================================================
   GLOBAL SHARE ENGINE — LAND OF ISLAM
   One reusable, trilingual, Web-Share-API-powered share pipeline
   used by every Share button across the site (Quran, Hadith,
   Prophets, Knowledge, 99 Names, Quiz, Search, Bookmarks, etc.)
   Nothing about layout, design or existing features is touched —
   this only upgrades what happens when a Share button is pressed.
=============================================================== */
const WEBSITE_URL = (window.LOI_ENV && window.LOI_ENV.SITE_URL) || 'https://land-of-islam.netlify.app';

const LOI_SHARE_FOOTER_LABEL = {
  bn: "🌐 আরও জানতে ভিজিট করুন:",
  en: "🌐 Read more on Land of Islam:",
  ar: "🌐 اقرأ المزيد على أرض الإسلام:"
};
const LOI_SHARE_EXPLORE_LINE = {
  bn: "🤲 প্রামাণ্য ইসলামের ইতিহাস, কুরআন, হাদীস ও শিক্ষামূলক রিসোর্স জানুন।",
  en: "🤲 Explore authentic Islamic history, Qur'an, Hadith, and educational resources.",
  ar: "🤲 اكتشف التاريخ الإسلامي الأصيل والقرآن والحديث والموارد التعليمية."
};
const LOI_SHARE_DIVIDER = "━━━━━━━━━━━━━━━━━━━━";
const LOI_SHARE_PREVIEW_LIMIT = 260;

/* Strip anything unsafe/odd from user-facing share text: collapse
   stray control characters, normalise line breaks, and hard-trim
   so no broken URL or runaway string can ever be shared. */
function loiSanitizeShareText(str){
  if(str===undefined || str===null) return '';
  return String(str)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'')
    .replace(/\r\n/g,'\n')
    .trim();
}

/* Shorten long body text to a clean preview so long articles/ayahs
   don't produce an unwieldy share message — always ends on a full
   word, never mid-sentence, and only when the text is actually long. */
function loiPreview(str, limit){
  const clean = loiSanitizeShareText(str);
  limit = limit || LOI_SHARE_PREVIEW_LIMIT;
  if(clean.length <= limit) return clean;
  const cut = clean.slice(0, limit);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 40 ? cut.slice(0, lastSpace) : cut).trim() + '…';
}

/* Compose the final, beautifully formatted, trilingual share
   message for ANY piece of content on the site. Always ends with
   the website link so every share drives people back to the site. */
function loiBuildShareMessage(title, body){
  const lang = (LOI_SHARE_FOOTER_LABEL[LANG]) ? LANG : 'bn';
  const cleanTitle = loiSanitizeShareText(title);
  const cleanBody = loiPreview(body);
  const footerLabel = LOI_SHARE_FOOTER_LABEL[lang];
  const exploreLine = LOI_SHARE_EXPLORE_LINE[lang];
  const lines = [];
  lines.push(LOI_SHARE_DIVIDER);
  if(cleanTitle) lines.push(`📖 ${cleanTitle}`);
  if(cleanBody){ lines.push(''); lines.push(cleanBody); }
  lines.push('');
  lines.push(LOI_SHARE_DIVIDER);
  lines.push(footerLabel);
  lines.push(WEBSITE_URL);
  lines.push('');
  lines.push(exploreLine);
  lines.push(LOI_SHARE_DIVIDER);
  return lines.join('\n');
}

/* THE single global share function every Share button on the
   website should call. Tries the native Web Share API first
   (WhatsApp, Messenger, Telegram, X, LinkedIn, Email, SMS, etc.
   all pick this up automatically on supporting devices/browsers),
   and gracefully falls back to copying the same formatted message
   to the clipboard everywhere else — never throws, never breaks
   the page, and always keeps full UTF-8 support for bn/en/ar. */
async function loiShare(title, body, opts){
  opts = opts || {};
  const message = loiBuildShareMessage(title, body);
  if(!message){ return; }
  if(navigator.share){
    try{
      await navigator.share({ title: loiSanitizeShareText(title) || 'Land of Islam', text: message });
      return;
    }catch(e){
      /* user cancelled the native share sheet, or it's unsupported
         for this payload — fall through to the clipboard fallback */
      if(e && e.name==='AbortError') return;
    }
  }
  try{
    await navigator.clipboard.writeText(message);
    showToast(t('link_copied'));
  }catch(e){
    showToast(t('share_copy_failed'));
  }
}
window.loiShare = loiShare;
window.WEBSITE_URL = WEBSITE_URL;

function applyStaticI18n(){
  document.documentElement.setAttribute('lang', LANG);
  document.documentElement.setAttribute('dir', LANG === 'ar' ? 'rtl' : 'ltr');
  document.body.setAttribute('data-lang', LANG);
  document.body.style.fontFamily = LOI_FONT_MAP[LANG];
  document.title = LOI_TITLE_MAP[LANG];

  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if(el.hasAttribute('data-i18n-html')) el.innerHTML = val;
    else el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>{
    el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el=>{
    el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el=>{
    el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
  });
  document.querySelectorAll('.lang-switch button').forEach(b=>{
    b.classList.toggle('active', b.dataset.lang === LANG);
  });
}

/* Re-invoke every dynamic renderer so JS-generated content picks
   up the new language too. Every call is guarded: sections render
   lazily / in sequence as the script initializes, so early calls
   (before a function exists yet) are simply skipped and the
   *initial* render (later in this same script) already uses the
   restored LANG value from the start — this function only matters
   for *switching* language after the page has fully loaded. */
function refreshDynamicSections(){
  try{ renderSurahList(document.getElementById('surahSearch').value||''); }catch(e){}
  try{ renderReader(); }catch(e){}
  try{ renderHadithPills(); renderHadithGrid(); }catch(e){}
  try{ renderDuaPills(); renderDuaGrid(); }catch(e){}
  try{ renderHistoryTimeline(); }catch(e){}
  try{ renderProphetsGrid(); }catch(e){}
  try{ if(typeof pmCurrentId!=='undefined' && pmCurrentId && prophetModalEl.classList.contains('open')) openProphetModal(pmCurrentId); }catch(e){}
  try{ renderKnowledgeRoot(); renderKProgress(); }catch(e){}
  try{ renderNamesFilterPills(); }catch(e){}
  try{ renderNamesGrid(); }catch(e){}
  try{ renderNameOfDay(); }catch(e){}
  try{ if(typeof nmCurrentId!=='undefined' && nmCurrentId && nameModalEl.classList.contains('open')) openNameModal(nmCurrentId); }catch(e){}
  try{ window.qaRenderDashboard && window.qaRenderDashboard(); }catch(e){}
  try{ SEARCH_INDEX = buildSearchIndex(); }catch(e){}
}

function applyLanguage(lang, opts){
  opts = opts || {};
  LANG = lang;
  try{ localStorage.setItem('loi_lang', lang); }catch(e){}
  applyStaticI18n();
  refreshDynamicSections();
  loadTranslations();
  if(!opts.silent){
    showToast(lang==='bn' ? t('toast_lang_bn') : lang==='en' ? t('toast_lang_en') : t('toast_lang_ar'));
  }
}
window.applyLanguage = applyLanguage;
// The English and Arabic article texts are large, so Bangla readers do not download them.
let translationsAsked = false;
function loadTranslations(){
  if(LANG === 'bn' || translationsAsked) return;
  translationsAsked = true;
  const s = document.createElement('script');
  s.src = '/assets/data/translations.js';
  s.onload = () => refreshDynamicSections();
  s.onerror = () => { translationsAsked = false; s.remove(); };
  document.head.appendChild(s);
}
applyStaticI18n(); // apply restored/default language to static markup immediately
loadTranslations();

/* ---------- ADAPTIVE PERFORMANCE DETECTION ---------- */
/* Reduces heavy 3D/particle effects on low-end devices & small screens
   while keeping the premium visual experience everywhere else. */
const prefersReducedMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const isLowEndDevice = (navigator.hardwareConcurrency && navigator.hardwareConcurrency<=4) ||
                        (navigator.deviceMemory && navigator.deviceMemory<=4);
function isSmallScreen(){return innerWidth<=480;}

/* Heavy glass-card backdrop-filter blur is expensive to composite when many
   cards are on screen at once (e.g. the 99 Names grid). On small or
   low-power devices we drop the blur and fall back to a solid translucent
   panel — same premium glass look, far lighter to render. */
function applyPerfMode(){
  const lite = prefersReducedMotion || isLowEndDevice || isSmallScreen();
  document.documentElement.classList.toggle('perf-lite', lite);
}
applyPerfMode();
window.addEventListener('resize', applyPerfMode, {passive:true});

/* ---------- HEADER / SCROLL PROGRESS / NAV ACTIVE ---------- */
const header=document.getElementById('header');
const scrollbar=document.getElementById('scrollbar');
const toTopBtn=document.getElementById('toTop');
const navLinks=document.querySelectorAll('.main-links a');
const sections=document.querySelectorAll('section[id]');

window.addEventListener('scroll',()=>{
  header.classList.toggle('scrolled',window.scrollY>40);
  toTopBtn.classList.toggle('show',window.scrollY>500);
  const h=document.documentElement.scrollHeight-innerHeight;
  scrollbar.style.width=(window.scrollY/h*100)+'%';

},{passive:true});

toTopBtn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

/* ---------- MOBILE DRAWER ---------- */
const drawer=document.getElementById('drawer');
document.getElementById('hamburger').addEventListener('click',()=>drawer.classList.add('open'));
document.getElementById('closeDrawer').addEventListener('click',()=>drawer.classList.remove('open'));
drawer.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>drawer.classList.remove('open')));

/* ---------- THEME TOGGLE ---------- */
const themeBtn=document.getElementById('themeBtn');
function setTheme(t){
  document.documentElement.setAttribute('data-theme',t);
  themeBtn.innerHTML=t==='light'?'<svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M4.4 4.4l1.7 1.7M17.9 17.9l1.7 1.7M2.5 12h2.4M19.1 12h2.4M4.4 19.6l1.7-1.7M17.9 6.1l1.7-1.7"/></svg>':'<svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.2A8.5 8.5 0 1 1 9.8 4 6.8 6.8 0 0 0 20 14.2Z"/></svg>';
  try{localStorage.setItem('loi_theme',t);}catch(e){}
}
let savedTheme='light';
try{savedTheme=localStorage.getItem('loi_theme')||'light';}catch(e){}
setTheme(savedTheme);
themeBtn.addEventListener('click',()=>{
  setTheme(document.documentElement.getAttribute('data-theme')==='light'?'dark':'light');
});

/* ---------- LANGUAGE SWITCH (full i18n engine) ---------- */
document.querySelectorAll('.lang-switch button').forEach(btn=>{
  btn.addEventListener('click',()=>{
    if(btn.dataset.lang===LANG) return;
    applyLanguage(btn.dataset.lang);
  });
});

/* ---------- TOAST ---------- */
function showToast(msg){
  const wrap=document.getElementById('toastWrap');
  const t=document.createElement('div');
  t.className='toast';
  t.textContent=msg;
  wrap.appendChild(t);
  requestAnimationFrame(()=>t.classList.add('show'));
  setTimeout(()=>{t.classList.remove('show');setTimeout(()=>t.remove(),400);},2200);
}

/* ---------- REVEAL ON SCROLL (self-healing, mobile & fast-scroll safe) ----------
   Root cause of the old bug: a single IntersectionObserver threshold of 0.12
   requires 12% of an element's OWN height to be on-screen before it reveals.
   For tall elements (grids, timelines, long cards) that are bigger than
   ~8x the viewport height, that ratio can mathematically never be reached —
   so the element's opacity:0 state simply never clears and only the section
   background is left visible. Fast/fling scrolling on mobile made this worse
   by skipping the intermediate frames the old single-threshold check relied on.

   Fix: trigger reveal the instant ANY part of the element enters the viewport
   (threshold 0), bias the trigger slightly early with rootMargin, and layer in
   several independent, additive safety nets. The 'in' class is ONLY ever ADDED,
   never removed, so once visible an element can never be hidden again. */
(function(){
  const REVEAL_SEL='.reveal';

  document.querySelectorAll('section .container > *, .section-head, .tasbih-wrap').forEach(el=>{
    if(!el.classList.contains('reveal')) el.classList.add('reveal');
  });

  function reveal(el){
    if(!el.classList.contains('in')) el.classList.add('in');
  }

  const reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // No IntersectionObserver support, or reduced-motion requested: skip the
  // animation system entirely and show everything immediately.
  if(reduceMotion || !('IntersectionObserver' in window)){
    document.querySelectorAll(REVEAL_SEL).forEach(reveal);
    return;
  }

  try{
    const io=new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting || entry.intersectionRatio>0){
          reveal(entry.target);
          io.unobserve(entry.target);
        }
      });
    },{threshold:[0,0.01,0.12],rootMargin:'0px 0px -5% 0px'});

    function observeAll(){
      document.querySelectorAll(REVEAL_SEL+':not(.in)').forEach(el=>io.observe(el));
    }
    observeAll();

    // Safety net #1: any .reveal element added later (dynamic tabs/search/grids)
    // gets picked up and observed automatically — it will still reveal once,
    // permanently, exactly like the elements present at page load.
    if('MutationObserver' in window){
      const mo=new MutationObserver(()=>observeAll());
      mo.observe(document.body,{childList:true,subtree:true});
    }

    // Safety net #2: rAF-throttled scan on scroll/resize. Catches anything an
    // observer could ever miss — huge instant jumps (anchor links), momentum
    // flings on mobile, or browsers that throttle IO callbacks in background tabs.
    let ticking=false;
    function scan(){
      ticking=false;
      const vh=innerHeight;
      document.querySelectorAll(REVEAL_SEL+':not(.in)').forEach(el=>{
        const r=el.getBoundingClientRect();
        if(r.top<vh && r.bottom>0) reveal(el);
      });
    }
    function requestScan(){ if(!ticking){ ticking=true; requestAnimationFrame(scan); } }
    window.addEventListener('scroll',requestScan,{passive:true});
    window.addEventListener('resize',requestScan,{passive:true});
    requestScan();

    // Safety net #3: hard timeout fallback. If an observer ever silently fails
    // on a particular device, nothing stays stuck invisible for more than 3s.
    setTimeout(()=>{ document.querySelectorAll(REVEAL_SEL+':not(.in)').forEach(reveal); },3000);
  }catch(err){
    // If anything above throws, fail open: show all content rather than hide it.
    console.error('Reveal system error, showing all content:',err);
    document.querySelectorAll(REVEAL_SEL).forEach(reveal);
  }
})();

/* ============================================================
   DEMO DATA — clearly placeholder / sample content
=============================================================== */

const SURAHS=[
 {n:1,ar:"سُورَةُ ٱلْفَاتِحَةِ",en:"Al-Faatiha",bn:"আল-ফাতিহা",ayahs:7,tag:"মক্কী"},
 {n:2,ar:"سُورَةُ البَقَرَةِ",en:"Al-Baqara",bn:"আল-বাকারা",ayahs:286,tag:"মাদানী"},
 {n:3,ar:"سُورَةُ آلِ عِمۡرَانَ",en:"Aal-i-Imraan",bn:"আলে ইমরান",ayahs:200,tag:"মাদানী"},
 {n:4,ar:"سُورَةُ النِّسَاءِ",en:"An-Nisaa",bn:"আন-নিসা",ayahs:176,tag:"মাদানী"},
 {n:5,ar:"سُورَةُ المَائـِدَةِ",en:"Al-Maaida",bn:"আল-মায়িদা",ayahs:120,tag:"মাদানী"},
 {n:6,ar:"سُورَةُ الأَنۡعَامِ",en:"Al-An'aam",bn:"আল-আনআম",ayahs:165,tag:"মক্কী"},
 {n:7,ar:"سُورَةُ الأَعۡرَافِ",en:"Al-A'raaf",bn:"আল-আরাফ",ayahs:206,tag:"মক্কী"},
 {n:8,ar:"سُورَةُ الأَنفَالِ",en:"Al-Anfaal",bn:"আল-আনফাল",ayahs:75,tag:"মাদানী"},
 {n:9,ar:"سُورَةُ التَّوۡبَةِ",en:"At-Tawba",bn:"আত-তাওবা",ayahs:129,tag:"মাদানী"},
 {n:10,ar:"سُورَةُ يُونُسَ",en:"Yunus",bn:"ইউনুস",ayahs:109,tag:"মক্কী"},
 {n:11,ar:"سُورَةُ هُودٍ",en:"Hud",bn:"হুদ",ayahs:123,tag:"মক্কী"},
 {n:12,ar:"سُورَةُ يُوسُفَ",en:"Yusuf",bn:"ইউসুফ",ayahs:111,tag:"মক্কী"},
 {n:13,ar:"سُورَةُ الرَّعۡدِ",en:"Ar-Ra'd",bn:"আর-রা'দ",ayahs:43,tag:"মাদানী"},
 {n:14,ar:"سُورَةُ إِبۡرَاهِيمَ",en:"Ibrahim",bn:"ইব্রাহীম",ayahs:52,tag:"মক্কী"},
 {n:15,ar:"سُورَةُ الحِجۡرِ",en:"Al-Hijr",bn:"আল-হিজর",ayahs:99,tag:"মক্কী"},
 {n:16,ar:"سُورَةُ النَّحۡلِ",en:"An-Nahl",bn:"আন-নাহল",ayahs:128,tag:"মক্কী"},
 {n:17,ar:"سُورَةُ الإِسۡرَاءِ",en:"Al-Israa",bn:"বনী ইসরাঈল (আল-ইসরা)",ayahs:111,tag:"মক্কী"},
 {n:18,ar:"سُورَةُ الكَهۡفِ",en:"Al-Kahf",bn:"আল-কাহফ",ayahs:110,tag:"মক্কী"},
 {n:19,ar:"سُورَةُ مَرۡيَمَ",en:"Maryam",bn:"মারইয়াম",ayahs:98,tag:"মক্কী"},
 {n:20,ar:"سُورَةُ طه",en:"Taa-Haa",bn:"ত্বা-হা",ayahs:135,tag:"মক্কী"},
 {n:21,ar:"سُورَةُ الأَنبِيَاءِ",en:"Al-Anbiyaa",bn:"আল-আম্বিয়া",ayahs:112,tag:"মক্কী"},
 {n:22,ar:"سُورَةُ الحَجِّ",en:"Al-Hajj",bn:"আল-হাজ্জ",ayahs:78,tag:"মাদানী"},
 {n:23,ar:"سُورَةُ المُؤۡمِنُونَ",en:"Al-Muminoon",bn:"আল-মু'মিনূন",ayahs:118,tag:"মক্কী"},
 {n:24,ar:"سُورَةُ النُّورِ",en:"An-Noor",bn:"আন-নূর",ayahs:64,tag:"মাদানী"},
 {n:25,ar:"سُورَةُ الفُرۡقَانِ",en:"Al-Furqaan",bn:"আল-ফুরকান",ayahs:77,tag:"মক্কী"},
 {n:26,ar:"سُورَةُ الشُّعَرَاءِ",en:"Ash-Shu'araa",bn:"আশ-শুআরা",ayahs:227,tag:"মক্কী"},
 {n:27,ar:"سُورَةُ النَّمۡلِ",en:"An-Naml",bn:"আন-নামল",ayahs:93,tag:"মক্কী"},
 {n:28,ar:"سُورَةُ القَصَصِ",en:"Al-Qasas",bn:"আল-কাসাস",ayahs:88,tag:"মক্কী"},
 {n:29,ar:"سُورَةُ العَنكَبُوتِ",en:"Al-Ankaboot",bn:"আল-আনকাবূত",ayahs:69,tag:"মক্কী"},
 {n:30,ar:"سُورَةُ الرُّومِ",en:"Ar-Room",bn:"আর-রূম",ayahs:60,tag:"মক্কী"},
 {n:31,ar:"سُورَةُ لُقۡمَانَ",en:"Luqman",bn:"লুকমান",ayahs:34,tag:"মক্কী"},
 {n:32,ar:"سُورَةُ السَّجۡدَةِ",en:"As-Sajda",bn:"আস-সাজদা",ayahs:30,tag:"মক্কী"},
 {n:33,ar:"سُورَةُ الأَحۡزَابِ",en:"Al-Ahzaab",bn:"আল-আহযাব",ayahs:73,tag:"মাদানী"},
 {n:34,ar:"سُورَةُ سَبَإٍ",en:"Saba",bn:"সাবা",ayahs:54,tag:"মক্কী"},
 {n:35,ar:"سُورَةُ فَاطِرٍ",en:"Faatir",bn:"ফাতির",ayahs:45,tag:"মক্কী"},
 {n:36,ar:"سُورَةُ يسٓ",en:"Yaseen",bn:"ইয়া-সীন",ayahs:83,tag:"মক্কী"},
 {n:37,ar:"سُورَةُ الصَّافَّاتِ",en:"As-Saaffaat",bn:"আস-সাফফাত",ayahs:182,tag:"মক্কী"},
 {n:38,ar:"سُورَةُ صٓ",en:"Saad",bn:"সোয়াদ",ayahs:88,tag:"মক্কী"},
 {n:39,ar:"سُورَةُ الزُّمَرِ",en:"Az-Zumar",bn:"আয-যুমার",ayahs:75,tag:"মক্কী"},
 {n:40,ar:"سُورَةُ غَافِرٍ",en:"Ghafir",bn:"গাফির",ayahs:85,tag:"মক্কী"},
 {n:41,ar:"سُورَةُ فُصِّلَتۡ",en:"Fussilat",bn:"হা-মীম আস-সাজদা (ফুসসিলাত)",ayahs:54,tag:"মক্কী"},
 {n:42,ar:"سُورَةُ الشُّورَىٰ",en:"Ash-Shura",bn:"আশ-শূরা",ayahs:53,tag:"মক্কী"},
 {n:43,ar:"سُورَةُ الزُّخۡرُفِ",en:"Az-Zukhruf",bn:"আয-যুখরুফ",ayahs:89,tag:"মক্কী"},
 {n:44,ar:"سُورَةُ الدُّخَانِ",en:"Ad-Dukhaan",bn:"আদ-দুখান",ayahs:59,tag:"মক্কী"},
 {n:45,ar:"سُورَةُ الجَاثِيَةِ",en:"Al-Jaathiya",bn:"আল-জাসিয়া",ayahs:37,tag:"মক্কী"},
 {n:46,ar:"سُورَةُ الأَحۡقَافِ",en:"Al-Ahqaf",bn:"আল-আহকাফ",ayahs:35,tag:"মক্কী"},
 {n:47,ar:"سُورَةُ مُحَمَّدٍ",en:"Muhammad",bn:"মুহাম্মাদ",ayahs:38,tag:"মাদানী"},
 {n:48,ar:"سُورَةُ الفَتۡحِ",en:"Al-Fath",bn:"আল-ফাতহ",ayahs:29,tag:"মাদানী"},
 {n:49,ar:"سُورَةُ الحُجُرَاتِ",en:"Al-Hujuraat",bn:"আল-হুজুরাত",ayahs:18,tag:"মাদানী"},
 {n:50,ar:"سُورَةُ قٓ",en:"Qaaf",bn:"ক্বাফ",ayahs:45,tag:"মক্কী"},
 {n:51,ar:"سُورَةُ الذَّارِيَاتِ",en:"Adh-Dhaariyat",bn:"আয-যারিয়াত",ayahs:60,tag:"মক্কী"},
 {n:52,ar:"سُورَةُ الطُّورِ",en:"At-Tur",bn:"আত-তূর",ayahs:49,tag:"মক্কী"},
 {n:53,ar:"سُورَةُ النَّجۡمِ",en:"An-Najm",bn:"আন-নাজম",ayahs:62,tag:"মক্কী"},
 {n:54,ar:"سُورَةُ القَمَرِ",en:"Al-Qamar",bn:"আল-কামার",ayahs:55,tag:"মক্কী"},
 {n:55,ar:"سُورَةُ الرَّحۡمَٰن",en:"Ar-Rahmaan",bn:"আর-রাহমান",ayahs:78,tag:"মাদানী"},
 {n:56,ar:"سُورَةُ الوَاقِعَةِ",en:"Al-Waaqia",bn:"আল-ওয়াকিয়া",ayahs:96,tag:"মক্কী"},
 {n:57,ar:"سُورَةُ الحَدِيدِ",en:"Al-Hadid",bn:"আল-হাদীদ",ayahs:29,tag:"মাদানী"},
 {n:58,ar:"سُورَةُ المُجَادلَةِ",en:"Al-Mujaadila",bn:"আল-মুজাদালা",ayahs:22,tag:"মাদানী"},
 {n:59,ar:"سُورَةُ الحَشۡرِ",en:"Al-Hashr",bn:"আল-হাশর",ayahs:24,tag:"মাদানী"},
 {n:60,ar:"سُورَةُ المُمۡتَحنَةِ",en:"Al-Mumtahana",bn:"আল-মুমতাহিনা",ayahs:13,tag:"মাদানী"},
 {n:61,ar:"سُورَةُ الصَّفِّ",en:"As-Saff",bn:"আস-সাফ",ayahs:14,tag:"মাদানী"},
 {n:62,ar:"سُورَةُ الجُمُعَةِ",en:"Al-Jumu'a",bn:"আল-জুমুআ",ayahs:11,tag:"মাদানী"},
 {n:63,ar:"سُورَةُ المُنَافِقُونَ",en:"Al-Munaafiqoon",bn:"আল-মুনাফিকূন",ayahs:11,tag:"মাদানী"},
 {n:64,ar:"سُورَةُ التَّغَابُنِ",en:"At-Taghaabun",bn:"আত-তাগাবুন",ayahs:18,tag:"মাদানী"},
 {n:65,ar:"سُورَةُ الطَّلَاقِ",en:"At-Talaaq",bn:"আত-তালাক",ayahs:12,tag:"মাদানী"},
 {n:66,ar:"سُورَةُ التَّحۡرِيمِ",en:"At-Tahrim",bn:"আত-তাহরীম",ayahs:12,tag:"মাদানী"},
 {n:67,ar:"سُورَةُ المُلۡكِ",en:"Al-Mulk",bn:"আল-মুলক",ayahs:30,tag:"মক্কী"},
 {n:68,ar:"سُورَةُ القَلَمِ",en:"Al-Qalam",bn:"আল-কালাম",ayahs:52,tag:"মক্কী"},
 {n:69,ar:"سُورَةُ الحَاقَّةِ",en:"Al-Haaqqa",bn:"আল-হাক্কাহ",ayahs:52,tag:"মক্কী"},
 {n:70,ar:"سُورَةُ المَعَارِجِ",en:"Al-Ma'aarij",bn:"আল-মাআরিজ",ayahs:44,tag:"মক্কী"},
 {n:71,ar:"سُورَةُ نُوحٍ",en:"Nooh",bn:"নূহ",ayahs:28,tag:"মক্কী"},
 {n:72,ar:"سُورَةُ الجِنِّ",en:"Al-Jinn",bn:"আল-জিন্ন",ayahs:28,tag:"মক্কী"},
 {n:73,ar:"سُورَةُ المُزَّمِّلِ",en:"Al-Muzzammil",bn:"আল-মুযযাম্মিল",ayahs:20,tag:"মক্কী"},
 {n:74,ar:"سُورَةُ المُدَّثِّرِ",en:"Al-Muddaththir",bn:"আল-মুদ্দাসসির",ayahs:56,tag:"মক্কী"},
 {n:75,ar:"سُورَةُ القِيَامَةِ",en:"Al-Qiyaama",bn:"আল-কিয়ামাহ",ayahs:40,tag:"মক্কী"},
 {n:76,ar:"سُورَةُ الإِنسَانِ",en:"Al-Insaan",bn:"আল-ইনসান (আদ-দাহর)",ayahs:31,tag:"মাদানী"},
 {n:77,ar:"سُورَةُ المُرۡسَلَاتِ",en:"Al-Mursalaat",bn:"আল-মুরসালাত",ayahs:50,tag:"মক্কী"},
 {n:78,ar:"سُورَةُ النَّبَإِ",en:"An-Naba",bn:"আন-নাবা",ayahs:40,tag:"মক্কী"},
 {n:79,ar:"سُورَةُ النَّازِعَاتِ",en:"An-Naazi'aat",bn:"আন-নাযিআত",ayahs:46,tag:"মক্কী"},
 {n:80,ar:"سُورَةُ عَبَسَ",en:"Abasa",bn:"আবাসা",ayahs:42,tag:"মক্কী"},
 {n:81,ar:"سُورَةُ التَّكۡوِيرِ",en:"At-Takwir",bn:"আত-তাকভীর",ayahs:29,tag:"মক্কী"},
 {n:82,ar:"سُورَةُ الانفِطَارِ",en:"Al-Infitaar",bn:"আল-ইনফিতার",ayahs:19,tag:"মক্কী"},
 {n:83,ar:"سُورَةُ المُطَفِّفِينَ",en:"Al-Mutaffifin",bn:"আল-মুতাফফিফীন",ayahs:36,tag:"মক্কী"},
 {n:84,ar:"سُورَةُ الانشِقَاقِ",en:"Al-Inshiqaaq",bn:"আল-ইনশিকাক",ayahs:25,tag:"মক্কী"},
 {n:85,ar:"سُورَةُ البُرُوجِ",en:"Al-Burooj",bn:"আল-বুরূজ",ayahs:22,tag:"মক্কী"},
 {n:86,ar:"سُورَةُ الطَّارِقِ",en:"At-Taariq",bn:"আত-তারিক",ayahs:17,tag:"মক্কী"},
 {n:87,ar:"سُورَةُ الأَعۡلَىٰ",en:"Al-A'laa",bn:"আল-আ'লা",ayahs:19,tag:"মক্কী"},
 {n:88,ar:"سُورَةُ الغَاشِيَةِ",en:"Al-Ghaashiya",bn:"আল-গাশিয়া",ayahs:26,tag:"মক্কী"},
 {n:89,ar:"سُورَةُ الفَجۡرِ",en:"Al-Fajr",bn:"আল-ফাজর",ayahs:30,tag:"মক্কী"},
 {n:90,ar:"سُورَةُ البَلَدِ",en:"Al-Balad",bn:"আল-বালাদ",ayahs:20,tag:"মক্কী"},
 {n:91,ar:"سُورَةُ الشَّمۡسِ",en:"Ash-Shams",bn:"আশ-শামস",ayahs:15,tag:"মক্কী"},
 {n:92,ar:"سُورَةُ اللَّيۡلِ",en:"Al-Lail",bn:"আল-লাইল",ayahs:21,tag:"মক্কী"},
 {n:93,ar:"سُورَةُ الضُّحَىٰ",en:"Ad-Dhuhaa",bn:"আদ-দুহা",ayahs:11,tag:"মক্কী"},
 {n:94,ar:"سُورَةُ الشَّرۡحِ",en:"Ash-Sharh",bn:"আশ-শারহ",ayahs:8,tag:"মক্কী"},
 {n:95,ar:"سُورَةُ التِّينِ",en:"At-Tin",bn:"আত-তীন",ayahs:8,tag:"মক্কী"},
 {n:96,ar:"سُورَةُ العَلَقِ",en:"Al-Alaq",bn:"আল-আলাক",ayahs:19,tag:"মক্কী"},
 {n:97,ar:"سُورَةُ القَدۡرِ",en:"Al-Qadr",bn:"আল-কদর",ayahs:5,tag:"মক্কী"},
 {n:98,ar:"سُورَةُ البَيِّنَةِ",en:"Al-Bayyina",bn:"আল-বাইয়্যিনা",ayahs:8,tag:"মাদানী"},
 {n:99,ar:"سُورَةُ الزَّلۡزَلَةِ",en:"Az-Zalzala",bn:"আয-যিলযাল",ayahs:8,tag:"মাদানী"},
 {n:100,ar:"سُورَةُ العَادِيَاتِ",en:"Al-Aadiyaat",bn:"আল-আদিয়াত",ayahs:11,tag:"মক্কী"},
 {n:101,ar:"سُورَةُ القَارِعَةِ",en:"Al-Qaari'a",bn:"আল-কারিয়া",ayahs:11,tag:"মক্কী"},
 {n:102,ar:"سُورَةُ التَّكَاثُرِ",en:"At-Takaathur",bn:"আত-তাকাসুর",ayahs:8,tag:"মক্কী"},
 {n:103,ar:"سُورَةُ العَصۡرِ",en:"Al-Asr",bn:"আল-আসর",ayahs:3,tag:"মক্কী"},
 {n:104,ar:"سُورَةُ الهُمَزَةِ",en:"Al-Humaza",bn:"আল-হুমাযা",ayahs:9,tag:"মক্কী"},
 {n:105,ar:"سُورَةُ الفِيلِ",en:"Al-Fil",bn:"আল-ফীল",ayahs:5,tag:"মক্কী"},
 {n:106,ar:"سُورَةُ قُرَيۡشٍ",en:"Quraish",bn:"কুরাইশ",ayahs:4,tag:"মক্কী"},
 {n:107,ar:"سُورَةُ المَاعُونِ",en:"Al-Maa'un",bn:"আল-মাউন",ayahs:7,tag:"মক্কী"},
 {n:108,ar:"سُورَةُ الكَوۡثَرِ",en:"Al-Kawthar",bn:"আল-কাউসার",ayahs:3,tag:"মক্কী"},
 {n:109,ar:"سُورَةُ الكَافِرُونَ",en:"Al-Kaafiroon",bn:"আল-কাফিরুন",ayahs:6,tag:"মক্কী"},
 {n:110,ar:"سُورَةُ النَّصۡرِ",en:"An-Nasr",bn:"আন-নাসর",ayahs:3,tag:"মাদানী"},
 {n:111,ar:"سُورَةُ المَسَدِ",en:"Al-Masad",bn:"আল-মাসাদ",ayahs:5,tag:"মক্কী"},
 {n:112,ar:"سُورَةُ الإِخۡلَاصِ",en:"Al-Ikhlaas",bn:"আল-ইখলাস",ayahs:4,tag:"মক্কী"},
 {n:113,ar:"سُورَةُ الفَلَقِ",en:"Al-Falaq",bn:"আল-ফালাক",ayahs:5,tag:"মক্কী"},
 {n:114,ar:"سُورَةُ النَّاسِ",en:"An-Naas",bn:"আন-নাস",ayahs:6,tag:"মক্কী"}
];

/* ---------- LIVE QURAN DATA (Al Quran Cloud API -- api.alquran.cloud) ----------
   Arabic: quran-uthmani (Ministry of Awqaf, Egypt -- standard Madani Mushaf script)
   English: en.sahih (Saheeh International)
   Bengali: bn.bengali (Muhiuddin Khan)
   No content is generated by AI -- every ayah below is fetched live from the source. */
const AYAH_CACHE={};
/* OFFLINE / PWA SYSTEM: offline-first data resolution, added around the
   original network call without changing this function's name, signature,
   or return shape (any existing caller keeps working unchanged).
   1) in-memory cache  2) IndexedDB (LOIOfflineDB, populated by a previous
   online read or by the Offline Library download)  3) network — and every
   successful network result is written back to IndexedDB for next time.
   If IndexedDB is unavailable for any reason this silently falls back to
   the original network-only behaviour. No Quran text is ever generated —
   only the verified Al Quran Cloud response is ever stored/returned. */
// The source writes the opening Bismillah into ayah 1 of every surah except al-Fatihah (where it is ayah 1)
// and at-Tawbah (which has none). It is shown above the surah instead, so ayah 1 starts where it does in the mushaf.
function withoutBasmala(surahNum,ayahs){
  const first=ayahs[0], text=first&&first.ar?first.ar.replace(/^\uFEFF/,'').trim():'';
  const head=surahNum===1||surahNum===9?null:text.match(/^(?:\S+\s+){4}/);
  const bare=head&&head[0].replace(/[\u0610-\u061A\u0640\u064B-\u065F\u0670\u06D6-\u06ED]/g,'').replace(/\u0671/g,'\u0627').trim().split(/\s+/).join(' ');
  return bare==='بسم الله الرحمن الرحيم' ? [Object.assign({},first,{ar:text.slice(head[0].length)}),...ayahs.slice(1)] : ayahs;
}
async function fetchSurahAyahs(surahNum){
  if(AYAH_CACHE[surahNum]) return AYAH_CACHE[surahNum];
  if(window.LOIOfflineDB){
    try{
      const cached=await window.LOIOfflineDB.getQuranSurah(surahNum);
      if(cached && cached.ayahs && cached.ayahs.length){
        return AYAH_CACHE[surahNum]=withoutBasmala(surahNum,cached.ayahs);
      }
    }catch(e){ /* IndexedDB unavailable — fall through to network */ }
  }
  const eds=['quran-uthmani','en.sahih','bn.bengali'];
  const url='https://api.alquran.cloud/v1/surah/'+surahNum+'/editions/'+eds.join(',');
  const res=await fetch(url);
  if(!res.ok) throw new Error('Quran API error '+res.status);
  const json=await res.json();
  const [ar,en,bn]=json.data;
  const ayahs=withoutBasmala(surahNum,ar.ayahs.map((a,i)=>({
    num:a.numberInSurah,
    globalNum:a.number,
    ar:a.text,
    en:en.ayahs[i].text,
    bn:bn.ayahs[i].text
  })));
  AYAH_CACHE[surahNum]=ayahs;
  if(window.LOIOfflineDB){ try{ await window.LOIOfflineDB.putQuranSurah(surahNum,ayahs); }catch(e){} }
  return ayahs;
}

const HADITH_CATS=["ঈমান ও নিয়ত","নামাজ","রোজা","যাকাত"];
/* ---------- LIVE HADITH DATA ----------
   Source: hadith-api (fawazahmed0), an open mirror of the classical printed
   hadith collections (Sahih al-Bukhari, Sunan Abu Dawud) with scholarly grades
   (Al-Albani, Shuaib Al-Arnaut, etc.) attached to every hadith.
   No hadith text below is written or paraphrased by AI -- every card fetches
   the actual Arabic/English/Bengali text live from the source at load time.
   Hadith numbers were chosen from the collection's own official book/section
   index (info.json) so each card is guaranteed to fall within the correct topic. */
const HADITH_REFS=[
  {cat:"ঈমান ও নিয়ত", collection:"bukhari", number:1, label:"সহীহ বুখারী, হাদীস ১ (কিতাবুল ওয়াহী)"},
  {cat:"নামাজ", collection:"abudawud", number:391, label:"সুনান আবু দাউদ, কিতাবুস সালাত (নামাজ অধ্যায়ের প্রথম হাদীস)"},
  {cat:"রোজা", collection:"abudawud", number:2313, label:"সুনান আবু দাউদ, কিতাবুস সিয়াম (রোজা অধ্যায়ের প্রথম হাদীস)"},
  {cat:"যাকাত", collection:"abudawud", number:1556, label:"সুনান আবু দাউদ, কিতাবুয যাকাত (যাকাত অধ্যায়ের প্রথম হাদীস)"}
];
const HADITH_CACHE={};
/* OFFLINE / PWA SYSTEM: same offline-first pattern as fetchSurahAyahs above —
   IndexedDB checked before the network, successful network reads saved back.
   Signature/return shape unchanged; no hadith text is ever generated, only
   the verified hadith-api (fawazahmed0) response is stored/returned. */
async function fetchHadith(ref){
  const key=ref.collection+'-'+ref.number;
  if(HADITH_CACHE[key]) return HADITH_CACHE[key];
  if(window.LOIOfflineDB){
    try{
      const cached=await window.LOIOfflineDB.getHadith(ref.collection,ref.number);
      if(cached && cached.ar && cached.en){ return HADITH_CACHE[key]=cached; }
    }catch(e){ /* IndexedDB unavailable — fall through to network */ }
  }
  const base='https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/';
  async function get(ed){
    const r=await fetch(base+ed+'-'+ref.collection+'/'+ref.number+'.json');
    if(!r.ok) throw new Error('hadith fetch failed');
    return (await r.json()).hadiths[0];
  }
  const [ar,en] = await Promise.all([get('ara'),get('eng')]);
  let bn=null;
  try{ bn=await get('ben'); }catch(e){ /* Bengali edition not available for this collection yet */ }
  const grade=(en.grades&&en.grades[0])?(en.grades[0].name+': '+en.grades[0].grade):'';
  const out={...ref, ar:ar.text, en:en.text, bn:bn?bn.text:null, refBook:en.reference.book, refHadith:en.reference.hadith, grade};
  HADITH_CACHE[key]=out;
  if(window.LOIOfflineDB){ try{ await window.LOIOfflineDB.putHadith(ref.collection,ref.number,out); }catch(e){} }
  return out;
}

/* ---------- DUAS ----------
   The duas are our own file, assets/data/duas.js, loaded the first time they are
   needed. Every dua names its source; how they were checked: docs/DUAS.md */
const DUA_SHORTCUTS={
  "সকাল-সন্ধ্যা":"morning","ঘুমানোর":"sleep","ঘুম থেকে ওঠার":"wake","নামাজের":"prayer","নামাজের পরের":"afterprayer",
  "কুনুত ও ইস্তিখারার":"night","ওজু ও পবিত্রতার":"clean","আজান ও মসজিদের":"mosque","ঘর ও পোশাকের":"home","খাবারের":"food",
  "রোজা ও চাঁদের":"fasting","বিপদের":"distress","রিজিক ও ঋণের":"provision","ক্ষমা চাওয়ার":"forgive","আশ্রয় ও হেফাজতের":"protect",
  "অসুস্থতার":"ill","পরিবারের":"family","সফরের":"travel","আচার-ব্যবহারের":"manners","বৃষ্টি ও প্রকৃতির":"nature",
  "জানাজা ও কবরের":"funeral","হজ ও কুরবানির":"hajj","কুরআনের দোয়া":"quran","সব কল্যাণের":"hadith","যিকির ও তাসবীহ":"dhikr"
};
const DUA_CATS=Object.keys(DUA_SHORTCUTS);
const DUA_BOOKS={bukhari:['সহীহ বুখারী','Sahih al-Bukhari','صحيح البخاري'],muslim:['সহীহ মুসলিম','Sahih Muslim','صحيح مسلم'],abudawud:['আবু দাউদ','Abu Dawud','سنن أبي داود'],
  tirmidhi:['তিরমিযী','Tirmidhi','جامع الترمذي'],nasai:['নাসাঈ','Nasa\'i','سنن النسائي'],ibnmajah:['ইবনে মাজাহ','Ibn Majah','سنن ابن ماجه']};
const DUA_GRADES={s:['সহীহ','sahih','صحيح'],h:['হাসান','hasan','حسن']};
let duaData=null;
function loadDuas(){
  if(!duaData) duaData=new Promise((done,fail)=>{
    if(window.LOI_DUAS) return done();
    const el=document.createElement('script');
    el.src='/assets/data/duas.js'; el.onload=()=>window.LOI_DUAS?done():fail(new Error('dua data'));
    el.onerror=()=>fail(new Error('dua data')); document.head.appendChild(el);
  }).then(()=>LOI_DUAS.map(d=>({id:d[0],cats:d[1],titleBn:d[2],titleEn:d[3],ar:d[4],translitBn:d[5],translit:d[6],bn:d[7],en:d[8],refs:d[9],other:d[10],repeatCount:d[11]||null,noteBn:d[12],noteEn:d[13]})))
    .catch(e=>{ duaData=null; throw e; });
  return duaData;
}
/* One reference as [text, data for the button that opens it on this site] */
function duaRef(r){
  if(r[0]==='quran'){ const s=SURAHS[r[1]-1]; return [LOI.pick('সূরা ','Surah ','')+surahDisplayName(s)+' '+LOI.digits(r[1]+':'+r[2]+(r[3]>r[2]?'-'+r[3]:'')),'quran:'+r[1]+':'+r[2]]; }
  const g=DUA_GRADES[r[2]];
  return [LOI.pick(...DUA_BOOKS[r[0]])+' '+LOI.digits(r[1])+(g?' ('+LOI.pick(...g)+')':''),r[0]+':'+(r[0]==='muslim'?r[2]:r[1])];
}
function duaSource(d){ return d.refs.map(r=>duaRef(r)[0]).concat(d.other?[LANG==='bn'?d.other[0]:d.other[1]]:[]).join(LANG==='ar'?'، ':', '); }
async function fetchDuas(cat){
  const shortcut=DUA_SHORTCUTS[cat];
  if(!shortcut) return [];
  return (await loadDuas()).filter(d=>d.cats.includes(shortcut)).map(d=>({...d,cat,source:duaSource(d)}));
}

/* HISTORY & PROPHETS -- concise, factual summaries of well-established
   seerah/history points (dates, names, sequence of events). These are not
   quoted hadith/Quran text, so no fabrication risk in the sacred-text sense,
   but every entry names its source and disputed points are flagged. Where
   scholars differ on exact dates, that is noted rather than presented as
   settled. Detailed article pages with full citations are a future addition. */
const HISTORY=[
 {year:"৫৭০ খ্রিষ্টাব্দ (আনুমানিক, ‘আমুল ফীল’ — হস্তী বছর)",title:"রাসূলুল্লাহ ﷺ-এর জন্ম",desc:"মক্কায়, বনু হাশিম গোত্রে, পিতা আবদুল্লাহর মৃত্যুর পর জন্মগ্রহণ করেন। সঠিক তারিখ নিয়ে সীরাতবিদদের মধ্যে মতভেদ আছে। সূত্র: সীরাতুন নবী গ্রন্থসমূহ (ইবনে হিশাম, সফিউর রহমান মুবারকপুরীর আর-রাহীকুল মাখতূম)।"},
 {year:"৬১০ খ্রিষ্টাব্দ (৪০ বছর বয়সে)",title:"প্রথম ওহী",desc:"মক্কার অদূরে হেরা গুহায় ধ্যানরত অবস্থায় জিবরীল (আঃ)-এর মাধ্যমে সূরা আল-আলাকের প্রথম আয়াতসমূহ অবতীর্ণ হয় — নবুয়তের সূচনা। সূত্র: সহীহ বুখারী, হাদীস ৩ (কিতাবুল ওয়াহী); ইবনে হিশাম।"},
 {year:"৬২২ খ্রিষ্টাব্দ (১ হিজরী)",title:"হিজরত",desc:"মক্কায় নির্যাতনের মুখে রাসূলুল্লাহ ﷺ ও তাঁর সাহাবীগণ ইয়াসরিব (পরবর্তীতে মদীনা নামে পরিচিত)-এ হিজরত করেন। এই ঘটনা থেকেই হিজরী সন গণনা শুরু হয়। সূত্র: সীরাত গ্রন্থসমূহ; সহীহ বুখারী, হিজরত অধ্যায়।"},
 {year:"২ হিজরী (৬২৪ খ্রিষ্টাব্দ)",title:"বদর যুদ্ধ",desc:"মুসলিমদের ও মক্কার কুরাইশদের মধ্যে প্রথম বড় সামরিক সংঘাত, বদর প্রান্তরে সংঘটিত হয় এবং মুসলিমদের বিজয়ে শেষ হয়। কুরআনে এই যুদ্ধের উল্লেখ আছে (সূরা আলে ইমরান ৩:১২৩)। সূত্র: ইবনে হিশাম; সহীহ বুখারী।"},
 {year:"৩ হিজরী (৬২৫ খ্রিষ্টাব্দ)",title:"উহুদ যুদ্ধ",desc:"মদীনার নিকটবর্তী উহুদ পাহাড়ে কুরাইশদের সাথে দ্বিতীয় বড় যুদ্ধ, যেখানে প্রাথমিক সাফল্যের পর কৌশলগত ভুলের কারণে মুসলিমরা ক্ষতিগ্রস্ত হয়। কুরআনে এ যুদ্ধ প্রসঙ্গে শিক্ষা দেওয়া হয়েছে (সূরা আলে ইমরান ৩:১২১-১৭৯)। সূত্র: ইবনে হিশাম।"},
 {year:"৫ হিজরী (৬২৭ খ্রিষ্টাব্দ)",title:"খন্দকের যুদ্ধ (আহযাব)",desc:"মদীনা রক্ষায় সালমান ফারসী (রাঃ)-এর পরামর্শে পরিখা খনন করে প্রতিরক্ষামূলক কৌশল অবলম্বন করা হয়, যা সম্মিলিত শত্রুবাহিনীকে ব্যর্থ করে দেয়। কুরআনে সূরা আল-আহযাবে এই ঘটনার উল্লেখ আছে। সূত্র: ইবনে হিশাম।"},
 {year:"৬ হিজরী (৬২৮ খ্রিষ্টাব্দ)",title:"হুদাইবিয়ার সন্ধি",desc:"মক্কার কুরাইশদের সাথে দশ বছর মেয়াদী একটি শান্তিচুক্তি, যা প্রাথমিকভাবে মুসলিমদের প্রতিকূল মনে হলেও পরবর্তীতে ইসলাম প্রচারের পথ প্রশস্ত করে। কুরআনে একে 'স্পষ্ট বিজয়' বলা হয়েছে (সূরা আল-ফাতহ ৪৮:১)। সূত্র: সহীহ বুখারী, হাদীস ২৭৩১-৩২; ইবনে হিশাম।"},
 {year:"৮ হিজরী (৬৩০ খ্রিষ্টাব্দ)",title:"মক্কা বিজয়",desc:"কুরাইশদের সন্ধিভঙ্গের প্রেক্ষিতে রাসূলুল্লাহ ﷺ প্রায় বিনা রক্তপাতে মক্কা জয় করেন এবং সাধারণ ক্ষমা ঘোষণা করেন; কাবাঘর মূর্তিমুক্ত করা হয়। সূত্র: সহীহ বুখারী; ইবনে হিশাম।"},
 {year:"১১-৪০ হিজরী",title:"খোলাফায়ে রাশেদীনের যুগ",desc:"রাসূলুল্লাহ ﷺ-এর ইন্তেকালের পর ধারাবাহিকভাবে আবু বকর, উমার, উসমান ও আলী (রাঃ) খলিফা হিসেবে দায়িত্ব পালন করেন — এই সময়কালকে সুন্নি ঐতিহ্যে 'রাশিদুন' বা সঠিক পথপ্রাপ্ত খিলাফতের যুগ বলা হয়। সূত্র: তারীখুত তাবারী; আল-বিদায়া ওয়ান নিহায়া (ইবনে কাসীর)।"}
];

/* Prophet biographies: only Quran-referenced facts + widely-agreed core role.
   Detailed narrative episodes that mix Quran, hadith, and later Isra'iliyyat
   reports are intentionally omitted, per the site's own rule against
   presenting disputed traditional material as fact. Every quranRefs entry is
   a live-fetched {surah,ayah} coordinate (via fetchAyah/Al Quran Cloud API) --
   the Arabic/Bangla ayah text itself is never hard-coded here. Hadith numbers
   are deliberately NOT included for individual prophets since they cannot be
   verified here with certainty; each biography instead carries an honest
   hadithNote explaining this, matching the site's existing "draft rather than
   invented" policy used in the Knowledge Library. */
const PROPHETS=[
 {id:1,name:"আদম (আঃ)",arabic:"آدَم",translit:"Adam",altEn:"Adam",role:"প্রথম মানব ও প্রথম নবী",ululAzm:false,
  shortIntro:"মানবজাতির আদি পিতা ও প্রথম নবী, যাঁকে আল্লাহ নিজ হাতে মাটি থেকে সৃষ্টি করেন এবং যাঁর মধ্যে রুহ ফুঁকে দেন।",
  biography:"কুরআন অনুযায়ী আল্লাহ আদম (আঃ)-কে মাটি থেকে সৃষ্টি করে তাঁর মধ্যে রুহ ফুঁকে দেন এবং ফেরেশতাদের তাঁকে সিজদা করতে নির্দেশ দেন; ইবলিস অহংকারবশত অস্বীকার করে। আল্লাহ আদম (আঃ)-কে সকল কিছুর নাম শিক্ষা দেন, যা তাঁর মর্যাদার একটি নিদর্শন হিসেবে উল্লেখ করা হয়েছে।\n\nজান্নাতে নিষিদ্ধ বৃক্ষের নিকটবর্তী না হওয়ার নির্দেশ থাকা সত্ত্বেও শয়তানের প্ররোচনায় তিনি ও তাঁর স্ত্রী ভুল করে ফেলেন, অতঃপর অনুতপ্ত হয়ে আল্লাহর কাছে ক্ষমা প্রার্থনা করেন এবং আল্লাহ তাঁদের ক্ষমা করে দেন। এরপর তাঁদের পৃথিবীতে পাঠানো হয়, যেখান থেকে মানবজাতির সূচনা হয়।",
  majorEvents:["সৃষ্টি ও ফেরেশতাদের সিজদা (২:৩০-৩৪)","আল্লাহর কাছ থেকে নামসমূহের শিক্ষালাভ (২:৩১)","নিষিদ্ধ বৃক্ষের নিকটবর্তী হওয়া ও অনুতাপ (৭:১৯-২৩)","আল্লাহর ক্ষমালাভ ও পৃথিবীতে অবতরণ (২:৩৭)"],
  lessons:["ভুল হলে দ্রুত অনুতপ্ত হয়ে আল্লাহর কাছে ফিরে আসা","আল্লাহর ক্ষমা সীমাহীন — হতাশ না হওয়া","শয়তানের প্ররোচনা সম্পর্কে সতর্ক থাকা","জ্ঞান আল্লাহ প্রদত্ত একটি সম্মানের বিষয়"],
  quranRefs:[{surah:2,ayah:30},{surah:2,ayah:37},{surah:7,ayah:19}],
  hadithNote:"এই জীবনী মূলত কুরআনের বর্ণনার ভিত্তিতে তৈরি। নির্দিষ্ট সহীহ হাদীস নম্বরসহ অতিরিক্ত রেফারেন্স যাচাই-সাপেক্ষে ভবিষ্যতে যুক্ত করা হবে, যাতে কোনো অযাচাইকৃত তথ্য উপস্থাপিত না হয়।",
  sources:["কুরআন — Al Quran Cloud API","সাইট সম্পাদকীয় দল কর্তৃক কুরআনভিত্তিক সারসংক্ষেপ"]},

 {id:2,name:"ইদরীস (আঃ)",arabic:"إِدْرِيس",translit:"Idris",altEn:"Enoch",role:"সত্যবাদী ও উচ্চ মর্যাদাসম্পন্ন নবী",ululAzm:false,
  shortIntro:"কুরআনে সংক্ষেপে উল্লেখিত একজন সত্যবাদী ও ধৈর্যশীল নবী, যাঁকে আল্লাহ উচ্চ মর্যাদায় উন্নীত করেছিলেন।",
  biography:"কুরআনে ইদরীস (আঃ)-কে সত্যনিষ্ঠ ও নবী হিসেবে বর্ণনা করা হয়েছে এবং বলা হয়েছে যে আল্লাহ তাঁকে সুউচ্চ স্থানে উন্নীত করেছেন। তাঁকে সাবিরীন তথা ধৈর্যশীলদের মধ্যেও গণ্য করা হয়েছে।\n\nতাঁর জীবনের বিস্তারিত ঘটনাবলী সম্পর্কে কুরআনে সুনির্দিষ্ট বিবরণ নেই, তাই এখানে জল্পনাভিত্তিক কোনো তথ্য যুক্ত করা হয়নি।",
  majorEvents:["সত্যনিষ্ঠ নবী হিসেবে কুরআনে স্বীকৃতি (১৯:৫৬)","আল্লাহ কর্তৃক উচ্চ মর্যাদায় উন্নীতকরণ (১৯:৫৭)","ধৈর্যশীলদের তালিকায় উল্লেখ (২১:৮৫)"],
  lessons:["সততা ও সত্যনিষ্ঠা আল্লাহর নিকট সম্মান বৃদ্ধি করে","ধৈর্য একটি উচ্চ মর্যাদার গুণ"],
  quranRefs:[{surah:19,ayah:56},{surah:21,ayah:85}],
  hadithNote:"ইদরীস (আঃ) সম্পর্কে কুরআনে বর্ণনা অত্যন্ত সংক্ষিপ্ত; কোনো নির্দিষ্ট সহীহ হাদীস রেফারেন্স এখানে যাচাই ছাড়া উপস্থাপন করা হয়নি।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:3,name:"নূহ (আঃ)",arabic:"نُوح",translit:"Nuh",altEn:"Noah",role:"মহাপ্লাবনের নবী",ululAzm:true,
  shortIntro:"উলুল আযম নবীদের একজন, যিনি সাড়ে নয়শ বছরেরও বেশি সময় ধরে নিজ সম্প্রদায়কে তাওহীদের দাওয়াত দেন।",
  biography:"নূহ (আঃ) দীর্ঘকাল ধরে তাঁর সম্প্রদায়কে একমাত্র আল্লাহর ইবাদতের দিকে আহ্বান করেন, কিন্তু অধিকাংশ মানুষ অহংকারবশত তা প্রত্যাখ্যান করে। কুরআনে বলা হয়েছে তিনি সাড়ে নয়শ বছর দাওয়াতের কাজ করেন।\n\nঅবশেষে আল্লাহর নির্দেশে তিনি একটি নৌকা নির্মাণ করেন। মহাপ্লাবন আসলে তাঁর সাথে ঈমান আনা লোকজন ও নির্ধারিত প্রাণীজগৎ নৌকায় রক্ষা পায়, আর অবিশ্বাসীরা প্লাবনে ডুবে যায়।",
  majorEvents:["সম্প্রদায়কে দীর্ঘকাল তাওহীদের দাওয়াত (৭১:৫)","আল্লাহর নির্দেশে নৌকা নির্মাণ (১১:৩৭)","মহাপ্লাবন ও মুমিনদের নাজাত (১১:৪০-৪৪)","পুত্রের জন্য দুআ ও আল্লাহর জবাব (১১:৪৫-৪৬)"],
  lessons:["দাওয়াতের কাজে ধৈর্য ও অবিচলতা","প্রত্যাখ্যানেও আশাহত না হওয়া","আল্লাহর সিদ্ধান্তের প্রতি পূর্ণ আনুগত্য","পারিবারিক সম্পর্কের চেয়ে ঈমান অগ্রাধিকারযোগ্য"],
  quranRefs:[{surah:71,ayah:5},{surah:11,ayah:37},{surah:29,ayah:14}],
  hadithNote:"বিস্তারিত ঘটনাক্রম শুধুমাত্র কুরআনের বর্ণনার সীমার মধ্যে রাখা হয়েছে। নির্দিষ্ট হাদীস নম্বরসহ রেফারেন্স যাচাই-সাপেক্ষে ভবিষ্যতে যুক্ত হবে।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:4,name:"হূদ (আঃ)",arabic:"هُود",translit:"Hud",altEn:"Hud",role:"আদ জাতির প্রতি প্রেরিত নবী",ululAzm:false,
  shortIntro:"আদ জাতির কাছে প্রেরিত নবী, যিনি মূর্তিপূজা পরিহার করে একমাত্র আল্লাহর ইবাদতের দাওয়াত দেন।",
  biography:"হূদ (আঃ) আদ জাতির কাছে প্রেরিত হন, যারা শক্তি-সামর্থ্যে গর্বিত ছিল ও মূর্তিপূজা করত। তিনি তাদের একমাত্র আল্লাহর ইবাদতের প্রতি আহ্বান জানান, কিন্তু তারা তাঁকে মিথ্যাবাদী আখ্যা দিয়ে প্রত্যাখ্যান করে।\n\nঅবাধ্যতার কারণে আল্লাহ তাদের উপর প্রচণ্ড ঝড়ো বাতাস প্রেরণ করেন, যা তাদের ধ্বংস করে দেয়; হূদ (আঃ) ও তাঁর সাথে ঈমান আনা লোকজন নাজাত পান।",
  majorEvents:["আদ জাতির কাছে তাওহীদের দাওয়াত (৭:৬৫)","জাতির অস্বীকৃতি ও উপহাস (১১:৫৩-৫৪)","ধ্বংসাত্মক ঝড়ের মাধ্যমে শাস্তি (৬৯:৬-৭)","মুমিনদের নাজাত (১১:৫৮)"],
  lessons:["ক্ষমতা ও সম্পদে অহংকার না করা","নবীদের সতর্কবাণী উপেক্ষা না করা","আল্লাহর শাস্তি থেকে কেউ নিরাপদ নয়","দাওয়াতের কাজে অবিচল থাকা"],
  quranRefs:[{surah:7,ayah:65},{surah:11,ayah:50},{surah:69,ayah:6}],
  hadithNote:"হূদ (আঃ)-এর জীবনী মূলত কুরআনভিত্তিক; নির্দিষ্ট হাদীস রেফারেন্স যাচাই ছাড়া যুক্ত করা হয়নি।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:5,name:"সালিহ (আঃ)",arabic:"صَالِح",translit:"Salih",altEn:"Salih",role:"সামূদ জাতির প্রতি প্রেরিত নবী",ululAzm:false,
  shortIntro:"সামূদ জাতির কাছে প্রেরিত নবী, যাঁকে আল্লাহ একটি বিশেষ উষ্ট্রী নিদর্শন হিসেবে দান করেন।",
  biography:"সালিহ (আঃ) সামূদ জাতির কাছে প্রেরিত হন এবং তাদের তাওহীদের দিকে আহ্বান জানান। জাতির দাবির প্রেক্ষিতে আল্লাহ একটি বিশেষ উষ্ট্রী (উট) নিদর্শনস্বরূপ প্রেরণ করেন, যার প্রতি ক্ষতি না করার নির্দেশ দেওয়া হয়।\n\nজাতির একটি দল উষ্ট্রীটিকে হত্যা করে, ফলে তাদের উপর একটি ভয়ংকর গর্জন ও ভূমিকম্প নেমে আসে যা তাদের ধ্বংস করে দেয়; সালিহ (আঃ) ও মুমিনরা রক্ষা পান।",
  majorEvents:["সামূদ জাতির কাছে দাওয়াত (৭:৭৩)","নিদর্শনস্বরূপ উষ্ট্রী প্রেরণ (৭:৭৩)","উষ্ট্রী হত্যা ও চ্যালেঞ্জ (৭:৭৭)","ভয়ংকর শাস্তি ও ধ্বংস (৭:৭৮)"],
  lessons:["আল্লাহর নিদর্শনের প্রতি শ্রদ্ধাশীল হওয়া","সংখ্যাগরিষ্ঠের ভুল সিদ্ধান্ত সঠিক নয়","প্রতিশ্রুতি ভঙ্গের পরিণতি গুরুতর","নবীদের সতর্কবাণীকে হালকাভাবে না নেওয়া"],
  quranRefs:[{surah:7,ayah:73},{surah:11,ayah:64},{surah:91,ayah:13}],
  hadithNote:"সালিহ (আঃ)-এর ঘটনা কুরআনের বর্ণনার মধ্যে সীমাবদ্ধ রাখা হয়েছে; হাদীস নম্বর যাচাই ছাড়া যুক্ত করা হয়নি।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:6,name:"ইব্রাহীম (আঃ)",arabic:"إِبْرَاهِيم",translit:"Ibrahim",altEn:"Abraham",role:"খলীলুল্লাহ (আল্লাহর বন্ধু)",ululAzm:true,
  shortIntro:"উলুল আযম নবী ও তাওহীদের প্রতীক, যিনি মূর্তিপূজার বিরুদ্ধে দাঁড়িয়ে কাবাঘর পুনর্নির্মাণ করেন।",
  biography:"ইব্রাহীম (আঃ) মূর্তিপূজারী সমাজে জন্মগ্রহণ করেন এবং যুক্তি দিয়ে নিজ সম্প্রদায় ও পিতাকে তাওহীদের দিকে আহ্বান জানান। মূর্তি ভাঙার কারণে তাঁকে অগ্নিকুণ্ডে নিক্ষেপ করা হয়, কিন্তু আল্লাহর নির্দেশে আগুন তাঁর জন্য শীতল ও নিরাপদ হয়ে যায়।\n\nপরবর্তীতে তিনি স্বপ্নে দেখেন যে তাঁকে নিজ পুত্র ইসমাঈল (আঃ)-কে কুরবানী করতে বলা হচ্ছে; পিতা-পুত্র উভয়ে আল্লাহর আদেশে আত্মসমর্পণ করলে আল্লাহ একটি পশু দিয়ে কুরবানী প্রতিস্থাপন করেন। তিনি পুত্র ইসমাঈল (আঃ)-এর সাথে মিলে কাবাঘর পুনর্নির্মাণ করেন।",
  majorEvents:["মূর্তিপূজার বিরুদ্ধে যুক্তিতর্ক (৬:৭৪-৮৩)","অগ্নিকুণ্ডে নিক্ষেপ ও নিরাপদে উদ্ধার (২১:৬৮-৭০)","ইসমাঈল (আঃ)-কে কুরবানীর স্বপ্ন ও পরীক্ষা (৩৭:১০০-১০৭)","কাবাঘর পুনর্নির্মাণ (২:১২৭)"],
  lessons:["আল্লাহর প্রতি পূর্ণ আনুগত্য ও আত্মসমর্পণ","যুক্তি দিয়ে সত্যের পক্ষে দাঁড়ানো","কঠিন পরীক্ষায়ও আল্লাহর প্রতি আস্থা বজায় রাখা","পরিবারসহ আল্লাহর হুকুম পালনে প্রস্তুত থাকা"],
  quranRefs:[{surah:2,ayah:127},{surah:21,ayah:69},{surah:37,ayah:102}],
  hadithNote:"ইব্রাহীম (আঃ)-এর জীবনী কুরআনভিত্তিক রাখা হয়েছে; নির্দিষ্ট হাদীস নম্বরসহ রেফারেন্স যাচাই-সাপেক্ষে পরে যুক্ত হবে।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:7,name:"লূত (আঃ)",arabic:"لُوط",translit:"Lut",altEn:"Lot",role:"সাদূম জাতির প্রতি প্রেরিত নবী",ululAzm:false,
  shortIntro:"ইব্রাহীম (আঃ)-এর সমসাময়িক নবী, যিনি অশ্লীলতায় লিপ্ত এক জাতিকে সতর্ক করেন।",
  biography:"লূত (আঃ) এমন একটি জাতির কাছে প্রেরিত হন যারা পূর্বে কেউ করেনি এমন অশ্লীল কর্মে লিপ্ত ছিল। তিনি বারবার তাদের সতর্ক করেন ও সৎপথে ফিরে আসার আহ্বান জানান, কিন্তু জাতি তা প্রত্যাখ্যান করে।\n\nঅবশেষে আল্লাহর নির্দেশে ফেরেশতারা তাঁর কাছে আসেন এবং তাঁকে ও তাঁর ঈমানদার পরিবারকে রাত থাকতেই শহর ত্যাগ করতে বলেন। তাঁর স্ত্রী পিছনে থেকে যাওয়ায় ধ্বংসপ্রাপ্তদের অন্তর্ভুক্ত হন, আর জনপদটি ধ্বংস করে দেওয়া হয়।",
  majorEvents:["সম্প্রদায়কে সতর্কীকরণ (৭:৮০-৮১)","ফেরেশতাদের আগমন ও নির্দেশনা (১১:৭৭-৮১)","রাতে পরিবারসহ শহর ত্যাগ (১১:৮১)","জনপদের ধ্বংস (১১:৮২-৮৩)"],
  lessons:["অন্যায়ের বিরুদ্ধে সোচ্চার থাকা","আল্লাহর নির্দেশ তাৎক্ষণিকভাবে পালন করা","পারিবারিক সম্পর্ক ঈমানের ঊর্ধ্বে নয়","গুনাহে জড়িত সমাজ থেকে দূরত্ব বজায় রাখা"],
  quranRefs:[{surah:7,ayah:80},{surah:11,ayah:77},{surah:11,ayah:81}],
  hadithNote:"লূত (আঃ)-এর ঘটনা কুরআনের বর্ণনার সীমার মধ্যে রাখা হয়েছে; হাদীস নম্বর যাচাই ছাড়া যুক্ত করা হয়নি।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:8,name:"ইসমাঈল (আঃ)",arabic:"إِسْمَاعِيل",translit:"Ismail",altEn:"Ishmael",role:"প্রতিশ্রুতি রক্ষাকারী নবী",ululAzm:false,
  shortIntro:"ইব্রাহীম (আঃ)-এর পুত্র, যিনি কুরবানীর পরীক্ষায় ধৈর্য দেখান এবং পিতার সাথে কাবাঘর নির্মাণ করেন।",
  biography:"ইসমাঈল (আঃ) ইব্রাহীম (আঃ)-এর জ্যেষ্ঠ পুত্র। কুরআনে তাঁকে ধৈর্যশীল ও প্রতিশ্রুতি রক্ষাকারী হিসেবে বর্ণনা করা হয়েছে — যখন পিতা তাঁকে স্বপ্নে দেখা কুরবানীর কথা জানান, তখন তিনি আল্লাহর হুকুমের প্রতি সম্পূর্ণ আত্মসমর্পণ প্রকাশ করেন।\n\nপরবর্তীতে তিনি পিতা ইব্রাহীম (আঃ)-এর সাথে মিলে কাবাঘরের ভিত্তি উঁচু করেন এবং তাঁর বংশধারা থেকেই পরবর্তীতে নবী মুহাম্মাদ ﷺ আগমন করেন বলে ইসলামী ঐতিহ্যে বিবেচিত হয়।",
  majorEvents:["কুরবানীর পরীক্ষায় পিতার সাথে আত্মসমর্পণ (৩৭:১০২)","আল্লাহর পক্ষ থেকে পশু দ্বারা কুরবানী প্রতিস্থাপন (৩৭:১০৭)","পিতার সাথে কাবাঘর নির্মাণ (২:১২৭)","প্রতিশ্রুতি রক্ষাকারী নবী হিসেবে স্বীকৃতি (১৯:৫৪)"],
  lessons:["আল্লাহর নির্দেশে সন্তানের পূর্ণ আত্মসমর্পণ","প্রতিশ্রুতি রক্ষা করার গুরুত্ব","কঠিন পরীক্ষাতেও ধৈর্য ধারণ","পিতা-মাতার আনুগত্য"],
  quranRefs:[{surah:37,ayah:102},{surah:19,ayah:54},{surah:2,ayah:127}],
  hadithNote:"ইসমাঈল (আঃ)-এর জীবনী কুরআনভিত্তিক রাখা হয়েছে; হাদীস নম্বরসহ রেফারেন্স যাচাই-সাপেক্ষে যুক্ত হবে।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:9,name:"ইসহাক (আঃ)",arabic:"إِسْحَاق",translit:"Ishaq",altEn:"Isaac",role:"ইব্রাহীম (আঃ)-এর প্রতিশ্রুত পুত্র",ululAzm:false,
  shortIntro:"ইব্রাহীম (আঃ)-এর দ্বিতীয় পুত্র, যাঁর জন্মের সুসংবাদ ফেরেশতারা স্বয়ং প্রদান করেন।",
  biography:"কুরআন অনুযায়ী ইব্রাহীম (আঃ)-এর স্ত্রীকে ফেরেশতারা ইসহাক (আঃ)-এর জন্মের সুসংবাদ দেন, এবং তাঁর পরে ইয়াকুব (আঃ)-এরও সুসংবাদ দেওয়া হয়। তিনি নবুয়ত ও কল্যাণের ধারাবাহিকতায় গণ্য।\n\nইসহাক (আঃ)-এর বংশ থেকেই পরবর্তীতে বনী ইসরাঈলের অনেক নবী আগমন করেন বলে কুরআনে ইঙ্গিত পাওয়া যায়।",
  majorEvents:["ফেরেশতাদের মাধ্যমে জন্মের সুসংবাদ (১১:৭১)","নবুয়তের ধারাবাহিকতায় অন্তর্ভুক্তি (৩৭:১১২-১১৩)","পুণ্যবান নবী হিসেবে কুরআনে উল্লেখ (৬:৮৪)"],
  lessons:["আল্লাহর প্রতিশ্রুতি সর্বদা সত্য","নবুয়তের ধারা আল্লাহর পরিকল্পনার অংশ"],
  quranRefs:[{surah:11,ayah:71},{surah:37,ayah:112}],
  hadithNote:"ইসহাক (আঃ) সম্পর্কে কুরআনের বর্ণনা সংক্ষিপ্ত; হাদীস নম্বর যাচাই ছাড়া যুক্ত করা হয়নি।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:10,name:"ইয়াকুব (আঃ)",arabic:"يَعْقُوب",translit:"Yaqub",altEn:"Jacob",role:"বনী ইসরাঈলের পিতৃপুরুষ নবী",ululAzm:false,
  shortIntro:"ইসহাক (আঃ)-এর পুত্র ও ইউসুফ (আঃ)-এর পিতা, যিনি সন্তান-বিচ্ছেদের দীর্ঘ পরীক্ষায় ধৈর্য ধারণ করেন।",
  biography:"ইয়াকুব (আঃ) মৃত্যুর পূর্বে তাঁর সন্তানদের একমাত্র আল্লাহর ইবাদতের উপর অটল থাকার অসিয়ত করেন। পুত্র ইউসুফ (আঃ)-কে হারিয়ে দীর্ঘকাল শোকে কাতর থাকলেও তিনি আল্লাহর প্রতি ধৈর্য ও আস্থা বজায় রাখেন।\n\nঅবশেষে আল্লাহ তাঁকে ইউসুফ (আঃ)-এর সাথে পুনর্মিলনের মাধ্যমে সান্ত্বনা দেন, যা কুরআনের সূরা ইউসুফে বিস্তারিতভাবে বর্ণিত হয়েছে।",
  majorEvents:["সন্তানদের তাওহীদের অসিয়ত (২:১৩২-১৩৩)","পুত্র ইউসুফের বিচ্ছেদে ধৈর্যধারণ (১২:১৮)","দীর্ঘ প্রতীক্ষা ও আল্লাহর প্রতি আস্থা (১২:৮৪-৮৬)","ইউসুফ (আঃ)-এর সাথে পুনর্মিলন (১২:৯৯-১০০)"],
  lessons:["কঠিন শোকেও আল্লাহর প্রতি ধৈর্য বজায় রাখা","সন্তানদের সৎপথে পরিচালনার গুরুত্ব","আল্লাহর রহমতে কখনো নিরাশ না হওয়া","পারিবারিক ভালোবাসা ও ন্যায়পরায়ণতা"],
  quranRefs:[{surah:2,ayah:132},{surah:12,ayah:18},{surah:12,ayah:86}],
  hadithNote:"ইয়াকুব (আঃ)-এর জীবনী কুরআনের সূরা ইউসুফের বর্ণনার উপর ভিত্তি করে সংক্ষিপ্ত করা হয়েছে; হাদীস নম্বর যাচাই ছাড়া যুক্ত করা হয়নি।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:11,name:"ইউসুফ (আঃ)",arabic:"يُوسُف",translit:"Yusuf",altEn:"Joseph",role:"ধৈর্য ও ক্ষমার দৃষ্টান্ত",ululAzm:false,
  shortIntro:"সৎ ভাইদের ষড়যন্ত্রের শিকার হয়ে মিশরে বিক্রি হন, কারাবরণ করেন এবং পরে মিশরের রাজকোষের দায়িত্বে নিযুক্ত হন।",
  biography:"ইউসুফ (আঃ)-কে তাঁর সৎ ভাইয়েরা ঈর্ষাবশত কূপে ফেলে দেয় এবং পরে তিনি ক্রীতদাসরূপে মিশরে বিক্রি হন। সেখানে মিথ্যা অভিযোগে তাঁকে কারাবরণ করতে হয়, কিন্তু প্রতিটি পরীক্ষায় তিনি সততা ও চরিত্রের দৃঢ়তা বজায় রাখেন।\n\nস্বপ্নের ব্যাখ্যাদানের যোগ্যতার কারণে তিনি মিশরের রাজকোষের গুরুত্বপূর্ণ দায়িত্বে নিযুক্ত হন। বহু বছর পর দুর্ভিক্ষের সময় তাঁর ভাইয়েরা সাহায্যের জন্য তাঁর কাছে আসে, এবং তিনি প্রতিশোধ না নিয়ে তাদের ক্ষমা করে দেন। তাঁর সম্পূর্ণ জীবনকাহিনী কুরআনের সূরা ইউসুফে একটি স্বতন্ত্র ও ধারাবাহিক আখ্যান হিসেবে বর্ণিত হয়েছে।",
  majorEvents:["ভাইদের ষড়যন্ত্র ও কূপে নিক্ষেপ (১২:১৫)","ক্রীতদাসরূপে মিশরে বিক্রয় (১২:২০-২১)","মিথ্যা অভিযোগে কারাবরণ (১২:৩৫)","স্বপ্নের ব্যাখ্যা ও রাজকোষের দায়িত্বলাভ (১২:৫৪-৫৫)","ভাইদের ক্ষমা ও পরিবারসহ পুনর্মিলন (১২:৯২-১০০)"],
  lessons:["প্রতিকূল পরিস্থিতিতেও সততা বজায় রাখা","ক্ষমা করার মহানুভবতা","আল্লাহর পরিকল্পনার প্রতি আস্থা","চরিত্রের দৃঢ়তা ও ধৈর্য"],
  quranRefs:[{surah:12,ayah:4},{surah:12,ayah:53},{surah:12,ayah:100}],
  hadithNote:"ইউসুফ (আঃ)-এর সম্পূর্ণ কাহিনী কুরআনের সূরা ইউসুফ থেকে নেওয়া; হাদীস নম্বরসহ অতিরিক্ত রেফারেন্স যাচাই-সাপেক্ষে পরে যুক্ত হবে।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:12,name:"শুআইব (আঃ)",arabic:"شُعَيْب",translit:"Shuayb",altEn:"Shuayb",role:"মাদায়েনবাসীর প্রতি প্রেরিত নবী",ululAzm:false,
  shortIntro:"মাদায়েন জাতির কাছে প্রেরিত নবী, যিনি ওজন-পরিমাপে প্রতারণা বন্ধ করার আহ্বান জানান।",
  biography:"শুআইব (আঃ) মাদায়েন জাতির কাছে প্রেরিত হন, যারা ব্যবসায় ওজন ও পরিমাপে প্রতারণা করত। তিনি তাদের তাওহীদের পাশাপাশি ন্যায্য লেনদেনের প্রতি আহ্বান জানান।\n\nজাতি তাঁকে প্রত্যাখ্যান করলে তাদের উপর একটি ভয়াবহ আযাব নেমে আসে; শুআইব (আঃ) ও তাঁর সাথের মুমিনরা রক্ষা পান।",
  majorEvents:["মাদায়েনবাসীকে তাওহীদ ও ন্যায্য লেনদেনের দাওয়াত (৭:৮৫)","পরিমাপে কারচুপির বিরুদ্ধে সতর্কীকরণ (১১:৮৪-৮৫)","জাতির অস্বীকৃতি ও ধ্বংস (২৬:১৮৯)"],
  lessons:["ব্যবসায় সততা ও ন্যায্যতা বজায় রাখা","আল্লাহভীতি অর্থনৈতিক লেনদেনেও প্রযোজ্য","প্রতারণার পরিণতি ভয়াবহ হতে পারে"],
  quranRefs:[{surah:7,ayah:85},{surah:11,ayah:84},{surah:26,ayah:189}],
  hadithNote:"শুআইব (আঃ)-এর ঘটনা কুরআনভিত্তিক রাখা হয়েছে; হাদীস নম্বর যাচাই ছাড়া যুক্ত করা হয়নি।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:13,name:"মূসা (আঃ)",arabic:"مُوسَىٰ",translit:"Musa",altEn:"Moses",role:"কালীমুল্লাহ (যাঁর সাথে আল্লাহ সরাসরি কথা বলেছেন)",ululAzm:true,
  shortIntro:"উলুল আযম নবী, বনী ইসরাঈলকে ফিরআউনের অধীনতা থেকে মুক্ত করার দায়িত্ব নিয়ে প্রেরিত হন।",
  biography:"ফিরআউনের অত্যাচার এড়াতে শিশু মূসা (আঃ)-কে নদীতে ভাসিয়ে দেওয়া হয় এবং আল্লাহর ব্যবস্থাপনায় তিনি ফিরআউনের প্রাসাদেই লালিত-পালিত হন। যৌবনে মাদায়েনে হিজরতের পর তিনি তূর পাহাড়ে আল্লাহর সরাসরি কথোপকথনের সম্মান লাভ করেন এবং নবুয়ত প্রাপ্ত হন।\n\nএরপর তিনি ফিরআউনের কাছে ফিরে গিয়ে তাওহীদের দাওয়াত দেন ও বনী ইসরাঈলকে মুক্ত করার আহ্বান জানান। ফিরআউন প্রত্যাখ্যান করে সসৈন্যে তাড়া করলে আল্লাহর নির্দেশে সাগর দ্বিখণ্ডিত হয়ে মূসা (আঃ) ও তাঁর অনুসারীরা রক্ষা পান, আর ফিরআউন ডুবে যায়। কুরআনে মূসা (আঃ)-এর নাম সর্বাধিকবার উল্লেখিত হয়েছে এবং তাওরাত তাঁর প্রতি অবতীর্ণ কিতাব।",
  majorEvents:["শৈশবে নদীতে ভাসমান অবস্থায় উদ্ধার (২৮:৭)","তূর পাহাড়ে আল্লাহর সাথে কথোপকথন ও নবুয়ত (২০:৯-১৪)","ফিরআউনের কাছে দাওয়াত ও নিদর্শন প্রদর্শন (২৬:১০-৩৩)","সাগর দ্বিখণ্ডিতকরণ ও বনী ইসরাঈলের মুক্তি (২৬:৬৩-৬৬)"],
  lessons:["কঠিন পরিস্থিতিতেও আল্লাহর সাহায্যে আস্থা রাখা","অত্যাচারী শাসকের বিরুদ্ধে সত্যের পক্ষে কথা বলা","আল্লাহর সাহায্য শেষ মুহূর্তেও আসতে পারে","দায়িত্বশীলতা ও নেতৃত্বের গুরুত্ব"],
  quranRefs:[{surah:20,ayah:9},{surah:28,ayah:7},{surah:26,ayah:63}],
  hadithNote:"মূসা (আঃ)-এর জীবনী কুরআনভিত্তিক রাখা হয়েছে; নির্দিষ্ট হাদীস নম্বরসহ রেফারেন্স যাচাই-সাপেক্ষে ভবিষ্যতে যুক্ত হবে।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:14,name:"হারুন (আঃ)",arabic:"هَارُون",translit:"Harun",altEn:"Aaron",role:"মূসা (আঃ)-এর সহযোগী নবী",ululAzm:false,
  shortIntro:"মূসা (আঃ)-এর বড় ভাই, যাঁকে মূসা (আঃ)-এর অনুরোধে আল্লাহ নবুয়ত দান করে সহকারী নিযুক্ত করেন।",
  biography:"মূসা (আঃ) ফিরআউনের কাছে দাওয়াত নিয়ে যাওয়ার পূর্বে আল্লাহর কাছে তাঁর ভাই হারুন (আঃ)-কে সহযোগী হিসেবে চান, কারণ তিনি অধিক স্পষ্টভাষী ছিলেন। আল্লাহ এই দুআ কবুল করে হারুন (আঃ)-কেও নবুয়ত দান করেন।\n\nমূসা (আঃ) তূর পাহাড়ে গমনকালে হারুন (আঃ)-কে বনী ইসরাঈলের দায়িত্বে রেখে যান, এবং তিনি গো-বাছুর পূজার বিরুদ্ধে সম্প্রদায়কে সতর্ক করেন।",
  majorEvents:["মূসা (আঃ)-এর দুআয় নবুয়তলাভ (২০:২৯-৩২)","ফিরআউনের কাছে যৌথ দাওয়াত (২৬:১৩)","বনী ইসরাঈলের দায়িত্বে অধিষ্ঠিত হওয়া","গো-বাছুর পূজার বিরুদ্ধে সতর্কীকরণ (২০:৯০)"],
  lessons:["ভ্রাতৃত্বপূর্ণ সহযোগিতার গুরুত্ব","দায়িত্ব অর্পিত হলে বিশ্বস্ততার সাথে পালন করা","সম্প্রদায়কে ভ্রষ্টতা থেকে রক্ষার চেষ্টা করা"],
  quranRefs:[{surah:20,ayah:29},{surah:19,ayah:53},{surah:20,ayah:90}],
  hadithNote:"হারুন (আঃ)-এর ঘটনা কুরআনভিত্তিক রাখা হয়েছে; হাদীস নম্বর যাচাই ছাড়া যুক্ত করা হয়নি।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:15,name:"যুলকিফল (আঃ)",arabic:"ذُو الْكِفْل",translit:"Dhul-Kifl",altEn:"Dhul-Kifl",role:"ধৈর্যশীল ও পুণ্যবান নবী",ululAzm:false,
  shortIntro:"কুরআনে সংক্ষেপে উল্লেখিত একজন ধৈর্যশীল ও সৎকর্মশীল নবী।",
  biography:"যুলকিফল (আঃ) সম্পর্কে কুরআনে অত্যন্ত সংক্ষিপ্তভাবে উল্লেখ আছে — তাঁকে ধৈর্যশীল এবং সৎকর্মশীলদের অন্তর্ভুক্ত হিসেবে বর্ণনা করা হয়েছে।\n\nতাঁর জীবনের বিস্তারিত ঘটনাবলী কুরআনে উল্লেখ না থাকায় এখানে অতিরিক্ত কোনো অনুমাননির্ভর তথ্য যোগ করা হয়নি।",
  majorEvents:["ধৈর্যশীলদের তালিকায় কুরআনে উল্লেখ (২১:৮৫-৮৬)","সৎকর্মশীল ও উত্তমদের অন্তর্ভুক্তি (৩৮:৪৮)"],
  lessons:["ধৈর্য ও সততা আল্লাহর নিকট প্রিয় গুণ"],
  quranRefs:[{surah:21,ayah:85},{surah:38,ayah:48}],
  hadithNote:"যুলকিফল (আঃ) সম্পর্কে কুরআনের বর্ণনা সীমিত হওয়ায় জীবনী সংক্ষিপ্ত রাখা হয়েছে; হাদীস নম্বর যাচাই ছাড়া যুক্ত করা হয়নি।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:16,name:"দাউদ (আঃ)",arabic:"دَاوُود",translit:"Dawud",altEn:"David",role:"নবী ও প্রজ্ঞাবান শাসক",ululAzm:false,
  shortIntro:"একাধারে নবী ও ন্যায়পরায়ণ শাসক, যাঁকে আল্লাহ যাবূর কিতাব দান করেন এবং লোহাকে নরম করে দেন।",
  biography:"দাউদ (আঃ)-কে আল্লাহ পৃথিবীতে খলীফা (প্রতিনিধি) নিযুক্ত করেন এবং মানুষের মধ্যে ন্যায়বিচার করার নির্দেশ দেন। তাঁকে যাবূর কিতাব দান করা হয় এবং পাহাড় ও পাখিদের তাঁর সাথে আল্লাহর প্রশংসায় নিয়োজিত করা হয়।\n\nআল্লাহ তাঁর জন্য লোহাকে নরম করে দেন, যা দিয়ে তিনি বর্ম তৈরি করতেন। কুরআনে তাঁর সুমধুর কণ্ঠস্বর ও প্রজ্ঞাপূর্ণ বিচারকার্যের উল্লেখ রয়েছে।",
  majorEvents:["পৃথিবীতে খলীফা নিযুক্তি ও ন্যায়বিচারের নির্দেশ (৩৮:২৬)","যাবূর কিতাব প্রাপ্তি (৪:১৬৩)","লোহা নরম করার নিদর্শন ও বর্ম নির্মাণ (৩৪:১০-১১)","পাহাড়-পাখির সাথে আল্লাহর তাসবীহ (৩৮:১৮-১৯)"],
  lessons:["ক্ষমতা পেলে ন্যায়বিচার বজায় রাখা","আল্লাহর নিয়ামতের জন্য কৃতজ্ঞতা প্রকাশ","পরিশ্রম ও দক্ষতার মাধ্যমে জীবিকা অর্জন","আল্লাহর স্মরণে নিয়োজিত থাকা"],
  quranRefs:[{surah:38,ayah:17},{surah:34,ayah:10},{surah:4,ayah:163}],
  hadithNote:"দাউদ (আঃ)-এর জীবনী কুরআনভিত্তিক রাখা হয়েছে; হাদীস নম্বরসহ রেফারেন্স যাচাই-সাপেক্ষে ভবিষ্যতে যুক্ত হবে।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:17,name:"সুলাইমান (আঃ)",arabic:"سُلَيْمَان",translit:"Sulaiman",altEn:"Solomon",role:"দাউদ (আঃ)-এর পুত্র ও নবী-বাদশাহ",ululAzm:false,
  shortIntro:"দাউদ (আঃ)-এর পুত্র, যাঁকে আল্লাহ জিন, বাতাস ও পশু-পাখির ভাষা বোঝার এক ব্যাপক রাজত্ব দান করেন।",
  biography:"সুলাইমান (আঃ) পিতা দাউদ (আঃ)-এর নবুয়ত ও জ্ঞানের উত্তরাধিকারী হন। আল্লাহ তাঁকে বাতাস, জিন এবং পাখিদের ভাষা বোঝার এক অসাধারণ ক্ষমতা দান করেন, যা তিনি আল্লাহর কাছে বিনয়ের সাথে চেয়েছিলেন।\n\nকুরআনে সাবা রাজ্যের রানীর সাথে তাঁর ঘটনা বিস্তারিতভাবে বর্ণিত হয়েছে, যেখানে তিনি প্রজ্ঞা ও কূটনীতির মাধ্যমে রানীকে তাওহীদের দিকে আহ্বান জানান এবং রানী শেষে ইসলাম গ্রহণ করেন।",
  majorEvents:["পিতার নবুয়ত ও জ্ঞানের উত্তরাধিকার (২৭:১৬)","বাতাস ও জিনের উপর কর্তৃত্বলাভ (৩৪:১২)","পাখিদের ভাষা বোঝার ক্ষমতা (২৭:১৬)","সাবা রাজ্যের রানীর সাথে ঘটনা ও তাঁর ইসলাম গ্রহণ (২৭:২২-৪৪)"],
  lessons:["ক্ষমতা ও সম্পদ পেয়েও বিনয়ী থাকা","আল্লাহর নিয়ামতের জন্য কৃতজ্ঞতা প্রকাশ","প্রজ্ঞা ও কূটনীতির মাধ্যমে দাওয়াত দেওয়া","প্রতিটি নিয়ামত আল্লাহর পরীক্ষা"],
  quranRefs:[{surah:27,ayah:16},{surah:34,ayah:12},{surah:27,ayah:44}],
  hadithNote:"সুলাইমান (আঃ)-এর জীবনী কুরআনভিত্তিক রাখা হয়েছে; হাদীস নম্বরসহ রেফারেন্স যাচাই-সাপেক্ষে ভবিষ্যতে যুক্ত হবে।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:18,name:"ইলিয়াস (আঃ)",arabic:"إِلْيَاس",translit:"Ilyas",altEn:"Elijah",role:"মূর্তিপূজার বিরুদ্ধে সংগ্রামী নবী",ululAzm:false,
  shortIntro:"বাল দেবতার পূজারী এক সম্প্রদায়ের কাছে প্রেরিত নবী, যিনি তাদের একমাত্র আল্লাহর ইবাদতের দিকে আহ্বান জানান।",
  biography:"ইলিয়াস (আঃ) এমন এক সম্প্রদায়ের কাছে প্রেরিত হন যারা 'বাল' নামক এক মূর্তির পূজা করত। তিনি তাদের এই মূর্তিপূজা পরিহার করে সর্বোত্তম স্রষ্টা আল্লাহর ইবাদতের দিকে আহ্বান জানান।\n\nকুরআনে তাঁকে সৎকর্মশীল রাসূলদের অন্তর্ভুক্ত হিসেবে উল্লেখ করা হয়েছে এবং পরবর্তী প্রজন্মে তাঁর সুনাম রেখে দেওয়া হয়েছে বলে বর্ণিত।",
  majorEvents:["বাল-পূজারী সম্প্রদায়ের কাছে দাওয়াত (৩৭:১২৩-১২৫)","মূর্তিপূজা পরিহারের আহ্বান (৩৭:১২৫-১২৬)","সৎকর্মশীল রাসূলদের অন্তর্ভুক্তি (৩৭:১৩০-১৩২)"],
  lessons:["মূর্তিপূজা ও শিরকের বিরুদ্ধে দৃঢ় অবস্থান","সৎকর্মের মাধ্যমে সুনাম অক্ষুণ্ণ রাখা যায়","দাওয়াতের কাজে অবিচল থাকা"],
  quranRefs:[{surah:37,ayah:123},{surah:6,ayah:85}],
  hadithNote:"ইলিয়াস (আঃ) সম্পর্কে কুরআনের বর্ণনা সংক্ষিপ্ত; হাদীস নম্বর যাচাই ছাড়া যুক্ত করা হয়নি।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:19,name:"আল-ইয়াসা (আঃ)",arabic:"الْيَسَع",translit:"Al-Yasa",altEn:"Elisha",role:"ধৈর্যশীল ও উত্তম নবী",ululAzm:false,
  shortIntro:"কুরআনে সংক্ষেপে উল্লেখিত একজন সৎকর্মশীল ও শ্রেষ্ঠ নবী।",
  biography:"আল-ইয়াসা (আঃ) সম্পর্কে কুরআনে দুটি স্থানে সংক্ষিপ্তভাবে উল্লেখ রয়েছে, যেখানে তাঁকে সৎকর্মশীল ও শ্রেষ্ঠদের অন্তর্ভুক্ত হিসেবে বর্ণনা করা হয়েছে।\n\nতাঁর জীবনের বিস্তারিত বিবরণ কুরআনে না থাকায় এখানে অনুমাননির্ভর কোনো তথ্য যোগ করা হয়নি।",
  majorEvents:["সৎকর্মশীলদের তালিকায় কুরআনে উল্লেখ (৬:৮৬)","শ্রেষ্ঠদের অন্তর্ভুক্তি (৩৮:৪৮)"],
  lessons:["সততা ও সৎকর্ম আল্লাহর নিকট মর্যাদাপূর্ণ"],
  quranRefs:[{surah:6,ayah:86},{surah:38,ayah:48}],
  hadithNote:"আল-ইয়াসা (আঃ) সম্পর্কে কুরআনের বর্ণনা সীমিত হওয়ায় জীবনী সংক্ষিপ্ত রাখা হয়েছে; হাদীস নম্বর যাচাই ছাড়া যুক্ত করা হয়নি।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:20,name:"ইউনুস (আঃ)",arabic:"يُونُس",translit:"Yunus",altEn:"Jonah",role:"মাছের উদরে দুআ কবুলকারী নবী",ululAzm:false,
  shortIntro:"রাগান্বিত হয়ে সম্প্রদায় ত্যাগ করার পর মাছের উদরে আল্লাহর কাছে ক্ষমা প্রার্থনা করেন এবং মুক্তি পান।",
  biography:"ইউনুস (আঃ) তাঁর সম্প্রদায়ের প্রতি দাওয়াতের কাজে হতাশ হয়ে আল্লাহর অনুমতি ছাড়াই তাদের ত্যাগ করে চলে যান। এক জাহাজে ভ্রমণকালে ঝড়ের মুখে তাঁকে সাগরে নিক্ষিপ্ত হতে হয়, এবং একটি বড় মাছ তাঁকে গিলে ফেলে।\n\nমাছের উদরের অন্ধকারে তিনি আল্লাহর কাছে আন্তরিকভাবে তাওবা করেন ও তাসবীহ পাঠ করেন। আল্লাহ তাঁর দুআ কবুল করে তাঁকে মুক্তি দেন। এদিকে তাঁর সম্প্রদায়, ইউনুস (আঃ) চলে যাওয়ার পর, সম্মিলিতভাবে তাওবা করলে আল্লাহ তাদের উপর থেকে শাস্তি প্রত্যাহার করে নেন — কুরআনে এটি একমাত্র জাতি হিসেবে উল্লেখিত যাদের ঈমান তাদের উপকারে এসেছিল আযাব প্রত্যক্ষ করার পরও।",
  majorEvents:["সম্প্রদায় ত্যাগ ও সাগরযাত্রা (৩৭:১৪০)","মাছের উদরে নিক্ষিপ্ত হওয়া (৩৭:১৪২)","অন্ধকারে আল্লাহর কাছে তাওবা ও তাসবীহ (২১:৮৭)","আল্লাহর ক্ষমা ও মুক্তিলাভ (৩৭:১৪৫)","সম্প্রদায়ের তাওবা ও শাস্তি প্রত্যাহার (১০:৯৮)"],
  lessons:["হতাশাগ্রস্ত অবস্থায়ও আল্লাহর প্রতি আশাবাদী থাকা","কঠিন মুহূর্তে আন্তরিক তাওবার গুরুত্ব","আল্লাহর তাসবীহ ও স্মরণ সংকট থেকে মুক্তির মাধ্যম","দায়িত্ব থেকে ধৈর্যহীন হয়ে পালিয়ে না যাওয়া"],
  quranRefs:[{surah:37,ayah:139},{surah:21,ayah:87},{surah:68,ayah:48}],
  hadithNote:"ইউনুস (আঃ)-এর জীবনী কুরআনভিত্তিক রাখা হয়েছে; হাদীস নম্বরসহ রেফারেন্স যাচাই-সাপেক্ষে ভবিষ্যতে যুক্ত হবে।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:21,name:"যাকারিয়া (আঃ)",arabic:"زَكَرِيَّا",translit:"Zakariya",altEn:"Zechariah",role:"বৃদ্ধ বয়সে সন্তানের জন্য দুআকারী নবী",ululAzm:false,
  shortIntro:"মারইয়াম (আঃ)-এর অভিভাবক ও ইয়াহইয়া (আঃ)-এর পিতা, যিনি বৃদ্ধ বয়সেও আল্লাহর কাছে সন্তান প্রার্থনা করেন।",
  biography:"যাকারিয়া (আঃ) মারইয়াম (আঃ)-এর দেখাশোনার দায়িত্বে ছিলেন। তাঁর কাছে মারইয়াম (আঃ)-এর জন্য অসময়ে আসা রিযিক দেখে তিনি অনুপ্রাণিত হয়ে বৃদ্ধ বয়স ও স্ত্রীর বন্ধ্যাত্ব সত্ত্বেও আল্লাহর কাছে একটি সন্তান প্রার্থনা করেন।\n\nআল্লাহ তাঁর দুআ কবুল করে তাঁকে ইয়াহইয়া (আঃ) নামক পুত্রের সুসংবাদ দেন এবং নিদর্শনস্বরূপ তিন দিন তাঁর কথা বলার ক্ষমতা রহিত করে দেন।",
  majorEvents:["মারইয়াম (আঃ)-এর অভিভাবকত্ব","বৃদ্ধ বয়সে সন্তানের জন্য দুআ (১৯:৩-৬)","ইয়াহইয়া (আঃ)-এর জন্মের সুসংবাদ (১৯:৭)","তিন দিন কথা বলতে না পারার নিদর্শন (১৯:১০)"],
  lessons:["বৃদ্ধ বয়সেও আল্লাহর রহমত থেকে নিরাশ না হওয়া","আন্তরিক দুআর গুরুত্ব","আল্লাহর ক্ষমতার প্রতি পূর্ণ আস্থা"],
  quranRefs:[{surah:19,ayah:2},{surah:19,ayah:7},{surah:21,ayah:89}],
  hadithNote:"যাকারিয়া (আঃ)-এর জীবনী কুরআনভিত্তিক রাখা হয়েছে; হাদীস নম্বর যাচাই ছাড়া যুক্ত করা হয়নি।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:22,name:"ইয়াহইয়া (আঃ)",arabic:"يَحْيَىٰ",translit:"Yahya",altEn:"John",role:"শৈশবেই প্রজ্ঞাপ্রাপ্ত নবী",ululAzm:false,
  shortIntro:"যাকারিয়া (আঃ)-এর পুত্র, যাঁকে আল্লাহ শৈশব থেকেই প্রজ্ঞা ও কোমল হৃদয় দান করেন।",
  biography:"ইয়াহইয়া (আঃ)-কে আল্লাহ শৈশবেই কিতাব দৃঢ়ভাবে ধারণ করার নির্দেশ দেন এবং তাঁকে প্রজ্ঞা, স্নেহশীলতা ও পবিত্রতা দান করেন। তিনি পিতা-মাতার প্রতি বাধ্য ও অহংকারমুক্ত ছিলেন।\n\nকুরআনে তাঁর জন্মের দিন, মৃত্যুর দিন ও পুনরুত্থানের দিন — এই তিন সময়েই তাঁর প্রতি শান্তি বর্ষিত হওয়ার কথা উল্লেখ করা হয়েছে।",
  majorEvents:["জন্মের সুসংবাদ ও নামকরণ (১৯:৭)","শৈশবেই প্রজ্ঞা ও কিতাব ধারণের নির্দেশ (১৯:১২)","পিতা-মাতার প্রতি বাধ্যতা ও কোমলতা (১৯:১৩-১৪)"],
  lessons:["অল্প বয়সেও দায়িত্বশীল ও প্রজ্ঞাবান হওয়া সম্ভব","পিতা-মাতার প্রতি বাধ্য থাকা","বিনয়ী ও কোমল হৃদয়ের হওয়া"],
  quranRefs:[{surah:19,ayah:12},{surah:3,ayah:39}],
  hadithNote:"ইয়াহইয়া (আঃ)-এর জীবনী কুরআনভিত্তিক রাখা হয়েছে; হাদীস নম্বর যাচাই ছাড়া যুক্ত করা হয়নি।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:23,name:"ঈসা (আঃ)",arabic:"عِيسَىٰ",translit:"Isa",altEn:"Jesus",role:"রূহুল্লাহ",ululAzm:true,
  shortIntro:"উলুল আযম নবী, মারইয়াম (আঃ)-এর গর্ভে অলৌকিকভাবে জন্মগ্রহণ করেন এবং বনী ইসরাঈলের কাছে প্রেরিত হন।",
  biography:"কুরআন অনুযায়ী ঈসা (আঃ) মারইয়াম (আঃ)-এর গর্ভে পিতা ছাড়াই আল্লাহর সরাসরি হুকুমে জন্মগ্রহণ করেন — যেমন আদম (আঃ)-কে সৃষ্টি করা হয়েছিল। জন্মের পরই শিশু অবস্থায় তিনি কথা বলে মা মারইয়াম (আঃ)-এর সতীত্বের সাক্ষ্য দেন।\n\nতিনি বনী ইসরাঈলের কাছে প্রেরিত হন, ইনজীল প্রাপ্ত হন এবং আল্লাহর অনুমতিক্রমে অসুস্থ রোগ নিরাময় ও মৃতকে জীবিত করার মতো নিদর্শন প্রদর্শন করেন। ইসলামী বিশ্বাস অনুযায়ী তাঁকে ক্রুশবিদ্ধ করা হয়নি, বরং আল্লাহ তাঁকে নিজের কাছে উঠিয়ে নেন এবং কিয়ামতের নিকটবর্তী সময়ে তাঁর পুনরাগমনের কথা ইসলামী বিশ্বাসে উল্লেখ আছে।",
  majorEvents:["পিতা ছাড়া অলৌকিক জন্ম (১৯:১৬-২২)","শিশু অবস্থায় কথা বলা (১৯:২৯-৩৩)","আল্লাহর অনুমতিতে বিভিন্ন নিদর্শন প্রদর্শন (৩:৪৯)","ক্রুশবিদ্ধ না হয়ে আল্লাহর নিকট উত্তোলন (৪:১৫৭-১৫৮)"],
  lessons:["আল্লাহর সৃষ্টিক্ষমতা সীমাহীন","মায়ের প্রতি সম্মান ও ভালোবাসা","আল্লাহর একত্বে বিশ্বাস অটুট রাখা","নিদর্শন প্রদর্শনের কৃতিত্ব সবসময় আল্লাহর, নবীর নিজস্ব নয়"],
  quranRefs:[{surah:19,ayah:16},{surah:3,ayah:45},{surah:4,ayah:157}],
  hadithNote:"ঈসা (আঃ)-এর জীবনী কুরআনভিত্তিক রাখা হয়েছে; নির্দিষ্ট হাদীস নম্বরসহ রেফারেন্স যাচাই-সাপেক্ষে ভবিষ্যতে যুক্ত হবে।",
  sources:["কুরআন — Al Quran Cloud API"]},

 {id:24,name:"মুহাম্মাদ ﷺ",arabic:"مُحَمَّد",translit:"Muhammad",altEn:"Muhammad",role:"সর্বশেষ নবী ও রাসূল",ululAzm:true,
  shortIntro:"৬১০ খ্রিষ্টাব্দে মক্কায় নবুয়ত লাভ করেন এবং কুরআন অনুযায়ী সমগ্র মানবজাতির জন্য রহমতস্বরূপ প্রেরিত সর্বশেষ নবী।",
  biography:"মুহাম্মাদ ﷺ মক্কায় জন্মগ্রহণ করেন এবং ৪০ বছর বয়সে হেরা গুহায় প্রথম ওহী লাভের মাধ্যমে নবুয়ত প্রাপ্ত হন। তিনি ২৩ বছর ধরে কুরআনের বার্তা প্রচার করেন — প্রথমে মক্কায় গোপনে ও পরে প্রকাশ্যে, এবং পরবর্তীতে মদীনায় হিজরতের পর একটি পূর্ণাঙ্গ মুসলিম সমাজ গঠন করেন।\n\nকুরআনে তাঁকে সমগ্র বিশ্বজগতের জন্য রহমতস্বরূপ এবং নবীদের ধারাবাহিকতার সমাপ্তিকারী হিসেবে উল্লেখ করা হয়েছে। তাঁর জীবনের বিস্তারিত ও সময়ানুক্রমিক ঘটনাবলী — জন্ম, নবুয়তলাভ, হিজরত, বদর-উহুদ-খন্দকের যুদ্ধ, হুদাইবিয়ার সন্ধি ও মক্কা বিজয় — সহীহ হাদীস ও সীরাত গ্রন্থের রেফারেন্সসহ উপরের 'ইসলামের ইতিহাস' টাইমলাইনে সংরক্ষিত আছে।",
  majorEvents:["মক্কায় জন্ম ও শৈশব","হেরা গুহায় প্রথম ওহী লাভ (৯৬:১-৫)","মক্কা থেকে মদীনায় হিজরত","মদীনায় মুসলিম সমাজ গঠন","মক্কা বিজয় ও সাধারণ ক্ষমা ঘোষণা"],
  lessons:["সততা ও বিশ্বস্ততা চরিত্রের ভিত্তি","বিপদেও ধৈর্য ও অবিচলতা বজায় রাখা","শত্রুর প্রতিও ক্ষমাশীলতা প্রদর্শন","সমগ্র মানবজাতির জন্য রহমত হয়ে ওঠা"],
  quranRefs:[{surah:33,ayah:40},{surah:21,ayah:107},{surah:68,ayah:4}],
  hadithNote:"মুহাম্মাদ ﷺ-এর জীবনের সময়ানুক্রমিক ও সহীহ হাদীস-রেফারেন্সসহ বিবরণের জন্য উপরের সীরাত/ইতিহাস টাইমলাইন দেখুন, যেখানে প্রতিটি ঘটনার সাথে যাচাইকৃত সূত্র উল্লেখ করা আছে।",
  sources:["কুরআন — Al Quran Cloud API","সহীহ আল-বুখারি ও সহীহ মুসলিম (সীরাত টাইমলাইনে উল্লেখিত)","ইবনে হিশাম — সীরাতুন নবী"]},

 {id:25,name:"আইয়ূব (আঃ)",arabic:"أَيُّوب",translit:"Ayyub",altEn:"Job",role:"ধৈর্যের প্রতীক",ululAzm:false,
  shortIntro:"দীর্ঘ রোগ ও পরীক্ষার মধ্য দিয়ে গিয়েও আল্লাহর প্রতি ধৈর্য ও কৃতজ্ঞতা বজায় রাখেন।",
  biography:"আইয়ূব (আঃ) দীর্ঘকাল ধরে কঠিন রোগ-ব্যাধি ও সম্পদ-সন্তান হারানোর মতো পরীক্ষার মধ্য দিয়ে যান। এত কষ্টের মধ্যেও তিনি কখনো আল্লাহর প্রতি অভিযোগ করেননি, বরং ধৈর্য ও কৃতজ্ঞতার সাথে তা সহ্য করেন।\n\nঅবশেষে তিনি বিনম্রভাবে আল্লাহর কাছে কষ্ট থেকে মুক্তির জন্য দুআ করেন, এবং আল্লাহ তাঁর দুআ কবুল করে তাঁকে আরোগ্য দান করেন এবং তাঁর পরিবার ও সম্পদ পুনরায় ফিরিয়ে দেন, বরং দ্বিগুণ করে দেন।",
  majorEvents:["দীর্ঘ রোগ ও পরীক্ষার সম্মুখীন হওয়া (২১:৮৩)","ধৈর্য ও কৃতজ্ঞতার সাথে পরীক্ষা মোকাবিলা (৩৮:৪৪)","বিনম্র দুআ ও আল্লাহর সাড়া (২১:৮৪)","আরোগ্যলাভ ও দ্বিগুণ নিয়ামত প্রাপ্তি (৩৮:৪৩)"],
  lessons:["কঠিন পরীক্ষাতেও আল্লাহর প্রতি অভিযোগহীন থাকা","ধৈর্যের প্রতিদান আল্লাহর কাছে সংরক্ষিত","বিনম্র দুআ আল্লাহর নিকট প্রিয়","নিয়ামত হারালেও কৃতজ্ঞতা বজায় রাখা"],
  quranRefs:[{surah:21,ayah:83},{surah:38,ayah:41},{surah:38,ayah:44}],
  hadithNote:"আইয়ূব (আঃ)-এর জীবনী কুরআনভিত্তিক রাখা হয়েছে; হাদীস নম্বরসহ রেফারেন্স যাচাই-সাপেক্ষে ভবিষ্যতে যুক্ত হবে।",
  sources:["কুরআন — Al Quran Cloud API"]}
];

/* ============================================================
   ISLAMIC KNOWLEDGE LIBRARY
   ------------------------------------------------------------
   Architecture note (source-integrity):
   - Every Quran ayah shown in an article is fetched LIVE from the
     same verified Al Quran Cloud API already used in the Quran
     section (Arabic Uthmani script, Saheeh International EN,
     Muhiuddin Khan BN). We only store {surah, ayah} coordinates
     here -- never the ayah text itself.
   - Every Hadith shown is fetched LIVE from the same fawazahmed0
     hadith-api mirror already used in the Hadith section. We only
     store {collection, number}. Book/section boundaries for every
     Abu Dawud reference below were cross-checked against the
     collection's own published index (info.json) so each number
     is guaranteed to fall inside the stated Kitab (book).
   - All explanatory prose (summary/explanation/lessons/practice)
     is written by the editorial team, clearly separated from the
     Quran/Hadith evidence, and never presented as if it were a
     translation or a hadith itself.
   - Topics with no independently verifiable Quran/Hadith reference
     yet are listed as DRAFT ("উৎস যাচাই প্রয়োজন") rather than
     published with invented evidence, per site policy. */

const KNOWLEDGE_CATS=[
 {key:"aqeedah",icon:"<svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 3 20 7v10l-8 4-8-4V7Z'/><path d='M4 7 12 11 20 7M12 11v10'/></svg>",title:"আকীদা (Aqeedah)",desc:"ইসলামী বিশ্বাসের মূলনীতি সম্পর্কে ধারণা।"},
 {key:"salah",icon:"<svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 20h16M6 20v-5a6 6 0 0 1 12 0v5M12 9V4M10 4h4M9 9a3 3 0 0 1 6 0'/></svg>",title:"সালাত (Salah)",desc:"নামাজের নিয়ম, গুরুত্ব ও শিষ্টাচার।"},
 {key:"sawm",icon:"<svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M20 14.2A8.5 8.5 0 1 1 9.8 4 6.8 6.8 0 0 0 20 14.2Z'/></svg>",title:"সাওম (Sawm)",desc:"রোজার বিধিবিধান ও ফযীলত।"},
 {key:"zakat",icon:"<svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M7 11c-.5-2.8-.3-5.2.2-7 .2-.6.9-.6 1.1 0 .5 1.6.7 3.6.6 5.4'/><path d='M4.7 12.3c-.9-2.4-1.2-4.5-1-6.1.1-.6.9-.6 1.1 0 .8 1.5 1.4 3.2 1.6 4.9'/><path d='M9.3 10.2c.1-1.8.4-3.3.9-4.2.3-.5.9-.5 1.1 0 .4.9.7 2.3 .8 4.1'/><path d='M3.8 13.8c3.6-1.3 5.4-.5 6.1 2 .4 1.7-.3 3.4-1.6 4.5'/><path d='M17 11c.5-2.8.3-5.2-.2-7-.2-.6-.9-.6-1.1 0-.5 1.6-.7 3.6-.6 5.4'/><path d='M19.3 12.3c.9-2.4 1.2-4.5 1-6.1-.1-.6-.9-.6-1.1 0-.8 1.5-1.4 3.2-1.6 4.9'/><path d='M14.7 10.2c-.1-1.8-.4-3.3-.9-4.2-.3-.5-.9-.5-1.1 0-.4.9-.7 2.3 .8 4.1'/><path d='M20.2 13.8c-3.6-1.3-5.4-.5-6.1 2-.4 1.7.3 3.4 1.6 4.5'/></svg>",title:"যাকাত (Zakat)",desc:"সম্পদের হক ও যাকাতের নিয়মাবলী।"},
 {key:"hajj",icon:"<svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 3 20 7v10l-8 4-8-4V7Z'/><path d='M4 7 12 11 20 7M12 11v10'/></svg>",title:"হজ্জ (Hajj)",desc:"হজ্জের ধাপসমূহ ও তাৎপর্য।"},
 {key:"adab",icon:"<svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 2 13.4 9.6 21 12 13.4 14.4 12 22 10.6 14.4 3 12 10.6 9.6Z'/></svg>",title:"ইসলামী শিষ্টাচার",desc:"দৈনন্দিন জীবনে ইসলামিক আদব-কায়দা।"},
 {key:"halal",icon:"<svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 4v16M6 4h12M4 9h5M15 9h5'/><path d='M4 9 1.8 14a2.8 2.8 0 0 0 5.4 0Z'/><path d='M20 9l-2.2 5a2.8 2.8 0 0 0 5.4 0Z'/></svg>",title:"হালাল ও হারাম",desc:"বৈধ-অবৈধ বিষয়ে মৌলিক নির্দেশিকা।"},
 {key:"seerah",icon:"<svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5Z'/><path d='M12 6v13'/><path d='m12 9.6 1 1-1 1-1-1Z'/></svg>",title:"সীরাত (Seerah)",desc:"রাসূলুল্লাহ ﷺ-এর জীবনী শিক্ষা।"},
 {key:"akhlaq",icon:"<svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M3 12l4-3 3 2 3-2 4 3'/><path d='M7 9l4 8 3-2M17 9l-3.5 7.5'/></svg>",title:"ইসলামী নৈতিকতা",desc:"চরিত্র গঠন ও সামাজিক দায়িত্ব।"},
 {key:"family",icon:"<svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><circle cx='8' cy='9' r='3'/><circle cx='16' cy='9' r='3'/><path d='M3 20c0-3 2.2-5 5-5s5 2 5 5M11 20c0-3 2.2-5 5-5s5 2 5 5'/></svg>",title:"পরিবার ও সমাজ",desc:"পারিবারিক বন্ধন ও সামাজিক শিক্ষা।"},
 {key:"daily",icon:"<svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><rect x='4' y='5.5' width='16' height='14' rx='1.5'/><path d='M4 9.5h16M8 3.5v3M16 3.5v3'/></svg>",title:"দৈনন্দিন আমল",desc:"প্রতিদিনের ইসলামিক জীবনযাত্রার নির্দেশনা।"},
 {key:"dhikr",icon:"<svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><circle class='li-ic-fill' cx='12' cy='3' r='1.5' stroke='none'/><circle class='li-ic-fill' cx='16.7' cy='4.53' r='1.5' stroke='none'/><circle class='li-ic-fill' cx='19.61' cy='8.53' r='1.5' stroke='none'/><circle class='li-ic-fill' cx='19.61' cy='13.47' r='1.5' stroke='none'/><circle class='li-ic-fill' cx='16.7' cy='17.47' r='1.5' stroke='none'/><circle class='li-ic-fill' cx='7.3' cy='17.47' r='1.5' stroke='none'/><circle class='li-ic-fill' cx='4.39' cy='13.47' r='1.5' stroke='none'/><circle class='li-ic-fill' cx='4.39' cy='8.53' r='1.5' stroke='none'/><circle class='li-ic-fill' cx='7.3' cy='4.53' r='1.5' stroke='none'/><path d='M12 19v3.3'/><circle class='li-ic-fill' cx='12' cy='23' r='1' stroke='none'/></svg>",title:"যিকির ও দোয়া",desc:"আল্লাহর স্মরণ ও দোয়ার গুরুত্ব।"}
];

/* Published, fully-sourced articles (pilot set -- one flagship
   article per category). Additional topics per category are listed
   in KNOWLEDGE_DRAFTS below as "coming soon" until they pass the
   same verification workflow. */
const KNOWLEDGE_ARTICLES=[]; // filled by assets/data/articles.js

/* Draft / not-yet-published topics per category, exactly matching the
   requested taxonomy. These render as "সোর্স যাচাই প্রয়োজন" chips so
   the full topic map is visible without ever fabricating evidence. */
const KNOWLEDGE_DRAFTS={
 aqeedah:[],
 salah:[],
 sawm:[],
 zakat:[],
 hajj:[],
 adab:[],
 halal:[],
 seerah:[],
 akhlaq:[],
 family:[],
 daily:[],
 dhikr:[]
};

// ============================================================
// 99 NAMES OF ALLAH — structured dataset
// Arabic spellings, transliterations and short meanings follow the
// standard, widely-circulated Asma-ul-Husna list (as popularly
// narrated via Sunan al-Tirmidhi). Scholars differ slightly on the
// exact order/wording of a few names in different narrations — this
// is disclosed to the user in the detail view rather than presented
// as the single definitive ordering.
// Each entry: id, ar (Arabic), tr (transliteration), bn (Bangla
// meaning), en (English meaning), cat (category keys for filtering).
// Explanations / reflections / lessons are generated from verified,
// category-level educational content (see NAMES_CAT below) combined
// with each name's specific meaning — nothing here invents hadith
// numbers, ayah references, or scholarly quotations.
const NAMES99=[
{
"id": 1,
"ar": "الله",
"tr": "Allah",
"bn": "আল্লাহ্‌ — সর্বশ্রেষ্ঠ সত্তা",
"en": "The One True God",
"cat": [
"power"
]
},
{
"id": 2,
"ar": "الرحمن",
"tr": "Ar-Rahman",
"bn": "পরম করুণাময়",
"en": "The Most Gracious",
"cat": [
"mercy"
]
},
{
"id": 3,
"ar": "الرحيم",
"tr": "Ar-Rahim",
"bn": "অসীম দয়ালু",
"en": "The Most Merciful",
"cat": [
"mercy"
]
},
{
"id": 4,
"ar": "الملك",
"tr": "Al-Malik",
"bn": "পরম অধিপতি",
"en": "The King, The Sovereign Lord",
"cat": [
"power",
"justice"
]
},
{
"id": 5,
"ar": "القدوس",
"tr": "Al-Quddus",
"bn": "পরম পবিত্র",
"en": "The Most Holy",
"cat": [
"power"
]
},
{
"id": 6,
"ar": "السلام",
"tr": "As-Salam",
"bn": "শান্তির উৎস",
"en": "The Source of Peace",
"cat": [
"mercy",
"protection"
]
},
{
"id": 7,
"ar": "المؤمن",
"tr": "Al-Mu'min",
"bn": "নিরাপত্তা দানকারী",
"en": "The Giver of Faith and Security",
"cat": [
"protection"
]
},
{
"id": 8,
"ar": "المهيمن",
"tr": "Al-Muhaymin",
"bn": "রক্ষাকারী তত্ত্বাবধায়ক",
"en": "The Guardian, The Protector",
"cat": [
"protection"
]
},
{
"id": 9,
"ar": "العزيز",
"tr": "Al-Aziz",
"bn": "পরাক্রমশালী",
"en": "The Almighty, The Mighty",
"cat": [
"power"
]
},
{
"id": 10,
"ar": "الجبار",
"tr": "Al-Jabbar",
"bn": "পরাক্রান্ত",
"en": "The Compeller, The Irresistible",
"cat": [
"power",
"justice"
]
},
{
"id": 11,
"ar": "المتكبر",
"tr": "Al-Mutakabbir",
"bn": "মহিমান্বিত",
"en": "The Supreme in Greatness",
"cat": [
"power"
]
},
{
"id": 12,
"ar": "الخالق",
"tr": "Al-Khaliq",
"bn": "স্রষ্টা",
"en": "The Creator",
"cat": [
"creation"
]
},
{
"id": 13,
"ar": "البارئ",
"tr": "Al-Bari",
"bn": "সৃষ্টিকারক",
"en": "The Evolver, The Maker",
"cat": [
"creation"
]
},
{
"id": 14,
"ar": "المصور",
"tr": "Al-Musawwir",
"bn": "আকৃতিদানকারী",
"en": "The Fashioner, The Shaper",
"cat": [
"creation"
]
},
{
"id": 15,
"ar": "الغفار",
"tr": "Al-Ghaffar",
"bn": "পরম ক্ষমাশীল",
"en": "The Great Forgiver",
"cat": [
"forgiveness"
]
},
{
"id": 16,
"ar": "القهار",
"tr": "Al-Qahhar",
"bn": "সর্বজয়ী",
"en": "The Subduer, The Ever-Dominant",
"cat": [
"power",
"justice"
]
},
{
"id": 17,
"ar": "الوهاب",
"tr": "Al-Wahhab",
"bn": "মহাদাতা",
"en": "The Bestower",
"cat": [
"provision"
]
},
{
"id": 18,
"ar": "الرزاق",
"tr": "Ar-Razzaq",
"bn": "রিযিকদাতা",
"en": "The Provider",
"cat": [
"provision"
]
},
{
"id": 19,
"ar": "الفتاح",
"tr": "Al-Fattah",
"bn": "মহাবিজয়দাতা",
"en": "The Opener, The Judge",
"cat": [
"justice",
"guidance"
]
},
{
"id": 20,
"ar": "العليم",
"tr": "Al-Alim",
"bn": "সর্বজ্ঞ",
"en": "The All-Knowing",
"cat": [
"knowledge"
]
},
{
"id": 21,
"ar": "القابض",
"tr": "Al-Qabid",
"bn": "সংকোচনকারী",
"en": "The Constrictor, The Withholder",
"cat": [
"power",
"provision"
]
},
{
"id": 22,
"ar": "الباسط",
"tr": "Al-Basit",
"bn": "প্রসারণকারী",
"en": "The Expander, The Extender",
"cat": [
"provision",
"power"
]
},
{
"id": 23,
"ar": "الخافض",
"tr": "Al-Khafid",
"bn": "অবনতকারী",
"en": "The Abaser",
"cat": [
"justice",
"power"
]
},
{
"id": 24,
"ar": "الرافع",
"tr": "Ar-Rafi",
"bn": "উন্নতকারী",
"en": "The Exalter",
"cat": [
"power",
"mercy"
]
},
{
"id": 25,
"ar": "المعز",
"tr": "Al-Mu'izz",
"bn": "সম্মানদানকারী",
"en": "The Honorer, Bestower of Honor",
"cat": [
"power"
]
},
{
"id": 26,
"ar": "المذل",
"tr": "Al-Mudhill",
"bn": "অপমানকারী",
"en": "The Humiliator, The Dishonorer",
"cat": [
"justice",
"power"
]
},
{
"id": 27,
"ar": "السميع",
"tr": "As-Sami",
"bn": "সর্বশ্রোতা",
"en": "The All-Hearing",
"cat": [
"knowledge",
"protection"
]
},
{
"id": 28,
"ar": "البصير",
"tr": "Al-Basir",
"bn": "সর্বদ্রষ্টা",
"en": "The All-Seeing",
"cat": [
"knowledge",
"protection"
]
},
{
"id": 29,
"ar": "الحكم",
"tr": "Al-Hakam",
"bn": "মহাবিচারক",
"en": "The Judge",
"cat": [
"justice"
]
},
{
"id": 30,
"ar": "العدل",
"tr": "Al-Adl",
"bn": "পরম ন্যায়পরায়ণ",
"en": "The Utterly Just",
"cat": [
"justice"
]
},
{
"id": 31,
"ar": "اللطيف",
"tr": "Al-Latif",
"bn": "সূক্ষ্মদর্শী",
"en": "The Subtle, The Most Gentle",
"cat": [
"mercy",
"knowledge"
]
},
{
"id": 32,
"ar": "الخبير",
"tr": "Al-Khabir",
"bn": "সর্ববিষয়ে অবগত",
"en": "The All-Aware",
"cat": [
"knowledge"
]
},
{
"id": 33,
"ar": "الحليم",
"tr": "Al-Halim",
"bn": "পরম সহনশীল",
"en": "The Forbearing, The Most Clement",
"cat": [
"mercy"
]
},
{
"id": 34,
"ar": "العظيم",
"tr": "Al-Azim",
"bn": "মহিমান্বিত",
"en": "The Magnificent, The Supreme",
"cat": [
"power"
]
},
{
"id": 35,
"ar": "الغفور",
"tr": "Al-Ghafur",
"bn": "ক্ষমাশীল",
"en": "The Forgiving",
"cat": [
"forgiveness"
]
},
{
"id": 36,
"ar": "الشكور",
"tr": "Ash-Shakur",
"bn": "গুণগ্রাহী",
"en": "The Most Appreciative, The Grateful",
"cat": [
"mercy",
"provision"
]
},
{
"id": 37,
"ar": "العلي",
"tr": "Al-Ali",
"bn": "সর্বোচ্চ",
"en": "The Most High",
"cat": [
"power"
]
},
{
"id": 38,
"ar": "الكبير",
"tr": "Al-Kabir",
"bn": "মহান",
"en": "The Greatest",
"cat": [
"power"
]
},
{
"id": 39,
"ar": "الحفيظ",
"tr": "Al-Hafiz",
"bn": "রক্ষাকারী",
"en": "The Preserver",
"cat": [
"protection"
]
},
{
"id": 40,
"ar": "المقيت",
"tr": "Al-Muqit",
"bn": "পুষ্টিদাতা",
"en": "The Sustainer, The Nourisher",
"cat": [
"provision"
]
},
{
"id": 41,
"ar": "الحسيب",
"tr": "Al-Hasib",
"bn": "হিসাবগ্রহণকারী",
"en": "The Reckoner",
"cat": [
"justice",
"knowledge"
]
},
{
"id": 42,
"ar": "الجليل",
"tr": "Al-Jalil",
"bn": "মহিমান্বিত সত্তা",
"en": "The Majestic",
"cat": [
"power"
]
},
{
"id": 43,
"ar": "الكريم",
"tr": "Al-Karim",
"bn": "মহানুভব",
"en": "The Most Generous, The Bountiful",
"cat": [
"provision",
"mercy"
]
},
{
"id": 44,
"ar": "الرقيب",
"tr": "Ar-Raqib",
"bn": "পর্যবেক্ষক",
"en": "The Watchful",
"cat": [
"protection",
"knowledge"
]
},
{
"id": 45,
"ar": "المجيب",
"tr": "Al-Mujib",
"bn": "প্রার্থনা কবুলকারী",
"en": "The Responsive, Answerer of Prayers",
"cat": [
"mercy",
"guidance"
]
},
{
"id": 46,
"ar": "الواسع",
"tr": "Al-Wasi",
"bn": "সর্বব্যাপী",
"en": "The All-Encompassing, The Vast",
"cat": [
"provision",
"knowledge"
]
},
{
"id": 47,
"ar": "الحكيم",
"tr": "Al-Hakim",
"bn": "প্রজ্ঞাময়",
"en": "The All-Wise",
"cat": [
"knowledge"
]
},
{
"id": 48,
"ar": "الودود",
"tr": "Al-Wadud",
"bn": "পরম স্নেহশীল",
"en": "The Most Loving",
"cat": [
"mercy"
]
},
{
"id": 49,
"ar": "المجيد",
"tr": "Al-Majid",
"bn": "মহিমান্বিত",
"en": "The Glorious, The Most Honorable",
"cat": [
"power"
]
},
{
"id": 50,
"ar": "الباعث",
"tr": "Al-Ba'ith",
"bn": "পুনরুত্থানকারী",
"en": "The Resurrector",
"cat": [
"power",
"justice"
]
},
{
"id": 51,
"ar": "الشهيد",
"tr": "Ash-Shahid",
"bn": "সাক্ষী",
"en": "The Witness",
"cat": [
"knowledge",
"justice"
]
},
{
"id": 52,
"ar": "الحق",
"tr": "Al-Haqq",
"bn": "পরম সত্য",
"en": "The Truth, The Real",
"cat": [
"knowledge",
"guidance"
]
},
{
"id": 53,
"ar": "الوكيل",
"tr": "Al-Wakil",
"bn": "বিশ্বস্ত অভিভাবক",
"en": "The Trustee, The Disposer of Affairs",
"cat": [
"protection",
"provision"
]
},
{
"id": 54,
"ar": "القوي",
"tr": "Al-Qawiyy",
"bn": "পরম শক্তিমান",
"en": "The All-Strong",
"cat": [
"power"
]
},
{
"id": 55,
"ar": "المتين",
"tr": "Al-Matin",
"bn": "সুদৃঢ়",
"en": "The Firm, The Steadfast",
"cat": [
"power"
]
},
{
"id": 56,
"ar": "الولي",
"tr": "Al-Waliyy",
"bn": "অভিভাবক",
"en": "The Protecting Friend",
"cat": [
"protection",
"mercy"
]
},
{
"id": 57,
"ar": "الحميد",
"tr": "Al-Hamid",
"bn": "প্রশংসিত",
"en": "The Praiseworthy",
"cat": [
"knowledge"
]
},
{
"id": 58,
"ar": "المحصي",
"tr": "Al-Muhsi",
"bn": "সব হিসাবকারী",
"en": "The All-Enumerating",
"cat": [
"knowledge",
"justice"
]
},
{
"id": 59,
"ar": "المبدئ",
"tr": "Al-Mubdi",
"bn": "সৃষ্টির সূচনাকারী",
"en": "The Originator",
"cat": [
"creation"
]
},
{
"id": 60,
"ar": "المعيد",
"tr": "Al-Mu'id",
"bn": "পুনঃসৃষ্টিকারী",
"en": "The Restorer, The Reproducer",
"cat": [
"creation",
"power"
]
},
{
"id": 61,
"ar": "المحيي",
"tr": "Al-Muhyi",
"bn": "জীবনদাতা",
"en": "The Giver of Life",
"cat": [
"creation",
"mercy"
]
},
{
"id": 62,
"ar": "المميت",
"tr": "Al-Mumit",
"bn": "মৃত্যুদাতা",
"en": "The Bringer of Death",
"cat": [
"power",
"justice"
]
},
{
"id": 63,
"ar": "الحي",
"tr": "Al-Hayy",
"bn": "চিরঞ্জীব",
"en": "The Ever-Living",
"cat": [
"power"
]
},
{
"id": 64,
"ar": "القيوم",
"tr": "Al-Qayyum",
"bn": "সর্বসত্তার ধারক",
"en": "The Self-Subsisting Sustainer",
"cat": [
"power",
"provision"
]
},
{
"id": 65,
"ar": "الواجد",
"tr": "Al-Wajid",
"bn": "প্রাচুর্যময়",
"en": "The Finder, The Perceiver",
"cat": [
"provision",
"knowledge"
]
},
{
"id": 66,
"ar": "الماجد",
"tr": "Al-Majid",
"bn": "গৌরবান্বিত",
"en": "The Illustrious, The Noble",
"cat": [
"power"
]
},
{
"id": 67,
"ar": "الواحد",
"tr": "Al-Wahid",
"bn": "অদ্বিতীয়",
"en": "The One, The Unique",
"cat": [
"power"
]
},
{
"id": 68,
"ar": "الصمد",
"tr": "As-Samad",
"bn": "অমুখাপেক্ষী",
"en": "The Eternal Refuge, The Self-Sufficient",
"cat": [
"power",
"provision"
]
},
{
"id": 69,
"ar": "القادر",
"tr": "Al-Qadir",
"bn": "সর্বশক্তিমান",
"en": "The All-Powerful",
"cat": [
"power"
]
},
{
"id": 70,
"ar": "المقتدر",
"tr": "Al-Muqtadir",
"bn": "পরাক্রমশালী",
"en": "The Determiner, The All-Prevailing",
"cat": [
"power"
]
},
{
"id": 71,
"ar": "المقدم",
"tr": "Al-Muqaddim",
"bn": "অগ্রগামীকারী",
"en": "The Expediter, The Promoter",
"cat": [
"power",
"guidance"
]
},
{
"id": 72,
"ar": "المؤخر",
"tr": "Al-Mu'akhkhir",
"bn": "বিলম্বকারী",
"en": "The Delayer",
"cat": [
"power",
"knowledge"
]
},
{
"id": 73,
"ar": "الأول",
"tr": "Al-Awwal",
"bn": "আদি",
"en": "The First",
"cat": [
"power"
]
},
{
"id": 74,
"ar": "الآخر",
"tr": "Al-Akhir",
"bn": "অন্তিম",
"en": "The Last",
"cat": [
"power"
]
},
{
"id": 75,
"ar": "الظاهر",
"tr": "Az-Zahir",
"bn": "প্রকাশ্য",
"en": "The Manifest, The Evident",
"cat": [
"knowledge",
"creation"
]
},
{
"id": 76,
"ar": "الباطن",
"tr": "Al-Batin",
"bn": "গুপ্ত",
"en": "The Hidden, The Unseen",
"cat": [
"knowledge"
]
},
{
"id": 77,
"ar": "الوالي",
"tr": "Al-Wali",
"bn": "অভিভাবক শাসক",
"en": "The Governor",
"cat": [
"protection",
"power"
]
},
{
"id": 78,
"ar": "المتعالي",
"tr": "Al-Muta'ali",
"bn": "সর্বোচ্চ মহিমান্বিত",
"en": "The Most Exalted",
"cat": [
"power"
]
},
{
"id": 79,
"ar": "البر",
"tr": "Al-Barr",
"bn": "কল্যাণকারী",
"en": "The Source of Goodness",
"cat": [
"mercy",
"provision"
]
},
{
"id": 80,
"ar": "التواب",
"tr": "At-Tawwab",
"bn": "তওবা কবুলকারী",
"en": "The Acceptor of Repentance",
"cat": [
"forgiveness"
]
},
{
"id": 81,
"ar": "المنتقم",
"tr": "Al-Muntaqim",
"bn": "প্রতিফলদাতা",
"en": "The Avenger",
"cat": [
"justice"
]
},
{
"id": 82,
"ar": "العفو",
"tr": "Al-Afuww",
"bn": "ক্ষমাকারী",
"en": "The Pardoner",
"cat": [
"forgiveness"
]
},
{
"id": 83,
"ar": "الرؤوف",
"tr": "Ar-Ra'uf",
"bn": "স্নেহশীল",
"en": "The Compassionate",
"cat": [
"mercy"
]
},
{
"id": 84,
"ar": "مالك الملك",
"tr": "Malik-ul-Mulk",
"bn": "সার্বভৌম অধিপতি",
"en": "The Owner of All Sovereignty",
"cat": [
"power",
"justice"
]
},
{
"id": 85,
"ar": "ذو الجلال والإكرام",
"tr": "Dhul-Jalali-wal-Ikram",
"bn": "মহিমা ও দানের অধিকারী",
"en": "Lord of Majesty and Generosity",
"cat": [
"power",
"provision"
]
},
{
"id": 86,
"ar": "المقسط",
"tr": "Al-Muqsit",
"bn": "ন্যায়বিচারক",
"en": "The Equitable",
"cat": [
"justice"
]
},
{
"id": 87,
"ar": "الجامع",
"tr": "Al-Jami",
"bn": "একত্রকারী",
"en": "The Gatherer",
"cat": [
"power",
"knowledge"
]
},
{
"id": 88,
"ar": "الغني",
"tr": "Al-Ghani",
"bn": "অভাবমুক্ত",
"en": "The Self-Sufficient",
"cat": [
"provision",
"power"
]
},
{
"id": 89,
"ar": "المغني",
"tr": "Al-Mughni",
"bn": "প্রাচুর্যদানকারী",
"en": "The Enricher",
"cat": [
"provision"
]
},
{
"id": 90,
"ar": "المانع",
"tr": "Al-Mani",
"bn": "প্রতিরোধকারী",
"en": "The Preventer",
"cat": [
"protection",
"power"
]
},
{
"id": 91,
"ar": "الضار",
"tr": "Ad-Darr",
"bn": "ক্ষতিসাধনের ক্ষমতাবান (পরীক্ষাস্বরূপ)",
"en": "The One who allows harm as a trial",
"cat": [
"justice",
"power"
]
},
{
"id": 92,
"ar": "النافع",
"tr": "An-Nafi",
"bn": "কল্যাণদানকারী",
"en": "The Benefiter",
"cat": [
"provision",
"mercy"
]
},
{
"id": 93,
"ar": "النور",
"tr": "An-Nur",
"bn": "জ্যোতি",
"en": "The Light",
"cat": [
"guidance",
"knowledge"
]
},
{
"id": 94,
"ar": "الهادي",
"tr": "Al-Hadi",
"bn": "পথপ্রদর্শক",
"en": "The Guide",
"cat": [
"guidance"
]
},
{
"id": 95,
"ar": "البديع",
"tr": "Al-Badi",
"bn": "অতুলনীয় স্রষ্টা",
"en": "The Incomparable Originator",
"cat": [
"creation"
]
},
{
"id": 96,
"ar": "الباقي",
"tr": "Al-Baqi",
"bn": "চিরস্থায়ী",
"en": "The Everlasting",
"cat": [
"power"
]
},
{
"id": 97,
"ar": "الوارث",
"tr": "Al-Warith",
"bn": "চূড়ান্ত উত্তরাধিকারী",
"en": "The Inheritor",
"cat": [
"power",
"provision"
]
},
{
"id": 98,
"ar": "الرشيد",
"tr": "Ar-Rashid",
"bn": "সঠিক পথনির্দেশক",
"en": "The Guide to the Right Path",
"cat": [
"guidance"
]
},
{
"id": 99,
"ar": "الصبور",
"tr": "As-Sabur",
"bn": "পরম ধৈর্যশীল",
"en": "The Most Patient",
"cat": [
"mercy"
]
}
];
const NAMES_CAT={
  mercy:{label:"Mercy & Compassion",bn:"রহমত ও দয়া",
    explain:"এই গুণটি আল্লাহর অপরিসীম দয়া, স্নেহ ও করুণাকে নির্দেশ করে, যা তাঁর সকল সৃষ্টির প্রতি বিস্তৃত।",
    lesson:"আল্লাহর রহমতের প্রতিফলন হিসেবে আমাদেরও উচিত পরিবার, প্রতিবেশী ও চারপাশের মানুষের প্রতি দয়া ও সহানুভূতি প্রদর্শন করা।",
    reflect:"কঠিন সময়ে এই নামটি স্মরণ করে বিশ্বাস রাখুন — আল্লাহর রহমত আমাদের কল্পনার চেয়েও ব্যাপক ও নিরন্তর।"},
  forgiveness:{label:"Forgiveness",bn:"ক্ষমা",
    explain:"এই গুণটি আল্লাহর ক্ষমাশীলতাকে নির্দেশ করে — তিনি বান্দার ভুল-ত্রুটি ও গুনাহ বারবার ক্ষমা করেন যখন তারা আন্তরিকভাবে তওবা করে।",
    lesson:"এই নাম আমাদের শেখায় হতাশ না হয়ে সবসময় আল্লাহর কাছে ক্ষমা প্রার্থনা করা, এবং অন্যদের ভুলও ক্ষমা করার চেষ্টা করা উচিত।",
    reflect:"নিজের অতীত ভুলের জন্য অনুশোচনা হলে এই নামের মাধ্যমে আল্লাহর কাছে ফিরে আসুন — তাঁর দরজা সবসময় খোলা।"},
  knowledge:{label:"Knowledge & Wisdom",bn:"জ্ঞান ও প্রজ্ঞা",
    explain:"এই গুণটি আল্লাহর সীমাহীন জ্ঞান ও প্রজ্ঞাকে নির্দেশ করে — তিনি প্রকাশ্য-অপ্রকাশ্য, অতীত-ভবিষ্যৎ সবকিছু অবগত।",
    lesson:"এই নাম আমাদের বিনয়ী হতে শেখায় — যেহেতু আল্লাহ সব জানেন, তাই গোপনে ও প্রকাশ্যে সততা বজায় রাখা প্রয়োজন।",
    reflect:"সিদ্ধান্ত নিতে কঠিন লাগলে এই নাম স্মরণ করে আল্লাহর জ্ঞান ও প্রজ্ঞার উপর নির্ভর করুন।"},
  power:{label:"Power & Majesty",bn:"শক্তি ও মহিমা",
    explain:"এই গুণটি আল্লাহর সর্বোচ্চ ক্ষমতা, মহিমা ও সার্বভৌমত্বকে নির্দেশ করে, যাঁর সমকক্ষ কেউ নেই।",
    lesson:"এই নাম আমাদের শেখায় প্রকৃত শক্তি ও নির্ভরতার জায়গা একমাত্র আল্লাহ, তাই অহংকার নয় বরং বিনয় প্রয়োজন।",
    reflect:"নিজের দুর্বলতা অনুভব করলে এই নামের মাধ্যমে আল্লাহর শক্তির উপর ভরসা রাখুন।"},
  creation:{label:"Creation",bn:"সৃষ্টি",
    explain:"এই গুণটি আল্লাহর সৃষ্টিকর্তৃত্বকে নির্দেশ করে — তিনিই সবকিছু অস্তিত্বে এনেছেন এবং প্রতিটি বস্তুকে নিখুঁত আকৃতি দিয়েছেন।",
    lesson:"সৃষ্টির সৌন্দর্য পর্যবেক্ষণ করে এই নাম আমাদের আল্লাহর কারুকার্য নিয়ে চিন্তা-ভাবনা করতে উৎসাহিত করে।",
    reflect:"প্রকৃতির দিকে তাকিয়ে এই নামটি স্মরণ করুন এবং আল্লাহর সৃষ্টিনৈপুণ্যের কথা ভাবুন।"},
  provision:{label:"Provision",bn:"রিযিক",
    explain:"এই গুণটি নির্দেশ করে আল্লাহই সকল রিযিক, সম্পদ ও প্রাচুর্যের প্রকৃত উৎস।",
    lesson:"এই নাম আমাদের শেখায় জীবিকার জন্য পরিশ্রম করার পাশাপাশি আল্লাহর উপর ভরসা রাখা এবং প্রাপ্তিতে কৃতজ্ঞ থাকা।",
    reflect:"রিযিক নিয়ে দুশ্চিন্তা হলে এই নামের মাধ্যমে আল্লাহর প্রতি ভরসা নবায়ন করুন।"},
  protection:{label:"Protection",bn:"হেফাজত",
    explain:"এই গুণটি আল্লাহর হেফাজত ও রক্ষাকারী ভূমিকাকে নির্দেশ করে — তিনি তাঁর বান্দাদের বিপদ থেকে রক্ষা করেন।",
    lesson:"এই নাম আমাদের শেখায় ভয় বা উদ্বেগের সময় আল্লাহর হেফাজতের উপর নির্ভর করা।",
    reflect:"নিরাপত্তাহীনতা অনুভব করলে এই নামটি স্মরণ করে আল্লাহর কাছে সুরক্ষা প্রার্থনা করুন।"},
  justice:{label:"Justice",bn:"ন্যায়বিচার",
    explain:"এই গুণটি আল্লাহর পরম ন্যায়বিচারকে নির্দেশ করে — তিনি কারও প্রতি বিন্দুমাত্র অবিচার করেন না।",
    lesson:"এই নাম আমাদের নিজেদের জীবনে ন্যায়পরায়ণ ও সৎ থাকতে অনুপ্রাণিত করে।",
    reflect:"অবিচারের শিকার হলে এই নামের মাধ্যমে বিশ্বাস রাখুন যে আল্লাহর কাছে চূড়ান্ত ন্যায়বিচার নিশ্চিত।"},
  guidance:{label:"Guidance",bn:"হিদায়াত",
    explain:"এই গুণটি আল্লাহর পথপ্রদর্শনকারী ভূমিকাকে নির্দেশ করে — তিনি অনুসন্ধানী হৃদয়কে সঠিক পথ দেখান।",
    lesson:"এই নাম আমাদের শেখায় জীবনের প্রতিটি সিদ্ধান্তে আল্লাহর কাছে হিদায়াত ও দিকনির্দেশনা প্রার্থনা করা।",
    reflect:"পথ হারিয়ে ফেললে এই নামটি স্মরণ করে আল্লাহর কাছে সঠিক পথের জন্য দোয়া করুন।"}
};
const NAMES_CAT_ORDER=["mercy","forgiveness","knowledge","power","creation","provision","protection","justice","guidance"];
const NAMES_SOURCE_NOTE="আল্লাহর সুন্দর নামসমূহের ভিত্তি কুরআনের একাধিক আয়াতে পাওয়া যায় (যেমন সূরা আল-আ'রাফ ৭:১৮০, সূরা বনী ইসরাঈল ১৭:১১০, সূরা তা-হা ২০:৮, সূরা আল-হাশর ৫৯:২২-২৪), যেখানে বলা হয়েছে আল্লাহর জন্যই রয়েছে সবচেয়ে সুন্দর নামসমূহ। ৯৯ সংখ্যাটি ও সম্পূর্ণ তালিকাটি একটি সুপরিচিত হাদীস (সুনানে তিরমিযী) থেকে জনপ্রিয় হয়েছে। বিভিন্ন বর্ণনা ও স্কলারলি মতানুযায়ী কিছু নামের ক্রম ও বানানে সামান্য পার্থক্য থাকতে পারে — তাই এই তালিকাটিকে প্রচলিত ও ব্যাপকভাবে গৃহীত রূপ হিসেবে বিবেচনা করুন, এবং গভীর অধ্যয়নের জন্য নির্ভরযোগ্য তাফসীর ও আলিমদের সাথে পরামর্শ করুন।";
function nameCatInfo(n){ return NAMES_CAT[n.cat[0]]||NAMES_CAT.power; }
function nameCatLabels(n){ return n.cat.map(c=>t(I18N_NAMES_CAT_KEY[c]||'')||NAMES_CAT[c].label).join(' • '); }
function nameExplain(n){
  const c=nameCatInfo(n);
  return `"${n.tr}" অর্থ ${n.bn} (${n.en})। ${c.explain}`;
}
function nameLesson(n){ return nameCatInfo(n).lesson; }
function nameReflect(n){ return nameCatInfo(n).reflect; }

/* ============================================================
   ISLAMIC QUIZ ARENA — DATA LAYER
   Every question below is a well-established, widely verifiable
   Islamic fact. No Hadith numbers, gradings, or scholarly quotes
   are invented — where a precise reference cannot be safely
   confirmed, only a general (non-fabricated) source is given.
=============================================================== */
const QUIZ_CATEGORIES=[
  {id:'quran',      name:'কুরআন',              en:'Quran',              icon:'book',    desc:'কুরআন মাজীদ সম্পর্কে আপনার জ্ঞান যাচাই করুন'},
  {id:'seerah',     name:'সীরাত',              en:'Seerah',             icon:'moon',    desc:'রাসূলুল্লাহ ﷺ-এর জীবনী থেকে প্রশ্ন'},
  {id:'knowledge',  name:'ইসলামিক জ্ঞান',       en:'Islamic Knowledge',  icon:'book2',   desc:'ইসলামের মৌলিক স্তম্ভ ও বিধান'},
  {id:'ramadan',    name:'রমজান',              en:'Ramadan',            icon:'moon',    desc:'রমজান ও রোজা সম্পর্কিত প্রশ্ন'},
  {id:'mixed',      name:'মিশ্র চ্যালেঞ্জ',      en:'Mixed Challenge',   icon:'brain',   desc:'সব বিভাগ থেকে মিশ্র প্রশ্ন'},
  {id:'hadith',     name:'হাদীস',              en:'Hadith',             icon:'scroll',  desc:'সহীহ বুখারী ও মুসলিমের আলোকে হাদীস বিষয়ক প্রশ্ন'},
  {id:'history',    name:'ইসলামিক ইতিহাস',      en:'Islamic History',    icon:'mosque',  desc:'খিলাফত ও গুরুত্বপূর্ণ ঐতিহাসিক ঘটনাবলী'},
  {id:'prophets',   name:'নবী ও রাসূলগণ',        en:'Prophets & Messengers', icon:'person', desc:'বিস্তারিত জীবনী বিভাগে আলাদা কুইজ উপলব্ধ', soon:true, link:'#prophets'},
  {id:'sahabah',    name:'সাহাবা',             en:'Sahabah',            icon:'users',   desc:'রাসূলুল্লাহ ﷺ-এর সাহাবীদের জীবন থেকে প্রশ্ন'},
  {id:'asma',       name:'আসমাউল হুসনা',        en:'Asma-ul Husna',      icon:'tasbih',  desc:'৯৯ নাম বিভাগে আলাদা কুইজ উপলব্ধ আছে', soon:true, link:'#names'},
  {id:'dua',        name:'দোয়া ও সুন্নাহ',       en:'Dua & Sunnah',       icon:'hands',   desc:'দৈনন্দিন দোয়া, যিকির ও সুন্নাত আদব সম্পর্কিত প্রশ্ন'}
];

const QUIZ_DIFFICULTIES=[
  {id:'beginner',     name:'বিগিনার',      en:'Beginner',     desc:'ইসলামের মৌলিক জ্ঞান'},
  {id:'intermediate', name:'ইন্টারমিডিয়েট', en:'Intermediate', desc:'বিস্তৃত কুরআন, হাদীস ও সীরাত জ্ঞান'},
  {id:'advanced',     name:'অ্যাডভান্সড',   en:'Advanced',     desc:'বিস্তারিত ইসলামিক জ্ঞান'},
  {id:'expert',       name:'এক্সপার্ট',     en:'Expert',       desc:'রেফারেন্স-ভিত্তিক কঠিন প্রশ্ন'}
];

const QUIZ_MODES=[
  {id:'learning', name:'লার্নিং মোড',        desc:'সময়সীমা নেই — প্রতিটি উত্তরের পর ব্যাখ্যা ও সোর্স দেখুন', icon:'book2'},
  {id:'timed',    name:'টাইমড চ্যালেঞ্জ',     desc:'প্রতিটি প্রশ্নের জন্য নির্ধারিত সময়ের মধ্যে উত্তর দিন', icon:'clock'},
  {id:'speed',    name:'স্পিড মোড',          desc:'১০ সেকেন্ড প্রতি প্রশ্ন — দ্রুত সঠিক উত্তরে বোনাস XP', icon:'bolt'},
  {id:'survival', name:'সারভাইভাল মোড',      desc:'৩টি জীবন নিয়ে শুরু — ৩ বার ভুল করলে খেলা শেষ', icon:'heart'},
  {id:'perfect',  name:'পারফেক্ট মোড',        desc:'একটি ভুল উত্তরেই রান শেষ — নিখুঁত স্কোরের লক্ষ্যে', icon:'star'}
];

const QUIZ_ACHIEVEMENTS=[
  {id:'first_step',   name:'প্রথম পদক্ষেপ',     desc:'আপনার প্রথম কুইজ সম্পন্ন করুন',           icon:'star',   check:s=>s.totalQuizzes>=1},
  {id:'quran_explorer',name:'কুরআন এক্সপ্লোরার', desc:'কুরআন বিভাগের একটি কুইজ সম্পন্ন করুন',    icon:'book',   check:s=>(s.categoryDone.quran||0)>=1},
  {id:'knowledge_seeker',name:'নলেজ সিকার',     desc:'মোট ৫০টি প্রশ্নের উত্তর দিন',              icon:'brain',  check:s=>s.questionsAnswered>=50},
  {id:'perfect_score', name:'পারফেক্ট স্কোর',   desc:'যেকোনো কুইজে ১০০% স্কোর করুন',             icon:'star',   check:s=>s.hasPerfect},
  {id:'streak_7',      name:'৭-দিনের স্ট্রিক',  desc:'৭ দিন ধারাবাহিক ডেইলি চ্যালেঞ্জ সম্পন্ন করুন', icon:'flame', check:s=>s.longestStreak>=7},
  {id:'quiz_master',   name:'কুইজ মাস্টার',     desc:'মোট ১০টি কুইজ সম্পন্ন করুন',               icon:'trophy', check:s=>s.totalQuizzes>=10},
  {id:'mistake_fixer',   name:'রিভিউ চ্যাম্পিয়ন', desc:'একবার ভুল উত্তর অনুশীলন করুন',            icon:'target', check:s=>s.practicedMistakes>=1},
  {id:'daily_learner',   name:'ডেইলি লার্নার',    desc:'৩টি ডেইলি চ্যালেঞ্জ সম্পন্ন করুন',         icon:'moon',   check:s=>s.dailyDone>=3}
];

/* Question bank — id, category, difficulty, question, options, correct index,
   explanation and source. All content below reflects widely-documented,
   non-disputed Islamic basics; no Hadith numbers/gradings are fabricated. */
const QUIZ_QUESTIONS=[
  {id:'q1',category:'knowledge',difficulty:'beginner',
   q:'ইসলামের কয়টি স্তম্ভ (রুকন) রয়েছে?',opts:['৩টি','৪টি','৫টি','৬টি'],a:2,
   explanation:'ইসলামের পাঁচটি স্তম্ভ হলো — শাহাদাহ (সাক্ষ্য), সালাত (নামাজ), সাওম (রোজা), যাকাত এবং হজ্জ। এগুলো একজন মুসলিমের জীবনের ভিত্তি হিসেবে বিবেচিত।',
   source:'সহীহ বুখারী ও সহীহ মুসলিমে বর্ণিত সুপরিচিত হাদীস (ইসলামের পাঁচ স্তম্ভ সংক্রান্ত)',
   hint:'শাহাদাহ, সালাত, সাওম, যাকাত ও হজ্জ — এই পাঁচটি বিষয় গুনে দেখুন।'},
  {id:'q2',category:'quran',difficulty:'beginner',
   q:'কুরআনের সর্বমোট সূরা সংখ্যা কত?',opts:['১০০','১১০','১১৪','১২০'],a:2,
   explanation:'পবিত্র কুরআনে মোট ১১৪টি সূরা রয়েছে, যা মক্কী ও মাদানী — এই দুই ভাগে বিভক্ত।',
   source:'কুরআন মাজীদ — সাধারণ কাঠামোগত তথ্য',
   hint:'সংখ্যাটি ১০০-এর বেশি এবং ১২০-এর কম।'},
  {id:'q3',category:'ramadan',difficulty:'beginner',
   q:'সাওম (রোজা) পালিত হয় কোন মাসে?',opts:['শাওয়াল','রমজান','রজব','শাবান'],a:1,
   explanation:'ফরজ রোজা পালিত হয় হিজরি ক্যালেন্ডারের রমজান মাসে, যা ইসলামের পাঁচ স্তম্ভের একটি।',
   source:'কুরআন, সূরা আল-বাকারা — রোজার বিধান সংক্রান্ত আয়াতসমূহ (২:১৮৩-১৮৫)',
   hint:'এই মাসেই কুরআন নাযিল হয়েছিল।'},
  {id:'q4',category:'seerah',difficulty:'beginner',
   q:'রাসূলুল্লাহ ﷺ কোন শহরে জন্মগ্রহণ করেন?',opts:['মদীনা','তায়েফ','মক্কা','জেরুজালেম'],a:2,
   explanation:'মহানবী হযরত মুহাম্মদ ﷺ মক্কা নগরীতে জন্মগ্রহণ করেন, ঐতিহাসিকভাবে আনুমানিক ৫৭০ খ্রিস্টাব্দে (হিজরতের পূর্বে)।',
   source:'সীরাতুন্নবী — সাধারণভাবে স্বীকৃত ঐতিহাসিক বিবরণ',
   hint:'এই শহরেই পবিত্র কাবা শরীফ অবস্থিত।'},
  {id:'q5',category:'knowledge',difficulty:'beginner',
   q:'হজ্জ পালিত হয় কোন মাসে?',opts:['মহররম','যুল-হিজ্জাহ','রমজান','শাওয়াল'],a:1,
   explanation:'হজ্জ পালিত হয় হিজরি বছরের শেষ মাস যুল-হিজ্জাহ-তে, নির্দিষ্টভাবে ৮ম থেকে ১৩ তারিখের মধ্যে।',
   source:'কুরআন ও ইসলামী শরীয়াহ — হজ্জের বিধান সংক্রান্ত সাধারণ জ্ঞান',
   hint:'এটি হিজরি বছরের শেষ মাস।'},
  {id:'q6',category:'knowledge',difficulty:'beginner',
   q:'ইসলামের প্রথম স্তম্ভ কোনটি?',opts:['সালাত','শাহাদাহ','যাকাত','সাওম'],a:1,
   explanation:'শাহাদাহ — অর্থাৎ আল্লাহর একত্ববাদ ও মুহাম্মদ ﷺ-এর নবুওয়াতের সাক্ষ্য দেওয়া — ইসলামের প্রথম ও মৌলিক স্তম্ভ, যার মাধ্যমে একজন ব্যক্তি ইসলাম গ্রহণ করেন।',
   source:'সহীহ বুখারী ও সহীহ মুসলিমে বর্ণিত সুপরিচিত হাদীস (ইসলামের পাঁচ স্তম্ভ সংক্রান্ত)',
   hint:'এটি মুখে ও অন্তরে বিশ্বাসের সাক্ষ্য দেওয়ার স্তম্ভ।'},
  {id:'q7',category:'quran',difficulty:'beginner',
   q:'কুরআনের সবচেয়ে দীর্ঘতম সূরা কোনটি?',opts:['আল-বাকারাহ','আন-নিসা','আল-কাহফ','ইয়াসিন'],a:0,
   explanation:'সূরা আল-বাকারাহ (২৮৬ আয়াত বিশিষ্ট) পবিত্র কুরআনের দীর্ঘতম সূরা এবং দ্বিতীয় সূরা।',
   source:'কুরআন মাজীদ — সাধারণ কাঠামোগত তথ্য',
   hint:'সূরাটির নাম একটি প্রাণীর নামে — যা বনী ইসরাইলের ইতিহাসের সাথে সম্পর্কিত।'},

  /* ---------------- QURAN (expanded) ---------------- */
  {id:'q8',category:'quran',difficulty:'beginner',
   q:'কুরআনের সবচেয়ে ছোট সূরা কোনটি (আয়াত সংখ্যার দিক থেকে)?',opts:['আল-কাউসার','আল-ইখলাস','আন-নাসর','আল-আসর'],a:0,
   explanation:'সূরা আল-কাউসার মাত্র ৩টি আয়াত নিয়ে গঠিত, যা একে কুরআনের সংক্ষিপ্ততম সূরায় পরিণত করেছে।',
   source:'কুরআন মাজীদ — সাধারণ কাঠামোগত তথ্য',
   hint:'সূরাটির নাম একটি বিশেষ হাউজ/কল্যাণের সাথে সম্পর্কিত।'},
  {id:'q9',category:'quran',difficulty:'intermediate',
   q:'কুরআনের কোন সূরার প্রথম আয়াতগুলো সর্বপ্রথম নাযিল হয় বলে সর্বাধিক গৃহীত মত?',opts:['আল-ফাতিহা','আল-আলাক্ব','আল-মুদ্দাসসির','আল-বাকারাহ'],a:1,
   explanation:'অধিকাংশ সীরাত ও তাফসীরবিদদের মতে, সূরা আল-আলাক্বের প্রথম পাঁচ আয়াত (ইক্বরা...) হেরা গুহায় সর্বপ্রথম অবতীর্ণ হয়।',
   source:'সহীহ বুখারী — ওহীর সূচনা অধ্যায় (কিতাবু বাদউল ওহী)',
   hint:'আয়াতটি "ইক্বরা" (পড়ো) শব্দ দিয়ে শুরু হয়।'},
  {id:'q10',category:'quran',difficulty:'intermediate',
   q:'কুরআনের একমাত্র কোন সূরার শুরুতে "বিসমিল্লাহ" নেই?',opts:['আত-তওবা','আল-আনফাল','আল-হাশর','ইউনুস'],a:0,
   explanation:'সূরা আত-তওবা (৯) হলো কুরআনের একমাত্র সূরা যার শুরুতে বিসমিল্লাহির রাহমানির রাহীম লেখা নেই।',
   source:'কুরআন মাজীদ — সাধারণ কাঠামোগত তথ্য',
   hint:'সূরাটি কুরআনের নবম সূরা এবং যুদ্ধ-সম্পর্কিত বিধান নিয়ে আলোচনা করে।'},
  {id:'q11',category:'quran',difficulty:'beginner',
   q:'সালাতের প্রতিটি রাকাতে কোন সূরা পাঠ করা আবশ্যক?',opts:['আল-ইখলাস','আল-ফাতিহা','আন-নাস','আল-কাউসার'],a:1,
   explanation:'সূরা আল-ফাতিহা প্রতিটি রাকাতে পাঠ করা হয়; এটি ছাড়া সালাত সম্পূর্ণ হয় না বলে হাদীসে উল্লেখ আছে।',
   source:'সহীহ বুখারী ও সহীহ মুসলিম — সালাতে সূরা ফাতিহা পাঠ সংক্রান্ত হাদীস',
   hint:'এই সূরাকে "উম্মুল কুরআন" (কুরআনের মা) বলা হয়।'},
  {id:'q12',category:'quran',difficulty:'beginner',
   q:'কুরআনকে মুখস্থ ও পাঠের সুবিধার্থে কয়টি পারা (জুয)-এ ভাগ করা হয়েছে?',opts:['২৫','২৮','৩০','৩৫'],a:2,
   explanation:'পাঠ ও মুখস্থের সুবিধার্থে কুরআনকে সমান ৩০টি পারায় (জুয) ভাগ করা হয়েছে, যদিও এই বিভাজন মূল আয়াতের বিষয়বস্তুর সাথে সরাসরি সম্পর্কিত নয়।',
   source:'কুরআন মাজীদ — সাধারণ কাঠামোগত তথ্য',
   hint:'একটি পূর্ণ রমজান মাসে প্রতিদিন একটি করে শেষ করা যায় এমন সংখ্যা।'},
  {id:'q13',category:'quran',difficulty:'intermediate',
   q:'কুরআনের কোন সূরাটি একজন নারীর নামে নামকরণ করা হয়েছে?',opts:['মারইয়াম','ফাতির','আন-নিসা','সাবা'],a:0,
   explanation:'সূরা মারইয়াম (১৯) হলো কুরআনের একমাত্র সূরা যা সরাসরি একজন নারীর নামে — হযরত মারইয়াম (আঃ)-এর নামে — নামকরণ করা হয়েছে।',
   source:'কুরআন মাজীদ — সাধারণ কাঠামোগত তথ্য',
   hint:'ইনি ঈসা (আঃ)-এর মাতা।'},
  {id:'q14',category:'quran',difficulty:'intermediate',
   q:'সূরা আল-ফালাক্ব ও আন-নাসকে একত্রে কী বলা হয়?',opts:['আল-মুসাব্বিহাত','আল-মু\'আওবিযাতাইন','আস-সাব\'উত তিওয়াল','আল-হাওয়ামীম'],a:1,
   explanation:'সূরা আল-ফালাক্ব ও আন-নাস — এই দুটি সূরাকে একত্রে "আল-মু\'আওবিযাতাইন" (আশ্রয় প্রার্থনাকারী দুই সূরা) বলা হয়, যা অনিষ্ট থেকে আল্লাহর আশ্রয় প্রার্থনার জন্য পাঠ করা হয়।',
   source:'কুরআন মাজীদ ও প্রচলিত তাফসীর সাহিত্য',
   hint:'উভয় সূরাই "কুল আউযু" দিয়ে শুরু হয়।'},
  {id:'q15',category:'quran',difficulty:'beginner',
   q:'মুসহাফের বিন্যাস অনুযায়ী কুরআনের সর্বশেষ সূরা কোনটি?',opts:['আল-ইখলাস','আল-ফালাক্ব','আন-নাস','আল-কাফিরুন'],a:2,
   explanation:'বর্তমান মুসহাফের ধারাবাহিক বিন্যাসে সূরা আন-নাস (১১৪) হলো সর্বশেষ সূরা।',
   source:'কুরআন মাজীদ — সাধারণ কাঠামোগত তথ্য',
   hint:'এটি মু\'আওবিযাতাইনের দ্বিতীয় সূরা।'},
  {id:'q16',category:'quran',difficulty:'beginner',
   q:'কোন ফেরেশতা আল্লাহর পক্ষ থেকে রাসূলুল্লাহ ﷺ-এর কাছে ওহী নিয়ে আসতেন?',opts:['মিকাঈল (আঃ)','জিবরাঈল (আঃ)','ইসরাফীল (আঃ)','মালিক (আঃ)'],a:1,
   explanation:'ফেরেশতা জিবরাঈল (আঃ) আল্লাহর পক্ষ থেকে ওহী নিয়ে রাসূলুল্লাহ ﷺ-এর কাছে আসতেন — এটি ইসলামের একটি মৌলিক ও সর্বসম্মত বিশ্বাস।',
   source:'কুরআন ও সীরাত গ্রন্থসমূহে সুপ্রতিষ্ঠিত তথ্য',
   hint:'ইনিই মারইয়াম (আঃ)-এর কাছেও বার্তা নিয়ে এসেছিলেন।'},
  {id:'q17',category:'quran',difficulty:'intermediate',
   q:'বিখ্যাত "আয়াতুল কুরসী" কুরআনের কোন সূরায় অবস্থিত?',opts:['আলে ইমরান','আল-বাকারাহ','আন-নিসা','আল-আরাফ'],a:1,
   explanation:'আয়াতুল কুরসী সূরা আল-বাকারার ২৫৫ নম্বর আয়াত, যা আল্লাহর মহিমা ও ক্ষমতা বর্ণনা করে এবং অত্যন্ত ফযীলতপূর্ণ আয়াত হিসেবে পরিচিত।',
   source:'কুরআন, সূরা আল-বাকারা ২:২৫৫',
   hint:'এটি কুরআনের দ্বিতীয় ও দীর্ঘতম সূরায় অবস্থিত।'},
  {id:'q18',category:'quran',difficulty:'advanced',
   q:'কুরআনের দীর্ঘতম আয়াত কোনটি হিসেবে পরিচিত?',opts:['আয়াতুল কুরসী','ঋণ সংক্রান্ত আয়াত (আয়াতুদ দাইন)','সূরা ফাতিহার প্রথম আয়াত','সূরা ইখলাসের শেষ আয়াত'],a:1,
   explanation:'সূরা আল-বাকারার ২৮২ নম্বর আয়াত, যা ঋণ লিখে রাখার নির্দেশ দেয় (আয়াতুদ দাইন), কুরআনের দীর্ঘতম আয়াত হিসেবে পরিচিত।',
   source:'কুরআন, সূরা আল-বাকারা ২:২৮২',
   hint:'আয়াতটি লেনদেন লিখে রাখার নির্দেশনা দেয়।'},
  {id:'q19',category:'quran',difficulty:'intermediate',
   q:'প্রচলিত মত অনুযায়ী কুরআন অবতীর্ণ হতে মোট কত বছর সময় লেগেছিল?',opts:['প্রায় ১৩ বছর','প্রায় ১৮ বছর','প্রায় ২৩ বছর','প্রায় ৩০ বছর'],a:2,
   explanation:'কুরআন প্রায় ২৩ বছর ধরে ধাপে ধাপে অবতীর্ণ হয়েছিল — মক্কী জীবনের প্রায় ১৩ বছর এবং মাদানী জীবনের প্রায় ১০ বছর জুড়ে।',
   source:'সীরাত গ্রন্থসমূহে সাধারণভাবে স্বীকৃত সময়কাল',
   hint:'নবুওয়াত থেকে ওফাত পর্যন্ত সময়ের প্রায় সমান।'},
  {id:'q20',category:'quran',difficulty:'advanced',
   q:'কুরআনের কোন সূরায় দুইবার "বিসমিল্লাহ" উল্লেখ আছে?',opts:['আন-নামল','আল-কাহফ','আয-যুমার','আল-ফুরকান'],a:0,
   explanation:'সূরা আন-নামলে সূরার শুরুর বিসমিল্লাহ ছাড়াও ৩০ নম্বর আয়াতে সুলাইমান (আঃ)-এর পত্রের বর্ণনায় দ্বিতীয়বার "বিসমিল্লাহ" উল্লেখ আছে।',
   source:'কুরআন, সূরা আন-নামল ২৭:৩০',
   hint:'এই সূরায় হুদহুদ পাখি ও রানী বিলকিসের ঘটনা বর্ণিত হয়েছে।'},
  {id:'q21',category:'quran',difficulty:'beginner',
   q:'কুরআন মূলত কোন ভাষায় অবতীর্ণ হয়েছিল?',opts:['আরামাইক','হিব্রু','আরবি','ফার্সি'],a:2,
   explanation:'কুরআন সরাসরি আরবি ভাষায় অবতীর্ণ হয়েছিল, যা কুরআনেই একাধিকবার উল্লেখ করা হয়েছে।',
   source:'কুরআন, সূরা ইউসুফ ১২:২',
   hint:'রাসূলুল্লাহ ﷺ-এর মাতৃভাষা।'},
  {id:'q22',category:'quran',difficulty:'beginner',
   q:'আরবি "কুরআন" শব্দটির আভিধানিক অর্থ কী?',opts:['জ্ঞান','পঠন/আবৃত্তি','আলো','পথনির্দেশ'],a:1,
   explanation:'"কুরআন" শব্দটি আরবি ক্রিয়ামূল "ক্বারাআ" (পড়া) থেকে এসেছে, যার আভিধানিক অর্থ পঠন বা আবৃত্তি।',
   source:'আরবি ভাষাতত্ত্ব ও তাফসীর গ্রন্থসমূহে প্রচলিত ব্যাখ্যা',
   hint:'শব্দটি "পড়া" ক্রিয়ামূল থেকে উদ্ভূত।'},

  /* ---------------- SEERAH (expanded) ---------------- */
  {id:'q23',category:'seerah',difficulty:'beginner',
   q:'প্রচলিত মত অনুযায়ী রাসূলুল্লাহ ﷺ আনুমানিক কোন সালে জন্মগ্রহণ করেন?',opts:['৫৭০ খ্রিস্টাব্দ','৫৪০ খ্রিস্টাব্দ','৬১০ খ্রিস্টাব্দ','৬২২ খ্রিস্টাব্দ'],a:0,
   explanation:'সীরাত গ্রন্থসমূহে সাধারণভাবে স্বীকৃত মত অনুযায়ী রাসূলুল্লাহ ﷺ আনুমানিক ৫৭০ খ্রিস্টাব্দে "আমুল ফীল" (হস্তীবর্ষ)-এ জন্মগ্রহণ করেন।',
   source:'সীরাতুন্নবী — সাধারণভাবে স্বীকৃত ঐতিহাসিক বিবরণ',
   hint:'এই বছরকে "হস্তীবর্ষ" বলা হয়, কারণ আবরাহার হস্তীবাহিনী কাবা আক্রমণ করেছিল।'},
  {id:'q24',category:'seerah',difficulty:'beginner',
   q:'রাসূলুল্লাহ ﷺ-এর পিতার নাম কী ছিল?',opts:['আবু তালিব','আব্দুল মুত্তালিব','আব্দুল্লাহ','আবু লাহাব'],a:2,
   explanation:'রাসূলুল্লাহ ﷺ-এর পিতার নাম ছিল আব্দুল্লাহ, যিনি তাঁর জন্মের পূর্বেই ইন্তেকাল করেন।',
   source:'সীরাতুন্নবী — সাধারণভাবে স্বীকৃত ঐতিহাসিক বিবরণ',
   hint:'তিনি রাসূলুল্লাহ ﷺ-এর জন্মের আগেই মৃত্যুবরণ করেন।'},
  {id:'q25',category:'seerah',difficulty:'beginner',
   q:'রাসূলুল্লাহ ﷺ-এর মাতার নাম কী ছিল?',opts:['হালিমা','খাদিজা','আমিনা','সাফিয়া'],a:2,
   explanation:'রাসূলুল্লাহ ﷺ-এর মাতার নাম ছিল আমিনা বিনতে ওয়াহাব, যিনি তাঁর শৈশবেই ইন্তেকাল করেন।',
   source:'সীরাতুন্নবী — সাধারণভাবে স্বীকৃত ঐতিহাসিক বিবরণ',
   hint:'তিনি রাসূলুল্লাহ ﷺ-এর ছয় বছর বয়সে ইন্তেকাল করেন।'},
  {id:'q26',category:'seerah',difficulty:'beginner',
   q:'রাসূলুল্লাহ ﷺ কত বছর বয়সে প্রথম ওহী লাভ করেন?',opts:['৩০ বছর','৩৫ বছর','৪০ বছর','৪৫ বছর'],a:2,
   explanation:'রাসূলুল্লাহ ﷺ ৪০ বছর বয়সে হেরা গুহায় প্রথম ওহী লাভ করেন, যার মাধ্যমে তাঁর নবুওয়াতের সূচনা হয়।',
   source:'সীরাতুন্নবী — সাধারণভাবে স্বীকৃত ঐতিহাসিক বিবরণ',
   hint:'এটি একজন মানুষের পূর্ণ পরিপক্বতার বয়স হিসেবে বিবেচিত হয়।'},
  {id:'q27',category:'seerah',difficulty:'beginner',
   q:'রাসূলুল্লাহ ﷺ কোথায় প্রথম ওহী লাভ করেন?',opts:['মসজিদে নববীতে','হেরা গুহায়','সাফা পাহাড়ে','কাবা ঘরে'],a:1,
   explanation:'মক্কার নিকটবর্তী জাবালে নূর পাহাড়ের হেরা গুহায় রাসূলুল্লাহ ﷺ ধ্যানরত অবস্থায় প্রথম ওহী লাভ করেন।',
   source:'সীরাতুন্নবী — সাধারণভাবে স্বীকৃত ঐতিহাসিক বিবরণ',
   hint:'পাহাড়টির নাম "জাবালে নূর" (আলোর পাহাড়)।'},
  {id:'q28',category:'seerah',difficulty:'beginner',
   q:'রাসূলুল্লাহ ﷺ-এর প্রথম স্ত্রী কে ছিলেন?',opts:['আয়েশা (রাঃ)','খাদিজা (রাঃ)','হাফসা (রাঃ)','সাওদা (রাঃ)'],a:1,
   explanation:'হযরত খাদিজা বিনতে খুওয়াইলিদ (রাঃ) ছিলেন রাসূলুল্লাহ ﷺ-এর প্রথম স্ত্রী এবং ইসলাম গ্রহণকারী প্রথম ব্যক্তি।',
   source:'সীরাতুন্নবী — সাধারণভাবে স্বীকৃত ঐতিহাসিক বিবরণ',
   hint:'তিনিই সর্বপ্রথম রাসূলুল্লাহ ﷺ-এর নবুওয়াতের সত্যতায় বিশ্বাস স্থাপন করেন।'},
  {id:'q29',category:'seerah',difficulty:'beginner',
   q:'রাসূলুল্লাহ ﷺ কোন সালে মক্কা থেকে মদীনায় হিজরত করেন?',opts:['৬১০ খ্রিস্টাব্দ','৬২২ খ্রিস্টাব্দ','৬৩০ খ্রিস্টাব্দ','৬৩২ খ্রিস্টাব্দ'],a:1,
   explanation:'৬২২ খ্রিস্টাব্দে রাসূলুল্লাহ ﷺ মক্কা থেকে মদীনায় হিজরত করেন, যা হিজরি সন গণনার সূচনাবিন্দু।',
   source:'সীরাতুন্নবী — সাধারণভাবে স্বীকৃত ঐতিহাসিক বিবরণ',
   hint:'এই ঘটনা থেকেই ইসলামী (হিজরি) বর্ষপঞ্জি গণনা শুরু হয়।'},
  {id:'q30',category:'seerah',difficulty:'intermediate',
   q:'শৈশবে কোন মহিলা রাসূলুল্লাহ ﷺ-কে দুধপান করান?',opts:['আমিনা','হালিমা আস-সাদিয়া','খাদিজা','উম্মে আইমান'],a:1,
   explanation:'হালিমা আস-সাদিয়া মরুভূমির বনু সা\'দ গোত্রের রীতি অনুযায়ী শৈশবে রাসূলুল্লাহ ﷺ-কে দুধপান ও লালনপালন করেন।',
   source:'সীরাতুন্নবী — সাধারণভাবে স্বীকৃত ঐতিহাসিক বিবরণ',
   hint:'তিনি বনু সা\'দ গোত্রের একজন মহিলা ছিলেন।'},
  {id:'q31',category:'seerah',difficulty:'intermediate',
   q:'দাদা আব্দুল মুত্তালিবের মৃত্যুর পর কোন চাচা রাসূলুল্লাহ ﷺ-কে লালনপালন করেন?',opts:['আবু লাহাব','আবু তালিব','হামযা','আব্বাস'],a:1,
   explanation:'দাদা আব্দুল মুত্তালিবের মৃত্যুর পর তাঁর চাচা আবু তালিব রাসূলুল্লাহ ﷺ-কে লালনপালন করেন এবং পরবর্তীতে নবুওয়াতের সময়েও তাঁকে সমর্থন ও সুরক্ষা দেন।',
   source:'সীরাতুন্নবী — সাধারণভাবে স্বীকৃত ঐতিহাসিক বিবরণ',
   hint:'তিনি হযরত আলী (রাঃ)-এর পিতা ছিলেন।'},
  {id:'q32',category:'seerah',difficulty:'beginner',
   q:'নবুওয়াত লাভের আগে সততার জন্য মক্কাবাসী রাসূলুল্লাহ ﷺ-কে কোন উপাধিতে ডাকতেন?',opts:['আল-আমিন','আস-সিদ্দিক','আল-ফারুক','আল-মুস্তফা'],a:0,
   explanation:'সততা ও বিশ্বস্ততার কারণে নবুওয়াত লাভের পূর্বেই মক্কাবাসী তাঁকে "আল-আমিন" (বিশ্বস্ত) উপাধিতে ডাকতেন।',
   source:'সীরাতুন্নবী — সাধারণভাবে স্বীকৃত ঐতিহাসিক বিবরণ',
   hint:'উপাধিটির অর্থ "বিশ্বস্ত/আমানতদার"।'},
  {id:'q33',category:'seerah',difficulty:'intermediate',
   q:'নারীদের মধ্যে সর্বপ্রথম কে ইসলাম গ্রহণ করেন?',opts:['আয়েশা (রাঃ)','ফাতিমা (রাঃ)','খাদিজা (রাঃ)','সুমাইয়া (রাঃ)'],a:2,
   explanation:'হযরত খাদিজা (রাঃ) নারীদের মধ্যে সর্বপ্রথম ইসলাম গ্রহণ করেন এবং প্রথম ওহীর পর থেকেই রাসূলুল্লাহ ﷺ-কে সমর্থন করেন।',
   source:'সীরাতুন্নবী — সাধারণভাবে স্বীকৃত ঐতিহাসিক বিবরণ',
   hint:'তিনি রাসূলুল্লাহ ﷺ-এর প্রথম স্ত্রীও ছিলেন।'},
  {id:'q34',category:'seerah',difficulty:'advanced',
   q:'মুক্ত/পালিত সন্তানদের মধ্যে সর্বপ্রথম ইসলাম গ্রহণকারী সাহাবী কে ছিলেন?',opts:['যায়েদ ইবনে হারিসা (রাঃ)','বিলাল (রাঃ)','সালমান আল-ফারিসি (রাঃ)','আম্মার ইবনে ইয়াসির (রাঃ)'],a:0,
   explanation:'যায়েদ ইবনে হারিসা (রাঃ), যিনি রাসূলুল্লাহ ﷺ-এর পালকপুত্র হিসেবে পরিচিত ছিলেন, মুক্ত/পালিত সন্তানদের মধ্যে সর্বপ্রথম ইসলাম গ্রহণ করেন।',
   source:'সীরাতুন্নবী — সাধারণভাবে স্বীকৃত ঐতিহাসিক বিবরণ',
   hint:'তিনি রাসূলুল্লাহ ﷺ-এর পালকপুত্র হিসেবে পরিচিত ছিলেন।'},
  {id:'q35',category:'seerah',difficulty:'intermediate',
   q:'হিজরতের পথে রাসূলুল্লাহ ﷺ ও আবু বকর (রাঃ) কোন গুহায় আশ্রয় নেন?',opts:['হেরা গুহা','সাওর গুহা','হুনাইন গুহা','খন্দক গুহা'],a:1,
   explanation:'মক্কা থেকে মদীনায় হিজরতের পথে শত্রুদের এড়াতে রাসূলুল্লাহ ﷺ ও আবু বকর (রাঃ) সাওর পাহাড়ের গুহায় তিন দিন আশ্রয় নেন।',
   source:'সীরাতুন্নবী — সাধারণভাবে স্বীকৃত ঐতিহাসিক বিবরণ',
   hint:'এই গুহাটি হেরা গুহা থেকে ভিন্ন এবং হিজরতের পথে অবস্থিত।'},
  {id:'q36',category:'seerah',difficulty:'intermediate',
   q:'রাসূলুল্লাহ ﷺ কত বছর বয়সে ইন্তেকাল করেন?',opts:['৬০ বছর','৬৩ বছর','৭০ বছর','৭৫ বছর'],a:1,
   explanation:'সহীহ বুখারীতে হযরত আয়েশা (রাঃ)-এর বর্ণনা অনুযায়ী রাসূলুল্লাহ ﷺ ৬৩ বছর বয়সে ইন্তেকাল করেন।',
   source:'সহীহ বুখারী — রাসূলুল্লাহ ﷺ-এর ওফাত সংক্রান্ত বর্ণনা',
   hint:'সংখ্যাটি ৬০-এর চেয়ে বেশি কিন্তু ৬৫-এর কম।'},

  /* ---------------- ISLAMIC KNOWLEDGE (expanded) ---------------- */
  {id:'q37',category:'knowledge',difficulty:'beginner',
   q:'ঈমানের রুকন (বিশ্বাসের মৌলিক স্তম্ভ) কয়টি?',opts:['৪টি','৫টি','৬টি','৭টি'],a:2,
   explanation:'ঈমানের ছয়টি রুকন হলো — আল্লাহ, ফেরেশতাগণ, আসমানী কিতাবসমূহ, নবী-রাসূলগণ, কিয়ামত দিবস এবং তাকদীরে বিশ্বাস।',
   source:'সহীহ মুসলিম — জিবরাঈল (আঃ)-এর প্রশ্নোত্তর সংক্রান্ত বিখ্যাত হাদীস',
   hint:'ফেরেশতা জিবরাঈল (আঃ) রাসূলুল্লাহ ﷺ-কে এই বিষয়ে প্রশ্ন করেছিলেন।'},
  {id:'q38',category:'knowledge',difficulty:'beginner',
   q:'একজন মুসলিমের জন্য দৈনিক ফরজ সালাত কয় ওয়াক্ত?',opts:['৩ ওয়াক্ত','৪ ওয়াক্ত','৫ ওয়াক্ত','৬ ওয়াক্ত'],a:2,
   explanation:'একজন প্রাপ্তবয়স্ক মুসলিমের উপর প্রতিদিন পাঁচ ওয়াক্ত ফরজ সালাত আদায় করা ফরজ — ফজর, যোহর, আসর, মাগরিব ও এশা।',
   source:'কুরআন ও ইসলামী শরীয়াহ — সালাতের বিধান সংক্রান্ত সাধারণ জ্ঞান',
   hint:'ফজর থেকে এশা পর্যন্ত ওয়াক্তগুলো গুনে দেখুন।'},
  {id:'q39',category:'knowledge',difficulty:'beginner',
   q:'বিখ্যাত হাদীস অনুযায়ী ইসলামের স্তম্ভসমূহের ক্রম অনুসারে দ্বিতীয় স্তম্ভ কোনটি?',opts:['যাকাত','সালাত','সাওম','হজ্জ'],a:1,
   explanation:'ইসলামের পাঁচ স্তম্ভ সংক্রান্ত হাদীসে বর্ণিত ক্রম অনুযায়ী শাহাদাহর পরেই সালাতের স্থান।',
   source:'সহীহ বুখারী ও সহীহ মুসলিম — ইসলামের পাঁচ স্তম্ভ সংক্রান্ত হাদীস',
   hint:'এটি দৈনিক পাঁচ ওয়াক্ত আদায় করা ইবাদত।'},
  {id:'q40',category:'knowledge',difficulty:'beginner',
   q:'পবিত্র কাবা ঘর কোন শহরে অবস্থিত?',opts:['মদীনা','মক্কা','জেরুজালেম','তায়েফ'],a:1,
   explanation:'পবিত্র কাবা ঘর সৌদি আরবের মক্কা নগরীতে অবস্থিত এবং এটি মুসলিমদের কিবলা (নামাজের দিক)।',
   source:'কুরআন ও ইসলামী শরীয়াহ — সাধারণ জ্ঞান',
   hint:'হজ্জ ও উমরাহ পালিত হয় এই শহরে।'},
  {id:'q41',category:'knowledge',difficulty:'intermediate',
   q:'কুরআনের বর্ণনা অনুযায়ী কাবা ঘরের ভিত্তি (দেয়াল) কারা পুনর্নির্মাণ করেছিলেন?',opts:['আদম (আঃ) ও নূহ (আঃ)','ইবরাহীম (আঃ) ও ইসমাঈল (আঃ)','মুসা (আঃ) ও হারুন (আঃ)','দাউদ (আঃ) ও সুলাইমান (আঃ)'],a:1,
   explanation:'কুরআন অনুযায়ী ইবরাহীম (আঃ) তাঁর পুত্র ইসমাঈল (আঃ)-এর সহায়তায় কাবা ঘরের ভিত্তি পুনর্নির্মাণ করেন।',
   source:'কুরআন, সূরা আল-বাকারা ২:১২৭',
   hint:'তাঁরা পিতা-পুত্র ছিলেন এবং উভয়েই নবী।'},
  {id:'q42',category:'knowledge',difficulty:'beginner',
   q:'আরবি "ইসলাম" শব্দটির আভিধানিক অর্থ কী?',opts:['যুদ্ধ','আত্মসমর্পণ ও শান্তি','জ্ঞান','ধৈর্য'],a:1,
   explanation:'"ইসলাম" শব্দের আভিধানিক অর্থ আল্লাহর ইচ্ছার কাছে আত্মসমর্পণ করা, যা শান্তি (সালাম) শব্দমূলের সাথেও সম্পর্কিত।',
   source:'আরবি ভাষাতত্ত্ব ও প্রচলিত ইসলামী শিক্ষা',
   hint:'শব্দটি "সালাম" (শান্তি)-এর সাথে সম্পর্কিত শব্দমূল থেকে এসেছে।'},
  {id:'q43',category:'knowledge',difficulty:'beginner',
   q:'"ঈমান" শব্দটির আভিধানিক অর্থ কী?',opts:['বিশ্বাস/বিশ্বাস স্থাপন','ধৈর্য','ক্ষমা','দান'],a:0,
   explanation:'"ঈমান" শব্দের অর্থ বিশ্বাস স্থাপন করা — অন্তরে দৃঢ় বিশ্বাস, মুখে স্বীকৃতি ও কর্মে তার বাস্তবায়ন।',
   source:'আরবি ভাষাতত্ত্ব ও প্রচলিত ইসলামী শিক্ষা',
   hint:'এটি "আমন" (নিরাপত্তা/বিশ্বাস) শব্দমূল থেকে এসেছে।'},
  {id:'q44',category:'knowledge',difficulty:'beginner',
   q:'নামাজে মুসলিমরা যে দিকে মুখ করে দাঁড়ান, তাকে কী বলা হয়?',opts:['মিহরাব','কিবলা','মিম্বার','সাফ'],a:1,
   explanation:'কিবলা হলো সেই নির্দিষ্ট দিক (কাবা ঘরের দিক), যেদিকে মুখ করে সারা বিশ্বের মুসলিমরা নামাজ আদায় করেন।',
   source:'কুরআন, সূরা আল-বাকারা ২:১৪৪',
   hint:'সকল মসজিদে একটি খিলান আকৃতির অংশ এই দিক নির্দেশ করে।'},
  {id:'q45',category:'knowledge',difficulty:'beginner',
   q:'নামাজের জন্য আহ্বান জানানোকে কী বলা হয়?',opts:['ইকামত','আযান','খুতবা','তিলাওয়াত'],a:1,
   explanation:'আযান হলো নির্দিষ্ট শব্দাবলীর মাধ্যমে সালাতের সময় হওয়ার ঘোষণা, যা মুয়াজ্জিন উচ্চস্বরে প্রদান করেন।',
   source:'ইসলামী শরীয়াহ — সালাতের বিধান সংক্রান্ত সাধারণ জ্ঞান',
   hint:'মসজিদের মিনার থেকে এটি ঘোষণা করা হয়।'},
  {id:'q46',category:'knowledge',difficulty:'intermediate',
   q:'নিচের কোনটি ফরজ (আবশ্যক) সালাত নয়?',opts:['ফজর','মাগরিব','তাহাজ্জুদ','এশা'],a:2,
   explanation:'তাহাজ্জুদ একটি অত্যন্ত ফযীলতপূর্ণ নফল (ঐচ্ছিক) সালাত, যা রাতের শেষভাগে আদায় করা হয়; এটি সাধারণ মুসলিমদের জন্য ফরজ নয়।',
   source:'ইসলামী শরীয়াহ — ফরজ ও নফল সালাতের পার্থক্য সংক্রান্ত সাধারণ জ্ঞান',
   hint:'অন্য তিনটি পাঁচ ওয়াক্তের অন্তর্ভুক্ত।'},
  {id:'q47',category:'knowledge',difficulty:'beginner',
   q:'সালাতে "সিজদা" শব্দের অর্থ কী?',opts:['দাঁড়ানো','রুকু করা','সাষ্টাঙ্গে অবনত হওয়া','বসা'],a:2,
   explanation:'সিজদা হলো কপাল, নাক, দুই হাত, দুই হাঁটু ও দুই পায়ের আঙুল মাটিতে রেখে আল্লাহর সামনে সাষ্টাঙ্গে অবনত হওয়া — বিনয় ও আনুগত্যের সর্বোচ্চ প্রকাশ।',
   source:'ইসলামী শরীয়াহ — সালাতের বিধান সংক্রান্ত সাধারণ জ্ঞান',
   hint:'এটি সালাতের এমন একটি অবস্থান যেখানে বান্দা আল্লাহর সবচেয়ে নিকটবর্তী হয় বলে হাদীসে এসেছে।'},
  {id:'q48',category:'knowledge',difficulty:'intermediate',
   q:'"তাওহীদ" ধারণাটি মূলত কীসের সাথে সম্পর্কিত?',opts:['আল্লাহর একত্ববাদ','নামাজের নিয়ম','রোজার বিধান','যাকাতের হিসাব'],a:0,
   explanation:'তাওহীদ হলো আল্লাহর একত্ববাদে বিশ্বাস — তিনি এক, অদ্বিতীয়, তাঁর কোনো শরিক নেই — যা ইসলামী আকীদার কেন্দ্রীয় ভিত্তি।',
   source:'কুরআন, সূরা আল-ইখলাস ও প্রচলিত ইসলামী আকীদা গ্রন্থসমূহ',
   hint:'সূরা আল-ইখলাস এই ধারণাটি সংক্ষিপ্তভাবে ব্যাখ্যা করে।'},

  /* ---------------- RAMADAN (expanded) ---------------- */
  {id:'q49',category:'ramadan',difficulty:'beginner',
   q:'রোজা রাখার উদ্দেশ্যে ভোররাতে যে খাবার খাওয়া হয়, তাকে কী বলা হয়?',opts:['ইফতার','সাহরি','তারাবীহ','ইতিকাফ'],a:1,
   explanation:'সাহরি হলো ফজরের পূর্বে রোজা রাখার নিয়তে গ্রহণ করা খাবার, যা সুন্নাত এবং বরকতময় বলে হাদীসে উল্লেখ আছে।',
   source:'সহীহ বুখারী ও সহীহ মুসলিম — সাহরির ফযীলত সংক্রান্ত হাদীস',
   hint:'এটি ভোররাতে, ফজরের আগে খাওয়া হয়।'},
  {id:'q50',category:'ramadan',difficulty:'beginner',
   q:'সূর্যাস্তের পর রোজা ভাঙার জন্য যে খাবার গ্রহণ করা হয়, তাকে কী বলা হয়?',opts:['সাহরি','ইফতার','ইতিকাফ','যাকাত'],a:1,
   explanation:'ইফতার হলো মাগরিবের আযানের সাথে সাথে রোজা ভঙ্গ করে খাবার গ্রহণ করা।',
   source:'ইসলামী শরীয়াহ — রোজার বিধান সংক্রান্ত সাধারণ জ্ঞান',
   hint:'এটি সূর্যাস্তের পর, মাগরিবের সময় করা হয়।'},
  {id:'q51',category:'ramadan',difficulty:'beginner',
   q:'কুরআনে কোন রাতকে "হাজার মাসের চেয়ে উত্তম" বলা হয়েছে?',opts:['শবে বরাত','লাইলাতুল কদর','লাইলাতুল মিরাজ','জুমার রাত'],a:1,
   explanation:'কুরআনে সূরা আল-কদরে লাইলাতুল কদরকে হাজার মাসের চেয়েও উত্তম বলা হয়েছে।',
   source:'কুরআন, সূরা আল-কদর ৯৭:৩',
   hint:'এই রাতের নামেই কুরআনের একটি সূরা রয়েছে।'},
  {id:'q52',category:'ramadan',difficulty:'intermediate',
   q:'হাদীস অনুযায়ী লাইলাতুল কদর সাধারণত রমজানের কোন সময়ে খোঁজ করার নির্দেশ দেওয়া হয়েছে?',opts:['প্রথম দশকে','মাঝের দশকে','শেষ দশকের বিজোড় রাতে','রমজানের শেষ দিনে'],a:2,
   explanation:'রাসূলুল্লাহ ﷺ রমজানের শেষ দশকের বিজোড় রাতগুলোতে লাইলাতুল কদর খোঁজ করার নির্দেশ দিয়েছেন।',
   source:'সহীহ বুখারী — লাইলাতুল কদর অনুসন্ধান সংক্রান্ত হাদীস',
   hint:'রাতগুলো জোড় নয়, বিজোড় সংখ্যার — যেমন ২১, ২৩, ২৫, ২৭, ২৯।'},
  {id:'q53',category:'ramadan',difficulty:'beginner',
   q:'রমজান মাসে রাতে আদায় করা বিশেষ নফল সালাতকে কী বলা হয়?',opts:['তাহাজ্জুদ','তারাবীহ','ইশরাক','সুন্নাত'],a:1,
   explanation:'তারাবীহ হলো রমজান মাসে এশার সালাতের পর জামাতে আদায় করা একটি বিশেষ নফল সালাত।',
   source:'সহীহ বুখারী ও সহীহ মুসলিম — তারাবীহর ফযীলত সংক্রান্ত হাদীস',
   hint:'এই সালাত শুধুমাত্র রমজান মাসে আদায় করা হয়।'},
  {id:'q54',category:'ramadan',difficulty:'intermediate',
   q:'ঈদুল ফিতরের নামাজের পূর্বে প্রদান করা বাধ্যতামূলক দানকে কী বলা হয়?',opts:['যাকাত','সদকা','যাকাতুল ফিতর','কুরবানি'],a:2,
   explanation:'যাকাতুল ফিতর (সদকাতুল ফিতর) হলো ঈদুল ফিতরের নামাজের পূর্বে প্রতিটি সামর্থ্যবান মুসলিমের উপর ফরজ একটি নির্দিষ্ট পরিমাণ দান।',
   source:'সহীহ বুখারী — যাকাতুল ফিতর সংক্রান্ত হাদীস',
   hint:'এটি বার্ষিক সম্পদের যাকাত থেকে ভিন্ন এবং রমজান শেষে দেওয়া হয়।'},
  {id:'q55',category:'ramadan',difficulty:'beginner',
   q:'রমজান মাস শেষে কোন ঈদ উদযাপিত হয়?',opts:['ঈদুল আযহা','ঈদুল ফিতর','ঈদে মিলাদুন্নবী','আশুরা'],a:1,
   explanation:'রমজান মাসের রোজা শেষে শাওয়াল মাসের প্রথম দিনে ঈদুল ফিতর উদযাপিত হয়।',
   source:'ইসলামী শরীয়াহ — সাধারণ জ্ঞান',
   hint:'এই ঈদের নামের অর্থ "রোজা ভাঙার উৎসব"।'},
  {id:'q56',category:'ramadan',difficulty:'intermediate',
   q:'রমজানের শেষ দশকে মসজিদে অবস্থান করে ইবাদতে মগ্ন থাকার সুন্নাতকে কী বলা হয়?',opts:['তাওয়াফ','ইতিকাফ','কুরবানি','জিহাদ'],a:1,
   explanation:'ইতিকাফ হলো নির্দিষ্ট নিয়তে মসজিদে অবস্থান করে ইবাদতে মগ্ন থাকা, যা রাসূলুল্লাহ ﷺ বিশেষভাবে রমজানের শেষ দশকে পালন করতেন।',
   source:'সহীহ বুখারী ও সহীহ মুসলিম — ইতিকাফ সংক্রান্ত হাদীস',
   hint:'এটি সাধারণত মসজিদে অবস্থান করে পালন করা হয়।'},
  {id:'q57',category:'ramadan',difficulty:'beginner',
   q:'রোজার সময়সীমা কখন থেকে কখন পর্যন্ত?',opts:['সূর্যোদয় থেকে সূর্যাস্ত','সুবহে সাদিক (ফজর) থেকে সূর্যাস্ত (মাগরিব)','দুপুর থেকে রাত','মধ্যরাত থেকে ভোর'],a:1,
   explanation:'রোজা শুরু হয় সুবহে সাদিক (ফজরের প্রকৃত সূচনা) থেকে এবং শেষ হয় সূর্যাস্তে (মাগরিবের সময়)।',
   source:'কুরআন, সূরা আল-বাকারা ২:১৮৭',
   hint:'শুরুর সময়টি ফজরের আযানের সাথে সম্পর্কিত।'},
  {id:'q58',category:'ramadan',difficulty:'intermediate',
   q:'হাদীস অনুযায়ী সাহরি ও ইফতার সম্পর্কে কোনটি সুন্নাত?',opts:['সাহরি দেরি করে খাওয়া ও ইফতার তাড়াতাড়ি করা','সাহরি তাড়াতাড়ি খাওয়া ও ইফতার দেরি করা','উভয়ই দেরি করা','উভয়ই তাড়াতাড়ি করা'],a:0,
   explanation:'হাদীসে সাহরি দেরি করে (ফজরের কাছাকাছি সময়ে) খাওয়া এবং ইফতার দ্রুত (মাগরিবের সাথে সাথে) করার প্রতি উৎসাহ দেওয়া হয়েছে।',
   source:'সহীহ বুখারী ও সহীহ মুসলিম — সাহরি ও ইফতার সংক্রান্ত হাদীস',
   hint:'উভয় ক্ষেত্রেই মধ্যপন্থা ও তাড়াহুড়ার ভারসাম্য বজায় রাখার নির্দেশনা রয়েছে।'},
  {id:'q59',category:'ramadan',difficulty:'beginner',
   q:'কুরআন প্রথম কোন মাসে অবতীর্ণ হতে শুরু করে?',opts:['শাবান','রমজান','শাওয়াল','মহররম'],a:1,
   explanation:'কুরআনে উল্লেখ আছে যে কুরআন রমজান মাসে অবতীর্ণ হওয়া শুরু করে, যা রোজাকে এই মাসের সাথে বিশেষভাবে সম্পর্কিত করে তোলে।',
   source:'কুরআন, সূরা আল-বাকারা ২:১৮৫',
   hint:'যে মাসে রোজা পালিত হয়, সেই একই মাস।'},
  {id:'q60',category:'ramadan',difficulty:'beginner',
   q:'ইবাদতের ক্ষেত্রে "নিয়ত" শব্দের অর্থ কী?',opts:['উদ্দেশ্য/সংকল্প','পবিত্রতা','ধৈর্য','ক্ষমা'],a:0,
   explanation:'নিয়ত অর্থ অন্তরে কোনো ইবাদতের উদ্দেশ্য স্থির করা; রোজাসহ প্রতিটি ইবাদতের গ্রহণযোগ্যতার জন্য সঠিক নিয়ত অপরিহার্য।',
   source:'সহীহ বুখারী ও সহীহ মুসলিম — "কর্ম নিয়তের উপর নির্ভরশীল" সংক্রান্ত সুপরিচিত হাদীস',
   hint:'এই বিষয়ে একটি অত্যন্ত সুপরিচিত হাদীস আছে যা প্রায় প্রতিটি ফিকহ গ্রন্থের শুরুতে উল্লেখ থাকে।'},
  {id:'q61',category:'ramadan',difficulty:'advanced',
   q:'অসুস্থতা বা সফরের কারণে রোজা রাখতে না পারলে শরীয়াহ কী নির্দেশ দেয়?',opts:['রোজা একেবারে মাফ হয়ে যায়','পরবর্তীতে অন্য দিনে কাযা আদায় করতে হয়','জরিমানা দিতে হয়','কোনো বিধান নেই'],a:1,
   explanation:'কুরআনে স্পষ্টভাবে বলা হয়েছে যে অসুস্থ বা সফররত ব্যক্তি পরবর্তীতে অন্য দিনে রোজার কাযা (পুনরায় আদায়) করবে।',
   source:'কুরআন, সূরা আল-বাকারা ২:১৮৪-১৮৫',
   hint:'রোজা মাফ হয় না, বরং পরে অন্য সময়ে আদায় করতে হয়।'},

  /* ---------------- HADITH (new category) ---------------- */
  {id:'q62',category:'hadith',difficulty:'beginner',
   q:'"হাদীস" শব্দের অর্থ মূলত কী বোঝায়?',opts:['শুধু কুরআনের আয়াত','রাসূলুল্লাহ ﷺ-এর কথা, কাজ ও অনুমোদন','ইসলামী ইতিহাসের বই','ফিকহের রায়'],a:1,
   explanation:'হাদীস বলতে রাসূলুল্লাহ ﷺ-এর বাণী, কার্যকলাপ এবং তাঁর উপস্থিতিতে সংঘটিত কোনো বিষয়ে তাঁর নীরব অনুমোদনকে বোঝায়।',
   source:'উলুমুল হাদীস (হাদীসশাস্ত্র)-এর প্রচলিত সংজ্ঞা',
   hint:'এটি কুরআনের বাইরের একটি পৃথক উৎস, যা রাসূলুল্লাহ ﷺ থেকে বর্ণিত।'},
  {id:'q63',category:'hadith',difficulty:'beginner',
   q:'হাদীসশাস্ত্রে সবচেয়ে অধিক নির্ভরযোগ্য দুটি হাদীস গ্রন্থ কোনগুলো?',opts:['সুনানে আবু দাউদ ও তিরমিযি','সহীহ বুখারী ও সহীহ মুসলিম','সুনানে নাসাঈ ও ইবনে মাজাহ','মুয়াত্তা মালিক ও মুসনাদে আহমাদ'],a:1,
   explanation:'সহীহ বুখারী ও সহীহ মুসলিমকে "সহীহাইন" বলা হয় এবং হাদীসশাস্ত্রে এই দুটি গ্রন্থকে সবচেয়ে অধিক নির্ভরযোগ্য বলে গণ্য করা হয়।',
   source:'উলুমুল হাদীস — হাদীস গ্রন্থসমূহের মর্যাদাক্রম সংক্রান্ত সুপ্রতিষ্ঠিত জ্ঞান',
   hint:'এই দুটি গ্রন্থকে একত্রে "সহীহাইন" বলা হয়।'},
  {id:'q64',category:'hadith',difficulty:'beginner',
   q:'সহীহ আল-বুখারী গ্রন্থটি কে সংকলন করেছেন?',opts:['ইমাম মুসলিম','ইমাম মালিক','ইমাম মুহাম্মদ ইবনে ইসমাঈল আল-বুখারী','ইমাম আবু দাউদ'],a:2,
   explanation:'ইমাম মুহাম্মদ ইবনে ইসমাঈল আল-বুখারী (রহঃ) দীর্ঘ যাচাই-বাছাইয়ের মাধ্যমে সহীহ আল-বুখারী সংকলন করেন।',
   source:'উলুমুল হাদীস — হাদীস সংকলকদের পরিচিতি',
   hint:'গ্রন্থের নামের সাথেই সংকলকের নামের একটি অংশ মিলে যায়।'},
  {id:'q65',category:'hadith',difficulty:'beginner',
   q:'সহীহ মুসলিম গ্রন্থটি কে সংকলন করেছেন?',opts:['ইমাম মুসলিম ইবনুল হাজ্জাজ','ইমাম বুখারী','ইমাম তিরমিযি','ইমাম নাসাঈ'],a:0,
   explanation:'ইমাম মুসলিম ইবনুল হাজ্জাজ (রহঃ) সহীহ মুসলিম সংকলন করেন, যা সহীহ বুখারীর পরেই সবচেয়ে নির্ভরযোগ্য হাদীস গ্রন্থ হিসেবে গণ্য।',
   source:'উলুমুল হাদীস — হাদীস সংকলকদের পরিচিতি',
   hint:'গ্রন্থের নামের সাথেই সংকলকের নামের একটি অংশ মিলে যায়।'},
  {id:'q66',category:'hadith',difficulty:'intermediate',
   q:'"সকল কর্ম নিয়তের উপর নির্ভরশীল" — এই সুপরিচিত হাদীসটি কোন গ্রন্থের শুরুতে সাধারণত উল্লেখ করা হয়?',opts:['সহীহ আল-বুখারী','সুনানে আবু দাউদ','মুয়াত্তা মালিক','সুনানে ইবনে মাজাহ'],a:0,
   explanation:'এই হাদীসটি হযরত উমর (রাঃ) থেকে বর্ণিত এবং প্রচলিতভাবে সহীহ আল-বুখারীর সূচনা অধ্যায়ে (কিতাবু বাদউল ওহী) স্থান পেয়েছে বলে সুপরিচিত।',
   source:'সহীহ আল-বুখারী — কিতাবু বাদউল ওহী (ওহীর সূচনা অধ্যায়)',
   hint:'অধিকাংশ ফিকহ ও হাদীস গ্রন্থের শুরুতেই এই হাদীসটি উদ্ধৃত করার প্রথা প্রচলিত।'},
  {id:'q67',category:'hadith',difficulty:'intermediate',
   q:'হাদীসশাস্ত্রে "সহীহ" হাদীস বলতে কী বোঝায়?',opts:['যেকোনো প্রচলিত কথা','নির্ভরযোগ্য অবিচ্ছিন্ন সনদে বর্ণিত নির্ভুল হাদীস','শুধু কুরআনের ব্যাখ্যা','ইসলাম-পূর্ব যুগের প্রবাদ'],a:1,
   explanation:'"সহীহ" হাদীস হলো এমন হাদীস যা নির্ভরযোগ্য, ন্যায়পরায়ণ ও স্মরণশক্তিসম্পন্ন বর্ণনাকারীদের অবিচ্ছিন্ন সনদে বর্ণিত এবং যাতে কোনো ত্রুটি বা বিরোধ নেই।',
   source:'উলুমুল হাদীস (হাদীসশাস্ত্র)-এর প্রচলিত সংজ্ঞা',
   hint:'এটি হাদীসের সর্বোচ্চ মানের গ্রেড নির্দেশ করে।'},
  {id:'q68',category:'hadith',difficulty:'intermediate',
   q:'হাদীসশাস্ত্রে "সনদ" বলতে কী বোঝায়?',opts:['হাদীসের মূল বক্তব্য','বর্ণনাকারীদের ধারাবাহিক শৃঙ্খল','হাদীসের অনুবাদ','হাদীসের ব্যাখ্যা'],a:1,
   explanation:'সনদ হলো একটি হাদীস রাসূলুল্লাহ ﷺ পর্যন্ত পৌঁছানোর জন্য বর্ণনাকারীদের ধারাবাহিক শৃঙ্খল, যা হাদীসের সত্যতা যাচাইয়ে ব্যবহৃত হয়।',
   source:'উলুমুল হাদীস (হাদীসশাস্ত্র)-এর প্রচলিত সংজ্ঞা',
   hint:'এটি হাদীসের "উৎস-শৃঙ্খল" নির্দেশ করে, বক্তব্য নয়।'},
  {id:'q69',category:'hadith',difficulty:'intermediate',
   q:'হাদীসশাস্ত্রে "মতন" বলতে কী বোঝায়?',opts:['বর্ণনাকারীদের শৃঙ্খল','হাদীসের মূল বক্তব্য/পাঠ্য','হাদীসের গ্রেড','হাদীস সংকলকের নাম'],a:1,
   explanation:'মতন হলো হাদীসের প্রকৃত বক্তব্য বা পাঠ্যাংশ — অর্থাৎ রাসূলুল্লাহ ﷺ যা বলেছেন বা করেছেন তার বিবরণ, সনদের বিপরীতে।',
   source:'উলুমুল হাদীস (হাদীসশাস্ত্র)-এর প্রচলিত সংজ্ঞা',
   hint:'সনদ হলো শৃঙ্খল, আর এটি হলো সেই শৃঙ্খলের শেষে থাকা প্রকৃত বার্তা।'},
  {id:'q70',category:'hadith',difficulty:'intermediate',
   q:'দুর্বল সনদযুক্ত হাদীসকে হাদীসশাস্ত্রে কী বলা হয়?',opts:['সহীহ','হাসান','দ্বঈফ','মুতাওয়াতির'],a:2,
   explanation:'"দ্বঈফ" (দুর্বল) হাদীস হলো এমন হাদীস, যার সনদে বর্ণনাকারীর নির্ভরযোগ্যতা বা ধারাবাহিকতায় ত্রুটি রয়েছে।',
   source:'উলুমুল হাদীস — হাদীসের গ্রেডভিত্তিক শ্রেণীবিভাগ',
   hint:'শব্দটির আভিধানিক অর্থ "দুর্বল"।'},
  {id:'q71',category:'hadith',difficulty:'advanced',
   q:'রাসূলুল্লাহ ﷺ-এর নামে মিথ্যাভাবে রচিত জাল হাদীসকে কী বলা হয়?',opts:['হাসান','দ্বঈফ','মাওদু\'','মারফু\''],a:2,
   explanation:'"মাওদু\'" (জাল/বানোয়াট) হাদীস হলো এমন বর্ণনা, যা প্রকৃতপক্ষে রাসূলুল্লাহ ﷺ থেকে আসেনি বরং মিথ্যাভাবে তাঁর নামে রচিত হয়েছে; এ ধরনের বর্ণনা শরীয়তে গ্রহণযোগ্য নয়।',
   source:'উলুমুল হাদীস — হাদীসের গ্রেডভিত্তিক শ্রেণীবিভাগ',
   hint:'এটি হাদীসের সবচেয়ে দুর্বল ও অগ্রহণযোগ্য শ্রেণী, যা প্রকৃতপক্ষে বানোয়াট।'},
  {id:'q72',category:'hadith',difficulty:'intermediate',
   q:'ছয়টি প্রধান হাদীস গ্রন্থকে একত্রে কী নামে অভিহিত করা হয়?',opts:['কুতুবুস সিত্তাহ','সহীহাইন','মুসনাদাত','জাওয়ামিউল কালিম'],a:0,
   explanation:'সহীহ বুখারী, সহীহ মুসলিম, সুনানে আবু দাউদ, জামে তিরমিযি, সুনানে নাসাঈ ও সুনানে ইবনে মাজাহ — এই ছয়টি গ্রন্থকে একত্রে "কুতুবুস সিত্তাহ" (ছয় গ্রন্থ) বলা হয়।',
   source:'উলুমুল হাদীস — হাদীস গ্রন্থসমূহের শ্রেণীবিভাগ',
   hint:'নামের অর্থ "ছয়টি গ্রন্থ"।'},
  {id:'q73',category:'hadith',difficulty:'advanced',
   q:'নিচের কোনটি "কুতুবুস সিত্তাহ" (ছয় হাদীস গ্রন্থ)-এর একটি নয়?',opts:['সুনানে আবু দাউদ','জামে তিরমিযি','মুয়াত্তা মালিক','সুনানে ইবনে মাজাহ'],a:2,
   explanation:'মুয়াত্তা মালিক একটি অত্যন্ত গুরুত্বপূর্ণ ও প্রাচীন হাদীস-ফিকহ গ্রন্থ হলেও এটি প্রচলিত "কুতুবুস সিত্তাহ"-এর অন্তর্ভুক্ত নয়; এর পরিবর্তে সুনানে ইবনে মাজাহকে ষষ্ঠ গ্রন্থ হিসেবে গণ্য করা হয়।',
   source:'উলুমুল হাদীস — হাদীস গ্রন্থসমূহের শ্রেণীবিভাগ',
   hint:'এই গ্রন্থটি ইমাম মালিক (রহঃ)-এর রচনা এবং কুতুবুস সিত্তাহর প্রচলিত তালিকার বাইরে।'},
  {id:'q74',category:'hadith',difficulty:'advanced',
   q:'"হাদীসে কুদসী" বলতে কী বোঝায়?',opts:['কুরআনের একটি আয়াত','এমন হাদীস যেখানে রাসূলুল্লাহ ﷺ আল্লাহর বাণী নিজ ভাষায় বর্ণনা করেন','জাল হাদীস','ফিকহের রায়'],a:1,
   explanation:'হাদীসে কুদসী হলো এমন হাদীস, যেখানে রাসূলুল্লাহ ﷺ আল্লাহর পক্ষ থেকে প্রাপ্ত অর্থ নিজের ভাষায় বর্ণনা করেন; এটি কুরআনের আয়াত নয়, তবে এর অর্থ আল্লাহর পক্ষ থেকে আগত বলে গণ্য।',
   source:'উলুমুল হাদীস (হাদীসশাস্ত্র)-এর প্রচলিত সংজ্ঞা',
   hint:'এটি কুরআন নয়, কিন্তু এর মর্মার্থ আল্লাহর পক্ষ থেকে আগত বলে বিবেচিত হয়।'},
  {id:'q75',category:'hadith',difficulty:'intermediate',
   q:'কোন সাহাবী সবচেয়ে বেশি সংখ্যক হাদীস বর্ণনা করেছেন বলে পরিচিত?',opts:['আবু হুরাইরা (রাঃ)','আনাস ইবনে মালিক (রাঃ)','ইবনে আব্বাস (রাঃ)','আয়েশা (রাঃ)'],a:0,
   explanation:'হযরত আবু হুরাইরা (রাঃ) দীর্ঘদিন রাসূলুল্লাহ ﷺ-এর সান্নিধ্যে থেকে এবং হাদীস মুখস্থ রাখার জন্য বিশেষভাবে দোয়া লাভ করার কারণে সবচেয়ে বেশি সংখ্যক হাদীস বর্ণনা করেছেন।',
   source:'উলুমুল হাদীস ও সীরাত গ্রন্থসমূহে সুপ্রতিষ্ঠিত তথ্য',
   hint:'তাঁর নামের একটি অংশ "বিড়াল"-এর সাথে সম্পর্কিত।'},
  {id:'q76',category:'hadith',difficulty:'beginner',
   q:'"তোমাদের মধ্যে সর্বোত্তম ব্যক্তি সে, যে কুরআন শিখে ও অপরকে শেখায়" — এই হাদীসটি কোন বিষয়ের ফযীলত সম্পর্কে?',opts:['রোজার ফযীলত','কুরআন শিক্ষা ও শিক্ষাদানের ফযীলত','হজ্জের ফযীলত','যাকাতের ফযীলত'],a:1,
   explanation:'এই সুপরিচিত হাদীসটি কুরআন শেখা ও অপরকে শেখানোর অসামান্য ফযীলত সম্পর্কে বলা হয়েছে।',
   source:'সহীহ আল-বুখারী — কুরআনের ফযীলত অধ্যায় (কিতাবু ফাদাইলিল কুরআন)',
   hint:'হাদীসটি সরাসরি কুরআনের সাথে সম্পর্কিত একটি কাজের কথা বলছে।'},

  /* ---------------- ISLAMIC HISTORY (new category) ---------------- */
  {id:'q77',category:'history',difficulty:'beginner',
   q:'ইসলামী (হিজরি) বর্ষপঞ্জির সূচনা কোন ঘটনা থেকে গণনা করা হয়?',opts:['রাসূলুল্লাহ ﷺ-এর জন্ম','প্রথম ওহী অবতরণ','মক্কা থেকে মদীনায় হিজরত','মক্কা বিজয়'],a:2,
   explanation:'হিজরি সন গণনা শুরু হয় রাসূলুল্লাহ ﷺ ও মুসলিমদের মক্কা থেকে মদীনায় হিজরতের ঘটনা থেকে, যা ৬২২ খ্রিস্টাব্দে সংঘটিত হয়।',
   source:'সীরাত ও ইসলামের ইতিহাস — সাধারণভাবে স্বীকৃত তথ্য',
   hint:'এই ঘটনার নামেই বর্ষপঞ্জির নামকরণ করা হয়েছে।'},
  {id:'q78',category:'history',difficulty:'beginner',
   q:'রাসূলুল্লাহ ﷺ-এর ওফাতের পর কে প্রথম খলিফা নির্বাচিত হন?',opts:['উমর ইবনুল খাত্তাব (রাঃ)','আবু বকর আস-সিদ্দিক (রাঃ)','উসমান ইবনে আফফান (রাঃ)','আলী ইবনে আবি তালিব (রাঃ)'],a:1,
   explanation:'রাসূলুল্লাহ ﷺ-এর ওফাতের পর হযরত আবু বকর আস-সিদ্দিক (রাঃ) মুসলিম উম্মাহর প্রথম খলিফা নির্বাচিত হন।',
   source:'ইসলামের ইতিহাস — খিলাফতে রাশেদার সাধারণভাবে স্বীকৃত ইতিহাস',
   hint:'তিনি রাসূলুল্লাহ ﷺ-এর ঘনিষ্ঠ সাথী ও হিজরতের সঙ্গী ছিলেন।'},
  {id:'q79',category:'history',difficulty:'intermediate',
   q:'খিলাফতে রাশেদার (চার খলিফা) শাসনামলের সঠিক কালানুক্রম কোনটি?',opts:['আবু বকর → আলী → উমর → উসমান','উমর → আবু বকর → উসমান → আলী','আবু বকর → উমর → উসমান → আলী','উসমান → আবু বকর → উমর → আলী'],a:2,
   explanation:'ঐতিহাসিকভাবে খিলাফতে রাশেদার শাসনামলের ক্রম হলো — আবু বকর (রাঃ), উমর (রাঃ), উসমান (রাঃ), অতঃপর আলী (রাঃ)।',
   source:'ইসলামের ইতিহাস — খিলাফতে রাশেদার সাধারণভাবে স্বীকৃত কালানুক্রম',
   hint:'প্রথম খলিফার নাম মনে করুন, তারপর ক্রমান্বয়ে বাকিদের সাজান।'},
  {id:'q80',category:'history',difficulty:'intermediate',
   q:'মুসলিমদের প্রথম বড় সামরিক বিজয়, বদরের যুদ্ধ, কোন হিজরি সালে সংঘটিত হয়?',opts:['১ম হিজরি','২য় হিজরি','৩য় হিজরি','৫ম হিজরি'],a:1,
   explanation:'দ্বিতীয় হিজরি সনে (৬২৪ খ্রিস্টাব্দ) বদরের যুদ্ধ সংঘটিত হয়, যেখানে সংখ্যায় কম হয়েও মুসলিমরা বিজয়ী হন।',
   source:'সীরাত ও ইসলামের ইতিহাস — সাধারণভাবে স্বীকৃত তথ্য',
   hint:'হিজরতের মাত্র এক বছর পরের ঘটনা।'},
  {id:'q81',category:'history',difficulty:'intermediate',
   q:'উহুদের যুদ্ধ কোন হিজরি সালে সংঘটিত হয়?',opts:['২য় হিজরি','৩য় হিজরি','৫ম হিজরি','৮ম হিজরি'],a:1,
   explanation:'তৃতীয় হিজরি সনে (৬২৫ খ্রিস্টাব্দ) উহুদের যুদ্ধ সংঘটিত হয়, যেখানে হযরত হামযা (রাঃ) শহীদ হন।',
   source:'সীরাত ও ইসলামের ইতিহাস — সাধারণভাবে স্বীকৃত তথ্য',
   hint:'বদরের যুদ্ধের ঠিক এক বছর পরের ঘটনা।'},
  {id:'q82',category:'history',difficulty:'advanced',
   q:'মক্কার কুরাইশদের সাথে মুসলিমদের বিখ্যাত সন্ধিচুক্তি কোনটি?',opts:['সন্ধি-ই-মদীনা','হুদাইবিয়ার সন্ধি','তায়েফ চুক্তি','আকাবার শপথ'],a:1,
   explanation:'৬ষ্ঠ হিজরিতে হুদাইবিয়ার স্থানে মুসলিমদের সাথে মক্কার কুরাইশদের একটি গুরুত্বপূর্ণ শান্তিচুক্তি স্বাক্ষরিত হয়, যা পরবর্তীতে ইসলাম প্রচারের পথ প্রশস্ত করে।',
   source:'সীরাত ও ইসলামের ইতিহাস — সাধারণভাবে স্বীকৃত তথ্য',
   hint:'চুক্তিটির নামকরণ হয়েছে যে স্থানে এটি স্বাক্ষরিত হয়, তার নামে।'},
  {id:'q83',category:'history',difficulty:'intermediate',
   q:'মক্কা বিজয় (ফাতহে মক্কা) কোন হিজরি সালে সংঘটিত হয়?',opts:['৬ষ্ঠ হিজরি','৮ম হিজরি','১০ম হিজরি','১১তম হিজরি'],a:1,
   explanation:'৮ম হিজরিতে (৬৩০ খ্রিস্টাব্দ) মুসলিমরা রক্তপাতহীনভাবে মক্কা বিজয় করেন এবং কাবাকে মূর্তিমুক্ত করা হয়।',
   source:'সীরাত ও ইসলামের ইতিহাস — সাধারণভাবে স্বীকৃত তথ্য',
   hint:'হুদাইবিয়ার সন্ধির দুই বছর পরের ঘটনা।'},
  {id:'q84',category:'history',difficulty:'intermediate',
   q:'কুরআনকে প্রথমবার একত্রে একটি পূর্ণাঙ্গ মুসহাফে সংকলনের কাজ কোন খলিফার শাসনামলে সম্পন্ন হয়?',opts:['উমর ইবনুল খাত্তাব (রাঃ)','আবু বকর আস-সিদ্দিক (রাঃ)','উসমান ইবনে আফফান (রাঃ)','আলী ইবনে আবি তালিব (রাঃ)'],a:1,
   explanation:'ইয়ামামার যুদ্ধে বহু হাফেজ সাহাবী শহীদ হওয়ার পর হযরত উমর (রাঃ)-এর পরামর্শে খলিফা আবু বকর (রাঃ)-এর শাসনামলে কুরআনকে প্রথমবার একটি পূর্ণাঙ্গ মুসহাফে সংকলিত করা হয়।',
   source:'সহীহ আল-বুখারী — কুরআন সংকলন সংক্রান্ত যায়েদ ইবনে সাবিত (রাঃ)-এর বর্ণনা',
   hint:'তিনি প্রথম খলিফা ছিলেন।'},
  {id:'q85',category:'history',difficulty:'intermediate',
   q:'কুরআনের একটি মানসম্মত লিখিত রূপ (মুসহাফে উসমানী) তৈরি করে বিভিন্ন অঞ্চলে পাঠানোর কাজ কোন খলিফার শাসনামলে হয়?',opts:['আবু বকর (রাঃ)','উমর (রাঃ)','উসমান (রাঃ)','আলী (রাঃ)'],a:2,
   explanation:'বিভিন্ন অঞ্চলে কুরআন পাঠে পার্থক্য দেখা দিলে খলিফা উসমান (রাঃ) একটি মানসম্মত লিখিত মুসহাফ প্রস্তুত করে বিভিন্ন প্রধান শহরে পাঠানোর ব্যবস্থা করেন, যা "মুসহাফে উসমানী" নামে পরিচিত।',
   source:'সহীহ আল-বুখারী — কুরআনের মানসম্মত অনুলিপি প্রস্তুতকরণ সংক্রান্ত বর্ণনা',
   hint:'এই মুসহাফটি তাঁরই নামে পরিচিত।'},
  {id:'q86',category:'history',difficulty:'advanced',
   q:'উমাইয়া খিলাফতের রাজধানী কোন শহরে ছিল?',opts:['বাগদাদ','দামেস্ক','কায়রো','মদীনা'],a:1,
   explanation:'উমাইয়া খিলাফতের রাজধানী ছিল সিরিয়ার দামেস্ক শহর।',
   source:'ইসলামের ইতিহাস — খিলাফতসমূহের সাধারণভাবে স্বীকৃত ইতিহাস',
   hint:'শহরটি বর্তমান সিরিয়ায় অবস্থিত।'},
  {id:'q87',category:'history',difficulty:'advanced',
   q:'আব্বাসীয় খিলাফতের রাজধানী কোন শহরে ছিল?',opts:['দামেস্ক','বাগদাদ','ইস্তাম্বুল','কর্ডোভা'],a:1,
   explanation:'আব্বাসীয় খিলাফতের রাজধানী ছিল ইরাকের বাগদাদ শহর, যা জ্ঞান-বিজ্ঞান চর্চার একটি বড় কেন্দ্রে পরিণত হয়েছিল।',
   source:'ইসলামের ইতিহাস — খিলাফতসমূহের সাধারণভাবে স্বীকৃত ইতিহাস',
   hint:'শহরটি বর্তমান ইরাকে অবস্থিত।'},
  {id:'q88',category:'history',difficulty:'intermediate',
   q:'খন্দকের যুদ্ধে মদীনা রক্ষার জন্য কোন কৌশল ব্যবহার করা হয়েছিল?',opts:['উঁচু প্রাচীর নির্মাণ','মদীনার চারপাশে পরিখা (খন্দক) খনন','সমুদ্রপথে আক্রমণ','গোপন রাত্রিকালীন আক্রমণ'],a:1,
   explanation:'সালমান আল-ফারিসি (রাঃ)-এর পরামর্শে মদীনার অরক্ষিত দিকগুলোতে গভীর পরিখা (খন্দক) খনন করে শত্রুবাহিনীর অগ্রযাত্রা প্রতিহত করা হয়, যা এই যুদ্ধের নামকরণ করে।',
   source:'সীরাত ও ইসলামের ইতিহাস — সাধারণভাবে স্বীকৃত তথ্য',
   hint:'যুদ্ধের নামটিই কৌশলটি নির্দেশ করে।'},
  {id:'q89',category:'history',difficulty:'intermediate',
   q:'ইসলামের ইতিহাসে প্রথম মুয়াজ্জিন (আযান দাতা) কে ছিলেন?',opts:['আবু বকর (রাঃ)','বিলাল ইবনে রাবাহ (রাঃ)','আবু হুরাইরা (রাঃ)','আব্দুল্লাহ ইবনে মাসউদ (রাঃ)'],a:1,
   explanation:'হযরত বিলাল ইবনে রাবাহ (রাঃ) ছিলেন ইসলামের ইতিহাসে প্রথম মুয়াজ্জিন, যিনি রাসূলুল্লাহ ﷺ-এর নির্দেশে আযান দিতেন।',
   source:'সীরাত ও ইসলামের ইতিহাস — সাধারণভাবে স্বীকৃত তথ্য',
   hint:'তিনি ছিলেন একজন প্রাক্তন দাস, যিনি সুমধুর কণ্ঠের অধিকারী ছিলেন।'},
  {id:'q90',category:'history',difficulty:'advanced',
   q:'হিজরি বর্ষপঞ্জি আনুষ্ঠানিকভাবে কোন খলিফার শাসনামলে প্রবর্তিত হয়?',opts:['আবু বকর (রাঃ)','উমর ইবনুল খাত্তাব (রাঃ)','উসমান (রাঃ)','আলী (রাঃ)'],a:1,
   explanation:'প্রশাসনিক প্রয়োজনে খলিফা উমর ইবনুল খাত্তাব (রাঃ)-এর শাসনামলে হিজরতের ঘটনাকে ভিত্তি করে ইসলামী হিজরি বর্ষপঞ্জি আনুষ্ঠানিকভাবে প্রবর্তিত হয়।',
   source:'ইসলামের ইতিহাস — হিজরি বর্ষপঞ্জি প্রবর্তন সংক্রান্ত সাধারণভাবে স্বীকৃত তথ্য',
   hint:'তিনি ছিলেন দ্বিতীয় খলিফা এবং একজন দক্ষ প্রশাসক হিসেবে পরিচিত।'},
  {id:'q91',category:'history',difficulty:'intermediate',
   q:'ইসলামের ইতিহাসে নির্মিত প্রথম মসজিদ কোনটি?',opts:['মসজিদে নববী','মসজিদুল হারাম','মসজিদে কুবা','মসজিদে আকসা'],a:2,
   explanation:'হিজরতের পথে মদীনায় পৌঁছানোর আগে রাসূলুল্লাহ ﷺ কুবা নামক স্থানে যাত্রাবিরতি করেন এবং সেখানে ইসলামের ইতিহাসে প্রথম মসজিদ (মসজিদে কুবা) নির্মাণ করেন।',
   source:'সীরাত ও ইসলামের ইতিহাস — সাধারণভাবে স্বীকৃত তথ্য',
   hint:'এটি মদীনার উপকণ্ঠে অবস্থিত এবং হিজরতের পথে নির্মিত হয়েছিল।'},

  /* ---------------- SAHABAH (new category) ---------------- */
  {id:'q92',category:'sahabah',difficulty:'beginner',
   q:'সততা ও বিশ্বস্ততার জন্য হযরত আবু বকর (রাঃ)-কে কোন উপাধিতে ভূষিত করা হয়?',opts:['আল-ফারুক','আস-সিদ্দিক','দুন-নুরাইন','আসাদুল্লাহ'],a:1,
   explanation:'রাসূলুল্লাহ ﷺ-এর মিরাজের ঘটনায় সাথে সাথে বিশ্বাস স্থাপন করার কারণে হযরত আবু বকর (রাঃ)-কে "আস-সিদ্দিক" (সত্যপ্রত্যয়নকারী) উপাধিতে ভূষিত করা হয়।',
   source:'সীরাত ও ইতিহাস গ্রন্থসমূহে সুপ্রতিষ্ঠিত তথ্য',
   hint:'উপাধিটির অর্থ "সত্যপ্রত্যয়নকারী"।'},
  {id:'q93',category:'sahabah',difficulty:'beginner',
   q:'হযরত উমর ইবনুল খাত্তাব (রাঃ)-এর উপাধি কী ছিল?',opts:['আস-সিদ্দিক','আল-ফারুক','দুন-নুরাইন','আমীনুল উম্মাহ'],a:1,
   explanation:'ন্যায়পরায়ণতা এবং সত্য ও মিথ্যার মধ্যে স্পষ্ট পার্থক্যকারী হিসেবে হযরত উমর (রাঃ)-কে "আল-ফারুক" উপাধি দেওয়া হয়।',
   source:'সীরাত ও ইতিহাস গ্রন্থসমূহে সুপ্রতিষ্ঠিত তথ্য',
   hint:'উপাধিটির অর্থ "সত্য-মিথ্যার পার্থক্যকারী"।'},
  {id:'q94',category:'sahabah',difficulty:'intermediate',
   q:'হযরত উসমান ইবনে আফফান (রাঃ)-কে "দুন-নুরাইন" (দুই আলোর অধিকারী) বলা হয় কেন?',opts:['তিনি দুইবার হজ্জ করেছিলেন','তিনি রাসূলুল্লাহ ﷺ-এর দুই কন্যাকে ধারাবাহিকভাবে বিবাহ করেছিলেন','তিনি দুইটি যুদ্ধে বিজয়ী হয়েছিলেন','তিনি দুইটি ভাষায় কুরআন মুখস্থ করেছিলেন'],a:1,
   explanation:'হযরত উসমান (রাঃ) রাসূলুল্লাহ ﷺ-এর দুই কন্যা রুকাইয়া ও পরে উম্মে কুলসুমকে ধারাবাহিকভাবে বিবাহ করার কারণে তাঁকে "দুন-নুরাইন" (দুই আলোর অধিকারী) বলা হয়।',
   source:'সীরাত ও ইতিহাস গ্রন্থসমূহে সুপ্রতিষ্ঠিত তথ্য',
   hint:'উপাধিটি তাঁর বৈবাহিক সম্পর্কের সাথে জড়িত।'},
  {id:'q95',category:'sahabah',difficulty:'beginner',
   q:'হযরত আলী ইবনে আবি তালিব (রাঃ) রাসূলুল্লাহ ﷺ-এর কী ছিলেন?',opts:['শুধু চাচাতো ভাই','চাচাতো ভাই ও জামাতা উভয়ই','শুধু জামাতা','দুধ ভাই'],a:1,
   explanation:'হযরত আলী (রাঃ) ছিলেন রাসূলুল্লাহ ﷺ-এর চাচাতো ভাই এবং কন্যা ফাতিমা (রাঃ)-কে বিবাহ করার মাধ্যমে জামাতাও হন।',
   source:'সীরাত ও ইতিহাস গ্রন্থসমূহে সুপ্রতিষ্ঠিত তথ্য',
   hint:'তিনি চাচা আবু তালিবের পুত্র এবং ফাতিমা (রাঃ)-এর স্বামী।'},
  {id:'q96',category:'sahabah',difficulty:'beginner',
   q:'হিজরতের সময় গুহায় রাসূলুল্লাহ ﷺ-এর সঙ্গী কে ছিলেন?',opts:['উমর ইবনুল খাত্তাব (রাঃ)','আবু বকর (রাঃ)','আলী (রাঃ)','যায়েদ ইবনে হারিসা (রাঃ)'],a:1,
   explanation:'হিজরতের সময় হযরত আবু বকর (রাঃ) রাসূলুল্লাহ ﷺ-এর সাথে সাওর গুহায় আশ্রয় নেন এবং পুরো যাত্রায় তাঁর সঙ্গী ছিলেন।',
   source:'কুরআন, সূরা আত-তওবা ৯:৪০ ও সীরাত গ্রন্থসমূহ',
   hint:'তিনি পরবর্তীতে প্রথম খলিফা হন।'},
  {id:'q97',category:'sahabah',difficulty:'intermediate',
   q:'কোন সাহাবীকে রাসূলুল্লাহ ﷺ "সাইফুল্লাহ" (আল্লাহর তরবারি) উপাধি দিয়েছিলেন?',opts:['খালিদ ইবনুল ওয়ালিদ (রাঃ)','সা\'দ ইবনে আবি ওয়াক্কাস (রাঃ)','যুবাইর ইবনুল আওয়াম (রাঃ)','আবু উবাইদা (রাঃ)'],a:0,
   explanation:'সামরিক প্রতিভার জন্য বিখ্যাত সাহাবী খালিদ ইবনুল ওয়ালিদ (রাঃ)-কে রাসূলুল্লাহ ﷺ "সাইফুল্লাহ" (আল্লাহর তরবারি) উপাধি দিয়েছিলেন।',
   source:'সীরাত ও ইতিহাস গ্রন্থসমূহে সুপ্রতিষ্ঠিত তথ্য',
   hint:'তিনি ইসলাম গ্রহণের আগে মুতার যুদ্ধে মুসলিমদের বিরুদ্ধে লড়েছিলেন, পরে অন্যতম সেরা মুসলিম সেনাপতি হন।'},
  {id:'q98',category:'sahabah',difficulty:'advanced',
   q:'ইসলামের ইতিহাসে সর্বপ্রথম শহীদ (আল্লাহর পথে জীবনদানকারী) হিসেবে কাকে গণ্য করা হয়?',opts:['হামযা ইবনে আব্দুল মুত্তালিব (রাঃ)','সুমাইয়া বিনতে খাব্বাত (রাঃ)','মুসআব ইবনে উমাইর (রাঃ)','সা\'দ ইবনে মুয়াজ (রাঃ)'],a:1,
   explanation:'মক্কার নির্যাতনের সময় সুমাইয়া বিনতে খাব্বাত (রাঃ) ইসলামের ইতিহাসে সর্বপ্রথম শহীদ হিসেবে গণ্য, যিনি নিজ বিশ্বাসের জন্য অটল থেকে জীবন উৎসর্গ করেন।',
   source:'সীরাত ও ইতিহাস গ্রন্থসমূহে সুপ্রতিষ্ঠিত তথ্য',
   hint:'তিনি ছিলেন আম্মার ইবনে ইয়াসির (রাঃ)-এর মা।'},
  {id:'q99',category:'sahabah',difficulty:'intermediate',
   q:'খলিফা আবু বকর (রাঃ) ও উসমান (রাঃ)-এর শাসনামলে কুরআন সংকলনের প্রধান দায়িত্ব কোন সাহাবীর উপর ন্যস্ত হয়েছিল?',opts:['যায়েদ ইবনে সাবিত (রাঃ)','আবু হুরাইরা (রাঃ)','ইবনে মাসউদ (রাঃ)','মুয়াজ ইবনে জাবাল (রাঃ)'],a:0,
   explanation:'রাসূলুল্লাহ ﷺ-এর অন্যতম প্রধান ওহী-লেখক যায়েদ ইবনে সাবিত (রাঃ)-কে খলিফা আবু বকর (রাঃ) ও পরে উসমান (রাঃ) কুরআন সংকলন ও মানসম্মত অনুলিপি প্রস্তুতের দায়িত্ব দেন।',
   source:'সহীহ আল-বুখারী — কুরআন সংকলন সংক্রান্ত বর্ণনা',
   hint:'তিনি রাসূলুল্লাহ ﷺ-এর জীবদ্দশায় অন্যতম প্রধান ওহী-লেখক ছিলেন।'},
  {id:'q100',category:'sahabah',difficulty:'advanced',
   q:'তাফসীরের বর্ণনা অনুযায়ী সূরা আবাসা কোন দৃষ্টিহীন সাহাবীকে কেন্দ্র করে অবতীর্ণ হয়?',opts:['আব্দুল্লাহ ইবনে উম্মে মাকতুম (রাঃ)','আবু হুরাইরা (রাঃ)','সালমান আল-ফারিসি (রাঃ)','বিলাল (রাঃ)'],a:0,
   explanation:'তাফসীর গ্রন্থসমূহে বর্ণিত আছে যে, দৃষ্টিহীন সাহাবী আব্দুল্লাহ ইবনে উম্মে মাকতুম (রাঃ)-এর সাথে সম্পর্কিত একটি ঘটনার প্রেক্ষাপটে সূরা আবাসা অবতীর্ণ হয়।',
   source:'তাফসীর গ্রন্থসমূহে (যেমন তাফসীরে ইবনে কাসীর) বর্ণিত শানে নুযূল',
   hint:'তিনি দৃষ্টিহীন ছিলেন এবং পরবর্তীতে মদীনায় ইমামতির দায়িত্বও পালন করেন।'},
  {id:'q101',category:'sahabah',difficulty:'intermediate',
   q:'উহুদের যুদ্ধে শহীদ হওয়া রাসূলুল্লাহ ﷺ-এর প্রিয় চাচা, যাকে "আসাদুল্লাহ" (আল্লাহর সিংহ) বলা হতো, তাঁর নাম কী?',opts:['আব্বাস ইবনে আব্দুল মুত্তালিব (রাঃ)','হামযা ইবনে আব্দুল মুত্তালিব (রাঃ)','আবু তালিব','আবু লাহাব'],a:1,
   explanation:'হযরত হামযা ইবনে আব্দুল মুত্তালিব (রাঃ) তাঁর বীরত্বের জন্য "আসাদুল্লাহ" (আল্লাহর সিংহ) উপাধিতে ভূষিত হন এবং উহুদের যুদ্ধে শহীদ হন।',
   source:'সীরাত ও ইতিহাস গ্রন্থসমূহে সুপ্রতিষ্ঠিত তথ্য',
   hint:'তিনি রাসূলুল্লাহ ﷺ-এর আপন চাচা এবং একজন সাহসী যোদ্ধা ছিলেন।'},
  {id:'q102',category:'sahabah',difficulty:'beginner',
   q:'হযরত আয়েশা (রাঃ) কার কন্যা ছিলেন?',opts:['উমর (রাঃ)','আবু বকর (রাঃ)','উসমান (রাঃ)','আবু তালিব'],a:1,
   explanation:'হযরত আয়েশা (রাঃ) ছিলেন প্রথম খলিফা আবু বকর আস-সিদ্দিক (রাঃ)-এর কন্যা এবং রাসূলুল্লাহ ﷺ-এর স্ত্রী।',
   source:'সীরাত ও ইতিহাস গ্রন্থসমূহে সুপ্রতিষ্ঠিত তথ্য',
   hint:'তাঁর পিতা ছিলেন প্রথম খলিফা।'},
  {id:'q103',category:'sahabah',difficulty:'intermediate',
   q:'বিবাহের আগে হযরত খাদিজা (রাঃ) মক্কায় কোন পেশায় সুপরিচিত ছিলেন?',opts:['চিকিৎসক','সফল ব্যবসায়ী','কবি','শিক্ষিকা'],a:1,
   explanation:'হযরত খাদিজা (রাঃ) বিবাহের আগে মক্কার একজন সফল ও সম্মানিত ব্যবসায়ী নারী হিসেবে সুপরিচিত ছিলেন, এবং রাসূলুল্লাহ ﷺ প্রথমে তাঁর ব্যবসায়িক প্রতিনিধি হিসেবে কাজ করতেন।',
   source:'সীরাত গ্রন্থসমূহে সুপ্রতিষ্ঠিত তথ্য',
   hint:'তাঁর সাথে রাসূলুল্লাহ ﷺ-এর প্রথম পরিচয় ব্যবসায়িক কাজের মাধ্যমে হয়েছিল।'},
  {id:'q104',category:'sahabah',difficulty:'intermediate',
   q:'মক্কায় নির্যাতনের কারণে মুসলিমদের একটি দল সর্বপ্রথম কোন দেশে হিজরত করেন?',opts:['ইয়েমেন','আবিসিনিয়া (হাবশা/ইথিওপিয়া)','সিরিয়া','মিশর'],a:1,
   explanation:'মক্কার কুরাইশদের নির্যাতনের মুখে রাসূলুল্লাহ ﷺ-এর নির্দেশে মুসলিমদের একটি দল ন্যায়পরায়ণ বাদশাহ নাজাশীর রাজ্য আবিসিনিয়ায় (বর্তমান ইথিওপিয়া) হিজরত করেন।',
   source:'সীরাত ও ইতিহাস গ্রন্থসমূহে সুপ্রতিষ্ঠিত তথ্য',
   hint:'এই হিজরত মদীনায় হিজরতের বহু আগে সংঘটিত হয়েছিল, আফ্রিকার একটি দেশে।'},
  {id:'q105',category:'sahabah',difficulty:'intermediate',
   q:'খন্দকের যুদ্ধে মদীনার চারপাশে পরিখা খননের পরামর্শ কোন সাহাবী দিয়েছিলেন?',opts:['সালমান আল-ফারিসি (রাঃ)','বিলাল (রাঃ)','আম্মার ইবনে ইয়াসির (রাঃ)','মুয়াজ ইবনে জাবাল (রাঃ)'],a:0,
   explanation:'পারস্যদেশীয় সাহাবী সালমান আল-ফারিসি (রাঃ) তাঁর নিজ দেশে প্রচলিত যুদ্ধকৌশল অনুসরণ করে মদীনার চারপাশে পরিখা খননের পরামর্শ দেন, যা পরবর্তীতে মুসলিমদের বিজয়ে গুরুত্বপূর্ণ ভূমিকা রাখে।',
   source:'সীরাত ও ইতিহাস গ্রন্থসমূহে সুপ্রতিষ্ঠিত তথ্য',
   hint:'তিনি পারস্য থেকে আগত একজন সাহাবী ছিলেন।'},
  {id:'q106',category:'sahabah',difficulty:'advanced',
   q:'রাসূলুল্লাহ ﷺ কোন সাহাবীকে ইয়েমেনে শিক্ষক ও বিচারক হিসেবে প্রেরণ করেছিলেন?',opts:['মুয়াজ ইবনে জাবাল (রাঃ)','আবু উবাইদা (রাঃ)','খালিদ ইবনে সাঈদ (রাঃ)','আম্মার ইবনে ইয়াসির (রাঃ)'],a:0,
   explanation:'রাসূলুল্লাহ ﷺ মুয়াজ ইবনে জাবাল (রাঃ)-কে ইসলামী শিক্ষা প্রদান ও বিচারকার্য পরিচালনার জন্য ইয়েমেনে প্রেরণ করেছিলেন।',
   source:'সীরাত ও ইতিহাস গ্রন্থসমূহে সুপ্রতিষ্ঠিত তথ্য',
   hint:'দেশটি আরব উপদ্বীপের দক্ষিণে অবস্থিত।'},

  /* ---------------- DUA & SUNNAH (new category) ---------------- */
  {id:'q107',category:'dua',difficulty:'beginner',
   q:'আল্লাহকে স্মরণ করার আমলকে কী বলা হয়?',opts:['যিকির','ইতিকাফ','তাওয়াফ','কুরবানি'],a:0,
   explanation:'যিকির অর্থ আল্লাহকে স্মরণ করা — তাসবীহ, তাহলীল, তাকবীর ও দোয়ার মাধ্যমে অন্তর ও জবানকে আল্লাহমুখী রাখা।',
   source:'কুরআন ও সুন্নাহয় বহুল বর্ণিত যিকিরের ফযীলত',
   hint:'তাসবীহ পাঠ করাও এর একটি রূপ।'},
  {id:'q108',category:'dua',difficulty:'beginner',
   q:'হাদীস অনুযায়ী খাবার শুরু করার আগে কী বলা সুন্নাত?',opts:['আলহামদুলিল্লাহ','বিসমিল্লাহ','সুবহানাল্লাহ','আল্লাহু আকবার'],a:1,
   explanation:'খাবার শুরু করার আগে "বিসমিল্লাহ" বলা সুন্নাত, যা হাদীসে সুস্পষ্টভাবে নির্দেশিত হয়েছে।',
   source:'সুনানে আবু দাউদ ও জামে তিরমিযি — খাবারের দোয়া সংক্রান্ত হাদীস',
   hint:'এটি প্রতিটি ভালো কাজ শুরু করার আগে বলা প্রচলিত বাক্য।'},
  {id:'q109',category:'dua',difficulty:'beginner',
   q:'খাবার শেষ করার পর কী বলা সুন্নাত?',opts:['আলহামদুলিল্লাহ','আসতাগফিরুল্লাহ','লা ইলাহা ইল্লাল্লাহ','আল্লাহু আকবার'],a:0,
   explanation:'খাবার শেষে আল্লাহর অনুগ্রহের জন্য কৃতজ্ঞতা প্রকাশ করে "আলহামদুলিল্লাহ" বলা সুন্নাত।',
   source:'সহীহ বুখারী ও সহীহ মুসলিম — খাবার-পরবর্তী দোয়া সংক্রান্ত হাদীস',
   hint:'এই বাক্যাংশের অর্থ "সকল প্রশংসা আল্লাহর জন্য"।'},
  {id:'q110',category:'dua',difficulty:'beginner',
   q:'হাঁচি দেওয়ার পর একজন মুসলিমের কী বলা সুন্নাত?',opts:['সুবহানাল্লাহ','আলহামদুলিল্লাহ','ইয়ারহামুকাল্লাহ','আল্লাহু আকবার'],a:1,
   explanation:'হাঁচি দেওয়ার পর "আলহামদুলিল্লাহ" বলা সুন্নাত, যার প্রতিউত্তরে পাশের ব্যক্তি "ইয়ারহামুকাল্লাহ" বলেন।',
   source:'সহীহ আল-বুখারী — হাঁচির শিষ্টাচার সংক্রান্ত হাদীস',
   hint:'বাক্যটি আল্লাহর প্রশংসা প্রকাশ করে।'},
  {id:'q111',category:'dua',difficulty:'intermediate',
   q:'হাঁচিদাতা "আলহামদুলিল্লাহ" বললে শ্রোতার জবাবে কী বলা সুন্নাত?',opts:['ইয়ারহামুকাল্লাহ','বারাকাল্লাহু ফীক','জাযাকাল্লাহু খাইরান','সুবহানাল্লাহ'],a:0,
   explanation:'হাঁচিদাতা "আলহামদুলিল্লাহ" বললে শ্রোতা "ইয়ারহামুকাল্লাহ" (আল্লাহ তোমার প্রতি রহম করুন) বলবেন — এটি একটি হাদীসে নির্দেশিত সামাজিক শিষ্টাচার।',
   source:'সহীহ আল-বুখারী — হাঁচির শিষ্টাচার সংক্রান্ত হাদীস',
   hint:'বাক্যাংশের অর্থ "আল্লাহ তোমার প্রতি রহম করুন"।'},
  {id:'q112',category:'dua',difficulty:'beginner',
   q:'"ইস্তিগফার" শব্দের অর্থ কী?',opts:['আল্লাহর কাছে ক্ষমা প্রার্থনা করা','আল্লাহর প্রশংসা করা','আল্লাহর বড়ত্ব ঘোষণা করা','আল্লাহর একত্ব ঘোষণা করা'],a:0,
   explanation:'ইস্তিগফার অর্থ "আসতাগফিরুল্লাহ" বলে আল্লাহর নিকট নিজের গুনাহের জন্য ক্ষমা প্রার্থনা করা।',
   source:'কুরআন ও সুন্নাহয় বহুল বর্ণিত ইস্তিগফারের ফযীলত',
   hint:'শব্দমূল "গাফারা" অর্থ ক্ষমা করা।'},
  {id:'q113',category:'dua',difficulty:'beginner',
   q:'"সুবহানাল্লাহ" বাক্যাংশের অর্থ কী?',opts:['আল্লাহ সবচেয়ে বড়','আল্লাহ পবিত্র/মহিমান্বিত','সকল প্রশংসা আল্লাহর','আল্লাহ ব্যতীত কোনো ইলাহ নেই'],a:1,
   explanation:'"সুবহানাল্লাহ" অর্থ আল্লাহ সকল ত্রুটি ও দুর্বলতা থেকে পবিত্র ও মহিমান্বিত — এটি তাসবীহর একটি সাধারণ বাক্যাংশ।',
   source:'ইসলামী শিক্ষা — তাসবীহ ও যিকিরের অর্থ সংক্রান্ত সাধারণ জ্ঞান',
   hint:'এই বাক্যাংশ তাসবীহ পাঠের সময় সবচেয়ে বেশি ব্যবহৃত হয়।'},
  {id:'q114',category:'dua',difficulty:'beginner',
   q:'"আল্লাহু আকবার" বলাকে কী বলা হয়?',opts:['তাহলীল','তাকবীর','তাহমীদ','তাসবীহ'],a:1,
   explanation:'"আল্লাহু আকবার" (আল্লাহ সর্বশ্রেষ্ঠ) বলাকে তাকবীর বলা হয়, যা আযান, সালাত ও ঈদের তাকবীরে ব্যবহৃত হয়।',
   source:'ইসলামী শিক্ষা — যিকিরের পরিভাষা সংক্রান্ত সাধারণ জ্ঞান',
   hint:'ঈদের নামাজের আগে এই বাক্যাংশ বারবার উচ্চারণ করা হয়।'},
  {id:'q115',category:'dua',difficulty:'intermediate',
   q:'"লা ইলাহা ইল্লাল্লাহ" পাঠ করাকে কী বলা হয়?',opts:['তাকবীর','তাহলীল','তাহমীদ','তাসবীহ'],a:1,
   explanation:'"লা ইলাহা ইল্লাল্লাহ" (আল্লাহ ব্যতীত কোনো সত্য ইলাহ নেই) পাঠ করাকে তাহলীল বলা হয়, যা তাওহীদের ঘোষণা।',
   source:'ইসলামী শিক্ষা — যিকিরের পরিভাষা সংক্রান্ত সাধারণ জ্ঞান',
   hint:'এই বাক্যাংশ শাহাদাহর প্রথমাংশও বটে।'},
  {id:'q116',category:'dua',difficulty:'intermediate',
   q:'"আলহামদুলিল্লাহ" পাঠ করাকে কী বলা হয়?',opts:['তাহমীদ','তাকবীর','তাহলীল','ইস্তিগফার'],a:0,
   explanation:'"আলহামদুলিল্লাহ" (সকল প্রশংসা আল্লাহর) পাঠ করাকে তাহমীদ বলা হয় — কৃতজ্ঞতা ও প্রশংসার প্রকাশ।',
   source:'ইসলামী শিক্ষা — যিকিরের পরিভাষা সংক্রান্ত সাধারণ জ্ঞান',
   hint:'শব্দমূল "হামদ" অর্থ প্রশংসা।'},
  {id:'q117',category:'dua',difficulty:'intermediate',
   q:'সফরে বের হওয়ার সময় পঠিত নির্দিষ্ট দোয়াকে কী বলা হয়?',opts:['দোয়ায়ে কুনূত','দোয়ায়ে সফর','দোয়ায়ে ইস্তিখারা','দোয়ায়ে মাসূরা'],a:1,
   explanation:'সফরে বের হওয়ার সময় রাসূলুল্লাহ ﷺ থেকে বর্ণিত একটি নির্দিষ্ট দোয়া পাঠ করা সুন্নাত, যাকে "দোয়ায়ে সফর" বলা হয়।',
   source:'সহীহ মুসলিম — সফরের দোয়া সংক্রান্ত হাদীস',
   hint:'নামের মধ্যেই "ভ্রমণ" শব্দটি রয়েছে।'},
  {id:'q118',category:'dua',difficulty:'beginner',
   q:'হাদীস অনুযায়ী কোন হাত দিয়ে খাবার খাওয়া সুন্নাত?',opts:['বাম হাত','ডান হাত','উভয় হাত একসাথে','যেকোনো হাত'],a:1,
   explanation:'হাদীসে ডান হাত দিয়ে খাওয়া ও পান করার নির্দেশ দেওয়া হয়েছে, যা একটি গুরুত্বপূর্ণ সুন্নাত শিষ্টাচার।',
   source:'সহীহ মুসলিম — খাবারের শিষ্টাচার সংক্রান্ত হাদীস',
   hint:'এটি বাম হাতের বিপরীত হাত।'},
  {id:'q119',category:'dua',difficulty:'intermediate',
   q:'মসজিদে প্রবেশের সময় কোন পা আগে দেওয়া সুন্নাত?',opts:['বাম পা','ডান পা','যেকোনো পা','দুই পা একসাথে'],a:1,
   explanation:'মসজিদে প্রবেশের সময় ডান পা আগে দেওয়া এবং নির্দিষ্ট দোয়া পাঠ করা সুন্নাত হিসেবে হাদীসে বর্ণিত হয়েছে।',
   source:'ইসলামী শিষ্টাচার সংক্রান্ত সুন্নাহভিত্তিক সাধারণ জ্ঞান',
   hint:'সাধারণত ভালো/পবিত্র স্থানে প্রবেশের সময় এই পা অগ্রাধিকার পায়।'},
  {id:'q120',category:'dua',difficulty:'intermediate',
   q:'কোনো বিপদ বা মুসিবতে পতিত হলে একজন মুসলিমের কী বলা সুন্নাত?',opts:['সুবহানাল্লাহ','ইন্না লিল্লাহি ওয়া ইন্না ইলাইহি রাজিউন','আলহামদুলিল্লাহ','লা হাওলা ওয়ালা কুওয়াতা ইল্লা বিল্লাহ'],a:1,
   explanation:'কুরআনের নির্দেশ অনুযায়ী কোনো বিপদ বা মুসিবতে "ইন্না লিল্লাহি ওয়া ইন্না ইলাইহি রাজিউন" (আমরা আল্লাহরই এবং তাঁরই কাছে প্রত্যাবর্তনকারী) বলা সুন্নাত।',
   source:'কুরআন, সূরা আল-বাকারা ২:১৫৬',
   hint:'বাক্যাংশটি আল্লাহর দিকে প্রত্যাবর্তনের কথা স্মরণ করিয়ে দেয়।'},
  {id:'q121',category:'dua',difficulty:'beginner',
   q:'হাদীস অনুযায়ী ঘরে প্রবেশের সময় কী বলা সুন্নাত?',opts:['শুধু নীরব থাকা','বিসমিল্লাহ বলা ও পরিবারকে সালাম দেওয়া','শুধু হাত ধোয়া','তাসবীহ গণনা করা'],a:1,
   explanation:'হাদীসে ঘরে প্রবেশের সময় আল্লাহর নাম স্মরণ করা (বিসমিল্লাহ বলা) এবং ঘরের সদস্যদের সালাম দেওয়ার প্রতি উৎসাহ দেওয়া হয়েছে।',
   source:'সহীহ মুসলিম — গৃহে প্রবেশের শিষ্টাচার সংক্রান্ত হাদীস',
   hint:'উভয়টিই সামাজিক ও ধর্মীয় শিষ্টাচারের অংশ — একটি আল্লাহর স্মরণ, অন্যটি পরিবারের প্রতি সৌজন্য।'}
];

/* icon path library for the Quiz Arena (unified line-art system) */
const QA_ICONS={
  book:'<path d="M4 5.5h11a2 2 0 0 1 2 2V19H6a2 2 0 0 1-2-2Z"/><path d="M10 9.8c0-1.1.9-2 2-2s2 .7 2 1.7c0 1.3-2 1.3-2 3M12 15v.1"/>',
  book2:'<path d="M4 5.5c2-1 5-1.4 8 0v13c-3-1.4-6-1-8 0Z"/><path d="M20 5.5c-2-1-5-1.4-8 0v13c3-1.4 6-1 8 0Z"/>',
  scroll:'<path d="M6 4h9a2 2 0 0 1 2 2v13.5a1.5 1.5 0 0 1-2.6 1L13 19"/><path d="M6 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h7"/><path d="M9 9h5M9 13h5"/>',
  mosque:'<path d="M4 20h16M5 20v-6a7 7 0 0 1 14 0v6"/><path d="M12 4v3M12 7a2 2 0 0 1 2 2v2h-4V9a2 2 0 0 1 2-2Z"/><path d="M9 20v-4a3 3 0 0 1 6 0v4"/>',
  person:'<circle cx="12" cy="8" r="3.2"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/>',
  users:'<circle cx="9" cy="8" r="3"/><path d="M3 20c.8-3.4 3-5 6-5s5.2 1.6 6 5"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 12.2c2 .2 3.6 1.6 4.5 4.8"/>',
  tasbih:'<circle cx="12" cy="5" r="1.6"/><circle cx="18" cy="9" r="1.6"/><circle cx="18" cy="16" r="1.6"/><circle cx="12" cy="20" r="1.6"/><circle cx="6" cy="16" r="1.6"/><circle cx="6" cy="9" r="1.6"/><path d="M12 5v0"/>',
  hands:'<path d="M6 13V7a1.6 1.6 0 0 1 3.2 0v5M9.2 12V5.5a1.6 1.6 0 0 1 3.2 0V12M12.4 12.3V6.8a1.6 1.6 0 0 1 3.2 0v7.7"/><path d="M15.6 13V9.2a1.5 1.5 0 0 1 3 0V15c0 3.3-2.2 6-6 6H9c-2 0-3-1-4-2.4L3 15.5c-.6-.9-.3-1.9.6-2.3.8-.4 1.6 0 2.1.7L6 15"/>',
  brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-1.5 5.6A3 3 0 0 0 7 17.9 3 3 0 0 0 12 20V4Z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 1.5 5.6A3 3 0 0 1 17 17.9 3 3 0 0 1 12 20"/>',
  moon:'<path d="M20 14.2A8.5 8.5 0 1 1 9.8 4 6.8 6.8 0 0 0 20 14.2Z"/>',
  clock:'<circle cx="12" cy="12" r="8.4"/><path d="M12 7.5V12l3 2"/>',
  bolt:'<path d="M12.5 3 5 13.5h5.5L11 21l7.5-10.5H13Z"/>',
  heart:'<path d="M12 20.2c-4.6-3-8.5-6.2-8.5-10.4A4.6 4.6 0 0 1 12 6.5a4.6 4.6 0 0 1 8.5 3.3c0 4.2-3.9 7.4-8.5 10.4Z"/>',
  star:'<path d="M12 3 14.6 9.6 22 12 14.6 14.4 12 22 9.4 14.4 2 12 9.4 9.6Z"/>',
  flame:'<path d="M12 3c1 3-3 4-3 8a3.5 3.5 0 0 0 7 0c1 .5 2 2 2 4a6 6 0 0 1-12 0c0-4 2-6 3-9 .8 1 1.5 1.7 3 3Z"/>',
  trophy:'<path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3"/><path d="M12 14v3M9 21h6M9.5 17h5l.5 4h-6Z"/>',
  target:'<circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="4.4"/><circle cx="12" cy="12" r=".6" fill="currentColor" stroke="none"/>',
  check:'<path d="M5 13 10 18 19 7"/>',
  x:'<path d="M6 6 18 18M18 6 6 18"/>',
  bookmark:'<path d="M6 4h12v16l-6-4-6 4Z"/>',
  flag:'<path d="M6 3v18M6 4h11l-2.5 3.5L17 11H6"/>',
  share:'<path d="M9 15 15 9"/><path d="M10 6l1.5-1.5a4 4 0 0 1 5.7 5.7L15.5 12"/><path d="M14 18l-1.5 1.5a4 4 0 0 1-5.7-5.7L8.5 12"/>',
  arrowleft:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
  history:'<path d="M3 12a9 9 0 1 0 2.6-6.4M3 4v5h5"/><path d="M12 7v5l3.5 2"/>',
  chart:'<path d="M4 20V10M12 20V4M20 20v-7"/>'
};
function qaIcon(id,cls){return `<svg class="li-ic${cls?' '+cls:''}" viewBox="0 0 24 24" aria-hidden="true">${QA_ICONS[id]||QA_ICONS.star}</svg>`;}

/* ============================================================
   RENDERERS
=============================================================== */

// Surah list + reader
let currentSurah=SURAHS[0];
function surahDisplayName(s){ return LANG==='bn' ? s.bn : (s[LANG]||s.en); }
function surahSecondaryName(s){ return LANG==='ar' ? s.en : (LANG==='bn' ? s.en : s.bn); }
function renderSurahList(filter=""){
  const list=document.getElementById('surahList');
  const items=SURAHS.filter(s=> (s.bn+s.en+s.ar).toLowerCase().includes(filter.toLowerCase()));
  list.innerHTML=items.map(s=>`
    <div class="surah-item ${s.n===currentSurah.n?'active':''}" data-n="${s.n}">
      <div class="surah-num"><span>${window.LOI?LOI.digits(s.n):s.n}</span></div>
      <div class="surah-meta">
        <div class="name-ar" style="font-size:1rem;">${s.ar}</div>
        <div class="name-en">${surahDisplayName(s)} • ${surahSecondaryName(s)}</div>
      </div>
      <div class="surah-tag">${window.LOI?LOI.digits(s.ayahs):s.ayahs} ${t('ayah_suffix')}<br>${LMap(I18N_SURAH_TAG,s.tag)}</div>
    </div>`).join('') || `<div class="search-empty">${t('no_surah_found')}</div>`;
  list.querySelectorAll('.surah-item').forEach(el=>{
    el.addEventListener('click',()=>{
      currentSurah=SURAHS.find(s=>s.n==el.dataset.n);
      renderSurahList(document.getElementById('surahSearch').value);
      renderReader();
      showToast(t('type_quran')+' '+surahDisplayName(currentSurah)+' '+(LANG==='ar'?'تم التحميل':LANG==='en'?'loaded':'লোড হয়েছে'));
    });
  });
}
let bookmarks=[];
try{bookmarks=JSON.parse(localStorage.getItem('loi_bookmarks')||'[]');}catch(e){bookmarks=[];}
document.addEventListener('loi:data',()=>{ // sync.js or another tab changed the saved data
  try{bookmarks=JSON.parse(localStorage.getItem('loi_bookmarks')||'[]');}catch(e){}
  document.querySelectorAll('[onclick*="toggleBookmark"]').forEach(b=>{ const m=b.getAttribute('onclick').match(/toggleBookmark\('([^']+)'\)/); if(m) b.classList.toggle('saved',isBookmarked(m[1])); });
});
function saveBookmarks(){ try{localStorage.setItem('loi_bookmarks',JSON.stringify(bookmarks));}catch(e){} }
function isBookmarked(id){ return bookmarks.includes(id); }
function toggleBookmark(id){
  if(isBookmarked(id)) bookmarks=bookmarks.filter(b=>b!==id);
  else bookmarks.push(id);
  saveBookmarks();
}

function ayahAudioUrl(globalNum){ return 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/'+globalNum+'.mp3'; }
let readerToken=0;
// Nothing is fetched or drawn for a page that is not open; it is done the first time the visitor opens it.
const waitingDraws={};
function pageOpen(page,draw){
  const now=document.body.getAttribute('data-page');
  if(!now||now===page) return true;
  waitingDraws[page]=draw;
  return false;
}
document.addEventListener('loi:page',e=>{ const draw=waitingDraws[e.detail]; if(draw){ delete waitingDraws[e.detail]; draw(); } });
/* The opening of a surah: its name, number, ayah count and place of revelation, then the Bismillah. */
const SURAH_STAR='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 3 40.5 11.5H52.5V23.5L61 32 52.5 40.5V52.5H40.5L32 61 23.5 52.5H11.5V40.5L3 32 11.5 23.5V11.5H23.5Z"/><circle cx="32" cy="32" r="19.5"/></svg>';
const SURAH_PLACE={
  makkah:'<svg class="so-place" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 4h15v16h-15ZM2.5 20h19M4.5 8h15M4.5 10.5h15M13 20v-6h3.5v6"/></svg>',
  madinah:'<svg class="so-place" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5v3M5.5 15c-1-5 3-7 6.5-9.5 3.5 2.5 7.5 4.5 6.5 9.5ZM5.5 15v5.5h13V15M9.5 20.5v-2a2.5 2.5 0 0 1 5 0v2"/></svg>'
};
function surahOpening(s){
  const L=(bn,en,ar)=>LANG==='en'?en:LANG==='ar'?ar:bn;
  const num=n=>LANG==='en'?String(n):String(n).replace(/\d/g,d=>(LANG==='ar'?'٠١٢٣٤٥٦٧٨٩':'০১২৩৪৫৬৭৮৯')[d]);
  const makki=s.tag==='মক্কী', art=document.querySelector('.sky-bismillah svg');
  const fact=(mark,label)=>`<li><span class="so-star">${SURAH_STAR}${mark}</span><span>${label}</span></li>`;
  let basmala='';
  if(s.n===9) basmala=`<p class="so-none">${L('এই সূরার শুরুতে বিসমিল্লাহ নেই','This surah does not open with the Bismillah','لا تُفتتح هذه السورة بالبسملة')}</p>`;
  else if(s.n!==1) basmala=`<div class="so-basmala">${art?art.outerHTML:'<p class="arabic" lang="ar" dir="rtl">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>'}${LANG==='ar'?'':`<p>${L('শুরু করছি আল্লাহর নামে যিনি পরম করুণাময়, অতি দয়ালু।','In the name of Allah, the Entirely Merciful, the Especially Merciful.','')}</p>`}</div>`;
  return `
    <div class="surah-open">
      <div class="so-plate"><div class="so-in">
        <div class="so-name" lang="ar" dir="rtl">${s.ar}</div>
        ${LANG==='ar'?`<h3 class="so-sr">${s.ar}</h3>`:`<h3>${surahDisplayName(s)} <span>(${surahSecondaryName(s)})</span></h3>`}
        <ul class="so-facts">
          ${fact(`<b>${num(s.n)}</b>`,L('সূরা নম্বর','Surah number','رقم السورة'))}
          ${fact(`<b${s.ayahs>99?' class="so-3"':''}>${num(s.ayahs)}</b>`,L('আয়াত সংখ্যা','Ayahs','عدد الآيات'))}
          ${fact(makki?SURAH_PLACE.makkah:SURAH_PLACE.madinah,makki?L('মক্কী সূরা','Meccan','مكية'):L('মাদানী সূরা','Medinan','مدنية'))}
        </ul>
      </div></div>
      ${basmala}
    </div>`;
}
async function renderReader(){
  if(!pageOpen('quran',()=>window.renderReader())) return;
  const pane=document.getElementById('readerPane');
  const myToken=++readerToken;
  const surah=currentSurah;
  pane.innerHTML=`
    ${surahOpening(surah)}
    <div class="reader-loading" style="padding:40px 0;text-align:center;color:var(--text-faint);">
      ${t('quran_text_loading')}
    </div>`;
  let ayahs;
  try{
    ayahs=await fetchSurahAyahs(surah.n);
  }catch(e){
    if(myToken!==readerToken) return;
    pane.querySelector('.reader-loading').innerHTML='<svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 21 19H3Z"/><path d="M12 10v4M12 16.5v.1"/></svg> '+t('quran_text_fail')+'<br><button class="btn btn-outline" style="margin-top:14px;" onclick="renderReader()">'+t('retry')+'</button>';
    return;
  }
  if(myToken!==readerToken) return; // a newer surah was opened while this was loading
  pane.innerHTML=`
    ${surahOpening(surah)}
    ${ayahs.map(a=>{
      const id='q-'+surah.n+'-'+a.num;
      return `<div class="ayah-block" data-n="${a.num}">
        <span class="ayah-num-badge">${a.num}</span>
        <div class="ayah-ar arabic">${a.ar}</div>
        <div class="ayah-bn">${a.bn}</div>
        <div class="ayah-en">${a.en}</div>
        <div class="ayah-actions">
          <button class="${isBookmarked(id)?'saved':''}" aria-label="Bookmark" onclick="toggleBookmark('${id}');this.classList.toggle('saved');showToast(isBookmarked('${id}')?t('bookmarked'):t('bookmark_removed'))"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M6 4h12v16l-6-4-6 4Z'/></svg></button>
          <button class="ayah-play" aria-label="${LANG==='en'?'Play':LANG==='ar'?'تشغيل':'শুনুন'}" onclick="playAyahAudio(${a.globalNum},this)"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path class='ic-play' d='M8 5.5v13l11-6.5z'/><path class='ic-pause' d='M8 5v14M16 5v14'/></svg></button>
          <button onclick="copyAyahText(${surah.n},${a.num})" aria-label="Copy"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><rect x='8' y='8' width='11' height='11' rx='1.5'/><path d='M5 16V5a1 1 0 0 1 1-1h11'/></svg></button>
          <button onclick="shareAyahText(${surah.n},${a.num})" aria-label="Share"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M9 15 15 9'/><path d='M10 6l1.5-1.5a4 4 0 0 1 5.7 5.7L15.5 12'/><path d='M14 18l-1.5 1.5a4 4 0 0 1-5.7-5.7L8.5 12'/></svg></button>
        </div>
      </div>`;
    }).join('')}
    <p class="so-source">${t('quran_source_line')}</p>
  `;
}
let currentAyahAudio=null;
function playAyahAudio(globalNum,btn){
  if(currentAyahAudio){ currentAyahAudio.pause(); currentAyahAudio=null; }
  const audio=new Audio(ayahAudioUrl(globalNum));
  currentAyahAudio=audio;
  audio.play().catch(()=>showToast(t('audio_load_fail')));
  const original=btn.textContent;
  btn.textContent='⏸';
  audio.addEventListener('ended',()=>{btn.textContent=original;});
}
async function copyAyahText(surahN,ayahNum){
  const ayahs=await fetchSurahAyahs(surahN);
  const a=ayahs.find(x=>x.num===ayahNum);
  const s=SURAHS.find(x=>x.n===surahN);
  const text=`${surahDisplayName(s)} (${surahSecondaryName(s)}) — ${t('ayah_of')} ${ayahNum}\n\n${a.ar}\n\n${a.bn}\n\n${a.en}\n\n${t('source_land_of_islam')}`;
  try{ await navigator.clipboard.writeText(text); showToast(t('copied')); }catch(e){ showToast(t('copy_failed')); }
}
async function shareAyahText(surahN,ayahNum){
  const ayahs=await fetchSurahAyahs(surahN);
  const a=ayahs.find(x=>x.num===ayahNum);
  const s=SURAHS.find(x=>x.n===surahN);
  const title=`${surahDisplayName(s)} (${surahSecondaryName(s)}) — ${t('ayah_of')} ${ayahNum}`;
  const body=`${a.ar}\n\n${a.bn}`;
  await loiShare(title, body);
}
document.getElementById('surahSearch').addEventListener('input',e=>renderSurahList(e.target.value));
renderSurahList();
renderReader();

// Hadith
let hadithFilter="ALL";
function renderHadithPills(){
  const wrap=document.getElementById('hadithPills');
  wrap.innerHTML=['ALL',...HADITH_CATS].map(c=>`<button class="pill ${hadithFilter===c?'active':''}" data-c="${c}">${c==='ALL'?t('all_categories'):LMap(I18N_HADITH_CATS,c)}</button>`).join('');
  wrap.querySelectorAll('.pill').forEach(p=>p.addEventListener('click',()=>{hadithFilter=p.dataset.c;renderHadithPills();renderHadithGrid();}));
}
let hadithGridToken=0;
async function renderHadithGrid(){
  if(!pageOpen('hadith',()=>window.renderHadithGrid())) return;
  const grid=document.getElementById('hadithGrid');
  const myToken=++hadithGridToken;
  const refs=HADITH_REFS.filter(h=>hadithFilter==='ALL'||h.cat===hadithFilter);
  grid.innerHTML=`<div style="grid-column:1/-1;text-align:center;padding:30px 0;color:var(--text-faint);">${t('hadith_loading')}</div>`;
  let items;
  try{
    items=await Promise.all(refs.map(fetchHadith));
  }catch(e){
    if(myToken!==hadithGridToken) return;
    grid.innerHTML=`<div style="grid-column:1/-1;text-align:center;padding:30px 0;color:var(--text-faint);"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 4 21 19H3Z'/><path d='M12 10v4M12 16.5v.1'/></svg> ${t('hadith_load_fail')} <button class="btn btn-outline" onclick="renderHadithGrid()">${t('retry')}</button></div>`;
    return;
  }
  if(myToken!==hadithGridToken) return;
  grid.innerHTML=items.map((h,i)=>{
    const id='hadith-'+h.collection+'-'+h.number;
    return `<div class="glass h-card">
      <div class="h-card-top"><span class="h-cat">${LMap(I18N_HADITH_CATS,h.cat)}</span><span class="demo-tag" style="background:rgba(27,127,99,.18);color:var(--gold-300);border-color:rgba(27,127,99,.35);"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M5 13 10 18 19 7'/></svg> ${t('verified_set_tag')}</span></div>
      <div class="h-arabic arabic">${h.ar}</div>
      ${h.bn?`<div class="h-bn">${h.bn}</div>`:`<div class="h-bn" style="color:var(--text-faint);font-style:italic;">${t('bn_translation_soon')}</div>`}
      <div class="h-en">${h.en}</div>
      <div class="h-source"><span>${LMap(I18N_HADITH_LABELS,h.label)} • ${t('book_label')} ${h.refBook}, ${t('hadith_label')} ${h.refHadith}${h.grade?' • '+h.grade:''}</span>
        <div class="h-actions">
          <button class="${isBookmarked(id)?'saved':''}" aria-label="Bookmark" onclick="toggleBookmark('${id}');this.classList.toggle('saved');showToast(t('bookmark_updated'))"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M6 4h12v16l-6-4-6 4Z'/></svg></button>
          <button onclick='navigator.clipboard&&navigator.clipboard.writeText(${JSON.stringify(h.ar+"\\n\\n"+h.en+"\\n\\n"+LMap(I18N_HADITH_LABELS,h.label)+" — Land of Islam")});showToast(t('copied'))'><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><rect x='8' y='8' width='11' height='11' rx='1.5'/><path d='M5 16V5a1 1 0 0 1 1-1h11'/></svg></button>
        </div>
      </div>
    </div>`;
  }).join('') || `<div class="search-empty">${t('no_verified_hadith')}</div>`;
}
renderHadithPills();renderHadithGrid();

// Dua
let duaFilter=DUA_CATS[0], duaQuery='';
function duaCatName(c){ const n=LMap(I18N_DUA_CATS,c); return LANG==='bn'&&!/দোয়া|সকাল|তাসবীহ/.test(c)?n+' দোয়া':n; }
function renderDuaPills(){
  const wrap=document.getElementById('duaPills');
  wrap.innerHTML=DUA_CATS.map(c=>`<button class="pill ${!duaQuery&&duaFilter===c?'active':''}" data-c="${c}">${LMap(I18N_DUA_CATS,c)}</button>`).join('');
  wrap.querySelectorAll('.pill').forEach(p=>p.addEventListener('click',()=>{duaFilter=p.dataset.c;setDuaQuery('');renderDuaPills();renderDuaGrid();}));
}
function setDuaQuery(q){ duaQuery=q.trim(); const box=document.getElementById('duaSearch'); if(box&&box.value.trim()!==duaQuery) box.value=duaQuery; }
/* Spelling differences people type: য়/য়, vowel marks in Arabic, long and short vowels in Bangla */
function duaFold(x){ return String(x).normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640\u06d6-\u06ed'‘’ʿʾ]/g,'').normalize('NFC').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ী/g,'ি').replace(/ূ/g,'ু').replace(/ঈ/g,'ই').replace(/ঊ/g,'উ').replace(/ণ/g,'ন').replace(/[শষ]/g,'স').replace(/য(?!\u09bc)/g,'জ').replace(/দ[ুো]য\u09bcা|দু?আ(?![\u0980-\u09ff])/g,'দোয\u09bcা').replace(/(^|[^\u0980-\u09ff])[অউ]জু/g,'$1ওজু').normalize('NFC'); }
function duaMatches(d,words){
  const all=d.fold||(d.fold=duaFold([d.titleBn,d.titleEn,d.ar,d.translitBn,d.translit,d.bn,d.en,d.noteBn].join(' ')+' '+DUA_CATS.filter(c=>d.cats.includes(DUA_SHORTCUTS[c])).join(' ')));
  return words.every(w=>all.includes(w));
}
function duaCard(d){
  const id='dua-id-'+d.id, bn=LANG==='bn', ar=LANG==='ar', esc=LOI.esc;
  const refs=d.refs.map(r=>{ const x=duaRef(r); return `<button type="button" class="dua-ref" data-open="${x[1]}">${esc(x[0])}</button>`; }).join('')+(d.other?`<span class="dua-ref">${esc(bn?d.other[0]:d.other[1])}</span>`:'');
  const note=bn?d.noteBn:ar?'':d.noteEn;
  return `<article class="glass h-card dua-card" id="${id}">
      <div class="h-card-top"><h3>${esc(bn?d.titleBn:ar?LMap(I18N_DUA_CATS,d.cat):d.titleEn)}</h3>${d.repeatCount?`<span class="dua-count">${LOI.digits(d.repeatCount)} ${t('times_suffix')}</span>`:''}</div>
      <div class="h-arabic arabic${d.refs[0]&&(d.refs[0][0]==='quran'||d.id===338)?' dua-quran':''}" lang="ar" dir="rtl">${esc(d.ar).replace(/\n/g,'<br>')}</div>
      ${ar?'':`<div class="dua-say"><b>${t('dua_say')}</b> ${esc(bn?d.translitBn:d.translit)}</div>
      <div class="h-bn"><b>${t('dua_meaning')}</b> ${esc(bn?d.bn:d.en).replace(/\n/g,'<br>')}</div>`}
      ${note?`<div class="dua-note">${esc(note)}</div>`:''}
      <div class="h-source"><span>${refs}</span>
        <div class="h-actions">
          <button class="${isBookmarked(id)?'saved':''}" aria-label="Bookmark" onclick="toggleBookmark('${id}');this.classList.toggle('saved');showToast(t('bookmark_updated'))"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M6 4h12v16l-6-4-6 4Z'/></svg></button>
          <button onclick="copyDua(${d.id})" aria-label="Copy"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><rect x='8' y='8' width='11' height='11' rx='1.5'/><path d='M5 16V5a1 1 0 0 1 1-1h11'/></svg></button>
        </div>
      </div>
    </article>`;
}
let duaGridToken=0;
async function renderDuaGrid(){
  if(!pageOpen('dua',()=>window.renderDuaGrid())) return;
  const grid=document.getElementById('duaGrid'), count=document.getElementById('duaCount');
  const myToken=++duaGridToken;
  const message=x=>`<div style="grid-column:1/-1;text-align:center;padding:30px 0;color:var(--text-faint);">${x}</div>`;
  if(!window.LOI_DUAS) grid.innerHTML=message(t('dua_loading'));
  let items,total;
  try{
    total=(await loadDuas()).length;
    if(duaQuery){ let words=duaFold(duaQuery).split(/\s+/).filter(Boolean); const rest=words.filter(w=>!['দোয\u09bcা','dua','duas','دعاء'].includes(w)); if(rest.length) words=rest; items=(await loadDuas()).filter(d=>duaMatches(d,words)).map(d=>({...d,cat:DUA_CATS.find(c=>d.cats.includes(DUA_SHORTCUTS[c]))})); }
    else items=await fetchDuas(duaFilter);
  }catch(e){
    if(myToken!==duaGridToken) return;
    count.textContent='';
    grid.innerHTML=message(`<svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 4 21 19H3Z'/><path d='M12 10v4M12 16.5v.1'/></svg> ${t('dua_load_fail')} <button class="btn btn-outline" onclick="renderDuaGrid()">${t('retry')}</button>`);
    return;
  }
  if(myToken!==duaGridToken) return;
  const n=LOI.digits(items.length), all=LOI.digits(total);
  count.textContent=duaQuery?LOI.pick(`"${duaQuery}": ${n}টি দোয়া পাওয়া গেছে`,`"${duaQuery}": ${n} found`,`"${duaQuery}": ${n}`):LOI.pick(`${duaCatName(duaFilter)}: ${n}টি (মোট ${all}টি দোয়া)`,`${duaCatName(duaFilter)}: ${n} of ${all} duas`,`${duaCatName(duaFilter)}: ${n} من ${all}`);
  grid.innerHTML=items.map(duaCard).join('') || `<div class="search-empty">${t(duaQuery?'search_no_results':'no_dua_yet')}</div>`;
}
async function openDua(id){
  const d=(await loadDuas()).find(x=>x.id===id); if(!d) return;
  duaFilter=DUA_CATS.find(c=>d.cats.includes(DUA_SHORTCUTS[c])); setDuaQuery(''); LOIPages.go('dua'); renderDuaPills(); await renderDuaGrid();
  const card=document.getElementById('dua-id-'+id); if(card) card.scrollIntoView({block:'center'});
}
async function copyDua(id){
  const d=(await loadDuas()).find(x=>x.id===id), bn=LANG==='bn';
  const text=[bn?d.titleBn:d.titleEn,d.ar,...(LANG==='ar'?[]:[bn?d.translitBn:d.translit,bn?d.bn:d.en]),t('source_label')+': '+duaSource(d)+' (Land of Islam)'].join('\n\n');
  navigator.clipboard&&navigator.clipboard.writeText(text).then(()=>showToast(t('copied')));
}
/* Opens what duaRef() points to: a verse in the reader, or a hadith in the library */
function openRef(ref){
  const [kind,a,n]=ref.split(':');
  if(kind==='quran') LOIMushaf.open(LOIMushaf.index(+a,+n));
  else{ LOIPages.go('hadith'); LOIHadith.goTo(kind,+a); }
}
document.getElementById('duaGrid').addEventListener('click',e=>{
  const b=e.target.closest('[data-open]'); if(!b) return;
  openRef(b.dataset.open);
});
{ let wait; document.getElementById('duaSearch').addEventListener('input',e=>{ clearTimeout(wait); wait=setTimeout(()=>{ setDuaQuery(e.target.value); renderDuaPills(); renderDuaGrid(); },200); }); }
renderDuaPills();renderDuaGrid();

// History
function historyLocalized(h,idx){
  if(LANG==='bn') return h;
  const tr = I18N_HISTORY[idx] && I18N_HISTORY[idx][LANG];
  return tr ? {year:tr.year,title:tr.title,desc:tr.desc} : h;
}
function renderHistoryTimeline(){
  document.getElementById('historyTimeline').innerHTML=HISTORY.map((h,idx)=>{
    const hh=historyLocalized(h,idx);
    return `
  <div class="t-item">
    <div class="t-dot"></div>
    <div class="glass t-card">
      <span class="t-year">${hh.year}</span>
      <h4>${hh.title}</h4>
      <p>${hh.desc}</p>
    </div>
  </div>`;
  }).join('');
}
renderHistoryTimeline();

// ============ PROPHETS & MESSENGERS ============
const prophetsGridEl=document.getElementById('prophetsGrid');
let pView={query:'',filter:'all'};

function prophetMatches(p,q){
  if(!q) return true;
  q=q.toLowerCase();
  return p.name.toLowerCase().includes(q) ||
    p.arabic.includes(q) ||
    p.translit.toLowerCase().includes(q) ||
    (p.altEn&&p.altEn.toLowerCase().includes(q)) ||
    p.role.toLowerCase().includes(q) ||
    p.shortIntro.toLowerCase().includes(q);
}

function prophetField(p,field){
  const tr = I18N_PROPHETS[p.id];
  if(LANG!=='bn' && tr && tr[LANG] && tr[LANG][field]!==undefined) return tr[LANG][field];
  return p[field];
}
function renderProphetsGrid(){
  const q=pView.query.trim();
  let list=PROPHETS.filter(p=>prophetMatches(p,q));
  if(pView.filter==='ululazm') list=list.filter(p=>p.ululAzm);
  if(pView.filter==='saved') list=list.filter(p=>isBookmarked('prophet-'+p.id));
  if(!list.length){
    const emptyMsg = pView.filter==='saved'
      ? t('no_saved_prophets')+' "<svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4Z"/></svg> '+t('pm_save_bio')+'".'
      : t('no_prophets_found');
    prophetsGridEl.innerHTML=`<div class="search-empty prophets-empty">${emptyMsg}</div>`;
    return;
  }
  prophetsGridEl.innerHTML=list.map(p=>`
    <div class="glass prophet-card" data-pid="${p.id}" tabindex="0" role="button" aria-label="${p.name} — ${t('read_biography')}">
      ${p.ululAzm?`<span class="prophet-azm-badge">${t('pm_ululazm_badge')}</span>`:''}
      <div class="prophet-icon"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 20h16M6 20v-5a6 6 0 0 1 12 0v5M12 9V4M10 4h4M9 9a3 3 0 0 1 6 0'/></svg></div>
      <div class="p-arabic arabic">${p.arabic}</div>
      <h4>${p.name}</h4>
      <div class="role">${prophetField(p,'role')}</div>
      <p>${prophetField(p,'shortIntro')}</p>
      <span class="prophet-read-btn">${t('read_biography')} <svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 12h15M13 6l6 6-6 6'/></svg></span>
    </div>`).join('');
  prophetsGridEl.querySelectorAll('.prophet-card').forEach(card=>{
    const pid=parseInt(card.dataset.pid,10);
    card.addEventListener('click',()=>openProphetModal(pid));
    card.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); openProphetModal(pid); } });
  });
}
renderProphetsGrid();

document.getElementById('prophetsSearchInput').addEventListener('input',e=>{
  pView.query=e.target.value;
  renderProphetsGrid();
});
document.querySelectorAll('.prophets-filters .pf-btn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.prophets-filters .pf-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    pView.filter=btn.dataset.filter;
    renderProphetsGrid();
  });
});

/* ---------- prophet detail modal ---------- */
const prophetModalEl=document.getElementById('prophetModal');
let pmCurrentId=null;

function prophetById(id){ return PROPHETS.find(p=>p.id===id); }

async function fillProphetQuranCards(container,p){
  const wrap=container;
  wrap.innerHTML=LANG==='ar'?'…':LANG==='en'?'Loading…':'লোড হচ্ছে…';
  try{
    const ayahs=await Promise.all(p.quranRefs.map(r=>fetchAyah(r.surah,r.ayah)));
    wrap.innerHTML=ayahs.map((a,idx)=>{
      if(!a) return '';
      const ref=p.quranRefs[idx];
      const surahMeta=SURAHS.find(s=>s.n===ref.surah);
      const id='ayah-'+ref.surah+'-'+ref.ayah;
      return `<div class="k-ayah-card">
        <div class="k-ayah-ar arabic">${a.ar}</div>
        <div class="k-ayah-bn">${a.bn}</div>
        <div class="k-ayah-meta">
          <span><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5Z'/><path d='M12 6v13'/><path d='m12 9.6 1 1-1 1-1-1Z'/></svg> ${t('type_quran')} ${surahMeta?surahDisplayName(surahMeta):''} — ${ref.surah}:${ref.ayah} • <span class="k-src-tag">${LANG==='en'?'Translation: Muhiuddin Khan (Al Quran Cloud API)':LANG==='ar'?'الترجمة: محي الدين خان (Al Quran Cloud API)':'অনুবাদ: মুহিউদ্দীন খান (Al Quran Cloud API)'}</span></span>
          <div class="h-actions">
            <button class="${isBookmarked(id)?'saved':''}" aria-label="Bookmark" onclick="toggleBookmark('${id}');this.classList.toggle('saved');showToast(t('bookmark_updated'))"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M6 4h12v16l-6-4-6 4Z'/></svg></button>
          </div>
        </div>
      </div>`;
    }).join('');
  }catch(e){
    wrap.innerHTML=`<div class="search-empty"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 4 21 19H3Z'/><path d='M12 10v4M12 16.5v.1'/></svg> ${t('ayah_load_fail')} <button class="btn btn-outline" onclick="openProphetModal(${p.id})">${t('retry')}</button></div>`;
  }
}

function prophetShareText(p){
  const url=location.href.split('#')[0]+'#prophets';
  return `${p.name} — ${p.role}\n${p.shortIntro}\nLAND OF ISLAM — Learn Islam • Live Islam • Share Islam\n${url}`;
}
async function shareProphet(p){
  const title=`${p.name} — ${p.role}`;
  await loiShare(title, p.shortIntro);
}
async function copyProphetLink(p){
  const url=location.href.split('#')[0]+'#prophets';
  try{ await navigator.clipboard.writeText(url); showToast(t('link_copied')); }
  catch(e){ showToast(t('copy_failed')); }
}

function openProphetModal(id){
  const p=prophetById(id);
  if(!p) return;
  pmCurrentId=id;

  const ptr = I18N_PROPHETS[p.id] && I18N_PROPHETS[p.id][LANG];
  document.getElementById('pmIdx').textContent=`${String(p.id).padStart(2,'0')} / ${PROPHETS.length}`;
  document.getElementById('pmAr').textContent=p.arabic;
  document.getElementById('pmName').textContent=p.name;
  document.getElementById('pmRole').textContent=ptr?ptr.role:p.role;
  document.getElementById('pmAzmBadge').classList.toggle('hidden',!p.ululAzm);
  document.getElementById('pmOverview').textContent=ptr?ptr.shortIntro:p.shortIntro;
  document.getElementById('pmBiography').innerHTML=(ptr?ptr.biography:p.biography).split('\n\n').map(para=>`<p>${para}</p>`).join('');
  document.getElementById('pmEvents').innerHTML=(ptr?ptr.majorEvents:p.majorEvents).map(ev=>`<li>${ev}</li>`).join('');
  document.getElementById('pmLessons').innerHTML=(ptr?ptr.lessons:p.lessons).map(l=>`<li>${l}</li>`).join('');
  document.getElementById('pmHadithNote').textContent=LANG==='bn'?p.hadithNote:I18N_PROPHET_HADITHNOTE[LANG];
  document.getElementById('pmSources').innerHTML=(LANG==='bn'?p.sources:I18N_PROPHET_SOURCES[LANG]).map(s=>`• ${s}`).join('<br>');

  fillProphetQuranCards(document.getElementById('pmQuranCards'),p);

  const bmId='prophet-'+p.id;
  const bmBtn=document.getElementById('pmBookmarkBtn');
  bmBtn.classList.toggle('saved',isBookmarked(bmId));
  bmBtn.onclick=()=>{
    toggleBookmark(bmId);
    bmBtn.classList.toggle('saved');
    showToast(isBookmarked(bmId)?t('bookmarked'):t('bookmark_removed'));
    if(pView.filter==='saved') renderProphetsGrid();
  };
  document.getElementById('pmShareBtn').onclick=()=>shareProphet(p);
  document.getElementById('pmCopyBtn').onclick=()=>copyProphetLink(p);

  document.getElementById('pmPrevBtn').disabled = p.id<=1;
  document.getElementById('pmNextBtn').disabled = p.id>=PROPHETS.length;
  document.getElementById('pmPrevBtn').onclick=()=>{ if(p.id>1) openProphetModal(p.id-1); };
  document.getElementById('pmNextBtn').onclick=()=>{ if(p.id<PROPHETS.length) openProphetModal(p.id+1); };
  document.getElementById('pmNavMid').textContent=`${String(p.id).padStart(2,'0')} / ${PROPHETS.length}`;

  prophetModalEl.classList.add('open');
  document.body.style.overflow='hidden';
  const panel=prophetModalEl.querySelector('.pm-panel');
  if(panel) panel.scrollTop=0;
  setTimeout(()=>document.getElementById('pmCloseBtn').focus(),50);
}
window.openProphetModal=openProphetModal;

function closeProphetModal(){
  prophetModalEl.classList.remove('open');
  document.body.style.overflow='';
}
document.getElementById('pmCloseBtn').addEventListener('click',closeProphetModal);
prophetModalEl.addEventListener('click',e=>{ if(e.target===prophetModalEl) closeProphetModal(); });
document.addEventListener('keydown',e=>{
  if(!prophetModalEl.classList.contains('open')) return;
  if(e.key==='Escape') closeProphetModal();
  if(e.key==='ArrowLeft' && !document.getElementById('pmPrevBtn').disabled) openProphetModal(pmCurrentId-1);
  if(e.key==='ArrowRight' && !document.getElementById('pmNextBtn').disabled) openProphetModal(pmCurrentId+1);
  if(e.key==='Tab'){
    const focusables=prophetModalEl.querySelectorAll('button:not(:disabled)');
    const first=focusables[0], last=focusables[focusables.length-1];
    if(e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); }
  }
});

// ============ KNOWLEDGE LIBRARY ============
const knowledgeRoot=document.getElementById('knowledgeRoot');
let kView={mode:'home',cat:null,article:null,fontLg:false};
const DIFF_LABEL={get beginner(){return t('diff_beginner');},get intermediate(){return t('diff_intermediate');},get advanced(){return t('diff_advanced');}};

function catByKey(k){return KNOWLEDGE_CATS.find(c=>c.key===k);}
function articlesFor(catKey){return KNOWLEDGE_ARTICLES.filter(a=>a.catKey===catKey);}
function articleById(id){return KNOWLEDGE_ARTICLES.find(a=>a.id===id);}

/* Live Knowledge Library progress — always computed from the actual
   KNOWLEDGE_ARTICLES / KNOWLEDGE_DRAFTS data, never hard-coded. Adding
   an article (and removing its topic from KNOWLEDGE_DRAFTS) is the only
   thing that ever needs to happen for every count/percentage on the
   site to update itself. */
function kProgressStats(){
  const published = KNOWLEDGE_ARTICLES.length;
  const pending = Object.values(KNOWLEDGE_DRAFTS).reduce((sum,arr)=>sum+((arr&&arr.length)||0),0);
  const total = published + pending;
  const pct = total ? Math.round((published/total)*100) : 0;
  return {published,pending,total,pct};
}
window.kProgressStats = kProgressStats;

function renderKProgress(){
  const el=document.getElementById('kProgress');
  if(!el) return;
  const {published,pending,total,pct}=kProgressStats();
  el.innerHTML=`
    <div class="kprog-head">
      <span class="kprog-title"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M3 6c2.5-1 5-1 8 .5V19c-3-1.5-5.5-1.5-8-.5Z'/><path d='M19 6c-2.5-1-5-1-8 .5V19c3-1.5 5.5-1.5 8-.5Z'/><path d='M12 2.6 12.5 3.9 13.8 4.2 12.5 4.5 12 5.8 11.5 4.5 10.2 4.2 11.5 3.9Z'/></svg> ${t('kprog_title')}</span>
      <span class="kprog-pct">${pct}% ${t('kprog_complete_suffix')}</span>
    </div>
    <div class="kprog-bar-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${t('kprog_title')}">
      <div class="kprog-bar-fill" id="kProgFill" style="width:0%;"></div>
    </div>
    <div class="kprog-stats">
      <span><span class="kprog-dot" style="background:var(--gold-300);"></span><b>${published}</b> ${t('kprog_published')}</span>
      <span><span class="kprog-dot" style="background:var(--text-faint);"></span><b>${pending}</b> ${t('kprog_pending')}</span>
      <span><b>${total}</b> ${t('kprog_total')}</span>
    </div>`;
  requestAnimationFrame(()=>{ requestAnimationFrame(()=>{ const f=document.getElementById('kProgFill'); if(f) f.style.width=pct+'%'; }); });
}
window.renderKProgress = renderKProgress;
function kCatField(c,field){ const tr=I18N_KNOWLEDGE_CATS[c.key]; return (LANG!=='bn'&&tr&&tr[LANG]&&tr[LANG][field]!==undefined) ? tr[LANG][field] : c[field]; }
function kArticleField(a,field){ const tr=I18N_KNOWLEDGE_ARTICLES[a.id]; return (LANG!=='bn'&&tr&&tr[LANG]&&tr[LANG][field]!==undefined) ? tr[LANG][field] : a[field]; }

function kGo(mode,cat,article){
  kView={mode,cat:cat||null,article:article||null,fontLg:kView.fontLg};
  window.scrollTo({top:document.getElementById('knowledge').offsetTop-70,behavior:'smooth'});
  renderKnowledgeRoot();
}
window.kGo=kGo;

async function fetchAyah(surah,ayah){
  const ayahs=await fetchSurahAyahs(surah);
  return ayahs.find(a=>a.num===ayah);
}

function kBreadcrumb(){
  let html=`<div class="k-breadcrumb"><a onclick="kGo('home')"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M3 6c2.5-1 5-1 8 .5V19c-3-1.5-5.5-1.5-8-.5Z'/><path d='M19 6c-2.5-1-5-1-8 .5V19c3-1.5 5.5-1.5 8-.5Z'/><path d='M12 2.6 12.5 3.9 13.8 4.2 12.5 4.5 12 5.8 11.5 4.5 10.2 4.2 11.5 3.9Z'/></svg> ${t('knowledge_library')}</a>`;
  if(kView.cat){ const c=catByKey(kView.cat); html+=`<span class="sep">/</span><a onclick="kGo('category','${kView.cat}')">${c.icon} ${kCatField(c,'title')}</a>`; }
  if(kView.article){ html+=`<span class="sep">/</span><span>${kArticleField(articleById(kView.article),'title')}</span>`; }
  html+=`</div>`;
  return html;
}

function renderKnowledgeRoot(){
  if(!KNOWLEDGE_ARTICLES.length) return; // articles.js draws it once the articles are here
  if(kView.mode==='article') renderKnowledgeArticle();
  else if(kView.mode==='category') renderKnowledgeCategory();
  else renderKnowledgeHome();
}

function renderKnowledgeHome(filter=""){
  const q=filter.toLowerCase();
  const cats=KNOWLEDGE_CATS.filter(c=>!q||c.title.toLowerCase().includes(q)||c.desc.toLowerCase().includes(q)||kCatField(c,'title').toLowerCase().includes(q)||kCatField(c,'desc').toLowerCase().includes(q));
  const featured=KNOWLEDGE_ARTICLES[0];
  const popular=KNOWLEDGE_ARTICLES.slice(0,8);
  knowledgeRoot.innerHTML=`
    <input id="knowledgeSearch" data-i18n-ph="topic_search_ph" placeholder="${t('topic_search_ph')}" value="${filter.replace(/"/g,'&quot;')}" style="width:100%;max-width:420px;padding:12px 16px;border-radius:100px;background:var(--surface);border:1px solid var(--border);color:var(--text);margin-bottom:30px;outline:none;">

    <div class="glass k-featured" onclick="kGo('article','${featured.catKey}','${featured.id}')" data-nav>
      <div class="eyebrow"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 3.5 14.6 9 20.5 9.8 16.2 13.8 17.3 19.6 12 16.7 6.7 19.6 7.8 13.8 3.5 9.8 9.4 9Z'/></svg> ${t('today_knowledge')}</div>
      <h3>${kArticleField(featured,'title')}</h3>
      <p>${kArticleField(featured,'summary')}</p>
      <span class="btn btn-outline" style="padding:8px 18px;font-size:.82rem;">${t('read')} <svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 12h15M13 6l6 6-6 6'/></svg></span>
    </div>

    <div class="section-head reveal in" style="margin-bottom:18px;">
      <div class="eyebrow"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 21v-8'/><path d='M12 13c0-4-3-6-7-6 0 4 3 6 7 6Z'/><path d='M12 13c0-3 2.5-5 6-5 0 3-2.5 5-6 5Z'/></svg> ${t('learn_step_by_step')}</div>
    </div>
    <div class="k-path">
      <div class="glass k-path-col"><h5>${t('beginner')}</h5><ul>
        <li onclick="kGo('article','aqeedah','tawheed')">${t('kh_islam_iman')}</li>
        <li onclick="kGo('article','salah','salah-importance')">${t('kh_salah_word')}</li>
        <li onclick="kGo('article','sawm','sawm-purpose')">${t('kh_sawm_word')}</li>
        <li onclick="kGo('category','aqeedah')">${t('kh_5pillars')}</li>
      </ul></div>
      <div class="glass k-path-col"><h5>${t('intermediate')}</h5><ul>
        <li onclick="kGo('article','aqeedah','tawheed')">${t('kh_tawheed_word')}</li>
        <li onclick="kGo('article','seerah','seerah-uswah')">${t('kh_sunnah_seerah')}</li>
        <li onclick="kGo('category','akhlaq')">${t('kh_akhlaq_word')}</li>
        <li onclick="kGo('article','dhikr','dua-acceptance')">${t('kh_akhirah_dua')}</li>
      </ul></div>
      <div class="glass k-path-col"><h5>${t('advanced')}</h5><ul>
        <li onclick="kGo('category','aqeedah')">${t('kh_detailed_aqeedah')}</li>
        <li onclick="kGo('category','halal')">${t('kh_fiqh_halal_haram')}</li>
        <li onclick="kGo('category','seerah')">${t('kh_seerah_history')}</li>
      </ul></div>
    </div>

    <div class="section-head reveal in" style="margin-bottom:18px;">
      <div class="eyebrow"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 3c1 3-3 4-3 8a3 3 0 0 0 6 0c0-1-.5-1.5-.5-2.5 1.5 1 2.5 3 2.5 4.8A5 5 0 0 1 7 13.3C7 8.5 12 7 12 3Z'/></svg> ${t('popular_topics')}</div>
    </div>
    <div class="grid grid-4" style="margin-bottom:34px;">
      ${popular.map(a=>`<div class="glass k-article-card" onclick="kGo('article','${a.catKey}','${a.id}')" data-nav>
        <div class="k-badge-row"><span class="k-badge diff-${a.difficulty}">${DIFF_LABEL[a.difficulty]}</span></div>
        <h4>${kArticleField(a,'title')}</h4><p>${kArticleField(a,'summary').slice(0,70)}…</p>
      </div>`).join('')}
    </div>

    <div class="section-head reveal in" style="margin-bottom:18px;">
      <div class="eyebrow"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 6h5l2 2h9v11H4Z'/></svg> ${t('all_topics')}</div>
    </div>
    <div class="grid grid-4" id="knowledgeGrid">
      ${cats.map(c=>{
        const n=articlesFor(c.key).length, d=(KNOWLEDGE_DRAFTS[c.key]||[]).length;
        return `<div class="glass k-card" onclick="kGo('category','${c.key}')" data-nav>
          <div class="k-icon">${c.icon}</div>
          <h4>${kCatField(c,'title')}</h4>
          <p>${kCatField(c,'desc')}</p>
          <div class="k-count">${n} ${t('articles_suffix')}${d?' • '+d+' '+t('coming_soon_suffix'):''}</div>
        </div>`;
      }).join('') || `<div class="search-empty">${t('no_topics_found')}</div>`}
    </div>`;
  document.getElementById('knowledgeSearch').addEventListener('input',e=>renderKnowledgeHome(e.target.value));
}

function renderKnowledgeCategory(){
  const c=catByKey(kView.cat);
  const arts=articlesFor(c.key);
  const drafts=KNOWLEDGE_DRAFTS[c.key]||[];
  knowledgeRoot.innerHTML=`
    ${kBreadcrumb()}
    <div class="section-head reveal in" style="text-align:left;margin-bottom:24px;">
      <div class="eyebrow">${c.icon} ${kCatField(c,'title')}</div>
      <h2 class="section-title" style="font-size:1.5rem;">${kCatField(c,'desc')}</h2>
    </div>
    ${arts.length?`<div class="grid grid-3" style="margin-bottom:30px;">
      ${arts.map(a=>`<div class="glass k-article-card" onclick="kGo('article','${c.key}','${a.id}')" data-nav>
        <div class="k-badge-row"><span class="k-badge diff-${a.difficulty}">${DIFF_LABEL[a.difficulty]}</span><span class="k-verified-badge"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M5 13 10 18 19 7'/></svg> ${t('verified_set_tag')}</span></div>
        <h4>${kArticleField(a,'title')}</h4><p>${kArticleField(a,'summary')}</p>
      </div>`).join('')}
    </div>`:`<div class="search-empty" style="margin-bottom:30px;">${t('no_verified_hadith')}</div>`}
    ${drafts.length?`<div class="section-head reveal in" style="text-align:left;margin-bottom:16px;"><div class="eyebrow"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M14.5 6.5a3.5 3.5 0 0 1-4.6 4.6L5 16l2 2 4.9-4.9a3.5 3.5 0 0 1 4.6-4.6l-2.4 2.4-1.6-.4-.4-1.6Z'/></svg> ${LANG==='en'?'Coming soon (pending source verification)':LANG==='ar'?'قريبًا (بانتظار التحقق من المصدر)':'শীঘ্রই আসছে (উৎস যাচাইয়ের অপেক্ষায়)'}</div></div>
    <div class="grid grid-3">
      ${drafts.map(dt=>`<div class="k-draft-chip"><span>${dt}</span><span style="font-size:.7rem;">${LANG==='en'?'Verification needed':LANG==='ar'?'يحتاج تحقق':'যাচাই প্রয়োজন'}</span></div>`).join('')}
    </div>`:''}`;
}

function kQuranHTML(list,note){
  if(!list||!list.length) return '';
  return `<div class="k-quran-block" data-loading="1">
    <p style="color:var(--text-faint);font-size:.8rem;margin-bottom:10px;">${note||''}</p>
    <div class="k-quran-cards">লোড হচ্ছে…</div>
  </div>`;
}

async function fillQuranBlocks(container,article){
  const blocks=container.querySelectorAll('.k-quran-block');
  const lists=[article.quran,article.quran2].filter(Boolean);
  for(let i=0;i<blocks.length;i++){
    const list=lists[i]; if(!list) continue;
    const wrap=blocks[i].querySelector('.k-quran-cards');
    try{
      const ayahs=await Promise.all(list.map(r=>fetchAyah(r.surah,r.ayah)));
      const surahMeta=SURAHS.find(s=>s.n===list[0].surah);
      wrap.innerHTML=ayahs.map((a,idx)=>{
        if(!a) return '';
        const id='ayah-'+list[idx].surah+'-'+list[idx].ayah;
        return `<div class="k-ayah-card">
          <div class="k-ayah-ar arabic">${a.ar}</div>
          <div class="k-ayah-bn">${a.bn}</div>
          <div class="k-ayah-meta">
            <span><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5Z'/><path d='M12 6v13'/><path d='m12 9.6 1 1-1 1-1-1Z'/></svg> ${t('type_quran')} ${surahMeta?surahDisplayName(surahMeta):''} — ${list[idx].surah}:${list[idx].ayah} • <span class="k-src-tag">${LANG==='en'?'Translation: Muhiuddin Khan (Al Quran Cloud API)':LANG==='ar'?'الترجمة: محي الدين خان (Al Quran Cloud API)':'অনুবাদ: মুহিউদ্দীন খান (Al Quran Cloud API)'}</span></span>
            <div class="h-actions">
              <button class="${isBookmarked(id)?'saved':''}" aria-label="Bookmark" onclick="toggleBookmark('${id}');this.classList.toggle('saved');showToast(t('bookmark_updated'))"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M6 4h12v16l-6-4-6 4Z'/></svg></button>
              <button onclick='navigator.clipboard&&navigator.clipboard.writeText(${JSON.stringify('')}+this.closest(".k-ayah-card").querySelector(".k-ayah-ar").textContent+"\\n\\n"+this.closest(".k-ayah-card").querySelector(".k-ayah-bn").textContent+"\\n\\n"+t("type_quran")+" ${surahMeta?surahDisplayName(surahMeta):''} ${list[idx].surah}:${list[idx].ayah} — Land of Islam");showToast(t("copied"))'><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><rect x='8' y='8' width='11' height='11' rx='1.5'/><path d='M5 16V5a1 1 0 0 1 1-1h11'/></svg></button>
            </div>
          </div>
        </div>`;
      }).join('');
    }catch(e){
      wrap.innerHTML=`<div class="search-empty"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 4 21 19H3Z'/><path d='M12 10v4M12 16.5v.1'/></svg> ${t('ayah_load_fail')} <button class="btn btn-outline" onclick="renderKnowledgeArticle()">${t('retry')}</button></div>`;
    }
  }
}

function kHadithHTML(list){
  if(!list||!list.length) return '';
  return `<div class="k-hadith-cards">${LANG==='ar'?'جارٍ التحميل…':LANG==='en'?'Loading…':'লোড হচ্ছে…'}</div>`;
}

async function fillHadithBlock(container,article){
  if(!article.hadith||!article.hadith.length) return;
  const wrap=container.querySelector('.k-hadith-cards');
  if(!wrap) return;
  try{
    const items=await Promise.all(article.hadith.map(fetchHadith));
    wrap.innerHTML=items.map((h,i)=>{
      const id='khadith-'+h.collection+'-'+h.number;
      const note=article.hadith[i].note||'';
      return `<div class="k-hadith-card">
        <div class="h-arabic arabic">${h.ar}</div>
        ${h.bn?`<div class="h-bn">${h.bn}</div>`:`<div class="h-bn" style="color:var(--text-faint);font-style:italic;">${t('bn_translation_soon')}</div>`}
        <div class="h-en" style="color:var(--text-dim);font-size:.85rem;">${h.en}</div>
        <div class="k-ayah-meta">
          <span>${note} — ${t('book_label')} ${h.refBook}, ${t('hadith_label')} ${h.refHadith}${h.grade?' • '+h.grade:''}</span>
          <div class="h-actions">
            <button class="${isBookmarked(id)?'saved':''}" aria-label="Bookmark" onclick="toggleBookmark('${id}');this.classList.toggle('saved');showToast(t('bookmark_updated'))"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M6 4h12v16l-6-4-6 4Z'/></svg></button>
            <button onclick='navigator.clipboard&&navigator.clipboard.writeText(${JSON.stringify("Land of Islam")});showToast(t("copied"))'><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><rect x='8' y='8' width='11' height='11' rx='1.5'/><path d='M5 16V5a1 1 0 0 1 1-1h11'/></svg></button>
          </div>
        </div>
      </div>`;
    }).join('');
  }catch(e){
    wrap.innerHTML=`<div class="search-empty"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 4 21 19H3Z'/><path d='M12 10v4M12 16.5v.1'/></svg> ${t('hadith_load_fail')} <button class="btn btn-outline" onclick="renderKnowledgeArticle()">${t('retry')}</button></div>`;
  }
}

function renderKnowledgeArticle(){
  const a=articleById(kView.article);
  if(!a){ kGo('home'); return; }
  const id='article-'+a.id;
  const c=catByKey(a.catKey);
  const related=articlesFor(a.catKey).filter(x=>x.id!==a.id).slice(0,4);
  knowledgeRoot.innerHTML=`
    ${kBreadcrumb()}
    <div class="k-progress"><div class="k-progress-bar" id="kProgressBar"></div></div>
    <div class="glass k-article">
      <div class="k-article-head">
        <div class="k-badge-row"><span class="eyebrow" style="margin:0;">${c.icon} ${kCatField(c,'title')}</span><span class="k-badge diff-${a.difficulty}">${DIFF_LABEL[a.difficulty]}</span><span class="k-verified-badge"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M5 13 10 18 19 7'/></svg> ${t('verified_set_tag')}</span></div>
        <h1>${kArticleField(a,'title')}</h1>
        <p class="k-intro">${kArticleField(a,'intro')}</p>
      </div>

      <div class="k-actions-bar">
        <button class="${isBookmarked(id)?'saved':''}" aria-label="Bookmark" onclick="toggleBookmark('${id}');this.classList.toggle('saved');showToast(t('bookmark_updated'))"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M6 4h12v16l-6-4-6 4Z'/></svg> ${t('ka_bookmark')}</button>
        <button onclick="kShareArticle('${a.id}')"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M9 15 15 9'/><path d='M10 6l1.5-1.5a4 4 0 0 1 5.7 5.7L15.5 12'/><path d='M14 18l-1.5 1.5a4 4 0 0 1-5.7-5.7L8.5 12'/></svg> ${t('ka_share')}</button>
        <button onclick="kCopyArticle('${a.id}')"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><rect x='8' y='8' width='11' height='11' rx='1.5'/><path d='M5 16V5a1 1 0 0 1 1-1h11'/></svg> ${t('ka_copy')}</button>
        <button onclick="kToggleFont()"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M5.5 17 9 7l3.5 10M6.3 14h5.4'/><path d='M15 17v-6.3c0-1 .8-1.8 2-1.8s2 .8 2 1.8V17'/></svg> ${t('ka_font_size')}</button>
        <button onclick="themeBtn.click()"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M20 14.2A8.5 8.5 0 1 1 9.8 4 6.8 6.8 0 0 0 20 14.2Z'/></svg> ${t('ka_dark_mode')}</button>
        <button onclick="kReport('${a.id}')"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 4 21 19H3Z'/><path d='M12 10v4M12 16.5v.1'/></svg> ${t('ka_report')}</button>
      </div>

      <div class="k-article-body ${kView.fontLg?'font-lg':''}" id="kArticleBody">
        <div class="k-sec"><h3><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 21s7-6.5 7-11.5A7 7 0 0 0 5 9.5C5 14.5 12 21 12 21Z'/><circle cx='12' cy='9.5' r='2.4'/></svg> ${t('ka_in_brief')}</h3><p>${kArticleField(a,'summary')}</p></div>

        ${(a.quran&&a.quran.length)?`<div class="k-sec"><h3><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5Z'/><path d='M12 6v13'/><path d='m12 9.6 1 1-1 1-1-1Z'/></svg> ${t('ka_in_light_quran')}</h3>${kQuranHTML(a.quran,kArticleField(a,'quranNote'))}${a.quran2?kQuranHTML(a.quran2,kArticleField(a,'quran2Note')):''}</div>`:''}

        ${(a.hadith&&a.hadith.length)?`<div class="k-sec"><h3><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M5 4.5h9a3 3 0 0 1 3 3V19a2.5 2.5 0 0 0-2.5-2.5H5Z'/><path d='M8 8.3h6M8 11.3h6M8 14.3h4'/></svg> ${t('ka_in_light_hadith')}</h3>${kHadithHTML(a.hadith)}</div>`:''}

        <div class="k-sec"><h3><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 5.5h11a2 2 0 0 1 2 2V19H6a2 2 0 0 1-2-2Z'/><path d='M10 9.8c0-1.1.9-2 2-2s2 .7 2 1.7c0 1.3-2 1.3-2 3M12 15v.1'/></svg> ${t('ka_understand_simply')}</h3><p>${kArticleField(a,'explanation')}</p></div>

        <div class="k-sec"><h3><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M9 18h6M10 21h4M8 14a4 4 0 1 1 8 0c0 1.8-1 2.6-1.6 3.4-.3.4-.4.7-.4 1.1H10c0-.4-.1-.7-.4-1.1C9 16.6 8 15.8 8 14Z'/></svg> ${t('ka_key_lessons')}</h3><ul>${kArticleField(a,'lessons').map(l=>`<li>${l}</li>`).join('')}</ul></div>

        <div class="k-sec"><h3><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M14.5 6.5a3.5 3.5 0 0 1-4.6 4.6L5 16l2 2 4.9-4.9a3.5 3.5 0 0 1 4.6-4.6l-2.4 2.4-1.6-.4-.4-1.6Z'/></svg> ${t('ka_how_to_practice')}</h3><ul>${kArticleField(a,'practice').map(l=>`<li>${l}</li>`).join('')}</ul></div>

        ${a.disputed?`<div class="k-sec"><div class="k-disputed">
          <h4><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 4v16M6 4h12M4 9h5M15 9h5'/><path d='M4 9 1.8 14a2.8 2.8 0 0 0 5.4 0Z'/><path d='M20 9l-2.2 5a2.8 2.8 0 0 0 5.4 0Z'/></svg> ${t('ka_scholarly_diff')}</h4>
          <p><strong>${t('ka_agreed_on')}</strong> ${kArticleField(a,'disputed').agreed}</p>
          <p><strong>${t('ka_differ_on')}</strong> ${kArticleField(a,'disputed').differs}</p>
          ${kArticleField(a,'disputed').positions.map(p=>`<div class="k-pos">${p.opinion}<br><span style="color:var(--text-faint);">— ${p.source}</span></div>`).join('')}
        </div></div>`:''}

        <div class="k-sec"><h3><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M9 15 15 9'/><path d='M10 6l1.5-1.5a4 4 0 0 1 5.7 5.7L15.5 12'/><path d='M14 18l-1.5 1.5a4 4 0 0 1-5.7-5.7L8.5 12'/></svg> সম্পর্কিত কন্টেন্ট</h3><div class="k-related-chips">
          ${a.quran&&a.quran.length?`<span class="k-related-chip" onclick="document.getElementById('surahSearch').value='';currentSurah=SURAHS.find(s=>s.n===${a.quran[0].surah});renderSurahList();renderReader();LOIPages.show('#quran');"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5Z'/><path d='M12 6v13'/><path d='m12 9.6 1 1-1 1-1-1Z'/></svg> ${t('ka_read_surah')} ${SURAHS.find(s=>s.n===a.quran[0].surah)?surahDisplayName(SURAHS.find(s=>s.n===a.quran[0].surah)):''}</span>`:''}
          ${a.hadith&&a.hadith.length?`<span class="k-related-chip" onclick="LOIPages.show('#hadith');"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M5 4.5h9a3 3 0 0 1 3 3V19a2.5 2.5 0 0 0-2.5-2.5H5Z'/><path d='M8 8.3h6M8 11.3h6M8 14.3h4'/></svg> ${t('ka_see_more_hadith')}</span>`:''}
          ${a.relatedDua?`<span class="k-related-chip" onclick="duaFilter='${a.relatedDua}';setDuaQuery('');renderDuaPills();renderDuaGrid();LOIPages.show('#dua');"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M7 11c-.5-2.8-.3-5.2.2-7 .2-.6.9-.6 1.1 0 .5 1.6.7 3.6.6 5.4'/><path d='M4.7 12.3c-.9-2.4-1.2-4.5-1-6.1.1-.6.9-.6 1.1 0 .8 1.5 1.4 3.2 1.6 4.9'/><path d='M9.3 10.2c.1-1.8.4-3.3.9-4.2.3-.5.9-.5 1.1 0 .4.9.7 2.3 .8 4.1'/><path d='M3.8 13.8c3.6-1.3 5.4-.5 6.1 2 .4 1.7-.3 3.4-1.6 4.5'/><path d='M17 11c.5-2.8.3-5.2-.2-7-.2-.6-.9-.6-1.1 0-.5 1.6-.7 3.6-.6 5.4'/><path d='M19.3 12.3c.9-2.4 1.2-4.5 1-6.1-.1-.6-.9-.6-1.1 0-.8 1.5-1.4 3.2-1.6 4.9'/><path d='M14.7 10.2c-.1-1.8-.4-3.3-.9-4.2-.3-.5-.9-.5-1.1 0-.4.9-.7 2.3 .8 4.1'/><path d='M20.2 13.8c-3.6-1.3-5.4-.5-6.1 2-.4 1.7.3 3.4 1.6 4.5'/></svg> ${t('ka_related_dua')} (${LMap(I18N_DUA_CATS,a.relatedDua)})</span>`:''}
          ${a.relatedNamesLink?`<span class="k-related-chip" onclick="LOIPages.show('#names');"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><circle class='li-ic-fill' cx='12' cy='3' r='1.5' stroke='none'/><circle class='li-ic-fill' cx='16.7' cy='4.53' r='1.5' stroke='none'/><circle class='li-ic-fill' cx='19.61' cy='8.53' r='1.5' stroke='none'/><circle class='li-ic-fill' cx='19.61' cy='13.47' r='1.5' stroke='none'/><circle class='li-ic-fill' cx='16.7' cy='17.47' r='1.5' stroke='none'/><circle class='li-ic-fill' cx='7.3' cy='17.47' r='1.5' stroke='none'/><circle class='li-ic-fill' cx='4.39' cy='13.47' r='1.5' stroke='none'/><circle class='li-ic-fill' cx='4.39' cy='8.53' r='1.5' stroke='none'/><circle class='li-ic-fill' cx='7.3' cy='4.53' r='1.5' stroke='none'/><path d='M12 19v3.3'/><circle class='li-ic-fill' cx='12' cy='23' r='1' stroke='none'/></svg> ${t('ka_names99_link')}</span>`:''}
          ${a.relatedHistoryLink?`<span class="k-related-chip" onclick="LOIPages.show('#history');"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 20h16M6 20v-5a6 6 0 0 1 12 0v5M12 9V4M10 4h4M9 9a3 3 0 0 1 6 0'/></svg> ${t('ka_history_link')}</span>`:''}
          <span class="k-related-chip" onclick="LOIPages.show('#quiz');"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 5.5h11a2 2 0 0 1 2 2V19H6a2 2 0 0 1-2-2Z'/><path d='M10 9.8c0-1.1.9-2 2-2s2 .7 2 1.7c0 1.3-2 1.3-2 3M12 15v.1'/></svg> ${t('ka_take_quiz')}</span>
        </div></div>

        ${related.length?`<div class="k-sec"><h3><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M3 6c2.5-1 5-1 8 .5V19c-3-1.5-5.5-1.5-8-.5Z'/><path d='M19 6c-2.5-1-5-1-8 .5V19c3-1.5 5.5-1.5 8-.5Z'/><path d='M12 2.6 12.5 3.9 13.8 4.2 12.5 4.5 12 5.8 11.5 4.5 10.2 4.2 11.5 3.9Z'/></svg> ${t('ka_more_in_category')}</h3><div class="grid grid-3">
          ${related.map(r=>`<div class="glass k-article-card" onclick="kGo('article','${r.catKey}','${r.id}')" data-nav><h4>${kArticleField(r,'title')}</h4><p>${kArticleField(r,'summary').slice(0,60)}…</p></div>`).join('')}
        </div></div>`:''}
      </div>

      <div class="k-source-box">
        <h4><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M3 6c2.5-1 5-1 8 .5V19c-3-1.5-5.5-1.5-8-.5Z'/><path d='M19 6c-2.5-1-5-1-8 .5V19c3-1.5 5.5-1.5 8-.5Z'/><path d='M12 2.6 12.5 3.9 13.8 4.2 12.5 4.5 12 5.8 11.5 4.5 10.2 4.2 11.5 3.9Z'/></svg> ${t('ka_sources_refs')}</h4>
        <ul>
          ${a.quran?`<li><strong>${t('ka_quran_label')}</strong> ${a.quran.map(r=>t('type_quran')+' '+(SURAHS.find(s=>s.n===r.surah)?surahDisplayName(SURAHS.find(s=>s.n===r.surah)):r.surah)+' — '+r.surah+':'+r.ayah).join(', ')}</li>`:''}
          ${a.hadith?a.hadith.map(h=>`<li><strong>${t('ka_hadith_label')}</strong> ${h.collection==='bukhari'?t('bukhari_name'):h.collection==='abudawud'?t('abudawud_name'):h.collection}, ${t('hadith_no')} ${h.number}</li>`).join(''):''}
          ${a.sources.map(s=>`<li><strong>${t('ka_source_colon')}</strong> <a href="${s.url}" target="_blank" rel="noopener" style="color:var(--accent);">${s.label}</a></li>`).join('')}
        </ul>
        <p style="margin-top:14px;font-size:.76rem;color:var(--text-faint);">${t('ka_sources_verified_note')} <span class="k-report-link" onclick="kReport('${a.id}')">${t('ka_report_error')}</span></p>
      </div>
    </div>`;

  const body=document.getElementById('kArticleBody');
  fillQuranBlocks(body,a);
  fillHadithBlock(body,a);

  // reading progress
  const bar=document.getElementById('kProgressBar');
  const onScroll=()=>{
    const el=document.querySelector('.k-article');
    if(!el){window.removeEventListener('scroll',onScroll);return;}
    const rect=el.getBoundingClientRect();
    const total=el.offsetHeight-window.innerHeight;
    const scrolled=Math.min(Math.max(-rect.top,0),total>0?total:1);
    bar.style.width=(total>0?(scrolled/total*100):0)+'%';
  };
  window.addEventListener('scroll',onScroll);
  onScroll();
}

function kToggleFont(){
  kView.fontLg=!kView.fontLg;
  const body=document.getElementById('kArticleBody');
  if(body) body.classList.toggle('font-lg',kView.fontLg);
}
window.kToggleFont=kToggleFont;

async function kShareArticle(id){
  const a=articleById(id);
  const title=kArticleField(a,'title');
  const body=kArticleField(a,'summary');
  await loiShare(title, body);
}
window.kShareArticle=kShareArticle;

function kCopyArticle(id){
  const a=articleById(id);
  const text=`${kArticleField(a,'title')}\n\n${kArticleField(a,'summary')}\n\n${kArticleField(a,'explanation')}\n\nSource: Land of Islam — ${t('knowledge_library')}`;
  navigator.clipboard&&navigator.clipboard.writeText(text).then(()=>showToast(t('article_copied')));
}
window.kCopyArticle=kCopyArticle;

function kReport(id){
  showToast(t('report_submitted'));
}
window.kReport=kReport;

renderKnowledgeRoot();
renderKProgress();

/* ============================================================
   ASMA UL HUSNA — premium interactive experience
   Rendering, search, filters, favorites, progress, detail modal,
   audio, share/copy and a dedicated knowledge quiz — all driven
   from the NAMES99 dataset above. Nothing here fabricates sources;
   see NAMES_SOURCE_NOTE for the transparent sourcing note shown
   inside every detail view.
=============================================================== */
function nameElId(n){ return 'name-'+(n.id-1); }
function nameMeaning(n){ return LANG==='bn' ? n.bn : n.en; }
function nameCardHTML(n){
  const id=nameElId(n);
  const listenable = !!(window.speechSynthesis);
  return `<div class="glass name-card" data-id="${id}" data-nid="${n.id}" tabindex="0" role="button" aria-label="${n.tr} — ${n.en}">
    <span class="name-idx">${String(n.id).padStart(2,'0')}</span>
    <span class="name-bookmark ${isBookmarked(id)?'saved':''}" data-role="bm" title="Bookmark"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M6 4h12v16l-6-4-6 4Z'/></svg></span>
    <div class="name-ar arabic" style="direction:rtl;">${n.ar}</div>
    <div class="name-translit">${n.tr}</div>
    <div class="name-en">${nameMeaning(n)}</div>
    <div class="name-cat-tag">${nameCatLabels(n)}</div>
    <div class="name-actions">
      <button data-role="view" title="${t('view_details')}" aria-label="${t('view_details')}"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z'/><circle cx='12' cy='12' r='2.6'/></svg></button>
      <button data-role="listen" title="${t('nm_listen')}" aria-label="${t('listen_pronunciation')}" ${listenable?'':'disabled'}><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 9.5h3.5L12 6v12l-4.5-3.5H4Z'/><path d='M16 9a4 4 0 0 1 0 6'/><path d='M18.5 6.7a7.5 7.5 0 0 1 0 10.6'/></svg></button>
      <button data-role="share" title="${t('nm_share')}" aria-label="${t('share_this_name')}"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><circle cx='6' cy='12' r='2.1'/><circle cx='17' cy='6' r='2.1'/><circle cx='17' cy='18' r='2.1'/><path d='m8 11 7-4M8 13l7 4'/></svg></button>
    </div>
  </div>`;
}
const namesGridEl=document.getElementById('namesGrid');
const namesLoadMoreWrap=document.getElementById('namesLoadMoreWrap');
const namesEmptyMsg=document.getElementById('namesEmptyMsg');
const namesResultCount=document.getElementById('namesResultCount');
const NAMES_BATCH=(isSmallScreen()||isLowEndDevice)?18:33;
let namesShown=0;
let namesQuery='';
let namesActiveFilter='all'; // 'all' | 'favorites' | category key

function bindNameCard(card){
  const nid=+card.dataset.nid;
  const n=NAMES99[nid-1];
  card.addEventListener('click',(e)=>{
    if(e.target.closest('[data-role]')) return;
    openNameModal(nid);
  });
  card.addEventListener('keydown',(e)=>{ if(e.key==='Enter'||e.key===' '){e.preventDefault();openNameModal(nid);} });
  card.querySelector('[data-role="bm"]').addEventListener('click',(e)=>{
    e.stopPropagation();
    const id=nameElId(n);
    toggleBookmark(id);
    e.currentTarget.classList.toggle('saved');
    showToast(isBookmarked(id)?'বুকমার্ক করা হয়েছে':'বুকমার্ক সরানো হয়েছে');
    updateNamesProgress();
  });
  card.querySelector('[data-role="view"]').addEventListener('click',(e)=>{e.stopPropagation();openNameModal(nid);});
  card.querySelector('[data-role="listen"]').addEventListener('click',(e)=>{e.stopPropagation();speakName(n);});
  card.querySelector('[data-role="share"]').addEventListener('click',(e)=>{e.stopPropagation();shareName(n);});
}

function filteredNames(){
  let list=NAMES99;
  if(namesActiveFilter==='favorites'){
    list=list.filter(n=>isBookmarked(nameElId(n)));
  } else if(namesActiveFilter!=='all'){
    list=list.filter(n=>n.cat.includes(namesActiveFilter));
  }
  if(namesQuery){
    const q=namesQuery.trim().toLowerCase();
    list=list.filter(n=>
      n.ar.includes(namesQuery.trim()) ||
      n.tr.toLowerCase().includes(q) ||
      n.bn.toLowerCase().includes(q) ||
      n.en.toLowerCase().includes(q)
    );
  }
  return list;
}

function renderNamesGrid(){
  namesGridEl.innerHTML='';
  namesShown=0;
  const list=filteredNames();
  const unfiltered = namesActiveFilter==='all' && !namesQuery;

  if(!list.length){
    namesEmptyMsg.style.display='block';
    namesLoadMoreWrap.innerHTML='';
    namesResultCount.textContent='';
    return;
  }
  namesEmptyMsg.style.display='none';

  if(unfiltered){
    namesResultCount.textContent='';
    renderNamesBatch(list);
  } else {
    namesResultCount.textContent = namesActiveFilter==='favorites'
      ? `${list.length} ${t('names_saved_count')}`
      : `${list.length} ${t('names_found_count')}`;
    namesGridEl.insertAdjacentHTML('beforeend', list.map(n=>nameCardHTML(n)).join(''));
    namesGridEl.querySelectorAll('.name-card').forEach(bindNameCard);
    namesLoadMoreWrap.innerHTML='';
  }
}

function renderNamesBatch(list){
  list = list || NAMES99;
  const next=list.slice(namesShown,namesShown+NAMES_BATCH);
  namesGridEl.insertAdjacentHTML('beforeend', next.map(n=>nameCardHTML(n)).join(''));
  const startIdx=namesShown;
  next.forEach((n,idx)=>bindNameCard(namesGridEl.children[startIdx+idx]));
  namesShown+=next.length;
  if(namesShown<list.length){
    namesLoadMoreWrap.innerHTML=`<button class="btn btn-ghost" id="namesLoadMoreBtn">${t('load_more_names')} (${namesShown}/${list.length}) <svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 4v15M18 13l-6 6-6-6'/></svg></button>`;
    document.getElementById('namesLoadMoreBtn').addEventListener('click',()=>renderNamesBatch(list));
  } else {
    namesLoadMoreWrap.innerHTML='';
  }
}

/* ---------- filter pills ---------- */
const namesFilterPillsEl=document.getElementById('namesFilterPills');
function renderNamesFilterPills(){
  const pills=[{key:'all',label:t('names_all')},...NAMES_CAT_ORDER.map(k=>({key:k,label:t(I18N_NAMES_CAT_KEY[k])||NAMES_CAT[k].label})),{key:'favorites',label:t('names_favorites')}];
  namesFilterPillsEl.innerHTML=pills.map(p=>
    `<button class="pill ${namesActiveFilter===p.key?'active':''}" data-key="${p.key}" role="tab" aria-selected="${namesActiveFilter===p.key}">${p.label}</button>`
  ).join('');
  namesFilterPillsEl.querySelectorAll('.pill').forEach(btn=>{
    btn.addEventListener('click',()=>{
      namesActiveFilter=btn.dataset.key;
      renderNamesFilterPills();
      renderNamesGrid();
    });
  });
}

/* ---------- search ---------- */
const namesSearchInput=document.getElementById('namesSearchInput');
const namesSearchClear=document.getElementById('namesSearchClear');
namesSearchInput.addEventListener('input',()=>{
  namesQuery=namesSearchInput.value;
  namesSearchClear.classList.toggle('show',!!namesQuery);
  renderNamesGrid();
});
namesSearchClear.addEventListener('click',()=>{
  namesSearchInput.value='';
  namesQuery='';
  namesSearchClear.classList.remove('show');
  namesSearchInput.focus();
  renderNamesGrid();
});

/* ---------- name of the day (deterministic per calendar day) ---------- */
function dayOfYear(d){
  const start=new Date(d.getFullYear(),0,0);
  const diff=d-start;
  return Math.floor(diff/86400000);
}
function nameOfTheDay(){
  const idx = dayOfYear(new Date()) % NAMES99.length;
  return NAMES99[idx];
}
function renderNameOfDay(){
  const n=nameOfTheDay();
  document.getElementById('notdAr').textContent=n.ar;
  document.getElementById('notdTr').textContent=n.tr;
  document.getElementById('notdEn').textContent=n.en;
  document.getElementById('notdBn').style.display = LANG==='bn' ? '' : 'none';
  document.getElementById('notdBn').textContent=n.bn;
  document.getElementById('notdExploreBtn').onclick=()=>openNameModal(n.id);
}

/* ---------- learning progress (localStorage) ---------- */
let namesProgress={explored:[],listened:[]};
try{ namesProgress=JSON.parse(localStorage.getItem('loi_names_progress')||'{"explored":[],"listened":[]}'); }catch(e){ namesProgress={explored:[],listened:[]}; }
document.addEventListener('loi:data',()=>{
  try{ namesProgress=JSON.parse(localStorage.getItem('loi_names_progress')||'{"explored":[],"listened":[]}'); }catch(e){}
  updateNamesProgress();
});
function saveNamesProgress(){ try{ localStorage.setItem('loi_names_progress',JSON.stringify(namesProgress)); }catch(e){} }
function markExplored(id){ if(!namesProgress.explored.includes(id)){ namesProgress.explored.push(id); saveNamesProgress(); updateNamesProgress(); } }
function markListened(id){ if(!namesProgress.listened.includes(id)){ namesProgress.listened.push(id); saveNamesProgress(); updateNamesProgress(); } }
function updateNamesProgress(){
  const exploredCount=namesProgress.explored.length;
  const listenedCount=namesProgress.listened.length;
  const bookmarkedCount=(typeof bookmarks!=='undefined'?bookmarks:[]).filter(b=>b.startsWith('name-')).length;
  const pct=Math.round((exploredCount/NAMES99.length)*100);
  const fg=document.getElementById('namesProgressFg');
  if(fg) fg.style.width=pct+'%';
  const pctEl=document.getElementById('namesProgressPct'); if(pctEl) pctEl.textContent=pct+'%';
  const txt=document.getElementById('namesProgressText'); if(txt) txt.textContent=`${exploredCount} / ${NAMES99.length} Names Explored`;
  const se=document.getElementById('statExplored'); if(se) se.textContent=exploredCount;
  const sb=document.getElementById('statBookmarked'); if(sb) sb.textContent=bookmarkedCount;
  const sl=document.getElementById('statListened'); if(sl) sl.textContent=listenedCount;
}

/* ---------- audio (Web Speech API, graceful fallback) ---------- */
function speakName(n){
  if(!window.speechSynthesis){ showToast(t('audio_not_supported')); return; }
  try{
    window.speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(n.ar);
    u.lang='ar-SA'; u.rate=0.8;
    window.speechSynthesis.speak(u);
    markListened(nameElId(n));
  }catch(e){ showToast(t('audio_play_issue')); }
}

/* ---------- share / copy ---------- */
function nameShareText(n){
  return `${n.tr} — ${nameMeaning(n)}\nLAND OF ISLAM — Learn Islam • Live Islam • Share Islam`;
}
async function shareName(n){
  await loiShare(n.tr, nameMeaning(n));
}
async function copyName(n){
  const text=`${n.ar}\n${n.tr} — ${nameMeaning(n)}\nSource: ${NAMES_SOURCE_NOTE.slice(0,90)}…`;
  try{ await navigator.clipboard.writeText(text); showToast(t('copied_to_clipboard')); }
  catch(e){ showToast(t('copy_failed')); }
}

/* ---------- detail modal ---------- */
const nameModalEl=document.getElementById('nameModal');
let nmCurrentId=null;
function openNameModal(id){
  nmCurrentId=id;
  const n=NAMES99[id-1];
  document.getElementById('nmIdx').textContent=`${String(n.id).padStart(2,'0')} / ${NAMES99.length}`;
  document.getElementById('nmAr').textContent=n.ar;
  document.getElementById('nmTr').textContent=n.tr;
  document.getElementById('nmEn').textContent=nameMeaning(n);
  document.getElementById('nmBn').style.display = LANG==='bn' ? '' : 'none';
  document.getElementById('nmBn').textContent=n.bn;
  document.getElementById('nmExplain').textContent=nameExplain(n);
  document.getElementById('nmQuran').textContent=NAMES_SOURCE_NOTE;
  document.getElementById('nmReflect').textContent=nameReflect(n);
  document.getElementById('nmLesson').textContent=nameLesson(n);
  document.getElementById('nmSource').innerHTML=`<span class="k-verified-badge"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M5 13 10 18 19 7'/></svg> ${t('nm_source_ref')}</span> — ${nameCatLabels(n)}. ${t('nm_source_note')}`;

  const bmId=nameElId(n);
  const bmBtn=document.getElementById('nmBookmarkBtn');
  bmBtn.classList.toggle('saved',isBookmarked(bmId));
  bmBtn.onclick=()=>{
    toggleBookmark(bmId);
    bmBtn.classList.toggle('saved');
    showToast(isBookmarked(bmId)?t('bookmarked'):t('bookmark_removed'));
    updateNamesProgress();
    // reflect state in grid too
    const card=namesGridEl.querySelector(`[data-nid="${n.id}"] [data-role="bm"]`);
    if(card) card.classList.toggle('saved',isBookmarked(bmId));
  };

  const listenBtn=document.getElementById('nmListenBtn');
  listenBtn.disabled=!window.speechSynthesis;
  listenBtn.onclick=()=>speakName(n);

  document.getElementById('nmShareBtn').onclick=()=>shareName(n);
  document.getElementById('nmCopyBtn').onclick=()=>copyName(n);

  document.getElementById('nmPrevBtn').disabled = n.id<=1;
  document.getElementById('nmNextBtn').disabled = n.id>=NAMES99.length;
  document.getElementById('nmPrevBtn').onclick=()=>{ if(n.id>1) openNameModal(n.id-1); };
  document.getElementById('nmNextBtn').onclick=()=>{ if(n.id<NAMES99.length) openNameModal(n.id+1); };
  document.getElementById('nmNavMid').textContent=`${String(n.id).padStart(2,'0')} / ${NAMES99.length}`;

  markExplored(bmId);
  nameModalEl.classList.add('open');
  document.body.style.overflow='hidden';
  setTimeout(()=>document.getElementById('nmCloseBtn').focus(),50);
}
function closeNameModal(){
  nameModalEl.classList.remove('open');
  document.body.style.overflow='';
  if(window.speechSynthesis) window.speechSynthesis.cancel();
}
document.getElementById('nmCloseBtn').addEventListener('click',closeNameModal);
nameModalEl.addEventListener('click',e=>{ if(e.target===nameModalEl) closeNameModal(); });
document.addEventListener('keydown',e=>{
  if(!nameModalEl.classList.contains('open')) return;
  if(e.key==='Escape') closeNameModal();
  if(e.key==='ArrowLeft' && !document.getElementById('nmPrevBtn').disabled) openNameModal(nmCurrentId-1);
  if(e.key==='ArrowRight' && !document.getElementById('nmNextBtn').disabled) openNameModal(nmCurrentId+1);
  if(e.key==='Tab'){
    const focusables=nameModalEl.querySelectorAll('button:not(:disabled)');
    const first=focusables[0], last=focusables[focusables.length-1];
    if(e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); }
  }
});

/* ---------- names knowledge quiz ---------- */
const namesQuizBox=document.getElementById('namesQuizBox');
let namesQuizQuestions=[], namesQuizIdx=0, namesQuizScore=0, namesQuizAnswered=false;
function shuffle(arr){ const a=arr.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function buildNamesQuiz(){
  const pool=shuffle(NAMES99).slice(0,10);
  const types=['meaningToName','nameToMeaning','arToTr','bnToName','enToName'];
  namesQuizQuestions=pool.map((n,i)=>{
    const type=types[i%types.length];
    const distractors=shuffle(NAMES99.filter(x=>x.id!==n.id)).slice(0,3);
    let q,opts,answer;
    if(type==='meaningToName'){
      q=`"${n.en}" — this means which name?`;
      opts=shuffle([n,...distractors]).map(x=>x.tr); answer=n.tr;
    } else if(type==='nameToMeaning'){
      q=`"${n.tr}" এর অর্থ কী?`;
      opts=shuffle([n,...distractors]).map(x=>x.bn); answer=n.bn;
    } else if(type==='arToTr'){
      q=`${n.ar} — এর transliteration কোনটি?`;
      opts=shuffle([n,...distractors]).map(x=>x.tr); answer=n.tr;
    } else if(type==='bnToName'){
      q=`"${n.bn}" — বাংলা অর্থটি কোন নামের?`;
      opts=shuffle([n,...distractors]).map(x=>x.tr); answer=n.tr;
    } else {
      q=`What does "${n.tr}" mean?`;
      opts=shuffle([n,...distractors]).map(x=>x.en); answer=n.en;
    }
    return {q,opts,answer};
  });
}
function renderNamesQuiz(){
  if(namesQuizIdx>=namesQuizQuestions.length){
    namesQuizBox.innerHTML=`<div class="quiz-result">
      <div class="eyebrow" style="justify-content:center;">Quiz Complete</div>
      <div class="big">${namesQuizScore} / ${namesQuizQuestions.length}</div>
      <p style="color:var(--text-dim);margin:14px 0 26px;">${namesQuizScore===namesQuizQuestions.length?'চমৎকার! সব সঠিক উত্তর দিয়েছেন <svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 13.4 9.6 21 12 13.4 14.4 12 22 10.6 14.4 3 12 10.6 9.6Z"/></svg>':'ভালো চেষ্টা! আবার চেষ্টা করুন।'}</p>
      <button class="btn btn-primary" id="namesQuizRestartBtn"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 12a8 8 0 0 1 13.6-5.7M20 12a8 8 0 0 1-13.6 5.7'/><path d='M17 4v4h-4M7 20v-4h4'/></svg> Restart Quiz</button>
    </div>`;
    document.getElementById('namesQuizRestartBtn').addEventListener('click',()=>{ buildNamesQuiz(); namesQuizIdx=0; namesQuizScore=0; renderNamesQuiz(); });
    return;
  }
  namesQuizAnswered=false;
  const item=namesQuizQuestions[namesQuizIdx];
  namesQuizBox.innerHTML=`
    <div class="quiz-meta"><span>Question ${namesQuizIdx+1} / ${namesQuizQuestions.length}</span><span>Score: ${namesQuizScore}</span></div>
    <div class="quiz-progress"><div class="quiz-progress-fg" style="width:${(namesQuizIdx/namesQuizQuestions.length)*100}%"></div></div>
    <div class="quiz-q">${item.q}</div>
    <div class="quiz-opts">${item.opts.map(o=>`<button class="quiz-opt" data-opt="${o.replace(/"/g,'&quot;')}">${o}</button>`).join('')}</div>
  `;
  namesQuizBox.querySelectorAll('.quiz-opt').forEach(btn=>{
    btn.addEventListener('click',()=>{
      if(namesQuizAnswered) return;
      namesQuizAnswered=true;
      const chosen=btn.dataset.opt;
      namesQuizBox.querySelectorAll('.quiz-opt').forEach(b=>{
        if(b.dataset.opt===item.answer) b.classList.add('correct');
        else if(b.dataset.opt===chosen) b.classList.add('wrong');
      });
      if(chosen===item.answer) namesQuizScore++;
      setTimeout(()=>{ namesQuizIdx++; renderNamesQuiz(); },1100);
    });
  });
}
document.getElementById('namesQuizLaunchBtn').addEventListener('click',()=>{
  const box=document.getElementById('namesQuizBox');
  const nowHidden=box.classList.contains('hidden');
  if(nowHidden){
    box.classList.remove('hidden');
    buildNamesQuiz(); namesQuizIdx=0; namesQuizScore=0; renderNamesQuiz();
    box.scrollIntoView({behavior:'smooth',block:'center'});
  } else {
    box.classList.add('hidden');
  }
});

/* ---------- init ---------- */
renderNamesFilterPills();
renderNameOfDay();
renderNamesGrid();
updateNamesProgress();

/* ============================================================
   ISLAMIC QUIZ ARENA — ENGINE
   Sections: storage, stats/xp/level, question engine, views,
   render functions. All quiz DOM lives inside #quizBox so the
   rest of the site (nav, other sections, language/theme system)
   is completely untouched.
=============================================================== */
(function(){
const qaBox=document.getElementById('quizBox');
const qaLive=document.getElementById('quizLive');
function qaAnnounce(msg){ if(qaLive) qaLive.textContent=msg; }

/* ---------- storage helpers ---------- */
function qaGet(key,fallback){ try{ const v=localStorage.getItem(key); return v?JSON.parse(v):fallback; }catch(e){ return fallback; } }
function qaSet(key,val){ try{ localStorage.setItem(key,JSON.stringify(val)); }catch(e){ /* session-only fallback */ } }

const DEFAULT_PROGRESS={
  xp:0, totalQuizzes:0, questionsAnswered:0, correctAnswers:0,
  bestScore:0, hasPerfect:false, practicedMistakes:0, dailyDone:0,
  categoryDone:{}, categoryStats:{} /* {cat:{correct,total}} */
};
let progress=Object.assign({},DEFAULT_PROGRESS,qaGet('loi_quiz_progress',{}));
let history=qaGet('loi_quiz_history',[]);
let unlocked=qaGet('loi_quiz_achievements',[]);
let streak=qaGet('loi_quiz_streak',{current:0,longest:0,lastDate:null,days:{}});
let reports=qaGet('loi_quiz_reports',[]);

document.addEventListener('loi:data',()=>{
  progress=Object.assign({},DEFAULT_PROGRESS,{categoryDone:{},categoryStats:{}},qaGet('loi_quiz_progress',{}));
  history=qaGet('loi_quiz_history',[]); unlocked=qaGet('loi_quiz_achievements',[]);
  streak=qaGet('loi_quiz_streak',{current:0,longest:0,lastDate:null,days:{}});
  if(QA.view==='dashboard') renderDashboard();
});
function saveProgress(){ qaSet('loi_quiz_progress',progress); }
function saveHistory(){ history=history.slice(-50); qaSet('loi_quiz_history',history); }
function saveAchievements(){ qaSet('loi_quiz_achievements',unlocked); }
function saveStreak(){ qaSet('loi_quiz_streak',streak); }

/* ---------- level / xp ---------- */
const LEVEL_TITLES=[
  {min:1,title:'বিগিনার'},{min:5,title:'লার্নার'},{min:10,title:'নলেজ সিকার'},
  {min:20,title:'ইসলামিক এক্সপ্লোরার'},{min:30,title:'অ্যাডভান্সড লার্নার'}
];
function levelFromXP(xp){ return Math.max(1,Math.floor(xp/150)+1); }
function levelTitle(lvl){ let t=LEVEL_TITLES[0].title; for(const l of LEVEL_TITLES){ if(lvl>=l.min) t=l.title; } return t; }
function xpIntoLevel(xp){ const lvl=levelFromXP(xp); const base=(lvl-1)*150; return {cur:xp-base,need:150,lvl}; }

/* ---------- date / streak helpers ---------- */
function todayISO(){ return new Date().toISOString().slice(0,10); }
function dayName(d){ return ['রবি','সোম','মঙ্গল','বুধ','বৃহ','শুক্র','শনি'][d.getDay()]; }
function markStreakDay(){
  const t=todayISO();
  if(streak.lastDate===t) return; // already counted today
  const y=new Date(Date.now()-86400000).toISOString().slice(0,10);
  streak.current = (streak.lastDate===y) ? streak.current+1 : 1;
  streak.longest = Math.max(streak.longest,streak.current);
  streak.lastDate=t;
  streak.days=streak.days||{};
  streak.days[t]=true;
  saveStreak();
}

/* ---------- achievements ---------- */
function checkAchievements(){
  const s={
    totalQuizzes:progress.totalQuizzes, questionsAnswered:progress.questionsAnswered,
    categoryDone:progress.categoryDone, hasPerfect:progress.hasPerfect,
    longestStreak:streak.longest, practicedMistakes:progress.practicedMistakes,
    dailyDone:progress.dailyDone
  };
  QUIZ_ACHIEVEMENTS.forEach(a=>{
    if(!unlocked.includes(a.id) && a.check(s)){
      unlocked.push(a.id); saveAchievements();
      showBadgeToast(a);
    }
  });
}
function showBadgeToast(a){
  const el=document.createElement('div');
  el.className='qa-toast-badge';
  el.innerHTML=`${qaIcon(a.icon)}<span><strong>অ্যাচিভমেন্ট আনলক!</strong><br>${a.name}</span>`;
  document.body.appendChild(el);
  requestAnimationFrame(()=>el.classList.add('show'));
  qaAnnounce('নতুন অ্যাচিভমেন্ট আনলক হয়েছে: '+a.name);
  setTimeout(()=>{ el.classList.remove('show'); setTimeout(()=>el.remove(),500); },3200);
}

/* ---------- bookmark (reuses site-wide bookmarks[] + toggleBookmark) ---------- */
function qaBookmarkId(qid){ return 'quizq-'+qid; }

/* ---------- question engine ---------- */
function shuffle(arr){ const a=arr.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function questionsFor(catId,diffId){
  return QUIZ_QUESTIONS.filter(q=>
    (catId==='mixed'||q.category===catId) &&
    (!diffId||diffId==='any'||q.difficulty===diffId)
  );
}
function pickQuestions(catId,diffId,count){
  const pool=shuffle(questionsFor(catId,diffId));
  const chosen=pool.slice(0,Math.min(count,pool.length));
  // shuffle each question's options while tracking the correct answer's new index
  return chosen.map(q=>{
    const order=shuffle(q.opts.map((o,i)=>i));
    return Object.assign({},q,{
      opts:order.map(i=>q.opts[i]),
      a:order.indexOf(q.a)
    });
  });
}
function dailySeedQuestions(){
  // deterministic-ish daily set: rotate starting point by day-of-year
  const doy=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0))/86400000);
  const all=QUIZ_QUESTIONS;
  const rotated=all.slice(doy%all.length).concat(all.slice(0,doy%all.length));
  const chosen=rotated.slice(0,Math.min(5,all.length));
  return chosen.map(q=>Object.assign({},q));
}

/* ---------- state ---------- */
let QA={
  view:'dashboard', category:null, difficulty:'beginner', mode:'learning', timerLen:20,
  questions:[], idx:0, correct:0, wrong:0, answered:false, chosenIdx:null,
  lives:3, mistakes:[], hintUsed:false, fiftyUsed:false, eliminated:[],
  startTime:0, timerHandle:null, timeLeft:0, isDaily:false, isPractice:false,
  perfectBroken:false, fastCount:0, xpEarned:0, dailyResultToday:null
};

function clearTimer(){ if(QA.timerHandle){ clearInterval(QA.timerHandle); QA.timerHandle=null; } }

/* ============ DASHBOARD ============ */
function renderDashboard(){
  clearTimer();
  QA.view='dashboard'; QA.named=false; QA.isDaily=false; QA.isPractice=false;
  const acc = progress.questionsAnswered ? Math.round(progress.correctAnswers/progress.questionsAnswered*100) : 0;
  const dailyDoneToday = streak.lastDate===todayISO();
  qaBox.innerHTML=`
  <div class="qa-view">
    <div class="qa-stats reveal in">
      <div class="glass qa-stat"><div class="n">${progress.totalQuizzes}</div><div class="l">মোট কুইজ</div></div>
      <div class="glass qa-stat"><div class="n">${progress.questionsAnswered}</div><div class="l">উত্তরকৃত প্রশ্ন</div></div>
      <div class="glass qa-stat"><div class="n">${acc}%</div><div class="l">নির্ভুলতা</div></div>
      <div class="glass qa-stat"><div class="n">${progress.bestScore}%</div><div class="l">সেরা স্কোর</div></div>
      <div class="glass qa-stat"><div class="n">${progress.xp}</div><div class="l">XP</div></div>
      <div class="glass qa-stat"><div class="n">${qaIcon('flame')} ${streak.current}</div><div class="l">দিনের স্ট্রিক</div></div>
    </div>

    <div class="glass qa-daily">
      <div class="qa-icon">${qaIcon('moon')}</div>
      <div class="qa-daily-text">
        <h4>আজকের ডেইলি চ্যালেঞ্জ</h4>
        <p>${dailyDoneToday?'আজকের চ্যালেঞ্জ সম্পন্ন হয়েছে — আগামীকাল আবার চেষ্টা করুন!':'৫টি প্রশ্ন • প্রতিদিন নতুন — আপনার স্ট্রিক বজায় রাখুন'}</p>
      </div>
      <button class="btn ${dailyDoneToday?'btn-ghost':'btn-primary'}" id="qaDailyBtn" ${dailyDoneToday?'disabled':''}>
        ${dailyDoneToday? 'সম্পন্ন হয়েছে ✓' : 'আজকের চ্যালেঞ্জ শুরু করুন →'}
      </button>
    </div>

    <h3 class="qa-h2">আপনার বিষয় বেছে নিন <small>যাচাইকৃত প্রশ্নভান্ডার থেকে শিখুন</small></h3>
    <div class="qa-cats">${QUIZ_CATEGORIES.map(catCardHTML).join('')}</div>

    <div class="qa-startbar" style="margin-bottom:10px;">
      <button class="btn btn-ghost" id="qaHistoryBtn">${qaIcon('history')} কুইজ হিস্টোরি</button>
      <button class="btn btn-ghost" id="qaBadgesBtn">${qaIcon('trophy')} আমার ব্যাজ</button>
      <button class="btn btn-ghost" id="qaProgressBtn">${qaIcon('chart')} আমার অগ্রগতি</button>
    </div>
  </div>`;

  document.getElementById('qaDailyBtn').addEventListener('click',()=>{ if(!dailyDoneToday) startDaily(); });
  document.getElementById('qaHistoryBtn').addEventListener('click',renderHistoryView);
  document.getElementById('qaBadgesBtn').addEventListener('click',renderBadgesView);
  document.getElementById('qaProgressBtn').addEventListener('click',renderProgressView);
  qaBox.querySelectorAll('.qa-cat').forEach(el=>{
    el.addEventListener('click',()=>{
      const cat=QUIZ_CATEGORIES.find(c=>c.id===el.dataset.id);
      if(cat.soon){ if(cat.link) LOIPages.show(cat.link); showToast(cat.link?'এই বিভাগের কুইজ অন্য সেকশনে উপলব্ধ':'এই বিভাগ শীঘ্রই আসছে'); return; }
      renderSetupView(cat.id); toQuizTop();
    });
  });
}
function catCardHTML(c){
  const qs=questionsFor(c.id,null);
  const total=qs.length;
  const doneStat=progress.categoryStats[c.id];
  const pct = doneStat && doneStat.total ? Math.round(doneStat.correct/doneStat.total*100) : 0;
  return `<button class="glass qa-cat ${c.soon?'locked':''}" data-id="${c.id}" ${c.soon?'':''}>
    <div class="qa-cat-top">
      <div class="qa-icon">${qaIcon(c.icon)}</div>
      <h4>${c.name}</h4>
    </div>
    <p>${c.desc}</p>
    ${c.soon?`<span class="qa-soon">${c.link?'অন্য বিভাগে উপলব্ধ':'শীঘ্রই আসছে'}</span>`:`
      <div class="qa-cat-meta"><span>${total} প্রশ্ন</span><span>অগ্রগতি: ${pct}%</span></div>
      <div class="qa-cat-bar"><div class="qa-cat-bar-fg" style="width:${pct}%"></div></div>
    `}
  </button>`;
}

/* ============ SETUP (difficulty + mode) ============ */
function renderSetupView(catId){
  QA.view='setup'; QA.category=catId;
  const cat=QUIZ_CATEGORIES.find(c=>c.id===catId);
  qaBox.innerHTML=`
  <div class="qa-view">
    <a href="#" class="qa-back" id="qaBackDash">${qaIcon('arrowleft')} ড্যাশবোর্ডে ফিরুন</a>
    <h3 class="qa-h2">${cat.name} <small>${cat.desc}</small></h3>

    <div class="qa-h2" style="font-size:1rem;">অসুবিধার স্তর</div>
    <div class="qa-chip-row" id="qaDiffRow">
      ${QUIZ_DIFFICULTIES.map(d=>{
        const has=questionsFor(catId,d.id).length>0;
        return `<button class="qa-chip ${d.id===QA.difficulty?'active':''} ${has?'':'disabled'}" data-id="${d.id}" ${has?'':'disabled'}>
          <span class="qa-dot ${d.id}"></span> ${d.name} ${has?'':'(শীঘ্রই)'}
        </button>`;
      }).join('')}
    </div>

    <div class="qa-h2" style="font-size:1rem;">কুইজ মোড</div>
    <div class="qa-modes" id="qaModeRow">
      ${QUIZ_MODES.map(m=>`
        <button class="glass qa-mode ${m.id===QA.mode?'active':''}" data-id="${m.id}">
          ${qaIcon(m.icon)}
          <h5>${m.name}</h5>
          <p>${m.desc}</p>
        </button>`).join('')}
    </div>

    <div id="qaTimerChoice" style="display:${QA.mode==='timed'?'flex':'none'};gap:10px;margin-bottom:26px;justify-content:center;">
      ${[10,20,30].map(s=>`<button class="qa-chip ${s===QA.timerLen?'active':''}" data-t="${s}">${s} সেকেন্ড</button>`).join('')}
    </div>

    <div class="qa-startbar">
      <button class="btn btn-primary" id="qaStartBtn">${qaIcon('bolt')} কুইজ শুরু করুন</button>
    </div>
  </div>`;

  document.getElementById('qaBackDash').addEventListener('click',e=>{e.preventDefault();renderDashboard();});
  qaBox.querySelectorAll('#qaDiffRow .qa-chip').forEach(b=>b.addEventListener('click',()=>{
    if(b.disabled) return;
    QA.difficulty=b.dataset.id; renderSetupView(catId);
  }));
  qaBox.querySelectorAll('#qaModeRow .qa-mode').forEach(b=>b.addEventListener('click',()=>{
    QA.mode=b.dataset.id; renderSetupView(catId);
  }));
  qaBox.querySelectorAll('#qaTimerChoice .qa-chip').forEach(b=>b.addEventListener('click',()=>{
    QA.timerLen=+b.dataset.t; renderSetupView(catId);
  }));
  document.getElementById('qaStartBtn').addEventListener('click',()=>startQuiz());
}

/* ============ START / RUN ============ */
const QUIZ_CAT_AR={quran:'القرآن الكريم',seerah:'السيرة النبوية',knowledge:'المعرفة الإسلامية',ramadan:'رمضان',mixed:'تحدٍ منوّع',hadith:'الحديث',history:'التاريخ الإسلامي',sahabah:'الصحابة',dua:'الدعاء والسنة'};
function toQuizTop(){ if(window.LOIPages&&LOIPages.current()==='quiz') qaBox.scrollIntoView({block:'start',behavior:'instant'}); }
function quizCatName(){ const c=QUIZ_CATEGORIES.find(c=>c.id===QA.category); return QA.isDaily?LOI.pick('আজকের চ্যালেঞ্জ','Daily challenge','تحدي اليوم'):c?LOI.pick(c.name,c.en,QUIZ_CAT_AR[c.id]||c.en):LOI.pick('মিশ্র চ্যালেঞ্জ','Mixed challenge','تحدٍ منوّع'); }
function startQuiz(customQuestions){
  // The name for the badge comes first; practising mistakes needs no badge.
  if(!QA.isPractice && !QA.named){
    LOIQuizBadge.ask(qaBox,quizCatName(),name=>{ QA.name=name; QA.named=true; startQuiz(customQuestions); toQuizTop(); },()=>{ renderDashboard(); toQuizTop(); });
    toQuizTop();
    return;
  }
  const count = QA.mode==='speed' ? 10 : QA.mode==='survival' ? 12 : QA.mode==='perfect' ? 8 : 10;
  const qs = customQuestions || pickQuestions(QA.category,QA.difficulty,count);
  if(!qs.length){
    qaBox.innerHTML=`<div class="qa-view qa-empty">${qaIcon('book2')}<p>এই মুহূর্তে এই বিভাগে কোনো প্রশ্ন উপলব্ধ নেই। অনুগ্রহ করে পরে আবার চেষ্টা করুন।</p>
    <button class="btn btn-ghost" id="qaBackEmpty" style="margin-top:16px;">ড্যাশবোর্ডে ফিরুন</button></div>`;
    document.getElementById('qaBackEmpty').addEventListener('click',()=>{ renderDashboard(); toQuizTop(); });
    toQuizTop();
    return;
  }
  QA.questions=qs; QA.idx=0; QA.correct=0; QA.wrong=0; QA.mistakes=[];
  QA.lives=3; QA.perfectBroken=false; QA.fastCount=0; QA.xpEarned=0;
  QA.startTime=Date.now(); QA.isPractice=!!customQuestions && QA.isPractice;
  loadQuestion();
}
function startDaily(){
  QA.category='mixed'; QA.mode='learning'; QA.isDaily=true;
  startQuiz(dailySeedQuestions());
}
function practiceWrongAnswers(mistakeIds){
  const qs=QUIZ_QUESTIONS.filter(q=>mistakeIds.includes(q.id)).map(q=>{
    const order=shuffle(q.opts.map((o,i)=>i));
    return Object.assign({},q,{opts:order.map(i=>q.opts[i]),a:order.indexOf(q.a)});
  });
  QA.mode='learning'; QA.isPractice=true; QA.isDaily=false;
  progress.practicedMistakes=(progress.practicedMistakes||0)+1; saveProgress();
  startQuiz(qs);
}

/* ============ QUESTION VIEW ============ */
function loadQuestion(){
  QA.view='question'; QA.answered=false; QA.chosenIdx=null;
  QA.hintUsed=false; QA.fiftyUsed=false; QA.eliminated=[];
  clearTimer();
  const item=QA.questions[QA.idx];
  const cat=QUIZ_CATEGORIES.find(c=>c.id===item.category);
  const diff=QUIZ_DIFFICULTIES.find(d=>d.id===item.difficulty);
  const total=QA.questions.length;
  const timed = QA.mode==='timed' || QA.mode==='speed';
  QA.timeLeft = QA.mode==='speed' ? 10 : QA.timerLen;

  qaBox.innerHTML=`
  <div class="qa-view">
    <div class="qa-qtop">
      <div class="qa-qtags">
        <span class="qa-chip" style="cursor:default;"><span class="qa-dot ${item.difficulty}"></span> ${cat?cat.name:'মিশ্র'} • ${diff?diff.name:''}</span>
        ${QA.mode==='survival'?`<div class="qa-lives" aria-label="জীবন">${[0,1,2].map(i=>`<span class="${i<QA.lives?'':'lost'}">${qaIcon('heart')}</span>`).join('')}</div>`:''}
      </div>
      ${timed?`<div class="qa-timer" id="qaTimerEl">${qaIcon('clock')} <span id="qaTimerNum">${QA.timeLeft}</span>s</div>`:''}
    </div>
    <div class="quiz-meta"><span>প্রশ্ন ${QA.idx+1} / ${total}</span><span>সঠিক: ${QA.correct}</span></div>
    <div class="quiz-progress"><div class="quiz-progress-fg" style="width:${(QA.idx/total)*100}%"></div></div>
    <div class="quiz-q">${item.q}</div>
    <div class="quiz-opts" id="qaOpts">${item.opts.map((o,i)=>`
      <button class="quiz-opt" data-i="${i}" aria-label="অপশন ${String.fromCharCode(65+i)}: ${o}">
        <span class="qo-letter">${String.fromCharCode(65+i)}</span><span>${o}</span>
      </button>`).join('')}</div>
    <div class="qa-toolrow">
      <button class="qa-tool" id="qaHintBtn">${qaIcon('star')} হিন্ট</button>
      <button class="qa-tool" id="qaFiftyBtn">৫০/৫০</button>
      <button class="qa-tool ${isBookmarked(qaBookmarkId(item.id))?'saved':''}" id="qaBookmarkBtn">${qaIcon('bookmark')} সেভ</button>
      <button class="qa-tool" id="qaReportBtn">${qaIcon('flag')} রিপোর্ট</button>
    </div>
    <div id="qaHintArea"></div>
    <div id="qaExplainArea"></div>
  </div>`;

  qaBox.querySelectorAll('#qaOpts .quiz-opt').forEach(btn=>{
    btn.addEventListener('click',()=>selectAnswer(+btn.dataset.i));
  });
  document.getElementById('qaHintBtn').addEventListener('click',useHint);
  document.getElementById('qaFiftyBtn').addEventListener('click',useFifty);
  document.getElementById('qaBookmarkBtn').addEventListener('click',()=>{
    toggleBookmark(qaBookmarkId(item.id));
    document.getElementById('qaBookmarkBtn').classList.toggle('saved');
    showToast(isBookmarked(qaBookmarkId(item.id))?'প্রশ্নটি সংরক্ষিত হয়েছে':'সংরক্ষণ সরানো হয়েছে');
  });
  document.getElementById('qaReportBtn').addEventListener('click',()=>reportQuestion(item.id));

  if(timed) startTimer();
  qaAnnounce('প্রশ্ন '+(QA.idx+1)+' এর '+total);
}

function startTimer(){
  const el=document.getElementById('qaTimerNum');
  const wrap=document.getElementById('qaTimerEl');
  QA.timerHandle=setInterval(()=>{
    QA.timeLeft--;
    if(el) el.textContent=QA.timeLeft;
    if(QA.timeLeft<=5 && wrap) wrap.classList.add('warn');
    if(QA.timeLeft<=0){ clearTimer(); if(!QA.answered) selectAnswer(-1); }
  },1000);
}

function useHint(){
  if(QA.hintUsed) return;
  QA.hintUsed=true;
  const item=QA.questions[QA.idx];
  document.getElementById('qaHintArea').innerHTML=`<div class="qa-hint-box">${qaIcon('star')} <strong>হিন্ট:</strong> ${item.hint||'উত্তরটি প্রশ্নের প্রসঙ্গের সাথে সরাসরি সম্পর্কিত — অপশনগুলো আবার পড়ুন।'}</div>`;
  document.getElementById('qaHintBtn').disabled=true;
}
function useFifty(){
  if(QA.fiftyUsed||QA.answered) return;
  QA.fiftyUsed=true;
  const item=QA.questions[QA.idx];
  const wrongIdxs=shuffle(item.opts.map((o,i)=>i).filter(i=>i!==item.a)).slice(0,2);
  wrongIdxs.forEach(i=>{
    const btn=qaBox.querySelector(`#qaOpts .quiz-opt[data-i="${i}"]`);
    if(btn) btn.classList.add('eliminated');
  });
  QA.eliminated=wrongIdxs;
  document.getElementById('qaFiftyBtn').disabled=true;
}

function selectAnswer(i){
  if(QA.answered) return;
  QA.answered=true;
  clearTimer();
  const item=QA.questions[QA.idx];
  const isCorrect = i===item.a;
  const timeTakenFast = (QA.mode==='speed'||QA.mode==='timed') && QA.timeLeft>=Math.max(0,Math.floor((QA.mode==='speed'?10:QA.timerLen)*0.6));

  qaBox.querySelectorAll('#qaOpts .quiz-opt').forEach(b=>{
    b.disabled=true;
    const bi=+b.dataset.i;
    if(bi===item.a) b.classList.add('correct');
    else if(bi===i) b.classList.add('wrong');
  });
  document.getElementById('qaHintBtn').disabled=true;
  document.getElementById('qaFiftyBtn').disabled=true;

  progress.questionsAnswered++;
  if(!progress.categoryStats[item.category]) progress.categoryStats[item.category]={correct:0,total:0};
  progress.categoryStats[item.category].total++;

  if(isCorrect){
    QA.correct++; progress.correctAnswers++;
    progress.categoryStats[item.category].correct++;
    QA.xpEarned += 10 + (timeTakenFast?5:0);
    if(timeTakenFast) QA.fastCount++;
    qaAnnounce('সঠিক উত্তর!');
  }else{
    QA.wrong++; QA.mistakes.push(item.id);
    QA.perfectBroken=true;
    if(QA.mode==='survival'){ QA.lives--; }
    qaAnnounce('ভুল উত্তর। সঠিক উত্তর দেখানো হচ্ছে।');
  }
  saveProgress();

  document.getElementById('qaExplainArea').innerHTML=`
    <div class="qa-explain">
      <h6>${qaIcon('check')} সঠিক উত্তর</h6>
      <p style="color:var(--text);font-weight:600;">${item.opts[item.a]}</p>
      <h6>${qaIcon('book2')} ব্যাখ্যা</h6>
      <p>${item.explanation||'ব্যাখ্যা এই মুহূর্তে উপলব্ধ নেই।'}</p>
      <h6>${qaIcon('scroll')} সোর্স / রেফারেন্স</h6>
      <p class="src">${item.source||'Reference unavailable — যাচাইকৃত সোর্স পাওয়া যায়নি।'}</p>
    </div>
    <div class="qa-nextbar">
      <button class="btn btn-primary" id="qaNextBtn">${QA.idx+1>=QA.questions.length?'ফলাফল দেখুন':'পরবর্তী প্রশ্ন'} →</button>
    </div>`;
  document.getElementById('qaNextBtn').addEventListener('click',nextQuestion);

  const auto = QA.mode==='speed';
  if(auto) setTimeout(()=>{ if(QA.view==='question') nextQuestion(); },2600);

  if(QA.mode==='survival' && QA.lives<=0){
    setTimeout(()=>finishQuiz(true),1300);
  }else if(QA.mode==='perfect' && QA.perfectBroken){
    setTimeout(()=>finishQuiz(),1300);
  }
}

function nextQuestion(){
  clearTimer();
  if(QA.mode==='survival' && QA.lives<=0) return finishQuiz(true);
  if(QA.mode==='perfect' && QA.perfectBroken) return finishQuiz();
  QA.idx++;
  if(QA.idx>=QA.questions.length) finishQuiz();
  else loadQuestion();
}

/* ============ RESULT ============ */
function finishQuiz(survivalEnded){
  clearTimer();
  QA.view='result';
  const total=QA.questions.length;
  const attempted=QA.correct+QA.wrong;
  const pct = attempted? Math.round(QA.correct/attempted*100) : 0;
  const seconds=Math.round((Date.now()-QA.startTime)/1000);
  const mm=String(Math.floor(seconds/60)).padStart(2,'0'), ss=String(seconds%60).padStart(2,'0');

  QA.xpEarned += 20;
  if(pct===100 && attempted===total){ QA.xpEarned+=50; progress.hasPerfect=true; }
  if(QA.isDaily){ QA.xpEarned+=30; }
  progress.xp += QA.xpEarned;
  progress.totalQuizzes++;
  progress.bestScore=Math.max(progress.bestScore,pct);
  if(!QA.isPractice && QA.category){
    progress.categoryDone[QA.category]=(progress.categoryDone[QA.category]||0)+1;
  }
  if(QA.isDaily){ progress.dailyDone=(progress.dailyDone||0)+1; markStreakDay(); }
  saveProgress(); saveStreak();

  history.push({
    at:Date.now(), date:todayISO(), category:QA.category, difficulty:QA.difficulty, mode:QA.mode,
    score:QA.correct, total, accuracy:pct, time:mm+':'+ss, xp:QA.xpEarned,
    mistakes:QA.mistakes.slice()
  });
  saveHistory();
  checkAchievements();
  const badge=QA.isPractice?null:{name:QA.name,cat:quizCatName(),correct:QA.correct,total,date:Date.now()};
  if(badge) LOIQuizBadge.keep(badge);

  const level=xpIntoLevel(progress.xp);
  let perfLabel='চমৎকার', perfColor='#4caf82';
  if(pct<50){ perfLabel='আরও শেখার সুযোগ আছে'; perfColor='#d19a4a'; }
  else if(pct<75){ perfLabel='ভালো'; perfColor='#4c9baf'; }
  else if(pct<90){ perfLabel='খুব ভালো'; perfColor='#4caf82'; }

  qaBox.innerHTML=`
  <div class="qa-view ${badge?'qb-result':''}">
    ${badge?'<div class="qb-mine" id="qaMyBadge"></div>':''}
    <div class="quiz-result">
      <div class="eyebrow" style="justify-content:center;">কুইজ সম্পন্ন${survivalEnded?' — জীবন শেষ':''}</div>
      <div class="big">${pct}%</div>
      <p style="color:var(--text-dim);">${QA.correct} / ${total} সঠিক</p>
      <span class="qa-level-tag" style="background:color-mix(in srgb, ${perfColor} 20%, transparent);color:${perfColor};border:1px solid ${perfColor};">${perfLabel}</span>
      <p style="color:var(--text-faint);font-size:.85rem;max-width:420px;margin:0 auto 10px;">
        ${pct>=90?'অসাধারণ! আপনার জ্ঞান প্রশংসনীয়।':'প্রতিটি চেষ্টা আপনার জ্ঞানকে আরও মজবুত করে — চালিয়ে যান।'}
      </p>

      <div class="qa-result-grid">
        <div class="qa-result-stat"><div class="n">${QA.correct}</div><div class="l">সঠিক</div></div>
        <div class="qa-result-stat"><div class="n">${QA.wrong}</div><div class="l">ভুল</div></div>
        <div class="qa-result-stat"><div class="n">${mm}:${ss}</div><div class="l">সময়</div></div>
        <div class="qa-result-stat"><div class="n">+${QA.xpEarned}</div><div class="l">অর্জিত XP</div></div>
      </div>
      <p style="font-size:.8rem;color:var(--text-faint);margin-bottom:8px;">লেভেল ${level.lvl} — ${levelTitle(level.lvl)} • ${level.cur}/${level.need} XP পরবর্তী লেভেলে</p>
      <div class="qa-progress-track" style="max-width:320px;margin:0 auto 10px;"><div class="qa-progress-fg" style="width:${Math.round(level.cur/level.need*100)}%"></div></div>
      <p style="font-size:.82rem;color:var(--text-faint);">বর্তমান স্ট্রিক: ${streak.current} দিন</p>

      <div class="qa-actionrow">
        ${QA.mistakes.length?`<button class="btn btn-ghost" id="qaReviewBtn">${qaIcon('x')} ভুলগুলো রিভিউ করুন</button>`:''}
        <button class="btn btn-ghost" id="qaShareBtn">${qaIcon('share')} স্কোর শেয়ার করুন</button>
        <button class="btn btn-ghost" id="qaRetryBtn">${qaIcon('bolt')} আবার শুরু করুন</button>
        <button class="btn btn-ghost" id="qaDashBtn">ড্যাশবোর্ডে ফিরুন</button>
      </div>
    </div>
  </div>`;

  toQuizTop();
  if(badge) LOIQuizBadge.show(document.getElementById('qaMyBadge'),badge);
  if(QA.mistakes.length) document.getElementById('qaReviewBtn').addEventListener('click',()=>renderReviewView(QA.mistakes,total));
  document.getElementById('qaShareBtn').addEventListener('click',()=>shareResult(pct,total));
  document.getElementById('qaRetryBtn').addEventListener('click',()=>{ QA.isDaily=false; QA.isPractice=false; startQuiz(); });
  document.getElementById('qaDashBtn').addEventListener('click',renderDashboard);
  qaAnnounce('কুইজ সম্পন্ন। স্কোর '+pct+' শতাংশ।');
}

async function shareResult(pct,total){
  const cat=QUIZ_CATEGORIES.find(c=>c.id===QA.category);
  const title='Land of Islam — Islamic Quiz Arena';
  const body=`আমি "${cat?cat.name:'মিশ্র চ্যালেঞ্জ'}" বিভাগে ${pct}% স্কোর করেছি (${QA.correct}/${total})! 🕌 আপনিও চেষ্টা করুন।`;
  await loiShare(title, body);
}

function reportQuestion(qid){
  // Same report form as the rest of the site, so the report is really delivered.
  if(window.LOIReport){ const q=QUIZ_QUESTIONS.find(x=>x.id===qid); window.LOIReport.open({contentId:'quiz:'+qid,contentType:'quiz',reference:q?q.q:qid}); return; }
  const reason=prompt('কারণ লিখুন (যেমন: ভুল উত্তর, ভুল রেফারেন্স, অস্পষ্ট প্রশ্ন, বানান ভুল):');
  if(reason===null) return;
  reports.push({qid,reason,date:todayISO()});
  qaSet('loi_quiz_reports',reports);
  showToast('রিপোর্টের জন্য ধন্যবাদ — পর্যালোচনার পর যাচাই করা হবে');
}

/* ============ REVIEW MISTAKES ============ */
function renderReviewView(mistakeIds,total){
  QA.view='review';
  const items=QUIZ_QUESTIONS.filter(q=>mistakeIds.includes(q.id));
  qaBox.innerHTML=`
  <div class="qa-view">
    <a href="#" class="qa-back" id="qaBackR">${qaIcon('arrowleft')} ফিরে যান</a>
    <h3 class="qa-h2">ভুল উত্তরগুলো রিভিউ করুন <small>${items.length} টি প্রশ্ন</small></h3>
    ${items.map(q=>`
      <div class="qa-review-card">
        <div class="qtxt">${q.q}</div>
        <div class="row no">${qaIcon('x')} আপনার উত্তর: ভুল ছিল</div>
        <div class="row ok">${qaIcon('check')} সঠিক উত্তর: ${q.opts[q.a]}</div>
        <p style="font-size:.84rem;color:var(--text-dim);margin-top:8px;">${q.explanation||''}</p>
        <p class="src" style="font-size:.76rem;color:var(--text-faint);font-style:italic;margin-top:4px;">${q.source||'Reference unavailable'}</p>
      </div>`).join('')}
    <div class="qa-startbar">
      <button class="btn btn-primary" id="qaPracticeBtn">${qaIcon('target')} ভুল প্রশ্ন অনুশীলন করুন</button>
      <button class="btn btn-ghost" id="qaBackDash2">ড্যাশবোর্ডে ফিরুন</button>
    </div>
  </div>`;
  document.getElementById('qaBackR').addEventListener('click',e=>{e.preventDefault();renderDashboard();});
  document.getElementById('qaBackDash2').addEventListener('click',renderDashboard);
  document.getElementById('qaPracticeBtn').addEventListener('click',()=>practiceWrongAnswers(mistakeIds));
}

/* ============ HISTORY ============ */
function renderHistoryView(){
  QA.view='history';
  qaBox.innerHTML=`
  <div class="qa-view">
    <a href="#" class="qa-back" id="qaBackH">${qaIcon('arrowleft')} ড্যাশবোর্ডে ফিরুন</a>
    <h3 class="qa-h2">কুইজ হিস্টোরি</h3>
    ${history.length? history.slice().reverse().map((h,idx)=>{
      const cat=QUIZ_CATEGORIES.find(c=>c.id===h.category);
      return `<div class="glass qa-hist-item">
        <div>
          <strong>${cat?cat.name:'মিশ্র চ্যালেঞ্জ'}</strong>
          <div class="meta">${h.date} • ${h.time} • +${h.xp} XP</div>
        </div>
        <div style="display:flex;gap:10px;align-items:center;">
          <span style="font-weight:700;color:var(--gold-300);">${h.accuracy}%</span>
          <span class="meta">${h.score}/${h.total}</span>
          ${h.mistakes&&h.mistakes.length?`<button class="qa-tool" data-mi="${history.length-1-idx}">রিভিউ</button>`:''}
        </div>
      </div>`;
    }).join('') : `<div class="qa-empty">${qaIcon('history')}<p>এখনো কোনো কুইজ সম্পন্ন হয়নি। আজই প্রথম কুইজ শুরু করুন!</p></div>`}
  </div>`;
  document.getElementById('qaBackH').addEventListener('click',e=>{e.preventDefault();renderDashboard();});
  qaBox.querySelectorAll('[data-mi]').forEach(b=>b.addEventListener('click',()=>{
    const h=history[+b.dataset.mi];
    renderReviewView(h.mistakes,h.total);
  }));
}

/* ============ BADGES ============ */
function renderBadgesView(){
  QA.view='badges';
  qaBox.innerHTML=`
  <div class="qa-view">
    <a href="#" class="qa-back" id="qaBackB">${qaIcon('arrowleft')} ড্যাশবোর্ডে ফিরুন</a>
    <div id="qaShelf"></div>
    <h3 class="qa-h2" style="margin-top:40px;">অ্যাচিভমেন্ট</h3>
    <div class="qa-badges">
      ${QUIZ_ACHIEVEMENTS.map(a=>{
        const got=unlocked.includes(a.id);
        return `<div class="glass qa-badge ${got?'':'locked'}">
          <div class="qa-icon">${qaIcon(a.icon)}</div>
          <h6>${a.name}</h6>
          <p>${a.desc}</p>
        </div>`;
      }).join('')}
    </div>
  </div>`;
  LOIQuizBadge.shelf(document.getElementById('qaShelf'));
  document.getElementById('qaBackB').addEventListener('click',e=>{e.preventDefault();renderDashboard();});
}

/* ============ PROGRESS ============ */
function renderProgressView(){
  QA.view='progress';
  const acc=progress.questionsAnswered? Math.round(progress.correctAnswers/progress.questionsAnswered*100):0;
  const cats=QUIZ_CATEGORIES.filter(c=>!c.soon);
  const week=[];
  for(let i=6;i>=0;i--){
    const d=new Date(Date.now()-i*86400000);
    const iso=d.toISOString().slice(0,10);
    week.push({label:dayName(d),done:!!(streak.days&&streak.days[iso])});
  }
  qaBox.innerHTML=`
  <div class="qa-view">
    <a href="#" class="qa-back" id="qaBackP">${qaIcon('arrowleft')} ড্যাশবোর্ডে ফিরুন</a>
    <h3 class="qa-h2">আমার কুইজ অগ্রগতি</h3>
    <div class="qa-stats" style="grid-template-columns:repeat(4,1fr);">
      <div class="glass qa-stat"><div class="n">${progress.questionsAnswered}</div><div class="l">মোট প্রশ্ন</div></div>
      <div class="glass qa-stat"><div class="n">${progress.correctAnswers}</div><div class="l">সঠিক</div></div>
      <div class="glass qa-stat"><div class="n">${acc}%</div><div class="l">নির্ভুলতা</div></div>
      <div class="glass qa-stat"><div class="n">${progress.xp}</div><div class="l">মোট XP</div></div>
    </div>
    <h4 class="qa-h2" style="font-size:1rem;">বিভাগভিত্তিক অগ্রগতি</h4>
    <div class="glass" style="padding:22px;margin-bottom:30px;">
      <div class="qa-progress-list">
        ${cats.map(c=>{
          const st=progress.categoryStats[c.id];
          const pct=st&&st.total? Math.round(st.correct/st.total*100):0;
          return `<div class="qa-progress-row"><div class="top"><span>${c.name}</span><span>${pct}%</span></div>
            <div class="qa-progress-track"><div class="qa-progress-fg" style="width:${pct}%"></div></div></div>`;
        }).join('')}
      </div>
    </div>
    <h4 class="qa-h2" style="font-size:1rem;">সাপ্তাহিক কার্যক্রম</h4>
    <div class="glass" style="padding:22px;text-align:center;">
      <div class="qa-week">${week.map(w=>`<div class="qa-day ${w.done?'done':''}">${w.label}</div>`).join('')}</div>
      <p style="margin-top:14px;font-size:.82rem;color:var(--text-faint);">সর্বোচ্চ স্ট্রিক: ${streak.longest} দিন</p>
    </div>
  </div>`;
  document.getElementById('qaBackP').addEventListener('click',e=>{e.preventDefault();renderDashboard();});
}

/* ---------- numbers in the visitor's own digits ---------- */
function localDigits(root){ if(!window.LOI||LOI.lang()==='en') return; const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT); let n; while((n=w.nextNode())){ if(/[0-9]/.test(n.nodeValue)) n.nodeValue=LOI.digits(n.nodeValue); } }
new MutationObserver(()=>localDigits(qaBox)).observe(qaBox,{childList:true,subtree:true,characterData:true});
/* ---------- boot ---------- */
renderDashboard();
window.qaRenderDashboard=renderDashboard; // exposed in case another section wants to jump here
})();

/* ---------- TASBIH ---------- */
let tCount=0, tTarget=99, tSessions=0, tTotal=0, soundOn=true, vibrateOn=true;
try{
  const s=JSON.parse(localStorage.getItem('loi_tasbih')||'{}');
  tTotal=s.total||0; tSessions=s.sessions||0;
}catch(e){}
document.getElementById('statTotal').textContent=tTotal;
document.getElementById('statSessions').textContent=tSessions;
const ringFg=document.getElementById('ringFg');
const CIRC=565.5;
function updateRing(){
  const pct=Math.min(tCount/tTarget,1);
  ringFg.style.strokeDashoffset=CIRC-CIRC*pct;
}
document.addEventListener('loi:data',()=>{
  let s={}; try{ s=JSON.parse(localStorage.getItem('loi_tasbih')||'{}'); }catch(e){}
  tTotal=s.total||0; tSessions=s.sessions||0;
  document.getElementById('statTotal').textContent=tTotal; document.getElementById('statSessions').textContent=tSessions;
});
function saveTasbih(){ try{localStorage.setItem('loi_tasbih',JSON.stringify({total:tTotal,sessions:tSessions}));}catch(e){} }
document.getElementById('tasbihBtn').addEventListener('click',()=>{
  tCount++; tTotal++;
  document.getElementById('tasbihCount').textContent=String(tCount).padStart(3,'0');
  document.getElementById('statTotal').textContent=tTotal;
  updateRing();
  if(vibrateOn && navigator.vibrate) navigator.vibrate(12);
  if(soundOn) playClick();
  if(tCount===tTarget){
    tSessions++; document.getElementById('statSessions').textContent=tSessions;
    saveTasbih();
    showToast(t('goal_completed')+' ('+tTarget+')');
    ringFg.style.transition='stroke-dashoffset .3s ease, filter .3s ease';
    ringFg.style.filter='drop-shadow(0 0 10px var(--gold-500))';
    setTimeout(()=>ringFg.style.filter='none',900);
  } else saveTasbih();
});
document.getElementById('tasbihReset').addEventListener('click',()=>{
  tCount=0; document.getElementById('tasbihCount').textContent='000'; updateRing();
  showToast(t('count_reset'));
});
document.querySelectorAll('.tctrl[data-target]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.tctrl[data-target]').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    tTarget=+btn.dataset.target;
    document.getElementById('statTarget').textContent=tTarget;
    tCount=0;document.getElementById('tasbihCount').textContent='000';updateRing();
  });
});
document.getElementById('soundToggle').addEventListener('click',function(){
  soundOn=!soundOn; this.classList.toggle('active',soundOn); showToast(soundOn?t('toggle_sound_on'):t('toggle_sound_off'));
});
document.getElementById('vibrateToggle').addEventListener('click',function(){
  vibrateOn=!vibrateOn; this.classList.toggle('active',vibrateOn); showToast(vibrateOn?t('toggle_vibrate_on'):t('toggle_vibrate_off'));
});
let actx;
function playClick(){
  try{
    actx=actx||new (window.AudioContext||window.webkitAudioContext)();
    const o=actx.createOscillator(), g=actx.createGain();
    o.type='sine'; o.frequency.value=740;
    g.gain.setValueAtTime(0.06,actx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001,actx.currentTime+0.12);
    o.connect(g); g.connect(actx.destination);
    o.start(); o.stop(actx.currentTime+0.12);
  }catch(e){}
}
updateRing();

/* ---------- GLOBAL SEARCH ---------- */
const searchModal=document.getElementById('searchModal');
const searchInput=document.getElementById('globalSearchInput');
document.getElementById('searchBtn').addEventListener('click',()=>{searchModal.classList.add('open');setTimeout(()=>searchInput.focus(),100);});
document.getElementById('closeSearch').addEventListener('click',()=>searchModal.classList.remove('open'));
searchModal.addEventListener('click',e=>{if(e.target===searchModal)searchModal.classList.remove('open');});
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();searchModal.classList.add('open');setTimeout(()=>searchInput.focus(),100);}
  if(e.key==='Escape')searchModal.classList.remove('open');
});

function buildSearchIndex(){
  const idx=[];
  if(window.LOI_ROUTES&&window.LOI) Object.keys(LOI_ROUTES).forEach(r=>{ const o=LOI_ROUTES[r]; idx.push({type:LOI.pick('পাতা','Page','صفحة'),title:LOI.pick(...o.name),sub:LOI.pick(...o.title),target:'#'+r,action:()=>LOIPages.go(r)}); });
  SURAHS.forEach(s=>idx.push({type:t('type_quran'),title:surahDisplayName(s)+' ('+surahSecondaryName(s)+')',sub:LMap(I18N_SURAH_TAG,s.tag)+' • '+s.ayahs+' '+t('ayah_suffix'),target:'#quran',action:()=>{currentSurah=s;renderSurahList();renderReader();}}));
  HADITH_REFS.forEach(h=>idx.push({type:t('type_hadith'),title:LMap(I18N_HADITH_CATS,h.cat)+' '+t('related_hadith_suffix'),sub:LMap(I18N_HADITH_LABELS,h.label),target:'#hadith',action:()=>{hadithFilter=h.cat;renderHadithPills();renderHadithGrid();}}));
  DUA_CATS.forEach(c=>idx.push({type:t('type_dua'),title:duaCatName(c),sub:t('dua_sub'),target:'#dua',action:()=>{duaFilter=c;setDuaQuery('');renderDuaPills();renderDuaGrid();}}));
  (window.LOI_DUAS||[]).forEach(d=>idx.push({type:t('type_dua'),title:LANG==='en'?d[3]:d[2],sub:LANG==='en'?d[8]:d[7],target:'#dua',action:()=>openDua(d[0])}));
  HISTORY.forEach((h,hidx)=>{ const hh=historyLocalized(h,hidx); idx.push({type:t('type_history'),title:hh.title,sub:hh.year,target:'#history'}); });
  PROPHETS.forEach(p=>idx.push({type:t('type_prophet'),title:p.name,sub:prophetField(p,'role'),target:'#prophets',action:()=>openProphetModal(p.id)}));
  KNOWLEDGE_CATS.forEach(k=>idx.push({type:t('type_knowledge'),title:kCatField(k,'title'),sub:kCatField(k,'desc'),target:'#knowledge',action:()=>kGo('category',k.key)}));
  KNOWLEDGE_ARTICLES.forEach(a=>idx.push({type:t('type_knowledge_article'),title:kArticleField(a,'title'),sub:kArticleField(a,'summary'),target:'#knowledge',action:()=>kGo('article',a.catKey,a.id)}));
  NAMES99.forEach(n=>idx.push({type:t('type_names99'),title:n.tr,sub:n.ar+' — '+nameMeaning(n),target:'#names',action:()=>openNameModal(n.id)}));
  return idx;
}
let SEARCH_INDEX=buildSearchIndex();
function highlight(text,q){
  if(!q) return text;
  const re=new RegExp('('+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig');
  return text.replace(re,'<mark>$1</mark>');
}
/* Single duas join the search once it is used */
searchInput.addEventListener('focus',()=>{ loadDuas().then(()=>{ SEARCH_INDEX=window.buildSearchIndex(); }).catch(()=>{}); },{once:true});
searchInput.addEventListener('input',()=>{
  const q=searchInput.value.trim();
  const results=document.getElementById('searchResults');
  if(!q){results.innerHTML='<div class="search-empty">'+t('search_start_typing')+'</div>';return;}
  const matches=SEARCH_INDEX.filter(it=>(it.title+it.sub).toLowerCase().includes(q.toLowerCase())).slice(0,20);
  if(!matches.length){results.innerHTML='<div class="search-empty">'+t('search_no_results')+'</div>';return;}
  results.innerHTML=matches.map(m=>`
    <div class="search-result" data-target="${m.target}">
      <span class="badge">${m.type}</span>
      <strong>${highlight(m.title,q)}</strong>
      <span style="color:var(--text-faint);font-size:.8rem;">${highlight(m.sub,q)}</span>
    </div>`).join('');
  results.querySelectorAll('.search-result').forEach((el,i)=>{
    el.addEventListener('click',()=>{
      if(matches[i].action) matches[i].action();
      LOIPages.show(matches[i].target);
      searchModal.classList.remove('open');
    });
  });
});

/* ---------- CONTACT: WhatsApp click-to-chat (no backend, no storage) ---------- */
// [WA-UPGRADE] Single source of truth for the destination WhatsApp number.
// Reused everywhere below instead of hardcoding the digits again.
// The number is not in the repository. The build writes it to assets/js/env.js
// from the WHATSAPP_NUMBER environment variable.
const WHATSAPP_NUMBER=(window.LOI_ENV && window.LOI_ENV.WHATSAPP_NUMBER) || '';

// [WA-UPGRADE] Simple, forgiving email validation (covers the vast majority
// of real-world addresses without being overly strict).
function isValidEmail(value){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

// [WA-UPGRADE] Strip characters that could break the WhatsApp URL or be used
// for basic injection, while leaving normal punctuation/typing untouched.
function sanitizeContactField(value){
  return String(value || '')
    .replace(/[\r\n]+/g,' ')   // collapse newlines inside single-line fields
    .replace(/[<>]/g,'')       // drop angle brackets
    .trim();
}

// Without a WhatsApp number the message is kept in the site's database (content_reports).
async function sendContactToSite(name,email,message){
  const form=document.getElementById('contactForm'), btn=form.querySelector('button');
  const say=(bn,en,ar)=>showToast(LANG==='bn'?bn:LANG==='ar'?ar:en);
  btn.disabled=true;
  try{
    const session=await LOISupabase.getSession();
    await LOISupabase.insertReport({ reporter_id:session?session.user.id:null, contact_email:email, content_type:'contact', report_type:'other', description:(name+'\n\n'+message).slice(0,5000), page_url:location.href });
    form.reset();
    say('আপনার বার্তা পৌঁছেছে। ধন্যবাদ।','Your message has been received. Thank you.','وصلتنا رسالتك. شكرًا لك.');
  }catch(err){ say('বার্তা পাঠানো যায়নি। কিছুক্ষণ পর আবার চেষ্টা করুন।','The message could not be sent. Please try again later.','تعذّر إرسال الرسالة. أعد المحاولة لاحقًا.'); }
  btn.disabled=false;
}
function handleContactSubmit(e){
  e.preventDefault();

  // [WA-UPGRADE] Existing fields only — this form has Name, Email and
  // Message; no Phone/Subject inputs exist in the markup, so none are
  // fabricated here.
  const nameEl=document.getElementById('contactName');
  const emailEl=document.getElementById('contactEmail');
  const msgEl=document.getElementById('contactMsg');

  const name=sanitizeContactField(nameEl ? nameEl.value : '');
  const email=sanitizeContactField(emailEl ? emailEl.value : '');
  // Message is multi-line, so newlines are preserved (only trimmed).
  const message=String(msgEl ? msgEl.value : '').trim();

  // [WA-UPGRADE] Validation — Name required, Email required + valid format,
  // Message required. Reuses the existing showToast() UI + i18n via t().
  if(!name){
    showToast(t('contact_empty_name'));
    nameEl && nameEl.focus();
    return;
  }
  if(!email || !isValidEmail(email)){
    showToast(t('contact_invalid_email'));
    emailEl && emailEl.focus();
    return;
  }
  if(!message){
    showToast(t('contact_empty_msg'));
    msgEl && msgEl.focus();
    return;
  }

  if(!WHATSAPP_NUMBER) return sendContactToSite(name,email,message);

  // [WA-UPGRADE] Build the beautifully formatted WhatsApp message from the
  // validated fields.
  const waMessage=
    '📩 New Contact Message\n'+
    '━━━━━━━━━━━━━━━━━━━━\n\n'+
    '👤 Name:\n'+name+'\n\n'+
    '📧 Email:\n'+email+'\n\n'+
    '💬 Message:\n'+message+'\n\n'+
    '━━━━━━━━━━━━━━━━━━━━\n'+
    '🌐 Website:\nLand of Islam\n\n'+
    'Please reply to this user as soon as possible.';

  // [WA-UPGRADE] Safely encode the message for the URL.
  const encodedMessage=encodeURIComponent(waMessage);

  // [WA-UPGRADE] wa.me works across Android, iPhone, Windows, macOS, Linux
  // and WhatsApp Web (it auto-redirects to the right target on each
  // platform). api.whatsapp.com/send is kept as an automatic fallback for
  // environments where a wa.me popup gets blocked.
  const waUrl='https://wa.me/'+WHATSAPP_NUMBER+'?text='+encodedMessage;
  const waUrlFallback='https://api.whatsapp.com/send?phone='+WHATSAPP_NUMBER+'&text='+encodedMessage;

  let opened=null;
  try{
    opened=window.open(waUrl,'_blank');
    if(opened) opened.opener=null;
  }catch(err){
    opened=null;
  }
  // [WA-UPGRADE] If the popup was blocked or failed to open, try the
  // fallback URL automatically — no extra click needed from the user.
  if(!opened){
    try{
      window.open(waUrlFallback,'_blank','noopener');
    }catch(err){ /* fail silently — errors never break the page */ }
  }

  showToast(t('wa_ready')+' <svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13 10 18 19 7"/></svg>');
  document.getElementById('contactForm').reset();
}
window.handleContactSubmit=handleContactSubmit;

/* ---------- FOOTER YEAR ---------- */
document.getElementById('year').textContent=new Date().getFullYear();

/* ---------- SMOOTH ANCHOR NAV FOR IN-PAGE LINKS ---------- */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const id=a.getAttribute('href');
    if(id.length>1 && document.querySelector(id)){
      e.preventDefault();
      LOIPages.show(id);
    }
  });
});
