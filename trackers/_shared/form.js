// The entry form is closed until you ask for it: the screen reads as a ledger,
// and writing is a deliberate act. Editing a row opens it too.
const DEFAULT_AR = 'أضف حركة';
const DEFAULT_EN = 'Add entry';

export function initFormToggle() {
  const form = document.querySelector('#form');
  if (!form || form.dataset.toggleReady === '1') return window.NWForm || null;
  const card = form.closest('.card') || form.parentElement;
  form.dataset.toggleReady = '1';
  card.classList.add('form-card');
  card.dataset.open = 'false';

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'form-toggle';
  btn.setAttribute('aria-controls', 'form');
  btn.innerHTML = '<span class="plus" aria-hidden="true">+</span><span class="lbl"></span>';
  card.insertBefore(btn, form);

  const isAr = () => document.documentElement.lang !== 'en';
  const labelFor = (open) => {
    const ar = isAr();
    if (open) return ar ? 'إغلاق' : 'Close';
    return ar ? (form.dataset.add || DEFAULT_AR) : (form.dataset.addEn || DEFAULT_EN);
  };
  const sync = () => {
    const open = card.dataset.open === 'true';
    btn.querySelector('.lbl').textContent = labelFor(open);
    btn.querySelector('.plus').textContent = open ? '−' : '+';
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  };
  const open = (on) => {
    card.dataset.open = on ? 'true' : 'false';
    sync();
    if (on) card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };

  btn.addEventListener('click', () => open(card.dataset.open !== 'true'));
  document.addEventListener('click', (e) => {
    const hit = e.target.closest && e.target.closest('[data-act="edit"]');
    if (hit) open(true);
  }, true);
  new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  sync();
  window.NWForm = { open: (on = true) => open(on), isOpen: () => card.dataset.open === 'true' };
  return window.NWForm;
}

initFormToggle();
