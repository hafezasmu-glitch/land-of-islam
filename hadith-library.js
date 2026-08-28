/* ============================================================
   LAND OF ISLAM — HADITH LIBRARY UPGRADE
   hadith-library.js

   Added without modifying the existing Quran/Dua/History/Prophets/
   Knowledge/Quiz/Tasbih/99-Names/search/bookmark/PWA architecture.
   This file only ADDS a comprehensive Hadith Library experience on
   top of the site's existing Hadith infrastructure:

     - Reuses the EXISTING window.fetchHadith(ref) for every single-
       hadith lookup (Reader, Hadith of the Day) — same IndexedDB-
       first + network-fallback logic, same "hadith-{collection}-
       {number}" record id, same source (hadith-api / fawazahmed0).
       This file adds no second network/parsing path for a single
       hadith.
     - Reuses the EXISTING unified bookmark system (window.toggleBookmark
       / window.isBookmarked, backed by localStorage 'loi_bookmarks').
       No second bookmark store is created.
     - Reuses the EXISTING offline-db.js IndexedDB wrapper
       (window.LOIOfflineDB), including the "hadith" store's existing
       id scheme (so a bulk collection download and a single curated
       fetchHadith() call can never disagree about where a given
       hadith lives) and the new hadithMeta store added for this
       upgrade.
     - Reuses the EXISTING design system: .glass, .btn, .pill,
       .h-card family, .loi-row/.loi-status-chip/.loi-mini-btn/
       .loi-progress-fill/.loi-progress-track, .k-verified-badge,
       .search-empty. No second visual language is introduced (see
       the new, purely additive hl- / hr- prefixed CSS rules in
       index.html's "loi-hadith-lib" style block — those only lay out
       new containers with existing tokens).

   SOURCE INTEGRITY (non-negotiable, see project brief):
     - No hadith Arabic text, translation, number, book/chapter,
       narrator or grade is ever invented, paraphrased-as-original,
       or AI-generated anywhere in this file. Every hadith field
       rendered here (`.ar`, `.en`, `.bn`, `.refBook`, `.refHadith`,
       `.grade`, `.bookSection`) is copied verbatim from the
       hadith-api (fawazahmed0) response, exactly like the
       pre-existing fetchHadith() already did.
     - If a field is not supplied by the source (most commonly the
       Bengali translation for some hadiths), the UI shows an
       explicit "not available from this source" message — never a
       generated substitute.
     - Topic tagging is a DETERMINISTIC keyword match against each
       hadith's own REAL, source-supplied book title (see TOPICS
       below) — never an AI semantic guess. Topics whose keyword
       list finds no match in the currently downloaded data simply
       show no hadiths; this is documented, not hidden.
   ============================================================ */
(function () {
  'use strict';

  /* ================================================================
     0. i18n — new UI strings only. t() (index.html) already falls
     back to window.I18N_HADITH_LIB after I18N_UI / I18N_T2 /
     window.I18N_OFFLINE.
  ================================================================ */
  window.I18N_HADITH_LIB = {
    hl_search_placeholder: { bn: 'হাদীস অনুসন্ধান করুন — যেমন: নামাজ, prayer, Bukhari 1…', en: 'Search hadiths — e.g. prayer, নামাজ, Bukhari 1…', ar: 'ابحث في الأحاديث — مثال: الصلاة، prayer، Bukhari 1…' },
    hl_back: { bn: '← ফিরে যান', en: '← Back', ar: '← رجوع' },
    hl_browse_topic: { bn: 'বিষয় অনুযায়ী ব্রাউজ করুন', en: 'Browse by Topic', ar: 'تصفح حسب الموضوع' },
    hl_collections: { bn: 'হাদীস সংকলনসমূহ', en: 'Hadith Collections', ar: 'مجموعات الحديث' },
    hl_recently_read: { bn: 'সাম্প্রতিক পঠিত', en: 'Recently Read', ar: 'قُرئ مؤخرًا' },
    hl_clear: { bn: 'মুছুন', en: 'Clear', ar: 'مسح' },
    hl_featured: { bn: 'নির্বাচিত হাদীস', en: 'Featured Hadiths', ar: 'أحاديث مختارة' },
    hl_bn_translation: { bn: 'বাংলা অনুবাদ', en: 'Bengali Translation', ar: 'الترجمة البنغالية' },
    hl_en_translation: { bn: 'ইংরেজি অনুবাদ', en: 'English Translation', ar: 'الترجمة الإنجليزية' },
    hl_topic_suffix: { bn: 'হাদীস বিষয়', en: 'Hadith Topic', ar: 'موضوع حديث' },
    hl_collection_suffix: { bn: 'হাদীস সংকলন', en: 'Hadith Collection', ar: 'مجموعة حديث' },
    hl_download_collection: { bn: 'অফলাইনের জন্য ডাউনলোড করুন', en: 'Download for Offline', ar: 'تنزيل للاستخدام دون اتصال' },
    hl_remove_collection: { bn: 'অফলাইন ডেটা মুছুন', en: 'Remove Offline Data', ar: 'إزالة البيانات غير المتصلة' },
    hl_browse_collection: { bn: 'ব্রাউজ করুন', en: 'Browse', ar: 'تصفح' },
    hl_records_label: { bn: 'রেকর্ড', en: 'records', ar: 'سجل' },
    hl_no_collections_downloaded: {
      bn: 'অনুসন্ধান/বিষয় ব্রাউজ করতে অন্তত একটি হাদীস সংকলন ডাউনলোড করুন। নিচে থেকে যেকোনো একটি সংকলন ডাউনলোড করুন।',
      en: 'Download at least one hadith collection to search or browse by topic. Pick a collection below.',
      ar: 'نزّل مجموعة حديث واحدة على الأقل للبحث أو التصفح حسب الموضوع. اختر مجموعة أدناه.'
    },
    hl_no_records_in_collection: { bn: 'এই সংকলনে এখনও কোনো ডেটা ডাউনলোড হয়নি।', en: 'This collection has not been downloaded yet.', ar: 'لم يتم تنزيل هذه المجموعة بعد.' },
    hl_search_offline_note: { bn: 'ডাউনলোড করা {n}/{t} সংকলনের ডেটাতে অনুসন্ধান করা হচ্ছে।', en: 'Searching downloaded data from {n}/{t} collections.', ar: 'يتم البحث في بيانات {n}/{t} مجموعات تم تنزيلها.' },
    hl_search_no_results: { bn: 'কোনো হাদীস পাওয়া যায়নি। বানান পরীক্ষা করুন বা আরও সংকলন ডাউনলোড করুন।', en: 'No hadiths found. Check spelling or download more collections.', ar: 'لم يتم العثور على أحاديث. تحقق من التهجئة أو نزّل مزيدًا من المجموعات.' },
    hl_topic_empty: {
      bn: 'ডাউনলোড করা ডেটাতে এই বিষয়ের সাথে সরাসরি সম্পর্কিত (প্রকৃত কিতাব/অধ্যায় শিরোনাম অনুযায়ী) কোনো হাদীস পাওয়া যায়নি। এটি একটি জ্ঞাত সীমাবদ্ধতা — বিস্তারিত রিপোর্টে উল্লেখ আছে।',
      en: 'No hadiths in the downloaded data are directly matched to this topic by real book/chapter title. This is a known, documented limitation — see the upgrade report.',
      ar: 'لا توجد أحاديث في البيانات المنزّلة مرتبطة مباشرة بهذا الموضوع حسب عنوان الكتاب/الباب الحقيقي.'
    },
    hl_load_more: { bn: 'আরও দেখুন', en: 'Load More', ar: 'عرض المزيد' },
    hl_filter_collection_all: { bn: 'সব সংকলন', en: 'All Collections', ar: 'كل المجموعات' },
    hl_filter_topic_all: { bn: 'সব বিষয়', en: 'All Topics', ar: 'كل المواضيع' },
    hl_filter_grade_all: { bn: 'সব গ্রেড', en: 'All Grades', ar: 'كل الدرجات' },
    hl_filter_lang_all: { bn: 'সব ভাষা', en: 'Any Language', ar: 'أي لغة' },
    hl_filter_lang_bn: { bn: 'বাংলা উপলব্ধ', en: 'Bengali Available', ar: 'البنغالية متاحة' },
    hl_sort_default: { bn: 'সংকলন ও হাদীস নম্বর অনুযায়ী', en: 'Collection & Number Order', ar: 'ترتيب المجموعة والرقم' },
    hl_sort_book: { bn: 'কিতাব/অধ্যায় অনুযায়ী', en: 'Book/Chapter Order', ar: 'ترتيب الكتاب/الباب' },
    hl_related_title: { bn: 'সম্পর্কিত হাদীস (একই কিতাব/অধ্যায়)', en: 'Related Hadiths (same book/chapter)', ar: 'أحاديث ذات صلة (نفس الكتاب/الباب)' },
    hl_reader_unavailable: {
      bn: 'এই হাদীসটি এই মুহূর্তে লোড করা যায়নি (অফলাইন এবং সংরক্ষিত নয়, অথবা উৎসে সাময়িক সমস্যা)। বানোয়াট তথ্য দেখানো হবে না।',
      en: 'This hadith could not be loaded right now (offline and not cached, or a temporary source issue). No fabricated content is shown.',
      ar: 'تعذّر تحميل هذا الحديث الآن. لن يتم عرض أي محتوى ملفّق.'
    },
    hl_hotd_title: { bn: 'আজকের হাদীস', en: 'Hadith of the Day', ar: 'حديث اليوم' },
    hl_hotd_read_full: { bn: 'সম্পূর্ণ হাদীস পড়ুন', en: 'Read Full Hadith', ar: 'اقرأ الحديث كاملاً' },
    hl_recent_empty: { bn: 'এখনও কোনো হাদীস পড়া হয়নি।', en: 'No hadiths read yet.', ar: 'لم تُقرأ أي أحاديث بعد.' },
    hl_recent_cleared: { bn: 'সাম্প্রতিক তালিকা মুছে ফেলা হয়েছে।', en: 'Recently Read list cleared.', ar: 'تم مسح قائمة المقروء مؤخرًا.' },
    hl_bn_unavailable: { bn: 'বাংলা অনুবাদ এই উৎসে বর্তমানে উপলভ্য নয়।', en: 'Bengali translation is not available from this source.', ar: 'الترجمة البنغالية غير متوفرة من هذا المصدر حاليًا.' },
    hl_downloading_label: { bn: 'ডাউনলোড হচ্ছে', en: 'Downloading', ar: 'جارٍ التنزيل' },
    hl_check_updates: { bn: 'হাদীস আপডেট আছে কিনা দেখুন', en: 'Check for Hadith Updates', ar: 'التحقق من تحديثات الحديث' },
    hl_checking_updates: { bn: 'পরীক্ষা করা হচ্ছে…', en: 'Checking…', ar: 'جارٍ التحقق…' },
    hl_up_to_date: { bn: 'সব ডাউনলোড করা সংকলন হালনাগাদ আছে।', en: 'All downloaded collections are up to date.', ar: 'كل المجموعات المنزّلة محدّثة.' },
    hl_collection_updated: { bn: 'সংকলন হালনাগাদ করা হয়েছে।', en: 'Collection updated.', ar: 'تم تحديث المجموعة.' },
    hl_download_failed_msg: { bn: 'ডাউনলোড ব্যর্থ হয়েছে — ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।', en: 'Download failed — check your connection and try again.', ar: 'فشل التنزيل — تحقق من اتصالك وحاول مرة أخرى.' },
    hl_remove_confirm: {
      bn: 'এই সংকলনের অফলাইন ডেটা মুছে ফেলা হবে। আপনার বুকমার্ক করা হাদীসগুলো মুছে ফেলা হবে না। এগিয়ে যাবেন?',
      en: 'This collection\'s offline data will be removed. Your bookmarked hadiths will NOT be removed. Continue?',
      ar: 'ستتم إزالة البيانات غير المتصلة لهذه المجموعة. لن تتم إزالة الأحاديث المحفوظة. هل تريد المتابعة؟'
    },
    hl_removed_msg: { bn: 'সংকলনের অফলাইন ডেটা মুছে ফেলা হয়েছে।', en: 'Collection\'s offline data removed.', ar: 'تمت إزالة البيانات غير المتصلة للمجموعة.' },
    hl_view_source_report: { bn: 'উৎস তথ্য', en: 'Source info', ar: 'معلومات المصدر' },
    hl_grade_label: { bn: 'গ্রেড', en: 'Grade', ar: 'الدرجة' }
  };
  try { window.applyStaticI18n && window.applyStaticI18n(); } catch (e) {}

  /* ================================================================
     1. Collections registry — structural/bibliographic configuration
     only (collection keys, display names, hadith-api edition slugs).
     NOT hadith content. Actual per-collection hadith counts, book
     lists and availability are only ever taken from the source's own
     metadata at download time (see downloadCollection) — never
     hardcoded here.
  ================================================================ */
  const HADITH_API_BASE = 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/';
  const COLLECTIONS = [
    { key: 'bukhari', nameBn: 'সহীহ বুখারী', nameEn: 'Sahih al-Bukhari', nameAr: 'صحيح البخاري', editionAra: 'ara-bukhari', editionEng: 'eng-bukhari', editionBen: 'ben-bukhari' },
    { key: 'muslim', nameBn: 'সহীহ মুসলিম', nameEn: 'Sahih Muslim', nameAr: 'صحيح مسلم', editionAra: 'ara-muslim', editionEng: 'eng-muslim', editionBen: 'ben-muslim' },
    { key: 'abudawud', nameBn: 'সুনান আবু দাউদ', nameEn: 'Sunan Abu Dawud', nameAr: 'سنن أبي داود', editionAra: 'ara-abudawud', editionEng: 'eng-abudawud', editionBen: 'ben-abudawud' },
    { key: 'tirmidhi', nameBn: 'জামি আত-তিরমিযী', nameEn: "Jami' at-Tirmidhi", nameAr: 'جامع الترمذي', editionAra: 'ara-tirmidhi', editionEng: 'eng-tirmidhi', editionBen: 'ben-tirmidhi' },
    { key: 'nasai', nameBn: 'সুনান আন-নাসাঈ', nameEn: "Sunan an-Nasa'i", nameAr: 'سنن النسائي', editionAra: 'ara-nasai', editionEng: 'eng-nasai', editionBen: 'ben-nasai' },
    { key: 'ibnmajah', nameBn: 'সুনান ইবনে মাজাহ', nameEn: 'Sunan Ibn Majah', nameAr: 'سنن ابن ماجه', editionAra: 'ara-ibnmajah', editionEng: 'eng-ibnmajah', editionBen: 'ben-ibnmajah' }
  ];
  window.HadithLibCollections = COLLECTIONS;

  /* ================================================================
     2. Topics registry — the 41 requested Bangla/English topics with
     a deterministic English-keyword list matched (case-insensitively,
     substring match) against each downloaded hadith's OWN real
     "bookSection" (the source's own book/chapter title, captured at
     download time — see downloadCollection). A topic with an empty
     keywords list, or whose keywords find no match in the currently
     downloaded data, intentionally shows no hadiths rather than a
     guess — documented in HADITH_UPGRADE_REPORT.md.
  ================================================================ */
  const TOPICS = [
    { key: 'faith_aqeedah', bn: 'ঈমান ও আকীদা', en: 'Faith & Aqeedah', ar: 'الإيمان والعقيدة', keywords: ['belief', 'faith', 'iman', 'tauhid', 'oneness of allah'] },
    { key: 'intention', bn: 'নিয়ত', en: 'Intention', ar: 'النية', keywords: ['intention', 'revelation'] },
    { key: 'knowledge', bn: 'ইলম', en: 'Knowledge', ar: 'العلم', keywords: ['knowledge'] },
    { key: 'purification', bn: 'তাহারাত', en: 'Purification', ar: 'الطهارة', keywords: ['purification', 'ablution', 'wudu', 'bathing', 'ghusl', 'tayammum', 'menstru'] },
    { key: 'prayer', bn: 'সালাত', en: 'Prayer', ar: 'الصلاة', keywords: ['prayer', 'salat', 'salah', 'adhan', 'call to prayer', 'witr', 'tahajjud', 'taraweeh', 'night prayer', 'eclipse', 'istisqa', 'shortening the prayer', 'qasr', 'prostration'] },
    { key: 'friday_prayer', bn: 'জুমুআহ', en: 'Friday Prayer', ar: 'الجمعة', keywords: ['friday'] },
    { key: 'fasting', bn: 'রোজা', en: 'Fasting', ar: 'الصيام', keywords: ['fasting', 'sawm', 'siyam', 'ramadan', 'i’tikaf', 'itikaf'] },
    { key: 'zakat_charity', bn: 'যাকাত ও সদকা', en: 'Zakat & Charity', ar: 'الزكاة والصدقة', keywords: ['zakat', 'charity', 'sadaqa', 'sadaqah', 'fitr'] },
    { key: 'hajj_umrah', bn: 'হজ্জ ও উমরাহ', en: 'Hajj & Umrah', ar: 'الحج والعمرة', keywords: ['hajj', 'pilgrimage', 'umrah'] },
    { key: 'quran_virtues', bn: 'কুরআনের ফযীলত', en: 'Virtues of the Quran', ar: 'فضائل القرآن', keywords: ['virtues of the quran', 'virtue of the quran', 'excellence', 'merits of the quran', 'recitation'] },
    { key: 'dhikr', bn: 'যিকর', en: 'Remembrance of Allah (Dhikr)', ar: 'الذكر', keywords: ['remembrance', 'dhikr'] },
    { key: 'dua', bn: 'দুআ', en: 'Supplication (Dua)', ar: 'الدعاء', keywords: ['invocation', 'supplication', 'dua'] },
    { key: 'tawbah', bn: 'তাওবা ও ইস্তিগফার', en: 'Repentance & Seeking Forgiveness', ar: 'التوبة والاستغفار', keywords: ['repentance', 'forgiveness of sins', 'istighfar'] },
    { key: 'akhlaq', bn: 'আখলাক', en: 'Character', ar: 'الأخلاق', keywords: ['good manners', 'character'] },
    { key: 'adab', bn: 'আদব', en: 'Manners & Etiquette', ar: 'الآداب', keywords: ['manners', 'al-adab', 'etiquette', 'asking permission', 'greeting'] },
    { key: 'parents', bn: 'পিতা-মাতা', en: 'Parents', ar: 'الوالدان', keywords: ['parents', 'kindness to parents'] },
    { key: 'family', bn: 'পরিবার', en: 'Family', ar: 'الأسرة', keywords: ['maintaining ties', 'kinship', 'supporting the family', 'family'] },
    { key: 'marriage', bn: 'বিবাহ', en: 'Marriage', ar: 'النكاح', keywords: ['marriage', 'wedlock', 'nikah'] },
    { key: 'children', bn: 'সন্তান', en: 'Children', ar: 'الأولاد', keywords: ['children'] },
    { key: 'neighbors', bn: 'প্রতিবেশী', en: 'Neighbors', ar: 'الجيران', keywords: ['neighbor', 'neighbour'] },
    { key: 'brotherhood', bn: 'ভ্রাতৃত্ব', en: 'Brotherhood', ar: 'الأخوة', keywords: ['brotherhood'] },
    { key: 'business', bn: 'ব্যবসা-বাণিজ্য', en: 'Trade & Business', ar: 'البيوع', keywords: ['business', 'sales', 'trade', 'transactions', 'bay'] },
    { key: 'halal_haram', bn: 'হালাল ও হারাম', en: 'Halal & Haram', ar: 'الحلال والحرام', keywords: ['lawful', 'unlawful', 'halal', 'haram'] },
    { key: 'food_drink', bn: 'খাদ্য ও পানীয়', en: 'Food & Drink', ar: 'الأطعمة والأشربة', keywords: ['food', 'meals', 'drinks', 'drinking'] },
    { key: 'dress_etiquette', bn: 'পোশাক ও শিষ্টাচার', en: 'Dress & Etiquette', ar: 'اللباس', keywords: ['dress', 'clothing', 'garment'] },
    { key: 'travel', bn: 'সফর', en: 'Travel', ar: 'السفر', keywords: ['travel', 'journey'] },
    { key: 'illness', bn: 'রোগ ও রোগীর সেবা', en: 'Illness & Caring for the Sick', ar: 'المرضى', keywords: ['patients', 'sick', 'medicine'] },
    { key: 'death', bn: 'মৃত্যু', en: 'Death', ar: 'الموت', keywords: ['death', 'dying'] },
    { key: 'funeral', bn: 'জানাযা', en: 'Funeral Prayer', ar: 'الجنائز', keywords: ['funeral'] },
    { key: 'grave', bn: 'কবর', en: 'The Grave', ar: 'القبر', keywords: ['grave'] },
    { key: 'hereafter', bn: 'আখিরাত', en: 'The Hereafter', ar: 'الآخرة', keywords: ['hereafter'] },
    { key: 'judgment_day', bn: 'কিয়ামত', en: 'Day of Judgment', ar: 'القيامة', keywords: ['day of judgment', 'day of resurrection', 'resurrection', 'qiyamah', 'qiyamat', 'afflictions and the end of the world'] },
    { key: 'paradise', bn: 'জান্নাত', en: 'Paradise', ar: 'الجنة', keywords: ['paradise', 'jannah'] },
    { key: 'hellfire', bn: 'জাহান্নাম', en: 'Hellfire', ar: 'النار', keywords: ['hell', 'hellfire'] },
    { key: 'fitnah', bn: 'ফিতনা', en: 'Trials (Fitnah)', ar: 'الفتن', keywords: ['afflictions', 'trials', 'tribulations', 'fitnah'] },
    { key: 'patience', bn: 'ধৈর্য', en: 'Patience', ar: 'الصبر', keywords: [] },
    { key: 'gratitude', bn: 'কৃতজ্ঞতা', en: 'Gratitude', ar: 'الشكر', keywords: [] },
    { key: 'tawakkul', bn: 'আল্লাহর উপর ভরসা', en: 'Trust in Allah (Tawakkul)', ar: 'التوكل', keywords: [] },
    { key: 'mercy', bn: 'দয়া', en: 'Mercy', ar: 'الرحمة', keywords: [] },
    { key: 'forgiveness', bn: 'ক্ষমা', en: 'Forgiveness', ar: 'العفو', keywords: [] },
    { key: 'good_character', bn: 'উত্তম চরিত্র', en: 'Excellent Character', ar: 'حسن الخلق', keywords: ['good manners', 'character'] }
  ];
  window.HadithLibTopics = TOPICS;

  /* ================================================================
     3. Small shared helpers
  ================================================================ */
  function tt(key) { return window.t ? window.t(key) : key; }
  function curLang() { try { return typeof LANG !== 'undefined' ? LANG : 'bn'; } catch (e) { return 'bn'; } }
  function loc(bn, en, ar) { const l = curLang(); return l === 'en' ? en : (l === 'ar' ? (ar || en) : bn); }
  function DB() { return window.LOIOfflineDB; }
  function escAttr(v) { return String(v == null ? '' : v).replace(/"/g, '&quot;'); }
  function collectionByKey(key) { return COLLECTIONS.filter(function (c) { return c.key === key; })[0] || null; }
  function collectionDisplayName(key) { var c = collectionByKey(key); return c ? loc(c.nameBn, c.nameEn, c.nameAr) : key; }
  function topicByKey(key) { return TOPICS.filter(function (t2) { return t2.key === key; })[0] || null; }
  function svgVerified() { return '<svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13 10 18 19 7"/></svg>'; }

  /* ================================================================
     4. Search normalization (matching only — displayed hadith text
     is NEVER altered anywhere in this file).
  ================================================================ */
  function normText(s) { return (s || '').toString().trim().toLowerCase().replace(/\s+/g, ' '); }
  function normArabic(s) {
    return (s || '').toString()
      .replace(/[ً-ٰٟۖ-ۭـ]/g, '')
      .replace(/[إأآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .trim().toLowerCase().replace(/\s+/g, ' ');
  }
  function isArabicQuery(q) { return /[؀-ۿ]/.test(q); }
  function numSortKey(v) {
    var n = parseFloat(v);
    return isNaN(n) ? null : n;
  }
  function sortByCollectionThenNumber(a, b) {
    if (a.collection !== b.collection) {
      var ia = COLLECTIONS.findIndex(function (c) { return c.key === a.collection; });
      var ib = COLLECTIONS.findIndex(function (c) { return c.key === b.collection; });
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    }
    var na = numSortKey(a.number), nb = numSortKey(b.number);
    if (na !== null && nb !== null && na !== nb) return na - nb;
    return String(a.number).localeCompare(String(b.number));
  }
  function sortByBookThenNumber(a, b) {
    var ba = a.refBook == null ? '' : String(a.refBook);
    var bb = b.refBook == null ? '' : String(b.refBook);
    var na = parseFloat(ba), nb = parseFloat(bb);
    if (!isNaN(na) && !isNaN(nb) && na !== nb) return na - nb;
    if (ba !== bb) return ba.localeCompare(bb);
    return sortByCollectionThenNumber(a, b);
  }

  /* ================================================================
     5. Bulk collection download (per-collection, real progress,
     resumable, additive to the SAME offline-db.js hadith store).
  ================================================================ */
  const collectionRecordsCache = {};   // key -> array of stored records (IndexedDB mirror, in memory)
  let collectionMetaCache = {};        // key -> hadithMeta row
  const downloadingState = {};         // key -> {done, total}
  const failedState = {};              // key -> true/false
  const updateAvailableState = {};     // key -> true/false

  async function fetchEdition(editionName) {
    const r = await fetch(HADITH_API_BASE + editionName + '.json');
    if (!r.ok) throw new Error('edition fetch failed: ' + editionName);
    return r.json();
  }

  async function refreshMetaCache() {
    if (!DB()) return;
    try {
      const rows = await DB().getAllHadithCollectionMeta();
      const map = {};
      (rows || []).forEach(function (m) { map[m.id] = m; });
      collectionMetaCache = map;
    } catch (e) {}
  }

  async function loadCollectionRecords(key, force) {
    if (!force && collectionRecordsCache[key]) return collectionRecordsCache[key];
    if (!DB()) return [];
    try {
      const recs = await DB().getHadithsByCollection(key);
      recs.sort(sortByCollectionThenNumber);
      collectionRecordsCache[key] = recs;
      return recs;
    } catch (e) { return []; }
  }

  async function downloadedKeys() {
    await refreshMetaCache();
    return Object.keys(collectionMetaCache).filter(function (k) { return collectionMetaCache[k] && collectionMetaCache[k].total > 0; });
  }

  let downloadLock = {};
  async function downloadCollection(key) {
    if (downloadLock[key]) return; // already running
    const col = collectionByKey(key);
    if (!col || !DB() || !DB().isSupported()) return;
    downloadLock[key] = true;
    downloadingState[key] = { done: 0, total: 0 };
    renderCollectionsGrid();
    try {
      const [araData, engData] = await Promise.all([fetchEdition(col.editionAra), fetchEdition(col.editionEng)]);
      let benData = null;
      try { benData = await fetchEdition(col.editionBen); } catch (e) { /* Bengali edition not available for this collection — do not fabricate */ }

      const araByNum = {};
      (araData.hadiths || []).forEach(function (h) { araByNum[h.hadithnumber] = h; });
      const benByNum = {};
      if (benData) (benData.hadiths || []).forEach(function (h) { benByNum[h.hadithnumber] = h; });
      const sections = (engData.metadata && engData.metadata.sections) || {};
      const total = (engData.hadiths || []).length;
      downloadingState[key].total = total;

      const existing = await DB().getHadithsByCollection(key);
      const existingNums = {};
      existing.forEach(function (r) { existingNums[String(r.number)] = true; });
      let stored = existing.length;
      let sinceRender = 0;

      for (let i = 0; i < engData.hadiths.length; i++) {
        const eh = engData.hadiths[i];
        if (!existingNums[String(eh.hadithnumber)]) {
          const ah = araByNum[eh.hadithnumber];
          if (!ah) { continue; } // never fabricate Arabic — skip if source truly has no Arabic for this number
          const bh = benByNum[eh.hadithnumber];
          const grade = (eh.grades && eh.grades[0]) ? (eh.grades[0].name + ': ' + eh.grades[0].grade) : '';
          const record = {
            collection: key,
            number: eh.hadithnumber,
            ar: ah.text,
            en: eh.text,
            bn: bh ? bh.text : null,
            refBook: eh.reference ? eh.reference.book : null,
            refHadith: eh.reference ? eh.reference.hadith : eh.hadithnumber,
            grade: grade,
            bookSection: sections[String(eh.reference && eh.reference.book)] || null,
            sourceEdition: { ara: col.editionAra, eng: col.editionEng, ben: benData ? col.editionBen : null }
          };
          await DB().putHadith(key, eh.hadithnumber, record);
          existingNums[String(eh.hadithnumber)] = true;
          stored++;
        }
        downloadingState[key].done = stored;
        sinceRender++;
        if (sinceRender >= 25 || i === engData.hadiths.length - 1) {
          sinceRender = 0;
          renderCollectionsGridRow(key);
        }
      }

      const meta = {
        lastHadithNumber: (engData.metadata && engData.metadata.last_hadithnumber) || total,
        sectionCount: Object.keys(sections).length,
        sections: sections,
        hasArabic: true,
        hasEnglish: true,
        hasBengali: !!benData,
        total: total
      };
      await DB().putHadithCollectionMeta(key, meta);
      collectionRecordsCache[key] = null; // force reload next time it's needed
      failedState[key] = false;
      updateAvailableState[key] = false;
    } catch (e) {
      failedState[key] = true;
    } finally {
      delete downloadLock[key];
      delete downloadingState[key];
      await refreshMetaCache();
      renderCollectionsGrid();
      renderTopicsGrid();
      try { SEARCH_INDEX = buildSearchIndex(); } catch (e2) {}
    }
  }

  async function removeCollection(key) {
    if (!DB()) return;
    await DB().deleteHadithCollection(key);
    collectionRecordsCache[key] = null;
    delete collectionMetaCache[key];
    delete updateAvailableState[key];
    renderCollectionsGrid();
    renderTopicsGrid();
  }

  async function getCollectionStatus(key) {
    if (downloadingState[key]) return { status: 'downloading', done: downloadingState[key].done, total: downloadingState[key].total };
    if (!DB() || !DB().isSupported()) return { status: 'unsupported', done: 0, total: 0 };
    const meta = collectionMetaCache[key];
    const count = await DB().countHadithByCollection(key);
    if (!meta || count === 0) {
      return { status: failedState[key] ? 'failed' : 'not-downloaded', done: count, total: meta ? meta.total : 0 };
    }
    if (updateAvailableState[key]) return { status: 'update', done: count, total: meta.total, meta: meta };
    if (count < meta.total) return { status: 'partial', done: count, total: meta.total, meta: meta };
    return { status: 'complete', done: count, total: meta.total, meta: meta };
  }

  async function checkAllUpdates() {
    const keys = await downloadedKeys();
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      const col = collectionByKey(key);
      if (!col) continue;
      try {
        const engData = await fetchEdition(col.editionEng);
        const liveTotal = (engData.hadiths || []).length;
        const meta = collectionMetaCache[key];
        updateAvailableState[key] = !!(meta && liveTotal > meta.total);
      } catch (e) { /* offline or source unreachable — leave state as-is, never guess */ }
    }
    renderCollectionsGrid();
    return keys.some(function (k) { return updateAvailableState[k]; });
  }

  /* ================================================================
     6. Collections grid UI
  ================================================================ */
  function statusChip(status) {
    const map = {
      'not-downloaded': 'status_not_downloaded',
      'partial': 'status_partial',
      'complete': 'status_complete',
      'failed': 'status_failed',
      'update': 'status_update',
      'downloading': 'hl_downloading_label',
      'unsupported': 'not_available_offline'
    };
    const cls = { 'not-downloaded': 'st-none', 'partial': 'st-partial', 'complete': 'st-complete', 'failed': 'st-failed', 'update': 'st-update', 'downloading': 'st-partial', 'unsupported': 'st-none' }[status] || 'st-none';
    return '<span class="loi-status-chip ' + cls + '">' + tt(map[status] || 'status_not_downloaded') + '</span>';
  }

  function fmtCount(n) { try { return n.toLocaleString(curLang() === 'bn' ? 'bn-BD' : undefined); } catch (e) { return String(n); } }

  async function collectionCardHTML(col) {
    const st = await getCollectionStatus(col.key);
    const name = loc(col.nameBn, col.nameEn, col.nameAr);
    let progressHtml = '';
    let actionsHtml = '';
    if (st.status === 'downloading') {
      const pct = st.total ? Math.round((st.done / st.total) * 100) : 0;
      progressHtml = '<div class="hl-col-progress"><div class="loi-progress-track"><div class="loi-progress-fill" style="width:' + pct + '%;"></div></div>' +
        '<div class="loi-progress-label">' + fmtCount(st.done) + ' / ' + fmtCount(st.total) + ' (' + pct + '%)</div></div>';
      actionsHtml = '<button type="button" class="loi-mini-btn" disabled>' + tt('hl_downloading_label') + '…</button>';
    } else if (st.status === 'not-downloaded') {
      actionsHtml = '<button type="button" class="loi-mini-btn hl-dl-btn" data-key="' + col.key + '">' + tt('download_btn') + '</button>';
    } else if (st.status === 'partial') {
      actionsHtml = '<button type="button" class="loi-mini-btn hl-dl-btn" data-key="' + col.key + '">' + tt('resume_btn') + '</button>' +
        '<button type="button" class="loi-mini-btn hl-browse-btn" data-key="' + col.key + '">' + tt('hl_browse_collection') + '</button>';
    } else if (st.status === 'failed') {
      actionsHtml = '<button type="button" class="loi-mini-btn hl-dl-btn" data-key="' + col.key + '">' + tt('retry_btn') + '</button>';
    } else if (st.status === 'update') {
      actionsHtml = '<button type="button" class="loi-mini-btn hl-dl-btn" data-key="' + col.key + '">' + tt('update_btn') + '</button>' +
        '<button type="button" class="loi-mini-btn hl-browse-btn" data-key="' + col.key + '">' + tt('hl_browse_collection') + '</button>' +
        '<button type="button" class="loi-mini-btn hl-rm-btn" data-key="' + col.key + '">' + tt('hl_remove_collection') + '</button>';
    } else if (st.status === 'complete') {
      actionsHtml = '<button type="button" class="loi-mini-btn hl-browse-btn" data-key="' + col.key + '">' + tt('hl_browse_collection') + '</button>' +
        '<button type="button" class="loi-mini-btn hl-rm-btn" data-key="' + col.key + '">' + tt('hl_remove_collection') + '</button>';
    }
    const subLine = (st.total ? (fmtCount(st.done) + ' / ' + fmtCount(st.total) + ' ' + tt('hl_records_label')) : '');
    return '<div class="glass hl-col-card" data-key="' + col.key + '">' +
      '<div class="hl-col-name-ar arabic">' + col.nameAr + '</div>' +
      '<div class="hl-col-name">' + name + '</div>' +
      (subLine ? '<div class="hl-col-sub">' + subLine + '</div>' : '') +
      progressHtml +
      '<div>' + statusChip(st.status) + '</div>' +
      '<div class="hl-col-actions">' + actionsHtml + '</div>' +
      '</div>';
  }

  async function renderCollectionsGrid() {
    const grid = document.getElementById('hlCollectionsGrid');
    if (!grid) return;
    const cards = await Promise.all(COLLECTIONS.map(collectionCardHTML));
    grid.innerHTML = cards.join('');
  }
  async function renderCollectionsGridRow(key) {
    const grid = document.getElementById('hlCollectionsGrid');
    if (!grid) return;
    const card = grid.querySelector('.hl-col-card[data-key="' + key + '"]');
    if (!card) { renderCollectionsGrid(); return; }
    const col = collectionByKey(key);
    if (!col) return;
    const html = await collectionCardHTML(col);
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    card.replaceWith(tmp.firstElementChild);
  }

  /* ================================================================
     7. Topics grid UI + topic matching against real book titles
  ================================================================ */
  function recordMatchesTopic(rec, topic) {
    if (!topic.keywords.length) return false;
    const sec = (rec.bookSection || '').toLowerCase();
    if (!sec) return false;
    return topic.keywords.some(function (kw) { return sec.indexOf(kw) !== -1; });
  }

  async function computeTopicCounts() {
    const keys = await downloadedKeys();
    await Promise.all(keys.map(function (k) { return loadCollectionRecords(k); }));
    const counts = {};
    TOPICS.forEach(function (tp) { counts[tp.key] = 0; });
    keys.forEach(function (k) {
      (collectionRecordsCache[k] || []).forEach(function (rec) {
        TOPICS.forEach(function (tp) { if (recordMatchesTopic(rec, tp)) counts[tp.key]++; });
      });
    });
    return counts;
  }

  function topicChipHTML(tp, count) {
    const name = loc(tp.bn, tp.en, tp.ar);
    return '<button type="button" class="hl-topic-chip" data-key="' + tp.key + '">' + name +
      '<span class="hl-topic-count">' + (count == null ? '' : (count > 0 ? fmtCount(count) + ' ' + tt('hl_records_label') : tt('hl_topic_empty').split('.')[0])) + '</span></button>';
  }

  async function renderTopicsGrid() {
    const grid = document.getElementById('hlTopicsGrid');
    if (!grid) return;
    grid.innerHTML = TOPICS.map(function (tp) { return topicChipHTML(tp, null); }).join('');
    try {
      const counts = await computeTopicCounts();
      grid.innerHTML = TOPICS.map(function (tp) { return topicChipHTML(tp, counts[tp.key] || 0); }).join('');
    } catch (e) {}
  }

  /* ================================================================
     8. Results block: search / topic browse / collection browse —
     shared filter+sort+pagination pipeline. Never renders more than
     one page of cards at a time (see PAGE_SIZE).
  ================================================================ */
  const PAGE_SIZE = 18;
  let currentResults = null;   // {title, list, mode}
  let resultsPage = 0;
  const filterState = { collection: 'ALL', topic: 'ALL', grade: 'ALL', lang: 'ALL', sort: 'default' };

  function applyFiltersAndSort(list) {
    let out = list.slice();
    if (filterState.collection !== 'ALL') out = out.filter(function (r) { return r.collection === filterState.collection; });
    if (filterState.topic !== 'ALL') {
      const tp = topicByKey(filterState.topic);
      if (tp) out = out.filter(function (r) { return recordMatchesTopic(r, tp); });
    }
    if (filterState.grade !== 'ALL') {
      out = out.filter(function (r) { return (r.grade || '').toLowerCase().indexOf(filterState.grade) !== -1; });
    }
    if (filterState.lang === 'bn') out = out.filter(function (r) { return !!r.bn; });
    out.sort(filterState.sort === 'book' ? sortByBookThenNumber : sortByCollectionThenNumber);
    return out;
  }

  function renderFilters() {
    const wrap = document.getElementById('hlFilters');
    if (!wrap) return;
    const colOpts = '<option value="ALL">' + tt('hl_filter_collection_all') + '</option>' +
      COLLECTIONS.map(function (c) { return '<option value="' + c.key + '"' + (filterState.collection === c.key ? ' selected' : '') + '>' + loc(c.nameBn, c.nameEn, c.nameAr) + '</option>'; }).join('');
    const topicOpts = '<option value="ALL">' + tt('hl_filter_topic_all') + '</option>' +
      TOPICS.map(function (tp) { return '<option value="' + tp.key + '"' + (filterState.topic === tp.key ? ' selected' : '') + '>' + loc(tp.bn, tp.en, tp.ar) + '</option>'; }).join('');
    const gradeOpts = '<option value="ALL">' + tt('hl_filter_grade_all') + '</option>' +
      ['sahih', 'hasan', "da'if"].map(function (g) { return '<option value="' + g + '"' + (filterState.grade === g ? ' selected' : '') + '>' + g.charAt(0).toUpperCase() + g.slice(1) + '</option>'; }).join('');
    const langOpts = '<option value="ALL">' + tt('hl_filter_lang_all') + '</option>' +
      '<option value="bn"' + (filterState.lang === 'bn' ? ' selected' : '') + '>' + tt('hl_filter_lang_bn') + '</option>';
    const sortOpts = '<option value="default"' + (filterState.sort === 'default' ? ' selected' : '') + '>' + tt('hl_sort_default') + '</option>' +
      '<option value="book"' + (filterState.sort === 'book' ? ' selected' : '') + '>' + tt('hl_sort_book') + '</option>';
    wrap.innerHTML =
      '<select id="hlFCollection" aria-label="Collection">' + colOpts + '</select>' +
      '<select id="hlFTopic" aria-label="Topic">' + topicOpts + '</select>' +
      '<select id="hlFGrade" aria-label="Grade">' + gradeOpts + '</select>' +
      '<select id="hlFLang" aria-label="Language">' + langOpts + '</select>' +
      '<select id="hlFSort" aria-label="Sort">' + sortOpts + '</select>';
    ['hlFCollection', 'hlFTopic', 'hlFGrade', 'hlFLang', 'hlFSort'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', function () {
        filterState.collection = document.getElementById('hlFCollection').value;
        filterState.topic = document.getElementById('hlFTopic').value;
        filterState.grade = document.getElementById('hlFGrade').value;
        filterState.lang = document.getElementById('hlFLang').value;
        filterState.sort = document.getElementById('hlFSort').value;
        resultsPage = 0;
        renderResultsPage(true);
      });
    });
  }

  function hadithCardHTML(rec) {
    const colName = collectionDisplayName(rec.collection);
    const bnBlock = rec.bn
      ? '<div class="h-bn">' + rec.bn + '</div>'
      : '<div class="h-bn" style="color:var(--text-faint);font-style:italic;">' + tt('hl_bn_unavailable') + '</div>';
    const refBits = [];
    if (rec.bookSection) refBits.push(rec.bookSection);
    const id = 'hadith-' + rec.collection + '-' + rec.number;
    const saved = window.isBookmarked && window.isBookmarked(id);
    return '<div class="glass h-card hl-result-card" data-collection="' + escAttr(rec.collection) + '" data-number="' + escAttr(rec.number) + '">' +
      '<div class="h-card-top"><span class="h-cat">' + colName + '</span><span class="demo-tag" style="background:rgba(27,127,99,.18);color:var(--gold-300);border-color:rgba(27,127,99,.35);">' + svgVerified() + ' ' + tt('verified_set_tag') + '</span></div>' +
      '<div class="h-arabic arabic">' + rec.ar + '</div>' +
      bnBlock +
      '<div class="h-en">' + rec.en + '</div>' +
      '<div class="h-source"><span>' + colName + (refBits.length ? ' (' + refBits.join(', ') + ')' : '') + ' • ' + tt('hadith_label') + ' ' + rec.number + (rec.grade ? ' • ' + rec.grade : '') + '</span>' +
      '<div class="h-actions">' +
      '<button class="hl-card-bookmark ' + (saved ? 'saved' : '') + '" aria-label="Bookmark" data-id="' + id + '"><svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4Z"/></svg></button>' +
      '<button class="hl-card-copy" aria-label="Copy" data-collection="' + escAttr(rec.collection) + '" data-number="' + escAttr(rec.number) + '"><svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="11" height="11" rx="1.5"/><path d="M5 16V5a1 1 0 0 1 1-1h11"/></svg></button>' +
      '</div></div></div>';
  }

  function showResultsBlock(title) {
    document.getElementById('hlResultsTitle').textContent = title;
    document.getElementById('hlResultsBlock').style.display = 'block';
  }
  function hideResultsBlock() {
    document.getElementById('hlResultsBlock').style.display = 'none';
    currentResults = null;
  }
  function showResultsEmpty(title, message) {
    showResultsBlock(title);
    document.getElementById('hlResultsGrid').innerHTML = '<div class="search-empty">' + message + '</div>';
    document.getElementById('hlLoadMoreWrap').style.display = 'none';
    currentResults = null;
  }

  function renderResultsPage(reset) {
    if (!currentResults) return;
    const grid = document.getElementById('hlResultsGrid');
    const loadWrap = document.getElementById('hlLoadMoreWrap');
    const loadBtn = document.getElementById('hlLoadMoreBtn');
    const filtered = applyFiltersAndSort(currentResults.list);
    if (reset) resultsPage = 0;
    if (!filtered.length) {
      grid.innerHTML = '<div class="search-empty">' + tt('hl_search_no_results') + '</div>';
      loadWrap.style.display = 'none';
      return;
    }
    const upto = (resultsPage + 1) * PAGE_SIZE;
    const slice = filtered.slice(0, upto);
    grid.innerHTML = slice.map(hadithCardHTML).join('');
    if (upto < filtered.length) {
      loadWrap.style.display = 'flex';
      loadBtn.textContent = tt('hl_load_more') + ' (' + fmtCount(filtered.length - upto) + ')';
    } else {
      loadWrap.style.display = 'none';
    }
  }

  function scrollToResults() {
    const el = document.getElementById('hlResultsBlock');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async function openTopic(topicKey) {
    const tp = topicByKey(topicKey);
    if (!tp) return;
    const title = loc(tp.bn, tp.en, tp.ar);
    const keys = await downloadedKeys();
    if (!keys.length) { showResultsEmpty(title, tt('hl_no_collections_downloaded')); scrollToResults(); return; }
    await Promise.all(keys.map(function (k) { return loadCollectionRecords(k); }));
    let list = [];
    keys.forEach(function (k) {
      (collectionRecordsCache[k] || []).forEach(function (rec) { if (recordMatchesTopic(rec, tp)) list.push(rec); });
    });
    if (!list.length) { showResultsEmpty(title, tt('hl_topic_empty')); scrollToResults(); return; }
    currentResults = { mode: 'topic', key: topicKey, title: title, list: list };
    filterState.topic = 'ALL'; // avoid double-filtering the same topic
    showResultsBlock(title);
    renderFilters();
    renderResultsPage(true);
    scrollToResults();
  }
  window.HadithLibOpenTopic = openTopic;

  async function openCollectionBrowse(key) {
    const col = collectionByKey(key);
    if (!col) return;
    const title = loc(col.nameBn, col.nameEn, col.nameAr);
    const recs = await loadCollectionRecords(key, true);
    if (!recs.length) { showResultsEmpty(title, tt('hl_no_records_in_collection')); scrollToResults(); return; }
    currentResults = { mode: 'collection', key: key, title: title, list: recs.slice() };
    filterState.collection = 'ALL';
    showResultsBlock(title);
    renderFilters();
    renderResultsPage(true);
    scrollToResults();
  }
  window.HadithLibOpenCollection = openCollectionBrowse;

  /* ---------- search ---------- */
  let searchDebounce = null;
  function renderSearchMeta(msg) {
    const el = document.getElementById('hlSearchMeta');
    if (el) el.textContent = msg || '';
  }

  async function runSearch(rawQuery) {
    const q = (rawQuery || '').trim();
    const clearBtn = document.getElementById('hlSearchClear');
    if (clearBtn) clearBtn.style.display = q ? 'flex' : 'none';
    if (!q) { renderSearchMeta(''); hideResultsBlock(); return; }
    const keys = await downloadedKeys();
    const totalCollections = COLLECTIONS.length;
    if (!keys.length) {
      renderSearchMeta(tt('hl_no_collections_downloaded'));
      showResultsEmpty(tt('type_hadith') + ': "' + q + '"', tt('hl_no_collections_downloaded'));
      return;
    }
    renderSearchMeta(tt('hl_search_offline_note').replace('{n}', keys.length).replace('{t}', totalCollections));
    await Promise.all(keys.map(function (k) { return loadCollectionRecords(k); }));
    const arabicQ = isArabicQuery(q);
    const nq = arabicQ ? normArabic(q) : normText(q);
    let out = [];
    keys.forEach(function (k) {
      (collectionRecordsCache[k] || []).forEach(function (rec) {
        let hit = false;
        if (arabicQ) {
          if (normArabic(rec.ar || '').indexOf(nq) !== -1) hit = true;
        } else {
          if (normText(rec.en || '').indexOf(nq) !== -1) hit = true;
          if (!hit && rec.bn && normText(rec.bn).indexOf(nq) !== -1) hit = true;
          if (!hit && rec.bookSection && normText(rec.bookSection).indexOf(nq) !== -1) hit = true;
          if (!hit && String(rec.number) === q) hit = true;
        }
        if (hit) out.push(rec);
      });
    });
    out.sort(sortByCollectionThenNumber);
    const title = tt('type_hadith') + ': "' + q + '"';
    if (!out.length) { showResultsEmpty(title, tt('hl_search_no_results')); return; }
    currentResults = { mode: 'search', key: q, title: title, list: out };
    showResultsBlock(title);
    renderFilters();
    renderResultsPage(true);
  }

  /* ================================================================
     9. Hadith Reader modal
  ================================================================ */
  let readerContext = null; // {list, idx, collection, number}

  function referenceLine(rec) {
    const bits = [collectionDisplayName(rec.collection)];
    if (rec.bookSection) bits.push(tt('book_label') + ' ' + rec.bookSection);
    bits.push(tt('hadith_label') + ' ' + rec.number);
    if (rec.grade) bits.push(rec.grade);
    return bits.join(' • ');
  }
  function buildShareText(rec) {
    const parts = [rec.ar];
    if (rec.bn) parts.push(rec.bn);
    parts.push(rec.en);
    parts.push(referenceLine(rec));
    parts.push('— Land of Islam');
    return parts.join('\n\n');
  }

  function updateNavButtons() {
    const prevBtn = document.getElementById('hrPrevBtn');
    const nextBtn = document.getElementById('hrNextBtn');
    const mid = document.getElementById('hrNavMid');
    const nav = document.getElementById('hrNav');
    if (!readerContext || !readerContext.list || readerContext.idx < 0) {
      if (nav) nav.style.display = 'none';
      return;
    }
    if (nav) nav.style.display = 'flex';
    if (prevBtn) prevBtn.disabled = readerContext.idx <= 0;
    if (nextBtn) nextBtn.disabled = readerContext.idx >= readerContext.list.length - 1;
    if (mid) mid.textContent = (readerContext.idx + 1) + ' / ' + readerContext.list.length;
  }

  async function renderReaderContent(rec) {
    document.getElementById('hrLoading').style.display = 'none';
    document.getElementById('hrContent').style.display = 'flex';
    document.getElementById('hrActionsBar').style.display = 'flex';
    document.getElementById('hrBadges').innerHTML =
      '<span class="k-verified-badge">' + svgVerified() + ' ' + tt('verified_set_tag') + '</span>' +
      '<span class="k-verified-badge">' + collectionDisplayName(rec.collection) + '</span>';
    document.getElementById('hrArabic').textContent = rec.ar;
    document.getElementById('hrBn').textContent = rec.bn ? rec.bn : tt('hl_bn_unavailable');
    document.getElementById('hrEn').textContent = rec.en;
    document.getElementById('hrRefLine').innerHTML =
      '<div><strong>' + tt('book_label') + '</strong> ' + (rec.refBook != null ? rec.refBook : '—') + (rec.bookSection ? ' (' + rec.bookSection + ')' : '') + '</div>' +
      '<div><strong>' + tt('hadith_label') + '</strong> ' + (rec.refHadith != null ? rec.refHadith : rec.number) + '</div>' +
      (rec.grade ? '<div><strong>' + tt('hl_grade_label') + ':</strong> ' + rec.grade + '</div>' : '');

    const id = 'hadith-' + rec.collection + '-' + rec.number;
    const bmBtn = document.getElementById('hrBookmarkBtn');
    if (bmBtn) bmBtn.classList.toggle('saved', !!(window.isBookmarked && window.isBookmarked(id)));

    // Related hadiths — only from already-loaded (downloaded) records of the
    // SAME collection, matched by the source's own real book number. Never
    // an AI semantic guess.
    const relatedWrap = document.getElementById('hrRelated');
    let related = [];
    if (rec.refBook != null && collectionRecordsCache[rec.collection]) {
      related = collectionRecordsCache[rec.collection]
        .filter(function (r) { return r.refBook === rec.refBook && String(r.number) !== String(rec.number); })
        .slice(0, 6);
    }
    if (related.length) {
      relatedWrap.style.display = 'block';
      relatedWrap.innerHTML = '<h4>' + tt('hl_related_title') + '</h4>' +
        related.map(function (r) {
          return '<div class="hr-related-item" data-collection="' + escAttr(r.collection) + '" data-number="' + escAttr(r.number) + '">' +
            collectionDisplayName(r.collection) + ' — ' + tt('hadith_label') + ' ' + r.number + '</div>';
        }).join('');
    } else {
      relatedWrap.style.display = 'none';
      relatedWrap.innerHTML = '';
    }

    document.getElementById('hrBookmarkBtn').onclick = function () {
      window.toggleBookmark && window.toggleBookmark(id);
      this.classList.toggle('saved', !!(window.isBookmarked && window.isBookmarked(id)));
      window.showToast && window.showToast(tt('bookmark_updated'));
    };
    document.getElementById('hrCopyBtn').onclick = function () {
      const text = buildShareText(rec);
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { window.showToast && window.showToast(tt('copied')); });
    };
    document.getElementById('hrShareBtn').onclick = function () {
      const text = buildShareText(rec);
      if (navigator.share) {
        navigator.share({ text: text }).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(function () { window.showToast && window.showToast(tt('copied')); });
      }
    };
    relatedWrap.querySelectorAll('.hr-related-item').forEach(function (item) {
      item.addEventListener('click', function () {
        openReader(item.getAttribute('data-collection'), item.getAttribute('data-number'));
      });
    });
  }

  async function openReader(collection, number, list, idx) {
    const modal = document.getElementById('hadithReaderModal');
    if (!modal) return;
    modal.classList.add('open');
    document.getElementById('hrLoading').style.display = 'block';
    document.getElementById('hrLoading').textContent = tt('hadith_loading');
    document.getElementById('hrContent').style.display = 'none';
    document.getElementById('hrActionsBar').style.display = 'none';
    readerContext = { list: list || null, idx: (typeof idx === 'number' ? idx : -1), collection: collection, number: number };
    updateNavButtons();
    let rec = null;
    try { rec = await window.fetchHadith({ collection: collection, number: number }); } catch (e) { rec = null; }
    if (!modal.classList.contains('open')) return; // closed while loading
    if (!rec || !rec.ar || !rec.en) {
      document.getElementById('hrLoading').innerHTML = '<div>' + tt('hl_reader_unavailable') + '</div>' +
        '<button type="button" class="btn btn-outline" id="hrRetryBtn" style="margin-top:12px;">' + tt('retry') + '</button>';
      const retryBtn = document.getElementById('hrRetryBtn');
      if (retryBtn) retryBtn.onclick = function () { openReader(collection, number, list, idx); };
      return;
    }
    // ensure the cache exists for related-hadith lookups even if this hadith
    // wasn't opened via a downloaded-collection browse
    if (!collectionRecordsCache[collection]) { try { await loadCollectionRecords(collection); } catch (e) {} }
    await renderReaderContent(rec);
    pushRecent(collection, number);
  }
  window.HadithLibOpenReader = openReader;

  function closeReader() {
    const modal = document.getElementById('hadithReaderModal');
    if (modal) modal.classList.remove('open');
  }

  /* ================================================================
     10. Recently Read (local only, capped, clearable)
  ================================================================ */
  const RECENT_KEY = 'loi_hadith_recent';
  const RECENT_CAP = 20;
  function loadRecent() { try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); } catch (e) { return []; } }
  function saveRecent(list) { try { localStorage.setItem(RECENT_KEY, JSON.stringify(list)); } catch (e) {} }
  function pushRecent(collection, number) {
    let list = loadRecent();
    const id = collection + '-' + number;
    list = list.filter(function (x) { return x.id !== id; });
    list.unshift({ id: id, collection: collection, number: number, at: Date.now() });
    if (list.length > RECENT_CAP) list = list.slice(0, RECENT_CAP);
    saveRecent(list);
    renderRecent();
  }
  function clearRecent() { saveRecent([]); renderRecent(); window.showToast && window.showToast(tt('hl_recent_cleared')); }

  function renderRecent() {
    const list = loadRecent();
    const block = document.getElementById('hlRecentBlock');
    const wrap = document.getElementById('hlRecentList');
    if (!block || !wrap) return;
    if (!list.length) { block.style.display = 'none'; return; }
    block.style.display = 'block';
    wrap.innerHTML = list.map(function (r, idx) {
      return '<div class="hl-recent-item" data-collection="' + escAttr(r.collection) + '" data-number="' + escAttr(r.number) + '" data-idx="' + idx + '">' +
        '<div class="hl-recent-item-main"><div class="hl-recent-item-title">' + collectionDisplayName(r.collection) + ' — ' + tt('hadith_label') + ' ' + r.number + '</div></div>' +
        '<svg class="li-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></div>';
    }).join('');
  }

  /* ================================================================
     11. Hadith of the Day — deterministic, verified data only
  ================================================================ */
  function hashStr(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) { h = ((h << 5) - h + s.charCodeAt(i)) | 0; }
    return Math.abs(h);
  }

  async function renderHotd() {
    const el = document.getElementById('hlHotd');
    if (!el) return;
    el.innerHTML = '<div class="hl-hotd-label">' + tt('hl_hotd_title') + '</div><div class="hl-hotd-empty">' + tt('hadith_loading') + '</div>';
    const curated = (typeof HADITH_REFS !== 'undefined' ? HADITH_REFS : []).map(function (r) { return { collection: r.collection, number: r.number }; });
    let pool = curated.slice();
    try {
      const keys = await downloadedKeys();
      keys.forEach(function (k) { pool.push({ collection: k, number: 1 }); });
    } catch (e) {}
    pool.sort(sortByCollectionThenNumber);
    if (!pool.length) {
      el.innerHTML = '<div class="hl-hotd-label">' + tt('hl_hotd_title') + '</div><div class="hl-hotd-empty">' + tt('hl_reader_unavailable') + '</div>';
      return;
    }
    const seed = new Date().toISOString().slice(0, 10);
    const idx = hashStr(seed) % pool.length;
    const pick = pool[idx];
    let rec = null;
    try { rec = await window.fetchHadith(pick); } catch (e) { rec = null; }
    if (!rec || !rec.ar || !rec.en) {
      el.innerHTML = '<div class="hl-hotd-label">' + tt('hl_hotd_title') + '</div><div class="hl-hotd-empty">' + tt('hl_reader_unavailable') + '</div>';
      return;
    }
    el.innerHTML =
      '<div class="hl-hotd-label">' + svgVerified() + ' ' + tt('hl_hotd_title') + '</div>' +
      '<div class="hl-hotd-ar arabic">' + rec.ar + '</div>' +
      '<div class="hl-hotd-tr">' + (rec.bn ? rec.bn : rec.en) + '</div>' +
      '<div class="hl-hotd-foot"><span class="hl-hotd-ref">' + collectionDisplayName(rec.collection) + ' • ' + tt('hadith_label') + ' ' + rec.number + '</span>' +
      '<button type="button" class="btn btn-outline" id="hlHotdReadBtn">' + tt('hl_hotd_read_full') + '</button></div>';
    const btn = document.getElementById('hlHotdReadBtn');
    if (btn) btn.onclick = function () { openReader(rec.collection, rec.number); };
  }

  /* ================================================================
     12. Event wiring
  ================================================================ */
  function wireEvents() {
    const searchInput = document.getElementById('hlSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        clearTimeout(searchDebounce);
        const val = searchInput.value;
        searchDebounce = setTimeout(function () { runSearch(val); }, 320);
      });
    }
    const clearBtn = document.getElementById('hlSearchClear');
    if (clearBtn) clearBtn.addEventListener('click', function () {
      if (searchInput) searchInput.value = '';
      runSearch('');
    });

    const resultsBack = document.getElementById('hlResultsBack');
    if (resultsBack) resultsBack.addEventListener('click', function () {
      hideResultsBlock();
      if (searchInput) searchInput.value = '';
      renderSearchMeta('');
    });

    const loadMoreBtn = document.getElementById('hlLoadMoreBtn');
    if (loadMoreBtn) loadMoreBtn.addEventListener('click', function () { resultsPage++; renderResultsPage(false); });

    const resultsGrid = document.getElementById('hlResultsGrid');
    if (resultsGrid) resultsGrid.addEventListener('click', function (e) {
      const bmBtn = e.target.closest('.hl-card-bookmark');
      if (bmBtn) {
        const id = bmBtn.getAttribute('data-id');
        window.toggleBookmark && window.toggleBookmark(id);
        bmBtn.classList.toggle('saved', !!(window.isBookmarked && window.isBookmarked(id)));
        window.showToast && window.showToast(tt('bookmark_updated'));
        return;
      }
      const copyBtn = e.target.closest('.hl-card-copy');
      if (copyBtn) {
        const c = copyBtn.getAttribute('data-collection'), n = copyBtn.getAttribute('data-number');
        const rec = (collectionRecordsCache[c] || []).filter(function (r) { return String(r.number) === String(n); })[0];
        if (rec && navigator.clipboard) navigator.clipboard.writeText(buildShareText(rec)).then(function () { window.showToast && window.showToast(tt('copied')); });
        return;
      }
      const card = e.target.closest('.hl-result-card');
      if (card) {
        const list = currentResults ? applyFiltersAndSort(currentResults.list).map(function (r) { return { collection: r.collection, number: r.number }; }) : null;
        const c = card.getAttribute('data-collection'), n = card.getAttribute('data-number');
        const idx = list ? list.findIndex(function (r) { return String(r.collection) === c && String(r.number) === n; }) : -1;
        openReader(c, n, list, idx);
      }
    });

    const topicsGrid = document.getElementById('hlTopicsGrid');
    if (topicsGrid) topicsGrid.addEventListener('click', function (e) {
      const chip = e.target.closest('.hl-topic-chip');
      if (chip) openTopic(chip.getAttribute('data-key'));
    });

    const colGrid = document.getElementById('hlCollectionsGrid');
    if (colGrid) colGrid.addEventListener('click', function (e) {
      const dl = e.target.closest('.hl-dl-btn');
      if (dl) { downloadCollection(dl.getAttribute('data-key')); return; }
      const rm = e.target.closest('.hl-rm-btn');
      if (rm) {
        const key = rm.getAttribute('data-key');
        if (window.confirm(tt('hl_remove_confirm'))) {
          removeCollection(key).then(function () { window.showToast && window.showToast(tt('hl_removed_msg')); });
        }
        return;
      }
      const browse = e.target.closest('.hl-browse-btn');
      if (browse) { openCollectionBrowse(browse.getAttribute('data-key')); return; }
      const card = e.target.closest('.hl-col-card');
      if (card && !e.target.closest('button')) { openCollectionBrowse(card.getAttribute('data-key')); }
    });

    const recentList = document.getElementById('hlRecentList');
    if (recentList) recentList.addEventListener('click', function (e) {
      const item = e.target.closest('.hl-recent-item');
      if (!item) return;
      const list = loadRecent();
      const idx = parseInt(item.getAttribute('data-idx'), 10);
      openReader(item.getAttribute('data-collection'), item.getAttribute('data-number'),
        list.map(function (r) { return { collection: r.collection, number: r.number }; }), idx);
    });
    const clearRecentBtn = document.getElementById('hlClearRecentBtn');
    if (clearRecentBtn) clearRecentBtn.addEventListener('click', clearRecent);

    // Reader modal chrome
    const modal = document.getElementById('hadithReaderModal');
    const closeBtn = document.getElementById('hrCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeReader);
    if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) closeReader(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal && modal.classList.contains('open')) closeReader(); });

    const prevBtn = document.getElementById('hrPrevBtn');
    const nextBtn = document.getElementById('hrNextBtn');
    if (prevBtn) prevBtn.addEventListener('click', function () {
      if (!readerContext || !readerContext.list || readerContext.idx <= 0) return;
      const newIdx = readerContext.idx - 1;
      const item = readerContext.list[newIdx];
      openReader(item.collection, item.number, readerContext.list, newIdx);
    });
    if (nextBtn) nextBtn.addEventListener('click', function () {
      if (!readerContext || !readerContext.list || readerContext.idx >= readerContext.list.length - 1) return;
      const newIdx = readerContext.idx + 1;
      const item = readerContext.list[newIdx];
      openReader(item.collection, item.number, readerContext.list, newIdx);
    });
  }

  /* ================================================================
     13. Language-switch refresh hook (called from index.html's
     refreshDynamicSections()) + init
  ================================================================ */
  window.HadithLibRefresh = function () {
    try { renderFilters(); } catch (e) {}
    try { renderCollectionsGrid(); } catch (e) {}
    try { renderTopicsGrid(); } catch (e) {}
    try { renderRecent(); } catch (e) {}
    try { renderHotd(); } catch (e) {}
    try { if (currentResults) { showResultsBlock(currentResults.title); renderResultsPage(false); } } catch (e) {}
    try {
      const input = document.getElementById('hlSearchInput');
      if (input && input.value) renderSearchMeta(tt('hl_search_offline_note'));
    } catch (e) {}
  };

  async function init() {
    await refreshMetaCache();
    wireEvents();
    renderFilters();
    await renderCollectionsGrid();
    await renderTopicsGrid();
    renderRecent();
    await renderHotd();
    try { SEARCH_INDEX = buildSearchIndex(); } catch (e) {}
  }
  init();
})();
