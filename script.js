const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');

function setNavigation(open) {
  nav?.classList.toggle('open', open);
  navToggle?.setAttribute('aria-expanded', String(open));
}

navToggle?.addEventListener('click', () => setNavigation(!nav?.classList.contains('open')));
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setNavigation(false)));

const overlay = document.querySelector('[data-modal-overlay]');
let activeModal = null;
let previousFocus = null;

function openModal(id, trigger) {
  const modal = document.getElementById(id);
  if (!modal || !overlay) return;
  previousFocus = trigger;
  activeModal = modal;
  modal.hidden = false;
  overlay.hidden = false;
  modal.classList.add('open');
  overlay.classList.add('open');
  document.body.classList.add('modal-open');
  document.querySelector('main').inert = true;
  document.querySelector('.site-header').inert = true;
  document.querySelector('.site-footer').inert = true;
  modal.querySelector('[data-modal-close]')?.focus();
}

function closeModal() {
  if (!activeModal) return;
  activeModal.classList.remove('open');
  activeModal.hidden = true;
  overlay?.classList.remove('open');
  if (overlay) overlay.hidden = true;
  document.body.classList.remove('modal-open');
  document.querySelector('main').inert = false;
  document.querySelector('.site-header').inert = false;
  document.querySelector('.site-footer').inert = false;
  activeModal = null;
  previousFocus?.focus();
  previousFocus = null;
}

document.querySelectorAll('[data-modal-target]').forEach(trigger => {
  trigger.addEventListener('click', () => openModal(trigger.dataset.modalTarget, trigger));
});
document.querySelectorAll('[data-modal-close]').forEach(button => button.addEventListener('click', closeModal));
overlay?.addEventListener('click', closeModal);
document.querySelectorAll('.modal').forEach(modal => {
  modal.addEventListener('click', event => {
    if (event.target === modal) closeModal();
  });
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (activeModal) closeModal();
    else if (nav?.classList.contains('open')) {
      setNavigation(false);
      navToggle?.focus();
    }
  }
  if (event.key !== 'Tab' || !activeModal) return;
  const focusable = [...activeModal.querySelectorAll('a[href], button:not([disabled]), [tabindex="0"]')];
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last?.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first?.focus();
  }
});
