// The privacy policy and terms, in Bangla, English and Arabic. The browser shows the visitor's
// language; scripts/build.js puts the Bangla text into the pages for readers without JavaScript.
// Keep this true: change it whenever the site starts to store or send something else.
var LOI_LEGAL = (function () {
  'use strict';
  var DATE = ['১ জানুয়ারি ২০২৭', '1 January 2027', '١ يناير ٢٠٢٧'];
  var CONTACT = ['<a href="/contact">যোগাযোগ পাতা</a>', '<a href="/contact">contact page</a>', '<a href="/contact">صفحة التواصل</a>'];
  // [heading, paragraph or list]; each text is [Bangla, English, Arabic]
  var PAGES = {
    privacy: [
      [null, ['Land of Islam একটি বিনামূল্যের ইসলামিক শিক্ষার ওয়েবসাইট। এই পাতায় লেখা আছে আমরা কোন তথ্য রাখি, কেন রাখি এবং আপনি কীভাবে তা মুছতে পারেন।', 'Land of Islam is a free Islamic learning website. This page says what information we keep, why, and how you can delete it.', 'أرض الإسلام موقع تعليمي إسلامي مجاني. توضح هذه الصفحة المعلومات التي نحتفظ بها وسبب ذلك وكيف يمكنك حذفها.']],
      [['সাইন ইন ছাড়া ব্যবহার করলে', 'Using the site without signing in', 'استخدام الموقع دون تسجيل الدخول'],
       ['অ্যাকাউন্ট ছাড়াই পুরো সাইট ব্যবহার করা যায়। আপনার প্রোফাইলের নাম ও ছবি, নামাজের হিসাব, বুকমার্ক, নোট, কুইজের ফল, ব্যাজের নাম, কুরআন খতম ও হিফজের হিসাব, যাকাতের হিসাব ও পছন্দের সেটিং তখন শুধু আপনার ব্রাউজারে থাকে। ব্রাউজারের ডেটা মুছলে এগুলোও মুছে যায়।', 'You can use the whole site without an account. Your profile name and photo, prayer record, bookmarks, notes, quiz results, badge name, Quran reading plan, hifz record, zakat figures and settings then stay in your browser only. Clearing the browser data removes them.', 'يمكنك استخدام الموقع كاملًا دون حساب. يبقى اسمك وصورتك وسجل صلواتك وإشاراتك وملاحظاتك ونتائجك واسم الوسام وخطة الختم وسجل الحفظ وأرقام الزكاة وإعداداتك في متصفحك فقط، ويؤدي مسح بيانات المتصفح إلى حذفها.']],
      [['Google দিয়ে সাইন ইন করলে', 'Signing in with Google', 'تسجيل الدخول باستخدام Google'],
       [['Google থেকে আমরা আপনার নাম, ইমেইল ঠিকানা ও প্রোফাইল ছবির লিংক পাই। আপনার পাসওয়ার্ড, Gmail, কন্টাক্ট বা Drive আমরা দেখতে পাই না।', 'From Google we receive your name, email address and a link to your profile picture. We cannot see your password, Gmail, contacts or Drive.', 'نتلقى من Google اسمك وبريدك الإلكتروني ورابط صورتك. لا يمكننا رؤية كلمة مرورك أو Gmail أو جهات اتصالك أو Drive.'],
        ['এই তথ্য শুধু আপনাকে চিনতে এবং আপনার অ্যাকাউন্ট চালাতে ব্যবহার করি। বিজ্ঞাপনে ব্যবহার করি না, বিক্রি করি না।', 'We use this only to recognise you and run your account. We do not use it for advertising and do not sell it.', 'نستخدمها فقط للتعرف عليك وتشغيل حسابك. لا نستخدمها في الإعلانات ولا نبيعها.'],
        ['আপনার দেওয়া নাম ও ছবি, নামাজের হিসাব, বুকমার্ক, নোট, কুইজের ফল, ব্যাজ ও ব্যাজের নাম, পড়ার অগ্রগতি, তাসবীহের মোট সংখ্যা, রমজান প্ল্যানার, কুরআন খতম ও হিফজের হিসাব অ্যাকাউন্টে রাখা হয়, যাতে অন্য ডিভাইসেও পান।', 'The name and photo you choose, your prayer record, bookmarks, notes, quiz results, badges and badge name, reading progress, tasbih totals, Ramadan planner, Quran reading plan and hifz record are kept in the account, so you find them on your other devices.', 'يُحفظ في الحساب الاسم والصورة اللذان تختارهما وسجل صلواتك وإشاراتك وملاحظاتك ونتائجك وأوسمتك واسم الوسام وتقدّمك في القراءة ومجموع التسبيح ومخطط رمضان وخطة الختم وسجل الحفظ لتجدها على أجهزتك الأخرى.'],
        ['অন্য কোনো দর্শক এগুলো দেখতে পান না। সাইট চালানোর জন্য দায়িত্বপ্রাপ্ত ব্যক্তি ডেটাবেসে প্রবেশ করতে পারেন।', 'No other visitor can see them. The person who runs the site can access the database in order to operate it.', 'لا يستطيع أي زائر آخر رؤيتها. ويمكن للقائم على الموقع الوصول إلى قاعدة البيانات لتشغيله.']]],
      [['বার্তা ও ভুলের রিপোর্ট', 'Messages and error reports', 'الرسائل والبلاغات'],
       ['আপনি যা লেখেন, আপনার দেওয়া নাম ও ইমেইল, এবং যে পাতা থেকে পাঠিয়েছেন তার ঠিকানা আমরা রাখি। সাইন ইন করা থাকলে বার্তাটি আপনার অ্যাকাউন্টের সাথে যুক্ত থাকে। এগুলো উত্তর দেওয়া ও ভুল ঠিক করার কাজে লাগে। যোগাযোগ ফর্মে WhatsApp খুললে বার্তাটি WhatsApp দিয়ে যায়।', 'We keep what you write, the name and email you enter, and the address of the page you sent it from. If you are signed in, the message is linked to your account. We use these to answer and to fix errors. If a form opens WhatsApp, the message goes through WhatsApp instead.', 'نحتفظ بما تكتبه وبالاسم والبريد اللذين تُدخلهما وبعنوان الصفحة التي أرسلت منها. إذا كنت مسجّل الدخول تُربط الرسالة بحسابك. نستخدمها للرد وتصحيح الأخطاء. وإذا فتح النموذج واتساب فستُرسل الرسالة عبره.']],
      [['আপনার অবস্থান', 'Your location', 'موقعك'],
       ['নামাজের সময় ও কিবলার জন্য আপনি চাইলে অবস্থান ব্যবহারের অনুমতি দিতে পারেন। হিসাবটি আপনার ডিভাইসেই হয়। অবস্থান আমাদের কাছে পাঠানো হয় না।', 'You can allow your location for prayer times and the qibla. The calculation happens on your device. The location is not sent to us.', 'يمكنك السماح باستخدام موقعك لمواقيت الصلاة والقبلة. يتم الحساب على جهازك ولا يُرسل الموقع إلينا.']],
      [['যেসব সেবা আমরা ব্যবহার করি', 'Services we use', 'الخدمات التي نستخدمها'],
       [['<b>Supabase</b>: অ্যাকাউন্ট, সংরক্ষিত তথ্য ও বার্তা রাখে। ডেটাবেসটি ভারতের মুম্বাইয়ে।', '<b>Supabase</b> stores accounts, saved items and messages. The database is in Mumbai, India.', '<b>Supabase</b>: تخزّن الحسابات والعناصر المحفوظة والرسائل. تقع قاعدة البيانات في مومباي بالهند.'],
        ['<b>Vercel</b>: ওয়েবসাইটটি চালায়।', '<b>Vercel</b> hosts the website.', '<b>Vercel</b>: تستضيف الموقع.'],
        ['<b>Google</b>: সাইন ইন ও YouTube ভিডিও।', '<b>Google</b> provides sign-in and YouTube videos.', '<b>Google</b>: تسجيل الدخول وفيديوهات YouTube.'],
        ['কুরআন, হাদীস, দোয়া, তিলাওয়াত ও কিছু ছবি আসে alquran.cloud, quran.com, islamic.network, qurancdn.com, islamic.app, jsdelivr.net, GitHub ও postimg.cc থেকে।', 'Quran, hadith, duas, recitation and some images come from alquran.cloud, quran.com, islamic.network, qurancdn.com, islamic.app, jsdelivr.net, GitHub and postimg.cc.', 'يأتي القرآن والحديث والأدعية والتلاوة وبعض الصور من alquran.cloud وquran.com وislamic.network وqurancdn.com وislamic.app وjsdelivr.net وGitHub وpostimg.cc.'],
        ['যেকোনো ওয়েবসাইটের মতো, এসব সেবা কিছু পাঠানোর সময় আপনার IP ঠিকানা ও ব্রাউজারের ধরন দেখতে পারে। তাদের নিজস্ব গোপনীয়তা নীতি আছে।', 'As with any website, these services can see your IP address and browser type when they deliver something. They have their own privacy policies.', 'كما في أي موقع، يمكن لهذه الخدمات رؤية عنوان IP ونوع المتصفح عند تقديم المحتوى، ولها سياسات خصوصية خاصة بها.']]],
      [['বিজ্ঞাপন ও ট্র্যাকিং', 'Advertising and tracking', 'الإعلانات والتتبع'],
       ['আমরা বিজ্ঞাপন দেখাই না এবং দর্শকদের অনুসরণ করার কোনো টুল ব্যবহার করি না। আপনাকে সাইন ইন রাখতে ও আপনার সেটিং মনে রাখতে ব্রাউজারের স্টোরেজ ব্যবহার করি। YouTube ভিডিও চালালে YouTube নিজের তথ্য রাখতে পারে।', 'We show no advertising and use no tools that track visitors. We use browser storage to keep you signed in and remember your settings. If you play a YouTube video, YouTube may store its own data.', 'لا نعرض إعلانات ولا نستخدم أدوات لتتبع الزوار. نستخدم تخزين المتصفح لإبقائك مسجّل الدخول وتذكّر إعداداتك. وعند تشغيل فيديو من YouTube قد يخزّن YouTube بياناته الخاصة.']],
      [['আপনার তথ্য মুছে ফেলা', 'Deleting your information', 'حذف معلوماتك'],
       ['সাইন ইন করে ড্যাশবোর্ডের নিচে "অ্যাকাউন্ট মুছে ফেলুন" চাপুন। অ্যাকাউন্ট ও তাতে রাখা সবকিছু সাথে সাথে মুছে যায়। আপনার পাঠানো বার্তা ও রিপোর্ট থেকে যায়, তবে অ্যাকাউন্টের সাথে আর যুক্ত থাকে না। সেগুলোও মুছতে চাইলে {contact} থেকে জানান। অ্যাকাউন্ট যতদিন রাখবেন, তথ্য ততদিন থাকবে।', 'Sign in and press "Delete my account" at the bottom of the dashboard. The account and everything kept in it are deleted at once. Messages and reports you sent remain, but are no longer linked to an account. To have those deleted too, tell us through the {contact}. Otherwise we keep your information for as long as you keep the account.', 'سجّل الدخول واضغط "حذف حسابي" أسفل لوحتك. يُحذف الحساب وكل ما فيه فورًا. تبقى الرسائل والبلاغات التي أرسلتها دون ارتباط بحساب، ولحذفها أيضًا أخبرنا عبر {contact}. وما عدا ذلك نحتفظ بمعلوماتك ما دام حسابك قائمًا.']],
      [['পরিবর্তন ও যোগাযোগ', 'Changes and contact', 'التغييرات والتواصل'],
       ['এই নীতি বদলালে নতুন লেখা ও তারিখ এই পাতায় থাকবে। কোনো প্রশ্ন থাকলে {contact} থেকে লিখুন।', 'If this policy changes, the new text and date will be on this page. For any question, write to us through the {contact}.', 'إذا تغيّرت هذه السياسة فسيظهر النص والتاريخ الجديدان هنا. لأي سؤال راسلنا عبر {contact}.']]
    ],
    terms: [
      [null, ['Land of Islam ব্যবহার করলে আপনি নিচের সহজ শর্তগুলো মেনে নিচ্ছেন।', 'By using Land of Islam you accept these simple terms.', 'باستخدامك أرض الإسلام فإنك توافق على هذه الشروط البسيطة.']],
      [['শেখার জন্য, ফতোয়ার জন্য নয়', 'For learning, not for rulings', 'للتعلّم لا للفتوى'],
       ['সাইটটি বিনামূল্যে ইসলাম শেখার জন্য। এটি ফতোয়া দেয় না। ব্যক্তিগত মাসআলার জন্য একজন বিশ্বস্ত আলেমের কাছে জিজ্ঞাসা করুন।', 'The site is free and meant for learning about Islam. It does not give religious rulings. For a personal question, ask a scholar you trust.', 'الموقع مجاني وغرضه تعلّم الإسلام، ولا يقدّم فتاوى. في المسائل الشخصية اسأل عالمًا تثق به.']],
      [['ভুল থাকতে পারে', 'There can be mistakes', 'قد توجد أخطاء'],
       ['নামাজের সময়, হিজরি তারিখ, কিবলা ও যাকাতের ফল হিসাব করে দেখানো হয়। স্থানীয় মসজিদ বা আলেমের সাথে মিলিয়ে নিন। কোনো লেখায় ভুল দেখলে "ভুল রিপোর্ট করুন" দিয়ে জানান।', 'Prayer times, Hijri dates, the qibla and zakat results are calculated. Check them with your local mosque or a scholar. If you find a mistake in a text, please report it to us.', 'مواقيت الصلاة والتواريخ الهجرية والقبلة ونتائج الزكاة محسوبة، فراجعها مع مسجدك أو أحد العلماء. وإذا وجدت خطأ في نص فأبلغنا به.']],
      [['আপনার অ্যাকাউন্ট', 'Your account', 'حسابك'],
       ['অ্যাকাউন্ট খোলা ঐচ্ছিক। সাইটের ক্ষতি করা, অন্যের অ্যাকাউন্টে ঢোকার চেষ্টা বা ফর্ম দিয়ে আপত্তিকর বার্তা পাঠানো যাবে না। আপনি যেকোনো সময় অ্যাকাউন্ট মুছতে পারেন।', 'An account is optional. Do not harm the site, try to enter other accounts or send abusive messages through the forms. You can delete your account at any time.', 'الحساب اختياري. لا تُلحق ضررًا بالموقع ولا تحاول دخول حسابات الآخرين ولا ترسل رسائل مسيئة. يمكنك حذف حسابك في أي وقت.']],
      [['সেবা চালু থাকা', 'Availability', 'توفر الخدمة'],
       ['আমরা সাইটটি ভালো রাখার চেষ্টা করি, তবে সবসময় চালু বা নির্ভুল থাকার নিশ্চয়তা দিতে পারি না। ফিচার বদলাতে বা বন্ধ হতে পারে।', 'We try to keep the site in good order, but cannot promise that it is always available or free of errors. Features can change or end.', 'نحرص على جودة الموقع، لكن لا نضمن توفره الدائم أو خلوه من الأخطاء. وقد تتغير الميزات أو تتوقف.']],
      [['গোপনীয়তা ও যোগাযোগ', 'Privacy and contact', 'الخصوصية والتواصل'],
       ['আমরা কোন তথ্য রাখি তা <a href="/privacy">গোপনীয়তা নীতিতে</a> লেখা আছে। প্রশ্ন থাকলে {contact} থেকে লিখুন।', 'The <a href="/privacy">privacy policy</a> says what information we keep. For questions, use the {contact}.', 'توضح <a href="/privacy">سياسة الخصوصية</a> المعلومات التي نحتفظ بها. للأسئلة استخدم {contact}.']]
    ]
  };
  function html(id, l) {
    return '<div class="tool legal"><p class="note">' + ['সর্বশেষ পরিবর্তন: ', 'Last changed: ', 'آخر تغيير: '][l] + DATE[l] + '</p>' + PAGES[id].map(function (s) {
      var body = Array.isArray(s[1][0]) ? '<ul class="plain">' + s[1].map(function (x) { return '<li>' + x[l] + '</li>'; }).join('') + '</ul>' : '<p>' + s[1][l] + '</p>';
      return (s[0] ? '<h3>' + s[0][l] + '</h3>' : '') + body.replace('{contact}', CONTACT[l]);
    }).join('') + '</div>';
  }
  return { html: html };
})();
if (typeof module !== 'undefined') module.exports = LOI_LEGAL;
else (function () {
  function draw() { ['privacy', 'terms'].forEach(function (id) { document.getElementById(id + 'Root').innerHTML = LOI_LEGAL.html(id, { bn: 0, en: 1, ar: 2 }[LOI.lang()] || 0); }); }
  draw(); LOI.onLang(draw);
})();
