/* Nilo Freelance: how-to page with a short silent walkthrough video and written steps.
   The video is recorded from the app itself, in the app language, and loads only when the page opens. */
(function () {
  'use strict';
  var U = NiloUI, I = NiloI18n;

  I.add('en', {
    howto: 'How to use', howtoNote: 'A short silent video: from a quote to a paid invoice. Under half a minute.',
    howtoSteps: 'Four steps',
    howtoS1: 'Add a client once, then raise a quote or an invoice in seconds. Items, tax and notes come from your own settings.',
    howtoS2: 'Start the timer on the Time page and the hours land on the right client and project.',
    howtoS3: 'Record payments as they arrive, and the Money page shows what you earned, what you spent and what is still owed.',
    howtoS4: 'Everything is saved on this device, offline, with no account. Export a backup from Settings whenever you like.'
  });
  I.add('ar', {
    howto: 'دليل الاستخدام', howtoNote: 'فيديو قصير بلا صوت: من عرض السعر إلى فاتورة مدفوعة. أقل من نصف دقيقة.',
    howtoSteps: 'أربع خطوات',
    howtoS1: 'أضف العميل مرة واحدة، ثم أصدر عرض سعر أو فاتورة في ثوانٍ. البنود والضريبة والملاحظات تأتي من إعداداتك.',
    howtoS2: 'شغّل المؤقت من صفحة الوقت، والساعات تُسجَّل على العميل والمشروع الصحيح.',
    howtoS3: 'سجّل الدفعات أولًا بأول، وصفحة الأموال تعرض ما كسبته وما صرفته وما زال مستحقًا.',
    howtoS4: 'كل شيء محفوظ على جهازك ويعمل دون إنترنت وبلا حساب. صدّر نسخة احتياطية من الإعدادات وقتما تشاء.'
  });

  U.views.howto = function () {
    var t = U.t, esc = U.esc;
    var lang = ((NiloStore.state && NiloStore.state.settings && NiloStore.state.settings.lang) || 'en').slice(0, 2);
    var code = lang === 'ar' ? 'ar' : 'en';
    var steps = [t('howtoS1'), t('howtoS2'), t('howtoS3'), t('howtoS4')];
    var h = '<div class="page-h"><h1>' + esc(t('howto')) + '</h1></div>' +
      '<div class="card"><div class="nl-vid"><video id="nl-v" controls playsinline preload="none" poster="media/howto-' + code + '.jpg" width="540" height="1168">' +
      '<source src="media/howto-' + code + '.mp4" type="video/mp4">' + esc(t('howtoNote')) + '</video></div>' +
      '<small class="note">' + esc(t('howtoNote')) + '</small></div>' +
      '<div class="card"><div class="card-h"><h3>' + esc(t('howtoSteps')) + '</h3></div><ol class="nl-steps">' +
      steps.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></div>';
    return U.shell('howto', h);
  };
})();
