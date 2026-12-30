/* App effects preview: one effect per panel. External file because the site CSP allows only self-hosted scripts. */
(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function layer(host, cls){var d=document.createElement('div');d.className='nfx-layer '+cls;d.setAttribute('aria-hidden','true');host.appendChild(d);return d;}

  var cars=document.getElementById('cars');
  var cl=document.createElement('div'); cl.className='nfx-cars';
  var beam=document.createElement('div'); beam.className='nfx-beam'; cl.appendChild(beam);
  var glow=document.createElement('div'); glow.className='nfx-glow'; cl.appendChild(glow);
  cars.appendChild(cl); cars.classList.add('nfx-go');

  var fin=document.getElementById('finishes');
  var fl=layer(fin,'nfx-finishes'); var sh=document.createElement('div'); sh.className='nfx-shimmer'; fl.appendChild(sh);
  fin.classList.add('nfx-go');

  var free=document.getElementById('freelance');
  var sl=layer(free,'nfx-freelance');
  for(var i=0;i<24;i++){
    var s=document.createElement('span'); s.className='nfx-spark';
    var sz=(3+Math.random()*5).toFixed(1);
    s.style.width=sz+'px'; s.style.height=sz+'px';
    s.style.left=(Math.random()*100).toFixed(1)+'%'; s.style.bottom='-6px';
    s.style.animationDuration=(2.2+Math.random()*1.6).toFixed(2)+'s';
    s.style.animationDelay=(-Math.random()*3).toFixed(2)+'s';
    sl.appendChild(s);
  }
  free.classList.add('nfx-go');

  var cou=document.getElementById('courses');
  if(!reduce){
    var v=document.createElement('div'); v.className='nfx-veil';
    v.style.top='0'; v.style.height='100%'; v.setAttribute('aria-hidden','true');
    cou.appendChild(v);
    v.addEventListener('animationend',function(){ if(v.parentNode) v.parentNode.removeChild(v); });
  }
})();
