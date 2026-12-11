/* NERIVERSE v2 — field, masks, choreography */
(() => {
  document.documentElement.classList.add('js');
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => t * t * (3 - 2 * t);
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const html = document.documentElement;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* ---------------- i18n ---------------- */
  const I18N = {
    en: {
    "hero.pair": "",
    "work.1t": "Wab3den Leh?",
    "work.2t": "Leh El-Arabeyat?",
    "work.3t": "Cars, But Why?",
    "work.4t": "Osirion",
    "work.6t": "Nilowave",
    "stu.r1": "We don't take brands that can't say what they sell.",
    "stu.r1s": "",
    "stu.r1en": "We don't take brands that can't say what they sell.",
    "stu.r2": "We don't sell reach.",
    "stu.r2s": "",
    "stu.r2en": "We don't sell reach.",
    "stu.r3": "We don't sell presence.",
    "stu.r3s": "",
    "stu.r3en": "We don't sell presence.",
    "stu.r4": "We don't promise virality. We promise a path.",
    "stu.r4s": "",
    "stu.r4en": "We don't promise virality. We promise a path.",
    "log.eyebrow": "05 · Field log",
    "log.lede": "Dated entries, newest first. One a week for twelve weeks.",
    "log.1d": "11 Dec 2026",
    "log.1t": "How we made this page",
    "log.1p": "The brief was wrong. The team came back with three motion treatments; Mohamed rejected them with one question. The lesson: the treatments were motion, not an idea.",
},
    ar: {
    "work.eyebrow": "03 · أعمالنا",
    "work.h2": "علاماتنا نحن. ليست أعمال عملاء.",
    "work.n": "نُديرها بأنفسنا",
    "work.line": "الاستوديو يدير علاماته الخاصة. لا أسماء عملاء ولا شعارات مستعارة.",
    "work.1a": "شرح علمي بالعربية · يوتيوب وتيك توك",
    "work.1b": "كتابة، مرئيات، صور مصغّرة، ونشر.",
    "work.1c": "ما بُني: الهوية، قالب الحلقة، وخط النشر.",
    "work.2a": "شرح سيارات بالعربية · يوتيوب",
    "work.2b": "كتابة، مونتاج، صور مصغّرة، ونشر.",
    "work.2c": "ما بُني: الاسم، الهوية، وأول الحلقات بالعربية.",
    "work.3a": "الجانب الإنجليزي من الفكرة نفسها · يوتيوب",
    "work.3b": "اسم، كتابة، مونتاج، صور مصغّرة، ونشر.",
    "work.3c": "ما بُني: أعيدت تسمية القناة وبناؤها حول الاسم.",
    "work.4a": "تاريخ، عربي وإنجليزي · يوتيوب",
    "work.4b": "كتابة، شعار الكارتوش، ونشر بلغتين.",
    "work.4c": "ما بُني: الاسم، هوية الكارتوش، وحلقات بالعربية والإنجليزية.",
    "work.6a": "استوديو منتجات رقمية · موقع وتطبيقات ومتجر",
    "work.6b": "هوية، تصميم منتج، موقع، وإطلاق.",
    "work.6c": "ما بُني: العلامة، خط المنتجات، المتجر، والتطبيقات.",
    "nav.work": "أعمالنا",
    "nav.how": "كيف نعمل",
    "nav.services": "الخدمات",
    "nav.studio": "الاستوديو",
    "nav.contact": "تواصل",
    "cta.book": "احجز على واتساب",
    "cta.wa": "واتساب",
    "cta.note": "30 دقيقة · مجانًا",
    "cta.how": "كيف نعمل",
    "cursor.open": "افتح",
    "hero.eyebrow": "استوديو سوشيال ميديا · القاهرة",
    "hero.h1a": "العلامات تُحَبّ",
    "hero.h1b": "الجاذبية تجلب المتابعين",
    "hero.pair": "علامات تُحَبّ، وجاذبية تُتْبَع.",
    "hero.body": "نكتب الاستراتيجية والكلام، وننتج المحتوى الشهري الذي يوقف التمرير. الشخصان نفسهما، من أول خطة إلى آخر منشور.",
    "hero.scroll": "تمرير",
    "meta.strategy": "استراتيجية",
    "meta.content": "محتوى شهري",
    "meta.ads": "إعلانات",
    "how.eyebrow": "01 · كيف نعمل",
    "how.h2": "نحن جدد. فبدلًا من ملف أعمال، هذا هو العمل نفسه.",
    "how.n": "أربع خطوات",
    "how.lead": "لم ننشر عملًا باسم NERIVERSE بعد. فبدل أن نعرض نماذج ونسميها عملاء، هذا بالضبط ما يحدث بعد أول مكالمة.",
    "how.s1t": "أول مكالمة",
    "how.s1m": "30 دقيقة · مجانًا",
    "how.s1p": "أنت تخبرنا بما يفترض أن يبيعه الحساب. ونخبرك إن كنا نستطيع تحريكه أم لا. بلا عرض تقديمي، وبلا كلام زائد.",
    "how.s2t": "خطة قبل أي بكسل",
    "how.s2m": "الأسبوع 1–2",
    "how.s2p": "التموضع، الجمهور، ثلاثة محاور محتوى، نبرة الصوت بالعربية والإنجليزية، وخطة 90 يومًا. مكتوبة وبين يديك قبل أي تصميم.",
    "how.s3t": "التنفيذ",
    "how.s3m": "كل أسبوع",
    "how.s3p": "منشورات، ريلز، ستوريز، وردود على التعليقات والرسائل. مكتوبة ومصمّمة ومجدولة ومنشورة بأيدي الشخصين نفسهما اللذين قابلتهما في المكالمة.",
    "how.s4t": "تقرير",
    "how.s4m": "كل شهر",
    "how.s4p": "صفحة واحدة: ما نجح، وما لم ينجح، وما سيتغيّر الشهر القادم. بلا أرقام للتفاخر.",
    "how.note": "أول العملاء يأخذون اهتمامنا الكامل، من أول مكالمة حتى النشر. هذه هي المقايضة.",
    "svc.eyebrow": "02 · الخدمات",
    "svc.h2": "خمس خدمات، نطاقها مكتوب قبل أن نبدأ.",
    "svc.n": "اللي بنعمله",
    "svc.1n": "استراتيجية التسويق",
    "svc.1d": "التموضع، الجمهور، ثلاثة محاور محتوى، خطة 90 يومًا، نبرة الصوت، وقراءة للمنافسين.",
    "svc.1t": "3 أسابيع · مرة واحدة",
    "svc.2n": "تجهيز الحضور",
    "svc.2d": "الملف التعريفي والبايو، الغلاف، 12 منشورًا، 3 ريلز، قوالب قابلة للتعديل، وأول 30 يومًا مجدولة.",
    "svc.2t": "أسبوعان · مرة واحدة",
    "svc.3n": "إدارة شهرية",
    "svc.3d": "12 منشورًا، 4 ريلز، ستوريز، وردود على التعليقات والرسائل، وتقرير شهري تقرّر منه.",
    "svc.3t": "شهريًا",
    "svc.4n": "ريلز",
    "svc.4d": "8 ريلز شهريًا، من الفكرة والكتابة حتى المونتاج والكابشن.",
    "svc.4t": "شهريًا · 8 ريلز",
    "svc.5n": "إعلانات",
    "svc.5d": "التجهيز، اختبار الكرييتف، تحسين أسبوعي. مصروف الإعلانات يذهب إلى المنصة، لا إلينا.",
    "svc.5t": "شهريًا",
    "svc.note": "مصروف الإعلانات يذهب إلى المنصة، لا إلينا.",
    "mid.eyebrow": "مش متأكد إيه اللي محتاجه؟",
    "mid.h": "مكالمة 30 دقيقة تحدد النطاق قبل ما تدفع أي حاجة.",
    "stu.eyebrow": "04 · الاستوديو",
    "stu.h2": "من تكلمه في أول مكالمة هو من يكتب.",
    "stu.1": "شريك مؤسس · استراتيجية ونمو",
    "stu.2": "شريكة مؤسسة",
    "stu.p1": "استراتيجية قبل أي بكسل.",
    "stu.p2": "مكتوب بصوت إنساني، بلغتين.",
    "stu.p3": "الشخصان نفسهما، من الخطة إلى النشر.",
    "stu.p4": "لا مدير حسابات ولا تسليمات.",
    "stu.r1": "مش بنشتغل مع براند مش عارف بيبيع إيه.",
    "stu.r1s": "أول مكالمة بتحدد ده، ولو مش واضح بنقول لأ.",
    "stu.r1en": "We don't take brands that can't say what they sell.",
    "stu.r2": "مش بنبيع وصول.",
    "stu.r2s": "مفيش «هنوصلك لـ100 ألف». الوصول بيتباع بالفلوس، والجاذبية بتتبني.",
    "stu.r2en": "We don't sell reach.",
    "stu.r3": "مش بنبيع حضور.",
    "stu.r3s": "لو مفيش حاجة تتقال، مش هنملأ فيد.",
    "stu.r3en": "We don't sell presence.",
    "stu.r4": "مش بنوعد بترند. بنوعد بمسار.",
    "stu.r4s": "الترند حظ، والمسار شغل.",
    "stu.r4en": "We don't promise virality. We promise a path.",
    "log.eyebrow": "05 · سجل",
    "log.lede": "إدخالات مؤرخة، الأحدث فوق. إدخال كل أسبوع، لمدة 12 أسبوع.",
    "log.1d": "11 ديسمبر 2026",
    "log.1t": "إزاي عملنا الصفحة دي",
    "log.1p": "البريف كان غلط، والتيم رجّع تلات معالجات موشن. محمد رفضهم بسؤال واحد: «دي أقوى حاجة طلّعوا بيها؟». الدرس إن المعالجات كانت حركة، مش فكرة.",
    "ct.eyebrow": "06 · تواصل",
    "ct.h2": "أخبرنا بما يفترض أن يبيعه الحساب.",
    "ct.email": "neriverse@outlook.com",
    "ct.reply": "نرد خلال يوم عمل، بتوقيت القاهرة.",
    "ct.city": "القاهرة، مصر",
    "ft.city": "القاهرة، مصر",
    "ft.prices": "الأسعار بالدولار",
    "work.1t": "وبعدين ليه؟",
    "work.2t": "ليه العربيات؟",
    "work.3t": "Cars, But Why?",
    "work.4t": "أوزيريون",
    "work.6t": "Nilowave"
},
    fr: {
    "work.eyebrow": "03 · Notre travail",
    "work.h2": "Nos propres marques. Pas du travail client.",
    "work.n": "Gérées par nous",
    "work.line": "Le studio gère ses propres marques. Pas de noms de clients, pas de logos empruntés.",
    "work.1a": "Vulgarisation scientifique en arabe · YouTube + TikTok",
    "work.1b": "Écriture, visuels, miniatures et publication.",
    "work.1c": "Construit : l'identité, le format d'épisode, la chaîne de publication.",
    "work.2a": "Vulgarisation auto en arabe · YouTube",
    "work.2b": "Écriture, montage, miniatures et publication.",
    "work.2c": "Construit : le nom, l'identité, les premiers épisodes en arabe.",
    "work.3a": "La version anglaise de la même idée · YouTube",
    "work.3b": "Nom, écriture, montage, miniatures, publication.",
    "work.3c": "Construit : la chaîne a été renommée et reconstruite autour du nom.",
    "work.4a": "Histoire, en arabe et en anglais · YouTube",
    "work.4b": "Écriture, la marque cartouche, publication bilingue.",
    "work.4c": "Construit : le nom, l'identité cartouche, des épisodes AR + EN.",
    "work.6a": "Studio de produits numériques · site, applis, boutique",
    "work.6b": "Identité, design produit, site, lancement.",
    "work.6c": "Construit : la marque, la gamme, la boutique, les applis.",
    "nav.work": "Nos marques",
    "nav.how": "Notre méthode",
    "nav.services": "Services",
    "nav.studio": "Studio",
    "nav.contact": "Contact",
    "cta.book": "Réserver sur WhatsApp",
    "cta.wa": "WhatsApp",
    "cta.note": "30 min · gratuit",
    "cta.how": "Notre méthode",
    "cursor.open": "OUVRIR",
    "hero.eyebrow": "Studio social media · Le Caire",
    "hero.h1a": "Une marque, on l'aime",
    "hero.h1b": "La gravité, on la suit",
    "hero.pair": "",
    "hero.body": "Nous écrivons la stratégie et les mots, et nous produisons le contenu mensuel qui arrête le scroll. Les deux mêmes personnes, du plan à la publication.",
    "hero.scroll": "Scroll",
    "meta.strategy": "Stratégie",
    "meta.content": "Contenu mensuel",
    "meta.ads": "Publicité",
    "how.eyebrow": "01 · Notre méthode",
    "how.h2": "Nous sommes nouveaux. Voici le travail, pas un portfolio.",
    "how.n": "Quatre étapes",
    "how.lead": "Nous n'avons pas encore publié de travail client sous le nom NERIVERSE. Plutôt que de vous montrer des exemples en les faisant passer pour des clients, voici exactement ce qui se passe après le premier appel.",
    "how.s1t": "Premier appel",
    "how.s1m": "30 minutes · gratuit",
    "how.s1p": "Vous nous dites ce que le feed doit vendre. Nous vous disons si nous pouvons le faire bouger. Pas de deck, pas de théâtre.",
    "how.s2t": "Le plan avant les pixels",
    "how.s2m": "Semaines 1–2",
    "how.s2p": "Positionnement, audience, trois piliers de contenu, ton de voix en arabe et en anglais, et un plan de 90 jours. Écrit et entre vos mains avant tout design.",
    "how.s3t": "Production",
    "how.s3m": "Chaque semaine",
    "how.s3p": "Posts, reels, stories, réponses aux commentaires et aux messages. Rédigés, designés, programmés et publiés par les deux personnes rencontrées au premier appel.",
    "how.s4t": "Bilan",
    "how.s4m": "Chaque mois",
    "how.s4p": "Une page : ce qui a marché, ce qui n'a pas marché, ce qui change le mois prochain. Pas de chiffres de vanité.",
    "how.note": "Les premiers clients ont toute notre attention, du premier appel à la publication. C'est l'échange.",
    "svc.eyebrow": "02 · Services",
    "svc.h2": "Cinq services, cadrés par écrit avant de commencer.",
    "svc.n": "Ce qu'on fait",
    "svc.1n": "Stratégie marketing",
    "svc.1d": "Positionnement, audience, trois piliers de contenu, un plan de 90 jours, ton de voix et une lecture concurrentielle.",
    "svc.1t": "3 semaines · une fois",
    "svc.2n": "Mise en place de la présence",
    "svc.2d": "Profil et bio, couverture, 12 posts, 3 reels, templates modifiables et les 30 premiers jours programmés.",
    "svc.2t": "2 semaines · une fois",
    "svc.3n": "Gestion mensuelle",
    "svc.3d": "12 posts, 4 reels, stories, réponses aux commentaires et DM, et un rapport mensuel pour décider.",
    "svc.3t": "Par mois",
    "svc.4n": "Reels",
    "svc.4d": "8 reels par mois, de l'idée et du script au montage et à la légende.",
    "svc.4t": "Par mois · 8 reels",
    "svc.5n": "Publicité",
    "svc.5d": "Mise en place, tests créatifs, optimisation hebdomadaire. Le budget va à la plateforme, pas à nous.",
    "svc.5t": "Par mois",
    "svc.note": "Le budget publicitaire va à la plateforme, jamais à nous.",
    "mid.eyebrow": "Pas sûr de ce qu'il vous faut ?",
    "mid.h": "Un appel de 30 minutes fixe le périmètre avant tout paiement.",
    "stu.eyebrow": "04 · Studio",
    "stu.h2": "Les personnes du premier appel sont celles qui écrivent.",
    "stu.1": "Cofondateur · Stratégie & croissance",
    "stu.2": "Cofondatrice",
    "stu.p1": "La stratégie avant les pixels.",
    "stu.p2": "Écrit avec une voix humaine, en deux langues.",
    "stu.p3": "Les deux mêmes personnes, du plan à la publication.",
    "stu.p4": "Pas d'account manager, pas de relais.",
    "stu.r1": "We don't take brands that can't say what they sell.",
    "stu.r1s": "",
    "stu.r1en": "We don't take brands that can't say what they sell.",
    "stu.r2": "We don't sell reach.",
    "stu.r2s": "",
    "stu.r2en": "We don't sell reach.",
    "stu.r3": "We don't sell presence.",
    "stu.r3s": "",
    "stu.r3en": "We don't sell presence.",
    "stu.r4": "We don't promise virality. We promise a path.",
    "stu.r4s": "",
    "stu.r4en": "We don't promise virality. We promise a path.",
    "log.eyebrow": "05 · Journal",
    "log.lede": "Dated entries, newest first. One a week for twelve weeks.",
    "log.1d": "11 Dec 2026",
    "log.1t": "How we made this page",
    "log.1p": "The brief was wrong. The team came back with three motion treatments; Mohamed rejected them with one question. The lesson: the treatments were motion, not an idea.",
    "ct.eyebrow": "06 · Contact",
    "ct.h2": "Dites-nous ce que le feed doit vendre.",
    "ct.email": "neriverse@outlook.com",
    "ct.reply": "Nous répondons sous un jour ouvré, heure du Caire.",
    "ct.city": "Le Caire, Égypte",
    "ft.city": "Le Caire, Égypte",
    "ft.prices": "Prix en USD",
    "work.1t": "Wab3den Leh?",
    "work.2t": "Leh El-Arabeyat?",
    "work.3t": "Cars, But Why?",
    "work.4t": "Osirion",
    "work.6t": "Nilowave"
}
  };

  const iNodes = $$('[data-i18n]');
  iNodes.forEach(n => { n.dataset.en = n.textContent.trim(); });

  /* ---------------- line masks ---------------- */
  function splitLines(el, extra) {
    const raw = (el.dataset.raw || el.textContent || '').trim();
    if (!raw) return;
    el.dataset.raw = raw;
    el.textContent = raw;
    const fs = parseFloat(getComputedStyle(el).fontSize) || 40;
    const hpGap = (document.documentElement.dir === 'rtl') ? 0.42 : 0.10;
    const pad = el.dataset.hp ? fs * (0.30 + hpGap) + (extra || 0) : 0;
    el.style.paddingInlineEnd = pad ? pad.toFixed(1) + 'px' : '';
    const words = raw.split(/\s+/);
    el.innerHTML = words.map(w => `<span class="w">${esc(w)}</span>`).join(' ');
    const ws = [...el.querySelectorAll('.w')];
    const lines = []; let cur = []; let top = null;
    for (const w of ws) {
      const t = Math.round(w.getBoundingClientRect().top);
      if (top === null) top = t;
      if (Math.abs(t - top) > 4) { lines.push(cur); cur = []; top = t; }
      cur.push(w.textContent);
    }
    if (cur.length) lines.push(cur);
    el.innerHTML = lines.map((ln, i) =>
      `<span class="ln"><span class="li" style="--d:${i * 95}ms">${esc(ln.join(' '))}</span></span>`).join('');
    if (el.closest && el.closest('h1')) paintWords();
    if (el.dataset.hp) {
      const last = el.querySelector('.ln:last-child .li');
      if (last) {
        last.insertAdjacentHTML('beforeend', '<i class="hp hp-' + el.dataset.hp + '" aria-hidden="true"></i>');
        if (last.getBoundingClientRect().height > fs * 1.35 && (extra || 0) < fs * 1.5) {
          splitLines(el, (extra || 0) + fs * 0.35);
        }
      }
    }
  }

  /* ---------------- price terms: one condition per line, numbers emphasised ---------------- */
  function paintTerms(){
    document.querySelectorAll('.prow .term').forEach(t => {
      const raw = (t.dataset.raw || t.textContent || '').trim();
      if (!raw) return;
      t.classList.toggle('has-alt', /[$%٪]/.test(raw));
      t.innerHTML = raw.split(/\s*·\s*/).map(part =>
        '<span class="tl">' + esc(part).replace(/(\$[\d,]+|\d+\s?%)/g, '<b>$1</b>') + '</span>').join('');
    });
  }

  /* ---------------- headline fit: one sentence per line, every language ---------------- */
  function fitHeadline(){
    const h1 = document.querySelector('.hero h1');
    if (!h1) return;
    const sp = [...h1.querySelectorAll('[data-split]')];
    if (!sp.length) return;
    const base = parseFloat(h1.dataset.baseFs || '') || parseFloat(getComputedStyle(h1).fontSize) || 40;
    h1.dataset.baseFs = base;
    let fs = base;
    for (let i = 0; i < 24; i++){
      h1.style.fontSize = fs.toFixed(2) + 'px';
      sp.forEach(s => splitLines(s));
      if (!sp.some(s => s.querySelectorAll('.ln').length > 1)) return;
      fs -= Math.max(0.6, base * 0.015);
      if (fs <= 21){ h1.style.fontSize = '21px'; sp.forEach(s => splitLines(s)); return; }
    }
  }

  const splitEls = $$('[data-split]');
  const H1A = false; /* per-word headline variant kept in code, no longer reachable from the page */
  if (H1A) document.documentElement.classList.add('h1a');
  function paintWords() {
    if (!H1A) return;
    const cyc = ['c1', 'c2', 'c3', 'c4'];
    let k = 0;
    document.querySelectorAll('h1 .li').forEach(li => {
      li.innerHTML = li.textContent.split(/(\s+)/).map(w =>
        /^\s+$/.test(w) || !w ? w : '<span class="cw ' + cyc[k++ % 4] + '">' + esc(w) + '</span>').join('');
    });
  }

  /* ---------------- reveal ---------------- */
  const revEls = $$('[data-rev]');
  // stagger inside lists
  $$('#services .prow').forEach((el, i) => el.style.setProperty('--d', (i * 75) + 'ms'));
  $$('#how .step').forEach((el, i) => el.style.setProperty('--d', (i * 70) + 'ms'));

  function reveal(force) {
    const vh = innerHeight;
    const hit = el => { const r = el.getBoundingClientRect(); return r.top < vh * 0.9 && r.bottom > -vh * 0.1; };
    revEls.forEach(el => { if (!el.classList.contains('in') && hit(el)) el.classList.add('in'); });
    splitEls.forEach(el => {
      if (force) el.classList.remove('in');
      if (!el.classList.contains('in') && hit(el)) {
        if (force) { void el.offsetWidth; }
        el.classList.add('in');
      }
    });
  }


  /* ---------------- sky: sun + planets, astronomically lit ---------------- */
  function buildSky() {
    const host = $('#sun svg');
    if (!host) return;
    const cx = 300, cy = 300, R = 118;

    /* real photography: NASA planet images, lit side turned to the scene sun */
    const planets = [
      { src: 'https://nilowave.pages.dev/preview/neriverse-system/ref/jup.webp',  r: 27, rx: 214, ry: 62,  tilt: -19, ang: -7  },
      { src: 'https://nilowave.pages.dev/preview/neriverse-system/ref/mars.webp', r: 15, rx: 178, ry: 106, tilt: 11,  ang: 192 }
    ];
    let pdefs = '', pg = '';
    planets.forEach((p, i) => {
      const a = p.ang * Math.PI / 180;
      const px = Math.cos(a) * p.rx, py = Math.sin(a) * p.ry;
      const id = 'pl' + i;
      pdefs += '<clipPath id="' + id + 'c"><circle r="' + p.r + '"/></clipPath>';
      pg += '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + p.tilt + ')">' +
        '<g transform="translate(' + px.toFixed(1) + ' ' + py.toFixed(1) + ')">' +
        '<image href="' + p.src + '" x="' + (-p.r) + '" y="' + (-p.r) + '" width="' + (2 * p.r) + '" height="' + (2 * p.r) +
        '" preserveAspectRatio="xMidYMid slice" clip-path="url(#' + id + 'c)"/>' +
        '</g></g>';
    });

    host.innerHTML =
      '<defs>' +
      '<radialGradient id="cor2" cx="50%" cy="50%" r="50%">' +
      '<stop offset=".40" stop-color="#F0A05C" stop-opacity=".22"/><stop offset=".56" stop-color="#DE7B3E" stop-opacity=".09"/>' +
      '<stop offset=".74" stop-color="#C63A14" stop-opacity=".035"/><stop offset="1" stop-color="#C63A14" stop-opacity="0"/></radialGradient>' +
      '<filter id="soft4" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="9"/></filter>' +
      '<clipPath id="disc2"><circle cx="' + cx + '" cy="' + cy + '" r="' + R + '"/></clipPath>' +
      '<radialGradient id="om"><stop offset=".85" stop-color="#000" stop-opacity="1"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>' +
      '<mask id="noDisc"><rect x="0" y="0" width="600" height="600" fill="#fff"/><circle cx="300" cy="300" r="152" fill="url(#om)"/></mask>' +
      pdefs +
      '</defs>' +
      '<circle cx="300" cy="300" r="300" fill="url(#cor2)"/>' +

      '<image href="https://nilowave.pages.dev/preview/neriverse-system/ref/sun.webp" x="' + (cx - R) + '" y="' + (cy - R) + '" width="' + (2 * R) + '" height="' + (2 * R) +
      '" preserveAspectRatio="xMidYMid slice" clip-path="url(#disc2)"/>' +
      '<g fill="none" stroke="#C63A14" stroke-opacity=".30" stroke-width=".9" mask="url(#noDisc)">' +
      '<g transform="translate(300 300) rotate(-19)"><ellipse rx="214" ry="62"/></g>' +
      '<g transform="translate(300 300) rotate(11)"><ellipse rx="178" ry="106"/></g>' +
      '<g transform="translate(300 300) rotate(6)"><ellipse rx="264" ry="96" stroke-opacity=".16"/></g>' +
      '</g>' + pg;

    /* real sky photograph as a fixed backdrop layer */
  }

  /* ---------------- lensed grid ---------------- */
  function buildGrid() {
    const svg = $('#grid');
    const W = 1600, H = 1000, cx = W / 2, cy = H / 2;
    const mob = innerWidth < 760;
    const step = mob ? 54 : 36;
    const sample = mob ? 22 : 12;
    const A = mob ? 105 : 172, B = mob ? 95 : 140;
    const pull = (x, y) => {
      const dx = x - cx, dy = y - cy;
      const r = Math.hypot(dx, dy) || 1;
      const dr = A / (1 + (r / B) * (r / B));
      const f = Math.max(r - dr, r * 0.2) / r;
      return [cx + dx * f, cy + dy * f];
    };
    let out = '<defs><radialGradient id="gm" cx="50%" cy="50%" r="50%">' +
      '<stop offset=".35" stop-color="#fff" stop-opacity="1"/><stop offset=".72" stop-color="#fff" stop-opacity=".45"/>' +
      '<stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
      '<mask id="gmask"><rect width="' + W + '" height="' + H + '" fill="url(#gm)"/></mask></defs>';
    out += '<g mask="url(#gmask)" fill="none" stroke="currentColor" stroke-width="1" stroke-opacity="' + (mob ? '.09' : '.14') + '" vector-effect="non-scaling-stroke">';
    for (let x = 0; x <= W; x += step) {
      let d = '';
      for (let y = -40; y <= H + 40; y += sample) {
        const p = pull(x, y);
        d += (d ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1);
      }
      out += '<path d="' + d + '"/>';
    }
    for (let y = 0; y <= H; y += step) {
      let d = '';
      for (let x = -40; x <= W + 40; x += sample) {
        const p = pull(x, y);
        d += (d ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1);
      }
      out += '<path d="' + d + '"/>';
    }
    out += '</g>';
    // contour rings around the well
    out += '<g fill="none" stroke="currentColor" stroke-opacity=".14" stroke-width=".9">';
    [150, 240].forEach((r, i) => {
      out += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r + '" ry="' + (r * 0.34).toFixed(0) +
        '" transform="rotate(' + (-18 + i * 9) + ' ' + cx + ' ' + cy + ')" stroke-dasharray="' + (i % 2 ? '2 7' : '0') + '"/>';
    });
    out += '</g>';
    svg.innerHTML = out;
  }

  /* ---------------- choreography ---------------- */
  const sun = $('#sun'), gridWrap = $('#gridWrap'), vnum = $('#vnum'), vbar = $('#vbar'), velo = $('.velo');
  const secEls = ['hero', 'how', 'services', 'studio', 'contact'].map(id => document.getElementById(id));
  const studio = $('#studio'), contact = $('#contact'), top = $('#top');
  const KF = [
    { x: 0.44, y: -0.02, s: 1.00, o: 1.00 },   // hero
    { x: -0.78, y: -0.01, s: 0.70, o: 0.40 },  // how
    { x: 0.60, y: 0.05, s: 0.62, o: 0.40 },    // services
    { x: 1.02, y: 0.02, s: 1.10, o: 0.55 },    // studio
    { x: 0.50, y: 0.03, s: 0.80, o: 0.55 }     // contact
  ];

  const MOB = [
    { x: 0.00, y: -0.29, s: 0.50, o: 0.95 },
    { x: 0.00, y: -0.40, s: 0.46, o: 0.00 },
    { x: 0.00, y: -0.40, s: 0.44, o: 0.00 },
    { x: 0.00, y: 0.00, s: 0.60, o: 0.00 },
    { x: 0.00, y: 0.30, s: 0.46, o: 0.00 }
  ];
  let vy = 0, lastY = scrollY, vel = 0, ticking = false;
  /* the viewport height is pinned to the height the page loaded at: when a phone's URL bar
     hides, innerHeight grows and anything keyed to it would jump. Only a width change
     (a rotation) re-reads it. */
  let VH = innerHeight, VW = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== VW) { VW = innerWidth; VH = innerHeight; } }, { passive: true });

  function frame() {
    ticking = false;
    const y = scrollY, vh = VH, vw = innerWidth;
    const mob = vw < 760;

    // sun keyframes
    const mid = y + vh / 2;
    let i = 0;
    for (let k = 0; k < secEls.length; k++) {
      const el = secEls[k];
      if (!el) continue;
      const t = el.offsetTop, b = t + el.offsetHeight;
      if (mid >= t) i = k;
      if (mid >= t && mid < b) break;
    }
    const el = secEls[i], t = el.offsetTop, h = el.offsetHeight || vh;
    const p = ease(clamp(((mid - t) / h - 0.52) / 0.48, 0, 1));
    const K = mob ? MOB : KF;
    const a = K[i], b = K[Math.min(i + 1, K.length - 1)];
    const dirSign = html.dir === 'rtl' ? -1 : 1;
    const kx = lerp(a.x, b.x, p) * dirSign;
    const ky = lerp(a.y, b.y, p);
    const ks = lerp(a.s, b.s, p);
    const ko = lerp(a.o, b.o, p);
    let kxPx = kx * vw;
    /* keep the sun's limb clear of any text in the content sections, both directions */
    if (!mob && el && el.id !== 'hero' && ko > 0.02) {
      const half = 558 * ks;
      const cy = vh / 2 + ky * vh;
      const top = cy - half, bot = cy + half;
      let want = null;
      el.querySelectorAll('h2,h3,p,.price,.term,.note,.i').forEach(t => {
        const b = t.getBoundingClientRect();
        if (b.width < 4 || b.bottom < top || b.top > bot) return;
        if (html.dir === 'rtl') {
          const w = (b.left - 24) - half - vw / 2;
          if (want === null || w < want) want = w;
        } else {
          const w = (b.right + 24) + half - vw / 2;
          if (want === null || w > want) want = w;
        }
      });
      if (want !== null) kxPx = html.dir === 'rtl' ? Math.min(kxPx, want) : Math.max(kxPx, want);
    }
    sun.style.transform = `translate(-50%,-50%) translate3d(${kxPx.toFixed(1)}px,${(ky * vh).toFixed(1)}px,0) scale(${ks.toFixed(3)})`;
    sun.style.opacity = ko.toFixed(3);
    gridWrap.style.transform = `translate3d(${(kxPx * 0.96).toFixed(1)}px,${(ky * vh * 0.96).toFixed(1)}px,0)`;

    // clip wipes
    const sr = studio.getBoundingClientRect();
    const sp = clamp((vh - sr.top) / (vh * 0.52), 0, 1);
    studio.style.setProperty('--sc', ((1 - sp) * 100).toFixed(2) + '%');
    const cr = contact.getBoundingClientRect();
    const cp = clamp((vh - cr.top) / (Math.min(cr.height, vh) * 0.8), 0, 1);
    contact.style.setProperty('--sc2', ((1 - cp) * 100).toFixed(2) + '%');

    // colour flip while the dark block owns the screen
    const cov = (Math.min(vh, sr.bottom) - Math.max(0, sr.top)) / vh;
    html.classList.toggle('dark', cov > 0.55);

    top.classList.toggle('scrolled', y > 40);
    if (velo) velo.style.opacity = (y > document.body.scrollHeight - vh * 1.18) ? '0' : '1';

    // velocity readout
    const d = Math.abs(y - lastY);
    lastY = y;
    vel = vel * 0.82 + d * 0.18;
    const shown = clamp(Math.round(vel * 1.9), 0, 99);
    if (vnum) vnum.textContent = String(shown).padStart(2, '0');
    if (vbar) vbar.style.transform = `scaleX(${clamp(vel / 26, 0, 1).toFixed(3)})`;

    reveal(false);
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }


  /* ---------------- hero: the system, drawn once ---------------- */
  function buildOrbit() {
    const host = document.querySelector('.hero');
    if (!host) return;
    const prev = document.querySelector('.hero-orbit');
    if (prev) prev.remove();
    const W = 720, H = 460;
    const cx = 400, cy = 235, a = 268, b = 152;
    const c = Math.sqrt(a * a - b * b), e = c / a;
    const fx = cx - c;                                  /* the sun sits at the focus */
    const SUN = 12;                                      /* a distant star, 40% of the old 30 */
    const BODY = [
      { n: 'Mercury', au: 0.39, d: 4879 },
      { n: 'Venus',   au: 0.72, d: 12104 },
      { n: 'Earth',   au: 1.00, d: 12742 },
      { n: 'Mars',    au: 1.52, d: 6779 },
      { n: 'Jupiter', au: 5.20, d: 139820 },
      { n: 'Saturn',  au: 9.58, d: 116460 },
      { n: 'Uranus',  au: 19.20, d: 50724 },
      { n: 'Neptune', au: 30.07, d: 49244 }
    ];
    const PX = { Mercury: 4, Venus: 9.5, Earth: 10, Mars: 5, Jupiter: 110, Saturn: 91, Uranus: 40, Neptune: 39 };
    const PF = 0.73;                                    /* Jupiter lands at 80px */
    const rmin = a * (1 - e) + 34, rmax = a * (1 + e) - 26;
    const AU = (() => {
      const v = BODY.map(p => Math.pow(p.au, 0.35));
      const lo = Math.min.apply(null, v), hi = Math.max.apply(null, v);
      return v.map(x => (x - lo) / (hi - lo));
    })();
    const face = (n, s) => {
      const k = s / 2, id = 'hx' + n;
      const rings = (tilt, over) => '<ellipse cx="' + k + '" cy="' + k + '" rx="' + (k * 1.8) + '" ry="' + (k * 0.5) +
        '" transform="rotate(' + tilt + ' ' + k + ' ' + k + ')" fill="none" stroke="#CDBB9C" stroke-width="' + Math.max(1.2, k * 0.26) +
        '" stroke-dasharray="' + (over ? (Math.PI * k * 1.8).toFixed(1) + ' 999' : '999 ' + (Math.PI * k * 1.8).toFixed(1)) + '"/>';
      const b2 = {
        Mercury: '<circle cx="' + k + '" cy="' + k + '" r="' + k + '" fill="#9A9187"/>' +
          '<circle cx="' + (k * 1.3) + '" cy="' + (k * 1.3) + '" r="' + (k * 0.3) + '" fill="#7C746B"/>' +
          '<circle cx="' + (k * 0.75) + '" cy="' + (k * 1.62) + '" r="' + (k * 0.2) + '" fill="#7C746B"/>',
        Venus: '<circle cx="' + k + '" cy="' + k + '" r="' + k + '" fill="url(#' + id + ')"/>',
        Earth: '<circle cx="' + k + '" cy="' + k + '" r="' + k + '" fill="url(#' + id + ')"/>' +
          '<path d="M' + (k * 0.45) + ' ' + (k * 0.8) + 'q' + (k * 0.75) + ' ' + (-k * 0.4) + ' ' + (k * 1.15) + ' ' + (k * 0.2) + 'q' + (-k * 0.3) + ' ' + (k * 0.55) + ' ' + (-k * 1.15) + ' ' + (-k * 0.2) + 'z" fill="#5C7F5A" opacity=".9"/>' +
          '<ellipse cx="' + (k * 1.2) + '" cy="' + (k * 1.5) + '" rx="' + (k * 0.5) + '" ry="' + (k * 0.18) + '" fill="#FFFBF3" opacity=".55"/>',
        Mars: '<circle cx="' + k + '" cy="' + k + '" r="' + k + '" fill="url(#' + id + ')"/>' +
          '<ellipse cx="' + (k * 1.25) + '" cy="' + (k * 1.35) + '" rx="' + (k * 0.34) + '" ry="' + (k * 0.22) + '" fill="#8E3A1E" opacity=".6"/>' +
          '<circle cx="' + (k * 0.7) + '" cy="' + (k * 0.7) + '" r="' + (k * 0.16) + '" fill="#F0C9A8" opacity=".8"/>',
        Jupiter: '<defs><clipPath id="' + id + 'c"><circle cx="' + k + '" cy="' + k + '" r="' + k + '"/></clipPath></defs>' +
          '<circle cx="' + k + '" cy="' + k + '" r="' + k + '" fill="url(#' + id + ')"/><g clip-path="url(#' + id + 'c)" opacity=".34">' +
          [-0.66, -0.42, -0.18, 0.08, 0.34, 0.6].map((o, n) => '<ellipse cx="' + k + '" cy="' + (k + k * o) + '" rx="' + k + '" ry="' + (k * (n % 2 ? 0.055 : 0.085)) + '" fill="#8B4A2A"/>').join('') +
          '<ellipse cx="' + (k * 1.32) + '" cy="' + (k * 1.28) + '" rx="' + (k * 0.26) + '" ry="' + (k * 0.14) + '" fill="#B4553A" opacity=".75"/></g>',
        Saturn: '<defs><clipPath id="' + id + 'c"><circle cx="' + k + '" cy="' + k + '" r="' + k + '"/></clipPath></defs>' + rings(-27, false) +
          '<circle cx="' + k + '" cy="' + k + '" r="' + k + '" fill="url(#' + id + ')"/><g clip-path="url(#' + id + 'c)" opacity=".45">' +
          '<ellipse cx="' + k + '" cy="' + (k * 0.74) + '" rx="' + k + '" ry="' + (k * 0.09) + '" fill="#B08A4E"/>' +
          '<ellipse cx="' + k + '" cy="' + (k * 1.26) + '" rx="' + k + '" ry="' + (k * 0.08) + '" fill="#B08A4E"/></g>' + rings(-27, true),
        Uranus: '<circle cx="' + k + '" cy="' + k + '" r="' + k + '" fill="url(#' + id + ')"/>' +
          '<ellipse cx="' + k + '" cy="' + k + '" rx="' + (k * 1.75) + '" ry="' + (k * 0.3) + '" transform="rotate(78 ' + k + ' ' + k + ')" fill="none" stroke="#9FD3D8" stroke-width="' + Math.max(0.8, k * 0.11) + '" opacity=".75"/>',
        Neptune: '<circle cx="' + k + '" cy="' + k + '" r="' + k + '" fill="url(#' + id + ')"/>' +
          '<ellipse cx="' + (k * 1.15) + '" cy="' + (k * 1.28) + '" rx="' + (k * 0.36) + '" ry="' + (k * 0.2) + '" fill="#1F3F86" opacity=".65"/>'
      }[n] || '';
      const g = {
        Venus: '<radialGradient id="' + id + '" cx="35%" cy="30%"><stop offset="0" stop-color="#F6E3B4"/><stop offset="1" stop-color="#C9A66B"/></radialGradient>',
        Earth: '<radialGradient id="' + id + '" cx="34%" cy="28%"><stop offset="0" stop-color="#8FC2E0"/><stop offset="1" stop-color="#1E4F7A"/></radialGradient>',
        Mars: '<radialGradient id="' + id + '" cx="34%" cy="28%"><stop offset="0" stop-color="#D2703F"/><stop offset="1" stop-color="#8E3A1E"/></radialGradient>',
        Jupiter: '<radialGradient id="' + id + '" cx="34%" cy="26%"><stop offset="0" stop-color="#EBD6B4"/><stop offset="1" stop-color="#B08256"/></radialGradient>',
        Saturn: '<radialGradient id="' + id + '" cx="34%" cy="26%"><stop offset="0" stop-color="#F1E2C0"/><stop offset="1" stop-color="#C2A472"/></radialGradient>',
        Uranus: '<radialGradient id="' + id + '" cx="34%" cy="26%"><stop offset="0" stop-color="#D3F2F3"/><stop offset="1" stop-color="#8FC6CE"/></radialGradient>',
        Neptune: '<radialGradient id="' + id + '" cx="34%" cy="26%"><stop offset="0" stop-color="#7495DC"/><stop offset="1" stop-color="#24418A"/></radialGradient>'
      }[n] || '';
      return '<svg viewBox="0 0 ' + s + ' ' + s + '" width="' + s + '" height="' + s + '" aria-hidden="true"><defs>' + g + '</defs>' + b2 + '</svg>';
    };
    const orbitPath = 'M' + (cx - a) + ' ' + cy + ' A' + a + ' ' + b + ' 0 1 0 ' + (cx + a) + ' ' + cy +
      ' A' + a + ' ' + b + ' 0 1 0 ' + (cx - a) + ' ' + cy;
    let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" height="100%" aria-hidden="true">' +
      '<defs><radialGradient id="hxSun" cx="42%" cy="38%"><stop offset="0" stop-color="#FFF6E4"/><stop offset=".5" stop-color="#EFD3A6"/><stop offset="1" stop-color="#C2A177"/></radialGradient></defs>' +
      '<path id="nrOrbit" d="' + orbitPath + '" fill="none" stroke="none"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + a + '" ry="' + b + '" fill="none" stroke="#C63A14" stroke-opacity=".28" stroke-width="1"/>';
    /* the sun is painted last: planets pass behind it, never across its face */
    const sunMarkup = '<circle cx="' + fx + '" cy="' + cy + '" r="' + SUN + '" fill="url(#hxSun)"/>';
    const DUR = { Mercury: 40, Venus: 47, Earth: 54, Mars: 64, Jupiter: 82, Saturn: 98, Uranus: 120, Neptune: 140 };
    const T0  = { Mercury: 205, Venus: 250, Earth: 20, Mars: 150, Jupiter: 215, Saturn: 100, Uranus: 330, Neptune: 60 };
    const hostW = innerWidth <= 760 ? innerWidth * 1.04 : Math.min(760, innerWidth * 0.56);
    const MERC = Math.max(3, Math.ceil(3 / (hostW / W)));
    const at = t => { const th = t * Math.PI / 180; return [cx + a * Math.cos(th), cy + b * Math.sin(th)]; };
    BODY.forEach((p) => {
      const sz = Math.max(MERC, Math.round(PX[p.n] * PF));
      const q = at(T0[p.n]);
      out += '<g class="pl-orbit" data-dur="' + DUR[p.n] + '" data-a="' + T0[p.n] + '" transform="translate(' +
        q[0].toFixed(1) + ' ' + q[1].toFixed(1) + ')">' +
        '<g transform="translate(' + (-sz / 2) + ' ' + (-sz / 2) + ')">' + face(p.n, sz) + '</g></g>';
    });
    out += sunMarkup + '</svg>';
    const wrap = document.createElement('div');
    wrap.className = 'hero-orbit';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML = out;
    host.appendChild(wrap);
  }
  buildOrbit();
  window.__nrvOrbitBuild = buildOrbit;

  /* the planets are driven here, frame by frame: no CSS media query and no browser
     motion setting can stop them, and only the planets move - the strip never does */
  (function orbitTick() {
    const CX = 400, CY = 235, A = 268, B = 152;
    let last = performance.now(), acc = 0;
    const step = (now) => {
      const dt = Math.min(80, now - last); last = now;
      const gs = document.querySelectorAll('.hero-orbit .pl-orbit');
      if (gs.length) {
        for (const g of gs) {
          g._a = (g._a === undefined ? +g.dataset.a : g._a) + dt * (360 / (+g.dataset.dur * 1000));
          const th = g._a * Math.PI / 180;
          g.setAttribute('transform', 'translate(' + (CX + A * Math.cos(th)).toFixed(2) + ' ' + (CY + B * Math.sin(th)).toFixed(2) + ')');
        }
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  })();

  /* ---------------- header: active section + smooth nav ---------------- */
  (function () {
    const top = $('#top');
    if (!top) return;
    const links = [...top.querySelectorAll('.nav a')];
    const secs = links.map(a => document.querySelector(a.getAttribute('href')));
    const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const set = () => {
      const probe = scrollY + innerHeight * 0.32;
      let act = 0;
      secs.forEach((sec, i) => { if (sec && sec.offsetTop <= probe) act = i; });
      links.forEach((a, i) => a.classList.toggle('on', i === act));
    };
    links.forEach((a, i) => a.addEventListener('click', e => {
      const sec = secs[i];
      if (!sec) return;
      e.preventDefault();
      sec.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'start' });
    }));
    addEventListener('scroll', set, { passive: true });
    addEventListener('resize', set, { passive: true });
    set();
  })();

  /* ---------------- cursor ---------------- */
  if (fine) {
    const cur = $('#cur'), lbl = cur.querySelector('.lbl');
    const openLbl = lbl.textContent;
    let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
    const apply = (x, y) => {
      const el = document.elementFromPoint(x, y);
      if (!el) return;
      const t = el.closest('[data-cur]');
      cur.classList.remove('is-link', 'is-price', 'is-text');
      if (t) {
        const v = t.dataset.cur || '';
        cur.classList.add(v.startsWith('$') ? 'is-price' : 'is-link');
        lbl.textContent = v;
      } else if (el.closest('h1,h2,h3,p,li,.lead,.who span')) {
        cur.classList.add('is-text');
        lbl.textContent = '';
      } else {
        lbl.textContent = openLbl;
      }
    };
    addEventListener('mousemove', e => {
      tx = e.clientX; ty = e.clientY;
      cur.classList.add('on');
      apply(e.clientX, e.clientY);
    }, { passive: true });
    addEventListener('scroll', () => { if (cur.classList.contains('on')) apply(tx, ty); }, { passive: true });
    (function loop() {
      cx = lerp(cx, tx, 0.22); cy = lerp(cy, ty, 0.22);
      cur.style.transform = `translate3d(${cx.toFixed(2)}px,${cy.toFixed(2)}px,0)`;
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------- magnetic ---------------- */
  if (fine) {
    $$('[data-mag]').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
        el.style.transform = `translate(${clamp(dx, -9, 9).toFixed(1)}px,${clamp(dy, -7, 7).toFixed(1)}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = 'translate(0,0)'; });
    });
  }

  /* ---------------- language ---------------- */
  function setLang(l) {
    const d = I18N[l] || {};
    iNodes.forEach(n => {
      const t = d[n.dataset.i18n] ?? n.dataset.en;
      const ico = n.querySelector(':scope > .ico');
      if (ico) { const lbl = n.querySelector(':scope > span:not(.ico)'); if (lbl) lbl.textContent = t; }
      else n.textContent = t;
      n.dataset.raw = t;
    });
    html.lang = l;
    const lc = document.querySelector('.ls-code');
    if (lc) lc.textContent = ({ en: 'EN', ar: 'ع', fr: 'FR' })[l] || 'EN';
    const lsel = document.querySelector('.langsel');
    if (lsel) lsel.style.setProperty('--a', ({ en: '0deg', ar: '120deg', fr: '240deg' })[l] || '0deg');
    html.dir = l === 'ar' ? 'rtl' : 'ltr';
    document.body.dataset.lang = l;
    $$('[data-lang-btn]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.langBtn === l)));
    splitEls.forEach(el => { el.classList.remove('in'); splitLines(el); });
    fitHeadline();
    paintTerms();
    try { localStorage.setItem('nr-lang', l); } catch (e) {}
    requestAnimationFrame(() => { reveal(true); frame(); document.dispatchEvent(new Event('lang')); });
  }
  function refit() {
    const h1 = document.querySelector('.hero h1');
    if (!h1) return;
    h1.style.fontSize = '';
    delete h1.dataset.baseFs;
    fitHeadline();
    if (window.__nrvOrbitBuild) window.__nrvOrbitBuild();
    frame();
  }
  let lastW = innerWidth, rT;
  addEventListener('resize', () => {
    if (innerWidth === lastW) return;
    lastW = innerWidth;
    clearTimeout(rT);
    rT = setTimeout(refit, 200);
  });

  const LSW = document.querySelector('.langsel');
  const LSB = document.querySelector('.ls-btn');
  const LSM = document.querySelector('.ls-menu');
  function lsOpen(v) {
    if (!LSW || !LSB) return;
    LSW.classList.toggle('open', v);
    LSB.setAttribute('aria-expanded', String(v));
    if (v && LSM) { const s = LSM.querySelector('[aria-selected="true"]') || LSM.querySelector('button,a'); if (s) s.focus(); }
  }
  if (LSB) {
    LSB.addEventListener('click', e => { e.stopPropagation(); lsOpen(!LSW.classList.contains('open')); });
    $$('[data-lang-btn]').forEach(b => b.addEventListener('click', () => { setLang(b.dataset.langBtn); lsOpen(false); LSB.focus(); }));
    document.addEventListener('click', e => { if (!LSW.contains(e.target)) lsOpen(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') lsOpen(false); });
    if (LSM) LSM.addEventListener('keydown', e => {
      const bs = [...LSM.querySelectorAll('button,a')], i = bs.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); bs[(i + 1) % bs.length].focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); bs[(i - 1 + bs.length) % bs.length].focus(); }
    });
  }

  /* ---------------- boot ---------------- */
  buildSky();
  buildGrid();
  addEventListener('resize', () => { buildGrid(); frame(); }, { passive: true });
  addEventListener('scroll', onScroll, { passive: true });

  const want = 'en'; /* built page: the language comes from the URL */

  const ready = document.fonts ? document.fonts.ready : Promise.resolve();
  ready.then(() => {
    if (want !== 'en') setLang(want);
    else { splitEls.forEach(el => { el.dataset.raw = el.textContent.trim(); splitLines(el); }); fitHeadline(); paintTerms(); }
    reveal(false);
    frame();
    requestAnimationFrame(() => { reveal(true); frame(); });
  });

  /* The first fit can be measured before the display webfont is applied (Firefox resolves
     fonts.ready early), which leaves the headline one step too big for a beat. Re-fit after
     the font has landed: same reset the resize path uses, so the settled layout is identical. */
  let refits = 0;
  const refitSoon = () => {
    if (refits++ > 2) return;
    requestAnimationFrame(() => requestAnimationFrame(refit));
  };
  ready.then(() => {
    refitSoon();
    if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', refitSoon);
    setTimeout(refitSoon, 450);
  });
})();
