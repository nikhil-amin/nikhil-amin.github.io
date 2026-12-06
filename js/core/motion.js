/**
 * Reveal-on-scroll for elements with [data-reveal].
 * The hidden starting state lives in CSS and only applies when
 * html.js is set AND the user has not asked for reduced motion,
 * so content is never stuck invisible.
 */
import { qsa, prefersReducedMotion } from '../utils/dom.js';

export function initMotion() {
  const targets = qsa('[data-reveal]');
  if (!targets.length) return;

  const showAll = () => targets.forEach((t) => t.classList.add('is-visible'));

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    showAll();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
  );

  targets.forEach((t) => observer.observe(t));
}
