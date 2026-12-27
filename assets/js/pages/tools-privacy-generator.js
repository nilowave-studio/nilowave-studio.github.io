/* Privacy policy generator: builds a draft from the visitor's own answers.
   Runs entirely in the page. No request leaves the browser. */
(function () {
  var byId = function (id) { return document.getElementById(id); };
  function val(id) { var e = byId(id); return e ? String(e.value).trim() : ''; }
  function on(id) { var e = byId(id); return !!(e && e.checked); }

  function list(str) {
    var parts = String(str || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    if (parts.length < 2) return parts.join('');
    return parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1];
  }

  function today() {
    var d = new Date();
    var months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    return d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
  }

  function build() {
    var name = val('pp_name') || '[your business name]';
    var site = val('pp_site') || '[your website address]';
    var mail = val('pp_mail') || '[your contact email]';
    var ctry = val('pp_ctry');
    var eff = val('pp_date') || today();
    var third = val('pp_third');
    var proc = val('pp_proc');
    var anal = val('pp_anal');
    var cook = val('pp_cook');
    var ads = val('pp_ads');
    var keep = val('pp_keep');
    var sell = val('pp_sell');
    var kids = val('pp_kids');
    var xfer = val('pp_xfer');

    var L = [];
    function h(s) { L.push(s); L.push(''); }
    function p(s) { L.push(s); L.push(''); }

    p('PRIVACY POLICY TEMPLATE — DRAFT, NOT LEGAL ADVICE');
    p('This is a draft built from the answers you entered on the generator page. It is not legal advice, and it is not a substitute for review by a lawyer in the country where you operate. Before you publish it, check every sentence against what your site actually does, fill in anything shown in square brackets, and delete the last section.');
    p('Privacy policy for ' + name);
    p('Effective ' + eff);

    h('1. Who we are');
    p(name + ' operates ' + site + '. For anything on this page, including any request about your personal data, write to ' + mail + '.');
    if (ctry) p('We operate from ' + ctry + ', and this policy is written to be read together with the law that applies where you live.');

    h('2. What we collect');
    var collectsSomething = on('pp_acc') || on('pp_news') || on('pp_contact') || on('pp_pay') || on('pp_comm') || on('pp_up') || on('pp_ai');
    if (collectsSomething) p('We collect what you give us and what the site records to work. This is the full list for this site.');
    if (on('pp_acc')) p('Account details. If you create an account we collect your name, your email address and a password, which we store hashed rather than as you typed it. We also keep what you add to your account.');
    if (on('pp_news')) p('Your email address, if you subscribe to our email list, together with the date you subscribed.');
    if (on('pp_contact')) p('Messages you send us. If you use the contact form we receive your name, your email address and the message itself.');
    if (on('pp_pay')) p('Order details. Payments are handled by ' + (proc || '[your payment provider]') + '. We receive the order, the amount and the email address you give them. We never see your full card number.');
    if (on('pp_comm')) p('Comments. When you leave a comment we store the name you type, the comment and the time you posted it.');
    if (on('pp_up')) p('Files you upload, which we keep so the service can work with them.');
    if (on('pp_ai')) p('What you type into an AI feature. That text is sent to ' + (third || '[the AI provider you use]') + ' to produce the answer, and we keep [say what you keep, for how long].');
    if (!on('pp_acc') && !on('pp_news') && !on('pp_contact') && !on('pp_pay') && !on('pp_comm') && !on('pp_up') && !on('pp_ai')) {
      p('This site does not ask you for any personal details. It has no account, no form and no checkout, and nothing you type is stored.');
    }
    p('We also receive technical information that any web server receives, such as the address a request came from, the page asked for and the time of the request. Our host keeps this in ordinary server logs for delivery and security.');

    h('3. Why we use it');
    var why = [];
    if (on('pp_acc')) why.push('to create and run your account, which is the contract between us');
    if (on('pp_news')) why.push('to send the emails you asked for, which is consent you can withdraw at any time');
    if (on('pp_contact')) why.push('to answer the message you sent');
    if (on('pp_pay')) why.push('to fulfil the order and keep the records tax law requires');
    if (on('pp_comm')) why.push('to show the comment you chose to post');
    if (on('pp_up')) why.push('to store the files you upload so the service can use them');
    if (on('pp_ai')) why.push('to produce the answer you asked for');
    why.push('to keep the site working and secure');
    p('We use your data ' + list(why.join(', ')) + '.');
    if (ctry === 'European Union or EEA' || ctry === 'United Kingdom') {
      p('Where the GDPR or the UK GDPR applies, we rely on these legal bases: performance of a contract for anything needed to deliver what you asked for, consent for the email list and any optional cookies, our legitimate interest in keeping the site secure for server logs, and legal obligation for invoices and tax records.');
    }
    p('We do not use your data for anything else without telling you first.');

    h('4. Cookies and similar technologies');
    if (cook === 'essential') {
      p('We use only the cookies the site needs to work, such as ' + (on('pp_acc') ? 'remembering that you are signed in or which theme you picked' : 'remembering which theme you picked') + '. These are not used to track you.');
    } else if (cook === 'analytics') {
      p('We use cookies the site needs to work, plus cookies that measure how the site is used. The measurement cookies tell us which pages are read and how the site performs, not who you are.');
    } else {
      p('We use cookies the site needs to work, cookies that measure how the site is used, and cookies used for advertising and retargeting. The last group can follow you to other sites.');
    }
    if (cook !== 'essential') {
      p('Where the law requires it, we ask for your permission before setting anything other than the essential cookies, and you can change your mind at any time through the cookie settings on the site.');
    }
    p('Your browser also lets you block or delete cookies. Blocking the essential ones can stop parts of the site from working.');

    h('5. Analytics');
    if (anal === 'none') {
      p('We do not run an analytics product on this site.');
    } else if (anal === 'Google Analytics 4') {
      p('We use Google Analytics 4 to count visits and see which pages are read. It sets cookies and reports aggregate numbers, including an approximate location based on your IP address. Google processes this data under its own terms, and you can opt out with Google\'s browser add-on.');
    } else {
      p('We count visits with ' + anal + ', which is cookieless: it sets no cookie, it does not fingerprint your device, and it does not follow you to other sites. What we see is numbers, such as how many people opened a page.');
    }

    h('6. Who else sees your data');
    if (third) p('We use these services, and each one only receives what it needs to do its job: ' + third + '.');
    if (on('pp_pay')) p('Payments are processed by ' + (proc || '[your payment provider]') + ', which handles your card details under its own privacy policy.');
    if (!third && !on('pp_pay')) p('We do not pass your data to anyone else.');
    p('We do not sell your personal data.');

    h('7. How long we keep it');
    if (keep === 'account') p('We keep account data for as long as your account is open. If you close it, we delete the data within [30] days, except what we must keep for tax and accounting.');
    else if (keep === '12') p('We keep personal data for 12 months after your last activity, then delete it, except what we must keep for tax and accounting.');
    else if (keep === '24') p('We keep personal data for 24 months after your last activity, then delete it, except what we must keep for tax and accounting.');
    else p('We do not keep personal data on our servers. Anything you enter stays in your own browser, and clearing your browser data removes it.');
    p('Server logs are kept for [30] days and then deleted.');

    h('8. Your rights');
    if (ctry === 'European Union or EEA' || ctry === 'United Kingdom') {
      p('You have the right to ask for a copy of your personal data, to have it corrected, to have it deleted, to restrict or object to how we use it, and to receive it in a portable format. Where we rely on consent you can withdraw it at any time, and withdrawing it does not affect what we did before.');
      p('To use any of these rights, write to ' + mail + '. We answer within one month. If you are not satisfied you can complain to your national data protection authority' + (ctry === 'United Kingdom' ? ' (in the UK, the Information Commissioner\'s Office)' : '') + '.');
    } else if (ctry === 'United States') {
      p('If you live in California, the CCPA and CPRA give you the right to know what personal information we hold, to ask for a copy, to have it deleted or corrected, to opt out of the sale or sharing of your personal information, and not to be treated differently for using those rights. ' + (sell === 'yes' ? 'To opt out of sale or sharing, write to ' + mail + '.' : 'We do not sell or share your personal information as those terms are defined there.'));
      p('Other states have their own privacy laws with similar rights. Write to ' + mail + ' and we will answer under the law that applies to you.');
    } else if (ctry === 'Canada') {
      p('Under PIPEDA you can ask what personal information we hold about you, ask for it to be corrected, and withdraw consent to its use, subject to legal limits. Write to ' + mail + '.');
    } else if (ctry === 'Australia') {
      p('Under the Privacy Act 1988 and the Australian Privacy Principles you can ask for access to your personal information, ask for it to be corrected, and complain about how we handled it. Write to ' + mail + '.');
    } else if (ctry === 'Egypt') {
      p('Under Law 151 of 2020 on the protection of personal data you can ask for access to your personal data, ask for it to be corrected, erased or restricted, and object to its use. Write to ' + mail + '.');
    } else {
      p('Depending on where you live, you may have the right to ask what personal data we hold, to have it corrected or deleted, and to object to how it is used. Write to ' + mail + ' and we will answer under the law that applies to you.');
    }

    h('9. Sending data to other countries');
    if (xfer === 'yes') {
      p('Some of the services we use process data outside your country. Where the law requires a safeguard for that transfer, we rely on [describe the safeguard you use, for example the standard contractual clauses approved by the European Commission].');
    } else if (xfer === 'no') {
      p('The services we use process data inside your country, and we do not transfer your personal data elsewhere.');
    } else {
      p('Some of the services we use may process data outside your country. [Check where each provider stores data, then describe the safeguard you rely on for any transfer.]');
    }

    h('10. Children');
    if (kids === 'yes') {
      p('This site is meant for people aged 13 and over (16 and over in the European Union). We do not knowingly collect data from anyone younger. If you believe a child has given us personal data, write to ' + mail + ' and we will delete it.');
    } else {
      p('This site is not directed at children, and we do not knowingly collect personal data from anyone under 13 (under 16 in the European Union). If you believe a child has given us personal data, write to ' + mail + ' and we will delete it.');
    }

    h('11. Keeping data safe');
    p('Data sent to and from this site is encrypted in transit with HTTPS. [Describe how you store data at rest, who can reach it, and how you back it up.] No system is completely secure, but we take reasonable steps to protect what you give us.');

    h('12. Changes to this policy');
    p('If this policy changes, we update the date at the top and, for a material change, tell you by email or on the site before it takes effect.');

    h('13. Contact');
    p('Questions about this policy, or about your personal data: ' + mail + '.');

    L.push('--- DELETE THIS SECTION BEFORE YOU PUBLISH ---');
    L.push('');
    p('What to check before this draft goes live:');
    p('1. Every sentence in square brackets is unfinished. Fill it in or remove the sentence.');
    p('2. The list in section 2 has to match what your site really collects. If it names a form, a cookie or a provider you do not use, delete it.');
    p('3. The retention periods in section 7 have to match what you actually do.');
    p('4. Section 11 has to describe your real storage, not a wish.');
    p('5. Name every service you use in section 6, with a link to its privacy policy.');
    p('6. A lawyer should read this before you publish it. It is a draft, not legal advice.');

    return L.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
  }

  function render() {
    var out = byId('pp_out');
    if (out) out.textContent = build();
  }

  function init() {
    var form = byId('pp_form');
    if (!form) return;
    form.addEventListener('input', render);
    form.addEventListener('change', render);
    var d = byId('pp_date');
    if (d && !d.value) {
      var now = new Date();
      d.value = now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2) + '-' + ('0' + now.getDate()).slice(-2);
    }
    render();

    var copy = byId('pp_copy');
    if (copy) copy.addEventListener('click', function () {
      var text = build();
      var done = function () { copy.textContent = 'Copied'; setTimeout(function () { copy.textContent = 'Copy the text'; }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallback(text, done); });
      } else { fallback(text, done); }
    });

    function fallback(text, done) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { /* nothing else to do */ }
      document.body.removeChild(ta);
    }

    var dl = byId('pp_dl');
    if (dl) dl.addEventListener('click', function () {
      var blob = new Blob([build()], { type: 'text/plain;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'privacy-policy-draft.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });

    var pr = byId('pp_print');
    if (pr) pr.addEventListener('click', function () { window.print(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
