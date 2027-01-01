/* ============================================================
   LAND OF ISLAM — PHASE-1 UPGRADE
   i18n-extend.js

   Adds translation keys for all NEW UI introduced by the five
   approved upgrades (nav/mega-menu, learning paths, source
   verification, auth/dashboard, reader + search controls).

   This file does NOT redefine I18N_UI — it merges into the same
   object the main inline <script> already created (I18N_UI is a
   top-level `const` in a classic script, so — like window.LOIOfflineDB
   is used by the main script — its *binding* is visible to any later
   classic <script> in the same document). If, for any reason, this
   script is loaded on a page that does not define I18N_UI (e.g. a
   future refactor), it falls back to creating window.I18N_UI so it
   never throws.
   ============================================================ */
(function () {
  'use strict';

  var target;
  try { target = I18N_UI; } catch (e) { window.I18N_UI = window.I18N_UI || {}; target = window.I18N_UI; }

  function tr(bn, en, ar) { return { bn: bn, en: en, ar: ar }; }

  var NEW_KEYS = {
    /* ---------- Primary nav / Explore mega-menu ---------- */
    nav_learn: tr('শিখুন', 'Learn', 'تعلّم'),
    nav_explore: tr('আরও দেখুন', 'Explore', 'استكشف'),
    nav_dashboard: tr('ড্যাশবোর্ড', 'Dashboard', 'لوحتي'),
    nav_signin: tr('সাইন ইন', 'Sign In', 'تسجيل الدخول'),
    nav_search_mobile: tr('খুঁজুন', 'Search', 'بحث'),
    explore_menu_title: tr('আরও দেখুন', 'Explore more', 'استكشف المزيد'),
    explore_group_learn: tr('জ্ঞান ও ইতিহাস', 'Knowledge & History', 'المعرفة والتاريخ'),
    explore_group_tools: tr('টুলস', 'Tools', 'أدوات'),
    explore_group_site: tr('সাইট', 'Site', 'الموقع'),

    /* ---------- Homepage restructure ---------- */
    home_continue_title: tr('যেখানে রেখেছিলেন সেখান থেকে চালিয়ে যান', 'Continue Learning', 'أكمل من حيث توقفت'),
    home_continue_empty: tr('এখনো কোনো লেসন শুরু করেননি। একটি লার্নিং পাথ বেছে শুরু করুন।', "You haven't started a lesson yet. Pick a learning path to begin.", 'لم تبدأ درسًا بعد. اختر مسار تعلّم لتبدأ.'),
    home_continue_cta: tr('চালিয়ে যান', 'Continue', 'أكمل'),
    home_start_cta: tr('শেখা শুরু করুন', 'Start Learning', 'ابدأ التعلّم'),
    home_what_learn_title: tr('আজ কী শিখতে চান?', 'What Would You Like to Learn Today?', 'ماذا تريد أن تتعلّم اليوم؟'),
    home_what_learn_sub: tr('ধাপে ধাপে সাজানো লার্নিং পাথ থেকে বেছে নিন — নির্ভরযোগ্য উৎস থেকে যাচাইকৃত বিষয়বস্তু।', 'Choose from structured, step-by-step learning paths built from verified sources.', 'اختر من مسارات تعلّم منظمة خطوة بخطوة مبنية على مصادر موثّقة.'),
    home_paths_view_all: tr('সব পাথ দেখুন', 'View All Paths', 'عرض كل المسارات'),
    home_quran_shortcut_title: tr('কুরআন পড়ুন', 'Read the Quran', 'اقرأ القرآن'),
    home_quran_last_read: tr('সর্বশেষ পঠিত', 'Last read', 'آخر قراءة'),
    home_quran_shortcut_cta: tr('কুরআন রিডারে যান', 'Open Quran Reader', 'افتح قارئ القرآن'),
    home_daily_title: tr('আজকের আয়াত, হাদীস ও দোয়া', "Today's Ayah, Hadith & Dua", 'آية اليوم والحديث والدعاء'),
    home_daily_tab_ayah: tr('আয়াত', 'Ayah', 'آية'),
    home_daily_tab_hadith: tr('হাদীস', 'Hadith', 'حديث'),
    home_daily_tab_dua: tr('দোয়া', 'Dua', 'دعاء'),
    home_daily_loading: tr('লোড হচ্ছে…', 'Loading…', 'جارٍ التحميل…'),
    home_daily_offline: tr('অফলাইনে আছেন — সংরক্ষিত কনটেন্ট দেখানো হচ্ছে যদি থাকে।', 'You are offline — showing saved content if available.', 'أنت غير متصل — تُعرض المحتويات المحفوظة إن وُجدت.'),
    home_routine_title: tr('দৈনন্দিন ইসলামিক রুটিন', 'Daily Islamic Routine', 'الروتين الإسلامي اليومي'),
    home_routine_sub: tr('আজকের জন্য আপনার ছোট ছোট আমলগুলো চিহ্নিত করুন — শুধু আপনার ডিভাইসে সংরক্ষিত হয়।', "Check off today's small acts of worship — saved only on this device.", 'تتبّع أعمالك اليومية البسيطة — تُحفظ على جهازك فقط.'),
    routine_fajr: tr('ফজর', 'Fajr', 'الفجر'),
    routine_dhuhr: tr('যোহর', 'Dhuhr', 'الظهر'),
    routine_asr: tr('আসর', 'Asr', 'العصر'),
    routine_maghrib: tr('মাগরিব', 'Maghrib', 'المغرب'),
    routine_isha: tr('এশা', 'Isha', 'العشاء'),
    routine_quran: tr('কুরআন তিলাওয়াত', 'Quran reading', 'قراءة القرآن'),
    routine_dhikr: tr('জিকির / তাসবিহ', 'Dhikr / Tasbih', 'الذكر / التسبيح'),
    routine_dua: tr('দোয়া মুখস্থ/পাঠ', 'Dua practice', 'ممارسة الدعاء'),
    home_popular_title: tr('জনপ্রিয় ও প্রস্তাবিত লেসন', 'Popular & Recommended Lessons', 'الدروس الشائعة والمقترحة'),
    home_quiz_challenge_title: tr('আজকের কুইজ চ্যালেঞ্জ', "Today's Quiz Challenge", 'تحدي اليوم'),
    home_quiz_challenge_sub: tr('আপনার জ্ঞান যাচাই করুন এবং XP অর্জন করুন', 'Test your knowledge and earn XP', 'اختبر معرفتك واكسب نقاط الخبرة'),
    home_quiz_challenge_cta: tr('কুইজ খেলুন', 'Play Quiz', 'العب الاختبار'),
    home_recent_title: tr('সাম্প্রতিক কনটেন্ট', 'Recently Added Content', 'المحتوى المضاف حديثًا'),
    home_recent_sub: tr('নতুন যুক্ত নিবন্ধ — প্রতিটির সাথে উৎস ও পর্যালোচনার অবস্থা দেখানো আছে।', 'New articles, each shown with its sources and review status.', 'مقالات جديدة، مع عرض مصادر كل منها وحالة مراجعتها.'),

    /* ---------- Learning Paths (Upgrade 2) ---------- */
    learn_hub_title: tr('লার্নিং পাথ', 'Learning Paths', 'مسارات التعلّم'),
    learn_hub_sub: tr('ধাপে ধাপে ইসলাম শিখুন — নিবন্ধন ছাড়াই ব্রাউজ করুন, সাইন ইন করলে অগ্রগতি ক্লাউডে সংরক্ষিত হবে।', 'Learn Islam step by step — browse without an account; sign in to sync your progress to the cloud.', 'تعلّم الإسلام خطوة بخطوة — تصفّح دون حساب، وسجّل الدخول لمزامنة تقدّمك.'),
    learn_level_beginner: tr('বিগিনার', 'Beginner', 'مبتدئ'),
    learn_level_intermediate: tr('ইন্টারমিডিয়েট', 'Intermediate', 'متوسط'),
    learn_level_advanced: tr('অ্যাডভান্সড', 'Advanced', 'متقدم'),
    learn_lessons_count: tr('টি লেসন', 'lessons', 'دروس'),
    learn_duration: tr('আনুমানিক সময়', 'Estimated duration', 'المدة المقدرة'),
    learn_continue: tr('চালিয়ে যান', 'Continue', 'أكمل'),
    learn_start: tr('শুরু করুন', 'Start', 'ابدأ'),
    learn_locked: tr('লকড', 'Locked', 'مغلق'),
    learn_completed: tr('সম্পন্ন', 'Completed', 'مكتمل'),
    learn_available: tr('উপলব্ধ', 'Available', 'متاح'),
    learn_objectives: tr('শেখার উদ্দেশ্য', 'Learning objectives', 'أهداف التعلّم'),
    learn_prerequisites: tr('পূর্বশর্ত', 'Prerequisites', 'المتطلبات السابقة'),
    learn_outline: tr('কোর্সের রূপরেখা', 'Course outline', 'مخطط الدورة'),
    learn_progress: tr('অগ্রগতি', 'Progress', 'التقدّم'),
    learn_none_prereq: tr('কোনোটি নেই', 'None', 'لا يوجد'),
    lesson_objectives: tr('এই লেসনে যা শিখবেন', 'What you will learn', 'ماذا ستتعلم'),
    lesson_evidence_quran: tr('কুরআনের দলিল', 'Quran evidence', 'الدليل من القرآن'),
    lesson_evidence_hadith: tr('হাদীসের দলিল', 'Hadith evidence', 'الدليل من الحديث'),
    lesson_explanation: tr('সহজ ব্যাখ্যা', 'Simple explanation', 'شرح مبسّط'),
    lesson_key_points: tr('মূল বিষয়সমূহ', 'Key points', 'النقاط الرئيسية'),
    lesson_application: tr('বাস্তব প্রয়োগ', 'Practical application', 'التطبيق العملي'),
    lesson_related: tr('সম্পর্কিত কনটেন্ট', 'Related content', 'محتوى ذو صلة'),
    lesson_quiz: tr('ছোট্ট কুইজ', 'Quick quiz', 'اختبار سريع'),
    lesson_bookmark: tr('বুকমার্ক', 'Bookmark', 'إضافة إلى المفضلة'),
    lesson_note: tr('ব্যক্তিগত নোট', 'Personal note', 'ملاحظة شخصية'),
    lesson_note_ph: tr('আপনার নোট লিখুন…', 'Write your note…', 'اكتب ملاحظتك…'),
    lesson_mark_complete: tr('সম্পন্ন হিসেবে চিহ্নিত করুন', 'Mark as complete', 'وضع علامة مكتمل'),
    lesson_prev: tr('পূর্ববর্তী', 'Previous', 'السابق'),
    lesson_next: tr('পরবর্তী', 'Next', 'التالي'),
    lesson_planned: tr('পরিকল্পিত — শীঘ্রই আসছে', 'Planned — coming soon', 'مخطَّط — قريبًا'),
    lesson_awaiting_review: tr('উৎস যাচাইয়ের অপেক্ষায়', 'Awaiting source review', 'بانتظار مراجعة المصدر'),
    lesson_continue_reading: tr('যেখানে ছিলেন সেখান থেকে পড়ুন', 'Continue where you left off', 'أكمل من حيث توقفت'),
    guest_progress_note: tr('গেস্ট মোড: অগ্রগতি শুধু এই ডিভাইসে সংরক্ষিত হচ্ছে।', 'Guest mode: progress is saved only on this device.', 'وضع الزائر: يُحفظ تقدّمك على هذا الجهاز فقط.'),
    merge_progress_title: tr('গেস্ট অগ্রগতি একত্র করুন?', 'Merge your guest progress?', 'دمج تقدّم الزائر؟'),
    merge_progress_body: tr('আপনার এই ডিভাইসে সংরক্ষিত অগ্রগতি, বুকমার্ক বা নোট পাওয়া গেছে। এগুলো আপনার অ্যাকাউন্টের সাথে একত্র করতে চান?', 'We found progress, bookmarks or notes saved on this device. Merge it into your account without losing anything?', 'وجدنا تقدّمًا محفوظًا على هذا الجهاز. هل تريد دمجه في حسابك دون فقدان أي شيء؟'),
    merge_progress_yes: tr('হ্যাঁ, একত্র করুন', 'Yes, merge it', 'نعم، ادمجه'),
    merge_progress_no: tr('না, রাখুন আলাদা', 'No, keep separate', 'لا، أبقهما منفصلين'),

    /* Path titles/descriptions */
    path_foundations_title: tr('ইসলামের ভিত্তি', 'Foundations of Islam', 'أسس الإسلام'),
    path_foundations_desc: tr('ঈমান, ইসলামের পাঁচ স্তম্ভ ও মৌলিক বিশ্বাস', 'Iman, the five pillars, and core beliefs', 'الإيمان وأركان الإسلام الخمسة والعقائد الأساسية'),
    path_salah_title: tr('ধাপে ধাপে সালাত', 'Salah Step by Step', 'الصلاة خطوة بخطوة'),
    path_salah_desc: tr('অজু থেকে সালাম পর্যন্ত নামাজের প্রতিটি ধাপ', 'Every step of prayer, from wudu to the final salam', 'كل خطوة من خطوات الصلاة، من الوضوء إلى السلام'),
    path_quran_title: tr('কুরআন বোঝা', 'Understand the Quran', 'فهم القرآن'),
    path_quran_desc: tr('কুরআন পড়া, অর্থ ও তাফসীরের সূচনা', 'An introduction to reading, meaning, and tafsir', 'مقدمة في القراءة والمعنى والتفسير'),
    path_seerah_title: tr('নবী মুহাম্মদ ﷺ-এর জীবনী', 'Life of Prophet Muhammad ﷺ', 'سيرة النبي محمد ﷺ'),
    path_seerah_desc: tr('মক্কা থেকে মদীনা — বিশ্বনবীর জীবনের সংক্ষিপ্ত সিরাত', "From Makkah to Madinah — a concise seerah", 'من مكة إلى المدينة — سيرة موجزة'),
    path_dua_sunnah_title: tr('দৈনন্দিন দোয়া ও সুন্নাহ', 'Daily Dua and Sunnah', 'الأدعية والسنن اليومية'),
    path_dua_sunnah_desc: tr('সকাল-সন্ধ্যা, ঘুম, খাবারের দোয়া ও সুন্নাহ আমল', 'Morning/evening, sleep, meal duas, and sunnah practices', 'أدعية الصباح والمساء والنوم والطعام والسنن'),
    path_character_title: tr('ইসলামিক চরিত্র ও আদব', 'Islamic Character and Manners', 'الأخلاق والآداب الإسلامية'),
    path_character_desc: tr('সততা, ধৈর্য, বিনয় ও উত্তম আচরণ', 'Honesty, patience, humility, and good conduct', 'الصدق والصبر والتواضع وحسن الخلق'),
    path_newmuslim_title: tr('নওমুসলিমদের জন্য', 'New Muslim Learning Path', 'مسار المسلم الجديد'),
    path_newmuslim_desc: tr('নতুন মুসলিমদের জন্য প্রথম ধাপসমূহ', 'First steps for someone newly embracing Islam', 'الخطوات الأولى لمن أسلم حديثًا'),
    path_kids_title: tr('শিশু ও কিশোরদের জন্য', 'Children and Teen Learning Path', 'مسار الأطفال والفتيان'),
    path_kids_desc: tr('সহজ ভাষায় ছোটদের জন্য ইসলামের পরিচিতি', 'A simple, age-appropriate introduction to Islam', 'مقدمة مبسطة عن الإسلام للصغار'),

    /* ---------- Source verification (Upgrade 3) ---------- */
    verify_source_pending: tr('উৎস পর্যালোচনাধীন', 'Source Pending', 'المصدر قيد المراجعة'),
    verify_source_verified: tr('উৎস যাচাইকৃত', 'Source Verified', 'تم التحقق من المصدر'),
    verify_translation_checked: tr('অনুবাদ যাচাইকৃত', 'Translation Checked', 'تمت مراجعة الترجمة'),
    verify_scholar_review_pending: tr('আলিমের পর্যালোচনাধীন', 'Scholar Review Pending', 'بانتظار مراجعة عالم'),
    verify_scholar_reviewed: tr('আলিম কর্তৃক পর্যালোচিত', 'Scholar Reviewed', 'راجعه عالم شرعي'),
    verify_needs_correction: tr('সংশোধন প্রয়োজন', 'Needs Correction', 'يحتاج إلى تصحيح'),
    verify_archived: tr('আর্কাইভকৃত', 'Archived', 'مؤرشف'),
    verify_popover_meaning: tr('এই স্ট্যাটাসের অর্থ', 'What this status means', 'ماذا يعني هذا الوضع'),
    verify_popover_reference: tr('সঠিক রেফারেন্স', 'Exact reference', 'المرجع الدقيق'),
    verify_popover_last_checked: tr('সর্বশেষ যাচাই', 'Last verification date', 'تاريخ آخر مراجعة'),
    verify_popover_reviewer: tr('পর্যালোচক', 'Reviewer', 'المراجع'),
    verify_popover_reviewer_none: tr('এখনো কোনো আলিম কর্তৃক আনুষ্ঠানিকভাবে পর্যালোচিত হয়নি।', 'Not yet formally reviewed by an authorized scholar.', 'لم تتم مراجعتها رسميًا من قبل عالم مخوَّل بعد.'),
    verify_report_btn: tr('ভুল রিপোর্ট করুন', 'Report an Error', 'الإبلاغ عن خطأ'),
    verify_meaning_source_pending: tr('এই কনটেন্টটি এখনো কেউ মূল উৎসের সাথে মিলিয়ে যাচাই করেননি।', 'Nobody has checked this content against its original source yet.', 'لم يراجع أحد هذا المحتوى مقابل مصدره الأصلي بعد.'),
    verify_meaning_source_verified: tr('একজন সম্পাদক এই কনটেন্টটি তার উৎসের সাথে মিলিয়ে যাচাই করেছেন।', 'An editor has checked this content against its exact source.', 'قام محرر بمراجعة هذا المحتوى مقابل مصدره.'),
    verify_meaning_translation_checked: tr('অনুবাদটি মূল উৎসের সাথে মিলিয়ে দেখা হয়েছে।', 'The translation has been checked against the original source.', 'تمت مراجعة الترجمة مقابل المصدر الأصلي.'),
    verify_meaning_scholar_review_pending: tr('একজন যোগ্য আলিম কর্তৃক আনুষ্ঠানিক পর্যালোচনার অপেক্ষায় রয়েছে।', 'This is waiting for formal review by a qualified scholar reviewer.', 'ينتظر مراجعة رسمية من قبل عالم شرعي مؤهل.'),
    verify_meaning_scholar_reviewed: tr('এই কনটেন্টটি প্ল্যাটফর্মের নিবন্ধিত আলিম পর্যালোচক দ্বারা অনুমোদিত হয়েছে।', "This content has been approved by the platform's registered scholar reviewer.", 'تمت الموافقة على هذا المحتوى من قبل المراجع الشرعي المسجَّل في المنصة.'),
    verify_meaning_needs_correction: tr('একটি সমস্যা চিহ্নিত হয়েছে এবং এটি সংশোধনের অপেক্ষায় আছে।', 'An issue has been identified and this is awaiting correction.', 'تم تحديد مشكلة وهي بانتظار التصحيح.'),
    verify_meaning_archived: tr('এই কনটেন্টটি আর সক্রিয়ভাবে দেখানো হচ্ছে না।', 'This content is no longer actively shown.', 'لم يعد هذا المحتوى يُعرض بشكل نشط.'),
    report_modal_title: tr('একটি সমস্যা রিপোর্ট করুন', 'Report an Error', 'الإبلاغ عن مشكلة'),
    report_type_label: tr('সমস্যার ধরন', 'Type of concern', 'نوع المشكلة'),
    report_type_arabic: tr('আরবি টেক্সট সমস্যা', 'Arabic text issue', 'مشكلة في النص العربي'),
    report_type_translation: tr('অনুবাদ সমস্যা', 'Translation issue', 'مشكلة في الترجمة'),
    report_type_reference: tr('ভুল রেফারেন্স', 'Wrong reference', 'مرجع خاطئ'),
    report_type_typo: tr('বানান/টাইপো সমস্যা', 'Typographical problem', 'خطأ مطبعي'),
    report_type_audio: tr('অডিও কাজ করছে না', 'Broken audio', 'الصوت لا يعمل'),
    report_type_link: tr('লিংক কাজ করছে না', 'Broken link', 'رابط معطل'),
    report_type_other: tr('অন্যান্য উদ্বেগ', 'Other concern', 'مشكلة أخرى'),
    report_desc_label: tr('বিস্তারিত লিখুন', 'Describe the issue', 'صف المشكلة'),
    report_desc_ph: tr('সমস্যাটি কী, তা লিখুন…', 'What is wrong?', 'ما هي المشكلة؟'),
    report_email_label: tr('আপনার ইমেইল (ঐচ্ছিক)', 'Your email (optional)', 'بريدك الإلكتروني (اختياري)'),
    report_submit: tr('রিপোর্ট পাঠান', 'Submit Report', 'إرسال البلاغ'),
    report_success: tr('ধন্যবাদ! আপনার রিপোর্ট পাঠানো হয়েছে।', 'Thank you. Your report has been sent.', 'شكرًا لك. تم إرسال بلاغك.'),
    report_offline_note: tr('ইন্টারনেট সংযোগ না থাকলে রিপোর্টটি এই ডিভাইসে সংরক্ষিত থাকবে এবং পরে পাঠানো হবে।', 'If you are offline, your report is saved on this device and sent later.', 'إذا لم يكن لديك اتصال، يُحفظ بلاغك على هذا الجهاز ويُرسل لاحقًا.'),
    report_cancel: tr('বাতিল', 'Cancel', 'إلغاء'),

    /* ---------- Auth / Dashboard (Upgrade 4) ---------- */
    auth_title_login: tr('সাইন ইন করুন', 'Sign In', 'تسجيل الدخول'),
    auth_title_register: tr('অ্যাকাউন্ট তৈরি করুন', 'Create Account', 'إنشاء حساب'),
    auth_title_reset: tr('পাসওয়ার্ড রিসেট', 'Reset Password', 'إعادة تعيين كلمة المرور'),
    auth_email: tr('ইমেইল', 'Email', 'البريد الإلكتروني'),
    auth_password: tr('পাসওয়ার্ড', 'Password', 'كلمة المرور'),
    auth_confirm_password: tr('পাসওয়ার্ড নিশ্চিত করুন', 'Confirm password', 'تأكيد كلمة المرور'),
    auth_login_btn: tr('সাইন ইন', 'Sign In', 'تسجيل الدخول'),
    auth_register_btn: tr('অ্যাকাউন্ট তৈরি করুন', 'Create Account', 'إنشاء حساب'),
    auth_reset_btn: tr('রিসেট লিংক পাঠান', 'Send Reset Link', 'إرسال رابط إعادة التعيين'),
    auth_google_btn: tr('Google দিয়ে চালিয়ে যান', 'Continue with Google', 'المتابعة باستخدام Google'),
    auth_signout: tr('সাইন আউট', 'Sign Out', 'تسجيل الخروج'),
    auth_switch_to_register: tr('অ্যাকাউন্ট নেই? তৈরি করুন', "Don't have an account? Create one", 'ليس لديك حساب؟ أنشئ واحدًا'),
    auth_switch_to_login: tr('ইতিমধ্যে অ্যাকাউন্ট আছে? সাইন ইন করুন', 'Already have an account? Sign in', 'لديك حساب بالفعل؟ سجّل الدخول'),
    auth_forgot_password: tr('পাসওয়ার্ড ভুলে গেছেন?', 'Forgot password?', 'نسيت كلمة المرور؟'),
    auth_error_generic: tr('কিছু ভুল হয়েছে। আবার চেষ্টা করুন।', 'Something went wrong. Please try again.', 'حدث خطأ ما. يرجى المحاولة مرة أخرى.'),
    auth_success_check_email: tr('আপনার ইমেইল চেক করুন — একটি নিশ্চিতকরণ লিংক পাঠানো হয়েছে।', 'Check your email — a confirmation link has been sent.', 'تحقق من بريدك الإلكتروني — تم إرسال رابط تأكيد.'),
    auth_guest_note: tr('সাইন ইন ছাড়াই ব্রাউজ করা যাবে — আপনার অগ্রগতি এই ডিভাইসে নিরাপদে সংরক্ষিত থাকবে।', 'You can keep browsing without signing in — your progress stays safely on this device.', 'يمكنك المتابعة دون تسجيل الدخول — يُحفظ تقدّمك بأمان على هذا الجهاز.'),
    auth_not_configured: tr('ক্লাউড সাইন-ইন এখনো এই সাইটে কনফিগার করা হয়নি। গেস্ট মোড সম্পূর্ণভাবে কাজ করছে।', 'Cloud sign-in has not been configured on this site yet. Guest mode works fully.', 'لم يتم إعداد تسجيل الدخول السحابي لهذا الموقع بعد. وضع الزائر يعمل بشكل كامل.'),
    auth_loading: tr('অপেক্ষা করুন…', 'Please wait…', 'يرجى الانتظار…'),

    dash_title: tr('আমার ড্যাশবোর্ড', 'My Dashboard', 'لوحتي'),
    dash_greeting: tr('আসসালামু আলাইকুম', 'Assalamu Alaikum', 'السلام عليكم'),
    dash_continue_learning: tr('চালিয়ে যান', 'Continue Learning', 'أكمل التعلّم'),
    dash_enrolled_paths: tr('নথিভুক্ত লার্নিং পাথ', 'Enrolled Learning Paths', 'مسارات التعلّم المسجّلة'),
    dash_quran_progress: tr('কুরআন পঠন অগ্রগতি', 'Quran Reading Progress', 'تقدّم قراءة القرآن'),
    dash_last_read: tr('সর্বশেষ পঠিত সূরা/আয়াত', 'Last Read Surah / Ayah', 'آخر سورة / آية مقروءة'),
    dash_saved_verses: tr('সংরক্ষিত আয়াত', 'Saved Verses', 'الآيات المحفوظة'),
    dash_saved_hadith: tr('সংরক্ষিত হাদীস', 'Saved Hadith', 'الأحاديث المحفوظة'),
    dash_saved_dua: tr('সংরক্ষিত দোয়া', 'Saved Duas', 'الأدعية المحفوظة'),
    dash_saved_names: tr('সংরক্ষিত নাম', 'Saved Names', 'الأسماء المحفوظة'),
    dash_bookmarked_lessons: tr('বুকমার্ককৃত লেসন', 'Bookmarked Lessons', 'الدروس المفضلة'),
    dash_notes: tr('ব্যক্তিগত নোট', 'Personal Notes', 'الملاحظات الشخصية'),
    dash_quiz_history: tr('কুইজের ইতিহাস', 'Quiz History', 'سجل الاختبارات'),
    dash_xp_achievements: tr('XP ও অর্জনসমূহ', 'XP & Achievements', 'نقاط الخبرة والإنجازات'),
    dash_streak: tr('লার্নিং স্ট্রিক', 'Learning Streak', 'سلسلة التعلّم اليومية'),
    dash_offline_downloads: tr('অফলাইন ডাউনলোড', 'Offline Downloads', 'التنزيلات دون اتصال'),
    dash_notifications: tr('নোটিফিকেশন পছন্দসমূহ', 'Notification Preferences', 'تفضيلات الإشعارات'),
    dash_language_theme: tr('ভাষা ও থিম', 'Language & Theme', 'اللغة والمظهر'),
    dash_profile_settings: tr('প্রোফাইল ও অ্যাকাউন্ট সেটিংস', 'Profile & Account Settings', 'إعدادات الملف الشخصي والحساب'),
    dash_signin_prompt: tr('বুকমার্ক, নোট, কুইজের ফল ও অগ্রগতি সব ডিভাইসে পেতে সাইন ইন করুন।', 'Sign in to have your bookmarks, notes, quiz results and progress on all your devices.', 'سجّل الدخول لتجد إشاراتك وملاحظاتك ونتائجك وتقدّمك على جميع أجهزتك.'),
    dash_empty: tr('এখনো কোনো তথ্য নেই।', 'Nothing here yet.', 'لا يوجد شيء هنا بعد.'),

    /* ---------- Reader controls (Upgrade 5) ---------- */
    reader_settings: tr('রিডার সেটিংস', 'Reader Settings', 'إعدادات القارئ'),
    reader_font_size: tr('আরবি ফন্ট সাইজ', 'Arabic font size', 'حجم الخط العربي'),
    reader_line_height: tr('লাইন উচ্চতা', 'Line height', 'ارتفاع السطر'),
    reader_translation_size: tr('অনুবাদ ফন্ট সাইজ', 'Translation font size', 'حجم خط الترجمة'),
    reader_translation_toggle: tr('অনুবাদ দেখান/লুকান', 'Show/hide translation', 'إظهار/إخفاء الترجمة'),
    reader_arabic_only: tr('শুধু আরবি মোড', 'Arabic-only focus mode', 'وضع التركيز على العربية فقط'),
    reader_reciter: tr('ক্বারী নির্বাচন', 'Reciter', 'القارئ'),
    reader_speed: tr('প্লেব্যাক গতি', 'Playback speed', 'سرعة التشغيل'),
    reader_repeat: tr('আয়াত পুনরাবৃত্তি', 'Ayah repeat', 'تكرار الآية'),
    reader_repeat_continuous: tr('ক্রমাগত', 'Continuous', 'مستمر'),
    reader_sleep_timer: tr('স্লিপ টাইমার', 'Sleep timer', 'مؤقت النوم'),
    reader_sleep_off: tr('বন্ধ', 'Off', 'إيقاف'),
    reader_memorize_mode: tr('মুখস্থ করার মোড', 'Memorization mode', 'وضع الحفظ'),
    reader_copy: tr('কপি করুন', 'Copy', 'نسخ'),
    reader_share: tr('শেয়ার করুন', 'Share', 'مشاركة'),
    reader_copied: tr('কপি হয়েছে!', 'Copied!', 'تم النسخ!'),
    reader_note_ph: tr('এই আয়াত নিয়ে নোট লিখুন…', 'Write a note on this ayah…', 'اكتب ملاحظة حول هذه الآية…'),

    report_saved_offline: tr('এখন পাঠানো যায়নি। রিপোর্টটি এই ডিভাইসে সংরক্ষিত আছে এবং পরে আবার পাঠানোর চেষ্টা করা হবে।', 'It could not be sent right now. Your report is saved on this device and will be tried again later.', 'تعذّر الإرسال الآن. حُفظ بلاغك على هذا الجهاز وستُعاد المحاولة لاحقًا.'),
    report_whatsapp_opened: tr('WhatsApp খোলা হয়েছে। রিপোর্টটি পাঠাতে সেখানে "Send" চাপুন।', 'WhatsApp has opened. Press Send there to deliver your report.', 'تم فتح واتساب. اضغط "إرسال" هناك لإيصال بلاغك.'),
    report_whatsapp_blocked: tr('WhatsApp খোলা যায়নি। পপ-আপ চালু করে আবার চেষ্টা করুন।', 'WhatsApp could not open. Allow pop-ups and try again.', 'تعذّر فتح واتساب. اسمح بالنوافذ المنبثقة وحاول مرة أخرى.'),
    report_whatsapp_note: tr('রিপোর্টটি WhatsApp-এর মাধ্যমে সরাসরি আমাদের কাছে পাঠানো হবে।', 'Your report will be sent to us through WhatsApp.', 'سيُرسل بلاغك إلينا عبر واتساب.'),
    auth_title_newpass: tr('নতুন পাসওয়ার্ড দিন', 'Set a New Password', 'تعيين كلمة مرور جديدة'),
    auth_newpass_btn: tr('পাসওয়ার্ড সংরক্ষণ করুন', 'Save Password', 'حفظ كلمة المرور'),
    auth_newpass_done: tr('আপনার নতুন পাসওয়ার্ড সংরক্ষিত হয়েছে।', 'Your new password has been saved.', 'تم حفظ كلمة المرور الجديدة.'),
    auth_password_mismatch: tr('দুটি পাসওয়ার্ড মিলছে না।', 'The two passwords do not match.', 'كلمتا المرور غير متطابقتين.'),
    auth_link_expired: tr('লিংকটির মেয়াদ শেষ হয়েছে। নতুন একটি লিংক নিন।', 'That link has expired. Request a new one.', 'انتهت صلاحية الرابط. اطلب رابطًا جديدًا.'),
    auth_reset_sent: tr('আপনার ইমেইল চেক করুন — পাসওয়ার্ড রিসেট লিংক পাঠানো হয়েছে।', 'Check your email for a password reset link.', 'تحقق من بريدك الإلكتروني لرابط إعادة تعيين كلمة المرور.'),
    auth_or: tr('অথবা ইমেইল দিয়ে', 'or with email', 'أو بالبريد الإلكتروني'),
    auth_err_login: tr('ইমেইল বা পাসওয়ার্ড ঠিক নয়।', 'The email or password is not right.', 'البريد الإلكتروني أو كلمة المرور غير صحيحة.'),
    auth_err_confirm: tr('আগে আপনার ইমেইলে পাঠানো লিংকে চাপ দিয়ে ইমেইলটি নিশ্চিত করুন।', 'First confirm your email with the link we sent you.', 'أكّد بريدك الإلكتروني أولًا عبر الرابط المرسل إليك.'),
    auth_err_exists: tr('এই ইমেইলে আগে থেকেই অ্যাকাউন্ট আছে। সাইন ইন করুন।', 'This email already has an account. Sign in instead.', 'لهذا البريد حساب بالفعل. سجّل الدخول.'),
    auth_err_weak: tr('পাসওয়ার্ডটি দুর্বল। আরও বড় একটি দিন।', 'That password is too weak. Use a longer one.', 'كلمة المرور ضعيفة. استخدم كلمة أطول.'),
    auth_err_wait: tr('অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পর আবার করুন।', 'Too many tries. Please wait a while.', 'محاولات كثيرة. انتظر قليلًا ثم أعد المحاولة.'),
    auth_signout_unsaved: tr('কিছু তথ্য এখনো অ্যাকাউন্টে জমা হয়নি। ইন্টারনেট চালু করে আবার চেষ্টা করুন। এখনই সাইন আউট করলে সেগুলো হারিয়ে যাবে।', 'Some changes are not in your account yet. Connect to the internet and try again. If you sign out now, they are lost.', 'بعض التغييرات لم تُحفظ في حسابك بعد. اتصل بالإنترنت وأعد المحاولة، وإلا ستفقدها عند الخروج الآن.'),
    auth_signout_anyway: tr('তবুও সাইন আউট করুন', 'Sign out anyway', 'تسجيل الخروج على أي حال'),
    auth_delete: tr('অ্যাকাউন্ট মুছে ফেলুন', 'Delete my account', 'حذف حسابي'),
    auth_delete_sure: tr('হ্যাঁ, স্থায়ীভাবে মুছে ফেলুন', 'Yes, delete it for good', 'نعم، احذفه نهائيًا'),
    auth_delete_warning: tr('অ্যাকাউন্ট ও এতে রাখা বুকমার্ক, নোট, কুইজের ফল ও অগ্রগতি মুছে যাবে। এটি আর ফেরানো যাবে না। নিশ্চিত হলে নিচের বোতামে আবার চাপ দিন।', 'Your account and its bookmarks, notes, quiz results and progress will be deleted. This cannot be undone. Press the button below again if you are sure.', 'سيُحذف حسابك وما فيه من إشارات وملاحظات ونتائج وتقدّم، ولا يمكن التراجع. اضغط الزر أدناه مرة أخرى للتأكيد.'),
    auth_deleted: tr('আপনার অ্যাকাউন্ট মুছে ফেলা হয়েছে।', 'Your account has been deleted.', 'تم حذف حسابك.'),
    dash_synced_note: tr('আপনার বুকমার্ক, নোট, কুইজের ফল, ব্যাজ ও অগ্রগতি এই অ্যাকাউন্টে থাকে। অন্য ডিভাইসে সাইন ইন করলে সেখানেও পাবেন।', 'Your bookmarks, notes, quiz results, badges and progress are kept in this account. Sign in on another device to find them there.', 'تُحفظ إشاراتك وملاحظاتك ونتائجك وأوسمتك وتقدّمك في هذا الحساب. سجّل الدخول على جهاز آخر لتجدها هناك.'),
    dash_local_note: tr('আপনার অগ্রগতি এই ডিভাইসে সংরক্ষিত আছে।', 'Your progress is saved on this device.', 'تقدّمك محفوظ على هذا الجهاز.'),
    /* ---------- Hadith filters ---------- */
    hadith_filter_collection: tr('সংকলন', 'Collection', 'المجموعة'),
    hadith_filter_topic: tr('বিষয়', 'Topic', 'الموضوع'),
    hadith_filter_grade: tr('গ্রেড', 'Grade', 'الدرجة'),
    hadith_filter_lang: tr('ভাষা উপলব্ধতা', 'Language availability', 'توفر اللغة'),
    hadith_filter_saved: tr('সংরক্ষিত', 'Saved', 'المحفوظ'),
    hadith_bn_unavailable: tr('এই হাদীসের বাংলা অনুবাদ এখনো উপলব্ধ নয়।', 'A Bengali translation is not yet available for this hadith.', 'لا تتوفر ترجمة باللغة البنغالية لهذا الحديث بعد.'),

    /* ---------- Search (Upgrade 5) ---------- */
    search_recent: tr('সাম্প্রতিক অনুসন্ধান', 'Recent Searches', 'عمليات البحث الأخيرة'),
    search_clear_history: tr('ইতিহাস মুছুন', 'Clear history', 'مسح السجل'),
    search_no_results: tr('কোনো ফলাফল পাওয়া যায়নি। ভিন্ন বানান বা ভাষায় চেষ্টা করুন।', 'No results found. Try a different spelling or language.', 'لا توجد نتائج. جرّب تهجئة أو لغة مختلفة.'),
    search_offline: tr('আপনি অফলাইনে আছেন — শুধুমাত্র সংরক্ষিত কনটেন্ট অনুসন্ধান করা হচ্ছে।', 'You are offline — only saved content is being searched.', 'أنت غير متصل — يتم البحث في المحتوى المحفوظ فقط.'),
    search_ref_detected: tr('রেফারেন্স শনাক্ত হয়েছে', 'Reference detected', 'تم اكتشاف مرجع'),
    search_filter_all: tr('সব', 'All', 'الكل'),
    search_type_quran: tr('কুরআন', 'Quran', 'القرآن'),
    search_type_hadith: tr('হাদীস', 'Hadith', 'الحديث'),
    search_type_dua: tr('দোয়া', 'Dua', 'الدعاء'),
    search_type_prophet: tr('নবী-রাসূল', 'Prophets', 'الأنبياء'),
    search_type_history: tr('ইতিহাস', 'History', 'التاريخ'),
    search_type_knowledge: tr('জ্ঞান', 'Knowledge', 'المعرفة'),
    search_type_learn: tr('লার্নিং পাথ', 'Learning Path', 'مسار تعلّم'),
    search_type_lesson: tr('লেসন', 'Lesson', 'درس'),
    search_type_quiz: tr('কুইজ', 'Quiz', 'اختبار'),
    search_type_name: tr('আল্লাহর নাম', 'Name of Allah', 'اسم من أسماء الله')
  };

  Object.keys(NEW_KEYS).forEach(function (k) {
    if (!target[k]) target[k] = NEW_KEYS[k];
  });

  window.LOI_NEW_I18N_KEYS = Object.keys(NEW_KEYS);

  // The main script already called applyStaticI18n() once at load, before
  // these keys existed — any [data-i18n="nav_learn"] etc. element parsed
  // before this script ran would otherwise be stuck showing the raw key.
  // Re-run it now (safe/idempotent — it just re-applies t() to every
  // [data-i18n] element) so those elements pick up their real text.
  try { if (typeof applyStaticI18n === 'function') applyStaticI18n(); } catch (e) {}
})();
