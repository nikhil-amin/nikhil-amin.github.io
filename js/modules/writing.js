/**
 * Writing index — filterable list of Medium articles.
 *
 * Any element with [data-writing-filter="<series key>"] (e.g. the Jai Veeru
 * spotlight on the cover) pre-selects that filter when clicked.
 */
import { qs, qsa, el, icon, formatDate, pad, announce } from '../utils/dom.js';
import { blogs, blogSeries } from '../data/blogs.js';

const seriesBy = Object.fromEntries(blogSeries.map((s) => [s.key, s]));

// Stable issue numbers: chapters keep their chapter number, other posts are
// numbered chronologically within their series (so numbers never shift on filter).
const numberFor = new Map();
for (const s of blogSeries) {
  blogs
    .filter((b) => b.series === s.key)
    .sort((a, b) => a.date.localeCompare(b.date))
    .forEach((post, i) => numberFor.set(post, post.chapter ? `Ch. ${pad(post.chapter)}` : `No. ${pad(i + 1)}`));
}

function sortFor(filter) {
  const list = filter === 'all' ? [...blogs] : blogs.filter((b) => b.series === filter);
  // A story series reads best in chapter order; everything else newest first.
  if (filter === 'jai-veeru') return list.sort((a, b) => a.chapter - b.chapter);
  return list.sort((a, b) => b.date.localeCompare(a.date));
}

function entry(post) {
  const series = seriesBy[post.series];
  const number = numberFor.get(post);

  return el('li', { class: 'entry' },
    el('a', {
      class: 'entry__link',
      href: post.url,
      target: '_blank',
      rel: 'noopener',
    },
      el('span', { class: 'entry__num', text: number }),
      el('span', { class: 'entry__body' },
        el('span', { class: 'entry__title', text: post.title }),
        el('span', { class: 'entry__meta' },
          el('span', { class: `tag tag--${post.series}`, text: series.label }),
          el('time', { datetime: post.date, text: formatDate(post.date) }),
          el('span', { class: 'visually-hidden', text: '(opens Medium in a new tab)' })
        )
      ),
      icon('arrow-up-right', 'icon entry__arrow')
    )
  );
}

export function initWriting() {
  const list = qs('#writing-list');
  const bar = qs('#writing-filters');
  if (!list || !bar) return;

  let current = 'all';
  const options = [
    { key: 'all', label: 'All', count: blogs.length },
    ...blogSeries.map((s) => ({ ...s, count: blogs.filter((b) => b.series === s.key).length })),
  ];

  bar.replaceChildren(
    ...options.map((o) =>
      el('button', {
        type: 'button',
        class: 'chip',
        'aria-pressed': String(o.key === current),
        'aria-controls': 'writing-list',
        dataset: { filter: o.key },
      }, o.label, el('span', { class: 'chip__count', text: o.count }))
    )
  );

  function render(filter, { silent = false } = {}) {
    current = filter;
    qsa('button', bar).forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.filter === filter))
    );
    const posts = sortFor(filter);
    list.replaceChildren(...posts.map((p) => entry(p)));
    if (!silent) announce(`${posts.length} articles shown`);
  }

  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-filter]');
    if (btn && btn.dataset.filter !== current) render(btn.dataset.filter);
  });

  // External triggers, e.g. the cover spotlight "See all chapters".
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-writing-filter]');
    if (trigger) render(trigger.dataset.writingFilter, { silent: true });
  });

  render('all', { silent: true });
}
