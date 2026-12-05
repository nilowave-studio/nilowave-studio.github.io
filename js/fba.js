(function(){var w=document.querySelector('[data-fba]');if(!w)return;var r=w.querySelector('input[type=range]');if(!r)return;
function up(){w.style.setProperty('--p',r.value+'%');}r.addEventListener('input',up);r.addEventListener('change',up);up();})();
