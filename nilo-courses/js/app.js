/* Nilo Courses v1.5.1 by Nilowave Studio. Free to use under the Nilowave Studio Licence. No accounts, no tracking: progress lives in this browser only. */
(function () {
  'use strict';
var NILO_MARK = function (s) { return '<svg class="mini-logo" viewBox="0 0 48 48" width="' + s + '" height="' + s + '" aria-hidden="true"><circle cx="24" cy="20" r="9" fill="#c9a24b"/><path d="M4 34c5-6 9-6 14 0s9 6 14 0 9-6 12 0" fill="none" stroke="#3f7d8c" stroke-width="3" stroke-linecap="round"/><path d="M4 41c5-6 9-6 14 0s9 6 14 0 9-6 12 0" fill="none" stroke="#c9a24b" stroke-width="3" stroke-linecap="round" opacity=".65"/></svg>'; };

function niloMini(kind, size) {
  var S = 'fill="none" stroke="#C9A24B" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"', F = ' fill="rgba(201,162,75,.2)"';
  var g = {
    book: '<path d="M32 14C26 9 17 9 10 11V38C17 36 26 36 32 41C38 36 47 36 54 38V11C47 9 38 9 32 14Z" ' + S + F + '/><path d="M32 14V41" ' + S + '/>',
    brief: '<rect x="11" y="18" width="42" height="26" rx="5" ' + S + F + '/><path d="M24 18v-3a4 4 0 014-4h8a4 4 0 014 4v3M11 30h42" ' + S + '/>',
    house: '<path d="M8 28L32 9L56 28" ' + S + '/><path d="M15 25V44H49V25" ' + S + F + '/><path d="M27 44V33h10v11" ' + S + '/>',
    car: '<path d="M4 38C3 38 2.5 36 3 34L5 30C6 28 8 28 10 27L24 25C28 21 33 19 38 19H44C49 19 53 22 57 25L60 26C62 27 62 30 62 33V36C62 37 61 38 60 38" ' + S + F + '/><circle cx="17" cy="38" r="5" fill="#0B1220" ' + S + '/><circle cx="49" cy="38" r="5" fill="#0B1220" ' + S + '/>'
  };
  return '<svg class="mini-logo" viewBox="0 0 64 64" width="' + size + '" height="' + size + '" aria-hidden="true">' + g[kind] + '<path d="M5 54c6-5 12-5 18 0s12 5 18 0 12-5 18 0" ' + S + ' opacity=".9"/></svg>';
}

/* Nilowave app emblem: animated gold line symbol (SMIL, no filters). kind: book | brief | house | car */
function niloEmblem(kind) {
  var mo = true; try { mo = !matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var an = function (x) { return ''; };
  var S = 'stroke="#C9A24B" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"';
  var F = 'fill="rgba(201,162,75,.16)"';
  var g = {
    book: '<path d="M60 40C48 31 32 31 21 35V86C32 82 48 82 60 90C72 82 88 82 99 86V35C88 31 72 31 60 40Z" ' + S + ' ' + F + '/><path d="M60 40V90" ' + S + '/>' +
      '<path d="M32 48C38 47 44 47 50 49M32 59C38 58 44 58 50 60M32 70C38 69 44 69 50 71" ' + S + ' stroke-width="2.4" opacity=".7"/>' +
      '<path d="M70 49C76 47 82 47 88 48M70 60C76 58 82 58 88 59" ' + S + ' stroke-width="2.4" opacity=".7"/>' +
      '<path d="M60 40C66 30 78 24 92 24" ' + S + ' stroke-width="2.4" stroke-dasharray="3 6">' + an('<animate attributeName="stroke-dashoffset" values="0;-18" dur="1.6s" repeatCount="indefinite"/>') + '</path>' +
      '<circle cx="94" cy="22" r="3.2" fill="#fff2c4">' + an('<animate attributeName="opacity" values="1;.3;1" dur="1.8s" repeatCount="indefinite"/>') + '</circle>',
    brief: '<rect x="26" y="46" width="68" height="42" rx="9" ' + S + ' ' + F + '/><path d="M47 46V40a6 6 0 016-6h14a6 6 0 016 6v6M26 64h68M55 64v6h10v-6" ' + S + '/>' +
      '<g>' + an('<animateTransform attributeName="transform" type="translate" values="0 0;0 -7;0 0" dur="2s" repeatCount="indefinite"/>') + '<circle cx="60" cy="24" r="8.5" fill="rgba(201,162,75,.3)" stroke="#e8d5a3" stroke-width="2.6"/><path d="M60 20v8M57 22.5h5a1.6 1.6 0 010 3h-4" stroke="#fff2c4" stroke-width="1.8" stroke-linecap="round" fill="none"/></g>',
    house: '<path d="M24 62L60 30L96 62" ' + S + '/><path d="M32 56V90H88V56" ' + S + ' ' + F + '/><path d="M52 90V70h16v20" ' + S + '/>' +
      '<path d="M20 100H100" ' + S + ' stroke-width="2.6"/><path d="M28 100v-5M40 100v-3M52 100v-5M64 100v-3M76 100v-5M88 100v-3M100 100v-5" stroke="#C9A24B" stroke-width="2" stroke-linecap="round" opacity=".7">' + an('<animateTransform attributeName="transform" type="translate" values="0 0;-12 0" dur="1.8s" repeatCount="indefinite"/>') + '</path>',
    car: '<path d="M16 76C13 76 12 73 12.5 70L15 63C16 61 19 60 22 59L50 56C56 50 64 47 74 47H86C94 47 101 51 106 55L112 56C115 57 117 61 117 66V70C117 73 115 76 112 76" ' + S + ' ' + F + '/><circle cx="36" cy="76" r="8" fill="#0B1220" ' + S + '/><circle cx="96" cy="76" r="8" fill="#0B1220" ' + S + '/>'
  };
  var ring = '<circle cx="60" cy="60" r="55" stroke="#C9A24B" stroke-width="1.6" stroke-dasharray="2 9" stroke-linecap="round" fill="none" opacity=".6">' + an('<animateTransform attributeName="transform" type="rotate" from="0 60 60" to="360 60 60" dur="40s" repeatCount="indefinite"/>') + '</circle>';
  return '<div class="nh-emb" aria-hidden="true"><div class="nh-embglow"></div><svg viewBox="0 0 120 120" fill="none">' + ring + '<g>' + an('<animateTransform attributeName="transform" type="translate" values="0 0;0 -2;0 0" dur="3.4s" repeatCount="indefinite"/>') + (g[kind] || g.book) + '</g></svg></div>';
}

  var C = window.NILO_COURSES, V = window.NILO_VERSION, KEY = 'nilo-courses-v1';

  var STR = {
    en: { brand: 'Nilo Courses', howtoTitle: 'How to use', howtoEyebrow: 'Guide', howtoSub: 'A short video plus the four steps that cover the whole app.', howtoCap: 'A short silent video: open a course, read a lesson, tick it off, then check your progress. Under half a minute.', howtoStepsH: 'Four steps', vidNoSupport: 'Your browser cannot play this video.', howtoSteps: ['Open Courses and pick a course. Everything is free and there is no account.', 'Each lesson has a short video, a summary and the key steps. Read the steps, then tick "I finished this lesson".', 'Your progress is saved on this device only: the ring on the course card fills as you go.', 'The certificate unlocks when every lesson is done, and you can print it or save it as a PDF.'], eyebrow: 'Free courses by Nilowave', h: 'Learn at your own pace', sub: 'Watch the lessons, follow the key steps and tick them off. Your progress stays on this device.', start: 'Start course', resume: 'Resume', cont: 'Continue', lessons: 'lessons', of: 'of', done: 'completed', lesson: 'Lesson', summary: 'Summary', steps: 'Key steps', mark: 'I finished this lesson', prev: 'Previous', next: 'Next', back: 'All lessons', workbook: 'Free workbook', playlist: 'Open playlist on YouTube', watchYT: 'Watch on YouTube', offline: 'You are offline. The video needs a connection, but the summary and steps still work.', cert: 'Completion certificate', certLock: 'Finish all lessons to unlock your certificate.', certName: 'Your name (stays on this device)', print: 'Print or save as PDF', certTitle: 'Certificate of completion', certText: 'has completed the course', certNote: 'A personal record of course completion from Nilo Courses. It is not an accredited qualification.', codeLbl: 'Verification code', reset: 'Reset progress', resetQ: 'Delete saved progress for this course on this device?', saved: 'Saved', apps: 'More from Nilowave', free: 'Free', more: 'More free courses will be added here.', videoLang: 'Lessons in', mit: 'Free to use under the Nilowave Studio Licence', len: 'min', install: 'Install app', installHow: 'Install Nilo Courses', gotIt: 'Got it', installBanner: 'Install Nilo Courses on your home screen. It works offline.', later: 'Not now', ios1: 'In Safari, tap the Share button (the square with an arrow pointing up).', ios2: 'Scroll down and tap "Add to Home Screen".', ios3: 'Tap "Add" at the top. The app appears on your home screen.', gen1: 'Open the browser menu (three dots).', gen2: 'Tap "Install app" or "Add to Home screen".', gen3: 'Confirm. The app appears on your home screen.', updates: 'Updates', curVer: 'Current version', check: 'Check for updates', checking: 'Checking for updates...', latest: 'You have the latest version', avail: 'Update available', updNow: 'Update now', updErr: 'Could not check for updates', updWork: 'Updating...', whatsNew: "What's new",
      navHome: 'Home', navCourses: 'Courses', navSearch: 'Search', navProgress: 'Progress', navMore: 'More',
      keepGoing: 'Continue learning', upNext: 'Up next', startLearning: 'Start learning', yourProgress: 'Your progress', lessonsDone: 'lessons completed', overall: 'Overall progress', allCourses: 'All courses', searchPh: 'Search lessons: titles, summaries, steps...', searchHint: 'Search runs in both Arabic and English.', noResults: 'No lessons match. Try another word.', resultsFor: 'results for', certUnlocked: 'Certificate unlocked', certProgress: 'certificate progress', viewCert: 'View certificate', openCourse: 'Open course', aboutApp: 'About this app', aboutText: 'Free courses by Nilowave Studio. No accounts and no tracking: your progress lives only in this browser.', links: 'Links', welcome: 'Welcome to Nilo Courses', welcomeSub: 'Free courses by Nilowave Studio. Everything works on your device: no accounts, no tracking.', qaCert: 'Certificate', qaWorkbook: 'Free workbook', qaAbout: 'About & updates', niloApps: 'More from Nilowave', latestUpd: 'Latest update', browse: 'Browse', devBadge: 'Under development', follow: 'Follow Nilowave', theStudio: 'The studio', studioAbout: "Nilowave started with one question: why do the most useful tools look the worst? We make digital products we'd want to buy: each one is described honestly, including what it will not do, and priced to be an easy yes. New products every month. From the land of the Nile to the world.", whatApp: 'Nilo Courses is a free learning app from Nilowave: short, structured courses you follow lesson by lesson, with a summary and key steps for each lesson and a completion certificate when you finish.', privacyLine: 'Everything is free, with no accounts and no tracking. Your progress and the name on your certificate are stored only in this browser on this device; nothing is sent anywhere.', versionL: 'Version', feedbackL: 'Questions or feedback:', backup: 'Backup', backupText: 'Export your progress, notes and certificate name as one file, and restore it on this or any other device.', exportB: 'Export backup', restoreB: 'Restore backup', restored: 'Backup restored', badFile: 'That file is not a valid Nilo Courses backup.', notes: 'Your notes', notesPh: 'Write your own notes for this lesson here. They stay on this device.', quiz: 'Self-check quiz', quizSub: 'Check my answers', quizPass: 'All correct - the lesson is marked done.', quizTry: 'correct. Review the summary and try again.', ansAll: 'Answer every question first.', shareImg: 'Share as image', imgSaved: 'Certificate image downloaded' },
    ar: { brand: 'Nilo Courses', howtoTitle: 'كيفية الاستخدام', howtoEyebrow: 'دليل', howtoSub: 'فيديو قصير وأربع خطوات تغطي التطبيق كله.', howtoCap: 'فيديو قصير بلا صوت: افتح دورة، اقرأ درسًا، ضع علامة الإنهاء، ثم راجع تقدمك. أقل من نصف دقيقة.', howtoStepsH: 'أربع خطوات', vidNoSupport: 'متصفحك لا يستطيع تشغيل الفيديو.', howtoSteps: ['افتح «الدورات» واختر دورة. كل الدورات مجانية وبلا حساب.', 'كل درس فيه فيديو قصير وملخص وخطوات أساسية. اقرأ الخطوات ثم اضغط «أنهيت هذا الدرس».', 'تقدمك محفوظ على هذا الجهاز فقط، وحلقة التقدم على كارت الدورة تمتلئ مع كل درس.', 'الشهادة تُفتح بعد إنهاء كل الدروس، ويمكنك طباعتها أو حفظها PDF.'], eyebrow: 'دورات مجانية من Nilowave', h: 'تعلّم بالسرعة التي تناسبك', sub: 'شاهد الدروس واتبع الخطوات الأساسية وضع علامة عليها. يبقى تقدمك محفوظًا على هذا الجهاز.', start: 'ابدأ الدورة', resume: 'تابع من حيث توقفت', cont: 'متابعة', lessons: 'دروس', of: 'من', done: 'مكتمل', lesson: 'الدرس', summary: 'ملخص', steps: 'الخطوات الأساسية', mark: 'أنهيت هذا الدرس', prev: 'السابق', next: 'التالي', back: 'كل الدروس', workbook: 'الكتيّب المجاني', playlist: 'افتح قائمة التشغيل على يوتيوب', watchYT: 'شاهد على يوتيوب', offline: 'أنت غير متصل. الفيديو يحتاج اتصالًا، لكن الملخص والخطوات تعمل.', cert: 'شهادة إتمام', certLock: 'أنهِ كل الدروس لتفتح الشهادة.', certName: 'اسمك (يبقى على هذا الجهاز)', print: 'اطبع أو احفظ PDF', certTitle: 'شهادة إتمام', certText: 'أتمّ دورة', certNote: 'سجل شخصي لإتمام الدورة من Nilo Courses، وليس مؤهلًا معتمدًا.', codeLbl: 'كود التحقق', reset: 'مسح التقدم', resetQ: 'حذف التقدم المحفوظ لهذه الدورة من هذا الجهاز؟', saved: 'تم الحفظ', apps: 'المزيد من Nilowave', free: 'مجاني', more: 'ستُضاف هنا دورات مجانية أخرى.', videoLang: 'لغة الدروس', mit: 'مجاني للاستخدام بموجب رخصة نايلو ويف ستوديو', len: 'د', install: 'تثبيت التطبيق', installHow: 'تثبيت Nilo Courses', gotIt: 'فهمت', installBanner: 'ثبّت Nilo Courses على شاشتك الرئيسية. يعمل دون اتصال.', later: 'لاحقًا', ios1: 'في سفاري، اضغط زر المشاركة (مربع بداخله سهم لأعلى).', ios2: 'مرّر لأسفل واختر «إضافة إلى الشاشة الرئيسية».', ios3: 'اضغط «إضافة» في الأعلى، فيظهر التطبيق على شاشتك الرئيسية.', gen1: 'افتح قائمة المتصفح (النقاط الثلاث).', gen2: 'اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».', gen3: 'أكّد، فيظهر التطبيق على شاشتك الرئيسية.', updates: 'التحديثات', curVer: 'الإصدار الحالي', check: 'التحقق من التحديثات', checking: 'جارٍ التحقق من التحديثات...', latest: 'لديك أحدث إصدار', avail: 'تحديث متاح', updNow: 'حدّث الآن', updErr: 'تعذّر التحقق من التحديثات', updWork: 'جارٍ التحديث...', whatsNew: 'ما الجديد',
      navHome: 'الرئيسية', navCourses: 'الدورات', navSearch: 'البحث', navProgress: 'تقدمك', navMore: 'المزيد',
      keepGoing: 'تابع التعلم', upNext: 'التالي لك', startLearning: 'ابدأ التعلم', yourProgress: 'تقدمك', lessonsDone: 'درسًا مكتملًا', overall: 'التقدم الكلي', allCourses: 'كل الدورات', searchPh: 'ابحث في الدروس: العناوين والملخصات والخطوات...', searchHint: 'البحث يعمل بالعربية والإنجليزية معًا.', noResults: 'لا توجد دروس مطابقة. جرّب كلمة أخرى.', resultsFor: 'نتيجة لـ', certUnlocked: 'الشهادة مفتوحة', certProgress: 'تقدم الشهادة', viewCert: 'اعرض الشهادة', openCourse: 'افتح الدورة', aboutApp: 'عن هذا التطبيق', aboutText: 'دورات مجانية من Nilowave Studio. بدون حسابات وبدون تتبع: تقدمك محفوظ على هذا المتصفح فقط.', links: 'روابط', welcome: 'أهلًا بك في Nilo Courses', welcomeSub: 'دورات مجانية من Nilowave Studio. كل شيء يعمل على جهازك: بدون حسابات وبدون تتبع.', qaCert: 'الشهادة', qaWorkbook: 'الكتيّب المجاني', qaAbout: 'عن التطبيق والتحديثات', niloApps: 'المزيد من Nilowave', latestUpd: 'آخر تحديث', browse: 'تصفح', devBadge: 'قيد التطوير', follow: 'تابع Nilowave', theStudio: 'الستوديو', studioAbout: 'بدأت Nilowave بسؤال واحد: لماذا تبدو أكثر الأدوات فائدة بأسوأ شكل؟ نصنع منتجات رقمية نود أن نشتريها بأنفسنا: كل منتج موصوف بصدق، بما في ذلك ما لا يفعله، وبسعر يجعل الموافقة سهلة. منتجات جديدة كل شهر. من أرض النيل إلى العالم.', whatApp: 'Nilo Courses تطبيق تعلّم مجاني من Nilowave: دورات قصيرة منظمة تتابعها درسًا درسًا، مع ملخص وخطوات أساسية لكل درس، وشهادة إتمام عند الانتهاء.', privacyLine: 'كل شيء مجاني، بلا حسابات وبلا تتبع. يُحفَظ تقدمك والاسم على شهادتك في متصفحك على هذا الجهاز فقط، ولا يُرسَل أي شيء إلى أي مكان.', versionL: 'الإصدار', feedbackL: 'للأسئلة أو الملاحظات:', backup: 'النسخ الاحتياطي', backupText: 'صدّر تقدمك وملاحظاتك واسم الشهادة في ملف واحد واسترجعه على هذا الجهاز أو أي جهاز آخر.', exportB: 'تصدير نسخة احتياطية', restoreB: 'استرجاع نسخة', restored: 'تم استرجاع النسخة الاحتياطية', badFile: 'هذا الملف ليس نسخة احتياطية صالحة من Nilo Courses.', notes: 'ملاحظاتك', notesPh: 'اكتب ملاحظاتك عن هذا الدرس هنا. تبقى على جهازك.', quiz: 'اختبر نفسك', quizSub: 'تحقق من إجاباتي', quizPass: 'كل الإجابات صحيحة - تم تسجيل الدرس كمكتمل.', quizTry: 'إجابة صحيحة. راجع الملخص وحاول مرة أخرى.', ansAll: 'أجب عن كل الأسئلة أولًا.', shareImg: 'شاركها كصورة', imgSaved: 'تم تنزيل صورة الشهادة' },
  };
  var LINKS = [['Nilo Freelance', 'https://nilowave-studio.github.io/nilo-freelance/', 'briefcase'], ['Nilo Finishes', 'https://nilowave-studio.github.io/nilo-finishes/', 'ruler'], ['Nilo Cars', 'https://nilowave-studio.github.io/nilo-cars/', 'car'], ['مصر عبر العصور · Egypt Through the Ages', 'https://nilowave.pages.dev/ar/tools/egypt-map/', 'globe'], ['Nilowave', 'https://nilowave.pages.dev/', 'globe']];
  var SOCIALS = [['YouTube', 'https://www.youtube.com/@Nilowave', 'youtube'], ['Instagram', 'https://www.instagram.com/nilowave.studio/', 'instagram'], ['TikTok', 'https://www.tiktok.com/@nilowave.studio', 'tiktok'], ['Gumroad', 'https://nilowave.gumroad.com/', 'gumroad'], ['Payhip', 'https://payhip.com/Nilowave', 'payhip'], ['Ko-fi', 'https://ko-fi.com/nilowave', 'kofi']];
  var BRAND_P = { whatsapp: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z', linkedin: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z', youtube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z', instagram: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z', tiktok: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z', gumroad: 'M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0Zm-.007 5.12c4.48 0 5.995 3.025 6.064 4.744h-3.239c-.069-.962-.897-2.406-2.896-2.406-2.136 0-3.514 1.857-3.514 4.126 0 2.27 1.378 4.125 3.514 4.125 1.93 0 2.758-1.512 3.103-3.025h-3.103v-1.238h6.509v6.327h-2.855v-3.989c-.207 1.444-1.102 4.264-4.617 4.264-3.516 0-5.584-2.82-5.584-6.326 0-3.645 2.276-6.602 6.618-6.602z', payhip: 'M3.695 0A3.696 3.696 0 0 0 0 3.695v12.92A7.384 7.384 0 0 0 7.385 24h12.92A3.696 3.696 0 0 0 24 20.305V0H3.695zm11.653 5.604a3.88 3.88 0 0 1 .166 0 3.88 3.88 0 0 1 2.677 1.132 3.88 3.88 0 0 1 0 5.48l-.36.356c-1.826-1.825-3.648-3.656-5.476-5.482l.358-.354a3.88 3.88 0 0 1 2.635-1.132zm-6.627.125a3.88 3.88 0 0 1 2.566 1c2.068 2.062 4.127 4.133 6.192 6.199l-5.481 5.482-6.19-6.203C3.549 9.7 5.346 5.702 8.722 5.729zm-1.744 1.71a.464.464 0 0 0-.465.465v1.817c0 .256.208.463.465.463h1.816a.464.464 0 0 0 .463-.463l.008-1.817A.464.464 0 0 0 8.8 7.44H6.977z', kofi: 'M11.351 2.715c-2.7 0-4.986.025-6.83.26C2.078 3.285 0 5.154 0 8.61c0 3.506.182 6.13 1.585 8.493 1.584 2.701 4.233 4.182 7.662 4.182h.83c4.209 0 6.494-2.234 7.637-4a9.5 9.5 0 0 0 1.091-2.338C21.792 14.688 24 12.22 24 9.208v-.415c0-3.247-2.13-5.507-5.792-5.87-1.558-.156-2.65-.208-6.857-.208m0 1.947c4.208 0 5.09.052 6.571.182 2.624.311 4.13 1.584 4.13 4v.39c0 2.156-1.792 3.844-3.87 3.844h-.935l-.156.649c-.208 1.013-.597 1.818-1.039 2.546-.909 1.428-2.545 3.064-5.922 3.064h-.805c-2.571 0-4.831-.883-6.078-3.195-1.09-2-1.298-4.155-1.298-7.506 0-2.181.857-3.402 3.012-3.714 1.533-.233 3.559-.26 6.39-.26m6.547 2.287c-.416 0-.65.234-.65.546v2.935c0 .311.234.545.65.545 1.324 0 2.051-.754 2.051-2s-.727-2.026-2.052-2.026m-10.39.182c-1.818 0-3.013 1.48-3.013 3.142 0 1.533.858 2.857 1.949 3.897.727.701 1.87 1.429 2.649 1.896a1.47 1.47 0 0 0 1.507 0c.78-.467 1.922-1.195 2.623-1.896 1.117-1.039 1.974-2.364 1.974-3.897 0-1.662-1.247-3.142-3.039-3.142-1.065 0-1.792.545-2.338 1.298-.493-.753-1.246-1.298-2.312-1.298' };
  var FOUNDER_LINKS = [['WhatsApp', 'https://wa.me/201098905760', 'whatsapp'], ['Instagram', 'https://www.instagram.com/raheem_universe/', 'instagram'], ['LinkedIn', 'https://www.linkedin.com/in/mohamed-abdel-raheem-6b4094292/', 'linkedin']];
  function socIc(k, s) { return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + BRAND_P[k] + '"/></svg>'; }
  function waves() {
    var w1 = 'M0 30c60-24 120-24 180 0s120 24 180 0 120-24 180 0 120 24 180 0c60-24 120-24 180 0s120 24 180 0 120-24 180 0 120 24 180 0';
    var w2 = w1.replace('M0 30', 'M0 42'), w3 = w1.replace('M0 30', 'M0 18');
    return '<div class="waves" aria-hidden="true"><svg class="wave-track" viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none"><path d="' + w1 + '" stroke="#3f7d8c" stroke-width="2" opacity=".55"/><path d="' + w2 + '" stroke="#c9a24b" stroke-width="2" opacity=".35"/><path d="' + w3 + '" stroke="#e8d5a3" stroke-width="1.5" opacity=".25"/></svg></div>';
  }
  var st = load();
  function setTitle() { try { var m = document.querySelector('meta[name="title-' + st.lang + '"]'); if (m) document.title = m.getAttribute('content'); } catch (e) {} }
  setTitle();
  try { var qm = /[?&]lang=(ar|en)(?:&|$)/.exec(location.search); if (qm && st.lang !== qm[1]) { st.lang = qm[1]; localStorage.setItem(KEY, JSON.stringify(st)); setTitle(); } } catch (e) {}
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY)); if (s) { if (!s.n) s.n = {}; return s; } } catch (e) {} return { lang: 'ar', p: {}, last: {}, name: '', n: {} }; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function t(k) { return STR[st.lang][k]; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(n) { return st.lang === 'ar' ? String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }): String(n); }
  function pk(c) { return c.id + ':' + st.lang; }
  function done(c) { return st.p[pk(c)] || []; }
  function pct(c) { return Math.round(done(c).length / c.lessons.length * 100); }
  function toast(m) { var e = document.getElementById('toast'); e.textContent = m; e.className = 'toast on'; setTimeout(function () { e.className = 'toast'; }, 1400); }
  function route() { return location.hash.replace(/^#\/?/, '').split('/'); }

  /* Gold duotone SVG icons (stroke gold, soft gold layer). */
  function ic(name, sz) {
    sz = sz || 22;
    var P = {
      home: '<path d="M3 11l9-8 9 8"/><path d="M5 9.5V21h14V9.5" opacity=".45"/><path d="M9 21v-6h6v6"/>',
      glyph: '<circle cx="12" cy="9" r="3.6"/><path d="M12 2.2v2.4M12 13.4v2.4M5.2 9h2.4M16.4 9h2.4" opacity=".5"/><path d="M3 19c1.5-1.7 3-1.7 4.5 0s3 1.7 4.5 0 3-1.7 4.5 0 3 1.7 4.5 0"/>',
      book: '<path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" opacity=".45"/><path d="M9 7h7M9 11h5"/>',
      search: '<circle cx="11" cy="11" r="7"/><circle cx="11" cy="11" r="3" opacity=".45"/><path d="M21 21l-4.35-4.35"/>',
      chart: '<path d="M3 3v18h18" opacity=".45"/><path d="M7 15l4-5 3 3 5-7"/><circle cx="7" cy="15" r="1.4" fill="#C9A24B" stroke="none"/><circle cx="11" cy="10" r="1.4" fill="#C9A24B" stroke="none"/><circle cx="14" cy="13" r="1.4" fill="#C9A24B" stroke="none"/><circle cx="19" cy="6" r="1.4" fill="#C9A24B" stroke="none"/>',
      more: '<circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2" opacity=".45"/><circle cx="19" cy="12" r="2"/>',
      play: '<circle cx="12" cy="12" r="9" opacity=".45"/><path d="M10 8.5l6 3.5-6 3.5z" fill="#C9A24B" stroke="none"/>',
      award: '<circle cx="12" cy="9" r="6"/><circle cx="12" cy="9" r="2.4" opacity=".45"/><path d="M8.6 14L7 22l5-3 5 3-1.6-8"/>',
      doc: '<path d="M7 2h7l5 5v13a2 2 0 01-2 2H7a2 2 0 01-2-2V4a2 2 0 012-2z" opacity=".45"/><path d="M14 2v5h5M9 13h6M9 17h4"/>',
      chat: '<path d="M21 11.5a8.5 8.5 0 01-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1121 11.5z" opacity=".45"/><path d="M8.5 11.5h7M8.5 8.5h4"/>',
      wrench: '<path d="M14.7 6.3a4.5 4.5 0 015.6 5.6L12 20.2a2.1 2.1 0 01-3-3l8.3-8.3z" opacity=".45"/><path d="M14.7 6.3a4.5 4.5 0 00-5.9 5.9L3 18v3h3l5.8-5.8"/>',
      tag: '<path d="M20.6 13.4L11 3H4v7l9.6 10.4a2 2 0 002.8 0l4.2-4.2a2 2 0 000-2.8z" opacity=".45"/><circle cx="8" cy="7" r="1.6"/>',
      check: '<circle cx="12" cy="12" r="9" opacity=".45"/><path d="M8 12.5l2.7 2.7L16.5 9"/>',
      star: '<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" opacity=".45"/><path d="M12 7l1.5 3.1 3.4.5-2.5 2.4.6 3.4-3-1.6-3 1.6.6-3.4L7.6 10.6l3.4-.5z"/>',
      briefcase: '<rect x="3" y="7" width="18" height="13" rx="2.5" opacity=".45"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18M11 13v2h2v-2"/>',
      ruler: '<path d="M3 17L17 3l4 4L7 21z" opacity=".45"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
      globe: '<circle cx="12" cy="12" r="9" opacity=".45"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2.5" opacity=".45"/><path d="M3.5 7l8.5 6 8.5-6"/>',
      user: '<circle cx="12" cy="8" r="4" opacity=".45"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
      car: '<path d="M3.5 16.5v-3.2c0-.8.3-1.5.8-2.1L6.3 8c.5-1 1.4-1.6 2.5-1.6h6.4c1.1 0 2 .6 2.5 1.6l2 3.2c.5.6.8 1.3.8 2.1v3.2" opacity=".45"/><path d="M3.5 16.5h17v2h-3v-1.2H6.5v1.2h-3z"/><path d="M7 11h10"/>',
      down: '<path d="M12 3v12" opacity=".45"/><path d="M6 10l6 6 6-6"/><path d="M4 21h16"/>'
    };
    return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" stroke="#C9A24B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || P.star) + '</svg>';
  }
  var LESSON_ICONS = ['chat', 'doc', 'wrench', 'search', 'tag', 'check', 'star', 'play'];

  /* Generated gold-duotone cover graphics. */
  function cover(cls, inner) {
    return '<svg class="' + (cls || 'cover') + '" viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#17223d"/><stop offset="1" stop-color="#0d1526"/></linearGradient>' +
      '<radialGradient id="g2" cx="0.72" cy="0.28" r="0.5"><stop offset="0" stop-color="#e6c87a"/><stop offset="1" stop-color="#c9a24b" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="320" height="180" fill="url(#g1)"/><circle cx="230" cy="52" r="72" fill="url(#g2)"/><circle cx="230" cy="52" r="30" fill="#C9A24B"/>' +
      '<path d="M0 130c30-22 60-22 90 0s60 22 90 0 60-22 90 0 40 18 50 8v42H0z" fill="#C9A24B" opacity=".18"/>' +
      '<path d="M0 142c30-20 60-20 90 0s60 20 90 0 60-20 90 0 40 16 50 6" fill="none" stroke="#C9A24B" stroke-width="3" opacity=".8"/>' +
      '<path d="M0 156c30-18 60-18 90 0s60 18 90 0 60-18 90 0 40 14 50 4" fill="none" stroke="#C9A24B" stroke-width="2" opacity=".4"/>' +
      (inner || '') + '</svg>';
  }
  function courseCover(c) {
    return cover('cover', '<g transform="translate(26,22) scale(2.2)">' + ic('play', 24).replace('<svg width="22" height="22" viewBox="0 0 24 24"', '<svg width="24" height="24" viewBox="0 0 24 24"') + '</g>');
  }
  function lessonThumb(l, i) {
    var n = String(l.n);
    return cover('thumb', '<g transform="translate(22,20) scale(1.7)">' + ic(LESSON_ICONS[(i || 0) % LESSON_ICONS.length], 24).replace('<svg width="22" height="22" viewBox="0 0 24 24"', '<svg width="24" height="24" viewBox="0 0 24 24"') + '</g>' +
      '<text x="296" y="164" text-anchor="end" font-family="Cormorant Garamond, serif" font-size="64" font-weight="600" fill="#C9A24B" opacity=".85">' + n + '</text>');
  }

  function shell(body, active, pageClass) {
    var l = st.lang;
    document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    var tabs = [['', 'home', t('navHome')], ['courses', 'book', t('navCourses')], ['search', 'search', t('navSearch')], ['progress', 'chart', t('navProgress')], ['more', 'more', t('navMore')]];
    var nav = '<nav class="bnav" aria-label="Main">' + tabs.map(function (x) {
      return '<a href="#/' + x[0] + '" class="' + (active === x[0] ? 'on' : '') + '">' + ic(x[1], 21) + '<span>' + x[2] + '</span></a>';
    }).join('') + '</nav>';
    return '<header class="top"><a class="brand" href="#/">' + NILO_MARK(30) + '' + t('brand') + '</a><span class="sp"></span>' +
      (standalone() ? '' : '<button class="btn sm" id="ib" type="button">' + t('install') + '</button>') + '<button class="langseg" id="lp" type="button" aria-label="Language" dir="ltr"><span class="' + (l === 'ar' ? 'on' : '') + '">ع</span><span class="' + (l === 'en' ? 'on' : '') + '">EN</span></button></header>' +
      '<main class="wrap' + (active === '' || pageClass ? ' hx' : '') + (pageClass ? ' ' + pageClass : '') + '">' + (navigator.onLine ? '' : '<div class="offline noprint">' + t('offline') + '</div>') + body + footHtml() + '</main>' + nav;
  }
  function legalLinks() {
    var a = st.lang === 'ar';
    var rows = [['الخصوصية', 'Privacy', 'privacy'], ['الشروط', 'Terms', 'terms'], ['الاسترداد', 'Refunds', 'refunds'], ['الكوكيز', 'Cookies', 'cookies']];
    return rows.map(function (x) { return '<a href="' + (a ? '/ar/' : '/') + x[2] + '/" target="_blank" rel="noopener">' + (a ? x[0] : x[1]) + '</a>'; }).join('') +
      '<a href="mailto:nilowave.studio@outlook.com">' + (a ? 'راسلنا' : 'Contact') + '</a>';
  }
  function niloFooterRows(ar) {
    var T = function (a, e) { return ar ? a : e; };
    var ico = {
      ig: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/></svg>',
      tt: '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M16.5 3h-2.7v11.2a2.6 2.6 0 1 1-2.2-2.6V9a5.2 5.2 0 1 0 4.9 5.2V8.6a6 6 0 0 0 3.5 1.1V7.1a3.4 3.4 0 0 1-3.5-3.4z"/></svg>',
      yt: '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M21.6 7.6a2.5 2.5 0 0 0-1.8-1.8C18.2 5.4 12 5.4 12 5.4s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.6 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.4 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.4zM10 15.1V8.9l5.2 3.1z"/></svg>',
      pin: '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M12.2 2C7 2 4.3 5.4 4.3 8.8c0 1.7 1 3.8 2.5 4.4.3.1.4 0 .5-.2l.3-1.2c0-.1 0-.2-.1-.3a3.6 3.6 0 0 1-.8-2.3c0-2.3 1.7-4.4 4.7-4.4 2.6 0 4.4 1.7 4.4 4.1 0 2.8-1.4 4.9-3.3 4.9-1 0-1.8-.9-1.6-1.9l.5-2.1c.2-.7.2-1.3 0-1.7-.2-.4-.6-.7-1.1-.7-.9 0-1.7 1-1.7 2.2 0 .8.3 1.4.3 1.4l-1.1 4.8c-.2 1-.1 2.3 0 3.2h.1c.1 0 1.3-1.6 1.7-2.6l.6-2.1c.4.7 1.4 1.2 2.5 1.2 3 0 5-2.7 5-6.3C18.8 4.5 16.2 2 12.2 2z"/></svg>'
    };
    var soc = [['ig', 'https://www.instagram.com/nilowave.studio/', 'Instagram'], ['tt', 'https://www.tiktok.com/@nilowave.studio', 'TikTok'], ['yt', 'https://www.youtube.com/@Nilowave', 'YouTube'], ['pin', 'https://www.pinterest.com/nilowave/', 'Pinterest']]
      .map(function (s) { return '<a href="' + s[1] + '" target="_blank" rel="noopener" aria-label="Nilowave on ' + s[2] + '" title="' + s[2] + '">' + ico[s[0]] + '</a>'; }).join('');
    var stores = [['https://nilowave.gumroad.com/', 'Gumroad'], ['https://payhip.com/Nilowave', 'Payhip'], ['https://ko-fi.com/nilowave', 'Ko-fi']]
      .map(function (s) { return '<a href="' + s[0] + '" target="_blank" rel="noopener">' + s[1] + '</a>'; }).join('');
    var legal = [['https://nilowave.pages.dev/privacy/', T('الخصوصية', 'Privacy')], ['https://nilowave.pages.dev/terms/', T('الشروط', 'Terms')], ['https://nilowave.pages.dev/refunds/', T('الاسترداد', 'Refunds')], ['https://nilowave.pages.dev/cookies/', T('الكوكيز', 'Cookies')]]
      .map(function (s) { return '<a href="' + s[0] + '" target="_blank" rel="noopener">' + s[1] + '</a>'; }).join('');
    return '<div class="af-social" aria-label="Nilowave on social media">' + soc + '</div>'
      + '<div class="af-stores" aria-label="Nilowave stores">' + stores + '</div>'
      + '<p class="af-copy">' + T('© 2026 نايلو ويف · استوديو منتجات رقمية', '© 2026 Nilowave · A digital products studio') + '</p>'
      + '<p class="af-operator">' + T('نايلو ويف استوديو مستقل يديره محمد عبد الرحيم، القاهرة، مصر', 'Nilowave is an independent studio operated by Mohamed AbdelRaheem, Cairo, Egypt') + ' · <a href="mailto:nilowave.studio@outlook.com">nilowave.studio@outlook.com</a></p>'
      + '<nav class="af-policy" aria-label="' + T('قانوني', 'Legal') + '">' + legal + '</nav>';
  }
  function footHtml() {
    return '<footer class="afoot noprint"><div class="af-art" aria-hidden="true"><svg viewBox="0 0 1440 160" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="af-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#e8c876" stop-opacity=".8"/><stop offset=".45" stop-color="#c9a24b" stop-opacity=".3"/><stop offset="1" stop-color="#c9a24b" stop-opacity="0"/></radialGradient></defs><circle cx="720" cy="96" r="70" fill="url(#af-glow)"/><circle cx="720" cy="96" r="24" fill="#c9a24b"/><path d="M0 104C180 78 300 128 480 106S780 80 960 104S1260 130 1440 100V160H0Z" fill="#3f7d8c" opacity=".26"/><path d="M0 122C160 100 320 140 500 122S820 98 1000 120S1300 142 1440 118V160H0Z" fill="#3f7d8c" opacity=".45"/><path d="M0 138C200 118 360 152 560 138S900 116 1100 136S1340 152 1440 134V160H0Z" fill="#c9a24b" opacity=".32"/><path d="M0 150C220 134 420 162 640 152S1000 132 1200 150S1380 160 1440 148V160H0Z" fill="#0b1220"/></svg></div><div class="af-body"><span class="af-brand">' + niloMini('book', 26) + '<b>Nilo Courses</b></span><p class="af-tag">' + (st.lang === 'ar' ? 'من أرض النيل إلى العالم' : 'From the land of the Nile to the world') + '</p><p class="af-by">' + (st.lang === 'ar' ? 'من' : 'by') + ' <a href="https://nilowave.pages.dev/' + (st.lang === 'ar' ? 'ar/studio/' : 'studio/') + '" target="_blank" rel="noopener">Nilowave Studio</a> · v' + (window.NILO_VERSION || '') + '</p>' + niloFooterRows(st.lang === 'ar') + '</div></footer>';
  }

  function standalone() { try { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; } catch (e) { return false; } }
  function isIOS() { var u = navigator.userAgent; return /iphone|ipad|ipod/i.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1); }
  var deferred = null, updState = '', refreshing = false;
  function updCard() {
    var log = (window.NILO_UPDATES || []).map(function (e) { return '<div class="upd-v"><b>v' + e.v + '</b> <small class="meta">' + e.date + '</small><ul class="steps">' + e[st.lang].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>'; }).join('');
    return '<section class="card noprint updc"><div class="card-h"><h2 style="margin:0">' + t('updates') + '</h2><span class="chip gold">v' + V + '</span></div><div id="upd-status" class="upd" ' + (updState ? '' : 'hidden') + '></div>' +
      '<div class="row" style="margin-top:10px"><button class="btn ghost sm" id="upd-chk" type="button">' + t('check') + '</button><button class="btn sm" id="upd-now" type="button" hidden>' + t('updNow') + '</button></div>' +
      '<details class="updlog"><summary>' + t('whatsNew') + '</summary>' + log + '</details></section>';
  }
  function setUpd(s) {
    updState = s; var el = document.getElementById('upd-status'); if (!el) return;
    el.hidden = false; var now = document.getElementById('upd-now'); if (now) now.hidden = s !== 'available';
    var chk = document.getElementById('upd-chk'); if (chk) chk.disabled = s === 'checking' || s === 'updating';
    var m = { checking: ['checking', '…'], latest: ['latest', '✓'], available: ['avail', '●'], updating: ['updWork', '…'], error: ['updErr', '!'] }[s] || ['updErr', '!'];
    el.className = 'upd ' + s; el.innerHTML = '<span>' + m[1] + '</span> ' + t(m[0]);
  }
  function applyUpdate() {
    setUpd('updating');
    if (!('serviceWorker' in navigator)) { location.reload(); return; }
    navigator.serviceWorker.getRegistration().then(function (reg) {
      if (reg && reg.waiting) { refreshing = true; reg.waiting.postMessage('SKIP_WAITING'); setTimeout(function () { location.reload(); }, 6000); } else location.reload();
    }).catch(function () { location.reload(); });
  }
  function updBanner() {
    setUpd('available');
    closeBanner();
    if (document.getElementById('upd-banner')) return;
    document.body.classList.add('has-upd-banner');
    var b = document.createElement('div'); b.id = 'upd-banner'; b.className = 'banner above-nav';
    b.innerHTML = '<span>' + t('avail') + '</span><button class="btn sm" type="button">' + t('updNow') + '</button>';
    document.body.appendChild(b); b.querySelector('button').onclick = applyUpdate;
  }
  function watchReg(reg) {
    if (!reg) return; if (reg.waiting && navigator.serviceWorker.controller) updBanner();
    reg.addEventListener('updatefound', function () { var w = reg.installing; if (!w) return; w.addEventListener('statechange', function () { if (w.state === 'installed' && navigator.serviceWorker.controller) updBanner(); }); });
  }
  function checkUpdates() {
    if (!('serviceWorker' in navigator)) { setUpd('error'); return; }
    setUpd('checking');
    navigator.serviceWorker.getRegistration().then(function (reg) {
      if (!reg) { setUpd('error'); return; }
      return reg.update().then(function () {
        setTimeout(function () { if (reg.waiting) updBanner(); else if (reg.installing) { /* statechange will fire */ } else setUpd('latest'); }, 1500);
      });
    }).catch(function () { setUpd('error'); });
  }
  function showSteps() {
    var ks = isIOS() ? ['ios1', 'ios2', 'ios3'] : ['gen1', 'gen2', 'gen3'];
    var m = document.createElement('div'); m.className = 'modal'; m.innerHTML = '<div class="mbox"><h3>' + t('installHow') + '</h3><ol class="steps">' + ks.map(function (k) { return '<li>' + t(k) + '</li>'; }).join('') + '</ol><button class="btn" type="button">' + t('gotIt') + '</button></div>';
    document.body.appendChild(m); m.querySelector('button').onclick = function () { m.remove(); };
  }
  function installNow() {
    var ib = document.getElementById('install-banner');
    if (deferred) { var d = deferred; deferred = null; d.prompt(); if (d.userChoice) d.userChoice.then(function (r) { if (r && r.outcome === 'accepted') closeBanner(); }); return; }
    if (ib) closeBanner(); showSteps();
  }
  function closeBanner() {
    var b = document.getElementById('install-banner');
    if (b) b.remove();
    document.body.classList.remove('has-install-banner');
  }
  function installBanner() {
    if (standalone() || document.getElementById('install-banner')) return;
    /* one bar at a time: an available update comes first, install after */
    if (document.getElementById('upd-banner')) return;
    try { if (localStorage.getItem('nilo-courses-install-dismissed') === '1') return; } catch (e) {}
    var b = document.createElement('div'); b.id = 'install-banner'; b.className = 'banner above-nav';
    b.innerHTML = '<span>' + t('installBanner') + '</span><span class="row" style="margin:0"><button class="btn sm" data-i type="button">' + t('install') + '</button><button class="btn ghost sm" data-x type="button">' + t('later') + '</button></span>';
    document.body.appendChild(b);
    /* one install button at a time: the header button steps aside while the banner is up */
    document.body.classList.add('has-install-banner');
    b.querySelector('[data-i]').onclick = installNow;
    b.querySelector('[data-x]').onclick = function () { try { localStorage.setItem('nilo-courses-install-dismissed', '1'); } catch (e) {} closeBanner(); };
  }
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; installBanner(); });
  addEventListener('appinstalled', function () { deferred = null; closeBanner(); var i = document.getElementById('ib'); if (i) i.remove(); });

  function statCards() {
    var tot = 0, dn = 0;
    C.forEach(function (c) { tot += c.lessons.length; dn += done(c).length; });
    var p = tot ? Math.round(dn / tot * 100) : 0;
    return '<div class="stats3"><div class="stat"><div class="ic">'+ic('check',20)+'</div><b>' + num(dn) + '</b><span>' + t('lessonsDone') + '</span></div>' +
      '<div class="stat"><div class="ic">'+ic('chart',20)+'</div><b>' + num(p) + '%</b><span>' + t('overall') + '</span></div>' +
      '<div class="stat"><div class="ic">'+ic('award',20)+'</div><b>' + num(p) + '%</b><span>' + t('certProgress') + '</span></div></div>';
  }
  function continueCard() {
    var best = null;
    C.forEach(function (c) { var k = pk(c), d = done(c).length, n = c.lessons.length;
      if (d > 0 && d < n) { var nx = st.last[k] || (d + 1); if (nx > n) nx = d + 1; best = { c: c, n: nx }; }
      else if (d === 0 && !best) best = { c: c, n: 1 }; });
    if (!best) { var c0 = C[0]; return '<a class="card cont" href="#/course/' + c0.id + '"><div class="cont-t"><div class="eyebrow">' + t('keepGoing') + '</div><h3>' + esc(c0.title[st.lang]) + '</h3><p class="meta">' + t('upNext') + ': ' + esc(c0.lessons[0][st.lang].title) + '</p></div><span class="btn sm">' + t('startLearning') + '</span></a>'; }
    var l = best.c.lessons[best.n - 1];
    return '<a class="card cont" href="#/course/' + best.c.id + '/' + best.n + '"><div class="cont-t"><div class="eyebrow">' + t('keepGoing') + '</div><h3>' + esc(best.c.title[st.lang]) + '</h3><p class="meta">' + t('upNext') + ': ' + t('lesson') + ' ' + num(best.n) + ' · ' + esc(l[st.lang].title) + '</p><div class="bar"><i style="width:' + pct(best.c) + '%"></i></div></div><span class="pbtn">' + ic('play', 34) + '</span></a>';
  }
  function courseCard(c) {
    var d = done(c).length, n = c.lessons.length;
    return '<article class="card cc"><a class="cc-img" href="#/course/' + c.id + '">' + courseCover(c) + '<span class="free-tag">' + t('free') + '</span></a>' +
      '<div class="cc-b"><h2>' + esc(c.title[st.lang]) + '</h2><p class="meta">' + esc(c.desc[st.lang]) + '</p>' +
      '<div class="bar"><i style="width:' + pct(c) + '%"></i></div><div class="meta">' + num(d) + ' ' + t('of') + ' ' + num(n) + ' ' + t('done') + '</div>' +
      '<div class="row"><a class="btn" href="#/course/' + c.id + '/' + (d ? (st.last[pk(c)] || 1) : 1) + '">' + (d ? t('resume'): t('start')) + '</a><a class="btn ghost" href="#/course/' + c.id + '">' + t('openCourse') + '</a></div></div></article>';
  }

  function home() {
    var c0 = C[0], L = st.lang, n = c0.lessons.length, A = L === 'ar';
    var h = '<section class="hx-hero">'
      + '<div class="hx-copy">'
      + '<p class="hx-eyebrow">' + (A ? 'دورات مجانية قصيرة · من أرض النيل إلى العالم' : 'Short free courses · From the Nile to the world') + '</p>'
      + '<h1 class="hx-title">' + esc(c0.title[L]) + '</h1>'
      + '<p class="hx-desc">' + esc(c0.desc[L]) + '</p>'
      + '<ul class="hx-facts">'
      + '<li><b>' + num(n) + '</b>' + (A ? 'دروس قصيرة' : 'short lessons') + '</li>'
      + '<li><b>' + (A ? 'شهادة' : 'Certificate') + '</b>' + (A ? 'إتمام بعد آخر درس' : 'on completion') + '</li>'
      + '<li><b>' + (A ? 'على جهازك' : 'On device') + '</b>' + (A ? 'التقدم محفوظ عندك' : 'stays on your device') + '</li>'
      + '</ul>'
      + '<div class="hx-ctas"><a class="hx-cta" href="#/course/' + c0.id + '/1">' + (A ? 'ابدأ الدرس الأول' : 'Start lesson one') + '</a>'
      + '<a class="hx-cta hx-cta2" href="#/course/' + c0.id + '">' + (A ? 'افتح الدورة' : 'Open the course') + '</a></div>'
      + '</div>'
      + '<div class="hx-art"><figure><img src="/assets/img/nilometer/planche-section.webp" width="835" height="1100" alt="' + (A ? 'لوحة محفورة لمقياس النيل من أرشيف Nilowave' : 'Engraved plate of the Nilometer, from the Nilowave archive') + '">'
      + '<figcaption>' + (A ? 'من أرشيف Nilowave · لوحة محفورة' : 'From the Nilowave archive · engraved plate') + '</figcaption></figure></div>'
      + '</section>';
    h += '<div class="hx-sec-h"><h2>' + (A ? 'أول تلات دروس' : 'First three lessons') + '</h2><a class="hx-more" href="#/courses">' + (A ? 'كل الدروس' : 'All lessons') + '</a></div>';
    h += '<div class="hx-lessons">' + c0.lessons.slice(0, 3).map(function (l) {
      return '<a class="hx-l" href="#/course/' + c0.id + '/' + l.n + '">'
        + '<span class="hx-dur">' + l.dur + '</span>'
        + '<span class="hx-lk">' + (A ? 'الدرس' : 'Lesson') + '</span>'
        + '<span class="hx-num">' + (A ? num(l.n) : (l.n < 10 ? '0' + l.n : '' + l.n)) + '</span>'
        + '<b>' + esc(l[L].title) + '</b></a>';
    }).join('') + '</div>';
    h += '<div class="hx-acts">'
      + '<a class="hx-act" href="#/progress">' + (A ? 'تقدّمك في الدورة' : 'Your progress') + '<span class="hx-arw" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H6M12 19l-7-7 7-7"/></svg></span></a>'
      + '<a class="hx-act" href="' + c0.workbook[L] + '" target="_blank" rel="noopener">' + t('qaWorkbook') + '<span class="hx-arw" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg></span></a>'
      + '<a class="hx-act" href="#/more">' + (A ? 'حول التطبيق' : 'About the app') + '<span class="hx-arw" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg></span></a>'
      + '</div>';
    var last = (window.NILO_UPDATES || [])[0];
    h += '<a class="card cont" href="#/more"><div class="cont-t"><div class="eyebrow">' + t('qaAbout') + '</div><h3>' + t('updates') + ' · v' + V + '</h3>' + (last ? '<p class="meta">' + t('latestUpd') + ': ' + esc(last[L][0]) + '</p>' : '') + '</div><span class="pbtn">' + ic('more', 26) + '</span></a>';
    return shell(h, '');
  }
  function courses() {
    var h = '<h1 class="pg">' + t('navCourses') + '</h1>' + C.map(courseCard).join('') + '<p class="meta">' + t('more') + '</p>';
    return shell(h, 'courses');
  }
  function searchView(q) {
    q = (q || '').trim();
    var h = '<h1 class="pg">' + t('navSearch') + '</h1><input class="txt big" id="q" type="search" placeholder="' + esc(t('searchPh')) + '" value="' + esc(q) + '"><p class="meta">' + t('searchHint') + '</p>';
    if (q) {
      var needle = q.toLowerCase(), res = [];
      C.forEach(function (c) {
        c.lessons.forEach(function (l) {
          ['ar', 'en'].forEach(function (lg) {
            var L = l[lg], hay = (L.title + ' ' + L.summary + ' ' + L.steps.join(' ')).toLowerCase();
            if (hay.indexOf(needle) > -1 && !res.some(function (x) { return x.l === l; })) res.push({ c: c, l: l });
          });
        });
      });
      h += '<p class="meta"><b>' + num(res.length) + '</b> ' + t('resultsFor') + ' «' + esc(q) + '»</p>';
      if (!res.length) h += '<div class="card"><p>' + t('noResults') + '</p></div>';
      else h += res.map(function (x) {
        var i = x.c.lessons.indexOf(x.l), L = x.l[st.lang];
        return '<a class="sres" href="#/course/' + x.c.id + '/' + x.l.n + '"><span class="sres-t">' + lessonThumb(x.l, i) + '</span><span class="sres-b"><b>' + esc(L.title) + '</b><small>' + esc(x.c.title[st.lang]) + ' · ' + t('lesson') + ' ' + num(x.l.n) + '</small><small class="meta">' + esc(L.summary.slice(0, 110)) + '…</small></span></a>';
      }).join('');
    }
    return shell(h, 'search');
  }
  function progressView() {
    var h = '<h1 class="pg">' + t('yourProgress') + '</h1>' + statCards();
    C.forEach(function (c) {
      var d = done(c).length, n = c.lessons.length, full = d === n;
      h += '<div class="card"><div class="card-h"><h2>' + esc(c.title[st.lang]) + '</h2>' + (full ? '<span class="chip gold">' + t('certUnlocked') + '</span>' : '') + '</div>' +
        '<div class="bar"><i style="width:' + pct(c) + '%"></i></div><div class="meta">' + num(d) + ' ' + t('of') + ' ' + num(n) + ' ' + t('done') + ' · ' + pct(c) + '%</div>' +
        '<div class="row"><a class="btn ghost" href="#/course/' + c.id + '/cert">' + (full ? t('viewCert'): t('cert')) + '</a><a class="btn ghost" href="#/course/' + c.id + '">' + t('openCourse') + '</a></div></div>';
    });
    return shell(h, 'progress');
  }
  function lkRows(blank) {
    var tool = '<a class="lk" href="https://nilowave.pages.dev/tools/hieroglyph-name"' + (blank ? ' target="_blank" rel="noopener"' : '') + '><span class="tile-ic">' + ic('glyph', 20) + '</span><b>' + (st.lang === 'ar' ? 'اكتب اسمك بالهيروغليفي' : 'Write your name in hieroglyphs') + '</b><span class="lk-go" aria-hidden="true">›</span></a>';
    return '<div class="lkl">' + tool + LINKS.map(function (x) { return '<a class="lk" href="' + x[1] + '"' + (blank ? ' target="_blank" rel="noopener"' : '') + '><span class="tile-ic">' + ic(x[2], 20) + '</span><b>' + x[0] + '</b><span class="lk-go" aria-hidden="true">›</span></a>'; }).join('') + '</div>';
  }
  function aboutView() {
    var h = '<h1 class="pg">' + t('aboutApp') + '</h1>';
    h += '<section class="card"><h2>' + t('theStudio') + '</h2><p class="meta">' + t('studioAbout') + '</p></section>';
    h += '<section class="card"><h2>' + t('aboutApp') + '</h2><p class="meta">' + t('whatApp') + '</p><p class="meta">' + t('privacyLine') + '</p></section>';
    h += '<section class="card"><div class="f-top"><span class="tile-ic">' + ic('user', 22) + '</span><div><div class="eyebrow" style="margin:0">' + (st.lang === 'ar' ? 'المؤسس' : 'The founder') + '</div><h2 style="margin:2px 0 0">Mohamed AbdelRaheem</h2></div></div><p class="meta" style="margin-top:10px">' + (st.lang === 'ar' ? 'أنا مؤسس Nilowave، ستوديو رقمي مستقل يطوّر أدوات عملية ودورات منظمة للمستقلين. يقوم أسلوبي على وصف واضح لكل مشروع، وسجل واحد منظم لسياق كل عميل، ومراجعة منهجية لكل عمل قبل إطلاقه. وتهدف كل مواد Nilowave إلى أن تكون دقيقة وصريحة حول قدرات الأدوات التي تعلّمها وحدودها معًا.' : 'I am the founder of Nilowave, an independent digital studio that develops practical tools and structured courses for freelancers. My approach rests on clear project briefs, a single organised record of each client\'s context, and systematic verification of every deliverable before release. All Nilowave materials aim to be rigorous and candid about both the capabilities and the limitations of the tools they teach.') + '</p><h3 style="margin:12px 0 6px;font-size:.9rem;color:var(--gold)">' + (st.lang === 'ar' ? 'تواصل' : 'Contact') + '</h3><div class="soc-row">' + FOUNDER_LINKS.map(function (x) { return '<a class="socchip" href="' + x[1] + '" target="_blank" rel="noopener">' + socIc(x[2], 16) + '<span>' + x[0] + '</span></a>'; }).join('') + '</div></section>';
    h += '<section class="card"><h2>' + (st.lang === 'ar' ? 'بياناتك' : 'Your data') + '</h2><p class="meta">' + (st.lang === 'ar' ? 'كل ما تحفظه يبقى على هذا الجهاز وحده، ولا يذهب إلى أي مكان. ويمكنك حذفه كله الآن.' : 'Everything you save stays on this device only and goes nowhere else. You can delete all of it now.') + '</p><div class="row"><button class="btn ghost" id="del-data">' + (st.lang === 'ar' ? 'احذف بياناتي' : 'Delete my data') + '</button></div></section>';
    h += '<section class="card"><h2>' + t('niloApps') + '</h2>' + lkRows(true) + '</section>';
    h += '<section class="card"><h2>' + t('follow') + '</h2><div class="soc-row">' + SOCIALS.map(function (x) { return '<a class="socchip" href="' + x[1] + '" target="_blank" rel="noopener">' + socIc(x[2], 16) + '<span>' + x[0] + '</span></a>'; }).join('') + '</div></section>';
    h += '<section class="card"><h2>' + t('versionL') + '</h2><p class="meta">v' + V + ' · ' + t('mit') + '</p><p class="meta">' + t('feedbackL') + ' <a href="mailto:nilowave.studio@outlook.com">nilowave.studio@outlook.com</a></p></section>';
    return shell(h, 'more');
  }
  function howtoView() {
    var code = st.lang === 'ar' ? 'ar' : 'en';
    var steps = t('howtoSteps') || [];
    var h = '<h1 class="pg">' + t('howtoTitle') + '</h1>';
    h += '<section class="card"><div class="ht-vid"><video id="ht-v" controls playsinline preload="none" poster="media/howto-' + code + '.jpg">' +
      '<source src="media/howto-' + code + '.mp4" type="video/mp4">' + t('vidNoSupport') + '</video></div><p class="meta">' + t('howtoCap') + '</p></section>';
    h += '<section class="card"><h2>' + t('howtoStepsH') + '</h2><ol class="ht-steps">' +
      steps.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></section>';
    return shell(h, 'more');
  }

  function moreView() {
    var h = '<h1 class="pg">' + t('navMore') + '</h1>';
    h += '<a class="card cont" href="#/about"><div class="cont-t"><div class="eyebrow">' + t('aboutApp') + '</div><h3>' + t('theStudio') + ' · v' + V + '</h3><p class="meta">' + t('aboutText') + '</p></div><span class="pbtn">' + ic('more', 26) + '</span></a>';
    h += updCard();
    h += '<section class="card"><h2>' + t('backup') + '</h2><p class="meta">' + t('backupText') + '</p><div class="row"><button class="btn ghost" id="bk-exp">' + t('exportB') + '</button><label class="btn ghost" style="cursor:pointer">' + t('restoreB') + '<input type="file" id="bk-imp" accept="application/json,.json" hidden></label></div></section>';
    h += '<a class="card cont" href="#/howto"><div class="cont-t"><div class="eyebrow">' + t('howtoEyebrow') + '</div><h3>' + t('howtoTitle') + '</h3><p class="meta">' + t('howtoSub') + '</p></div><span class="pbtn">' + ic('book', 26) + '</span></a>';
    h += '<section class="card"><h2>' + t('links') + '</h2>' + lkRows(false) + '</section>';
    return shell(h, 'more');
  }

  function course(c) {
    var D = done(c), h = '<p class="noprint"><a href="#/courses">← ' + t('navCourses') + '</a></p>' +
      '<div class="card cc">' + courseCover(c) + '<div class="cc-b"><div class="eyebrow">' + t('free') + '</div><h1>' + esc(c.title[st.lang]) + '</h1><p class="meta">' + esc(c.desc[st.lang]) + '</p>' +
      '<div class="bar"><i style="width:' + pct(c) + '%"></i></div><div class="meta">' + num(D.length) + ' ' + t('of') + ' ' + num(c.lessons.length) + ' ' + t('done') + ' · ' + pct(c) + '%</div></div></div>' +
      '<div class="card"><ul class="lessons">' + c.lessons.map(function (l, i) {
        var dn = D.indexOf(l.n) > -1;
        return '<li class="' + (dn ? 'done' : '') + '"><a href="#/course/' + c.id + '/' + l.n + '"><span class="lth">' + lessonThumb(l, i) + '</span><span class="lt">' + esc(l[st.lang].title) + '<small>' + t('lesson') + ' ' + num(l.n) + (dn ? ' · ✓' : '') + '</small></span></a></li>';
      }).join('') + '</ul></div><div class="row"><a class="btn" href="#/course/' + c.id + '/' + (st.last[pk(c)] || 1) + '">' + (D.length ? t('resume'): t('start')) + '</a>' +
      '<a class="btn ghost" href="' + c.workbook[st.lang] + '" target="_blank" rel="noopener">' + t('workbook') + '</a>' +
      '<a class="btn ghost" href="#/course/' + c.id + '/cert">' + t('cert') + '</a></div>' +
      '<div class="row noprint"><a href="' + c.playlist[st.lang] + '" target="_blank" rel="noopener">' + t('playlist') + '</a></div>' +
      (D.length ? '<div class="row noprint"><button class="btn ghost sm" data-reset="' + c.id + '">' + t('reset') + '</button></div>' : '');
    return shell(h, 'courses');
  }

  function lesson(c, n) {
    var l = c.lessons[n - 1]; if (!l) return home();
    st.last[pk(c)] = n; save();
    var L = l[st.lang], dn = done(c).indexOf(n) > -1, vid = l.yt[st.lang];
    var h = '<p class="noprint"><a href="#/course/' + c.id + '">← ' + t('back') + '</a></p><div class="eyebrow">' + esc(c.title[st.lang]) + ' · ' + t('lesson') + ' ' + num(n) + ' ' + t('of') + ' ' + num(c.lessons.length) + '</div><h1>' + esc(L.title) + '</h1>' +
      '<div class="bar"><i style="width:' + pct(c) + '%"></i></div>' +
      '<div class="video hx-video" data-vid="' + vid + '" data-title="' + esc(L.title) + '">'
        + '<button class="hx-play" type="button" aria-label="' + (st.lang === 'ar' ? 'شغّل الدرس' : 'Play the lesson') + '">'
        + '<span class="hx-poster"><span class="hx-pk">' + esc(c.title[st.lang]) + ' · ' + t('lesson') + ' ' + num(n) + '</span>'
        + '<span class="hx-pt">' + esc(L.title) + '</span>'
        + '<span class="hx-tri"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M8 4.5l12 7.5-12 7.5z" fill="#C9A24B"/></svg></span></span>'
        + '</button></div>' +
      '<p class="meta"><a href="https://youtu.be/' + vid + '" target="_blank" rel="noopener">' + t('watchYT') + '</a></p>' +
      '<div class="card"><h3>' + t('summary') + '</h3><p>' + esc(L.summary) + '</p><h3>' + t('steps') + '</h3><ul class="steps">' + L.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' + (L.note ? '<p class="meta">' + esc(L.note) + '</p>' : '') + '</div>' +
      (function () {
      var qz = (window.NILO_QUIZ || {})[c.id + '-' + n], qzH = '';
      if (qz) {
        var QQ = qz[st.lang] || qz.en;
        qzH = '<div class="card quiz"><h3>' + t('quiz') + '</h3>' + QQ.map(function (q, qi) {
          return '<div class="qz-q"><p><b>' + num(qi + 1) + '.</b> ' + esc(q.q) + '</p>' + q.o.map(function (o, oi) {
            return '<label class="qz-o"><input type="radio" name="q' + qi + '" value="' + oi + '"><span>' + esc(o) + '</span></label>';
          }).join('') + '</div>';
        }).join('') + '<button class="btn ghost sm" id="qz-go">' + t('quizSub') + '</button><p class="meta" id="qz-res"></p></div>';
      }
      return qzH + '<div class="card"><h3>' + t('notes') + '</h3><textarea class="txt" id="nt" rows="3" placeholder="' + esc(t('notesPh')) + '">' + esc(st.n[pk(c) + '-' + n] || '') + '</textarea></div>';
    })() + '<label class="chk"><input type="checkbox" id="dn" ' + (dn ? 'checked' : '') + '><span>' + t('mark') + '</span></label>' +
      '<div class="nav2">' + (n > 1 ? '<a class="btn ghost" href="#/course/' + c.id + '/' + (n - 1) + '">' + t('prev') + '</a>' : '<span></span>') +
      (n < c.lessons.length ? '<a class="btn" href="#/course/' + c.id + '/' + (n + 1) + '">' + t('next') + '</a>' : '<a class="btn" href="#/course/' + c.id + '/cert">' + t('cert') + '</a>') + '</div>';
    return shell(h, 'courses', 'hx-lesson');
  }

  /* Reference code for the certificate: derived from the course and the learner
     name only, so it never changes and nothing is sent anywhere. */
  function certCode(id, name) {
    var s = id + '|' + String(name).trim().toLowerCase(), h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h * 0x01000193) >>> 0; }
    var a = (h >>> 16).toString(16).toUpperCase().padStart(4, '0');
    var b = ((h & 0xffff) ^ 0x5a5a).toString(16).toUpperCase().padStart(4, '0');
    return 'NC-' + a + '-' + b;
  }

  /* Certificate: one printed sheet on the same system as the rest of the app. */
  function certMinutes(c) {
    var s = 0;
    c.lessons.forEach(function (l) { var p = String(l.dur).split(':'); s += (parseInt(p[0], 10) || 0) * 60 + (parseInt(p[1], 10) || 0); });
    return Math.round(s / 60);
  }
  function sealSvg(px) {
    return '<svg class="hx-cert-seal" viewBox="0 0 120 120" width="' + px + '" height="' + px + '" aria-hidden="true">'
      + '<circle cx="60" cy="60" r="56.5" fill="none" stroke="#C9A24B" stroke-width="3"/>'
      + '<circle cx="60" cy="60" r="49" fill="none" stroke="#0B1220" stroke-width="1.5" opacity=".55"/>'
      + '<circle cx="60" cy="60" r="45" fill="none" stroke="#C9A24B" stroke-width="1" opacity=".8"/>'
      + '<circle cx="60" cy="36" r="8" fill="#C9A24B"/>'
      + '<path d="M27 57c7-8 12-8 19 0s12 8 19 0 12-8 19 0 6 6 9 3" fill="none" stroke="#3F7D8C" stroke-width="3" stroke-linecap="round"/>'
      + '<path d="M27 68c7-8 12-8 19 0s12 8 19 0 12-8 19 0 6 6 9 3" fill="none" stroke="#C9A24B" stroke-width="3" stroke-linecap="round"/>'
      + '<path d="M27 79c7-8 12-8 19 0s12 8 19 0 12-8 19 0 6 6 9 3" fill="none" stroke="#C9A24B" stroke-width="1.5" stroke-linecap="round" opacity=".6"/>'
      + '</svg>';
  }
  function cert(c) {
    var A = st.lang === 'ar', ok = done(c).length === c.lessons.length;
    var d = new Date().toLocaleDateString(A ? 'ar-EG' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' });
    var back = '<p class="noprint"><a href="#/course/' + c.id + '">← ' + t('back') + '</a></p>';
    if (!ok) {
      return shell(back + '<section class="hx-certlock">'
        + '<p class="eyebrow">' + t('cert') + '</p>'
        + '<h1>' + (A ? 'الشهادة لسه مقفولة' : 'The certificate is still locked') + '</h1>'
        + '<p class="hx-certlock-p">' + t('certLock') + '</p>'
        + '<div class="hx-certlock-bar"><i style="width:' + pct(c) + '%"></i></div>'
        + '<p class="hx-certlock-n"><b>' + num(done(c).length) + '</b> / ' + num(c.lessons.length) + ' ' + t('lessons') + '</p>'
        + '<a class="hx-cta" href="#/course/' + c.id + '/' + (st.last[pk(c)] || 1) + '">' + t('resume') + '</a>'
        + '</section>', 'progress', 'hx-certpage');
    }
    var nm = st.name || '';
    var bar = '<div class="hx-certbar noprint">'
      + '<label class="hx-certfield" for="nm"><span>' + t('certName') + '</span>'
      + '<input id="nm" type="text" maxlength="60" autocomplete="name" value="' + esc(nm) + '" placeholder="' + (A ? 'اكتب اسمك هنا' : 'Type your name here') + '"></label>'
      + '<div class="hx-certbtns"><button class="hx-cta" id="pr" type="button">' + t('print') + '</button>'
      + '<button class="hx-cta hx-cta2" id="ci" type="button">' + t('shareImg') + '</button></div></div>';
    var sheet = '<div class="hx-cert" dir="' + (A ? 'rtl' : 'ltr') + '" lang="' + st.lang + '">'
      + '<div class="hx-cert-in">'
      + '<div class="hx-cert-head">'
      + '<span class="hx-cert-brand">' + NILO_MARK(30) + '<span>Nilowave Studio</span></span>'
      + '<span class="hx-cert-tag">' + (A ? 'من أرض النيل إلى العالم' : 'From the Nile to the world') + '</span>'
      + '</div>'
      + '<p class="hx-cert-kicker">Nilo Courses</p>'
      + '<h1 class="hx-cert-h1">' + t('certTitle') + '</h1>'
      + '<p class="hx-cert-lead">' + (A ? 'تشهد Nilowave Studio بأن' : 'Nilowave Studio certifies that') + '</p>'
      + '<p class="hx-cert-who' + (nm ? '' : ' is-empty') + '" id="who">' + esc(nm || (A ? 'اسم المتعلم' : 'Learner name')) + '</p>'
      + '<p class="hx-cert-mid">' + t('certText') + '</p>'
      + '<p class="hx-cert-course">' + esc(c.title[st.lang]) + '</p>'
      + '<ul class="hx-cert-facts">'
      + '<li><b>' + num(c.lessons.length) + '</b><span>' + t('lessons') + '</span></li>'
      + '<li><b>' + num(certMinutes(c)) + '</b><span>' + (A ? 'دقيقة' : 'minutes') + '</span></li>'
      + '<li><b>' + num(c.lessons.length) + '/' + num(c.lessons.length) + '</b><span>' + t('done') + '</span></li>'
      + '</ul>'
      + '<div class="hx-cert-foot">'
      + '<div class="hx-cert-f1"><span class="lbl">' + t('codeLbl') + '</span><span class="val">' + certCode(c.id, nm) + '</span></div>'
      + '<div class="hx-cert-sealc">' + sealSvg(88) + '</div>'
      + '<div class="hx-cert-f2"><span class="lbl">' + (A ? 'تاريخ الإصدار' : 'Issued') + '</span><span class="val">' + d + '</span></div>'
      + '</div>'
      + '<p class="hx-cert-note">' + t('certNote') + '</p>'
      + '</div></div>';
    return shell(back + bar + sheet, 'progress', 'hx-certpage');
  }

  function render() {
    var r = route(), h, c = null;
    if (!r[0]) h = home();
    else if (r[0] === 'courses') h = courses();
    else if (r[0] === 'search') h = searchView(decodeURIComponent(r[1] || ''));
    else if (r[0] === 'progress') h = progressView();
    else if (r[0] === 'more') h = moreView();
    else if (r[0] === 'about') h = aboutView();
    else if (r[0] === 'howto') h = howtoView();
    else if (r[0] === 'course' && r[1]) {
      c = C.filter(function (x) { return x.id === r[1]; })[0];
      if (!c) h = home();
      else if (!r[2]) h = course(c);
      else if (r[2] === 'cert') h = cert(c);
      else h = lesson(c, parseInt(r[2], 10));
    } else {
      /* legacy links: #/<courseid>/... */
      c = C.filter(function (x) { return x.id === r[0]; })[0];
      if (!c) h = home();
      else if (!r[1]) h = course(c);
      else if (r[1] === 'cert') h = cert(c);
      else h = lesson(c, parseInt(r[1], 10));
    }
    document.getElementById('app').innerHTML = h;
    if (r[0] !== 'search') window.scrollTo(0, 0);
    bind(c, r);
  }
  function bind(c, r) {
    var lp = document.getElementById('lp'); if (lp) lp.onclick = function () { st.lang = st.lang === 'ar' ? 'en' : 'ar'; save(); setTitle(); render(); };
    var q = document.getElementById('q');
    if (q) { var tm; q.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(function () { location.hash = '#/search/' + encodeURIComponent(q.value); }, 250); }); if (route()[0] === 'search' && !q.value) q.focus(); }
    var dn = document.getElementById('dn');
    if (dn) dn.onchange = function () { var k = pk(c), n = parseInt(r[2] || r[1], 10), a = st.p[k] || []; a = a.filter(function (x) { return x !== n; }); if (dn.checked) a.push(n); st.p[k] = a.sort(function (x, y) { return x - y; }); save(); toast(t('saved')); var b = document.querySelector('.bar>i'); if (b) b.style.width = pct(c) + '%'; };
    var nm = document.getElementById('nm'); if (nm) nm.oninput = function () { st.name = nm.value; save(); document.getElementById('who').textContent = nm.value || '…'; };
    var ib = document.getElementById('ib'); if (ib) ib.onclick = installNow;
    var uc = document.getElementById('upd-chk'); if (uc) uc.onclick = checkUpdates;
    var un = document.getElementById('upd-now'); if (un) un.onclick = applyUpdate;
    if (updState) setUpd(updState);
    var pv = document.querySelector('.hx-play');
    if (pv) pv.onclick = function () {
      var d = pv.parentNode, v = d.getAttribute('data-vid'), tt = d.getAttribute('data-title');
      d.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + v + '?rel=0&modestbranding=1&autoplay=1" title="' + tt + '" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    };
    var pr = document.getElementById('pr'); if (pr) pr.onclick = function () { window.print(); };
    var nt = document.getElementById('nt'); if (nt) nt.oninput = function () { st.n[pk(c) + '-' + parseInt(r[2] || r[1], 10)] = nt.value; save(); };
    var qg = document.getElementById('qz-go'); if (qg) qg.onclick = function () {
      var qz = (window.NILO_QUIZ || {})[c.id + '-' + parseInt(r[2] || r[1], 10)], QQ = qz[st.lang] || qz.en, right = 0, answered = 0, res = document.getElementById('qz-res');
      QQ.forEach(function (q, qi) { var sel = document.querySelector('input[name="q' + qi + '"]:checked'); if (sel) { answered++; if (parseInt(sel.value, 10) === q.a) right++; } });
      if (answered < QQ.length) { res.textContent = t('ansAll'); return; }
      if (right === QQ.length) {
        res.textContent = t('quizPass');
        var k = pk(c), nn = parseInt(r[2] || r[1], 10), a = st.p[k] || [];
        if (a.indexOf(nn) < 0) { a.push(nn); st.p[k] = a.sort(function (x, y) { return x - y; }); save(); }
        var cb = document.getElementById('dn'); if (cb) cb.checked = true;
        var bb = document.querySelector('.bar>i'); if (bb) bb.style.width = pct(c) + '%';
      } else res.textContent = num(right) + ' / ' + num(QQ.length) + ' ' + t('quizTry');
    };
    var be = document.getElementById('bk-exp'); if (be) be.onclick = function () {
      var blob = new Blob([JSON.stringify({ app: 'nilo-courses', v: V, exported: new Date().toISOString(), data: { p: st.p, last: st.last, name: st.name, n: st.n } }, null, 2)], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'nilo-courses-backup-' + new Date().toISOString().slice(0, 10) + '.json'; a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    };
    var dd = document.getElementById('del-data'); if (dd) dd.onclick = function () {
      if (!confirm(st.lang === 'ar' ? 'سيُحذف تقدمك وملاحظاتك واسم شهادتك من هذا الجهاز. هل تريد المتابعة؟' : 'This deletes your progress, notes and certificate name from this device. Continue?')) return;
      try { localStorage.removeItem(KEY); } catch (e) {}
      location.reload();
    };
    var bi = document.getElementById('bk-imp'); if (bi) bi.onchange = function () {
      var f = bi.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        try {
          var j = JSON.parse(rd.result);
          if (!j || j.app !== 'nilo-courses' || !j.data || typeof j.data.p !== 'object') throw 0;
          st.p = j.data.p || {}; st.last = j.data.last || {}; st.name = j.data.name || ''; st.n = j.data.n || {};
          save(); toast(t('restored')); render();
        } catch (e) { toast(t('badFile')); }
      };
      rd.readAsText(f);
    };
    var ci = document.getElementById('ci'); if (ci) ci.onclick = function () {
      var cv = document.createElement('canvas'); cv.width = 1200; cv.height = 1500;
      var x = cv.getContext('2d'), rtl = st.lang === 'ar';
      function wrap(text, cx, y, maxW, lh) {
        var words = String(text).split(' '), line = '', lines = [];
        words.forEach(function (w) { var tt = line ? line + ' ' + w: w; if (x.measureText(tt).width > maxW && line) { lines.push(line); line = w; } else line = tt; });
        if (line) lines.push(line);
        lines.forEach(function (l, i) { x.fillText(l, cx, y + i * lh); });
      }
      var GOLD = '#C9A24B', GOLD2 = '#e0bf72', W = 1200, H = 1500, i, j;
      /* background: deep navy radial gradient + faint wave pattern + sun glow */
      var bg = x.createRadialGradient(600, 700, 80, 600, 750, 1000);
      bg.addColorStop(0, '#16233f'); bg.addColorStop(.6, '#0f192e'); bg.addColorStop(1, '#070d19');
      x.fillStyle = bg; x.fillRect(0, 0, W, H);
      x.save(); x.strokeStyle = 'rgba(201,162,75,.07)'; x.lineWidth = 2;
      for (j = 0; j < 36; j++) { x.beginPath(); for (i = 0; i <= W; i += 8) { var yy = 90 + j * 42 + Math.sin(i / 70 + j * .6) * 16; if (i) x.lineTo(i, yy); else x.moveTo(i, yy); } x.stroke(); }
      x.restore();
      var glow = x.createRadialGradient(600, 560, 10, 600, 560, 520);
      glow.addColorStop(0, 'rgba(201,162,75,.16)'); glow.addColorStop(1, 'rgba(201,162,75,0)');
      x.fillStyle = glow; x.fillRect(0, 0, W, H);
      /* ornate triple border with corner ornaments */
      var gb = x.createLinearGradient(0, 0, W, H); gb.addColorStop(0, GOLD2); gb.addColorStop(.5, '#a8863c'); gb.addColorStop(1, GOLD2);
      x.strokeStyle = gb; x.lineWidth = 8; x.strokeRect(30, 30, W - 60, H - 60);
      x.lineWidth = 2; x.strokeRect(54, 54, W - 108, H - 108);
      x.strokeStyle = 'rgba(201,162,75,.5)'; x.lineWidth = 1.5; x.strokeRect(68, 68, W - 136, H - 136);
      [[54, 54, 1, 1], [W - 54, 54, -1, 1], [54, H - 54, 1, -1], [W - 54, H - 54, -1, -1]].forEach(function (c) {
        x.save(); x.translate(c[0], c[1]); x.scale(c[2], c[3]); x.strokeStyle = GOLD; x.fillStyle = GOLD; x.lineWidth = 3;
        x.beginPath(); x.moveTo(0, 90); x.quadraticCurveTo(0, 0, 90, 0); x.stroke();
        x.beginPath(); x.moveTo(0, 60); x.quadraticCurveTo(0, 0, 60, 0); x.lineWidth = 1.5; x.stroke();
        x.beginPath(); x.moveTo(0, -12); x.lineTo(12, 0); x.lineTo(0, 12); x.lineTo(-12, 0); x.closePath(); x.fill();
        x.restore();
      });
      x.direction = rtl ? 'rtl' : 'ltr'; x.textAlign = 'center';
      /* header */
      x.fillStyle = GOLD; x.font = '600 40px "Cormorant Garamond", serif';
      x.fillText('NILO COURSES', 600, 165);
      x.strokeStyle = GOLD; x.lineWidth = 2; x.beginPath(); x.moveTo(430, 195); x.lineTo(770, 195); x.stroke();
      x.fillStyle = GOLD; x.beginPath(); x.moveTo(600, 184); x.lineTo(612, 195); x.lineTo(600, 206); x.lineTo(588, 195); x.closePath(); x.fill();
      var tg = x.createLinearGradient(300, 0, 900, 0); tg.addColorStop(0, GOLD); tg.addColorStop(.5, '#f3dc9b'); tg.addColorStop(1, GOLD);
      x.fillStyle = tg; x.font = '700 92px "Cormorant Garamond", serif';
      x.fillText(t('certTitle'), 600, 340);
      x.fillStyle = '#9aa4b8'; x.font = '34px Inter, sans-serif';
      x.fillText(rtl ? 'تشهد Nilowave Studio بأن' : 'Nilowave Studio certifies that', 600, 430);
      /* learner name with underline */
      x.fillStyle = '#f4efe0'; x.font = '700 96px "Cormorant Garamond", serif';
      var nm = st.name || '…'; while (x.measureText(nm).width > 940 && x.font.indexOf('px') > 0) { var fs = parseInt(x.font.match(/(\d+)px/)[1], 10) - 4; x.font = '700 ' + fs + 'px "Cormorant Garamond", serif'; }
      x.fillText(nm, 600, 560);
      var nw = Math.min(900, Math.max(420, x.measureText(nm).width + 120));
      x.strokeStyle = gb; x.lineWidth = 2.5; x.beginPath(); x.moveTo(600 - nw / 2, 595); x.lineTo(600 + nw / 2, 595); x.stroke();
      x.fillStyle = '#c9cfdc'; x.font = '36px Inter, sans-serif';
      x.fillText(t('certText'), 600, 665);
      x.fillStyle = '#f4efe0'; x.font = '600 56px "Cormorant Garamond", serif';
      wrap(c.title[st.lang], 600, 770, 960, 66);
      x.fillStyle = GOLD2; x.font = '30px Inter, sans-serif';
      x.fillText(num(c.lessons.length) + ' ' + t('lessons') + ' · ' + new Date().toLocaleDateString(rtl ? 'ar-EG' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' }), 600, 905);
      /* seal: sun with rays over waves, ribbon tails */
      var sx = 600, sy = 1040;
      x.fillStyle = '#a8863c';
      [[-38, 1], [38, -1]].forEach(function (r) { x.save(); x.translate(sx + r[0], sy + 70); x.rotate(r[1] * .22); x.beginPath(); x.moveTo(-26, 0); x.lineTo(26, 0); x.lineTo(26, 95); x.lineTo(0, 76); x.lineTo(-26, 95); x.closePath(); x.fill(); x.restore(); });
      x.fillStyle = GOLD; x.beginPath();
      for (i = 0; i < 48; i++) { var ang = i / 48 * Math.PI * 2, rr = i % 2 ? 84 : 98; x.lineTo(sx + Math.cos(ang) * rr, sy + Math.sin(ang) * rr); }
      x.closePath(); x.fill();
      var sg = x.createRadialGradient(sx - 20, sy - 25, 6, sx, sy, 80); sg.addColorStop(0, '#f3dc9b'); sg.addColorStop(1, '#a8863c');
      x.fillStyle = sg; x.beginPath(); x.arc(sx, sy, 76, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#0B1220'; x.lineWidth = 3; x.beginPath(); x.arc(sx, sy, 64, 0, Math.PI * 2); x.stroke();
      x.save(); x.beginPath(); x.arc(sx, sy, 62, 0, Math.PI * 2); x.clip();
      x.fillStyle = '#0B1220'; x.beginPath(); x.arc(sx, sy - 6, 22, Math.PI, 0); x.fill();
      x.strokeStyle = '#0B1220'; x.lineWidth = 3; for (i = 0; i < 7; i++) { var a2 = Math.PI + (i + .5) / 7 * Math.PI; x.beginPath(); x.moveTo(sx + Math.cos(a2) * 28, sy - 6 + Math.sin(a2) * 28); x.lineTo(sx + Math.cos(a2) * 44, sy - 6 + Math.sin(a2) * 44); x.stroke(); }
      for (j = 0; j < 3; j++) { x.beginPath(); for (i = -70; i <= 70; i += 4) { var wy = sy + 16 + j * 14 + Math.sin(i / 9 + j) * 4; if (i === -70) x.moveTo(sx + i, wy); else x.lineTo(sx + i, wy); } x.stroke(); }
      x.restore();
      /* honest note + footer */
      x.fillStyle = '#9aa4b8'; x.font = '25px Inter, sans-serif';
      wrap(t('certNote'), 600, 1290, 900, 35);
      x.fillStyle = GOLD; x.font = 'italic 30px "Cormorant Garamond", serif';
      x.fillText(rtl ? 'من أرض النيل إلى العالم' : 'From the land of the Nile to the world', 600, 1385);
      x.fillStyle = 'rgba(201,162,75,.7)'; x.font = '24px Inter, sans-serif';
      x.fillText('nilowave.pages.dev', 600, 1428);
      cv.toBlob(function (b) {
        var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'nilo-courses-certificate.png'; a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); toast(t('imgSaved'));
      });
    };
    var rs = document.querySelector('[data-reset]'); if (rs) rs.onclick = function () { if (confirm(t('resetQ'))) { delete st.p[pk(c)]; delete st.last[pk(c)]; save(); render(); } };
  }
  addEventListener('hashchange', render);
  addEventListener('online', render); addEventListener('offline', render);
  render();
  if ('serviceWorker' in navigator) {
    addEventListener('load', function () { navigator.serviceWorker.register('sw.js').then(function (reg) { watchReg(reg); reg.update().catch(function () {}); }).catch(function () {}); });
    navigator.serviceWorker.addEventListener('controllerchange', function () { if (refreshing) location.reload(); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) navigator.serviceWorker.getRegistration().then(function (r) { if (r) r.update().catch(function () {}); }).catch(function () {}); });
  }
  if (isIOS() && !standalone()) addEventListener('load', function () { setTimeout(installBanner, 6000); });
})();
