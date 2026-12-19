/**
 * Writing — one card per Medium series, with the full filterable list of
 * articles folded away behind a "Browse all" button.
 *
 * Any element with [data-writing-filter="<series key>"] opens the list with
 * that filter selected.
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

// Card preview: a story series starts at chapter 1, anything else shows its newest posts.
function previewFor(series) {
  return sortFor(series.key).slice(0, 3);
}

function seriesCard(series) {
  const posts = blogs.filter((b) => b.series === series.key);
  const preview = previewFor(series);
  const first = preview[0];
  const story = series.key === 'jai-veeru';

  return el('li', { class: `series-card series-card--${series.key}`, dataset: { reveal: '' } },
    el('p', { class: 'series-card__meta mono', text: `Series · ${posts.length} ${series.unit}` }),
    el('h3', { class: 'series-card__title', text: series.label }),
    el('p', { class: 'series-card__dek', text: series.dek }),
    el('ol', { class: 'series-card__list', 'aria-label': story ? 'First chapters' : 'Latest articles' },
      ...preview.map((post) =>
        el('li', {},
          el('a', { href: post.url, target: '_blank', rel: 'noopener' },
            el('span', { class: 'series-card__num', text: numberFor.get(post) }),
            el('span', { class: 'series-card__name', text: story ? post.title.split(' — ')[0] : post.title }),
            el('span', { class: 'visually-hidden', text: '(opens Medium in a new tab)' })
          )
        )
      )
    ),
    el('div', { class: 'series-card__actions' },
      el('a', { class: 'btn btn--small btn--primary', href: first.url, target: '_blank', rel: 'noopener' },
        story ? 'Start at Chapter 1' : 'Read the latest',
        el('span', { class: 'visually-hidden', text: ' (opens Medium in a new tab)' }),
        icon('arrow-up-right')
      ),
      el('button', { class: 'btn btn--small', type: 'button', dataset: { writingFilter: series.key } },
        `All ${posts.length} ${series.unit}`)
    )
  );
}

export function initWriting() {
  const list = qs('#writing-list');
  const bar = qs('#writing-filters');
  const cards = qs('#writing-series');
  const toggle = qs('#writing-toggle');
  const archive = qs('#writing-archive');
  if (!list || !bar) return;

  if (cards) cards.replaceChildren(...blogSeries.map(seriesCard));

  const label = toggle && qs('[data-toggle-label]', toggle);
  const closedLabel = `Browse all ${blogs.length} articles`;

  const setOpen = (open) => {
    if (!toggle || !archive) return;
    archive.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.classList.toggle('is-open', open);
    if (label) label.textContent = open ? 'Hide the article list' : closedLabel;
  };

  if (toggle && archive) {
    setOpen(false);
    toggle.hidden = false;
    toggle.addEventListener('click', () => setOpen(archive.hidden));
  }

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

  // Triggers such as a series card's "All 16 chapters": open the list, filtered.
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-writing-filter]');
    if (!trigger) return;
    render(trigger.dataset.writingFilter);
    setOpen(true);
    (archive || list).scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  render('all', { silent: true });
}
