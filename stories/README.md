# قصص مصرية — قسم Nilowave (حزمة ستاتيك جاهزة للنشر)

حزمة HTML + CSS + JS + assets، من غير أي build step. ارفع محتوى المجلد كما هو على `nilowave.pages.dev` تحت مسار `/stories/` (أو أي مسار تحدده).

## الملفات
- `index.html` — صفحة القسم (scrollytelling).
- `stories/<slug>.html` — خمس صفحات قراءة كاملة (١٢ صفحة كتاب لكل قصة).
- `assets/section.css`, `assets/story.css` — التنسيق.
- `assets/section.js` — الحركة (GSAP + ScrollTrigger + Lenis) ومحرك الصوت.
- `assets/vendor/` — gsap 3.12.5، ScrollTrigger 3.12.5، lenis 1.1.18 (ملفات محلية، مفيش CDN).
- `assets/covers/`, `assets/pages/` — الكوفرات وصفحات الكتب (JPG، ١٠٠ dpi، lazy loading).
- `assets/audio/` — الأصوات + `CREDITS.md` بالمصدر والترخيص.

## المسارات
الصفحة بتفترض إنها مترفوعة جوه الموقع، واللينكات بتاعت الـnav والفوتر نسبية:
`../index.html` (الاستوديو)، `../products/index.html` (الكتالوج)، `../downloads/index.html` (الأدوات المجانية)، `../articles/index.html` (المقالات).
لو المسار النهائي مختلف، عدّل مصفوفة `NAV` و`FOOTER` في الصفحتين، أو عدّل اللينكات مباشرة.

## ملاحظات تقنية
- الحركة المربوطة بالسكرول محتاجة سيرفر حقيقي (مش File مستضافة) — الحزمة دي معمولة للنشر الفعلي.
- `prefers-reduced-motion` بيوقف الـpin والـparallax والسكرول الناعم تلقائيًا.
- من غير JS الصفحة بتقرأ عادي (المحتوى مش مخفي).
- الصوت مقفول افتراضيًا، وبيتحمّل بس عند الضغط على زرار «صوت».
- صفحات القراءة كلها `loading="lazy"` للصور، ماعدا الكوفر.
