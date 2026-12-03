import { esc, layout } from './layout.js';

// Section bodies are trusted HTML from the locale files.
export default function privacy(ctx) {
  const p = ctx.t.privacy;
  const body = `  <main id="main" class="legal wrap">
    <span class="section-num">${esc(p.eyebrow)}</span>
    <h1>${esc(p.title)}</h1>
    <p class="legal-date">${esc(p.date)}</p>
    <p>${p.intro}</p>
${p.sections.map(([heading, html]) => `
    <h2>${esc(heading)}</h2>
    ${html}`).join('\n')}

    <h2>${esc(p.contactTitle)}</h2>
    <p>${p.contact}<span id="privacy-email" hidden> ${esc(p.contactEmail)} <a id="privacy-email-link" href="#"></a></span>.</p>
  </main>`;
  return layout(ctx, { title: p.title + ' — Obol', description: p.description, body });
}
