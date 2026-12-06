/**
 * Site navigation:
 *  - mobile menu disclosure (button + full-screen panel)
 *  - scroll-spy that marks the current section with aria-current
 */
import { qs, qsa } from '../utils/dom.js';

const DESKTOP = window.matchMedia('(min-width: 56.25em)'); // 900px

export function initNav() {
  const toggle = qs('[data-nav-toggle]');
  const nav = qs('#site-nav');
  if (!toggle || !nav) return;

  const root = document.documentElement;
  const links = qsa('a[href^="#"]', nav);

  const setOpen = (open, { restoreFocus = true } = {}) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    root.classList.toggle('nav-open', open);
    if (open) links[0]?.focus();
    else if (restoreFocus) toggle.focus();
  };

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  // Close after choosing a destination (let the anchor jump happen first).
  links.forEach((link) =>
    link.addEventListener('click', () => {
      if (isOpen()) setOpen(false, { restoreFocus: false });
    })
  );

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) setOpen(false);
  });

  // Keep focus inside the open mobile menu.
  nav.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !isOpen()) return;
    const focusables = [toggle, ...links];
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  toggle.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && e.shiftKey && isOpen()) { e.preventDefault(); links[links.length - 1].focus(); }
  });

  DESKTOP.addEventListener('change', (e) => {
    if (e.matches && isOpen()) setOpen(false, { restoreFocus: false });
  });

  initScrollSpy(links);
}

function initScrollSpy(links) {
  if (!('IntersectionObserver' in window)) return;

  const byId = new Map(
    links.map((link) => [link.getAttribute('href').slice(1), link])
  );
  const sections = [...byId.keys()]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const setCurrent = (id) => {
    links.forEach((link) => link.removeAttribute('aria-current'));
    byId.get(id)?.setAttribute('aria-current', 'location');
  };

  // A section is "current" when it crosses a thin band ~40% down the viewport.
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setCurrent(entry.target.id);
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach((section) => observer.observe(section));

  // Above the first tracked section (hero), clear the highlight.
  const hero = document.getElementById('home');
  if (hero) {
    new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setCurrent(null); },
      { rootMargin: '-40% 0px -55% 0px' }
    ).observe(hero);
  }
}
