/* ============================================================
   LAND OF ISLAM — application script
   All religious content below is CLEARLY MARKED DEMO/PLACEHOLDER
   data for interface demonstration only, except the 99 Names
   section which uses the standard, well-established Asma-ul-Husna
   names/transliterations/meanings.
=============================================================== */

const I18N_UI = {"brand_tagline": {"bn": "লার্ন · লিভ · শেয়ার", "en": "learn · live · share", "ar": "تعلّم · عِش · شارك"}, "nav_home": {"bn": "হোম", "en": "Home", "ar": "الرئيسية"}, "nav_quran": {"bn": "কুরআন", "en": "Quran", "ar": "القرآن"}, "nav_hadith": {"bn": "হাদীস", "en": "Hadith", "ar": "الحديث"}, "nav_dua": {"bn": "দোয়া", "en": "Dua", "ar": "الدعاء"}, "nav_history": {"bn": "ইতিহাস", "en": "History", "ar": "التاريخ"}, "nav_prophets": {"bn": "নবীগণ", "en": "Prophets", "ar": "الأنبياء"}, "nav_knowledge": {"bn": "জ্ঞান", "en": "Knowledge", "ar": "المعرفة"}, "nav_quiz": {"bn": "কুইজ", "en": "Quiz", "ar": "الاختبار"}, "nav_tasbih": {"bn": "তাসবিহ", "en": "Tasbih", "ar": "التسبيح"}, "nav_names": {"bn": "৯৯ নাম", "en": "99 Names", "ar": "الأسماء الحسنى"}, "nav_about": {"bn": "আমাদের সম্পর্কে", "en": "About", "ar": "من نحن"}, "nav_contact": {"bn": "যোগাযোগ", "en": "Contact", "ar": "اتصل بنا"}, "nav_dua_full": {"bn": "দোয়া ও আমল", "en": "Dua & Amal", "ar": "الدعاء والعمل"}, "nav_history_full": {"bn": "ইসলামের ইতিহাস", "en": "Islamic History", "ar": "التاريخ الإسلامي"}, "nav_prophets_full": {"bn": "নবী ও রাসূলগণ", "en": "Prophets & Messengers", "ar": "الأنبياء والرسل"}, "nav_knowledge_full": {"bn": "ইসলামিক জ্ঞান", "en": "Islamic Knowledge", "ar": "المعرفة الإسلامية"}, "nav_quiz_full": {"bn": "ইসলামিক কুইজ", "en": "Islamic Quiz", "ar": "الاختبار الإسلامي"}, "nav_tasbih_full": {"bn": "ডিজিটাল তাসবিহ", "en": "Digital Tasbih", "ar": "السبحة الرقمية"}, "nav_names_full": {"bn": "আল্লাহর ৯৯ নাম", "en": "99 Names of Allah", "ar": "أسماء الله الحسنى"}, "search_title": {"bn": "অনুসন্ধান", "en": "Search", "ar": "بحث"}, "theme_toggle": {"bn": "থিম পরিবর্তন করুন", "en": "Toggle theme", "ar": "تبديل المظهر"}, "menu_open": {"bn": "মেনু খুলুন", "en": "Open menu", "ar": "فتح القائمة"}, "menu_close": {"bn": "মেনু বন্ধ করুন", "en": "Close menu", "ar": "إغلاق القائمة"}, "loading": {"bn": "LAND OF ISLAM লোড হচ্ছে…", "en": "Loading LAND OF ISLAM…", "ar": "جارٍ تحميل LAND OF ISLAM…"}, "hero_kicker": {"bn": "ইসলাম শিখুন • ইসলাম পালন করুন • ইসলাম ছড়িয়ে দিন", "en": "Learn Islam • Live Islam • Share Islam", "ar": "تعلّم الإسلام • عِش الإسلام • شارك الإسلام"}, "hero_sub": {"bn": "কুরআন ও সুন্নাহর আলোকে ইসলামকে জানুন", "en": "Know Islam through the light of the Qur'an and Sunnah", "ar": "تعرّف على الإسلام في ضوء القرآن والسنة"}, "hero_tagline": {"bn": "পড়া, শেখা ও চিন্তা করার জন্য একটি শান্ত, আধুনিক পরিসর", "en": "A calm, modern space to read, learn and reflect", "ar": "مساحة عصرية وهادئة للقراءة والتعلم والتأمل"}, "hero_cta_quran": {"bn": "কুরআন পড়ুন", "en": "Read the Quran", "ar": "اقرأ القرآن"}, "hero_cta_learn": {"bn": "ইসলাম শিখুন", "en": "Learn Islam", "ar": "تعلّم الإسلام"}, "stat_surah": {"bn": "সূরা", "en": "Surahs", "ar": "سورة"}, "stat_names": {"bn": "আল্লাহর নাম", "en": "Names of Allah", "ar": "اسم لله"}, "stat_dua_cats": {"bn": "দোয়ার বিভাগ", "en": "Dua Categories", "ar": "فئات الدعاء"}, "stat_lang": {"bn": "ভাষা", "en": "Languages", "ar": "لغات"}, "hero_scroll": {"bn": "স্ক্রল করুন", "en": "Scroll", "ar": "مرر للأسفل"}, "hub_quran": {"bn": "কুরআন", "en": "Quran", "ar": "القرآن"}, "hub_names": {"bn": "আসমাউল হুসনা", "en": "Asma-ul-Husna", "ar": "أسماء الله الحسنى"}, "hub_hadith": {"bn": "হাদিস", "en": "Hadith", "ar": "الحديث"}, "hub_dua": {"bn": "দোয়া", "en": "Dua", "ar": "الدعاء"}, "hub_history": {"bn": "ইসলামের ইতিহাস", "en": "Islamic History", "ar": "التاريخ الإسلامي"}, "hub_prophets": {"bn": "নবী-রাসূলদের জীবন", "en": "Lives of the Prophets", "ar": "سِيَر الأنبياء"}, "hub_knowledge": {"bn": "ইসলামিক জ্ঞান", "en": "Islamic Knowledge", "ar": "المعرفة الإسلامية"}, "hub_quiz": {"bn": "ইসলামিক কুইজ", "en": "Islamic Quiz", "ar": "الاختبار الإسلامي"}, "hub_tasbih": {"bn": "ডিজিটাল তাসবিহ", "en": "Digital Tasbih", "ar": "السبحة الرقمية"}, "hub_about": {"bn": "আমাদের সম্পর্কে", "en": "About Us", "ar": "من نحن"}, "hub_contact": {"bn": "যোগাযোগ", "en": "Contact", "ar": "اتصل بنا"}, "hub_quran_desc": {"bn": "সূরা পড়ুন ও শুনুন", "en": "Read & listen to Surahs", "ar": "اقرأ واستمع للسور"}, "hub_names_desc": {"bn": "আল্লাহর ৯৯ নাম জানুন", "en": "Learn Allah's 99 Names", "ar": "تعرّف على أسماء الله الحسنى"}, "hub_hadith_desc": {"bn": "হাদীসের ছয়টি প্রসিদ্ধ গ্রন্থ", "en": "The six major hadith books", "ar": "الكتب الستة"}, "hub_dua_desc": {"bn": "দৈনন্দিন দোয়া ও আমল", "en": "Daily duas & good deeds", "ar": "أدعية وأعمال يومية"}, "hub_history_desc": {"bn": "গুরুত্বপূর্ণ ঘটনাবলীর টাইমলাইন", "en": "Timeline of key events", "ar": "جدول زمني للأحداث المهمة"}, "hub_prophets_desc": {"bn": "নবী-রাসূলদের সংক্ষিপ্ত জীবনী", "en": "Brief lives of the Prophets", "ar": "سِيَر موجزة للأنبياء"}, "hub_knowledge_desc": {"bn": "ধাপে ধাপে ইসলাম শিখুন", "en": "Learn Islam step by step", "ar": "تعلّم الإسلام خطوة بخطوة"}, "hub_quiz_desc": {"bn": "নিজেকে যাচাই করুন", "en": "Test your knowledge", "ar": "اختبر معرفتك"}, "hub_tasbih_desc": {"bn": "জিকির গণনা করুন", "en": "Count your dhikr", "ar": "احسب أذكارك"}, "hub_about_desc": {"bn": "আমাদের লক্ষ্য জানুন", "en": "Our mission & goals", "ar": "تعرّف على رسالتنا"}, "hub_contact_desc": {"bn": "মতামত পাঠান", "en": "Send us feedback", "ar": "أرسل لنا رأيك"}, "eyebrow_quran": {"bn": "পবিত্র কুরআন", "en": "The Noble Qur'an", "ar": "القرآن الكريم"}, "quran_title": {"bn": "সম্পূর্ণ কুরআন", "en": "The Complete Quran", "ar": "القرآن الكريم كاملاً"}, "quran_sub": {"bn": "সূরা খুঁজুন, পড়ুন এবং প্রিয় আয়াত সংরক্ষণ করুন।", "en": "Search Surahs, read them, and bookmark your favourite ayahs.", "ar": "ابحث عن السور، اقرأها، واحفظ آياتك المفضّلة."}, "live_data_tag": {"bn": "লাইভ ডেটা", "en": "LIVE DATA", "ar": "بيانات مباشرة"}, "verified_set_tag": {"bn": "উৎস উল্লেখিত", "en": "SOURCE CITED", "ar": "المصدر مذكور"}, "quran_sub2": {"bn": "আরবি (উসমানী রসম), ইংরেজি (Saheeh International) ও বাংলা (মুহিউদ্দীন খান) অনুবাদ সরাসরি Al Quran Cloud API থেকে যাচাইকৃত সোর্স হিসেবে লোড হয়।", "en": "Arabic (Uthmani script), English (Saheeh International) and Bangla (Muhiuddin Khan) translations are loaded live from the Al Quran Cloud API as verified sources.", "ar": "يتم تحميل النص العربي (الرسم العثماني) والترجمة الإنجليزية (صحيح إنترناشونال) والبنغالية (محي الدين خان) مباشرةً من واجهة Al Quran Cloud API كمصدر موثّق."}, "surah_search_ph": {"bn": "সূরা খুঁজুন...", "en": "Search a Surah...", "ar": "ابحث عن سورة..."}, "eyebrow_hadith": {"bn": "হাদীস গ্রন্থাগার", "en": "Hadith Library", "ar": "مكتبة الحديث"}, "hadith_title": {"bn": "হাদীস সংকলন", "en": "Hadith Collection", "ar": "مجموعة الأحاديث"}, "hadith_sub": {"bn": "গ্রন্থ ও অধ্যায় অনুযায়ী হাদীস পড়ুন।", "en": "Read hadith by book and chapter.", "ar": "اقرأ الأحاديث حسب الكتاب والباب."}, "hadith_sub2": {"bn": "সহীহ বুখারী, সহীহ মুসলিম, আবু দাউদ, তিরমিযী, নাসাঈ ও ইবনে মাজাহ থেকে আরবি, বাংলা ও ইংরেজি পাঠ সরাসরি hadith-api থেকে লোড হয়।", "en": "Arabic, Bangla and English text from Bukhari, Muslim, Abu Dawud, Tirmidhi, Nasa'i and Ibn Majah loads directly from hadith-api.", "ar": "تُحمَّل نصوص البخاري ومسلم وأبي داود والترمذي والنسائي وابن ماجه بالعربية والبنغالية والإنجليزية مباشرة من hadith-api."}, "eyebrow_dua": {"bn": "দোয়া ও আমল", "en": "Dua & Amal", "ar": "الدعاء والعمل"}, "dua_title": {"bn": "দোয়া ও আমল", "en": "Dua & Amal", "ar": "الأدعية والأذكار"}, "dua_sub": {"bn": "দৈনন্দিন জীবনের জন্য দোয়ার সংকলন।", "en": "A collection of duas for everyday life.", "ar": "مجموعة من الأدعية لحياتك اليومية."}, "dua_sub2": {"bn": "হিসনুল মুসলিম (Fortress of the Muslim) সংকলন থেকে প্রতিটি দোয়ার আরবি টেক্সট, অনুবাদ ও মূল রেফারেন্সসহ লোড হয়।", "en": "Every dua loads with Arabic text, translation and original reference from the Hisn al-Muslim (Fortress of the Muslim) collection.", "ar": "يتم تحميل كل دعاء بنصه العربي وترجمته ومرجعه الأصلي من مجموعة حصن المسلم."}, "eyebrow_history": {"bn": "ইসলামের ইতিহাস", "en": "Islamic History", "ar": "التاريخ الإسلامي"}, "history_title": {"bn": "ইসলামের ইতিহাস", "en": "Islamic History", "ar": "التاريخ الإسلامي"}, "history_sub": {"bn": "গুরুত্বপূর্ণ ঘটনাবলীর সংক্ষিপ্ত টাইমলাইন, প্রতিটি এন্ট্রিতে সূত্র উল্লেখসহ। বিস্তারিত তথ্যের জন্য নির্ভরযোগ্য সীরাত ও ইতিহাস গ্রন্থ দেখুন — বিস্তারিত নিবন্ধ পাতা শীঘ্রই যুক্ত হবে।", "en": "A brief timeline of key events, each entry with its source. For full detail consult trusted seerah and history books — detailed article pages are coming soon.", "ar": "جدول زمني موجز لأهم الأحداث مع مصدر كل حدث. للتفاصيل الكاملة راجع كتب السيرة والتاريخ الموثوقة — صفحات المقالات التفصيلية قريبًا."}, "eyebrow_prophets": {"bn": "নবী ও রাসূলগণ", "en": "Prophets & Messengers", "ar": "الأنبياء والرسل"}, "prophets_title": {"bn": "নবী ও রাসূলগণ", "en": "Prophets & Messengers", "ar": "الأنبياء والرسل"}, "prophets_sub": {"bn": "সম্মানজনক শিক্ষামূলক পরিচিতি — কোনো চিত্র বা প্রতিকৃতি ছাড়াই। প্রতিটি সারাংশ কুরআনে উল্লেখিত তথ্যের উপর ভিত্তি করে তৈরি; বিস্তারিত ঐতিহ্যগত বর্ণনা ইচ্ছাকৃতভাবে বাদ দেওয়া হয়েছে যেগুলোর সত্যতা নিয়ে মতভেদ আছে।", "en": "A respectful, educational introduction — with no images or depictions. Every summary is based strictly on facts mentioned in the Quran; disputed traditional narrations are intentionally omitted.", "ar": "تعريف تعليمي محترم — بلا صور أو تجسيد. كل ملخص مبني حصراً على ما ورد في القرآن الكريم؛ تم استبعاد الروايات التقليدية المختلف في صحتها عمداً."}, "prophets_search_ph": {"bn": "নবী ও রাসূলগণ খুঁজুন…", "en": "Search Prophets & Messengers…", "ar": "ابحث عن الأنبياء والرسل…"}, "prophets_search_label": {"bn": "নবী ও রাসূলগণ অনুসন্ধান করুন", "en": "Search Prophets & Messengers", "ar": "البحث عن الأنبياء والرسل"}, "filter_group_label": {"bn": "ফিল্টার", "en": "Filter", "ar": "تصفية"}, "filter_all": {"bn": "সকল নবী", "en": "All Prophets", "ar": "جميع الأنبياء"}, "filter_ululazm": {"bn": "উলুল আযম", "en": "Ulul Azm", "ar": "أولو العزم"}, "filter_saved": {"bn": "আমার সংরক্ষিত নবীগণ", "en": "My Saved Prophets", "ar": "الأنبياء المحفوظون"}, "pm_overview": {"bn": "সারসংক্ষেপ", "en": "Overview", "ar": "نظرة عامة"}, "pm_life_mission": {"bn": "জীবন ও দায়িত্ব", "en": "Life & Mission", "ar": "الحياة والرسالة"}, "pm_major_events": {"bn": "গুরুত্বপূর্ণ ঘটনা", "en": "Major Events", "ar": "أحداث رئيسية"}, "pm_key_lessons": {"bn": "মূল শিক্ষা", "en": "Key Lessons", "ar": "دروس مستفادة"}, "pm_quran_refs": {"bn": "কুরআনিক রেফারেন্স", "en": "Qur'anic References", "ar": "مراجع قرآنية"}, "pm_hadith_hist": {"bn": "প্রামাণ্য হাদীস / ঐতিহাসিক তথ্যসূত্র", "en": "Authentic Hadith / Historical References", "ar": "مراجع حديثية وتاريخية موثقة"}, "pm_references": {"bn": "তথ্যসূত্র", "en": "References", "ar": "المراجع"}, "pm_save_bio": {"bn": "জীবনী সংরক্ষণ করুন", "en": "Save Biography", "ar": "حفظ السيرة"}, "pm_share": {"bn": "শেয়ার করুন", "en": "Share", "ar": "مشاركة"}, "pm_copy_link": {"bn": "লিংক কপি করুন", "en": "Copy Link", "ar": "نسخ الرابط"}, "pm_prev": {"bn": "পূর্ববর্তী নবী", "en": "Previous Prophet", "ar": "النبي السابق"}, "pm_next": {"bn": "পরবর্তী নবী", "en": "Next Prophet", "ar": "النبي التالي"}, "pm_ululazm_badge": {"bn": "উলুল আযম", "en": "Ulul Azm", "ar": "أولو العزم"}, "close": {"bn": "বন্ধ করুন", "en": "Close", "ar": "إغلاق"}, "eyebrow_knowledge": {"bn": "ইসলামিক জ্ঞান", "en": "Islamic Knowledge", "ar": "المعرفة الإسلامية"}, "knowledge_title": {"bn": "ইসলামিক জ্ঞান ভাণ্ডার", "en": "Islamic Knowledge Library", "ar": "مكتبة المعرفة الإسلامية"}, "knowledge_sub": {"bn": "কুরআন ও নির্ভরযোগ্য ইসলামী সূত্রের আলোকে জানুন, শিখুন ও আমল করুন।", "en": "Know, learn and practice — in the light of the Quran and reliable Islamic sources.", "ar": "تعرّف وتعلّم واعمل — في ضوء القرآن والمصادر الإسلامية الموثوقة."}, "knowledge_sub2": {"bn": "প্রতিটি নিবন্ধের কুরআন আয়াত ও হাদিস সরাসরি যাচাইকৃত API থেকে লোড হয়; কোনো ধর্মীয় টেক্সট AI দ্বারা রচিত নয়।", "en": "Every article's Quranic verses and hadith load directly from verified APIs; no religious text is AI-written.", "ar": "تُحمَّل آيات القرآن والأحاديث في كل مقال مباشرةً من واجهات برمجية موثقة؛ لا يوجد نص ديني من تأليف الذكاء الاصطناعي."}, "eyebrow_quiz": {"bn": "ইসলামিক কুইজ এরিনা", "en": "Islamic Quiz Arena", "ar": "ساحة الاختبار الإسلامي"}, "quiz_title": {"bn": "ইসলামিক কুইজ এরিনা", "en": "Islamic Quiz Arena", "ar": "ساحة الاختبار الإسلامي"}, "quiz_sub": {"bn": "শিখুন, নিজেকে যাচাই করুন এবং প্রামাণ্য প্রশ্নের মাধ্যমে ইসলামী জ্ঞান বৃদ্ধি করুন।", "en": "Learn, test yourself, and grow your Islamic knowledge through authentic questions.", "ar": "تعلّم، اختبر نفسك، ونمِّ معرفتك الإسلامية من خلال أسئلة موثوقة."}, "eyebrow_tasbih": {"bn": "ডিজিটাল তাসবিহ", "en": "Digital Tasbih", "ar": "السبحة الرقمية"}, "tasbih_title": {"bn": "ডিজিটাল তাসবীহ", "en": "Digital Tasbih", "ar": "السبحة الرقمية"}, "tasbih_sub": {"bn": "আপনার জিকির গণনা করুন — নিরিবিলি ও মনোযোগ সহকারে।", "en": "Count your dhikr — quietly and mindfully.", "ar": "احسب أذكارك — بهدوء وتركيز."}, "tasbih_tap": {"bn": "গণনা করতে চাপুন", "en": "TAP TO COUNT", "ar": "اضغط للعد"}, "tasbih_reset": {"bn": "রিসেট", "en": "Reset", "ar": "إعادة تعيين"}, "tasbih_sound": {"bn": "সাউন্ড", "en": "Sound", "ar": "الصوت"}, "tasbih_vibrate": {"bn": "ভাইব্রেশন", "en": "Vibrate", "ar": "الاهتزاز"}, "tasbih_total": {"bn": "আজকের মোট", "en": "Total Today", "ar": "إجمالي اليوم"}, "tasbih_sessions": {"bn": "সেশন", "en": "Sessions", "ar": "الجلسات"}, "tasbih_target": {"bn": "লক্ষ্যমাত্রা", "en": "Target", "ar": "الهدف"}, "eyebrow_names": {"bn": "আসমাউল হুসনা", "en": "Asma-ul-Husna", "ar": "أسماء الله الحسنى"}, "names_title": {"bn": "আল্লাহর ৯৯টি সুন্দর নাম", "en": "The 99 Beautiful Names of Allah", "ar": "أسماء الله الحسنى التسعة والتسعون"}, "names_bangla_label": {"bn": "আল্লাহর ৯৯টি সুন্দর নাম", "en": "Allah's 99 Beautiful Names", "ar": "أسماء الله الحسنى"}, "names_sub": {"bn": "নাম, অর্থ ও শিক্ষা জানুন • তাৎপর্য অনুধাবন করুন • প্রতিফলন করুন — এই বিভাগটি সাজানো হয়েছে যাতে আপনি প্রতিটি নামের অর্থ, প্রেক্ষাপট ও দৈনন্দিন জীবনের শিক্ষা সহজে জানতে পারেন।", "en": "Know the names, meanings and lessons • Understand their significance • Reflect — this section is arranged so you can easily learn the meaning, context and everyday lesson of every name.", "ar": "تعرّف على الأسماء ومعانيها ودروسها • افهم دلالتها • تأمّل — تم تنظيم هذا القسم لتتعرف بسهولة على معنى كل اسم وسياقه ودرسه اليومي."}, "name_of_day": {"bn": "আজকের নাম", "en": "Name of the Day", "ar": "اسم اليوم"}, "explore_name": {"bn": "এই নামটি জানুন", "en": "Explore This Name", "ar": "استكشف هذا الاسم"}, "learning_progress": {"bn": "আপনার শেখার অগ্রগতি", "en": "Your Learning Progress", "ar": "تقدّمك في التعلّم"}, "names_explored_of": {"bn": "৯৯টির মধ্যে ০টি নাম জানা হয়েছে", "en": "0 / 99 Names Explored", "ar": "٠ / ٩٩ اسمًا تم استكشافه"}, "stat_explored": {"bn": "জানা হয়েছে", "en": "Explored", "ar": "تم الاستكشاف"}, "stat_bookmarked": {"bn": "সংরক্ষিত", "en": "Bookmarked", "ar": "محفوظ"}, "stat_listened": {"bn": "শোনা হয়েছে", "en": "Listened", "ar": "تم الاستماع"}, "names_search_ph": {"bn": "আল্লাহর নাম খুঁজুন... (আরবি, ইংরেজি, বাংলা)", "en": "Search Allah's Names... (Arabic, English, Bangla)", "ar": "ابحث عن أسماء الله... (عربي، إنجليزي، بنغالي)"}, "names_search_label": {"bn": "আল্লাহর নাম খুঁজুন", "en": "Search Allah's Names", "ar": "البحث عن أسماء الله"}, "clear_search": {"bn": "অনুসন্ধান মুছুন", "en": "Clear search", "ar": "مسح البحث"}, "name_categories": {"bn": "নামের বিভাগসমূহ", "en": "Name categories", "ar": "فئات الأسماء"}, "no_names_found": {"bn": "কোনো নাম পাওয়া যায়নি। অন্য কিছু দিয়ে খুঁজুন।", "en": "No names found. Try another search.", "ar": "لم يتم العثور على أسماء. جرّب بحثًا آخر."}, "test_knowledge": {"bn": "আপনার জ্ঞান যাচাই করুন", "en": "Test Your Knowledge", "ar": "اختبر معرفتك"}, "nm_meaning": {"bn": "অর্থ ও ব্যাখ্যা", "en": "Meaning & Explanation", "ar": "المعنى والشرح"}, "nm_quran_source": {"bn": "কুরআন ও সূত্র ভিত্তি", "en": "Qur'an & Source Basis", "ar": "الأساس القرآني والمصدر"}, "nm_reflect": {"bn": "এই নাম নিয়ে ভাবুন", "en": "Reflect on This Name", "ar": "تأمّل في هذا الاسم"}, "nm_lesson": {"bn": "জীবনের শিক্ষা", "en": "Lesson for Life", "ar": "درس للحياة"}, "nm_bookmark": {"bn": "বুকমার্ক", "en": "Bookmark", "ar": "حفظ"}, "nm_listen": {"bn": "শুনুন", "en": "Listen", "ar": "استماع"}, "nm_share": {"bn": "শেয়ার", "en": "Share", "ar": "مشاركة"}, "nm_copy": {"bn": "কপি", "en": "Copy", "ar": "نسخ"}, "nm_prev": {"bn": "পূর্ববর্তী", "en": "Previous", "ar": "السابق"}, "nm_next": {"bn": "পরবর্তী", "en": "Next", "ar": "التالي"}, "eyebrow_about": {"bn": "আমাদের সম্পর্কে", "en": "About Us", "ar": "من نحن"}, "about_title": {"bn": "LAND OF ISLAM সম্পর্কে", "en": "About LAND OF ISLAM", "ar": "عن LAND OF ISLAM"}, "about_p": {"bn": "LAND OF ISLAM একটি আধুনিক ইসলামিক শিক্ষামূলক প্ল্যাটফর্ম, যার লক্ষ্য কুরআন ও সুন্নাহর সঠিক জ্ঞান সহজভাবে সবার কাছে পৌঁছে দেওয়া। আমরা বিশ্বাসযোগ্য উৎস, আধুনিক প্রযুক্তি এবং শ্রদ্ধাপূর্ণ উপস্থাপনার মাধ্যমে একটি নির্ভরযোগ্য ডিজিটাল ইসলামিক লাইব্রেরি গড়ে তুলছি।", "en": "LAND OF ISLAM is a modern Islamic educational platform whose goal is to bring the correct knowledge of the Quran and Sunnah to everyone in a simple way. We are building a trustworthy digital Islamic library through reliable sources, modern technology and respectful presentation.", "ar": "LAND OF ISLAM منصة تعليمية إسلامية حديثة هدفها إيصال المعرفة الصحيحة للقرآن والسنة إلى الجميع بطريقة مبسّطة. نبني مكتبة إسلامية رقمية موثوقة من خلال مصادر موثقة وتقنية حديثة وعرض يليق بالاحترام."}, "about_goal_h": {"bn": "লক্ষ্য", "en": "Goal", "ar": "الهدف"}, "about_goal_p": {"bn": "সঠিক ও যাচাইকৃত ইসলামিক জ্ঞান সহজলভ্য করা", "en": "Making correct, verified Islamic knowledge easily accessible", "ar": "إتاحة المعرفة الإسلامية الصحيحة والموثقة للجميع"}, "about_trust_h": {"bn": "বিশ্বাসযোগ্যতা", "en": "Trustworthiness", "ar": "الموثوقية"}, "about_trust_p": {"bn": "প্রতিটি রেফারেন্স যাচাই করে প্রকাশ করা", "en": "Every reference is verified before publishing", "ar": "يتم التحقق من كل مرجع قبل نشره"}, "eyebrow_contact": {"bn": "যোগাযোগ", "en": "Contact", "ar": "اتصل بنا"}, "contact_title": {"bn": "যোগাযোগ করুন", "en": "Get in Touch", "ar": "تواصل معنا"}, "contact_sub": {"bn": "আপনার মতামত ও পরামর্শ আমাদের কাছে গুরুত্বপূর্ণ।", "en": "Your feedback and suggestions matter to us.", "ar": "رأيك واقتراحاتك مهمة بالنسبة لنا."}, "contact_name_ph": {"bn": "আপনার নাম", "en": "Your Name", "ar": "اسمك"}, "contact_email_ph": {"bn": "ইমেইল ঠিকানা", "en": "Email Address", "ar": "البريد الإلكتروني"}, "contact_msg_ph": {"bn": "আপনার বার্তা...", "en": "Your message...", "ar": "رسالتك..."}, "contact_send": {"bn": "বার্তা পাঠান", "en": "Send Message", "ar": "إرسال الرسالة"}, "contact_wa_hint": {"bn": "এই বার্তাটি সরাসরি WhatsApp-এ পাঠানো হবে — কোনো তথ্য আমাদের সার্ভারে সংরক্ষণ করা হয় না।", "en": "This message will be sent directly to WhatsApp — no data is stored on our servers.", "ar": "سيتم إرسال هذه الرسالة مباشرةً عبر واتساب — لا يتم تخزين أي بيانات على خوادمنا."}, "yt_h": {"bn": "আমাদের ইউটিউবে ফলো করুন", "en": "Follow Us on YouTube", "ar": "تابعنا على يوتيوب"}, "yt_p": {"bn": "কুরআন তিলাওয়াত, ইসলামিক আলোচনা ও অনুপ্রেরণামূলক রিমাইন্ডার দেখুন — উম্মাহর সাথে যুক্ত থাকতে সাবস্ক্রাইব করুন।", "en": "Watch Quran recitations, Islamic lectures & inspiring reminders — subscribe to stay connected with the Ummah.", "ar": "شاهد تلاوات القرآن والمحاضرات الإسلامية والتذكيرات الملهمة — اشترك لتبقى على تواصل مع الأمة."}, "yt_btn": {"bn": "আমাদের ইউটিউব চ্যানেল দেখুন", "en": "Visit Our YouTube Channel", "ar": "زُر قناتنا على يوتيوب"}, "footer_tagline": {"bn": "“Learn Islam • Live Islam • Share Islam” — একটি শ্রদ্ধাপূর্ণ, আধুনিক ইসলামিক শিক্ষা প্ল্যাটফর্ম।", "en": "“Learn Islam • Live Islam • Share Islam” — a respectful, modern Islamic education platform.", "ar": "“تعلّم الإسلام • عِش الإسلام • شارك الإسلام” — منصة تعليمية إسلامية عصرية تليق بالاحترام."}, "footer_quick_links": {"bn": "দ্রুত লিংক", "en": "Quick Links", "ar": "روابط سريعة"}, "footer_explore": {"bn": "এক্সপ্লোর করুন", "en": "Explore", "ar": "استكشف"}, "footer_company": {"bn": "কোম্পানি", "en": "Company", "ar": "الشركة"}, "footer_privacy": {"bn": "গোপনীয়তা নীতি", "en": "Privacy Policy", "ar": "سياسة الخصوصية"}, "footer_terms": {"bn": "শর্তাবলী", "en": "Terms", "ar": "الشروط"}, "footer_rights": {"bn": "সর্বস্বত্ব সংরক্ষিত।", "en": "All rights reserved.", "ar": "جميع الحقوق محفوظة."}, "footer_made_by": {"bn": "যত্নসহকারে তৈরি — Hafeez Abu Saleh Md Usman", "en": "Made with care by Hafeez Abu Saleh Md Usman", "ar": "صُنع بعناية بواسطة Hafeez Abu Saleh Md Usman"}, "journey_heading": {"bn": "🌙 আমাদের যাত্রা শুরু হয়েছে", "en": "🌙 Our Journey Began", "ar": "🌙 بدأت رحلتنا"}, "journey_date": {"bn": "১৬ আগস্ট, ২০২৬", "en": "16 August, 2026", "ar": "١٦ أغسطس ٢٠٢٦"}, "journey_caption": {"bn": "\"আল্লাহ যেন এই ক্ষুদ্র প্রচেষ্টা কবুল করেন এবং সবার জন্য উপকারী করে দেন। আমীন।\"", "en": "\"May Allah accept this humble effort and make it beneficial for everyone. Ameen.\"", "ar": "\"اللهم تقبّل هذا الجهد المتواضع واجعله نافعًا للجميع، آمين.\""}, "search_ph": {"bn": "Quran, Hadith, Dua, History, Knowledge, Names খুঁজুন...", "en": "Search Quran, Hadith, Dua, History, Knowledge, Names...", "ar": "ابحث في القرآن، الحديث، الدعاء، التاريخ، المعرفة، الأسماء..."}, "search_close": {"bn": "অনুসন্ধান বন্ধ করুন", "en": "Close search", "ar": "إغلاق البحث"}, "search_start_typing": {"bn": "টাইপ করা শুরু করুন...", "en": "Start typing...", "ar": "ابدأ الكتابة..."}, "search_no_results": {"bn": "কোনো ফলাফল পাওয়া যায়নি", "en": "No results found", "ar": "لم يتم العثور على نتائج"}, "back_to_top": {"bn": "উপরে যান", "en": "Back to top", "ar": "العودة للأعلى"}, "toast_lang_bn": {"bn": "ভাষা: বাংলা", "en": "Language: Bangla", "ar": "اللغة: البنغالية"}, "toast_lang_en": {"bn": "ভাষা: ইংরেজি", "en": "Language: English", "ar": "اللغة: الإنجليزية"}, "toast_lang_ar": {"bn": "ভাষা: আরবি", "en": "Language: Arabic", "ar": "اللغة: العربية"}, "notice_growing_title": {"bn": "আমাদের ইসলামিক জ্ঞানভাণ্ডার ক্রমেই সমৃদ্ধ হচ্ছে", "en": "Our Islamic Knowledge Library is Growing", "ar": "مكتبتنا للمعرفة الإسلامية تنمو باستمرار"}, "notice_growing_sub": {"bn": "আমরা নিয়মিতভাবে যাচাই-বাছাই করা ও নির্ভরযোগ্য সূত্রভিত্তিক নতুন নিবন্ধ যুক্ত করছি। আরও উপকারী জ্ঞানসমৃদ্ধ কনটেন্ট শীঘ্রই আসছে, ইন শা আল্লাহ।", "en": "We are continuously adding carefully researched articles. More beneficial content is coming soon, In Sha Allah.", "ar": "نواصل إضافة مقالات علمية موثقة ومراجعة بعناية. المزيد من المحتوى النافع قادم قريبًا، إن شاء الله."}, "notice_growing_cta": {"bn": "জ্ঞানভাণ্ডার দেখুন", "en": "Explore Knowledge", "ar": "استكشف المعرفة"}, "kprog_title": {"bn": "জ্ঞানভাণ্ডারের অগ্রগতি", "en": "Knowledge Library Progress", "ar": "تقدم مكتبة المعرفة"}, "kprog_complete_suffix": {"bn": "সম্পন্ন", "en": "Library Complete", "ar": "اكتمال المكتبة"}, "kprog_published": {"bn": "প্রকাশিত", "en": "Published", "ar": "منشورة"}, "kprog_pending": {"bn": "শীঘ্রই আসছে", "en": "Coming Soon", "ar": "قريبًا"}, "kprog_total": {"bn": "মোট পরিকল্পিত", "en": "Total Planned", "ar": "الإجمالي المخطط له"}, "k_disclaimer_text": {"bn": "এই নিবন্ধগুলো কুরআন ও নির্ভরযোগ্য ইসলামী সূত্রের আলোকে শিক্ষামূলকভাবে প্রস্তুত করা হয়েছে। যেখানে ফিকহি মতভেদ রয়েছে, তা যথাসম্ভব স্পষ্টভাবে উল্লেখ করা হয়েছে। ব্যক্তিগত ফতোয়া বা জটিল শরয়ি বিষয়ে যোগ্য আলেমের পরামর্শ নিন।", "en": "These articles are prepared for educational purposes in light of the Qur'an and reliable Islamic sources. Where genuine scholarly differences exist, they are identified where appropriate. For personal fatwas or complex legal matters, consult a qualified scholar.", "ar": "أُعدّت هذه المقالات لأغراض تعليمية في ضوء القرآن والمصادر الإسلامية الموثوقة. وعند وجود اختلاف معتبر بين العلماء، يُشار إليه بقدر الإمكان. وفي مسائل الفتوى الشخصية أو الأحكام المعقدة، يُرجى الرجوع إلى عالم مؤهل."}, "scholarly_difference_h": {"bn": "আলেমদের মতামতে পার্থক্য", "en": "Scholarly Difference", "ar": "اختلاف العلماء"}};
const I18N_T2 = {"all_categories": {"bn": "সব বিভাগ", "en": "ALL", "ar": "الكل"}, "hadith_loading": {"bn": "হাদীস লোড হচ্ছে (যাচাইকৃত সোর্স থেকে)…", "en": "Loading hadith (from verified sources)…", "ar": "جارٍ تحميل الحديث (من مصادر موثقة)…"}, "hadith_load_fail": {"bn": "হাদীস এই মুহূর্তে লোড করা যাচ্ছে না।", "en": "Hadith could not be loaded right now.", "ar": "تعذّر تحميل الحديث حاليًا."}, "retry": {"bn": "আবার চেষ্টা করুন", "en": "Retry", "ar": "إعادة المحاولة"}, "bn_translation_soon": {"bn": "বাংলা অনুবাদ শীঘ্রই যুক্ত হবে (সোর্সে এখনো উপলব্ধ নয়)", "en": "Bangla translation coming soon (not yet available in source)", "ar": "الترجمة البنغالية قريبًا (غير متوفرة بعد في المصدر)"}, "book_label": {"bn": "কিতাব", "en": "Book", "ar": "كتاب"}, "hadith_label": {"bn": "হাদীস", "en": "Hadith", "ar": "حديث"}, "bookmark_updated": {"bn": "বুকমার্ক আপডেট হয়েছে", "en": "Bookmark updated", "ar": "تم تحديث الحفظ"}, "copied": {"bn": "কপি করা হয়েছে", "en": "Copied", "ar": "تم النسخ"}, "no_verified_hadith": {"bn": "এই বিভাগে এখনো যাচাইকৃত হাদীস যুক্ত হয়নি — শীঘ্রই আসছে", "en": "No verified hadith added to this category yet — coming soon", "ar": "لم تُضَف أحاديث موثقة لهذه الفئة بعد — قريبًا"}, "dua_loading": {"bn": "দোয়া লোড হচ্ছে (Hisn al-Muslim, যাচাইকৃত সোর্স থেকে)…", "en": "Loading dua (from Hisn al-Muslim, a verified source)…", "ar": "جارٍ تحميل الدعاء (من حصن المسلم، مصدر موثّق)…"}, "dua_load_fail": {"bn": "দোয়া এই মুহূর্তে লোড করা যাচ্ছে না।", "en": "Dua could not be loaded right now.", "ar": "تعذّر تحميل الدعاء حاليًا."}, "no_dua_yet": {"bn": "এই বিভাগে এখনো দোয়া পাওয়া যায়নি", "en": "No dua found in this category yet", "ar": "لا توجد أدعية في هذه الفئة بعد"}, "source_label": {"bn": "উৎস", "en": "Source", "ar": "المصدر"}, "times_suffix": {"bn": "বার", "en": "times", "ar": "مرة"}, "read_biography": {"bn": "জীবনী পড়ুন", "en": "Read Biography", "ar": "اقرأ السيرة"}, "no_saved_prophets": {"bn": "এখনো কোনো নবীর জীবনী সংরক্ষণ করা হয়নি। যেকোনো জীবনীতে", "en": "No prophet biographies saved yet. Press", "ar": "لم يتم حفظ أي سيرة نبي بعد. اضغط"}, "no_prophets_found": {"bn": "কোনো নবী পাওয়া যায়নি। ভিন্ন নাম দিয়ে খুঁজুন।", "en": "No prophets found. Try a different name.", "ar": "لم يتم العثور على أنبياء. جرّب اسمًا آخر."}, "ayah_load_fail": {"bn": "আয়াত এই মুহূর্তে লোড করা যাচ্ছে না।", "en": "Ayah could not be loaded right now.", "ar": "تعذّر تحميل الآية حاليًا."}, "copied_to_clipboard": {"bn": "ক্লিপবোর্ডে কপি হয়েছে", "en": "Copied to clipboard", "ar": "تم النسخ إلى الحافظة"}, "share_copy_failed": {"bn": "শেয়ার/কপি করা যায়নি", "en": "Could not share/copy", "ar": "تعذّرت المشاركة/النسخ"}, "link_copied": {"bn": "লিংক কপি করা হয়েছে", "en": "Link copied", "ar": "تم نسخ الرابط"}, "copy_failed": {"bn": "কপি করা যায়নি", "en": "Could not copy", "ar": "تعذّر النسخ"}, "bookmarked": {"bn": "বুকমার্ক করা হয়েছে", "en": "Bookmarked", "ar": "تم الحفظ"}, "bookmark_removed": {"bn": "বুকমার্ক সরানো হয়েছে", "en": "Bookmark removed", "ar": "تمت إزالة الحفظ"}, "today_knowledge": {"bn": "আজকের জ্ঞান", "en": "Today's Knowledge", "ar": "معرفة اليوم"}, "read": {"bn": "পড়ুন", "en": "Read", "ar": "اقرأ"}, "learn_step_by_step": {"bn": "ইসলাম শিখুন ধাপে ধাপে", "en": "Learn Islam Step by Step", "ar": "تعلّم الإسلام خطوة بخطوة"}, "beginner": {"bn": "সূচনা (Beginner)", "en": "Beginner", "ar": "مبتدئ"}, "intermediate": {"bn": "মধ্যম (Intermediate)", "en": "Intermediate", "ar": "متوسط"}, "advanced": {"bn": "উচ্চতর (Advanced)", "en": "Advanced", "ar": "متقدم"}, "diff_beginner": {"bn": "সূচনা", "en": "Beginner", "ar": "مبتدئ"}, "diff_intermediate": {"bn": "মধ্যম", "en": "Intermediate", "ar": "متوسط"}, "diff_advanced": {"bn": "উচ্চতর", "en": "Advanced", "ar": "متقدم"}, "popular_topics": {"bn": "জনপ্রিয় বিষয়", "en": "Popular Topics", "ar": "مواضيع شائعة"}, "all_topics": {"bn": "সকল বিভাগ", "en": "All Categories", "ar": "جميع الفئات"}, "no_topics_found": {"bn": "কোনো বিষয় পাওয়া যায়নি", "en": "No topics found", "ar": "لم يتم العثور على مواضيع"}, "topic_search_ph": {"bn": "বিষয় খুঁজুন...", "en": "Search topics...", "ar": "ابحث عن موضوع..."}, "articles_suffix": {"bn": "টি নিবন্ধ", "en": "articles", "ar": "مقالات"}, "coming_soon_suffix": {"bn": "টি শীঘ্রই আসছে", "en": "coming soon", "ar": "قريبًا"}, "knowledge_library": {"bn": "জ্ঞান ভাণ্ডার", "en": "Knowledge Library", "ar": "مكتبة المعرفة"}, "toggle_sound_on": {"bn": "সাউন্ড চালু", "en": "Sound on", "ar": "الصوت مفعّل"}, "toggle_sound_off": {"bn": "সাউন্ড বন্ধ", "en": "Sound off", "ar": "الصوت متوقف"}, "toggle_vibrate_on": {"bn": "ভাইব্রেশন চালু", "en": "Vibration on", "ar": "الاهتزاز مفعّل"}, "toggle_vibrate_off": {"bn": "ভাইব্রেশন বন্ধ", "en": "Vibration off", "ar": "الاهتزاز متوقف"}, "goal_completed": {"bn": "লক্ষ্য সম্পন্ন হয়েছে!", "en": "Goal completed!", "ar": "تم إنجاز الهدف!"}, "count_reset": {"bn": "গণনা রিসেট হয়েছে", "en": "Count reset", "ar": "تمت إعادة تعيين العدّ"}, "contact_empty_msg": {"bn": "অনুগ্রহ করে আপনার বার্তা লিখুন।", "en": "Please write your message.", "ar": "يرجى كتابة رسالتك."}, "contact_empty_name": {"bn": "অনুগ্রহ করে আপনার নাম লিখুন।", "en": "Please enter your name.", "ar": "يرجى إدخال اسمك."}, "contact_invalid_email": {"bn": "অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।", "en": "Please enter a valid email address.", "ar": "يرجى إدخال بريد إلكتروني صحيح."}, "wa_ready": {"bn": "WhatsApp-এ বার্তা পাঠানোর জন্য প্রস্তুত", "en": "Ready to send your message on WhatsApp", "ar": "جاهز لإرسال رسالتك عبر واتساب"}, "type_quran": {"bn": "কুরআন", "en": "Quran", "ar": "القرآن"}, "type_hadith": {"bn": "হাদীস", "en": "Hadith", "ar": "الحديث"}, "type_dua": {"bn": "দোয়া", "en": "Dua", "ar": "الدعاء"}, "type_history": {"bn": "ইতিহাস", "en": "History", "ar": "التاريخ"}, "type_prophet": {"bn": "নবী", "en": "Prophet", "ar": "نبي"}, "type_knowledge": {"bn": "জ্ঞান", "en": "Knowledge", "ar": "معرفة"}, "type_knowledge_article": {"bn": "জ্ঞান নিবন্ধ", "en": "Knowledge Article", "ar": "مقال معرفي"}, "type_names99": {"bn": "৯৯ নাম", "en": "99 Names", "ar": "الأسماء الحسنى"}, "related_hadith_suffix": {"bn": "সংক্রান্ত হাদীস", "en": "related hadith", "ar": "أحاديث متعلقة"}, "verified_dua_from": {"bn": "থেকে যাচাইকৃত দোয়া সংকলন", "en": "— verified dua collection from Hisn al-Muslim", "ar": "— مجموعة أدعية موثقة من حصن المسلم"}, "ayah_suffix": {"bn": "আয়াত", "en": "ayahs", "ar": "آية"}, "kh_islam_iman": {"bn": "ইসলাম কী ও ঈমান কী?", "en": "What is Islam and What is Iman?", "ar": "ما هو الإسلام وما هو الإيمان؟"}, "kh_salah_word": {"bn": "নামাজ", "en": "Prayer", "ar": "الصلاة"}, "kh_sawm_word": {"bn": "রোজা", "en": "Fasting", "ar": "الصيام"}, "kh_5pillars": {"bn": "ইসলামের ৫টি স্তম্ভ", "en": "The 5 Pillars of Islam", "ar": "أركان الإسلام الخمسة"}, "kh_tawheed_word": {"bn": "তাওহীদ", "en": "Tawheed", "ar": "التوحيد"}, "kh_sunnah_seerah": {"bn": "সুন্নাহ ও সীরাত", "en": "Sunnah & Seerah", "ar": "السنة والسيرة"}, "kh_akhlaq_word": {"bn": "আখলাক", "en": "Akhlaq (Character)", "ar": "الأخلاق"}, "kh_akhirah_dua": {"bn": "আখিরাত ও দোয়া", "en": "The Hereafter & Dua", "ar": "الآخرة والدعاء"}, "kh_detailed_aqeedah": {"bn": "বিস্তারিত আকীদা", "en": "Detailed Aqeedah", "ar": "العقيدة المفصّلة"}, "kh_fiqh_halal_haram": {"bn": "ফিকহ (হালাল-হারাম)", "en": "Fiqh (Halal & Haram)", "ar": "الفقه (الحلال والحرام)"}, "kh_seerah_history": {"bn": "সীরাত ও ইসলামি ইতিহাস", "en": "Seerah & Islamic History", "ar": "السيرة والتاريخ الإسلامي"}, "surah_loaded_toast": {"bn": "সূরা {name} লোড হয়েছে", "en": "Surah {name} loaded", "ar": "تم تحميل سورة {name}"}, "quran_text_loading": {"bn": "কুরআন টেক্সট লোড হচ্ছে (Al Quran Cloud API থেকে যাচাইকৃত সোর্স)…", "en": "Loading Quran text (from Al Quran Cloud API, a verified source)…", "ar": "جارٍ تحميل نص القرآن (من Al Quran Cloud API، مصدر موثّق)…"}, "quran_text_fail": {"bn": "কুরআন টেক্সট এই মুহূর্তে লোড করা যাচ্ছে না (নেটওয়ার্ক সমস্যা)। কিছুক্ষণ পর আবার চেষ্টা করুন।", "en": "The Quran text could not be loaded right now (network issue). Please try again shortly.", "ar": "تعذّر تحميل نص القرآن حاليًا (مشكلة في الشبكة). يرجى المحاولة مرة أخرى بعد قليل."}, "verified_source_tag": {"bn": "উৎস উল্লেখিত", "en": "SOURCE CITED", "ar": "المصدر مذكور"}, "quran_source_line": {"bn": "উৎস: আরবি — কিং ফাহাদ কুরআন প্রিন্টিং কমপ্লেক্স (উসমানী রসম) • ইংরেজি — Saheeh International • বাংলা — মুহিউদ্দীন খান, সরবরাহকারী: Al Quran Cloud API (api.alquran.cloud)", "en": "Source: Arabic — King Fahad Quran Printing Complex (Uthmani script) • English — Saheeh International • Bangla — Muhiuddin Khan, supplied by Al Quran Cloud API (api.alquran.cloud)", "ar": "المصدر: العربية — مجمع الملك فهد لطباعة المصحف (الرسم العثماني) • الإنجليزية — صحيح إنترناشونال • البنغالية — محي الدين خان، عبر Al Quran Cloud API (api.alquran.cloud)"}, "audio_load_fail": {"bn": "অডিও লোড করা যায়নি", "en": "Could not load audio", "ar": "تعذّر تحميل الصوت"}, "ayah_of": {"bn": "আয়াত", "en": "Ayah", "ar": "آية"}, "source_land_of_islam": {"bn": "সূত্র: Al Quran Cloud (King Fahad Quran Complex Uthmani script) — Land of Islam", "en": "Source: Al Quran Cloud (King Fahad Quran Complex Uthmani script) — Land of Islam", "ar": "المصدر: Al Quran Cloud (الرسم العثماني، مجمع الملك فهد) — أرض الإسلام"}, "source_land_of_islam2": {"bn": "সূত্র: Al Quran Cloud — Land of Islam", "en": "Source: Al Quran Cloud — Land of Islam", "ar": "المصدر: Al Quran Cloud — أرض الإسلام"}, "no_surah_found": {"bn": "কোনো সূরা পাওয়া যায়নি", "en": "No Surah found", "ar": "لم يتم العثور على سورة"}, "meccan": {"bn": "মক্কী", "en": "Meccan", "ar": "مكية"}, "medinan": {"bn": "মাদানী", "en": "Medinan", "ar": "مدنية"}, "copied_to_clipboard2": {"bn": "কপি করা হয়েছে", "en": "Copied to clipboard", "ar": "تم النسخ إلى الحافظة"}, "names_all": {"bn": "সব", "en": "All", "ar": "الكل"}, "names_favorites": {"bn": "প্রিয়", "en": "Favorites", "ar": "المفضلة"}, "names_saved_count": {"bn": "টি সংরক্ষিত নাম", "en": "saved names", "ar": "اسمًا محفوظًا"}, "names_found_count": {"bn": "টি নাম পাওয়া গেছে", "en": "names found", "ar": "اسمًا تم العثور عليه"}, "load_more_names": {"bn": "আরও নাম দেখুন", "en": "Load more names", "ar": "عرض المزيد من الأسماء"}, "view_details": {"bn": "বিস্তারিত দেখুন", "en": "View Details", "ar": "عرض التفاصيل"}, "listen_pronunciation": {"bn": "উচ্চারণ শুনুন", "en": "Listen to pronunciation", "ar": "استمع للنطق"}, "share_this_name": {"bn": "এই নামটি শেয়ার করুন", "en": "Share this name", "ar": "شارك هذا الاسم"}, "audio_not_supported": {"bn": "এই ডিভাইসে অডিও উচ্চারণ সমর্থিত নয়", "en": "Audio pronunciation is not supported on this device", "ar": "النطق الصوتي غير مدعوم على هذا الجهاز"}, "audio_play_issue": {"bn": "অডিও চালাতে সমস্যা হয়েছে", "en": "There was a problem playing the audio", "ar": "حدثت مشكلة في تشغيل الصوت"}, "nm_source_ref": {"bn": "সোর্স / রেফারেন্স", "en": "Source / Reference", "ar": "المصدر / المرجع"}, "nm_source_note": {"bn": "ইসলামিক তথ্যের নির্ভুলতা যাচাই করা হয়েছে প্রচলিত ও গৃহীত সূত্র অনুযায়ী; কোনো হাদীস নম্বর বা আয়াত রেফারেন্স কল্পনাপ্রসূতভাবে যুক্ত করা হয়নি।", "en": "The accuracy of this Islamic information has been verified against widely accepted sources; no hadith number or ayah reference has been fabricated.", "ar": "تم التحقق من دقة هذه المعلومات الإسلامية وفق مصادر معتمدة وموثوقة؛ ولم تُختلق أي أرقام أحاديث أو مراجع آيات."}, "cat_mercy": {"bn": "রহমত ও দয়া", "en": "Mercy & Compassion", "ar": "الرحمة والرأفة"}, "cat_forgiveness": {"bn": "ক্ষমা", "en": "Forgiveness", "ar": "المغفرة"}, "cat_knowledge": {"bn": "জ্ঞান ও প্রজ্ঞা", "en": "Knowledge & Wisdom", "ar": "العلم والحكمة"}, "cat_power": {"bn": "শক্তি ও মহিমা", "en": "Power & Majesty", "ar": "القوة والعظمة"}, "cat_creation": {"bn": "সৃষ্টি", "en": "Creation", "ar": "الخلق"}, "cat_provision": {"bn": "রিযিক", "en": "Provision", "ar": "الرزق"}, "cat_protection": {"bn": "হেফাজত", "en": "Protection", "ar": "الحماية"}, "cat_justice": {"bn": "ন্যায়বিচার", "en": "Justice", "ar": "العدل"}, "cat_guidance": {"bn": "হিদায়াত", "en": "Guidance", "ar": "الهداية"}, "ka_bookmark": {"bn": "বুকমার্ক", "en": "Bookmark", "ar": "حفظ"}, "ka_share": {"bn": "শেয়ার", "en": "Share", "ar": "مشاركة"}, "ka_copy": {"bn": "কপি", "en": "Copy", "ar": "نسخ"}, "ka_font_size": {"bn": "ফন্ট সাইজ", "en": "Font Size", "ar": "حجم الخط"}, "ka_dark_mode": {"bn": "ডার্ক মোড", "en": "Dark Mode", "ar": "الوضع الداكن"}, "ka_report": {"bn": "রিপোর্ট করুন", "en": "Report", "ar": "إبلاغ"}, "ka_in_light_quran": {"bn": "কুরআনের আলোকে", "en": "In Light of the Quran", "ar": "في ضوء القرآن"}, "ka_in_light_hadith": {"bn": "হাদিসের আলোকে", "en": "In Light of Hadith", "ar": "في ضوء الحديث"}, "ka_understand_simply": {"bn": "সহজভাবে বুঝুন", "en": "Understand It Simply", "ar": "افهمها ببساطة"}, "ka_key_lessons": {"bn": "মূল শিক্ষা", "en": "Key Lessons", "ar": "الدروس الأساسية"}, "ka_how_to_practice": {"bn": "বাস্তব জীবনে কীভাবে আমল করবেন", "en": "How to Practice in Daily Life", "ar": "كيف تطبقها في حياتك اليومية"}, "ka_scholarly_diff": {"bn": "আলেমদের মতামতে পার্থক্য", "en": "Difference in Scholarly Opinion", "ar": "اختلاف آراء العلماء"}, "ka_agreed_on": {"bn": "ঐকমত্যের বিষয়:", "en": "Point of consensus:", "ar": "محل الاتفاق:"}, "ka_differ_on": {"bn": "মতভেদের বিষয়:", "en": "Point of difference:", "ar": "محل الاختلاف:"}, "ka_related_content": {"bn": "সম্পর্কিত কন্টেন্ট", "en": "Related Content", "ar": "محتوى ذو صلة"}, "ka_read_surah": {"bn": "পড়ুন", "en": "Read Surah", "ar": "اقرأ سورة"}, "ka_see_more_hadith": {"bn": "আরও হাদিস দেখুন", "en": "See More Hadith", "ar": "عرض المزيد من الأحاديث"}, "ka_related_dua": {"bn": "সম্পর্কিত দোয়া", "en": "Related Dua", "ar": "دعاء ذو صلة"}, "ka_names99_link": {"bn": "আল্লাহর ৯৯ নাম", "en": "99 Names of Allah", "ar": "أسماء الله الحسنى"}, "ka_history_link": {"bn": "ইসলামের ইতিহাস", "en": "Islamic History", "ar": "التاريخ الإسلامي"}, "ka_take_quiz": {"bn": "সংশ্লিষ্ট কুইজ দিন", "en": "Take the Related Quiz", "ar": "أجرِ الاختبار ذا الصلة"}, "ka_more_in_category": {"bn": "এই বিভাগের আরও নিবন্ধ", "en": "More Articles in This Category", "ar": "مزيد من المقالات في هذه الفئة"}, "ka_sources_refs": {"bn": "সোর্স ও রেফারেন্স", "en": "SOURCES & REFERENCES", "ar": "المصادر والمراجع"}, "ka_quran_label": {"bn": "কুরআন:", "en": "Quran:", "ar": "القرآن:"}, "ka_hadith_label": {"bn": "হাদিস:", "en": "Hadith:", "ar": "الحديث:"}, "ka_source_colon": {"bn": "উৎস:", "en": "Source:", "ar": "المصدر:"}, "ka_sources_verified_note": {"bn": "সংশ্লিষ্ট কুরআন, হাদিস ও স্কলারলি সূত্রের বিপরীতে সোর্সসমূহ যাচাই করা হয়েছে।", "en": "Sources verified against the referenced Quran, Hadith and scholarly sources.", "ar": "تم التحقق من المصادر بمقارنتها بالآيات القرآنية والأحاديث والمصادر العلمية المرجعية."}, "ka_report_error": {"bn": "কোনো ভুল চোখে পড়লে রিপোর্ট করুন", "en": "If you notice an error, report it", "ar": "إذا لاحظت خطأً، أبلغ عنه"}, "bukhari_name": {"bn": "সহিহ আল-বুখারি", "en": "Sahih al-Bukhari", "ar": "صحيح البخاري"}, "abudawud_name": {"bn": "সুনান আবু দাউদ", "en": "Sunan Abu Dawud", "ar": "سنن أبي داود"}, "hadith_no": {"bn": "হাদিস নং", "en": "Hadith no.", "ar": "رقم الحديث"}, "ka_in_brief": {"bn": "সংক্ষেপে", "en": "In Brief", "ar": "باختصار"}, "article_copied": {"bn": "নিবন্ধ কপি করা হয়েছে", "en": "Article copied", "ar": "تم نسخ المقال"}, "report_submitted": {"bn": "রিপোর্ট জমা নেওয়া হয়েছে — ধন্যবাদ! আমরা শীঘ্রই পর্যালোচনা করব।", "en": "Your report has been submitted — thank you! We'll review it soon.", "ar": "تم إرسال بلاغك — شكرًا لك! سنراجعه قريبًا."}};
const I18N_SURAH_TAG = {"মক্কী": {"en": "Meccan", "ar": "مكية"}, "মাদানী": {"en": "Medinan", "ar": "مدنية"}};
const I18N_HADITH_CATS = {"ঈমান ও নিয়ত": {"en": "Faith & Intention", "ar": "الإيمان والنية"}, "নামাজ": {"en": "Prayer", "ar": "الصلاة"}, "রোজা": {"en": "Fasting", "ar": "الصيام"}, "যাকাত": {"en": "Zakat", "ar": "الزكاة"}};
const I18N_HADITH_LABELS = {"সহীহ বুখারী, হাদীস ১ (কিতাবুল ওয়াহী)": {"en": "Sahih al-Bukhari, Hadith 1 (Book of Revelation)", "ar": "صحيح البخاري، حديث ١ (كتاب بدء الوحي)"}, "সুনান আবু দাউদ, কিতাবুস সালাত (নামাজ অধ্যায়ের প্রথম হাদীস)": {"en": "Sunan Abu Dawud, Book of Prayer (first hadith of the prayer chapter)", "ar": "سنن أبي داود، كتاب الصلاة (أول حديث في باب الصلاة)"}, "সুনান আবু দাউদ, কিতাবুস সিয়াম (রোজা অধ্যায়ের প্রথম হাদীস)": {"en": "Sunan Abu Dawud, Book of Fasting (first hadith of the fasting chapter)", "ar": "سنن أبي داود، كتاب الصيام (أول حديث في باب الصيام)"}, "সুনান আবু দাউদ, কিতাবুয যাকাত (যাকাত অধ্যায়ের প্রথম হাদীস)": {"en": "Sunan Abu Dawud, Book of Zakat (first hadith of the zakat chapter)", "ar": "سنن أبي داود، كتاب الزكاة (أول حديث في باب الزكاة)"}};
const I18N_DUA_CATS = {"সকাল-সন্ধ্যা": {"en": "Morning & Evening", "ar": "الصباح والمساء"}, "ঘুমানোর": {"en": "Before Sleep", "ar": "النوم"}, "ঘুম থেকে ওঠার": {"en": "Waking Up", "ar": "الاستيقاظ"}, "খাবারের": {"en": "Eating", "ar": "الطعام"}, "বিপদের": {"en": "In Distress", "ar": "الشدائد"}, "ক্ষমা চাওয়ার": {"en": "Seeking Forgiveness", "ar": "الاستغفار"}, "নামাজের": {"en": "Prayer", "ar": "الصلاة"}, "সফরের": {"en": "Travel", "ar": "السفر"}};
const I18N_HISTORY = [{"en": {"year": "570 CE (approx., the Year of the Elephant)", "title": "Birth of the Messenger of Allah ﷺ", "desc": "He was born in Makkah, in Banu Hashim, after the death of his father Abdullah. Seerah scholars differ on the exact date. Source: seerah works (Ibn Hisham; Safiur Rahman Mubarakpuri's Ar-Raheeq al-Makhtum)."}, "ar": {"year": "٥٧٠م تقريبًا (عام الفيل)", "title": "مولد رسول الله ﷺ", "desc": "وُلد في مكة، من بني هاشم، بعد وفاة والده عبد الله. اختلف علماء السيرة في التاريخ الدقيق. المصدر: كتب السيرة (ابن هشام؛ الرحيق المختوم لصفي الرحمن المباركفوري)."}}, {"en": {"year": "610 CE (age 40)", "title": "The First Revelation", "desc": "While meditating in the cave of Hira near Makkah, the angel Jibreel brought the first verses of Surah Al-Alaq — the start of prophethood. Source: Sahih al-Bukhari, Hadith 3 (Book of Revelation); Ibn Hisham."}, "ar": {"year": "٦١٠م (في الأربعين من عمره)", "title": "نزول الوحي الأول", "desc": "أثناء تعبده في غار حراء قرب مكة، نزل جبريل عليه السلام بأوائل آيات سورة العلق — بداية النبوة. المصدر: صحيح البخاري، حديث ٣ (كتاب بدء الوحي)؛ ابن هشام."}}, {"en": {"year": "622 CE (1 AH)", "title": "The Hijrah (Migration)", "desc": "Facing persecution in Makkah, the Prophet ﷺ and his companions migrated to Yathrib (later called Madinah). The Islamic (Hijri) calendar begins from this event. Source: seerah works; Sahih al-Bukhari, chapters on Hijrah."}, "ar": {"year": "٦٢٢م (١ هـ)", "title": "الهجرة", "desc": "أمام الاضطهاد في مكة، هاجر النبي ﷺ وأصحابه إلى يثرب (التي سُمّيت لاحقًا المدينة). ومن هذا الحدث بدأ التقويم الهجري. المصدر: كتب السيرة؛ صحيح البخاري، أبواب الهجرة."}}, {"en": {"year": "2 AH (624 CE)", "title": "The Battle of Badr", "desc": "The first major military confrontation between the Muslims and the Quraysh of Makkah, fought at Badr and ending in a Muslim victory. The Quran mentions this battle (Surah Aal-e-Imran 3:123). Source: Ibn Hisham; Sahih al-Bukhari."}, "ar": {"year": "٢ هـ (٦٢٤م)", "title": "غزوة بدر", "desc": "أول مواجهة عسكرية كبرى بين المسلمين وقريش، وقعت في بدر وانتهت بانتصار المسلمين. ذكر القرآن هذه الغزوة (آل عمران ٣:١٢٣). المصدر: ابن هشام؛ صحيح البخاري."}}, {"en": {"year": "3 AH (625 CE)", "title": "The Battle of Uhud", "desc": "The second major battle with the Quraysh, fought near Mount Uhud by Madinah, where early success was followed by setbacks due to a tactical error. The Quran draws lessons from this battle (Surah Aal-e-Imran 3:121-179). Source: Ibn Hisham."}, "ar": {"year": "٣ هـ (٦٢٥م)", "title": "غزوة أُحد", "desc": "المعركة الكبرى الثانية مع قريش، وقعت قرب جبل أحد بالمدينة، وشهدت نجاحًا مبدئيًا ثم انتكاسة بسبب خطأ تكتيكي. استخلص القرآن منها دروسًا (آل عمران ٣:١٢١-١٧٩). المصدر: ابن هشام."}}, {"en": {"year": "5 AH (627 CE)", "title": "The Battle of the Trench (Al-Ahzab)", "desc": "On the advice of Salman al-Farisi (RA), a defensive trench was dug to protect Madinah, which foiled the combined enemy forces. The Quran refers to this event in Surah Al-Ahzab. Source: Ibn Hisham."}, "ar": {"year": "٥ هـ (٦٢٧م)", "title": "غزوة الخندق (الأحزاب)", "desc": "بمشورة سلمان الفارسي رضي الله عنه، حُفر خندق دفاعي لحماية المدينة، ما أفشل قوات الأحزاب المتحالفة. أشار القرآن لهذا الحدث في سورة الأحزاب. المصدر: ابن هشام."}}, {"en": {"year": "6 AH (628 CE)", "title": "The Treaty of Hudaybiyyah", "desc": "A ten-year peace treaty with the Quraysh of Makkah that initially seemed unfavourable to the Muslims but later opened the way for the spread of Islam. The Quran calls it a 'clear victory' (Surah Al-Fath 48:1). Source: Sahih al-Bukhari, Hadith 2731-32; Ibn Hisham."}, "ar": {"year": "٦ هـ (٦٢٨م)", "title": "صلح الحديبية", "desc": "معاهدة سلام لعشر سنوات مع قريش بدت في ظاهرها غير مواتية للمسلمين، لكنها مهّدت لاحقًا لانتشار الإسلام. سمّاه القرآن 'فتحًا مبينًا' (الفتح ٤٨:١). المصدر: صحيح البخاري، حديث ٢٧٣١-٣٢؛ ابن هشام."}}, {"en": {"year": "8 AH (630 CE)", "title": "The Conquest of Makkah", "desc": "After the Quraysh broke the treaty, the Prophet ﷺ conquered Makkah almost without bloodshed and declared a general amnesty; the Kaaba was cleared of idols. Source: Sahih al-Bukhari; Ibn Hisham."}, "ar": {"year": "٨ هـ (٦٣٠م)", "title": "فتح مكة", "desc": "بعد نقض قريش للمعاهدة، فتح النبي ﷺ مكة دون إراقة دماء تقريبًا وأعلن عفوًا عامًا؛ وطُهّرت الكعبة من الأصنام. المصدر: صحيح البخاري؛ ابن هشام."}}, {"en": {"year": "11-40 AH", "title": "The Era of the Rightly-Guided Caliphs", "desc": "After the Prophet's ﷺ passing, Abu Bakr, Umar, Uthman and Ali (RA) successively served as caliph — this period is known in Sunni tradition as the era of the 'Rashidun', the rightly-guided caliphate. Source: Tarikh al-Tabari; Al-Bidayah wan-Nihayah (Ibn Kathir)."}, "ar": {"year": "١١-٤٠ هـ", "title": "عصر الخلفاء الراشدين", "desc": "بعد وفاة النبي ﷺ، تولى الخلافة تباعًا أبو بكر وعمر وعثمان وعلي رضي الله عنهم — وتُعرف هذه الحقبة في التراث السني بعصر الخلافة الراشدة. المصدر: تاريخ الطبري؛ البداية والنهاية لابن كثير."}}];
const I18N_KNOWLEDGE_CATS = {"aqeedah": {"en": {"title": "Aqeedah", "desc": "An introduction to the core principles of Islamic belief."}, "ar": {"title": "العقيدة", "desc": "مدخل إلى أصول الاعتقاد الإسلامي."}}, "salah": {"en": {"title": "Salah", "desc": "The rules, importance and etiquette of prayer."}, "ar": {"title": "الصلاة", "desc": "أحكام الصلاة وأهميتها وآدابها."}}, "sawm": {"en": {"title": "Sawm", "desc": "The rulings and virtues of fasting."}, "ar": {"title": "الصيام", "desc": "أحكام الصيام وفضائله."}}, "zakat": {"en": {"title": "Zakat", "desc": "The rights of wealth and the rules of zakat."}, "ar": {"title": "الزكاة", "desc": "حق المال وأحكام الزكاة."}}, "hajj": {"en": {"title": "Hajj", "desc": "The steps and significance of Hajj."}, "ar": {"title": "الحج", "desc": "خطوات الحج ومكانته."}}, "adab": {"en": {"title": "Islamic Etiquette", "desc": "Islamic manners for everyday life."}, "ar": {"title": "الآداب الإسلامية", "desc": "الآداب الإسلامية في الحياة اليومية."}}, "halal": {"en": {"title": "Halal & Haram", "desc": "Basic guidance on what is lawful and unlawful."}, "ar": {"title": "الحلال والحرام", "desc": "إرشادات أساسية حول الحلال والحرام."}}, "seerah": {"en": {"title": "Seerah", "desc": "Lessons from the biography of the Messenger of Allah ﷺ."}, "ar": {"title": "السيرة", "desc": "دروس من سيرة رسول الله ﷺ."}}, "akhlaq": {"en": {"title": "Islamic Ethics", "desc": "Character-building and social responsibility."}, "ar": {"title": "الأخلاق الإسلامية", "desc": "بناء الشخصية والمسؤولية الاجتماعية."}}, "family": {"en": {"title": "Family & Society", "desc": "Family bonds and social teachings."}, "ar": {"title": "الأسرة والمجتمع", "desc": "الروابط الأسرية والتعاليم الاجتماعية."}}, "daily": {"en": {"title": "Daily Practice", "desc": "Guidance for everyday Islamic living."}, "ar": {"title": "العبادات اليومية", "desc": "إرشادات للحياة الإسلامية اليومية."}}, "dhikr": {"en": {"title": "Dhikr & Dua", "desc": "The importance of remembering Allah and supplication."}, "ar": {"title": "الذكر والدعاء", "desc": "أهمية ذكر الله والدعاء."}}};
const I18N_KNOWLEDGE_ARTICLES = {"tawheed": {"en": {"title": "What is Tawheed? — The Oneness of Allah", "summary": "Tawheed is the foundation of Islam — believing that Allah is one and without partner in His Being, Attributes and worship. It is the core of the first pillar of faith and the central message of every prophet.", "intro": "The one message every prophet gave his people first was: worship Allah alone, He has no partner. This page discusses the core concept of Tawheed, direct Quranic proof, and its practical significance.", "explanation": "Tawheed is traditionally discussed under three aspects in books of Aqeedah: (1) Tawheed ar-Rububiyyah — Allah alone is the Creator, Sustainer and Manager of all things; (2) Tawheed al-Uluhiyyah — worship is due to Allah alone; (3) Tawheed al-Asma was-Sifat — upholding Allah's oneness in His names and attributes. Various classical books of Aqeedah (such as Kitab at-Tawheed) discuss the detailed distinctions and explanations of these three aspects.", "lessons": ["Allah alone is worthy of worship; He has no partner", "All worship — prayer, fasting, dua — must be devoted to Allah alone", "Tawheed is the foundation of Islam; without it no deed is accepted", "Shirk (associating partners with Allah) is the gravest sin in Islam"], "practice": ["Remember Tawheed by reciting Surah Al-Ikhlas in your daily prayers", "Build the habit of asking for dua and help from Allah alone", "Learn about and reflect on Allah's 99 Names and Attributes"]}, "ar": {"title": "ما هو التوحيد؟ — وحدانية الله", "summary": "التوحيد هو أساس الإسلام — الإيمان بأن الله واحد لا شريك له في ذاته وصفاته وعبادته. وهو جوهر الركن الأول من الإيمان ودعوة كل الأنبياء.", "intro": "الرسالة الأولى التي حملها كل نبي إلى قومه هي: اعبدوا الله وحده لا شريك له. تناقش هذه الصفحة المفهوم الأساسي للتوحيد، والأدلة القرآنية المباشرة عليه، وأهميته العملية.", "explanation": "يُناقش التوحيد تقليديًا في كتب العقيدة من ثلاثة جوانب: (١) توحيد الربوبية — الله وحده الخالق والرازق والمدبر؛ (٢) توحيد الألوهية — إفراد الله وحده بالعبادة؛ (٣) توحيد الأسماء والصفات — إثبات وحدانية الله في أسمائه وصفاته. وتتناول كتب العقيدة التقليدية (مثل كتاب التوحيد) هذه الجوانب الثلاثة بتفصيل وشرح واسع.", "lessons": ["الله وحده المستحق للعبادة، لا شريك له", "كل العبادات — الصلاة والصوم والدعاء — يجب أن تكون خالصة لله وحده", "التوحيد أساس الإسلام؛ ولا يُقبل أي عمل بدونه", "الشرك بالله أعظم الذنوب في الإسلام"], "practice": ["تذكّر التوحيد بقراءة سورة الإخلاص في صلواتك اليومية", "اعتد طلب الدعاء والعون من الله وحده", "تعرّف على أسماء الله الحسنى وصفاته وتأمّل فيها"]}}, "salah-importance": {"en": {"title": "The Importance and Significance of Salah", "summary": "Salah is the second pillar of Islam and the first deed to be accounted for on the Day of Judgement. It is the believer's direct link with Allah, and it restrains one from indecency and wrongdoing.", "intro": "The five daily prayers are the centre of a Muslim's life. This article presents Quranic and hadith evidence for the importance of Salah.", "explanation": "Salah is not merely a physical ritual — it is an opportunity to connect directly with Allah five times a day. Scholars discuss in detail the distinctions between obligatory (fard), necessary (wajib) and recommended (sunnah) prayers, and differences exist among the schools of jurisprudence, particularly regarding the number of wajib prayers and certain accompanying practices.", "lessons": ["Salah is the second pillar of Islam and the line between faith and disbelief", "On the Day of Judgement, Salah will be the first deed to be accounted for", "Salah is a means of spiritual peace and closeness to Allah", "Regular Salah plays a supportive role in building character"], "practice": ["Try to perform the five daily prayers on time", "Appreciate the importance of praying in congregation", "Practise maintaining khushu (focus) in your prayer"], "disputed": {"agreed": "That the five daily obligatory prayers are compulsory upon every adult, sane Muslim is agreed upon by all scholars.", "differs": "Certain accompanying matters of prayer (such as where to place the hands, the rules of raising the hands, and the ruling on Qunut al-Nazilah) differ across the schools of jurisprudence.", "positions": [{"opinion": "Each school (Hanafi, Shafi'i, Maliki, Hanbali) follows its own evidence-based methodology.", "source": "The relevant books of fiqh — no single position is presented here as universally agreed upon."}]}}, "ar": {"title": "أهمية الصلاة ومكانتها", "summary": "الصلاة هي الركن الثاني من الإسلام وأول ما يُحاسب عليه العبد يوم القيامة. وهي صلة العبد المباشرة بربه، وتنهى عن الفحشاء والمنكر.", "intro": "الصلوات الخمس هي محور حياة المسلم. يعرض هذا المقال الأدلة القرآنية والحديثية على أهمية الصلاة.", "explanation": "الصلاة ليست مجرد شعيرة جسدية — بل فرصة للاتصال المباشر بالله خمس مرات يوميًا. ويناقش العلماء بالتفصيل الفروق بين الفرض والواجب والسنة، وتوجد خلافات فقهية بين المذاهب، خاصة في عدد الصلوات الواجبة وبعض الأعمال المرافقة لها.", "lessons": ["الصلاة الركن الثاني من الإسلام والفاصل بين الإيمان والكفر", "أول ما يُحاسب عليه العبد يوم القيامة هو الصلاة", "الصلاة وسيلة للطمأنينة الروحية والقرب من الله", "الصلاة المنتظمة تسهم في بناء الشخصية"], "practice": ["احرص على أداء الصلوات الخمس في وقتها", "أدرك أهمية الصلاة جماعة", "تدرّب على الحفاظ على الخشوع في الصلاة"], "disputed": {"agreed": "اتفق جميع العلماء على أن الصلوات الخمس المفروضة واجبة على كل مسلم بالغ عاقل.", "differs": "تختلف المذاهب الفقهية في بعض الأمور المرافقة للصلاة (مثل موضع وضع اليدين، وأحكام رفع اليدين، وحكم قنوت النازلة).", "positions": [{"opinion": "يتبع كل مذهب (الحنفي والشافعي والمالكي والحنبلي) منهجه القائم على أدلته الخاصة.", "source": "كتب الفقه ذات الصلة — لا يُقدَّم هنا أي رأي على أنه متفق عليه بالإجماع."}]}}}, "sawm-purpose": {"en": {"title": "What Is Fasting and Why Was It Made Obligatory", "summary": "Fasting in Ramadan is the third pillar of Islam. The Quran clearly states that its main purpose is to attain taqwa (God-consciousness).", "intro": "Fasting is not merely abstaining from food and drink but a training in self-restraint and attaining God-consciousness. This article presents the core Quranic evidence on the purpose of fasting.", "explanation": "The core goal of fasting is to attain taqwa — a consciousness of Allah that restrains a person from sin. While the Quran mentions that fasting was also obligatory upon earlier nations, reliable detail about the specific form of their fasting is limited, so no speculative information has been added here.", "lessons": ["The core goal of fasting is attaining taqwa, not merely staying hungry", "Fasting in Ramadan is obligatory upon every adult, healthy Muslim", "Exemptions exist for the sick, travellers and those with specific valid excuses", "Fasting teaches self-restraint, empathy and patience"], "practice": ["Follow the sunnah of delaying suhoor and hastening iftar", "Avoid backbiting, lying and idle talk while fasting", "Increase Quran recitation and charity during Ramadan"]}, "ar": {"title": "ما هو الصيام ولماذا فُرض", "summary": "صيام رمضان هو الركن الثالث من الإسلام. وقد بيّن القرآن بوضوح أن غايته الأساسية هي بلوغ التقوى.", "intro": "الصيام ليس مجرد الامتناع عن الطعام والشراب، بل تدريب على ضبط النفس وبلوغ التقوى. يعرض هذا المقال الأدلة القرآنية الأساسية على غاية الصيام.", "explanation": "الهدف الأساسي من الصيام هو بلوغ التقوى — وهي استشعار مراقبة الله الذي يمنع الإنسان من المعصية. وذكر القرآن أن الصيام فُرض أيضًا على الأمم السابقة، لكن التفاصيل الموثوقة عن شكل صيامهم محدودة، لذا لم تُضَف هنا معلومات تخمينية إضافية.", "lessons": ["الهدف الأساسي من الصيام بلوغ التقوى، لا مجرد الجوع", "صيام رمضان واجب على كل مسلم بالغ صحيح البدن", "توجد رخصة للمريض والمسافر ومن لديه عذر معتبر", "الصيام يعلّم ضبط النفس والتعاطف والصبر"], "practice": ["اتبع سنة تأخير السحور وتعجيل الفطور", "تجنّب الغيبة والكذب واللغو أثناء الصيام", "أكثر من تلاوة القرآن والصدقة في رمضان"]}}, "zakat-basics": {"en": {"title": "What Is Zakat and Who Receives It", "summary": "Zakat is the fourth pillar of Islam — an obligatory payment on wealth that reaches a set threshold, ensuring a fair distribution of wealth in society.", "intro": "Zakat is not merely charity — it is an act of worship with specific conditions. This article presents Quran-based evidence on the core concept of Zakat and who is entitled to receive it.", "explanation": "The specific calculation of Zakat (nisab, rate, and which assets it applies to) depends on the type and amount of wealth and the passing of one lunar year. Differences in fiqh may exist among the schools regarding the details of this calculation, so it is best to consult a trusted local scholar for one's personal Zakat calculation.", "lessons": ["Zakat is obligatory upon owners of wealth that reaches the nisab threshold", "The Quran specifically names eight categories entitled to receive Zakat", "Zakat maintains a balance of wealth in society", "Evading Zakat is strictly forbidden in the Quran and hadith"], "practice": ["Keep track of your wealth's nisab and lunar-year calculation", "Determine the correct Zakat amount with the help of a trusted scholar", "Ensure Zakat reaches the rightful recipients"]}, "ar": {"title": "ما هي الزكاة ولمن تُصرف", "summary": "الزكاة هي الركن الرابع من الإسلام — فريضة مالية على المال الذي بلغ نصابًا معينًا، تضمن التوزيع العادل للثروة في المجتمع.", "intro": "الزكاة ليست مجرد صدقة — بل عبادة لها شروط محددة. يعرض هذا المقال الأدلة القرآنية على المفهوم الأساسي للزكاة ومستحقيها.", "explanation": "يعتمد الحساب المحدد للزكاة (النصاب، النسبة، وأنواع المال الخاضعة لها) على نوع المال ومقداره ومرور حول قمري كامل. وقد توجد خلافات فقهية بين المذاهب في تفاصيل هذا الحساب، لذا يُستحسن استشارة عالم موثوق محليًا لحساب زكاتك الشخصية.", "lessons": ["الزكاة واجبة على من يملك مالًا بلغ النصاب", "حدد القرآن ثمانية أصناف مستحقين للزكاة", "الزكاة تحافظ على توازن الثروة في المجتمع", "التهرب من الزكاة محرّم تحريمًا شديدًا في القرآن والحديث"], "practice": ["تتبّع نصاب مالك وحسابك للحول القمري", "حدد مقدار زكاتك الصحيح بمساعدة عالم موثوق", "تأكد من وصول الزكاة إلى مستحقيها"]}}, "hajj-basics": {"en": {"title": "What Is Hajj and Why It Matters", "summary": "Hajj is the fifth pillar of Islam — obligatory once in a lifetime for those who are physically and financially able. It is a great act of worship tied to the memory of Ibrahim (AS).", "intro": "Hajj is the largest annual gathering symbolising the unity of the Muslim Ummah. This article presents Quranic evidence on the core rulings of Hajj.", "explanation": "Hajj is obligatory once in a lifetime, subject to physical and financial ability. Tawaf, Sa'i, Arafah, Muzdalifah, Mina and Rami — each step is connected to the events of Ibrahim (AS), Hajar (AS) and Ismail (AS). Detailed fiqh rulings for each rite will be added progressively in separate articles.", "lessons": ["Hajj is obligatory once in a lifetime for those physically and financially able", "Hajj is a symbol of the global unity of the Muslim Ummah", "Every step of Hajj commemorates the sacrifice of Ibrahim's (AS) family", "Certain restrictions must be observed while in the state of Ihram"], "practice": ["If able, begin preparing and saving for Hajj", "Learn the detailed rules of Hajj from reliable sources", "Repent from sins and purify your heart before Hajj"]}, "ar": {"title": "ما هو الحج وما أهميته", "summary": "الحج هو الركن الخامس من الإسلام — فرض مرة واحدة في العمر على القادر بدنيًا وماليًا. وهو عبادة عظيمة مرتبطة بذكرى إبراهيم عليه السلام.", "intro": "الحج هو أكبر تجمع سنوي يرمز إلى وحدة الأمة الإسلامية. يعرض هذا المقال الأدلة القرآنية على الأحكام الأساسية للحج.", "explanation": "الحج فرض مرة واحدة في العمر، بشرط الاستطاعة البدنية والمالية. الطواف والسعي وعرفة ومزدلفة ومنى والرمي — كل خطوة مرتبطة بأحداث إبراهيم وهاجر وإسماعيل عليهم السلام. ستُضاف الأحكام الفقهية التفصيلية لكل شعيرة تدريجيًا في مقالات منفصلة.", "lessons": ["الحج فرض مرة واحدة في العمر على المستطيع بدنيًا وماليًا", "الحج رمز للوحدة العالمية للأمة الإسلامية", "كل خطوة في الحج تخليد لتضحية أسرة إبراهيم عليه السلام", "توجد قيود خاصة يجب مراعاتها أثناء الإحرام"], "practice": ["ابدأ الاستعداد والادخار للحج إن استطعت", "تعلّم أحكام الحج التفصيلية من مصادر موثوقة", "تُب من الذنوب وطهّر قلبك قبل الحج"]}}, "adab-greeting-permission": {"en": {"title": "The Etiquette of Greeting and Seeking Permission", "summary": "Giving salam and seeking permission before entering another's home is an important part of Islamic etiquette that preserves mutual respect and privacy.", "intro": "Islam has organised every social interaction with etiquette. This article presents Quranic guidance on greeting and seeking permission.", "explanation": "Salam is not merely a greeting, it is a dua — 'Assalamu Alaikum' means 'may peace be upon you.' The ruling on seeking permission is set to protect people's privacy and dignity.", "lessons": ["Giving salam is sunnah, returning it is obligatory", "Permission must be sought before entering another's home", "Salam increases love and harmony in society", "Mockery and sarcasm go against Islamic etiquette"], "practice": ["Make a habit of greeting both those you know and those you don't", "Follow the sunnah of seeking permission three times before entering someone's home", "Make a habit of returning the full greeting (Wa Alaikumus Salam)"]}, "ar": {"title": "آداب السلام والاستئذان", "summary": "إلقاء السلام والاستئذان قبل دخول بيوت الآخرين جزء مهم من الآداب الإسلامية التي تحفظ الاحترام المتبادل والخصوصية.", "intro": "نظّم الإسلام كل سلوك اجتماعي بآداب خاصة. يعرض هذا المقال الإرشادات القرآنية حول السلام والاستئذان.", "explanation": "السلام ليس مجرد تحية، بل دعاء — فمعنى 'السلام عليكم' هو 'ليحل عليك السلام'. وشُرع الاستئذان لحماية خصوصية الناس وكرامتهم.", "lessons": ["إلقاء السلام سنة، وردّه واجب", "يجب الاستئذان قبل دخول بيوت الآخرين", "السلام يزيد المحبة والألفة في المجتمع", "السخرية والاستهزاء يخالفان الأدب الإسلامي"], "practice": ["اعتد إلقاء السلام على من تعرف ومن لا تعرف", "اتبع سنة الاستئذان ثلاث مرات قبل دخول بيت أحد", "اعتد رد السلام كاملًا (وعليكم السلام)"]}}, "halal-earning-riba": {"en": {"title": "Halal Earning and Avoiding Riba", "summary": "Earning a halal livelihood carries immense importance in Islam, and riba (interest) is clearly declared unlawful in the Quran.", "intro": "Honesty in financial dealings is a fundamental part of the Islamic way of life. This article presents Quranic evidence on halal earning and the ruling on riba.", "explanation": "In Islam, the path to earning wealth must be honest and transparent — one must avoid fraud, cheating in measurement, false advertising and interest-based transactions. Exactly what falls under riba in modern banking and financial transactions is a subject of detailed fiqh discussion, and sometimes disagreement, among contemporary Islamic economists; a qualified scholar's advice is needed for a final ruling on this matter.", "lessons": ["Trade is halal, but riba (interest) is clearly forbidden in the Quran", "Fraud and cheating in measurement are strictly forbidden in Islam", "Halal earning is considered one of the conditions for a dua to be accepted", "It is best to be cautious of doubtful (mushtabah) matters"], "practice": ["Maintain transparency and honesty in business dealings", "Avoid interest-based loans and investments as much as possible", "Consult a trusted scholar when in doubt about a financial decision"], "disputed": {"agreed": "That riba (interest) in its clear, classical form is forbidden is agreed upon by all scholars.", "differs": "Whether certain modern financial instruments and banking products fall under riba is a matter of detailed, sometimes differing, discussion among contemporary Islamic economists and fiqh councils.", "positions": [{"opinion": "Different contemporary fiqh councils and scholars sometimes reach different conclusions on the same modern financial instrument.", "source": "Contemporary fiqh council resolutions — no single position is presented here as final or universally agreed upon."}]}}, "ar": {"title": "الكسب الحلال والابتعاد عن الربا", "summary": "للكسب الحلال أهمية عظمى في الإسلام، وقد حرّم القرآن الربا تحريمًا صريحًا.", "intro": "الصدق في المعاملات المالية جزء أساسي من نمط الحياة الإسلامي. يعرض هذا المقال الأدلة القرآنية على الكسب الحلال وحكم الربا.", "explanation": "يجب أن يكون طريق كسب المال في الإسلام صادقًا وشفافًا — بالابتعاد عن الغش والتطفيف في الكيل والإعلان الكاذب والمعاملات الربوية. وما يندرج بالضبط تحت الربا في المعاملات المصرفية والمالية الحديثة موضوع نقاش فقهي مفصّل، وأحيانًا خلافي، بين الاقتصاديين الإسلاميين المعاصرين؛ ويحتاج الأمر لاستشارة عالم مؤهل للحكم النهائي فيه.", "lessons": ["التجارة حلال، لكن الربا محرّم صراحة في القرآن", "الغش والتطفيف في الكيل محرّمان تحريمًا شديدًا في الإسلام", "الكسب الحلال يُعد من شروط استجابة الدعاء", "يُستحسن الحذر من الأمور المشتبهة"], "practice": ["حافظ على الشفافية والصدق في المعاملات التجارية", "تجنّب القروض والاستثمارات الربوية قدر الإمكان", "استشر عالمًا موثوقًا عند الشك في قرار مالي"], "disputed": {"agreed": "اتفق جميع العلماء على تحريم الربا بصورته الواضحة التقليدية.", "differs": "يختلف الاقتصاديون الإسلاميون المعاصرون ومجامع الفقه في اعتبار بعض الأدوات المالية والمنتجات المصرفية الحديثة من الربا أم لا.", "positions": [{"opinion": "تصل مجامع الفقه المعاصرة والعلماء أحيانًا إلى استنتاجات مختلفة حول نفس الأداة المالية الحديثة.", "source": "قرارات مجامع الفقه المعاصرة — لا يُقدَّم هنا أي رأي على أنه نهائي أو متفق عليه بالإجماع."}]}}}, "seerah-uswah": {"en": {"title": "The Messenger of Allah ﷺ — The Excellent Example", "summary": "Allah declares in the Quran that the Messenger of Allah ﷺ is an excellent example for the believers, and describes his character as magnificent.", "intro": "The foundation of studying the Seerah is following the Messenger of Allah ﷺ as an example. This article presents direct Quranic evidence on this; detailed events of the Seerah (birth, migration, battles, etc.) will be added in separate, sourced articles in the future.", "explanation": "These two verses establish the life and character of the Messenger of Allah ﷺ as a model to be followed. Specific events of the Seerah (such as the date of the Hijrah, detailed accounts of battles) will be added progressively, subject to verification from historical Seerah works and hadith, so that weak narrations and reliable narrations remain clearly distinguished.", "lessons": ["The Messenger of Allah ﷺ is the best example for believers", "His character is declared 'magnificent' in the Quran", "Studying the Seerah means not just knowing history, but following his character", "It is important that weak historical narrations and reliable ones are clearly distinguished"], "practice": ["Study the biography of the Messenger of Allah ﷺ from reliable Seerah works", "Apply his character traits (honesty, patience, kindness) in your own life", "Avoid spreading weak or unverified stories"]}, "ar": {"title": "رسول الله ﷺ — القدوة الحسنة", "summary": "أعلن الله في القرآن أن رسوله ﷺ أسوة حسنة للمؤمنين، ووصف خلقه بأنه عظيم.", "intro": "أساس دراسة السيرة هو اتباع رسول الله ﷺ قدوةً. يعرض هذا المقال الأدلة القرآنية المباشرة على ذلك؛ وستُضاف أحداث السيرة التفصيلية (المولد، الهجرة، الغزوات، إلخ) مستقبلًا في مقالات منفصلة وموثّقة.", "explanation": "تُرسّخ هاتان الآيتان حياة رسول الله ﷺ وخلقه كقدوة يُقتدى بها. وستُضاف أحداث السيرة المحددة (مثل تاريخ الهجرة، وتفاصيل الغزوات) تدريجيًا بعد التحقق من كتب السيرة التاريخية والحديث، بحيث تبقى الروايات الضعيفة والموثوقة متمايزة بوضوح.", "lessons": ["رسول الله ﷺ هو القدوة المثلى للمؤمنين", "وُصف خلقه في القرآن بأنه 'عظيم'", "دراسة السيرة لا تعني معرفة التاريخ فقط، بل اتباع الخلق", "من المهم تمييز الروايات التاريخية الضعيفة عن الموثوقة بوضوح"], "practice": ["ادرس سيرة رسول الله ﷺ من كتب السيرة الموثوقة", "طبّق صفاته الخلقية (الصدق، الصبر، الرحمة) في حياتك", "تجنّب نشر القصص الضعيفة أو غير المثبتة"]}}, "akhlaq-sabr": {"en": {"title": "Sabr (Patience) — A Pillar of Islamic Character", "summary": "Sabr, or patience, is a fundamental quality of Islamic character, giving one the strength to remain steadfast through hardship, difficulty and worship.", "intro": "The Quran repeatedly praises the patient and gives them glad tidings. This article presents the core Quranic evidence on sabr.", "explanation": "Sabr is traditionally discussed in three forms: steadfastness in obedience to Allah, patience in restraining from sin, and patience through calamity and hardship. Sabr does not mean passivity, but maintaining trust in Allah through hardship.", "lessons": ["Sabr is an essential part of faith", "The Quran gives special glad tidings to the patient", "Sabr does not mean silently enduring, but patience while maintaining trust in Allah", "Prayer and sabr are mentioned together as means of seeking help"], "practice": ["Recite 'Inna lillahi wa inna ilayhi raji'un' in times of calamity", "Seek Allah's help through prayer in hard times", "Practise patience by controlling anger and avoiding haste"]}, "ar": {"title": "الصبر — ركن من أركان الأخلاق الإسلامية", "summary": "الصبر خصلة أساسية من خصال الشخصية الإسلامية، يمنح المرء قوة الثبات أمام الشدائد والمشقة والعبادة.", "intro": "يمدح القرآن الصابرين مرارًا ويبشّرهم. يعرض هذا المقال الأدلة القرآنية الأساسية على الصبر.", "explanation": "يُناقش الصبر تقليديًا في ثلاث صور: الثبات على طاعة الله، والصبر عن المعصية، والصبر عند المصائب والشدائد. الصبر لا يعني السلبية، بل الحفاظ على الثقة بالله وسط المشقة.", "lessons": ["الصبر جزء أساسي من الإيمان", "للصابرين بشارة خاصة في القرآن", "الصبر لا يعني السكوت على الأذى، بل التحمل مع الثقة بالله", "ذُكرت الصلاة والصبر معًا كوسيلتين للاستعانة"], "practice": ["اقرأ 'إنا لله وإنا إليه راجعون' عند المصيبة", "اطلب عون الله بالصلاة في الأوقات الصعبة", "تدرّب على الصبر بضبط الغضب وتجنب التسرع"]}}, "parents-rights": {"en": {"title": "Good Conduct Towards One's Parents", "summary": "In Islam, the command to treat one's parents well comes immediately after the command to worship Allah — an important duty upon every child.", "intro": "Among family bonds, the rights of parents hold special importance in Islam. This article presents Quranic evidence on this.", "explanation": "In the Quran, good conduct towards parents is mentioned immediately after the command to worship Allah, indicating the importance of this right. Caring for parents in old age, speaking to them gently, and praying for them — all of this is part of this good conduct.", "lessons": ["After worshipping Allah, the rights of parents are the most important", "Even a word of annoyance towards parents in old age is forbidden", "Praying for one's parents is a child's duty", "Disobedience to parents is considered a major sin in Islam"], "practice": ["Build the habit of praying for your parents daily", "Speak to them gently and respectfully", "Care for their physical and emotional needs in old age"]}, "ar": {"title": "بر الوالدين", "summary": "جاء الأمر بالإحسان إلى الوالدين في الإسلام مباشرة بعد الأمر بعبادة الله — وهو واجب مهم على كل ابن.", "intro": "من بين الروابط الأسرية، تحظى حقوق الوالدين بأهمية خاصة في الإسلام. يعرض هذا المقال الأدلة القرآنية على ذلك.", "explanation": "جاء الأمر بالإحسان إلى الوالدين في القرآن مباشرة بعد الأمر بعبادة الله، مما يدل على أهمية هذا الحق. ورعاية الوالدين في كبرهما، ومخاطبتهما بلين، والدعاء لهما — كل ذلك من هذا الإحسان.", "lessons": ["بعد عبادة الله، حق الوالدين هو الأهم", "يُحرَّم حتى التأفف من الوالدين في كبرهما", "الدعاء للوالدين واجب على الابن", "عقوق الوالدين من الكبائر في الإسلام"], "practice": ["اعتد الدعاء لوالديك يوميًا", "خاطبهما بلين واحترام", "اعتنِ باحتياجاتهما الجسدية والنفسية في الكبر"]}}, "daily-morning-evening": {"en": {"title": "Daily Morning and Evening Practices", "summary": "Morning and evening dhikr and dua keep a believer's daily life connected to the remembrance of Allah and provide spiritual protection.", "intro": "Beginning and ending the day with remembrance of Allah is sunnah. This article presents Quranic guidance on this; for the specific Arabic text and translation of these duas, see the 'Morning & Evening' category in the Dua & Amal section below, where verified duas from the Hisn al-Muslim collection load directly.", "explanation": "It is sunnah to begin and end every daily task — waking up, eating, leaving the house — with a specific dua. Rather than re-writing the actual Arabic text of these duas here, they are linked directly to the verified live data in the Dua & Amal section, so that no dua is ever copied incorrectly.", "lessons": ["Beginning and ending the day with remembrance of Allah is sunnah", "Regular dhikr brings peace to the heart", "Small daily duas turn everyday life into worship", "Consistency is better than doing more only occasionally"], "practice": ["Recite the prescribed duas upon waking in the morning and before sleeping at night", "Memorise the duas of the 'Morning & Evening' category from the Dua & Amal section", "Build a habit of reciting short duas before and after daily tasks"]}, "ar": {"title": "أذكار الصباح والمساء اليومية", "summary": "يربط ذكر الصباح والمساء والدعاء حياة المؤمن اليومية بذكر الله ويمنحه حماية روحية.", "intro": "بدء اليوم وختامه بذكر الله سنة. يعرض هذا المقال الإرشاد القرآني حول ذلك؛ وللنص العربي والترجمة الدقيقة لهذه الأذكار، راجع فئة 'الصباح والمساء' في قسم الدعاء والعمل أدناه، حيث تُحمَّل الأذكار الموثقة من حصن المسلم مباشرة.", "explanation": "من السنة بدء كل عمل يومي — الاستيقاظ، الأكل، الخروج من المنزل — وختامه بدعاء محدد. وبدلًا من إعادة كتابة النص العربي الفعلي لهذه الأدعية هنا، تم ربطها مباشرة بالبيانات الحية الموثقة في قسم الدعاء والعمل، حتى لا يُنسخ أي دعاء بشكل خاطئ.", "lessons": ["بدء اليوم وختامه بذكر الله سنة", "الذكر المنتظم يجلب الطمأنينة للقلب", "الأدعية اليومية الصغيرة تحوّل الحياة اليومية إلى عبادة", "المداومة خير من كثرة العمل أحيانًا"], "practice": ["اقرأ الأذكار المحددة عند الاستيقاظ صباحًا وقبل النوم ليلًا", "احفظ أذكار فئة 'الصباح والمساء' من قسم الدعاء والعمل", "اعتد قراءة أدعية قصيرة قبل وبعد الأعمال اليومية"]}}, "dua-acceptance": {"en": {"title": "The Conditions for Answered Dua and Closeness to Allah", "summary": "Allah is extremely close to His servant and answers every call — this promise is stated directly in the Quran.", "intro": "Dua is the believer's most powerful weapon. This article presents the core Quranic promises regarding dua; for duas for specific occasions, see the Dua & Amal section below.", "explanation": "Some conditions and etiquettes for a dua's acceptance are mentioned in hadith — such as halal earning, sincerity, firm belief, and beginning the dua with praise of Allah and salutations upon the Prophet ﷺ. Each specific dua and its hadith reference is included, separately verified, in the Dua & Amal section.", "lessons": ["Allah is extremely close to His servant and He hears every dua", "Sincerity and firm belief are essential for a dua to be accepted", "Halal earning is an important condition for a dua's acceptance", "A dua is never rejected — it is either granted directly, protects from harm, or is stored for the Hereafter"], "practice": ["Begin your dua with praise of Allah and salutations upon the Messenger of Allah ﷺ", "Make dua with firm belief and sincerity", "Learn verified duas for various occasions from the Dua & Amal section"]}, "ar": {"title": "شروط استجابة الدعاء وقرب الله من عبده", "summary": "الله قريب جدًا من عبده ويجيب كل نداء — وهذا وعد صريح ورد في القرآن.", "intro": "الدعاء أقوى سلاح للمؤمن. يعرض هذا المقال وعود القرآن الأساسية بشأن الدعاء؛ ولأدعية مناسبات محددة، راجع قسم الدعاء والعمل أدناه.", "explanation": "ورد في الحديث بعض شروط وآداب استجابة الدعاء — مثل الكسب الحلال، والإخلاص، وحسن الظن بالله، وبدء الدعاء بحمد الله والصلاة على النبي ﷺ. وكل دعاء محدد ومرجعه الحديثي مُدرج، بعد تحقق منفصل، في قسم الدعاء والعمل.", "lessons": ["الله قريب جدًا من عبده ويسمع كل دعاء", "الإخلاص وحسن الظن بالله ضروريان لاستجابة الدعاء", "الكسب الحلال شرط مهم لاستجابة الدعاء", "الدعاء لا يُرد أبدًا — إما يُستجاب مباشرة، أو يدفع بلاءً، أو يُدّخر للآخرة"], "practice": ["ابدأ دعاءك بحمد الله والصلاة على رسول الله ﷺ", "ادعُ بيقين وإخلاص", "تعلّم أدعية موثقة لمناسبات مختلفة من قسم الدعاء والعمل"]}}, "shirk-meaning": {"en": {"title": "What is Shirk? — The Gravest Sin Against Tawheed", "summary": "Shirk means associating partners with Allah in worship, obedience or belief. The Quran calls it the greatest wrong, and an unforgivable sin if a person dies upon it without repentance.", "intro": "Shirk stands directly opposite Tawheed. Just as Tawheed is the foundation of Islam, shirk is the gravest sin that undermines it. This article discusses the meaning of shirk, its forms, and how to guard against it.", "explanation": "Scholars generally divide shirk into two categories. Major shirk (shirk akbar) includes praying directly to someone other than Allah, seeking help from graves or idols, or regarding anyone as equal to Allah in creation or control — this removes a person from the fold of Islam if they die upon it unrepentant. Minor shirk (shirk asghar) includes showing off in good deeds (riya) or swearing by other than Allah's name — it does not expel a person from Islam but damages the completeness of one's Tawheed and is treated as a very serious sin. Riya is called 'hidden shirk' in hadith, since it can creep into the heart unnoticed. Shirk is considered the gravest sin because it is a direct violation of Allah's unique right, whereas other sins are committed against oneself or others. As long as a person is alive, sincere repentance from shirk is always accepted.", "lessons": ["Shirk is the direct opposite of Tawheed and nullifies a person's standing in Islam", "There are two kinds of shirk — major (akbar) and minor (asghar) — and both must be guarded against", "Riya (showing off) is a form of minor shirk", "Dying upon unrepented shirk is unforgivable, but the door of repentance remains open throughout life"], "practice": ["Check that your intention in worship is for Allah's pleasure alone", "Build the habit of seeking help and placing trust in Allah alone", "Regularly examine yourself to guard against showing off in good deeds"]}, "ar": {"title": "ما هو الشرك؟ — أعظم الذنوب المخالفة للتوحيد", "summary": "الشرك هو إشراك غير الله في العبادة أو الطاعة أو الاعتقاد. وصفه القرآن بأنه أعظم الظلم، وذنب لا يُغفر إن مات عليه صاحبه دون توبة.", "intro": "الشرك هو النقيض المباشر للتوحيد. فكما أن التوحيد أساس الإسلام، فإن الشرك أعظم ذنب يهدم هذا الأساس. يناقش هذا المقال معنى الشرك وأشكاله وسبل الوقاية منه.", "explanation": "يقسّم العلماء الشرك عادة إلى قسمين: الشرك الأكبر — كدعاء غير الله مباشرة، أو الاستغاثة بالقبور أو الأصنام، أو اعتقاد مساواة أحد لله في الخلق أو التدبير — وهذا يُخرج صاحبه من الإسلام إن مات عليه دون توبة. والشرك الأصغر — كالرياء في الأعمال الصالحة، أو الحلف بغير الله — لا يُخرج من الإسلام لكنه يَنقص كمال التوحيد ويُعد ذنبًا عظيمًا. وسُمّي الرياء 'الشرك الخفي' في الحديث لأنه قد يتسلل إلى القلب دون شعور. ويُعد الشرك أعظم الذنوب لأنه انتهاك مباشر لحق الله الخالص، بخلاف سائر الذنوب التي تقع على النفس أو الغير. وما دام العبد حيًا فباب التوبة من الشرك مفتوح دائمًا.", "lessons": ["الشرك نقيض مباشر للتوحيد ويُبطل مكانة العبد في الإسلام", "هناك نوعان من الشرك — الأكبر والأصغر — ويجب الحذر من كليهما", "الرياء صورة من صور الشرك الأصغر", "الموت على الشرك دون توبة لا يُغفر، لكن باب التوبة مفتوح طوال الحياة"], "practice": ["تحقق أن نيتك في العبادة خالصة لوجه الله وحده", "اعتد طلب العون والتوكل على الله وحده", "راجع نفسك باستمرار للحذر من الرياء في الأعمال الصالحة"]}}, "iman-six-pillars": {"en": {"title": "The Foundations of Iman — The Six Pillars of Faith", "summary": "Faith rests on six foundational pillars — belief in Allah, the angels, the revealed books, the messengers, the Last Day, and divine decree. These six are clearly listed in the famous hadith of Jibril.", "intro": "One day a stranger came to the Messenger of Allah ﷺ and asked about Islam, Iman and Ihsan — it later became known that this was the angel Jibril, sent to teach the Companions their religion. This well-known hadith lays out the six pillars of faith most clearly.", "explanation": "The six pillars named in this hadith are: (1) belief in Allah — that He is one, without partner; (2) belief in the angels — created from light, wholly devoted to Allah's obedience; (3) belief in the revealed scriptures — the Torah, the Gospel, the Psalms, and the Quran as the final and preserved revelation; (4) belief in the prophets and messengers — from Adam (AS) to the final prophet Muhammad ﷺ; (5) belief in the Last Day — the resurrection, the reckoning and the recompense; (6) belief in divine decree (qadar) — that good and evil both fall under Allah's knowledge and will, while a person still remains accountable for their own choices. These six matters are deeply interconnected and form the core structure of Islamic creed; classical works of Aqeedah (such as Al-'Aqidah at-Tahawiyyah) discuss each of them in detail.", "lessons": ["The six pillars of faith are inseparably linked to one another", "The hadith of Jibril clarifies Islam, Iman and Ihsan together in a single narration", "Belief in qadar does not remove a person's responsibility for their own actions", "Iman is not mere verbal acknowledgment but firm conviction of the heart"], "practice": ["Learn about each of the six pillars individually", "Read the Quran's descriptions of the angels and earlier prophets", "Strive for patience and contentment with both the good and difficult sides of qadar"]}, "ar": {"title": "أصول الإيمان — أركان الإيمان الستة", "summary": "يقوم الإيمان على ستة أركان أساسية — الإيمان بالله وملائكته وكتبه ورسله واليوم الآخر والقدر. وردت هذه الأركان الستة بوضوح في حديث جبريل المشهور.", "intro": "في أحد الأيام جاء رجل غريب إلى رسول الله ﷺ وسأله عن الإسلام والإيمان والإحسان — وتبيّن لاحقًا أنه جبريل عليه السلام، جاء ليعلّم الصحابة دينهم. وقد بيّن هذا الحديث المشهور أركان الإيمان الستة بأوضح صورة.", "explanation": "الأركان الستة الواردة في هذا الحديث هي: (١) الإيمان بالله — أنه واحد لا شريك له؛ (٢) الإيمان بالملائكة — المخلوقين من نور، المتفانين في طاعة الله؛ (٣) الإيمان بالكتب المنزّلة — التوراة والإنجيل والزبور والقرآن بوصفه الوحي الأخير المحفوظ؛ (٤) الإيمان بالأنبياء والرسل — من آدم عليه السلام إلى خاتم الأنبياء محمد ﷺ؛ (٥) الإيمان باليوم الآخر — البعث والحساب والجزاء؛ (٦) الإيمان بالقدر — أن الخير والشر كليهما بعلم الله وإرادته، مع بقاء الإنسان مسؤولاً عن اختياراته. وترتبط هذه الأركان الستة ارتباطًا وثيقًا وتشكّل البنية الأساسية للعقيدة الإسلامية، وتناولتها كتب العقيدة التقليدية (كالعقيدة الطحاوية) بتفصيل واسع.", "lessons": ["أركان الإيمان الستة مترابطة ارتباطًا لا ينفصل", "حديث جبريل يوضّح الإسلام والإيمان والإحسان معًا في رواية واحدة", "الإيمان بالقدر لا يُسقط مسؤولية الإنسان عن أفعاله", "الإيمان ليس مجرد إقرار لفظي بل يقين قلبي راسخ"], "practice": ["تعرّف على كل ركن من الأركان الستة على حدة", "اقرأ وصف القرآن للملائكة والأنبياء السابقين", "اسعَ للصبر والرضا في القدر خيره وشره"]}}, "wudu-taharah": {"en": {"title": "Wudu and Purification — A Precondition for Salah", "summary": "Purification (taharah) is the first condition for a valid prayer. The Quran clearly describes the steps of wudu, and hadith state that prayer performed without it is not accepted.", "intro": "Before standing for prayer, the body, clothing and place of prayer must be pure. This article presents the Quranic basis for wudu and the hadith on its importance.", "explanation": "Wudu is not merely physical cleanliness — it is a condition for the validity of prayer. Hadith mention urination, defecation, passing wind, and deep sleep among the things that break wudu. The obligatory acts of wudu — washing the face, the hands up to the elbows, wiping part of the head, and washing the feet up to the ankles — are stated directly in the Quran. Additional sunnah acts such as rinsing the mouth and nose are mentioned in hadith, and some detailed fiqh differences exist among the schools regarding which of these are obligatory versus recommended. The same verse also mentions tayammum (dry ablution) for when water is unavailable or cannot be used, reflecting the ease and flexibility built into Islamic law.", "lessons": ["Purification is the first condition for a valid prayer", "Prayer performed after wudu has broken, without renewing it, is not accepted", "The Quran itself states the basic steps of wudu", "The allowance of tayammum when water is unavailable reflects Islam's ease"], "practice": ["Pay careful attention to washing each part of wudu properly", "Stay aware of the things that break wudu", "Follow the sunnah of beginning wudu by saying Bismillah"], "disputed": {"agreed": "That wudu is a condition for prayer, and that its Quran-stated obligatory parts (face, hands, wiping the head, feet) must be performed, is agreed upon by all schools.", "differs": "Whether certain additional sunnah-based parts of wudu (such as rinsing the mouth, the nose, or the extent of wiping the head) are obligatory or recommended is a matter of detailed fiqh difference among the schools.", "positions": [{"opinion": "Each school follows its own evidence-based methodology in ruling on these additional parts.", "source": "The relevant books of fiqh — no single position is presented here as universally agreed upon."}]}}, "ar": {"title": "الوضوء والطهارة — شرط لصحة الصلاة", "summary": "الطهارة أول شروط صحة الصلاة. وقد بيّن القرآن خطوات الوضوء بوضوح، وورد في الحديث أن الصلاة بغير وضوء لا تُقبل.", "intro": "قبل الوقوف للصلاة يجب أن يكون الجسد والثوب ومكان الصلاة طاهرًا. يعرض هذا المقال الأساس القرآني للوضوء والأحاديث الواردة في أهميته.", "explanation": "الوضوء ليس مجرد نظافة جسدية، بل شرط لصحة الصلاة. وذكرت الأحاديث من نواقض الوضوء البول والغائط وخروج الريح والنوم العميق. أما فروض الوضوء — غسل الوجه واليدين إلى المرفقين ومسح جزء من الرأس وغسل القدمين إلى الكعبين — فقد وردت مباشرة في القرآن. وذُكرت في الحديث أعمال سنية إضافية كالمضمضة والاستنشاق، وتوجد خلافات فقهية تفصيلية بين المذاهب حول كون بعضها فرضًا أو سنة. وذكرت الآية نفسها أيضًا حكم التيمم عند تعذر الماء، وهو ما يعكس يسر الشريعة الإسلامية ومرونتها.", "lessons": ["الطهارة أول شروط صحة الصلاة", "الصلاة بعد انتقاض الوضوء دون تجديده لا تُقبل", "القرآن نفسه يبيّن الخطوات الأساسية للوضوء", "رخصة التيمم عند تعذر الماء تعكس يسر الإسلام"], "practice": ["اعتنِ بغسل كل عضو من أعضاء الوضوء كما ينبغي", "كن واعيًا بنواقض الوضوء", "اتبع سنة البدء بالوضوء بالبسملة"], "disputed": {"agreed": "اتفقت المذاهب على أن الوضوء شرط للصلاة، وأن فروضه الواردة في القرآن (الوجه، اليدين، مسح الرأس، القدمين) واجبة الأداء.", "differs": "تختلف المذاهب في تفاصيل فقهية حول بعض الأعمال السنية الإضافية في الوضوء (كالمضمضة والاستنشاق ومقدار مسح الرأس) هل هي واجبة أم مستحبة.", "positions": [{"opinion": "يتبع كل مذهب منهجه الخاص القائم على أدلته في هذه الأعمال الإضافية.", "source": "كتب الفقه ذات الصلة — لا يُقدَّم هنا أي رأي على أنه متفق عليه بالإجماع."}]}}}, "salah-jamaah": {"en": {"title": "The Virtue of Praying in Congregation", "summary": "Praying in congregation carries twenty-seven times the reward of praying alone — a virtue clearly stated in authentic hadith.", "intro": "Praying together in congregation at the mosque is a highly significant act in Islam, one that builds unity and solidarity within the Muslim community. This article presents the hadith on the virtue of congregational prayer.", "explanation": "This immense reward for congregational prayer carries several wisdoms — it builds acquaintance and brotherhood among worshippers, teaches equality as rich and poor stand shoulder to shoulder, and cultivates a mosque-centred rhythm of life. Whether congregational prayer is obligatory, necessary, or a strongly emphasised sunnah is a matter of detailed fiqh discussion among scholars; most scholars regard it as a strongly emphasised and important practice, particularly for able-bodied men. A valid excuse — such as illness, travel, or heavy rain — is mentioned in hadith as grounds for missing the congregation. Most jurists hold that praying at home is preferable for women, though attending the mosque in congregation remains permissible for them too.", "lessons": ["Congregational prayer carries twenty-seven times the reward of praying alone", "Congregation builds brotherhood and unity within the Muslim community", "A valid excuse permits missing the congregation", "Congregational prayer gives a practical lesson in equality and humility"], "practice": ["Where possible, pray the five daily prayers in congregation at the mosque", "Try to stand in the first row and keep the rows straight", "When missing congregation, check whether the reason is a valid excuse"]}, "ar": {"title": "فضل صلاة الجماعة", "summary": "صلاة الجماعة تفضل صلاة الفرد بسبع وعشرين درجة — وردت هذه الفضيلة صراحة في الحديث الصحيح.", "intro": "أداء الصلاة جماعة في المسجد عمل عظيم الشأن في الإسلام، يبني الوحدة والتلاحم بين المسلمين. يعرض هذا المقال الحديث الوارد في فضل صلاة الجماعة.", "explanation": "لهذا الثواب العظيم لصلاة الجماعة حِكَم عديدة — منها تعارف المصلين وتآخيهم، وتعليم المساواة حين يقف الغني والفقير جنبًا إلى جنب، وترسيخ نمط حياة مرتبط بالمسجد. أما كون صلاة الجماعة فرضًا أو واجبًا أو سنة مؤكدة، ففيه تفصيل فقهي بين العلماء؛ ويرى أكثرهم أنها سنة مؤكدة عظيمة الأهمية، خاصة للرجال القادرين. وذكر الحديث أن العذر المعتبر (كالمرض أو السفر أو المطر الشديد) يبيح التخلف عن الجماعة. ويرى أكثر الفقهاء أن الصلاة في البيت أفضل للمرأة، مع جواز حضورها الجماعة في المسجد.", "lessons": ["صلاة الجماعة تفضل صلاة الفرد بسبع وعشرين درجة", "الجماعة تبني الأخوة والوحدة بين المسلمين", "العذر المعتبر يبيح التخلف عن الجماعة", "صلاة الجماعة درس عملي في المساواة والتواضع"], "practice": ["اجتهد في أداء الصلوات الخمس جماعة في المسجد قدر الإمكان", "احرص على الصف الأول وتسوية الصفوف", "عند التخلف عن الجماعة تحقق من وجود عذر معتبر"]}}, "laylatul-qadr": {"en": {"title": "Laylat al-Qadr — A Night Better Than a Thousand Months", "summary": "Laylat al-Qadr is a special night within the last ten nights of Ramadan, described in the Quran as better than a thousand months. Whoever worships on it has their past sins forgiven.", "intro": "Hidden within the last ten nights of Ramadan is a night whose worship outweighs a thousand months of worship. This article presents the Quranic and hadith basis for the importance of Laylat al-Qadr.", "explanation": "The exact date of Laylat al-Qadr is not specified, but hadith direct believers to seek it among the odd nights of the last ten nights of Ramadan (the 21st, 23rd, 25th, 27th and 29th), with the 27th night most frequently discussed. This night is distinguished as the night the Quran's revelation began, the night angels descend, and a night of peace lasting until dawn. The wisdom in not fixing its exact date is that believers remain devoted to worship throughout the whole last ten nights rather than just a single night. Hadith describe how the Messenger of Allah ﷺ would perform itikaf during the last ten nights and would wake his family for worship during them.", "lessons": ["Laylat al-Qadr's worship outweighs a thousand months of worship", "Its date is kept uncertain so believers devote the whole last ten nights to worship", "Worshipping with sincere faith and hope of reward brings forgiveness of past sins", "The odd nights, especially the 27th, are most frequently discussed as its likely date"], "practice": ["Increase voluntary prayer and Quran recitation during the last ten nights of Ramadan", "Spend extra time in dua and seeking forgiveness on the odd nights", "Attempt itikaf during the last ten nights where possible"]}, "ar": {"title": "ليلة القدر — ليلة خير من ألف شهر", "summary": "ليلة القدر ليلة خاصة ضمن العشر الأواخر من رمضان، وصفها القرآن بأنها خير من ألف شهر. ومن قامها إيمانًا واحتسابًا غُفر له ما تقدّم من ذنبه.", "intro": "تختبئ ضمن العشر الأواخر من رمضان ليلة عبادتها تفوق عبادة ألف شهر. يعرض هذا المقال الأساس القرآني والحديثي لأهمية ليلة القدر.", "explanation": "لم يُحدَّد تاريخ ليلة القدر بدقة، لكن الأحاديث توجّه المؤمنين لطلبها في الليالي الوترية من العشر الأواخر من رمضان (الحادية والعشرين، والثالثة والعشرين، والخامسة والعشرين، والسابعة والعشرين، والتاسعة والعشرين)، مع كون ليلة السابع والعشرين الأكثر ترجيحًا. وتتميز هذه الليلة بابتداء نزول القرآن فيها، ونزول الملائكة، وكونها ليلة سلام تمتد حتى الفجر. والحكمة من عدم تحديد تاريخها أن يظل المؤمنون مجتهدين في العبادة طوال العشر الأواخر لا في ليلة واحدة فقط. وورد في الحديث أن رسول الله ﷺ كان يعتكف العشر الأواخر ويوقظ أهله للعبادة فيها.", "lessons": ["عبادة ليلة القدر تفوق عبادة ألف شهر", "لم يُحدَّد تاريخها ليجتهد المؤمنون في العشر الأواخر كاملة", "من قامها إيمانًا واحتسابًا غُفر له ما تقدّم من ذنبه", "الليالي الوترية، وبخاصة السابعة والعشرون، هي الأكثر ترجيحًا"], "practice": ["أكثر من صلاة النافلة وتلاوة القرآن في العشر الأواخر من رمضان", "خصص وقتًا إضافيًا للدعاء والاستغفار في الليالي الوترية", "اجتهد في الاعتكاف في العشر الأواخر إن استطعت"]}}, "shawwal-six-fasts": {"en": {"title": "Voluntary Fasting and the Six Days of Shawwal", "summary": "Fasting six voluntary days in Shawwal after completing the obligatory fast of Ramadan carries the reward of fasting an entire year — a virtue stated in authentic hadith.", "intro": "Even after Ramadan ends, its reward can continue through a simple practice — fasting six voluntary days in the month of Shawwal. This article presents the hadith-based virtue of this act.", "explanation": "Scholars explain the arithmetic behind this hadith as follows: since a good deed in Islam is multiplied tenfold, the thirty days of Ramadan equal three hundred days, and the six days of Shawwal equal sixty days, together totalling a full year (360 days). These six days are not obligatory but a recommended (mustahabb) voluntary act. They may be fasted starting the day after Eid al-Fitr, at any point during Shawwal, either consecutively or on separate days — offering considerable flexibility. For those who still owe missed (qada) fasts from Ramadan, most scholars hold it preferable to complete those qada fasts first, though there is some difference of opinion on this point.", "lessons": ["The six days of Shawwal continue the momentum of Ramadan's fasting", "Fasting these six days carries the reward of fasting an entire year", "This fast is not obligatory but a recommended voluntary act", "These fasts may be observed consecutively or on separate days, whichever is convenient"], "practice": ["Plan to fast six convenient days sometime during Shawwal, starting the day after Eid", "If you still owe missed fasts from Ramadan, try to complete those first", "Maintain the habit of self-restraint built during Ramadan by continuing this fast"]}, "ar": {"title": "صيام النافلة وستة أيام من شوال", "summary": "صيام ستة أيام تطوعًا في شوال بعد إتمام فريضة صيام رمضان يعادل ثواب صيام سنة كاملة — وردت هذه الفضيلة في الحديث الصحيح.", "intro": "حتى بعد انتهاء رمضان يمكن أن يستمر ثوابه من خلال عمل بسيط — صيام ستة أيام تطوعًا في شهر شوال. يعرض هذا المقال فضيلة هذا العمل الواردة في الحديث.", "explanation": "يشرح العلماء حساب هذا الحديث كالتالي: بما أن الحسنة في الإسلام تُضاعف عشر مرات، فإن أيام رمضان الثلاثين تعادل ثلاثمائة يوم، وستة أيام شوال تعادل ستين يومًا، فيكتمل بذلك عام كامل (٣٦٠ يومًا). وهذه الأيام الستة ليست فرضًا بل عمل تطوعي مستحب. ويجوز صيامها ابتداءً من اليوم التالي لعيد الفطر في أي وقت من شهر شوال، متتابعة أو متفرقة، مما يمنح مرونة كبيرة. أما من عليه قضاء من رمضان، فيرى أكثر العلماء أن الأولى قضاء ذلك أولاً، مع وجود بعض الخلاف في هذه المسألة.", "lessons": ["ستة أيام شوال تواصل زخم صيام رمضان", "صيام هذه الأيام الستة يعادل ثواب صيام سنة كاملة", "هذا الصيام ليس فرضًا بل عمل تطوعي مستحب", "يمكن صيام هذه الأيام متتابعة أو متفرقة بحسب التيسير"], "practice": ["خطط لصيام ستة أيام مناسبة خلال شهر شوال ابتداءً من اليوم التالي للعيد", "إن كان عليك قضاء من رمضان فحاول إتمامه أولاً", "حافظ على عادة ضبط النفس التي اكتسبتها في رمضان من خلال متابعة هذا الصيام"]}}, "belief-angels": {"en": {"title": "Belief in the Angels", "summary": "Angels are Allah's unseen creation, who never disobey Him and are fully devoted to carrying out His commands. Belief in the angels is one of the six pillars of faith in Islam — without it, one's faith is incomplete.", "intro": "Beyond human sight, Allah has created a vast unseen realm — the angels. The Qur'an and authentic Hadith clearly describe their existence, nature and duties. This article explains what belief in the angels means and its evidence from the primary sources.", "explanation": "In Islamic creed, angels are an honoured creation of Allah whose exact number is known only to Him. Unlike humans and jinn, they possess no free will or desire — they never disobey Allah and only do what they are commanded. The Qur'an names several angels: Jibril (Gabriel), who delivered revelation to the prophets and is named directly in the Qur'an (Al-Baqarah 2:98); and Mika'il (Michael), named in the same verse. The Qur'an also states that noble recording angels are appointed over every person to record their deeds (Al-Infitar 82:10-12), and that a designated angel takes the soul at the time of death (As-Sajdah 32:11). It is also commonly taught in Islam that angels are created from light — a well-known part of Muslim belief, though this article cites only directly verifiable evidence (the Qur'an and the Hadith of Jibril). Belief in the angels means not merely acknowledging their existence, but living with the awareness that they constantly observe and record our actions.", "lessons": ["Belief in the angels is one of the six pillars of Iman, clearly stated in the Hadith of Jibril.", "Angels are entirely obedient to Allah's commands — they have no history of disobedience.", "Jibril (Gabriel) was entrusted with delivering revelation, and his name appears directly in the Qur'an.", "Noble recording angels (Kiraman Katibin) are permanently appointed to record every person's good and bad deeds.", "The exact number and full list of angels' names are not known to us — we should avoid speculative claims about what has not been established."], "practice": ["Remember at every moment that the angels are recording your words and deeds — this helps build self-restraint.", "Show gratitude for the Qur'an, which was delivered through Jibril, by studying and reflecting on it.", "Rely only on what is established from the Qur'an and Hadith regarding the angels, avoiding folklore or unfounded narrations."], "quranNote": "Al-Baqarah 2:285 — 'The Messenger has believed in what was revealed to him from his Lord, and [so have] the believers. All of them have believed in Allah and His angels and His books and His messengers...' — belief in the angels is named here as one of the believers' core traits.", "quran2Note": "Al-Baqarah 2:177 — in defining true righteousness, belief in Allah, the Last Day, the angels, the Book and the prophets is named as the foundation."}, "ar": {"title": "الإيمان بالملائكة", "summary": "الملائكة خَلقٌ من مخلوقات الله غير المرئية، لا يعصون الله أبدًا ويقومون بتنفيذ أوامره على أكمل وجه. والإيمان بالملائكة ركن من أركان الإيمان الستة؛ ولا يكتمل إيمان المرء دونه.", "intro": "خلق الله تعالى عالمًا غيبيًا واسعًا لا تُدركه أعين البشر، وهو عالم الملائكة. وقد وصف القرآن الكريم والسنة الصحيحة وجودهم وطبيعتهم ومهامهم وصفًا واضحًا. يوضح هذا المقال معنى الإيمان بالملائكة وأدلته من المصادر الأصلية.", "explanation": "الملائكة في العقيدة الإسلامية خلقٌ مكرَّم من خلق الله، لا يعلم عددهم على وجه الدقة إلا هو سبحانه. وخلافًا للإنس والجن، لا يملكون إرادة حرة أو هوى؛ فهم لا يعصون الله أبدًا ويفعلون ما يُؤمرون به. وقد سمّى القرآن بعض الملائكة: جبريل عليه السلام، الذي كان يبلّغ الوحي إلى الأنبياء، وقد ورد اسمه صراحة في القرآن (البقرة ٢:٩٨)؛ وميكائيل عليه السلام، الذي ورد اسمه في الآية نفسها. كما ذكر القرآن أن ملائكة كرامًا كاتبين موكَّلون بكل إنسان لتسجيل أعماله (الانفطار ٨٢: ١٠-١٢)، وأن ملَكًا معيّنًا يتوفى الأنفس عند الموت (السجدة ٣٢:١١). ومن المعروف أيضًا في التعليم الإسلامي أن الملائكة خُلقت من نور — وهذا جزء معروف من عقيدة المسلمين، وإن كان هذا المقال يقتصر على الاستشهاد بما يمكن التحقق منه مباشرة (القرآن وحديث جبريل). والإيمان بالملائكة لا يعني مجرد الإقرار بوجودهم، بل استحضار أنهم يراقبون أعمالنا ويسجلونها في كل لحظة.", "lessons": ["الإيمان بالملائكة ركن من أركان الإيمان الستة، وقد ورد ذلك صراحة في حديث جبريل.", "الملائكة مطيعون لأوامر الله تمام الطاعة، ولا سابقة لهم في العصيان.", "وُكِّل جبريل عليه السلام بتبليغ الوحي، وورد اسمه صراحة في القرآن الكريم.", "الملائكة الكرام الكاتبون موكَّلون بشكل دائم بتسجيل حسنات كل إنسان وسيئاته.", "لا نعلم العدد الدقيق للملائكة ولا كل أسمائهم، وينبغي تجنّب الادعاءات الظنية فيما لم يثبت."], "practice": ["تذكّر في كل لحظة أن الملائكة تسجّل أقوالك وأفعالك — فهذا يعين على ضبط النفس.", "اشكر الله على القرآن الذي بُلِّغ عبر جبريل عليه السلام، بتدارسه والتدبر فيه.", "اعتمد فيما يخص الملائكة على ما ثبت في القرآن والسنة فقط، وتجنّب الروايات الشعبية غير الموثقة."], "quranNote": "البقرة ٢:٢٨٥ — «آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ...» — يذكر الإيمان بالملائكة هنا كأحد أهم صفات المؤمنين.", "quran2Note": "البقرة ٢:١٧٧ — عند تعريف البر الحقيقي، يُذكر الإيمان بالله واليوم الآخر والملائكة والكتاب والنبيين كأساس له."}}, "belief-books": {"en": {"title": "Belief in the Revealed Books", "summary": "Allah revealed Scriptures through various prophets to guide humanity — the Torah, the Psalms, the Gospel, and finally the Qur'an. Belief in these revealed Books is an essential part of the six pillars of faith in Islam.", "intro": "Across history, Allah sent down Scriptures through different prophets to guide humanity. As Muslims, our faith is not limited to the Qur'an alone — we are also required to believe in the previous revealed Books, though under specific conditions. This article discusses the meaning of this belief and its evidence.", "explanation": "Allah revealed Scriptures through different prophets across the ages to guide humanity. Among the Books explicitly named in the Qur'an are: the Torah (Tawrat), given to Musa (Moses), described as containing guidance and light (Al-Ma'idah 5:44); the Psalms (Zabur), given to Dawud (David) (An-Nisa 4:163); the Gospel (Injil), given to 'Isa (Jesus), confirming the Torah that preceded it (Al-Ma'idah 5:46); and the 'Scrolls' (Suhuf) of Ibrahim and Musa (Al-A'la 87:19). The final and complete revelation is the Qur'an, sent down to Muhammad ﷺ, whose preservation Allah Himself has guaranteed — 'Indeed, it is We who sent down the Qur'an and indeed, We will be its guardian' (Al-Hijr 15:9). A Muslim's belief regarding the previous Books is twofold: (1) believing that these Books were genuinely revealed by Allah, and (2) acknowledging that over time their original texts were altered by human hands — something the Qur'an alludes to (Al-Ma'idah 5:13: 'they distort words from their proper usages'). Since the Qur'an is the only Book whose preservation Allah has guaranteed unaltered, Muslims rely exclusively on the Qur'an and the Sunnah of the Prophet ﷺ as the authoritative sources of religious law; the rulings of earlier scriptures have been abrogated by the Islamic Shari'ah.", "lessons": ["Allah revealed multiple Scriptures — including the Torah, the Psalms, the Gospel and the Qur'an — and the Qur'an names them explicitly.", "The Qur'an is the only Scripture whose preservation Allah Himself has guaranteed, and it remains unaltered.", "The Qur'an indicates that the earlier Scriptures were altered by human hands over time.", "The Qur'an abrogates the rulings of all previous Scriptures — so the Qur'an and Sunnah alone are the authoritative sources of Islamic law."], "practice": ["Regularly recite and study the Qur'an — it is Allah's final and preserved word.", "Maintain respect for the earlier prophets and hold a general belief in their Scriptures, while giving precedence to the Qur'an and Sunnah in matters of religious law.", "When discussing the revealed Books, rely only on what the Qur'an itself states, avoiding speculation."], "quranNote": "An-Nisa 4:136 — 'O you who have believed, believe in Allah and His Messenger and the Book that He sent down upon His Messenger and the Scripture which He sent down before...' — a direct instruction to believe in all previously revealed Books.", "quran2Note": "Al-Baqarah 2:285 — belief in Allah's Books is included among the core traits of the believers."}, "ar": {"title": "الإيمان بالكتب المُنزَّلة", "summary": "أنزل الله الكتب على أنبيائه هدايةً للبشرية — التوراة والزبور والإنجيل، وآخرها القرآن الكريم. والإيمان بهذه الكتب جزء أساسي من أركان الإيمان الستة.", "intro": "أنزل الله عبر التاريخ كتبًا على أنبياء مختلفين لهداية البشرية. وكمسلمين، لا يقتصر إيماننا على القرآن وحده، بل يجب أن نؤمن أيضًا بالكتب السابقة المُنزَّلة، وفق ضوابط محددة. يناقش هذا المقال معنى هذا الإيمان وأدلته.", "explanation": "أنزل الله كتبًا عبر أنبياء مختلفين عبر العصور لهداية البشرية. ومن الكتب المذكورة صراحة في القرآن: التوراة التي أُنزلت على موسى عليه السلام، ووُصفت بأن فيها هدى ونورًا (المائدة ٥:٤٤)؛ والزبور الذي أُوتيه داود عليه السلام (النساء ٤:١٦٣)؛ والإنجيل الذي أُوتيه عيسى عليه السلام مصدّقًا لما قبله من التوراة (المائدة ٥:٤٦)؛ وصحف إبراهيم وموسى عليهما السلام (الأعلى ٨٧:١٩). والوحي الأخير والكامل هو القرآن الكريم، الذي أُنزل على محمد ﷺ، وتكفّل الله بحفظه بنفسه: ﴿إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ﴾ (الحجر ١٥:٩). وإيمان المسلم بالكتب السابقة له وجهان: الأول، الإيمان بأنها أُنزلت فعلًا من عند الله؛ والثاني، الإقرار بأن نصوصها الأصلية طالها التغيير على يد البشر بمرور الزمن، وهو ما يشير إليه القرآن (المائدة ٥:١٣: «يُحَرِّفُونَ الْكَلِمَ عَنْ مَوَاضِعِهِ»). ولمّا كان القرآن هو الكتاب الوحيد الذي تكفّل الله بحفظه دون تحريف، فإن المسلمين يعتمدون على القرآن وسنة النبي ﷺ وحدهما مصدرًا موثوقًا للتشريع، وقد نسخت الشريعة الإسلامية أحكام الكتب السابقة.", "lessons": ["أنزل الله عدة كتب — منها التوراة والزبور والإنجيل والقرآن — وقد ذكرها القرآن صراحة بأسمائها.", "القرآن هو الكتاب الوحيد الذي تكفّل الله بحفظه بنفسه، وقد بقي دون تحريف.", "يشير القرآن إلى أن الكتب السابقة طالها التغيير على يد البشر بمرور الزمن.", "نسخ القرآن أحكام جميع الكتب السابقة، فأصبح القرآن والسنة وحدهما المصدر المعتمد للتشريع الإسلامي."], "practice": ["واظب على تلاوة القرآن ودراسته — فهو كلام الله الأخير والمحفوظ.", "حافظ على احترام الأنبياء السابقين وآمن إجمالًا بكتبهم، مع تقديم القرآن والسنة في الأحكام الشرعية.", "عند الحديث عن الكتب المُنزَّلة، اعتمد فقط على ما ورد في القرآن نفسه، وتجنّب الظن والتخمين."], "quranNote": "النساء ٤:١٣٦ — «يَا أَيُّهَا الَّذِينَ آمَنُوا آمِنُوا بِاللَّهِ وَرَسُولِهِ وَالْكِتَابِ الَّذِي نَزَّلَ عَلَىٰ رَسُولِهِ وَالْكِتَابِ الَّذِي أَنزَلَ مِن قَبْلُ...» — أمر صريح بالإيمان بجميع الكتب المُنزَّلة السابقة.", "quran2Note": "البقرة ٢:٢٨٥ — يُذكر الإيمان بكتب الله ضمن أهم صفات المؤمنين."}}, "belief-qadar": {"en": {"title": "Belief in Divine Decree (Qadar)", "summary": "Belief in Qadar (Divine Decree) means believing that every event in the universe unfolds under Allah's knowledge, will, and plan — whether it appears good or bad to us. It is one of the six pillars of faith, explicitly stated in the Hadith of Jibril.", "intro": "Everything that happens in a person's life — joy and sorrow, birth and death, success and failure — unfolds under Allah's pre-existing knowledge and plan. This belief is known as faith in Qadar, or Divine Decree. This article discusses its meaning, evidence, and its relationship with human free will and responsibility.", "explanation": "Belief in Qadar is traditionally explained in four levels. First, believing that Allah's knowledge ('ilm) encompasses everything before it occurs — 'Do you not know that Allah knows what is in the heaven and earth? Indeed, that is in a Record' (Al-Hajj 22:70). Second, believing that Allah recorded everything in advance on a Preserved Tablet (al-Lawh al-Mahfuz). Third, believing that nothing occurs in the universe except by Allah's will (mashi'ah). Fourth, believing that Allah is the Creator of everything, including human actions. However, this belief does not negate human free will and accountability. The Qur'an grants human beings a direct choice — 'so whoever wills, let him believe; and whoever wills, let him disbelieve' (Al-Kahf 18:29) — and states that every soul has been given an innate capacity to discern right from wrong (Ash-Shams 91:8). The position of Ahl as-Sunnah wal-Jama'ah stands between two extremes: on one side, Jabriyyah, which regards humans as entirely without free will or accountability; on the other, Qadariyyah, which denies Divine Decree altogether. A true believer holds faith in Qadar while still striving in their actions and remaining accountable for the outcomes.", "lessons": ["Belief in Qadar means believing that Allah's knowledge, will and creative power encompass everything.", "Belief in Qadar does not cancel human free will or accountability for one's good and bad deeds.", "Allah has granted human beings the freedom to choose between right and wrong, even though everything occurs within His knowledge and plan.", "The Companions took a firm stance against those who denied Qadar, showing the importance of this belief."], "practice": ["Bear hardship and calamity with patience, trusting it is part of Allah's plan — but never abandon lawful effort and remedy.", "Remain grateful for Allah's favour in times of success, rather than growing arrogant.", "Strive diligently in your own efforts and entrust the outcome to Allah — never use Qadar as an excuse for laziness."], "quranNote": "Al-Qamar 54:49 — 'Indeed, all things We created with predestination.' — a clear declaration that everything in creation occurs according to Allah's decreed measure.", "quran2Note": "At-Talaq 65:3 — 'Allah has already set for everything a [decreed] extent.'"}, "ar": {"title": "الإيمان بالقدر", "summary": "الإيمان بالقدر يعني الاعتقاد بأن كل ما يحدث في الكون يجري بعلم الله وإرادته وتقديره، خيرًا كان أو شرًا في ظاهره. وهو ركن من أركان الإيمان الستة، وقد ورد صراحة في حديث جبريل.", "intro": "كل ما يمر به الإنسان في حياته — من فرح وحزن، وولادة وموت، ونجاح وإخفاق — يجري تحت علم الله السابق وتقديره. ويُعرف هذا الاعتقاد بالإيمان بالقدر. يناقش هذا المقال معناه وأدلته وعلاقته بحرية الإنسان ومسؤوليته.", "explanation": "يُشرح الإيمان بالقدر تقليديًا في أربع مراتب: الأولى، الإيمان بأن علم الله يحيط بكل شيء قبل وقوعه: ﴿أَلَمْ تَعْلَمْ أَنَّ اللَّهَ يَعْلَمُ مَا فِي السَّمَاءِ وَالْأَرْضِ إِنَّ ذَلِكَ فِي كِتَابٍ﴾ (الحج ٢٢:٧٠). الثانية، الإيمان بأن الله كتب كل شيء مسبقًا في اللوح المحفوظ. الثالثة، الإيمان بأنه لا يقع شيء في الكون إلا بمشيئة الله. الرابعة، الإيمان بأن الله خالق كل شيء، بما في ذلك أفعال العباد. ومع ذلك، فإن هذا الاعتقاد لا ينفي حرية الإنسان ومسؤوليته عن أفعاله؛ فقد منح القرآن الإنسان حرية الاختيار مباشرة: ﴿فَمَن شَاءَ فَلْيُؤْمِن وَمَن شَاءَ فَلْيَكْفُرْ﴾ (الكهف ١٨:٢٩)، كما ذكر أن كل نفس أُلهمت القدرة الفطرية على تمييز الخير من الشر (الشمس ٩١:٨). ويقف موقف أهل السنة والجماعة وسطًا بين طرفين متطرفين: الجبرية من جهة، التي ترى الإنسان مسلوب الإرادة تمامًا وغير مسؤول عن أفعاله؛ والقدرية من جهة أخرى، التي تنكر القدر بالكلية. والمؤمن الحق يؤمن بالقدر مع سعيه الجاد في عمله وتحمّله مسؤولية نتائجه.", "lessons": ["الإيمان بالقدر يعني الاعتقاد بأن علم الله وإرادته وخلقه يحيط بكل شيء.", "الإيمان بالقدر لا يُسقط حرية الإنسان ولا مسؤوليته عن حسناته وسيئاته.", "منح الله الإنسان حرية الاختيار بين الخير والشر، وإن كان كل شيء يقع ضمن علمه وتقديره.", "وقف الصحابة موقفًا حازمًا ممن أنكروا القدر، مما يدل على أهمية هذا الاعتقاد."], "practice": ["تحلَّ بالصبر عند المصائب، مؤمنًا بأنها جزء من تقدير الله، دون ترك الأسباب المشروعة والعلاج.", "اشكر الله على نعمه عند النجاح، وابتعد عن الغرور والتكبر.", "اجتهد في عملك وفوّض النتيجة إلى الله — ولا تجعل من القدر عذرًا للكسل."], "quranNote": "القمر ٥٤:٤٩ — ﴿إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ﴾ — تصريح واضح بأن كل شيء في الكون يقع وفق تقدير الله.", "quran2Note": "الطلاق ٦٥:٣ — ﴿قَدْ جَعَلَ اللَّهُ لِكُلِّ شَيْءٍ قَدْرًا﴾."}}, "allah-names-attributes": {"en": {"title": "Allah's Names and Attributes", "summary": "Believing in Allah's Most Beautiful Names (Asma-ul-Husna) and His majestic attributes is an essential part of Tawheed — specifically Tawheed al-Asma wa's-Sifat. The Qur'an and Hadith mention 99 Names of Allah that convey His essence and attributes.", "intro": "One of the most important ways to know Allah is through knowing His Names and Attributes. In the Qur'an, Allah Himself states that He has the most beautiful Names and instructs us to call upon Him by them. This article discusses the meaning of belief in Allah's Names and Attributes and its practical significance.", "explanation": "Tawheed al-Asma wa's-Sifat (the Oneness of Allah's Names and Attributes) means affirming Allah's Names and Attributes exactly as He and His Messenger ﷺ have described them — without distortion (tahrif), denial (ta'til), asking 'how' (takyif), or likening them to creation (tamthil). This is the balanced position taught by the early generations of Muslim scholars, avoiding both the extreme of stripping Allah of His attributes and the extreme of imagining Him to resemble His creation. Allah states, 'And to Allah belong the best names, so invoke Him by them' (Al-A'raf 7:180), and 'Allah — there is no deity except Him. To Him belong the best names' (Ta-Ha 20:8). The Prophet ﷺ said: 'Allah has ninety-nine Names, one hundred minus one; whoever preserves/encompasses them will enter Paradise' (Sahih al-Bukhari 6410). Scholars note that this hadith highlights the virtue of these 99 particular Names — it does not mean Allah's Names are limited to exactly 99, since some of His Names are known only to Him. Knowing Allah's Names is not merely about memorization; it means calling upon Him according to each Name's meaning and allowing that meaning to shape one's life and worship.", "lessons": ["Allah's Most Beautiful Names (Asma-ul-Husna) are mentioned in the Qur'an and Hadith, and believers are encouraged to call upon Him by them.", "Allah's Names and Attributes must be accepted exactly as He and His Messenger ﷺ described them — without distortion, denial, asking 'how', or comparison to creation.", "The virtue of memorizing/encompassing 99 Names is mentioned in Hadith, but this does not mean Allah's Names are limited to only 99.", "Knowing Allah's Names is not just memorization — it means calling upon Him by the appropriate Name and reflecting that meaning in one's life."], "practice": ["Call upon Allah with the Name suited to your situation in du'a — for example, 'Ya Ghafur' when seeking forgiveness, 'Ya Razzaq' when seeking provision.", "Regularly study the meanings and significance of the 99 Names and strive to reflect them in your life.", "When discussing Allah's Attributes, limit yourself to what the Qur'an and Hadith describe, without imposing your own interpretation."], "quranNote": "Al-A'raf 7:180 — 'And to Allah belong the best names, so invoke Him by them. And leave [the company of] those who practice deviation concerning His names.'", "quran2Note": "Ta-Ha 20:8 — 'Allah - there is no deity except Him. To Him belong the best names.'"}, "ar": {"title": "أسماء الله وصفاته", "summary": "الإيمان بأسماء الله الحسنى وصفاته العُلا جزء أساسي من التوحيد — وتحديدًا توحيد الأسماء والصفات. وقد وردت في القرآن والسنة تسعة وتسعون اسمًا لله تعالى تحمل دلالات ذاته وصفاته.", "intro": "من أهم طرق معرفة الله معرفة أسمائه وصفاته. وقد ذكر الله في القرآن أن له الأسماء الحسنى، وأمرنا أن ندعوه بها. يناقش هذا المقال معنى الإيمان بأسماء الله وصفاته وأثره العملي.", "explanation": "توحيد الأسماء والصفات يعني إثبات أسماء الله وصفاته كما وصف بها نفسه ووصفه بها رسوله ﷺ، من غير تحريف ولا تعطيل ولا تكييف ولا تمثيل. وهذا هو المنهج الوسط الذي درج عليه علماء السلف، بعيدًا عن تعطيل الله من صفاته من جهة، وتشبيهه بخلقه من جهة أخرى. يقول الله تعالى: ﴿وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَى فَادْعُوهُ بِهَا﴾ (الأعراف ٧:١٨٠)، ويقول: ﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ لَهُ الْأَسْمَاءُ الْحُسْنَى﴾ (طه ٢٠:٨). وقال النبي ﷺ: «إن لله تسعة وتسعين اسمًا، مائة إلا واحدًا، من أحصاها دخل الجنة» (صحيح البخاري ٦٤١٠). ويشير العلماء إلى أن هذا الحديث يبيّن فضل هذه الأسماء التسعة والتسعين تحديدًا، ولا يعني أن أسماء الله محصورة في تسعة وتسعين فقط، إذ إن من أسمائه ما استأثر بعلمه عنده. ومعرفة أسماء الله لا تقتصر على الحفظ، بل تعني دعاءه بما يناسب كل اسم ومعناه، وتحقيق أثر ذلك في حياة المؤمن وعبادته.", "lessons": ["وردت أسماء الله الحسنى في القرآن والسنة، وشُرع للمؤمن أن يدعو الله بها.", "يجب إثبات أسماء الله وصفاته كما وصف بها نفسه ورسوله ﷺ، من غير تحريف ولا تعطيل ولا تكييف ولا تمثيل.", "ورد في الحديث فضل إحصاء تسعة وتسعين اسمًا، لكن ذلك لا يعني حصر أسماء الله في هذا العدد.", "معرفة أسماء الله ليست مجرد حفظ، بل دعاؤه بالاسم المناسب وتحقيق معناه في حياة المؤمن."], "practice": ["ادعُ الله باسمه المناسب لحالك — كأن تقول «يا غفور» عند طلب المغفرة، و«يا رزّاق» عند طلب الرزق.", "واظب على دراسة معاني الأسماء الحسنى التسعة والتسعين وحاول أن تحقق أثرها في حياتك.", "عند الحديث عن صفات الله، التزم بما ورد في القرآن والسنة دون فرض تأويلك الخاص."], "quranNote": "الأعراف ٧:١٨٠ — ﴿وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا وَذَرُوا الَّذِينَ يُلْحِدُونَ فِي أَسْمَائِهِ﴾.", "quran2Note": "طه ٢٠:٨ — ﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ لَهُ الْأَسْمَاءُ الْحُسْنَىٰ﴾."}}, "salah-khushu": {"en": {"title": "What Is Khushu and How Can It Be Developed?", "summary": "Khushu means having presence of heart and humility in prayer — performing salah with the consciousness of standing before Allah. Without khushu, prayer becomes a mere physical formality, even though it remains technically valid if its pillars are fulfilled.", "intro": "Performing salah and performing salah with khushu are not the same thing. The Qur'an names khushu in prayer as the very first quality of successful believers. This article discusses the meaning of khushu, its importance, and practical ways to develop it.", "quranNote": "Al-Mu'minun 23:1-2 — 'Certainly will the believers have succeeded: They who are during their prayer humbly submissive.' — khushu is named as the very first quality of successful believers.", "quran2Note": "Al-Baqarah 2:45 — 'Seek help through patience and prayer, and indeed, it is difficult except for the humbly submissive.'", "explanation": "Khushu has two components: khushu of the heart — presence of mind, awe, and humility before Allah — and khushu of the limbs — stillness and avoiding unnecessary movement. Allah says: 'Certainly will the believers have succeeded: They who are during their prayer humbly submissive' (Al-Mu'minun 23:1-2), and 'seek help through patience and prayer, and indeed, it is difficult except for the humbly submissive' (Al-Baqarah 2:45). The Prophet ﷺ warned that neglecting presence of mind in prayer directly diminishes its reward: 'A man returns after saying his prayer while a tenth part of his prayer, or a ninth, or an eighth... or half of it, is recorded for him' (Sunan Abi Dawud 796; graded Hasan by Al-Albani, though Zubair Ali Zai considered it weak). Scholars distinguish between the validity of prayer, which depends on fulfilling its pillars and conditions, and the completeness of its reward, which depends heavily on khushu. A prayer performed correctly but without presence of heart remains valid, but its spiritual benefit is greatly reduced.", "lessons": ["Khushu means presence of the heart and humility in prayer, not merely physical movement.", "The Qur'an names khushu in prayer as the very first quality of successful believers.", "A prayer without khushu remains valid if its pillars are fulfilled, but its reward is greatly diminished.", "Though khushu is a matter of the heart, its outward signs — stillness, avoiding haste — enhance the quality of prayer."], "practice": ["Before starting prayer, clear your mind of worldly thoughts and prepare to stand before Allah.", "Try to understand the meaning of what you recite, and keep your gaze fixed on the place of prostration.", "Avoid rushing — maintain tranquility (tuma'ninah) in ruku' and sujud."]}, "ar": {"title": "ما هو الخشوع وكيف يمكن تحصيله؟", "summary": "الخشوع هو حضور القلب والتواضع في الصلاة — أداؤها وأنت تستشعر أنك واقف بين يدي الله. فبدون الخشوع تتحول الصلاة إلى مجرد حركة جسدية شكلية، وإن بقيت صحيحة من حيث استيفاء أركانها.", "intro": "أداء الصلاة وأداؤها بخشوع أمران مختلفان. وقد جعل القرآن الخشوع في الصلاة أول صفة للمؤمنين المفلحين. يناقش هذا المقال معنى الخشوع وأهميته والسبل العملية لتحصيله.", "quranNote": "المؤمنون ٢٣: ١-٢ — ﴿قَدْ أَفْلَحَ الْمُؤْمِنُونَ الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ﴾ — الخشوع أول صفة للمؤمنين المفلحين.", "quran2Note": "البقرة ٢:٤٥ — ﴿وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ وَإِنَّهَا لَكَبِيرَةٌ إِلَّا عَلَى الْخَاشِعِينَ﴾.", "explanation": "للخشوع ركنان: خشوع القلب — حضور الذهن والتعظيم والتواضع بين يدي الله — وخشوع الجوارح — السكون وترك الحركة غير الضرورية. يقول الله تعالى: ﴿قَدْ أَفْلَحَ الْمُؤْمِنُونَ الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ﴾ (المؤمنون ٢٣: ١-٢)، ويقول: ﴿وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ وَإِنَّهَا لَكَبِيرَةٌ إِلَّا عَلَى الْخَاشِعِينَ﴾ (البقرة ٢:٤٥). وقد حذّر النبي ﷺ من أن غياب حضور القلب في الصلاة ينقص أجرها مباشرة: «إن الرجل لينصرف وما كُتب له إلا عُشر صلاته، تُسعها، ثُمنها... أو نصفها» (سنن أبي داود ٧٩٦؛ حسّنه الألباني، وضعّفه زبير علي زئي). ويفرّق العلماء بين صحة الصلاة، التي تتوقف على استيفاء أركانها وشروطها، وكمال أجرها، الذي يتوقف إلى حد كبير على الخشوع. فالصلاة المؤداة بشكل صحيح لكن دون حضور قلب تبقى صحيحة، لكن نفعها الروحي ينقص كثيرًا.", "lessons": ["الخشوع هو حضور القلب والتواضع في الصلاة، لا مجرد الحركة الجسدية.", "جعل القرآن الخشوع في الصلاة أول صفة للمؤمنين المفلحين.", "الصلاة بلا خشوع تبقى صحيحة إن استوفت أركانها، لكن أجرها ينقص كثيرًا.", "وإن كان الخشوع أمرًا قلبيًا، فإن مظاهره الخارجية — كالسكون وترك العجلة — ترفع من جودة الصلاة."], "practice": ["قبل بدء الصلاة، فرّغ ذهنك من أفكار الدنيا واستعد للوقوف بين يدي الله.", "حاول أن تفهم معنى ما تتلوه، وثبّت نظرك على موضع سجودك.", "تجنّب العجلة — والزم الطمأنينة في الركوع والسجود."]}}, "salah-common-mistakes": {"en": {"title": "Common Mistakes in Salah", "summary": "Many worshippers unknowingly make mistakes in their prayer that reduce its quality — such as rushing through, or not maintaining stillness in ruku' and sujud. The Prophet ﷺ himself told a companion three times to repeat his prayer for this very reason.", "intro": "Performing prayer correctly is a duty upon every Muslim, yet many people unknowingly make certain common mistakes. This article discusses those mistakes in light of Hadith and how to correct them.", "quranNote": "Al-Ma'un 107:4-5 — 'So woe to those who pray, [but] who are heedless of their prayer.' — the Qur'an's warning against inattentiveness and haste in prayer.", "explanation": "Among the most common mistakes in prayer is rushing through ruku' and sujud without settling into stillness (tuma'ninah). Allah warns against heedlessness in prayer: 'So woe to those who pray, [but] who are heedless of their prayer' (Al-Ma'un 107:4-5). The Prophet ﷺ addressed this directly: a man prayed hastily in front of him, and the Prophet ﷺ told him three times, 'Go back and pray, for you have not prayed,' until the man asked to be taught properly. The Prophet ﷺ then explained: 'When you stand for prayer, say the Takbir... then bow until you feel at ease, then rise and stand straight, then prostrate until you feel at ease, then sit until you feel at ease — do this in all your prayers' (Sahih al-Bukhari 757). Scholars agree that maintaining tuma'ninah in ruku' and sujud is obligatory and that rushing through prayer is prohibited by authentic Hadith — but they differ on its precise legal category: most schools (Shafi'i, Hanbali, Maliki) regard tuma'ninah as a pillar (rukn) of prayer, without which the prayer is invalid, while the Hanafi school regards it as obligatory (wajib), meaning deliberately omitting it is sinful though the prayer may still be valid. Other common mistakes include mumbling the recitation unclearly and rushing ahead of the imam in congregational prayer.", "lessons": ["Rushing through prayer and failing to maintain stillness (tuma'ninah) in ruku' and sujud is a serious and common mistake, clearly prohibited in Hadith.", "The Prophet ﷺ told a companion three times to repeat his prayer until he performed it correctly.", "The Qur'an warns against heedlessness and inattentiveness in prayer (Surah Al-Ma'un).", "Scholars differ on whether tuma'ninah is a pillar or an obligatory element of prayer, but all agree it must be observed."], "practice": ["Pause briefly and settle with stillness in every ruku' and sujud — never rush.", "Practice reciting Al-Fatihah and other surahs clearly, with attention to their meaning.", "In congregational prayer, avoid moving into ruku' or sujud ahead of the imam — follow him."], "disputed": {"agreed": "Maintaining stillness (tuma'ninah) in ruku' and sujud is obligatory, and rushing through prayer is prohibited by authentic Hadith — all scholars agree on this.", "differs": "Scholars differ on whether tuma'ninah is a pillar (rukn) of prayer — whose omission invalidates the prayer — or an obligatory element (wajib) that can be compensated for by the prostration of forgetfulness (sujud as-sahw) if omitted unintentionally.", "positions": [{"opinion": "Most schools (Shafi'i, Hanbali, Maliki) regard tuma'ninah as a pillar of prayer, without which the prayer is invalid; the Hanafi school regards it as obligatory (wajib) — deliberately omitting it is sinful, but the prayer may still be valid.", "source": "The relevant fiqh literature — no single position is presented here as unanimous; consult a qualified scholar for details."}]}}, "ar": {"title": "الأخطاء الشائعة في الصلاة", "summary": "يقع كثير من المصلين، دون علم، في أخطاء تُنقص جودة صلاتهم — كالعجلة وعدم الطمأنينة في الركوع والسجود. وقد أمر النبي ﷺ صحابيًا بإعادة صلاته ثلاث مرات لهذا السبب بعينه.", "intro": "أداء الصلاة بشكل صحيح واجب على كل مسلم، لكن كثيرين يقعون دون علم في أخطاء شائعة. يناقش هذا المقال هذه الأخطاء في ضوء السنة وسبل تصحيحها.", "quranNote": "الماعون ١٠٧: ٤-٥ — ﴿فَوَيْلٌ لِّلْمُصَلِّينَ الَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ﴾ — تحذير قرآني من الغفلة والعجلة في الصلاة.", "explanation": "من أكثر الأخطاء شيوعًا في الصلاة العجلة في الركوع والسجود دون طمأنينة. ويحذر القرآن من الغفلة في الصلاة: ﴿فَوَيْلٌ لِّلْمُصَلِّينَ الَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ﴾ (الماعون ١٠٧: ٤-٥). وقد عالج النبي ﷺ هذا الأمر مباشرة: صلّى رجل أمامه بعجلة، فقال له النبي ﷺ ثلاث مرات: «ارجع فصلِّ فإنك لم تصلِّ»، حتى طلب الرجل أن يعلّمه، فقال له النبي ﷺ: «إذا قمت إلى الصلاة فكبّر، ثم اقرأ ما تيسّر معك من القرآن، ثم اركع حتى تطمئن راكعًا، ثم ارفع حتى تعتدل قائمًا، ثم اسجد حتى تطمئن ساجدًا، ثم اجلس حتى تطمئن جالسًا... ثم افعل ذلك في صلاتك كلها» (صحيح البخاري ٧٥٧). ويتفق العلماء على وجوب الطمأنينة في الركوع والسجود وعلى تحريم العجلة في الصلاة بنص الحديث الصحيح، لكنهم يختلفون في تكييفها الفقهي الدقيق: فجمهور المذاهب (الشافعية والحنابلة والمالكية) يعدّون الطمأنينة ركنًا من أركان الصلاة، لا تصح الصلاة بدونه، بينما يعدّها الحنفية واجبًا، فتركه عمدًا إثم لكن قد لا يُبطل الصلاة. ومن الأخطاء الشائعة الأخرى عدم وضوح القراءة والتسرع أمام الإمام في صلاة الجماعة.", "lessons": ["العجلة في الصلاة وعدم الطمأنينة في الركوع والسجود خطأ شائع وخطير، وقد نهى عنه الحديث الصحيح صراحة.", "أمر النبي ﷺ صحابيًا بإعادة صلاته ثلاث مرات حتى أدّاها بشكل صحيح.", "يحذر القرآن من الغفلة والسهو في الصلاة (سورة الماعون).", "يختلف العلماء في كون الطمأنينة ركنًا أو واجبًا، لكنهم متفقون على وجوب الالتزام بها."], "practice": ["توقف لحظة واطمئن في كل ركوع وسجود — ولا تستعجل أبدًا.", "تدرّب على قراءة الفاتحة وسائر السور بوضوح مع تدبر معانيها.", "في صلاة الجماعة، تجنّب الركوع أو السجود قبل الإمام — واتبعه."], "disputed": {"agreed": "الطمأنينة في الركوع والسجود واجبة، والعجلة في الصلاة محرّمة بنص الحديث الصحيح — وهذا محل اتفاق بين العلماء.", "differs": "يختلف العلماء في كون الطمأنينة ركنًا من أركان الصلاة — يُبطل تركه الصلاة — أو واجبًا يُجبر بسجود السهو إن تُرك سهوًا.", "positions": [{"opinion": "يعدّ جمهور المذاهب (الشافعية والحنابلة والمالكية) الطمأنينة ركنًا من أركان الصلاة لا تصح بدونه؛ بينما يعدّها الحنفية واجبًا — تركه عمدًا إثم، لكن الصلاة قد تبقى صحيحة.", "source": "المراجع الفقهية ذات الصلة — لا يُقدَّم هنا أي رأي على أنه إجماع؛ يُرجى الرجوع إلى عالم مؤهل للتفصيل."}]}}}, "salah-after-practices": {"en": {"title": "Practices After Salah", "summary": "Worship does not end the moment the prayer's greeting (salam) is completed — the Qur'an and Hadith encourage several important practices afterward, such as remembering Allah (dhikr) and reciting tasbih, tahmid, and takbir. These practices extend the blessing and impact of prayer into daily life.", "intro": "Worship does not conclude the instant one finishes the prayer — the Qur'an itself instructs believers to continue remembering Allah after salah. This article highlights the Hadith-based practices recommended after prayer.", "quranNote": "An-Nisa 4:103 — 'And when you have completed the prayer, remember Allah standing, sitting, or [lying] on your sides.' — a clear Qur'anic instruction to continue dhikr after prayer.", "explanation": "Worship is not complete the moment the salam is given — the Qur'an and Hadith repeatedly emphasize the importance of dhikr after prayer. Allah says: 'And when you have completed the prayer, remember Allah standing, sitting, or [lying] on your sides' (An-Nisa 4:103). The Prophet ﷺ himself recited a specific number of tasbih, tahmid, and takbir after every obligatory prayer and taught this to his followers: 'There are certain words which, whoever says after every prayer, will never be disappointed: Glory be to Allah 33 times, Praise be to Allah 33 times, and Allah is Most Great 34 times' (Sahih Muslim 596a). Various other narrations also mention seeking forgiveness (istighfar) and reciting Ayat al-Kursi after prayer, though this article cites only directly verified Hadith. This post-prayer remembrance extends the believer's consciousness of Allah into the rest of the day and prolongs the spiritual impact of the prayer itself.", "lessons": ["The Qur'an clearly instructs believers to continue remembering Allah after completing the prayer.", "Reciting Subhanallah 33 times, Alhamdulillah 33 times, and Allahu Akbar 34 times after every obligatory prayer is a virtuous practice mentioned in authentic Hadith.", "The Hadith promises that whoever consistently performs this dhikr will never be disappointed.", "Dhikr after prayer extends the blessing of salah into the rest of daily life."], "practice": ["Build the habit of reciting Subhanallah, Alhamdulillah, and Allahu Akbar the specified number of times after every obligatory prayer.", "Instead of rushing off after prayer, spend a few moments in dhikr and du'a.", "To learn more verified post-prayer supplications, see the site's verified Dua (Hisn al-Muslim) section."]}, "ar": {"title": "الأذكار بعد الصلاة", "summary": "لا تنتهي العبادة بمجرد التسليم من الصلاة — فقد رغّب القرآن والسنة في عدد من الأذكار بعدها، كذكر الله والتسبيح والتحميد والتكبير. وهذه الأذكار تُطيل أثر الصلاة وبركتها في الحياة اليومية.", "intro": "لا تنتهي العبادة لحظة الانتهاء من الصلاة — فقد أمر القرآن نفسه بمواصلة ذكر الله بعدها. يبرز هذا المقال الأذكار الثابتة في السنة بعد الصلاة.", "quranNote": "النساء ٤:١٠٣ — ﴿فَإِذَا قَضَيْتُمُ الصَّلَاةَ فَاذْكُرُوا اللَّهَ قِيَامًا وَقُعُودًا وَعَلَىٰ جُنُوبِكُمْ﴾ — أمر قرآني صريح بمواصلة الذكر بعد الصلاة.", "explanation": "لا تكتمل العبادة بمجرد التسليم من الصلاة — فقد أكد القرآن والسنة مرارًا على أهمية الذكر بعدها. يقول الله تعالى: ﴿فَإِذَا قَضَيْتُمُ الصَّلَاةَ فَاذْكُرُوا اللَّهَ قِيَامًا وَقُعُودًا وَعَلَىٰ جُنُوبِكُمْ﴾ (النساء ٤:١٠٣). وكان النبي ﷺ يسبّح الله ويحمده ويكبّره عددًا معينًا بعد كل صلاة مكتوبة وعلّم ذلك لأصحابه: «كلمات لا يخيب قائلهن دبر كل صلاة: ثلاث وثلاثون تسبيحة، وثلاث وثلاثون تحميدة، وأربع وثلاثون تكبيرة» (صحيح مسلم ٥٩٦). وقد وردت روايات أخرى في الاستغفار وقراءة آية الكرسي بعد الصلاة، إلا أن هذا المقال يقتصر على ما ثبت مباشرة من الحديث الصحيح. وهذا الذكر بعد الصلاة يُطيل استحضار المؤمن لله في بقية يومه، ويُديم الأثر الروحي للصلاة.", "lessons": ["يأمر القرآن صراحة بمواصلة ذكر الله بعد الانتهاء من الصلاة.", "التسبيح ٣٣ مرة والتحميد ٣٣ مرة والتكبير ٣٤ مرة بعد كل صلاة مكتوبة عمل فاضل ثابت في الحديث الصحيح.", "وعد الحديث من واظب على هذا الذكر بألا يخيب أبدًا.", "الذكر بعد الصلاة يُطيل بركة الصلاة في بقية اليوم."], "practice": ["واظب على التسبيح والتحميد والتكبير بالعدد المذكور بعد كل صلاة مكتوبة.", "بدلاً من الاستعجال بعد الصلاة، خصص لحظات للذكر والدعاء.", "لمعرفة المزيد من الأدعية الموثقة بعد الصلاة، راجع قسم الأدعية الموثق (حصن المسلم) في الموقع."]}}, "sawm-suhoor-iftar": {"en": {"title": "The Virtue of Suhoor and Iftar", "summary": "Eating suhoor and hastening to break the fast are two important Sunnah practices of fasting, both specifically encouraged in the Qur'an and Hadith. This article presents the timing and virtue of suhoor and iftar based on verified sources.", "intro": "Suhoor and iftar are the two significant moments that begin and end a fast. The Prophet ﷺ placed special emphasis on both practices and spoke of the blessing (barakah) in them. This article discusses the timing and virtue of suhoor and iftar in light of the Qur'an and authentic Hadith.", "quranNote": "Al-Baqarah 2:187 — 'And eat and drink until the white thread of dawn becomes distinct to you from the black thread [of night]. Then complete the fast until the sunset.' — This verse establishes both the closing time of suhoor (true dawn) and the instruction to complete the fast until nightfall (iftar).", "explanation": "The Prophet ﷺ emphasized specific practices at both ends of the fast. Regarding suhoor, he said, 'Eat suhoor, for in suhoor there is blessing' (Sahih al-Bukhari 1923). Suhoor is not merely a means of physical sustenance — it also carries spiritual blessing, and it is one of the features that distinguishes the fasting of this Ummah from the fasting practices of earlier communities. The Qur'an makes the timing of suhoor explicit: eating and drinking is permitted 'until the white thread of dawn becomes distinct from the black thread,' meaning until true dawn (Al-Baqarah 2:187). As for iftar, the Prophet ﷺ instructed hastening to break the fast as soon as the sun sets: 'People will remain upon good as long as they hasten to break the fast' (Sahih al-Bukhari 1957). This instruction warns against unnecessary delay or excessive caution in postponing iftar. Eating suhoor late and breaking the fast promptly — these two Sunnahs together preserve the proper boundaries of the fast, in line with the Prophet's ﷺ own practice.", "lessons": ["Eating suhoor is a blessed Sunnah practice clearly instructed by the Prophet ﷺ.", "According to the Qur'an, the time for suhoor remains valid until true dawn (subh sadiq) begins.", "Breaking the fast promptly at sunset, without delay, is the Prophet's ﷺ established Sunnah.", "Hastening to break the fast has been regarded, since the time of the Companions, as a sign of remaining upon good."], "practice": ["Try to eat suhoor close to the time of Fajr adhan, while still maintaining a reasonable safety margin rather than waiting until the very last moment.", "Break your fast as soon as you are certain the sun has set — do not delay without reason.", "Follow a reliable local calendar or your mosque's prayer timetable for suhoor and iftar times."]}, "ar": {"title": "فضل السحور والإفطار", "summary": "تناول السحور والمبادرة إلى الإفطار سنتان مهمتان من سنن الصيام، رغّب فيهما القرآن والسنة تحديدًا. يعرض هذا المقال توقيت وفضل السحور والإفطار استنادًا إلى مصادر موثقة.", "intro": "السحور والإفطار لحظتان مهمتان تبدأ وتنتهي بهما الصيام. وقد أولى النبي ﷺ الأمرين اهتمامًا خاصًا وأخبر بما فيهما من بركة. يناقش هذا المقال توقيت وفضل السحور والإفطار في ضوء القرآن والحديث الصحيح.", "quranNote": "البقرة ٢:١٨٧ — ﴿وَكُلوا وَاشْرَبُوا حَتَّى يَتَبَيَّنَ لَكُمُ الْخَيْطُ الْأَبْيَضُ مِنَ الْخَيْطِ الْأَسْوَدِ مِنَ الْفَجْرِ ثُمَّ أَتِمُّوا الصِّيَامَ إِلَى اللَّيْلِ﴾ — تحدد هذه الآية وقت انتهاء السحور (الفجر الصادق) والأمر بإتمام الصيام إلى الليل (الإفطار).", "explanation": "أولى النبي ﷺ اهتمامًا خاصًا بأمرين في طرفي الصيام. ففي السحور قال: «تسحّروا فإن في السحور بركة» (صحيح البخاري ١٩٢٣). فالسحور ليس مجرد وسيلة لتزويد الجسد بالطاقة، بل فيه بركة روحية أيضًا، وهو من الخصائص التي تميّز صيام هذه الأمة عن صيام الأمم السابقة. وقد حدد القرآن وقت السحور بوضوح — يجوز الأكل والشرب حتى «يتبيّن الخيط الأبيض من الخيط الأسود» أي حتى الفجر الصادق (البقرة ٢:١٨٧). أما في الإفطار، فقد أمر النبي ﷺ بالمبادرة إلى الفطر فور غروب الشمس: «لا يزال الناس بخير ما عجّلوا الفطر» (صحيح البخاري ١٩٥٧). وهذا التوجيه يحذر من التأخير غير المبرر أو المبالغة في الاحتياط بتأجيل الإفطار. فتأخير السحور وتعجيل الإفطار — هاتان السنتان معًا تحافظان على حدود الصيام كما مارسها النبي ﷺ.", "lessons": ["تناول السحور سنّة مباركة أمر بها النبي ﷺ صراحة.", "وقت السحور بحسب القرآن يبقى ساريًا حتى بداية الفجر الصادق.", "تعجيل الإفطار عند غروب الشمس دون تأخير سنّة ثابتة عن النبي ﷺ.", "اعتُبرت المبادرة إلى الإفطار منذ عهد الصحابة علامة على البقاء في خير."], "practice": ["احرص على تناول السحور قريبًا من أذان الفجر، مع ترك هامش أمان مناسب دون الانتظار حتى اللحظة الأخيرة.", "بادر إلى الإفطار فور التأكد من غروب الشمس، ولا تؤخره دون سبب.", "اعتمد على تقويم محلي موثوق أو مواقيت مسجدك لمعرفة أوقات السحور والإفطار."]}}, "sawm-last-ten-nights": {"en": {"title": "The Last Ten Nights of Ramadan", "summary": "The last ten days of Ramadan are the most spiritually significant period of worship. The Prophet ﷺ devoted himself intensely to worship during these days, woke his family for worship, and observed i'tikaf. This article discusses the practices of the last ten nights in light of authentic Hadith.", "intro": "The last ten days of Ramadan are the period in which Laylat al-Qadr is sought, and during which the Prophet ﷺ notably intensified his worship. This article highlights the specific practices of the last ten nights — i'tikaf, staying up at night, and encouraging one's family in worship — based on authentic Hadith. For the detailed virtue of Laylat al-Qadr itself, see the site's separately published article on Laylatul Qadr.", "explanation": "The last ten days of Ramadan were the most spiritually significant period in the Prophet's ﷺ life. Aisha (RA) reported that when the last ten nights of Ramadan began, the Prophet ﷺ would stay up at night, wake his family, and exert himself in worship — meaning he worked harder than at other times (Sahih al-Bukhari 2024). During these days he regularly observed i'tikaf — remaining in the mosque, withdrawn from worldly matters, wholly devoted to worship. Aisha (RA) also reported that the Prophet ﷺ used to observe i'tikaf in the last ten days of Ramadan until he passed away, after which his wives continued the practice (Sahih al-Bukhari 2026). It is within this period that Laylat al-Qadr is sought — for its detailed virtue, see the site's separately published article on Laylatul Qadr. Also notable is how the Prophet ﷺ involved his family in worship during these ten nights — he himself stayed up and also woke the members of his household, showing that the blessing of this period should not be confined to the individual alone but shared throughout the family.", "lessons": ["During the last ten days of Ramadan, the Prophet ﷺ exerted himself in worship more than at other times.", "Observing i'tikaf during these days was a regular Sunnah practice of the Prophet ﷺ.", "The Prophet ﷺ himself stayed up at night and also woke the members of his family for worship.", "Laylat al-Qadr is sought within this period, though its specific virtue is discussed in a separate article."], "practice": ["Try to set aside extra time for voluntary worship, Qur'an recitation, and du'a during the last ten days of Ramadan.", "Arrange to observe i'tikaf in the mosque if you are able, or at least join in staying up at night for worship.", "Encourage your family members to worship during these days and create an atmosphere of worship together."]}, "ar": {"title": "العشر الأواخر من رمضان", "summary": "العشر الأواخر من رمضان هي أهم فترة عبادية في الشهر. كان النبي ﷺ يجتهد في العبادة خلالها اجتهادًا خاصًا، ويوقظ أهله، ويعتكف. يناقش هذا المقال أعمال العشر الأواخر في ضوء الحديث الصحيح.", "intro": "العشر الأواخر من رمضان هي الفترة التي تُلتمس فيها ليلة القدر، وكان النبي ﷺ يزيد فيها اجتهاده في العبادة زيادة ملحوظة. يبرز هذا المقال الأعمال الخاصة بالعشر الأواخر — الاعتكاف، وقيام الليل، وتحفيز الأهل على العبادة — استنادًا إلى الحديث الصحيح. لمعرفة فضل ليلة القدر بالتفصيل، راجع مقال 'ليلة القدر' المنشور بشكل مستقل في الموقع.", "explanation": "كانت العشر الأواخر من رمضان أهم فترة عبادية في حياة النبي ﷺ. روت عائشة رضي الله عنها أنه إذا دخلت العشر الأواخر من رمضان أحيا النبي ﷺ ليله وأيقظ أهله وشدّ مئزره — أي اجتهد في العبادة أكثر من غيرها من الأوقات (صحيح البخاري ٢٠٢٤). وكان يعتكف بانتظام في هذه الأيام — أي يلزم المسجد منقطعًا عن شؤون الدنيا، متفرغًا تمامًا للعبادة. وروت عائشة رضي الله عنها أيضًا أن النبي ﷺ كان يعتكف العشر الأواخر من رمضان حتى توفي، ثم واظبت أزواجه على هذا العمل من بعده (صحيح البخاري ٢٠٢٦). وفي هذه الفترة تُلتمس ليلة القدر — ولمعرفة فضلها بالتفصيل، راجع مقال 'ليلة القدر' المنشور بشكل مستقل في الموقع. ومما يُلاحظ أيضًا إشراك النبي ﷺ لأهله في العبادة خلال هذه الليالي العشر — فقد كان يحيي الليل بنفسه ويوقظ أهل بيته أيضًا، مما يبيّن أن بركة هذه الفترة لا ينبغي أن تقتصر على الفرد وحده بل تُشارك مع جميع أفراد الأسرة.", "lessons": ["اجتهد النبي ﷺ في العبادة خلال العشر الأواخر من رمضان أكثر من غيرها من الأوقات.", "كان الاعتكاف في هذه الأيام سنّة منتظمة عن النبي ﷺ.", "كان النبي ﷺ يحيي الليل بنفسه ويوقظ أفراد أسرته أيضًا للعبادة.", "تُلتمس ليلة القدر ضمن هذه الفترة، وإن كان فضلها الخاص يُناقش في مقال مستقل."], "practice": ["حاول تخصيص وقت إضافي للعبادة النافلة وتلاوة القرآن والدعاء خلال العشر الأواخر من رمضان.", "رتّب لأداء الاعتكاف في المسجد إن استطعت، أو على الأقل شارك في قيام الليل.", "شجّع أفراد أسرتك على العبادة خلال هذه الأيام واخلقوا أجواء عبادة مشتركة."]}}, "sawm-ashura-arafah": {"en": {"title": "The Fasts of Ashura and Arafah", "summary": "Fasting on the Day of Arafah (9th Dhul-Hijjah) and the Day of Ashura (10th Muharram) carries special virtue mentioned in authentic Hadith — both fasts serve as expiation for sins. This article presents the virtue of these two fasts, and the Sunnah of fasting Tasu'a (9th Muharram) alongside Ashura, based on verified Hadith.", "intro": "Among the voluntary fasts outside of Ramadan whose special virtue is mentioned in Hadith, the fasts of the Day of Arafah and the Day of Ashura are among the most significant. This article presents the virtue of these two fasts and the Sunnah of fasting Tasu'a (the 9th of Muharram) alongside Ashura, based on authentic Hadith.", "explanation": "Among the fasts outside of Ramadan whose special virtue is mentioned in Hadith, the fasts of the Day of Arafah (9th Dhul-Hijjah) and the Day of Ashura (10th Muharram) are especially significant. In the narration of Abu Qatadah (RA), the Prophet ﷺ was asked about fasting the Day of Arafah, and he said it expiates the sins of the preceding year and the coming year; and when asked about fasting the Day of Ashura, he said it expiates the sins of the preceding year (Sahih Muslim 1162a). However, this virtue of fasting the Day of Arafah applies primarily to those who are not performing Hajj — for those standing at Arafah as part of Hajj, fasting is not the recommended Sunnah. Umm al-Fadl (RA) reported that when the Companions disagreed about whether the Prophet ﷺ was fasting on the Day of Arafah, she sent him a bowl of milk, and he drank it, showing that he was not fasting that day (Sahih al-Bukhari 1988). Regarding the fast of Ashura, Ibn Abbas (RA) reported that when the Prophet ﷺ fasted on the Day of Ashura and commanded that it be observed, the Companions told him that this was a day honored by the Jews and Christians. The Prophet ﷺ then said that the following year, if Allah willed, they would also fast on the ninth day (Tasu'a) — but he passed away before the next year arrived (Sahih Muslim 1134a). For this reason, most scholars regard fasting Tasu'a (the 9th of Muharram) alongside Ashura as a Sunnah as well.", "lessons": ["Fasting the Day of Arafah (9th Dhul-Hijjah) is mentioned in authentic Hadith as a means of expiating the sins of the preceding and coming year.", "Fasting the Day of Ashura (10th Muharram) expiates the sins of the preceding year.", "Fasting on the Day of Arafah is not the recommended Sunnah for those performing Hajj, since the Prophet ﷺ himself did not fast that day.", "Fasting Tasu'a (9th Muharram) alongside Ashura is also an established Sunnah, in accordance with the Prophet's ﷺ stated intention."], "practice": ["If you are not performing Hajj, try to fast the 9th of Dhul-Hijjah (the Day of Arafah) if you are able.", "Alongside fasting the 10th of Muharram (Ashura), follow the Sunnah of also fasting the 9th (Tasu'a).", "If you are performing Hajj, do not fast on the Day of Arafah — devote yourself instead to worship and du'a."]}, "ar": {"title": "صيام عاشوراء وعرفة", "summary": "لصيام يوم عرفة (٩ ذو الحجة) ويوم عاشوراء (١٠ محرم) فضل خاص ورد في الحديث الصحيح — وكلاهما سبب لتكفير الذنوب. يعرض هذا المقال فضل هذين الصيامين، وسنّة صيام التاسع (تاسوعاء) مع عاشوراء، استنادًا إلى حديث موثق.", "intro": "من بين النوافل من الصيام خارج رمضان التي ورد فضلها الخاص في الحديث، يُعد صيام يوم عرفة ويوم عاشوراء من أبرزها. يعرض هذا المقال فضل هذين الصيامين وسنّة صيام التاسع من محرم (تاسوعاء) مع عاشوراء، استنادًا إلى الحديث الصحيح.", "explanation": "من بين صيام النوافل خارج رمضان التي ورد فضلها الخاص في الحديث، يُعد صيام يوم عرفة (٩ ذو الحجة) ويوم عاشوراء (١٠ محرم) من أبرزها. ففي رواية أبي قتادة رضي الله عنه، سئل النبي ﷺ عن صيام يوم عرفة فقال إنه يكفّر السنة الماضية والباقية؛ وسئل عن صيام يوم عاشوراء فقال إنه يكفّر السنة الماضية (صحيح مسلم ١١٦٢). غير أن هذا الفضل لصيام يوم عرفة يخص أساسًا من لم يكن حاجًا — أما من يقف بعرفة ضمن مناسك الحج فليس الصيام سنّة له. وقد روت أم الفضل رضي الله عنها أنه لما اختلف الصحابة في صيام النبي ﷺ يوم عرفة أرسلت إليه بإناء لبن فشربه، مما يدل على أنه لم يكن صائمًا ذلك اليوم (صحيح البخاري ١٩٨٨). وفيما يخص صيام عاشوراء، روى ابن عباس رضي الله عنهما أن النبي ﷺ لما صام يوم عاشوراء وأمر بصيامه، قال له الصحابة: يا رسول الله، إنه يوم تعظّمه اليهود والنصارى، فقال النبي ﷺ: لئن بقيت إلى قابل لأصومنّ التاسع إن شاء الله — لكنه توفّي قبل أن يأتي العام القادم (صحيح مسلم ١١٣٤). ولهذا يرى جمهور العلماء استحباب صيام التاسع من محرم (تاسوعاء) مع عاشوراء أيضًا.", "lessons": ["ورد في الحديث الصحيح أن صيام يوم عرفة (٩ ذو الحجة) يكفّر ذنوب السنة الماضية والقادمة.", "صيام يوم عاشوراء (١٠ محرم) يكفّر ذنوب السنة الماضية.", "صيام يوم عرفة ليس سنّة مستحبة لمن يؤدي الحج، لأن النبي ﷺ نفسه لم يصمه.", "صيام التاسع من محرم (تاسوعاء) مع عاشوراء سنّة ثابتة أيضًا، وفقًا لما عزم عليه النبي ﷺ."], "practice": ["إن لم تكن حاجًا، احرص على صيام التاسع من ذي الحجة (يوم عرفة) إن استطعت.", "إلى جانب صيام العاشر من محرم (عاشوراء)، اتّبع سنّة صيام التاسع (تاسوعاء) أيضًا.", "إن كنت حاجًا فلا تصم يوم عرفة، بل تفرّغ للعبادة والدعاء."]}}, "zakat-calculation-method": {"en": {"title": "How to Calculate Zakat", "summary": "Calculating zakat correctly requires understanding three key concepts: nisab (the minimum threshold of wealth), hawl (one full lunar year of possession), and the rate (2.5%). This article explains the basic method of calculating zakat based on Hadith, along with an important contemporary scholarly discussion.", "intro": "Paying zakat correctly requires understanding how it is calculated. This article discusses nisab, hawl, and the zakat rate based on Hadith, along with a significant contemporary fiqh discussion.", "quranNote": "At-Tawbah 9:103 — 'Take from their wealth a charity by which you purify them and cause them increase.' — zakat is established in the Qur'an as a specific means of purifying wealth.", "explanation": "Correctly calculating zakat requires understanding three fundamental concepts: nisab (the minimum amount of wealth below which zakat is not obligatory), hawl (the wealth remaining at or above nisab for one full lunar year), and the rate (the proportion at which zakat must be paid). In the narration of Ali ibn Abi Talib (RA), the Prophet ﷺ set the nisab for silver at two hundred dirhams and for gold at twenty dinars, and specified that after one year has passed, five dirhams and half a dinar respectively become due as zakat — which, calculated, comes to 2.5% (one-fortieth) in both cases (Sunan Abi Dawud 1573). This same rate applies to cash and business trade goods as well, since scholars have classified these as analogous to gold and silver and therefore zakatable. In the modern era, an important fiqh discussion concerns the nisab for cash: since the historical ratio between the market values of gold and silver has shifted considerably, should the nisab for cash be set according to the value of gold or the value of silver? Contemporary scholars differ on this (see the 'Scholarly Difference' section below).", "lessons": ["Correctly calculating zakat requires understanding three fundamental concepts: nisab, hawl, and rate.", "The nisab for silver is set at two hundred dirhams and for gold at twenty dinars, according to Hadith.", "The standard zakat rate is 2.5% (one-fortieth), derived from the calculations given in Hadith.", "Contemporary scholars differ on whether the nisab for cash should be based on the value of gold or of silver."], "practice": ["Calculate your wealth (cash, gold, silver, business goods) to determine whether it has reached the nisab.", "If wealth at or above the nisab has remained in your possession for a full lunar year, calculate and pay 2.5% as zakat.", "If you are uncertain about the calculation, consult a reliable local scholar or fiqh council."], "disputed": {"agreed": "All schools of thought agree on the general principle that the standard zakat rate is 2.5% (one-fortieth), and that wealth must remain at or above the nisab for a full lunar year (hawl) before zakat becomes due.", "differs": "Contemporary scholars differ on whether the nisab for cash and business goods should be based on the value of gold or of silver, since the market ratio between gold and silver has shifted considerably from its historical proportion. Scholars also differ on whether zakat is due on jewelry kept for personal use.", "positions": [{"opinion": "Many contemporary scholars and fiqh councils favor basing the nisab on silver, since this results in a lower threshold and brings more people within the scope of zakat, benefiting the poor; others favor basing it on gold. Regarding jewelry, the Hanafi school considers even personal-use jewelry zakatable, while most other schools (Shafi'i, Maliki, Hanbali) exempt jewelry kept in normal, customary amounts for personal use.", "source": "The relevant fiqh literature and rulings of contemporary fiqh councils — no single position is presented here as unanimous; consult a qualified scholar for your specific situation."}]}}, "ar": {"title": "طريقة حساب الزكاة", "summary": "يتطلب إخراج الزكاة بشكل صحيح معرفة ثلاثة أمور أساسية: النصاب (الحد الأدنى من المال)، والحول (مرور سنة قمرية كاملة على المال)، والمقدار (اثنان ونصف بالمئة). يشرح هذا المقال طريقة حساب الزكاة الأساسية استنادًا إلى الحديث، إلى جانب نقاش فقهي معاصر مهم.", "intro": "يتطلب أداء الزكاة بشكل صحيح معرفة طريقة حسابها. يناقش هذا المقال النصاب والحول ومقدار الزكاة استنادًا إلى الحديث، إلى جانب نقاش فقهي معاصر مهم.", "quranNote": "التوبة ٩:١٠٣ — ﴿خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا﴾ — الزكاة مقررة في القرآن كوسيلة محددة لتطهير المال.", "explanation": "يتطلب حساب الزكاة بشكل صحيح معرفة ثلاثة أمور أساسية: النصاب (الحد الأدنى من المال الذي لا تجب الزكاة دونه)، والحول (بقاء المال بمقدار النصاب فأكثر لمدة سنة قمرية كاملة)، والمقدار (النسبة التي تُخرج بها الزكاة). ففي رواية علي بن أبي طالب رضي الله عنه، حدد النبي ﷺ نصاب الفضة بمائتي درهم ونصاب الذهب بعشرين دينارًا، وبيّن أنه إذا حال عليهما الحول وجب فيهما خمسة دراهم ونصف دينار على التوالي — وهو ما يعادل عند الحساب اثنين ونصف بالمئة (ربع العشر) في الحالتين (سنن أبي داود ١٥٧٣). وينطبق هذا المقدار نفسه على النقد والعروض التجارية أيضًا، لأن الفقهاء قاسوها على الذهب والفضة فأوجبوا فيها الزكاة. وفي العصر الحديث، ثمة نقاش فقهي مهم يتعلق بنصاب النقد: بما أن النسبة التاريخية بين قيمتي الذهب والفضة في السوق تغيرت كثيرًا، فهل يُحدد نصاب النقد بقيمة الذهب أم بقيمة الفضة؟ يختلف العلماء المعاصرون في ذلك (راجع قسم 'اختلاف العلماء' أدناه).", "lessons": ["يتطلب حساب الزكاة بشكل صحيح معرفة ثلاثة أمور أساسية: النصاب والحول والمقدار.", "حُدد نصاب الفضة بمائتي درهم ونصاب الذهب بعشرين دينارًا بحسب الحديث.", "المقدار العام للزكاة اثنان ونصف بالمئة (ربع العشر)، وهو مستنبط من الحساب الوارد في الحديث.", "يختلف العلماء المعاصرون في تحديد نصاب النقد بقيمة الذهب أم الفضة."], "practice": ["احسب أموالك (النقد والذهب والفضة والعروض التجارية) لمعرفة ما إذا بلغت النصاب.", "إذا بقي المال البالغ النصاب فأكثر في حوزتك سنة قمرية كاملة، فاحسب اثنين ونصف بالمئة وأخرجها زكاة.", "إذا كان هناك التباس في الحساب، استشر عالمًا موثوقًا أو مجمعًا فقهيًا محليًا."], "disputed": {"agreed": "يتفق جميع المذاهب على أن المقدار العام للزكاة اثنان ونصف بالمئة (ربع العشر)، وأن شرط الحول (مرور سنة قمرية كاملة على المال البالغ النصاب) واجب.", "differs": "يختلف العلماء المعاصرون في تحديد نصاب النقد والعروض التجارية بقيمة الذهب أم الفضة، نظرًا لتغير النسبة السوقية بينهما تغيرًا كبيرًا عن نسبتها التاريخية. كما يختلف الفقهاء في وجوب الزكاة في الحلي المُعدّة للاستعمال الشخصي.", "positions": [{"opinion": "يميل كثير من العلماء المعاصرين والمجامع الفقهية إلى اعتماد نصاب الفضة لأنه يخفض الحد الأدنى ويُدخل عددًا أكبر من الناس في دائرة الزكاة، مما يخدم مصلحة الفقراء؛ بينما يفضل آخرون اعتماد نصاب الذهب. أما في الحلي، فيرى الحنفية وجوب الزكاة فيها حتى لو كانت للاستعمال الشخصي، بينما تُعفي أغلب المذاهب (الشافعية والمالكية والحنابلة) الحلي المُعدّة للاستعمال الشخصي المعتاد من الزكاة.", "source": "المراجع الفقهية ذات الصلة وقرارات المجامع الفقهية المعاصرة — لا يُقدَّم هنا أي رأي على أنه إجماع؛ يُرجى الرجوع إلى عالم مؤهل بحسب حالتك الخاصة."}]}}}, "zakat-sadaqah-difference": {"en": {"title": "The Difference Between Zakat and Sadaqah", "summary": "Zakat and sadaqah are both forms of charity, but there is an important difference between them — zakat is an obligatory duty with a fixed nisab, rate, and time frame, while sadaqah is voluntary charity given at one's discretion. This article presents that difference in light of the Qur'an.", "intro": "The words zakat and sadaqah are often used almost interchangeably — even the Qur'an refers to zakat using the word 'sadaqah' in places. However, in technical fiqh usage, there is a clear distinction between the two. This article presents that distinction.", "quranNote": "At-Tawbah 9:60 — 'Zakat expenditures are only for the poor and for the needy and for those employed to collect [zakat] and for bringing hearts together [for Islam] and for freeing captives [or slaves] and for those in debt and for the cause of Allah and for the [stranded] traveler...' — here the word 'sadaqah' is used technically to mean zakat, and its eight specific categories of recipients are listed.", "explanation": "In the Qur'an, the word 'sadaqah' is sometimes used to refer to zakat — as in Surah At-Tawbah 9:60, where the eight specific categories of zakat recipients are named. For this reason, many people consider zakat and sadaqah to be the same thing. However, in technical fiqh usage (the standard terminology of Islamic law), there is a clear distinction between the two. First, zakat is an obligatory (fard) duty — one of the five pillars of Islam, required of every Muslim who meets the conditions — whereas sadaqah is a voluntary (nafl) act of charity that is not obligatory to give. Second, zakat has a specific nisab (minimum threshold of wealth), hawl (one lunar year), and rate (typically 2.5%), all precisely defined in Hadith (Sunan Abi Dawud 1573); sadaqah has no such fixed amount, timing, or rate — any amount can be given at any time. Third, zakat recipients are limited in the Qur'an to eight specific categories (At-Tawbah 9:60), while sadaqah can be given to anyone in need, even a non-Muslim. Historically, during the caliphate of Abu Bakr (RA), military action was taken against those who refused to pay zakat, which makes clear its obligatory nature — no such obligation applies to sadaqah.", "lessons": ["Zakat is an obligatory duty and one of the five pillars of Islam, while sadaqah is a voluntary (nafl) act of charity.", "Zakat has a specific nisab, hawl, and rate defined in Hadith; sadaqah has no fixed amount or time frame.", "In the Qur'an, zakat recipients are limited to eight specific categories, whereas sadaqah can be given to anyone in need.", "Although the Qur'an sometimes uses the word 'sadaqah' technically to mean zakat, a clear distinction between the two is maintained in fiqh terminology."], "practice": ["When the conditions for zakat are met, calculate it according to its specific rules and pay it promptly — it is not something to delay or avoid.", "Alongside paying zakat, build the habit of giving regular voluntary sadaqah, however small the amount.", "When calculating zakat and sadaqah, keep the distinction between them in mind and select recipients appropriately."]}, "ar": {"title": "الفرق بين الزكاة والصدقة", "summary": "الزكاة والصدقة كلاهما نوع من العطاء، لكن بينهما فرقًا مهمًا — فالزكاة فريضة محددة النصاب والمقدار والوقت، أما الصدقة فعطاء تطوعي يُقدَّم باختيار المرء. يعرض هذا المقال هذا الفرق في ضوء القرآن.", "intro": "كثيرًا ما تُستخدم كلمتا الزكاة والصدقة بشكل شبه مترادف — بل إن القرآن نفسه يطلق على الزكاة اسم 'الصدقة' في بعض المواضع. غير أن هناك فرقًا دقيقًا بينهما في الاصطلاح الفقهي. يعرض هذا المقال هذا الفرق.", "quranNote": "التوبة ٩:٦٠ — ﴿إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ وَالْعَامِلِينَ عَلَيْهَا وَالْمُؤَلَّفَةِ قُلُوبُهُمْ وَفِي الرِّقَابِ وَالْغَارِمِينَ وَفِي سَبِيلِ اللَّهِ وَابْنِ السَّبِيلِ﴾ — استُخدمت كلمة 'الصدقات' هنا اصطلاحًا للدلالة على الزكاة، وذُكرت مصارفها الثمانية المحددة.", "explanation": "استُخدمت كلمة 'الصدقة' في القرآن أحيانًا للدلالة على الزكاة — كما في سورة التوبة ٩:٦٠، حيث ذُكرت مصارف الزكاة الثمانية المحددة. لهذا يظن كثيرون أن الزكاة والصدقة شيء واحد. غير أن هناك فرقًا واضحًا بينهما في الاصطلاح الفقهي المعتمد في الشريعة. أولًا، الزكاة فريضة — وهي أحد أركان الإسلام الخمسة، واجبة على كل مسلم مستطيع؛ بينما الصدقة عمل تطوعي (نافلة) لا يجب إخراجه. ثانيًا، للزكاة نصاب محدد (الحد الأدنى من المال)، وحول (سنة قمرية)، ومقدار (غالبًا اثنان ونصف بالمئة)، وكل ذلك مفصّل في الحديث (سنن أبي داود ١٥٧٣)؛ أما الصدقة فليس لها مقدار أو وقت أو نسبة محددة — يمكن إعطاؤها بأي قدر وفي أي وقت. ثالثًا، حصر القرآن مصارف الزكاة في ثمانية أصناف محددة (التوبة ٩:٦٠)، بينما يمكن دفع الصدقة لأي محتاج، حتى لغير المسلم. وتاريخيًا، اتخذ الخليفة أبو بكر رضي الله عنه إجراءً عسكريًا ضد من امتنع عن دفع الزكاة، مما يوضح طبيعتها الإلزامية — وهو أمر لا ينطبق على الصدقة.", "lessons": ["الزكاة فريضة وأحد أركان الإسلام الخمسة، بينما الصدقة عمل تطوعي (نافلة).", "للزكاة نصاب وحول ومقدار محدد في الحديث؛ أما الصدقة فليس لها مقدار أو وقت محدد.", "حصر القرآن مصارف الزكاة في ثمانية أصناف محددة، بينما يمكن دفع الصدقة لأي محتاج.", "على الرغم من استخدام القرآن كلمة 'الصدقة' أحيانًا اصطلاحًا للزكاة، فإن هناك فرقًا واضحًا بينهما في الاصطلاح الفقهي."], "practice": ["إذا تحققت شروط وجوب الزكاة، فاحسبها بحسب قواعدها الخاصة وأخرجها في وقتها — فهي ليست أمرًا يُؤجَّل أو يُتجنب.", "إلى جانب إخراج الزكاة، اعتد على التصدق تطوعًا بانتظام، مهما كان المبلغ صغيرًا.", "عند حساب الزكاة والصدقة، ضع الفرق بينهما في الحسبان واختر المستحقين بشكل مناسب."]}}, "zakat-obligatory-wealth": {"en": {"title": "On Which Types of Wealth Is Zakat Obligatory?", "summary": "Zakat is not obligatory on every type of wealth — only specific categories of wealth become zakatable once they reach the nisab and remain in possession for one year. This article presents the main categories of zakatable wealth in light of Hadith.", "intro": "Zakat is not obligatory on every kind of wealth; rather, it becomes due on certain specific categories of wealth once specific conditions are met. This article presents the main categories of zakatable wealth based on Hadith.", "quranNote": "At-Tawbah 9:103 — 'Take from their wealth a charity by which you purify them and cause them increase.'", "explanation": "Zakat is not obligatory on all wealth — only certain specific categories become zakatable once specific conditions are met. The first category is gold, silver, and cash — the nisab for silver is set at two hundred dirhams (5 awaq) and for gold at twenty dinars, according to Hadith (Sahih al-Bukhari 1447; Sunan Abi Dawud 1573). The second category is livestock — camels, cattle, and sheep/goats — each with its own nisab and rate. In the letter the Prophet ﷺ dictated for Abu Bakr (RA) to send with Anas (RA) when he was sent to collect zakat in Bahrain, these detailed rules were recorded — for example, one goat or sheep is due for every five camels (Sahih al-Bukhari 1454). The third category is agricultural produce — crops or fruits that reach five awsuq become subject to zakat (ushr) (Sahih al-Bukhari 1447). The fourth category is business trade goods — scholars have classified goods held for trade as analogous to gold and silver and therefore zakatable, though no specific Hadith is cited directly in this article for that point. The fifth category is rikaz, or buried treasure — when discovered, one-fifth (khums) becomes due immediately, without the usual nisab or hawl conditions that apply to other forms of zakat (Sahih al-Bukhari 1499). It is worth noting that the nisab, rate, and conditions differ for each category — so before calculating zakat, it is important to understand the specific rules that apply to the relevant type of wealth.", "lessons": ["The nisab and rate for zakat on gold, silver, and cash are precisely specified in Hadith.", "Livestock such as camels, cattle, and sheep/goats each have their own nisab and zakat rate.", "Agricultural produce becomes zakatable (ushr) once it reaches five awsuq.", "For rikaz (buried treasure), one-fifth becomes due immediately, without the usual nisab or hawl conditions.", "Scholars have classified business trade goods as analogous to gold and silver, making them zakatable."], "practice": ["Categorize your wealth — cash/gold/silver, business goods, livestock, or agricultural produce — and check the applicable nisab and rate for each separately.", "If you own agricultural produce or livestock, consult a qualified scholar for the detailed rules specific to that category.", "If you find buried wealth, remember that one-fifth is due immediately, without waiting for nisab or the passage of time."]}, "ar": {"title": "في أي الأموال تجب الزكاة؟", "summary": "لا تجب الزكاة في كل نوع من المال — بل تجب في أصناف محددة من المال إذا بلغت النصاب ومر عليها الحول. يعرض هذا المقال أصناف الأموال التي تجب فيها الزكاة في ضوء الحديث.", "intro": "لا تجب الزكاة في كل نوع من المال، بل تجب في أصناف محددة بشروط معينة. يعرض هذا المقال الأصناف الرئيسية للأموال التي تجب فيها الزكاة استنادًا إلى الحديث.", "quranNote": "التوبة ٩:١٠٣ — ﴿خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا﴾.", "explanation": "لا تجب الزكاة في كل مال — بل تجب في أصناف محددة إذا تحققت شروط معينة. الصنف الأول هو الذهب والفضة والنقد — حُدد نصاب الفضة بمائتي درهم (٥ أواق) ونصاب الذهب بعشرين دينارًا بحسب الحديث (صحيح البخاري ١٤٤٧؛ سنن أبي داود ١٥٧٣). الصنف الثاني هو بهيمة الأنعام — الإبل والبقر والغنم — ولكل منها نصابها ومقدارها الخاص. ففي الكتاب الذي أملاه النبي ﷺ لأبي بكر رضي الله عنه وأرسله مع أنس رضي الله عنه حين بعثه لجباية الزكاة في البحرين، دُوّنت هذه الأحكام التفصيلية — مثل وجوب شاة واحدة في كل خمس من الإبل (صحيح البخاري ١٤٥٤). الصنف الثالث هو المحاصيل الزراعية — إذا بلغ الزرع أو الثمر خمسة أوسق وجبت فيه الزكاة (العشر) (صحيح البخاري ١٤٤٧). الصنف الرابع هو عروض التجارة — قاس الفقهاء البضائع المعدّة للتجارة على الذهب والفضة فأوجبوا فيها الزكاة، وإن لم يُستشهد في هذا المقال بحديث محدد لهذه المسألة تحديدًا. الصنف الخامس هو الركاز، أي المال المدفون — فإذا عُثر عليه وجب فيه الخمس فورًا، دون شرط النصاب أو الحول المعتاد في سائر أنواع الزكاة (صحيح البخاري ١٤٩٩). ويُلاحظ أن النصاب والمقدار والشروط تختلف باختلاف كل صنف — لذا ينبغي معرفة الأحكام الخاصة بنوع المال المعني قبل حساب الزكاة.", "lessons": ["نصاب ومقدار زكاة الذهب والفضة والنقد محدد بدقة في الحديث.", "لكل نوع من بهيمة الأنعام كالإبل والبقر والغنم نصابه ومقدار زكاته الخاص.", "تجب الزكاة (العشر) في المحاصيل الزراعية إذا بلغت خمسة أوسق.", "يجب الخمس في الركاز فورًا، دون شرط النصاب أو الحول المعتاد.", "قاس الفقهاء عروض التجارة على الذهب والفضة فأوجبوا فيها الزكاة."], "practice": ["صنّف أموالك — نقد/ذهب/فضة، عروض تجارية، بهيمة أنعام، أو محاصيل زراعية — وتحقق من النصاب والمقدار الخاص بكل صنف على حدة.", "إن كان لديك محاصيل زراعية أو بهيمة أنعام، استشر عالمًا مؤهلًا لمعرفة الأحكام التفصيلية الخاصة بذلك الصنف.", "إذا عثرت على مال مدفون، تذكر أن الخمس واجب فيه فورًا، دون انتظار بلوغ النصاب أو مرور الوقت."]}}, "hajj-ihram-tawaf": {"en": {"title": "Ihram and Tawaf", "summary": "Ihram is entering a sacred state with the intention of Hajj or Umrah, governed by specific restrictions. Tawaf is circling the Kaaba seven times. This article presents the basic rulings of ihram and tawaf in light of the Qur'an and Hadith.", "intro": "Two important parts of Hajj and Umrah are ihram and tawaf. Ihram marks the beginning of the rites, while tawaf is a fundamental act of worship centered on the Kaaba. This article discusses the Qur'an- and Hadith-based rulings on these two matters.", "quranNote": "Al-Baqarah 2:196 — 'Complete the Hajj and Umrah for Allah.' — a Qur'anic instruction to perform both Hajj and Umrah for the sake of Allah's pleasure.", "quran2Note": "Al-Hajj 22:29 — '...and circle the Ancient House.' — the Qur'anic basis for tawaf.", "explanation": "Ihram is entering a specific sacred state with the intention of performing Hajj or Umrah, begun through intention and reciting the talbiyah before crossing the designated miqat (boundary). The Qur'an instructs: 'Complete the Hajj and Umrah for Allah' (Al-Baqarah 2:196). While in ihram, men are subject to specific clothing rules — wearing a shirt, turban, trousers, a hooded garment, or (if sandals are available) leather socks is prohibited, and perfumed clothing may not be worn (Sahih al-Bukhari 1542). Instead, men wear two unstitched pieces of cloth. Tawaf is circling the Kaaba seven times, with its Qur'anic basis found in Surah Al-Hajj 22:29 — 'let them circle the Ancient House.' Tawaf begins at the Black Stone (Hajar al-Aswad), and kissing or touching it at each circuit, when possible, is a Sunnah — yet Umar's (RA) famous statement makes clear that the stone itself must never be regarded as an object of independent worship; rather, touching it is simply an act of following the Prophet's ﷺ example (Sahih al-Bukhari 1597). This is an important lesson in tawhid — in Islam, no stone, place, or object holds any power of its own; all worship is directed to Allah alone.", "lessons": ["Ihram is entering a sacred state with the intention of Hajj or Umrah, subject to specific restrictions.", "While in ihram, men are prohibited from wearing stitched clothing and using perfume, as specifically described in Hadith.", "Tawaf is circling the Kaaba seven times, an instruction given in the Qur'an.", "Kissing the Black Stone is simply an act of following the Prophet's ﷺ Sunnah — as Umar's (RA) statement shows, the stone has no power of its own, a lesson in tawhid."], "practice": ["If traveling for Hajj or Umrah, make the intention for ihram and wear the ihram garments before crossing the designated miqat.", "During tawaf, say the takbir while pointing toward the Black Stone or touching/kissing it if possible — do not force your way through crowds.", "In tawaf and other rites of Hajj and Umrah, keep the intention of following the Prophet's ﷺ example, without regarding any object as possessing power of its own."], "disputed": {"agreed": "Performing tawaf in a state of purity (wudu) is preferable and in line with the Prophet's ﷺ normal practice — all scholars agree on this.", "differs": "Scholars differ on whether wudu is a condition (shart) for tawaf — without which tawaf is invalid — or an obligatory element (wajib) whose omission leaves the tawaf valid but requires expiation.", "positions": [{"opinion": "Most schools (Shafi'i, Maliki, Hanbali) regard wudu as a condition for tawaf, without which it is not valid; the Hanafi school regards it as obligatory (wajib) — performing tawaf without wudu remains valid, but requires expiation (fidyah).", "source": "The relevant fiqh literature — no single position is presented here as unanimous; consult a qualified scholar for your specific situation."}]}}, "ar": {"title": "الإحرام والطواف", "summary": "الإحرام هو الدخول في حالة تعبدية خاصة بنية الحج أو العمرة، وله قيود محددة. والطواف هو الدوران حول الكعبة سبع مرات. يعرض هذا المقال الأحكام الأساسية للإحرام والطواف في ضوء القرآن والحديث.", "intro": "من أهم شعائر الحج والعمرة الإحرام والطواف. فبالإحرام تبدأ مناسك الحج والعمرة، والطواف عبادة أساسية محورها الكعبة المشرفة. يناقش هذا المقال أحكام هذين الأمرين استنادًا إلى القرآن والحديث.", "quranNote": "البقرة ٢:١٩٦ — ﴿وَأَتِمُّوا الْحَجَّ وَالْعُمْرَةَ لِلَّهِ﴾ — أمر قرآني بأداء الحج والعمرة كليهما ابتغاء وجه الله.", "quran2Note": "الحج ٢٢:٢٩ — ﴿وَلْيَطَّوَّفُوا بِالْبَيْتِ الْعَتِيقِ﴾ — الأساس القرآني للطواف.", "explanation": "الإحرام هو الدخول في حالة تعبدية خاصة بنية أداء الحج أو العمرة، ويبدأ بالنية والتلبية قبل تجاوز الميقات المحدد. يأمر القرآن: ﴿وَأَتِمُّوا الْحَجَّ وَالْعُمْرَةَ لِلَّهِ﴾ (البقرة ٢:١٩٦). وللرجال في حالة الإحرام أحكام خاصة باللباس — يحرم لبس القميص والعمامة والسراويل والبرانس، وكذلك الخفاف إن وُجدت النعال، ويحرم كذلك لبس ما مسّه الزعفران أو الورس من الثياب (صحيح البخاري ١٥٤٢). ويلبس الرجال بدلًا من ذلك قطعتين من القماش غير المخيط. والطواف هو الدوران حول الكعبة سبع مرات، وأساسه القرآني في سورة الحج ٢٢:٢٩ — ﴿وَلْيَطَّوَّفُوا بِالْبَيْتِ الْعَتِيقِ﴾. ويبدأ الطواف من الحجر الأسود، وتقبيله أو لمسه في كل شوط إن أمكن سنة — لكن قول عمر رضي الله عنه المشهور يوضح أن هذا الحجر لا يجوز اعتباره بأي حال موضع عبادة مستقلة، بل إن تقبيله ما هو إلا اتباع لفعل النبي ﷺ (صحيح البخاري ١٥٩٧). وفي هذا درس مهم في التوحيد — فلا حجر ولا مكان ولا شيء يملك في الإسلام أي قدرة ذاتية، وكل عبادة إنما تكون لله وحده.", "lessons": ["الإحرام هو الدخول في حالة تعبدية خاصة بنية الحج أو العمرة، له قيود محددة.", "يحرم على الرجال في الإحرام لبس المخيط واستعمال الطيب، كما ورد بالتفصيل في الحديث.", "الطواف هو الدوران حول الكعبة سبع مرات، وهو أمر ورد في القرآن.", "تقبيل الحجر الأسود ما هو إلا اتباع لسنة النبي ﷺ — وكما يبين قول عمر رضي الله عنه، لا يملك الحجر أي قدرة ذاتية، وهذا درس في التوحيد."], "practice": ["إذا سافرت لأداء الحج أو العمرة، انوِ الإحرام والبس ثيابه قبل تجاوز الميقات المحدد.", "أثناء الطواف، قل التكبير مشيرًا إلى الحجر الأسود أو لامسًا/مقبّلًا له إن أمكن — ولا تدفع الناس وسط الزحام.", "احرص أثناء الطواف وسائر مناسك الحج والعمرة على نية اتباع سنة النبي ﷺ، دون اعتقاد أن لأي شيء قدرة ذاتية."], "disputed": {"agreed": "أداء الطواف في حالة طهارة (وضوء) هو الأفضل والموافق لهدي النبي ﷺ المعتاد — وهذا محل اتفاق بين العلماء.", "differs": "يختلف العلماء في كون الوضوء شرطًا للطواف — لا يصح الطواف بدونه — أو واجبًا يبقى الطواف صحيحًا مع تركه لكن توجب فيه الفدية.", "positions": [{"opinion": "يرى جمهور المذاهب (الشافعية والمالكية والحنابلة) أن الوضوء شرط لصحة الطواف؛ بينما يرى الحنفية أنه واجب — فالطواف بدون وضوء يبقى صحيحًا لكن توجب فيه الفدية.", "source": "المراجع الفقهية ذات الصلة — لا يُقدَّم هنا أي رأي على أنه إجماع؛ يُرجى الرجوع إلى عالم مؤهل بحسب حالتك الخاصة."}]}}}, "hajj-sai-arafah": {"en": {"title": "Sa'i and Arafah", "summary": "Walking seven times between Safa and Marwah (sa'i) and standing at Arafah (wuquf) are two important rites of Hajj. Standing at Arafah in particular is the core pillar of Hajj — the Prophet ﷺ said, 'Hajj is Arafah.' This article presents these two rites in light of the Qur'an and Hadith.", "intro": "Among the rites of Hajj, sa'i and standing at Arafah are especially significant. This article discusses these two acts of worship based on the Qur'an and authentic Hadith.", "quranNote": "Al-Baqarah 2:158 — 'Indeed, Safa and Marwah are among the symbols of Allah. So whoever makes Hajj to the House or performs Umrah — there is no blame upon him for walking between them.' — the Qur'anic basis for sa'i.", "explanation": "Sa'i is walking from the hill of Safa to the hill of Marwah seven times, with a brisk pace across a specific stretch, commemorating Hajar's (AS) search for water. The Qur'an says: 'Indeed, Safa and Marwah are among the symbols of Allah. So whoever makes Hajj to the House or performs Umrah — there is no blame upon him for walking between them' (Al-Baqarah 2:158). Standing at Arafah (wuquf) is the single most essential pillar of Hajj — without it, Hajj is not valid. The Prophet ﷺ had it announced clearly: 'The Hajj is Arafah' — meaning that being present at Arafah within the designated time on the 9th of Dhul-Hijjah is the very essence of Hajj, with the remaining rites serving as complements to it. In this same Hadith, he also stated that arriving at Muzdalifah at any point of the night before Fajr is sufficient, and there is likewise flexibility regarding the stay at Mina (Jami' at-Tirmidhi 889). This Hadith shows that the various rites of Hajj carry different levels of importance — Arafah being the most essential, while flexibility is granted, as far as possible, in certain other rites.", "lessons": ["Sa'i is walking seven times between the hills of Safa and Marwah, commemorating Hajar (AS).", "The Qur'anic basis for sa'i is found in Surah Al-Baqarah, verse 158.", "Standing at Arafah is the single most essential pillar of Hajj — Hadith clearly declares, 'Hajj is Arafah.'", "The Hadith also mentions some flexibility regarding the timing of the stay at Muzdalifah and Mina."], "practice": ["During sa'i, focus on du'a and remembrance of Allah while standing at Safa and Marwah, rather than viewing it merely as a physical act.", "Regard the Day of Arafah as the most important time of Hajj, and spend it in abundant du'a and seeking forgiveness.", "Learn the details of each stage of Hajj in advance, so that you can perform each one correctly and at the right time."]}, "ar": {"title": "السعي وعرفة", "summary": "السعي بين الصفا والمروة سبع مرات، والوقوف بعرفة، من أهم مناسك الحج. والوقوف بعرفة تحديدًا هو الركن الأساسي للحج — قال النبي ﷺ: «الحج عرفة». يعرض هذا المقال هذين المنسكين في ضوء القرآن والحديث.", "intro": "من بين مناسك الحج، يُعد السعي والوقوف بعرفة من أبرز المناسك أهمية. يناقش هذا المقال هذين المنسكين استنادًا إلى القرآن والحديث الصحيح.", "quranNote": "البقرة ٢:١٥٨ — ﴿إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ فَمَنْ حَجَّ الْبَيْتَ أَوِ اعْتَمَرَ فَلَا جُنَاحَ عَلَيْهِ أَن يَطَّوَّفَ بِهِمَا﴾ — الأساس القرآني للسعي.", "explanation": "السعي هو المشي من جبل الصفا إلى جبل المروة سبع مرات، مع الهرولة في جزء محدد من المسار، إحياءً لذكرى بحث هاجر عليها السلام عن الماء. يقول القرآن: ﴿إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ فَمَنْ حَجَّ الْبَيْتَ أَوِ اعْتَمَرَ فَلَا جُنَاحَ عَلَيْهِ أَن يَطَّوَّفَ بِهِمَا﴾ (البقرة ٢:١٥٨). والوقوف بعرفة هو أهم ركن في الحج على الإطلاق — فبدونه لا يصح الحج. وقد أمر النبي ﷺ بأن يُعلَن صراحة: «الحج عرفة» — أي أن الوقوف بعرفة في الوقت المحدد من يوم ٩ ذي الحجة هو جوهر الحج، وما سواه من المناسك مكمّل له. وفي الحديث نفسه بيّن أن الوصول إلى مزدلفة (جمع) في أي وقت من الليل قبل الفجر يكفي، وأن هناك مرونة أيضًا في مدة المكوث بمنى (جامع الترمذي ٨٨٩). ويدل هذا الحديث على أن مناسك الحج تتفاوت في أهميتها — فعرفة هي الأهم، بينما مُنحت مرونة في بعض المناسك الأخرى قدر الإمكان.", "lessons": ["السعي هو المشي سبع مرات بين جبلي الصفا والمروة، إحياءً لذكرى هاجر عليها السلام.", "الأساس القرآني للسعي وارد في سورة البقرة الآية ١٥٨.", "الوقوف بعرفة هو أهم ركن في الحج على الإطلاق — وقد أعلن الحديث صراحة: «الحج عرفة».", "أشار الحديث أيضًا إلى بعض المرونة في توقيت المكوث بمزدلفة ومنى."], "practice": ["ركّز أثناء السعي على الدعاء وذكر الله عند الصفا والمروة، لا أن تنظر إليه كمجرد حركة بدنية.", "اعتبر يوم عرفة أهم وقت في الحج، واقض وقته في الدعاء والاستغفار الكثير.", "تعرّف على تفاصيل كل مرحلة من مراحل الحج مسبقًا، لتتمكن من أدائها بشكل صحيح وفي وقتها."]}}, "hajj-muzdalifah-mina-rami": {"en": {"title": "Muzdalifah, Mina, and Rami", "summary": "After returning from Arafah, pilgrims spend the night at Muzdalifah, then proceed to Mina to throw pebbles at the jamarat (rami). This article presents the rulings of these rites in light of Hadith.", "intro": "The stages following Arafah — staying at Muzdalifah, stoning the jamarat at Mina, and the number of days spent there — are important parts of Hajj. This article discusses these matters based on Hadith.", "explanation": "After standing at Arafah, pilgrims proceed to Muzdalifah and spend the night there. The Prophet ﷺ stated that arriving at Muzdalifah (Jam') at any point of the night before Fajr is sufficient (Jami' at-Tirmidhi 889) — demonstrating considerable flexibility in this part of Hajj. Pilgrims then proceed to Mina, where pebbles are thrown at the jamarat (designated pillars/locations) — a rite known as rami. According to the narration of Ibn Mas'ud (RA), he went to Jamrat al-Aqabah and threw seven small pebbles, saying 'Allahu Akbar' with each one — and he performed this act in direct emulation of the Prophet ﷺ (Sahih al-Bukhari 1750). Regarding the number of days spent at Mina, the Prophet ﷺ said that the days of Mina are three, but there is no sin upon one who hastens to leave within two days, nor upon one who stays the full three days and delays (Jami' at-Tirmidhi 889) — this flexibility is a beautiful example of the ease found in Islam for pilgrims.", "lessons": ["After Arafah, pilgrims spend the night at Muzdalifah, and arriving there at any point before Fajr is sufficient.", "Throwing seven pebbles at Jamrat al-Aqabah while saying 'Allahu Akbar' with each one is a Sunnah followed from the Prophet ﷺ.", "The designated period for staying at Mina is three days, though leaving early after two days is also permitted.", "The flexibility mentioned in Hadith regarding these stages of Hajj reflects the ease found in Islam."], "practice": ["Do not worry excessively about the exact time of arriving at Muzdalifah — aim to arrive there at any point before Fajr.", "During rami, say 'Allahu Akbar' clearly with each pebble thrown, and avoid pushing through crowds.", "Decide on your intended length of stay at Mina in advance, and follow the guidance of your group leader or a knowledgeable scholar when needed."]}, "ar": {"title": "مزدلفة ومنى والرمي", "summary": "بعد العودة من عرفة، يبيت الحجاج في مزدلفة، ثم يتوجهون إلى منى لرمي الجمرات. يعرض هذا المقال أحكام هذه المناسك في ضوء الحديث.", "intro": "المراحل التالية لعرفة — المبيت في مزدلفة، ورمي الجمرات في منى، وعدد أيام المكوث هناك — من الأجزاء المهمة في الحج. يناقش هذا المقال هذه الأمور استنادًا إلى الحديث.", "explanation": "بعد الوقوف بعرفة، يتوجه الحجاج إلى مزدلفة ويبيتون فيها. وقد بيّن النبي ﷺ أن الوصول إلى مزدلفة (جمع) في أي وقت من الليل قبل الفجر يكفي (جامع الترمذي ٨٨٩) — وهذا دليل على مرونة كبيرة في هذا الجزء من الحج. ثم يتوجه الحجاج إلى منى، حيث يُرمى الجمرات (الأماكن المحددة) — وهو منسك يُعرف بالرمي. وبحسب رواية ابن مسعود رضي الله عنه، فقد ذهب إلى جمرة العقبة ورمى سبع حصيات صغيرات، وكبّر مع كل حصاة — وقد أدى هذا العمل اقتداءً مباشرًا بالنبي ﷺ (صحيح البخاري ١٧٥٠). أما بخصوص عدد أيام المكوث في منى، فقد قال النبي ﷺ: أيام منى ثلاثة، فمن تعجّل في يومين فلا إثم عليه، ومن تأخر فلا إثم عليه (جامع الترمذي ٨٨٩) — وهذه المرونة مثال جميل على يسر الإسلام تجاه الحجاج.", "lessons": ["بعد عرفة يبيت الحجاج في مزدلفة، ويكفي الوصول إليها في أي وقت قبل الفجر.", "رمي سبع حصيات في جمرة العقبة مع التكبير عند كل حصاة سنة متبعة عن النبي ﷺ.", "المدة المحددة للمكوث في منى ثلاثة أيام، مع جواز التعجل بالمغادرة بعد يومين.", "المرونة المذكورة في الحديث بخصوص هذه المراحل من الحج تعكس يسر الإسلام."], "practice": ["لا تقلق كثيرًا بشأن وقت الوصول إلى مزدلفة بالتحديد — احرص على الوصول إليها في أي وقت قبل الفجر.", "أثناء الرمي، كبّر بوضوح مع كل حصاة تُرمى، وتجنب الدفع والزحام.", "حدد مسبقًا مدة مكوثك المقصودة في منى، واتبع توجيهات قائد المجموعة أو عالم مطّلع عند الحاجة."]}}, "hajj-umrah-intro": {"en": {"title": "An Introduction to Umrah", "summary": "Umrah is an act of worship performed through ihram, tawaf, sa'i, and cutting or shaving the hair, and it can be performed at any time of the year. Unlike Hajj, it does not include Arafah, Muzdalifah, Mina, or rami. This article presents an introduction to Umrah in light of the Qur'an and Hadith.", "intro": "Umrah is often called the 'lesser pilgrimage,' though it differs from Hajj in several respects. This article presents a basic introduction to Umrah and its virtue, based on the Qur'an and Hadith.", "quranNote": "Al-Baqarah 2:196 — 'Complete the Hajj and Umrah for Allah.' — the Qur'an mentions Umrah alongside Hajj as a distinct act of worship.", "explanation": "Umrah begins with ihram just like Hajj, followed by tawaf around the Kaaba, sa'i between Safa and Marwah, and finally is completed by cutting or shaving the hair (halq or taqsir). The Qur'an instructs completing both Hajj and Umrah for the sake of Allah (Al-Baqarah 2:196). The main difference from Hajj is that Umrah does not require standing at Arafah, staying overnight at Muzdalifah, remaining at Mina, or throwing pebbles at the jamarat, and it can be performed at any time of the year, unlike Hajj which is restricted to a specific season. Regarding the virtue of Umrah, the Prophet ﷺ said: 'The performance of Umrah is an expiation for the sins committed between it and the previous one, and the reward of Hajj Mabrur (an accepted Hajj) is nothing except Paradise' (Sahih al-Bukhari 1773) — this Hadith highlights both the virtue of Umrah and the extraordinary reward of an accepted Hajj.", "lessons": ["Umrah is completed through ihram, tawaf, sa'i, and cutting or shaving the hair.", "Umrah does not require Arafah, Muzdalifah, Mina, or rami, and it can be performed at any time of year.", "According to Hadith, Umrah serves as expiation for the minor sins committed between it and the previous Umrah.", "The reward of an accepted Hajj (Hajj Mabrur) is declared in Hadith to be nothing less than Paradise."], "practice": ["If you are able, try to perform Umrah at any time of the year — other narrations mention its virtue is even greater during Ramadan.", "Learn the correct method for each stage of Umrah — ihram, tawaf, sa'i, halq/taqsir — before performing it.", "Do not view Umrah as merely a journey, but as an opportunity for forgiveness of sins and spiritual purification."], "disputed": {"agreed": "Umrah is a highly virtuous act of worship, and performing it is commendable — all scholars agree on this.", "differs": "Scholars differ on whether Umrah is obligatory once in a lifetime for every capable Muslim, or a strongly emphasized Sunnah (not obligatory).", "positions": [{"opinion": "The Shafi'i and Hanbali schools regard Umrah as obligatory once in a lifetime, just like Hajj; the Hanafi and Maliki schools regard it as a strongly emphasized Sunnah (highly recommended, but not obligatory).", "source": "The relevant fiqh literature — no single position is presented here as unanimous; consult a qualified scholar for your specific situation."}]}}, "ar": {"title": "مقدمة في العمرة", "summary": "العمرة عبادة تُؤدى بالإحرام والطواف والسعي وقص الشعر أو حلقه، ويمكن أداؤها في أي وقت من السنة. وخلافًا للحج، لا تشمل الوقوف بعرفة أو المبيت بمزدلفة أو منى أو الرمي. يعرض هذا المقال مقدمة عن العمرة في ضوء القرآن والحديث.", "intro": "كثيرًا ما تُسمى العمرة 'الحج الأصغر'، وإن كانت تختلف عن الحج في عدة جوانب. يعرض هذا المقال مقدمة أساسية عن العمرة وفضلها استنادًا إلى القرآن والحديث.", "quranNote": "البقرة ٢:١٩٦ — ﴿وَأَتِمُّوا الْحَجَّ وَالْعُمْرَةَ لِلَّهِ﴾ — يذكر القرآن العمرة إلى جانب الحج كعبادة مستقلة.", "explanation": "تبدأ العمرة بالإحرام كالحج تمامًا، يليه الطواف حول الكعبة، ثم السعي بين الصفا والمروة، وأخيرًا تُختم بقص الشعر أو حلقه (الحلق أو التقصير). ويأمر القرآن بإتمام الحج والعمرة كليهما ابتغاء وجه الله (البقرة ٢:١٩٦). والفرق الرئيسي بينها وبين الحج أن العمرة لا تتطلب الوقوف بعرفة، ولا المبيت بمزدلفة، ولا المكوث بمنى، ولا رمي الجمرات، ويمكن أداؤها في أي وقت من السنة، خلافًا للحج المحدد بموسم معين. وفيما يخص فضل العمرة، قال النبي ﷺ: «العمرة إلى العمرة كفارة لما بينهما، والحج المبرور ليس له جزاء إلا الجنة» (صحيح البخاري ١٧٧٣) — ويبرز هذا الحديث فضل العمرة إلى جانب الأجر العظيم للحج المقبول.", "lessons": ["تُؤدى العمرة بالإحرام والطواف والسعي وقص الشعر أو حلقه.", "لا تتطلب العمرة الوقوف بعرفة أو المبيت بمزدلفة أو منى أو الرمي، ويمكن أداؤها في أي وقت من السنة.", "بحسب الحديث، تُكفّر العمرة الذنوب الصغيرة المرتكبة بينها وبين العمرة السابقة.", "أعلن الحديث أن أجر الحج المبرور (المقبول) ليس له جزاء إلا الجنة."], "practice": ["إن استطعت، حاول أداء العمرة في أي وقت من السنة — وقد ورد في روايات أخرى أن فضلها أعظم في رمضان.", "تعرّف على الطريقة الصحيحة لكل مرحلة من مراحل العمرة — الإحرام والطواف والسعي والحلق أو التقصير — قبل أدائها.", "لا تنظر إلى العمرة على أنها مجرد رحلة، بل اعتبرها فرصة لمغفرة الذنوب وتطهير النفس."], "disputed": {"agreed": "العمرة عبادة عظيمة الفضل وأداؤها أمر مستحب — وهذا محل اتفاق بين العلماء.", "differs": "يختلف العلماء في كون العمرة واجبة مرة واحدة في العمر على كل مسلم مستطيع، أو سنة مؤكدة غير واجبة.", "positions": [{"opinion": "يرى الشافعية والحنابلة أن العمرة واجبة مرة واحدة في العمر كالحج؛ بينما يرى الحنفية والمالكية أنها سنة مؤكدة (مستحبة بشدة، لكنها غير واجبة).", "source": "المراجع الفقهية ذات الصلة — لا يُقدَّم هنا أي رأي على أنه إجماع؛ يُرجى الرجوع إلى عالم مؤهل بحسب حالتك الخاصة."}]}}}, "adab-food": {"en": {"title": "Etiquette of Eating", "summary": "Islam teaches several important manners around eating — saying Bismillah, eating with the right hand, eating from what is directly in front of you, and never criticizing food. This article presents these manners in light of authentic Hadith.", "intro": "Eating is an ordinary part of daily life, yet Islam teaches specific manners around it that can turn this ordinary act into worship. This article discusses the etiquette of eating based on Hadith.", "explanation": "The Prophet ﷺ taught several important manners regarding eating. As a boy, Umar ibn Abi Salama (RA) used to reach across the dish while eating, so the Prophet ﷺ told him: 'O boy, say Bismillah, eat with your right hand, and eat from what is nearest to you' (Sahih al-Bukhari 5376). This single Hadith conveys three fundamental manners of eating — mentioning Allah's name before starting, eating with the right hand, and eating from the portion of the dish directly in front of oneself rather than reaching into others' portions. Criticizing or complaining about food also runs contrary to Islamic etiquette. Abu Huraira (RA) reported that the Prophet ﷺ never criticized any food — he would eat it if he liked it, and simply leave it without comment if he did not (Sahih al-Bukhari 5409). This manner shows respect for whoever prepared the food and discourages unnecessary complaints about meals.", "lessons": ["Saying Bismillah before starting to eat is a clearly instructed Sunnah of the Prophet ﷺ.", "Eating with the right hand and eating from the portion of the dish nearest to oneself are manners taught in Hadith.", "The Prophet ﷺ never criticized any food — this is an important trait of character.", "Not complaining about food shows respect and gratitude toward whoever prepared it."], "practice": ["Build the habit of consciously saying Bismillah before you begin eating.", "Follow the etiquette of eating with your right hand and from the portion nearest to you.", "If you dislike a certain food, avoid criticizing it and simply set it aside quietly."]}, "ar": {"title": "آداب الطعام", "summary": "يعلّم الإسلام عدة آداب مهمة في تناول الطعام — التسمية، والأكل باليمين، والأكل مما يلي المرء، وعدم انتقاد الطعام مطلقًا. يعرض هذا المقال هذه الآداب في ضوء الحديث الصحيح.", "intro": "الأكل جزء عادي من الحياة اليومية، لكن الإسلام علّم فيه آدابًا خاصة يمكن أن تحوّل هذا الفعل العادي إلى عبادة. يناقش هذا المقال آداب الطعام استنادًا إلى الحديث.", "explanation": "علّم النبي ﷺ عدة آداب مهمة تتعلق بالطعام. فقد كان عمر بن أبي سلمة رضي الله عنه وهو صبي يتناول الطعام من جوانب الصحفة، فقال له النبي ﷺ: «يا غلام سمِّ الله، وكل بيمينك، وكل مما يليك» (صحيح البخاري ٥٣٧٦). ويحمل هذا الحديث الواحد ثلاثة آداب أساسية للطعام — ذكر اسم الله قبل البدء، والأكل باليمين، والأكل من الجزء المقابل للشخص من الصحفة دون التطاول إلى نصيب الآخرين. كما يخالف انتقاد الطعام أو التذمر منه أدب الإسلام. وقد روى أبو هريرة رضي الله عنه أن النبي ﷺ ما عاب طعامًا قط — إن اشتهاه أكله، وإن كرهه تركه دون تعليق (صحيح البخاري ٥٤٠٩). ويُظهر هذا الأدب احترامًا لمن أعد الطعام ويمنع التذمر غير المبرر من الوجبات.", "lessons": ["التسمية قبل بدء الأكل سنة ثابتة أمر بها النبي ﷺ صراحة.", "الأكل باليمين والأكل مما يلي المرء من الصحفة أدبان وردا في الحديث.", "لم يعب النبي ﷺ طعامًا قط — وهذه صفة خُلقية مهمة.", "عدم التذمر من الطعام يُظهر احترامًا وامتنانًا لمن أعده."], "practice": ["اعتد على التسمية بوعي قبل بدء الأكل.", "التزم بأدب الأكل باليمين ومما يليك من الصحفة.", "إذا كرهت طعامًا معينًا، تجنب انتقاده واتركه بهدوء دون تعليق."]}}, "adab-mosque": {"en": {"title": "Etiquette of the Mosque", "summary": "Islam teaches specific manners for entering and remaining in the mosque — praying two rak'ahs before sitting (tahiyyatul masjid), and reciting specific supplications when entering and leaving. This article presents these manners in light of Hadith.", "intro": "The mosque is the house of Allah and the center of the Muslim community's collective worship. This article discusses, based on Hadith, some important manners for entering and remaining in the mosque.", "explanation": "Praying two rak'ahs before sitting upon entering the mosque — known as 'tahiyyatul masjid' — is a clear instruction from the Prophet ﷺ. He said: 'If any of you enters a mosque, he should pray two rak'ahs before sitting' (Sahih al-Bukhari 444). This is a beautiful way of honoring the mosque — rather than sitting down immediately, one first expresses gratitude to Allah. Hadith also teaches specific supplications for entering and leaving the mosque. Abu Usayd al-Ansari (RA) reported that the Prophet ﷺ said that upon entering the mosque, one should invoke blessings on the Prophet ﷺ and say: 'O Allah, open for me the doors of Your mercy'; and upon leaving, one should say: 'O Allah, I ask You out of Your bounty' (Sunan Abi Dawud 465). These two supplications beautifully capture both the purpose of entering (seeking mercy) and the purpose of leaving (seeking Allah's bounty in worldly life).", "lessons": ["Praying two rak'ahs (tahiyyatul masjid) before sitting upon entering the mosque is a clear instruction from the Prophet ﷺ.", "Invoking blessings on the Prophet ﷺ and reciting a supplication for mercy upon entering the mosque is a Sunnah.", "There is also a specific supplication for seeking Allah's bounty upon leaving the mosque.", "These manners express respect for the mosque and gratitude toward Allah."], "practice": ["Rather than sitting down immediately upon entering the mosque, first perform the two rak'ahs of tahiyyatul masjid.", "Memorize the supplications for entering and leaving the mosque and make reciting them a regular habit.", "Pay attention to entering the mosque with your right foot first and behaving calmly and respectfully."]}, "ar": {"title": "آداب المسجد", "summary": "يعلّم الإسلام آدابًا خاصة لدخول المسجد والمكوث فيه — صلاة ركعتين قبل الجلوس (تحية المسجد)، والدعاء بأدعية محددة عند الدخول والخروج. يعرض هذا المقال هذه الآداب في ضوء الحديث.", "intro": "المسجد بيت الله ومركز العبادة الجماعية للمسلمين. يناقش هذا المقال، استنادًا إلى الحديث، بعض الآداب المهمة لدخول المسجد والمكوث فيه.", "explanation": "صلاة ركعتين قبل الجلوس عند دخول المسجد — المعروفة بـ«تحية المسجد» — أمر صريح من النبي ﷺ. قال ﷺ: «إذا دخل أحدكم المسجد فلا يجلس حتى يصلي ركعتين» (صحيح البخاري ٤٤٤). وهذا أسلوب جميل لتوقير المسجد — فبدلًا من الجلوس فورًا، يبدأ المرء بشكر الله. كما علّم الحديث أدعية محددة عند دخول المسجد والخروج منه. روى أبو أسيد الأنصاري رضي الله عنه أن النبي ﷺ قال: إذا دخل أحدكم المسجد فليصلِّ على النبي ﷺ وليقل: «اللهم افتح لي أبواب رحمتك»؛ وإذا خرج فليقل: «اللهم إني أسألك من فضلك» (سنن أبي داود ٤٦٥). ويجمع هذان الدعاءان بشكل جميل بين مقصد الدخول (طلب الرحمة) ومقصد الخروج (طلب فضل الله في الحياة الدنيا).", "lessons": ["صلاة ركعتين (تحية المسجد) قبل الجلوس عند دخول المسجد أمر صريح من النبي ﷺ.", "الصلاة على النبي ﷺ والدعاء بطلب الرحمة عند دخول المسجد سنة.", "هناك أيضًا دعاء محدد لطلب فضل الله عند الخروج من المسجد.", "تُظهر هذه الآداب توقيرًا للمسجد وامتنانًا لله."], "practice": ["بدلًا من الجلوس فور دخول المسجد، صلِّ أولًا ركعتي تحية المسجد.", "احفظ أدعية دخول المسجد والخروج منه واجعل ترديدها عادة منتظمة.", "انتبه لدخول المسجد بالقدم اليمنى أولًا والتزم الهدوء والاحترام."]}}, "adab-neighbor": {"en": {"title": "Etiquette Toward Neighbors", "summary": "Kind treatment of neighbors is taught in Islam with extraordinary emphasis — so much so that the Prophet ﷺ thought a neighbor might even be given a share of inheritance. This article presents the rights and etiquette of neighbors in light of authentic Hadith.", "intro": "The rights of neighbors and good conduct toward them are emphasized repeatedly and seriously in Islam. This article discusses, based on Hadith, the manners relating to neighbors.", "explanation": "Islam places extraordinary emphasis on the rights of neighbors. Aisha (RA) reported that the Prophet ﷺ said: 'Gabriel kept advising me about the neighbor until I thought he would order me to make him an heir' (Sahih al-Bukhari 6014). This Hadith clearly shows just how extraordinary the importance of a neighbor's rights is — inheritance is normally restricted to blood relatives, yet the right of a neighbor is so significant that the Prophet ﷺ feared it might almost reach that level. The Prophet ﷺ warned in extremely strong terms against causing harm to one's neighbor. Abu Shuraih (RA) reported that the Prophet ﷺ said three times, 'By Allah, he does not believe!' — and when the Companions asked who, he explained: 'The one whose neighbor is not safe from his evil' (Sahih al-Bukhari 6016). The Prophet's ﷺ triple repetition was reserved for matters of extraordinary and rare importance in his speech, which further underscores the seriousness of this instruction not to harm one's neighbor.", "lessons": ["The importance of a neighbor's rights is so great that the Prophet ﷺ thought a neighbor might even be made an heir.", "Gabriel repeatedly advised the Prophet ﷺ about the rights of neighbors.", "Hadith warns in the strongest terms that causing harm to one's neighbor indicates a deficiency in faith.", "The threefold repetition in the Hadith highlights the extraordinary seriousness of this matter."], "practice": ["Build a relationship of kindness and cooperation with your neighbors.", "Consciously avoid causing your neighbors harm through words, behavior, or any other means.", "Build the habit of standing by your neighbors in their time of need and checking on their wellbeing."]}, "ar": {"title": "آداب التعامل مع الجيران", "summary": "يعلّم الإسلام حسن معاملة الجيران بتأكيد استثنائي — حتى إن النبي ﷺ ظن أن الجار قد يُعطى نصيبًا من الميراث. يعرض هذا المقال حقوق الجيران وآداب التعامل معهم في ضوء الحديث الصحيح.", "intro": "حقوق الجار وحسن معاملته من الأمور التي يكررها الإسلام بجدية بالغة. يناقش هذا المقال، استنادًا إلى الحديث، الآداب المتعلقة بالجيران.", "explanation": "يولي الإسلام حقوق الجار اهتمامًا استثنائيًا. روت عائشة رضي الله عنها أن النبي ﷺ قال: «ما زال جبريل يوصيني بالجار حتى ظننت أنه سيورّثه» (صحيح البخاري ٦٠١٤). ويوضح هذا الحديث بجلاء مدى استثنائية أهمية حق الجار — فالميراث يقتصر عادة على ذوي القربى، ومع ذلك فإن حق الجار عظيم إلى درجة أن النبي ﷺ خشي أن يصل إلى تلك المرتبة تقريبًا. وقد حذّر النبي ﷺ بأشد العبارات من إيذاء الجار. روى أبو شريح رضي الله عنه أن النبي ﷺ قال ثلاث مرات: «والله لا يؤمن!» فسُئل: من يا رسول الله؟ فقال: «الذي لا يأمن جاره بوائقه» (صحيح البخاري ٦٠١٦). وكان تكرار النبي ﷺ ثلاث مرات في كلامه يُستخدم للأمور الاستثنائية والبالغة الأهمية، مما يزيد من جدية هذا التحذير من إيذاء الجار.", "lessons": ["أهمية حق الجار عظيمة إلى درجة أن النبي ﷺ ظن أنه قد يُجعل وارثًا.", "أوصى جبريل عليه السلام النبي ﷺ مرارًا بحق الجار.", "يحذر الحديث بأشد العبارات من أن إيذاء الجار يدل على نقص في الإيمان.", "يبرز التكرار الثلاثي في الحديث الجدية الاستثنائية لهذا الأمر."], "practice": ["ابنِ علاقة قائمة على اللطف والتعاون مع جيرانك.", "تجنب بوعي إيذاء جيرانك بالقول أو الفعل أو أي وسيلة أخرى.", "اعتد على الوقوف بجانب جيرانك وقت حاجتهم والسؤال عن أحوالهم."]}}, "adab-travel": {"en": {"title": "Etiquette of Travel", "summary": "Islam teaches several practical and spiritual manners regarding travel — not traveling alone at night, appointing a leader when traveling in a group, and reciting the supplication for setting out on a journey. This article presents these manners in light of Hadith.", "intro": "Travel is a normal part of human life, and Islam provides guidance in it regarding both safety and spirituality. This article discusses, based on Hadith, some important manners relating to travel.", "explanation": "Islam provides both practical safety guidance and spiritual direction regarding travel. Concerning the risk of traveling alone at night, the Prophet ﷺ said: 'If people knew what I know about traveling alone at night, no rider would travel alone at night' (Sahih al-Bukhari 2998) — this encourages traveling in groups, or at least with great caution, for reasons of safety. Guidance on order and discipline is also given for group travel. Abu Huraira (RA) reported that the Prophet ﷺ said that when three people set out on a journey, they should appoint one of them as their leader (Sunan Abi Dawud 2609), which helps avoid confusion in decision-making. Hadith also describes in detail the Sunnah of reciting a specific supplication when setting out on a journey. Ali ibn Abi Talib (RA) reported that the Prophet ﷺ would praise Allah and say the takbir upon mounting his ride, then seek forgiveness for his own shortcomings (Sunan Abi Dawud 2602) — this supplication teaches the traveler reliance upon Allah and humility.", "lessons": ["The Prophet ﷺ warned against traveling alone at night, since it carries safety risks.", "When three or more people travel together, it is a Sunnah to appoint one of them as leader.", "Reciting a specific supplication upon mounting a ride was a practice the Prophet ﷺ followed.", "The travel supplication includes both praise of Allah and seeking forgiveness for one's own shortcomings."], "practice": ["Where possible, avoid traveling long distances alone at night — take a companion for safety.", "When traveling in a group, designate one person as the responsible leader.", "Memorize the supplication for mounting a ride before setting out, and make reciting it a regular habit."]}, "ar": {"title": "آداب السفر", "summary": "يعلّم الإسلام آدابًا عملية وروحية عديدة تتعلق بالسفر — عدم السفر منفردًا ليلًا، وتعيين قائد عند السفر جماعة، والدعاء عند بدء الرحلة. يعرض هذا المقال هذه الآداب في ضوء الحديث.", "intro": "السفر جزء طبيعي من حياة الإنسان، وقد قدّم الإسلام فيه توجيهًا يجمع بين السلامة والروحانية. يناقش هذا المقال، استنادًا إلى الحديث، بعض الآداب المهمة المتعلقة بالسفر.", "explanation": "قدّم الإسلام توجيهًا عمليًا للسلامة وروحيًا في آن واحد بخصوص السفر. ففيما يتعلق بخطر السفر منفردًا ليلًا، قال النبي ﷺ: «لو يعلم الناس ما أعلم من الوحدة، ما سار راكب بليل وحده» (صحيح البخاري ٢٩٩٨) — وهذا يشجع على السفر جماعة، أو على الأقل بحذر شديد، لأسباب تتعلق بالسلامة. كما ورد توجيه بالانضباط والتنظيم عند السفر الجماعي. روى أبو هريرة رضي الله عنه أن النبي ﷺ قال: إذا خرج ثلاثة في سفر فليؤمّروا أحدهم (سنن أبي داود ٢٦٠٩)، وهذا يساعد على تجنب الفوضى في اتخاذ القرار. كما يصف الحديث بالتفصيل سنّة الدعاء عند بدء الرحلة. روى علي بن أبي طالب رضي الله عنه أن النبي ﷺ كان يحمد الله ويكبّر عند ركوب دابته، ثم يستغفر لتقصيره (سنن أبي داود ٢٦٠٢) — ويعلّم هذا الدعاء المسافر التوكل على الله والتواضع.", "lessons": ["حذّر النبي ﷺ من السفر منفردًا ليلًا لما فيه من مخاطر تتعلق بالسلامة.", "إذا سافر ثلاثة أشخاص أو أكثر معًا، فتعيين أحدهم قائدًا سنّة.", "كان الدعاء بصيغة محددة عند ركوب الدابة عادة يمارسها النبي ﷺ.", "يتضمن دعاء السفر حمد الله إلى جانب الاستغفار عن التقصير الشخصي."], "practice": ["تجنب قدر الإمكان السفر لمسافات طويلة منفردًا ليلًا — خذ رفيقًا لأجل السلامة.", "عند السفر جماعة، عيّن شخصًا واحدًا ليكون القائد المسؤول.", "احفظ دعاء ركوب الدابة قبل السفر واجعل ترديده عادة منتظمة."]}}, "adab-sneezing-dua": {"en": {"title": "The Etiquette of Sneezing and Its Supplication", "summary": "Saying 'Alhamdulillah' after sneezing, and having those nearby respond with a specific supplication, is a beautiful social and spiritual practice. This article presents the etiquette of sneezing and its accompanying supplications in light of authentic Hadith.", "intro": "Sneezing is a natural bodily reflex, yet Islam has attached to it a beautiful culture of exchanging supplications. This article discusses the etiquette and supplications related to sneezing, based on Hadith.", "explanation": "Islam teaches a beautiful three-step exchange of supplications around sneezing and responding to it. The Prophet ﷺ said: 'If any of you sneezes, he should say Alhamdulillah, and his brother or companion should say to him Yarhamuk Allah (may Allah have mercy on you); he should then reply, Yahdikumullahu wa yuslihu balakum (may Allah guide you and set your affairs right)' (Sahih al-Bukhari 6224). This exchange is a beautiful expression of mutual supplication and brotherhood among believers. In another Hadith, the Prophet ﷺ drew an important distinction between sneezing and yawning: 'Allah loves sneezing but dislikes yawning,' and stated that it is the duty of every Muslim who hears someone say Alhamdulillah after a sneeze to respond to him. Yawning, on the other hand, is attributed to Satan, and one should try one's best to suppress it (Sahih al-Bukhari 6226). Together, these two Hadiths present both the social etiquette surrounding sneezing and its deeper spiritual significance.", "lessons": ["Saying Alhamdulillah after sneezing and responding to it with 'Yarhamuk Allah' is a specific Sunnah etiquette.", "The one who sneezed replies to 'Yarhamuk Allah' by saying 'Yahdikumullahu wa yuslihu balakum' — forming a three-step exchange of supplications.", "According to Hadith, Allah loves sneezing but dislikes yawning.", "Yawning is attributed to Satan, and one is instructed to try one's best to suppress it."], "practice": ["Build the habit of consciously saying Alhamdulillah after you sneeze.", "When someone nearby sneezes and says Alhamdulillah, respond to them with 'Yarhamuk Allah'.", "When yawning, try to cover your mouth and control it as much as possible."]}, "ar": {"title": "آداب العطاس ودعائه", "summary": "قول «الحمد لله» بعد العطاس، ورد من حوله من المسلمين بدعاء محدد، أدب اجتماعي وروحي جميل. يعرض هذا المقال آداب العطاس والأدعية المرافقة له في ضوء الحديث الصحيح.", "intro": "العطاس منعكس جسدي طبيعي، لكن الإسلام ربط به ثقافة جميلة من تبادل الدعاء. يناقش هذا المقال آداب العطاس وأدعيته استنادًا إلى الحديث.", "explanation": "يعلّم الإسلام تبادلًا جميلًا من الدعاء على ثلاث خطوات حول العطاس والرد عليه. قال النبي ﷺ: «إذا عطس أحدكم فليقل: الحمد لله، وليقل له أخوه أو صاحبه: يرحمك الله، فإذا قال له: يرحمك الله، فليقل: يهديكم الله ويصلح بالكم» (صحيح البخاري ٦٢٢٤). ويُعد هذا التبادل مظهرًا جميلًا للدعاء المتبادل والأخوة بين المؤمنين. وفي حديث آخر، ميّز النبي ﷺ تمييزًا مهمًا بين العطاس والتثاؤب: «إن الله يحب العطاس ويكره التثاؤب»، وبيّن أن على كل مسلم يسمع من يقول الحمد لله بعد العطاس أن يشمّته. أما التثاؤب فنسبه إلى الشيطان، وأمر بكظمه ما استطاع (صحيح البخاري ٦٢٢٦). ويجمع هذان الحديثان بين الأدب الاجتماعي المرتبط بالعطاس ومغزاه الروحي العميق.", "lessons": ["قول الحمد لله بعد العطاس والرد عليه بـ«يرحمك الله» أدب سنّي محدد.", "يرد من عطس على «يرحمك الله» بقوله «يهديكم الله ويصلح بالكم» — وهو تبادل دعاء من ثلاث خطوات.", "بحسب الحديث، الله يحب العطاس ويكره التثاؤب.", "نُسب التثاؤب إلى الشيطان، وأُمر بكظمه ما أمكن."], "practice": ["اعتد على قول الحمد لله بوعي كلما عطست.", "إذا عطس من حولك وقال الحمد لله، رد عليه بـ«يرحمك الله».", "عند التثاؤب، حاول تغطية فمك وكظمه قدر استطاعتك."]}}, "halal-haram-food": {"en": {"title": "Prohibited Foods", "summary": "Islam declares certain foods and drinks haram (prohibited) — such as carrion, blood, pork, intoxicants, and predatory animals with fangs. This article presents the core list of prohibited foods in light of the Qur'an and Hadith.", "intro": "Allah has declared certain foods and drinks haram for Muslims, clearly mentioned in the Qur'an and Hadith. This article presents these prohibitions with verified sources.", "quranNote": "Surah Al-Ma'idah 5:3 — \"Forbidden to you are carrion, blood, the flesh of swine...\" — this verse lists the basic prohibited foods.", "explanation": "In the Qur'an, Allah clearly lists the core prohibited foods: \"Forbidden to you are carrion, blood, the flesh of swine...\" (Surah Al-Ma'idah 5:3). This verse specifically prohibits carrion (animals that died naturally), flowing blood, and pork. In addition, all intoxicants are prohibited — the Prophet ﷺ said, \"Every intoxicant is haram\" (Sunan Abu Dawud 3679), which includes not just specific types of wine but any intoxicating drink or substance. Another important ruling regarding animal food is the prohibition of eating predatory animals with fangs (such as lions, tigers, wolves) — the Prophet ﷺ clearly prohibited eating such animals (Sunan Abu Dawud 3802). These rulings provide a clear framework for purity and healthfulness in Muslims' dietary habits.", "lessons": ["Carrion, flowing blood, and pork are clearly declared haram in the Qur'an", "Every intoxicating substance is haram, not just specific types of wine", "Eating predatory animals with fangs (such as lions, tigers) is prohibited in Hadith", "The rules on prohibited foods help Muslims maintain purity in their dietary habits"], "practice": ["Be aware of the ingredients before buying food and drinks, especially processed foods", "Completely abstain from any intoxicating drink or substance, regardless of quantity", "Consult a qualified scholar or a reliable halal certification body about uncertain food ingredients"]}, "ar": {"title": "الأطعمة المحرمة", "summary": "يحرّم الإسلام بعض الأطعمة والمشروبات مثل الميتة والدم ولحم الخنزير والمسكرات والحيوانات المفترسة ذات الأنياب. يعرض هذا المقال القائمة الأساسية للأطعمة المحرمة في ضوء القرآن والحديث.", "intro": "حرّم الله على المسلمين بعض الأطعمة والمشروبات المذكورة صراحة في القرآن والحديث. يعرض هذا المقال هذه المحرمات بمصادر موثقة.", "quranNote": "سورة المائدة ٥:٣ — «حُرِّمَتْ عَلَيْكُمُ الْمَيْتَةُ وَالدَّمُ وَلَحْمُ الْخِنزِيرِ...» — تذكر هذه الآية القائمة الأساسية للأطعمة المحرمة.", "explanation": "في القرآن، يذكر الله بوضوح القائمة الأساسية للأطعمة المحرمة: «حُرِّمَتْ عَلَيْكُمُ الْمَيْتَةُ وَالدَّمُ وَلَحْمُ الْخِنزِيرِ...» (سورة المائدة ٥:٣). تحرّم هذه الآية على وجه التحديد الميتة (الحيوانات التي ماتت حتف أنفها) والدم المسفوح ولحم الخنزير. بالإضافة إلى ذلك، كل مسكر حرام — قال النبي ﷺ: «كل مسكر حرام» (سنن أبي داود ٣٦٧٩)، وهذا يشمل ليس فقط أنواعًا معينة من الخمر بل أي مشروب أو مادة مسكرة. حكم آخر مهم يتعلق بالطعام الحيواني هو تحريم أكل الحيوانات المفترسة ذات الأنياب (مثل الأسد والنمر والذئب) — نهى النبي ﷺ صراحة عن أكل مثل هذه الحيوانات (سنن أبي داود ٣٨٠٢). توفر هذه الأحكام إطارًا واضحًا للطهارة وسلامة الصحة في عادات المسلمين الغذائية.", "lessons": ["الميتة والدم المسفوح ولحم الخنزير محرمة صراحة في القرآن", "كل مادة مسكرة حرام، وليس فقط أنواع معينة من الخمر", "أكل الحيوانات المفترسة ذات الأنياب (مثل الأسد والنمر) محرم في الحديث", "تساعد أحكام الأطعمة المحرمة المسلمين على الحفاظ على الطهارة في عاداتهم الغذائية"], "practice": ["كن واعيًا بمكونات الطعام والشراب قبل الشراء، خاصة الأطعمة المصنعة", "امتنع تمامًا عن أي مشروب أو مادة مسكرة، مهما كانت الكمية", "استشر عالمًا مؤهلاً أو جهة موثوقة لشهادات الحلال بشأن مكونات الطعام غير المؤكدة"]}}, "halal-gambling": {"en": {"title": "Gambling and Its Ruling", "summary": "Gambling is clearly declared haram in the Qur'an, mentioned in the same verse as wine and idol worship as Satan's impure handiwork. This article presents the ruling on gambling in light of the Qur'an and Hadith.", "intro": "Although gambling tempts with the promise of easy money, it is strictly prohibited in Islam. This article discusses the ruling on gambling and its harms based on the Qur'an and Hadith.", "quranNote": "Surah Al-Ma'idah 5:90 — \"O you who believe! Intoxicants, gambling, [sacrificing on] stone altars, and divining arrows are but defilement from Satan's handiwork. So avoid it that you may be successful.\" — gambling is mentioned at the same level as wine and idol worship, showing its severity.", "explanation": "The Qur'an prohibits gambling in extremely strong terms. Allah says, \"O you who believe! Intoxicants, gambling, [sacrificing on] stone altars, and divining arrows are but defilement from Satan's handiwork. So avoid it that you may be successful\" (Surah Al-Ma'idah 5:90). This verse places gambling alongside serious sins like wine and idol worship, making its gravity clear. Islam's strictness toward gambling is such that merely proposing to gamble can be a cause for sin. The Prophet ﷺ said, \"Whoever says to his companion, 'Come, let us gamble,' should give something in charity\" (Sahih al-Bukhari 4860) — meaning that even the mere suggestion requires atonement through charity, which proves Islam's sensitivity on this matter. Gambling causes not only spiritual harm, but can also be a cause of family breakdown, financial ruin, and social enmity.", "lessons": ["The Qur'an mentions gambling alongside wine and idol worship as Satan's impure handiwork in the same verse", "The Qur'an clearly instructs complete abstinence from gambling", "Even merely proposing to gamble requires atonement through charity, according to Hadith", "Gambling can cause financial and social harm in addition to spiritual harm"], "practice": ["Completely abstain from any form of gambling or betting, whether traditional gambling or modern online betting", "Avoid gambling-like bets even in jest among friends", "Be wary of the temptation of quick and easy money in financial decisions, and choose halal means of earning"]}, "ar": {"title": "القمار وحكمه", "summary": "القمار محرم صراحة في القرآن، وقد ذُكر في نفس الآية مع الخمر وعبادة الأصنام كرجس من عمل الشيطان. يعرض هذا المقال حكم القمار في ضوء القرآن والحديث.", "intro": "رغم أن القمار يغري بوعد المال السهل، فإنه محرم بشدة في الإسلام. يناقش هذا المقال حكم القمار وأضراره استنادًا إلى القرآن والحديث.", "quranNote": "سورة المائدة ٥:٩٠ — «يَا أَيُّهَا الَّذِينَ آمَنُوا إِنَّمَا الْخَمْرُ وَالْمَيْسِرُ وَالْأَنصَابُ وَالْأَزْلَامُ رِجْسٌ مِّنْ عَمَلِ الشَّيْطَانِ فَاجْتَنِبُوهُ لَعَلَّكُمْ تُفْلِحُونَ» — يُذكر القمار (الميسر) في نفس مستوى الخمر وعبادة الأصنام، مما يبيّن خطورته.", "explanation": "يحرّم القرآن القمار بعبارات شديدة للغاية. يقول الله تعالى: «يَا أَيُّهَا الَّذِينَ آمَنُوا إِنَّمَا الْخَمْرُ وَالْمَيْسِرُ وَالْأَنصَابُ وَالْأَزْلَامُ رِجْسٌ مِّنْ عَمَلِ الشَّيْطَانِ فَاجْتَنِبُوهُ لَعَلَّكُمْ تُفْلِحُونَ» (سورة المائدة ٥:٩٠). تضع هذه الآية القمار إلى جانب ذنوب خطيرة كالخمر وعبادة الأصنام، مما يوضح خطورته. شدة الإسلام تجاه القمار بلغت حدًا أن مجرد اقتراح اللعب قد يكون سببًا للإثم. قال النبي ﷺ: «من قال لصاحبه: تعال أقامرك، فليتصدق» (صحيح البخاري ٤٨٦٠) — أي أن مجرد الاقتراح يستوجب كفارة بالصدقة، مما يثبت حساسية الإسلام في هذا الأمر. لا يسبب القمار ضررًا روحيًا فحسب، بل قد يكون سببًا لتفكك الأسرة والخراب المالي والعداوة الاجتماعية.", "lessons": ["يذكر القرآن القمار إلى جانب الخمر وعبادة الأصنام كرجس من عمل الشيطان في نفس الآية", "يأمر القرآن صراحة بالاجتناب التام للقمار", "حتى مجرد اقتراح اللعب يستوجب كفارة بالصدقة وفق الحديث", "قد يسبب القمار ضررًا ماليًا واجتماعيًا بالإضافة إلى الضرر الروحي"], "practice": ["امتنع تمامًا عن أي شكل من أشكال القمار أو الرهان، سواء القمار التقليدي أو الرهان الإلكتروني الحديث", "تجنب الرهانات الشبيهة بالقمار حتى على سبيل المزاح بين الأصدقاء", "كن حذرًا من إغراء المال السريع والسهل في القرارات المالية، واختر سبل الكسب الحلال"]}}, "halal-amanah": {"en": {"title": "Fulfilling Trusts", "summary": "Fulfilling trusts is an important character trait in Islam, directly connected to faith. This article presents the importance of trustworthiness and the gravity of betraying trust, in light of the Qur'an and Hadith.", "intro": "Trust is not limited to material wealth, but also applies to keeping one's word, fulfilling responsibilities, and preserving confidentiality. This article discusses the importance of trust based on the Qur'an and Hadith.", "quranNote": "Surah An-Nisa 4:58 — \"Indeed, Allah commands you to render trusts to whom they are due and, when you judge between people, to judge with justice. Excellent is that which Allah instructs you.\"", "explanation": "Fulfilling trust is mentioned in the Qur'an as a direct command from Allah — \"Indeed, Allah commands you to render trusts to whom they are due\" (Surah An-Nisa 4:58). Trust is not limited to money or material things — keeping someone's secret, properly fulfilling responsibilities, and keeping promises are also part of trust. The importance of fulfilling trust is such that the Prophet ﷺ identified its opposite (betrayal) as a clear sign of hypocrisy — \"The signs of a hypocrite are three: when he speaks, he lies; when he makes a promise, he breaks it; and when he is trusted, he betrays\" (Sahih al-Bukhari 33). Islam is so strict about returning trusts that even someone who has been betrayed by another is instructed not to betray them in return — the Prophet ﷺ said, \"Return the trust to the one who entrusted you, and do not betray the one who betrays you\" (Sunan Abu Dawud 3535, graded Hasan Sahih by Al-Albani and Muhyi al-Din, though graded weak by Shu'ayb al-Arna'ut and Zubair Ali Zai). This principle shows that trustworthiness must be upheld as an independent character duty, not based on reciprocity.", "lessons": ["Rendering trust to whom it is due is mentioned in the Qur'an as a direct command from Allah", "Betraying trust is identified in Hadith as one of the three signs of hypocrisy", "Trust includes not only material wealth but also confidentiality and fulfilling responsibilities", "The instruction not to betray in return, even if betrayed, highlights Islam's standard of character"], "practice": ["Return or fulfill any item, information, or responsibility entrusted to you in a timely and proper manner", "Refrain from disclosing others' secrets or personal information", "Refrain from betraying trust in retaliation, even if someone has been dishonest with you"]}, "ar": {"title": "حفظ الأمانة", "summary": "حفظ الأمانة صفة خُلقية مهمة في الإسلام، ترتبط مباشرة بالإيمان. يعرض هذا المقال أهمية الأمانة وخطورة الخيانة في ضوء القرآن والحديث.", "intro": "لا تقتصر الأمانة على المال المادي فحسب، بل تشمل أيضًا الوفاء بالكلام والمسؤولية وحفظ السرية. يناقش هذا المقال أهمية الأمانة استنادًا إلى القرآن والحديث.", "quranNote": "سورة النساء ٤:٥٨ — «إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تُؤَدُّوا الْأَمَانَاتِ إِلَىٰ أَهْلِهَا وَإِذَا حَكَمْتُم بَيْنَ النَّاسِ أَن تَحْكُمُوا بِالْعَدْلِ إِنَّ اللَّهَ نِعِمَّا يَعِظُكُم بِهِ».", "explanation": "ذُكر أداء الأمانة في القرآن كأمر مباشر من الله — «إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تُؤَدُّوا الْأَمَانَاتِ إِلَىٰ أَهْلِهَا» (سورة النساء ٤:٥٨). لا تقتصر الأمانة على المال أو الأشياء المادية — حفظ سر الآخرين، والوفاء بالمسؤوليات بشكل صحيح، والوفاء بالوعود، كلها جزء من الأمانة. بلغت أهمية أداء الأمانة حدًا أن النبي ﷺ حدد نقيضها (الخيانة) كعلامة واضحة من علامات النفاق — «آية المنافق ثلاث: إذا حدث كذب، وإذا وعد أخلف، وإذا اؤتمن خان» (صحيح البخاري ٣٣). صرامة الإسلام بشأن رد الأمانات بلغت حدًا أن من خانه أحد يُطلب منه ألا يخونه بالمقابل — قال النبي ﷺ: «أدِّ الأمانة إلى من ائتمنك، ولا تخن من خانك» (سنن أبي داود ٣٥٣٥، صححه الألباني ومحيي الدين بأنه حسن صحيح، بينما ضعّفه شعيب الأرناؤوط وزبير علي زئي). يوضح هذا المبدأ أن الأمانة يجب أن تُحفظ كواجب خلقي مستقل، لا على أساس المعاملة بالمثل.", "lessons": ["أداء الأمانة إلى أهلها مذكور في القرآن كأمر مباشر من الله", "الخيانة في الأمانة محددة في الحديث كإحدى علامات النفاق الثلاث", "تشمل الأمانة ليس فقط المال المادي بل أيضًا السرية والوفاء بالمسؤوليات", "توضح تعليمات عدم الخيانة بالمقابل، حتى لو خانك أحد، معيار الإسلام الخلقي"], "practice": ["أعد أو أوفِ بأي شيء أو معلومة أو مسؤولية أُؤتمنت عليها في الوقت المناسب وبالشكل الصحيح", "امتنع عن إفشاء أسرار الآخرين أو معلوماتهم الشخصية", "امتنع عن الخيانة انتقامًا، حتى لو كان شخص ما غير أمين معك"]}}, "halal-fraud-adulteration": {"en": {"title": "Fraud and Adulteration", "summary": "Fraud and adulteration in business are strictly prohibited in Islam. The Prophet ﷺ said, \"Whoever cheats is not of us.\" This article presents Islam's position on this matter in light of the Qur'an and Hadith.", "intro": "Honest business dealing is an important teaching of Islam, and conversely, fraud and adulteration are very seriously prohibited in Islam. This article discusses Islamic guidance on this matter based on the Qur'an and Hadith.", "quranNote": "Surah Al-Mutaffifin 83:1-3 — \"Woe to those who give less [than due], who, when they take a measure from people, take in full. But when they measure or weigh for them, they cause loss.\" — the Qur'an's stern warning against fraud in measure and weight.", "explanation": "Maintaining honesty in business transactions is a fundamental principle of Islam. The Qur'an issues a stern warning against those who defraud in measure and weight — \"Woe to those who give less [than due], who, when they take a measure from people, take in full. But when they measure or weigh for them, they cause loss\" (Surah Al-Mutaffifin 83:1-3). This verse highlights a common tendency in business fraud — expecting honesty for oneself while being dishonest with others. The Prophet ﷺ taught against adulteration and fraud through a real incident. Abu Huraira (RA) narrates that the Prophet ﷺ passed by a pile of food grain, put his hand into it, and found his fingers became wet. When he asked about it, the seller explained that rain had fallen on it. The Prophet ﷺ said, \"Why didn't you put it on top so that people could see it? Whoever cheats is not of us\" (Sahih Muslim 102). This Hadith shows that deceiving a buyer by concealing the true condition of goods — whether adulterating food or hiding a product's defect — is considered a very serious offense in Islam.", "lessons": ["The Qur'an issues a stern warning against those who defraud in measure and weight (Surah Al-Mutaffifin)", "Deceiving a buyer by concealing the true condition of goods is clearly prohibited in Hadith", "The Prophet ﷺ warned in extremely strong terms that a defrauder is disassociated from his own community", "Business honesty is a fundamental ethical teaching of Islam that protects the rights of both buyer and seller"], "practice": ["If you do business, give buyers accurate information about the true quality and condition of goods; do not hide any defect", "Maintain complete honesty when weighing or measuring goods", "As a buyer, also stay alert and seek proper redress if you fall victim to adulteration or fraud"]}, "ar": {"title": "الغش والتدليس", "summary": "الغش والتدليس في التجارة محرمان بشدة في الإسلام. قال النبي ﷺ: «من غشّ فليس منّا». يعرض هذا المقال موقف الإسلام من هذا الأمر في ضوء القرآن والحديث.", "intro": "التجارة الأمينة تعليم مهم في الإسلام، وفي المقابل، الغش والتدليس محرمان بشدة بالغة في الإسلام. يناقش هذا المقال التوجيه الإسلامي في هذا الأمر استنادًا إلى القرآن والحديث.", "quranNote": "سورة المطففين ٨٣:١-٣ — «وَيْلٌ لِّلْمُطَفِّفِينَ * الَّذِينَ إِذَا اكْتَالُوا عَلَى النَّاسِ يَسْتَوْفُونَ * وَإِذَا كَالُوهُمْ أَو وَّزَنُوهُمْ يُخْسِرُونَ» — تحذير القرآن الشديد من الغش في الكيل والوزن.", "explanation": "الحفاظ على الأمانة في المعاملات التجارية مبدأ أساسي في الإسلام. يوجّه القرآن تحذيرًا شديدًا لمن يغشّون في الكيل والوزن — «وَيْلٌ لِّلْمُطَفِّفِينَ الَّذِينَ إِذَا اكْتَالُوا عَلَى النَّاسِ يَسْتَوْفُونَ وَإِذَا كَالُوهُمْ أَو وَّزَنُوهُمْ يُخْسِرُونَ» (سورة المطففين ٨٣:١-٣). تسلّط هذه الآية الضوء على نزعة شائعة في الغش التجاري — توقع الأمانة لنفسه بينما يكون غير أمين مع الآخرين. علّم النبي ﷺ ضد الغش والتدليس من خلال حادثة حقيقية. روى أبو هريرة رضي الله عنه أن النبي ﷺ مرّ بصبرة طعام فأدخل يده فيها فنالت أصابعه بللاً، فسأل عن ذلك، فقال البائع: أصابته السماء. فقال النبي ﷺ: «أفلا جعلته فوق الطعام كي يراه الناس؟ من غشّ فليس منّا» (صحيح مسلم ١٠٢). يوضح هذا الحديث أن خداع المشتري بإخفاء الحالة الحقيقية للسلعة — سواء بغش الطعام أو إخفاء عيب المنتج — يُعتبر جريمة خطيرة للغاية في الإسلام.", "lessons": ["يوجّه القرآن تحذيرًا شديدًا لمن يغشّون في الكيل والوزن (سورة المطففين)", "خداع المشتري بإخفاء الحالة الحقيقية للسلعة محرم صراحة في الحديث", "حذّر النبي ﷺ بعبارات شديدة للغاية بأن الغشاش منفصل عن أمته", "الأمانة التجارية تعليم أخلاقي أساسي في الإسلام يحمي حقوق كل من المشتري والبائع"], "practice": ["إذا كنت تمارس التجارة، أعطِ المشترين معلومات دقيقة عن الجودة والحالة الحقيقية للسلعة، ولا تخفِ أي عيب", "حافظ على الأمانة الكاملة عند وزن أو قياس السلع", "كمشترٍ أيضًا، ابقَ يقظًا واطلب الإنصاف المناسب إذا وقعت ضحية للغش أو التدليس"]}}, "seerah-birth-childhood": {"en": {"title": "Birth and Childhood", "summary": "The Prophet ﷺ was born in Makkah around 570 CE (the 'Year of the Elephant'). Having lost his father before birth and his mother in early childhood, he was raised first by his grandfather Abdul Muttalib and then by his uncle Abu Talib.", "intro": "The events of the Prophet's ﷺ birth and childhood are known mainly from seerah works (such as Ibn Hisham, Ibn Kathir's As-Seerah An-Nabawiyyah, and Safiur Rahman Mubarakpuri's Ar-Raheeq al-Makhtum). This article presents that widely accepted historical record alongside one relevant Qur'anic verse.", "quranNote": "Surah Al-Anbiya 21:107 — \"And We have not sent you, [O Muhammad], except as a mercy to the worlds.\" — the Qur'an describes the very purpose of the birth being discussed here in these terms.", "explanation": "According to seerah works, the Prophet ﷺ was born around 570 CE in Makkah into the Banu Hashim clan — this year is known as 'Aam al-Fil,' the Year of the Elephant, because that year Abraha's army of elephants attempted to attack the Ka'bah (Surah Al-Fil). His father Abdullah passed away before his birth, so he was an orphan from birth. Following Arab custom, he was sent to be raised in the desert by the wet-nurse Halima Sa'diyyah, where he spent several years. Around the age of six his mother Amina also passed away, leaving him a complete orphan, and he was first raised under the care of his grandfather Abdul Muttalib. After his grandfather's death (when he was about eight years old), his uncle Abu Talib took over guardianship and raised him into adulthood. In his youth he became known among the Makkans as 'Al-Amin' (the Trustworthy) for his honesty and reliability. At the age of twenty-five he married Khadija (RA), a prominent businesswoman. It was against this backdrop of orphaned childhood and moral purity that he received prophethood at the age of forty and was sent, in the Qur'an's words, as \"a mercy to the worlds\" (Surah Al-Anbiya 21:107).", "lessons": ["The Prophet ﷺ was an orphan from birth and lost his mother in childhood — yet Allah shaped him into a person of the finest character", "Special care and love for orphaned and vulnerable children is an important teaching of Islam, exemplified in his own life", "It is possible to earn a reputation for honesty and trustworthiness in society even before adulthood — the title 'Al-Amin' is proof of this", "His character was exemplary even before prophethood, showing that honesty and justice are universal virtues, not dependent on any particular religious state"], "practice": ["Be caring toward orphaned and vulnerable children and support them as much as you can", "Maintain honesty in your words and deeds so as to build a reputation for trustworthiness in society", "Study the Prophet's ﷺ biography in detail from reliable seerah works"], "disputed": {"agreed": "There is scholarly consensus that the Prophet ﷺ was born around 570 CE, in the 'Year of the Elephant,' in Makkah.", "differs": "Seerah scholars and historians differ on the exact date and month of birth (particularly whether it was the 9th or 12th of Rabi al-Awwal), since precise birth-date recording was not common practice in ancient Arabia.", "positions": [{"opinion": "According to most traditional seerah narrations and the popular tradition, the 12th of Rabi al-Awwal is the commonly cited and best-known date.", "source": "Ibn Hisham's Seerah and later popular seerah writings"}, {"opinion": "Some researchers and historians (such as Safiur Rahman Mubarakpuri) consider the 9th of Rabi al-Awwal more likely based on astronomical calculation.", "source": "Safiur Rahman Mubarakpuri, Ar-Raheeq al-Makhtum"}]}}, "ar": {"title": "المولد والطفولة", "summary": "وُلد النبي ﷺ في مكة حوالي عام ٥٧٠ م (عام الفيل). فقد والده قبل ولادته ووالدته في طفولته المبكرة، فتربى أولاً في كنف جده عبد المطلب ثم في كنف عمه أبي طالب.", "intro": "تُعرف أحداث مولد النبي ﷺ وطفولته أساسًا من كتب السيرة (مثل ابن هشام، والسيرة النبوية لابن كثير، والرحيق المختوم لصفي الرحمن المباركفوري). يعرض هذا المقال هذا السجل التاريخي المقبول على نطاق واسع إلى جانب آية قرآنية ذات صلة.", "quranNote": "سورة الأنبياء ٢١:١٠٧ — «وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ» — يصف القرآن الغاية من مولد من نتحدث عنه هنا بهذه العبارة.", "explanation": "وفقًا لكتب السيرة، وُلد النبي ﷺ حوالي عام ٥٧٠ م في مكة في قبيلة بني هاشم — يُعرف هذا العام بـ«عام الفيل»، لأن جيش أبرهة بالفيلة حاول في ذلك العام مهاجمة الكعبة (سورة الفيل). توفي والده عبد الله قبل ولادته، فكان يتيمًا منذ ولادته. وفقًا للعادة العربية، أُرسل ليتربى في الصحراء عند المرضعة حليمة السعدية، حيث قضى عدة سنوات. توفيت والدته آمنة عندما كان عمره حوالي ست سنوات، فأصبح يتيمًا كاملاً، وتربى أولاً في كنف جده عبد المطلب. بعد وفاة جده (وكان عمره حوالي ثماني سنوات) تولى عمه أبو طالب رعايته وربّاه حتى شبابه. في شبابه اشتهر بين أهل مكة بلقب «الأمين» لصدقه وموثوقيته. في سن الخامسة والعشرين تزوج من خديجة رضي الله عنها، وهي سيدة أعمال بارزة. في ظل هذه الطفولة اليتيمة والنقاء الخلقي نال النبوة في سن الأربعين وأُرسل، بتعبير القرآن، «رحمة للعالمين» (سورة الأنبياء ٢١:١٠٧).", "lessons": ["كان النبي ﷺ يتيمًا منذ ولادته وفقد والدته في طفولته — ومع ذلك صاغه الله ليكون صاحب أفضل الأخلاق", "الاهتمام والحب الخاص بالأيتام والأطفال الضعفاء تعليم مهم في الإسلام، تجسّد في حياته الخاصة", "من الممكن اكتساب سمعة الصدق والأمانة في المجتمع حتى قبل البلوغ — لقب «الأمين» دليل على ذلك", "كانت أخلاقه مثالية حتى قبل النبوة، مما يُظهر أن الصدق والعدل فضيلتان عالميتان، لا تعتمدان على حالة دينية معينة"], "practice": ["كن مهتمًا بالأيتام والأطفال الضعفاء وادعمهم قدر استطاعتك", "حافظ على الصدق في أقوالك وأفعالك لتبني سمعة الأمانة في المجتمع", "ادرس سيرة النبي ﷺ بالتفصيل من كتب سيرة موثوقة"], "disputed": {"agreed": "هناك إجماع بين علماء السيرة على أن النبي ﷺ وُلد حوالي عام ٥٧٠ م، في «عام الفيل»، في مكة.", "differs": "يختلف علماء السيرة والمؤرخون في التاريخ والشهر الدقيقين للمولد (خاصة ما إذا كان في التاسع أو الثاني عشر من ربيع الأول)، إذ لم يكن تسجيل تاريخ الميلاد الدقيق شائعًا في الجزيرة العربية القديمة.", "positions": [{"opinion": "وفقًا لمعظم روايات السيرة التقليدية والتقليد الشائع، فإن الثاني عشر من ربيع الأول هو التاريخ المتداول والأكثر شهرة.", "source": "سيرة ابن هشام وكتابات السيرة الشعبية اللاحقة"}, {"opinion": "يرى بعض الباحثين والمؤرخين (مثل صفي الرحمن المباركفوري) أن التاسع من ربيع الأول أكثر ترجيحًا استنادًا إلى الحسابات الفلكية.", "source": "صفي الرحمن المباركفوري، الرحيق المختوم"}]}}}, "seerah-first-revelation": {"en": {"title": "The First Revelation and the Cave of Hira", "summary": "At the age of 40, while meditating in the Cave of Hira near Makkah, the angel Jibreel descended upon the Prophet ﷺ with the first five verses of Surah Al-Alaq — marking the beginning of prophethood. This article presents this event in light of the narration in Sahih al-Bukhari.", "intro": "The onset of prophethood is one of the most significant moments in Islamic history. A detailed narration in Sahih al-Bukhari, reported by Aisha (RA), describes this event.", "quranNote": "Surah Al-Alaq 96:1-5 — \"Read in the name of your Lord who created. Created man from a clinging substance. Read, and your Lord is the most Generous. Who taught by the pen. Taught man that which he knew not.\" — these five verses of the Qur'an are traditionally recognized as the first ones revealed.", "explanation": "At the age of forty, the Prophet ﷺ began spending time in seclusion, worship, and reflection in a cave on Mount Hira near Makkah — this had long been his habit. One day in that cave, the angel Jibreel appeared to him in angelic form and commanded him, \"Read\" (Iqra). The Prophet ﷺ replied, \"I cannot read,\" for he was unlettered. Jibreel embraced him tightly, and after repeating this three times, recited the first five verses of Surah Al-Alaq — \"Read in the name of your Lord who created...\" (Surah Al-Alaq 96:1-5). This event marked the beginning of prophethood. Frightened and trembling, the Prophet ﷺ returned home and told his wife Khadija (RA) what had happened. Khadija (RA) comforted him, saying Allah would never disgrace him, for he maintained ties of kinship, bore the burdens of the weak, gave to the poor, and helped in the cause of truth. Khadija (RA) then took him to her cousin, the elderly Christian scholar Waraqa ibn Nawfal. On hearing this, Waraqa said this was the same angel Allah had sent to Musa (AS), and predicted that the Prophet's people would expel him (Sahih al-Bukhari 3). After this, revelation paused for a time — a period known as 'Fatrat al-Wahy' — before resuming, along with the command to openly carry out the duty of prophethood.", "lessons": ["Prophethood began through direct revelation from Allah, not as the result of any human effort", "The Prophet ﷺ was unlettered, which is considered evidence of the divine origin of the Qur'an", "Khadija's (RA) wise comfort and support show how fundamentally important a spouse's emotional support can be", "The use of the words 'Read' and 'pen' in the first revelation points to the importance Islam places on learning and knowledge"], "practice": ["Treat learning and study as an important part of worship", "Seek support and comfort from family during difficult moments in life, and offer the same to others", "Set aside time for solitary reflection and self-examination"]}, "ar": {"title": "الوحي الأول وغار حراء", "summary": "في سن الأربعين، وأثناء تعبده في غار حراء قرب مكة، نزل جبريل عليه السلام على النبي ﷺ بأوائل خمس آيات من سورة العلق — إيذانًا ببداية النبوة. يعرض هذا المقال هذا الحدث في ضوء رواية صحيح البخاري.", "intro": "بداية النبوة من أهم اللحظات في التاريخ الإسلامي. تصف رواية مفصلة في صحيح البخاري، رواتها عائشة رضي الله عنها، هذا الحدث.", "quranNote": "سورة العلق ٩٦:١-٥ — «اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ * خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ * اقْرَأْ وَرَبُّكَ الْأَكْرَمُ * الَّذِي عَلَّمَ بِالْقَلَمِ * عَلَّمَ الْإِنسَانَ مَا لَمْ يَعْلَمْ» — تُعرف هذه الآيات الخمس تقليديًا بأنها أول ما نزل من القرآن.", "explanation": "في سن الأربعين، بدأ النبي ﷺ يقضي وقتًا في العزلة والعبادة والتأمل في غار بجبل حراء قرب مكة — وكانت هذه عادته منذ زمن طويل. في أحد الأيام في ذلك الغار، ظهر له جبريل عليه السلام في هيئة ملك وأمره «اقرأ». فأجاب النبي ﷺ: «ما أنا بقارئ»، لأنه كان أميًا. فضمّه جبريل بشدة، وبعد تكرار ذلك ثلاث مرات، تلا أوائل خمس آيات من سورة العلق — «اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ...» (سورة العلق ٩٦:١-٥). كان هذا الحدث بداية النبوة. عاد النبي ﷺ إلى بيته خائفًا مرتجفًا وأخبر زوجته خديجة رضي الله عنها بما حدث. طمأنته خديجة رضي الله عنها قائلة إن الله لن يخزيه أبدًا، فهو يصل الرحم، ويحمل الكَلّ، ويكسب المعدوم، ويعين على نوائب الحق. ثم أخذته خديجة إلى ابن عمها، العالم النصراني المسنّ ورقة بن نوفل. فلما سمع ذلك قال إن هذا هو الملك الذي أنزله الله على موسى عليه السلام، وتنبأ بأن قومه سيخرجونه (صحيح البخاري ٣). بعد ذلك توقف الوحي لفترة عُرفت بـ«فترة الوحي»، ثم استؤنف، مع الأمر بإظهار مهمة النبوة علنًا.", "lessons": ["بدأت النبوة بوحي مباشر من الله، وليست نتيجة أي جهد بشري", "كان النبي ﷺ أميًا، وهو ما يُعتبر دليلاً على المصدر الإلهي للقرآن", "تُظهر مواساة خديجة رضي الله عنها الحكيمة ودعمها مدى أهمية الدعم العاطفي من الزوج", "استخدام كلمتي «اقرأ» و«القلم» في الوحي الأول يشير إلى الأهمية التي يوليها الإسلام للتعلم والمعرفة"], "practice": ["اعتبر التعلم والدراسة جزءًا مهمًا من العبادة", "اطلب الدعم والمواساة من الأسرة في اللحظات الصعبة من الحياة، وقدّم ذلك للآخرين أيضًا", "خصص وقتًا للتأمل الفردي ومحاسبة النفس"]}}, "seerah-hijrah-madinah": {"en": {"title": "The Migration to Madinah", "summary": "Facing severe persecution in Makkah, the Prophet ﷺ and Abu Bakr (RA) migrated to Madinah in 622 CE. This event marks the beginning of the Islamic (Hijri) calendar. This article presents the migration in light of the Qur'an and Sahih al-Bukhari.", "intro": "The Hijrah was not merely a geographic relocation — it was the starting point for establishing an Islamic society. This article discusses this event in light of a detailed narration in Sahih al-Bukhari reported by Aisha (RA) and a related Qur'anic verse.", "quranNote": "Surah At-Tawbah 9:40 — \"If you do not aid the Prophet — Allah has already aided him when those who disbelieved had driven him out [of Makkah] as one of two, when they were in the cave and he said to his companion, 'Do not grieve; indeed Allah is with us.' And Allah sent down His tranquility upon him...\" — commentators consider this verse a reference to the Prophet ﷺ and his companion (Abu Bakr, RA) in the Cave of Thawr during the Hijrah.", "explanation": "As persecution of Muslims in Makkah reached its peak, the Prophet ﷺ received Allah's permission to migrate to Madinah (then called Yathrib). According to Aisha's (RA) narration, Abu Bakr (RA) had first prepared to migrate to Abyssinia himself, but a tribal chief named Ibn ad-Daghinah stopped him and offered him protection in Makkah. Later, when the Quraysh objected to his praying openly, he renounced that protection. Against this backdrop, the Prophet ﷺ one day went to Abu Bakr's (RA) house at midday and told him he had been given permission to migrate, inviting Abu Bakr (RA) to accompany him (Sahih al-Bukhari 3905). To avoid being tracked by the Quraysh, they took shelter in the Cave of Thawr, in the opposite direction from Madinah, staying there for three nights. A moving moment from this time is recorded in the Qur'an — when their pursuers reached the mouth of the cave, Abu Bakr (RA) grew anxious, and the Prophet ﷺ comforted him, saying, \"Do not grieve; Allah is with us\" — Allah preserved this event in the Qur'an (Surah At-Tawbah 9:40). They then reached Madinah safely, where the Ansar (the Madinan helpers) gave them a warm welcome. It was from this event of the Hijrah that the Islamic (Hijri) calendar later began to be counted, during the caliphate of Umar (RA).", "lessons": ["The Hijrah was a strategic and spiritual decision undertaken at Allah's command, not mere flight", "Abu Bakr's (RA) loyalty and sacrifice are proof of his deep love and trust in the Prophet ﷺ", "Placing trust in Allah (tawakkul) even in the most difficult circumstances is a fundamental teaching of faith — 'Allah is with us'", "That the Islamic calendar begins from the Hijrah shows how historically and organizationally significant this event was"], "practice": ["Place your trust in Allah and maintain patience in difficult circumstances", "Cultivate loyalty and a spirit of sacrifice toward friends and companions", "Stay aware of the Hijri calendar and appreciate its historical significance"]}, "ar": {"title": "الهجرة إلى المدينة", "summary": "أمام الاضطهاد الشديد في مكة، هاجر النبي ﷺ وأبو بكر رضي الله عنه إلى المدينة عام ٦٢٢ م. يمثل هذا الحدث بداية التقويم الإسلامي (الهجري). يعرض هذا المقال الهجرة في ضوء القرآن وصحيح البخاري.", "intro": "لم تكن الهجرة مجرد انتقال جغرافي — بل كانت نقطة انطلاق لتأسيس مجتمع إسلامي. يناقش هذا المقال هذا الحدث في ضوء رواية مفصلة في صحيح البخاري رواتها عائشة رضي الله عنها وآية قرآنية ذات صلة.", "quranNote": "سورة التوبة ٩:٤٠ — «إِلَّا تَنصُرُوهُ فَقَدْ نَصَرَهُ اللَّهُ إِذْ أَخْرَجَهُ الَّذِينَ كَفَرُوا ثَانِيَ اثْنَيْنِ إِذْ هُمَا فِي الْغَارِ إِذْ يَقُولُ لِصَاحِبِهِ لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا فَأَنزَلَ اللَّهُ سَكِينَتَهُ عَلَيْهِ...» — يرى المفسرون أن هذه الآية تشير إلى النبي ﷺ وصاحبه (أبي بكر رضي الله عنه) في غار ثور أثناء الهجرة.", "explanation": "عندما بلغ اضطهاد المسلمين في مكة ذروته، أذن الله للنبي ﷺ بالهجرة إلى المدينة (يثرب آنذاك). وفقًا لرواية عائشة رضي الله عنها، كان أبو بكر رضي الله عنه قد استعد للهجرة إلى الحبشة أولاً، لكن زعيمًا قبليًا يُدعى ابن الدغنة أوقفه وعرض عليه حمايته في مكة. لاحقًا، عندما اعترضت قريش على صلاته العلنية، تخلى عن تلك الحماية. في ظل هذه الخلفية، ذهب النبي ﷺ يومًا إلى بيت أبي بكر رضي الله عنه في وقت الظهيرة وأخبره أنه أُذن له بالهجرة، ودعا أبا بكر رضي الله عنه لمرافقته (صحيح البخاري ٣٩٠٥). لتجنب تعقب قريش لهما، لجآ إلى غار ثور، في الاتجاه المعاكس للمدينة، ومكثا فيه ثلاث ليال. سجّل القرآن لحظة مؤثرة من تلك الفترة — عندما وصل المطاردون إلى فم الغار، قلق أبو بكر رضي الله عنه، فطمأنه النبي ﷺ قائلاً: «لا تحزن إن الله معنا» — وحفظ الله هذا الحدث في القرآن (سورة التوبة ٩:٤٠). ثم وصلا إلى المدينة بسلام، حيث استقبلهما الأنصار (أهل المدينة المساعدون) استقبالاً حارًا. من حدث الهجرة هذا بدأ لاحقًا حساب التقويم الإسلامي (الهجري)، في عهد خلافة عمر رضي الله عنه.", "lessons": ["كانت الهجرة قرارًا استراتيجيًا وروحيًا اتُّخذ بأمر الله، وليست مجرد هروب", "يُعد ولاء أبي بكر رضي الله عنه وتضحيته دليلاً على حبه العميق وثقته بالنبي ﷺ", "التوكل على الله حتى في أصعب الظروف تعليم أساسي من تعاليم الإيمان — «إن الله معنا»", "بدء التقويم الإسلامي من الهجرة يُظهر مدى الأهمية التاريخية والتنظيمية لهذا الحدث"], "practice": ["توكل على الله وتحلَّ بالصبر في الظروف الصعبة", "نمِّ الولاء وروح التضحية تجاه الأصدقاء والرفاق", "كن واعيًا بالتقويم الهجري وقدّر أهميته التاريخية"]}}, "seerah-badr-uhud": {"en": {"title": "The Battles of Badr and Uhud", "summary": "Badr (2 AH) was the first major military confrontation between the Muslims and the Quraysh of Makkah, in which the vastly outnumbered Muslims were victorious. Uhud (3 AH) was the second major battle, in which early success turned to loss due to a tactical error. This article presents the lessons of both battles in light of the Qur'an and Sahih al-Bukhari.", "intro": "The Battles of Badr and Uhud are two significant events of early Islamic history, discussed in detail in the Qur'an, from which important lessons emerge in both victory and setback.", "quranNote": "Surah Aal-e-Imran 3:123 — \"And already had Allah given you victory at Badr while you were few in number. Then fear Allah; perhaps you will be grateful.\"", "quran2Note": "Surah Al-Anfal 8:43 — \"[Remember] when Allah showed them to you in your dream as few; and if He had shown them to you as many, you would have lost courage and would have disputed in the matter [of whether to fight]. But Allah saved [you].\" — this verse was revealed regarding the enemy being shown as fewer in a dream before the Battle of Badr.", "explanation": "In 2 AH (624 CE), the first major military confrontation between the Muslims and the Quraysh of Makkah took place on the plain of Badr. Around 313 poorly-equipped Muslim fighters faced a well-armed Quraysh force of nearly a thousand. Before the battle, Allah had shown the Prophet ﷺ the enemy's numbers as few in a dream, so that the Muslims would not lose courage (Surah Al-Anfal 8:43). With Allah's help, the Muslims achieved a remarkable victory in this battle, which the Qur'an recalls: \"Allah gave you victory at Badr while you were few in number\" (Surah Aal-e-Imran 3:123). Hadith indicates that participants in the Battle of Badr held a special status — when Hatib ibn Abi Balta'ah (RA) mistakenly sent secret information to the Quraysh, the Prophet ﷺ, recalling his participation at Badr, said that Allah might have already looked upon the warriors of Badr and forgiven them (Sahih al-Bukhari 3007). The following year, in 3 AH (625 CE), the second major battle with the Quraysh took place near Mount Uhud, close to Madinah. Although the Muslims initially held an advantageous position, a group of archers left their assigned position on the hill against the Prophet's ﷺ orders to gather war spoils, allowing the Quraysh cavalry to attack from the rear — causing severe losses for the Muslims. The Prophet ﷺ himself was wounded in this battle — his helmet broke, injuring his face, and one of his teeth was broken (Sahih al-Bukhari 5722). The Qur'an provides detailed lessons from the events of Uhud (Surah Aal-e-Imran 3:121-179), emphasizing especially the importance of obedience and patience.", "lessons": ["The Battle of Badr proves that numbers or resources are not the key to victory — Allah's help is", "The Battle of Uhud teaches how severe the consequences of disobeying a leader's instructions can be, even after initial success", "Hadith indicates that Companions who participated in Badr held a special status", "Both victory and setback contain Allah's wisdom and lessons — the Qur'an draws important teachings from both battles"], "practice": ["Recognize the importance of following the guidance of the person responsible in any collective endeavor, even when the situation seems favorable", "In adverse circumstances, trust in Allah rather than letting numerical disadvantage become a cause for despair", "Build a habit of self-reflection and learning from both victory and defeat"]}, "ar": {"title": "غزوتا بدر وأُحد", "summary": "كانت غزوة بدر (٢ هـ) أول مواجهة عسكرية كبرى بين المسلمين وقريش، انتصر فيها المسلمون رغم قلة عددهم الشديدة. وكانت غزوة أحد (٣ هـ) المعركة الكبرى الثانية، حيث تحول النجاح المبدئي إلى خسارة بسبب خطأ تكتيكي. يعرض هذا المقال دروس الغزوتين في ضوء القرآن وصحيح البخاري.", "intro": "غزوتا بدر وأحد حدثان مهمان من التاريخ الإسلامي المبكر، نوقشا بالتفصيل في القرآن، وتُستخلص منهما دروس مهمة في النصر والانتكاسة على حد سواء.", "quranNote": "سورة آل عمران ٣:١٢٣ — «وَلَقَدْ نَصَرَكُمُ اللَّهُ بِبَدْرٍ وَأَنتُمْ أَذِلَّةٌ فَاتَّقُوا اللَّهَ لَعَلَّكُمْ تَشْكُرُونَ».", "quran2Note": "سورة الأنفال ٨:٤٣ — «إِذْ يُرِيكَهُمُ اللَّهُ فِي مَنَامِكَ قَلِيلًا وَلَوْ أَرَاكَهُمْ كَثِيرًا لَّفَشِلْتُمْ وَلَتَنَازَعْتُمْ فِي الْأَمْرِ وَلَٰكِنَّ اللَّهَ سَلَّمَ» — نزلت هذه الآية بشأن إراءة العدو قليلاً في المنام قبل غزوة بدر.", "explanation": "في السنة الثانية للهجرة (٦٢٤ م)، وقعت أول مواجهة عسكرية كبرى بين المسلمين وقريش في سهل بدر. واجه نحو ٣١٣ مقاتلاً مسلمًا ضعيفي التجهيز قوة قرشية مسلحة جيدًا يقارب عددها الألف. قبل المعركة، أرى الله النبي ﷺ العدو قليلاً في المنام، حتى لا يفقد المسلمون شجاعتهم (سورة الأنفال ٨:٤٣). بمعونة الله، حقق المسلمون نصرًا مذهلاً في هذه المعركة، يذكّر به القرآن: «وَلَقَدْ نَصَرَكُمُ اللَّهُ بِبَدْرٍ وَأَنتُمْ أَذِلَّةٌ» (سورة آل عمران ٣:١٢٣). يشير الحديث إلى أن المشاركين في غزوة بدر كانت لهم مكانة خاصة — فعندما أرسل حاطب بن أبي بلتعة رضي الله عنه معلومات سرية عن طريق الخطأ إلى قريش، تذكّر النبي ﷺ مشاركته في بدر وقال إن الله ربما نظر إلى أهل بدر فغفر لهم (صحيح البخاري ٣٠٠٧). في العام التالي، السنة الثالثة للهجرة (٦٢٥ م)، وقعت المعركة الكبرى الثانية مع قريش قرب جبل أحد، بالقرب من المدينة. ورغم أن المسلمين كانوا في موقع متميز في البداية، فإن مجموعة من الرماة تركوا موقعهم المحدد على الجبل خلافًا لأوامر النبي ﷺ لجمع الغنائم، مما سمح لفرسان قريش بالهجوم من الخلف — وتسبب في خسائر فادحة للمسلمين. أُصيب النبي ﷺ نفسه في هذه المعركة — انكسرت خوذته وجُرح وجهه وكُسرت إحدى أسنانه (صحيح البخاري ٥٧٢٢). يقدم القرآن دروسًا مفصلة من أحداث أحد (سورة آل عمران ٣:١٢١-١٧٩)، مؤكدًا بشكل خاص على أهمية الطاعة والصبر.", "lessons": ["تُثبت غزوة بدر أن العدد أو العتاد ليسا مفتاح النصر — بل معونة الله", "تُعلّم غزوة أحد مدى خطورة عواقب مخالفة تعليمات القائد، حتى بعد النجاح المبدئي", "يشير الحديث إلى أن الصحابة المشاركين في بدر كانت لهم مكانة خاصة", "يحمل النصر والانتكاسة معًا حكمة الله ودروسه — استخلص القرآن دروسًا مهمة من كلتا الغزوتين"], "practice": ["أدرك أهمية اتباع توجيهات المسؤول في أي عمل جماعي، حتى عندما يبدو الموقف مواتيًا", "في الظروف المعاكسة، توكل على الله بدلاً من جعل نقص العدد سببًا لليأس", "اجعل من عادتك التأمل الذاتي والتعلم من النصر والهزيمة على حد سواء"]}}, "seerah-conquest-makkah": {"en": {"title": "The Conquest of Makkah", "summary": "In 8 AH (630 CE), after the Quraysh broke the Treaty of Hudaybiyyah, the Prophet ﷺ conquered Makkah almost without bloodshed, cleared the Ka'bah of idols, and declared a general amnesty. This article presents this historic victory in light of the Qur'an and Sahih al-Bukhari.", "intro": "The Conquest of Makkah was a major turning point in the Prophet's ﷺ prophetic life — a remarkable example of forgiveness and generosity in place of revenge. This article discusses this event in light of Surah An-Nasr and the narration in Sahih al-Bukhari.", "quranNote": "Surah An-Nasr 110:1-3 — \"When the victory of Allah has come and the conquest, and you see the people entering into the religion of Allah in multitudes, then exalt [Him] with praise of your Lord and ask forgiveness of Him. Indeed, He is ever Accepting of repentance.\" — this surah is traditionally understood to be connected with the Conquest of Makkah and the completion of the Prophet's ﷺ mission.", "explanation": "One condition of the Treaty of Hudaybiyyah (6 AH) was that peace be maintained between the allied tribes of both sides. But the Quraysh's allied tribe, Banu Bakr, attacked the Muslims' allied tribe, Khuza'ah, breaking the treaty, and the Quraysh directly assisted in this attack. As a result, the Prophet ﷺ advanced toward Makkah with a massive force of nearly ten thousand Companions. Seeing this strategic preparation and the presence of such a large force, the Quraysh were effectively unable to mount any organized resistance, so the conquest of Makkah took place almost without bloodshed. Upon entering Makkah, the Prophet ﷺ went directly to the Ka'bah, where 360 idols were then placed. He destroyed them one by one, reciting, \"Truth has come, and falsehood has departed. Indeed falsehood, [by nature], is ever bound to depart\" (Sahih al-Bukhari 4287). What follows is remembered in Islamic history as the supreme example of forgiveness and generosity — instead of taking revenge on the Quraysh, his former bitter enemies and persecutors, the Prophet ﷺ declared a general amnesty. Seerah works (such as Ibn Hisham) record that he said, \"There is no blame upon you today; go, you are free\" — though the specific chain of narration for this exact phrase in the six major hadith collections could not be directly verified at the time of this article's publication, so it is presented here as a historical seerah account, not as a hadith citation. Immediately after this, people began entering Islam in multitudes, reflected in Surah An-Nasr — \"you see the people entering into the religion of Allah in multitudes\" (Surah An-Nasr 110:2).", "lessons": ["The Conquest of Makkah proves that forgiveness and generosity can be more powerful and effective than revenge", "The removal of idols from the Ka'bah re-established Tawhid (monotheism), Islam's central teaching", "Even at the moment of victory, the Prophet ﷺ displayed not pride but humility and gratitude to Allah", "Surah An-Nasr instructs seeking repentance and forgiveness even after victory, teaching humility even in moments of success"], "practice": ["When you prevail in a personal conflict or rivalry, choose the path of forgiveness and generosity over revenge", "In moments of success, express gratitude and seek forgiveness from Allah instead of pride", "View any achievement in life as Allah's favor rather than purely personal credit"]}, "ar": {"title": "فتح مكة", "summary": "في السنة الثامنة للهجرة (٦٣٠ م)، وبعد أن نقضت قريش صلح الحديبية، فتح النبي ﷺ مكة دون إراقة دماء تقريبًا، وطهّر الكعبة من الأصنام، وأعلن عفوًا عامًا. يعرض هذا المقال هذا النصر التاريخي في ضوء القرآن وصحيح البخاري.", "intro": "كان فتح مكة نقطة تحول كبرى في حياة النبي ﷺ النبوية — مثالاً رائعًا على العفو والكرم بدلاً من الانتقام. يناقش هذا المقال هذا الحدث في ضوء سورة النصر ورواية صحيح البخاري.", "quranNote": "سورة النصر ١١٠:١-٣ — «إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ * وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا * فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ إِنَّهُ كَانَ تَوَّابًا» — تُفهم هذه السورة تقليديًا على أنها مرتبطة بفتح مكة واكتمال مهمة النبي ﷺ.", "explanation": "كان أحد شروط صلح الحديبية (٦ هـ) الحفاظ على السلام بين قبائل الطرفين المتحالفة. لكن قبيلة بني بكر، حليفة قريش، هاجمت قبيلة خزاعة، حليفة المسلمين، ناقضة الصلح، وقدمت قريش مساعدة مباشرة في هذا الهجوم. نتيجة لذلك، تقدم النبي ﷺ نحو مكة بقوة ضخمة من نحو عشرة آلاف صحابي. لدى رؤية هذا الاستعداد الاستراتيجي وحجم هذه القوة الكبيرة، لم تستطع قريش تنظيم أي مقاومة فعلية، فوقع فتح مكة دون إراقة دماء تقريبًا. عند دخوله مكة، توجه النبي ﷺ مباشرة إلى الكعبة، حيث كان هناك ٣٦٠ صنمًا. فحطمها واحدًا تلو الآخر وهو يتلو: «جَاءَ الْحَقُّ وَزَهَقَ الْبَاطِلُ إِنَّ الْبَاطِلَ كَانَ زَهُوقًا» (صحيح البخاري ٤٢٨٧). وما تلا ذلك يُذكر في التاريخ الإسلامي كأعظم مثال على العفو والكرم — فبدلاً من الانتقام من قريش، أعدائه ومضطهديه السابقين، أعلن النبي ﷺ عفوًا عامًا. تسجل كتب السيرة (مثل ابن هشام) أنه قال: «لا تثريب عليكم اليوم، اذهبوا فأنتم الطلقاء» — إلا أن سند هذه العبارة بالتحديد في كتب الحديث الستة الكبرى لم يتسنَّ التحقق منه مباشرة وقت نشر هذا المقال، لذا يُعرض هنا كرواية سيرة تاريخية، لا كحديث موثّق. مباشرة بعد ذلك، بدأ الناس يدخلون الإسلام أفواجًا، وهو ما تعكسه سورة النصر — «وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا» (سورة النصر ١١٠:٢).", "lessons": ["يُثبت فتح مكة أن العفو والكرم قد يكونان أقوى وأجدى من الانتقام", "أعاد إزالة الأصنام من الكعبة تأسيس التوحيد، التعليم المركزي في الإسلام", "حتى في لحظة النصر، لم يُظهر النبي ﷺ الفخر بل التواضع والشكر لله", "تأمر سورة النصر بطلب التوبة والمغفرة حتى بعد النصر، معلّمة التواضع حتى في لحظات النجاح"], "practice": ["عندما تنتصر في نزاع أو تنافس شخصي، اختر طريق العفو والكرم بدلاً من الانتقام", "في لحظات النجاح، عبّر عن الشكر واطلب المغفرة من الله بدلاً من الفخر", "انظر إلى أي إنجاز في الحياة على أنه فضل من الله وليس مجرد فضل شخصي بحت"]}}, "akhlaq-truthfulness": {"en": {"title": "Truthfulness", "summary": "Truthfulness is a fundamental pillar of Islamic character, leading a person toward righteousness and ultimately toward Paradise. This article presents the importance of truthfulness and the consequences of falsehood in light of Sahih al-Bukhari.", "intro": "Speaking the truth is not merely a moral virtue but an essential aspect of faith. This article discusses the significance of truthfulness in light of a well-known hadith narrated by Ibn Mas'ud (RA).", "explanation": "In this hadith, the Prophet ﷺ presents the ultimate consequences of truthfulness and falsehood with extreme clarity. He said, \"Truthfulness leads to righteousness, and righteousness leads to Paradise\" (Sahih al-Bukhari 6094) — meaning the habit of speaking the truth gradually makes a person righteous, which ultimately leads to Paradise. An important aspect of this hadith is that it presents truthfulness as a continuous habit — by repeatedly speaking the truth, a person is recorded before Allah as 'Siddiq' (a person of great truthfulness). Conversely, the habit of lying pushes a person toward wickedness, which ultimately leads to Hellfire, and through repeated lying, a person is marked before Allah as 'Kadhdhab' (a great liar). This hadith shows that character building is a gradual process — every small truth or lie affects a person's overall character formation.", "lessons": ["Truthfulness paves the way to righteousness and ultimately leads to Paradise", "The habit of lying gradually leads a person toward wickedness and Hellfire", "It is the habit of repeatedly speaking the truth that elevates a person to the rank of 'Siddiq'", "Character building is a continuous process — every small word matters"], "practice": ["Build the habit of speaking the truth in small and large matters alike, even when it goes against your own interest", "Before speaking, consider whether what you're about to say is true and whether it needs to be said", "Teach children the importance of truthfulness from an early age, by example"]}, "ar": {"title": "الصدق", "summary": "الصدق ركن أساسي من أركان الأخلاق الإسلامية، يقود الإنسان إلى البر ثم إلى الجنة. يعرض هذا المقال أهمية الصدق وعواقب الكذب في ضوء صحيح البخاري.", "intro": "قول الصدق ليس مجرد فضيلة أخلاقية، بل جانب أساسي من جوانب الإيمان. يناقش هذا المقال أهمية الصدق في ضوء حديث مشهور رواه ابن مسعود رضي الله عنه.", "explanation": "يعرض النبي ﷺ في هذا الحديث العواقب النهائية للصدق والكذب بوضوح تام. قال: «الصدق يهدي إلى البر، وإن البر يهدي إلى الجنة» (صحيح البخاري ٦٠٩٤) — أي أن عادة قول الصدق تجعل الإنسان تدريجيًا صالحًا، مما يؤدي به في النهاية إلى الجنة. جانب مهم من هذا الحديث هو أنه يقدم الصدق كعادة مستمرة — فبتكرار قول الصدق يُكتب الإنسان عند الله «صديقًا». وفي المقابل، تدفع عادة الكذب الإنسان نحو الفجور، الذي يؤدي في النهاية إلى النار، ومن خلال تكرار الكذب يُكتب الإنسان عند الله «كذابًا». يُظهر هذا الحديث أن بناء الشخصية عملية تدريجية — فكل كلمة صغيرة، صادقة كانت أو كاذبة، تؤثر في تكوين شخصية الإنسان الكاملة.", "lessons": ["يمهد الصدق الطريق إلى البر ويؤدي في النهاية إلى الجنة", "تقود عادة الكذب الإنسان تدريجيًا نحو الفجور والنار", "عادة تكرار قول الصدق هي التي ترفع الإنسان إلى مرتبة «الصديق»", "بناء الشخصية عملية مستمرة — كل كلمة صغيرة مهمة"], "practice": ["اجعل من عادتك قول الصدق في الأمور الصغيرة والكبيرة، حتى لو كان ذلك ضد مصلحتك الشخصية", "قبل الكلام، فكّر فيما إذا كان ما ستقوله صادقًا وما إذا كان يحتاج إلى أن يُقال", "علّم الأطفال أهمية الصدق منذ الصغر، بالقدوة"]}}, "akhlaq-ikhlas": {"en": {"title": "Sincerity (Ikhlas)", "summary": "Ikhlas, or sincerity, is the foundation of Islamic worship and deeds — for an act to be accepted by Allah, it must be done solely for His pleasure. This article discusses this in light of the Qur'an and the famous 'Hadith of Intentions' in Sahih al-Bukhari.", "intro": "The true value of any act of worship or good deed depends on the intention and purpose behind it. This article presents the significance of sincerity in light of one of the most important hadiths in the Islamic tradition.", "quranNote": "Surah Al-Bayyinah 98:5 — \"And they were not commanded except to worship Allah, [being] sincere to Him in religion, inclining to truth, and to establish prayer and to give zakah. And that is the correct religion.\"", "explanation": "This first hadith of Sahih al-Bukhari holds an extremely important place in Islamic scholarship, as it establishes the fundamental criterion for the acceptability of every deed. The Prophet ﷺ said, \"Actions are judged by intentions, and every person will get the reward according to what he has intended\" (Sahih al-Bukhari 1). This means that two outwardly identical acts — such as giving charity or performing prayer — can receive entirely different value with Allah depending on the intention behind them. The hadith gives a concrete example — even a great act of worship like migration, if done for worldly gain or marriage, will be rewarded according to that worldly purpose, not with spiritual reward from Allah. The Qur'an also clearly commands sincerity — \"they were not commanded except to worship Allah, [being] sincere to Him in religion\" (Surah Al-Bayyinah 98:5). Ikhlas means performing an act solely to attain Allah's pleasure, without seeking people's praise, social status, or any worldly gain. This applies to everything from acts of worship to every good deed in daily life.", "lessons": ["The reward of every deed depends on the intention behind it, not its outward form", "The same act performed with different intentions can bring entirely different results with Allah", "Worship and good deeds should be done solely for Allah's pleasure, not to show off to people", "Purifying one's intention before beginning any task is an important responsibility of a believer"], "practice": ["Before beginning any act of worship or good deed, examine your intention — is it purely for Allah's pleasure, or to show off to others?", "Try to give charity or perform other good deeds privately, to reduce the tendency toward showing off", "Regularly engage in self-examination, and correct your intention when it feels impure"]}, "ar": {"title": "الإخلاص", "summary": "الإخلاص أساس العبادة والأعمال في الإسلام — فلكي يُقبل العمل عند الله يجب أن يكون خالصًا لوجهه وحده. يناقش هذا المقال هذا الموضوع في ضوء القرآن و«حديث النية» الشهير في صحيح البخاري.", "intro": "تعتمد القيمة الحقيقية لأي عبادة أو عمل صالح على النية والغاية الكامنة وراءه. يعرض هذا المقال أهمية الإخلاص في ضوء أحد أهم الأحاديث في التراث الإسلامي.", "quranNote": "سورة البينة ٩٨:٥ — «وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ حُنَفَاءَ وَيُقِيمُوا الصَّلَاةَ وَيُؤْتُوا الزَّكَاةَ وَذَٰلِكَ دِينُ الْقَيِّمَةِ».", "explanation": "يحتل هذا الحديث الأول من صحيح البخاري مكانة بالغة الأهمية في العلوم الإسلامية، إذ يحدد المعيار الأساسي لقبول كل عمل. قال النبي ﷺ: «إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى» (صحيح البخاري ١). هذا يعني أن عملين متطابقين ظاهريًا — مثل الصدقة أو الصلاة — قد يحصلان على قيمة مختلفة تمامًا عند الله بحسب النية الكامنة وراءهما. يقدم الحديث مثالاً ملموسًا — حتى عبادة عظيمة كالهجرة، إذا كانت لطلب دنيا أو للزواج من امرأة، فستكون مكافأتها وفق ذلك الغرض الدنيوي، لا مكافأة روحية من الله. يأمر القرآن أيضًا بالإخلاص صراحة — «وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ» (سورة البينة ٩٨:٥). الإخلاص يعني أداء العمل خالصًا لنيل رضا الله وحده، دون طلب مدح الناس أو المكانة الاجتماعية أو أي مكسب دنيوي. وينطبق هذا على كل شيء بدءًا من العبادات وحتى كل عمل صالح في الحياة اليومية.", "lessons": ["تعتمد مكافأة كل عمل على النية الكامنة وراءه، لا على شكله الظاهري", "قد يحصل نفس العمل بنيات مختلفة على نتائج مختلفة تمامًا عند الله", "يجب أداء العبادة والأعمال الصالحة خالصة لوجه الله وحده، لا للرياء أمام الناس", "تنقية النية قبل بدء أي عمل مسؤولية مهمة للمؤمن"], "practice": ["قبل بدء أي عبادة أو عمل صالح، افحص نيتك — هل هي خالصة لرضا الله أم للرياء أمام الآخرين؟", "حاول أن تؤدي الصدقة أو الأعمال الصالحة الأخرى سرًا، لتقليل نزعة الرياء", "مارس محاسبة النفس بانتظام، وصحّح نيتك عندما تشعر أنها غير خالصة"]}}, "akhlaq-ghibah": {"en": {"title": "Backbiting and Its Harm", "summary": "Ghibah (speaking about someone's disliked traits in their absence) is identified in the Qur'an as an utterly detestable act, compared to eating a dead brother's flesh. This article presents the harms of backbiting in light of the Qur'an and Sunan Abi Dawud.", "intro": "Backbiting is a social ailment often dismissed as trivial, yet in Islam it is considered an extremely serious sin. This article discusses Islamic guidance on this matter in light of the Qur'an and Hadith.", "quranNote": "Surah Al-Hujurat 49:12 — \"O you who have believed, avoid much [negative] assumption. Indeed, some assumption is sin. And do not spy or backbite each other. Would one of you like to eat the flesh of his dead brother? You would detest it. And fear Allah; indeed, Allah is Accepting of repentance and Merciful.\"", "explanation": "The Qur'an depicts backbiting as an utterly detestable act — \"Would one of you like to eat the flesh of his dead brother? You would detest it\" (Surah Al-Hujurat 49:12). This analogy is deeply significant — just as eating a dead brother's flesh is an unimaginably repulsive act, speaking ill of someone in their absence is equally grave. It should be noted that in Islamic terminology, backbiting (ghibah) means saying something about a person in their absence that is true but which they would dislike hearing — if the statement is false, it is considered the even more serious sin of 'buhtan' (slander). The Prophet ﷺ warned about the consequences of backbiting through a terrifying scene from the night of the Mi'raj (Ascension). Anas ibn Malik (RA) narrates that during the Mi'raj, the Prophet ﷺ passed by a group of people with copper nails, scratching their own faces and chests. Jibreel (AS) explained that these were people who used to backbite others and violate their honor in the world (Sunan Abi Dawud 4878, graded Sahih by Al-Albani). This terrifying depiction of punishment highlights the true gravity of backbiting and the depth of its social harm — it is not merely a sin of speech, but a serious ailment that destroys relationships and creates distrust in society.", "lessons": ["The Qur'an conveys the gravity of backbiting by comparing it to eating a dead brother's flesh", "Backbiting means saying something true about someone that they would dislike, while they are absent — it is still counted as a sin", "False accusation (buhtan) is an even more serious sin than backbiting", "Hadith mentions a terrifying consequence for those who backbite, indicating the seriousness of this sin"], "practice": ["Refrain from criticizing or speaking negatively about someone in their absence", "If backbiting begins in a gathering, change the subject or gently try to stop it", "Before saying something about someone, consider whether you would have the courage to say the same thing to their face"]}, "ar": {"title": "الغيبة وضررها", "summary": "الغيبة (ذكر الشخص بما يكره في غيابه) موصوفة في القرآن بأنها عمل بغيض للغاية، شُبّهت بأكل لحم الأخ الميت. يعرض هذا المقال أضرار الغيبة في ضوء القرآن وسنن أبي داود.", "intro": "الغيبة داء اجتماعي كثيرًا ما يُستهان به، إلا أنها في الإسلام تُعد من الذنوب الخطيرة للغاية. يناقش هذا المقال التوجيه الإسلامي في هذا الأمر في ضوء القرآن والحديث.", "quranNote": "سورة الحجرات ٤٩:١٢ — «يَا أَيُّهَا الَّذِينَ آمَنُوا اجْتَنِبُوا كَثِيرًا مِّنَ الظَّنِّ إِنَّ بَعْضَ الظَّنِّ إِثْمٌ وَلَا تَجَسَّسُوا وَلَا يَغْتَب بَّعْضُكُم بَعْضًا أَيُحِبُّ أَحَدُكُمْ أَن يَأْكُلَ لَحْمَ أَخِيهِ مَيْتًا فَكَرِهْتُمُوهُ وَاتَّقُوا اللَّهَ إِنَّ اللَّهَ تَوَّابٌ رَّحِيمٌ».", "explanation": "يصوّر القرآن الغيبة بأنها عمل بغيض للغاية — «أَيُحِبُّ أَحَدُكُمْ أَن يَأْكُلَ لَحْمَ أَخِيهِ مَيْتًا فَكَرِهْتُمُوهُ» (سورة الحجرات ٤٩:١٢). هذا التشبيه بالغ الدلالة — فكما أن أكل لحم الأخ الميت عمل بغيض لا يُتصور، فكذلك الحديث عن شخص بما يكره في غيابه خطير بنفس القدر. يُلاحظ أن الغيبة في المصطلح الإسلامي تعني ذكر شخص بأمر صحيح في غيابه لكنه يكرهه — أما إذا كان الكلام كاذبًا، فيُعد ذلك ذنبًا أخطر يُسمى «البهتان». حذّر النبي ﷺ من عواقب الغيبة من خلال مشهد مرعب في ليلة المعراج. روى أنس بن مالك رضي الله عنه أن النبي ﷺ مرّ ليلة المعراج بقوم لهم أظافر من نحاس يخمشون بها وجوههم وصدورهم. فسأل: من هؤلاء يا جبريل؟ فقال: هؤلاء الذين يأكلون لحوم الناس ويقعون في أعراضهم (سنن أبي داود ٤٨٧٨، صححه الألباني). يبرز هذا التصوير المرعب للعقاب خطورة الغيبة الحقيقية وعمق ضررها الاجتماعي — فهي ليست مجرد ذنب لسان، بل داء خطير يدمر العلاقات ويزرع عدم الثقة في المجتمع.", "lessons": ["يوضح القرآن خطورة الغيبة بتشبيهها بأكل لحم الأخ الميت", "الغيبة تعني ذكر أمر صحيح عن شخص يكرهه، وهو غائب — وتُعد ذنبًا رغم ذلك", "الاتهام الكاذب (البهتان) ذنب أخطر من الغيبة", "يذكر الحديث عاقبة مرعبة لمن يغتاب الناس، مما يدل على خطورة هذا الذنب"], "practice": ["امتنع عن انتقاد شخص أو الحديث عنه سلبًا في غيابه", "إذا بدأت الغيبة في مجلس، غيّر الموضوع أو حاول إيقافها بلطف", "قبل أن تقول شيئًا عن شخص، فكّر فيما إذا كنت ستملك الشجاعة لقوله في وجهه"]}}, "akhlaq-arrogance": {"en": {"title": "Avoiding Arrogance", "summary": "Arrogance is identified in Islam as a destructive character ailment, even the smallest trace of which can be a barrier to entering Paradise. This article presents the gravity of arrogance and how to avoid it, in light of the Qur'an and Sahih Muslim.", "intro": "Arrogance is a disease of the heart that prevents a person from accepting the truth and respecting others. This article discusses this matter in light of Luqman's (AS) advice and a famous hadith.", "quranNote": "Surah Luqman 31:18 — \"And do not turn your cheek [in contempt] toward people and do not walk through the earth exultantly. Indeed, Allah does not like everyone self-deluded and boastful.\" — part of the advice Luqman (AS) gave to his son.", "explanation": "An important part of the advice Luqman (AS) gave his son in the Qur'an was the instruction to avoid arrogance — \"And do not turn your cheek [in contempt] toward people and do not walk through the earth exultantly. Indeed, Allah does not like everyone self-deluded and boastful\" (Surah Luqman 31:18). This verse mentions two specific behaviors — turning one's face away in contempt and walking arrogantly — both of which are outward expressions of arrogance. The Prophet ﷺ issued a very stern warning about the gravity of arrogance — \"Whoever has an atom's weight of arrogance in his heart will not enter Paradise\" (Sahih Muslim 91). It is notable that this does not speak of great arrogance, but of even the tiniest amount, the weight of a mustard seed — showing how seriously Allah regards this character ailment. Arrogance is essentially a mental state of considering oneself superior to others, which prevents a person from accepting the truth and treating others justly. It is the very same ailment that caused Satan to refuse to prostrate before Adam (AS).", "lessons": ["Hadith warns that even the smallest amount of arrogance can be a barrier to entering Paradise", "Arrogance can manifest not only in speech but also in one's walk and conduct", "The Qur'an clearly declares that Allah does not like anyone who is arrogant and boastful", "The tendency to consider oneself superior to others is the root source of arrogance"], "practice": ["View your achievements or successes as Allah's favor rather than purely personal credit", "Remain humble when speaking with others and avoid the tendency to belittle anyone", "Engage in regular self-criticism and try to correct any sign of arrogance that appears"]}, "ar": {"title": "الابتعاد عن الكبر", "summary": "يُعرَّف الكبر في الإسلام بأنه داء خُلقي مدمر، حتى أقل أثر منه قد يكون حائلاً دون دخول الجنة. يعرض هذا المقال خطورة الكبر وسبل تجنبه في ضوء القرآن وصحيح مسلم.", "intro": "الكبر مرض قلبي يمنع الإنسان من قبول الحق واحترام الآخرين. يناقش هذا المقال هذا الأمر في ضوء وصية لقمان عليه السلام وحديث مشهور.", "quranNote": "سورة لقمان ٣١:١٨ — «وَلَا تُصَعِّرْ خَدَّكَ لِلنَّاسِ وَلَا تَمْشِ فِي الْأَرْضِ مَرَحًا إِنَّ اللَّهَ لَا يُحِبُّ كُلَّ مُخْتَالٍ فَخُورٍ» — جزء من وصية لقمان عليه السلام لابنه.", "explanation": "كان جزء مهم من الوصية التي قدمها لقمان عليه السلام لابنه في القرآن هو الأمر بتجنب الكبر — «وَلَا تُصَعِّرْ خَدَّكَ لِلنَّاسِ وَلَا تَمْشِ فِي الْأَرْضِ مَرَحًا إِنَّ اللَّهَ لَا يُحِبُّ كُلَّ مُخْتَالٍ فَخُورٍ» (سورة لقمان ٣١:١٨). تذكر هذه الآية سلوكين محددين — الإعراض بازدراء والمشي بخيلاء — وكلاهما مظهر خارجي للكبر. أطلق النبي ﷺ تحذيرًا شديدًا للغاية بشأن خطورة الكبر — «لا يدخل الجنة من كان في قلبه مثقال ذرة من كبر» (صحيح مسلم ٩١). يُلاحظ أن الحديث لا يتحدث عن كبر عظيم، بل عن أقل قدر منه، بوزن حبة خردل — مما يُظهر مدى خطورة هذا الداء الخُلقي عند الله. الكبر في جوهره حالة نفسية تتمثل في اعتبار الإنسان نفسه أفضل من الآخرين، مما يمنعه من قبول الحق ومعاملة الآخرين بعدل. وهو نفس الداء الذي جعل الشيطان يرفض السجود لآدم عليه السلام.", "lessons": ["يحذر الحديث من أن أقل قدر من الكبر قد يكون حائلاً دون دخول الجنة", "قد يظهر الكبر ليس فقط في الكلام بل أيضًا في المشي والسلوك", "يعلن القرآن صراحة أن الله لا يحب المختال الفخور", "نزعة اعتبار النفس أفضل من الآخرين هي المصدر الأساسي للكبر"], "practice": ["انظر إلى إنجازاتك أو نجاحاتك على أنها فضل من الله لا مجرد فضل شخصي بحت", "تحلَّ بالتواضع عند التحدث مع الآخرين وتجنب نزعة الاستهانة بأحد", "مارس النقد الذاتي بانتظام وحاول تصحيح أي علامة كبر تظهر"]}}, "akhlaq-anger-control": {"en": {"title": "Anger Management", "summary": "The Prophet ﷺ said the truly strong person is not the one who defeats others in wrestling, but the one who controls himself when angry. This article presents the importance of anger management in light of Sahih al-Bukhari.", "intro": "Anger is a natural human emotion, but failing to control it can lead to broken relationships and severe misjudgments. This article discusses Islamic teaching on this matter in light of two hadiths from Sahih al-Bukhari.", "explanation": "Society generally considers physical strength as true strength, but the Prophet ﷺ presented an entirely different definition of strength. He said, \"The truly strong person is not the one who defeats others in wrestling [physical strength], but the truly strong person is the one who controls himself when angry\" (Sahih al-Bukhari 6114). This hadith makes clear that spiritual and moral strength — such as self-control — is far more valuable than physical strength. The importance of anger management is also seen in another famous hadith, where a man asked the Prophet ﷺ for brief but comprehensive advice, and he simply said, \"Do not become angry\" (la taghdab). Unsatisfied, the man repeated the same request several times, and each time the Prophet ﷺ gave the same answer — \"Do not become angry\" (Sahih al-Bukhari 6116). This repetition shows how important a character trait anger management is — for uncontrolled anger is often the root of violence, broken relationships, divorce, and other serious misjudgments. Suppressing anger does not mean denying the emotion entirely, but maintaining self-control in how it is expressed.", "lessons": ["True strength lies not in physical power but in self-control at the moment of anger", "The Prophet ﷺ emphasized the importance of the advice 'do not become angry' by repeating it several times", "Uncontrolled anger is often the starting point for broken relationships and severe misjudgments", "Anger management is an attainable character trait that can be cultivated through practice"], "practice": ["When you feel angry, pause for a moment before speaking or making a decision", "If you feel angry while standing, sit down, or lie down if needed (a relevant piece of advice mentioned in Hadith)", "Perform ablution (wudu) or drink water at moments of anger to help restore calm"]}, "ar": {"title": "ضبط الغضب", "summary": "قال النبي ﷺ إن الشديد ليس من يصرع الناس، بل من يملك نفسه عند الغضب. يعرض هذا المقال أهمية ضبط الغضب في ضوء صحيح البخاري.", "intro": "الغضب شعور إنساني طبيعي، لكن عدم القدرة على ضبطه قد يؤدي إلى تدمير العلاقات وقرارات خاطئة خطيرة. يناقش هذا المقال التعليم الإسلامي في هذا الأمر في ضوء حديثين من صحيح البخاري.", "explanation": "يعتبر المجتمع عمومًا القوة الجسدية هي القوة الحقيقية، لكن النبي ﷺ قدم تعريفًا مختلفًا تمامًا للقوة. قال: «ليس الشديد بالصُّرَعة، إنما الشديد الذي يملك نفسه عند الغضب» (صحيح البخاري ٦١١٤). يوضح هذا الحديث أن القوة الروحية والخلقية — مثل ضبط النفس — أثمن بكثير من القوة الجسدية. تظهر أهمية ضبط الغضب أيضًا في حديث مشهور آخر، حيث طلب رجل من النبي ﷺ وصية موجزة لكن شاملة، فقال ببساطة: «لا تغضب». لم يقتنع الرجل فكرر الطلب نفسه عدة مرات، وفي كل مرة كان النبي ﷺ يعطي الجواب نفسه — «لا تغضب» (صحيح البخاري ٦١١٦). يُظهر هذا التكرار مدى أهمية هذه الصفة الخلقية — فالغضب غير المضبوط غالبًا ما يكون جذر العنف وتدمير العلاقات والطلاق وقرارات خاطئة خطيرة أخرى. كبح الغضب لا يعني إنكار الشعور تمامًا، بل الحفاظ على ضبط النفس في طريقة التعبير عنه.", "lessons": ["القوة الحقيقية ليست في القوة الجسدية بل في ضبط النفس عند الغضب", "أكد النبي ﷺ أهمية وصية «لا تغضب» بتكرارها عدة مرات", "الغضب غير المضبوط غالبًا ما يكون نقطة انطلاق لتدمير العلاقات والقرارات الخاطئة الخطيرة", "ضبط الغضب صفة خلقية يمكن اكتسابها بالممارسة"], "practice": ["عندما تشعر بالغضب، توقف لحظة قبل الكلام أو اتخاذ قرار", "إذا شعرت بالغضب وأنت واقف، فاجلس، أو استلقِ إذا لزم الأمر (نصيحة ذات صلة مذكورة في الحديث)", "توضأ أو اشرب الماء في لحظات الغضب للمساعدة على استعادة الهدوء"]}}, "family-children-rights": {"en": {"title": "Children's Rights", "summary": "Islam regards children as a trust from Allah and places on parents the duty of treating them equally and raising them properly. This article presents children's rights in light of the Qur'an and Sahih al-Bukhari.", "intro": "In the pre-Islamic era, children were sometimes killed out of fear of poverty or for being daughters; Islam secured the life and rights of children against this. This article discusses this matter in light of the Qur'an and Hadith.", "quranNote": "Surah Al-Isra 17:31 — \"And do not kill your children for fear of poverty; We provide for them and for you. Indeed, their killing is ever a great sin.\"", "explanation": "In the Qur'an, Allah clearly prohibited the pre-Islamic practice of killing children — \"And do not kill your children for fear of poverty; We provide for them and for you\" (Surah Al-Isra 17:31). This verse gives the highest importance to a child's right to life, and does not accept anxiety over provision as any excuse for killing a child. Beyond the right to life, Islam also commands fair treatment of children. In the account of An-Nu'man ibn Bashir (RA), when his father wanted to give him a special gift, the Prophet ﷺ asked whether he had given the same to all his children equally. Upon hearing no, he said clearly, \"Fear Allah and be just among your children\" (Sahih al-Bukhari 2587) — so the father withdrew that gift. This incident proves that equality and justice among children is not merely moral advice but an important Islamic instruction. Furthermore, parents are identified as the child's 'guardian' or one responsible for them, whom Allah will question on the Day of Judgment about the care and upbringing of their children (Sahih al-Bukhari 7138).", "lessons": ["Killing children out of fear of poverty is declared a grave sin in the Qur'an", "Maintaining equality in gifts and treatment among children is an important Islamic instruction", "Parents will be questioned by Allah regarding their children — this raises the weight of their responsibility", "The responsibility for a child's provision rests essentially with Allah, which eases parents' anxiety"], "practice": ["Maintain equality among your children in giving gifts, time, and attention", "Be attentive to your children's proper upbringing and education, regarding it as a trust", "Do not let financial anxiety excessively influence decisions concerning your children — trust in Allah"]}, "ar": {"title": "حقوق الأطفال", "summary": "يعتبر الإسلام الطفل أمانة من الله ويلقي على الوالدين واجب معاملته بالمساواة وتربيته تربية سليمة. يعرض هذا المقال حقوق الطفل في ضوء القرآن وصحيح البخاري.", "intro": "في الجاهلية كان الأطفال يُقتلون أحيانًا خوفًا من الفقر أو لكونهم إناثًا؛ أمّن الإسلام حياة الطفل وحقوقه في مواجهة ذلك. يناقش هذا المقال هذا الأمر في ضوء القرآن والحديث.", "quranNote": "سورة الإسراء ١٧:٣١ — «وَلَا تَقْتُلُوا أَوْلَادَكُمْ خَشْيَةَ إِمْلَاقٍ نَّحْنُ نَرْزُقُهُمْ وَإِيَّاكُمْ إِنَّ قَتْلَهُمْ كَانَ خِطْئًا كَبِيرًا».", "explanation": "حرّم الله في القرآن صراحة عادة قتل الأطفال الجاهلية — «وَلَا تَقْتُلُوا أَوْلَادَكُمْ خَشْيَةَ إِمْلَاقٍ نَّحْنُ نَرْزُقُهُمْ وَإِيَّاكُمْ» (سورة الإسراء ١٧:٣١). تعطي هذه الآية أعلى أهمية لحق الطفل في الحياة، ولا تقبل القلق من الرزق عذرًا لقتل الطفل. وفيما وراء حق الحياة، يأمر الإسلام أيضًا بمعاملة الأطفال بعدل. في قصة النعمان بن بشير رضي الله عنه، عندما أراد والده أن يهبه هبة خاصة، سأل النبي ﷺ هل أعطى جميع أبنائه مثل ذلك بالتساوي. فلما سمع بالنفي، قال بوضوح: «اتقوا الله واعدلوا بين أولادكم» (صحيح البخاري ٢٥٨٧) — فسحب الأب تلك الهبة. تثبت هذه الحادثة أن المساواة والعدل بين الأطفال ليس مجرد نصيحة أخلاقية بل توجيه إسلامي مهم. علاوة على ذلك، يُحدَّد الوالدان بأنهما «راعيان» أو مسؤولان عن الطفل، وسيسألهما الله يوم القيامة عن رعاية أطفالهما وتربيتهم (صحيح البخاري ٧١٣٨).", "lessons": ["قتل الأطفال خوفًا من الفقر معلن في القرآن ذنبًا عظيمًا", "الحفاظ على المساواة في الهبات والمعاملة بين الأطفال توجيه إسلامي مهم", "سيُسأل الوالدان من الله عن أطفالهما — وهذا يزيد من ثقل مسؤوليتهما", "مسؤولية رزق الطفل تقع أساسًا على الله، مما يخفف قلق الوالدين"], "practice": ["حافظ على المساواة بين أطفالك في الهبات والوقت والاهتمام", "اهتم بتربية أطفالك وتعليمهم السليم، معتبرًا ذلك أمانة", "لا تدع القلق المالي يؤثر بشكل مفرط على القرارات المتعلقة بأطفالك — توكل على الله"]}}, "family-spousal-rights": {"en": {"title": "Spousal Rights", "summary": "The Qur'an describes married life as a relationship of tranquility, love, and mercy. The Prophet ﷺ himself said the best among you is the one who is best to his wife. This article presents the mutual rights of spouses in light of the Qur'an and Jami' at-Tirmidhi.", "intro": "Married life is considered a sacred bond in Islam, in which both parties have specific rights and responsibilities. This article discusses this matter in light of the Qur'an and Hadith.", "quranNote": "Surah Ar-Rum 30:21 — \"And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy. Indeed in that are signs for a people who give thought.\"", "explanation": "The Qur'an beautifully describes the core purpose and foundation of married life — \"He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy\" (Surah Ar-Rum 30:21). This verse speaks of three core elements — tranquility (sakinah), love (mawaddah), and mercy (rahmah) — which form the foundation of a healthy marital relationship. The Prophet ﷺ set a standard for realizing this ideal through his own conduct. He said, \"The best of you is the one who is best to his wives, and I am the best of you to my wives\" (Jami' at-Tirmidhi 3895). This hadith gives a specific measure for evaluating a person's character excellence — their treatment of their spouse. This shows that good conduct in married life is not merely a family matter, but an important indicator of a believer's overall character. In Islam, both husband and wife have specific rights and responsibilities toward each other — mutual respect, love, faithfulness, and cooperation form the core foundation of this relationship.", "lessons": ["The core foundation of married life is tranquility, love, and mercy — as described in the Qur'an", "One important measure of a person's character excellence is their treatment of their spouse", "The Prophet ﷺ set an example for the community through his own excellent treatment of his wives", "Both parties have mutual rights and responsibilities in a marital relationship — it is not one-sided"], "practice": ["Maintain good conduct, patience, and compassionate behavior toward your spouse", "Build the habit of expressing gratitude and appreciation for even small things in married life", "Remain composed during disagreements or conflicts and try to resolve them calmly"]}, "ar": {"title": "حقوق الزوجين", "summary": "يصف القرآن الحياة الزوجية بأنها علاقة سكينة ومودة ورحمة. قال النبي ﷺ إن خيركم من كان خيرًا لزوجته. يعرض هذا المقال الحقوق المتبادلة بين الزوجين في ضوء القرآن وجامع الترمذي.", "intro": "تُعتبر الحياة الزوجية رابطة مقدسة في الإسلام، ولكل طرف فيها حقوق ومسؤوليات محددة. يناقش هذا المقال هذا الأمر في ضوء القرآن والحديث.", "quranNote": "سورة الروم ٣٠:٢١ — «وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ».", "explanation": "يصف القرآن بجمال الغرض الأساسي والأساس الذي تقوم عليه الحياة الزوجية — «خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً» (سورة الروم ٣٠:٢١). تتحدث هذه الآية عن ثلاثة عناصر أساسية — السكينة والمودة والرحمة — التي تشكل أساس علاقة زوجية صحية. أرسى النبي ﷺ معيارًا لتحقيق هذا المثل من خلال سلوكه الخاص. قال: «خيركم خيركم لأهله، وأنا خيركم لأهلي» (جامع الترمذي ٣٨٩٥). يقدم هذا الحديث مقياسًا محددًا لتقييم تميز شخصية الإنسان — معاملته لزوجه. يُظهر هذا أن حسن السلوك في الحياة الزوجية ليس مجرد شأن أسري، بل مؤشر مهم على الأخلاق العامة للمؤمن. في الإسلام، لكل من الزوج والزوجة حقوق ومسؤوليات محددة تجاه الآخر — الاحترام المتبادل والحب والوفاء والتعاون هي الأساس الجوهري لهذه العلاقة.", "lessons": ["الأساس الجوهري للحياة الزوجية هو السكينة والمودة والرحمة — كما وصفها القرآن", "أحد المقاييس المهمة لتميز شخصية الإنسان هو معاملته لزوجه", "أرسى النبي ﷺ قدوة للأمة من خلال معاملته الممتازة لزوجاته", "لكلا الطرفين حقوق ومسؤوليات متبادلة في العلاقة الزوجية — فهي ليست من جانب واحد"], "practice": ["حافظ على حسن السلوك والصبر والتعامل الرحيم مع زوجك", "اجعل من عادتك التعبير عن الامتنان والتقدير حتى للأمور الصغيرة في الحياة الزوجية", "تحلَّ بالهدوء أثناء الخلافات أو النزاعات وحاول حلها بروية"]}}, "family-neighbor-rights": {"en": {"title": "Neighbors' Rights", "summary": "The Qur'an commands kindness toward near and distant neighbors in the same verse alongside parents, relatives, orphans, and the needy. This article presents the place of neighbors within the family-social structure in light of the Qur'an and Sahih al-Bukhari. (For daily etiquette toward neighbors, see the related article in the Adab section.)", "intro": "In Islam's social structure, the neighbor is regarded as an extended part of the family. This article discusses the social dimension of neighbors' rights in light of one comprehensive Qur'anic verse and a hadith.", "quranNote": "Surah An-Nisa 4:36 — \"Worship Allah and associate nothing with Him, and to parents do good, and to relatives, orphans, the needy, the near neighbor, the neighbor farther away, the companion at your side, the traveler, and those whom your right hands possess. Indeed, Allah does not like those who are self-deluding and boastful.\" — this verse mentions the neighbor in the same list as family and relatives.", "explanation": "In one important Qur'anic verse, Allah commands kindness in the same breath toward parents, relatives, orphans, the needy, and neighbors — \"to parents do good, and to relatives, orphans, the needy, the near neighbor, the neighbor farther away...\" (Surah An-Nisa 4:36). The structure of this verse shows that in the Islamic social order, the neighbor is regarded as an extended part of the family circle — despite the absence of blood ties, one's responsibility toward them is nearly as significant as toward relatives. Notably, both 'near neighbor' and 'neighbor farther away' are mentioned separately, showing that physical distance cannot be a barrier to kindness. A practical guideline for determining priority among neighbors is found in a hadith narrated by Aisha (RA). She asked the Prophet ﷺ which of her two neighbors she should send a gift to, and he replied, \"To the one whose door is nearer to you\" (Sahih al-Bukhari 6020). This hadith shows that Islam did not stop at giving principled guidance, but also provided practical direction for determining priority in real-life situations.", "lessons": ["The Qur'an mentions the neighbor in the same verse as parents and relatives, showing their social importance", "Kindness is commanded toward both near and distant neighbors", "Proximity is mentioned in Hadith as an acceptable measure for determining priority among multiple neighbors", "Responsibility toward neighbors is an integral part of the Islamic social structure"], "practice": ["Get to know your nearest neighbors and check on them regularly", "Maintain fair and reasonable priority when distributing gifts, food, or assistance", "Regard your neighbor as an extended part of your family and share in their joys and sorrows"]}, "ar": {"title": "حقوق الجيران", "summary": "يأمر القرآن باللطف تجاه الجيران القريبين والبعيدين في نفس الآية إلى جانب الوالدين والأقارب واليتامى والمحتاجين. يعرض هذا المقال مكانة الجار ضمن البنية الأسرية-الاجتماعية في ضوء القرآن وصحيح البخاري. (لآداب التعامل اليومي مع الجار، راجع المقال ذا الصلة في قسم الآداب.)", "intro": "في البنية الاجتماعية للإسلام، يُعتبر الجار امتدادًا للأسرة. يناقش هذا المقال البعد الاجتماعي لحقوق الجار في ضوء آية قرآنية شاملة وحديث واحد.", "quranNote": "سورة النساء ٤:٣٦ — «وَاعْبُدُوا اللَّهَ وَلَا تُشْرِكُوا بِهِ شَيْئًا وَبِالْوَالِدَيْنِ إِحْسَانًا وَبِذِي الْقُرْبَىٰ وَالْيَتَامَىٰ وَالْمَسَاكِينِ وَالْجَارِ ذِي الْقُرْبَىٰ وَالْجَارِ الْجُنُبِ وَالصَّاحِبِ بِالْجَنبِ وَابْنِ السَّبِيلِ وَمَا مَلَكَتْ أَيْمَانُكُمْ إِنَّ اللَّهَ لَا يُحِبُّ مَن كَانَ مُخْتَالًا فَخُورًا» — تذكر هذه الآية الجار في نفس قائمة الأسرة والأقارب.", "explanation": "في آية قرآنية مهمة، يأمر الله بالإحسان في نفس السياق تجاه الوالدين والأقارب واليتامى والمحتاجين والجيران — «وَبِالْوَالِدَيْنِ إِحْسَانًا وَبِذِي الْقُرْبَىٰ وَالْيَتَامَىٰ وَالْمَسَاكِينِ وَالْجَارِ ذِي الْقُرْبَىٰ وَالْجَارِ الْجُنُبِ...» (سورة النساء ٤:٣٦). يُظهر تركيب هذه الآية أن الجار في النظام الاجتماعي الإسلامي يُعتبر امتدادًا لدائرة الأسرة — فرغم عدم وجود رابطة دم، فإن المسؤولية تجاهه تكاد تصل إلى أهمية الأقارب. من اللافت أن الآية تذكر «الجار ذي القربى» و«الجار الجنب» كلاً على حدة، مما يُظهر أن المسافة الجسدية لا يمكن أن تكون عائقًا أمام الإحسان. نجد إرشادًا عمليًا لتحديد الأولوية بين الجيران في حديث رواته عائشة رضي الله عنها. سألت النبي ﷺ إلى أي جيرانها الاثنين ترسل هدية، فأجاب: «إلى أقربهما منك بابًا» (صحيح البخاري ٦٠٢٠). يُظهر هذا الحديث أن الإسلام لم يتوقف عند التوجيه المبدئي، بل قدم أيضًا توجيهًا عمليًا لتحديد الأولوية في المواقف الواقعية.", "lessons": ["يذكر القرآن الجار في نفس الآية مع الوالدين والأقارب، مما يُظهر أهميته الاجتماعية", "يُؤمر بالإحسان تجاه الجيران القريبين والبعيدين على حد سواء", "يُذكر القرب في الحديث كمقياس مقبول لتحديد الأولوية بين عدة جيران", "المسؤولية تجاه الجيران جزء لا يتجزأ من البنية الاجتماعية الإسلامية"], "practice": ["تعرّف على أقرب جيرانك واسأل عنهم بانتظام", "حافظ على أولوية عادلة ومعقولة عند توزيع الهدايا أو الطعام أو المساعدة", "اعتبر جارك امتدادًا لأسرتك وشاركه أفراحه وأتراحه"]}}, "family-orphan-rights": {"en": {"title": "Orphans' Rights", "summary": "Kind treatment of orphans and safeguarding their wealth are considered extremely important duties in Islam. The Prophet ﷺ said that whoever cares for an orphan will be right beside him in Paradise. This article presents orphans' rights in light of the Qur'an and Sahih al-Bukhari.", "intro": "The Prophet ﷺ himself was an orphan in childhood, and so compassion toward orphans and protecting their rights received special emphasis in Islam. This article discusses this matter in light of the Qur'an and Hadith.", "quranNote": "Surah Ad-Duha 93:9 — \"So as for the orphan, do not oppress [him].\" — this instruction given to the Prophet ﷺ is later regarded as a general principle for the whole community.", "explanation": "In Surah Ad-Duha, Allah reminds the Prophet ﷺ that he himself was an orphan in childhood and that Allah sheltered him, and then instructs, \"So as for the orphan, do not oppress [him]\" (Surah Ad-Duha 93:9). This verse is not merely a prohibition, but establishes a lasting principle of compassionate treatment toward orphans, directly connected to the Prophet's ﷺ own personal experience. Regarding the reward for caring for orphans, the Prophet ﷺ made an extremely touching promise. Sahl ibn Sa'd (RA) narrates that he said, \"I and the one who cares for an orphan will be like this in Paradise\" — saying this, he brought his index and middle fingers together (Sahih al-Bukhari 6005). This physical gesture very clearly conveys just how close the reward for caring for an orphan is — the promise of being right beside the Prophet ﷺ in Paradise, like two fingers together, is a rare honor in Islamic teaching. An orphan's rights include not only financial support, but also the preservation of their wealth, the provision of education, and the opportunity to grow up in a loving environment.", "lessons": ["The Prophet ﷺ was himself an orphan, which forms the backdrop of his special compassion toward orphans", "The promise of the Prophet's ﷺ nearness in Paradise for one who cares for an orphan is an extraordinary honor", "Treating orphans harshly is directly prohibited in the Qur'an", "An orphan's rights are not limited to financial support alone, but also include affection and care"], "practice": ["Participate as much as you can in bearing the cost of orphaned children's support or education", "Treat orphaned children with affection and dignity; do not let them suffer from feelings of inferiority", "Contribute to the welfare of orphans through reliable orphanages or organizations"]}, "ar": {"title": "حقوق اليتيم", "summary": "معاملة اليتيم بلطف وحفظ ماله يُعتبران من الواجبات بالغة الأهمية في الإسلام. قال النبي ﷺ إن كافل اليتيم سيكون بجانبه في الجنة تمامًا. يعرض هذا المقال حقوق اليتيم في ضوء القرآن وصحيح البخاري.", "intro": "كان النبي ﷺ نفسه يتيمًا في طفولته، لذا حظيت الرحمة باليتيم وحماية حقوقه بأهمية خاصة في الإسلام. يناقش هذا المقال هذا الأمر في ضوء القرآن والحديث.", "quranNote": "سورة الضحى ٩٣:٩ — «فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ» — هذا التوجيه الموجه للنبي ﷺ يُعتبر لاحقًا مبدأً عامًا لكل الأمة.", "explanation": "في سورة الضحى، يذكّر الله النبي ﷺ بأنه كان يتيمًا في طفولته وأن الله آواه، ثم يأمره: «فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ» (سورة الضحى ٩٣:٩). هذه الآية ليست مجرد نهي، بل تؤسس مبدأً دائمًا للمعاملة الرحيمة تجاه اليتيم، مرتبطًا مباشرة بتجربة النبي ﷺ الشخصية. بشأن ثواب كفالة اليتيم، قدم النبي ﷺ وعدًا مؤثرًا للغاية. روى سهل بن سعد رضي الله عنه أنه قال: «أنا وكافل اليتيم في الجنة هكذا» — وأشار بإصبعيه السبابة والوسطى وضمّهما (صحيح البخاري ٦٠٠٥). تُبيّن هذه الإشارة الجسدية بوضوح شديد مدى قرب ثواب كفالة اليتيم — فوعد القرب من النبي ﷺ في الجنة، كإصبعين متلاصقين، شرف نادر في التعليم الإسلامي. لا تقتصر حقوق اليتيم على الدعم المالي فقط، بل تشمل أيضًا الحفاظ على ماله وتوفير التعليم له وفرصة النشأة في بيئة محبة.", "lessons": ["كان النبي ﷺ نفسه يتيمًا، وهو ما يشكل خلفية رحمته الخاصة تجاه الأيتام", "وعد قرب النبي ﷺ في الجنة لمن يكفل يتيمًا شرف استثنائي", "معاملة اليتيم بقسوة محرمة مباشرة في القرآن", "لا تقتصر حقوق اليتيم على الدعم المالي وحده، بل تشمل أيضًا العطف والرعاية"], "practice": ["شارك قدر استطاعتك في تحمل تكاليف رعاية الأطفال اليتامى أو تعليمهم", "عامل الأطفال اليتامى بعطف وكرامة؛ لا تدعهم يعانون من الشعور بالنقص", "ساهم في رفاهية اليتامى من خلال دور أيتام أو منظمات موثوقة"]}}, "family-muslim-brotherhood": {"en": {"title": "Muslim Brotherhood", "summary": "The Qur'an declares believers to be brothers to one another, and the Prophet ﷺ compared the mutual relationship of believers to a single body. This article presents the significance of Muslim brotherhood in light of the Qur'an and Sahih al-Bukhari.", "intro": "Islamic brotherhood is founded not on blood ties but on the bond of faith — which turns the Muslim ummah into a united family. This article discusses this matter in light of the Qur'an and Hadith.", "quranNote": "Surah Al-Hujurat 49:10 — \"The believers are but brothers, so make settlement between your brothers. And fear Allah that you may receive mercy.\"", "explanation": "The Qur'an directly declares the relationship among believers to be brotherhood — \"The believers are but brothers\" (Surah Al-Hujurat 49:10). This declaration establishes a new social bond based on faith that transcends blood ties, where people of different lineages, tribes, or nations are regarded as brothers to one another. The Prophet ﷺ used a remarkable analogy to convey the depth of this brotherhood — \"You see the believers as regards their being merciful among themselves and showing love among themselves and being kind, resembling one body, so that, if any part of the body is not well then the whole body shares the sleeplessness and fever with it\" (Sahih al-Bukhari 6011). This analogy shows that in genuine Muslim brotherhood, one person's suffering should be felt by the entire community, not merely a formal relationship. The Prophet ﷺ gave further clear guidance on the practical application of this brotherhood — \"A Muslim is the brother of a Muslim; he does not wrong him and does not abandon him\" (Sahih al-Bukhari 2442). This hadith speaks of two specific duties — not to wrong another Muslim oneself, and not to leave them alone when in trouble. These two principles form the foundation of mutual cooperation and solidarity in Muslim society.", "lessons": ["The Qur'an directly declares believers to be brothers — a bond based on faith that transcends blood ties", "The mutual relationship of believers is compared to a single body, where everyone feels one person's suffering", "A Muslim's duty is not to wrong another Muslim and not to abandon them in trouble", "The Qur'an instructs making settlement when a dispute arises between brothers"], "practice": ["Stand by your Muslim brothers and sisters in times of trouble and assist them when needed", "Take the initiative to reconcile, or help reconcile, when you see a dispute between two Muslims", "Completely refrain from wronging or deceiving another Muslim"]}, "ar": {"title": "الأخوة الإسلامية", "summary": "يعلن القرآن أن المؤمنين إخوة لبعضهم البعض، وشبّه النبي ﷺ العلاقة المتبادلة بين المؤمنين بجسد واحد. يعرض هذا المقال أهمية الأخوة الإسلامية في ضوء القرآن وصحيح البخاري.", "intro": "لا تقوم الأخوة الإسلامية على رابطة الدم بل على رابطة الإيمان — التي تحوّل الأمة الإسلامية إلى أسرة موحدة. يناقش هذا المقال هذا الأمر في ضوء القرآن والحديث.", "quranNote": "سورة الحجرات ٤٩:١٠ — «إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ فَأَصْلِحُوا بَيْنَ أَخَوَيْكُمْ وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُرْحَمُونَ».", "explanation": "يعلن القرآن مباشرة أن العلاقة بين المؤمنين هي أخوة — «إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ» (سورة الحجرات ٤٩:١٠). يؤسس هذا الإعلان رابطة اجتماعية جديدة قائمة على الإيمان تتجاوز روابط الدم، حيث يُعتبر أناس من أنساب وقبائل وأمم مختلفة إخوة لبعضهم البعض. استخدم النبي ﷺ تشبيهًا رائعًا لنقل عمق هذه الأخوة — «ترى المؤمنين في تراحمهم وتوادهم وتعاطفهم كمثل الجسد الواحد، إذا اشتكى منه عضو تداعى له سائر الجسد بالسهر والحمى» (صحيح البخاري ٦٠١١). يُظهر هذا التشبيه أنه في الأخوة الإسلامية الحقيقية، ينبغي أن يشعر المجتمع بأكمله بمعاناة شخص واحد، لا أن تكون مجرد علاقة شكلية. قدم النبي ﷺ توجيهًا أوضح بشأن التطبيق العملي لهذه الأخوة — «المسلم أخو المسلم، لا يظلمه ولا يخذله» (صحيح البخاري ٢٤٤٢). يتحدث هذا الحديث عن واجبين محددين — ألا يظلم المرء مسلمًا آخر بنفسه، وألا يتركه وحيدًا عند الشدة. يشكل هذان المبدآن أساس التعاون المتبادل والتضامن في المجتمع المسلم.", "lessons": ["يعلن القرآن مباشرة أن المؤمنين إخوة — رابطة قائمة على الإيمان تتجاوز روابط الدم", "تُشبَّه العلاقة المتبادلة بين المؤمنين بجسد واحد، حيث يشعر الجميع بمعاناة شخص واحد", "واجب المسلم ألا يظلم مسلمًا آخر وألا يتخلى عنه عند الشدة", "يأمر القرآن بالإصلاح عند نشوء خلاف بين الإخوة"], "practice": ["قف بجانب إخوانك وأخواتك المسلمين وقت الشدة وساعدهم عند الحاجة", "بادر بالإصلاح، أو ساعد فيه، عندما ترى خلافًا بين مسلمين", "امتنع تمامًا عن ظلم أو خداع مسلم آخر"]}}, "daily-sleep-wake": {"en": {"title": "Practices Before and After Sleep", "summary": "The Prophet ﷺ recited specific supplications before sleeping and after waking, establishing a profound spiritual connection between sleep and death, waking and life. This article presents these practices in light of Sahih al-Bukhari.", "intro": "Sleeping and waking form a natural daily cycle, and Islam teaches filling even these ordinary moments with remembrance of Allah. This article discusses this practice in light of a hadith narrated by Hudhaifa (RA). For the full verified Arabic text and pronunciation, see the verified duas from Hisn al-Muslim in the 'Related Dua' section below.", "explanation": "The Prophet ﷺ compared sleep to a temporary death and recited specific supplications before and after it, carrying deep meaning for a believer's outlook on life. Hudhaifa (RA) narrates that the Prophet ﷺ, when going to sleep, would say, \"O Allah, in Your name I die and I live\" (Sahih al-Bukhari 6324). This supplication treats sleep as a kind of minor death — from which waking is not guaranteed — so surrendering oneself in Allah's name before sleep is an important spiritual habit for a believer. And upon waking from sleep, he would say, \"All praise is for Allah, who gave us life after having caused us to die, and unto Him is the resurrection\" — this supplication portrays each new day as a small form of resurrection, keeping gratitude and awareness of Allah alive. Together, these two supplications turn the daily cycle of sleeping and waking into a continuous practice of dependence on and gratitude toward Allah.", "lessons": ["By comparing sleep to a minor death, the Prophet ﷺ taught surrender to Allah before it", "Comparing each morning's waking to resurrection cultivates a habit of expressing gratitude", "It is possible to connect even ordinary daily activities to the remembrance of Allah", "The sleep and waking supplications keep a believer aware of the true owner of life and death"], "practice": ["Build the habit of reciting the supplication narrated by Hudhaifa (RA) before going to sleep", "Say Alhamdulillah as your first act upon waking, expressing gratitude to Allah", "See the fully verified supplications related to sleep and waking from Hisn al-Muslim in the 'Related Dua' section below, and memorize them"]}, "ar": {"title": "أذكار النوم والاستيقاظ", "summary": "كان النبي ﷺ يتلو أدعية محددة قبل النوم وبعد الاستيقاظ، مؤسسًا صلة روحية عميقة بين النوم والموت، والاستيقاظ والحياة. يعرض هذا المقال هذه الممارسات في ضوء صحيح البخاري.", "intro": "يشكل النوم والاستيقاظ دورة يومية طبيعية، ويعلّم الإسلام ملء حتى هذه اللحظات العادية بذكر الله. يناقش هذا المقال هذه الممارسة في ضوء حديث رواه حذيفة رضي الله عنه. للنص العربي الكامل الموثق والنطق، راجع الأدعية الموثقة من حصن المسلم في قسم «الدعاء ذو الصلة» أدناه.", "explanation": "شبّه النبي ﷺ النوم بموت مؤقت وتلا أدعية محددة قبله وبعده، تحمل معنى عميقًا في نظرة المؤمن للحياة. روى حذيفة رضي الله عنه أن النبي ﷺ كان إذا أراد أن ينام قال: «باسمك اللهم أموت وأحيا» (صحيح البخاري ٦٣٢٤). يعامل هذا الدعاء النوم كنوع من الموت الصغير — الذي لا يُضمن الاستيقاظ منه — لذا فإن الاستسلام لله باسمه قبل النوم عادة روحية مهمة للمؤمن. وعند استيقاظه من النوم كان يقول: «الحمد لله الذي أحيانا بعد ما أماتنا وإليه النشور» — يصور هذا الدعاء كل يوم جديد كشكل صغير من البعث، مما يبقي الشكر والوعي بالله حيًا. معًا، تحوّل هاتان الدعوتان الدورة اليومية للنوم والاستيقاظ إلى ممارسة مستمرة من الاعتماد على الله وشكره.", "lessons": ["بتشبيه النوم بموت صغير، علّم النبي ﷺ الاستسلام لله قبله", "تشبيه استيقاظ كل صباح بالبعث ينمّي عادة التعبير عن الشكر", "من الممكن ربط حتى الأنشطة اليومية العادية بذكر الله", "تبقي دعوتا النوم والاستيقاظ المؤمن واعيًا بالمالك الحقيقي للحياة والموت"], "practice": ["اجعل من عادتك تلاوة الدعاء الذي رواه حذيفة رضي الله عنه قبل النوم", "قل الحمد لله كأول عمل عند الاستيقاظ، معبرًا عن الشكر لله", "راجع الأدعية الموثقة بالكامل المتعلقة بالنوم والاستيقاظ من حصن المسلم في قسم «الدعاء ذو الصلة» أدناه واحفظها"]}}, "daily-eating-dua": {"en": {"title": "Duas Before and After Eating", "summary": "Saying Bismillah before eating, eating with the right hand, and eating from the portion nearest to you — the Prophet ﷺ taught these three etiquettes in a famous hadith. This article presents eating etiquette and duas in light of Sahih al-Bukhari and Sunan Abi Dawud.", "intro": "Eating is a daily necessity, but Islam has turned it into an opportunity for remembrance of Allah and expression of gratitude. This article discusses eating etiquette in light of Hadith. See the 'Related Dua' section below for the fully verified Arabic supplication.", "explanation": "A famous piece of advice from the Prophet ﷺ on eating etiquette is found in the narration of the young Umar ibn Abi Salama (RA). Since his manner of eating in childhood was not correct, the Prophet ﷺ gave him three specific instructions — \"Say Allah's name, eat with your right hand, and eat from what is nearest to you\" (Sahih al-Bukhari 5376). These three instructions together combine spirituality, physical etiquette, and social courtesy in eating. Saying Bismillah acknowledges the food as Allah's favor, eating with the right hand is a Sunnah-based practice, and eating from the nearest portion shows courtesy toward others. The Prophet ﷺ also gave clear guidance on what to do if one forgets to say Bismillah at the start. Aisha (RA) narrates that he said, upon remembering, one should say, \"Bismillahi awwalahu wa akhirahu\" — meaning, in Allah's name, for both the beginning and end of this meal (Sunan Abi Dawud 3767, graded Sahih by Al-Albani). This guidance shows that Islam provided a simple solution even for a natural human weakness like forgetfulness, making religious practice practical rather than burdensome.", "lessons": ["Saying Bismillah before eating, eating with the right hand, and eating from the nearest portion — these three etiquettes were taught together", "A simple alternative is given for saying Bismillah as soon as one remembers, if forgotten at the start", "It is possible and encouraged to incorporate remembrance of Allah into everyday activities like eating", "Teaching children eating etiquette from a young age was the Prophet's ﷺ own practice"], "practice": ["Build the habit of consciously saying Bismillah before beginning to eat", "When possible, practice eating with the right hand and from your own nearest portion", "If you forget to say Bismillah, say 'Bismillahi awwalahu wa akhirahu' as soon as you remember", "See the fully verified eating supplication from Hisn al-Muslim in the 'Related Dua' section below"]}, "ar": {"title": "أدعية قبل الطعام وبعده", "summary": "قول بسم الله قبل الأكل، والأكل باليمين، والأكل مما يلي المرء — علّم النبي ﷺ هذه الآداب الثلاثة في حديث مشهور. يعرض هذا المقال آداب الطعام والأدعية في ضوء صحيح البخاري وسنن أبي داود.", "intro": "الطعام حاجة يومية، لكن الإسلام حوّله إلى فرصة لذكر الله والتعبير عن الشكر. يناقش هذا المقال آداب الطعام في ضوء الحديث. راجع قسم «الدعاء ذو الصلة» أدناه للدعاء العربي الموثق بالكامل.", "explanation": "نجد نصيحة مشهورة من النبي ﷺ حول آداب الطعام في رواية الغلام عمر بن أبي سلمة رضي الله عنه. لما لم تكن طريقته في الأكل صحيحة في طفولته، أعطاه النبي ﷺ ثلاث تعليمات محددة — «سمِّ الله، وكل بيمينك، وكل مما يليك» (صحيح البخاري ٥٣٧٦). تجمع هذه التعليمات الثلاثة معًا بين الروحانية والأدب الجسدي والمجاملة الاجتماعية في الأكل. تقر تسمية الله بالطعام كفضل منه، والأكل باليمين ممارسة سنّية، والأكل مما يلي المرء يُظهر مجاملة تجاه الآخرين. قدم النبي ﷺ أيضًا توجيهًا واضحًا بشأن ما يجب فعله إذا نسي المرء تسمية الله في البداية. روت عائشة رضي الله عنها أنه قال، عند التذكر، ينبغي أن يقول: «بسم الله أوله وآخره» — أي باسم الله، لبداية هذا الطعام ونهايته (سنن أبي داود ٣٧٦٧، صححه الألباني). يُظهر هذا التوجيه أن الإسلام قدم حلاً بسيطًا حتى لضعف بشري طبيعي كالنسيان، مما يجعل الممارسة الدينية عملية لا مرهقة.", "lessons": ["قول بسم الله قبل الأكل، والأكل باليمين، والأكل مما يلي المرء — عُلّمت هذه الآداب الثلاثة معًا", "يُعطى بديل بسيط لقول بسم الله فور التذكر إذا نُسيت في البداية", "من الممكن والمستحب دمج ذكر الله في الأنشطة اليومية كالأكل", "تعليم الأطفال آداب الطعام منذ الصغر كان من عادة النبي ﷺ نفسه"], "practice": ["اجعل من عادتك قول بسم الله بوعي قبل بدء الأكل", "عندما يمكن، مارس الأكل باليمين ومما يليك", "إذا نسيت قول بسم الله، فقل «بسم الله أوله وآخره» فور تذكرك", "راجع دعاء الطعام الموثق بالكامل من حصن المسلم في قسم «الدعاء ذو الصلة» أدناه"]}}, "daily-leaving-home": {"en": {"title": "Practices for Leaving Home", "summary": "Hadith promises protection from Satan and guidance from Allah for those who recite a specific supplication when leaving home. This article presents this practice in light of an authentic hadith from Sunan Abi Dawud.", "intro": "Leaving home may seem like an ordinary daily moment, but the Prophet ﷺ turned even this moment into an occasion for spiritual protection. This article discusses this matter in light of a hadith narrated by Anas ibn Malik (RA).", "explanation": "In a hadith narrated by Anas ibn Malik (RA), the Prophet ﷺ mentioned the merit of a specific supplication for leaving home. He said that whoever, upon leaving home, says, \"In the name of Allah, I place my trust in Allah, there is no might and no power except with Allah\" — it will be said to him: \"You are guided, you are sufficed, and you are protected,\" and Satan will move away from him (Sunan Abi Dawud 5095, graded Sahih by Al-Albani). Three parts of this supplication are notable — first, beginning in Allah's name, which brings blessing to any undertaking; second, expressing trust (tawakkul) in Allah, which frees a person from excessive worry; and third, acknowledging the limits of one's own strength and power, entrusting everything to Allah. The reward for this supplication is also extremely comprehensive — guidance, sufficiency, and protection are all promised together. When a person leaves home for work, the market, or elsewhere, they may face various physical and spiritual risks, and this brief supplication is a simple means of gaining Allah's protection at the start of that journey.", "lessons": ["The supplication for leaving home combines three elements — Bismillah, tawakkul, and acknowledging one's own limitations", "Guidance, sufficiency, and protection are promised to whoever recites this supplication", "Hadith mentions that reciting this supplication causes Satan to withdraw", "Even an ordinary daily moment can be turned into an occasion for spiritual protection"], "practice": ["Build the habit of reciting this supplication when leaving home", "Memorize the supplication and understand its meaning, so it becomes a conscious expression of trust rather than mechanical recitation", "Teach this supplication to children from a young age, so they become accustomed to remembering Allah on their daily journeys"]}, "ar": {"title": "أذكار الخروج من المنزل", "summary": "يعد الحديث بالحماية من الشيطان وهداية من الله لمن يتلو دعاءً محددًا عند الخروج من المنزل. يعرض هذا المقال هذه الممارسة في ضوء حديث صحيح من سنن أبي داود.", "intro": "قد يبدو الخروج من المنزل لحظة يومية عادية، لكن النبي ﷺ حوّل حتى هذه اللحظة إلى مناسبة للحماية الروحية. يناقش هذا المقال هذا الأمر في ضوء حديث رواه أنس بن مالك رضي الله عنه.", "explanation": "في حديث رواه أنس بن مالك رضي الله عنه، ذكر النبي ﷺ فضل دعاء محدد للخروج من المنزل. قال إن من يقول عند خروجه من بيته: «بسم الله، توكلت على الله، ولا حول ولا قوة إلا بالله» — يُقال له: «هُديت وكُفيت ووُقيت»، ويتنحى عنه الشيطان (سنن أبي داود ٥٠٩٥، صححه الألباني). تُلاحظ ثلاثة أجزاء في هذا الدعاء — أولاً، البدء باسم الله، الذي يجلب البركة لأي عمل؛ ثانيًا، التعبير عن التوكل على الله، الذي يحرر الإنسان من القلق المفرط؛ ثالثًا، الإقرار بحدود قوة الإنسان وقدرته، وتفويض كل شيء لله. ثواب هذا الدعاء شامل للغاية أيضًا — الهداية والكفاية والحماية، ثلاثة وعود عظيمة معًا. عندما يغادر الإنسان منزله إلى العمل أو السوق أو مكان آخر، قد يواجه مخاطر جسدية وروحية متنوعة، وهذا الدعاء الموجز وسيلة بسيطة لنيل حماية الله في بداية تلك الرحلة.", "lessons": ["يجمع دعاء الخروج من المنزل بين ثلاثة عناصر — بسم الله والتوكل والإقرار بحدود النفس", "يُوعد من يتلو هذا الدعاء بالهداية والكفاية والحماية", "يذكر الحديث أن تلاوة هذا الدعاء تجعل الشيطان يتنحى", "يمكن تحويل حتى لحظة يومية عادية إلى مناسبة للحماية الروحية"], "practice": ["اجعل من عادتك تلاوة هذا الدعاء عند الخروج من المنزل", "احفظ الدعاء وافهم معناه، ليصبح تعبيرًا واعيًا عن التوكل لا تلاوة آلية", "علّم هذا الدعاء لأطفالك منذ الصغر، ليعتادوا على ذكر الله في رحلاتهم اليومية"]}}, "daily-times-of-distress": {"en": {"title": "What to Do in Times of Distress", "summary": "Through patience and specific supplications in times of trouble or hardship, Islam has shown believers a path to peace of mind. This article presents what to do in times of distress in light of the Qur'an and Sahih al-Bukhari.", "intro": "Difficulties are inevitable in life, and Islam has given specific spiritual guidance for facing these hard moments. This article discusses this matter in light of two Qur'anic verses and a hadith.", "quranNote": "Surah Al-Baqarah 2:156 — \"Who, when disaster strikes them, say, 'Indeed we belong to Allah, and indeed to Him we will return.'\"", "quran2Note": "Surah Aal-e-Imran 3:173 — \"Allah is sufficient for us, and He is the best Disposer of affairs\" — this firm declaration of the believers, faced with the fear of enemy forces, is recorded in the Qur'an.", "explanation": "Expressing complete reliance on Allah in moments of trouble and hardship is a fundamental teaching of the Qur'an. Allah says that those who, when struck by calamity, say, \"Indeed we belong to Allah, and indeed to Him we will return\" (Surah Al-Baqarah 2:156) — this declaration reminds a believer that everything belongs to Allah and must one day return to Him, which brings peace of mind in moments of hardship. In another relevant event, upon hearing news of a massive enemy force, instead of becoming afraid, the believers firmly declared, \"Allah is sufficient for us, and He is the best Disposer of affairs\" (Surah Aal-e-Imran 3:173), which is a beautiful example of trusting Allah even while facing danger. The Prophet ﷺ himself recited a specific supplication in times of distress. Ibn Abbas (RA) narrates that he would say, \"There is no god but Allah, the Mighty, the Forbearing; there is no god but Allah, Lord of the Mighty Throne; there is no god but Allah, Lord of the heavens and Lord of the earth and Lord of the Noble Throne\" (Sahih al-Bukhari 6345). This supplication repeatedly recalls Allah's oneness and His absolute power, building deep confidence in Allah's greatness within a person's heart during moments of hardship.", "lessons": ["Saying 'Inna lillahi wa inna ilayhi raji'un' upon facing hardship is a Qur'anic instruction", "Complete reliance on Allah ('Hasbunallahu wa ni'mal wakeel') provides mental strength in times of trouble", "The Prophet ﷺ recited a specific supplication in times of distress recalling Allah's oneness and greatness", "Patience and reliance on Allah in facing hardship are a central aspect of the Islamic outlook on life"], "practice": ["Build the habit of saying 'Inna lillahi wa inna ilayhi raji'un' in moments of hardship or trouble", "In difficult situations, recite 'Hasbunallahu wa ni'mal wakeel' and place your trust in Allah", "Memorize the supplication for hardship narrated by Ibn Abbas (RA) and recite it when needed", "See the fully verified supplications related to distress from Hisn al-Muslim in the 'Related Dua' section below"]}, "ar": {"title": "ما يُفعل وقت الشدة", "summary": "من خلال الصبر وأدعية محددة في أوقات المتاعب أو الشدائد، أظهر الإسلام للمؤمنين طريقًا لراحة البال. يعرض هذا المقال ما يُفعل وقت الشدة في ضوء القرآن وصحيح البخاري.", "intro": "المصاعب حتمية في الحياة، وقدم الإسلام توجيهًا روحيًا محددًا لمواجهة هذه اللحظات الصعبة. يناقش هذا المقال هذا الأمر في ضوء آيتين قرآنيتين وحديث.", "quranNote": "سورة البقرة ٢:١٥٦ — «الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ».", "quran2Note": "سورة آل عمران ٣:١٧٣ — «حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ» — هذا الإعلان الحازم من المؤمنين، في مواجهة الخوف من قوات العدو، مسجل في القرآن.", "explanation": "التعبير عن الاعتماد الكامل على الله في لحظات المتاعب والشدائد تعليم أساسي في القرآن. يقول الله إن من يقولون عند إصابتهم بمصيبة: «إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ» (سورة البقرة ٢:١٥٦) — يذكّر هذا الإعلان المؤمن بأن كل شيء ملك لله ويجب أن يعود إليه يومًا ما، مما يجلب راحة البال في لحظات الشدة. في حادثة أخرى ذات صلة، عند سماع خبر قوة عدو ضخمة، بدلاً من الخوف، أعلن المؤمنون بحزم: «حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ» (سورة آل عمران ٣:١٧٣)، وهو مثال رائع على الثقة بالله حتى في مواجهة الخطر. تلا النبي ﷺ نفسه دعاءً محددًا في أوقات الشدة. روى ابن عباس رضي الله عنهما أنه كان يقول: «لا إله إلا الله العظيم الحليم، لا إله إلا الله رب العرش العظيم، لا إله إلا الله رب السماوات ورب الأرض ورب العرش الكريم» (صحيح البخاري ٦٣٤٥). يستذكر هذا الدعاء مرارًا وحدانية الله وقدرته المطلقة، مما يبني ثقة عميقة بعظمة الله في قلب الإنسان خلال لحظات الشدة.", "lessons": ["قول «إنا لله وإنا إليه راجعون» عند مواجهة الشدة توجيه قرآني", "الاعتماد الكامل على الله («حسبنا الله ونعم الوكيل») يوفر قوة نفسية وقت المتاعب", "تلا النبي ﷺ دعاءً محددًا وقت الشدة يستذكر وحدانية الله وعظمته", "الصبر والاعتماد على الله في مواجهة الشدائد جانب مركزي من النظرة الإسلامية للحياة"], "practice": ["اجعل من عادتك قول «إنا لله وإنا إليه راجعون» في لحظات الشدة أو المتاعب", "في المواقف الصعبة، اتلُ «حسبنا الله ونعم الوكيل» وتوكل على الله", "احفظ دعاء الشدة الذي رواه ابن عباس رضي الله عنهما واتله عند الحاجة", "راجع الأدعية الموثقة بالكامل المتعلقة بالشدة من حصن المسلم في قسم «الدعاء ذو الصلة» أدناه"]}}, "dhikr-istighfar": {"en": {"title": "The Virtue of Istighfar", "summary": "Despite being sinless, the Prophet ﷺ sought forgiveness (istighfar) more than seventy times a day. In the Qur'an, Nuh (AS) promised his people rain, wealth, and children through istighfar. This article presents the virtue of istighfar in light of the Qur'an and Sahih al-Bukhari.", "intro": "Istighfar is not merely remorse for sin, but a regular spiritual practice of renewing one's relationship with Allah. This article discusses this matter in light of the Qur'an and Hadith.", "quranNote": "Surah Nuh 71:10-12 — Nuh (AS) said to his people, \"Ask forgiveness of your Lord. Indeed, He is ever a Perpetual Forgiver. He will send [rain from] the sky upon you in [continuing] showers and give you increase in wealth and children and provide for you gardens and provide for you rivers.\"", "explanation": "An important part of Nuh's (AS) mission in the Qur'an was calling his people to istighfar. He said, \"Ask forgiveness of your Lord. Indeed, He is ever a Perpetual Forgiver. He will send [rain from] the sky upon you in [continuing] showers and give you increase in wealth and children and provide for you gardens and provide for you rivers\" (Surah Nuh 71:10-12). These verses show that istighfar does not bring only spiritual purity, but can also be a means of worldly well-being — abundance of rain, wealth, and children is promised in this verse. The Prophet ﷺ, who was sinless (ma'sum) and whose past and future sins were, as mentioned in the Qur'an, already forgiven, himself regularly practiced istighfar. Abu Huraira (RA) narrates that he said, \"By Allah, I seek forgiveness from Allah and turn to Him in repentance more than seventy times a day\" (Sahih al-Bukhari 6307). This hadith proves that istighfar should be a regular spiritual practice for every believer, not just for sinners — it is a means of humility before Allah, gratitude, and continuous renewal of one's relationship with Him.", "lessons": ["The Qur'an suggests that istighfar can be a means of worldly well-being, not only spiritual purity", "The Prophet ﷺ, despite being sinless, sought forgiveness more than seventy times a day — an exemplary practice", "Istighfar should be a regular habit, not just a reaction after major sins", "Nuh (AS) presented istighfar as a central message in his mission"], "practice": ["Build the habit of regularly saying 'Astaghfirullah' every day", "Whenever you notice a mistake or negligence during the day, seek forgiveness immediately", "Connect istighfar not just to the words spoken but to genuine remorse and a resolve to improve"]}, "ar": {"title": "فضل الاستغفار", "summary": "رغم كونه معصومًا، كان النبي ﷺ يستغفر أكثر من سبعين مرة في اليوم. في القرآن، وعد نوح عليه السلام قومه بالمطر والمال والأولاد من خلال الاستغفار. يعرض هذا المقال فضل الاستغفار في ضوء القرآن وصحيح البخاري.", "intro": "الاستغفار ليس مجرد ندم على الذنب، بل ممارسة روحية منتظمة لتجديد العلاقة مع الله. يناقش هذا المقال هذا الأمر في ضوء القرآن والحديث.", "quranNote": "سورة نوح ٧١:١٠-١٢ — قال نوح عليه السلام لقومه: «فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا * يُرْسِلِ السَّمَاءَ عَلَيْكُم مِّدْرَارًا * وَيُمْدِدْكُمْ بِأَمْوَالٍ وَبَنِينَ وَيَجْعَل لَّكُمْ جَنَّاتٍ وَيَجْعَل لَّكُمْ أَنْهَارًا».", "explanation": "كان جزء مهم من رسالة نوح عليه السلام في القرآن دعوة قومه إلى الاستغفار. قال: «اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا يُرْسِلِ السَّمَاءَ عَلَيْكُم مِّدْرَارًا وَيُمْدِدْكُمْ بِأَمْوَالٍ وَبَنِينَ وَيَجْعَل لَّكُمْ جَنَّاتٍ وَيَجْعَل لَّكُمْ أَنْهَارًا» (سورة نوح ٧١:١٠-١٢). تُظهر هذه الآيات أن الاستغفار لا يجلب فقط الطهارة الروحية، بل قد يكون أيضًا وسيلة للرخاء الدنيوي — وُعد في هذه الآية بوفرة المطر والمال والأولاد. النبي ﷺ، الذي كان معصومًا وغُفرت ذنوبه الماضية والمستقبلة كما ورد في القرآن، كان هو نفسه يمارس الاستغفار بانتظام. روى أبو هريرة رضي الله عنه أنه قال: «والله إني لأستغفر الله وأتوب إليه في اليوم أكثر من سبعين مرة» (صحيح البخاري ٦٣٠٧). يثبت هذا الحديث أن الاستغفار ينبغي أن يكون ممارسة روحية منتظمة لكل مؤمن، وليس فقط للمذنبين — إنه وسيلة للتواضع أمام الله والشكر والتجديد المستمر للعلاقة معه.", "lessons": ["يشير القرآن إلى أن الاستغفار قد يكون وسيلة للرخاء الدنيوي، وليس فقط الطهارة الروحية", "استغفر النبي ﷺ، رغم كونه معصومًا، أكثر من سبعين مرة يوميًا — ممارسة مثالية", "ينبغي أن يكون الاستغفار عادة منتظمة، لا مجرد رد فعل بعد الذنوب الكبيرة", "قدّم نوح عليه السلام الاستغفار كرسالة مركزية في دعوته"], "practice": ["اجعل من عادتك قول «أستغفر الله» بانتظام كل يوم", "كلما لاحظت خطأ أو تقصيرًا خلال اليوم، استغفر فورًا", "اربط الاستغفار ليس فقط بالكلمات المنطوقة بل بالندم الحقيقي والعزم على التحسن"]}}, "dhikr-durud": {"en": {"title": "The Importance of Sending Blessings (Durud)", "summary": "Allah and His angels send blessings upon the Prophet ﷺ, and the Qur'an instructs believers to do the same. This article presents the importance of sending blessings (durud/salawat) in light of the Qur'an and Jami' at-Tirmidhi.", "intro": "Sending blessings upon the Prophet ﷺ is a direct means for a Muslim to express love for him, an instruction given by Allah Himself in the Qur'an. This article discusses this matter.", "quranNote": "Surah Al-Ahzab 33:56 — \"Indeed, Allah confers blessing upon the Prophet, and His angels [ask Him to do so]. O you who have believed, ask [Allah to confer] blessing upon him and ask [Allah to grant him] peace.\"", "explanation": "In a highly significant verse of Surah Al-Ahzab, Allah informs us that He Himself and His angels send blessings upon the Prophet ﷺ, and then instructs believers to do the same — \"Indeed, Allah confers blessing upon the Prophet, and His angels [ask Him to do so]. O you who have believed, ask [Allah to confer] blessing upon him\" (Surah Al-Ahzab 33:56). The structure of this verse is highly significant — where Allah Himself and His angels are engaged in this act, believers are also called to participate, which extraordinarily highlights the importance and honor of sending blessings. The Prophet ﷺ himself gave a clear promise regarding the reward for sending blessings. Abu Huraira (RA) narrates that he said, \"Whoever sends blessings upon me once, Allah sends ten blessings upon him\" (Jami' at-Tirmidhi 485, graded Sahih). This hadith shows how abundant the reward for sending blessings is — a single act rewarded tenfold. Sending blessings is not merely a verbal habit, but a symbolic expression of love, gratitude, and allegiance to the Prophet's ﷺ teaching.", "lessons": ["Allah and His angels themselves send blessings upon the Prophet ﷺ, indicating the extraordinary status of this practice", "Hadith promises that Allah sends ten blessings in return for a single blessing sent", "Sending blessings is a direct and simple means of expressing love for the Prophet ﷺ", "The instruction to send blessings in the Qur'an comes directly from Allah, which further reinforces its importance"], "practice": ["Build the habit of regularly sending blessings upon the Prophet ﷺ every day, especially more on Fridays", "Send blessings whenever the Prophet's ﷺ name is spoken or written", "Build the habit of sending blessings at the beginning and end of your supplications, which is considered a means of having them accepted"]}, "ar": {"title": "أهمية الصلاة على النبي", "summary": "يصلي الله وملائكته على النبي ﷺ، ويأمر القرآن المؤمنين بفعل الشيء نفسه. يعرض هذا المقال أهمية الصلاة على النبي في ضوء القرآن وجامع الترمذي.", "intro": "الصلاة على النبي ﷺ وسيلة مباشرة للمسلم للتعبير عن حبه له، وهو أمر من الله نفسه في القرآن. يناقش هذا المقال هذا الأمر.", "quranNote": "سورة الأحزاب ٣٣:٥٦ — «إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا».", "explanation": "في آية بالغة الأهمية من سورة الأحزاب، يخبرنا الله أنه هو نفسه وملائكته يصلّون على النبي ﷺ، ثم يأمر المؤمنين بفعل الشيء نفسه — «إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ» (سورة الأحزاب ٣٣:٥٦). تركيب هذه الآية بالغ الأهمية — فحيث ينخرط الله نفسه وملائكته في هذا العمل، يُدعى المؤمنون أيضًا للمشاركة فيه، مما يبرز بشكل استثنائي أهمية الصلاة على النبي وشرفها. قدم النبي ﷺ نفسه وعدًا واضحًا بشأن ثواب الصلاة عليه. روى أبو هريرة رضي الله عنه أنه قال: «من صلى عليّ واحدة صلى الله عليه عشرًا» (جامع الترمذي ٤٨٥، صحيح). يُظهر هذا الحديث مدى وفرة ثواب الصلاة على النبي — عمل واحد يُكافأ عشرة أضعاف. الصلاة على النبي ليست مجرد عادة لفظية، بل تعبير رمزي عن الحب والامتنان والولاء لتعليم النبي ﷺ.", "lessons": ["يصلي الله وملائكته أنفسهم على النبي ﷺ، مما يدل على المكانة الاستثنائية لهذه الممارسة", "يعد الحديث بأن الله يصلي عشر مرات مقابل صلاة واحدة", "الصلاة على النبي وسيلة مباشرة وبسيطة للتعبير عن الحب له", "أمر الصلاة عليه في القرآن يأتي مباشرة من الله، مما يعزز أهميته أكثر"], "practice": ["اجعل من عادتك الصلاة على النبي ﷺ بانتظام كل يوم، خاصة الإكثار منها يوم الجمعة", "صلِّ على النبي ﷺ كلما ذُكر اسمه أو كُتب", "اجعل من عادتك الصلاة عليه في بداية دعائك ونهايته، إذ يُعتبر ذلك وسيلة لقبول الدعاء"]}}, "dhikr-tasbih": {"en": {"title": "Tasbih and Its Virtue", "summary": "The Prophet ﷺ said there are two phrases light on the tongue, heavy on the scale, and beloved to the Most Merciful — \"Subhan Allah wa bihamdihi, Subhan Allah al-Azim.\" This article presents the virtue of tasbih in light of Sahih al-Bukhari.", "intro": "Tasbih, or declaring Allah's glory, is a practice that, though simple, carries an immense reward. This article discusses this matter in light of two hadiths from Sahih al-Bukhari.", "explanation": "The Prophet ﷺ gave an extremely encouraging promise regarding the reward for tasbih in two important hadiths. In the first, he said, \"Whoever says 'Subhan Allah wa bihamdihi' one hundred times a day will be forgiven all his sins even if they were as much as the foam of the sea\" (Sahih al-Bukhari 6405). This hadith gives an extremely comprehensive promise of sin forgiveness through tasbih — using the image of sea foam, it conveys that no matter how vast one's sins, regular recitation of this tasbih can lead to their forgiveness. In the second hadith, the Prophet ﷺ highlights a different dimension of tasbih's importance — \"There are two phrases light on the tongue, heavy on the scale, and beloved to the Most Merciful — Subhan Allah wa bihamdihi, Subhan Allah al-Azim\" (Sahih al-Bukhari 6406). A remarkable aspect of this hadith is the contrast it draws between the ease of utterance and the magnitude of the reward — it is extremely easy to say just a few words, yet on the Day of Judgment their weight on the scale will be very heavy. Together, these two hadiths present tasbih as an easily accessible yet immensely valuable practice for a believer's daily life.", "lessons": ["Hadith promises that even vast sins may be forgiven by saying 'Subhan Allah wa bihamdihi' one hundred times a day", "Though the words of tasbih are easy to utter, they will be very heavy on the scale on the Day of Judgment", "Hadith clearly states this practice is highly beloved to Allah", "Even a simple, brief practice can bring immense reward when done with sufficient sincerity and regularity"], "practice": ["Build the habit of reciting 'Subhan Allah wa bihamdihi' one hundred times regularly every day", "Use idle time or moments of waiting to recite tasbih", "You may use the digital tasbih counter tool below to keep track"]}, "ar": {"title": "التسبيح وفضله", "summary": "قال النبي ﷺ إن كلمتين خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن — «سبحان الله وبحمده، سبحان الله العظيم». يعرض هذا المقال فضل التسبيح في ضوء صحيح البخاري.", "intro": "التسبيح، أو إعلان تنزيه الله، ممارسة بسيطة لكن ثوابها هائل. يناقش هذا المقال هذا الأمر في ضوء حديثين من صحيح البخاري.", "explanation": "قدم النبي ﷺ وعدًا مشجعًا للغاية بشأن ثواب التسبيح في حديثين مهمين. في الأول، قال: «من قال سبحان الله وبحمده في يوم مائة مرة حُطت خطاياه وإن كانت مثل زبد البحر» (صحيح البخاري ٦٤٠٥). يقدم هذا الحديث وعدًا شاملاً للغاية بمغفرة الذنوب من خلال التسبيح — مستخدمًا صورة زبد البحر، ينقل أنه مهما كانت الذنوب كبيرة، فإن التلاوة المنتظمة لهذا التسبيح قد تؤدي إلى مغفرتها. في الحديث الثاني، يبرز النبي ﷺ بعدًا مختلفًا لأهمية التسبيح — «كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن: سبحان الله وبحمده، سبحان الله العظيم» (صحيح البخاري ٦٤٠٦). جانب رائع من هذا الحديث هو التباين الذي يرسمه بين سهولة النطق وضخامة الثواب — من السهل للغاية قول بضع كلمات فقط، لكن يوم القيامة سيكون وزنها في الميزان ثقيلاً جدًا. معًا، يقدم هذان الحديثان التسبيح كممارسة سهلة المنال لكن ذات قيمة هائلة في الحياة اليومية للمؤمن.", "lessons": ["يعد الحديث بأن حتى الذنوب الكثيرة قد تُغفر بقول «سبحان الله وبحمده» مائة مرة يوميًا", "رغم سهولة نطق كلمات التسبيح، ستكون ثقيلة جدًا في الميزان يوم القيامة", "يذكر الحديث صراحة أن هذه الممارسة محبوبة جدًا عند الله", "حتى الممارسة البسيطة والقصيرة يمكن أن تجلب ثوابًا هائلاً إذا أُديت بإخلاص وانتظام كافيين"], "practice": ["اجعل من عادتك تلاوة «سبحان الله وبحمده» مائة مرة بانتظام كل يوم", "استغل وقت الفراغ أو لحظات الانتظار لتلاوة التسبيح", "يمكنك استخدام أداة عداد التسبيح الرقمي أدناه لتتبع العدد"]}}, "dhikr-rizq-dua": {"en": {"title": "Dua for Sustenance (Rizq)", "summary": "Fear of Allah and trust in Him is a Qur'anic promise of abundant provision. The Prophet ﷺ said that with genuine trust, Allah would provide sustenance as He provides for birds. This article presents the correct outlook on dua and effort for sustenance in light of the Qur'an and Jami' at-Tirmidhi.", "intro": "Unverified or baseless 'special duas for rizq' are often seen circulating on social media. This article presents the Islamic outlook on sustenance based only on matters proven from the Qur'an and authentic sources.", "quranNote": "Surah At-Talaq 65:2-3 — \"And whoever fears Allah - He will make for him a way out and will provide for him from where he does not expect. And whoever relies upon Allah - then He is sufficient for him. Indeed, Allah will accomplish His purpose. Allah has already set for everything a [decreed] extent.\"", "explanation": "Worrying about sustenance is a natural human feeling, but the Qur'an provides a specific and reassuring outlook on this matter. Allah says, \"Whoever fears Allah - He will make for him a way out and will provide for him from where he does not expect\" (Surah At-Talaq 65:2-3). This verse presents taqwa (fear of Allah) and tawakkul (trust in Him) as the core conditions for receiving sustenance, not any particular incantation or special ritual. The Prophet ﷺ explained the essence of this verse through an easily understandable analogy. Umar ibn al-Khattab (RA) narrates that he said, \"If you were to rely upon Allah with the required reliance, He would provide for you just as He provides for the birds — they go out in the morning empty and return in the evening full\" (Jami' at-Tirmidhi 2344, Hasan Sahih). Notably, in this hadith, the birds do not sit at home, but go out in the morning — meaning tawakkul does not mean abandoning effort, but rather making proper effort while leaving the outcome entirely to Allah. It should be noted that many so-called 'special duas for rizq' circulating on social media are, in fact, not proven from any authentic hadith source; the proven path for increasing sustenance from the Qur'an and authentic hadith is taqwa, tawakkul, istighfar (as mentioned in Surah Nuh), and proper effort through lawful means.", "lessons": ["The Qur'anic conditions for receiving sustenance are taqwa and tawakkul, not any particular incantation", "The bird analogy shows that tawakkul does not mean abandoning effort, but leaving the outcome to Allah after making an effort", "Allah sometimes provides sustenance from sources a person could never imagine", "It is important to be wary of baseless 'special duas for rizq' circulating on social media and to follow only practices grounded in authentic sources"], "practice": ["Continue proper hard work and effort for halal earnings, rather than relying on dua alone", "Practice regular istighfar, as this too is mentioned in the Qur'an as a cause of increased sustenance", "Before sharing or following any 'special practice for rizq,' verify whether it is proven from an authentic hadith source"]}, "ar": {"title": "دعاء الرزق", "summary": "تقوى الله والتوكل عليه وعد قرآني بسعة الرزق. قال النبي ﷺ إن التوكل الحقيقي يجعل الله يرزق العبد كما يرزق الطير. يعرض هذا المقال النظرة الصحيحة للدعاء والسعي في طلب الرزق في ضوء القرآن وجامع الترمذي.", "intro": "كثيرًا ما تُتداول على وسائل التواصل الاجتماعي «أدعية رزق خاصة» غير موثقة أو لا أساس لها. يعرض هذا المقال النظرة الإسلامية للرزق مبنية فقط على ما ثبت من القرآن والمصادر الصحيحة.", "quranNote": "سورة الطلاق ٦٥:٢-٣ — «وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ قَدْ جَعَلَ اللَّهُ لِكُلِّ شَيْءٍ قَدْرًا».", "explanation": "القلق بشأن الرزق شعور إنساني طبيعي، لكن القرآن يقدم نظرة محددة ومطمئنة في هذا الأمر. يقول الله: «وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ» (سورة الطلاق ٦٥:٢-٣). تقدم هذه الآية التقوى والتوكل على الله كشرطين أساسيين لنيل الرزق، لا أي رقية معينة أو طقس خاص. شرح النبي ﷺ جوهر هذه الآية من خلال تشبيه سهل الفهم. روى عمر بن الخطاب رضي الله عنه أنه قال: «لو أنكم كنتم تتوكلون على الله حق توكله لرزقكم كما يرزق الطير، تغدو خماصًا وتروح بطانًا» (جامع الترمذي ٢٣٤٤، حسن صحيح). من اللافت أن الطيور في هذا الحديث لا تجلس في بيوتها، بل تخرج صباحًا — أي أن التوكل لا يعني ترك السعي، بل بذل السعي المناسب مع ترك النتيجة كليًا لله. يجدر بالذكر أن كثيرًا مما يُسمى «أدعية رزق خاصة» المتداولة على وسائل التواصل الاجتماعي غير ثابتة في الواقع من أي مصدر حديثي صحيح؛ الطريق الثابت من القرآن والحديث الصحيح لزيادة الرزق هو التقوى والتوكل والاستغفار (كما ورد في سورة نوح) والسعي المناسب بالطرق المشروعة.", "lessons": ["شروط نيل الرزق القرآنية هي التقوى والتوكل، لا أي رقية معينة", "يُظهر تشبيه الطير أن التوكل لا يعني ترك السعي، بل ترك النتيجة لله بعد بذل الجهد", "يرزق الله أحيانًا من مصادر لا يتخيلها الإنسان أبدًا", "من المهم الحذر من «أدعية الرزق الخاصة» غير الموثقة المتداولة على وسائل التواصل الاجتماعي واتباع الممارسات المستندة إلى مصادر صحيحة فقط"], "practice": ["واصل العمل الجاد والسعي المناسب لكسب حلال، بدلاً من الاعتماد على الدعاء وحده", "مارس الاستغفار بانتظام، فهذا أيضًا مذكور في القرآن كسبب لزيادة الرزق", "قبل مشاركة أو اتباع أي «عمل خاص للرزق»، تحقق مما إذا كان ثابتًا من مصدر حديثي صحيح"]}}};
const I18N_PROPHETS = {"1": {"en": {"role": "The First Human and First Prophet", "shortIntro": "The forefather of humanity and the first prophet, whom Allah created with His own hand from clay and breathed His spirit into.", "majorEvents": ["Creation and the angels' prostration (2:30-34)", "Taught the names of all things by Allah (2:31)", "Approached the forbidden tree and repented (7:19-23)", "Received Allah's forgiveness and descended to earth (2:37)"], "lessons": ["Turn back to Allah quickly in repentance after a mistake", "Allah's forgiveness is limitless — never despair", "Beware of Satan's temptation", "Knowledge is an honour granted by Allah"], "biography": "According to the Quran, Allah created Adam (AS) from clay and breathed His spirit into him, then commanded the angels to prostrate before him; Iblis refused out of arrogance. Allah taught Adam (AS) the names of all things, which is mentioned as a sign of his honour.\n\nDespite being told not to approach the forbidden tree in Paradise, he and his wife erred due to Satan's temptation. They then repented and sought Allah's forgiveness, and Allah forgave them. They were then sent to earth, from where humanity began."}, "ar": {"role": "أول إنسان وأول نبي", "shortIntro": "أبو البشرية وأول الأنبياء، خلقه الله بيده من طين ونفخ فيه من روحه.", "majorEvents": ["الخلق وسجود الملائكة (٢:٣٠-٣٤)", "تعلّم الأسماء كلها من الله (٢:٣١)", "الاقتراب من الشجرة المحرّمة والتوبة (٧:١٩-٢٣)", "نيل مغفرة الله والهبوط إلى الأرض (٢:٣٧)"], "lessons": ["الإسراع بالتوبة إلى الله عند الخطأ", "مغفرة الله لا حدود لها — لا يأس", "الحذر من وسوسة الشيطان", "العلم شرف يهبه الله"], "biography": "بحسب القرآن، خلق الله آدم عليه السلام من طين ونفخ فيه من روحه، ثم أمر الملائكة بالسجود له؛ فأبى إبليس تكبرًا. وعلّم الله آدم الأسماء كلها، وهو ما يُذكر كدليل على مكانته.\n\nورغم النهي عن الاقتراب من الشجرة المحرّمة في الجنة، أخطأ هو وزوجه بوسوسة الشيطان. ثم تابا واستغفرا الله، فتاب الله عليهما. ثم أُهبطا إلى الأرض، ومنها بدأت البشرية."}}, "2": {"en": {"role": "A Truthful Prophet of High Station", "shortIntro": "A truthful and patient prophet mentioned briefly in the Quran, whom Allah raised to a lofty station.", "majorEvents": ["Recognised in the Quran as a man of truth (19:56)", "Raised by Allah to a lofty station (19:57)", "Mentioned among the patient ones (21:85)"], "lessons": ["Honesty and truthfulness raise one's standing with Allah", "Patience is a quality of high honour"], "biography": "The Quran describes Idris (AS) as truthful and a prophet, and states that Allah raised him to a lofty station. He is also counted among the patient ones.\n\nNo specific detail about the events of his life is given in the Quran, so no speculative information has been added here."}, "ar": {"role": "نبي صدّيق رفيع المكانة", "shortIntro": "نبي صادق صابر ورد ذكره في القرآن بإيجاز، رفعه الله مكانًا عليًا.", "majorEvents": ["وصفه القرآن بالصدّيقية (١٩:٥٦)", "رفعه الله مكانًا عليًا (١٩:٥٧)", "ذُكر بين الصابرين (٢١:٨٥)"], "lessons": ["الصدق والأمانة يرفعان المكانة عند الله", "الصبر خصلة رفيعة"], "biography": "يصف القرآن إدريس عليه السلام بأنه صدّيق ونبي، ويذكر أن الله رفعه مكانًا عليًا. كما أنه معدود من الصابرين.\n\nولا توجد في القرآن تفاصيل محددة عن أحداث حياته، لذا لم تُضَف هنا أي معلومات تخمينية."}}, "3": {"en": {"role": "The Prophet of the Great Flood", "shortIntro": "One of the Ulul Azm prophets, who called his people to Tawheed for over nine hundred and fifty years.", "majorEvents": ["Called his people to Tawheed for centuries (71:5)", "Built the ark by Allah's command (11:37)", "The great flood and the deliverance of the believers (11:40-44)", "Prayed for his son, and Allah's answer (11:45-46)"], "lessons": ["Patience and steadfastness in calling to Allah", "Never lose hope even when rejected", "Complete obedience to Allah's decree", "Faith takes priority over family ties"], "biography": "Nuh (AS) called his people to worship Allah alone for a very long time, but most of them arrogantly rejected it. The Quran states that he carried out his mission of calling them for nine hundred and fifty years.\n\nEventually, by Allah's command, he built an ark. When the great flood came, those who believed with him and the designated animals were saved on the ark, while the disbelievers were drowned."}, "ar": {"role": "نبي الطوفان العظيم", "shortIntro": "أحد أولي العزم من الرسل، دعا قومه إلى التوحيد أكثر من تسعمائة وخمسين عامًا.", "majorEvents": ["دعوة قومه إلى التوحيد قرونًا طويلة (٧١:٥)", "بناء السفينة بأمر الله (١١:٣٧)", "الطوفان العظيم ونجاة المؤمنين (١١:٤٠-٤٤)", "الدعاء لابنه وجواب الله (١١:٤٥-٤٦)"], "lessons": ["الصبر والثبات في الدعوة إلى الله", "عدم اليأس رغم الرفض", "الطاعة الكاملة لقضاء الله", "الإيمان مقدَّم على الروابط الأسرية"], "biography": "دعا نوح عليه السلام قومه طويلًا إلى عبادة الله وحده، لكن أكثرهم رفض ذلك تكبرًا. وذكر القرآن أنه ظل يدعوهم تسعمائة وخمسين عامًا.\n\nوأخيرًا، بأمر الله، بنى سفينة. فلما جاء الطوفان العظيم، نجا فيها من آمن معه والأزواج المقررة من الحيوانات، بينما غرق الكافرون."}}, "4": {"en": {"role": "Prophet Sent to the People of 'Aad", "shortIntro": "A prophet sent to the people of 'Aad, who called them away from idolatry to the worship of Allah alone.", "majorEvents": ["Called the people of 'Aad to Tawheed (7:65)", "His people denied and mocked him (11:53-54)", "Punished with a devastating windstorm (69:6-7)", "The believers were saved (11:58)"], "lessons": ["Do not grow arrogant with power and wealth", "Do not ignore the warnings of the prophets", "No one is safe from Allah's punishment", "Remain steadfast in calling to the truth"], "biography": "Hud (AS) was sent to the people of 'Aad, who were proud of their strength and worshipped idols. He called them to worship Allah alone, but they rejected him, calling him a liar.\n\nBecause of their defiance, Allah sent a violent windstorm upon them which destroyed them; Hud (AS) and those who believed with him were saved."}, "ar": {"role": "النبي المرسل إلى عاد", "shortIntro": "نبي أُرسل إلى قوم عاد، دعاهم إلى ترك عبادة الأصنام وتوحيد الله.", "majorEvents": ["دعوة قوم عاد إلى التوحيد (٧:٦٥)", "تكذيب قومه واستهزاؤهم (١١:٥٣-٥٤)", "العذاب بريح صرصر عاتية (٦٩:٦-٧)", "نجاة المؤمنين (١١:٥٨)"], "lessons": ["عدم التكبر بالقوة والمال", "عدم تجاهل تحذيرات الأنبياء", "لا أحد بمأمن من عذاب الله", "الثبات على الدعوة"], "biography": "أُرسل هود عليه السلام إلى قوم عاد، الذين كانوا مغرورين بقوتهم ويعبدون الأصنام. دعاهم إلى عبادة الله وحده، فكذّبوه ورفضوه.\n\nوبسبب عصيانهم، أرسل الله عليهم ريحًا عاتية أهلكتهم؛ ونجا هود عليه السلام ومن آمن معه."}}, "5": {"en": {"role": "Prophet Sent to the People of Thamud", "shortIntro": "A prophet sent to the people of Thamud, to whom Allah gave a special she-camel as a sign.", "majorEvents": ["Calling the people of Thamud (7:73)", "The she-camel sent as a sign (7:73)", "The camel killed and the challenge (7:77)", "A terrible punishment and destruction (7:78)"], "lessons": ["Respect the signs of Allah", "The majority's decision is not always right", "Breaking a promise carries grave consequences", "Do not take the prophets' warnings lightly"], "biography": "Salih (AS) was sent to the people of Thamud and called them to Tawheed. In response to the people's demand, Allah sent a special she-camel as a sign, and they were commanded not to harm it.\n\nA group among the people killed the she-camel, and as a result a terrible blast and earthquake struck them, destroying them; Salih (AS) and the believers were saved."}, "ar": {"role": "النبي المرسل إلى ثمود", "shortIntro": "نبي أُرسل إلى قوم ثمود، منحهم الله ناقة آية خاصة.", "majorEvents": ["الدعوة إلى قوم ثمود (٧:٧٣)", "إرسال الناقة آية (٧:٧٣)", "عقر الناقة والتحدي (٧:٧٧)", "العذاب الشديد والهلاك (٧:٧٨)"], "lessons": ["احترام آيات الله", "قرار الأغلبية ليس دومًا صوابًا", "عاقبة نقض العهد وخيمة", "عدم الاستهانة بتحذيرات الأنبياء"], "biography": "أُرسل صالح عليه السلام إلى قوم ثمود ودعاهم إلى التوحيد. واستجابة لطلب القوم، أرسل الله ناقة خاصة آية، وأُمروا بألا يمسوها بسوء.\n\nفعقر طائفة من القوم الناقة، فحلّت بهم صيحة وزلزال مروع أهلكهم؛ ونجا صالح عليه السلام والمؤمنون."}}, "6": {"en": {"role": "Khalil-Allah (The Friend of Allah)", "shortIntro": "An Ulul Azm prophet and symbol of Tawheed, who stood against idol worship and rebuilt the Kaaba.", "majorEvents": ["Argued against idol worship (6:74-83)", "Thrown into the fire and saved unharmed (21:68-70)", "The vision of sacrificing Ismail and the test (37:100-107)", "Rebuilt the Kaaba (2:127)"], "lessons": ["Complete obedience and submission to Allah", "Standing for the truth with sound reasoning", "Trusting Allah even through the hardest trials", "Being ready, with one's family, to obey Allah's command"], "biography": "Ibrahim (AS) was born into an idol-worshipping society and, using reason, called his people and his father to Tawheed. Because he broke the idols, he was thrown into a fire, but by Allah's command the fire became cool and safe for him.\n\nLater, he saw in a dream that he was commanded to sacrifice his son Ismail (AS); when both father and son submitted to Allah's command, Allah replaced the sacrifice with an animal. Together with his son Ismail (AS), he rebuilt the Kaaba."}, "ar": {"role": "خليل الله", "shortIntro": "نبي من أولي العزم ورمز التوحيد، وقف في وجه عبادة الأصنام وأعاد بناء الكعبة.", "majorEvents": ["مجادلة قومه في عبادة الأصنام (٦:٧٤-٨٣)", "الإلقاء في النار والنجاة سالمًا (٢١:٦٨-٧٠)", "رؤيا ذبح إسماعيل والابتلاء (٣٧:١٠٠-١٠٧)", "إعادة بناء الكعبة (٢:١٢٧)"], "lessons": ["الطاعة والتسليم الكامل لله", "الوقوف للحق بالحجة والبرهان", "الثقة بالله في أصعب الابتلاءات", "الاستعداد مع الأسرة لطاعة أمر الله"], "biography": "وُلد إبراهيم عليه السلام في مجتمع يعبد الأصنام، فدعا قومه وأباه بالحجة إلى التوحيد. ولأنه حطّم الأصنام، أُلقي في النار، لكن الله جعلها بردًا وسلامًا عليه.\n\nثم رأى في المنام أنه يُؤمر بذبح ابنه إسماعيل؛ فلما أسلما لأمر الله، استبدل الله الذبح بذبح عظيم. وأعاد مع ابنه إسماعيل بناء الكعبة."}}, "7": {"en": {"role": "Prophet Sent to the People of Sodom", "shortIntro": "A contemporary of Ibrahim (AS), who warned a people given to indecency.", "majorEvents": ["Warned his people (7:80-81)", "Angels arrived with instructions (11:77-81)", "Left the city by night with his family (11:81)", "The town was destroyed (11:82-83)"], "lessons": ["Speak out against wrongdoing", "Obey Allah's command without delay", "Family ties do not override faith", "Keep distance from a society steeped in sin"], "biography": "Lut (AS) was sent to a people engaged in an indecency that no one before them had committed. He repeatedly warned them and called them back to righteousness, but the people rejected it.\n\nEventually, by Allah's command, the angels came to him and told him and his believing family to leave the city while it was still night. His wife stayed behind and was among those destroyed, and the town was destroyed."}, "ar": {"role": "النبي المرسل إلى قوم سدوم", "shortIntro": "معاصر لإبراهيم عليه السلام، حذّر قومًا انغمسوا فيالفاحشة.", "majorEvents": ["تحذير قومه (٧:٨٠-٨١)", "مجيء الملائكة والتوجيهات (١١:٧٧-٨١)", "مغادرة المدينة ليلًا مع أهله (١١:٨١)", "هلاك القرية (١١:٨٢-٨٣)"], "lessons": ["الجهر بإنكار المنكر", "تنفيذ أمر الله دون تأخير", "الروابط الأسرية لا تعلو على الإيمان", "التنائي عن مجتمع غارق في المعصية"], "biography": "أُرسل لوط عليه السلام إلى قوم ارتكبوا فاحشة لم يسبقهم بها أحد من العالمين. حذّرهم مرارًا ودعاهم إلى الصلاح، فرفضوا.\n\nوأخيرًا، بأمر الله، جاءته الملائكة وأمرته أن يخرج مع أهله المؤمنين ليلًا. وتخلّفت زوجته فكانت من الهالكين، ودُمّرت القرية."}}, "8": {"en": {"role": "The Prophet Who Kept His Promise", "shortIntro": "The son of Ibrahim (AS), who showed patience in the trial of sacrifice and helped his father build the Kaaba.", "majorEvents": ["Submitted with his father in the trial of sacrifice (37:102)", "Allah replaced the sacrifice with an animal (37:107)", "Built the Kaaba with his father (2:127)", "Recognised as one who kept his promise (19:54)"], "lessons": ["A child's complete submission to Allah's command", "The importance of keeping one's word", "Patience even in the hardest trial", "Obedience to one's parents"], "biography": "Ismail (AS) was the eldest son of Ibrahim (AS). The Quran describes him as patient and true to his promise — when his father told him of the dream commanding the sacrifice, he expressed complete submission to Allah's command.\n\nLater, together with his father Ibrahim (AS), he raised the foundations of the Kaaba, and Islamic tradition holds that the Prophet Muhammad ﷺ later descended from his lineage."}, "ar": {"role": "النبي الوفي بالعهد", "shortIntro": "ابن إبراهيم عليه السلام، أظهر الصبر في ابتلاء الذبح وأعان أباه في بناء الكعبة.", "majorEvents": ["التسليم مع أبيه في ابتلاء الذبح (٣٧:١٠٢)", "استبدال الذبح بذبح عظيم من الله (٣٧:١٠٧)", "بناء الكعبة مع أبيه (٢:١٢٧)", "وصفه بالوفاء بالعهد (١٩:٥٤)"], "lessons": ["تسليم الابن الكامل لأمر الله", "أهمية الوفاء بالعهد", "الصبر في أصعب الابتلاءات", "طاعة الوالدين"], "biography": "إسماعيل عليه السلام هو الابن الأكبر لإبراهيم عليه السلام. يصفه القرآن بالصبر والوفاء بالوعد — فعندما أخبره أبوه برؤيا الذبح، أظهر تسليمًا كاملًا لأمر الله.\n\nوفيما بعد، رفع مع أبيه إبراهيم قواعد الكعبة، ويرى التراث الإسلامي أن النبي محمدًا ﷺ جاء لاحقًا من نسله."}}, "9": {"en": {"role": "The Promised Son of Ibrahim (AS)", "shortIntro": "The second son of Ibrahim (AS), whose birth the angels themselves announced with glad tidings.", "majorEvents": ["Glad tidings of his birth from the angels (11:71)", "Included in the chain of prophethood (37:112-113)", "Mentioned in the Quran as righteous (6:84)"], "lessons": ["Allah's promise is always true", "The line of prophethood is part of Allah's plan"], "biography": "According to the Quran, the angels gave the wife of Ibrahim (AS) glad tidings of the birth of Ishaq (AS), and after him, of Yaqub (AS) as well. He is counted in the continuing line of prophethood and blessing.\n\nThe Quran indicates that many prophets of the Children of Israel later came from the lineage of Ishaq (AS)."}, "ar": {"role": "الابن الموعود لإبراهيم عليه السلام", "shortIntro": "الابن الثاني لإبراهيم عليه السلام، بشّرته الملائكة بنفسها بولادته.", "majorEvents": ["بشارة الملائكة بولادته (١١:٧١)", "إدراجه في سلسلة النبوة (٣٧:١١٢-١١٣)", "وصفه بالصلاح في القرآن (٦:٨٤)"], "lessons": ["وعد الله حق دائمًا", "سلسلة النبوة جزء من تدبير الله"], "biography": "بحسب القرآن، بشّرت الملائكة زوجة إبراهيم عليه السلام بولادة إسحاق، ثم بشّرتها من بعده بيعقوب أيضًا. وهو معدود في سلسلة النبوة والبركة المستمرة.\n\nويشير القرآن إلى أن كثيرًا من أنبياء بني إسرائيل جاءوا لاحقًا من نسل إسحاق عليه السلام."}}, "10": {"en": {"role": "Patriarch-Prophet of the Children of Israel", "shortIntro": "The son of Ishaq (AS) and father of Yusuf (AS), who bore the long trial of separation from his son with patience.", "majorEvents": ["Advised his sons to hold to Tawheed (2:132-133)", "Bore patiently the separation from Yusuf (12:18)", "Long waiting and trust in Allah (12:84-86)", "Reunion with Yusuf (AS) (12:99-100)"], "lessons": ["Bear grief with patience and trust in Allah", "The importance of guiding one's children to righteousness", "Never despair of Allah's mercy", "Family love joined with fairness"], "biography": "Before his death, Yaqub (AS) counselled his children to remain steadfast in worshipping Allah alone. Though grieved for a long time over the loss of his son Yusuf (AS), he maintained patience and trust in Allah.\n\nEventually Allah consoled him by reuniting him with Yusuf (AS), an event described in detail in Surah Yusuf of the Quran."}, "ar": {"role": "النبي الجد لبني إسرائيل", "shortIntro": "ابن إسحاق عليه السلام ووالد يوسف عليه السلام، صبر على فراق ابنه طويلًا.", "majorEvents": ["وصيته لأبنائه بالتوحيد (٢:١٣٢-١٣٣)", "الصبر على فراق يوسف (١٢:١٨)", "الانتظار الطويل والثقة بالله (١٢:٨٤-٨٦)", "لقاؤه بيوسف من جديد (١٢:٩٩-١٠٠)"], "lessons": ["الصبر على الحزن والثقة بالله", "أهمية توجيه الأبناء إلى الصلاح", "عدم اليأس من رحمة الله", "الجمع بين محبة الأسرة والعدل"], "biography": "أوصى يعقوب عليه السلام أبناءه قبل وفاته بالثبات على عبادة الله وحده. ورغم حزنه الطويل على فقدان ابنه يوسف، ظل صابرًا واثقًا بالله.\n\nوأخيرًا، عزّاه الله بلقائه بيوسف من جديد، وهو حدث ورد تفصيله في سورة يوسف من القرآن."}}, "11": {"en": {"role": "An Example of Patience and Forgiveness", "shortIntro": "Betrayed by his own brothers and sold into Egypt, he was imprisoned and later placed in charge of Egypt's treasury.", "majorEvents": ["His brothers' plot and being thrown into a well (12:15)", "Sold as a slave in Egypt (12:20-21)", "Imprisoned on a false charge (12:35)", "Interpreted a dream and was given charge of the treasury (12:54-55)", "Forgave his brothers and was reunited with his family (12:92-100)"], "lessons": ["Keep integrity even in adversity", "The nobility of forgiveness", "Trust in Allah's plan", "Strength of character and patience"], "biography": "Yusuf (AS) was thrown into a well by his jealous half-brothers and later sold as a slave in Egypt. There he was imprisoned on a false charge, but through every trial he maintained honesty and strength of character.\n\nBecause of his ability to interpret dreams, he was appointed to an important position over Egypt's treasury. Many years later, during a famine, his brothers came to him for help, and rather than take revenge, he forgave them. His complete life story is narrated as a single, continuous account in Surah Yusuf of the Quran."}, "ar": {"role": "مثال الصبر والعفو", "shortIntro": "تآمر عليه إخوته وبيع في مصر، وسُجن ثم تولى خزائن مصر.", "majorEvents": ["مؤامرة إخوته وإلقاؤه في الجب (١٢:١٥)", "بيعه عبدًا في مصر (١٢:٢٠-٢١)", "سجنه بتهمة باطلة (١٢:٣٥)", "تفسير الرؤيا وتولي الخزائن (١٢:٥٤-٥٥)", "عفوه عن إخوته ولقاء أسرته (١٢:٩٢-١٠٠)"], "lessons": ["الحفاظ على النزاهة رغم الشدائد", "نبل العفو", "الثقة بتدبير الله", "قوة الشخصية والصبر"], "biography": "ألقاه إخوته بدافع الحسد في الجب، ثم بيع عبدًا في مصر. وهناك سُجن بتهمة باطلة، لكنه حافظ في كل ابتلاء على الصدق وقوة الشخصية.\n\nولقدرته على تفسير الرؤى، تولى منصبًا مهمًا في خزائن مصر. وبعد سنوات طويلة، وفي زمن المجاعة، جاءه إخوته طلبًا للمساعدة، فعفا عنهم دون انتقام. وقد رويت قصة حياته كاملة في سياق متصل في سورة يوسف من القرآن."}}, "12": {"en": {"role": "Prophet Sent to the People of Madyan", "shortIntro": "A prophet sent to the people of Madyan, who called for an end to cheating in weights and measures.", "majorEvents": ["Called Madyan to Tawheed and fair dealing (7:85)", "Warned against cheating in measure (11:84-85)", "His people denied him and were destroyed (26:189)"], "lessons": ["Maintain honesty and fairness in business", "God-consciousness applies to financial dealings too", "Fraud carries grave consequences"], "biography": "Shuayb (AS) was sent to the people of Madyan, who cheated in weight and measure in trade. He called them to Tawheed as well as fair dealing.\n\nWhen the people rejected him, a terrible punishment struck them; Shuayb (AS) and the believers with him were saved."}, "ar": {"role": "النبي المرسل إلى أهل مدين", "shortIntro": "نبي أُرسل إلى أهل مدين، دعاهم إلى إيقاف التطفيف في الكيل والميزان.", "majorEvents": ["دعوة مدين إلى التوحيد والمعاملة العادلة (٧:٨٥)", "التحذير من التطفيف في الكيل (١١:٨٤-٨٥)", "تكذيب قومه وهلاكهم (٢٦:١٨٩)"], "lessons": ["الأمانة والعدل في التجارة", "تقوى الله تشمل المعاملات المالية", "عاقبة الغش وخيمة"], "biography": "أُرسل شعيب عليه السلام إلى أهل مدين، الذين كانوا يطففون في الكيل والميزان في تجارتهم. دعاهم إلى التوحيد وإلى المعاملة العادلة.\n\nفلما رفضوه، حلّ بهم عذاب مروع؛ ونجا شعيب عليه السلام ومن آمن معه."}}, "13": {"en": {"role": "Kalim-Allah (The One Allah Spoke to Directly)", "shortIntro": "An Ulul Azm prophet, sent with the mission of freeing the Children of Israel from Pharaoh's tyranny.", "majorEvents": ["Saved as an infant floating on the river (28:7)", "Spoke with Allah on Mount Tur and received prophethood (20:9-14)", "Called Pharaoh and showed him signs (26:10-33)", "The sea was split and the Children of Israel were freed (26:63-66)"], "lessons": ["Trust in Allah's help even in the hardest circumstances", "Speak the truth against a tyrannical ruler", "Allah's help can arrive at the very last moment", "The importance of responsibility and leadership"], "biography": "To escape Pharaoh's persecution, the infant Musa (AS) was set afloat on the river, and by Allah's arrangement he was raised in Pharaoh's own palace. After migrating to Madyan in his youth, he was honoured with speaking directly to Allah on Mount Tur and was given prophethood.\n\nHe then returned to Pharaoh to call him to Tawheed and to demand the freedom of the Children of Israel. When Pharaoh refused and pursued him with his army, by Allah's command the sea split, saving Musa (AS) and his followers, while Pharaoh drowned. Musa (AS) is mentioned by name in the Quran more than any other prophet, and the Torah is the book revealed to him."}, "ar": {"role": "كليم الله", "shortIntro": "نبي من أولي العزم، أُرسل لتحرير بني إسرائيل من ظلم فرعون.", "majorEvents": ["نجاته طفلًا على النهر (٢٨:٧)", "كلام الله له على طور سيناء ونيل النبوة (٢٠:٩-١٤)", "دعوة فرعون وإظهار الآيات (٢٦:١٠-٣٣)", "انشقاق البحر وتحرير بني إسرائيل (٢٦:٦٣-٦٦)"], "lessons": ["الثقة بنصر الله في أصعب الظروف", "قول الحق أمام الحاكم الظالم", "نصر الله قد يأتي في اللحظة الأخيرة", "أهمية المسؤولية والقيادة"], "biography": "هربًا من ظلم فرعون، أُلقي موسى عليه السلام طفلًا في النهر، وبتدبير الله تربّى في قصر فرعون نفسه. وبعد هجرته إلى مدين في شبابه، نال شرف الكلام المباشر مع الله على طور سيناء وأُوتي النبوة.\n\nثم عاد إلى فرعون يدعوه إلى التوحيد ويطالب بتحرير بني إسرائيل. فلما رفض فرعون وطارده بجيشه، انشق البحر بأمر الله فنجا موسى وأتباعه بينما غرق فرعون. وموسى عليه السلام هو أكثر الأنبياء ذكرًا بالاسم في القرآن، والتوراة هي الكتاب المنزل عليه."}}, "14": {"en": {"role": "The Assisting Prophet of Musa (AS)", "shortIntro": "The elder brother of Musa (AS), whom Allah made a prophet and helper at Musa's request.", "majorEvents": ["Made a prophet through Musa's prayer (20:29-32)", "Joined in calling Pharaoh (26:13)", "Placed in charge of the Children of Israel", "Warned against worship of the calf (20:90)"], "lessons": ["The value of brotherly cooperation", "Carrying out an entrusted duty faithfully", "Striving to protect one's people from misguidance"], "biography": "Before going to call Pharaoh, Musa (AS) asked Allah for his brother Harun (AS) to be his helper, as he was more eloquent in speech. Allah accepted this prayer and also gave Harun (AS) prophethood.\n\nWhen Musa (AS) went to Mount Tur, he left Harun (AS) in charge of the Children of Israel, and Harun (AS) warned the people against worshipping the calf."}, "ar": {"role": "النبي المعين لموسى عليه السلام", "shortIntro": "الأخ الأكبر لموسى عليه السلام، جعله الله نبيًا ومعينًا بدعاء موسى.", "majorEvents": ["نيل النبوة بدعاء موسى (٢٠:٢٩-٣٢)", "المشاركة في دعوة فرعون (٢٦:١٣)", "تكليفه برعاية بني إسرائيل", "التحذير من عبادة العجل (٢٠:٩٠)"], "lessons": ["قيمة التعاون الأخوي", "أداء الأمانة الموكلة بإخلاص", "السعي لحماية القوم من الضلال"], "biography": "قبل ذهابه لدعوة فرعون، طلب موسى عليه السلام من الله أن يكون أخوه هارون معينًا له، لأنه كان أفصح لسانًا. فاستجاب الله دعاءه وآتى هارون النبوة أيضًا.\n\nوعندما ذهب موسى إلى طور سيناء، ترك هارون مسؤولًا عن بني إسرائيل، فحذّرهم هارون من عبادة العجل."}}, "15": {"en": {"role": "A Patient and Righteous Prophet", "shortIntro": "A patient and righteous prophet mentioned briefly in the Quran.", "majorEvents": ["Mentioned among the patient ones in the Quran (21:85-86)", "Included among the righteous and the best (38:48)"], "lessons": ["Patience and honesty are qualities loved by Allah"], "biography": "Dhul-Kifl (AS) is mentioned very briefly in the Quran — he is described as being among the patient and righteous.\n\nAs the Quran does not give detailed events of his life, no additional speculative information has been added here."}, "ar": {"role": "نبي صابر صالح", "shortIntro": "نبي صابر وصالح ورد ذكره في القرآن بإيجاز.", "majorEvents": ["ذُكر بين الصابرين في القرآن (٢١:٨٥-٨٦)", "أُدرج بين الصالحين والأخيار (٣٨:٤٨)"], "lessons": ["الصبر والصدق خصلتان محبوبتان عند الله"], "biography": "ورد ذكر ذي الكفل عليه السلام في القرآن بإيجاز شديد — وُصف بأنه من الصابرين والصالحين.\n\nولأن القرآن لا يذكر تفاصيل أحداث حياته، لم تُضَف هنا أي معلومات تخمينية إضافية."}}, "16": {"en": {"role": "Prophet and Wise Ruler", "shortIntro": "Both a prophet and a just ruler, to whom Allah gave the Zabur and made iron pliable in his hands.", "majorEvents": ["Appointed as a steward on earth with the command to rule justly (38:26)", "Received the Zabur (4:163)", "The sign of softened iron and the making of armour (34:10-11)", "The mountains and birds glorified Allah with him (38:18-19)"], "lessons": ["Maintain justice when granted power", "Show gratitude for Allah's blessings", "Earn a living through effort and skill", "Remain devoted to the remembrance of Allah"], "biography": "Allah appointed Dawud (AS) as a steward (khalifah) on earth and commanded him to judge among people with justice. He was given the Zabur, and the mountains and birds were made to glorify Allah together with him.\n\nAllah made iron soft for him, which he used to make armour. The Quran mentions his melodious voice and his wise judgement."}, "ar": {"role": "نبي وحاكم حكيم", "shortIntro": "نبي وحاكم عادل في آن واحد، آتاه الله الزبور وألان له الحديد.", "majorEvents": ["استخلافه في الأرض والأمر بالعدل (٣٨:٢٦)", "إيتاؤه الزبور (٤:١٦٣)", "آية إلانة الحديد وصنع الدروع (٣٤:١٠-١١)", "تسبيح الجبال والطير معه (٣٨:١٨-١٩)"], "lessons": ["إقامة العدل عند نيل السلطة", "شكر نعم الله", "كسب الرزق بالجهد والمهارة", "الانشغال بذكر الله"], "biography": "جعل الله داود عليه السلام خليفة في الأرض وأمره بالحكم بين الناس بالعدل. وآتاه الزبور، وسخّر الجبال والطير يسبّحن معه.\n\nوألان الله له الحديد، فصنع منه الدروع. ويذكر القرآن صوته الجميل وحكمه بالحكمة."}}, "17": {"en": {"role": "Son of Dawud (AS) and Prophet-King", "shortIntro": "The son of Dawud (AS), given by Allah a vast kingdom and understanding of the language of jinn, wind and birds.", "majorEvents": ["Inherited his father's prophethood and knowledge (27:16)", "Given authority over the wind and jinn (34:12)", "Given understanding of the speech of birds (27:16)", "The story of the Queen of Sheba and her acceptance of Islam (27:22-44)"], "lessons": ["Stay humble despite power and wealth", "Show gratitude for Allah's blessings", "Call to the truth through wisdom and diplomacy", "Every blessing is a test from Allah"], "biography": "Sulaiman (AS) inherited the prophethood and knowledge of his father Dawud (AS). Allah gave him an extraordinary ability to command the wind, the jinn, and to understand the speech of birds, which he had humbly asked Allah for.\n\nThe Quran narrates in detail his encounter with the Queen of Sheba, in which he called her to Tawheed with wisdom and diplomacy, and the Queen eventually accepted Islam."}, "ar": {"role": "ابن داود عليه السلام والنبي الملك", "shortIntro": "ابن داود عليه السلام، منحه الله ملكًا واسعًا وفهم لغة الجن والريح والطير.", "majorEvents": ["وراثة نبوة أبيه وعلمه (٢٧:١٦)", "التسخير للريح والجن (٣٤:١٢)", "فهم منطق الطير (٢٧:١٦)", "قصة ملكة سبأ وإسلامها (٢٧:٢٢-٤٤)"], "lessons": ["التواضع رغم الملك والثراء", "شكر نعم الله", "الدعوة بالحكمة والدبلوماسية", "كل نعمة ابتلاء من الله"], "biography": "ورث سليمان عليه السلام نبوة أبيه داود وعلمه. ومنحه الله قدرة استثنائية على تسخير الريح والجن وفهم منطق الطير، وهو ما طلبه من الله بتواضع.\n\nويروي القرآن بالتفصيل قصته مع ملكة سبأ، حيث دعاها بالحكمة والدبلوماسية إلى التوحيد، فأسلمت الملكة في النهاية."}}, "18": {"en": {"role": "A Prophet Who Struggled Against Idol Worship", "shortIntro": "A prophet sent to a people who worshipped the idol Baal, calling them to worship Allah alone.", "majorEvents": ["Called the Baal-worshipping people (37:123-125)", "Called them to abandon idol worship (37:125-126)", "Counted among the righteous messengers (37:130-132)"], "lessons": ["Take a firm stand against idolatry and shirk", "A good reputation can be preserved through righteous deeds", "Remain steadfast in calling to the truth"], "biography": "Ilyas (AS) was sent to a people who worshipped an idol called 'Baal'. He called them to abandon this idol worship and turn to the worship of the Best Creator, Allah.\n\nThe Quran counts him among the righteous messengers and states that his good name was preserved among later generations."}, "ar": {"role": "نبي جاهد ضد عبادة الأصنام", "shortIntro": "نبي أُرسل إلى قوم يعبدون صنم بعل، دعاهم إلى توحيد الله.", "majorEvents": ["دعوة قوم بعل (٣٧:١٢٣-١٢٥)", "الدعوة إلى ترك عبادة الأصنام (٣٧:١٢٥-١٢٦)", "إدراجه بين الرسل الصالحين (٣٧:١٣٠-١٣٢)"], "lessons": ["الثبات ضد الشرك وعبادة الأصنام", "حفظ السمعة الحسنة بالعمل الصالح", "الثبات على الدعوة"], "biography": "أُرسل إلياس عليه السلام إلى قوم كانوا يعبدون صنمًا يُدعى 'بعل'. دعاهم إلى ترك عبادة هذا الصنم والتوجه إلى عبادة الله أحسن الخالقين.\n\nويعده القرآن من الرسل الصالحين، ويذكر أن ذكره الحسن بقي في الأجيال اللاحقة."}}, "19": {"en": {"role": "A Patient and Excellent Prophet", "shortIntro": "A righteous and excellent prophet mentioned briefly in the Quran.", "majorEvents": ["Mentioned among the righteous in the Quran (6:86)", "Included among the best (38:48)"], "lessons": ["Honesty and righteousness carry honour with Allah"], "biography": "Al-Yasa (AS) is mentioned briefly in two places in the Quran, where he is described as being among the righteous and the best.\n\nAs the Quran does not give detailed accounts of his life, no speculative information has been added here."}, "ar": {"role": "نبي صابر فاضل", "shortIntro": "نبي صالح وفاضل ورد ذكره في القرآن بإيجاز.", "majorEvents": ["ذُكر بين الصالحين في القرآن (٦:٨٦)", "أُدرج بين الأخيار (٣٨:٤٨)"], "lessons": ["الصدق والصلاح شرف عند الله"], "biography": "ورد ذكر اليسع عليه السلام بإيجاز في موضعين من القرآن، حيث وُصف بأنه من الصالحين والأخيار.\n\nولأن القرآن لا يورد تفاصيل عن حياته، لم تُضَف هنا أي معلومات تخمينية."}}, "20": {"en": {"role": "The Prophet Whose Prayer Was Answered in the Whale's Belly", "shortIntro": "After leaving his people in anger, he sought Allah's forgiveness in the belly of a fish and was delivered.", "majorEvents": ["Left his people and boarded a ship (37:140)", "Was swallowed by a fish (37:142)", "Repented and glorified Allah in the darkness (21:87)", "Received Allah's forgiveness and was delivered (37:145)", "His people repented and the punishment was lifted (10:98)"], "lessons": ["Stay hopeful in Allah even in despair", "The importance of sincere repentance in hard moments", "Remembrance and glorification of Allah bring relief from crisis", "Do not abandon one's duty out of impatience"], "biography": "Yunus (AS), grown despondent in his mission of calling his people, left them without Allah's permission. While travelling on a ship, he was thrown into the sea in a storm, and a great fish swallowed him.\n\nIn the darkness of the fish's belly, he sincerely repented to Allah and glorified Him. Allah accepted his prayer and delivered him. Meanwhile, after Yunus (AS) had left, his people repented collectively, and Allah lifted the punishment from them — the Quran mentions this as the only nation whose faith benefited them even after witnessing the punishment."}, "ar": {"role": "النبي الذي استُجيب دعاؤه في بطن الحوت", "shortIntro": "بعد أن غادر قومه غاضبًا، استغفر الله في بطن الحوت فنجا.", "majorEvents": ["مغادرة قومه وركوب السفينة (٣٧:١٤٠)", "التقام الحوت له (٣٧:١٤٢)", "التوبة والتسبيح في الظلمات (٢١:٨٧)", "نيل مغفرة الله والنجاة (٣٧:١٤٥)", "توبة قومه ورفع العذاب (١٠:٩٨)"], "lessons": ["عدم اليأس من رحمة الله", "أهمية التوبة الصادقة في الشدائد", "الذكر والتسبيح سبب للفرج", "عدم ترك المسؤولية جزعًا"], "biography": "يئس يونس عليه السلام من دعوة قومه فتركهم دون إذن من الله. وأثناء سفره في سفينة، أُلقي في البحر في عاصفة، فالتقمه حوت عظيم.\n\nوفي ظلمات بطن الحوت، تاب إلى الله بصدق وسبّحه. فاستجاب الله دعاءه وأنجاه. وفي تلك الأثناء، بعد رحيل يونس، تاب قومه جميعًا فرفع الله عنهم العذاب — وهي الأمة الوحيدة التي ذكر القرآن أن إيمانها نفعها حتى بعد رؤية العذاب."}}, "21": {"en": {"role": "A Prophet Who Prayed for a Child in Old Age", "shortIntro": "Guardian of Maryam (AS) and father of Yahya (AS), who prayed to Allah for a child even in old age.", "majorEvents": ["Guardianship of Maryam (AS)", "Prayed for a child in old age (19:3-6)", "Glad tidings of the birth of Yahya (19:7)", "The sign of not being able to speak for three days (19:10)"], "lessons": ["Never lose hope in Allah's mercy, even in old age", "The value of sincere supplication", "Complete trust in Allah's power"], "biography": "Zakariya (AS) was responsible for the care of Maryam (AS). Seeing provision come to her at unexpected times, he was inspired to pray to Allah for a child of his own, despite his old age and his wife's barrenness.\n\nAllah accepted his prayer and gave him glad tidings of a son named Yahya (AS), and as a sign, took away his ability to speak for three days."}, "ar": {"role": "نبي دعا بولد في الكِبَر", "shortIntro": "كافل مريم عليها السلام ووالد يحيى عليه السلام، دعا الله بولد رغم كِبَر سنه.", "majorEvents": ["كفالته لمريم عليها السلام", "دعاؤه بولد في الكبر (١٩:٣-٦)", "بشارة ولادة يحيى (١٩:٧)", "آية عدم الكلام ثلاثة أيام (١٩:١٠)"], "lessons": ["عدم اليأس من رحمة الله ولو في الكبر", "قيمة الدعاء الصادق", "الثقة الكاملة بقدرة الله"], "biography": "كان زكريا عليه السلام مسؤولًا عن رعاية مريم عليها السلام. ولما رأى الرزق يأتيها في غير أوانه، استُلهم فدعا الله بولد رغم كِبَر سنه وعقم زوجه.\n\nفاستجاب الله دعاءه وبشّره بابن اسمه يحيى، وجعل آية عدم قدرته على الكلام ثلاثة أيام."}}, "22": {"en": {"role": "A Prophet Given Wisdom in Childhood", "shortIntro": "The son of Zakariya (AS), whom Allah granted wisdom and a tender heart from childhood.", "majorEvents": ["Glad tidings of his birth and his naming (19:7)", "Given wisdom and the command to hold to the Book from childhood (19:12)", "Dutiful and gentle towards his parents (19:13-14)"], "lessons": ["It is possible to be responsible and wise even at a young age", "Obedience towards one's parents", "Being humble and tender-hearted"], "biography": "Allah commanded Yahya (AS) to hold firmly to the Book from childhood and granted him wisdom, tenderness, and purity. He was obedient to his parents and free of arrogance.\n\nThe Quran mentions that peace was upon him on three occasions: the day of his birth, the day of his death, and the day he will be raised again."}, "ar": {"role": "نبي أُوتي الحكمة في الصغر", "shortIntro": "ابن زكريا عليه السلام، منحه الله الحكمة والقلب الرقيق منذ الصغر.", "majorEvents": ["بشارة ولادته وتسميته (١٩:٧)", "إيتاؤه الحكمة والأمر بالتمسك بالكتاب صغيرًا (١٩:١٢)", "بره بوالديه ورقته (١٩:١٣-١٤)"], "lessons": ["إمكانية المسؤولية والحكمة في الصغر", "بر الوالدين", "التواضع ورقة القلب"], "biography": "أمر الله يحيى عليه السلام بالتمسك بالكتاب منذ الصغر ومنحه الحكمة والرأفة والطهارة. وكان بارًا بوالديه بعيدًا عن الكبر.\n\nويذكر القرآن أن السلام كان عليه في ثلاث مناسبات: يوم وُلد، ويوم يموت، ويوم يُبعث حيًا."}}, "23": {"en": {"role": "Ruh-Allah (A Spirit from Allah)", "shortIntro": "An Ulul Azm prophet, born miraculously to Maryam (AS) and sent to the Children of Israel.", "majorEvents": ["Miraculous birth without a father (19:16-22)", "Spoke while still an infant (19:29-33)", "Showed various signs by Allah's permission (3:49)", "Raised to Allah rather than being crucified (4:157-158)"], "lessons": ["Allah's creative power is limitless", "Honour and love for one's mother", "Hold firmly to belief in the Oneness of Allah", "Every sign is achieved by Allah's power, never the prophet's own"], "biography": "According to the Quran, Isa (AS) was born to Maryam (AS) without a father, by Allah's direct command — just as Adam (AS) was created. Immediately after birth, as an infant, he spoke to bear witness to his mother Maryam's (AS) chastity.\n\nHe was sent to the Children of Israel, was given the Injil (Gospel), and by Allah's permission showed signs such as healing the sick and raising the dead. According to Islamic belief he was not crucified; rather, Allah raised him to Himself, and Islamic belief holds that he will return near the end of time."}, "ar": {"role": "روح الله", "shortIntro": "نبي من أولي العزم، وُلد بمعجزة لمريم عليها السلام وأُرسل إلى بني إسرائيل.", "majorEvents": ["الولادة المعجزة بلا أب (١٩:١٦-٢٢)", "الكلام في المهد (١٩:٢٩-٣٣)", "إظهار آيات بإذن الله (٣:٤٩)", "رفعه إلى الله بدل الصلب (٤:١٥٧-١٥٨)"], "lessons": ["قدرة الله الخلاقة لا حدود لها", "بر الأم ومحبتها", "التمسك بتوحيد الله", "كل آية بقدرة الله لا بذات النبي"], "biography": "بحسب القرآن، وُلد عيسى عليه السلام لمريم دون أب، بأمر مباشر من الله — كما خُلق آدم. وفور ولادته، تكلم وهو طفل ليشهد على عفة أمه مريم.\n\nأُرسل إلى بني إسرائيل، وأُوتي الإنجيل، وأظهر بإذن الله آيات مثل شفاء المرضى وإحياء الموتى. وبحسب العقيدة الإسلامية لم يُصلب، بل رفعه الله إليه، وتعتقد العقيدة الإسلامية أنه سيعود قرب نهاية الزمان."}}, "24": {"en": {"role": "The Final Prophet and Messenger", "shortIntro": "Received prophethood in Makkah in 610 CE, and according to the Quran is the final prophet sent as a mercy to all of mankind.", "majorEvents": ["Birth and childhood in Makkah", "The first revelation in the cave of Hira (96:1-5)", "The migration from Makkah to Madinah", "Building the Muslim community in Madinah", "The conquest of Makkah and the declaration of general amnesty"], "lessons": ["Honesty and trustworthiness are the foundation of character", "Remain patient and steadfast even in adversity", "Show mercy even towards one's enemies", "Become a mercy to all of humanity"], "biography": "Muhammad ﷺ was born in Makkah and received prophethood at the age of 40 through the first revelation in the cave of Hira. For 23 years he conveyed the message of the Quran — first secretly and then openly in Makkah, and later, after migrating to Madinah, he built a complete Muslim society.\n\nThe Quran describes him as a mercy for all the worlds and the final seal of the line of prophets. The detailed, chronological events of his life — birth, receiving prophethood, the Hijrah, the battles of Badr, Uhud and the Trench, the Treaty of Hudaybiyyah, and the conquest of Makkah — are preserved with references from authentic hadith and Seerah works in the 'Islamic History' timeline above."}, "ar": {"role": "خاتم الأنبياء والمرسلين", "shortIntro": "نال النبوة في مكة سنة ٦١٠م، وهو بحسب القرآن خاتم الأنبياء المرسل رحمة للعالمين.", "majorEvents": ["المولد والنشأة في مكة", "نزول الوحي الأول في غار حراء (٩٦:١-٥)", "الهجرة من مكة إلى المدينة", "بناء المجتمع المسلم في المدينة", "فتح مكة وإعلان العفو العام"], "lessons": ["الصدق والأمانة أساس الشخصية", "الصبر والثبات عند الشدائد", "العفو حتى عن الأعداء", "أن يكون المرء رحمة للعالمين"], "biography": "وُلد محمد ﷺ في مكة ونال النبوة في الأربعين من عمره بنزول الوحي الأول في غار حراء. ولمدة ٢٣ عامًا بلّغ رسالة القرآن — سرًا ثم جهرًا في مكة، ثم بعد الهجرة إلى المدينة بنى مجتمعًا مسلمًا كاملًا.\n\nيصفه القرآن بأنه رحمة للعالمين وخاتم سلسلة الأنبياء. وأحداث حياته التفصيلية والزمنية — المولد، نيل النبوة، الهجرة، غزوات بدر وأحد والخندق، صلح الحديبية، وفتح مكة — محفوظة بمراجع من الحديث الصحيح وكتب السيرة في الجدول الزمني 'التاريخ الإسلامي' أعلاه."}}, "25": {"en": {"role": "A Symbol of Patience", "shortIntro": "Endured prolonged illness and trial, yet maintained patience and gratitude towards Allah throughout.", "majorEvents": ["Faced prolonged illness and trial (21:83)", "Met the trial with patience and gratitude (38:44)", "A humble supplication and Allah's response (21:84)", "Recovered and was granted a double blessing (38:43)"], "lessons": ["Remain free of complaint towards Allah even in the hardest trial", "The reward for patience is preserved with Allah", "Humble supplication is beloved to Allah", "Maintain gratitude even after losing a blessing"], "biography": "Ayyub (AS) went through a long period of trial, suffering from severe illness and the loss of his wealth and children. Despite such suffering, he never complained to Allah, but bore it with patience and gratitude.\n\nEventually, he humbly prayed to Allah for relief from his suffering, and Allah accepted his prayer, healing him and restoring his family and wealth — indeed, doubling it."}, "ar": {"role": "رمز الصبر", "shortIntro": "عانى مرضًا وابتلاءً طويلًا وظل صابرًا شاكرًا لله طوال محنته.", "majorEvents": ["مواجهة مرض وابتلاء طويل (٢١:٨٣)", "مواجهة الابتلاء بالصبر والشكر (٣٨:٤٤)", "دعاء متواضع واستجابة الله (٢١:٨٤)", "الشفاء ونيل نعمة مضاعفة (٣٨:٤٣)"], "lessons": ["عدم التشكي لله في أصعب الابتلاءات", "أجر الصبر محفوظ عند الله", "الدعاء المتواضع محبوب عند الله", "الشكر حتى بعد فقد النعمة"], "biography": "مرّ أيوب عليه السلام بابتلاء طويل، فعانى مرضًا شديدًا وفقد ماله وأولاده. ومع كل هذه المعاناة، لم يشتكِ إلى الله قط، بل تحمّلها بصبر وشكر.\n\nوأخيرًا، دعا الله بتواضع أن يرفع عنه الضر، فاستجاب الله دعاءه فشفاه، ورد إليه أهله وماله، بل ضاعفهما له."}}};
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
  if(!opts.silent){
    showToast(lang==='bn' ? t('toast_lang_bn') : lang==='en' ? t('toast_lang_en') : t('toast_lang_ar'));
  }
}
window.applyLanguage = applyLanguage;
applyStaticI18n(); // apply restored/default language to static markup immediately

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
async function fetchSurahAyahs(surahNum){
  if(AYAH_CACHE[surahNum]) return AYAH_CACHE[surahNum];
  if(window.LOIOfflineDB){
    try{
      const cached=await window.LOIOfflineDB.getQuranSurah(surahNum);
      if(cached && cached.ayahs && cached.ayahs.length){
        return AYAH_CACHE[surahNum]=cached.ayahs;
      }
    }catch(e){ /* IndexedDB unavailable — fall through to network */ }
  }
  const eds=['quran-uthmani','en.sahih','bn.bengali'];
  const url='https://api.alquran.cloud/v1/surah/'+surahNum+'/editions/'+eds.join(',');
  const res=await fetch(url);
  if(!res.ok) throw new Error('Quran API error '+res.status);
  const json=await res.json();
  const [ar,en,bn]=json.data;
  const ayahs=ar.ayahs.map((a,i)=>({
    num:a.numberInSurah,
    globalNum:a.number,
    ar:a.text,
    en:en.ayahs[i].text,
    bn:bn.ayahs[i].text
  }));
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

/* ---------- LIVE DUA DATA ----------
   Source: api.islamic.app /v1/dhikr — a documented, quran.com-compatible API
   serving the Hisn al-Muslim (Fortress of the Muslim) collection: 268 duas
   in 132 categories, each with an Arabic text, English translation, and
   the original hadith/Quran citation. No dua text is written or translated
   by AI -- every card fetches the real content live from the source. */
const DUA_CATS=["সকাল-সন্ধ্যা","ঘুমানোর","ঘুম থেকে ওঠার","খাবারের","বিপদের","ক্ষমা চাওয়ার","নামাজের","সফরের"];
const DUA_SHORTCUTS={
  "সকাল-সন্ধ্যা":"morning",
  "ঘুমানোর":"before-sleep",
  "ঘুম থেকে ওঠার":"waking-up",
  "খাবারের":"food",
  "বিপদের":"anxiety",
  "ক্ষমা চাওয়ার":"forgiveness",
  "নামাজের":"prayer",
  "সফরের":"travel"
};
const DUA_CACHE={};
/* OFFLINE / PWA SYSTEM: same offline-first pattern as above. Signature/
   return shape unchanged; no dua text is ever generated, only the
   verified api.islamic.app response is stored/returned. */
async function fetchDuas(cat){
  const shortcut=DUA_SHORTCUTS[cat];
  if(!shortcut) return [];
  if(DUA_CACHE[shortcut]) return DUA_CACHE[shortcut];
  if(window.LOIOfflineDB){
    try{
      const cached=await window.LOIOfflineDB.getDuaCategory(shortcut);
      if(cached && cached.items && cached.items.length){ return DUA_CACHE[shortcut]=cached.items; }
    }catch(e){ /* IndexedDB unavailable — fall through to network */ }
  }
  const r=await fetch('https://api.islamic.app/v1/dhikr/'+shortcut);
  if(!r.ok) throw new Error('dua fetch failed');
  const json=await r.json();
  const out=json.data.duas.map(d=>({
    cat,
    ar:d.ar.text,
    en:d.en.text,
    translit:d.transliteration?d.transliteration.en:null,
    source:d.source?(d.source.en||''):(d.category?d.category.en:''),
    virtue:d.virtue?d.virtue.en:null,
    repeatCount:d.repeatCount||null
  }));
  DUA_CACHE[shortcut]=out;
  if(window.LOIOfflineDB){ try{ await window.LOIOfflineDB.putDuaCategory(shortcut,cat,out); }catch(e){} }
  return out;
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
const KNOWLEDGE_ARTICLES=[
 {id:"tawheed",catKey:"aqeedah",title:"তাওহীদ কী? — আল্লাহর একত্ববাদ",difficulty:"beginner",
  summary:"তাওহীদ হলো ইসলামের মূল ভিত্তি — আল্লাহকে তাঁর সত্তা, গুণাবলি ও ইবাদতে একক ও অংশীদারহীন বিশ্বাস করা। এটিই ইসলামের প্রথম স্তম্ভ ঈমানের কেন্দ্রবিন্দু এবং প্রতিটি নবী-রাসূলের মূল দাওয়াত।",
  intro:"প্রতিটি নবী তাঁর জাতিকে যে একটি বার্তা সবার আগে দিয়েছেন তা হলো — এক আল্লাহর ইবাদত করো, তাঁর কোনো শরিক নেই। এই পাতায় তাওহীদের মূল ধারণা, কুরআনের সরাসরি প্রমাণ এবং এর ব্যবহারিক তাৎপর্য নিয়ে আলোচনা করা হয়েছে।",
  quran:[{surah:112,ayah:1},{surah:112,ayah:2},{surah:112,ayah:3},{surah:112,ayah:4}],
  quranNote:"সূরা আল-ইখলাস (১১২) সম্পূর্ণভাবে তাওহীদের সংজ্ঞা — এই সূরাকে কুরআনের এক-তৃতীয়াংশের সমতুল্য বলা হয়েছে হাদিসে।",
  quran2:[{surah:2,ayah:255}],
  quran2Note:"আয়াতুল কুরসি (২:২৫৫) — আল্লাহর একত্ব, চিরঞ্জীবতা ও সর্বময় ক্ষমতার অন্যতম বিখ্যাত বর্ণনা।",
  hadith:[{collection:"bukhari",number:1,note:"সহিহ আল-বুখারির প্রথম হাদিস — নিয়ত ও ইখলাসের গুরুত্ব, যা তাওহীদ-ভিত্তিক ইবাদতের পূর্বশর্ত।"}],
  explanation:"তাওহীদ তিনটি দিক নিয়ে আলোচিত হয় ঐতিহ্যগত আকীদা গ্রন্থে: (১) তাওহীদ আর-রুবুবিয়্যাহ — আল্লাহই একমাত্র স্রষ্টা, রিজিকদাতা ও পরিচালক; (২) তাওহীদ আল-উলুহিয়্যাহ — একমাত্র আল্লাহরই ইবাদত করা; (৩) তাওহীদ আল-আসমা ওয়াস-সিফাত — আল্লাহর নাম ও গুণাবলিতে তাঁর একত্ব বজায় রাখা। এই তিনটি বিষয়ে বিস্তারিত পার্থক্য ও ব্যাখ্যায় বিভিন্ন ঐতিহ্যিক আকীদা গ্রন্থের (যেমন কিতাব আত-তাওহীদ) মধ্যে বিস্তারিত আলোচনা রয়েছে।",
  lessons:["আল্লাহই একমাত্র উপাস্য, তাঁর কোনো শরিক নেই","সব ইবাদত — নামাজ, রোজা, দোয়া — শুধু আল্লাহর জন্য নিবেদিত হতে হবে","তাওহীদই ইসলামের ভিত্তি; এটি ছাড়া অন্য কোনো আমল গ্রহণযোগ্য নয়","শিরক (আল্লাহর সাথে অংশীদার স্থাপন) ইসলামে সবচেয়ে গুরুতর পাপ"],
  practice:["প্রতিদিনের নামাজে সূরা আল-ইখলাস পাঠের মাধ্যমে তাওহীদ স্মরণ করুন","দোয়া ও সাহায্য কেবল আল্লাহর কাছে চাওয়ার অভ্যাস গড়ে তুলুন","আল্লাহর ৯৯ নাম ও গুণাবলি সম্পর্কে জানুন ও অনুধাবন করুন"],
  relatedNamesLink:true,
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"salah-importance",catKey:"salah",title:"সালাতের গুরুত্ব ও তাৎপর্য",difficulty:"beginner",
  summary:"সালাত ইসলামের দ্বিতীয় স্তম্ভ এবং কিয়ামতের দিন সর্বপ্রথম যে আমলের হিসাব নেওয়া হবে। এটি আল্লাহর সাথে বান্দার সরাসরি সংযোগের মাধ্যম এবং অশ্লীলতা ও অন্যায় থেকে বিরত রাখে।",
  intro:"পাঁচ ওয়াক্ত সালাত মুসলিম জীবনের কেন্দ্রবিন্দু। এই নিবন্ধে সালাতের গুরুত্ব সম্পর্কিত কুরআন ও হাদিসের প্রমাণ তুলে ধরা হয়েছে।",
  quran:[{surah:2,ayah:43}],
  quranNote:"সূরা আল-বাকারা ২:৪৩ — নামাজ প্রতিষ্ঠা ও যাকাত প্রদানের নির্দেশ।",
  quran2:[{surah:29,ayah:45}],
  quran2Note:"সূরা আল-আনকাবুত ২৯:৪৫ — নামাজ অশ্লীলতা ও মন্দ কাজ থেকে বিরত রাখে।",
  hadith:[{collection:"abudawud",number:391,note:"সুনান আবু দাউদ, কিতাবুস সালাত (নামাজ অধ্যায়ের প্রথম হাদিস)।"}],
  explanation:"সালাত শুধু শারীরিক আনুষ্ঠানিকতা নয় — এটি আল্লাহর সাথে দিনে পাঁচবার সরাসরি সংযোগ স্থাপনের সুযোগ। ফরজ, ওয়াজিব ও সুন্নাহ সালাতের মধ্যে আলেমদের মধ্যে বিস্তারিত ফিকহি আলোচনা রয়েছে, বিশেষত ওয়াজিব সালাতের সংখ্যা ও কিছু আনুষঙ্গিক আমল নিয়ে বিভিন্ন মাযহাবের মধ্যে পার্থক্য দেখা যায়।",
  lessons:["সালাত ইসলামের দ্বিতীয় স্তম্ভ ও ঈমান-কুফরের মধ্যে পার্থক্যকারী","কিয়ামতের দিন সর্বপ্রথম সালাতের হিসাব নেওয়া হবে","সালাত আত্মিক প্রশান্তি ও আল্লাহর নৈকট্য লাভের মাধ্যম","নিয়মিত সালাত চরিত্র গঠনে সহায়ক ভূমিকা রাখে"],
  practice:["পাঁচ ওয়াক্ত সালাত সময়মতো আদায়ের চেষ্টা করুন","জামাতে সালাত আদায়ের গুরুত্ব উপলব্ধি করুন","সালাতে খুশু (একাগ্রতা) বজায় রাখার অনুশীলন করুন"],
  disputed:{agreed:"পাঁচ ওয়াক্ত ফরজ সালাত আদায় করা প্রত্যেক প্রাপ্তবয়স্ক, সুস্থ-বিবেকবান মুসলিমের উপর ফরজ — এ ব্যাপারে সকল আলেম একমত।",
    differs:"সালাতের কিছু আনুষঙ্গিক বিষয় (যেমন হাত বাঁধার স্থান, রফউল ইয়াদাইনের নিয়ম, কুনুতে নাজেলার বিধান) নিয়ে বিভিন্ন মাযহাবের মধ্যে ফিকহি পার্থক্য রয়েছে।",
    positions:[{opinion:"প্রতিটি মাযহাব (হানাফি, শাফিঈ, মালিকি, হাম্বলি) নিজস্ব দলিলভিত্তিক পদ্ধতি অনুসরণ করে।",source:"সংশ্লিষ্ট ফিকহ গ্রন্থাবলি — এখানে কোনো একটি মতকে সর্বসম্মত হিসেবে উপস্থাপন করা হয়নি।"}]},
  sources:[{label:"Al Quran Cloud API",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সুনান আবু দাউদ",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"sawm-purpose",catKey:"sawm",title:"রোজা কী ও কেন ফরজ করা হয়েছে",difficulty:"beginner",
  summary:"রমজান মাসের রোজা ইসলামের তৃতীয় স্তম্ভ। কুরআনে স্পষ্টভাবে বলা হয়েছে রোজার মূল উদ্দেশ্য তাকওয়া (আল্লাহভীতি) অর্জন।",
  intro:"রোজা শুধু পানাহার থেকে বিরত থাকা নয় বরং আত্মসংযম ও আল্লাহভীতি অর্জনের একটি প্রশিক্ষণ। এই নিবন্ধে রোজার উদ্দেশ্য সম্পর্কিত মূল কুরআনি প্রমাণ তুলে ধরা হয়েছে।",
  quran:[{surah:2,ayah:183}],
  quranNote:"সূরা আল-বাকারা ২:১৮৩ — 'হে ঈমানদারগণ, তোমাদের উপর রোজা ফরজ করা হয়েছে, যেমন ফরজ করা হয়েছিল তোমাদের পূর্ববর্তীদের উপর, যাতে তোমরা তাকওয়া অর্জন করতে পারো।'",
  hadith:[{collection:"abudawud",number:2313,note:"সুনান আবু দাউদ, কিতাবুস সিয়াম (রোজা অধ্যায়ের প্রথম হাদিস)।"}],
  explanation:"রোজার মূল লক্ষ্য তাকওয়া অর্জন — আল্লাহর প্রতি সচেতনতা যা মানুষকে পাপ থেকে বিরত রাখে। রোজা কেবল আগের উম্মতদের উপরও ফরজ ছিল তা কুরআনে উল্লেখ থাকলেও তাদের রোজার নির্দিষ্ট রূপ সম্পর্কে বিস্তারিত নির্ভরযোগ্য বিবরণ সীমিত, তাই এখানে অতিরিক্ত অনুমাননির্ভর তথ্য যোগ করা হয়নি।",
  lessons:["রোজার মূল লক্ষ্য তাকওয়া অর্জন, শুধু ক্ষুধার্ত থাকা নয়","রমজানের রোজা প্রাপ্তবয়স্ক, সুস্থ মুসলিমের উপর ফরজ","অসুস্থ, মুসাফির ও নির্দিষ্ট ওজরগ্রস্ত ব্যক্তিদের জন্য ছাড় রয়েছে","রোজা আত্মসংযম, সহমর্মিতা ও ধৈর্য শেখায়"],
  practice:["সাহরি বিলম্বিত করা ও ইফতার দ্রুত করার সুন্নাহ অনুসরণ করুন","রোজা অবস্থায় গীবত, মিথ্যা ও অনর্থক কথা থেকে বিরত থাকুন","রমজানে বেশি বেশি কুরআন তিলাওয়াত ও দান-সদকার অভ্যাস করুন"],
  sources:[{label:"Al Quran Cloud API",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সুনান আবু দাউদ",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"zakat-basics",catKey:"zakat",title:"যাকাত কী ও কাদের দেওয়া হয়",difficulty:"beginner",
  summary:"যাকাত ইসলামের চতুর্থ স্তম্ভ — নির্দিষ্ট পরিমাণ সম্পদের উপর ফরজ একটি বাধ্যতামূলক দান, যা সমাজে সম্পদের ন্যায্য বণ্টন নিশ্চিত করে।",
  intro:"যাকাত নিছক দান নয়, এটি নির্দিষ্ট শর্তাধীন একটি ইবাদত। এই নিবন্ধে যাকাতের মূল ধারণা ও এর হকদারদের সম্পর্কে কুরআনভিত্তিক প্রমাণ তুলে ধরা হয়েছে।",
  quran:[{surah:9,ayah:60}],
  quranNote:"সূরা আত-তাওবা ৯:৬০ — যাকাতের আটটি খাত (হকদার শ্রেণি) স্পষ্টভাবে উল্লেখিত।",
  hadith:[{collection:"abudawud",number:1556,note:"সুনান আবু দাউদ, কিতাবুয যাকাত (যাকাত অধ্যায়ের প্রথম হাদিস)।"}],
  explanation:"যাকাতের নির্দিষ্ট হিসাব (নিসাব, হার, কোন সম্পদের উপর প্রযোজ্য) নির্ভর করে সম্পদের ধরন, পরিমাণ ও এক চান্দ্র বছর অতিবাহিত হওয়ার উপর। এই হিসাবের খুঁটিনাটি ক্ষেত্রে বিভিন্ন মাযহাবের মধ্যে ফিকহি পার্থক্য থাকতে পারে, তাই ব্যক্তিগত যাকাত হিসাবের জন্য স্থানীয় নির্ভরযোগ্য আলেমের পরামর্শ নেওয়া উত্তম।",
  lessons:["যাকাত নির্দিষ্ট নিসাব পরিমাণ সম্পদের মালিকদের উপর ফরজ","যাকাতের আটটি হকদার শ্রেণি কুরআনে সুনির্দিষ্টভাবে বর্ণিত","যাকাত সমাজে সম্পদের ভারসাম্য বজায় রাখে","যাকাত ফাঁকি দেওয়া কুরআন-হাদিসে কঠোরভাবে নিষিদ্ধ"],
  practice:["নিজের সম্পদের নিসাব ও চান্দ্র বছর হিসাব রাখুন","নির্ভরযোগ্য আলেমের সহায়তায় সঠিক যাকাতের পরিমাণ নির্ণয় করুন","যাকাত সঠিক হকদারের কাছে পৌঁছানো নিশ্চিত করুন"],
  sources:[{label:"Al Quran Cloud API",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সুনান আবু দাউদ",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"hajj-basics",catKey:"hajj",title:"হজ্জ কী ও এর গুরুত্ব",difficulty:"intermediate",
  summary:"হজ্জ ইসলামের পঞ্চম স্তম্ভ — যারা শারীরিক ও আর্থিকভাবে সক্ষম তাদের জীবনে অন্তত একবার ফরজ। এটি ইবরাহীম (আ.)-এর স্মৃতিবিজড়িত একটি মহান ইবাদত।",
  intro:"হজ্জ মুসলিম উম্মাহর ঐক্যের সর্ববৃহৎ বার্ষিক সম্মিলন। এই নিবন্ধে হজ্জের মূল বিধান সম্পর্কিত কুরআনি প্রমাণ তুলে ধরা হয়েছে।",
  quran:[{surah:3,ayah:97}],
  quranNote:"সূরা আলে ইমরান ৩:৯৭ — 'যে ব্যক্তি এই ঘরে যাওয়ার সামর্থ্য রাখে, তার উপর হজ্জ করা আল্লাহর জন্য ফরজ।'",
  hadith:[{collection:"abudawud",number:1721,note:"সুনান আবু দাউদ, কিতাবুল মানাসিক ওয়াল হজ্জ (হজ্জ অধ্যায়ের প্রথম হাদিস)।"}],
  explanation:"হজ্জ শারীরিক ও আর্থিক সামর্থ্য থাকা সাপেক্ষে জীবনে একবার ফরজ। তাওয়াফ, সাঈ, আরাফাহ, মুযদালিফা, মিনা ও রমি — প্রতিটি ধাপ ইবরাহীম (আ.), হাজেরা (আ.) ও ইসমাইল (আ.)-এর ঘটনাবলির সাথে সম্পৃক্ত। প্রতিটি রীতির বিস্তারিত ফিকহি নিয়ম-কানুন ভিন্ন নিবন্ধে পর্যায়ক্রমে যুক্ত করা হবে।",
  lessons:["হজ্জ শারীরিক-আর্থিক সামর্থ্যবানদের জন্য জীবনে একবার ফরজ","হজ্জ মুসলিম উম্মাহর বৈশ্বিক ঐক্যের প্রতীক","হজ্জের প্রতিটি ধাপ ইবরাহীম (আ.)-এর পরিবারের ত্যাগের স্মারক","ইহরাম অবস্থায় বিশেষ কিছু বিধিনিষেধ মানতে হয়"],
  practice:["সামর্থ্য থাকলে হজ্জের জন্য প্রস্তুতি ও সঞ্চয় শুরু করুন","হজ্জের নিয়ম-কানুন নির্ভরযোগ্য উৎস থেকে বিস্তারিত শিখুন","হজ্জ-পূর্ব গুনাহ থেকে তাওবা ও অন্তর পরিশুদ্ধ করুন"],
  sources:[{label:"Al Quran Cloud API",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সুনান আবু দাউদ",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"adab-greeting-permission",catKey:"adab",title:"সালাম ও অনুমতি চাওয়ার আদব",difficulty:"beginner",
  summary:"সালাম দেওয়া ও অন্যের ঘরে প্রবেশের আগে অনুমতি নেওয়া ইসলামি শিষ্টাচারের গুরুত্বপূর্ণ অংশ, যা পারস্পরিক সম্মান ও গোপনীয়তা রক্ষা করে।",
  intro:"ইসলাম প্রতিটি সামাজিক আচরণকে আদব দ্বারা সুশৃঙ্খল করেছে। এই নিবন্ধে সালাম ও অনুমতি চাওয়া সংক্রান্ত কুরআনি নির্দেশনা তুলে ধরা হয়েছে।",
  quran:[{surah:24,ayah:27}],
  quranNote:"সূরা আন-নূর ২৪:২৭ — নিজের ঘর ব্যতীত অন্য ঘরে প্রবেশের আগে অনুমতি নেওয়া ও গৃহবাসীকে সালাম দেওয়ার নির্দেশ।",
  quran2:[{surah:49,ayah:11}],
  quran2Note:"সূরা আল-হুজুরাত ৪৯:১১ — একে অপরকে উপহাস বা কটাক্ষ না করার নির্দেশ, যা সামাজিক আদবের অংশ।",
  hadith:[{collection:"abudawud",number:4773,note:"সুনান আবু দাউদ, কিতাবুল আদাব (সাধারণ শিষ্টাচার অধ্যায়ের প্রথম হাদিস)।"}],
  explanation:"সালাম শুধু একটি অভিবাদন নয়, এটি একটি দোয়া — 'আসসালামু আলাইকুম' অর্থ 'আপনার উপর শান্তি বর্ষিত হোক'। অনুমতি চাওয়ার বিধান মানুষের গোপনীয়তা ও সম্মান রক্ষার জন্য নির্ধারিত।",
  lessons:["সালাম দেওয়া সুন্নাহ, উত্তর দেওয়া ওয়াজিব","অন্যের ঘরে প্রবেশের আগে অনুমতি নেওয়া আবশ্যক","সালাম সমাজে ভালোবাসা ও সৌহার্দ্য বৃদ্ধি করে","উপহাস ও কটাক্ষ ইসলামি আদবের পরিপন্থী"],
  practice:["পরিচিত-অপরিচিত সবাইকে সালাম দেওয়ার অভ্যাস করুন","কারো ঘরে প্রবেশের আগে তিনবার অনুমতি চাওয়ার সুন্নাহ মেনে চলুন","সালামের পূর্ণ উত্তর (ওয়া আলাইকুমুস সালাম) দেওয়ার অভ্যাস করুন"],
  sources:[{label:"Al Quran Cloud API",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সুনান আবু দাউদ",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"halal-earning-riba",catKey:"halal",title:"হালাল উপার্জন ও সুদ থেকে বাঁচা",difficulty:"intermediate",
  summary:"ইসলামে হালাল উপার্জনের গুরুত্ব অপরিসীম এবং সুদ (রিবা) কুরআনে সুস্পষ্টভাবে হারাম ঘোষিত হয়েছে।",
  intro:"অর্থনৈতিক লেনদেনে সততা ইসলামি জীবনব্যবস্থার একটি মৌলিক অংশ। এই নিবন্ধে হালাল উপার্জন ও সুদের বিধান সংক্রান্ত কুরআনি প্রমাণ তুলে ধরা হয়েছে।",
  quran:[{surah:2,ayah:275}],
  quranNote:"সূরা আল-বাকারা ২:২৭৫ — আল্লাহ ব্যবসাকে হালাল ও সুদকে হারাম করেছেন।",
  hadith:[{collection:"abudawud",number:3326,note:"সুনান আবু দাউদ, কিতাবুল বুয়ু (বেচাকেনা ও ব্যবসায়িক লেনদেন অধ্যায়ের প্রথম হাদিস)।"}],
  explanation:"ইসলামে সম্পদ উপার্জনের পথ সৎ ও স্বচ্ছ হতে হবে — প্রতারণা, ওজনে কারচুপি, মিথ্যা বিজ্ঞাপন ও সুদভিত্তিক লেনদেন থেকে বিরত থাকা আবশ্যক। আধুনিক ব্যাংকিং ও অর্থনৈতিক লেনদেনে ঠিক কোনটি রিবার আওতায় পড়ে — এই বিষয়ে সমসাময়িক ইসলামি অর্থনীতিবিদদের মধ্যে বিস্তারিত ফিকহি আলোচনা ও কখনো কখনো মতভেদ রয়েছে; এ বিষয়ে চূড়ান্ত সিদ্ধান্তের জন্য যোগ্য আলেমের পরামর্শ প্রয়োজন।",
  lessons:["ব্যবসা হালাল, কিন্তু সুদ (রিবা) কুরআনে স্পষ্টভাবে হারাম","প্রতারণা ও ওজনে কারচুপি ইসলামে কঠোরভাবে নিষিদ্ধ","হালাল উপার্জন দোয়া কবুলের অন্যতম শর্ত হিসেবে বিবেচিত","সন্দেহজনক (মুশতাবাহ) বিষয় থেকে সতর্ক থাকা উত্তম"],
  practice:["ব্যবসায়িক লেনদেনে স্বচ্ছতা ও সততা বজায় রাখুন","সুদভিত্তিক ঋণ ও বিনিয়োগ থেকে যথাসম্ভব বিরত থাকুন","আর্থিক সিদ্ধান্তে সন্দেহ হলে নির্ভরযোগ্য আলেমের পরামর্শ নিন"],
  disputed:{agreed:"রিবা (সুদ) কুরআনে স্পষ্টভাবে হারাম — এ ব্যাপারে সকল আলেম একমত।",
    differs:"আধুনিক ব্যাংকিং ব্যবস্থার কোন কোন লেনদেন সরাসরি রিবার আওতায় পড়ে তা নিয়ে সমসাময়িক আলেমদের মধ্যে বিস্তারিত পর্যালোচনা ও কিছু ক্ষেত্রে মতভেদ রয়েছে।",
    positions:[{opinion:"এ বিষয়ে চূড়ান্ত ব্যক্তিগত সিদ্ধান্তের জন্য যোগ্য ইসলামি অর্থনীতি বিশেষজ্ঞ বা আলেমের পরামর্শ নেওয়া উচিত।",source:"লেখক এখানে কোনো ব্যক্তিগত ফতোয়া প্রদান করছে না।"}]},
  sources:[{label:"Al Quran Cloud API",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সুনান আবু দাউদ",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"seerah-uswah",catKey:"seerah",title:"রাসূলুল্লাহ ﷺ — উত্তম আদর্শ",difficulty:"beginner",
  summary:"আল্লাহ কুরআনে রাসূলুল্লাহ ﷺ-কে মুমিনদের জন্য উত্তম আদর্শ হিসেবে ঘোষণা করেছেন এবং তাঁর চরিত্রকে মহান বলে বর্ণনা করেছেন।",
  intro:"সীরাত অধ্যয়নের ভিত্তি হলো রাসূলুল্লাহ ﷺ-কে আদর্শ হিসেবে অনুসরণ করা। এই নিবন্ধে এই বিষয়ে কুরআনের সরাসরি প্রমাণ তুলে ধরা হয়েছে; বিস্তারিত সীরাতের ঘটনাবলি (জন্ম, হিজরত, যুদ্ধসমূহ ইত্যাদি) ভবিষ্যতে পৃথক, সূত্র-উল্লেখসহ নিবন্ধে যুক্ত করা হবে।",
  quran:[{surah:33,ayah:21}],
  quranNote:"সূরা আল-আহযাব ৩৩:২১ — 'নিশ্চয় তোমাদের জন্য রাসূলুল্লাহর মধ্যে রয়েছে উত্তম আদর্শ।'",
  quran2:[{surah:68,ayah:4}],
  quran2Note:"সূরা আল-কলাম ৬৮:৪ — 'নিশ্চয় আপনি মহান চরিত্রের অধিকারী।'",
  explanation:"এই দুটি আয়াত রাসূলুল্লাহ ﷺ-এর জীবন ও চরিত্রকে অনুসরণযোগ্য আদর্শ হিসেবে প্রতিষ্ঠিত করে। সীরাতের নির্দিষ্ট ঘটনা (যেমন হিজরতের তারিখ, যুদ্ধের বিস্তারিত বিবরণ) ঐতিহাসিক সীরাত গ্রন্থ ও হাদিস থেকে যাচাই-সাপেক্ষে ধাপে ধাপে যুক্ত হবে, যাতে দুর্বল বর্ণনা ও নির্ভরযোগ্য বর্ণনা স্পষ্টভাবে পৃথক থাকে।",
  lessons:["রাসূলুল্লাহ ﷺ মুমিনদের জন্য সর্বোত্তম আদর্শ","তাঁর চরিত্র কুরআনে 'মহান' বলে ঘোষিত হয়েছে","সীরাত অধ্যয়ন মানে শুধু ইতিহাস জানা নয়, বরং চরিত্র অনুসরণ করা","দুর্বল ঐতিহাসিক বর্ণনা ও নির্ভরযোগ্য বর্ণনা পৃথকভাবে চিহ্নিত হওয়া জরুরি"],
  practice:["রাসূলুল্লাহ ﷺ-এর জীবনী নির্ভরযোগ্য সীরাত গ্রন্থ থেকে অধ্যয়ন করুন","তাঁর চারিত্রিক গুণাবলি (সততা, ধৈর্য, দয়া) নিজ জীবনে প্রয়োগ করুন","দুর্বল বা অপ্রমাণিত কাহিনি ছড়ানো থেকে বিরত থাকুন"],
  relatedHistoryLink:true,
  sources:[{label:"Al Quran Cloud API",url:"https://alquran.cloud/api"}]
 },
 {id:"akhlaq-sabr",catKey:"akhlaq",title:"সবর (ধৈর্য) — ইসলামী নৈতিকতার একটি স্তম্ভ",difficulty:"beginner",
  summary:"সবর বা ধৈর্য ইসলামি চরিত্রের একটি মৌলিক গুণ, যা বিপদ, কষ্ট ও ইবাদতে অবিচল থাকার শক্তি জোগায়।",
  intro:"কুরআনে বারবার ধৈর্যশীলদের প্রশংসা ও সুসংবাদের কথা বলা হয়েছে। এই নিবন্ধে সবর সম্পর্কিত মূল কুরআনি প্রমাণ তুলে ধরা হয়েছে।",
  quran:[{surah:2,ayah:153}],
  quranNote:"সূরা আল-বাকারা ২:১৫৩ — 'হে ঈমানদারগণ, ধৈর্য ও সালাতের মাধ্যমে সাহায্য প্রার্থনা করো।'",
  quran2:[{surah:2,ayah:155},{surah:2,ayah:156},{surah:2,ayah:157}],
  quran2Note:"সূরা আল-বাকারা ২:১৫৫-১৫৭ — বিপদে ধৈর্যশীলদের জন্য সুসংবাদ ও আল্লাহর রহমতের প্রতিশ্রুতি।",
  hadith:[{collection:"abudawud",number:4773,note:"সুনান আবু দাউদ, কিতাবুল আদাব (চারিত্রিক ও আচরণগত বিষয়ের অধ্যায়ের প্রথম হাদিস)।"}],
  explanation:"সবরের তিনটি রূপ ঐতিহ্যগতভাবে আলোচিত হয়: আল্লাহর আনুগত্যে অবিচল থাকা, পাপ থেকে বিরত থাকতে ধৈর্য ধরা এবং বিপদ-মুসিবতে ধৈর্যধারণ করা। সবর মানে নিষ্ক্রিয়তা নয় বরং কষ্টের মধ্যেও আল্লাহর প্রতি আস্থা বজায় রাখা।",
  lessons:["সবর ঈমানের একটি গুরুত্বপূর্ণ অংশ","ধৈর্যশীলদের জন্য কুরআনে বিশেষ সুসংবাদ রয়েছে","সবর মানে চুপ করে সয়ে যাওয়া নয়, বরং আল্লাহর প্রতি আস্থা বজায় রেখে ধৈর্যধারণ","সালাত ও সবর একসাথে সাহায্যের মাধ্যম হিসেবে উল্লেখিত হয়েছে"],
  practice:["বিপদের সময় 'ইন্না লিল্লাহি ওয়া ইন্না ইলাইহি রাজিউন' পাঠ করুন","কষ্টের সময় সালাতের মাধ্যমে আল্লাহর সাহায্য প্রার্থনা করুন","রাগ নিয়ন্ত্রণ ও তাড়াহুড়ো এড়িয়ে ধৈর্যের অনুশীলন করুন"],
  sources:[{label:"Al Quran Cloud API",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সুনান আবু দাউদ",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"parents-rights",catKey:"family",title:"পিতা-মাতার প্রতি সদাচরণ",difficulty:"beginner",
  summary:"ইসলামে আল্লাহর ইবাদতের পরপরই পিতা-মাতার সাথে সদাচরণের নির্দেশ এসেছে — এটি সন্তানের উপর একটি গুরুত্বপূর্ণ দায়িত্ব।",
  intro:"পারিবারিক বন্ধনের মধ্যে পিতা-মাতার অধিকার ইসলামে বিশেষভাবে গুরুত্ব পেয়েছে। এই নিবন্ধে এ সম্পর্কিত কুরআনি প্রমাণ তুলে ধরা হয়েছে।",
  quran:[{surah:17,ayah:23},{surah:17,ayah:24}],
  quranNote:"সূরা আল-ইসরা ১৭:২৩-২৪ — পিতা-মাতার সাথে সদাচরণ, তাদের বৃদ্ধ বয়সে 'উফ' শব্দটিও না বলা এবং তাদের জন্য দোয়া করার নির্দেশ।",
  hadith:[{collection:"abudawud",number:2046,note:"সুনান আবু দাউদ, কিতাবুন নিকাহ (পারিবারিক জীবন সম্পর্কিত অধ্যায়ের প্রথম হাদিস)।"}],
  explanation:"কুরআনে আল্লাহর ইবাদতের নির্দেশের ঠিক পরেই পিতা-মাতার সাথে সদাচরণের কথা এসেছে, যা এই অধিকারের গুরুত্ব নির্দেশ করে। বৃদ্ধ বয়সে পিতা-মাতার যত্ন নেওয়া, তাদের সাথে নম্র ভাষায় কথা বলা ও তাদের জন্য দোয়া করা — এসবই এই সদাচরণের অংশ।",
  lessons:["আল্লাহর ইবাদতের পরই পিতা-মাতার অধিকার সবচেয়ে গুরুত্বপূর্ণ","বৃদ্ধ বয়সে পিতা-মাতাকে বিরক্তিসূচক কথাও বলা নিষেধ","পিতা-মাতার জন্য দোয়া করা সন্তানের দায়িত্ব","পিতা-মাতার অবাধ্যতা ইসলামে কবিরা গুনাহ হিসেবে গণ্য"],
  practice:["প্রতিদিন পিতা-মাতার জন্য দোয়া করার অভ্যাস গড়ুন","তাদের সাথে নম্র ও সম্মানজনক ভাষায় কথা বলুন","বৃদ্ধ বয়সে তাদের শারীরিক ও মানসিক যত্ন নিন"],
  sources:[{label:"Al Quran Cloud API",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সুনান আবু দাউদ",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"daily-morning-evening",catKey:"daily",title:"সকাল-সন্ধ্যার দৈনন্দিন আমল",difficulty:"beginner",
  summary:"সকাল-সন্ধ্যার যিকির ও দোয়া একজন মুমিনের দৈনন্দিন জীবনকে আল্লাহর স্মরণে যুক্ত রাখে এবং আত্মিক সুরক্ষা দেয়।",
  intro:"দিনের শুরু ও শেষ আল্লাহর স্মরণে করা সুন্নাহ। এই নিবন্ধে এই বিষয়ক কুরআনি নির্দেশনা তুলে ধরা হয়েছে; সুনির্দিষ্ট দোয়ার আরবি টেক্সট ও অনুবাদের জন্য নিচে দেওয়া <svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M7 11c-.5-2.8-.3-5.2.2-7 .2-.6.9-.6 1.1 0 .5 1.6.7 3.6.6 5.4'/><path d='M4.7 12.3c-.9-2.4-1.2-4.5-1-6.1.1-.6.9-.6 1.1 0 .8 1.5 1.4 3.2 1.6 4.9'/><path d='M9.3 10.2c.1-1.8.4-3.3.9-4.2.3-.5.9-.5 1.1 0 .4.9.7 2.3 .8 4.1'/><path d='M3.8 13.8c3.6-1.3 5.4-.5 6.1 2 .4 1.7-.3 3.4-1.6 4.5'/><path d='M17 11c.5-2.8.3-5.2-.2-7-.2-.6-.9-.6-1.1 0-.5 1.6-.7 3.6-.6 5.4'/><path d='M19.3 12.3c.9-2.4 1.2-4.5 1-6.1-.1-.6-.9-.6-1.1 0-.8 1.5-1.4 3.2-1.6 4.9'/><path d='M14.7 10.2c-.1-1.8-.4-3.3-.9-4.2-.3-.5-.9-.5-1.1 0-.4.9-.7 2.3 .8 4.1'/><path d='M20.2 13.8c-3.6-1.3-5.4-.5-6.1 2-.4 1.7.3 3.4 1.6 4.5'/></svg> দোয়া ও আমল সেকশনের 'সকাল-সন্ধ্যা' বিভাগ দেখুন, যেখানে Hisn al-Muslim সংকলন থেকে যাচাইকৃত দোয়া সরাসরি লোড হয়।",
  quran:[{surah:33,ayah:41}],
  quranNote:"সূরা আল-আহযাব ৩৩:৪১ — 'হে ঈমানদারগণ, আল্লাহকে বেশি বেশি স্মরণ করো।'",
  hadith:[{collection:"abudawud",number:4596,note:"সুনান আবু দাউদ, কিতাবুস সুন্নাহ (রাসূলুল্লাহ ﷺ-এর আদর্শ অনুসরণ সম্পর্কিত অধ্যায়ের প্রথম হাদিস)।"}],
  explanation:"দৈনন্দিন জীবনের প্রতিটি কাজ — ঘুম থেকে ওঠা, খাওয়া, ঘর থেকে বের হওয়া — নির্দিষ্ট দোয়ার মাধ্যমে শুরু ও শেষ করা সুন্নাহ। এই দোয়াগুলোর প্রকৃত আরবি টেক্সট এখানে পুনরায় না লিখে সরাসরি দোয়া ও আমল সেকশনের যাচাইকৃত লাইভ ডেটার সাথে যুক্ত করা হয়েছে, যাতে কোনো দোয়া ভুলভাবে প্রতিলিপি না হয়।",
  lessons:["দিনের শুরু ও শেষ আল্লাহর স্মরণে করা সুন্নাহ","নিয়মিত যিকির অন্তরে প্রশান্তি আনে","ছোট ছোট দোয়া প্রতিদিনের জীবনকে ইবাদতে পরিণত করে","ধারাবাহিকতা রক্ষা করা এককালীন বেশি আমলের চেয়ে উত্তম"],
  practice:["সকালে ঘুম থেকে উঠে ও রাতে ঘুমানোর আগে নির্ধারিত দোয়া পড়ুন","<svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M7 11c-.5-2.8-.3-5.2.2-7 .2-.6.9-.6 1.1 0 .5 1.6.7 3.6.6 5.4'/><path d='M4.7 12.3c-.9-2.4-1.2-4.5-1-6.1.1-.6.9-.6 1.1 0 .8 1.5 1.4 3.2 1.6 4.9'/><path d='M9.3 10.2c.1-1.8.4-3.3.9-4.2.3-.5.9-.5 1.1 0 .4.9.7 2.3 .8 4.1'/><path d='M3.8 13.8c3.6-1.3 5.4-.5 6.1 2 .4 1.7-.3 3.4-1.6 4.5'/><path d='M17 11c.5-2.8.3-5.2-.2-7-.2-.6-.9-.6-1.1 0-.5 1.6-.7 3.6-.6 5.4'/><path d='M19.3 12.3c.9-2.4 1.2-4.5 1-6.1-.1-.6-.9-.6-1.1 0-.8 1.5-1.4 3.2-1.6 4.9'/><path d='M14.7 10.2c-.1-1.8-.4-3.3-.9-4.2-.3-.5-.9-.5-1.1 0-.4.9-.7 2.3 .8 4.1'/><path d='M20.2 13.8c-3.6-1.3-5.4-.5-6.1 2-.4 1.7.3 3.4 1.6 4.5'/></svg> দোয়া ও আমল সেকশন থেকে 'সকাল-সন্ধ্যা' বিভাগের দোয়াগুলো মুখস্থ করুন","দৈনন্দিন কাজের আগে-পরে ছোট দোয়া পড়ার অভ্যাস গড়ুন"],
  relatedDua:"সকাল-সন্ধ্যা",
  sources:[{label:"Al Quran Cloud API",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সুনান আবু দাউদ",url:"https://github.com/fawazahmed0/hadith-api"},{label:"api.islamic.app — Hisn al-Muslim দোয়া সংকলন",url:"https://api.islamic.app"}]
 },
 {id:"dua-acceptance",catKey:"dhikr",title:"দোয়া কবুলের শর্ত ও আল্লাহর নৈকট্য",difficulty:"beginner",
  summary:"আল্লাহ বান্দার অত্যন্ত নিকটে এবং তিনি প্রতিটি ডাকের জবাব দেন — এই প্রতিশ্রুতি কুরআনে সরাসরি উল্লেখ রয়েছে।",
  intro:"দোয়া মুমিনের সবচেয়ে শক্তিশালী অস্ত্র। এই নিবন্ধে দোয়া সম্পর্কিত মূল কুরআনি প্রতিশ্রুতি তুলে ধরা হয়েছে; নির্দিষ্ট উপলক্ষের দোয়ার জন্য নিচের <svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M7 11c-.5-2.8-.3-5.2.2-7 .2-.6.9-.6 1.1 0 .5 1.6.7 3.6.6 5.4'/><path d='M4.7 12.3c-.9-2.4-1.2-4.5-1-6.1.1-.6.9-.6 1.1 0 .8 1.5 1.4 3.2 1.6 4.9'/><path d='M9.3 10.2c.1-1.8.4-3.3.9-4.2.3-.5.9-.5 1.1 0 .4.9.7 2.3 .8 4.1'/><path d='M3.8 13.8c3.6-1.3 5.4-.5 6.1 2 .4 1.7-.3 3.4-1.6 4.5'/><path d='M17 11c.5-2.8.3-5.2-.2-7-.2-.6-.9-.6-1.1 0-.5 1.6-.7 3.6-.6 5.4'/><path d='M19.3 12.3c.9-2.4 1.2-4.5 1-6.1-.1-.6-.9-.6-1.1 0-.8 1.5-1.4 3.2-1.6 4.9'/><path d='M14.7 10.2c-.1-1.8-.4-3.3-.9-4.2-.3-.5-.9-.5-1.1 0-.4.9-.7 2.3 .8 4.1'/><path d='M20.2 13.8c-3.6-1.3-5.4-.5-6.1 2-.4 1.7.3 3.4 1.6 4.5'/></svg> দোয়া ও আমল সেকশন দেখুন।",
  quran:[{surah:2,ayah:186}],
  quranNote:"সূরা আল-বাকারা ২:১৮৬ — 'আর যখন আমার বান্দারা আমার সম্পর্কে তোমাকে জিজ্ঞাসা করে, তখন (বলে দাও) আমি নিকটেই আছি। আমি প্রার্থনাকারীর প্রার্থনায় সাড়া দিই, যখন সে আমাকে ডাকে।'",
  hadith:[{collection:"bukhari",number:1,note:"সহিহ আল-বুখারির প্রথম হাদিস — নিয়তের গুরুত্ব, যা দোয়ায় ইখলাসের সাথে সম্পর্কিত।"}],
  explanation:"দোয়া কবুলের কিছু শর্ত ও আদব হাদিসে বর্ণিত হয়েছে — যেমন হালাল উপার্জন, একাগ্রতা, দৃঢ় বিশ্বাস ও আল্লাহর প্রশংসা ও দরুদ দিয়ে দোয়া শুরু করা। প্রতিটি নির্দিষ্ট দোয়া ও তার হাদিস-রেফারেন্স ভিন্ন ভিন্নভাবে যাচাই-সাপেক্ষে দোয়া ও আমল সেকশনে যুক্ত রয়েছে।",
  lessons:["আল্লাহ বান্দার অত্যন্ত নিকটে এবং তিনি দোয়া শোনেন","দোয়া কবুলের জন্য একাগ্রতা ও দৃঢ় বিশ্বাস জরুরি","হালাল উপার্জন দোয়া কবুলের একটি গুরুত্বপূর্ণ শর্ত","দোয়া প্রত্যাখ্যাত হয় না — তা সরাসরি কবুল হয়, বিপদ থেকে রক্ষা করে বা আখিরাতের জন্য জমা থাকে"],
  practice:["দোয়ার শুরুতে আল্লাহর প্রশংসা ও রাসূলুল্লাহ ﷺ-এর প্রতি দরুদ পাঠ করুন","দৃঢ় বিশ্বাস ও একাগ্রতার সাথে দোয়া করুন","<svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M7 11c-.5-2.8-.3-5.2.2-7 .2-.6.9-.6 1.1 0 .5 1.6.7 3.6.6 5.4'/><path d='M4.7 12.3c-.9-2.4-1.2-4.5-1-6.1.1-.6.9-.6 1.1 0 .8 1.5 1.4 3.2 1.6 4.9'/><path d='M9.3 10.2c.1-1.8.4-3.3.9-4.2.3-.5.9-.5 1.1 0 .4.9.7 2.3 .8 4.1'/><path d='M3.8 13.8c3.6-1.3 5.4-.5 6.1 2 .4 1.7-.3 3.4-1.6 4.5'/><path d='M17 11c.5-2.8.3-5.2-.2-7-.2-.6-.9-.6-1.1 0-.5 1.6-.7 3.6-.6 5.4'/><path d='M19.3 12.3c.9-2.4 1.2-4.5 1-6.1-.1-.6-.9-.6-1.1 0-.8 1.5-1.4 3.2-1.6 4.9'/><path d='M14.7 10.2c-.1-1.8-.4-3.3-.9-4.2-.3-.5-.9-.5-1.1 0-.4.9-.7 2.3 .8 4.1'/><path d='M20.2 13.8c-3.6-1.3-5.4-.5-6.1 2-.4 1.7.3 3.4 1.6 4.5'/></svg> দোয়া ও আমল সেকশন থেকে বিভিন্ন উপলক্ষের যাচাইকৃত দোয়া শিখুন"],
  relatedDua:"বিপদের",
  sources:[{label:"Al Quran Cloud API",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0)",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"shirk-meaning",catKey:"aqeedah",title:"শিরক কী? — তাওহীদ পরিপন্থী সবচেয়ে বড় পাপ",difficulty:"intermediate",
  summary:"শিরক অর্থ ইবাদত, আনুগত্য বা বিশ্বাসে আল্লাহর সাথে অন্য কাউকে শরিক করা। কুরআনে একে সবচেয়ে বড় জুলুম এবং তওবা ছাড়া মৃত্যু হলে ক্ষমার অযোগ্য পাপ বলা হয়েছে।",
  intro:"তাওহীদের ঠিক বিপরীত অবস্থান হলো শিরক। তাওহীদ যেমন ইসলামের ভিত্তি, শিরক তেমনি সেই ভিত্তি ধ্বংসকারী সবচেয়ে গুরুতর পাপ। এই নিবন্ধে শিরকের অর্থ, তার বিভিন্ন রূপ এবং তা থেকে বাঁচার উপায় নিয়ে আলোচনা করা হয়েছে।",
  quran:[{surah:4,ayah:48}],
  quranNote:"সূরা আন-নিসা ৪:৪৮ — 'নিশ্চয় আল্লাহ তাঁর সাথে শরিক করাকে ক্ষমা করেন না, তবে এছাড়া অন্য যা কিছু, তা যাকে ইচ্ছা ক্ষমা করে দেন।'",
  quran2:[{surah:31,ayah:13}],
  quran2Note:"সূরা লুকমান ৩১:১৩ — লুকমান (আঃ) তাঁর পুত্রকে উপদেশ দিচ্ছেন, 'হে বৎস, আল্লাহর সাথে শরিক করো না, নিশ্চয় শিরক এক বিরাট জুলুম।'",
  hadith:[{collection:"bukhari",number:6273,note:"সহিহ আল-বুখারি ৬২৭৩ — সবচেয়ে বড় গুনাহ কী জানতে চাইলে রাসূলুল্লাহ ﷺ সবার প্রথমে আল্লাহর সাথে শরিক করার কথা উল্লেখ করেন, এরপর পিতা-মাতার অবাধ্যতা।"}],
  explanation:"আলেমগণ শিরককে সাধারণত দুই ভাগে ভাগ করেন। প্রথমত, শিরকে আকবার (বড় শিরক) — যেমন আল্লাহ ছাড়া অন্য কারো কাছে সরাসরি প্রার্থনা করা, কবর বা মূর্তির কাছে সাহায্য চাওয়া, অথবা আল্লাহ ছাড়া অন্য কাউকে সৃষ্টি, রিযিক বা পরিচালনায় সমান ক্ষমতাসম্পন্ন মনে করা। এই ধরনের শিরক ব্যক্তিকে ইসলামের গণ্ডি থেকে বের করে দেয়, যদি তওবা না করে মৃত্যুবরণ করে। দ্বিতীয়ত, শিরকে আসগার (ছোট শিরক) — যেমন লোক দেখানোর জন্য (রিয়া) কোনো ভালো কাজ করা, অথবা আল্লাহর নাম ছাড়া অন্য কারো নামে কসম করা। এটি ইসলাম থেকে বের করে না দিলেও তাওহীদের পূর্ণতাকে ক্ষতিগ্রস্ত করে এবং অত্যন্ত গুরুতর গুনাহ হিসেবে বিবেচিত। রিয়া সম্পর্কে হাদিসে একে 'ছোট শিরক' (আশ-শিরকুল আসগার) বলা হয়েছে, এবং একে গোপন শিরকও বলা হয়, কারণ তা অন্তরে লুকিয়ে থাকে ও নিজের অজান্তেই ঘটে যেতে পারে। শিরককে সবচেয়ে বড় পাপ বলার কারণ হলো — এটি সরাসরি আল্লাহর একত্ব ও অধিকারের বিরুদ্ধে যায়, যেখানে অন্য পাপ মানুষ নিজের বা অন্যের বিরুদ্ধে করে। তবে যতদিন জীবিত আছে, শিরক থেকে আন্তরিক তওবা করলে আল্লাহ তা ক্ষমা করে দেন — এই দরজা সবসময় খোলা।",
  lessons:["শিরক তাওহীদের সরাসরি বিপরীত এবং ইসলামের গণ্ডি বিনষ্টকারী গুনাহ","বড় শিরক (আকবার) ও ছোট শিরক (আসগার) — দুই ধরনের শিরক থেকেই সতর্ক থাকতে হবে","রিয়া বা লোক দেখানো আমল ছোট শিরকের একটি রূপ","তওবা ছাড়া শিরক অবস্থায় মৃত্যু হলে তা ক্ষমার অযোগ্য, কিন্তু জীবিত অবস্থায় তওবার দরজা খোলা"],
  practice:["ইবাদতের সময় নিয়ত শুধু আল্লাহর সন্তুষ্টির জন্য আছে কিনা তা যাচাই করুন","সাহায্য, প্রার্থনা ও ভরসা কেবল আল্লাহর কাছে রাখার অভ্যাস গড়ুন","লোক দেখানো আমল থেকে সতর্ক থাকতে নিয়মিত আত্ম-পর্যালোচনা করুন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"iman-six-pillars",catKey:"aqeedah",title:"ঈমানের মৌলিক বিষয়সমূহ — ৬ স্তম্ভ",difficulty:"beginner",
  summary:"ঈমান বা বিশ্বাসের ছয়টি মৌলিক স্তম্ভ রয়েছে — আল্লাহ, ফেরেশতা, আসমানি কিতাব, নবী-রাসূল, আখিরাত ও তাকদীরের প্রতি বিশ্বাস। বিখ্যাত জিবরাইল (আঃ)-এর হাদিসে এই ছয়টি স্তম্ভ স্পষ্টভাবে বর্ণিত হয়েছে।",
  intro:"একদিন এক অপরিচিত ব্যক্তি রাসূলুল্লাহ ﷺ-এর কাছে এসে ইসলাম, ঈমান ও ইহসান সম্পর্কে প্রশ্ন করেন — পরে জানা যায় তিনি ছিলেন জিবরাইল (আঃ), যিনি সাহাবিদের দ্বীন শিক্ষা দিতে এসেছিলেন। এই বিখ্যাত হাদিসেই ঈমানের ছয়টি স্তম্ভ সবচেয়ে স্পষ্টভাবে বর্ণিত হয়েছে।",
  quran:[{surah:2,ayah:285}],
  quranNote:"সূরা আল-বাকারা ২:২৮৫ — 'রাসূল বিশ্বাস স্থাপন করেছেন তাঁর প্রতি যা তাঁর রবের পক্ষ থেকে অবতীর্ণ হয়েছে, আর মুমিনরাও। তাদের প্রত্যেকে আল্লাহ, তাঁর ফেরেশতাগণ, তাঁর কিতাবসমূহ ও তাঁর রাসূলগণে বিশ্বাস স্থাপন করেছে।'",
  hadith:[{collection:"muslim",number:8,note:"সহিহ মুসলিম ৮ — বিখ্যাত জিবরাইল (আঃ)-এর হাদিস, যেখানে ইসলাম, ঈমান ও ইহসানের সংজ্ঞা বর্ণিত হয়েছে। ঈমান সম্পর্কে রাসূলুল্লাহ ﷺ বলেন: আল্লাহ, তাঁর ফেরেশতাগণ, তাঁর কিতাবসমূহ, তাঁর রাসূলগণ, শেষ দিবস এবং তাকদীরের ভালো-মন্দে বিশ্বাস স্থাপন করা।"}],
  explanation:"এই হাদিসে বর্ণিত ছয়টি স্তম্ভ হলো: (১) আল্লাহর প্রতি বিশ্বাস — তিনি এক ও অদ্বিতীয়; (২) ফেরেশতাদের প্রতি বিশ্বাস — তাঁরা নূরের তৈরি, সর্বদা আল্লাহর আনুগত্যে নিয়োজিত সৃষ্টি; (৩) আসমানি কিতাবসমূহে বিশ্বাস — তাওরাত, ইঞ্জিল, যাবুর ও সর্বশেষ ও সংরক্ষিত কিতাব কুরআন; (৪) নবী-রাসূলগণে বিশ্বাস — আদম (আঃ) থেকে শুরু করে সর্বশেষ নবী মুহাম্মদ ﷺ পর্যন্ত প্রেরিত সকল নবী-রাসূল; (৫) আখিরাত বা শেষ দিবসে বিশ্বাস — কিয়ামত, পুনরুত্থান, হিসাব ও প্রতিদান; (৬) তাকদীরে বিশ্বাস — ভালো-মন্দ সবকিছু আল্লাহর জ্ঞান ও ইচ্ছার অধীন, যদিও মানুষ তার কাজের জন্য দায়ী ও জবাবদিহি করতে বাধ্য। এই ছয়টি বিষয় একে অপরের সাথে গভীরভাবে সম্পর্কিত এবং ইসলামী আকীদার মূল কাঠামো গঠন করে। আকীদা বিষয়ক ক্লাসিক্যাল গ্রন্থসমূহে (যেমন আল-আকীদাহ আত-তহাবিয়্যাহ) এই ছয় স্তম্ভের প্রতিটি বিষয়ে বিস্তারিত ব্যাখ্যা পাওয়া যায়।",
  lessons:["ঈমানের ছয়টি স্তম্ভ একে অপরের সাথে অবিচ্ছেদ্যভাবে জড়িত","জিবরাইল (আঃ)-এর হাদিস ইসলাম, ঈমান ও ইহসান — তিনটি বিষয়কে একসাথে স্পষ্ট করে","তাকদীরে বিশ্বাস মানে মানুষের নিজের কাজের দায়িত্ব অস্বীকার করা নয়","ঈমান শুধু মৌখিক স্বীকৃতি নয়, বরং অন্তরের দৃঢ় বিশ্বাস"],
  practice:["ছয়টি স্তম্ভের প্রতিটি সম্পর্কে আলাদাভাবে জ্ঞান অর্জন করুন","আল্লাহর ফেরেশতা ও পূর্ববর্তী নবীদের সম্পর্কে কুরআনের বর্ণনা পড়ুন","তাকদীরের ভালো-মন্দে ধৈর্য ও সন্তুষ্টি বজায় রাখার চেষ্টা করুন"],
  sources:[{label:"Al Quran Cloud API",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ মুসলিম",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"wudu-taharah",catKey:"salah",title:"ওযু ও তাহারাত — সালাতের পূর্বশর্ত",difficulty:"beginner",
  summary:"তাহারাত বা পবিত্রতা সালাতের প্রথম শর্ত। কুরআনে ওযুর নিয়ম স্পষ্টভাবে বর্ণিত হয়েছে এবং হাদিসে বলা হয়েছে, ওযু ছাড়া সালাত কবুল হয় না।",
  intro:"সালাতে দাঁড়ানোর আগে শরীর, পোশাক ও স্থান পবিত্র হওয়া জরুরি। এই নিবন্ধে ওযুর কুরআনি ভিত্তি ও এর গুরুত্ব সম্পর্কিত হাদিস তুলে ধরা হয়েছে।",
  quran:[{surah:5,ayah:6}],
  quranNote:"সূরা আল-মায়িদাহ ৫:৬ — 'হে মুমিনগণ, যখন তোমরা সালাতের জন্য দাঁড়াতে চাও, তখন তোমাদের মুখমণ্ডল ও কনুই পর্যন্ত হাত ধুয়ে নাও, এবং মাথা মাসেহ করো ও পা টাখনু পর্যন্ত ধুয়ে নাও।'",
  hadith:[{collection:"bukhari",number:6954,note:"সহিহ আল-বুখারি ৬৯৫৪ — আবু হুরায়রা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেন, কারো ওযু ভেঙে গেলে পুনরায় ওযু না করা পর্যন্ত আল্লাহ তার সালাত কবুল করেন না।"}],
  explanation:"ওযু শুধু শারীরিক পরিচ্ছন্নতা নয়, এটি সালাতের বৈধতার একটি শর্ত। ওযু ভঙ্গের কারণ হিসেবে হাদিসে পেশাব-পায়খানা, বায়ু নির্গত হওয়া, গভীর ঘুম ইত্যাদি উল্লেখিত হয়েছে। ওযুর ফরজ অংশ — মুখমণ্ডল, হাত কনুই পর্যন্ত, মাথার কিছু অংশ মাসেহ এবং পা টাখনু পর্যন্ত ধোয়া — কুরআনে সরাসরি উল্লেখিত। এছাড়া কুলি করা, নাকে পানি দেওয়া ইত্যাদি সুন্নাহভিত্তিক অতিরিক্ত আমল হাদিসে বর্ণিত হয়েছে, যেগুলোর ফরজ-সুন্নাহ শ্রেণিবিন্যাসে বিভিন্ন মাযহাবের মধ্যে কিছু ফিকহি পার্থক্য রয়েছে। পানি না পাওয়া গেলে বা পানি ব্যবহারে অক্ষম হলে তায়াম্মুমের বিধানও একই আয়াতে উল্লেখিত আছে, যা ইসলামের সহজতা ও উদারতার একটি নিদর্শন।",
  lessons:["পবিত্রতা (তাহারাত) সালাত বৈধ হওয়ার প্রথম শর্ত","ওযু ভেঙে গেলে পুনরায় ওযু ছাড়া সালাত কবুল হয় না","কুরআনেই ওযুর মৌলিক নিয়ম স্পষ্টভাবে বর্ণিত আছে","পানি না থাকলে তায়াম্মুমের বিধান ইসলামের সহজতার পরিচায়ক"],
  practice:["ওযুর প্রতিটি অঙ্গ যথাযথভাবে ধোয়ার প্রতি মনোযোগী হোন","ওযু ভঙ্গের কারণগুলো সম্পর্কে সচেতন থাকুন","ওযুর সময় বিসমিল্লাহ বলে শুরু করার সুন্নাহ অনুসরণ করুন"],
  disputed:{agreed:"ওযু সালাতের জন্য শর্ত এবং কুরআনে বর্ণিত ফরজ অংশগুলো (মুখমণ্ডল, হাত, মাথা মাসেহ, পা ধোয়া) পালন করা আবশ্যক — এ ব্যাপারে সকল মাযহাব একমত।",
    differs:"ওযুর অতিরিক্ত সুন্নাহভিত্তিক অংশ (যেমন কুলি করা, নাকে পানি দেওয়া, মাথা সম্পূর্ণ না আংশিক মাসেহ করা) ফরজ না সুন্নাহ তা নিয়ে মাযহাবগুলোর মধ্যে বিস্তারিত ফিকহি পার্থক্য রয়েছে।",
    positions:[{opinion:"প্রতিটি মাযহাব নিজস্ব দলিলভিত্তিক পদ্ধতিতে এসব অতিরিক্ত অংশের বিধান নির্ধারণ করে।",source:"সংশ্লিষ্ট ফিকহ গ্রন্থাবলি — এখানে কোনো একটি মতকে সর্বসম্মত হিসেবে উপস্থাপন করা হয়নি।"}]},
  sources:[{label:"Al Quran Cloud API",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"salah-jamaah",catKey:"salah",title:"জামাতে সালাতের ফযীলত",difficulty:"beginner",
  summary:"জামাতে সালাত আদায় করলে একাকী সালাত আদায়ের চেয়ে সাতাশ গুণ বেশি সওয়াব পাওয়া যায় — এই ফযীলত সহিহ হাদিসে স্পষ্টভাবে বর্ণিত।",
  intro:"মসজিদে জামাতের সাথে সালাত আদায় ইসলামে অত্যন্ত গুরুত্বপূর্ণ একটি আমল, যা মুসলিম সমাজে ঐক্য ও সংহতি তৈরি করে। এই নিবন্ধে জামাতে সালাতের ফযীলত সম্পর্কিত হাদিস তুলে ধরা হয়েছে।",
  hadith:[{collection:"bukhari",number:645,note:"সহিহ আল-বুখারি ৬৪৫ — আব্দুল্লাহ ইবনে উমর (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেন, জামাতে সালাত একাকী সালাতের চেয়ে সাতাশ গুণ বেশি মর্যাদাপূর্ণ।"}],
  explanation:"জামাতে সালাতের এই বিশাল সওয়াবের পেছনে একাধিক হিকমত রয়েছে — মুসল্লিদের মধ্যে পরিচিতি ও ভ্রাতৃত্ব বৃদ্ধি, দরিদ্র-ধনী নির্বিশেষে একসাথে দাঁড়ানোর মাধ্যমে সাম্যের শিক্ষা, এবং মসজিদমুখী জীবনযাপনের অভ্যাস গঠন। জামাতে সালাত ফরজ, ওয়াজিব, নাকি অত্যন্ত গুরুত্বপূর্ণ সুন্নাহ — এই বিষয়ে আলেমদের মধ্যে বিস্তারিত ফিকহি আলোচনা রয়েছে; অধিকাংশ আলেম একে পুরুষদের জন্য অত্যন্ত গুরুত্বপূর্ণ ও তাগিদপূর্ণ আমল বলে মনে করেন, বিশেষত সুস্থ ও সামর্থ্যবান ব্যক্তিদের জন্য। বৈধ ওজর (যেমন অসুস্থতা, ভ্রমণ, ভারী বৃষ্টি) থাকলে জামাতে অনুপস্থিত থাকার অনুমতি হাদিসে উল্লেখিত আছে। নারীদের জন্য ঘরে সালাত আদায় করা অধিক উত্তম বলে অধিকাংশ ফিকহবিদ মত দিয়েছেন, তবে মসজিদে গিয়ে জামাতে শরিক হওয়াও তাদের জন্য বৈধ।",
  lessons:["জামাতে সালাত একাকী সালাতের চেয়ে সাতাশ গুণ বেশি সওয়াবের","জামাত মুসলিম সমাজে ভ্রাতৃত্ব ও ঐক্য গড়ে তোলে","বৈধ ওজর থাকলে জামাতে অনুপস্থিত থাকার অনুমতি রয়েছে","জামাতে সালাত সাম্য ও বিনয়ের বাস্তব শিক্ষা দেয়"],
  practice:["সম্ভব হলে পাঁচ ওয়াক্ত সালাত মসজিদে জামাতের সাথে আদায় করুন","প্রথম কাতারে দাঁড়ানোর চেষ্টা করুন ও কাতার সোজা রাখুন","জামাতে অনুপস্থিত থাকলে তার কারণ বৈধ কিনা তা যাচাই করুন"],
  sources:[{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"laylatul-qadr",catKey:"sawm",title:"লাইলাতুল কদর — হাজার মাসের চেয়ে উত্তম রাত",difficulty:"beginner",
  summary:"লাইলাতুল কদর রমজানের শেষ দশকের এক বিশেষ রাত, যা কুরআনে হাজার মাসের চেয়ে উত্তম বলে বর্ণিত হয়েছে। এই রাতে ইবাদতকারীর পূর্বের গুনাহ ক্ষমা করা হয়।",
  intro:"রমজানের শেষ দশ রাতের মধ্যে এমন এক রাত লুকিয়ে আছে যার ইবাদত হাজার মাসের ইবাদতের চেয়ে উত্তম। এই নিবন্ধে লাইলাতুল কদরের কুরআনি ও হাদিস ভিত্তিক গুরুত্ব তুলে ধরা হয়েছে।",
  quran:[{surah:97,ayah:1},{surah:97,ayah:2},{surah:97,ayah:3},{surah:97,ayah:4},{surah:97,ayah:5}],
  quranNote:"সূরা আল-কদর (৯৭:১-৫) সম্পূর্ণভাবে এই রাতের বর্ণনায় নাযিলকৃত — 'নিশ্চয় আমি এই কুরআন নাযিল করেছি লাইলাতুল কদরে। ... লাইলাতুল কদর হাজার মাসের চেয়ে উত্তম।'",
  hadith:[{collection:"bukhari",number:2014,note:"সহিহ আল-বুখারি ২০১৪ — আবু হুরায়রা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেন, যে ব্যক্তি ঈমান ও সওয়াবের আশায় লাইলাতুল কদরে (নফল) নামাজে দাঁড়ায়, তার পূর্বের গুনাহ ক্ষমা করে দেওয়া হয়।"}],
  explanation:"লাইলাতুল কদরের সঠিক তারিখ নির্দিষ্টভাবে বলা হয়নি, তবে হাদিসে রমজানের শেষ দশকের বেজোড় রাতগুলোতে (২১, ২৩, ২৫, ২৭, ২৯ তম রাত) এই রাত খোঁজার নির্দেশ দেওয়া হয়েছে, এবং ২৭ তম রাত এক্ষেত্রে সবচেয়ে বেশি আলোচিত। এই রাতের বিশেষত্ব হলো — এতে কুরআন নাযিল শুরু হয়েছিল, ফেরেশতারা অবতরণ করেন, এবং এটি শান্তির রাত হিসেবে ভোর পর্যন্ত অব্যাহত থাকে। এই রাত নির্দিষ্ট তারিখে না রাখার পেছনে হিকমত হলো, যাতে মুসলিমরা পুরো শেষ দশক জুড়ে বেশি বেশি ইবাদতে মনোযোগী থাকে, শুধু একটি রাতে সীমাবদ্ধ না থেকে। রাসূলুল্লাহ ﷺ নিজে শেষ দশকে ইতিকাফ করতেন এবং পরিবারের সদস্যদের জাগিয়ে রাত জেগে ইবাদতে উৎসাহিত করতেন বলে হাদিসে বর্ণিত আছে।",
  lessons:["লাইলাতুল কদর হাজার মাসের ইবাদতের চেয়ে উত্তম","এই রাতের সঠিক তারিখ অনিশ্চিত রাখা হয়েছে যাতে পুরো শেষ দশক ইবাদতে ব্যয় হয়","ঈমান ও সওয়াবের নিয়তে ইবাদত করলে পূর্বের গুনাহ ক্ষমা হয়","বেজোড় রাত, বিশেষত ২৭ তম রাত, এই রাতের সম্ভাবনা হিসেবে সর্বাধিক আলোচিত"],
  practice:["রমজানের শেষ দশ রাতে অতিরিক্ত নফল নামাজ ও কুরআন তিলাওয়াতে মনোযোগী হোন","বেজোড় রাতগুলোতে বিশেষভাবে দোয়া ও ইস্তিগফারে সময় ব্যয় করুন","সম্ভব হলে শেষ দশকে ইতিকাফের চেষ্টা করুন"],
  sources:[{label:"Al Quran Cloud API",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"shawwal-six-fasts",catKey:"sawm",title:"নফল রোজা ও শাওয়ালের ছয় রোজা",difficulty:"beginner",
  summary:"রমজানের ফরজ রোজার পর শাওয়াল মাসে ছয়টি নফল রোজা রাখলে সারা বছর রোজা রাখার সওয়াব পাওয়া যায় — এই ফযীলত সহিহ হাদিসে বর্ণিত।",
  intro:"রমজান শেষ হওয়ার পরও রোজার সওয়াব অব্যাহত রাখার একটি সহজ উপায় হলো শাওয়াল মাসের ছয়টি নফল রোজা। এই নিবন্ধে এই আমলের হাদিস-ভিত্তিক ফযীলত তুলে ধরা হয়েছে।",
  hadith:[{collection:"muslim",number:1164,note:"সহিহ মুসলিম ১১৬৪ — আবু আইয়ুব আল-আনসারি (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেন, যে ব্যক্তি রমজানের রোজা রাখার পর শাওয়াল মাসে ছয়টি রোজা রাখে, তা যেন সারা বছর রোজা রাখার সমতুল্য।"}],
  explanation:"আলেমগণ এই হাদিসের হিসাব ব্যাখ্যা করেছেন এভাবে — ইসলামে একটি নেক আমলের সওয়াব দশ গুণ পর্যন্ত বৃদ্ধি পায়, তাই ত্রিশ দিনের রমজান রোজা তিনশত দিনের সমতুল্য এবং ছয় দিনের শাওয়াল রোজা ষাট দিনের সমতুল্য গণ্য হয়, যা মিলিয়ে সম্পূর্ণ এক বছরের (৩৬০ দিন) সমান হয়। এই ছয় রোজা ফরজ নয়, বরং মুস্তাহাব (উৎসাহিত নফল) আমল। এগুলো ঈদুল ফিতরের পরদিন থেকে শুরু করে শাওয়াল মাসের যেকোনো সময়ে, একটানা বা বিচ্ছিন্নভাবে রাখা যায় — এতে যথেষ্ট নমনীয়তা রয়েছে। যাদের রমজানের কাযা রোজা বাকি আছে, তাদের জন্য প্রথমে কাযা আদায় করা উত্তম কিনা এ বিষয়ে আলেমদের মাঝে কিছুটা মতভেদ থাকলেও অধিকাংশ আলেম মনে করেন কাযা আগে আদায় করাই শ্রেয়।",
  lessons:["শাওয়ালের ছয় রোজা রমজান-পরবর্তী রোজার ধারাবাহিকতা বজায় রাখে","এই ছয় রোজায় সারা বছর রোজা রাখার সমতুল্য সওয়াব পাওয়া যায়","এই রোজা ফরজ নয়, বরং উৎসাহিত নফল আমল","রোজাগুলো একটানা বা বিচ্ছিন্নভাবে, সুবিধামতো রাখা যায়"],
  practice:["ঈদের পরদিন থেকে শাওয়াল মাসের মধ্যে সুবিধাজনক সময়ে ছয়টি রোজা রাখার পরিকল্পনা করুন","রমজানের কাযা রোজা থাকলে তা আগে সম্পন্ন করার চেষ্টা করুন","রোজার ধারাবাহিকতা বজায় রেখে আত্মসংযমের অভ্যাস অব্যাহত রাখুন"],
  sources:[{label:"hadith-api (fawazahmed0) — সহিহ মুসলিম",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"belief-angels",catKey:"aqeedah",title:"ফেরেশতাদের প্রতি ঈমান",difficulty:"beginner",
  summary:"ফেরেশতারা নূর থেকে সৃষ্ট আল্লাহর অদৃশ্য সৃষ্টি, যারা কখনো তাঁর নাফরমানি করে না এবং সার্বক্ষণিকভাবে তাঁর আদেশ পালন করে। ফেরেশতাদের প্রতি ঈমান আনা ঈমানের ছয়টি মৌলিক স্তম্ভের একটি — এটি ছাড়া কারও ঈমান পূর্ণ হয় না।",
  intro:"মানুষের চোখের অন্তরালে আল্লাহ তা'আলা এক বিশাল অদৃশ্য জগৎ সৃষ্টি করেছেন — ফেরেশতাকুল। কুরআন ও হাদিসে তাদের অস্তিত্ব, প্রকৃতি ও দায়িত্বের কথা স্পষ্টভাবে বর্ণিত হয়েছে। এই নিবন্ধে ফেরেশতাদের প্রতি ঈমানের অর্থ এবং এর দলিলভিত্তিক ব্যাখ্যা তুলে ধরা হলো।",
  quran:[{surah:2,ayah:285}],
  quranNote:"সূরা আল-বাকারা ২:২৮৫ — 'রাসূল ঈমান এনেছেন তাঁর প্রতিপালকের পক্ষ থেকে যা তাঁর প্রতি অবতীর্ণ হয়েছে, আর মুমিনগণও। প্রত্যেকেই ঈমান এনেছে আল্লাহর প্রতি, তাঁর ফেরেশতাদের প্রতি, তাঁর কিতাবসমূহের প্রতি এবং তাঁর রাসূলগণের প্রতি...' — ফেরেশতাদের প্রতি ঈমান এখানে মুমিনদের অন্যতম মৌলিক পরিচয় হিসেবে উল্লেখিত।",
  quran2:[{surah:2,ayah:177}],
  quran2Note:"সূরা আল-বাকারা ২:১৭৭ — প্রকৃত পুণ্য/সততার সংজ্ঞা দিতে গিয়ে আল্লাহ, শেষ দিবস, ফেরেশতা, কিতাব ও নবীগণের প্রতি ঈমানকে মূল ভিত্তি হিসেবে উল্লেখ করা হয়েছে।",
  hadith:[{collection:"muslim",number:93,note:"সহিহ মুসলিম, কিতাবুল ঈমান, হাদিস ১ (ধারাবাহিক নং ৯৩) — বিখ্যাত 'হাদিসে জিবরীল'। জিবরীল (আঃ) মানুষের বেশে এসে রাসূলুল্লাহ ﷺ-কে ঈমান সম্পর্কে প্রশ্ন করলে তিনি বলেন: তুমি আল্লাহ, তাঁর ফেরেশতাগণ, তাঁর কিতাবসমূহ, তাঁর রাসূলগণ ও শেষ দিবসের প্রতি ঈমান আনবে এবং তাকদীরের ভালো-মন্দের প্রতি ঈমান আনবে। এই হাদিস বুখারি ও মুসলিম উভয় গ্রন্থে বর্ণিত (মুত্তাফাকুন আলাইহি — উভয় ইমামের নিকট সহিহ)।"}],
  explanation:"ইসলামী আকীদায় ফেরেশতারা আল্লাহর এক সম্মানিত সৃষ্টি, যাদের সংখ্যা আল্লাহ ছাড়া কেউ জানে না। তারা মানুষ ও জিনের মতো ইচ্ছাশক্তি বা প্রবৃত্তির অধিকারী নয় — তারা কখনো আল্লাহর আদেশ অমান্য করে না এবং যা আদেশ করা হয় তা-ই পালন করে। কুরআনে বেশ কয়েকজন ফেরেশতার নাম উল্লেখ আছে — জিবরীল (আঃ), যিনি নবী-রাসূলগণের নিকট ওহি পৌঁছে দিতেন এবং যাঁর নাম সরাসরি কুরআনে উল্লেখ আছে (সূরা আল-বাকারা ২:৯৮); মীকাইল (আঃ), যাঁর নামও একই আয়াতে উল্লেখিত। কুরআনে আরও বলা হয়েছে, প্রতিটি মানুষের কর্ম লিপিবদ্ধ করার জন্য সম্মানিত লেখক ফেরেশতা নিযুক্ত আছেন (সূরা আল-ইনফিতার ৮২:১০-১২) এবং মৃত্যুর সময় নির্ধারিত ফেরেশতা প্রাণ কবজ করেন (সূরা আস-সাজদাহ ৩২:১১)। ইসলামী শিক্ষায় এটাও প্রচলিত যে ফেরেশতারা নূর থেকে সৃষ্ট — এটি মুসলিম বিশ্বাসের একটি সুপরিচিত অংশ হলেও এই নিবন্ধে শুধু সরাসরি যাচাইযোগ্য সূত্র (কুরআন ও হাদিসে জিবরীল) উদ্ধৃত করা হয়েছে। ফেরেশতাদের প্রতি ঈমান মানে শুধু তাদের অস্তিত্ব স্বীকার করা নয়, বরং তারা যে সার্বক্ষণিক আমাদের কাজ পর্যবেক্ষণ ও লিপিবদ্ধ করছে তা উপলব্ধি করে জীবনযাপন করা।",
  lessons:["ফেরেশতাদের প্রতি ঈমান ইসলামের ছয়টি ঈমানী স্তম্ভের অন্যতম — হাদিসে জিবরীলে এটি স্পষ্টভাবে উল্লেখিত","ফেরেশতারা আল্লাহর আদেশের সম্পূর্ণ অনুগত — তাদের কোনো নাফরমানির ইতিহাস নেই","জিবরীল (আঃ) ওহি পৌঁছানোর দায়িত্বে ছিলেন এবং কুরআনে তাঁর নাম সরাসরি উল্লেখ আছে","প্রতিটি মানুষের কাজ লিপিবদ্ধকারী ফেরেশতা (কিরামান কাতিবীন) সার্বক্ষণিক নিযুক্ত আছেন","ফেরেশতাদের সঠিক সংখ্যা ও সব নাম আমাদের জানা নেই — যা জানা নেই তা নিয়ে অনুমাননির্ভর দাবি করা থেকে বিরত থাকা উচিত"],
  practice:["প্রতিটি কাজ ও কথার সময় স্মরণ রাখুন যে ফেরেশতারা তা লিপিবদ্ধ করছেন — এটি আত্মসংযমে সাহায্য করে","জিবরীল (আঃ)-এর মাধ্যমে আসা ওহি তথা কুরআনের প্রতি কৃতজ্ঞতা প্রকাশ করুন এবং তা অধ্যয়ন করুন","ফেরেশতাদের ব্যাপারে শুধুমাত্র কুরআন-হাদিস থেকে প্রমাণিত তথ্যের উপর নির্ভর করুন, ভিত্তিহীন বর্ণনা থেকে বিরত থাকুন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ মুসলিম",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"belief-books",catKey:"aqeedah",title:"আসমানি কিতাবের প্রতি ঈমান",difficulty:"beginner",
  summary:"আল্লাহ তা'আলা বিভিন্ন নবী-রাসূলের মাধ্যমে মানবজাতির হেদায়াতের জন্য আসমানি কিতাব নাযিল করেছেন — তাওরাত, যাবুর, ইঞ্জিল ও সর্বশেষ কুরআন। এই কিতাবসমূহের প্রতি ঈমান আনা ইসলামের ছয়টি মৌলিক বিশ্বাসের একটি অপরিহার্য অংশ।",
  intro:"আল্লাহ তা'আলা মানবজাতিকে পথ দেখানোর জন্য যুগে যুগে বিভিন্ন নবীর মাধ্যমে কিতাব নাযিল করেছেন। মুসলিম হিসেবে আমাদের ঈমান শুধু কুরআনের মধ্যে সীমাবদ্ধ নয়, বরং পূর্ববর্তী সকল আসমানি কিতাবের প্রতিও বিশ্বাস স্থাপন করা আবশ্যক — তবে নির্দিষ্ট শর্তসাপেক্ষে। এই নিবন্ধে এই ঈমানের অর্থ ও দলিল আলোচনা করা হয়েছে।",
  quran:[{surah:4,ayah:136}],
  quranNote:"সূরা আন-নিসা ৪:১৩৬ — 'হে ঈমানদারগণ! তোমরা ঈমান আনো আল্লাহর প্রতি, তাঁর রাসূলের প্রতি এবং সেই কিতাবের প্রতি যা তিনি তাঁর রাসূলের উপর নাযিল করেছেন এবং সেই কিতাবের প্রতিও যা ইতোপূর্বে নাযিল করেছিলেন...' — এই আয়াতে পূর্ববর্তী সকল আসমানি কিতাবের প্রতি ঈমান আনার সুস্পষ্ট নির্দেশ রয়েছে।",
  quran2:[{surah:2,ayah:285}],
  quran2Note:"সূরা আল-বাকারা ২:২৮৫ — মুমিনদের বৈশিষ্ট্য বর্ণনা করতে গিয়ে আল্লাহর কিতাবসমূহের প্রতি ঈমানকে অন্তর্ভুক্ত করা হয়েছে।",
  hadith:[{collection:"muslim",number:93,note:"সহিহ মুসলিম, কিতাবুল ঈমান, হাদিস ১ (ধারাবাহিক নং ৯৩) — হাদিসে জিবরীলে রাসূলুল্লাহ ﷺ ঈমানের ব্যাখ্যায় বলেন, তুমি আল্লাহ, তাঁর ফেরেশতাগণ, তাঁর কিতাবসমূহ, তাঁর রাসূলগণ, শেষ দিবস ও তাকদীরের প্রতি ঈমান আনবে। এই হাদিস বুখারি-মুসলিম উভয় গ্রন্থে বর্ণিত (মুত্তাফাকুন আলাইহি)।"}],
  explanation:"আল্লাহ তা'আলা মানবজাতির হেদায়াতের জন্য বিভিন্ন যুগে বিভিন্ন নবীর মাধ্যমে আসমানি কিতাব নাযিল করেছেন। কুরআনে নির্দিষ্টভাবে যেসব কিতাবের নাম উল্লেখ আছে তার মধ্যে রয়েছে — মূসা (আঃ)-কে দেওয়া তাওরাত, যাতে হেদায়াত ও আলো ছিল (সূরা আল-মায়িদা ৫:৪৪); দাউদ (আঃ)-কে দেওয়া যাবুর (সূরা আন-নিসা ৪:১৬৩); ঈসা (আঃ)-কে দেওয়া ইঞ্জিল, যা তাওরাতের সত্যতা নিশ্চিতকারী ছিল (সূরা আল-মায়িদা ৫:৪৬); এবং ইবরাহীম ও মূসা (আঃ)-এর 'সহীফা' বা পত্রাবলি (সূরা আল-আ'লা ৮৭:১৯)। সর্বশেষ ও চূড়ান্ত কিতাব হলো কুরআন, যা মুহাম্মদ ﷺ-এর প্রতি নাযিল হয়েছে এবং যার সংরক্ষণের দায়িত্ব স্বয়ং আল্লাহ নিয়েছেন — 'নিশ্চয় আমিই এই কুরআন নাযিল করেছি এবং আমিই এর সংরক্ষক' (সূরা আল-হিজর ১৫:৯)। পূর্ববর্তী কিতাবসমূহ সম্পর্কে মুসলিমদের ঈমান দ্বিমুখী: (১) বিশ্বাস করা যে এই কিতাবগুলো প্রকৃতপক্ষে আল্লাহর পক্ষ থেকে অবতীর্ণ হয়েছিল, এবং (২) স্বীকার করা যে কালক্রমে মানুষের হাতে এসব কিতাবের মূল পাঠে পরিবর্তন ও বিকৃতি ঘটেছে — কুরআনে এর ইঙ্গিত পাওয়া যায় (সূরা আল-মায়িদা ৫:১৩, 'তারা শব্দগুলোকে স্বস্থান থেকে বিকৃত করে')। যেহেতু কুরআনই একমাত্র আল্লাহর সংরক্ষিত ও অবিকৃত কিতাব, তাই শরিয়তের বিধান নির্ধারণে মুসলিমরা কুরআন ও রাসূলুল্লাহ ﷺ-এর সুন্নাহকেই একমাত্র নির্ভরযোগ্য উৎস হিসেবে গ্রহণ করে; পূর্ববর্তী কিতাবের বিধান ইসলামি শরিয়ত দ্বারা রহিত (منسوخ) হয়ে গেছে।",
  lessons:["আল্লাহ তা'আলা তাওরাত, যাবুর, ইঞ্জিল ও কুরআনসহ একাধিক আসমানি কিতাব নাযিল করেছেন — কুরআনে এগুলোর নাম স্পষ্টভাবে উল্লেখ আছে","কুরআনই একমাত্র কিতাব যার সংরক্ষণের দায়িত্ব স্বয়ং আল্লাহ নিয়েছেন এবং যা অবিকৃত অবস্থায় রয়েছে","পূর্ববর্তী কিতাবসমূহ কালক্রমে মানুষের হাতে পরিবর্তিত হয়েছে বলে কুরআনে ইঙ্গিত রয়েছে","কুরআন পূর্ববর্তী সব কিতাবের বিধানকে রহিত করেছে — তাই শরিয়ত অনুসরণে কুরআন-সুন্নাহই একমাত্র নির্ভরযোগ্য উৎস"],
  practice:["নিয়মিত কুরআন তিলাওয়াত ও অধ্যয়ন করুন — এটি আল্লাহর সর্বশেষ ও সংরক্ষিত বাণী","পূর্ববর্তী নবীদের প্রতি সম্মান বজায় রেখে তাঁদের কিতাবের প্রতি সাধারণভাবে ঈমান পোষণ করুন, তবে বিধানের ক্ষেত্রে কুরআন-সুন্নাহকে অগ্রাধিকার দিন","আসমানি কিতাব সম্পর্কে কথা বলার সময় শুধুমাত্র কুরআনে বর্ণিত তথ্যের উপর নির্ভর করুন, জল্পনা-কল্পনা এড়িয়ে চলুন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ মুসলিম",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"belief-qadar",catKey:"aqeedah",title:"তাকদীরের প্রতি ঈমান",difficulty:"intermediate",
  summary:"তাকদীর বা ভাগ্যলিপির প্রতি ঈমান মানে বিশ্বাস করা যে, মহাবিশ্বের প্রতিটি ঘটনা আল্লাহর জ্ঞান, ইচ্ছা ও পরিকল্পনার অধীনে সংঘটিত হয় — ভালো হোক বা মন্দ। এটি ঈমানের ছয়টি মৌলিক স্তম্ভের একটি, যা হাদিসে জিবরীলে স্পষ্টভাবে উল্লেখিত।",
  intro:"মানুষের জীবনে যা কিছু ঘটে — সুখ-দুঃখ, জন্ম-মৃত্যু, সাফল্য-ব্যর্থতা — সবকিছুর পেছনে আল্লাহর পূর্ব-নির্ধারিত জ্ঞান ও পরিকল্পনা কাজ করে। এই বিশ্বাসকে বলা হয় তাকদীর বা ভাগ্যলিপির প্রতি ঈমান। এই নিবন্ধে এর অর্থ, দলিল এবং মানুষের কর্মস্বাধীনতার সাথে এর সম্পর্ক আলোচনা করা হয়েছে।",
  quran:[{surah:54,ayah:49}],
  quranNote:"সূরা আল-কামার ৫৪:৪৯ — 'নিশ্চয় আমি প্রত্যেক বস্তু নির্দিষ্ট পরিমাণে সৃষ্টি করেছি।' — সমগ্র সৃষ্টিজগতের প্রতিটি বিষয় যে আল্লাহর নির্ধারিত পরিমাপ অনুযায়ী ঘটে তার সুস্পষ্ট ঘোষণা।",
  quran2:[{surah:65,ayah:3}],
  quran2Note:"সূরা আত-তালাক ৬৫:৩ — 'নিশ্চয় আল্লাহ প্রত্যেক বস্তুর জন্য একটি নির্ধারিত পরিমাপ স্থির করে রেখেছেন।'",
  hadith:[{collection:"muslim",number:93,note:"সহিহ মুসলিম, কিতাবুল ঈমান, হাদিস ১ (ধারাবাহিক নং ৯৩) — হাদিসে জিবরীলে রাসূলুল্লাহ ﷺ ঈমানের সংজ্ঞায় বলেন, তাকদীরের ভালো-মন্দ উভয়ের প্রতি ঈমান আনা ঈমানের অংশ। একই হাদিসে বর্ণিত আছে যে, তাকদীরে অবিশ্বাসীদের ব্যাপারে সাহাবী ইবনে উমর (রাঃ) কঠোর অবস্থান নিয়েছিলেন। এই হাদিস বুখারি-মুসলিম উভয় গ্রন্থে বর্ণিত (মুত্তাফাকুন আলাইহি)।"}],
  explanation:"তাকদীরের প্রতি ঈমান ঐতিহ্যগতভাবে চারটি স্তরে ব্যাখ্যা করা হয়। প্রথমত, বিশ্বাস করা যে আল্লাহর জ্ঞান (ইলম) সবকিছু ঘটার পূর্ব থেকেই সবকিছু পরিব্যাপ্ত করে আছে — 'তুমি কি জানো না যে আল্লাহ আসমান ও জমিনে যা কিছু আছে তা জানেন? নিশ্চয় তা একটি কিতাবে (লিপিবদ্ধ) আছে' (সূরা আল-হাজ্জ ২২:৭০)। দ্বিতীয়ত, বিশ্বাস করা যে আল্লাহ সবকিছু পূর্ব থেকেই একটি সংরক্ষিত ফলকে (লাওহে মাহফুজ) লিপিবদ্ধ করে রেখেছেন। তৃতীয়ত, বিশ্বাস করা যে আল্লাহর ইচ্ছা (মাশিয়াহ) ছাড়া মহাবিশ্বে কিছুই ঘটে না। চতুর্থত, বিশ্বাস করা যে আল্লাহ সবকিছুর স্রষ্টা — মানুষের কাজসহ। তবে এই বিশ্বাস মানুষের কর্মস্বাধীনতা ও দায়বদ্ধতাকে অস্বীকার করে না। কুরআনে মানুষকে সরাসরি পছন্দ করার স্বাধীনতা দেওয়া হয়েছে — 'যে চায় সে ঈমান আনুক, আর যে চায় সে অস্বীকার করুক' (সূরা আল-কাহফ ১৮:২৯), এবং মানুষের অন্তরে ভালো-মন্দ চেনার সহজাত ক্ষমতা দেওয়া হয়েছে বলে উল্লেখ আছে (সূরা আশ-শামস ৯১:৮)। আহলুস সুন্নাহ ওয়াল জামা'আতের অবস্থান এই দুই চরমপন্থার মাঝামাঝি — একদিকে জাবরিয়্যাহ মতবাদ, যা মানুষকে সম্পূর্ণ নিয়তিনির্ভর ও দায়বিহীন মনে করে, অন্যদিকে কাদারিয়্যাহ মতবাদ, যা তাকদীরকে সম্পূর্ণ অস্বীকার করে। প্রকৃত ঈমানদার তাকদীরে বিশ্বাস রেখেও নিজের কাজের জন্য চেষ্টা করে এবং তার ফলাফলের জন্য দায়বদ্ধ থাকে।",
  lessons:["তাকদীরের প্রতি ঈমান মানে বিশ্বাস করা যে আল্লাহর জ্ঞান, ইচ্ছা ও সৃষ্টিকর্ম সবকিছু পরিব্যাপ্ত করে আছে","তাকদীরে বিশ্বাস মানুষের কর্মস্বাধীনতা ও পাপ-পুণ্যের দায়বদ্ধতাকে বাতিল করে না","আল্লাহ মানুষকে ভালো-মন্দ বেছে নেওয়ার স্বাধীনতা দিয়েছেন, যদিও সবকিছু তাঁর জ্ঞান ও পরিকল্পনার অধীনে ঘটে","তাকদীরে অবিশ্বাসীদের ব্যাপারে সাহাবীগণ কঠোর অবস্থান নিয়েছিলেন, যা এই বিশ্বাসের গুরুত্ব প্রমাণ করে"],
  practice:["কোনো বিপদ বা কষ্টে ধৈর্য ধারণ করুন এই বিশ্বাসে যে তা আল্লাহর পরিকল্পনার অংশ, তবে বৈধ চেষ্টা ও প্রতিকার ছেড়ে দেবেন না","সফলতা বা প্রাপ্তিতে অহংকার না করে আল্লাহর অনুগ্রহের প্রতি কৃতজ্ঞ থাকুন","নিজের কাজের জন্য পরিশ্রম করুন এবং ফলাফল আল্লাহর উপর ন্যস্ত করুন — তাকদীরকে অলসতার অজুহাত বানাবেন না"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ মুসলিম",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"allah-names-attributes",catKey:"aqeedah",title:"আল্লাহর নাম ও গুণাবলি",difficulty:"intermediate",
  summary:"আল্লাহর সুন্দরতম নামসমূহ (আসমাউল হুসনা) ও তাঁর মহিমান্বিত গুণাবলির প্রতি ঈমান আনা তাওহীদের একটি অপরিহার্য অংশ — তাওহীদ আল-আসমা ওয়াস-সিফাত। কুরআন ও হাদিসে আল্লাহর ৯৯টি নামের কথা উল্লেখ আছে, যেগুলো তাঁর সত্তা ও গুণাবলির পরিচয় বহন করে।",
  intro:"আল্লাহ তা'আলাকে জানার অন্যতম গুরুত্বপূর্ণ পথ হলো তাঁর নাম ও গুণাবলি সম্পর্কে জানা। কুরআনে আল্লাহ নিজেই বলেছেন যে তাঁর সুন্দরতম নাম রয়েছে এবং সেগুলো দ্বারা তাঁকে ডাকতে বলেছেন। এই নিবন্ধে আল্লাহর নাম ও গুণাবলির প্রতি ঈমানের অর্থ ও এর ব্যবহারিক তাৎপর্য আলোচনা করা হয়েছে।",
  quran:[{surah:7,ayah:180}],
  quranNote:"সূরা আল-আরাফ ৭:১৮০ — 'আল্লাহর জন্যই রয়েছে সুন্দরতম নামসমূহ, কাজেই তোমরা সেগুলো দ্বারা তাঁকে ডাকো এবং যারা তাঁর নামে বিকৃতি ঘটায় তাদের পরিত্যাগ করো।'",
  quran2:[{surah:20,ayah:8}],
  quran2Note:"সূরা ত্বা-হা ২০:৮ — 'আল্লাহ, তিনি ছাড়া কোনো (সত্য) উপাস্য নেই; তাঁর জন্যই রয়েছে সুন্দরতম নামসমূহ।'",
  hadith:[{collection:"bukhari",number:6410,note:"সহিহ আল-বুখারি ৬৪১০ (কিতাবুদ দা'ওয়াত/দোয়া অধ্যায়) — আবু হুরায়রা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেন, আল্লাহর নিরানব্বইটি নাম রয়েছে, একশো থেকে একটি কম; যে ব্যক্তি এগুলো আয়ত্ত করবে সে জান্নাতে প্রবেশ করবে।"}],
  explanation:"তাওহীদ আল-আসমা ওয়াস-সিফাত (আল্লাহর নাম ও গুণাবলির একত্ববাদ) মানে আল্লাহ ও তাঁর রাসূল ﷺ যেভাবে তাঁর নাম ও গুণাবলি বর্ণনা করেছেন সেভাবেই তা গ্রহণ করা — কোনো বিকৃতি (তাহরীফ), অস্বীকার (তা'তীল), 'কীভাবে' প্রশ্ন (তাকঈফ), বা সৃষ্টির সাথে তুলনা (তামসীল) ছাড়াই। এটিই পূর্ববর্তী যুগের আলেমদের অনুসৃত মধ্যপন্থা — একদিকে আল্লাহর গুণাবলি অস্বীকার করা থেকে, অন্যদিকে তাঁকে সৃষ্টির সাথে তুলনা করা থেকে দূরে থেকে। আল্লাহ বলেন, 'আল্লাহর জন্যই রয়েছে সুন্দরতম নামসমূহ, কাজেই তোমরা সেগুলো দ্বারা তাঁকে ডাকো' (সূরা আল-আরাফ ৭:১৮০), এবং 'আল্লাহ, তিনি ছাড়া কোনো উপাস্য নেই; তাঁর জন্যই রয়েছে সুন্দরতম নামসমূহ' (সূরা ত্বা-হা ২০:৮)। রাসূলুল্লাহ ﷺ বলেছেন: 'আল্লাহর নিরানব্বইটি নাম রয়েছে, একশো থেকে একটি কম; যে ব্যক্তি এগুলো আয়ত্ত করবে সে জান্নাতে প্রবেশ করবে' (সহিহ আল-বুখারি ৬৪১০)। আলেমগণ উল্লেখ করেন যে, এই হাদিস এই নির্দিষ্ট ৯৯টি নামের ফযীলত বর্ণনা করে — এর অর্থ এই নয় যে আল্লাহর নাম কেবল ৯৯টিতেই সীমাবদ্ধ, কেননা তাঁর কিছু নাম কেবল তাঁর নিজের জ্ঞানেই সংরক্ষিত। আল্লাহর নাম জানা মানে শুধু মুখস্থ করা নয়, বরং প্রতিটি নামের অর্থ অনুযায়ী তাঁকে ডাকা ও জীবনে তার প্রতিফলন ঘটানো।",
  lessons:["আল্লাহর সুন্দরতম নামসমূহ (আসমাউল হুসনা) কুরআন-হাদিসে বর্ণিত হয়েছে এবং সেগুলো দ্বারা আল্লাহকে ডাকা উৎসাহিত করা হয়েছে","আল্লাহর নাম ও গুণাবলি তাঁর ও রাসূলুল্লাহ ﷺ-এর বর্ণনা অনুযায়ী গ্রহণ করতে হয় — বিকৃতি, অস্বীকার, 'কীভাবে' প্রশ্ন এবং সৃষ্টির সাথে তুলনা ছাড়াই","৯৯টি নাম আয়ত্ত করার ফযীলত হাদিসে বর্ণিত আছে, তবে এর অর্থ এই নয় যে আল্লাহর নাম কেবল ৯৯টিতেই সীমাবদ্ধ","আল্লাহর নাম জানা মানে শুধু মুখস্থ করা নয়, বরং সেই গুণ অনুযায়ী তাঁকে ডাকা ও জীবনে তার প্রতিফলন ঘটানো"],
  practice:["দোয়ায় পরিস্থিতি অনুযায়ী আল্লাহর উপযুক্ত নাম দিয়ে তাঁকে ডাকুন — যেমন ক্ষমা চাইতে 'ইয়া গাফুর', রিজিকের জন্য 'ইয়া রাজ্জাক'","৯৯ নামের অর্থ ও তাৎপর্য নিয়মিত অধ্যয়ন করুন এবং জীবনে তার প্রতিফলন ঘটানোর চেষ্টা করুন","আল্লাহর গুণাবলি নিয়ে আলোচনার সময় নিজের পক্ষ থেকে ব্যাখ্যা আরোপ না করে কুরআন-হাদিসের বর্ণনায় সীমাবদ্ধ থাকুন"],
  relatedNamesLink:true,
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"salah-khushu",catKey:"salah",title:"খুশু কী ও কীভাবে অর্জন করা যায়",difficulty:"intermediate",
  summary:"খুশু অর্থ সালাতে অন্তরের একাগ্রতা ও বিনম্রতা — আল্লাহর সামনে দাঁড়িয়ে আছেন এই উপলব্ধি নিয়ে নামাজ আদায় করা। খুশু ছাড়া সালাত কেবল শারীরিক আনুষ্ঠানিকতায় পরিণত হয়, যদিও তা ফরজ আদায়ের দিক থেকে বৈধ থাকে।",
  intro:"সালাত আদায় করা আর খুশু সহকারে সালাত আদায় করা এক কথা নয়। কুরআনে সফলকাম মুমিনদের প্রথম বৈশিষ্ট্য হিসেবে বলা হয়েছে তাদের সালাতে খুশু থাকা। এই নিবন্ধে খুশুর অর্থ, এর গুরুত্ব এবং তা অর্জনের ব্যবহারিক উপায় নিয়ে আলোচনা করা হয়েছে।",
  quran:[{surah:23,ayah:1},{surah:23,ayah:2}],
  quranNote:"সূরা আল-মুমিনূন ২৩:১-২ — 'নিশ্চয় মুমিনরা সফলকাম হয়েছে, যারা তাদের সালাতে বিনম্র (খাশিউন)।' — খুশুকে সফল মুমিনদের প্রথম বৈশিষ্ট্য হিসেবে উল্লেখ করা হয়েছে।",
  quran2:[{surah:2,ayah:45}],
  quran2Note:"সূরা আল-বাকারা ২:৪৫ — 'ধৈর্য ও সালাতের মাধ্যমে সাহায্য প্রার্থনা করো; আর নিশ্চয় তা কঠিন, তবে বিনম্রদের (খাশিঈন) জন্য নয়।'",
  hadith:[{collection:"abudawud",number:796,note:"সুনান আবু দাউদ ৭৯৬ — আম্মার ইবনে ইয়াসির (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, কোনো ব্যক্তি সালাত আদায় করে ফিরে যায়, অথচ তার সালাতের এক-দশমাংশ, এক-নবমাংশ, এক-অষ্টমাংশ ... বা অর্ধেক অংশই তার আমলনামায় লেখা হয় (বাকি অংশ অমনোযোগিতার কারণে বাতিল হয়ে যায়)। গ্রেডিং: আলবানী, শুয়াইব আরনাউত ও মুহাম্মদ মুহিউদ্দীন আব্দুল হামিদের মতে হাসান; তবে যুবাইর আলী যাই একে দুর্বল বলেছেন — অর্থাৎ এই হাদিসের সনদ নিয়ে মুহাদ্দিসদের মাঝে সামান্য মতভেদ আছে।"}],
  explanation:"খুশুর দুটি দিক আছে — অন্তরের খুশু (আল্লাহর সামনে দাঁড়িয়ে আছেন এই উপলব্ধি, বিনম্রতা ও ভয়-ভক্তি) এবং অঙ্গ-প্রত্যঙ্গের খুশু (স্থিরতা, অহেতুক নড়াচড়া না করা)। আল্লাহ বলেন, 'নিশ্চয় মুমিনরা সফলকাম হয়েছে, যারা তাদের সালাতে বিনম্র' (সূরা আল-মুমিনূন ২৩:১-২), এবং 'ধৈর্য ও সালাতের মাধ্যমে সাহায্য প্রার্থনা করো; আর নিশ্চয় তা কঠিন, তবে বিনম্রদের জন্য নয়' (সূরা আল-বাকারা ২:৪৫)। রাসূলুল্লাহ ﷺ সতর্ক করেছেন যে সালাতে অমনোযোগিতা সরাসরি তার প্রতিদান কমিয়ে দেয়: 'কোনো ব্যক্তি সালাত আদায় করে ফিরে যায়, অথচ তার সালাতের এক-দশমাংশ ... বা অর্ধেক অংশই তার আমলনামায় লেখা হয়' (সুনান আবু দাউদ ৭৯৬)। আলেমগণ সালাতের 'বৈধতা' এবং তার 'পূর্ণ প্রতিদান' — এ দুটির মধ্যে পার্থক্য করেন। সালাতের রুকন ও শর্তসমূহ পূরণ হলে তা বৈধ থাকে, কিন্তু এর আধ্যাত্মিক প্রতিদান অনেকাংশে নির্ভর করে খুশুর উপর — খুশু ছাড়া সালাত সঠিকভাবে আদায় হলেও তার প্রকৃত উপকারিতা অনেক কমে যায়।",
  lessons:["খুশু মানে সালাতে অন্তরের উপস্থিতি ও বিনম্রতা, শুধু শারীরিক নড়াচড়া নয়","কুরআনে সফলকাম মুমিনদের প্রথম গুণ হিসেবে সালাতে খুশুর কথা বলা হয়েছে","খুশু ছাড়া সালাত ফরজ আদায়ের দিক থেকে বৈধ হলেও তার প্রতিদান অনেকাংশে হ্রাস পায়","খুশু অন্তরের বিষয় হলেও তার বাহ্যিক প্রকাশ (স্থিরতা, তাড়াহুড়া না করা) সালাতের গুণগত মান বৃদ্ধি করে"],
  practice:["সালাত শুরুর আগে দুনিয়াবি চিন্তা থেকে মন সরিয়ে আল্লাহর সামনে দাঁড়ানোর প্রস্তুতি নিন","যা তিলাওয়াত করছেন তার অর্থ বোঝার চেষ্টা করুন এবং সিজদার স্থানে দৃষ্টি স্থির রাখুন","তাড়াহুড়া না করে রুকু-সিজদায় প্রশান্তি (তুমানিনাহ) বজায় রেখে সালাত আদায় করুন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সুনান আবু দাউদ",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"salah-common-mistakes",catKey:"salah",title:"সালাতের সাধারণ ভুল",difficulty:"beginner",
  summary:"অনেক মুসল্লি না জেনে সালাতে এমন কিছু ভুল করে থাকেন যা সালাতের মান কমিয়ে দেয় — যেমন তাড়াহুড়া করা, রুকু-সিজদায় স্থিরতা না রাখা। রাসূলুল্লাহ ﷺ নিজে একজন সাহাবীকে তিনবার সালাত পুনরায় আদায় করতে বলেছিলেন এই কারণে।",
  intro:"সালাত সঠিকভাবে আদায় করা প্রতিটি মুসলিমের কর্তব্য, তবে বাস্তবে অনেকেই না জেনে কিছু সাধারণ ভুল করে থাকেন। এই নিবন্ধে হাদিসের আলোকে সেসব ভুল এবং তা সংশোধনের উপায় আলোচনা করা হয়েছে।",
  quran:[{surah:107,ayah:4},{surah:107,ayah:5}],
  quranNote:"সূরা আল-মাউন ১০৭:৪-৫ — 'দুর্ভোগ সেসব মুসল্লির জন্য, যারা তাদের সালাত সম্পর্কে উদাসীন।' — সালাতে অমনোযোগিতা ও তাড়াহুড়ার বিরুদ্ধে কুরআনের সতর্কবাণী।",
  hadith:[{collection:"bukhari",number:757,note:"সহিহ আল-বুখারি ৭৫৭ — আবু হুরায়রা (রাঃ) বর্ণিত। এক ব্যক্তি মসজিদে প্রবেশ করে সালাত আদায় করে রাসূলুল্লাহ ﷺ-কে সালাম দিলে তিনি বলেন, 'ফিরে যাও এবং সালাত আদায় করো, কেননা তুমি সালাত আদায় করোনি।' এভাবে তিনবার হওয়ার পর লোকটি শেখানোর অনুরোধ করলে রাসূলুল্লাহ ﷺ বললেন, 'যখন সালাতে দাঁড়াবে তখন তাকবীর দাও, তারপর কুরআন থেকে যা সহজ তা তিলাওয়াত করো, তারপর রুকু করো যতক্ষণ না প্রশান্তি অনুভব করো, তারপর মাথা তুলে সোজা দাঁড়াও, তারপর সিজদা করো যতক্ষণ না প্রশান্তি অনুভব করো, তারপর বসো যতক্ষণ না প্রশান্তি অনুভব করো — প্রতিটি সালাতেই এভাবে করবে।'"}],
  explanation:"সালাতে সবচেয়ে সাধারণ ভুলগুলোর একটি হলো রুকু-সিজদায় প্রশান্তি (তুমানিনাহ) না রেখে তাড়াহুড়া করা। আল্লাহ সালাতে উদাসীনতার ব্যাপারে সতর্ক করেছেন: 'দুর্ভোগ সেসব মুসল্লির জন্য, যারা তাদের সালাত সম্পর্কে উদাসীন' (সূরা আল-মাউন ১০৭:৪-৫)। রাসূলুল্লাহ ﷺ এই বিষয়টি সরাসরি সংশোধন করেছিলেন — একজন ব্যক্তি তাঁর সামনে তাড়াহুড়া করে সালাত আদায় করলে তিনি তিনবার বলেন, 'ফিরে যাও এবং সালাত আদায় করো, কেননা তুমি সালাত আদায় করোনি', যতক্ষণ না লোকটি শেখানোর অনুরোধ করে। তখন রাসূলুল্লাহ ﷺ বিস্তারিত শিখিয়ে দেন যে রুকু-সিজদায় প্রশান্তি বজায় রাখতে হবে (সহিহ আল-বুখারি ৭৫৭)। রুকু-সিজদায় প্রশান্তি বজায় রাখা আবশ্যক এবং তাড়াহুড়া নিষিদ্ধ — এ ব্যাপারে সকল আলেম একমত, তবে এর সুনির্দিষ্ট ফিকহি অবস্থান নিয়ে মাযহাবগুলোর মধ্যে পার্থক্য রয়েছে (নিচের 'আলেমদের মতামতে পার্থক্য' অংশ দেখুন)। এছাড়া অস্পষ্টভাবে তিলাওয়াত করা এবং জামাতে ইমামের আগে রুকু-সিজদায় চলে যাওয়াও সাধারণ ভুলের অন্তর্ভুক্ত।",
  lessons:["সালাতে তাড়াহুড়া করা এবং রুকু-সিজদায় প্রশান্তি (তুমানিনাহ) না রাখা একটি গুরুতর ও সাধারণ ভুল, যা হাদিসে স্পষ্টভাবে নিষিদ্ধ","রাসূলুল্লাহ ﷺ একজন সাহাবীকে তিনবার সালাত পুনরায় আদায় করতে বলেছিলেন যতক্ষণ না তিনি সঠিকভাবে সালাত আদায় করেন","সালাতে অমনোযোগিতা ও উদাসীনতার বিরুদ্ধে কুরআনে সতর্ক করা হয়েছে (সূরা আল-মাউন)","তুমানিনাহর বিধান (রুকন নাকি ওয়াজিব) নিয়ে মাযহাবগুলোর মধ্যে ফিকহি পার্থক্য থাকলেও এটি পালন করা আবশ্যক বিষয়ে সবাই একমত"],
  practice:["প্রতিটি রুকু ও সিজদায় অন্তত এক তাসবিহ পরিমাণ সময় স্থির থেকে প্রশান্তি অনুভব করুন, তাড়াহুড়া করবেন না","আল-ফাতিহা ও অন্যান্য সূরা স্পষ্টভাবে ও অর্থ বুঝে তিলাওয়াত করার অভ্যাস করুন","জামাতে ইমামের আগে রুকু-সিজদায় যাওয়া থেকে বিরত থাকুন — ইমামকে অনুসরণ করুন"],
  disputed:{agreed:"রুকু ও সিজদায় প্রশান্তি (তুমানিনাহ) বজায় রাখা আবশ্যক এবং তাড়াহুড়া করে সালাত আদায় করা সহিহ হাদিস দ্বারা নিষিদ্ধ — এ ব্যাপারে সকল আলেম একমত।",
    differs:"তুমানিনাহ সালাতের একটি রুকন (স্তম্ভ, বাদ পড়লে সালাত বাতিল) নাকি ওয়াজিব (অবহেলাক্রমে বাদ পড়লে সিজদায়ে সাহু দ্বারা পূরণযোগ্য) — এ নিয়ে মাযহাবগুলোর মধ্যে ফিকহি পার্থক্য রয়েছে।",
    positions:[{opinion:"অধিকাংশ মাযহাব (শাফিঈ, হাম্বলি, মালিকি) তুমানিনাহকে সালাতের একটি রুকন মনে করে, যা বাদ পড়লে সালাত বাতিল হয়ে যায়; হানাফি মাযহাবে এটি ওয়াজিব, ইচ্ছাকৃত বাদ দিলে গুনাহ হয় তবে সালাত বাতিল নাও হতে পারে।",source:"সংশ্লিষ্ট ফিকহ গ্রন্থাবলি — এখানে কোনো একটি মতকে সর্বসম্মত হিসেবে উপস্থাপন করা হয়নি; বিস্তারিত জানতে যোগ্য আলেমের শরণাপন্ন হোন।"}]},
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"salah-after-practices",catKey:"salah",title:"সালাতের পর আমল",difficulty:"beginner",
  summary:"সালাত শেষ করার পরও কিছু গুরুত্বপূর্ণ আমল রয়েছে যা কুরআন ও হাদিসে উৎসাহিত করা হয়েছে — যেমন আল্লাহর স্মরণ (জিকির) ও তাসবিহ-তাহমিদ-তাকবির পাঠ। এসব আমল সালাতের বরকত ও প্রভাবকে দৈনন্দিন জীবনে দীর্ঘায়িত করে।",
  intro:"সালাতের সালাম ফেরানোর পরই আমল শেষ হয়ে যায় না — কুরআন নিজেই সালাতের পর আল্লাহর স্মরণ চালিয়ে যাওয়ার নির্দেশ দিয়েছে। এই নিবন্ধে সালাত-পরবর্তী হাদিসভিত্তিক আমলসমূহ তুলে ধরা হয়েছে।",
  quran:[{surah:4,ayah:103}],
  quranNote:"সূরা আন-নিসা ৪:১০৩ — 'অতঃপর যখন সালাত সমাপ্ত করবে, তখন দাঁড়িয়ে, বসে ও শুয়ে (সর্বাবস্থায়) আল্লাহকে স্মরণ করবে।' — সালাত শেষে জিকির চালিয়ে যাওয়ার সুস্পষ্ট কুরআনি নির্দেশ।",
  hadith:[{collection:"muslim",number:1350,note:"সহিহ মুসলিম ৫৯৬ — কা'ব ইবনে উজরাহ (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, কিছু বাক্য আছে যা প্রতিটি সালাতের পর বলা হলে তার পাঠকারী কখনো নিরাশ হবে না — সুবহানাল্লাহ ৩৩ বার, আলহামদুলিল্লাহ ৩৩ বার এবং আল্লাহু আকবার ৩৪ বার।"}],
  explanation:"সালাতের সালাম ফেরানোর সাথে সাথেই ইবাদত সম্পূর্ণ শেষ হয়ে যায় না — কুরআন ও হাদিসে সালাত-পরবর্তী জিকিরের গুরুত্ব বারবার তুলে ধরা হয়েছে। আল্লাহ বলেন, 'যখন সালাত সমাপ্ত করবে, তখন দাঁড়িয়ে, বসে ও শুয়ে আল্লাহকে স্মরণ করবে' (সূরা আন-নিসা ৪:১০৩)। রাসূলুল্লাহ ﷺ নিজে প্রতি ফরজ সালাতের পর সুবহানাল্লাহ, আলহামদুলিল্লাহ ও আল্লাহু আকবার নির্দিষ্টসংখ্যক বার পাঠ করতেন এবং তা উম্মতকে শিখিয়েছেন (সহিহ মুসলিম ৫৯৬)। এছাড়া বিভিন্ন হাদিসে সালাতের পর ইস্তিগফার ও আয়াতুল কুরসি তিলাওয়াতের কথাও বর্ণিত আছে, যদিও এই নিবন্ধে শুধুমাত্র সরাসরি যাচাইকৃত হাদিস উদ্ধৃত করা হয়েছে। সালাত-পরবর্তী এই জিকিরগুলো মুমিনের অন্তরে আল্লাহর স্মরণকে জীবনের বাকি অংশে ছড়িয়ে দেয় এবং সালাতের আধ্যাত্মিক প্রভাবকে দীর্ঘস্থায়ী করে।",
  lessons:["সালাত শেষ হওয়ার পরও আল্লাহর স্মরণ (জিকির) চালিয়ে যাওয়ার নির্দেশ কুরআনে স্পষ্টভাবে দেওয়া হয়েছে","প্রতি ফরজ সালাতের পর সুবহানাল্লাহ ৩৩ বার, আলহামদুলিল্লাহ ৩৩ বার ও আল্লাহু আকবার ৩৪ বার পাঠ করা সহিহ হাদিসে বর্ণিত একটি ফযীলতপূর্ণ আমল","এই আমল নিয়মিত পালনকারী ব্যক্তি কখনো নিরাশ হবে না বলে হাদিসে প্রতিশ্রুতি দেওয়া হয়েছে","সালাত-পরবর্তী জিকির সালাতের বরকতকে দৈনন্দিন জীবনে দীর্ঘায়িত করে"],
  practice:["প্রতিটি ফরজ সালাতের পর সুবহানাল্লাহ, আলহামদুলিল্লাহ ও আল্লাহু আকবার নির্দিষ্ট সংখ্যায় পাঠের অভ্যাস গড়ে তুলুন","সালাতের পর তাড়াহুড়া করে উঠে না গিয়ে কিছুক্ষণ জিকির-দোয়ায় সময় দিন","সালাত-পরবর্তী আমল সম্পর্কে আরও জানতে সাইটের যাচাইকৃত দোয়া (হিসনুল মুসলিম) বিভাগ দেখুন"],
  relatedDua:"নামাজের",
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ মুসলিম",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"sawm-suhoor-iftar",catKey:"sawm",title:"সাহরি ও ইফতারের ফযীলত",difficulty:"beginner",
  summary:"সাহরি খাওয়া ও দ্রুত ইফতার করা রোযার দুটি গুরুত্বপূর্ণ সুন্নাত আমল, যা কুরআন ও হাদিসে বিশেষভাবে উৎসাহিত করা হয়েছে। এই নিবন্ধে সাহরি ও ইফতারের সময়সীমা ও ফযীলত যাচাইকৃত সূত্রসহ তুলে ধরা হয়েছে।",
  intro:"রোযা শুরু ও শেষ হওয়ার দুটি গুরুত্বপূর্ণ মুহূর্ত হলো সাহরি ও ইফতার। রাসূলুল্লাহ ﷺ উভয় আমলকেই বিশেষভাবে গুরুত্ব দিয়েছেন এবং এতে বরকতের কথা জানিয়েছেন। এই নিবন্ধে কুরআন ও সহিহ হাদিসের আলোকে সাহরি-ইফতারের সময়সীমা ও ফযীলত আলোচনা করা হয়েছে।",
  quran:[{surah:2,ayah:187}],
  quranNote:"সূরা আল-বাকারা ২:১৮৭ — 'তোমরা পানাহার করতে থাক যতক্ষণ না ভোরের সাদা রেখা কালো রেখা থেকে স্পষ্ট হয়ে যায়, অতঃপর রোযা পূর্ণ কর রাত্রি পর্যন্ত।' — এই আয়াতেই সাহরি খাওয়ার সময়সীমা (সুবহে সাদিক পর্যন্ত) এবং রোযা রাত (সূর্যাস্ত/ইফতার) পর্যন্ত পূর্ণ করার নির্দেশ এসেছে।",
  hadith:[{collection:"bukhari",number:1923,note:"সহিহ আল-বুখারি ১৯২৩ — আনাস ইবনে মালিক (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, 'তোমরা সাহরি খাও, কেননা সাহরিতে বরকত রয়েছে।'"},{collection:"bukhari",number:1957,note:"সহিহ আল-বুখারি ১৯৫৭ — সাহল ইবনে সা'দ (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, 'মানুষ যতদিন ইফতার করতে তাড়াহুড়া করবে, ততদিন তারা কল্যাণের মধ্যে থাকবে।'"}],
  explanation:"রোযার দুই প্রান্তেই রাসূলুল্লাহ ﷺ নির্দিষ্ট আমলের প্রতি গুরুত্বারোপ করেছেন। সাহরি খাওয়া প্রসঙ্গে তিনি বলেছেন, 'তোমরা সাহরি খাও, কেননা সাহরিতে বরকত রয়েছে' (সহিহ আল-বুখারি ১৯২৩)। সাহরি শুধু শারীরিক শক্তি জোগানোর মাধ্যম নয়, বরং এতে আধ্যাত্মিক বরকতও নিহিত — এটি পূর্ববর্তী উম্মতদের রোযার রীতি থেকে মুসলিমদের রোযাকে পৃথককারী একটি বৈশিষ্ট্যও বটে। কুরআনে সাহরির সময়সীমা স্পষ্ট করে বলা হয়েছে — 'ভোরের সাদা রেখা কালো রেখা থেকে স্পষ্ট হওয়া' পর্যন্ত অর্থাৎ সুবহে সাদিক (প্রকৃত ফজর) শুরু হওয়া পর্যন্ত পানাহার করা যায় (সূরা আল-বাকারা ২:১৮৭)। অন্যদিকে ইফতারের ক্ষেত্রে রাসূলুল্লাহ ﷺ তাড়াহুড়া করে সূর্যাস্তের সাথে সাথেই রোযা ভাঙার নির্দেশ দিয়েছেন — 'মানুষ যতদিন ইফতার করতে তাড়াহুড়া করবে, ততদিন তারা কল্যাণের মধ্যে থাকবে' (সহিহ আল-বুখারি ১৯৫৭)। এই নির্দেশনা অহেতুক বিলম্ব বা অতিরিক্ত সতর্কতার কারণে ইফতার পিছিয়ে দেওয়ার প্রবণতা থেকে সতর্ক করে। সাহরি দেরিতে খাওয়া ও ইফতার দ্রুত করা — এই দুই সুন্নাতের মাধ্যমে রোযার সময়সীমা যথাযথভাবে বজায় থাকে এবং তা রাসূলুল্লাহ ﷺ-এর অনুসৃত পদ্ধতির সাথে সামঞ্জস্যপূর্ণ থাকে।",
  lessons:["সাহরি খাওয়া রাসূলুল্লাহ ﷺ-এর সুস্পষ্ট নির্দেশিত একটি বরকতময় সুন্নাত আমল","কুরআন অনুযায়ী সাহরির সময়সীমা সুবহে সাদিক (প্রকৃত ফজর শুরু) পর্যন্ত বহাল থাকে","সূর্যাস্তের সাথে সাথে ইফতার করা ও তাতে বিলম্ব না করা রাসূলুল্লাহ ﷺ-এর সুন্নাত","ইফতারে তাড়াহুড়া করা (দেরি না করা) সাহাবীদের যুগ থেকে কল্যাণের আলামত হিসেবে বিবেচিত হয়েছে"],
  practice:["ফজরের আজানের কিছুক্ষণ আগে পর্যন্ত সাহরি খাওয়ার অভ্যাস গড়ে তুলুন, একেবারে শেষ মুহূর্ত পর্যন্ত অপেক্ষা না করে যথাযথ সতর্কতা বজায় রাখুন","সূর্যাস্তের সময় নিশ্চিত হওয়ার সাথে সাথেই ইফতার করুন, অহেতুক দেরি করবেন না","সাহরি ও ইফতারের সময়সূচি নির্ভরযোগ্য স্থানীয় ক্যালেন্ডার বা মসজিদের সময়সূচি অনুযায়ী মেনে চলুন"],
  relatedDua:"খাবারের",
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"sawm-last-ten-nights",catKey:"sawm",title:"রমজানের শেষ দশক",difficulty:"intermediate",
  summary:"রমজানের শেষ দশ দিন ইবাদতের দিক থেকে সবচেয়ে গুরুত্বপূর্ণ সময়। রাসূলুল্লাহ ﷺ এই দিনগুলোতে ইবাদতে অতিরিক্ত মনোযোগী হতেন, পরিবারকে জাগাতেন এবং ই'তিকাফ পালন করতেন। এই নিবন্ধে সহিহ হাদিসের আলোকে শেষ দশকের আমল আলোচনা করা হয়েছে।",
  intro:"রমজানের শেষ দশ দিন এমন একটি সময় যেখানে লাইলাতুল কদর অনুসন্ধান করা হয় এবং রাসূলুল্লাহ ﷺ এই সময়ে ইবাদতের মাত্রা উল্লেখযোগ্যভাবে বাড়িয়ে দিতেন। এই নিবন্ধে শেষ দশকের নির্দিষ্ট আমল — ই'তিকাফ, রাত জাগরণ ও পরিবারকে ইবাদতে উদ্বুদ্ধ করা — সহিহ হাদিসের ভিত্তিতে তুলে ধরা হয়েছে। লাইলাতুল কদরের বিস্তারিত ফযীলত সম্পর্কে জানতে সাইটের পৃথক প্রকাশিত 'লাইলাতুল কদর' নিবন্ধটি দেখুন।",
  hadith:[{collection:"bukhari",number:2026,note:"সহিহ আল-বুখারি ২০২৬ — আয়িশা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ রমজানের শেষ দশ দিনে ই'তিকাফ পালন করতেন, যতদিন তিনি ইন্তেকাল না করেছেন; তাঁর ইন্তেকালের পর তাঁর স্ত্রীগণ এই আমল চালিয়ে যান।"},{collection:"bukhari",number:2024,note:"সহিহ আল-বুখারি ২০২৪ — আয়িশা (রাঃ) বর্ণিত, রমজানের শেষ দশক প্রবেশ করলে রাসূলুল্লাহ ﷺ কোমর বেঁধে নিতেন (অর্থাৎ কঠোর পরিশ্রম করতেন), সারারাত জেগে ইবাদত করতেন এবং পরিবারকে জাগাতেন।"}],
  explanation:"রমজানের শেষ দশ দিন রাসূলুল্লাহ ﷺ-এর জীবনে ইবাদতের দিক থেকে সবচেয়ে গুরুত্বপূর্ণ সময় ছিল। আয়িশা (রাঃ) বর্ণনা করেন, রমজানের শেষ দশক প্রবেশ করলে রাসূলুল্লাহ ﷺ কোমর বেঁধে নিতেন, সারারাত জেগে ইবাদত করতেন এবং পরিবারকে জাগাতেন — অর্থাৎ অন্যান্য সময়ের তুলনায় তিনি আরও বেশি পরিশ্রম করতেন (সহিহ আল-বুখারি ২০২৪)। এই দিনগুলোতে তিনি নিয়মিতভাবে ই'তিকাফ পালন করতেন — মসজিদে অবস্থান করে দুনিয়াবি ব্যস্ততা থেকে বিরত থেকে সম্পূর্ণরূপে ইবাদতে মনোনিবেশ করা। আয়িশা (রাঃ) আরও বর্ণনা করেন, রাসূলুল্লাহ ﷺ রমজানের শেষ দশ দিনে ই'তিকাফ করতেন যতদিন তিনি ইন্তেকাল না করেছেন, আর তাঁর ইন্তেকালের পর তাঁর স্ত্রীগণ এই আমল চালিয়ে যান (সহিহ আল-বুখারি ২০২৬)। এই সময়ের মধ্যেই লাইলাতুল কদর অনুসন্ধান করা হয় — এই বিশেষ রাতের ফযীলত সম্পর্কে বিস্তারিত জানতে সাইটের পৃথক প্রকাশিত 'লাইলাতুল কদর' নিবন্ধটি দেখুন। শেষ দশকে পরিবারকে ইবাদতে সম্পৃক্ত করার বিষয়টিও লক্ষণীয় — রাসূলুল্লাহ ﷺ নিজে জাগতেন এবং পরিবারের সদস্যদেরও জাগাতেন, যা দেখায় যে এই সময়ের বরকত শুধু ব্যক্তিগত পর্যায়ে সীমাবদ্ধ না রেখে পরিবারের সবার মধ্যে ছড়িয়ে দেওয়া উচিত।",
  lessons:["রমজানের শেষ দশ দিনে রাসূলুল্লাহ ﷺ অন্যান্য সময়ের তুলনায় ইবাদতে অতিরিক্ত পরিশ্রম করতেন","এই দিনগুলোতে ই'তিকাফ পালন করা রাসূলুল্লাহ ﷺ-এর নিয়মিত সুন্নাত ছিল","রাসূলুল্লাহ ﷺ নিজে রাত জাগার পাশাপাশি পরিবারের সদস্যদেরও ইবাদতের জন্য জাগাতেন","লাইলাতুল কদর এই দশকেই অনুসন্ধান করা হয়, যদিও তার নির্দিষ্ট ফযীলত পৃথক নিবন্ধে আলোচিত হয়েছে"],
  practice:["রমজানের শেষ দশ দিনে অতিরিক্ত নফল ইবাদত, কুরআন তিলাওয়াত ও দোয়ার জন্য সময় বরাদ্দ রাখার চেষ্টা করুন","সামর্থ্য অনুযায়ী মসজিদে ই'তিকাফ পালনের ব্যবস্থা করুন বা অন্তত রাত জাগরণে অংশ নিন","পরিবারের সদস্যদেরও এই দিনগুলোর ইবাদতে উৎসাহিত করুন ও একসাথে ইবাদতের পরিবেশ তৈরি করুন"],
  relatedDua:"ক্ষমা চাওয়ার",
  sources:[{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"sawm-ashura-arafah",catKey:"sawm",title:"আশুরা ও আরাফার রোজা",difficulty:"beginner",
  summary:"আরাফার দিন (৯ জিলহজ) ও আশুরার দিন (১০ মহররম) রোজা রাখার বিশেষ ফযীলত সহিহ হাদিসে বর্ণিত হয়েছে — উভয় রোজাই গুনাহ মাফের উসিলা। এই নিবন্ধে যাচাইকৃত হাদিসের আলোকে এই দুই রোজার ফযীলত ও আশুরার সাথে তাসূআ (৯ মহররম) রোজার সুন্নাহ তুলে ধরা হয়েছে।",
  intro:"রমজানের বাইরে যেসব নফল রোজার বিশেষ ফযীলতের কথা হাদিসে এসেছে, তার মধ্যে আরাফার দিন ও আশুরার দিনের রোজা অন্যতম গুরুত্বপূর্ণ। এই নিবন্ধে সহিহ হাদিসের ভিত্তিতে এই দুই রোজার ফযীলত এবং আশুরার সাথে সংশ্লিষ্ট তাসূআ রোজার সুন্নাহ তুলে ধরা হয়েছে।",
  hadith:[{collection:"muslim",number:2746,note:"সহিহ মুসলিম ১১৬২ — আবু কাতাদা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ-কে আরাফার দিনের রোজা সম্পর্কে জিজ্ঞাসা করা হলে তিনি বলেন, এটি বিগত এক বছর ও আগত এক বছরের গুনাহ মাফ করে দেয়; আর আশুরার দিনের রোজা সম্পর্কে জিজ্ঞাসা করা হলে তিনি বলেন, এটি বিগত এক বছরের গুনাহ মাফ করে দেয়।"},{collection:"muslim",number:2666,note:"সহিহ মুসলিম ১১৩৪ — ইবনে আব্বাস (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ আশুরার দিন রোজা রাখলেন এবং তা রাখার নির্দেশ দিলেন। সাহাবীগণ বললেন, হে আল্লাহর রাসূল, এই দিনকে তো ইহুদি ও খ্রিস্টানরাও সম্মান করে। তখন রাসূলুল্লাহ ﷺ বললেন, আগামী বছর আল্লাহ চাইলে আমরা নবম দিনেও (তাসূআ) রোজা রাখব। কিন্তু পরবর্তী বছর আসার আগেই রাসূলুল্লাহ ﷺ ইন্তেকাল করেন।"},{collection:"bukhari",number:1988,note:"সহিহ আল-বুখারি ১৯৮৮ — উম্মুল ফযল (রাঃ) বর্ণিত, আরাফার দিনে সাহাবীদের মধ্যে রাসূলুল্লাহ ﷺ রোজা রেখেছেন কিনা তা নিয়ে মতভেদ দেখা দিলে তিনি তাঁর কাছে এক পাত্র দুধ পাঠান এবং উটের পিঠে থাকা অবস্থায় তিনি তা পান করেন — যা প্রমাণ করে তিনি সেদিন রোজা রাখেননি।"}],
  explanation:"রমজানের বাইরে যেসব রোজার বিশেষ ফযীলত হাদিসে বর্ণিত হয়েছে তার মধ্যে আরাফার দিন (৯ জিলহজ) ও আশুরার দিনের (১০ মহররম) রোজা অন্যতম গুরুত্বপূর্ণ। আবু কাতাদা (রাঃ)-এর বর্ণনায় রাসূলুল্লাহ ﷺ বলেছেন, আরাফার দিনের রোজা বিগত এক বছর ও আগত এক বছরের গুনাহ মাফ করে দেয়, আর আশুরার দিনের রোজা বিগত এক বছরের গুনাহ মাফ করে দেয় (সহিহ মুসলিম ১১৬২)। তবে আরাফার দিনের এই ফযীলত মূলত তাদের জন্য প্রযোজ্য যারা হজ্জ পালন করছেন না — যারা হজ্জে আরাফাতের ময়দানে অবস্থান করেন তাদের জন্য রোজা রাখা সুন্নাহসম্মত নয়। উম্মুল ফযল (রাঃ) বর্ণনা করেন, আরাফার দিনে সাহাবীদের মধ্যে মতভেদ দেখা দিলে তিনি রাসূলুল্লাহ ﷺ-এর কাছে দুধ পাঠান এবং তিনি তা পান করেন, যা প্রমাণ করে তিনি সেদিন রোজা রাখেননি (সহিহ আল-বুখারি ১৯৮৮)। আশুরার রোজা প্রসঙ্গে, ইবনে আব্বাস (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ যখন আশুরার দিন রোজা রাখার নির্দেশ দেন, তখন সাহাবীগণ জানান যে ইহুদি-খ্রিস্টানরাও এই দিনকে সম্মান করে। তখন তিনি বলেন, পরের বছর তিনি নবম দিনেও (তাসূআ) রোজা রাখবেন — কিন্তু পরের বছর আসার আগেই তিনি ইন্তেকাল করেন (সহিহ মুসলিম ১১৩৪)। এই কারণে অধিকাংশ আলেম আশুরার সাথে ৯ই মহররম (তাসূআ) রোজা রাখাকেও সুন্নাহ হিসেবে গণ্য করেন।",
  lessons:["আরাফার দিনের (৯ জিলহজ) রোজা বিগত ও আগত এক বছরের গুনাহ মাফের উসিলা বলে সহিহ হাদিসে বর্ণিত হয়েছে","আশুরার দিনের (১০ মহররম) রোজা বিগত এক বছরের গুনাহ মাফ করে দেয়","হজ্জ পালনরত ব্যক্তিদের জন্য আরাফার দিনে রোজা রাখা সুন্নাহসম্মত নয়, কারণ রাসূলুল্লাহ ﷺ নিজে সেদিন রোজা রাখেননি","আশুরার সাথে ৯ই মহররম (তাসূআ) রোজা রাখাও রাসূলুল্লাহ ﷺ-এর ইচ্ছা অনুযায়ী প্রচলিত সুন্নাহ"],
  practice:["হজ্জ পালন না করলে সামর্থ্য অনুযায়ী ৯ জিলহজ (আরাফার দিন) রোজা রাখার চেষ্টা করুন","১০ মহররম (আশুরা) রোজা রাখার পাশাপাশি ৯ মহররম (তাসূআ)ও রোজা রাখার সুন্নাহ পালন করুন","হজ্জ পালনরত অবস্থায় থাকলে আরাফার দিনে রোজা না রেখে ইবাদত ও দোয়ায় মনোনিবেশ করুন"],
  relatedDua:"ক্ষমা চাওয়ার",
  sources:[{label:"hadith-api (fawazahmed0) — সহিহ মুসলিম",url:"https://github.com/fawazahmed0/hadith-api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"zakat-calculation-method",catKey:"zakat",title:"যাকাতের হিসাব পদ্ধতি",difficulty:"intermediate",
  summary:"যাকাত আদায়ের জন্য নিসাব (সম্পদের ন্যূনতম পরিমাণ), হাউল (এক চান্দ্র বছর সম্পদ থাকা) এবং হার (আড়াই শতাংশ) — এই তিনটি বিষয় জানা আবশ্যক। এই নিবন্ধে হাদিসের আলোকে যাকাতের মৌলিক হিসাব পদ্ধতি এবং সমসাময়িক একটি গুরুত্বপূর্ণ ফিকহি আলোচনা তুলে ধরা হয়েছে।",
  intro:"যাকাত সঠিকভাবে আদায় করতে হলে এর হিসাব পদ্ধতি জানা জরুরি। এই নিবন্ধে হাদিসের ভিত্তিতে নিসাব, হাউল ও যাকাতের হার সম্পর্কে আলোচনা করা হয়েছে, পাশাপাশি সমসাময়িক একটি গুরুত্বপূর্ণ ফিকহি আলোচনাও তুলে ধরা হয়েছে।",
  quran:[{surah:9,ayah:103}],
  quranNote:"সূরা আত-তাওবা ৯:১০৩ — 'তাদের সম্পদ থেকে সদকা (যাকাত) গ্রহণ কর, যা দ্বারা তুমি তাদের পবিত্র ও পরিশুদ্ধ করবে।' — যাকাত সম্পদ পরিশুদ্ধির একটি নির্দিষ্ট বিধান হিসেবে কুরআনে উল্লেখিত।",
  hadith:[{collection:"abudawud",number:1573,note:"সুনান আবু দাউদ ১৫৭৩ — আলী ইবনে আবি তালিব (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, তোমার কাছে দুইশত দিরহাম থাকলে এবং তার উপর এক বছর অতিবাহিত হলে পাঁচ দিরহাম যাকাত দিতে হবে। বিশ দিনার স্বর্ণ না হওয়া পর্যন্ত তোমার উপর কিছু নেই। বিশ দিনার হলে এবং তার উপর এক বছর অতিবাহিত হলে অর্ধ দিনার যাকাত দিতে হবে। (আলবানী ও মুহিউদ্দীন আব্দুল হামিদ এই হাদিসকে সহিহ বলেছেন, তবে যুবাইর আলী জাই একে দুর্বল বলে মত দিয়েছেন।)"}],
  explanation:"যাকাতের সঠিক হিসাবের জন্য তিনটি মৌলিক বিষয় জানা আবশ্যক — নিসাব (সম্পদের ন্যূনতম পরিমাণ যার নিচে যাকাত ফরজ হয় না), হাউল (নিসাব পরিমাণ সম্পদ পূর্ণ এক চান্দ্র বছর ধরে থাকা) এবং হার (যে অনুপাতে যাকাত আদায় করতে হয়)। আলী ইবনে আবি তালিব (রাঃ)-এর বর্ণনায় রাসূলুল্লাহ ﷺ রৌপ্যের নিসাব দুইশত দিরহাম এবং স্বর্ণের নিসাব বিশ দিনার নির্ধারণ করেছেন, এবং উভয় ক্ষেত্রে এক বছর অতিবাহিত হলে যথাক্রমে পাঁচ দিরহাম ও অর্ধ দিনার যাকাত দিতে হয় — যা হিসাব করলে উভয় ক্ষেত্রেই আড়াই শতাংশ (১/৪০ অংশ) হারে দাঁড়ায় (সুনান আবু দাউদ ১৫৭৩)। এই একই হার নগদ অর্থ ও ব্যবসায়িক পণ্যের ক্ষেত্রেও প্রযোজ্য, কেননা ফকীহগণ এগুলোকে স্বর্ণ-রৌপ্যের সাথে কিয়াস (তুলনা) করে যাকাতযোগ্য গণ্য করেছেন। আধুনিক যুগে নগদ অর্থের নিসাব নির্ধারণে একটি গুরুত্বপূর্ণ ফিকহি আলোচনা রয়েছে — স্বর্ণ ও রৌপ্যের বাজারমূল্যের মধ্যে ঐতিহাসিক অনুপাত বর্তমানে অনেক পরিবর্তিত হওয়ায় নগদ অর্থের নিসাব স্বর্ণের মূল্যমান অনুযায়ী নির্ধারণ করা হবে, নাকি রৌপ্যের মূল্যমান অনুযায়ী — এ নিয়ে সমসাময়িক আলেমদের মধ্যে মতভেদ রয়েছে (নিচের 'আলেমদের মতামতে পার্থক্য' অংশ দেখুন)।",
  lessons:["যাকাতের হিসাবে তিনটি মৌলিক বিষয় জানা আবশ্যক — নিসাব, হাউল ও হার","রৌপ্যের নিসাব দুইশত দিরহাম এবং স্বর্ণের নিসাব বিশ দিনার বলে হাদিসে নির্ধারিত হয়েছে","যাকাতের সাধারণ হার আড়াই শতাংশ (১/৪০ অংশ), যা হাদিসের হিসাব থেকে প্রতিপাদিত","নগদ অর্থের নিসাব স্বর্ণ না রৌপ্যের মূল্যমান অনুযায়ী নির্ধারিত হবে তা নিয়ে সমসাময়িক আলেমদের মধ্যে ফিকহি মতভেদ রয়েছে"],
  practice:["আপনার সম্পদ (নগদ, স্বর্ণ, রৌপ্য, ব্যবসায়িক পণ্য) হিসাব করে তা নিসাব ছুঁয়েছে কিনা যাচাই করুন","নিসাব পরিমাণ সম্পদ এক চান্দ্র বছর ধরে থাকলে তার আড়াই শতাংশ যাকাত হিসাব করে আদায় করুন","হিসাবে অনিশ্চয়তা থাকলে স্থানীয় নির্ভরযোগ্য আলেম বা ফিকহ কাউন্সিলের পরামর্শ নিন"],
  disputed:{agreed:"যাকাতের সাধারণ হার আড়াই শতাংশ (১/৪০ অংশ) এবং নিসাব পরিমাণ সম্পদের উপর পূর্ণ এক চান্দ্র বছর অতিবাহিত হওয়ার শর্ত (হাউল) — এই মূলনীতিতে সকল মাযহাব একমত।",
    differs:"নগদ অর্থ ও ব্যবসায়িক পণ্যের নিসাব নির্ধারণে স্বর্ণ না রৌপ্যের মূল্যমান ভিত্তি হিসেবে ব্যবহার করা হবে তা নিয়ে সমসাময়িক আলেমদের মধ্যে মতভেদ রয়েছে, কারণ বর্তমানে স্বর্ণ-রৌপ্যের বাজারমূল্যের অনুপাত ঐতিহাসিক অনুপাত থেকে অনেক পরিবর্তিত হয়েছে। এছাড়া ব্যক্তিগত ব্যবহারের গহনার (স্বর্ণ-রৌপ্য) উপর যাকাত ফরজ কিনা তা নিয়েও মাযহাবগুলোর মধ্যে পার্থক্য রয়েছে।",
    positions:[{opinion:"অনেক সমসাময়িক আলেম ও ফিকহ কাউন্সিল রৌপ্যের নিসাব ভিত্তি করার পক্ষে মত দেন, কারণ এতে নিসাবের পরিমাণ কম হয় এবং অধিক মানুষ যাকাতের আওতায় আসে, যা গরিবদের জন্য কল্যাণকর; অন্যদিকে কেউ কেউ স্বর্ণের নিসাব ভিত্তি করার পক্ষে মত দেন। গহনার ক্ষেত্রে হানাফি মাযহাব ব্যক্তিগত ব্যবহারের গহনাকেও যাকাতযোগ্য গণ্য করে, তবে অধিকাংশ মাযহাব (শাফিঈ, মালিকি, হাম্বলি) স্বাভাবিক ও প্রচলিত পরিমাণ ব্যক্তিগত ব্যবহারের গহনাকে যাকাত থেকে অব্যাহতিপ্রাপ্ত মনে করে।",source:"সংশ্লিষ্ট ফিকহ গ্রন্থাবলি ও সমসাময়িক ফিকহ কাউন্সিলের সিদ্ধান্তসমূহ — এখানে কোনো একটি মতকে সর্বসম্মত হিসেবে উপস্থাপন করা হয়নি; নির্দিষ্ট পরিস্থিতিতে যোগ্য আলেমের শরণাপন্ন হোন।"}]},
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সুনান আবু দাউদ",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"zakat-sadaqah-difference",catKey:"zakat",title:"যাকাত ও সদকার পার্থক্য",difficulty:"beginner",
  summary:"যাকাত ও সদকা উভয়ই দানের একটি রূপ হলেও এ দুটির মধ্যে গুরুত্বপূর্ণ পার্থক্য রয়েছে — যাকাত একটি নির্দিষ্ট নিসাব, হার ও সময়সীমাযুক্ত ফরজ বিধান, আর সদকা স্বেচ্ছায় প্রদত্ত ঐচ্ছিক দান। এই নিবন্ধে কুরআনের আলোকে এই পার্থক্য তুলে ধরা হয়েছে।",
  intro:"যাকাত ও সদকা শব্দ দুটি অনেক সময় প্রায় সমার্থকভাবে ব্যবহৃত হয় — এমনকি কুরআনেও যাকাতকে 'সদকা' শব্দে উল্লেখ করা হয়েছে। তবে ফিকহি পরিভাষায় এ দুটির মধ্যে সুনির্দিষ্ট পার্থক্য রয়েছে। এই নিবন্ধে সেই পার্থক্য তুলে ধরা হয়েছে।",
  quran:[{surah:9,ayah:60}],
  quranNote:"সূরা আত-তাওবা ৯:৬০ — 'নিশ্চয় সদকা (যাকাত) হলো ফকির, মিসকিন, যাকাত আদায়কারী কর্মচারী, যাদের অন্তর আকৃষ্ট করা প্রয়োজন তাদের, দাসমুক্তির জন্য, ঋণগ্রস্তদের জন্য, আল্লাহর পথে এবং মুসাফিরের জন্য...' — এই আয়াতে 'সদকা' শব্দটি প্রযুক্তিগতভাবে যাকাতকে বোঝাতে ব্যবহৃত হয়েছে এবং এর আটটি নির্দিষ্ট প্রাপক শ্রেণি উল্লেখিত হয়েছে।",
  hadith:[{collection:"abudawud",number:1573,note:"সুনান আবু দাউদ ১৫৭৩ — আলী ইবনে আবি তালিব (রাঃ) বর্ণিত, যাকাতের নির্দিষ্ট নিসাব (রৌপ্যে দুইশত দিরহাম, স্বর্ণে বিশ দিনার) ও হার (আড়াই শতাংশ) হাদিসে সুনির্দিষ্টভাবে নির্ধারিত হয়েছে। (আলবানী ও মুহিউদ্দীন আব্দুল হামিদ সহিহ বলেছেন, যুবাইর আলী জাই দুর্বল বলে মত দিয়েছেন।)"}],
  explanation:"কুরআনে 'সদকা' শব্দটি কখনো কখনো যাকাতকে বোঝাতে ব্যবহৃত হয়েছে — যেমন সূরা আত-তাওবার ৯:৬০ আয়াতে, যেখানে যাকাতের আটটি নির্দিষ্ট প্রাপক শ্রেণির কথা বলা হয়েছে। এ কারণে অনেকে যাকাত ও সদকাকে একই মনে করেন। তবে ফিকহি পরিভাষায় (শরিয়াতের প্রচলিত ব্যবহারে) এ দুটির মধ্যে স্পষ্ট পার্থক্য রয়েছে। প্রথমত, যাকাত একটি ফরজ বিধান — ইসলামের পাঁচটি স্তম্ভের একটি, যা প্রত্যেক সামর্থ্যবান মুসলিমের উপর আবশ্যক; অন্যদিকে সদকা একটি ঐচ্ছিক (নফল) দান, যা প্রদান করা বাধ্যতামূলক নয়। দ্বিতীয়ত, যাকাতের একটি সুনির্দিষ্ট নিসাব (সম্পদের ন্যূনতম পরিমাণ), হাউল (এক চান্দ্র বছর) ও হার (সাধারণত আড়াই শতাংশ) রয়েছে, যা হাদিসে বিস্তারিতভাবে নির্ধারিত হয়েছে (সুনান আবু দাউদ ১৫৭৩); সদকার ক্ষেত্রে এমন কোনো নির্দিষ্ট পরিমাণ, সময় বা হার নেই — যে কোনো পরিমাণ, যে কোনো সময় দেওয়া যায়। তৃতীয়ত, যাকাতের প্রাপক কুরআনে সুনির্দিষ্ট আটটি শ্রেণিতে সীমাবদ্ধ (সূরা আত-তাওবা ৯:৬০), অথচ সদকা যেকোনো প্রয়োজনগ্রস্ত ব্যক্তিকে দেওয়া যায়, এমনকি অমুসলিমকেও। ঐতিহাসিকভাবে খলিফা আবু বকর (রাঃ)-এর যুগে যারা যাকাত প্রদানে অস্বীকৃতি জানিয়েছিল তাদের বিরুদ্ধে সামরিক পদক্ষেপ নেওয়া হয়েছিল, যা যাকাতের ফরজ প্রকৃতিকে স্পষ্ট করে — এমন কোনো বাধ্যবাধকতা সদকার ক্ষেত্রে প্রযোজ্য নয়।",
  lessons:["যাকাত একটি ফরজ বিধান ও ইসলামের পাঁচটি স্তম্ভের একটি, আর সদকা একটি ঐচ্ছিক (নফল) দান","যাকাতের সুনির্দিষ্ট নিসাব, হাউল ও হার রয়েছে, যা হাদিসে নির্ধারিত; সদকার এমন কোনো নির্দিষ্ট পরিমাণ বা সময়সীমা নেই","কুরআনে যাকাতের প্রাপক আটটি নির্দিষ্ট শ্রেণিতে সীমাবদ্ধ, কিন্তু সদকা যেকোনো প্রয়োজনগ্রস্তকে দেওয়া যায়","কুরআনে 'সদকা' শব্দ কখনো কখনো প্রযুক্তিগতভাবে যাকাতকে বোঝাতে ব্যবহৃত হলেও ফিকহি পরিভাষায় উভয়ের মধ্যে স্পষ্ট পার্থক্য বজায় রয়েছে"],
  practice:["যাকাত ফরজ হওয়ার শর্ত পূরণ হলে তা নির্দিষ্ট নিয়মে হিসাব করে যথাসময়ে আদায় করুন — এটি বিলম্ব বা এড়িয়ে যাওয়ার বিষয় নয়","যাকাত আদায়ের পাশাপাশি নিয়মিত ঐচ্ছিক সদকা প্রদানের অভ্যাস গড়ে তুলুন, তা যত অল্প পরিমাণই হোক না কেন","যাকাত ও সদকা হিসাব করার সময় দুটির মধ্যে পার্থক্য মাথায় রেখে সঠিকভাবে প্রাপক নির্বাচন করুন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সুনান আবু দাউদ",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"zakat-obligatory-wealth",catKey:"zakat",title:"কোন সম্পদের উপর যাকাত ফরজ",difficulty:"intermediate",
  summary:"সকল সম্পদের উপর যাকাত ফরজ নয় — নির্দিষ্ট কিছু ধরনের সম্পদ নিসাব পরিমাণে পৌঁছালে ও এক বছর অতিবাহিত হলে তার উপর যাকাত ফরজ হয়। এই নিবন্ধে হাদিসের আলোকে যাকাতযোগ্য সম্পদের ধরন তুলে ধরা হয়েছে।",
  intro:"যাকাত প্রত্যেক ধরনের সম্পদের উপর ফরজ নয়, বরং নির্দিষ্ট কিছু শ্রেণির সম্পদের উপর নির্দিষ্ট শর্তসাপেক্ষে ফরজ হয়। এই নিবন্ধে হাদিসের ভিত্তিতে যাকাতযোগ্য সম্পদের প্রধান শ্রেণিগুলো তুলে ধরা হয়েছে।",
  quran:[{surah:9,ayah:103}],
  quranNote:"সূরা আত-তাওবা ৯:১০৩ — 'তাদের সম্পদ থেকে সদকা (যাকাত) গ্রহণ কর, যা দ্বারা তুমি তাদের পবিত্র ও পরিশুদ্ধ করবে।'",
  hadith:[{collection:"bukhari",number:1447,note:"সহিহ আল-বুখারি ১৪৪৭ — আবু সাঈদ আল-খুদরি (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, পাঁচটি উটের কম উটে যাকাত নেই, পাঁচ ওয়াক্বের (রৌপ্যের একক, ৫ ওয়াক্ব = ২০০ দিরহাম) কম রৌপ্যে যাকাত নেই, এবং পাঁচ ওয়াসাকের (শস্যের একক) কম শস্যে যাকাত নেই।"},{collection:"bukhari",number:1454,note:"সহিহ আল-বুখারি ১৪৫৪ — আনাস (রাঃ) বর্ণিত, আবু বকর (রাঃ) তাঁকে বাহরাইনে যাকাত আদায়ের জন্য পাঠানোর সময় যে পত্র লিখে দেন তাতে রাসূলুল্লাহ ﷺ-এর নির্ধারিত যাকাতের বিস্তারিত বিধান লিপিবদ্ধ ছিল — উট, ছাগল-ভেড়া ও রৌপ্যের জন্য নির্দিষ্ট হারসহ।"},{collection:"bukhari",number:1499,note:"সহিহ আল-বুখারি ১৪৯৯ — আবু হুরায়রা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, ভূগর্ভস্থ পুঁতে রাখা সম্পদ (রিকায) পাওয়া গেলে তার এক-পঞ্চমাংশ (খুমুস) ফরজ।"},{collection:"abudawud",number:1573,note:"সুনান আবু দাউদ ১৫৭৩ — আলী ইবনে আবি তালিব (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ স্বর্ণের নিসাব বিশ দিনার নির্ধারণ করেছেন এবং তার উপর এক বছর অতিবাহিত হলে অর্ধ দিনার যাকাত ফরজ হয়। (আলবানী সহিহ বলেছেন, যুবাইর আলী জাই দুর্বল বলে মত দিয়েছেন।)"}],
  explanation:"সকল সম্পদের উপর যাকাত ফরজ নয় — নির্দিষ্ট কয়েকটি শ্রেণির সম্পদ নির্দিষ্ট শর্ত পূরণ হলে তার উপর যাকাত ফরজ হয়। প্রথম শ্রেণি হলো স্বর্ণ, রৌপ্য ও নগদ অর্থ — রৌপ্যের নিসাব দুইশত দিরহাম (৫ ওয়াক্ব) এবং স্বর্ণের নিসাব বিশ দিনার নির্ধারিত হয়েছে হাদিসে (সহিহ আল-বুখারি ১৪৪৭; সুনান আবু দাউদ ১৫৭৩)। দ্বিতীয় শ্রেণি হলো গবাদি পশু — উট, গরু-মহিষ ও ছাগল-ভেড়া, যার প্রতিটির নিজস্ব নিসাব ও হার রয়েছে। আবু বকর (রাঃ) বাহরাইনে আনাস (রাঃ)-কে যাকাত আদায়ের দায়িত্বে পাঠানোর সময় যে পত্র লিখে দেন তাতে রাসূলুল্লাহ ﷺ-এর নির্ধারিত এই বিস্তারিত বিধান লিপিবদ্ধ ছিল — যেমন পাঁচটি উটে একটি ছাগল/ভেড়া যাকাত দিতে হয় (সহিহ আল-বুখারি ১৪৫৪)। তৃতীয় শ্রেণি হলো কৃষি ফসল — শস্য বা ফল পাঁচ ওয়াসাক পরিমাণে পৌঁছালে তার উপর যাকাত (উশর) ফরজ হয় (সহিহ আল-বুখারি ১৪৪৭)। চতুর্থ শ্রেণি হলো ব্যবসায়িক পণ্য — ফকীহগণ ব্যবসার উদ্দেশ্যে সংরক্ষিত পণ্যকে স্বর্ণ-রৌপ্যের সাথে তুলনা (কিয়াস) করে যাকাতযোগ্য গণ্য করেছেন, যদিও এ বিষয়ে সরাসরি কোনো নির্দিষ্ট হাদিস এই নিবন্ধে উদ্ধৃত করা হয়নি। পঞ্চম শ্রেণি হলো রিকায বা ভূগর্ভস্থ পুঁতে রাখা সম্পদ, যা খুঁজে পাওয়া গেলে তার এক-পঞ্চমাংশ (খুমুস) সাথে সাথেই ফরজ হয়ে যায় — এক্ষেত্রে সাধারণ যাকাতের মতো নিসাব বা হাউলের শর্ত প্রযোজ্য নয় (সহিহ আল-বুখারি ১৪৯৯)। লক্ষণীয় যে, প্রতিটি শ্রেণির নিসাব, হার ও শর্ত ভিন্ন — তাই যাকাত হিসাব করার আগে সংশ্লিষ্ট সম্পদের ধরন অনুযায়ী সঠিক নিয়ম জানা জরুরি।",
  lessons:["স্বর্ণ, রৌপ্য ও নগদ অর্থের যাকাত নিসাব ও হার হাদিসে সুনির্দিষ্টভাবে বর্ণিত হয়েছে","উট, গরু-মহিষ ও ছাগল-ভেড়ার মতো গবাদি পশুর প্রতিটির নিজস্ব নিসাব ও যাকাতের হার রয়েছে","কৃষি ফসল পাঁচ ওয়াসাক পরিমাণে পৌঁছালে তার উপর যাকাত (উশর) ফরজ হয়","রিকায বা ভূগর্ভস্থ পুঁতে রাখা সম্পদের ক্ষেত্রে সাধারণ নিসাব-হাউলের শর্ত ছাড়াই সরাসরি এক-পঞ্চমাংশ ফরজ হয়ে যায়","ব্যবসায়িক পণ্যকে ফকীহগণ স্বর্ণ-রৌপ্যের সাথে কিয়াস করে যাকাতযোগ্য গণ্য করেছেন"],
  practice:["আপনার সম্পদকে শ্রেণিভুক্ত করুন — নগদ/স্বর্ণ-রৌপ্য, ব্যবসায়িক পণ্য, পশুসম্পদ বা কৃষি ফসল — এবং প্রতিটির জন্য প্রযোজ্য নিসাব ও হার আলাদাভাবে যাচাই করুন","কৃষিপণ্য বা পশুসম্পদ থাকলে সেই খাতের নির্দিষ্ট বিধান সম্পর্কে বিস্তারিত জানতে যোগ্য আলেমের পরামর্শ নিন","ভূগর্ভস্থ সম্পদ পাওয়া গেলে তা নিসাব বা সময়ের অপেক্ষা না করে সাথে সাথেই এক-পঞ্চমাংশ পরিশোধের নিয়ম মনে রাখুন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"},{label:"hadith-api (fawazahmed0) — সুনান আবু দাউদ",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"hajj-ihram-tawaf",catKey:"hajj",title:"ইহরাম ও তাওয়াফ",difficulty:"intermediate",
  summary:"ইহরাম হলো হজ্জ বা উমরাহর নিয়তে একটি পবিত্র অবস্থায় প্রবেশ করা, যার নির্দিষ্ট বিধিনিষেধ রয়েছে। তাওয়াফ হলো কাবা শরীফকে সাতবার প্রদক্ষিণ করা। এই নিবন্ধে কুরআন ও হাদিসের আলোকে ইহরাম ও তাওয়াফের মৌলিক বিধান তুলে ধরা হয়েছে।",
  intro:"হজ্জ ও উমরাহর দুটি গুরুত্বপূর্ণ অংশ হলো ইহরাম ও তাওয়াফ। ইহরাম দিয়ে শুরু হয় হজ্জ/উমরাহর আনুষ্ঠানিকতা, আর তাওয়াফ কাবা শরীফকে কেন্দ্র করে সম্পাদিত একটি মৌলিক ইবাদত। এই নিবন্ধে এই দুই বিষয়ের কুরআন-হাদিসভিত্তিক বিধান আলোচনা করা হয়েছে।",
  quran:[{surah:2,ayah:196}],
  quranNote:"সূরা আল-বাকারা ২:১৯৬ — 'আল্লাহর উদ্দেশ্যে হজ্জ ও উমরাহ পূর্ণ কর।' — হজ্জ ও উমরাহ উভয়ই আল্লাহর সন্তুষ্টির উদ্দেশ্যে সম্পাদনের কুরআনি নির্দেশ।",
  quran2:[{surah:22,ayah:29}],
  quran2Note:"সূরা আল-হাজ্জ ২২:২৯ — '...এবং তারা যেন প্রাচীন গৃহের (কাবা) তাওয়াফ করে।' — তাওয়াফের কুরআনি ভিত্তি।",
  hadith:[{collection:"bukhari",number:1542,note:"সহিহ আল-বুখারি ১৫৪২ — আব্দুল্লাহ ইবনে উমর (রাঃ) বর্ণিত, ইহরাম অবস্থায় পুরুষদের জামা, পাগড়ি, পায়জামা, টুপিযুক্ত পোশাক বা চামড়ার মোজা পরিধান নিষিদ্ধ — তবে জুতা না পেলে চামড়ার মোজা টাখনুর নিচ পর্যন্ত কেটে পরা যাবে। এছাড়া জাফরান বা ওয়ার্স রঙে সুগন্ধিযুক্ত কাপড়ও নিষিদ্ধ।"},{collection:"bukhari",number:1597,note:"সহিহ আল-বুখারি ১৫৯৭ — আবিস ইবনে রাবীআহ বর্ণিত, উমর (রাঃ) হাজরে আসওয়াদের (কালো পাথর) কাছে এসে তা চুম্বন করে বলেন, আমি জানি তুমি একটি পাথর মাত্র, না তুমি কারো উপকার করতে পার, না ক্ষতি; যদি আমি রাসূলুল্লাহ ﷺ-কে তোমাকে চুম্বন করতে না দেখতাম, তাহলে আমি তোমাকে চুম্বন করতাম না।"}],
  explanation:"ইহরাম হলো হজ্জ বা উমরাহ পালনের নিয়তে একটি নির্দিষ্ট পবিত্র অবস্থায় প্রবেশ করা, যা নির্দিষ্ট মীকাত (সীমানা) অতিক্রমের আগে নিয়ত ও তালবিয়া পাঠের মাধ্যমে শুরু হয়। কুরআনে নির্দেশ দেওয়া হয়েছে, 'আল্লাহর উদ্দেশ্যে হজ্জ ও উমরাহ পূর্ণ কর' (সূরা আল-বাকারা ২:১৯৬)। ইহরাম অবস্থায় পুরুষদের জন্য নির্দিষ্ট পোশাক-বিধি রয়েছে — জামা, পাগড়ি, পায়জামা, টুপিযুক্ত পোশাক বা (জুতা পাওয়া গেলে) চামড়ার মোজা পরা নিষিদ্ধ, এবং সুগন্ধিযুক্ত কাপড় ব্যবহার করা যাবে না (সহিহ আল-বুখারি ১৫৪২)। এর পরিবর্তে পুরুষরা দুই টুকরা সেলাইবিহীন কাপড় পরিধান করেন। তাওয়াফ হলো কাবা শরীফকে সাতবার প্রদক্ষিণ করা, যার কুরআনি ভিত্তি সূরা আল-হাজ্জের ২২:২৯ আয়াতে পাওয়া যায় — 'তারা যেন প্রাচীন গৃহের তাওয়াফ করে'। তাওয়াফ হাজরে আসওয়াদ (কালো পাথর) থেকে শুরু হয় এবং প্রতি চক্করে সম্ভব হলে তা চুম্বন বা স্পর্শ করা সুন্নাহ — তবে উমর (রাঃ)-এর বিখ্যাত উক্তি থেকে স্পষ্ট বোঝা যায় যে, এই পাথরকে কোনোভাবেই স্বতন্ত্র উপাসনার বস্তু মনে করা যাবে না; বরং তা কেবল রাসূলুল্লাহ ﷺ-এর অনুসরণে করা একটি সুন্নাহ আমল মাত্র (সহিহ আল-বুখারি ১৫৯৭)। এটি তাওহীদের একটি গুরুত্বপূর্ণ শিক্ষা — ইসলামে কোনো পাথর, স্থান বা বস্তুর নিজস্ব কোনো ক্ষমতা নেই, সকল ইবাদত কেবল আল্লাহর উদ্দেশ্যেই।",
  lessons:["ইহরাম হলো হজ্জ বা উমরাহর নিয়তে নির্দিষ্ট বিধিনিষেধসহ একটি পবিত্র অবস্থায় প্রবেশ করা","ইহরাম অবস্থায় পুরুষদের জন্য সেলাইযুক্ত পোশাক ও সুগন্ধি ব্যবহার নিষিদ্ধ বলে হাদিসে সুনির্দিষ্টভাবে বর্ণিত হয়েছে","তাওয়াফ হলো কাবা শরীফকে সাতবার প্রদক্ষিণ করা, যার নির্দেশ কুরআনে এসেছে","হাজরে আসওয়াদ চুম্বন করা রাসূলুল্লাহ ﷺ-এর সুন্নাহ অনুসরণ মাত্র — উমর (রাঃ)-এর উক্তি অনুযায়ী পাথরটির নিজস্ব কোনো ক্ষমতা নেই, যা তাওহীদের শিক্ষা দেয়"],
  practice:["হজ্জ বা উমরাহর উদ্দেশ্যে যাত্রা করলে নির্ধারিত মীকাত অতিক্রমের আগেই ইহরামের নিয়ত ও পোশাক পরিধান করুন","তাওয়াফের সময় হাজরে আসওয়াদের দিকে ইশারা করে বা সম্ভব হলে স্পর্শ/চুম্বন করে তাকবীর বলুন, ভিড়ের কারণে জোরাজুরি করবেন না","তাওয়াফ ও অন্যান্য হজ্জ-উমরাহর আমলে রাসূলুল্লাহ ﷺ-এর সুন্নাহ অনুসরণের নিয়ত রাখুন, কোনো বস্তুর নিজস্ব ক্ষমতা আছে মনে করবেন না"],
  disputed:{agreed:"তাওয়াফ পবিত্রতা (তাহারাত) অবস্থায় সম্পাদন করা উত্তম ও রাসূলুল্লাহ ﷺ-এর সুন্নাহ অনুযায়ী স্বাভাবিক অবস্থা — এ ব্যাপারে সকল আলেম একমত।",
    differs:"ওযু (পবিত্রতা) তাওয়াফের একটি শর্ত (যা ছাড়া তাওয়াফ অবৈধ হয়ে যায়) নাকি ওয়াজিব (আবশ্যক, কিন্তু বাদ পড়লে তাওয়াফ বৈধ থেকে যায় ও ফিদিয়া দিতে হয়) তা নিয়ে মাযহাবগুলোর মধ্যে ফিকহি পার্থক্য রয়েছে।",
    positions:[{opinion:"অধিকাংশ মাযহাব (শাফিঈ, মালিকি, হাম্বলি) ওযুকে তাওয়াফের শর্ত মনে করে, যা ছাড়া তাওয়াফ সহিহ হয় না; হানাফি মাযহাবে ওযু ওয়াজিব, তবে ওযু ছাড়া তাওয়াফ করলে তা বৈধ থেকে যায় এবং এর জন্য ফিদিয়া (ক্ষতিপূরণ) আদায় করতে হয়।",source:"সংশ্লিষ্ট ফিকহ গ্রন্থাবলি — এখানে কোনো একটি মতকে সর্বসম্মত হিসেবে উপস্থাপন করা হয়নি; নির্দিষ্ট পরিস্থিতিতে যোগ্য আলেমের শরণাপন্ন হোন।"}]},
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"hajj-sai-arafah",catKey:"hajj",title:"সাঈ ও আরাফাহ",difficulty:"beginner",
  summary:"সাফা ও মারওয়ার মধ্যে সাতবার দৌড়ানো (সাঈ) এবং আরাফার ময়দানে অবস্থান (উকুফ) হজ্জের দুটি গুরুত্বপূর্ণ বিধান। বিশেষত আরাফায় অবস্থান হজ্জের মূল রুকন — রাসূলুল্লাহ ﷺ বলেছেন, 'হজ্জ হলো আরাফাহ'। এই নিবন্ধে কুরআন ও হাদিসের আলোকে এই দুই বিধান তুলে ধরা হয়েছে।",
  intro:"হজ্জের আমলসমূহের মধ্যে সাঈ ও আরাফায় অবস্থান দুটি বিশেষ গুরুত্বপূর্ণ বিষয়। এই নিবন্ধে কুরআন ও সহিহ হাদিসের ভিত্তিতে এই দুটি আমল আলোচনা করা হয়েছে।",
  quran:[{surah:2,ayah:158}],
  quranNote:"সূরা আল-বাকারা ২:১৫৮ — 'নিশ্চয় সাফা ও মারওয়া আল্লাহর নিদর্শনসমূহের অন্তর্ভুক্ত। সুতরাং যে ব্যক্তি এই গৃহের (কাবার) হজ্জ বা উমরাহ করে, তার জন্য এই দুটির মধ্যে সাঈ করাতে কোনো দোষ নেই।' — সাঈর কুরআনি ভিত্তি।",
  hadith:[{collection:"tirmidhi",number:889,note:"জামি' আত-তিরমিযি ৮৮৯ — আব্দুর রহমান ইবনে ইয়া'মার বর্ণিত, রাসূলুল্লাহ ﷺ আরাফায় থাকা অবস্থায় ঘোষণা করান, 'হজ্জ হলো আরাফাহ। যে ব্যক্তি ফজরের আগে রাতে জাম (মুযদালিফা)-এ উপস্থিত হয়েছে, সে হজ্জ পেয়ে গেছে। মিনার দিনগুলো তিন দিন — কেউ দুই দিনে (তাড়াতাড়ি) চলে গেলে তার কোনো গুনাহ নেই, আর কেউ দেরি করলেও তার কোনো গুনাহ নেই।' (দারুসসালাম কর্তৃক সহিহ গ্রেডকৃত)"}],
  explanation:"সাঈ হলো সাফা পাহাড় থেকে মারওয়া পাহাড় পর্যন্ত সাতবার হাঁটা ও নির্দিষ্ট অংশে দ্রুত পদক্ষেপে যাওয়া, যা ইবরাহীম (আঃ)-এর স্ত্রী হাজেরা (আঃ)-এর পানির খোঁজে দৌড়ানোর স্মৃতিকে ধারণ করে। কুরআনে বলা হয়েছে, 'নিশ্চয় সাফা ও মারওয়া আল্লাহর নিদর্শনসমূহের অন্তর্ভুক্ত। সুতরাং যে ব্যক্তি এই গৃহের হজ্জ বা উমরাহ করে, তার জন্য এই দুটির মধ্যে সাঈ করাতে কোনো দোষ নেই' (সূরা আল-বাকারা ২:১৫৮)। আরাফায় অবস্থান (উকুফ) হজ্জের সবচেয়ে গুরুত্বপূর্ণ রুকন — এটি ছাড়া হজ্জ সম্পন্ন হয় না। রাসূলুল্লাহ ﷺ এ বিষয়ে স্পষ্টভাবে ঘোষণা করিয়েছিলেন, 'হজ্জ হলো আরাফাহ' — অর্থাৎ ৯ জিলহজ আরাফার ময়দানে নির্দিষ্ট সময়ের মধ্যে উপস্থিত থাকাই হজ্জের মূল সারবস্তু, বাকি আমলগুলো এর পরিপূরক। এই একই হাদিসে তিনি আরও জানিয়েছেন, ফজরের আগে রাতের যেকোনো সময় মুযদালিফায় উপস্থিত হলেই তা যথেষ্ট বলে গণ্য হবে, এবং মিনায় অবস্থানের ক্ষেত্রেও নমনীয়তা রয়েছে (জামি' আত-তিরমিযি ৮৮৯)। এই হাদিস প্রমাণ করে, হজ্জের বিভিন্ন আমলের মধ্যে গুরুত্বের একটি স্তরবিন্যাস রয়েছে — আরাফা সবচেয়ে অপরিহার্য, আর অন্যান্য কিছু আমলে যথাসাধ্য নমনীয়তা রয়েছে।",
  lessons:["সাঈ হলো সাফা ও মারওয়া পাহাড়দ্বয়ের মধ্যে সাতবার হাঁটা, যা হাজেরা (আঃ)-এর স্মৃতিকে ধারণ করে","সাঈর কুরআনি ভিত্তি সূরা আল-বাকারার ১৫৮ নং আয়াতে পাওয়া যায়","আরাফায় অবস্থান হজ্জের সবচেয়ে অপরিহার্য রুকন — 'হজ্জ হলো আরাফাহ' বলে হাদিসে স্পষ্টভাবে ঘোষিত হয়েছে","হাদিসে মুযদালিফা ও মিনায় অবস্থানের ক্ষেত্রে কিছুটা সময়গত নমনীয়তার কথাও উল্লেখ করা হয়েছে"],
  practice:["সাঈর সময় সাফা ও মারওয়ায় দাঁড়িয়ে দোয়া ও আল্লাহর স্মরণে মনোযোগী হোন, শুধু শারীরিক আমল হিসেবে না দেখে","আরাফার দিনকে হজ্জের সবচেয়ে গুরুত্বপূর্ণ সময় হিসেবে বিবেচনা করে সেদিন বেশি বেশি দোয়া ও ইস্তিগফারে ব্যয় করুন","হজ্জের প্রতিটি ধাপ সম্পর্কে আগে থেকেই বিস্তারিত জেনে নিন, যাতে সময়মতো সঠিকভাবে তা পালন করতে পারেন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — জামি' আত-তিরমিযি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"hajj-muzdalifah-mina-rami",catKey:"hajj",title:"মুযদালিফা, মিনা ও রমি",difficulty:"intermediate",
  summary:"আরাফা থেকে ফেরার পর হাজীগণ মুযদালিফায় রাত্রিযাপন করেন, এরপর মিনায় গিয়ে জামারায় কংকর নিক্ষেপ (রমি) করেন। এই নিবন্ধে হাদিসের আলোকে এই আমলগুলোর বিধান তুলে ধরা হয়েছে।",
  intro:"আরাফার পরবর্তী ধাপগুলো — মুযদালিফায় অবস্থান, মিনায় কংকর নিক্ষেপ এবং সেখানে অবস্থানের দিনসংখ্যা — হজ্জের গুরুত্বপূর্ণ অংশ। এই নিবন্ধে হাদিসের ভিত্তিতে এই বিষয়গুলো আলোচনা করা হয়েছে।",
  hadith:[{collection:"tirmidhi",number:889,note:"জামি' আত-তিরমিযি ৮৮৯ — রাসূলুল্লাহ ﷺ বলেছেন, যে ব্যক্তি ফজরের আগে রাতে জাম (মুযদালিফা)-এ উপস্থিত হয়েছে, সে হজ্জ পেয়ে গেছে। মিনার দিনগুলো তিন দিন — কেউ দুই দিনে (তাড়াতাড়ি) চলে গেলে তার কোনো গুনাহ নেই, আর কেউ দেরি করলেও তার কোনো গুনাহ নেই। (দারুসসালাম কর্তৃক সহিহ গ্রেডকৃত)"},{collection:"bukhari",number:1750,note:"সহিহ আল-বুখারি ১৭৫০ — ইবনে মাসউদ (রাঃ) জামরাতুল আকাবায় উপত্যকার মধ্যভাগ দিয়ে গিয়ে গাছের কাছে পৌঁছে তার সামনে দাঁড়িয়ে সাতটি ছোট কংকর নিক্ষেপ করেন এবং প্রতিটি কংকর নিক্ষেপের সময় 'আল্লাহু আকবার' বলেন।"}],
  explanation:"আরাফায় অবস্থানের পর হাজীগণ মুযদালিফায় যান এবং সেখানে রাত্রিযাপন করেন। রাসূলুল্লাহ ﷺ জানিয়েছেন, ফজরের আগে রাতের যেকোনো সময় মুযদালিফায় (জাম) উপস্থিত হলেই তা যথেষ্ট বলে গণ্য হবে (জামি' আত-তিরমিযি ৮৮৯) — এটি হজ্জের এই অংশে যথেষ্ট নমনীয়তার প্রমাণ। এরপর হাজীগণ মিনায় যান, যেখানে জামারায় (নির্দিষ্ট স্তম্ভ/স্থানে) কংকর নিক্ষেপ (রমি) করা হয়। ইবনে মাসউদ (রাঃ)-এর বর্ণনা অনুযায়ী, তিনি জামরাতুল আকাবায় গিয়ে সাতটি ছোট কংকর নিক্ষেপ করেন এবং প্রতিটি কংকরের সাথে 'আল্লাহু আকবার' বলেন — এবং এই আমল তিনি রাসূলুল্লাহ ﷺ-এর অনুসরণেই করেছেন (সহিহ আল-বুখারি ১৭৫০)। মিনায় অবস্থানের দিনসংখ্যা প্রসঙ্গে রাসূলুল্লাহ ﷺ বলেছেন, মিনার দিনগুলো তিন দিন, তবে কেউ দুই দিনের মধ্যে তাড়াতাড়ি চলে গেলে তার কোনো গুনাহ নেই, আর কেউ তিন দিন পূর্ণ করে দেরি করলেও তার কোনো গুনাহ নেই (জামি' আত-তিরমিযি ৮৮৯) — এই নমনীয়তা হাজীদের জন্য ইসলামের সহজতার একটি সুন্দর দৃষ্টান্ত।",
  lessons:["আরাফা থেকে ফিরে হাজীগণ মুযদালিফায় রাত্রিযাপন করেন, এবং ফজরের আগে যেকোনো সময় সেখানে উপস্থিত হলেই তা যথেষ্ট গণ্য হয়","মিনায় জামরাতুল আকাবায় সাতটি কংকর নিক্ষেপ করা এবং প্রতিটির সাথে 'আল্লাহু আকবার' বলা রাসূলুল্লাহ ﷺ-এর অনুসৃত সুন্নাহ","মিনায় অবস্থানের নির্ধারিত সময়সীমা তিন দিন, তবে দুই দিনে তাড়াতাড়ি চলে যাওয়ারও অনুমতি রয়েছে","হজ্জের এই ধাপগুলোতে হাদিসে বর্ণিত নমনীয়তা ইসলামের সহজতার একটি প্রতিফলন"],
  practice:["মুযদালিফায় পৌঁছানোর সময় নিয়ে অহেতুক দুশ্চিন্তা না করে ফজরের আগে যেকোনো সময় সেখানে পৌঁছানোর চেষ্টা করুন","রমির সময় প্রতিটি কংকর নিক্ষেপের সাথে স্পষ্টভাবে 'আল্লাহু আকবার' বলুন এবং ভিড়ের মধ্যে ধাক্কাধাক্কি এড়িয়ে চলুন","মিনায় অবস্থানের সময়সীমা সম্পর্কে আগে থেকেই সিদ্ধান্ত নিয়ে রাখুন এবং প্রয়োজনে দলনেতা বা অভিজ্ঞ আলেমের নির্দেশনা অনুসরণ করুন"],
  sources:[{label:"hadith-api (fawazahmed0) — জামি' আত-তিরমিযি",url:"https://github.com/fawazahmed0/hadith-api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"hajj-umrah-intro",catKey:"hajj",title:"উমরাহ পরিচিতি",difficulty:"beginner",
  summary:"উমরাহ হলো ইহরাম, তাওয়াফ, সাঈ ও চুল কাটা/মুণ্ডানোর মাধ্যমে সম্পাদিত একটি ইবাদত, যা বছরের যেকোনো সময় পালন করা যায়। হজ্জের বিপরীতে এতে আরাফা, মুযদালিফা, মিনা বা রমি নেই। এই নিবন্ধে কুরআন ও হাদিসের আলোকে উমরাহর পরিচিতি তুলে ধরা হয়েছে।",
  intro:"উমরাহকে অনেক সময় 'ছোট হজ্জ' বলা হয়, যদিও এটি হজ্জ থেকে বেশ কিছু দিক থেকে ভিন্ন। এই নিবন্ধে উমরাহর মৌলিক পরিচিতি ও এর ফযীলত কুরআন ও হাদিসের আলোকে তুলে ধরা হয়েছে।",
  quran:[{surah:2,ayah:196}],
  quranNote:"সূরা আল-বাকারা ২:১৯৬ — 'আল্লাহর উদ্দেশ্যে হজ্জ ও উমরাহ পূর্ণ কর।' — উমরাহ কুরআনে হজ্জের পাশাপাশি একটি স্বতন্ত্র ইবাদত হিসেবে উল্লেখিত।",
  hadith:[{collection:"bukhari",number:1773,note:"সহিহ আল-বুখারি ১৭৭৩ — আবু হুরায়রা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, এক উমরাহ থেকে আরেক উমরাহ পর্যন্ত সময়ের মধ্যবর্তী (ছোট) গুনাহসমূহের জন্য কাফফারা, আর কবুল হজ্জের প্রতিদান জান্নাত ছাড়া আর কিছু নয়।"}],
  explanation:"উমরাহ হজ্জের মতোই ইহরাম দিয়ে শুরু হয়, এরপর কাবা শরীফের তাওয়াফ, সাফা-মারওয়ার মধ্যে সাঈ এবং সবশেষে চুল কাটা বা মুণ্ডানোর (হলক বা তাকসীর) মাধ্যমে সম্পন্ন হয়। কুরআনে হজ্জের পাশাপাশি উমরাহকেও আল্লাহর উদ্দেশ্যে পূর্ণ করার নির্দেশ দেওয়া হয়েছে (সূরা আল-বাকারা ২:১৯৬)। হজ্জ থেকে উমরাহর প্রধান পার্থক্য হলো — উমরাহতে আরাফায় অবস্থান, মুযদালিফায় রাত্রিযাপন, মিনায় অবস্থান বা জামারায় কংকর নিক্ষেপের প্রয়োজন নেই, এবং এটি বছরের যেকোনো সময় পালন করা যায়, হজ্জের মতো নির্দিষ্ট সময়ে সীমাবদ্ধ নয়। উমরাহর ফযীলত সম্পর্কে রাসূলুল্লাহ ﷺ বলেছেন, 'এক উমরাহ থেকে আরেক উমরাহ পর্যন্ত সময়ের মধ্যবর্তী (ছোট) গুনাহসমূহের জন্য কাফফারা, আর কবুল হজ্জের প্রতিদান জান্নাত ছাড়া আর কিছু নয়' (সহিহ আল-বুখারি ১৭৭৩) — এই হাদিস উমরাহর পাশাপাশি হজ্জে মাবরুরের (আল্লাহর কাছে গৃহীত হজ্জ) অসামান্য ফযীলতও তুলে ধরে।",
  lessons:["উমরাহ ইহরাম, তাওয়াফ, সাঈ ও চুল কাটা/মুণ্ডানোর মাধ্যমে সম্পন্ন হয়","উমরাহতে আরাফা, মুযদালিফা, মিনা বা রমির প্রয়োজন নেই, এবং তা বছরের যেকোনো সময় পালন করা যায়","হাদিস অনুযায়ী, এক উমরাহ থেকে পরবর্তী উমরাহ পর্যন্ত সময়ের মধ্যবর্তী ছোট গুনাহসমূহের জন্য উমরাহ কাফফারাস্বরূপ","কবুল হজ্জের (হজ্জে মাবরুর) প্রতিদান জান্নাত ছাড়া আর কিছু নয় বলে হাদিসে ঘোষিত হয়েছে"],
  practice:["সামর্থ্য থাকলে বছরের যেকোনো সময় উমরাহ পালনের চেষ্টা করুন, বিশেষত রমজান মাসে এর ফযীলত আরও বেশি বলে অন্যান্য বর্ণনায় এসেছে","উমরাহর প্রতিটি ধাপ — ইহরাম, তাওয়াফ, সাঈ, হলক/তাকসীর — সঠিক নিয়ম জেনে পালন করুন","উমরাহকে শুধু একটি সফর হিসেবে না দেখে গুনাহ থেকে ক্ষমা লাভ ও আত্মশুদ্ধির একটি সুযোগ হিসেবে বিবেচনা করুন"],
  disputed:{agreed:"উমরাহ একটি অত্যন্ত ফযীলতপূর্ণ ইবাদত এবং তা পালন করা উত্তম — এ ব্যাপারে সকল আলেম একমত।",
    differs:"উমরাহ প্রত্যেক সামর্থ্যবান মুসলিমের জীবনে একবার ফরজ, নাকি অত্যন্ত গুরুত্বপূর্ণ সুন্নাতে মুআক্কাদাহ (জোরালোভাবে সুপারিশকৃত কিন্তু ফরজ নয়) — এ নিয়ে মাযহাবগুলোর মধ্যে ফিকহি পার্থক্য রয়েছে।",
    positions:[{opinion:"শাফিঈ ও হাম্বলি মাযহাব উমরাহকে জীবনে একবার ফরজ মনে করে, হজ্জের মতোই; অন্যদিকে হানাফি ও মালিকি মাযহাব উমরাহকে সুন্নাতে মুআক্কাদাহ (জোরালোভাবে সুপারিশকৃত, তবে ফরজ নয়) মনে করে।",source:"সংশ্লিষ্ট ফিকহ গ্রন্থাবলি — এখানে কোনো একটি মতকে সর্বসম্মত হিসেবে উপস্থাপন করা হয়নি; নির্দিষ্ট পরিস্থিতিতে যোগ্য আলেমের শরণাপন্ন হোন।"}]},
  relatedDua:"সফরের",
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"adab-food",catKey:"adab",title:"খাবারের আদব",difficulty:"beginner",
  summary:"খাবার গ্রহণের ক্ষেত্রে ইসলামে বেশ কিছু গুরুত্বপূর্ণ আদব শিক্ষা দেওয়া হয়েছে — বিসমিল্লাহ বলা, ডান হাতে খাওয়া, নিজের সামনে থেকে খাওয়া এবং খাবারের সমালোচনা না করা। এই নিবন্ধে সহিহ হাদিসের আলোকে এই আদবগুলো তুলে ধরা হয়েছে।",
  intro:"খাওয়া-দাওয়া দৈনন্দিন জীবনের একটি সাধারণ কাজ হলেও ইসলাম এতেও নির্দিষ্ট আদব শিক্ষা দিয়েছে, যা এই সাধারণ কাজকেও ইবাদতে পরিণত করতে পারে। এই নিবন্ধে হাদিসের ভিত্তিতে খাবারের আদবসমূহ আলোচনা করা হয়েছে।",
  hadith:[{collection:"bukhari",number:5376,note:"সহিহ আল-বুখারি ৫৩৭৬ — উমর ইবনে আবি সালামা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ তাঁকে বলেন, হে বালক, বিসমিল্লাহ বল, ডান হাতে খাও এবং তোমার সামনে থেকে (যা কাছে আছে তা থেকে) খাও।"},{collection:"bukhari",number:5409,note:"সহিহ আল-বুখারি ৫৪০৯ — আবু হুরায়রা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ কখনো কোনো খাবারের দোষ ধরতেন না — পছন্দ হলে খেতেন, না হলে কোনো মন্তব্য না করে রেখে দিতেন।"}],
  explanation:"খাবার গ্রহণের সময় রাসূলুল্লাহ ﷺ কয়েকটি গুরুত্বপূর্ণ আদব শিখিয়েছেন। উমর ইবনে আবি সালামা (রাঃ) ছোটবেলায় থালার বিভিন্ন দিক থেকে খাবার নিতেন, তখন রাসূলুল্লাহ ﷺ তাঁকে বলেন, 'হে বালক, বিসমিল্লাহ বল, ডান হাতে খাও এবং তোমার সামনে থেকে খাও' (সহিহ আল-বুখারি ৫৩৭৬)। এই একটি হাদিসেই খাবারের তিনটি মৌলিক আদব উঠে এসেছে — খাওয়া শুরুর আগে আল্লাহর নাম নেওয়া, ডান হাত দিয়ে খাওয়া এবং থালার নিজের সামনের অংশ থেকে খাওয়া, অন্যের ভাগে হাত না দেওয়া। এছাড়া খাবার নিয়ে সমালোচনা বা অভিযোগ করাও ইসলামি আদবের পরিপন্থী। আবু হুরায়রা (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ কখনো কোনো খাবারের দোষ ধরতেন না — পছন্দ হলে খেতেন, অপছন্দ হলে চুপচাপ রেখে দিতেন, কোনো মন্তব্য করতেন না (সহিহ আল-বুখারি ৫৪০৯)। এই আদব রান্নাকারীর প্রতি সম্মান প্রদর্শন করে এবং খাবার নিয়ে অহেতুক অভিযোগ থেকে বিরত রাখে।",
  lessons:["খাবার শুরুর আগে বিসমিল্লাহ বলা রাসূলুল্লাহ ﷺ-এর সুস্পষ্ট নির্দেশিত সুন্নাত","ডান হাতে খাওয়া এবং থালার নিজের সামনের অংশ থেকে খাওয়া হাদিসে শেখানো আদব","রাসূলুল্লাহ ﷺ কখনো কোনো খাবারের সমালোচনা করতেন না — এটি একটি গুরুত্বপূর্ণ চারিত্রিক আদর্শ","খাবার নিয়ে অভিযোগ না করা রান্নাকারীর প্রতি সম্মান ও কৃতজ্ঞতা প্রকাশ করে"],
  practice:["খাবার শুরুর আগে সচেতনভাবে বিসমিল্লাহ বলার অভ্যাস গড়ে তুলুন","ডান হাতে খাওয়া এবং থালার নিজের অংশ থেকে খাওয়ার আদব মেনে চলুন","কোনো খাবার অপছন্দ হলে সমালোচনা না করে নীরবে তা এড়িয়ে যান"],
  relatedDua:"খাবারের",
  sources:[{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"adab-mosque",catKey:"adab",title:"মসজিদের আদব",difficulty:"beginner",
  summary:"মসজিদে প্রবেশ ও অবস্থানের ক্ষেত্রে ইসলামে নির্দিষ্ট আদব শেখানো হয়েছে — প্রবেশের পর বসার আগে দুই রাকাত নামাজ (তাহিয়্যাতুল মসজিদ) পড়া এবং প্রবেশ-প্রস্থানের সময় নির্দিষ্ট দোয়া পাঠ করা। এই নিবন্ধে হাদিসের আলোকে এই আদবগুলো তুলে ধরা হয়েছে।",
  intro:"মসজিদ আল্লাহর ঘর এবং মুসলিমদের সম্মিলিত ইবাদতের কেন্দ্র। এই নিবন্ধে হাদিসের ভিত্তিতে মসজিদে প্রবেশ ও অবস্থানের সময়ের কিছু গুরুত্বপূর্ণ আদব আলোচনা করা হয়েছে।",
  hadith:[{collection:"bukhari",number:444,note:"সহিহ আল-বুখারি ৪৪৪ — আবু কাতাদা আল-আসলামি (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, তোমাদের কেউ মসজিদে প্রবেশ করলে বসার আগে দুই রাকাত নামাজ পড়বে।"},{collection:"abudawud",number:465,note:"সুনান আবু দাউদ ৪৬৫ — আবু উসাইদ আল-আনসারি (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, তোমাদের কেউ মসজিদে প্রবেশ করলে সে যেন রাসূলুল্লাহ ﷺ-এর প্রতি দরূদ পাঠ করে এবং বলে, 'আল্লাহুম্মাফতাহ লি আবওয়াবা রাহমাতিক' (হে আল্লাহ, আমার জন্য তোমার রহমতের দরজাসমূহ খুলে দাও); আর বের হওয়ার সময় বলবে, 'আল্লাহুম্মা ইন্নি আসআলুকা মিন ফাদলিক' (হে আল্লাহ, আমি তোমার অনুগ্রহ প্রার্থনা করছি)। (আলবানী কর্তৃক সহিহ গ্রেডকৃত)"}],
  explanation:"মসজিদে প্রবেশের পর বসার আগে দুই রাকাত নামাজ পড়া — যা 'তাহিয়্যাতুল মসজিদ' নামে পরিচিত — রাসূলুল্লাহ ﷺ-এর স্পষ্ট নির্দেশ। তিনি বলেছেন, 'তোমাদের কেউ মসজিদে প্রবেশ করলে বসার আগে দুই রাকাত নামাজ পড়বে' (সহিহ আল-বুখারি ৪৪৪)। এটি মসজিদকে সম্মান জানানোর একটি সুন্দর পদ্ধতি — সরাসরি বসে পড়ার পরিবর্তে প্রথমে আল্লাহর প্রতি কৃতজ্ঞতা প্রকাশ করা। এছাড়া মসজিদে প্রবেশ ও প্রস্থানের সময়ও নির্দিষ্ট দোয়া পাঠের শিক্ষা হাদিসে এসেছে। আবু উসাইদ আল-আনসারি (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন, মসজিদে প্রবেশের সময় দরূদ পাঠ করে বলা উচিত, 'হে আল্লাহ, আমার জন্য তোমার রহমতের দরজাসমূহ খুলে দাও'; আর বের হওয়ার সময় বলা উচিত, 'হে আল্লাহ, আমি তোমার অনুগ্রহ প্রার্থনা করছি' (সুনান আবু দাউদ ৪৬৫)। এই দোয়াদ্বয় মসজিদে প্রবেশের উদ্দেশ্য (রহমত লাভ) ও বের হওয়ার উদ্দেশ্য (দুনিয়াবি জীবনে আল্লাহর অনুগ্রহ খোঁজা) উভয়কেই সুন্দরভাবে তুলে ধরে।",
  lessons:["মসজিদে প্রবেশ করে বসার আগে দুই রাকাত নামাজ (তাহিয়্যাতুল মসজিদ) পড়া রাসূলুল্লাহ ﷺ-এর স্পষ্ট নির্দেশ","মসজিদে প্রবেশের সময় দরূদ পাঠ করে রহমতের দোয়া করা সুন্নাহ","মসজিদ থেকে বের হওয়ার সময়ও আল্লাহর অনুগ্রহ প্রার্থনার নির্দিষ্ট দোয়া রয়েছে","এই আদবগুলো মসজিদের প্রতি সম্মান ও আল্লাহর প্রতি কৃতজ্ঞতার বহিঃপ্রকাশ"],
  practice:["মসজিদে প্রবেশ করেই সরাসরি না বসে প্রথমে দুই রাকাত তাহিয়্যাতুল মসজিদ আদায় করুন","মসজিদে প্রবেশ ও প্রস্থানের দোয়া মুখস্থ করে নিয়মিত পাঠের অভ্যাস গড়ুন","মসজিদে প্রবেশের সময় ডান পা আগে রাখার এবং শান্ত-শিষ্ট আচরণের প্রতি মনোযোগী হোন"],
  sources:[{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"},{label:"hadith-api (fawazahmed0) — সুনান আবু দাউদ",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"adab-neighbor",catKey:"adab",title:"প্রতিবেশীর আদব",difficulty:"beginner",
  summary:"প্রতিবেশীর সাথে সদাচরণ ইসলামে অত্যন্ত গুরুত্ব দিয়ে শেখানো হয়েছে — এতটাই যে রাসূলুল্লাহ ﷺ মনে করেছিলেন প্রতিবেশীকে হয়তো উত্তরাধিকারও দেওয়া হবে। এই নিবন্ধে সহিহ হাদিসের আলোকে প্রতিবেশীর অধিকার ও আদব তুলে ধরা হয়েছে।",
  intro:"ইসলামে প্রতিবেশীর অধিকার ও তার সাথে সদাচরণের বিষয়টি বারবার গুরুত্ব সহকারে তুলে ধরা হয়েছে। এই নিবন্ধে হাদিসের ভিত্তিতে প্রতিবেশীর সাথে সম্পর্কিত আদব আলোচনা করা হয়েছে।",
  hadith:[{collection:"bukhari",number:6014,note:"সহিহ আল-বুখারি ৬০১৪ — আয়িশা (রাঃ) বর্ণিত, জিবরাইল (আঃ) আমাকে প্রতিবেশীর ব্যাপারে এত বেশি উপদেশ দিতে থাকতেন যে, আমি মনে করেছিলাম তিনি হয়তো প্রতিবেশীকে উত্তরাধিকারী বানানোর নির্দেশ দেবেন।"},{collection:"bukhari",number:6016,note:"সহিহ আল-বুখারি ৬০১৬ — আবু শুরাইহ (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, আল্লাহর কসম, সে মুমিন নয়! আল্লাহর কসম, সে মুমিন নয়! আল্লাহর কসম, সে মুমিন নয়! জিজ্ঞাসা করা হলো, কে, হে আল্লাহর রাসূল? তিনি বললেন, যার প্রতিবেশী তার অনিষ্ট থেকে নিরাপদ নয়।"}],
  explanation:"ইসলামে প্রতিবেশীর অধিকারকে অত্যন্ত গুরুত্ব দেওয়া হয়েছে। আয়িশা (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন, 'জিবরাইল (আঃ) আমাকে প্রতিবেশীর ব্যাপারে এত বেশি উপদেশ দিতে থাকতেন যে, আমি মনে করেছিলাম তিনি হয়তো প্রতিবেশীকে উত্তরাধিকারী বানানোর নির্দেশ দেবেন' (সহিহ আল-বুখারি ৬০১৪)। এই হাদিস প্রতিবেশীর অধিকারের গুরুত্ব কতটা অসামান্য তা স্পষ্টভাবে তুলে ধরে — উত্তরাধিকার সাধারণত রক্ত সম্পর্কের মানুষদের মধ্যে সীমাবদ্ধ থাকে, অথচ প্রতিবেশীর অধিকার এতটাই গুরুত্বপূর্ণ যে তা প্রায় সেই পর্যায়ে পৌঁছানোর আশঙ্কা রাসূলুল্লাহ ﷺ করেছিলেন। প্রতিবেশীকে কষ্ট দেওয়ার ব্যাপারে রাসূলুল্লাহ ﷺ অত্যন্ত কঠোর ভাষায় সতর্ক করেছেন। আবু শুরাইহ (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ তিনবার বলেন, 'আল্লাহর কসম, সে মুমিন নয়!' — সাহাবীগণ জিজ্ঞাসা করলে তিনি ব্যাখ্যা করেন, 'যার প্রতিবেশী তার অনিষ্ট থেকে নিরাপদ নয়' (সহিহ আল-বুখারি ৬০১৬)। তিনবার পুনরাবৃত্তি রাসূলুল্লাহ ﷺ-এর ভাষণে অত্যন্ত বিরল ও গুরুত্বপূর্ণ বিষয়ে ব্যবহৃত হতো, যা প্রতিবেশীর ক্ষতি না করার নির্দেশের গুরুত্বকে আরও জোরালো করে।",
  lessons:["প্রতিবেশীর অধিকারের গুরুত্ব এতটাই যে রাসূলুল্লাহ ﷺ মনে করেছিলেন তাকে হয়তো উত্তরাধিকারীও বানানো হবে","জিবরাইল (আঃ) বারবার প্রতিবেশীর ব্যাপারে রাসূলুল্লাহ ﷺ-কে উপদেশ দিয়েছেন","প্রতিবেশীকে কষ্ট দেওয়া ব্যক্তির ঈমানের ঘাটতি নির্দেশ করে বলে হাদিসে কঠোর ভাষায় সতর্ক করা হয়েছে","হাদিসে তিনবার পুনরাবৃত্তি এই বিষয়ের অসাধারণ গুরুত্ব তুলে ধরে"],
  practice:["প্রতিবেশীর সাথে সদাচরণ ও সহযোগিতার সম্পর্ক গড়ে তুলুন","প্রতিবেশীকে শব্দ, আচরণ বা অন্য কোনোভাবে কষ্ট দেওয়া থেকে সচেতনভাবে বিরত থাকুন","প্রতিবেশীর প্রয়োজনে পাশে দাঁড়ানো ও খোঁজখবর রাখার অভ্যাস গড়ে তুলুন"],
  sources:[{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"adab-travel",catKey:"adab",title:"ভ্রমণের আদব",difficulty:"beginner",
  summary:"ভ্রমণের ক্ষেত্রে ইসলামে বেশ কিছু ব্যবহারিক ও আধ্যাত্মিক আদব শেখানো হয়েছে — একা রাতে ভ্রমণ না করা, দলে থাকলে একজনকে নেতা নির্বাচন করা এবং যাত্রা শুরুর দোয়া পাঠ করা। এই নিবন্ধে হাদিসের আলোকে এই আদবগুলো তুলে ধরা হয়েছে।",
  intro:"ভ্রমণ মানুষের জীবনের একটি স্বাভাবিক অংশ, আর ইসলাম এতেও নিরাপত্তা ও আধ্যাত্মিকতার দিকনির্দেশনা দিয়েছে। এই নিবন্ধে হাদিসের ভিত্তিতে ভ্রমণসংক্রান্ত কিছু গুরুত্বপূর্ণ আদব আলোচনা করা হয়েছে।",
  hadith:[{collection:"bukhari",number:2998,note:"সহিহ আল-বুখারি ২৯৯৮ — ইবনে উমর (রাঃ) বর্ণিত রাসূলুল্লাহ ﷺ-এর বাণী, মানুষ যদি একা রাতে ভ্রমণের ব্যাপারে আমি যা জানি তা জানত, তাহলে কোনো আরোহী একা রাতে ভ্রমণ করত না।"},{collection:"abudawud",number:2609,note:"সুনান আবু দাউদ ২৬০৯ — আবু হুরায়রা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, তিনজন যখন সফরে বের হয়, তখন তারা যেন তাদের একজনকে নেতা নিযুক্ত করে। (আলবানী কর্তৃক হাসান সহিহ গ্রেডকৃত, তবে যুবাইর আলী জাই একে দুর্বল বলে মত দিয়েছেন।)"},{collection:"abudawud",number:2602,note:"সুনান আবু দাউদ ২৬০২ — আলী ইবনে আবি তালিব (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বাহনে আরোহণের সময় বিসমিল্লাহ বলতেন, তারপর আরোহণ করে আলহামদুলিল্লাহ বলতেন এবং সূরা আয-যুখরুফের ৪৩:১৩-১৪ আয়াত পাঠ করতেন, তারপর তিনবার আলহামদুলিল্লাহ, তিনবার আল্লাহু আকবার বলতেন এবং বলতেন, 'সুবহানাকা ইন্নি জালামতু নাফসি ফাগফিরলি, ইন্নাহু লা ইয়াগফিরুজ জুনুবা ইল্লা আনতা' (তুমি পবিত্র, আমি নিজের প্রতি জুলুম করেছি, আমাকে ক্ষমা কর, তুমি ছাড়া গুনাহ ক্ষমাকারী কেউ নেই)। (আলবানী কর্তৃক সহিহ গ্রেডকৃত)"}],
  explanation:"ভ্রমণের ক্ষেত্রে ইসলামে ব্যবহারিক নিরাপত্তা ও আধ্যাত্মিক দিকনির্দেশনা উভয়ই দেওয়া হয়েছে। একা রাতে ভ্রমণের ঝুঁকি প্রসঙ্গে রাসূলুল্লাহ ﷺ বলেছেন, 'মানুষ যদি একা রাতে ভ্রমণের ব্যাপারে আমি যা জানি তা জানত, তাহলে কোনো আরোহী একা রাতে ভ্রমণ করত না' (সহিহ আল-বুখারি ২৯৯৮) — এটি নিরাপত্তাজনিত কারণে দলবদ্ধভাবে বা অন্তত সতর্কতার সাথে ভ্রমণের প্রতি উৎসাহ প্রদান করে। দলবদ্ধ ভ্রমণের ক্ষেত্রেও সুশৃঙ্খলতার নির্দেশ এসেছে — আবু হুরায়রা (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন, তিনজন সফরে বের হলে তাদের একজনকে নেতা নিযুক্ত করা উচিত (সুনান আবু দাউদ ২৬০৯), যা সিদ্ধান্ত গ্রহণে বিশৃঙ্খলা এড়াতে সাহায্য করে। এছাড়া যাত্রা শুরুর সময় নির্দিষ্ট দোয়া পাঠের সুন্নাহও হাদিসে বিস্তারিতভাবে বর্ণিত হয়েছে। আলী ইবনে আবি তালিব (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বাহনে চড়ার সময় আল্লাহর প্রশংসা ও তাকবীর পাঠ করে নিজের ত্রুটির জন্য ক্ষমা প্রার্থনা করতেন (সুনান আবু দাউদ ২৬০২) — এই দোয়া ভ্রমণকারীকে আল্লাহর উপর নির্ভরতা ও বিনয়ের শিক্ষা দেয়।",
  lessons:["একা রাতে ভ্রমণ না করার ব্যাপারে রাসূলুল্লাহ ﷺ সতর্ক করেছেন, কারণ এতে নিরাপত্তাজনিত ঝুঁকি রয়েছে","তিনজন বা তার বেশি মানুষ একসাথে সফর করলে তাদের মধ্য থেকে একজনকে নেতা নির্বাচন করা সুন্নাহ","বাহনে আরোহণের সময় নির্দিষ্ট দোয়া পাঠ করা রাসূলুল্লাহ ﷺ-এর অনুসৃত অভ্যাস ছিল","ভ্রমণের দোয়ায় আল্লাহর প্রশংসার পাশাপাশি নিজের ত্রুটির জন্য ক্ষমা প্রার্থনাও অন্তর্ভুক্ত থাকে"],
  practice:["সম্ভব হলে একা রাতে দূরের সফর এড়িয়ে চলুন, নিরাপত্তার জন্য সঙ্গী নিন","দলবদ্ধভাবে সফর করলে একজনকে দায়িত্বশীল নেতা হিসেবে ঠিক করে নিন","যাত্রা শুরুর আগে বাহনে ওঠার দোয়া মুখস্থ করে নিয়মিত পাঠের অভ্যাস গড়ুন"],
  relatedDua:"সফরের",
  sources:[{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"},{label:"hadith-api (fawazahmed0) — সুনান আবু দাউদ",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"adab-sneezing-dua",catKey:"adab",title:"হাঁচি ও দোয়ার আদব",difficulty:"beginner",
  summary:"হাঁচি দেওয়ার পর আলহামদুলিল্লাহ বলা এবং তা শুনে আশেপাশের মুসলিমদের নির্দিষ্ট দোয়া দিয়ে উত্তর দেওয়া একটি সুন্দর সামাজিক-আধ্যাত্মিক আদব। এই নিবন্ধে সহিহ হাদিসের আলোকে হাঁচি সংক্রান্ত দোয়ার আদব তুলে ধরা হয়েছে।",
  intro:"হাঁচি একটি স্বাভাবিক শারীরিক প্রক্রিয়া হলেও ইসলাম এর সাথে একটি সুন্দর দোয়া বিনিময়ের সংস্কৃতি যুক্ত করেছে। এই নিবন্ধে হাদিসের ভিত্তিতে হাঁচি-সংক্রান্ত আদব ও দোয়া আলোচনা করা হয়েছে।",
  hadith:[{collection:"bukhari",number:6224,note:"সহিহ আল-বুখারি ৬২২৪ — আবু হুরায়রা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, তোমাদের কেউ হাঁচি দিলে সে বলবে 'আলহামদুলিল্লাহ', আর তার (মুসলিম) ভাই বা সঙ্গী তাকে বলবে 'ইয়ারহামুকাল্লাহ' (আল্লাহ তোমাকে দয়া করুন); তখন সে বলবে, 'ইয়াহদিকুমুল্লাহু ওয়া ইউসলিহু বালাকুম' (আল্লাহ তোমাদের হেদায়েত দিন ও তোমাদের অবস্থা ভালো করুন)।"},{collection:"bukhari",number:6226,note:"সহিহ আল-বুখারি ৬২২৬ — আবু হুরায়রা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, আল্লাহ হাঁচি পছন্দ করেন কিন্তু হাই তোলা অপছন্দ করেন। তাই তোমাদের কেউ হাঁচি দিয়ে আলহামদুলিল্লাহ বললে, প্রত্যেক মুসলিম যে তা শোনে তার জন্য তাকে (দোয়া দিয়ে) উত্তর দেওয়া কর্তব্য। কিন্তু হাই তোলা শয়তানের পক্ষ থেকে, তাই তোমাদের কেউ হাই তুললে যথাসাধ্য তা রোধ করার চেষ্টা করবে।"}],
  explanation:"হাঁচি দেওয়া ও তার জবাব দেওয়ার ক্ষেত্রে ইসলামে একটি সুন্দর তিন-ধাপবিশিষ্ট দোয়া বিনিময়ের রীতি শেখানো হয়েছে। রাসূলুল্লাহ ﷺ বলেছেন, 'তোমাদের কেউ হাঁচি দিলে সে বলবে আলহামদুলিল্লাহ, আর তার ভাই বা সঙ্গী তাকে বলবে ইয়ারহামুকাল্লাহ; তখন সে বলবে, ইয়াহদিকুমুল্লাহু ওয়া ইউসলিহু বালাকুম' (সহিহ আল-বুখারি ৬২২৪)। এই বিনিময় মুমিনদের মধ্যে পারস্পরিক দোয়া ও ভ্রাতৃত্বের একটি সুন্দর নিদর্শন। অন্য একটি হাদিসে রাসূলুল্লাহ ﷺ হাঁচি ও হাই তোলার মধ্যে একটি গুরুত্বপূর্ণ পার্থক্য তুলে ধরেছেন — 'আল্লাহ হাঁচি পছন্দ করেন কিন্তু হাই তোলা অপছন্দ করেন', এবং হাঁচির পর আলহামদুলিল্লাহ শুনলে প্রতিটি মুসলিমের জন্য তার জবাব দেওয়া কর্তব্য বলে জানিয়েছেন। পক্ষান্তরে হাই তোলাকে শয়তানের পক্ষ থেকে আসা বলে অভিহিত করে তা যথাসাধ্য দমন করার নির্দেশ দিয়েছেন (সহিহ আল-বুখারি ৬২২৬)। এই দুটি হাদিস একসাথে হাঁচি-সংক্রান্ত সামাজিক আদব ও এর পেছনের আধ্যাত্মিক তাৎপর্য উভয়ই তুলে ধরে।",
  lessons:["হাঁচি দেওয়ার পর আলহামদুলিল্লাহ বলা এবং তা শুনে 'ইয়ারহামুকাল্লাহ' বলে উত্তর দেওয়া একটি নির্দিষ্ট সুন্নাহ আদব","হাঁচিদাতা 'ইয়ারহামুকাল্লাহ' শুনে 'ইয়াহদিকুমুল্লাহু ওয়া ইউসলিহু বালাকুম' বলে জবাব দেন — এটি একটি তিন-ধাপের দোয়া বিনিময়","হাদিস অনুযায়ী আল্লাহ হাঁচি পছন্দ করেন, কিন্তু হাই তোলা অপছন্দ করেন","হাই তোলাকে শয়তানের পক্ষ থেকে আসা বলে অভিহিত করে তা যথাসাধ্য দমনের নির্দেশ দেওয়া হয়েছে"],
  practice:["হাঁচি দেওয়ার পর সচেতনভাবে আলহামদুলিল্লাহ বলার অভ্যাস গড়ে তুলুন","আশেপাশের কেউ হাঁচি দিয়ে আলহামদুলিল্লাহ বললে তাকে 'ইয়ারহামুকাল্লাহ' বলে জবাব দিন","হাই তোলার সময় মুখ ঢেকে রাখার ও যথাসাধ্য তা নিয়ন্ত্রণ করার চেষ্টা করুন"],
  sources:[{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"halal-haram-food",catKey:"halal",title:"হারাম খাদ্য",difficulty:"beginner",
  summary:"ইসলামে নির্দিষ্ট কিছু খাদ্য ও পানীয়কে হারাম (নিষিদ্ধ) ঘোষণা করা হয়েছে — যেমন মৃত জন্তু, রক্ত, শূকরের গোশত, নেশাজাতীয় বস্তু ও হিংস্র দাঁতবিশিষ্ট মাংসাশী প্রাণী। এই নিবন্ধে কুরআন ও হাদিসের আলোকে হারাম খাদ্যের মূল তালিকা তুলে ধরা হয়েছে।",
  intro:"আল্লাহ মুসলিমদের জন্য কিছু নির্দিষ্ট খাদ্য ও পানীয় হারাম ঘোষণা করেছেন, যা কুরআন ও হাদিসে স্পষ্টভাবে উল্লেখিত। এই নিবন্ধে সেই হারাম বিষয়সমূহ যাচাইকৃত সূত্রসহ তুলে ধরা হয়েছে।",
  quran:[{surah:5,ayah:3}],
  quranNote:"সূরা আল-মায়িদা ৫:৩ — 'তোমাদের জন্য হারাম করা হয়েছে মৃত জন্তু, রক্ত, শূকরের গোশত...' — এই আয়াতে মৌলিক হারাম খাদ্যের তালিকা উল্লেখিত হয়েছে।",
  hadith:[{collection:"abudawud",number:3679,note:"সুনান আবু দাউদ ৩৬৭৯ — ইবনে উমর (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, প্রতিটি নেশাজাতীয় বস্তুই হারাম। যে ব্যক্তি দুনিয়াতে মদ পান করে এবং তাতে অভ্যস্ত অবস্থায় মারা যায়, সে আখিরাতে তা পান করতে পারবে না। (আলবানী কর্তৃক সহিহ গ্রেডকৃত)"},{collection:"abudawud",number:3802,note:"সুনান আবু দাউদ ৩৮০২ — আবু সালাবা আল-খুশানি (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ হিংস্র দাঁতবিশিষ্ট মাংসাশী প্রাণী খাওয়া নিষেধ করেছেন। (আলবানী কর্তৃক সহিহ গ্রেডকৃত)"}],
  explanation:"কুরআনে আল্লাহ হারাম খাদ্যের একটি মূল তালিকা স্পষ্টভাবে উল্লেখ করেছেন: 'তোমাদের জন্য হারাম করা হয়েছে মৃত জন্তু, রক্ত, শূকরের গোশত...' (সূরা আল-মায়িদা ৫:৩)। এই আয়াতে মৃত (স্বাভাবিকভাবে মারা যাওয়া) জন্তু, প্রবাহিত রক্ত এবং শূকরের গোশত সুনির্দিষ্টভাবে হারাম ঘোষিত হয়েছে। এছাড়া নেশাজাতীয় সকল বস্তুও হারাম — রাসূলুল্লাহ ﷺ বলেছেন, 'প্রতিটি নেশাজাতীয় বস্তুই হারাম' (সুনান আবু দাউদ ৩৬৭৯), যা শুধু মদের নির্দিষ্ট প্রকারভেদ নয় বরং যেকোনো নেশা সৃষ্টিকারী পানীয় বা বস্তুকে অন্তর্ভুক্ত করে। প্রাণীজ খাদ্যের ক্ষেত্রে আরেকটি গুরুত্বপূর্ণ বিধান হলো হিংস্র দাঁতবিশিষ্ট মাংসাশী প্রাণী (যেমন সিংহ, বাঘ, নেকড়ে) খাওয়ার নিষেধাজ্ঞা — রাসূলুল্লাহ ﷺ স্পষ্টভাবে এই ধরনের প্রাণী খাওয়া নিষেধ করেছেন (সুনান আবু দাউদ ৩৮০২)। এই বিধানগুলো মুসলিমদের খাদ্যাভ্যাসে পবিত্রতা ও স্বাস্থ্যকরতার একটি স্পষ্ট কাঠামো প্রদান করে।",
  lessons:["মৃত জন্তু, প্রবাহিত রক্ত ও শূকরের গোশত কুরআনে সুস্পষ্টভাবে হারাম ঘোষিত হয়েছে","প্রতিটি নেশাজাতীয় বস্তুই হারাম, শুধু নির্দিষ্ট ধরনের মদ নয়","হিংস্র দাঁতবিশিষ্ট মাংসাশী প্রাণী (যেমন সিংহ, বাঘ) খাওয়া হাদিসে নিষিদ্ধ ঘোষিত হয়েছে","হারাম খাদ্যের বিধান মুসলিমদের খাদ্যাভ্যাসে পবিত্রতা বজায় রাখতে সাহায্য করে"],
  practice:["খাদ্য ও পানীয় ক্রয়ের আগে তার উপাদান সম্পর্কে সচেতন থাকুন, বিশেষত প্রক্রিয়াজাত খাবারের ক্ষেত্রে","নেশাজাতীয় যেকোনো পানীয় বা বস্তু থেকে সম্পূর্ণ বিরত থাকুন, তা যে পরিমাণেই হোক না কেন","অনিশ্চিত খাদ্য উপাদান সম্পর্কে যোগ্য আলেম বা নির্ভরযোগ্য হালাল সনদ প্রদানকারী সংস্থার পরামর্শ নিন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সুনান আবু দাউদ",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"halal-gambling",catKey:"halal",title:"জুয়া ও তার বিধান",difficulty:"beginner",
  summary:"জুয়া ইসলামে কুরআনে সুস্পষ্টভাবে হারাম ঘোষিত একটি কাজ, যাকে মদপান ও মূর্তিপূজার সাথে একই আয়াতে শয়তানের অপবিত্র কর্মকাণ্ড বলা হয়েছে। এই নিবন্ধে কুরআন ও হাদিসের আলোকে জুয়ার বিধান তুলে ধরা হয়েছে।",
  intro:"জুয়া এমন একটি কাজ যা সহজে অর্থ উপার্জনের প্রলোভন দেখালেও ইসলামে তা কঠোরভাবে নিষিদ্ধ। এই নিবন্ধে কুরআন ও হাদিসের ভিত্তিতে জুয়ার বিধান ও এর ক্ষতিকর দিক আলোচনা করা হয়েছে।",
  quran:[{surah:5,ayah:90}],
  quranNote:"সূরা আল-মায়িদা ৫:৯০ — 'হে ঈমানদারগণ, নিশ্চয় মদ, জুয়া, মূর্তিপূজার বেদী ও ভাগ্য নির্ধারণী তীর শয়তানের অপবিত্র কর্মকাণ্ড। কাজেই তোমরা তা থেকে বিরত থাক, যাতে তোমরা সফলকাম হও।' — জুয়াকে মদ ও মূর্তিপূজার সাথে একই স্তরে উল্লেখ করে এর গুরুত্ব বোঝানো হয়েছে।",
  hadith:[{collection:"bukhari",number:4860,note:"সহিহ আল-বুখারি ৪৮৬০ — আবু হুরায়রা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, যে ব্যক্তি তার সঙ্গীকে বলে, 'এসো জুয়া খেলি', তার উচিত সদকা করা (কাফফারা হিসেবে)।"}],
  explanation:"কুরআনে জুয়াকে অত্যন্ত কঠোর ভাষায় নিষিদ্ধ করা হয়েছে। আল্লাহ বলেন, 'হে ঈমানদারগণ, নিশ্চয় মদ, জুয়া, মূর্তিপূজার বেদী ও ভাগ্য নির্ধারণী তীর শয়তানের অপবিত্র কর্মকাণ্ড। কাজেই তোমরা তা থেকে বিরত থাক, যাতে তোমরা সফলকাম হও' (সূরা আল-মায়িদা ৫:৯০)। এই আয়াতে জুয়াকে মদ ও মূর্তিপূজার মতো গুরুতর পাপের সাথে একই কাতারে উল্লেখ করা হয়েছে, যা এর ভয়াবহতা স্পষ্ট করে। জুয়ার প্রতি ইসলামের কঠোরতা এতটাই যে, শুধু জুয়া খেলার প্রস্তাব দেওয়াও গুনাহের কারণ হতে পারে। রাসূলুল্লাহ ﷺ বলেছেন, 'যে ব্যক্তি তার সঙ্গীকে বলে, এসো জুয়া খেলি, তার উচিত সদকা করা' (সহিহ আল-বুখারি ৪৮৬০) — অর্থাৎ নিছক প্রস্তাব দেওয়ার কারণেও কাফফারাস্বরূপ দান করার নির্দেশ দেওয়া হয়েছে, যা এই বিষয়ে ইসলামের সংবেদনশীলতা প্রমাণ করে। জুয়া শুধু আধ্যাত্মিক ক্ষতিই করে না, বরং তা পরিবার ভাঙন, আর্থিক ধ্বংস ও সামাজিক শত্রুতার কারণও হতে পারে।",
  lessons:["কুরআনে জুয়াকে মদ ও মূর্তিপূজার সাথে একই আয়াতে শয়তানের অপবিত্র কর্মকাণ্ড বলা হয়েছে","জুয়া থেকে সম্পূর্ণ বিরত থাকার নির্দেশ কুরআনে স্পষ্টভাবে দেওয়া হয়েছে","শুধু জুয়া খেলার প্রস্তাব দেওয়াও হাদিস অনুযায়ী সদকা দেওয়ার মাধ্যমে কাফফারা আদায়ের যোগ্য একটি বিষয়","জুয়া আধ্যাত্মিক ক্ষতির পাশাপাশি আর্থিক ও সামাজিক ক্ষতিরও কারণ হতে পারে"],
  practice:["যেকোনো ধরনের জুয়া বা বাজি থেকে সম্পূর্ণ বিরত থাকুন, তা প্রচলিত জুয়া হোক বা আধুনিক অনলাইন বেটিং","বন্ধু-বান্ধবের মাঝে মজার ছলেও জুয়াসদৃশ বাজি ধরা এড়িয়ে চলুন","আর্থিক সিদ্ধান্তে সহজ ও দ্রুত অর্থ উপার্জনের প্রলোভন থেকে সতর্ক থাকুন এবং হালাল উপার্জনের পথ বেছে নিন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"halal-amanah",catKey:"halal",title:"আমানত রক্ষা",difficulty:"beginner",
  summary:"আমানত রক্ষা করা ইসলামে একটি গুরুত্বপূর্ণ চারিত্রিক গুণ, যা ঈমানের সাথে সরাসরি সম্পর্কিত। এই নিবন্ধে কুরআন ও হাদিসের আলোকে আমানতদারিতার গুরুত্ব ও এর বিপরীতে খিয়ানতের ভয়াবহতা তুলে ধরা হয়েছে।",
  intro:"আমানত শুধু বস্তুগত সম্পদের ক্ষেত্রেই সীমাবদ্ধ নয়, বরং কথা, দায়িত্ব ও গোপনীয়তা রক্ষার ক্ষেত্রেও প্রযোজ্য। এই নিবন্ধে কুরআন ও হাদিসের ভিত্তিতে আমানতের গুরুত্ব আলোচনা করা হয়েছে।",
  quran:[{surah:4,ayah:58}],
  quranNote:"সূরা আন-নিসা ৪:৫৮ — 'নিশ্চয় আল্লাহ তোমাদের নির্দেশ দিচ্ছেন আমানত তার হকদারদের কাছে পৌঁছে দিতে এবং মানুষের মধ্যে বিচার করলে ন্যায়ের সাথে বিচার করতে। আল্লাহ তোমাদের যে উপদেশ দিচ্ছেন তা কতই না উত্তম।'",
  hadith:[{collection:"bukhari",number:33,note:"সহিহ আল-বুখারি ৩৩ — আবু হুরায়রা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, মুনাফিকের আলামত তিনটি — কথা বললে মিথ্যা বলে, ওয়াদা করলে ভঙ্গ করে, আর তার কাছে আমানত রাখলে খিয়ানত করে।"},{collection:"abudawud",number:3535,note:"সুনান আবু দাউদ ৩৫৩৫ — আবু হুরায়রা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, যে তোমার কাছে আমানত রাখে তার আমানত ফিরিয়ে দাও, আর যে তোমার সাথে খিয়ানত করে তার সাথে (পাল্টা) খিয়ানত করো না। (আলবানী কর্তৃক হাসান সহিহ গ্রেডকৃত, তবে শুআইব আরনাউত ও যুবাইর আলী জাই একে দুর্বল বলে মত দিয়েছেন।)"}],
  explanation:"আমানত রক্ষা করা কুরআনে সরাসরি আল্লাহর নির্দেশ হিসেবে উল্লেখিত হয়েছে — 'নিশ্চয় আল্লাহ তোমাদের নির্দেশ দিচ্ছেন আমানত তার হকদারদের কাছে পৌঁছে দিতে' (সূরা আন-নিসা ৪:৫৮)। আমানত শুধু টাকা-পয়সা বা বস্তুগত জিনিসের মধ্যেই সীমাবদ্ধ নয় — কারো গোপন কথা রক্ষা করা, দায়িত্ব যথাযথভাবে পালন করা এবং প্রতিশ্রুতি রক্ষা করাও আমানতের অন্তর্ভুক্ত। আমানত রক্ষার গুরুত্ব এতটাই যে রাসূলুল্লাহ ﷺ এর বিপরীত (খিয়ানত) কে মুনাফিকির একটি সুস্পষ্ট আলামত হিসেবে চিহ্নিত করেছেন — 'মুনাফিকের আলামত তিনটি — কথা বললে মিথ্যা বলে, ওয়াদা করলে ভঙ্গ করে, আর তার কাছে আমানত রাখলে খিয়ানত করে' (সহিহ আল-বুখারি ৩৩)। আমানত ফেরত দেওয়ার ক্ষেত্রে ইসলাম এতটাই কঠোর যে, এমনকি যে ব্যক্তি নিজে অন্যের প্রতি খিয়ানত করেছে তার সাথেও পাল্টা খিয়ানত করা নিষেধ — রাসূলুল্লাহ ﷺ বলেছেন, 'যে তোমার কাছে আমানত রাখে তার আমানত ফিরিয়ে দাও, আর যে তোমার সাথে খিয়ানত করে তার সাথে খিয়ানত করো না' (সুনান আবু দাউদ ৩৫৩৫)। এই নীতি দেখায় যে আমানতদারিতা প্রতিদানের ভিত্তিতে নয়, বরং একটি স্বতন্ত্র চারিত্রিক দায়িত্ব হিসেবে পালন করতে হবে।",
  lessons:["আমানত তার হকদারের কাছে পৌঁছে দেওয়া কুরআনে সরাসরি আল্লাহর নির্দেশ হিসেবে উল্লেখিত হয়েছে","আমানতে খিয়ানত করা মুনাফিকির তিনটি আলামতের একটি বলে হাদিসে চিহ্নিত হয়েছে","আমানত শুধু বস্তুগত সম্পদ নয়, গোপনীয়তা ও দায়িত্বপালনকেও অন্তর্ভুক্ত করে","অন্যে খিয়ানত করলেও তার সাথে পাল্টা খিয়ানত না করার নির্দেশ ইসলামের চারিত্রিক মানদণ্ডকে তুলে ধরে"],
  practice:["আপনার কাছে গচ্ছিত কোনো বস্তু, তথ্য বা দায়িত্ব যথাসময়ে ও যথাযথভাবে ফিরিয়ে দিন বা পালন করুন","অন্যের গোপন কথা বা ব্যক্তিগত তথ্য প্রকাশ থেকে বিরত থাকুন","কেউ আপনার সাথে অসততা করলেও প্রতিশোধ হিসেবে আমানতে খিয়ানত করা থেকে বিরত থাকুন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"},{label:"hadith-api (fawazahmed0) — সুনান আবু দাউদ",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"halal-fraud-adulteration",catKey:"halal",title:"প্রতারণা ও ভেজাল",difficulty:"beginner",
  summary:"ব্যবসা-বাণিজ্যে প্রতারণা ও ভেজাল মেশানো ইসলামে কঠোরভাবে নিষিদ্ধ। রাসূলুল্লাহ ﷺ বলেছেন, 'যে প্রতারণা করে সে আমার উম্মতভুক্ত নয়।' এই নিবন্ধে কুরআন ও হাদিসের আলোকে এই বিষয়ে ইসলামের অবস্থান তুলে ধরা হয়েছে।",
  intro:"সৎ ব্যবসা ইসলামের একটি গুরুত্বপূর্ণ শিক্ষা, আর তার বিপরীতে প্রতারণা ও ভেজাল ইসলামে অত্যন্ত গুরুতরভাবে নিষিদ্ধ। এই নিবন্ধে কুরআন ও হাদিসের ভিত্তিতে এই বিষয়ে ইসলামি নির্দেশনা আলোচনা করা হয়েছে।",
  quran:[{surah:83,ayah:1},{surah:83,ayah:2},{surah:83,ayah:3}],
  quranNote:"সূরা আল-মুতাফফিফীন ৮৩:১-৩ — 'ধ্বংস তাদের জন্য যারা মাপে কম দেয় — যখন তারা মানুষের কাছ থেকে মেপে নেয়, পূর্ণমাত্রায় নেয়, কিন্তু যখন তাদের জন্য মেপে বা ওজন করে দেয়, তখন কম দেয়।' — পরিমাপ ও ওজনে প্রতারণার বিরুদ্ধে কুরআনের কঠোর সতর্কবাণী।",
  hadith:[{collection:"muslim",number:284,note:"সহিহ মুসলিম ১০২ — আবু হুরায়রা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ একবার এক স্তূপাকার খাদ্যশস্যের পাশ দিয়ে যাওয়ার সময় হাত ঢুকিয়ে দেখেন তার আঙুল ভিজে গেছে। জিজ্ঞাসা করলে বিক্রেতা বলে, বৃষ্টিতে ভিজে গেছে। রাসূলুল্লাহ ﷺ বলেন, তুমি কেন তা উপরে রাখলে না, যাতে মানুষ তা দেখতে পায়? যে প্রতারণা করে সে আমার উম্মতভুক্ত নয়।"}],
  explanation:"ব্যবসায়িক লেনদেনে সততা বজায় রাখা ইসলামের একটি মৌলিক নীতি। কুরআনে যারা পরিমাপ ও ওজনে প্রতারণা করে তাদের বিরুদ্ধে কঠোর সতর্কবাণী উচ্চারিত হয়েছে — 'ধ্বংস তাদের জন্য যারা মাপে কম দেয় — যখন তারা মানুষের কাছ থেকে মেপে নেয়, পূর্ণমাত্রায় নেয়, কিন্তু যখন তাদের জন্য মেপে বা ওজন করে দেয়, তখন কম দেয়' (সূরা আল-মুতাফফিফীন ৮৩:১-৩)। এই আয়াত ব্যবসায়িক প্রতারণার একটি সাধারণ প্রবণতাকে তুলে ধরে — নিজের স্বার্থে সততা প্রত্যাশা করা অথচ অন্যের সাথে অসততা করা। রাসূলুল্লাহ ﷺ ভেজাল ও প্রতারণার বিরুদ্ধে একটি বাস্তব ঘটনার মাধ্যমে শিক্ষা দিয়েছেন। আবু হুরায়রা (রাঃ) বর্ণনা করেন, তিনি একটি খাদ্যশস্যের স্তূপে হাত ঢুকিয়ে দেখেন ভেতরের অংশ ভেজা, অথচ উপরের অংশ শুকনো দেখানো হয়েছিল যাতে ক্রেতারা প্রতারিত হয়। বিক্রেতা ব্যাখ্যা দিলে রাসূলুল্লাহ ﷺ বলেন, 'তুমি কেন তা উপরে রাখলে না, যাতে মানুষ তা দেখতে পায়? যে প্রতারণা করে সে আমার উম্মতভুক্ত নয়' (সহিহ মুসলিম ১০২)। এই হাদিস দেখায় যে পণ্যের প্রকৃত অবস্থা গোপন করে ক্রেতাকে ঠকানো — তা খাদ্যে ভেজাল মেশানো হোক বা পণ্যের ত্রুটি লুকানো হোক — ইসলামে অত্যন্ত গুরুতর অপরাধ হিসেবে বিবেচিত।",
  lessons:["পরিমাপ ও ওজনে প্রতারণাকারীদের বিরুদ্ধে কুরআনে কঠোর সতর্কবাণী উচ্চারিত হয়েছে (সূরা আল-মুতাফফিফীন)","পণ্যের প্রকৃত অবস্থা গোপন করে ক্রেতাকে প্রতারিত করা হাদিসে স্পষ্টভাবে নিষিদ্ধ","রাসূলুল্লাহ ﷺ প্রতারণাকারীকে নিজের উম্মত থেকে বিচ্ছিন্ন বলে অত্যন্ত কঠোর ভাষায় সতর্ক করেছেন","ব্যবসায়িক সততা ইসলামের একটি মৌলিক নৈতিক শিক্ষা, যা ক্রেতা ও বিক্রেতা উভয়ের অধিকার রক্ষা করে"],
  practice:["ব্যবসা করলে পণ্যের প্রকৃত মান ও অবস্থা সম্পর্কে ক্রেতাকে সঠিক তথ্য দিন, কোনো ত্রুটি গোপন করবেন না","পণ্য ওজন বা পরিমাপ করার সময় সম্পূর্ণ সততা বজায় রাখুন","ক্রেতা হিসেবেও সতর্ক থাকুন এবং ভেজাল বা প্রতারণার শিকার হলে যথাযথ প্রতিকার খুঁজুন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ মুসলিম",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"seerah-birth-childhood",catKey:"seerah",title:"জন্ম ও শৈশব",difficulty:"beginner",
  summary:"রাসূলুল্লাহ ﷺ আনুমানিক ৫৭০ খ্রিষ্টাব্দে (‘আমুল ফীল’ বা হস্তী বছরে) মক্কায় জন্মগ্রহণ করেন। জন্মের আগেই পিতা এবং শৈশবেই মাতাকে হারিয়ে তিনি প্রথমে দাদা আবদুল মুত্তালিব ও পরে চাচা আবু তালিবের তত্ত্বাবধানে বেড়ে ওঠেন।",
  intro:"রাসূলুল্লাহ ﷺ-এর জন্ম ও শৈশবের ঘটনাবলি মূলত সীরাত গ্রন্থ (যেমন ইবনে হিশাম, ইবনে কাসীরের আস-সীরাতুন নববিয়্যাহ, সফিউর রহমান মুবারকপুরীর আর-রাহীকুল মাখতূম) থেকে জানা যায়। এই নিবন্ধে সেই বহুল স্বীকৃত ঐতিহাসিক তথ্যের সাথে কুরআনের একটি প্রাসঙ্গিক আয়াত যুক্ত করা হয়েছে।",
  quran:[{surah:21,ayah:107}],
  quranNote:"সূরা আল-আম্বিয়া ২১:১০৭ — 'আর আমি আপনাকে সমগ্র বিশ্বজগতের জন্য রহমতস্বরূপ ছাড়া প্রেরণ করিনি।' — যাঁর জন্মকথা এখানে আলোচিত হচ্ছে, কুরআন তাঁর প্রেরণের উদ্দেশ্যকে এভাবেই বর্ণনা করেছে।",
  explanation:"সীরাত গ্রন্থসমূহ অনুযায়ী রাসূলুল্লাহ ﷺ আনুমানিক ৫৭০ খ্রিষ্টাব্দে মক্কায় বনু হাশিম গোত্রে জন্মগ্রহণ করেন — এই বছরটি ‘আমুল ফীল’ বা হস্তী বছর নামে পরিচিত, কেননা সে বছর আবরাহার হস্তীবাহিনী কাবাঘর আক্রমণের চেষ্টা করেছিল (সূরা আল-ফীল)। তাঁর পিতা আবদুল্লাহ তাঁর জন্মের পূর্বেই ইন্তেকাল করেন, ফলে তিনি জন্মগতভাবেই এতিম ছিলেন। জন্মের পর আরবের রীতি অনুযায়ী তাঁকে মরুভূমিতে বেড়ে ওঠার জন্য ধাত্রী হালিমা সা'দিয়্যার কাছে পাঠানো হয়, যেখানে তিনি কয়েক বছর কাটান। প্রায় ছয় বছর বয়সে তাঁর মাতা আমিনাও ইন্তেকাল করলে তিনি সম্পূর্ণ এতিম হয়ে পড়েন এবং প্রথমে দাদা আবদুল মুত্তালিবের অধীনে লালিত-পালিত হন। দাদার মৃত্যুর পর (তখন তাঁর বয়স আনুমানিক আট বছর) চাচা আবু তালিব তাঁর অভিভাবকত্বের দায়িত্ব নেন এবং যৌবন পর্যন্ত তাঁকে লালন-পালন করেন। যৌবনে তিনি সততা ও বিশ্বস্ততার জন্য মক্কাবাসীর কাছে 'আল-আমীন' (বিশ্বস্ত) উপাধিতে পরিচিত হন। পঁচিশ বছর বয়সে তিনি বিশিষ্ট ব্যবসায়ী নারী খাদিজা (রাঃ)-কে বিবাহ করেন। এই এতিম-শৈশব ও চারিত্রিক বিশুদ্ধতার প্রেক্ষাপটেই পরবর্তীতে চল্লিশ বছর বয়সে তিনি নবুয়ত লাভ করেন এবং কুরআনের ভাষায় 'সমগ্র বিশ্বজগতের জন্য রহমত' হিসেবে প্রেরিত হন (সূরা আল-আম্বিয়া ২১:১০৭)।",
  lessons:["রাসূলুল্লাহ ﷺ জন্মগতভাবেই এতিম ছিলেন এবং শৈশবেই মাতাকে হারান — তবুও আল্লাহ তাঁকে সর্বোত্তম চরিত্রের অধিকারী করে গড়ে তোলেন","এতিম ও অসহায় শিশুদের প্রতি বিশেষ যত্ন ও ভালোবাসা ইসলামের একটি গুরুত্বপূর্ণ শিক্ষা, যার বাস্তব উদাহরণ তাঁর নিজের জীবনেই বিদ্যমান","প্রাপ্তবয়স্ক হওয়ার আগেই সততা ও বিশ্বস্ততার মাধ্যমে সমাজে সুনাম অর্জন করা সম্ভব — 'আল-আমীন' উপাধি তার প্রমাণ","নবুয়তের আগেও তাঁর চরিত্র ছিল অনুকরণীয়, যা দেখায় সততা ও ন্যায়পরায়ণতা কোনো নির্দিষ্ট ধর্মীয় অবস্থার উপর নির্ভরশীল নয়, বরং সর্বজনীন গুণ"],
  practice:["এতিম ও অসহায় শিশুদের প্রতি যত্নশীল হন এবং সাধ্যমতো তাদের পাশে দাঁড়ান","নিজের কথা ও কাজে সততা বজায় রেখে সমাজে বিশ্বস্ত হিসেবে পরিচিতি গড়ে তুলুন","রাসূলুল্লাহ ﷺ-এর জীবনী নির্ভরযোগ্য সীরাত গ্রন্থ থেকে বিস্তারিতভাবে অধ্যয়ন করুন"],
  disputed:{agreed:"রাসূলুল্লাহ ﷺ আনুমানিক ৫৭০ খ্রিষ্টাব্দে ‘আমুল ফীল’ (হস্তী বছর)-এ মক্কায় জন্মগ্রহণ করেন — এই মূল বিষয়ে সীরাতবিদদের মধ্যে ঐকমত্য রয়েছে।",differs:"জন্মের সুনির্দিষ্ট তারিখ ও মাস (বিশেষত রবিউল আউয়াল মাসের ৯ নাকি ১২ তারিখ) নিয়ে সীরাত ও ইতিহাসবিদদের মধ্যে মতভেদ রয়েছে, কেননা প্রাচীন আরবে জন্মতারিখ নথিভুক্ত করার প্রচলন ছিল না।",positions:[{opinion:"অধিকাংশ ঐতিহ্যবাহী সীরাত বর্ণনা ও জনপ্রিয় ধারা অনুযায়ী ১২ রবিউল আউয়াল তারিখটি প্রচলিত ও সর্বাধিক পরিচিত।",source:"ইবনে হিশামের সীরাত ও পরবর্তী জনপ্রিয় সীরাত রচনাসমূহ"},{opinion:"কিছু গবেষক ও ইতিহাসবিদ (যেমন সফিউর রহমান মুবারকপুরী) জ্যোতির্বৈজ্ঞানিক হিসাব-নিকাশের ভিত্তিতে ৯ রবিউল আউয়াল তারিখকে অধিক সম্ভাব্য বলে মত দেন।",source:"সফিউর রহমান মুবারকপুরী, আর-রাহীকুল মাখতূম"}]},
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"সীরাত গ্রন্থ — ইবনে হিশাম",url:"https://en.wikipedia.org/wiki/Ibn_Hisham"},{label:"সফিউর রহমান মুবারকপুরী, আর-রাহীকুল মাখতূম",url:"https://en.wikipedia.org/wiki/Ar-Raheeq_Al-Makhtum"}]
 },
 {id:"seerah-first-revelation",catKey:"seerah",title:"প্রথম ওহি ও হেরা গুহা",difficulty:"beginner",
  summary:"৪০ বছর বয়সে মক্কার নিকটবর্তী হেরা গুহায় ধ্যানরত অবস্থায় জিবরীল (আঃ) রাসূলুল্লাহ ﷺ-এর কাছে সূরা আল-আলাকের প্রথম পাঁচটি আয়াত নিয়ে অবতীর্ণ হন — এখান থেকেই নবুয়তের সূচনা হয়। এই নিবন্ধে সহিহ বুখারির বর্ণনার আলোকে এই ঘটনা তুলে ধরা হয়েছে।",
  intro:"নবুয়তের সূচনালগ্নের ঘটনাটি ইসলামি ইতিহাসের অন্যতম গুরুত্বপূর্ণ মুহূর্ত। আয়েশা (রাঃ) থেকে বর্ণিত সহিহ বুখারির একটি বিস্তারিত হাদিসে এই ঘটনার বর্ণনা পাওয়া যায়।",
  quran:[{surah:96,ayah:1},{surah:96,ayah:2},{surah:96,ayah:3},{surah:96,ayah:4},{surah:96,ayah:5}],
  quranNote:"সূরা আল-আলাক ৯৬:১-৫ — 'পড়ুন আপনার প্রতিপালকের নামে যিনি সৃষ্টি করেছেন। সৃষ্টি করেছেন মানুষকে জমাট রক্ত থেকে। পড়ুন, আর আপনার প্রতিপালক মহাসম্মানিত। যিনি কলমের সাহায্যে শিক্ষা দিয়েছেন। শিখিয়েছেন মানুষকে যা সে জানত না।' — কুরআনের এই পাঁচটি আয়াতই প্রথম অবতীর্ণ হয়েছিল বলে ঐতিহ্যগতভাবে স্বীকৃত।",
  hadith:[{collection:"bukhari",number:3,note:"সহিহ আল-বুখারি ৩ — আয়েশা (রাঃ) বর্ণিত দীর্ঘ হাদিসে বর্ণিত হয়েছে, রাসূলুল্লাহ ﷺ নবুয়তের সূচনায় সত্য স্বপ্ন দেখতেন, পরে তিনি হেরা গুহায় নির্জনে ইবাদতে মগ্ন হতে শুরু করেন। একদিন জিবরীল (আঃ) এসে বলেন 'পড়ুন', তিনি বলেন 'আমি পড়তে জানি না'। জিবরীল (আঃ) তিনবার তাঁকে জড়িয়ে ধরে চাপ প্রয়োগ করার পর সূরা আল-আলাকের প্রথম আয়াতগুলো পাঠ করেন। ভীত অবস্থায় তিনি খাদিজা (রাঃ)-এর কাছে ফিরে আসেন, যিনি তাঁকে সান্ত্বনা দেন এবং তাঁকে নিয়ে তাঁর চাচাতো ভাই খ্রিস্টান পণ্ডিত ওয়ারাকা ইবনে নওফলের কাছে যান। ওয়ারাকা একে মূসা (আঃ)-এর কাছে আগত ওহির অনুরূপ বলে শনাক্ত করেন এবং ভবিষ্যদ্বাণী করেন যে তাঁর সম্প্রদায় তাঁর বিরোধিতা করবে।"}],
  explanation:"চল্লিশ বছর বয়সে রাসূলুল্লাহ ﷺ মক্কার নিকটবর্তী হেরা পাহাড়ের একটি গুহায় নির্জনে ইবাদত ও চিন্তা-ভাবনায় সময় কাটাতে শুরু করেন — এটি ছিল তাঁর দীর্ঘদিনের অভ্যাস। একদিন সেই গুহায় জিবরীল (আঃ) ফিরিশতা রূপে আবির্ভূত হন এবং তাঁকে 'পড়ুন' (اقرأ) বলে নির্দেশ দেন। রাসূলুল্লাহ ﷺ জবাবে বলেন, 'আমি পড়তে জানি না', কেননা তিনি ছিলেন উম্মী (নিরক্ষর)। জিবরীল (আঃ) তাঁকে জড়িয়ে ধরে চাপ প্রয়োগ করেন, এভাবে তিনবার পুনরাবৃত্তির পর সূরা আল-আলাকের প্রথম পাঁচটি আয়াত পাঠ করেন — 'পড়ুন আপনার প্রতিপালকের নামে যিনি সৃষ্টি করেছেন...' (সূরা আল-আলাক ৯৬:১-৫)। এই ঘটনা ছিল নবুয়তের সূচনা। ভীত ও কম্পিত অবস্থায় রাসূলুল্লাহ ﷺ ঘরে ফিরে স্ত্রী খাদিজা (রাঃ)-কে ঘটনা খুলে বলেন। খাদিজা (রাঃ) তাঁকে সান্ত্বনা দিয়ে বলেন, আল্লাহ কখনো তাঁকে লাঞ্ছিত করবেন না, কেননা তিনি আত্মীয়ের প্রতি সদাচরণ করেন, দুর্বলের বোঝা বহন করেন, নিঃস্বকে দান করেন এবং সত্যের পথে সাহায্য করেন। খাদিজা (রাঃ) তাঁকে নিয়ে তাঁর চাচাতো ভাই, বৃদ্ধ খ্রিস্টান পণ্ডিত ওয়ারাকা ইবনে নওফলের কাছে যান। ওয়ারাকা একথা শুনে বলেন, এ তো সেই ফিরিশতা যাকে আল্লাহ মূসা (আঃ)-এর কাছে পাঠিয়েছিলেন, এবং ভবিষ্যদ্বাণী করেন যে তাঁর সম্প্রদায় তাঁকে বহিষ্কার করবে (সহিহ আল-বুখারি ৩)। এরপর কিছুকাল ওহি বন্ধ থাকে, যা 'ফাতরাতুল ওহি' নামে পরিচিত, তারপর পুনরায় ওহি অবতীর্ণ হওয়া শুরু হয় এবং নবুয়তের দায়িত্ব প্রকাশ্যে পালনের নির্দেশ আসে।",
  lessons:["নবুয়তের সূচনা হয় আল্লাহর পক্ষ থেকে সরাসরি ওহির মাধ্যমে, মানুষের কোনো প্রচেষ্টার ফল হিসেবে নয়","রাসূলুল্লাহ ﷺ উম্মী (নিরক্ষর) ছিলেন, যা কুরআনের ঐশ্বরিক উৎস হওয়ার একটি প্রমাণ হিসেবে বিবেচিত হয়","খাদিজা (রাঃ)-এর প্রজ্ঞাপূর্ণ সান্ত্বনা ও সমর্থন দেখায় জীবনসঙ্গীর মানসিক নির্ভরতার গুরুত্ব কতটা মৌলিক","প্রথম ওহিতে 'পড়ুন' ও 'কলম' শব্দের ব্যবহার শিক্ষা ও জ্ঞানার্জনের প্রতি ইসলামের গুরুত্ব নির্দেশ করে"],
  practice:["জ্ঞানার্জন ও পড়াশোনাকে ইবাদতের একটি গুরুত্বপূর্ণ অংশ হিসেবে গ্রহণ করুন","জীবনের কঠিন মুহূর্তে পরিবারের কাছ থেকে সমর্থন ও সান্ত্বনা নিন, এবং নিজেও অন্যকে তা প্রদান করুন","নির্জনে চিন্তা-ভাবনা ও আত্মজিজ্ঞাসার জন্য সময় বের করুন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"seerah-hijrah-madinah",catKey:"seerah",title:"মদিনায় হিজরত",difficulty:"beginner",
  summary:"মক্কায় তীব্র নির্যাতনের মুখে ৬২২ খ্রিষ্টাব্দে রাসূলুল্লাহ ﷺ ও আবু বকর (রাঃ) মদিনায় হিজরত করেন। এই ঘটনা থেকেই ইসলামি (হিজরি) বর্ষপঞ্জি গণনা শুরু হয়। এই নিবন্ধে কুরআন ও সহিহ বুখারির আলোকে হিজরতের ঘটনা তুলে ধরা হয়েছে।",
  intro:"হিজরত শুধু একটি ভৌগোলিক স্থানান্তর ছিল না, বরং এটি ছিল ইসলামি সমাজ প্রতিষ্ঠার সূচনাবিন্দু। এই নিবন্ধে আয়েশা (রাঃ)-এর বর্ণিত সহিহ বুখারির বিস্তারিত হাদিস ও কুরআনের একটি আয়াতের আলোকে এই ঘটনা আলোচনা করা হয়েছে।",
  quran:[{surah:9,ayah:40}],
  quranNote:"সূরা আত-তাওবা ৯:৪০ — 'তোমরা যদি তাঁকে সাহায্য না কর, তবে (জেনে রাখ) আল্লাহ তো তাঁকে সাহায্য করেছিলেনই, যখন কাফেররা তাঁকে বহিষ্কার করেছিল, তখন তিনি ছিলেন দ্বিতীয়জন, যখন তাঁরা উভয়ে গুহায় ছিলেন, তখন তিনি তাঁর সঙ্গীকে বলেছিলেন, চিন্তা করো না, আল্লাহ আমাদের সাথে আছেন। তখন আল্লাহ তাঁর প্রশান্তি তাঁর উপর নাযিল করলেন...' — এই আয়াতটি হিজরতের সময় সাওর গুহায় রাসূলুল্লাহ ﷺ ও তাঁর সঙ্গীর (আবু বকর রাঃ) ঘটনার প্রতি ইঙ্গিত করে বলে তাফসীরবিদগণ মত দেন।",
  hadith:[{collection:"bukhari",number:3905,note:"সহিহ আল-বুখারি ৩৯০৫ — আয়েশা (রাঃ) বর্ণিত দীর্ঘ হাদিসে হিজরতের ঘটনা বর্ণিত হয়েছে। মক্কায় নির্যাতনের মুখে আবু বকর (রাঃ) প্রথমে হাবশায় হিজরত করতে চাইলে ইবনে দাগিনা তাঁকে থামিয়ে নিজ সুরক্ষায় রাখেন। পরবর্তীতে রাসূলুল্লাহ ﷺ আবু বকর (রাঃ)-এর ঘরে গিয়ে হিজরতের অনুমতির কথা জানান। তাঁরা প্রস্তুতি নিয়ে সাওর গুহায় গিয়ে আশ্রয় নেন, যেখানে তিন রাত অবস্থান করেন। আবু বকর (রাঃ)-এর পুত্র আবদুল্লাহ ও মুক্ত করা দাস আমির ইবনে ফুহায়রা তাঁদের খাদ্য ও তথ্য সরবরাহে সহায়তা করেন। এরপর তাঁরা মদিনার পথে যাত্রা করেন।"}],
  explanation:"মক্কায় মুসলিমদের প্রতি নির্যাতন যখন চরমে পৌঁছায়, তখন আল্লাহর নির্দেশে রাসূলুল্লাহ ﷺ মদিনায় (তৎকালীন ইয়াসরিব) হিজরতের অনুমতি লাভ করেন। আয়েশা (রাঃ)-এর বর্ণনা অনুযায়ী, আবু বকর (রাঃ) প্রথমে নিজে হাবশায় হিজরতের প্রস্তুতি নিয়েছিলেন, কিন্তু ইবনে দাগিনা নামক এক গোত্রপ্রধান তাঁকে নিজ সুরক্ষায় মক্কায় রাখেন। পরবর্তীতে কুরাইশরা তাঁর প্রকাশ্য নামাজ আদায়ে আপত্তি জানালে তিনি সেই সুরক্ষা প্রত্যাখ্যান করেন। এমন প্রেক্ষাপটে রাসূলুল্লাহ ﷺ একদিন দুপুরে আবু বকর (রাঃ)-এর ঘরে গিয়ে জানান যে তাঁকে হিজরতের অনুমতি দেওয়া হয়েছে, এবং আবু বকর (রাঃ)-কে সঙ্গী হওয়ার প্রস্তাব দেন (সহিহ আল-বুখারি ৩৯০৫)। কুরাইশদের অনুসরণ এড়াতে তাঁরা মদিনার বিপরীত দিকে অবস্থিত সাওর গুহায় আশ্রয় নেন এবং সেখানে তিন রাত অবস্থান করেন। এই সময়ের একটি মর্মস্পর্শী মুহূর্তের কথা কুরআনে উল্লেখ আছে — শত্রুরা গুহার মুখে পৌঁছে গেলে আবু বকর (রাঃ) উদ্বিগ্ন হয়ে পড়েন, তখন রাসূলুল্লাহ ﷺ তাঁকে সান্ত্বনা দিয়ে বলেন, 'চিন্তা করো না, আল্লাহ আমাদের সাথে আছেন' — আল্লাহ এই ঘটনা কুরআনে সংরক্ষণ করেছেন (সূরা আত-তাওবা ৯:৪০)। এরপর তাঁরা নিরাপদে মদিনায় পৌঁছান, যেখানে আনসাররা (মদিনাবাসী সাহায্যকারীগণ) তাঁদের উষ্ণ অভ্যর্থনা জানান। এই হিজরতের ঘটনা থেকেই পরবর্তীতে খলিফা উমার (রাঃ)-এর সময়ে ইসলামি (হিজরি) বর্ষপঞ্জি গণনা শুরু করা হয়।",
  lessons:["হিজরত ছিল আল্লাহর নির্দেশে পরিচালিত একটি কৌশলগত ও আধ্যাত্মিক সিদ্ধান্ত, নিছক পলায়ন নয়","আবু বকর (রাঃ)-এর আনুগত্য ও ত্যাগ রাসূলুল্লাহ ﷺ-এর প্রতি তাঁর গভীর ভালোবাসা ও বিশ্বাসের প্রমাণ","কঠিন পরিস্থিতিতেও আল্লাহর উপর ভরসা (তাওয়াক্কুল) রাখা ঈমানের একটি মৌলিক শিক্ষা — 'আল্লাহ আমাদের সাথে আছেন'","হিজরত থেকে ইসলামি বর্ষপঞ্জি গণনা শুরু হওয়া প্রমাণ করে এই ঘটনার ঐতিহাসিক ও সাংগঠনিক গুরুত্ব কতটা ছিল"],
  practice:["কঠিন পরিস্থিতিতে আল্লাহর প্রতি ভরসা রাখুন এবং ধৈর্য ধারণ করুন","বন্ধু ও সঙ্গীদের প্রতি আনুগত্য ও আত্মত্যাগের মানসিকতা গড়ে তুলুন","হিজরি সন সম্পর্কে সচেতন থাকুন এবং এর ঐতিহাসিক তাৎপর্য উপলব্ধি করুন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"seerah-badr-uhud",catKey:"seerah",title:"বদর ও উহুদ যুদ্ধ",difficulty:"intermediate",
  summary:"বদর (২য় হিজরী) ছিল মুসলিম ও মক্কার কুরাইশদের মধ্যে প্রথম বড় সামরিক সংঘাত, যেখানে সংখ্যায় বহুগুণ কম মুসলিমরা বিজয়ী হয়। উহুদ (৩য় হিজরী) ছিল দ্বিতীয় বড় যুদ্ধ, যেখানে প্রাথমিক সাফল্যের পর একটি কৌশলগত ভুলের কারণে মুসলিমরা ক্ষতিগ্রস্ত হয়। এই নিবন্ধে কুরআন ও সহিহ বুখারির আলোকে দুই যুদ্ধের শিক্ষা তুলে ধরা হয়েছে।",
  intro:"বদর ও উহুদ যুদ্ধ প্রাথমিক ইসলামি ইতিহাসের দুটি গুরুত্বপূর্ণ ঘটনা, যা কুরআনে বিস্তারিতভাবে আলোচিত হয়েছে এবং যেখান থেকে বিজয় ও পরাজয় উভয় অবস্থাতেই গুরুত্বপূর্ণ শিক্ষা পাওয়া যায়।",
  quran:[{surah:3,ayah:123}],
  quranNote:"সূরা আলে ইমরান ৩:১২৩ — 'আর নিশ্চয় আল্লাহ তোমাদের বদরে সাহায্য করেছিলেন, অথচ তোমরা ছিলে দুর্বল। কাজেই আল্লাহকে ভয় কর, যাতে তোমরা কৃতজ্ঞ হতে পার।'",
  quran2:[{surah:8,ayah:43}],
  quran2Note:"সূরা আল-আনফাল ৮:৪৩ — 'স্মরণ করুন, যখন আল্লাহ স্বপ্নে আপনাকে তাদের সংখ্যায় অল্প দেখিয়েছিলেন। যদি তিনি তাদের সংখ্যায় অধিক দেখাতেন, তবে তোমরা সাহস হারিয়ে ফেলতে এবং এই ব্যাপারে বিরোধে লিপ্ত হতে। কিন্তু আল্লাহ (তোমাদের) রক্ষা করেছেন।' — বদর যুদ্ধের পূর্বে স্বপ্নে শত্রুসংখ্যা কম দেখানোর প্রসঙ্গে অবতীর্ণ আয়াত।",
  hadith:[{collection:"bukhari",number:3007,note:"সহিহ আল-বুখারি ৩০০৭ — আলী (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ হাতিব ইবনে আবি বালতাআ (রাঃ)-কে কুরাইশদের কাছে গোপন সংবাদ পাঠানোর কারণে উমার (রাঃ) হত্যার প্রস্তাব দিলে রাসূলুল্লাহ ﷺ বলেন, হাতিব বদর যুদ্ধে অংশ নিয়েছিল, আর কে জানে, হয়তো আল্লাহ বদরের যোদ্ধাদের প্রতি লক্ষ করে বলেছেন, তোমরা যা ইচ্ছা তাই কর, আমি তোমাদের ক্ষমা করে দিয়েছি।"},{collection:"bukhari",number:5722,note:"সহিহ আল-বুখারি ৫৭২২ — সাহল ইবনে সা'দ (রাঃ) বর্ণিত, উহুদ যুদ্ধের দিন রাসূলুল্লাহ ﷺ-এর শিরস্ত্রাণ ভেঙে তাঁর মুখমণ্ডল আহত হয় এবং একটি দাঁত ভেঙে যায়। ক্ষতস্থান পানি দিয়ে ধোয়ার ফলে রক্তক্ষরণ বেড়ে গেলে ফাতিমা (রাঃ) একটি চাটাই পুড়িয়ে তার ছাই ক্ষতস্থানে লাগিয়ে রক্তক্ষরণ বন্ধ করেন।"}],
  explanation:"২য় হিজরীতে (৬২৪ খ্রিষ্টাব্দ) বদর প্রান্তরে মুসলিম ও মক্কার কুরাইশদের মধ্যে প্রথম বড় সামরিক সংঘাত সংঘটিত হয়। প্রায় ৩১৩ জন সংখ্যায় কম-সম্পদ মুসলিম যোদ্ধা প্রায় হাজারজন সুসজ্জিত কুরাইশ বাহিনীর মুখোমুখি হন। যুদ্ধের পূর্বে আল্লাহ রাসূলুল্লাহ ﷺ-কে স্বপ্নে শত্রুসংখ্যা কম দেখিয়েছিলেন, যাতে মুসলিমরা সাহস না হারায় (সূরা আল-আনফাল ৮:৪৩)। আল্লাহর সাহায্যে মুসলিমরা এই যুদ্ধে বিস্ময়কর বিজয় লাভ করেন, যা কুরআনে স্মরণ করিয়ে দেওয়া হয়েছে — 'আল্লাহ তোমাদের বদরে সাহায্য করেছিলেন, অথচ তোমরা ছিলে দুর্বল' (সূরা আলে ইমরান ৩:১২৩)। বদর যুদ্ধে অংশগ্রহণকারীদের একটি বিশেষ মর্যাদা ছিল বলে হাদিসে উল্লেখ পাওয়া যায় — যখন হাতিব ইবনে আবি বালতাআ (রাঃ) ভুলবশত কুরাইশদের কাছে গোপন সংবাদ পাঠান, তখন রাসূলুল্লাহ ﷺ তাঁর বদর-অংশগ্রহণের কথা স্মরণ করিয়ে বলেন যে আল্লাহ হয়তো বদরের যোদ্ধাদের ক্ষমা করে দিয়েছেন (সহিহ আল-বুখারি ৩০০৭)। পরের বছর, ৩য় হিজরীতে (৬২৫ খ্রিষ্টাব্দ), মদিনার নিকটবর্তী উহুদ পাহাড়ে কুরাইশদের সাথে দ্বিতীয় বড় যুদ্ধ সংঘটিত হয়। প্রাথমিকভাবে মুসলিমরা সুবিধাজনক অবস্থানে থাকলেও, রাসূলুল্লাহ ﷺ-এর নির্দেশ অমান্য করে তীরন্দাজদের একটি দল নির্ধারিত পাহাড়ি অবস্থান ছেড়ে যুদ্ধলব্ধ সম্পদ সংগ্রহে চলে গেলে কুরাইশ অশ্বারোহী বাহিনী পেছন থেকে আক্রমণ চালায়, ফলে মুসলিমরা মারাত্মকভাবে ক্ষতিগ্রস্ত হন। এই যুদ্ধে রাসূলুল্লাহ ﷺ নিজেও আহত হন — তাঁর শিরস্ত্রাণ ভেঙে মুখমণ্ডল ক্ষতবিক্ষত হয় ও একটি দাঁত ভেঙে যায় (সহিহ আল-বুখারি ৫৭২২)। কুরআনে উহুদের ঘটনা থেকে বিস্তারিত শিক্ষা দেওয়া হয়েছে (সূরা আলে ইমরান ৩:১২১-১৭৯), বিশেষত আনুগত্য ও ধৈর্যের গুরুত্বের উপর জোর দিয়ে।",
  lessons:["বদর যুদ্ধ প্রমাণ করে সংখ্যা বা সম্পদ নয়, বরং আল্লাহর সাহায্যই বিজয়ের মূল চাবিকাঠি","উহুদ যুদ্ধ শেখায় নেতার নির্দেশ অমান্য করার পরিণতি কতটা মারাত্মক হতে পারে, এমনকি প্রাথমিক সাফল্যের পরও","বদর যুদ্ধে অংশগ্রহণকারী সাহাবিদের বিশেষ মর্যাদা ছিল বলে হাদিসে ইঙ্গিত পাওয়া যায়","বিজয় ও পরাজয় উভয় অবস্থাতেই আল্লাহর প্রজ্ঞা ও শিক্ষা নিহিত থাকে — উভয় যুদ্ধ থেকেই কুরআন গুরুত্বপূর্ণ শিক্ষা তুলে ধরেছে"],
  practice:["যেকোনো দলবদ্ধ কাজে দায়িত্বশীল ব্যক্তির নির্দেশনা মেনে চলার গুরুত্ব উপলব্ধি করুন, এমনকি পরিস্থিতি অনুকূল মনে হলেও","প্রতিকূল পরিস্থিতিতে সংখ্যাগত দুর্বলতাকে হতাশার কারণ না বানিয়ে আল্লাহর উপর ভরসা রাখুন","বিজয় ও পরাজয় উভয় অবস্থা থেকেই আত্মসমালোচনা ও শিক্ষা গ্রহণের অভ্যাস গড়ে তুলুন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"seerah-conquest-makkah",catKey:"seerah",title:"মক্কা বিজয়",difficulty:"intermediate",
  summary:"৮ম হিজরীতে (৬৩০ খ্রিষ্টাব্দ) কুরাইশরা হুদাইবিয়ার সন্ধি ভঙ্গ করলে রাসূলুল্লাহ ﷺ প্রায় বিনা রক্তপাতে মক্কা জয় করেন, কাবাঘরকে মূর্তিমুক্ত করেন এবং সাধারণ ক্ষমা ঘোষণা করেন। এই নিবন্ধে কুরআন ও সহিহ বুখারির আলোকে এই ঐতিহাসিক বিজয় তুলে ধরা হয়েছে।",
  intro:"মক্কা বিজয় ছিল রাসূলুল্লাহ ﷺ-এর নবুয়তী জীবনের একটি বিশাল মোড় — প্রতিশোধের পরিবর্তে ক্ষমা ও উদারতার এক অনন্য দৃষ্টান্ত। এই নিবন্ধে সূরা আন-নাসর ও সহিহ বুখারির বর্ণনার আলোকে এই ঘটনা আলোচনা করা হয়েছে।",
  quran:[{surah:110,ayah:1},{surah:110,ayah:2},{surah:110,ayah:3}],
  quranNote:"সূরা আন-নাসর ১১০:১-৩ — 'যখন আল্লাহর সাহায্য ও বিজয় আসে, এবং আপনি মানুষকে দলে দলে আল্লাহর দ্বীনে প্রবেশ করতে দেখেন, তখন আপনি আপনার প্রতিপালকের প্রশংসাসহ পবিত্রতা ও মহিমা ঘোষণা করুন এবং তাঁর কাছে ক্ষমা প্রার্থনা করুন। নিশ্চয় তিনি তওবা কবুলকারী।' — এই সূরাটি ঐতিহ্যগতভাবে মক্কা বিজয় ও রাসূলুল্লাহ ﷺ-এর মিশনের পূর্ণতার সাথে সম্পর্কিত বলে বিবেচিত হয়।",
  hadith:[{collection:"bukhari",number:4287,note:"সহিহ আল-বুখারি ৪২৮৭ — আবদুল্লাহ (রাঃ) বর্ণিত, মক্কা বিজয়ের দিন রাসূলুল্লাহ ﷺ মক্কায় প্রবেশ করে কাবাঘরের চারপাশে প্রায় তিনশত ষাটটি মূর্তি দেখতে পান। তিনি একটি লাঠি দিয়ে সেগুলোতে আঘাত করতে করতে পাঠ করেন, 'সত্য এসেছে, আর মিথ্যা তো বিলুপ্তই হওয়ার — মিথ্যা তো বিলুপ্ত হওয়ারই ছিল।'"}],
  explanation:"হুদাইবিয়ার সন্ধির (৬ষ্ঠ হিজরী) একটি শর্ত ছিল উভয় পক্ষের মিত্র গোত্রগুলোর মধ্যে শান্তি বজায় রাখা। কিন্তু কুরাইশদের মিত্র গোত্র বনু বকর মুসলিমদের মিত্র গোত্র খুযাআর উপর আক্রমণ চালিয়ে সন্ধি ভঙ্গ করে, এবং কুরাইশরা এই আক্রমণে প্রত্যক্ষ সহায়তা দেয়। ফলে রাসূলুল্লাহ ﷺ প্রায় দশ হাজার সাহাবির এক বিশাল বাহিনী নিয়ে মক্কার দিকে অগ্রসর হন। কৌশলগত প্রস্তুতি ও বিশাল বাহিনীর উপস্থিতি দেখে কুরাইশরা কার্যত কোনো সংগঠিত প্রতিরোধ গড়ে তুলতে পারেনি, ফলে মক্কা বিজয় সংঘটিত হয় প্রায় বিনা রক্তপাতে। মক্কায় প্রবেশ করে রাসূলুল্লাহ ﷺ সরাসরি কাবাঘরের দিকে যান, যেখানে তখন ৩৬০টি মূর্তি স্থাপিত ছিল। তিনি একে একে সেগুলো ধ্বংস করেন এবং পাঠ করেন, 'সত্য এসেছে, আর মিথ্যা বিলুপ্ত হয়ে গেছে; নিশ্চয় মিথ্যা তো বিলুপ্ত হওয়ারই ছিল' (সহিহ আল-বুখারি ৪২৮৭)। এরপর যে ঘটনাটি ইসলামি ইতিহাসে ক্ষমা ও উদারতার সর্বোচ্চ দৃষ্টান্ত হিসেবে স্মরণীয়, তা হলো রাসূলুল্লাহ ﷺ তাঁর একসময়ের ঘোর শত্রু ও নির্যাতনকারী কুরাইশদের জন্য প্রতিশোধের পরিবর্তে সাধারণ ক্ষমা ঘোষণা করেন। সীরাত গ্রন্থসমূহে (যেমন ইবনে হিশাম) বর্ণিত আছে যে তিনি বলেছিলেন, 'আজ তোমাদের বিরুদ্ধে কোনো অভিযোগ নেই, যাও তোমরা মুক্ত' — যদিও এই সুনির্দিষ্ট বাক্যটির প্রামাণিক হাদিস-সূত্র (ছয়টি প্রধান হাদিস সংকলনে) এই নিবন্ধ প্রকাশের সময় পর্যন্ত সরাসরি যাচাই করা যায়নি, তাই এটি ঐতিহাসিক সীরাত-বর্ণনা হিসেবেই উল্লেখ করা হলো, হাদিস হিসেবে নয়। এই ঘটনার পরপরই মানুষ দলে দলে ইসলাম গ্রহণ করতে শুরু করে, যার প্রতিফলন সূরা আন-নাসরে দেখা যায় — 'আপনি মানুষকে দলে দলে আল্লাহর দ্বীনে প্রবেশ করতে দেখেন' (সূরা আন-নাসর ১১০:২)।",
  lessons:["মক্কা বিজয় প্রমাণ করে প্রতিশোধের চেয়ে ক্ষমা ও উদারতা অধিক শক্তিশালী ও কার্যকর হতে পারে","কাবাঘর থেকে মূর্তি অপসারণের মাধ্যমে তাওহীদ (একত্ববাদ) পুনঃপ্রতিষ্ঠিত হয়, যা ইসলামের কেন্দ্রীয় শিক্ষা","বিজয়ের মুহূর্তেও রাসূলুল্লাহ ﷺ অহংকার নয় বরং বিনয় ও আল্লাহর প্রতি কৃতজ্ঞতা প্রদর্শন করেন","সূরা আন-নাসরে বিজয়ের পরও তওবা ও ক্ষমা প্রার্থনার নির্দেশ দেওয়া হয়েছে, যা সাফল্যের মুহূর্তেও বিনয়ী থাকার শিক্ষা দেয়"],
  practice:["ব্যক্তিগত সংঘাত বা প্রতিদ্বন্দ্বিতায় জয়ী হলে প্রতিশোধের পরিবর্তে ক্ষমা ও উদারতার পথ বেছে নিন","সফলতার মুহূর্তে অহংকারের পরিবর্তে আল্লাহর কাছে কৃতজ্ঞতা ও ক্ষমা প্রার্থনা করুন","জীবনে যেকোনো অর্জনকে ব্যক্তিগত কৃতিত্ব না ভেবে আল্লাহর অনুগ্রহ হিসেবে দেখুন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"akhlaq-truthfulness",catKey:"akhlaq",title:"সত্যবাদিতা",difficulty:"beginner",
  summary:"সত্যবাদিতা ইসলামি চরিত্রের একটি মৌলিক স্তম্ভ, যা মানুষকে সততার পথে এবং পরিণামে জান্নাতের দিকে পরিচালিত করে। এই নিবন্ধে সহিহ বুখারির আলোকে সত্যবাদিতার গুরুত্ব ও মিথ্যার পরিণতি তুলে ধরা হয়েছে।",
  intro:"সত্য কথা বলা শুধু একটি নৈতিক গুণ নয়, বরং ঈমানের একটি অপরিহার্য দিক। এই নিবন্ধে ইবনে মাসউদ (রাঃ)-এর বর্ণিত একটি প্রসিদ্ধ হাদিসের আলোকে সত্যবাদিতার তাৎপর্য আলোচনা করা হয়েছে।",
  hadith:[{collection:"bukhari",number:6094,note:"সহিহ আল-বুখারি ৬০৯৪ — আবদুল্লাহ ইবনে মাসউদ (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, সত্যবাদিতা পুণ্যের দিকে পরিচালিত করে, আর পুণ্য জান্নাতের দিকে পরিচালিত করে। মানুষ সত্য বলতে বলতে আল্লাহর কাছে সিদ্দীক (মহাসত্যবাদী) হিসেবে লিপিবদ্ধ হয়। আর মিথ্যা পাপাচারের দিকে পরিচালিত করে, আর পাপাচার জাহান্নামের দিকে পরিচালিত করে। মানুষ মিথ্যা বলতে বলতে আল্লাহর কাছে কাযযাব (মহামিথ্যাবাদী) হিসেবে লিপিবদ্ধ হয়।"}],
  explanation:"রাসূলুল্লাহ ﷺ এই হাদিসে সত্যবাদিতা ও মিথ্যাচারের চূড়ান্ত পরিণতি অত্যন্ত স্পষ্টভাবে তুলে ধরেছেন। তিনি বলেন, 'সত্যবাদিতা পুণ্যের দিকে পরিচালিত করে, আর পুণ্য জান্নাতের দিকে পরিচালিত করে' (সহিহ আল-বুখারি ৬০৯৪) — অর্থাৎ সত্য বলার অভ্যাস মানুষকে ধীরে ধীরে সৎকর্মশীল করে তোলে, যা শেষ পর্যন্ত জান্নাতে পৌঁছে দেয়। এই হাদিসের একটি গুরুত্বপূর্ণ দিক হলো এটি সত্যবাদিতাকে একটি ধারাবাহিক অভ্যাস হিসেবে উপস্থাপন করে — বারবার সত্য বলতে বলতে একজন মানুষ আল্লাহর কাছে 'সিদ্দীক' (মহাসত্যবাদী) উপাধিতে ভূষিত হয়। বিপরীতে, মিথ্যা বলার অভ্যাস মানুষকে পাপাচারের দিকে ঠেলে দেয়, যা শেষ পর্যন্ত জাহান্নামে নিয়ে যায়, এবং বারবার মিথ্যা বলার ফলে একজন ব্যক্তি আল্লাহর কাছে 'কাযযাব' (মহামিথ্যাবাদী) হিসেবে চিহ্নিত হয়। এই হাদিস থেকে বোঝা যায় যে চরিত্র গঠন একটি ধীর প্রক্রিয়া — প্রতিটি ছোট সত্য বা মিথ্যা কথা একজন মানুষের সামগ্রিক চারিত্রিক গঠনে প্রভাব ফেলে।",
  lessons:["সত্যবাদিতা পুণ্যের পথ প্রশস্ত করে এবং শেষ পর্যন্ত জান্নাতে পৌঁছে দেয়","মিথ্যা বলার অভ্যাস মানুষকে ধীরে ধীরে পাপাচার ও জাহান্নামের দিকে নিয়ে যায়","বারবার সত্য বলার অভ্যাসই একজন মানুষকে 'সিদ্দীক' পর্যায়ে উন্নীত করে","চরিত্র গঠন একটি ধারাবাহিক প্রক্রিয়া — প্রতিটি ছোট কথাই গুরুত্বপূর্ণ"],
  practice:["ছোট-বড় সব বিষয়ে সত্য কথা বলার অভ্যাস গড়ে তুলুন, এমনকি নিজের স্বার্থের বিপরীতে গেলেও","কথা বলার আগে চিন্তা করুন যে তা সত্য কিনা এবং তা বলার প্রয়োজন আছে কিনা","সন্তানদের ছোটবেলা থেকেই সত্য বলার গুরুত্ব শেখান, উদাহরণসহ"],
  sources:[{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"akhlaq-ikhlas",catKey:"akhlaq",title:"ইখলাস",difficulty:"beginner",
  summary:"ইখলাস বা একনিষ্ঠতা ইসলামি ইবাদত ও কর্মের মূল ভিত্তি — কোনো কাজ আল্লাহর কাছে গ্রহণযোগ্য হওয়ার জন্য তা একমাত্র তাঁর সন্তুষ্টির জন্যই করতে হয়। এই নিবন্ধে কুরআন ও সহিহ বুখারির বিখ্যাত 'নিয়তের হাদিস'-এর আলোকে এই বিষয়ে আলোচনা করা হয়েছে।",
  intro:"যেকোনো ইবাদত বা সৎকর্মের প্রকৃত মূল্য নির্ভর করে তার পেছনের নিয়ত ও উদ্দেশ্যের উপর। এই নিবন্ধে ইসলামি জ্ঞানভাণ্ডারের সবচেয়ে গুরুত্বপূর্ণ হাদিসগুলোর একটির আলোকে ইখলাসের তাৎপর্য তুলে ধরা হয়েছে।",
  quran:[{surah:98,ayah:5}],
  quranNote:"সূরা আল-বাইয়্যিনাহ ৯৮:৫ — 'অথচ তাদের আদিষ্ট করা হয়েছিল একনিষ্ঠভাবে দ্বীনকে আল্লাহর জন্য নিবেদিত করে একমাত্র তাঁরই ইবাদত করতে, নামাজ কায়েম করতে এবং যাকাত দিতে; এটাই সরল-সঠিক দ্বীন।'",
  hadith:[{collection:"bukhari",number:1,note:"সহিহ আল-বুখারি ১ — উমার ইবনুল খাত্তাব (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, নিশ্চয় সকল কাজ নিয়তের উপর নির্ভরশীল, আর প্রত্যেক ব্যক্তি তা-ই পাবে যা সে নিয়ত করেছে। সুতরাং যার হিজরত আল্লাহ ও তাঁর রাসূলের দিকে হবে, তার হিজরত আল্লাহ ও তাঁর রাসূলের দিকেই গণ্য হবে। আর যার হিজরত দুনিয়া অর্জনের জন্য বা কোনো নারীকে বিবাহের জন্য হবে, তার হিজরত সেদিকেই গণ্য হবে যেদিকে সে হিজরত করেছে।"}],
  explanation:"সহিহ আল-বুখারির এই প্রথম হাদিসটি ইসলামি শাস্ত্রে অত্যন্ত গুরুত্বপূর্ণ স্থান দখল করে আছে, কেননা এটি প্রতিটি কাজের গ্রহণযোগ্যতার মূল মানদণ্ড নির্ধারণ করে দেয়। রাসূলুল্লাহ ﷺ বলেন, 'নিশ্চয় সকল কাজ নিয়তের উপর নির্ভরশীল, আর প্রত্যেক ব্যক্তি তা-ই পাবে যা সে নিয়ত করেছে' (সহিহ আল-বুখারি ১)। এর অর্থ হলো, বাহ্যিকভাবে অভিন্ন দুটি কাজ — যেমন দান করা বা নামাজ পড়া — আল্লাহর কাছে সম্পূর্ণ ভিন্ন মূল্য পেতে পারে, যদি তাদের পেছনের নিয়ত ভিন্ন হয়। হাদিসে একটি বাস্তব উদাহরণ দেওয়া হয়েছে — হিজরতের মতো একটি মহান ইবাদতও যদি দুনিয়ালাভ বা বিবাহের উদ্দেশ্যে করা হয়, তবে তার প্রতিদান সেই দুনিয়াবি উদ্দেশ্য অনুযায়ীই নির্ধারিত হবে, আল্লাহর কাছে আধ্যাত্মিক প্রতিদান নয়। কুরআনেও আল্লাহ স্পষ্টভাবে ইখলাসের নির্দেশ দিয়েছেন — 'তাদের আদিষ্ট করা হয়েছিল একনিষ্ঠভাবে দ্বীনকে আল্লাহর জন্য নিবেদিত করে একমাত্র তাঁরই ইবাদত করতে' (সূরা আল-বাইয়্যিনাহ ৯৮:৫)। ইখলাস মানে হলো কোনো কাজ করার সময় মানুষের প্রশংসা, সামাজিক মর্যাদা বা কোনো জাগতিক লাভের আশা না করে শুধুমাত্র আল্লাহর সন্তুষ্টি অর্জনের লক্ষ্যে তা করা। এটি ইবাদত থেকে শুরু করে দৈনন্দিন জীবনের প্রতিটি সৎকর্মেই প্রযোজ্য।",
  lessons:["প্রতিটি কাজের প্রতিদান তার পেছনের নিয়তের উপর নির্ভরশীল, বাহ্যিক রূপের উপর নয়","একই কাজ ভিন্ন নিয়তে করলে আল্লাহর কাছে সম্পূর্ণ ভিন্ন ফলাফল বয়ে আনতে পারে","ইবাদত ও সৎকর্ম একমাত্র আল্লাহর সন্তুষ্টির জন্যই করা উচিত, মানুষকে দেখানোর জন্য নয়","যেকোনো কাজ শুরু করার আগে নিয়ত পরিশুদ্ধ করা একজন মুমিনের গুরুত্বপূর্ণ দায়িত্ব"],
  practice:["যেকোনো ইবাদত বা সৎকর্ম শুরু করার আগে নিজের নিয়ত যাচাই করুন — তা কি শুধু আল্লাহর সন্তুষ্টির জন্য, নাকি মানুষকে দেখানোর জন্য","দান-সদকা বা অন্যান্য সৎকাজ গোপনে করার চেষ্টা করুন, যাতে লৌকিকতার প্রবণতা কমে","নিয়মিত আত্মজিজ্ঞাসা করুন এবং নিয়ত অশুদ্ধ মনে হলে তা শুধরে নিন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"akhlaq-ghibah",catKey:"akhlaq",title:"গীবত ও তার ক্ষতি",difficulty:"beginner",
  summary:"গীবত (কারো অনুপস্থিতিতে তার অপছন্দনীয় বিষয়ে আলোচনা) কুরআনে মৃত ভাইয়ের গোশত খাওয়ার সাথে তুলনা করে অত্যন্ত ঘৃণ্য কাজ হিসেবে চিহ্নিত করা হয়েছে। এই নিবন্ধে কুরআন ও সুনান আবু দাউদের আলোকে গীবতের ক্ষতিকর দিক তুলে ধরা হয়েছে।",
  intro:"গীবত এমন একটি সামাজিক ব্যাধি যা প্রায়ই তুচ্ছ ভেবে উপেক্ষা করা হয়, অথচ ইসলামে এটি অত্যন্ত গুরুতর পাপ হিসেবে বিবেচিত। এই নিবন্ধে কুরআন ও হাদিসের আলোকে এই বিষয়ে ইসলামি নির্দেশনা আলোচনা করা হয়েছে।",
  quran:[{surah:49,ayah:12}],
  quranNote:"সূরা আল-হুজুরাত ৪৯:১২ — 'হে ঈমানদারগণ, তোমরা অধিক ধারণা থেকে বিরত থাক, কেননা কোনো কোনো ধারণা পাপ। আর তোমরা একে অপরের গোপনীয়তা অনুসন্ধান করো না এবং একে অপরের গীবত করো না। তোমাদের কেউ কি তার মৃত ভাইয়ের গোশত খেতে পছন্দ করবে? তোমরা তো তা ঘৃণাই করবে। আর আল্লাহকে ভয় কর, নিশ্চয় আল্লাহ তওবা কবুলকারী, পরম দয়ালু।'",
  hadith:[{collection:"abudawud",number:4878,note:"সুনান আবু দাউদ ৪৮৭৮ — আনাস ইবনে মালিক (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ মিরাজের রাতে এমন এক দলের পাশ দিয়ে যান যাদের নখ তামার তৈরি এবং তারা নিজেদের মুখমণ্ডল ও বুক আঁচড়াচ্ছিল। তিনি জিজ্ঞাসা করলেন, এরা কারা হে জিবরীল? জিবরীল (আঃ) বললেন, এরা তারা যারা মানুষের গীবত করত এবং তাদের সম্মানহানি করত। (আলবানী কর্তৃক সহিহ গ্রেডকৃত)"}],
  explanation:"কুরআনে গীবতকে অত্যন্ত ঘৃণ্য একটি কাজ হিসেবে চিত্রিত করা হয়েছে — 'তোমাদের কেউ কি তার মৃত ভাইয়ের গোশত খেতে পছন্দ করবে? তোমরা তো তা ঘৃণাই করবে' (সূরা আল-হুজুরাত ৪৯:১২)। এই উপমাটি অত্যন্ত তাৎপর্যপূর্ণ — যেভাবে মৃত ভাইয়ের গোশত খাওয়া কল্পনাতীত ঘৃণ্য একটি কাজ, ঠিক সেভাবেই কারো অনুপস্থিতিতে তার সম্পর্কে অপছন্দনীয় কথা বলাও তেমনই গুরুতর। উল্লেখ্য, ইসলামি পরিভাষায় গীবত হলো কারো অনুপস্থিতিতে তার সম্পর্কে এমন কিছু বলা যা সত্য হলেও সে তা শুনলে অপছন্দ করবে — যদি বলা কথাটি মিথ্যা হয়, তবে তা 'বুহতান' (অপবাদ) নামে আরও গুরুতর পাপ হিসেবে গণ্য হয়। রাসূলুল্লাহ ﷺ গীবতের পরিণতি সম্পর্কে মিরাজের রাতের একটি ভীতিপ্রদ দৃশ্যের মাধ্যমে সতর্ক করেছেন। আনাস ইবনে মালিক (রাঃ) বর্ণনা করেন, মিরাজের সময় রাসূলুল্লাহ ﷺ এমন একদল মানুষের পাশ দিয়ে যান যাদের নখ ছিল তামার তৈরি এবং তারা নিজেদের মুখমণ্ডল ও বুক নিজেরাই আঁচড়াচ্ছিল। জিবরীল (আঃ) জানান যে এরা তারাই যারা দুনিয়াতে মানুষের গীবত করত ও তাদের সম্মানহানি করত (সুনান আবু দাউদ ৪৮৭৮, আলবানী কর্তৃক সহিহ গ্রেডকৃত)। এই ভয়াবহ শাস্তির চিত্রায়ন গীবতের প্রকৃত গুরুত্ব ও এর সামাজিক ক্ষতির গভীরতা তুলে ধরে — এটি শুধু কথার পাপ নয়, বরং সম্পর্ক নষ্টকারী ও সমাজে অবিশ্বাস সৃষ্টিকারী একটি মারাত্মক ব্যাধি।",
  lessons:["কুরআনে গীবতকে মৃত ভাইয়ের গোশত খাওয়ার সাথে তুলনা করে এর ভয়াবহতা বোঝানো হয়েছে","গীবত মানে সত্য কথা বললেও যদি তা কারো অপছন্দনীয় হয় এবং সে অনুপস্থিত থাকে, তা পাপ হিসেবে গণ্য","মিথ্যা অভিযোগ (বুহতান) গীবতের চেয়েও গুরুতর পাপ","গীবতকারীদের জন্য হাদিসে ভয়াবহ পরিণতির কথা উল্লেখ করা হয়েছে, যা এই পাপের গুরুত্ব নির্দেশ করে"],
  practice:["কারো অনুপস্থিতিতে তার সমালোচনা বা নেতিবাচক আলোচনা থেকে বিরত থাকুন","কোনো মজলিসে গীবত শুরু হলে বিষয় পরিবর্তন করুন অথবা বিনয়ের সাথে তা থামানোর চেষ্টা করুন","কারো সম্পর্কে কিছু বলার আগে ভাবুন, তার অনুপস্থিতিতে একথা বলা কি তার সামনে বলার মতো সাহস রাখেন কিনা"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সুনান আবু দাউদ",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"akhlaq-arrogance",catKey:"akhlaq",title:"অহংকার থেকে বাঁচা",difficulty:"beginner",
  summary:"অহংকার ইসলামে একটি ধ্বংসাত্মক চারিত্রিক ব্যাধি হিসেবে চিহ্নিত, যার সামান্যতম উপস্থিতিও জান্নাত লাভে বাধা হতে পারে। এই নিবন্ধে কুরআন ও সহিহ মুসলিমের আলোকে অহংকারের ভয়াবহতা ও তা থেকে বাঁচার উপায় তুলে ধরা হয়েছে।",
  intro:"অহংকার এমন একটি অন্তরের রোগ যা মানুষকে সত্য গ্রহণ ও অন্যকে সম্মান করা থেকে বিরত রাখে। এই নিবন্ধে লুকমান (আঃ)-এর উপদেশ ও একটি বিখ্যাত হাদিসের আলোকে এই বিষয়ে আলোচনা করা হয়েছে।",
  quran:[{surah:31,ayah:18}],
  quranNote:"সূরা লুকমান ৩১:১৮ — 'আর অহংকারবশত মানুষের দিক থেকে তোমার মুখ ফিরিয়ে নিও না এবং পৃথিবীতে দম্ভভরে চলো না। নিশ্চয় আল্লাহ কোনো উদ্ধত অহংকারীকে পছন্দ করেন না।' — লুকমান (আঃ) তাঁর পুত্রকে দেওয়া উপদেশের একটি অংশ।",
  hadith:[{collection:"muslim",number:267,note:"সহিহ মুসলিম ৯১ — আবদুল্লাহ ইবনে মাসউদ (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, যে ব্যক্তির অন্তরে সরিষার দানা পরিমাণ অহংকার থাকবে, সে জান্নাতে প্রবেশ করবে না।"}],
  explanation:"কুরআনে লুকমান (আঃ) তাঁর পুত্রকে যে উপদেশমালা দিয়েছিলেন তার একটি গুরুত্বপূর্ণ অংশ ছিল অহংকার থেকে বিরত থাকার নির্দেশ — 'অহংকারবশত মানুষের দিক থেকে তোমার মুখ ফিরিয়ে নিও না এবং পৃথিবীতে দম্ভভরে চলো না। নিশ্চয় আল্লাহ কোনো উদ্ধত অহংকারীকে পছন্দ করেন না' (সূরা লুকমান ৩১:১৮)। এই আয়াতে দুটি নির্দিষ্ট আচরণের কথা বলা হয়েছে — মুখ ফিরিয়ে অবজ্ঞা প্রদর্শন করা এবং দম্ভভরে হাঁটাচলা করা, উভয়ই অহংকারের বাহ্যিক প্রকাশ। অহংকারের ভয়াবহতা সম্পর্কে রাসূলুল্লাহ ﷺ অত্যন্ত সতর্কবাণী উচ্চারণ করেছেন — 'যে ব্যক্তির অন্তরে সরিষার দানা পরিমাণ অহংকার থাকবে, সে জান্নাতে প্রবেশ করবে না' (সহিহ মুসলিম ৯১)। লক্ষণীয় যে এখানে বিশাল অহংকারের কথা বলা হয়নি, বরং সরিষার দানার মতো অতি সামান্য পরিমাণ অহংকারের কথাই বলা হয়েছে — যা দেখায় আল্লাহর কাছে এই চারিত্রিক ব্যাধিটি কতটা গুরুতর। অহংকার মূলত নিজেকে অন্যের চেয়ে শ্রেষ্ঠ মনে করার এক প্রকার মানসিক অবস্থা, যা মানুষকে সত্য গ্রহণ করা ও অন্যদের প্রতি ন্যায্য আচরণ করা থেকে বিরত রাখে। এটি শয়তানের সেই একই ব্যাধি, যার কারণে সে আদম (আঃ)-কে সিজদা করতে অস্বীকার করেছিল।",
  lessons:["অহংকারের সামান্যতম পরিমাণও জান্নাত লাভে বাধা হতে পারে বলে হাদিসে সতর্ক করা হয়েছে","অহংকার শুধু কথায় নয়, চলাফেরা ও আচরণেও প্রকাশ পেতে পারে","আল্লাহ কোনো উদ্ধত অহংকারীকে পছন্দ করেন না, এটি কুরআনে স্পষ্টভাবে ঘোষিত হয়েছে","নিজেকে অন্যের চেয়ে শ্রেষ্ঠ মনে করার প্রবণতাই অহংকারের মূল উৎস"],
  practice:["নিজের অর্জন বা সাফল্যকে ব্যক্তিগত কৃতিত্ব না ভেবে আল্লাহর অনুগ্রহ হিসেবে দেখুন","অন্যের সাথে কথা বলার সময় বিনয়ী থাকুন এবং কাউকে ছোট করে দেখার প্রবণতা থেকে বিরত থাকুন","নিয়মিত আত্মসমালোচনা করুন এবং অহংকারের কোনো লক্ষণ দেখা দিলে তা সংশোধনের চেষ্টা করুন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ মুসলিম",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"akhlaq-anger-control",catKey:"akhlaq",title:"রাগ নিয়ন্ত্রণ",difficulty:"beginner",
  summary:"রাসূলুল্লাহ ﷺ বলেছেন প্রকৃত শক্তিশালী ব্যক্তি সে নয় যে কুস্তিতে অন্যকে পরাজিত করে, বরং সে যে রাগের সময় নিজেকে নিয়ন্ত্রণ করতে পারে। এই নিবন্ধে সহিহ বুখারির আলোকে রাগ নিয়ন্ত্রণের গুরুত্ব তুলে ধরা হয়েছে।",
  intro:"রাগ একটি স্বাভাবিক মানবিক অনুভূতি হলেও তা নিয়ন্ত্রণ করতে না পারলে সম্পর্ক নষ্ট ও গুরুতর ভুল সিদ্ধান্তের কারণ হতে পারে। এই নিবন্ধে সহিহ বুখারির দুটি হাদিসের আলোকে এই বিষয়ে ইসলামি শিক্ষা আলোচনা করা হয়েছে।",
  hadith:[{collection:"bukhari",number:6114,note:"সহিহ আল-বুখারি ৬১১৪ — আবু হুরায়রা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, প্রকৃত শক্তিশালী ব্যক্তি সে নয় যে কুস্তিতে (শারীরিক শক্তিতে) অন্যকে পরাজিত করে, বরং প্রকৃত শক্তিশালী সে যে রাগান্বিত অবস্থায় নিজেকে নিয়ন্ত্রণ করতে পারে।"},{collection:"bukhari",number:6116,note:"সহিহ আল-বুখারি ৬১১৬ — আবু হুরায়রা (রাঃ) বর্ণিত, এক ব্যক্তি রাসূলুল্লাহ ﷺ-কে বলল, আমাকে উপদেশ দিন। তিনি বললেন, রাগ করো না। লোকটি বারবার একই অনুরোধ করলে প্রতিবারই রাসূলুল্লাহ ﷺ বলেন, রাগ করো না।"}],
  explanation:"সমাজে সাধারণত শারীরিক শক্তিকেই প্রকৃত শক্তি মনে করা হয়, কিন্তু রাসূলুল্লাহ ﷺ শক্তির সংজ্ঞাকে সম্পূর্ণ ভিন্নভাবে উপস্থাপন করেছেন। তিনি বলেন, 'প্রকৃত শক্তিশালী ব্যক্তি সে নয় যে কুস্তিতে অন্যকে পরাজিত করে, বরং প্রকৃত শক্তিশালী সে যে রাগান্বিত অবস্থায় নিজেকে নিয়ন্ত্রণ করতে পারে' (সহিহ আল-বুখারি ৬১১৪)। এই হাদিস স্পষ্ট করে যে আধ্যাত্মিক ও চারিত্রিক শক্তি — যেমন আত্মনিয়ন্ত্রণ — শারীরিক শক্তির চেয়ে অনেক বেশি মূল্যবান। রাগ নিয়ন্ত্রণের গুরুত্ব সম্পর্কে আরেকটি বিখ্যাত হাদিসে দেখা যায়, এক ব্যক্তি রাসূলুল্লাহ ﷺ-এর কাছে একটি সংক্ষিপ্ত কিন্তু ব্যাপক উপদেশ চাইলে তিনি শুধু বলেন, 'রাগ করো না' (لا تغضب)। লোকটি সন্তুষ্ট না হয়ে বারবার একই অনুরোধ করতে থাকলে রাসূলুল্লাহ ﷺ প্রতিবারই একই জবাব দেন — 'রাগ করো না' (সহিহ আল-বুখারি ৬১১৬)। এই পুনরাবৃত্তি থেকে বোঝা যায় রাগ নিয়ন্ত্রণ কতটা গুরুত্বপূর্ণ একটি চারিত্রিক গুণ — কেননা অনিয়ন্ত্রিত রাগ থেকেই প্রায়শই সহিংসতা, সম্পর্ক নষ্ট হওয়া, তালাক এবং অন্যান্য গুরুতর ভুল সিদ্ধান্ত জন্ম নেয়। রাগ দমন করা মানে আবেগকে সম্পূর্ণ অস্বীকার করা নয়, বরং তা প্রকাশের ক্ষেত্রে আত্মনিয়ন্ত্রণ বজায় রাখা।",
  lessons:["প্রকৃত শক্তি শারীরিক ক্ষমতায় নয়, বরং রাগের মুহূর্তে আত্মনিয়ন্ত্রণে নিহিত","রাসূলুল্লাহ ﷺ 'রাগ করো না' উপদেশটি বারবার পুনরাবৃত্তি করে এর গুরুত্ব বুঝিয়েছেন","অনিয়ন্ত্রিত রাগ থেকেই অনেক সম্পর্ক ভাঙন ও গুরুতর ভুল সিদ্ধান্তের সূচনা হয়","রাগ নিয়ন্ত্রণ একটি অর্জনযোগ্য চারিত্রিক গুণ, যা চর্চার মাধ্যমে গড়ে তোলা সম্ভব"],
  practice:["রাগ অনুভব করলে কথা বলা বা সিদ্ধান্ত নেওয়ার আগে কিছুক্ষণ থামুন","দাঁড়িয়ে থাকা অবস্থায় রাগ অনুভব করলে বসে পড়ুন, প্রয়োজনে শুয়ে পড়ুন (হাদিসে উল্লেখিত একটি প্রাসঙ্গিক পরামর্শ)","রাগের মুহূর্তে অজু করুন বা পানি পান করুন যাতে মানসিক প্রশান্তি ফিরে আসে"],
  sources:[{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"family-children-rights",catKey:"family",title:"সন্তানের অধিকার",difficulty:"beginner",
  summary:"ইসলাম সন্তানকে আল্লাহর আমানত হিসেবে গণ্য করে এবং পিতামাতার উপর তাদের সমান আচরণ ও সুষ্ঠু লালন-পালনের দায়িত্ব অর্পণ করেছে। এই নিবন্ধে কুরআন ও সহিহ বুখারির আলোকে সন্তানের অধিকার তুলে ধরা হয়েছে।",
  intro:"জাহেলি যুগে যেখানে দারিদ্র্যের ভয়ে বা কন্যাসন্তান হওয়ার কারণে সন্তান হত্যার ঘটনা ঘটত, সেখানে ইসলাম সন্তানের জীবন ও অধিকারকে সুরক্ষিত করেছে। এই নিবন্ধে কুরআন ও হাদিসের আলোকে এই বিষয়ে আলোচনা করা হয়েছে।",
  quran:[{surah:17,ayah:31}],
  quranNote:"সূরা আল-ইসরা ১৭:৩১ — 'তোমরা দারিদ্র্যের ভয়ে তোমাদের সন্তানদের হত্যা করো না। আমিই তাদের ও তোমাদের জীবিকা দান করি। নিশ্চয় তাদের হত্যা করা মহাপাপ।'",
  hadith:[{collection:"bukhari",number:2587,note:"সহিহ আল-বুখারি ২৫৮৭ — নু'মান ইবনে বাশির (রাঃ) বর্ণিত, তাঁর পিতা তাঁকে একটি উপহার দিতে চাইলে তাঁর মা আয়িশা বিনতে রাওয়াহা বলেন এ বিষয়ে রাসূলুল্লাহ ﷺ-কে সাক্ষী রাখতে। রাসূলুল্লাহ ﷺ জিজ্ঞাসা করেন তিনি কি তাঁর সব সন্তানকে একইভাবে উপহার দিয়েছেন কিনা। না-সূচক জবাব পেয়ে তিনি বলেন, আল্লাহকে ভয় কর এবং সন্তানদের মধ্যে ন্যায়বিচার কর। এরপর নু'মানের পিতা সেই উপহার প্রত্যাহার করে নেন।"},{collection:"bukhari",number:7138,note:"সহিহ আল-বুখারি ৭১৩৮ — আবদুল্লাহ ইবনে উমার (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, তোমাদের প্রত্যেকেই একজন রক্ষক এবং প্রত্যেককেই তার অধীনস্থদের ব্যাপারে জিজ্ঞাসিত হতে হবে। পুরুষ তার পরিবারের রক্ষক এবং তাকে তার পরিবার সম্পর্কে জিজ্ঞাসিত হতে হবে।"}],
  explanation:"কুরআনে আল্লাহ সন্তান হত্যার মতো জাহেলি প্রথাকে সুস্পষ্টভাবে নিষিদ্ধ করেছেন — 'তোমরা দারিদ্র্যের ভয়ে তোমাদের সন্তানদের হত্যা করো না। আমিই তাদের ও তোমাদের জীবিকা দান করি' (সূরা আল-ইসরা ১৭:৩১)। এই আয়াত সন্তানের জীবনের অধিকারকে সর্বোচ্চ গুরুত্ব দিয়েছে এবং জীবিকার দুশ্চিন্তাকে সন্তান হত্যার কোনো অজুহাত হিসেবে গ্রহণ করেনি। জীবনের অধিকারের বাইরেও ইসলাম সন্তানদের প্রতি ন্যায্য আচরণের নির্দেশ দিয়েছে। নু'মান ইবনে বাশির (রাঃ)-এর ঘটনায় দেখা যায়, যখন তাঁর পিতা তাঁকে একটি বিশেষ উপহার দিতে চান, রাসূলুল্লাহ ﷺ প্রশ্ন করেন তিনি কি সব সন্তানকে সমানভাবে উপহার দিয়েছেন কিনা। নেতিবাচক জবাব পেয়ে তিনি স্পষ্টভাবে বলেন, 'আল্লাহকে ভয় কর এবং সন্তানদের মধ্যে ন্যায়বিচার কর' (সহিহ আল-বুখারি ২৫৮৭) — ফলে পিতা সেই উপহার প্রত্যাহার করে নেন। এই ঘটনা প্রমাণ করে সন্তানদের মধ্যে সমতা ও ন্যায়বিচার শুধু নৈতিক পরামর্শ নয়, বরং একটি গুরুত্বপূর্ণ ইসলামি নির্দেশনা। এছাড়া পিতামাতাকে সন্তানের 'রক্ষক' বা দায়িত্বশীল হিসেবে চিহ্নিত করা হয়েছে, যাদের কাছে আল্লাহ কিয়ামতের দিন সন্তানদের যত্ন ও লালন-পালন সম্পর্কে জিজ্ঞাসা করবেন (সহিহ আল-বুখারি ৭১৩৮)।",
  lessons:["দারিদ্র্যের ভয়ে সন্তান হত্যা কুরআনে মহাপাপ হিসেবে ঘোষিত হয়েছে","সন্তানদের মধ্যে উপহার ও আচরণে সমতা বজায় রাখা একটি গুরুত্বপূর্ণ ইসলামি নির্দেশনা","পিতামাতা সন্তানের ব্যাপারে আল্লাহর কাছে জিজ্ঞাসিত হবেন — এটি তাদের দায়িত্বের গুরুত্ব বাড়িয়ে দেয়","সন্তানের জীবিকার দায়িত্ব মূলত আল্লাহর উপর ন্যস্ত, যা পিতামাতার দুশ্চিন্তা লাঘব করে"],
  practice:["সন্তানদের মধ্যে উপহার, সময় ও মনোযোগ দেওয়ার ক্ষেত্রে সমতা বজায় রাখুন","সন্তানের সুষ্ঠু লালন-পালন ও শিক্ষার প্রতি যত্নশীল হোন, এটি একটি আমানত হিসেবে বিবেচনা করুন","আর্থিক দুশ্চিন্তাকে সন্তান বিষয়ক সিদ্ধান্তে অতিরিক্ত প্রভাব ফেলতে দেবেন না, আল্লাহর উপর ভরসা রাখুন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"family-spousal-rights",catKey:"family",title:"স্বামী-স্ত্রীর অধিকার",difficulty:"beginner",
  summary:"কুরআনে দাম্পত্য জীবনকে প্রশান্তি, ভালোবাসা ও দয়ার সম্পর্ক হিসেবে বর্ণনা করা হয়েছে। রাসূলুল্লাহ ﷺ নিজেই বলেছেন, তোমাদের মধ্যে সেই ব্যক্তি সর্বোত্তম যে তার স্ত্রীর প্রতি সর্বোত্তম আচরণ করে। এই নিবন্ধে কুরআন ও জামে তিরমিযির আলোকে স্বামী-স্ত্রীর পারস্পরিক অধিকার তুলে ধরা হয়েছে।",
  intro:"দাম্পত্য জীবন ইসলামে একটি পবিত্র বন্ধন হিসেবে বিবেচিত, যেখানে উভয় পক্ষেরই নির্দিষ্ট অধিকার ও দায়িত্ব রয়েছে। এই নিবন্ধে কুরআন ও হাদিসের ভিত্তিতে এই বিষয়ে আলোচনা করা হয়েছে।",
  quran:[{surah:30,ayah:21}],
  quranNote:"সূরা আর-রূম ৩০:২১ — 'আর তাঁর নিদর্শনসমূহের মধ্যে একটি হলো তিনি তোমাদের জন্য তোমাদের নিজেদের মধ্য থেকে সঙ্গী সৃষ্টি করেছেন, যাতে তোমরা তাদের কাছে প্রশান্তি লাভ কর, আর তিনি তোমাদের মাঝে ভালোবাসা ও দয়া স্থাপন করেছেন। নিশ্চয় এতে চিন্তাশীল সম্প্রদায়ের জন্য নিদর্শন রয়েছে।'",
  hadith:[{collection:"tirmidhi",number:3895,note:"জামে তিরমিযি ৩৮৯৫ — আয়িশা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, তোমাদের মধ্যে সে-ই সর্বোত্তম যে তার স্ত্রীদের প্রতি সর্বোত্তম আচরণ করে, আর আমি তোমাদের মধ্যে আমার স্ত্রীদের প্রতি সর্বোত্তম। (দারুসসালাম কর্তৃক সহিহ গ্রেডকৃত)"}],
  explanation:"কুরআন দাম্পত্য জীবনের মূল উদ্দেশ্য ও ভিত্তি অত্যন্ত সুন্দরভাবে বর্ণনা করেছে — 'তিনি তোমাদের জন্য তোমাদের নিজেদের মধ্য থেকে সঙ্গী সৃষ্টি করেছেন, যাতে তোমরা তাদের কাছে প্রশান্তি লাভ কর, আর তিনি তোমাদের মাঝে ভালোবাসা ও দয়া স্থাপন করেছেন' (সূরা আর-রূম ৩০:২১)। এই আয়াত তিনটি মূল উপাদানের কথা বলে — প্রশান্তি (সাকিনাহ), ভালোবাসা (মওয়াদ্দাহ) এবং দয়া (রাহমাহ), যা একটি সুস্থ দাম্পত্য সম্পর্কের ভিত্তি গঠন করে। রাসূলুল্লাহ ﷺ নিজের আচরণের মাধ্যমে এই আদর্শ বাস্তবায়নের একটি মানদণ্ড স্থাপন করেছেন। তিনি বলেন, 'তোমাদের মধ্যে সে-ই সর্বোত্তম যে তার স্ত্রীদের প্রতি সর্বোত্তম আচরণ করে, আর আমি তোমাদের মধ্যে আমার স্ত্রীদের প্রতি সর্বোত্তম' (জামে তিরমিযি ৩৮৯৫)। এই হাদিসে একজন ব্যক্তির চারিত্রিক উৎকর্ষতা যাচাইয়ের একটি সুনির্দিষ্ট মানদণ্ড দেওয়া হয়েছে — তার স্ত্রীর প্রতি আচরণ। এটি দেখায় যে দাম্পত্য জীবনে সদাচরণ শুধু একটি পারিবারিক বিষয় নয়, বরং একজন মুমিনের সামগ্রিক চারিত্রিক মানের একটি গুরুত্বপূর্ণ সূচক। ইসলামে স্বামী-স্ত্রী উভয়েরই একে অপরের প্রতি নির্দিষ্ট অধিকার ও দায়িত্ব রয়েছে — পারস্পরিক সম্মান, ভালোবাসা, বিশ্বস্ততা ও সহযোগিতা এই সম্পর্কের মূল ভিত্তি।",
  lessons:["দাম্পত্য জীবনের মূল ভিত্তি হলো প্রশান্তি, ভালোবাসা ও দয়া — কুরআনে এভাবেই বর্ণিত হয়েছে","একজন ব্যক্তির চারিত্রিক উৎকর্ষতার একটি গুরুত্বপূর্ণ মানদণ্ড হলো তার স্ত্রীর প্রতি আচরণ","রাসূলুল্লাহ ﷺ নিজে তাঁর স্ত্রীদের প্রতি সর্বোত্তম আচরণের মাধ্যমে উম্মতের জন্য আদর্শ স্থাপন করেছেন","দাম্পত্য সম্পর্কে উভয় পক্ষেরই পারস্পরিক অধিকার ও দায়িত্ব রয়েছে, যা একতরফা নয়"],
  practice:["জীবনসঙ্গীর সাথে সদাচরণ, ধৈর্য ও সহানুভূতিশীল আচরণ বজায় রাখুন","দাম্পত্য জীবনে ছোট ছোট বিষয়েও কৃতজ্ঞতা প্রকাশ ও প্রশংসা করার অভ্যাস গড়ে তুলুন","মতবিরোধ বা দ্বন্দ্বের সময় সংযত থেকে শান্তভাবে সমাধানের চেষ্টা করুন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — জামে তিরমিযি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"family-neighbor-rights",catKey:"family",title:"প্রতিবেশীর অধিকার",difficulty:"beginner",
  summary:"কুরআনে পিতামাতা, আত্মীয়, এতিম ও অসহায়দের পাশাপাশি নিকট ও দূরের প্রতিবেশীর সাথে সদাচরণের নির্দেশ একই আয়াতে দেওয়া হয়েছে। এই নিবন্ধে কুরআন ও সহিহ বুখারির আলোকে পারিবারিক-সামাজিক কাঠামোয় প্রতিবেশীর অবস্থান তুলে ধরা হয়েছে। (প্রতিবেশীর সাথে দৈনন্দিন আদব-কায়দা নিয়ে বিস্তারিত জানতে 'আদব' বিভাগের সম্পর্কিত নিবন্ধটি দেখুন।)",
  intro:"ইসলামে সামাজিক কাঠামোয় প্রতিবেশীকে পরিবারের সম্প্রসারিত অংশ হিসেবে গণ্য করা হয়েছে। এই নিবন্ধে কুরআনের একটি ব্যাপক আয়াত ও একটি হাদিসের আলোকে প্রতিবেশীর অধিকারের সামাজিক মাত্রা আলোচনা করা হয়েছে।",
  quran:[{surah:4,ayah:36}],
  quranNote:"সূরা আন-নিসা ৪:৩৬ — 'আর আল্লাহর ইবাদত কর এবং তাঁর সাথে কাউকে শরিক করো না। আর পিতা-মাতা, আত্মীয়-স্বজন, এতিম, অসহায়, নিকট প্রতিবেশী, দূরের প্রতিবেশী, পার্শ্বের সঙ্গী, মুসাফির ও তোমাদের অধিকারভুক্তদের সাথে সদাচরণ কর। নিশ্চয় আল্লাহ উদ্ধত অহংকারীকে পছন্দ করেন না।' — এই আয়াতে প্রতিবেশীকে পরিবার ও আত্মীয়ের পাশাপাশি একই কাতারে উল্লেখ করা হয়েছে।",
  hadith:[{collection:"bukhari",number:6020,note:"সহিহ আল-বুখারি ৬০২০ — আয়িশা (রাঃ) বর্ণিত, তিনি রাসূলুল্লাহ ﷺ-কে জিজ্ঞাসা করেন, আমার দুইজন প্রতিবেশী আছে, আমি কাকে উপহার পাঠাব? তিনি বলেন, যার দরজা তোমার নিকটবর্তী তাকে।"}],
  explanation:"কুরআনের একটি গুরুত্বপূর্ণ আয়াতে আল্লাহ একই নিঃশ্বাসে পিতা-মাতা, আত্মীয়-স্বজন, এতিম, অসহায় এবং প্রতিবেশীর সাথে সদাচরণের নির্দেশ দিয়েছেন — 'পিতা-মাতা, আত্মীয়-স্বজন, এতিম, অসহায়, নিকট প্রতিবেশী, দূরের প্রতিবেশী... সাথে সদাচরণ কর' (সূরা আন-নিসা ৪:৩৬)। এই আয়াতের গঠন থেকে বোঝা যায় ইসলামি সমাজব্যবস্থায় প্রতিবেশীকে পারিবারিক বৃত্তের একটি সম্প্রসারিত অংশ হিসেবে গণ্য করা হয় — রক্তসম্পর্ক না থাকা সত্ত্বেও তার প্রতি দায়িত্ব প্রায় আত্মীয়ের কাছাকাছি পর্যায়ে গুরুত্বপূর্ণ। লক্ষণীয় যে আয়াতে 'নিকট প্রতিবেশী' ও 'দূরের প্রতিবেশী' — উভয়ের কথাই আলাদাভাবে উল্লেখ করা হয়েছে, যা দেখায় শারীরিক দূরত্ব সদাচরণের বাধা হতে পারে না। প্রতিবেশীদের মধ্যে অগ্রাধিকার নির্ধারণের একটি বাস্তবসম্মত নির্দেশনা পাওয়া যায় আয়িশা (রাঃ)-এর বর্ণিত একটি হাদিসে। তিনি রাসূলুল্লাহ ﷺ-কে জিজ্ঞাসা করেন তাঁর দুই প্রতিবেশীর মধ্যে কাকে তিনি উপহার পাঠাবেন, তখন রাসূলুল্লাহ ﷺ উত্তর দেন, 'যার দরজা তোমার নিকটবর্তী তাকে' (সহিহ আল-বুখারি ৬০২০)। এই হাদিস দেখায় ইসলাম শুধু নীতিগত নির্দেশনা দিয়েই থামেনি, বরং বাস্তব জীবনের প্রায়োগিক পরিস্থিতিতে কীভাবে অগ্রাধিকার নির্ধারণ করতে হয় তারও দিকনির্দেশনা দিয়েছে।",
  lessons:["কুরআনে প্রতিবেশীকে পিতা-মাতা ও আত্মীয়ের পাশাপাশি একই আয়াতে উল্লেখ করে তার সামাজিক গুরুত্ব বোঝানো হয়েছে","নিকট ও দূরের উভয় প্রতিবেশীর প্রতিই সদাচরণের নির্দেশ দেওয়া হয়েছে","একাধিক প্রতিবেশীর মধ্যে অগ্রাধিকার নির্ধারণে নৈকট্য একটি গ্রহণযোগ্য মানদণ্ড হিসেবে হাদিসে উল্লেখিত হয়েছে","প্রতিবেশীর প্রতি দায়িত্ব ইসলামি সামাজিক কাঠামোর একটি অবিচ্ছেদ্য অংশ"],
  practice:["আপনার নিকটতম প্রতিবেশীদের সাথে পরিচিত হন ও নিয়মিত খোঁজখবর রাখুন","উপহার, খাবার বা সহযোগিতা বণ্টনের ক্ষেত্রে ন্যায্য ও যুক্তিসঙ্গত অগ্রাধিকার বজায় রাখুন","প্রতিবেশীকে পরিবারের সম্প্রসারিত অংশ হিসেবে বিবেচনা করে তার সুখ-দুঃখে অংশ নিন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"family-orphan-rights",catKey:"family",title:"এতিমের অধিকার",difficulty:"beginner",
  summary:"এতিমের প্রতি সদাচরণ ও তার সম্পদ রক্ষা করা ইসলামে অত্যন্ত গুরুত্বপূর্ণ দায়িত্ব হিসেবে বিবেচিত। রাসূলুল্লাহ ﷺ বলেছেন, এতিমের ভরণপোষণকারী জান্নাতে তাঁর সাথে একেবারে পাশাপাশি থাকবে। এই নিবন্ধে কুরআন ও সহিহ বুখারির আলোকে এতিমের অধিকার তুলে ধরা হয়েছে।",
  intro:"রাসূলুল্লাহ ﷺ নিজে শৈশবে এতিম ছিলেন, আর তাই এতিমের প্রতি সহানুভূতি ও তার অধিকার রক্ষার বিষয়টি ইসলামে বিশেষ গুরুত্ব পেয়েছে। এই নিবন্ধে কুরআন ও হাদিসের ভিত্তিতে এই বিষয়ে আলোচনা করা হয়েছে।",
  quran:[{surah:93,ayah:9}],
  quranNote:"সূরা আদ-দুহা ৯৩:৯ — 'সুতরাং তুমি এতিমের প্রতি কঠোরতা করো না।' — রাসূলুল্লাহ ﷺ-কে দেওয়া এই নির্দেশ পরবর্তীতে সমগ্র উম্মতের জন্য একটি সাধারণ নীতি হিসেবে বিবেচিত।",
  hadith:[{collection:"bukhari",number:6005,note:"সহিহ আল-বুখারি ৬০০৫ — সাহল ইবনে সা'দ (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, আমি ও এতিমের ভরণপোষণকারী জান্নাতে এভাবে থাকব — একথা বলে তিনি তাঁর তর্জনী ও মধ্যমা আঙুল একত্র করে দেখান।"}],
  explanation:"সূরা আদ-দুহায় আল্লাহ রাসূলুল্লাহ ﷺ-কে স্মরণ করিয়ে দেন যে তিনি নিজেও শৈশবে এতিম ছিলেন এবং আল্লাহ তাঁকে আশ্রয় দিয়েছিলেন, এরপর নির্দেশ দেন, 'সুতরাং তুমি এতিমের প্রতি কঠোরতা করো না' (সূরা আদ-দুহা ৯৩:৯)। এই আয়াত শুধু একটি নিষেধাজ্ঞা নয়, বরং এতিমের প্রতি সহানুভূতিশীল আচরণের একটি স্থায়ী নীতি প্রতিষ্ঠা করে, যা রাসূলুল্লাহ ﷺ-এর ব্যক্তিগত অভিজ্ঞতার সাথে সরাসরি সম্পর্কিত। এতিমের যত্ন নেওয়ার প্রতিদান সম্পর্কে রাসূলুল্লাহ ﷺ একটি অত্যন্ত হৃদয়স্পর্শী প্রতিশ্রুতি দিয়েছেন। সাহল ইবনে সা'দ (রাঃ) বর্ণনা করেন, তিনি বলেছেন, 'আমি ও এতিমের ভরণপোষণকারী জান্নাতে এভাবে থাকব' — একথা বলে তিনি তাঁর তর্জনী ও মধ্যমা আঙুল একত্র করে দেখান (সহিহ আল-বুখারি ৬০০৫)। এই শারীরিক অঙ্গভঙ্গি এতিমের যত্ন নেওয়ার প্রতিদানের নৈকট্য কতটা গভীর তা অত্যন্ত স্পষ্টভাবে প্রকাশ করে — জান্নাতে রাসূলুল্লাহ ﷺ-এর সাথে দুই আঙুলের মতো একেবারে পাশাপাশি থাকার প্রতিশ্রুতি ইসলামি শিক্ষায় বিরল একটি সম্মান। এতিমের অধিকারের মধ্যে শুধু আর্থিক ভরণপোষণই নয়, বরং তার সম্পদ সংরক্ষণ, শিক্ষা প্রদান এবং স্নেহপূর্ণ পরিবেশে বেড়ে ওঠার সুযোগও অন্তর্ভুক্ত।",
  lessons:["রাসূলুল্লাহ ﷺ নিজে এতিম ছিলেন, যা এতিমের প্রতি তাঁর বিশেষ সহানুভূতির প্রেক্ষাপট তৈরি করে","এতিমের ভরণপোষণকারীর জন্য জান্নাতে রাসূলুল্লাহ ﷺ-এর সান্নিধ্যের প্রতিশ্রুতি একটি অসাধারণ সম্মান","এতিমের প্রতি কঠোরতা প্রদর্শন কুরআনে সরাসরি নিষিদ্ধ করা হয়েছে","এতিমের অধিকার শুধু আর্থিক সহায়তায় সীমাবদ্ধ নয়, বরং স্নেহ ও যত্নও এর অন্তর্ভুক্ত"],
  practice:["সাধ্যমতো এতিম শিশুদের ভরণপোষণ বা শিক্ষার ব্যয়ভার বহনে অংশগ্রহণ করুন","এতিম শিশুদের সাথে স্নেহপূর্ণ ও সম্মানজনক আচরণ করুন, তাদের হীনম্মন্যতায় ভুগতে দেবেন না","নির্ভরযোগ্য এতিমখানা বা সংস্থার মাধ্যমে এতিমের কল্যাণে অবদান রাখুন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"family-muslim-brotherhood",catKey:"family",title:"মুসলিম ভ্রাতৃত্ব",difficulty:"beginner",
  summary:"কুরআনে মুমিনদেরকে পরস্পর ভাই ভাই বলে ঘোষণা করা হয়েছে, আর রাসূলুল্লাহ ﷺ মুমিনদের পারস্পরিক সম্পর্ককে একটি দেহের সাথে তুলনা করেছেন। এই নিবন্ধে কুরআন ও সহিহ বুখারির আলোকে মুসলিম ভ্রাতৃত্বের তাৎপর্য তুলে ধরা হয়েছে।",
  intro:"ইসলামি ভ্রাতৃত্ব রক্তসম্পর্ক নয়, বরং ঈমানের বন্ধনের উপর প্রতিষ্ঠিত — যা মুসলিম উম্মাহকে একটি ঐক্যবদ্ধ পরিবারে পরিণত করে। এই নিবন্ধে কুরআন ও হাদিসের আলোকে এই বিষয়ে আলোচনা করা হয়েছে।",
  quran:[{surah:49,ayah:10}],
  quranNote:"সূরা আল-হুজুরাত ৪৯:১০ — 'মুমিনরা তো পরস্পর ভাই ভাই। কাজেই তোমরা তোমাদের দুই ভাইয়ের মধ্যে মীমাংসা করে দাও এবং আল্লাহকে ভয় কর, যাতে তোমরা অনুগ্রহপ্রাপ্ত হও।'",
  hadith:[{collection:"bukhari",number:6011,note:"সহিহ আল-বুখারি ৬০১১ — নু'মান ইবনে বাশির (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, তুমি মুমিনদের দেখবে পারস্পরিক দয়া, ভালোবাসা ও সহানুভূতিতে তারা একটি দেহের মতো — যখন দেহের কোনো অঙ্গ কষ্ট পায়, তখন সমস্ত দেহ জ্বর ও নির্ঘুমতা নিয়ে তার সাথে সাড়া দেয়।"},{collection:"bukhari",number:2442,note:"সহিহ আল-বুখারি ২৪৪২ — আবদুল্লাহ ইবনে উমার (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, একজন মুসলিম অপর মুসলিমের ভাই। সে তার প্রতি অন্যায় করে না এবং তাকে (বিপদে) পরিত্যাগও করে না।"}],
  explanation:"কুরআন মুমিনদের মধ্যকার সম্পর্ককে সরাসরি ভ্রাতৃত্ব হিসেবে ঘোষণা করেছে — 'মুমিনরা তো পরস্পর ভাই ভাই' (সূরা আল-হুজুরাত ৪৯:১০)। এই ঘোষণা রক্তসম্পর্কের ঊর্ধ্বে গিয়ে ঈমানের ভিত্তিতে একটি নতুন সামাজিক বন্ধন প্রতিষ্ঠা করে, যেখানে ভিন্ন বংশ, গোত্র বা জাতির মানুষও একে অপরের ভাই হিসেবে গণ্য হয়। রাসূলুল্লাহ ﷺ এই ভ্রাতৃত্বের গভীরতা বোঝাতে একটি অসাধারণ উপমা ব্যবহার করেছেন — 'তুমি মুমিনদের দেখবে পারস্পরিক দয়া, ভালোবাসা ও সহানুভূতিতে তারা একটি দেহের মতো — যখন দেহের কোনো অঙ্গ কষ্ট পায়, তখন সমস্ত দেহ জ্বর ও নির্ঘুমতা নিয়ে তার সাথে সাড়া দেয়' (সহিহ আল-বুখারি ৬০১১)। এই উপমা দেখায় প্রকৃত মুসলিম ভ্রাতৃত্বে একজনের কষ্ট গোটা সম্প্রদায়ের অনুভূতির বিষয় হওয়া উচিত, নিছক আনুষ্ঠানিক সম্পর্ক নয়। এই ভ্রাতৃত্বের বাস্তব প্রয়োগ সম্পর্কে রাসূলুল্লাহ ﷺ আরও স্পষ্ট নির্দেশনা দিয়েছেন — 'একজন মুসলিম অপর মুসলিমের ভাই। সে তার প্রতি অন্যায় করে না এবং তাকে পরিত্যাগও করে না' (সহিহ আল-বুখারি ২৪৪২)। এই হাদিস দুটি নির্দিষ্ট দায়িত্বের কথা বলে — নিজে অন্য মুসলিমের প্রতি অবিচার না করা, এবং সে বিপদে পড়লে তাকে একা ফেলে না রাখা। এই দুই নীতি মুসলিম সমাজে পারস্পরিক সহযোগিতা ও সংহতির ভিত্তি গড়ে তোলে।",
  lessons:["কুরআনে মুমিনদের সরাসরি ভাই ভাই বলে ঘোষণা করা হয়েছে, যা রক্তসম্পর্কের ঊর্ধ্বে ঈমানভিত্তিক এক বন্ধন","মুমিনদের পারস্পরিক সম্পর্ককে একটি দেহের সাথে তুলনা করা হয়েছে, যেখানে একজনের কষ্ট সবাই অনুভব করে","একজন মুসলিমের দায়িত্ব হলো অন্য মুসলিমের প্রতি অন্যায় না করা এবং তাকে বিপদে পরিত্যাগ না করা","ভাইদের মধ্যে বিরোধ দেখা দিলে মীমাংসা করে দেওয়া কুরআনি নির্দেশ"],
  practice:["মুসলিম ভাই-বোনদের বিপদে-আপদে পাশে দাঁড়ান ও প্রয়োজনে সহায়তা করুন","দুই মুসলিমের মধ্যে বিরোধ দেখলে মীমাংসার উদ্যোগ নিন বা সহায়তা করুন","অন্য মুসলিমের প্রতি অন্যায় বা প্রতারণা থেকে সম্পূর্ণ বিরত থাকুন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"daily-sleep-wake",catKey:"daily",title:"ঘুমের আগে-পরের আমল",difficulty:"beginner",
  summary:"ঘুমানোর আগে ও ঘুম থেকে ওঠার পরে রাসূলুল্লাহ ﷺ নির্দিষ্ট দোয়া পাঠ করতেন, যা মৃত্যু ও জীবনের সাথে ঘুম ও জাগরণের একটি গভীর আধ্যাত্মিক সম্পর্ক স্থাপন করে। এই নিবন্ধে সহিহ বুখারির আলোকে এই আমলগুলো তুলে ধরা হয়েছে।",
  intro:"ঘুম ও জাগরণ প্রতিদিনের একটি স্বাভাবিক চক্র, আর ইসলাম এই সাধারণ মুহূর্তগুলোকেও আল্লাহর স্মরণে ভরিয়ে দেওয়ার শিক্ষা দিয়েছে। এই নিবন্ধে হুযাইফা (রাঃ)-এর বর্ণিত একটি হাদিসের আলোকে এই আমল আলোচনা করা হয়েছে। নির্ভরযোগ্য আরবি দোয়ার পূর্ণ পাঠ ও উচ্চারণের জন্য নিচের 'সম্পর্কিত দোয়া' অংশে হিসনুল মুসলিম থেকে যাচাইকৃত দোয়া দেখুন।",
  hadith:[{collection:"bukhari",number:6324,note:"সহিহ আল-বুখারি ৬৩২৪ — হুযাইফা ইবনুল ইয়ামান (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ ঘুমাতে যাওয়ার সময় বলতেন, 'বিসমিকা আল্লাহুম্মা আমূতু ওয়া আহইয়া' (হে আল্লাহ, তোমার নামেই আমি মরি এবং তোমার নামেই বাঁচি)। আর ঘুম থেকে জাগার পর বলতেন, 'আলহামদু লিল্লাহিল্লাযী আহইয়ানা বা'দা মা আমাতানা ওয়া ইলাইহিন নুশূর' (সমস্ত প্রশংসা আল্লাহর, যিনি মৃত্যুর পর আমাদের জীবন দান করেছেন এবং তাঁরই কাছে পুনরুত্থান)।"}],
  explanation:"রাসূলুল্লাহ ﷺ ঘুমকে সাময়িক মৃত্যুর সাথে তুলনা করে তার আগে ও পরে নির্দিষ্ট দোয়া পাঠ করতেন, যা একজন মুমিনের জীবনদর্শনে গভীর অর্থ বহন করে। হুযাইফা (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ ঘুমাতে যাওয়ার সময় বলতেন, 'হে আল্লাহ, তোমার নামেই আমি মরি এবং তোমার নামেই বাঁচি' (সহিহ আল-বুখারি ৬৩২৪)। এই দোয়ায় ঘুমকে একধরনের ছোট মৃত্যু হিসেবে গণ্য করা হয়েছে — যেখান থেকে জাগ্রত হওয়া নিশ্চিত নয়, তাই ঘুমের আগে আল্লাহর নামে নিজেকে সমর্পণ করা একজন মুমিনের জন্য একটি গুরুত্বপূর্ণ আধ্যাত্মিক অভ্যাস। আর ঘুম থেকে জাগ্রত হওয়ার পর তিনি বলতেন, 'সমস্ত প্রশংসা আল্লাহর, যিনি মৃত্যুর পর আমাদের জীবন দান করেছেন এবং তাঁরই কাছে পুনরুত্থান' — এই দোয়ায় প্রতিটি নতুন দিনকে পুনরুত্থানের একটি ক্ষুদ্র রূপ হিসেবে দেখানো হয়েছে, যা কৃতজ্ঞতা ও আল্লাহর প্রতি সচেতনতা জাগ্রত রাখে। এই দুটি দোয়া একসাথে ঘুম ও জাগরণের প্রতিদিনের চক্রকে আল্লাহর প্রতি নির্ভরতা ও কৃতজ্ঞতার একটি ধারাবাহিক অনুশীলনে পরিণত করে।",
  lessons:["ঘুমকে ছোট মৃত্যুর সাথে তুলনা করে রাসূলুল্লাহ ﷺ এর আগে আল্লাহর প্রতি সমর্পণের শিক্ষা দিয়েছেন","প্রতিটি সকালে জেগে ওঠাকে পুনরুত্থানের সাথে তুলনা করে কৃতজ্ঞতা প্রকাশের অভ্যাস গড়ে তোলা হয়েছে","দৈনন্দিন সাধারণ কার্যক্রমকেও আল্লাহর স্মরণে যুক্ত করা সম্ভব","ঘুম ও জাগরণের দোয়া একজন মুমিনকে জীবন ও মৃত্যুর প্রকৃত মালিক সম্পর্কে সচেতন রাখে"],
  practice:["ঘুমাতে যাওয়ার আগে হুযাইফা (রাঃ)-এর বর্ণিত দোয়াটি পাঠ করার অভ্যাস গড়ে তুলুন","ঘুম থেকে জেগে ওঠার পর প্রথম কাজ হিসেবে আলহামদুলিল্লাহ বলে আল্লাহর কৃতজ্ঞতা প্রকাশ করুন","নিচের 'সম্পর্কিত দোয়া' অংশে হিসনুল মুসলিম থেকে ঘুম ও জাগরণ সম্পর্কিত সম্পূর্ণ যাচাইকৃত দোয়াসমূহ দেখুন ও মুখস্থ করুন"],
  relatedDua:"ঘুমানোর",
  sources:[{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"daily-eating-dua",catKey:"daily",title:"খাবারের আগে-পরের দোয়া",difficulty:"beginner",
  summary:"খাওয়ার আগে বিসমিল্লাহ বলা, ডান হাতে খাওয়া এবং কাছের অংশ থেকে খাওয়া শুরু করা — এই তিনটি আদব রাসূলুল্লাহ ﷺ একটি বিখ্যাত হাদিসে শিখিয়েছেন। এই নিবন্ধে সহিহ বুখারি ও সুনান আবু দাউদের আলোকে খাবারসংক্রান্ত আদব ও দোয়া তুলে ধরা হয়েছে।",
  intro:"খাওয়া একটি দৈনন্দিন প্রয়োজন হলেও ইসলাম একে আল্লাহর স্মরণ ও কৃতজ্ঞতা প্রকাশের একটি সুযোগে পরিণত করেছে। এই নিবন্ধে হাদিসের ভিত্তিতে খাবারের আদব আলোচনা করা হয়েছে। সম্পূর্ণ যাচাইকৃত আরবি দোয়ার জন্য নিচের 'সম্পর্কিত দোয়া' অংশ দেখুন।",
  hadith:[{collection:"bukhari",number:5376,note:"সহিহ আল-বুখারি ৫৩৭৬ — উমার ইবনে আবি সালামা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ তাঁকে বলেছিলেন, হে বৎস, আল্লাহর নাম নাও (বিসমিল্লাহ বল), ডান হাতে খাও, এবং তোমার কাছের অংশ থেকে খাও।"},{collection:"abudawud",number:3767,note:"সুনান আবু দাউদ ৩৭৬৭ — আয়িশা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, তোমাদের কেউ যখন খায়, সে যেন আল্লাহর নাম নেয়; যদি শুরুতে আল্লাহর নাম নিতে ভুলে যায়, তবে (স্মরণ হলে) বলুক, 'বিসমিল্লাহি আওয়ালাহু ওয়া আখিরাহ' (আল্লাহর নামে, এর শুরুতে ও শেষে)। (আলবানী কর্তৃক সহিহ গ্রেডকৃত)"}],
  explanation:"খাওয়ার আদব সম্পর্কে রাসূলুল্লাহ ﷺ-এর একটি বিখ্যাত উপদেশ পাওয়া যায় বালক উমার ইবনে আবি সালামা (রাঃ)-এর বর্ণনায়। শৈশবে তাঁর খাওয়ার পদ্ধতি সঠিক না হওয়ায় রাসূলুল্লাহ ﷺ তাঁকে তিনটি নির্দিষ্ট নির্দেশনা দেন — 'আল্লাহর নাম নাও, ডান হাতে খাও, এবং তোমার কাছের অংশ থেকে খাও' (সহিহ আল-বুখারি ৫৩৭৬)। এই তিনটি নির্দেশনা একসাথে খাদ্যগ্রহণে আধ্যাত্মিকতা, শারীরিক শিষ্টাচার এবং সামাজিক ভদ্রতা — তিনটি দিককেই সমন্বিত করে। বিসমিল্লাহ বলা খাবারকে আল্লাহর অনুগ্রহ হিসেবে স্বীকৃতি দেয়, ডান হাতে খাওয়া একটি সুন্নাহভিত্তিক অভ্যাস, আর কাছের অংশ থেকে খাওয়া অন্যদের প্রতি সৌজন্য প্রদর্শন করে। খাওয়ার শুরুতে বিসমিল্লাহ বলতে ভুলে গেলে করণীয় সম্পর্কেও রাসূলুল্লাহ ﷺ স্পষ্ট নির্দেশনা দিয়েছেন। আয়িশা (রাঃ) বর্ণনা করেন, তিনি বলেছেন, স্মরণ হলে বলা উচিত, 'বিসমিল্লাহি আওয়ালাহু ওয়া আখিরাহ' — অর্থাৎ আল্লাহর নামে, এই খাবারের শুরু ও শেষ উভয় অংশের জন্য (সুনান আবু দাউদ ৩৭৬৭, আলবানী কর্তৃক সহিহ গ্রেডকৃত)। এই নির্দেশনা দেখায় ইসলাম ভুলে যাওয়ার মতো স্বাভাবিক মানবিক দুর্বলতার জন্যও একটি সহজ সমাধান দিয়েছে, যা ধর্মীয় অনুশাসনকে কঠোর নয় বরং ব্যবহারিক করে তোলে।",
  lessons:["খাওয়ার আগে বিসমিল্লাহ বলা, ডান হাতে খাওয়া ও কাছের অংশ থেকে খাওয়া — এই তিনটি আদব একসাথে শেখানো হয়েছে","শুরুতে বিসমিল্লাহ বলতে ভুলে গেলে স্মরণ হওয়ামাত্র বলার একটি সহজ বিকল্প দেওয়া হয়েছে","খাওয়ার মতো দৈনন্দিন কাজেও আল্লাহর স্মরণ যুক্ত করা সম্ভব ও উৎসাহিত করা হয়েছে","শিশুদের ছোটবেলা থেকেই খাবারের আদব শেখানো রাসূলুল্লাহ ﷺ-এর নিজের অভ্যাস ছিল"],
  practice:["খাওয়া শুরুর আগে সচেতনভাবে বিসমিল্লাহ বলার অভ্যাস গড়ে তুলুন","সম্ভব হলে ডান হাতে খাওয়া ও নিজের কাছের অংশ থেকে খাওয়ার অভ্যাস করুন","বিসমিল্লাহ বলতে ভুলে গেলে স্মরণ হওয়ামাত্র 'বিসমিল্লাহি আওয়ালাহু ওয়া আখিরাহ' বলুন","নিচের 'সম্পর্কিত দোয়া' অংশে হিসনুল মুসলিম থেকে খাবারের সম্পূর্ণ যাচাইকৃত দোয়া দেখুন"],
  relatedDua:"খাবারের",
  sources:[{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"},{label:"hadith-api (fawazahmed0) — সুনান আবু দাউদ",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"daily-leaving-home",catKey:"daily",title:"ঘর থেকে বের হওয়ার আমল",difficulty:"beginner",
  summary:"ঘর থেকে বের হওয়ার সময় নির্দিষ্ট দোয়া পাঠ করলে শয়তান থেকে সুরক্ষা ও আল্লাহর পথনির্দেশনা লাভের প্রতিশ্রুতি হাদিসে পাওয়া যায়। এই নিবন্ধে সুনান আবু দাউদের একটি সহিহ হাদিসের আলোকে এই আমল তুলে ধরা হয়েছে।",
  intro:"ঘর থেকে বের হওয়া একটি প্রতিদিনের সাধারণ মুহূর্ত মনে হলেও রাসূলুল্লাহ ﷺ এই মুহূর্তটিকেও আধ্যাত্মিক সুরক্ষার একটি উপলক্ষ্যে পরিণত করেছেন। এই নিবন্ধে আনাস ইবনে মালিক (রাঃ)-এর বর্ণিত একটি হাদিসের আলোকে এই বিষয়ে আলোচনা করা হয়েছে।",
  hadith:[{collection:"abudawud",number:5095,note:"সুনান আবু দাউদ ৫০৯৫ — আনাস ইবনে মালিক (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, যে ব্যক্তি ঘর থেকে বের হওয়ার সময় বলে, 'বিসমিল্লাহি তাওয়াক্কালতু আলাল্লাহি, ওয়া লা হাওলা ওয়া লা কুওয়াতা ইল্লা বিল্লাহ' (আল্লাহর নামে, আমি আল্লাহর উপর ভরসা করলাম, আল্লাহ ছাড়া কোনো শক্তি ও ক্ষমতা নেই) — তাকে বলা হয়, তুমি পথ পেয়েছ, তোমাকে যথেষ্ট করা হয়েছে এবং তোমাকে সুরক্ষা দেওয়া হয়েছে। তখন শয়তান তার থেকে দূরে সরে যায়। (আলবানী কর্তৃক সহিহ গ্রেডকৃত)"}],
  explanation:"আনাস ইবনে মালিক (রাঃ) বর্ণিত একটি হাদিসে রাসূলুল্লাহ ﷺ ঘর থেকে বের হওয়ার সময়ের একটি বিশেষ দোয়ার ফযীলত উল্লেখ করেছেন। তিনি বলেন, যে ব্যক্তি ঘর থেকে বের হওয়ার সময় বলে, 'আল্লাহর নামে, আমি আল্লাহর উপর ভরসা করলাম, আল্লাহ ছাড়া কোনো শক্তি ও ক্ষমতা নেই' — তার সম্পর্কে ফিরিশতাদের পক্ষ থেকে ঘোষণা করা হয়, 'তুমি পথ পেয়েছ, তোমাকে যথেষ্ট করা হয়েছে এবং তোমাকে সুরক্ষা দেওয়া হয়েছে,' আর তখন শয়তান তার থেকে দূরে সরে যায় (সুনান আবু দাউদ ৫০৯৫, আলবানী কর্তৃক সহিহ গ্রেডকৃত)। এই দোয়ার তিনটি অংশ লক্ষণীয় — প্রথমত, আল্লাহর নামে শুরু করা, যা যেকোনো কাজে বরকতের সূচনা; দ্বিতীয়ত, আল্লাহর উপর ভরসা (তাওয়াক্কুল) প্রকাশ করা, যা মানুষকে অতিরিক্ত দুশ্চিন্তা থেকে মুক্ত রাখে; তৃতীয়ত, নিজের শক্তি ও ক্ষমতার সীমাবদ্ধতা স্বীকার করে সবকিছু আল্লাহর হাতে ন্যস্ত করা। এই দোয়ার প্রতিদানও অত্যন্ত ব্যাপক — পথনির্দেশনা, যথেষ্টতা এবং সুরক্ষা, তিনটি বড় প্রতিশ্রুতি একসাথে দেওয়া হয়েছে। ঘর থেকে বের হয়ে মানুষ কর্মস্থল, বাজার বা অন্য কোথাও যাওয়ার সময় বিভিন্ন প্রকার শারীরিক ও আধ্যাত্মিক ঝুঁকির সম্মুখীন হতে পারে, আর এই সংক্ষিপ্ত দোয়াটি সেই যাত্রার শুরুতে আল্লাহর সুরক্ষা লাভের একটি সহজ মাধ্যম।",
  lessons:["ঘর থেকে বের হওয়ার সময়ের দোয়ায় বিসমিল্লাহ, তাওয়াক্কুল ও নিজের অক্ষমতা স্বীকার — তিনটি উপাদান একত্রিত রয়েছে","এই দোয়া পাঠকারীর জন্য পথনির্দেশনা, যথেষ্টতা ও সুরক্ষার প্রতিশ্রুতি দেওয়া হয়েছে","দোয়াটি পাঠ করলে শয়তান দূরে সরে যায় বলে হাদিসে উল্লেখ করা হয়েছে","দৈনন্দিন সাধারণ মুহূর্তকেও আধ্যাত্মিক সুরক্ষার উপলক্ষ্যে পরিণত করা সম্ভব"],
  practice:["ঘর থেকে বের হওয়ার সময় এই দোয়াটি পাঠ করার অভ্যাস গড়ে তুলুন","দোয়াটি মুখস্থ করে এর অর্থ অনুধাবন করুন, যাতে তা যান্ত্রিক পাঠ না হয়ে সচেতন ভরসার প্রকাশ হয়","সন্তানদেরও ছোটবেলা থেকে এই দোয়া শেখান, যাতে তারা প্রতিদিনের যাত্রায় আল্লাহর স্মরণে অভ্যস্ত হয়"],
  sources:[{label:"hadith-api (fawazahmed0) — সুনান আবু দাউদ",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"daily-times-of-distress",catKey:"daily",title:"বিপদের সময় করণীয়",difficulty:"beginner",
  summary:"বিপদ বা কষ্টের মুহূর্তে ধৈর্য ধারণ ও নির্দিষ্ট দোয়া পাঠের মাধ্যমে ইসলাম মুমিনদের মানসিক প্রশান্তির পথ দেখিয়েছে। এই নিবন্ধে কুরআন ও সহিহ বুখারির আলোকে বিপদের সময় করণীয় তুলে ধরা হয়েছে।",
  intro:"জীবনে বিপদ-আপদ অনিবার্য, আর ইসলাম এই কঠিন মুহূর্তগুলো মোকাবিলার জন্য সুনির্দিষ্ট আধ্যাত্মিক দিকনির্দেশনা দিয়েছে। এই নিবন্ধে কুরআনের দুটি আয়াত ও একটি হাদিসের আলোকে এই বিষয়ে আলোচনা করা হয়েছে।",
  quran:[{surah:2,ayah:156}],
  quranNote:"সূরা আল-বাকারা ২:১৫৬ — 'যারা তাদের উপর কোনো বিপদ আসলে বলে, নিশ্চয় আমরা আল্লাহরই এবং নিশ্চয় আমরা তাঁরই কাছে প্রত্যাবর্তনকারী।'",
  quran2:[{surah:3,ayah:173}],
  quran2Note:"সূরা আলে ইমরান ৩:১৭৩ — 'আল্লাহই আমাদের জন্য যথেষ্ট এবং তিনিই উত্তম কর্মবিধায়ক' — শত্রুবাহিনীর ভয়ের মুখে মুমিনদের এই দৃঢ় ঘোষণা কুরআনে উল্লেখিত হয়েছে।",
  hadith:[{collection:"bukhari",number:6345,note:"সহিহ আল-বুখারি ৬৩৪৫ — ইবনে আব্বাস (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বিপদের সময় বলতেন, 'লা ইলাহা ইল্লাল্লাহুল আযীমুল হালীম, লা ইলাহা ইল্লাল্লাহু রাব্বুল আরশিল আযীম, লা ইলাহা ইল্লাল্লাহু রাব্বুস সামাওয়াতি ওয়া রাব্বুল আরদ্বি ওয়া রাব্বুল আরশিল কারীম' (আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি মহান ও সহনশীল; আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি মহান আরশের প্রতিপালক; আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি আসমান, জমিন ও মহান আরশের প্রতিপালক)।"}],
  explanation:"বিপদ ও কষ্টের মুহূর্তে আল্লাহর প্রতি সম্পূর্ণ নির্ভরতা প্রকাশ করা কুরআনের একটি মৌলিক শিক্ষা। আল্লাহ বলেন, যারা বিপদে পড়লে বলে, 'নিশ্চয় আমরা আল্লাহরই এবং নিশ্চয় আমরা তাঁরই কাছে প্রত্যাবর্তনকারী' (সূরা আল-বাকারা ২:১৫৬) — এই ঘোষণা একজন মুমিনকে স্মরণ করিয়ে দেয় যে সবকিছুই আল্লাহর মালিকানাধীন এবং একদিন তাঁরই কাছে ফিরে যেতে হবে, যা বিপদের মুহূর্তে মানসিক প্রশান্তি এনে দেয়। আরেকটি প্রাসঙ্গিক ঘটনায়, শত্রুবাহিনীর বিশাল উপস্থিতির খবরে ভীত না হয়ে মুমিনরা দৃঢ়ভাবে ঘোষণা করেছিলেন, 'আল্লাহই আমাদের জন্য যথেষ্ট এবং তিনিই উত্তম কর্মবিধায়ক' (সূরা আলে ইমরান ৩:১৭৩), যা বিপদের সম্মুখীন হয়েও আল্লাহর উপর আস্থা রাখার একটি চমৎকার দৃষ্টান্ত। রাসূলুল্লাহ ﷺ নিজেও বিপদের সময় একটি নির্দিষ্ট দোয়া পাঠ করতেন। ইবনে আব্বাস (রাঃ) বর্ণনা করেন, তিনি বলতেন, 'আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি মহান ও সহনশীল; আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি মহান আরশের প্রতিপালক; আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি আসমান, জমিন ও মহান আরশের প্রতিপালক' (সহিহ আল-বুখারি ৬৩৪৫)। এই দোয়ায় বারবার আল্লাহর একত্ব ও তাঁর সর্বময় ক্ষমতার কথা স্মরণ করা হয়েছে, যা বিপদের মুহূর্তে মানুষের মনে আল্লাহর মহত্ত্বের প্রতি গভীর আস্থা তৈরি করে।",
  lessons:["বিপদে পড়লে 'ইন্না লিল্লাহি ওয়া ইন্না ইলাইহি রাজিউন' বলা কুরআনি নির্দেশনা","আল্লাহর উপর সম্পূর্ণ নির্ভরতা ('হাসবুনাল্লাহু ওয়া নি'মাল ওয়াকীল') বিপদের সময় মানসিক শক্তি জোগায়","রাসূলুল্লাহ ﷺ বিপদের সময় আল্লাহর একত্ব ও মহত্ত্ব স্মরণকারী একটি নির্দিষ্ট দোয়া পাঠ করতেন","বিপদ মোকাবিলায় ধৈর্য ও আল্লাহর প্রতি নির্ভরতা ইসলামি জীবনদর্শনের একটি কেন্দ্রীয় দিক"],
  practice:["বিপদ বা কষ্টের মুহূর্তে 'ইন্না লিল্লাহি ওয়া ইন্না ইলাইহি রাজিউন' বলার অভ্যাস গড়ে তুলুন","কঠিন পরিস্থিতিতে 'হাসবুনাল্লাহু ওয়া নি'মাল ওয়াকীল' পাঠ করে আল্লাহর উপর ভরসা রাখুন","ইবনে আব্বাস (রাঃ)-এর বর্ণিত বিপদের দোয়াটি মুখস্থ করুন এবং প্রয়োজনের সময় পাঠ করুন","নিচের 'সম্পর্কিত দোয়া' অংশে হিসনুল মুসলিম থেকে বিপদ-সংক্রান্ত সম্পূর্ণ যাচাইকৃত দোয়াসমূহ দেখুন"],
  relatedDua:"বিপদের",
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"dhikr-istighfar",catKey:"dhikr",title:"ইস্তিগফারের ফযীলত",difficulty:"beginner",
  summary:"রাসূলুল্লাহ ﷺ নিষ্পাপ হওয়া সত্ত্বেও প্রতিদিন সত্তরের অধিকবার ইস্তিগফার (ক্ষমা প্রার্থনা) করতেন। কুরআনে নূহ (আঃ) তাঁর সম্প্রদায়কে ইস্তিগফারের মাধ্যমে বৃষ্টি, সম্পদ ও সন্তানের প্রতিশ্রুতি দিয়েছিলেন। এই নিবন্ধে কুরআন ও সহিহ বুখারির আলোকে ইস্তিগফারের ফযীলত তুলে ধরা হয়েছে।",
  intro:"ইস্তিগফার শুধু পাপের জন্য অনুশোচনা নয়, বরং আল্লাহর সাথে সম্পর্ক নবায়নের একটি নিয়মিত আধ্যাত্মিক অভ্যাস। এই নিবন্ধে কুরআন ও হাদিসের আলোকে এই বিষয়ে আলোচনা করা হয়েছে।",
  quran:[{surah:71,ayah:10},{surah:71,ayah:11},{surah:71,ayah:12}],
  quranNote:"সূরা নূহ ৭১:১০-১২ — নূহ (আঃ) তাঁর সম্প্রদায়কে বলেন, 'তোমরা তোমাদের প্রতিপালকের কাছে ক্ষমা প্রার্থনা কর, নিশ্চয় তিনি অত্যন্ত ক্ষমাশীল। তিনি তোমাদের উপর প্রচুর বৃষ্টি বর্ষণ করবেন। আর তিনি তোমাদের ধন-সম্পদ ও সন্তান-সন্ততি দিয়ে সাহায্য করবেন এবং তোমাদের জন্য উদ্যান স্থাপন করবেন ও নদীপ্রবাহ দেবেন।'",
  hadith:[{collection:"bukhari",number:6307,note:"সহিহ আল-বুখারি ৬৩০৭ — আবু হুরায়রা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, আল্লাহর কসম, আমি দিনে সত্তরবারের অধিক আল্লাহর কাছে ক্ষমা প্রার্থনা করি ও তাঁর দিকে ফিরে আসি (তওবা করি)।"}],
  explanation:"কুরআনে নূহ (আঃ)-এর দাওয়াতি জীবনের একটি গুরুত্বপূর্ণ অংশ ছিল তাঁর সম্প্রদায়কে ইস্তিগফারের প্রতি আহ্বান জানানো। তিনি বলেন, 'তোমরা তোমাদের প্রতিপালকের কাছে ক্ষমা প্রার্থনা কর, নিশ্চয় তিনি অত্যন্ত ক্ষমাশীল। তিনি তোমাদের উপর প্রচুর বৃষ্টি বর্ষণ করবেন। আর তিনি তোমাদের ধন-সম্পদ ও সন্তান-সন্ততি দিয়ে সাহায্য করবেন এবং তোমাদের জন্য উদ্যান স্থাপন করবেন ও নদীপ্রবাহ দেবেন' (সূরা নূহ ৭১:১০-১২)। এই আয়াতগুলো দেখায় ইস্তিগফার শুধু আধ্যাত্মিক পবিত্রতাই আনে না, বরং জাগতিক কল্যাণেরও একটি মাধ্যম হতে পারে — বৃষ্টি, সম্পদ ও সন্তান-সন্ততির প্রাচুর্য এই আয়াতে প্রতিশ্রুত হয়েছে। রাসূলুল্লাহ ﷺ, যিনি নিষ্পাপ (মাসুম) ছিলেন এবং তাঁর অতীত-ভবিষ্যৎ সকল পাপ ক্ষমা করে দেওয়া হয়েছিল বলে কুরআনে উল্লেখ আছে, তিনি নিজেও নিয়মিত ইস্তিগফার করতেন। আবু হুরায়রা (রাঃ) বর্ণনা করেন, তিনি বলেছেন, 'আল্লাহর কসম, আমি দিনে সত্তরবারের অধিক আল্লাহর কাছে ক্ষমা প্রার্থনা করি ও তাঁর দিকে ফিরে আসি' (সহিহ আল-বুখারি ৬৩০৭)। এই হাদিস প্রমাণ করে ইস্তিগফার শুধু পাপীদের জন্য নয়, বরং প্রতিটি মুমিনের জন্য একটি নিয়মিত আধ্যাত্মিক অভ্যাস হওয়া উচিত — এটি আল্লাহর প্রতি বিনম্রতা, কৃতজ্ঞতা ও নিরন্তর সম্পর্ক নবায়নের একটি মাধ্যম।",
  lessons:["ইস্তিগফার শুধু আধ্যাত্মিক পবিত্রতা নয়, জাগতিক কল্যাণেরও একটি মাধ্যম হতে পারে বলে কুরআনে ইঙ্গিত রয়েছে","রাসূলুল্লাহ ﷺ নিষ্পাপ হওয়া সত্ত্বেও দিনে সত্তরের অধিকবার ইস্তিগফার করতেন — এটি একটি অনুকরণীয় অভ্যাস","ইস্তিগফার নিয়মিত অভ্যাস হওয়া উচিত, শুধু বড় পাপের পরের প্রতিক্রিয়া নয়","নূহ (আঃ) তাঁর দাওয়াতে ইস্তিগফারকে একটি কেন্দ্রীয় বার্তা হিসেবে উপস্থাপন করেছিলেন"],
  practice:["প্রতিদিন নিয়মিতভাবে 'আস্তাগফিরুল্লাহ' পাঠের অভ্যাস গড়ে তুলুন","দিনের যেকোনো মুহূর্তে ভুল বা গাফিলতি অনুভব করলে সাথে সাথে ইস্তিগফার করুন","ইস্তিগফারকে শুধু মুখের কথা নয়, বরং প্রকৃত অনুশোচনা ও ভবিষ্যতে সংশোধনের সংকল্পের সাথে যুক্ত করুন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"dhikr-durud",catKey:"dhikr",title:"দরুদ পাঠের গুরুত্ব",difficulty:"beginner",
  summary:"আল্লাহ ও তাঁর ফিরিশতাগণ রাসূলুল্লাহ ﷺ-এর প্রতি দরুদ (রহমতের দোয়া) পাঠান, আর কুরআনে মুমিনদেরও তা পাঠাতে নির্দেশ দেওয়া হয়েছে। এই নিবন্ধে কুরআন ও সহিহ বুখারির আলোকে দরুদ পাঠের গুরুত্ব তুলে ধরা হয়েছে।",
  intro:"দরুদ পাঠ একজন মুসলিমের জন্য রাসূলুল্লাহ ﷺ-এর প্রতি ভালোবাসা প্রকাশের একটি সরাসরি মাধ্যম, যার নির্দেশ স্বয়ং আল্লাহ কুরআনে দিয়েছেন। এই নিবন্ধে এই বিষয়ে আলোচনা করা হয়েছে।",
  quran:[{surah:33,ayah:56}],
  quranNote:"সূরা আল-আহযাব ৩৩:৫৬ — 'নিশ্চয় আল্লাহ ও তাঁর ফিরিশতাগণ নবীর প্রতি দরুদ (রহমত) পাঠান। হে ঈমানদারগণ, তোমরাও তাঁর প্রতি দরুদ পাঠাও এবং যথাযথভাবে সালাম পাঠাও।'",
  hadith:[{collection:"tirmidhi",number:485,note:"জামে তিরমিযি ৪৮৫ — আবু হুরায়রা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, যে ব্যক্তি আমার প্রতি একবার দরুদ পাঠায়, আল্লাহ তার উপর দশটি রহমত বর্ষণ করেন। (সহিহ)"}],
  explanation:"সূরা আল-আহযাবের একটি অত্যন্ত তাৎপর্যপূর্ণ আয়াতে আল্লাহ জানিয়ে দেন যে তিনি নিজে এবং তাঁর ফিরিশতাগণ রাসূলুল্লাহ ﷺ-এর প্রতি দরুদ (রহমত) পাঠান, আর তারপর মুমিনদেরও একই কাজ করার নির্দেশ দেন — 'নিশ্চয় আল্লাহ ও তাঁর ফিরিশতাগণ নবীর প্রতি দরুদ পাঠান। হে ঈমানদারগণ, তোমরাও তাঁর প্রতি দরুদ পাঠাও' (সূরা আল-আহযাব ৩৩:৫৬)। এই আয়াতের গঠন অত্যন্ত তাৎপর্যপূর্ণ — যেখানে স্বয়ং আল্লাহ ও তাঁর ফিরিশতাগণ এই কাজে নিয়োজিত, সেখানে মুমিনদেরও তাতে অংশগ্রহণের আহ্বান জানানো হয়েছে, যা দরুদ পাঠের গুরুত্ব ও মর্যাদা অসাধারণভাবে তুলে ধরে। দরুদ পাঠের প্রতিদান সম্পর্কে রাসূলুল্লাহ ﷺ নিজে একটি সুস্পষ্ট প্রতিশ্রুতি দিয়েছেন। আবু হুরায়রা (রাঃ) বর্ণনা করেন, তিনি বলেছেন, 'যে ব্যক্তি আমার প্রতি একবার দরুদ পাঠায়, আল্লাহ তার উপর দশটি রহমত বর্ষণ করেন' (জামে তিরমিযি ৪৮৫, সহিহ)। এই হাদিস দেখায় দরুদ পাঠের প্রতিদান কতটা প্রাচুর্যপূর্ণ — একবারের প্রতিদান দশগুণ। দরুদ পাঠ শুধু একটি মৌখিক অভ্যাস নয়, বরং এটি রাসূলুল্লাহ ﷺ-এর প্রতি ভালোবাসা, কৃতজ্ঞতা ও তাঁর শিক্ষার প্রতি আনুগত্যের একটি প্রতীকী প্রকাশ।",
  lessons:["আল্লাহ ও তাঁর ফিরিশতাগণ নিজেরাই রাসূলুল্লাহ ﷺ-এর প্রতি দরুদ পাঠান, যা এই আমলের অসাধারণ মর্যাদা নির্দেশ করে","একবার দরুদ পাঠের প্রতিদানে আল্লাহ দশগুণ রহমত বর্ষণ করেন বলে হাদিসে প্রতিশ্রুতি দেওয়া হয়েছে","দরুদ পাঠ রাসূলুল্লাহ ﷺ-এর প্রতি ভালোবাসা প্রকাশের একটি সরাসরি ও সহজ মাধ্যম","কুরআনে দরুদ পাঠের নির্দেশ সরাসরি আল্লাহর পক্ষ থেকে এসেছে, যা এর গুরুত্বকে আরও জোরালো করে"],
  practice:["প্রতিদিন নিয়মিতভাবে দরুদ পাঠের অভ্যাস গড়ে তুলুন, বিশেষত জুমার দিনে বেশি বেশি","রাসূলুল্লাহ ﷺ-এর নাম উচ্চারিত বা লিখিত হলে দরুদ পাঠ করুন","দোয়ার শুরুতে ও শেষে দরুদ পাঠ করার অভ্যাস গড়ে তুলুন, যা দোয়া কবুলের একটি উপায় বলে বিবেচিত"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — জামে তিরমিযি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"dhikr-tasbih",catKey:"dhikr",title:"তাসবিহ ও তার ফযীলত",difficulty:"beginner",
  summary:"রাসূলুল্লাহ ﷺ বলেছেন, দুটি বাক্য জিহ্বায় হালকা, মিযানের পাল্লায় ভারী এবং দয়াময় আল্লাহর কাছে অত্যন্ত প্রিয় — 'সুবহানাল্লাহি ওয়া বিহামদিহি, সুবহানাল্লাহিল আযীম'। এই নিবন্ধে সহিহ বুখারির আলোকে তাসবিহের ফযীলত তুলে ধরা হয়েছে।",
  intro:"তাসবিহ বা আল্লাহর পবিত্রতা ঘোষণা করা এমন একটি আমল যা সহজ হলেও এর প্রতিদান অত্যন্ত বিশাল। এই নিবন্ধে সহিহ বুখারির দুটি হাদিসের আলোকে এই বিষয়ে আলোচনা করা হয়েছে।",
  hadith:[{collection:"bukhari",number:6405,note:"সহিহ আল-বুখারি ৬৪০৫ — আবু হুরায়রা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, যে ব্যক্তি দিনে একশতবার 'সুবহানাল্লাহি ওয়া বিহামদিহি' (আল্লাহর পবিত্রতা ঘোষণা করছি, তাঁর প্রশংসাসহ) বলে, তার গুনাহ মাফ করে দেওয়া হয়, যদিও তা সমুদ্রের ফেনার সমান হয়।"},{collection:"bukhari",number:6406,note:"সহিহ আল-বুখারি ৬৪০৬ — আবু হুরায়রা (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, দুটি বাক্য জিহ্বায় হালকা, মিযানের পাল্লায় ভারী এবং দয়াময় আল্লাহর কাছে অত্যন্ত প্রিয় — 'সুবহানাল্লাহি ওয়া বিহামদিহি, সুবহানাল্লাহিল আযীম' (আল্লাহর পবিত্রতা ঘোষণা করছি, তাঁর প্রশংসাসহ; আল্লাহ মহান, তাঁর পবিত্রতা ঘোষণা করছি)।"}],
  explanation:"তাসবিহ পাঠের প্রতিদান সম্পর্কে রাসূলুল্লাহ ﷺ দুটি গুরুত্বপূর্ণ হাদিসে অত্যন্ত উৎসাহব্যঞ্জক প্রতিশ্রুতি দিয়েছেন। প্রথমটিতে তিনি বলেন, 'যে ব্যক্তি দিনে একশতবার সুবহানাল্লাহি ওয়া বিহামদিহি বলে, তার গুনাহ মাফ করে দেওয়া হয়, যদিও তা সমুদ্রের ফেনার সমান হয়' (সহিহ আল-বুখারি ৬৪০৫)। এই হাদিসে তাসবিহের মাধ্যমে গুনাহ মাফের একটি অত্যন্ত ব্যাপক প্রতিশ্রুতি দেওয়া হয়েছে — সমুদ্রের ফেনার উপমা ব্যবহার করে বোঝানো হয়েছে যে গুনাহের পরিমাণ যতই বিপুল হোক না কেন, নিয়মিত এই তাসবিহ পাঠে তা ক্ষমা করে দেওয়া হতে পারে। দ্বিতীয় হাদিসে রাসূলুল্লাহ ﷺ তাসবিহের একটি ভিন্ন মাত্রার গুরুত্ব তুলে ধরেন — 'দুটি বাক্য জিহ্বায় হালকা, মিযানের পাল্লায় ভারী এবং দয়াময় আল্লাহর কাছে অত্যন্ত প্রিয় — সুবহানাল্লাহি ওয়া বিহামদিহি, সুবহানাল্লাহিল আযীম' (সহিহ আল-বুখারি ৬৪০৬)। এই হাদিসের একটি চমৎকার দিক হলো এটি উচ্চারণের সহজতা এবং প্রতিদানের বিশালতার মধ্যে একটি বৈপরীত্য তুলে ধরে — মাত্র কয়েকটি শব্দ উচ্চারণ করা অত্যন্ত সহজ, অথচ কিয়ামতের দিন মিযানের পাল্লায় তার ওজন হবে অত্যন্ত ভারী। এই দুই হাদিস একসাথে তাসবিহকে একজন মুমিনের দৈনন্দিন জীবনে সহজলভ্য অথচ অত্যন্ত মূল্যবান একটি আমল হিসেবে উপস্থাপন করে।",
  lessons:["দিনে একশতবার 'সুবহানাল্লাহি ওয়া বিহামদিহি' পাঠে বিপুল গুনাহও মাফ হতে পারে বলে হাদিসে প্রতিশ্রুতি দেওয়া হয়েছে","তাসবিহের বাক্যগুলো উচ্চারণে সহজ হলেও কিয়ামতের দিন মিযানের পাল্লায় তা অত্যন্ত ভারী হবে","এই আমল আল্লাহর কাছে অত্যন্ত প্রিয় বলে হাদিসে স্পষ্টভাবে উল্লেখ করা হয়েছে","সহজ ও স্বল্প সময়ের আমলও যথেষ্ট আন্তরিকতা ও নিয়মিততার সাথে করলে বিশাল প্রতিদান বয়ে আনতে পারে"],
  practice:["প্রতিদিন নিয়মিতভাবে 'সুবহানাল্লাহি ওয়া বিহামদিহি' একশতবার পাঠের অভ্যাস গড়ে তুলুন","অবসর সময়ে বা অপেক্ষার মুহূর্তগুলোতে তাসবিহ পাঠ করে সময়কে কাজে লাগান","তাসবিহ গণনার জন্য নিচের ডিজিটাল তাসবিহ টুল ব্যবহার করতে পারেন"],
  sources:[{label:"hadith-api (fawazahmed0) — সহিহ আল-বুখারি",url:"https://github.com/fawazahmed0/hadith-api"}]
 },
 {id:"dhikr-rizq-dua",catKey:"dhikr",title:"রিজিকের জন্য দোয়া",difficulty:"beginner",
  summary:"আল্লাহভীতি ও তাঁর উপর ভরসা রিজিকের প্রশস্ততার একটি কুরআনি প্রতিশ্রুতি। রাসূলুল্লাহ ﷺ বলেছেন, প্রকৃত তাওয়াক্কুল থাকলে আল্লাহ পাখির মতো রিজিক দান করবেন। এই নিবন্ধে কুরআন ও জামে তিরমিযির আলোকে রিজিকের জন্য দোয়া ও প্রচেষ্টার সঠিক দৃষ্টিভঙ্গি তুলে ধরা হয়েছে।",
  intro:"সামাজিক মাধ্যমে প্রায়ই অসত্যায়িত বা ভিত্তিহীন 'বিশেষ রিজিকের দোয়া' প্রচারিত হতে দেখা যায়। এই নিবন্ধে শুধুমাত্র কুরআন ও সহিহ সূত্রে প্রমাণিত বিষয়ের উপর ভিত্তি করে রিজিক সম্পর্কে ইসলামি দৃষ্টিভঙ্গি তুলে ধরা হয়েছে।",
  quran:[{surah:65,ayah:2},{surah:65,ayah:3}],
  quranNote:"সূরা আত-তালাক ৬৫:২-৩ — 'আর যে আল্লাহকে ভয় করে, তিনি তার জন্য উত্তরণের পথ করে দেন এবং তাকে জীবিকা দান করেন এমন উৎস থেকে যা সে কল্পনাও করে না। আর যে আল্লাহর উপর ভরসা করে, তাঁর জন্য তিনিই যথেষ্ট। নিশ্চয় আল্লাহ তাঁর কাজ সম্পন্নকারী। আল্লাহ প্রতিটি বস্তুর জন্য একটি পরিমাণ নির্ধারণ করে রেখেছেন।'",
  hadith:[{collection:"tirmidhi",number:2344,note:"জামে তিরমিযি ২৩৪৪ — উমার ইবনুল খাত্তাব (রাঃ) বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, তোমরা যদি আল্লাহর উপর যথাযথভাবে ভরসা করতে, তাহলে তিনি তোমাদের এমনভাবে রিজিক দিতেন যেমন তিনি পাখিকে রিজিক দেন — তারা সকালে খালি পেটে বের হয় এবং সন্ধ্যায় ভরা পেটে ফিরে আসে। (হাসান সহিহ)"}],
  explanation:"রিজিক নিয়ে দুশ্চিন্তা মানুষের একটি স্বাভাবিক অনুভূতি হলেও কুরআন এই বিষয়ে একটি নির্দিষ্ট ও প্রশান্তিদায়ক দৃষ্টিভঙ্গি প্রদান করে। আল্লাহ বলেন, 'যে আল্লাহকে ভয় করে, তিনি তার জন্য উত্তরণের পথ করে দেন এবং তাকে জীবিকা দান করেন এমন উৎস থেকে যা সে কল্পনাও করে না' (সূরা আত-তালাক ৬৫:২-৩)। এই আয়াতে রিজিক প্রাপ্তির মূল শর্ত হিসেবে তাকওয়া (আল্লাহভীতি) ও তাওয়াক্কুল (ভরসা)-কে উপস্থাপন করা হয়েছে, নির্দিষ্ট কোনো জাদুমন্ত্র বা বিশেষ প্রথাকে নয়। রাসূলুল্লাহ ﷺ এই আয়াতের মর্মার্থ একটি সহজবোধ্য উপমার মাধ্যমে ব্যাখ্যা করেছেন। উমার ইবনুল খাত্তাব (রাঃ) বর্ণনা করেন, তিনি বলেছেন, 'তোমরা যদি আল্লাহর উপর যথাযথভাবে ভরসা করতে, তাহলে তিনি তোমাদের এমনভাবে রিজিক দিতেন যেমন তিনি পাখিকে রিজিক দেন — তারা সকালে খালি পেটে বের হয় এবং সন্ধ্যায় ভরা পেটে ফিরে আসে' (জামে তিরমিযি ২৩৪৪, হাসান সহিহ)। লক্ষণীয় যে এই হাদিসে পাখিরা ঘরে বসে থাকে না, বরং সকালে বের হয় — অর্থাৎ তাওয়াক্কুলের অর্থ প্রচেষ্টা পরিত্যাগ করা নয়, বরং যথাযথ প্রচেষ্টার সাথে ফলাফল সম্পূর্ণভাবে আল্লাহর উপর ছেড়ে দেওয়া। উল্লেখযোগ্য যে, সামাজিক মাধ্যমে প্রচলিত অনেক তথাকথিত 'বিশেষ রিজিকের দোয়া' বা আমল প্রকৃতপক্ষে কোনো সহিহ হাদিস-সূত্রে প্রমাণিত নয়; রিজিক বৃদ্ধির জন্য কুরআন ও সহিহ হাদিসে প্রমাণিত পথ হলো তাকওয়া, তাওয়াক্কুল, ইস্তিগফার (যেমন সূরা নূহে উল্লেখিত) এবং বৈধ পন্থায় যথাযথ প্রচেষ্টা।",
  lessons:["রিজিক প্রাপ্তির কুরআনি শর্ত হলো তাকওয়া ও তাওয়াক্কুল, কোনো নির্দিষ্ট জাদুমন্ত্র নয়","পাখির উপমা দেখায় তাওয়াক্কুলের অর্থ প্রচেষ্টা ত্যাগ করা নয়, বরং প্রচেষ্টার পর ফলাফল আল্লাহর উপর ছেড়ে দেওয়া","আল্লাহ কখনো কখনো এমন উৎস থেকে রিজিক দান করেন যা মানুষ কল্পনাও করতে পারে না","সামাজিক মাধ্যমে প্রচলিত ভিত্তিহীন 'বিশেষ রিজিকের দোয়া' থেকে সতর্ক থাকা এবং শুধু সহিহ সূত্রনির্ভর আমল অনুসরণ করা জরুরি"],
  practice:["হালাল উপার্জনের জন্য যথাযথ পরিশ্রম ও প্রচেষ্টা চালিয়ে যান, শুধু দোয়ার উপর নির্ভর না করে","নিয়মিত ইস্তিগফার করুন, কেননা কুরআনে এটিও রিজিক বৃদ্ধির একটি কারণ হিসেবে উল্লেখিত হয়েছে","কোনো 'বিশেষ রিজিকের আমল' শেয়ার বা অনুসরণের আগে তা সহিহ হাদিস-সূত্রে প্রমাণিত কিনা যাচাই করুন"],
  sources:[{label:"Al Quran Cloud API — Arabic (Quran Uthmani), Saheeh International (EN), মুহিউদ্দীন খান (BN)",url:"https://alquran.cloud/api"},{label:"hadith-api (fawazahmed0) — জামে তিরমিযি",url:"https://github.com/fawazahmed0/hadith-api"}]
 }
];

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
async function renderReader(){
  const pane=document.getElementById('readerPane');
  const myToken=++readerToken;
  const surah=currentSurah;
  pane.innerHTML=`
    <div class="reader-head">
      <div>
        <div class="eyebrow" style="margin-bottom:6px;">${t('type_quran')} ${surah.n} • ${LMap(I18N_SURAH_TAG,surah.tag)}</div>
        <h3>${surahDisplayName(surah)} <span style="color:var(--text-faint);font-weight:400;font-size:1rem;">(${surahSecondaryName(surah)})</span></h3>
      </div>
    </div>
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
    <div class="reader-head">
      <div>
        <div class="eyebrow" style="margin-bottom:6px;">${t('type_quran')} ${surah.n} • ${LMap(I18N_SURAH_TAG,surah.tag)}</div>
        <h3>${surahDisplayName(surah)} <span style="color:var(--text-faint);font-weight:400;font-size:1rem;">(${surahSecondaryName(surah)})</span></h3>
      </div>
      <div class="progress-ring-wrap">
        <span class="demo-tag" style="background:rgba(27,127,99,.18);color:var(--gold-300);border-color:rgba(27,127,99,.35);"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M5 13 10 18 19 7'/></svg> ${t('verified_source_tag')}</span>
      </div>
    </div>
    <div class="section-sub" style="margin-bottom:20px;font-size:.82rem;">${t('quran_source_line')}</div>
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
let duaFilter=DUA_CATS[0];
function renderDuaPills(){
  const wrap=document.getElementById('duaPills');
  wrap.innerHTML=DUA_CATS.map(c=>`<button class="pill ${duaFilter===c?'active':''}" data-c="${c}">${LMap(I18N_DUA_CATS,c)}</button>`).join('');
  wrap.querySelectorAll('.pill').forEach(p=>p.addEventListener('click',()=>{duaFilter=p.dataset.c;renderDuaPills();renderDuaGrid();}));
}
let duaGridToken=0;
async function renderDuaGrid(){
  const grid=document.getElementById('duaGrid');
  const myToken=++duaGridToken;
  grid.innerHTML=`<div style="grid-column:1/-1;text-align:center;padding:30px 0;color:var(--text-faint);">${t('dua_loading')}</div>`;
  let items;
  try{
    items=await fetchDuas(duaFilter);
  }catch(e){
    if(myToken!==duaGridToken) return;
    grid.innerHTML=`<div style="grid-column:1/-1;text-align:center;padding:30px 0;color:var(--text-faint);"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 4 21 19H3Z'/><path d='M12 10v4M12 16.5v.1'/></svg> ${t('dua_load_fail')} <button class="btn btn-outline" onclick="renderDuaGrid()">${t('retry')}</button></div>`;
    return;
  }
  if(myToken!==duaGridToken) return;
  grid.innerHTML=items.map((d,i)=>{
    const id='dua-'+duaFilter+'-'+i;
    return `<div class="glass h-card">
      <div class="h-card-top"><span class="h-cat">${LMap(I18N_DUA_CATS,d.cat)}</span><span class="demo-tag" style="background:rgba(27,127,99,.18);color:var(--gold-300);border-color:rgba(27,127,99,.35);"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M5 13 10 18 19 7'/></svg> ${t('verified_set_tag')}</span></div>
      <div class="h-arabic arabic">${d.ar}</div>
      ${d.translit?`<div class="h-bn" style="font-style:italic;color:var(--text-faint);font-size:.85rem;">${d.translit}</div>`:''}
      <div class="h-en">${d.en}${d.repeatCount?` <em style="color:var(--text-faint);">(${d.repeatCount} ${t('times_suffix')})</em>`:''}</div>
      <div class="h-source"><span>${t('source_label')}: ${d.source||'Hisn al-Muslim'}${d.virtue?' — '+d.virtue:''}</span>
        <div class="h-actions">
          <button class="${isBookmarked(id)?'saved':''}" aria-label="Bookmark" onclick="toggleBookmark('${id}');this.classList.toggle('saved');showToast(t('bookmark_updated'))"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M6 4h12v16l-6-4-6 4Z'/></svg></button>
          <button data-ar="${encodeURIComponent(d.ar)}" data-en="${encodeURIComponent(d.en)}" onclick="copyDua(this)" aria-label="Copy"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><rect x='8' y='8' width='11' height='11' rx='1.5'/><path d='M5 16V5a1 1 0 0 1 1-1h11'/></svg></button>
        </div>
      </div>
    </div>`;
  }).join('') || `<div class="search-empty">${t('no_dua_yet')}</div>`;
}
function copyDua(btn){
  const ar=decodeURIComponent(btn.dataset.ar), en=decodeURIComponent(btn.dataset.en);
  navigator.clipboard&&navigator.clipboard.writeText(ar+"\n\n"+en+"\n\nSource: Hisn al-Muslim — Land of Islam").then(()=>showToast(t('copied')));
}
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
          ${a.relatedDua?`<span class="k-related-chip" onclick="duaFilter='${a.relatedDua}';renderDuaPills();renderDuaGrid();LOIPages.show('#dua');"><svg class='li-ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M7 11c-.5-2.8-.3-5.2.2-7 .2-.6.9-.6 1.1 0 .5 1.6.7 3.6.6 5.4'/><path d='M4.7 12.3c-.9-2.4-1.2-4.5-1-6.1.1-.6.9-.6 1.1 0 .8 1.5 1.4 3.2 1.6 4.9'/><path d='M9.3 10.2c.1-1.8.4-3.3.9-4.2.3-.5.9-.5 1.1 0 .4.9.7 2.3 .8 4.1'/><path d='M3.8 13.8c3.6-1.3 5.4-.5 6.1 2 .4 1.7-.3 3.4-1.6 4.5'/><path d='M17 11c.5-2.8.3-5.2-.2-7-.2-.6-.9-.6-1.1 0-.5 1.6-.7 3.6-.6 5.4'/><path d='M19.3 12.3c.9-2.4 1.2-4.5 1-6.1-.1-.6-.9-.6-1.1 0-.8 1.5-1.4 3.2-1.6 4.9'/><path d='M14.7 10.2c-.1-1.8-.4-3.3-.9-4.2-.3-.5-.9-.5-1.1 0-.4.9-.7 2.3 .8 4.1'/><path d='M20.2 13.8c-3.6-1.3-5.4-.5-6.1 2-.4 1.7.3 3.4 1.6 4.5'/></svg> ${t('ka_related_dua')} (${LMap(I18N_DUA_CATS,a.relatedDua)})</span>`:''}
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
  DUA_CATS.forEach(c=>idx.push({type:t('type_dua'),title:LMap(I18N_DUA_CATS,c)+' '+t('type_dua'),sub:t('verified_dua_from'),target:'#dua',action:()=>{duaFilter=c;renderDuaPills();renderDuaGrid();}}));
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
