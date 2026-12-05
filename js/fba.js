(function(){var w=document.querySelector('[data-fba]');if(!w)return;var r=w.querySelector('input[type=range]');if(!r)return;
var ta=w.querySelector('.fba-tag.a'),tb=w.querySelector('.fba-tag.b');
function up(){var p=parseInt(r.value,10)||0;w.style.setProperty('--p',p+'%');
if(ta)ta.style.opacity=p<3?'0':'1';if(tb)tb.style.opacity=p>97?'0':'1';}
r.addEventListener('input',up);r.addEventListener('change',up);up();})();
