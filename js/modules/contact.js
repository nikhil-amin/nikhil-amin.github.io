/**
 * Contact section:
 *  - "Copy address" buttons ([data-copy]) with visible + screen-reader feedback
 *  - live local time in Bengaluru ([data-local-time]), so visitors know
 *    whether it's a good moment to call
 */
import { qsa, announce } from '../utils/dom.js';

const TIME_ZONE = 'Asia/Kolkata';

export function initContact() {
  initCopyButtons();
  initLocalTime();
}

async function copyText(text) {
  if (navigator.clipboard?.writeText && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Fallback for older browsers / non-secure contexts.
  const area = Object.assign(document.createElement('textarea'), { value: text, readOnly: true });
  area.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
  document.body.append(area);
  area.select();
  const ok = document.execCommand('copy');
  area.remove();
  if (!ok) throw new Error('copy failed');
}

function initCopyButtons() {
  qsa('[data-copy]').forEach((btn) => {
    const label = btn.querySelector('[data-copy-label]');
    const original = label?.textContent;
    const use = btn.querySelector('use');
    let timer;

    btn.addEventListener('click', async () => {
      try {
        await copyText(btn.dataset.copy);
        btn.dataset.copied = '';
        if (label) label.textContent = 'Copied!';
        use?.setAttribute('href', '#i-check');
        announce(`${btn.dataset.copy} copied to clipboard`);
      } catch {
        // Can't copy: fall back to opening the mail client.
        window.location.href = `mailto:${btn.dataset.copy}`;
        return;
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        delete btn.dataset.copied;
        if (label) label.textContent = original;
        use?.setAttribute('href', '#i-copy');
      }, 2200);
    });
  });
}

function initLocalTime() {
  const nodes = qsa('[data-local-time]');
  if (!nodes.length) return;

  const fmt = new Intl.DateTimeFormat('en-IN', {
    timeZone: TIME_ZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const render = () => {
    const text = `${fmt.format(new Date()).toLowerCase()} there now`;
    nodes.forEach((node) => {
      node.textContent = text;
      node.hidden = false;
    });
  };

  render();
  // Tick on the minute boundary, then every minute.
  setTimeout(() => {
    render();
    setInterval(render, 60_000);
  }, 60_000 - (Date.now() % 60_000));
}
