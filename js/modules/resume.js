/**
 * Résumé download links ([data-resume]).
 * The download itself is plain HTML (<a download>), so it works without JS.
 * This only adds feedback, mirroring the "Copy address" button: the icon
 * briefly turns into a check mark and screen readers hear a confirmation.
 */
import { qsa, announce } from '../utils/dom.js';

export function initResume() {
  qsa('[data-resume]').forEach((link) => {
    const use = link.querySelector('use');
    let timer;

    link.addEventListener('click', () => {
      use?.setAttribute('href', '#i-check');
      announce('Résumé download started');
      clearTimeout(timer);
      timer = setTimeout(() => use?.setAttribute('href', '#i-download'), 2200);
    });
  });
}
