/**
 * Certificates — a sheet of "stamps", each showing the official badge artwork
 * (or a numbered seal when there is none).
 * Newest first; any undated entry is listed ahead of the dated ones.
 */
import { qs, el, icon, formatDate, pad } from '../utils/dom.js';
import { certificates, credlyBadgeUrl } from '../data/certificates.js';

const KIND_LABEL = { certification: 'Certification', programme: 'Programme', badge: 'Skill badge' };
const BADGE_DIR = 'assets/badges/';

function byNewest(a, b) {
  if (!a.issueDate || !b.issueDate) return (a.issueDate ? 1 : 0) - (b.issueDate ? 1 : 0);
  return b.issueDate.localeCompare(a.issueDate);
}

function media(cert, number) {
  if (cert.image) {
    const { src, w, h } = cert.image;
    return el('div', { class: `badge__media${w > h ? ' badge__media--wide' : ''}` },
      el('img', {
        src: BADGE_DIR + src,
        alt: `${cert.issuer} ${cert.title} badge`,
        width: w,
        height: h,
        loading: 'lazy',
        decoding: 'async',
      })
    );
  }
  return el('div', { class: 'badge__seal', 'aria-hidden': 'true' },
    el('span', { class: 'badge__seal-no', text: pad(number) }),
    el('span', { class: 'badge__seal-label', text: KIND_LABEL[cert.kind] || KIND_LABEL.badge })
  );
}

/** Skill badges earned within a programme, each with its own Credly link. */
function includedBadges(cert) {
  if (!cert.includes?.length) return null;
  return el('div', { class: 'badge__includes' },
    el('p', { class: 'badge__includes-label', text: `Includes ${cert.includes.length} skill badges` }),
    el('ul', { class: 'badge__includes-list' },
      ...cert.includes.map((b) =>
        el('li', {},
          el('a', { href: credlyBadgeUrl(b.credly), target: '_blank', rel: 'noopener' },
            b.title,
            el('span', { class: 'visually-hidden', text: ' (verify on Credly, opens in a new tab)' }),
            icon('arrow-up-right')
          )
        )
      )
    )
  );
}

export function initCertificates() {
  const root = qs('#certificates-list');
  if (!root) return;

  const sorted = [...certificates].sort(byNewest);

  root.replaceChildren(
    ...sorted.map((cert, i) => {
      // A programme with included skill badges gets a wide card: its details
      // on one side and the included badges on the other (see .badge--wide).
      const included = includedBadges(cert);
      return el('li', { class: included ? 'badge badge--wide' : 'badge' },
        el('div', { class: 'badge__main' },
          media(cert, sorted.length - i),
          el('p', { class: 'badge__issuer' },
            cert.issuer,
            el('span', { class: 'badge__kind', text: ` · ${KIND_LABEL[cert.kind] || KIND_LABEL.badge}` })
          ),
          el('h3', { class: 'badge__title', text: cert.title }),
          cert.issueDate
            ? el('p', { class: 'badge__date' },
                'Issued ', el('time', { datetime: cert.issueDate, text: formatDate(cert.issueDate) }))
            : null,
          cert.credentialId
            ? el('p', { class: 'badge__date badge__id' }, 'Credential ID ', el('span', { text: cert.credentialId }))
            : null,
          el('p', { class: 'badge__desc', text: cert.description }),
          cert.credly
            ? el('a', {
                class: 'link-arrow badge__link',
                href: credlyBadgeUrl(cert.credly),
                target: '_blank',
                rel: 'noopener',
              },
                'Verify on Credly',
                el('span', { class: 'visually-hidden', text: `: ${cert.title} (opens in a new tab)` }),
                icon('arrow-up-right')
              )
            : null
        ),
        included
      );
    })
  );
}
