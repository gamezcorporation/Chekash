/* Chekash.com · Script compartido para subpáginas legales v7 */
(() => {
  'use strict';
  const root = document.documentElement;
  const saved = localStorage.getItem('chekash-theme');
  root.dataset.theme = (saved === 'dark' || saved === 'light') ? saved : 'light';

  const themeBtn = document.querySelector('[data-theme-toggle]');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('chekash-theme', root.dataset.theme);
    });
  }

  const navIn = document.querySelector('.nav-in');
  const toggle = document.querySelector('.nav-toggle');
  const panel = document.getElementById('nav-panel');
  const setMenu = open => {
    if (!navIn || !toggle || !panel) return;
    navIn.dataset.open = String(open);
    toggle.setAttribute('aria-expanded', String(open));
    panel.classList.toggle('open', open);
    panel.inert = !open;
  };
  if (toggle && panel) {
    toggle.addEventListener('click', () => setMenu(navIn.dataset.open !== 'true'));
    panel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  }
})();
