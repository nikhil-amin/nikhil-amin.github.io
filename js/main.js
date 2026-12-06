/**
 * Entry point (loaded as an ES module — no build step needed).
 * Each feature is initialised independently so one failure never
 * takes the rest of the page down.
 */
import { initNav } from './core/nav.js';
import { initMotion } from './core/motion.js';
import { initLogos } from './modules/logos.js';
import { initGallery } from './modules/gallery.js';
import { initWriting } from './modules/writing.js';
import { initCertificates } from './modules/certificates.js';
import { initContact } from './modules/contact.js';
import { initResume } from './modules/resume.js';

/** Fill [data-years-since="2019"] with whole years of experience, e.g. "7+". */
function initYears() {
  const now = new Date().getFullYear();
  document.querySelectorAll('[data-years-since]').forEach((node) => {
    const since = Number(node.dataset.yearsSince);
    if (since) node.textContent = `${now - since}+`;
  });
}

const features = {
  initYears,
  initNav,
  initLogos,
  initGallery,
  initWriting,
  initCertificates,
  initContact,
  initResume,
  initMotion, // last, so it also sees dynamically rendered [data-reveal] nodes
};

for (const [name, init] of Object.entries(features)) {
  try {
    init();
  } catch (error) {
    console.error(`[site] ${name} failed:`, error);
  }
}
