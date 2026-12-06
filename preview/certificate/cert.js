/* External file on purpose: the site CSP (see _headers) allows only hashed or
   same-origin scripts, so an inline script here is blocked on the live domain. */
(function(){
  var T = {
    ar: {kicker:'Nilo Courses', title:'شهادة إتمام', lead:'تشهد Nilowave Studio بأن', who:'سارة عبد الرحمن',
         mid:'أتمّت دورة', course:'دورة الفريلانس', lessons:'دروس',
         codeLbl:'كود التحقق', disclaim:'سجل شخصي لإتمام الدورة من Nilo Courses، وليس مؤهلًا معتمدًا.'},
    en: {kicker:'Nilo Courses', title:'Certificate of completion', lead:'Nilowave Studio certifies that', who:'Sara Abdelrahman',
         mid:'has completed the course', course:'The Freelance Workbook', lessons:'lessons',
         codeLbl:'Verification code', disclaim:'A personal record of course completion from Nilo Courses. It is not an accredited qualification.'}
  };
  var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  function arNum(n){ return String(n).replace(/[0-9]/g, function(d){ return AR_DIGITS.charAt(+d); }); }

  /* Same rule as the app: a reference code derived from course + name + date, so
     the same certificate always shows the same code and nothing is sent anywhere. */
  function code(courseId, name, iso){
    var s = courseId + '|' + name.trim().toLowerCase() + '|' + iso, h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = (h * 0x01000193) >>> 0; }
    var a = (h >>> 16).toString(16).toUpperCase().padStart(4,'0');
    var b = ((h & 0xffff) ^ 0x5a5a).toString(16).toUpperCase().padStart(4,'0');
    return 'NC-' + a + '-' + b;
  }

  var state = {lang:'ar', date:new Date('2026-12-06T12:00:00Z'), lessons:8, courseId:'claude-freelancer'};

  function render(){
    var t = T[state.lang], el = document.getElementById('cert');
    el.setAttribute('dir', state.lang === 'ar' ? 'rtl' : 'ltr');
    el.setAttribute('lang', state.lang);
    document.getElementById('kicker').textContent = t.kicker;
    document.getElementById('title').textContent = t.title;
    document.getElementById('lead').textContent = t.lead;
    document.getElementById('who').textContent = t.who;
    document.getElementById('mid').textContent = t.mid;
    document.getElementById('course').textContent = t.course;
    document.getElementById('codeLbl').textContent = t.codeLbl;
    document.getElementById('disclaim').textContent = t.disclaim;
    var dateStr = state.date.toLocaleDateString(state.lang === 'ar' ? 'ar-EG' : 'en-GB', {year:'numeric', month:'long', day:'numeric'});
    var n = state.lang === 'ar' ? arNum(state.lessons) : String(state.lessons);
    document.getElementById('meta').textContent = n + ' ' + t.lessons + ' · ' + dateStr;
    document.getElementById('codeVal').textContent = code(state.courseId, t.who, state.date.toISOString().slice(0,10));
  }

  document.getElementById('b-ar').onclick = function(){ state.lang='ar'; setOn(this); render(); };
  document.getElementById('b-en').onclick = function(){ state.lang='en'; setOn(this); render(); };
  document.getElementById('b-print').onclick = function(){ window.print(); };
  function setOn(b){ ['b-ar','b-en'].forEach(function(id){ document.getElementById(id).classList.toggle('on', id === b.id); }); }

  var q = new URLSearchParams(location.search);
  if (q.get('lang') === 'en'){ state.lang = 'en'; setOn(document.getElementById('b-en')); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(render);
  render();
})();
