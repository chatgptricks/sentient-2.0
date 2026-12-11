import { networkEndpoint } from './network-data.js';

const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const phoneMenu = window.matchMedia('(max-width: 650px)');
const setMenuMode = open => {
  const modal = open && phoneMenu.matches;
  document.documentElement.classList.toggle('mobile-menu-open', modal);
  for (const element of document.querySelectorAll('main, .footer')) element.inert = modal;
};
const closeMenu = () => {
  menu?.setAttribute('aria-expanded', 'false');
  navigation?.classList.remove('open');
  setMenuMode(false);
};
menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
  setMenuMode(open);
  if (open && phoneMenu.matches) navigation.querySelector('a')?.focus();
});
document.addEventListener('click', e => {
  if (menu?.getAttribute('aria-expanded') !== 'true') return;
  if (e.target.closest('a') || !e.target.closest('.header')) closeMenu();
});
window.matchMedia('(min-width: 851px)').addEventListener('change', e => {
  if (e.matches) closeMenu();
});
phoneMenu.addEventListener('change', () => closeMenu());
document.addEventListener('keydown', e => {
  if (e.key === 'Tab' && document.documentElement.classList.contains('mobile-menu-open')) {
    const items = [...document.querySelectorAll('.header a, .header button')].filter(el => el.getClientRects().length);
    const first = items[0], last = items.at(-1);
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  if (e.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
function showBookingStep(form, fields) {
  const base = form.dataset.calendar;
  if (!base) return;
  const url = new URL(base);
  if (fields.name) url.searchParams.set('name', fields.name);
  if (fields.email) url.searchParams.set('email', fields.email);
  const first = String(fields.name || '').trim().split(/\s+/)[0];
  const step = document.createElement('div');
  step.className = 'booking-step';
  step.setAttribute('role', 'status');
  step.tabIndex = -1;
  const title = document.createElement('p');
  title.className = 'booking-step-title';
  title.textContent = first ? `Thanks, ${first}. Last step: pick a time.` : 'Thanks. Last step: pick a time.';
  const note = document.createElement('p');
  note.className = 'booking-step-note';
  note.textContent = 'We have your details, so we’ll come to the call prepared.';
  const link = document.createElement('a');
  link.className = 'button booking-step-button';
  link.href = url.toString();
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.innerHTML = '<span>Pick a time for your call ↗</span>';
  step.append(title, note, link);
  const host = form.querySelector('.form-fields') || form;
  form.classList.add('is-booking');
  form.querySelector('.booking-step')?.remove();
  host.append(step);
  step.focus();
}
for (const form of document.querySelectorAll('.inquiry-form')) {
  const remote = document.body.dataset.hosting === 'static';
  let attempt;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const button = form.querySelector('button[type=submit]');
    const status = form.querySelector('.form-status');
    const label = button.textContent;
    button.disabled = true;
    button.textContent = remote ? 'Sending your request…' : 'Saving your brief…';
    status.textContent = '';
    status.classList.remove('error');
    try {
      const fields = Object.fromEntries(new FormData(form));
      const signature = JSON.stringify(fields);
      if (!attempt || attempt.signature !== signature) attempt = { signature, id: crypto.randomUUID() };
      const url = remote ? `${await networkEndpoint()}/inquiries` : '/api/inquiries';
      const response = await fetch(url, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(remote ? { ...fields, id: attempt.id } : fields), signal: AbortSignal.timeout(25000) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'We could not save your request.');
      if (remote && result.saved !== true) throw new Error('We could not confirm receipt. Please try again.');
      // The request is saved: the call can now be booked, with name and email carried into the calendar.
      showBookingStep(form, fields);
      form.reset();
      attempt = null;
    } catch (error) {
      status.classList.add('error');
      status.textContent = error.message === 'Failed to fetch' || error.name === 'TimeoutError' ? 'Connection lost. We could not confirm receipt. Your details are still here; please try again.' : error.message;
    } finally { button.disabled = false; button.textContent = label; }
  });
}
