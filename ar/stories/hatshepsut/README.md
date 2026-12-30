# قارئ «قصص مصرية» — طبقة الورق

- `live.html` — الصفحة الحية `/stories/hatshepsut/` كما هي (هيدر، شريط الحلقة الأولى، شريط التنقل)
  والكتاب جواها كقارئ. هذا هو الملف اللي اتصوّر منه الفيديو.
- `index.html` — نفس القارئ لوحده على شاشة كاملة (بدون كروم الصفحة)، للمراجعة.
- `src/paper.css` + `src/paper.js` — طبقة الورق: السطح، التغليف، الكتاب، الظل، شريط التقدم.
  تُركّب عبر `window.NwPaper.mount({stage, rowsEl, viewportEl, source, pages, capture})`
  ومستقلة تمامًا عن `tiles.js` / `reader.js`.
- `src/content.js` + `src/content.css` — محتوى الصفحات العربي (RTL) من صور الصفحات.
- `src/source-tiles.js` — مصدر بديل يقرأ من `NwTiles.session/page/paint` لو الموقع الحي متاح.
- `assets/` — الغلاف، الصفحات، الرسومات، وصورة السطح `surface.jpg` المصدّرة من سكربت الستيل.
- `?capture=1` يفتح `window.__seek(ms)` و`window.__ready` لتصوير الفيديو فريم فريم.
