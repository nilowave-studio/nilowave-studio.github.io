/* Nilo Cars reference data. General guidance only: always follow your car's owner manual. */
window.NILO_VERSION = "0.9.16";
window.NILO_UPDATES = [{ v: "0.9.7", date: "2026-12-04",
  ar: ["دليل الاستخدام داخل التطبيق: فيديو قصير بلا صوت بالعربية والإنجليزية مع أربع خطوات مكتوبة"],
  en: ["How-to section inside the app: a short silent walkthrough video in Arabic and English with four written steps"] },
  { v: "0.9.6", date: "2026-12-04",
  ar: ["الشريط العلوي يستخدم شعار الشمس والأمواج المشترك واسم التطبيق نفسه المستخدم في الموقع"],
  en: ["The header now uses the shared sun-and-waves mark and the same wordmark as the site"] },
  { v: "0.9.5", date: "2026-12-04",
  ar: ["شاشة تحميل جديدة: عدّاد ذهبي يستقر مع فتح التطبيق"],
  en: ["New opening screen: a gold tachometer sweep while the app opens"] },
  { v: "0.9.0", date: "2026-12-04",
  ar: ["مكتبة السيارات — المرحلة ٢: ٤٠١ طرازًا من ٥٧ شركة، من أقدم السيارات (١٨٨٦) حتى اليوم، مع فلتر حسب الحقبة ومواصفات أوسع لكل سيارة"],
  en: ["Cars library Stage 2: 401 model lines from 57 makes, from the earliest cars (1886) to today, with an era filter and wider specs for each car"] },
{ v: "0.8.1", date: "2026-12-03",
  ar: ["أيقونة التطبيق: العربية بخط ذهبي واضح على خلفية كحلي، مع نسخة مخصصة للشاشة الرئيسية على أندرويد وآيفون"],
  en: ["App icon: the gold car mark on the navy background, with dedicated home-screen and apple-touch versions"] },
{ v: "0.8.0", date: "2026-12-03",
  ar: ["الناس والأسطول: سائقون متعددون مع نسبة السجلات لكل سائق، بطاقة سيارة بكود QR وملف سيارة للتصدير والاستقبال، وضع الأسطول لثلاث سيارات فأكثر، نقاط وشارات للقيادة الاقتصادية من سجل الوقود، ودليل شراء سيارة مستعملة"],
  en: ["People and fleet: multiple drivers with each driver's share of the records, a car card with a QR code and a car file to export and receive, fleet mode for three cars or more, eco-driving points and badges from the fuel log, and a used-car buying guide"] },
{ v: "0.7.0", date: "2026-12-03",
  ar: ["الأمان والسجلات: وضع الطوارئ ببطاقة سيارة جاهزة للمشاركة وأرقام اتصال بضغطة، كشف سجل الصيانة للطباعة أو حفظ PDF، ألبوم صور بالتاريخ على الجهاز بحد ٦٠ م.ب، ومساعد أعطال يبدأ من العَرَض الذي تلاحظه"],
  en: ["Safety and records: an emergency mode with a shareable car sheet and one-tap call numbers, a service history sheet to print or save as PDF, a dated photo album on the device capped at 60 MB, and a fault assistant that starts from the symptom you notice"] },
{ v: "0.6.0", date: "2026-12-03",
  ar: ["الورش والمال: سجل الورش مع الاسم والسعر والتقييم والهاتف ومقارنة عروض الأسعار، تقدير إعادة البيع من أرقامك، حاسبة الأقساط (متناقصة أو ثابتة)، ومخطط رحلة بتكلفة الوقود والطريق"],
  en: ["Workshops and money: workshop log with name, price, rating and phone plus quote comparison, a resale estimate from your own figures, an instalment calculator (reducing or flat), and a trip planner with fuel and road cost"] },
{ v: "0.5.1", date: "2026-12-03",
  ar: ["مكتبة السيارات المرحلة ١: ١٣٩ طرازًا من ٣٩ شركة بنبذة وصورة ومواصفات متاحة ونسب لكل صورة، مع بحث وتصفية بالشركة وحد ١٥٠ م.ب للصور المحفوظة وزر مسح"],
  en: ["Cars library Stage 1: 139 model lines from 39 makes with blurb, photo, available specs and per-photo credit, search, make filter, a 150 MB photo cap and a clear button"] },
{ v: "0.5.0", date: "2026-12-03",
  ar: ["العناية والصيانة: عمر الإطارات وضغطها، عدّاد زيت ذكي من استخدامك الفعلي، قائمة فحص قبل الرحلة، ومخالفات ورسوم التجديد ضمن المستندات"],
  en: ["Care and maintenance: tyre age and pressure, a smart oil counter from your actual use, a pre-trip checklist, and fines and renewal fees inside Documents"] },
{ v: "0.4.1", date: "2026-12-03",
  ar: ["مكتبة السيارات (عيّنة للمراجعة): ٨ سيارات بنبذة وصورة ومصدر وترخيص لكل صورة، مع شريط بحث"],
  en: ["Cars library (review sample): 8 cars with blurb, photo, source and per-photo licence, plus a search bar"] },
{ v: "0.4.0", date: "2026-12-03",
  ar: ["لوحة المؤشرات: درجة صحة السيارة، مخططات الإنفاق والوقود الشهرية، تقويم السنة بكل التواريخ، وأهداف ميزانية شهرية مع تنبيهات عند ٨٠٪ وعند التجاوز"],
  en: ["Dashboard: car health score, monthly spend and fuel charts, a year calendar of every date, and monthly budget goals with alerts at 80% and when passed"] },
{ v: "0.3.4", date: "2026-12-03",
  ar: ["إصلاح اختفاء الشعارات والرسوم: إزالة حركات الشفافية والضبابية"],
  en: ["Fix for logos and animations disappearing: removed opacity and blur effects"] },
{ v: "0.3.3", date: "2026-12-03",
  ar: ["شعار الشريط العلوي: سيارة صغيرة مع الموجة الذهبية"],
  en: ["Header logo is now a small car over the gold wave"] },
{ v: "0.3.2", date: "2026-12-03",
  ar: ["سيارة رياضية منخفضة في الواجهة والأيقونة، وبطاقة المؤسس مع الاسم وروابط التواصل"],
  en: ["Low sports car in the hero and app icon, and a founder card with name and contact links"] },
{ v: "0.3.1", date: "2026-12-03",
  ar: ["إصلاح: حركة السيارة والطريق كانت تختفي بعد لحظات على بعض الهواتف"],
  en: ["Fix: the car and road animation could vanish after a moment on some phones"] },
{ v: "0.3.0", date: "2026-12-03",
  ar: ["أيقونات للروابط، وقسم المؤسس في صفحة عن التطبيق، وزر جديد لتبديل اللغة (ع | EN)"],
  en: ["Link icons, a founder section on the About page, and a new language switch (ع | EN)"] },
{ v: "0.2.0", date: "2026-12-03",
  ar: ["واجهة جديدة: سيارة ذهبية متوهجة متحركة على طريق، وأيقونة تطبيق وأيقونات داخلية جديدة"],
  en: ["New look: a glowing animated car on a road, a new app icon and refreshed in-app icons"] },
{ v: "0.1.0", date: "2026-12-03",
  ar: ["الإصدار الأول: سجل الصيانة مع تذكيرات، الوقود والمصروفات، المستندات والتجديدات، الرحلات، قوائم فحص الشراء والبيع، حاسبة تكلفة الامتلاك، دليل لمبات التحذير، تقرير PDF وExcel، ونسخة احتياطية"],
  en: ["First release: maintenance log with reminders, fuel and expenses, documents and renewals, trips, buy/sell checklists, cost-of-ownership calculator, warning-lights guide, PDF and Excel report, and backup"] }];

/* service types: [id, ar, en, default km interval, default months interval] */
window.NC_SERVICES = [
  ["oil", "تغيير زيت المحرك وفلتره", "Engine oil and filter", 7000, 6],
  ["airf", "فلتر الهواء", "Air filter", 15000, 12],
  ["cabin", "فلتر المكيف", "Cabin (AC) filter", 15000, 12],
  ["fuelf", "فلتر البنزين", "Fuel filter", 30000, 24],
  ["plugs", "البوجيهات", "Spark plugs", 40000, 36],
  ["brakepad", "تيل الفرامل", "Brake pads", 30000, 24],
  ["brakefl", "زيت الفرامل", "Brake fluid", 40000, 24],
  ["coolant", "سائل التبريد", "Coolant", 40000, 24],
  ["gear", "زيت الفتيس", "Transmission oil", 60000, 48],
  ["belt", "سير التوقيت أو الجنزير (فحص أو تغيير)", "Timing belt or chain", 60000, 60],
  ["tires", "تغيير الإطارات", "Tires replacement", 40000, 48],
  ["align", "ترصيص وميزان", "Alignment and balancing", 10000, 6],
  ["battery", "البطارية", "Battery", 0, 24],
  ["wipers", "مساحات الزجاج", "Wiper blades", 0, 12],
  ["annual", "فحص عام دوري", "General check-up", 10000, 12],
  ["other", "أخرى", "Other", 0, 0]
];

window.NC_EXP_CATS = [["fine", "مخالفات", "Fines"], ["park", "ركن وبوابات", "Parking and tolls"], ["wash", "غسيل وعناية", "Washing and care"], ["repair", "إصلاحات", "Repairs"], ["ins", "تأمين", "Insurance"], ["lic", "ترخيص ورسوم", "Licence and fees"], ["acc", "إكسسوارات", "Accessories"], ["other", "أخرى", "Other"]];

window.NC_DOC_TYPES = [["dl", "رخصة القيادة", "Driving licence"], ["cl", "رخصة السيارة", "Car licence"], ["ins1", "تأمين إجباري", "Compulsory insurance"], ["ins2", "تأمين شامل", "Comprehensive insurance"], ["insp", "فحص فني", "Technical inspection"], ["fines", "مخالفات مستحقة السداد", "Fines to pay"], ["fees", "رسوم وضرائب التجديد", "Renewal fees and taxes"], ["other", "أخرى", "Other"]];

window.NC_BUY = [
  ["اطلب رخصة السيارة وتأكد أن بيانات الشاسيه والموتور تطابق السيارة", "Ask for the car licence and check that chassis and engine numbers match the car"],
  ["تأكد من اسم المالك وأنه هو البائع، واسأل عن أي مخالفات أو التزامات", "Check the seller is the registered owner, and ask about fines or obligations"],
  ["افحص الهيكل من الخارج: فروق الطلاء وانتظام الفواصل بين الأبواب تدل على حوادث", "Check the body: paint differences and uneven panel gaps point to accidents"],
  ["افحص أسفل السيارة والغطاء والشنطة بحثًا عن صدأ أو لحام أو رطوبة", "Check underneath, bonnet and boot for rust, welds or damp"],
  ["افحص الإطارات: التآكل المتساوي وتاريخ التصنيع", "Check tires: even wear and manufacturing date"],
  ["شغّل المحرك على البارد واسمع أي طرق أو اهتزاز، وراقب لون العادم", "Start the engine cold, listen for knocks or vibration, and watch the exhaust colour"],
  ["افحص مستوى الزيت ولونه وسائل التبريد، وابحث عن تسريبات", "Check oil level and colour, coolant, and look for leaks"],
  ["جرّب القيادة: الفتيس والدريكسيون والفرامل والعفشة على مطبات", "Test drive: gearbox, steering, brakes and suspension over bumps"],
  ["جرّب المكيف والزجاج الكهربائي والإضاءة وكل الأزرار", "Test AC, electric windows, lights and all switches"],
  ["شغّل لمبات التحذير على الطبلون: يجب أن تنطفئ بعد تشغيل المحرك", "Check dashboard warning lights: they should go out after starting"],
  ["اقرأ عداد الكيلومترات وقارنه بحالة الدواسات والمقعد والطبلون", "Compare the odometer with the wear on pedals, seat and dashboard"],
  ["اطلب دفتر الصيانة وفواتير الصيانة إن وجدت", "Ask for the service book and service invoices if any"],
  ["اعرض السيارة على فني موثوق أو مركز فحص قبل الدفع", "Have a trusted mechanic or inspection centre check it before paying"],
  ["لا تدفع قبل أن تتأكد من الأوراق وتتفق على إجراءات نقل الملكية كتابيًا", "Do not pay before documents are checked and the ownership transfer steps are agreed in writing"]
];
window.NC_SELL = [
  ["اغسل السيارة من الداخل والخارج ونظف الشنطة", "Wash the car inside and out, and clear the boot"],
  ["صوّر السيارة بإضاءة جيدة من كل الزوايا والداخل والعداد", "Take good-light photos from all angles, inside, and the odometer"],
  ["جهّز رخصة السيارة وأي أوراق تأمين وفحص سارية", "Prepare the car licence and valid insurance and inspection papers"],
  ["اجمع فواتير الصيانة ودفتر الخدمة لتثبت العناية بالسيارة", "Gather service invoices and the service book to show care"],
  ["أصلح الأعطال الصغيرة الرخيصة (لمبات، مساحات) قبل العرض", "Fix small cheap faults (bulbs, wipers) before showing"],
  ["حدد السعر بعد مقارنة سيارات مشابهة في نفس السنة والحالة والكيلومترات", "Set the price after comparing similar cars of the same year, condition and mileage"],
  ["اكتب إعلانًا صادقًا بالحالة والكيلومترات وأي عيوب معروفة", "Write an honest ad with condition, mileage and any known faults"],
  ["قابل المشتري في مكان عام نهارًا ولا تسلّم المفاتيح قبل استلام المبلغ", "Meet buyers in a public place in daytime and do not hand over keys before payment"],
  ["اتفق مع المشتري على خطوات نقل الملكية واكتبها", "Agree the ownership transfer steps with the buyer and write them down"]
];

/* warning lights: [ar title, en title, level (red|amber), ar meaning, ar action, en meaning, en action] */
window.NC_LIGHTS = [
  ["ضغط زيت المحرك", "Engine oil pressure", "red", "ضغط الزيت منخفض أو مستوى الزيت قليل جدًا.", "أوقف السيارة في مكان آمن وأطفئ المحرك فورًا. افحص مستوى الزيت. لا تكمل القيادة إن بقيت اللمبة.", "Oil pressure is low or oil level is very low.", "Stop safely and switch the engine off at once. Check the oil level. Do not keep driving if the light stays on."],
  ["حرارة المحرك", "Engine temperature", "red", "المحرك ساخن أكثر من اللازم.", "أوقف السيارة وأطفئ المحرك واتركه يبرد. لا تفتح غطاء الردياتير وهو ساخن. افحص مستوى سائل التبريد بعد أن يبرد.", "The engine is overheating.", "Stop, switch off and let it cool. Never open the radiator cap while hot. Check coolant once cool."],
  ["الفرامل", "Brake system", "red", "فرامل اليد مرفوعة، أو مستوى زيت الفرامل منخفض، أو عطل في نظام الفرامل.", "تأكد أن فرامل اليد نازلة. إن بقيت اللمبة فقد تكون الفرامل غير آمنة: لا تقد السيارة واطلب فحصًا عاجلًا.", "Handbrake is on, brake fluid is low, or the brake system has a fault.", "Make sure the handbrake is off. If the light stays on the brakes may be unsafe: do not drive and get urgent help."],
  ["البطارية والشحن", "Battery and charging", "red", "نظام الشحن لا يعمل (الدينامو أو السير أو البطارية).", "أطفئ الأجهزة غير الضرورية واذهب لأقرب ورشة. قد تتوقف السيارة بعد وقت قصير.", "The charging system is not working (alternator, belt or battery).", "Switch off non-essential electrics and go to the nearest workshop. The car may stop soon."],
  ["الوسادة الهوائية", "Airbag", "red", "عطل في نظام الوسائد الهوائية أو أحزمة الأمان.", "اطلب فحص النظام قريبًا، فقد لا تعمل الوسائد في حادث.", "A fault in the airbag or seatbelt system.", "Get it checked soon; the airbags may not work in a crash."],
  ["حزام الأمان", "Seatbelt", "amber", "حزام السائق أو الراكب غير مربوط.", "اربط الأحزمة.", "A seatbelt is not fastened.", "Fasten seatbelts."],
  ["فحص المحرك (Check Engine)", "Check engine", "amber", "خلل في المحرك أو العادم أو الحساسات. إن كانت ثابتة فالأمر غير عاجل غالبًا، وإن كانت تومض فهو خلل جاد.", "إن كانت ثابتة اذهب لفحص كمبيوتر قريبًا. إن كانت تومض خفف السرعة وتجنب الحمل وافحص فورًا. تأكد أولًا أن غطاء خزان الوقود محكم.", "A fault in the engine, exhaust or sensors. Steady is usually not urgent; flashing means a serious misfire.", "If steady, get a computer scan soon. If flashing, slow down, avoid load and get it checked at once. First check the fuel cap is tight."],
  ["نظام منع الانغلاق ABS", "ABS", "amber", "عطل في نظام ABS. الفرامل العادية تعمل لكن دون منع الانغلاق.", "قد السيارة بحذر وزِد مسافة الأمان واطلب الفحص قريبًا.", "A fault in the ABS. Normal brakes work but without anti-lock.", "Drive carefully, keep more distance, and get it checked soon."],
  ["ضغط الإطارات", "Tire pressure (TPMS)", "amber", "ضغط أحد الإطارات منخفض.", "افحص ضغط الإطارات وانفخها للضغط الموصى به الموجود في الدليل أو على باب السائق. افحص وجود مسمار.", "One tire pressure is low.", "Check pressures and inflate to the value in the manual or on the driver's door. Look for a nail."],
  ["مستوى الوقود", "Low fuel", "amber", "الوقود قارب على النفاد.", "تزود بالوقود قريبًا.", "Fuel is running low.", "Refuel soon."],
  ["التحكم بالثبات", "Stability control", "amber", "إن وميضت أثناء القيادة فالنظام يعمل بسبب طريق زلق. إن بقيت ثابتة ففي النظام عطل.", "قلل السرعة على الطرق الزلقة. إن بقيت ثابتة اطلب الفحص.", "Flashing while driving means the system is working on a slippery road. Steady means a fault.", "Slow down on slippery roads. If steady, get it checked."],
  ["شمعات التسخين (ديزل)", "Glow plug (diesel)", "amber", "تسخين محرك الديزل قبل التشغيل.", "انتظر حتى تنطفئ ثم شغّل. إن وميضت أثناء القيادة فهناك خلل.", "Diesel pre-heating before start.", "Wait until it goes out, then start. If it flashes while driving there is a fault."],
  ["مستوى سائل التبريد", "Low coolant", "red", "مستوى سائل التبريد منخفض.", "أطفئ المحرك إن ارتفعت الحرارة. أضف سائل التبريد بعد أن يبرد وابحث عن تسريب.", "Coolant level is low.", "Switch off if temperature rises. Top up once cool and look for a leak."],
  ["الخدمة الدورية", "Service due", "amber", "حان موعد الصيانة الدورية حسب عداد السيارة.", "حجز موعد صيانة. هذه لمبة تذكير وليست عطلًا.", "Scheduled service is due by the car's own counter.", "Book a service. This is a reminder, not a fault."]
];

/* basic problems: [ar title, en title, ar first checks, en first checks] */
window.NC_PROBLEMS = [
  ["السيارة لا تدور", "Car will not start", "إن سمعت طقطقة سريعة أو لا شيء فالبطارية ضعيفة غالبًا: افحص أقطاب البطارية وجرّب كابلات التشغيل. إن دار المحرك ولم يشتغل فافحص الوقود. إن تكرر الأمر اطلب فحص المارش والدينامو.", "A fast clicking or nothing usually means a weak battery: check terminals and try jump leads. If it cranks but will not start, check fuel. If it repeats, have the starter and alternator checked."],
  ["ارتفاع الحرارة", "Overheating", "أوقف السيارة وأطفئ المحرك. لا تفتح الغطاء وهو ساخن. بعد أن يبرد افحص سائل التبريد والتسريبات وعمل المروحة. لا تكمل القيادة إن ارتفعت الحرارة مرة أخرى.", "Stop and switch off. Do not open the cap hot. When cool check coolant, leaks and the fan. Do not continue if it overheats again."],
  ["صوت صرير في الفرامل", "Squealing brakes", "غالبًا التيل قارب على النهاية. افحص سُمك التيل. الصوت المعدني الخشن يعني أن التيل انتهى وقد يتلف الديسك، فلا تؤجل.", "Often the pads are nearly worn. Check pad thickness. A harsh metallic grinding means the pads are finished and may damage discs; do not delay."],
  ["السيارة تنحرف لجانب", "Pulls to one side", "افحص ضغط الإطارات أولًا، ثم الترصيص والميزان، ثم الفرامل العالقة. اهتزاز الدريكسيون عند سرعة معينة غالبًا من الميزان.", "Check tire pressures first, then alignment and balance, then a sticking brake. Steering shake at a certain speed is often balance."],
  ["دخان أبيض أو أزرق من العادم", "White or blue exhaust smoke", "الأبيض الكثيف المستمر قد يعني دخول سائل التبريد للمحرك. الأزرق يعني احتراق زيت. في الحالتين اطلب فحصًا قبل أن يزداد العطل.", "Thick continuing white may mean coolant entering the engine. Blue means burning oil. In both cases get it checked before it worsens."],
  ["البطارية تفرغ بسرعة", "Battery drains fast", "افحص عمر البطارية (غالبًا 2 إلى 4 سنوات)، وأقطابها، وأجهزة تركت تعمل، ثم الدينامو. اطلب اختبار شحن.", "Check battery age (often 2 to 4 years), terminals, devices left on, then the alternator. Ask for a charging test."],
  ["المكيف لا يبرد", "AC not cooling", "افحص فلتر المكيف ومروحة الكوندنسر. ضعف التبريد التدريجي قد يعني نقص غاز بسبب تسريب، ويحتاج فنيًا.", "Check the cabin filter and condenser fan. Gradual weak cooling may mean low gas from a leak, which needs a technician."],
  ["اهتزاز أو طرق من العفشة", "Suspension knock or vibration", "الطرق على المطبات غالبًا من مساعدين أو جلب أو مقصات. افحص الإطارات وجنوط الإطار أيضًا.", "Knocking over bumps is often shocks, bushes or links. Check tires and wheels too."],
  ["استهلاك وقود مرتفع", "High fuel use", "افحص ضغط الإطارات وفلتر الهواء والبوجيهات، وقلل الحمل والسرعة العالية. تابع استهلاكك في تبويب الوقود لتعرف إن تغير.", "Check tire pressure, air filter and spark plugs, and reduce load and high speed. Track your use in the Fuel tab to see if it changed."]
];

window.NC_TRIP = [
  ["اضغط الإطارات بما فيها الاحتياطي وافحص عدم وجود تشققات أو مسامير", "Check tyre pressures including the spare, and look for cracks or nails"],
  ["افحص مستوى زيت المحرك وسائل التبريد وماء الزجاج", "Check engine oil, coolant and washer fluid levels"],
  ["جرّب الأضواء الأمامية والخلفية والفرامل والإشارات", "Test headlights, tail lights, brake lights and indicators"],
  ["افحص المساحات وصلاحيتها", "Check the wipers"],
  ["تأكد من وقود يكفي للرحلة وأقرب محطة على الطريق", "Make sure there is enough fuel and know the nearest station on the route"],
  ["راجع أن الرخص والتأمين سارية ومعك نسخها", "Check that licences and insurance are valid and carry them"],
  ["معك مثلث التحذير وطفاية الحريق وحقيبة إسعافات أولية", "Carry a warning triangle, fire extinguisher and first-aid kit"],
  ["معك كابلات الشحن وعدة تغيير الإطار والعفريتة", "Carry jump leads, the wheel-change kit and a jack"],
  ["معك ماء وشاحن هاتف، وأبلغ أحدًا بخط سيرك", "Carry water and a phone charger, and tell someone your route"],
  ["لا ازدحام أو إغلاقات على الطريق قبل الانطلاق", "Check the route for closures before leaving"]
];

/* v0.7: fault assistant by symptom. lvl: stop = do not keep driving, soon = check within days, watch = monitor. */
window.NC_FAULTS = [
  ["السيارة لا تدور", "Car will not start", [
    ["stop", "بطارية ضعيفة أو أقطاب مفكوكة", "Weak battery or loose terminals", ["جرّب الأنوار: خفيفة جدًا أو لا تعمل يعني بطارية", "افحص أقطاب البطارية ونظّفها وأعد ربطها", "جرّب كابلات تشغيل من سيارة أخرى ثم اتركها تعمل ١٥ دقيقة"], ["Try the lights: very dim or dead means the battery", "Check, clean and re-tighten the terminals", "Use jump leads from another car, then keep it running 15 minutes"]],
    ["soon", "لا يصل وقود للمحرك", "Fuel is not reaching the engine", ["تأكد أن الخزان ليس فارغًا وأن المؤشر يعمل", "اسمع صوت طرمبة البنزين لحظة فتح الكونتاكت", "إن دار المحرك ولم يشتغل فالأقرب الوقود أو الشرارة"], ["Make sure the tank is not empty and the gauge works", "Listen for the fuel pump when you switch the ignition on", "If it cranks but never fires, suspect fuel or spark"]],
    ["soon", "مارش أو دينامو", "Starter or alternator", ["الطقطقة السريعة مع أنوار قوية تشير للمارش", "إن كانت البطارية جديدة وتفرغ بسرعة افحص الدينامو", "اطلب اختبار شحن وبطارية عند كهربائي سيارات"], ["Fast clicking with strong lights points to the starter", "If a new battery keeps draining, check the alternator", "Ask an auto electrician for a charging and battery test"]]
  ]],
  ["ارتفاع الحرارة", "Overheating", [
    ["stop", "نقص سائل التبريد أو تسريب", "Low coolant or a leak", ["أوقف السيارة وأطفئ المحرك فورًا ولا تفتح الغطاء وهو ساخن", "انتظر حتى يبرد تمامًا ثم افحص مستوى السائل", "ابحث عن أثر تسريب أو بقعة تحت السيارة"], ["Stop and switch off at once; never open the cap hot", "Wait until fully cool, then check the coolant level", "Look for a leak trail or a puddle under the car"]],
    ["stop", "المروحة أو الترموستات", "Fan or thermostat", ["إن سخنت في الزحام وبردت على الطريق فالأقرب المروحة", "اسمع المروحة تعمل عند ارتفاع الحرارة", "لا تكمل القيادة إن عادت الحرارة للارتفاع"], ["If it overheats in traffic and cools on the move, suspect the fan", "Listen for the fan running when hot", "Do not drive on if the temperature climbs again"]],
    ["soon", "غطاء الردياتير أو الخراطيم", "Radiator cap or hoses", ["افحص الخراطيم بحثًا عن تشقق أو انتفاخ", "افحص الغطاء وحلقة الإحكام", "استخدم سائل التبريد الموصى به في دليل السيارة"], ["Check hoses for cracks or swelling", "Check the cap and its seal", "Use the coolant type your manual specifies"]]
  ]],
  ["صوت في الفرامل", "Brake noise", [
    ["soon", "تيل الفرامل قارب على النهاية", "Brake pads are nearly worn", ["الصرير الخفيف عند الفرملة الخفيفة يعني التيل قريب", "افحص سُمك التيل من خلال الجنط", "لا تؤجل الفحص أكثر من أيام"], ["A light squeal on light braking usually means worn pads", "Check pad thickness through the wheel", "Do not put the check off more than a few days"]],
    ["stop", "صوت معدني خشن أو دواسة ترتجف", "Harsh metal grinding or a pulsing pedal", ["الصوت المعدني يعني أن التيل انتهى وقد يتلف الديسك", "الدواسة التي ترتجف تشير إلى ديسك غير مستوٍ", "توقف عن القيادة واذهب للورشة بأقرب طريقة آمنة"], ["Metal grinding means the pads are finished and may score the disc", "A pulsing pedal points to a warped disc", "Stop driving and get to a workshop safely"]],
    ["watch", "صوت بعد وقوف طويل أو مطر", "Noise after standing or rain", ["صدأ سطحي يزول بعد أول فرملتين", "إن استمر الصوت أكثر من يومين فافحصه", "لا تغسل الجنوط وهي ساخنة"], ["Surface rust clears after a couple of brake applications", "If it lasts more than two days, get it checked", "Do not wash hot wheels"]]
  ]],
  ["اهتزاز أو انحراف", "Vibration or pulling", [
    ["soon", "ضغط إطارات مختلف", "Uneven tyre pressure", ["اقرأ الضغط البارد في الأربعة وقارنه بالموصى به", "اضبط الضغط ثم أعد التجربة", "افحص وجود مسامير أو تشققات"], ["Read cold pressure on all four and compare with the spec", "Correct the pressure and drive again", "Look for nails or cracks"]],
    ["soon", "ترصيص أو ميزان", "Wheel balance or alignment", ["اهتزاز الدريكسيون عند سرعة معينة غالبًا ترصيص", "انحراف مستمر لجهة واحدة مع دريكسيون مائل غالبًا ميزان", "اعمل الترصيص والميزان عند محل إطارات"], ["Steering shake at one speed is usually balance", "A steady pull with an off-centre wheel is usually alignment", "Have balance and alignment done at a tyre shop"]],
    ["stop", "فرامل عالقة أو عفشة", "A sticking brake or suspension wear", ["إن سخن جنط واحد أكثر من الباقي فقد تكون الفرملة عالقة", "افحص صوت طقطقة عند المطبات", "لا تسافر قبل الفحص"], ["If one wheel runs much hotter, a brake may be dragging", "Listen for knocking over bumps", "Do not take a long trip before the check"]]
  ]],
  ["لمبة تحذير على الطابلو", "Warning light on the dash", [
    ["stop", "لمبة حمراء (زيت، حرارة، فرامل، شحن)", "A red light (oil, temperature, brake, charging)", ["توقف في مكان آمن وأطفئ المحرك", "افحص مستوى الزيت بعد دقيقة من التوقف", "لا تكمل القيادة ولمبة الزيت أو الحرارة حمراء"], ["Stop somewhere safe and switch off", "Check the oil level a minute after stopping", "Do not drive on with a red oil or temperature light"]],
    ["soon", "لمبة برتقالية (فحص المحرك)", "An amber light (check engine)", ["إن كانت اللمبة ثابتة والسيارة طبيعية فاذهب لفحص قريب", "إن كانت تومض أو شعرت بفقد قوة فتوقف", "الفحص بالكمبيوتر يحدد الرمز بدقة"], ["A steady light with normal driving means book a scan soon", "A flashing light, or a loss of power, means stop", "A diagnostic scan reads the exact code"]],
    ["watch", "لمبة إطارات أو خدمة", "Tyre pressure or service light", ["اضبط ضغط الإطارات ثم أعد ضبط اللمبة إن كان الدليل يسمح", "لمبة الخدمة تعني موعد صيانة وليس عطلًا", "راجع دليل السيارة لطريقة إعادة الضبط"], ["Correct the tyre pressures, then reset if the manual allows", "A service light means a service is due, not a fault", "Check the manual for the reset procedure"]]
  ]],
  ["دخان أو رائحة غريبة", "Smoke or a strange smell", [
    ["stop", "دخان من تحت الكبوت", "Smoke from under the bonnet", ["توقف فورًا وأطفئ المحرك وابتعد عن السيارة", "لا تفتح الكبوت إن رأيت لهبًا أو دخانًا كثيفًا", "اتصل بالدفاع المدني إن كان هناك لهب"], ["Stop at once, switch off and step away", "Do not open the bonnet if you see flames or heavy smoke", "Call the fire service if there is flame"]],
    ["soon", "رائحة احتراق أو بلاستيك", "A burning or plastic smell", ["قد يكون عزلًا كهربيًا أو فرامل عالقة", "لا تستخدم السيارة حتى الفحص", "اذكر الرائحة ومكانها للفني"], ["It may be wiring insulation or a dragging brake", "Do not use the car until it is checked", "Tell the mechanic where the smell came from"]],
    ["watch", "دخان أبيض خفيف عند بدء الصباح", "Light white smoke on a cold start", ["بخار ماء يزول بعد دقائق عادة", "الدخان الأزرق المستمر يعني احتراق زيت", "راقب مستوى الزيت شهريًا"], ["Water vapour usually clears in minutes", "Continuing blue smoke means burning oil", "Check the oil level monthly"]]
  ]],
  ["التكييف ضعيف", "Weak air conditioning", [
    ["soon", "نقص غاز التبريد", "Low refrigerant", ["إن كان الهواء باردًا قليلًا فالأقرب نقص غاز", "اطلب فحص تسريب قبل التعبئة", "التعبئة دون إصلاح التسريب تتكرر"], ["Cool but not cold usually means low refrigerant", "Ask for a leak test before regassing", "Regassing without fixing a leak only repeats"]],
    ["soon", "فلتر مكيف مسدود", "A clogged cabin filter", ["ضعف تدفق الهواء مع برودة معقولة يشير للفلتر", "غيّر فلتر المكيف حسب الدليل", "افحص مداخل الهواء من أوراق الشجر"], ["Weak airflow with some cooling points to the filter", "Replace the cabin filter as the manual says", "Clear leaves from the air intakes"]],
    ["watch", "ضغط المروحة أو الكمبروسور", "Fan or compressor", ["صوت غير طبيعي مع عدم برودة يعني الكمبروسور", "افحص تشغيل مروحة التكييف", "كهربائي تكييف يحدد السبب بجهاز قياس"], ["Odd noises with no cooling point to the compressor", "Check that the AC fan runs", "An AC technician can measure the pressures"]]
  ]],
  ["صوت في العفشة", "Suspension noise", [
    ["soon", "مساعدين أو مقصات", "Shock absorbers or arms", ["طقطقة عند المطبات مع ثبات جيد غالبًا كاوتش مقص", "اهتزاز السيارة بعد المطب يعني مساعدًا ضعيفًا", "افحص الكاوتشات والمقصات عند عفشجي"], ["Knocking over bumps with good stability is often arm bushes", "The car bouncing after a bump suggests a weak shock", "Have the bushes and arms checked"]],
    ["watch", "أجزاء بلاستيك أو غطاء", "Plastic parts or a cover", ["صوت خفيف في مطبات صغيرة قد يكون غطاءً مفكوكًا", "افحص تثبيت الأغطية في الصندوق والرفرف", "لا حاجة لورشة إن كان الصوت سطحيًا"], ["A light rattle over small bumps can be a loose cover", "Check covers in the boot and under the wings", "No workshop needed if the noise is superficial"]],
    ["stop", "صوت مع انحراف أو فرملة غريبة", "Noise with pulling or odd braking", ["توقف عن السفر الطويل", "افحص فورًا إن صاحب الصوت انحراف", "قد يكون تلفًا في تثبيت العفشة"], ["Do not take a long trip", "Get it checked at once if the car also pulls", "It may be a suspension mounting fault"]]
  ]]
];

window.NC_ACCIDENT = [
  ["أوقف السيارة في مكان آمن إن أمكن، وشغّل أنوار الخطر", "Stop somewhere safe if you can, and switch on the hazard lights"],
  ["انزل من جهة الرصيف وضع مثلث التحذير خلف السيارة", "Get out on the pavement side and put the warning triangle behind the car"],
  ["اتصل بالطوارئ إن كان هناك مصاب أو خطر على الطريق", "Call the emergency services if anyone is hurt or the road is unsafe"],
  ["لا تحرّك مصابًا إلا لخطر مباشر", "Do not move an injured person unless there is immediate danger"],
  ["صوّر السيارات واللوحات وموضع الحادث قبل تحريك أي شيء", "Photograph the cars, plates and positions before anything is moved"],
  ["خذ اسم ورقم وهوية الطرف الآخر وبيانات تأمينه", "Take the other party's name, phone, ID and insurance details"],
  ["أبلغ شركة التأمين وأرسل لها الصور ورقم الحادث", "Tell your insurer and send the photos and the case number"],
  ["لا توقّع على أي ورقة لا تفهمها، وارجع للشرطة أو التأمين", "Do not sign anything you do not understand; go through the police or your insurer"]
];

/* v0.8: used-car buying guide. General guidance only. */
window.NC_BUYGUIDE = [
  ["قبل أن تتحرك", "Before you go", [
    "اسأل عن سعر السوق لثلاث سيارات مشابهة قبل أن ترى السيارة",
    "اطلب صورًا للعداد ولرخصة السيارة وللشاسيه قبل الزيارة",
    "اتفق على أن الفحص عند فني تختاره أنت شرط للشراء",
    "اذهب نهارًا ومعك شخص ثانٍ"
  ], [
    "Check the asking price of three similar cars before you view this one",
    "Ask for photos of the odometer, the car licence and the chassis plate before the visit",
    "Agree in advance that an inspection by a mechanic you choose is a condition of buying",
    "Go in daylight and take a second person"
  ]],
  ["الأوراق", "The papers", [
    "طابق رقم الشاسيه والموتور في الرخصة مع الأرقام على السيارة",
    "تأكد أن الرخصة سارية ولا توجد مخالفات أو حجز",
    "راجع عقد البيع واسم المالك المسجل",
    "لا تدفع عربونًا قبل مراجعة الأوراق"
  ], [
    "Match the chassis and engine numbers on the licence with the car itself",
    "Check the licence is valid and there are no unpaid fines or holds",
    "Read the sale contract and the registered owner name",
    "Do not pay a deposit before the papers are checked"
  ]],
  ["الفحص الظاهر", "The visible check", [
    "افحص فروق الطلاء ولون البراغي في الكبوت والرفارف بحثًا عن إصلاح قديم",
    "افحص الإطارات: عمر DOT متساوٍ أم لا، وسُمك النقشة",
    "افحص الزجاج الأمامي والشقوق الصغيرة",
    "افحص تسريب الزيت تحت السيارة وعلى المحرك",
    "افحص أرضية الصندوق والشنطة بحثًا عن لحام أو صدأ"
  ], [
    "Look for paint shade differences and moved bolts on the bonnet and wings, signs of old repair",
    "Check the tyres: even DOT ages, and tread depth",
    "Check the windscreen and any small chips",
    "Check for oil leaks under the car and around the engine",
    "Check the boot floor and sills for welding or rust"
  ]],
  ["التجربة", "The test drive", [
    "جرّب السيارة من البارد، لا بعد أن يكون المالك قد سخّنها",
    "جرّب الفرملة القوية في مكان آمن وافحص انحراف السيارة",
    "جرّب المطبات واسمتع لأي طقطقة",
    "جرّب التكييف والكهرباء وكل الأزرار",
    "امشِ على سرعة ٨٠ إلى ١٠٠ كم/ساعة وراقب الاهتزاز"
  ], [
    "Start it cold, not after the owner has warmed it up",
    "Brake firmly in a safe place and check the car does not pull",
    "Drive over bumps and listen for knocking",
    "Test the air conditioning, the electrics and every switch",
    "Drive at 80 to 100 km/h and watch for vibration"
  ]],
  ["بعد الفحص", "After the inspection", [
    "اطلب تقرير الفحص مكتوبًا واذكر الأعمال المطلوبة",
    "قدّر تكلفة الإصلاحات واطرحها من السعر",
    "اتفق على نقل الملكية ومن يدفع الرسوم قبل الدفع",
    "خذ إيصالًا لكل مبلغ تدفعه"
  ], [
    "Ask for the inspection report in writing with the work needed",
    "Price the repairs and take them off the asking price",
    "Agree who handles the ownership transfer and the fees before paying",
    "Take a receipt for every amount you pay"
  ]]
];

/* Version drift guard: the number the UI shows must match the build stamp in index.html.
   Silent when they agree, never throws, never blocks. */
(function () {
  function check() {
    try {
      var el = document.querySelector('script[src*="js/app.js"], script[src*="js/shell.js"], script[src*="js/main.js"]');
      if (!el) return;
      var m = /[?&]v=([0-9][0-9.]*)/.exec(el.getAttribute('src') || '');
      var shown = window.NILO_VERSION || window.NF_VERSION || (window.NiloData && window.NiloData.VERSION) || '';
      if (m && shown && m[1] !== String(shown)) {
        console.warn('[Nilowave] version drift: build ' + m[1] + ' but app version ' + shown + ' - bump js/data.js with the cache-busters');
      }
    } catch (e) {}
  }
  try {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', check);
    else check();
  } catch (e) {}
})();
