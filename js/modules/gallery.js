/**
 * Artworks gallery:
 *  - masonry of uncropped artworks at their natural proportions
 *    (1 column on phones, 2 on tablets, 3 on desktop)
 *  - items are placed into the currently shortest column, so "Show more"
 *    appends without reshuffling anything already on screen
 *  - responsive, contrast-enhanced ImageKit images, lazy-loaded, with space
 *    reserved up front (no layout shift)
 *  - <dialog> lightbox with prev/next, keyboard + swipe support
 */
import { qs, el, announce } from '../utils/dom.js';
import { ikWidth, ikSrcset } from '../utils/imagekit.js';
import { artworks } from '../data/artworks.js';

// Auto-contrast lifts faded pencil work photographed on paper.
const THUMB_TR = 'f-auto,q-80,e-contrast';
const FULL_TR = 'f-auto,q-85,e-contrast';
const THUMB_WIDTHS = [400, 600, 800, 1000];
const THUMB_SIZES = '(min-width: 75em) 23rem, (min-width: 56.25em) 30vw, (min-width: 37.5em) 46vw, 92vw';

const BREAKPOINTS = [
  { query: window.matchMedia('(min-width: 56.25em)'), cols: 3 },
  { query: window.matchMedia('(min-width: 37.5em)'), cols: 2 },
];
const columnCount = () => BREAKPOINTS.find((b) => b.query.matches)?.cols ?? 1;
// 8 per batch on phones/tablets (1–2 columns), 12 on desktop (3 columns).
const pageSize = () => Math.max(8, columnCount() * 4);

const total = artworks.length;

export function initGallery() {
  const root = qs('#artwork-gallery');
  const moreBtn = qs('#artwork-more');
  const status = qs('#artwork-status');
  if (!root || !moreBtn) return;

  let shown = 0;
  let columns = [];
  let heights = [];
  const items = []; // rendered tiles, in data order

  const lightbox = createLightbox(qs('#lightbox'), (index) =>
    root.querySelector(`[data-index="${index}"]`)
  );

  function buildColumns() {
    const count = columnCount();
    columns = Array.from({ length: count }, () => el('div', { class: 'gallery__col' }));
    heights = new Array(count).fill(0);
    root.style.setProperty('--cols', count);
    root.replaceChildren(...columns);
  }

  function place(tile, art) {
    const target = heights.indexOf(Math.min(...heights));
    columns[target].append(tile);
    heights[target] += art.h / art.w;
  }

  function tile(art, index) {
    return el('button', {
      type: 'button',
      class: 'art',
      'aria-label': `Open artwork ${index + 1} of ${total}`,
      dataset: { index },
      style: `--ratio: ${art.w} / ${art.h}`,
    },
      el('img', {
        src: ikWidth(art.url, 800, THUMB_TR),
        srcset: ikSrcset(art.url, THUMB_WIDTHS, THUMB_TR),
        sizes: THUMB_SIZES,
        alt: '', // the button label describes it
        width: art.w * 4,
        height: art.h * 4,
        // The first row is likely on screen soon after the section; load it eagerly.
        loading: index < 3 ? 'eager' : 'lazy',
        decoding: 'async',
      })
    );
  }

  function updateMore() {
    const remaining = total - shown;
    moreBtn.hidden = remaining <= 0;
    const remainingEl = moreBtn.querySelector('[data-remaining]');
    if (remainingEl) remainingEl.textContent = Math.min(remaining, pageSize());
  }

  function renderNext({ silent = false } = {}) {
    const start = shown;
    const next = artworks.slice(start, start + pageSize());
    next.forEach((art, i) => {
      const node = tile(art, start + i);
      items.push(node);
      place(node, art);
    });
    shown += next.length;
    updateMore();

    const msg = `Showing ${shown} of ${total} artworks`;
    if (status) status.textContent = msg;
    if (!silent) announce(msg);
    return start;
  }

  // Re-flow already-rendered tiles when the column count changes.
  function reflow() {
    if (columns.length === columnCount()) return;
    const focused = document.activeElement;
    buildColumns();
    items.forEach((node) => place(node, artworks[Number(node.dataset.index)]));
    if (items.includes(focused)) focused.focus({ preventScroll: true });
    updateMore();
  }
  BREAKPOINTS.forEach((b) => b.query.addEventListener('change', reflow));

  moreBtn.addEventListener('click', () => {
    const firstNew = renderNext();
    root.querySelector(`[data-index="${firstNew}"]`)?.focus();
  });

  root.addEventListener('click', (e) => {
    const btn = e.target.closest('.art');
    if (btn) lightbox.open(Number(btn.dataset.index), btn);
  });

  buildColumns();
  renderNext({ silent: true });
}

/**
 * Lightbox built on the native <dialog> element (focus trapping, Esc to close
 * and inert background come for free). Falls back to opening the original.
 */
function createLightbox(dialog, findTrigger) {
  if (!dialog || typeof dialog.showModal !== 'function') {
    return { open: (index) => window.open(artworks[index].url, '_blank', 'noopener') };
  }

  const img = qs('.lightbox__img', dialog);
  const original = qs('.lightbox__original', dialog);
  const count = qs('.lightbox__count', dialog);
  let current = 0;
  let opener = null;

  function show(index) {
    current = (index + total) % total;
    const art = artworks[current];

    img.removeAttribute('src');
    img.width = art.w * 4;
    img.height = art.h * 4;
    img.srcset = ikSrcset(art.url, [800, 1200, 1600, 2000], FULL_TR);
    img.sizes = '(min-width: 56.25em) 80vw, 96vw';
    img.src = ikWidth(art.url, 1200, FULL_TR);
    img.alt = `Artwork ${current + 1} of ${total} by Nikhil Amin`;
    original.href = art.url;
    count.textContent = `${current + 1} / ${total}`;

    // Warm the cache for neighbours so prev/next feel instant.
    [current - 1, current + 1].forEach((n) => {
      new Image().src = ikWidth(artworks[(n + total) % total].url, 1200, FULL_TR);
    });
  }

  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('lightbox-open');
    // Return focus to the artwork now shown (if rendered), else to the opener.
    (findTrigger(current) || opener)?.focus();
  });

  qs('[data-lb-prev]', dialog).addEventListener('click', () => show(current - 1));
  qs('[data-lb-next]', dialog).addEventListener('click', () => show(current + 1));
  qs('[data-lb-close]', dialog).addEventListener('click', () => dialog.close());

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
  });

  // Clicking the backdrop area (outside the image and controls) closes.
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog || e.target.classList.contains('lightbox__figure')) dialog.close();
  });

  let touchX = null;
  dialog.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  dialog.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  return {
    open(index, trigger) {
      opener = trigger;
      show(index);
      dialog.showModal();
      document.documentElement.classList.add('lightbox-open');
    },
  };
}
