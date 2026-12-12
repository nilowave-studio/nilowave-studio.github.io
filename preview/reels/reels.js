const root=document.documentElement;
const saved=localStorage.getItem('nw-theme');
if(saved)root.dataset.theme=saved;
document.getElementById('tgl').addEventListener('click',()=>{
  const d=root.dataset.theme==='dark'?'light':'dark';
  root.dataset.theme=d;localStorage.setItem('nw-theme',d);
  document.getElementById('tgl').textContent=d==='dark'?'☀':'☾';
});
if(root.dataset.theme==='dark')document.getElementById('tgl').textContent='☀';
document.querySelectorAll('.filters button').forEach(b=>{
  b.addEventListener('click',()=>{
    document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed','false'));
    b.setAttribute('aria-pressed','true');
    const f=b.dataset.f;
    document.querySelectorAll('.card').forEach(c=>{
      c.hidden = f!=='all' && c.dataset.st!==f;
    });
    document.querySelectorAll('section.day').forEach(s=>{
      const any=[...s.querySelectorAll('.card')].some(c=>!c.hidden);
      s.hidden=!any;
    });
  });
});
