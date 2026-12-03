// Shared page shell and helpers for the localized templates.
import { coin, owlSymbol } from './owl.js';

export const autonyms = {
  en: 'English', ru: 'Русский', uk: 'Українська', de: 'Deutsch', fr: 'Français', cs: 'Čeština', sk: 'Slovenčina',
  bg: 'Български', sq: 'Shqip', es: 'Español', it: 'Italiano', pl: 'Polski', ro: 'Română',
};

export const esc = value => String(value)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Replaces {name} placeholders. Values are inserted as they are.
export const fmt = (text, values) => text.replace(/\{(\w+)\}/g, (match, key) => (key in values ? values[key] : match));

export function money(lang, amount, currency, decimals = 0) {
  return new Intl.NumberFormat(lang, { style: 'currency', currency, minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(amount);
}

export function number(lang, amount, decimals = 0) {
  return new Intl.NumberFormat(lang, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(amount);
}

const sun = '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const moon = '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
const globe = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/></svg>';

function languageMenu({ t, lang, alternates }) {
  const items = alternates.map(({ lang: other, href }) => other === lang
    ? `<li aria-current="true"><span>${autonyms[other]} <span class="code">${other.toUpperCase()}</span></span></li>`
    : `<li><a href="${href}" hreflang="${other}" lang="${other}" data-lang="${other}">${autonyms[other]} <span class="code">${other.toUpperCase()}</span></a></li>`);
  return `<details class="lang-switch">
        <summary aria-label="${esc(t.ui.language)}">${globe} ${lang.toUpperCase()}</summary>
        <ul class="lang-menu">
          ${items.join('\n          ')}
        </ul>
      </details>`;
}

// Sends a first-time visitor of the English home page to their browser language.
function languageRedirect(languages, defaultLanguage) {
  const others = JSON.stringify(languages.filter(lang => lang !== defaultLanguage));
  return `<script>
    try {
      if (!localStorage.getItem('obol-lang')) {
        var supported = ${others};
        var wanted = (navigator.languages || [navigator.language]).map(function (l) { return String(l).toLowerCase().split('-')[0]; });
        for (var i = 0; i < wanted.length; i++) {
          if (wanted[i] === '${defaultLanguage}') break;
          if (supported.indexOf(wanted[i]) !== -1) { location.replace('./' + wanted[i] + '/'); break; }
        }
      }
    } catch (e) {}
  </script>`;
}

export function layout(ctx, { title, description, ogTitle, ogDescription, nav = '', body, after = '', data = {} }) {
  const { t, lang, up, alternates, page, languages, defaultLanguage } = ctx;
  const hreflang = alternates.filter(alt => alt.url).map(alt => `<link rel="alternate" hreflang="${alt.lang}" href="${alt.url}">`);
  const fallback = alternates.find(alt => alt.lang === defaultLanguage);
  if (fallback?.url) hreflang.push(`<link rel="alternate" hreflang="x-default" href="${fallback.url}">`);
  const dataAttrs = Object.entries(data).map(([key, value]) => ` data-${key}="${esc(value)}"`).join('');

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f4f0e6">
  <meta name="description" content="${esc(description)}">
  <meta property="og:title" content="${esc(ogTitle ?? title)}">
  <meta property="og:description" content="${esc(ogDescription ?? description)}">
  <meta property="og:locale" content="${lang}">
  <title>${esc(title)}</title>
  ${hreflang.join('\n  ')}
  <link rel="icon" href="${up}obol.svg" type="image/svg+xml">
  ${page === 'index' && lang === defaultLanguage ? languageRedirect(languages, defaultLanguage) : ''}
  <script>
    // Apply the saved theme before first paint to avoid a flash.
    try {
      var savedTheme = localStorage.getItem('obol-theme');
      if (savedTheme === 'light' || savedTheme === 'dark') document.documentElement.dataset.theme = savedTheme;
    } catch (e) {}
  </script>
  <link rel="stylesheet" href="${up}src/style.css">
  <script type="module" src="${up}src/site.js"></script>
</head>
<body${dataAttrs}>
  ${owlSymbol}
  <a class="skip" href="#main">${esc(t.ui.skip)}</a>

  <header class="mast wrap">
    <a class="brand" href="${up}${lang === defaultLanguage ? '' : lang + '/'}" aria-label="${esc(t.ui.home)}">${coin()}Obol</a>
    ${nav}
    <div class="mast-tools">
      <button class="icon-btn" type="button" id="theme-toggle" aria-label="${esc(t.ui.theme)}">
        ${sun}
        ${moon}
      </button>
      ${languageMenu(ctx)}
    </div>
  </header>
  <div class="meander" aria-hidden="true"></div>

${body}

  <div class="meander" aria-hidden="true"></div>
  <footer class="wrap footer">
    <a class="brand" href="./">${coin()}Obol</a>
    <p class="footer-motto" lang="grc">ὀβολός</p>
    <p>${esc(t.footer.idea)} <a href="https://github.com/daaner/idee/issues">${esc(t.footer.discuss)}</a></p>
    <a href="./privacy.html">${esc(t.footer.privacy)}</a>
  </footer>
${after}
</body>
</html>
`;
}
