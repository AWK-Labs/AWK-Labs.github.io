(() => {
  'use strict';
  const root = document.documentElement;
  const nav = document.getElementById('primary-navigation');
  const navToggle = document.querySelector('.nav-toggle');
  const themeToggle = document.querySelector('.theme-toggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  let savedChoice = null;
  try { savedChoice = localStorage.getItem('ak-theme'); } catch (_) {}

  function setTheme(theme, save = false) {
    root.dataset.theme = theme;
    const isDark = theme === 'dark';
    themeToggle?.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    themeToggle?.setAttribute('aria-pressed', String(isDark));
    themeMeta?.setAttribute('content', isDark ? '#12252c' : '#f7f6f2');
    if (save) {
      savedChoice = theme;
      try { localStorage.setItem('ak-theme', theme); } catch (_) {}
    }
  }

  function closeNav(returnFocus = false) {
    nav?.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
    navToggle?.setAttribute('aria-label', 'Open navigation');
    if (returnFocus) navToggle?.focus();
  }

  function openNav() {
    nav?.classList.add('open');
    navToggle?.setAttribute('aria-expanded', 'true');
    navToggle?.setAttribute('aria-label', 'Close navigation');
  }

  themeToggle?.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true));
  media.addEventListener?.('change', event => {
    if (savedChoice !== 'dark' && savedChoice !== 'light') setTheme(event.matches ? 'dark' : 'light');
  });
  setTheme(savedChoice === 'light' || savedChoice === 'dark' ? savedChoice : media.matches ? 'dark' : 'light');

  navToggle?.addEventListener('click', () => nav?.classList.contains('open') ? closeNav() : openNav());
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeNav()));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav?.classList.contains('open')) closeNav(true);
  });
  document.addEventListener('pointerdown', event => {
    if (nav?.classList.contains('open') && !nav.contains(event.target) && !navToggle?.contains(event.target)) closeNav();
  });
  const mobileQuery = window.matchMedia('(max-width: 820px)');
  mobileQuery.addEventListener?.('change', event => { if (!event.matches) closeNav(); });

  root.classList.add('js-enabled');

  // Highlight the current section without intercepting links or controlling scroll.
  if ('IntersectionObserver' in window && nav) {
    const menuLinks = Array.from(nav.querySelectorAll('a[href^="#"]'));
    const sections = menuLinks.map(a => document.querySelector(a.hash)).filter(Boolean);
    let visible = new Set();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      const current = sections.find(section => visible.has(section));
      for (const link of menuLinks) {
        if (current && link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }, { rootMargin: '-25% 0px -50% 0px' });
    sections.forEach(section => observer.observe(section));
  }
})();
