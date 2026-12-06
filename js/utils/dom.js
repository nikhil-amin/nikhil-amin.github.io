/**
 * Small DOM helpers — no dependencies.
 */

export const qs = (selector, root = document) => root.querySelector(selector);
export const qsa = (selector, root = document) => Array.from(root.querySelectorAll(selector));

/**
 * Create an element safely (text is never parsed as HTML).
 *
 *   el('a', { class: 'link', href: url, text: 'Read' })
 *   el('li', {}, el('span', { text: 'A' }), ' plain text')
 *
 * Special attrs: `class`, `text`, `dataset` (object), `on` (event map).
 * Boolean `true` sets an empty attribute; `false`/`null`/`undefined` skip it.
 */
export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);

  for (const [key, value] of Object.entries(attrs)) {
    if (value === false || value === null || value === undefined) continue;

    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key === 'dataset') Object.assign(node.dataset, value);
    else if (key === 'on') {
      for (const [event, handler] of Object.entries(value)) node.addEventListener(event, handler);
    } else node.setAttribute(key, value === true ? '' : String(value));
  }

  for (const child of children.flat()) {
    if (child === null || child === undefined || child === false) continue;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }

  return node;
}

/** Inline SVG icon from the sprite in index.html. */
export function icon(name, className = 'icon') {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('class', className);
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const use = document.createElementNS(ns, 'use');
  use.setAttribute('href', `#i-${name}`);
  svg.append(use);
  return svg;
}

/** "2025-05-22" → "22 May 2025" (parsed as a local date, so no timezone drift). */
export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).replace('Sept', 'Sep'); // keep every month to 3 letters
}

export const pad = (n, width = 2) => String(n).padStart(width, '0');

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Announce a message to screen readers via a shared polite live region. */
export function announce(message) {
  const region = document.getElementById('sr-announcer');
  if (!region) return;
  region.textContent = '';
  // Next frame so repeated identical messages are still announced.
  requestAnimationFrame(() => { region.textContent = message; });
}
