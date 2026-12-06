/**
 * Company marks: <img class="company-mark__logo"> inside .company-mark.
 * If the SVG is missing or fails to load, show the typographic fallback
 * (the monogram text already in the markup) instead of a broken image.
 */
import { qsa } from '../utils/dom.js';

export function initLogos() {
  qsa('.company-mark__logo').forEach((img) => {
    const mark = img.closest('.company-mark');
    const fail = () => mark?.classList.add('company-mark--fallback');

    // The error may already have fired before this module ran.
    if (img.complete && img.naturalWidth === 0) fail();
    else img.addEventListener('error', fail, { once: true });
  });
}
