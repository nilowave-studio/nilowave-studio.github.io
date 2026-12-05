(function(){var w=document.querySelector('[data-fba]');if(!w)return;var r=w.querySelector('input[type=range]');if(!r)return;
function up(){var p=parseInt(r.value,10)||0;w.style.setProperty('--p',p+'%');}
r.addEventListener('input',up);r.addEventListener('change',up);up();})();
