/* Nilo Cars reference data. General guidance only: always follow your car's owner manual. */
window.NILO_VERSION = "0.6.0";
window.NILO_UPDATES = [{ v: "0.6.0", date: "2026-12-03",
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
