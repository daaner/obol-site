import { autonyms, esc, fmt, layout, money, number } from './layout.js';
import { coin } from './owl.js';
import { examples } from './currency.js';

export const playUrl = 'https://play.google.com/store/apps/details?id=com.daan.obol';
// Section labels. Greek numerals are kept for the first-steps list only.
const num = (numeral, label) => esc(label);

const tabIcons = {
  demo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 10h18M8 15h3"/></svg>',
  features: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg>',
  faq: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5M12 17h.01"/></svg>',
  install: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>',
};

export default function index(ctx) {
  const { t, lang, languages } = ctx;
  const ex = examples(t.currencies);
  const m = (amount, currency = ex.main) => money(lang, amount, currency);
  const [rent, groceries, salary] = ex.demo.rows[ex.main].map(([, amount]) => amount);
  const expenses = rent + groceries;
  const d = t.demo;
  const [f1, f2, f3, f4] = t.features.items;
  const groups = t.groups.map(group => `<span>${esc(group)}</span>`).join('');

  const nav = `<nav aria-label="${esc(t.ui.navLabel)}">
      <a href="#demo">${esc(t.ui.nav.demo)}</a><a href="#features">${esc(t.ui.nav.features)}</a><a href="#faq">${esc(t.ui.nav.faq)}</a><a href="#install">${esc(t.ui.nav.install)}</a>
    </nav>`;

  // Strings for the interactive demo, read by src/LedgerDemo.jsx.
  const demoStrings = JSON.stringify({ ...d.app, currencies: ex.demo.currencies, amounts: ex.demo.rows }).replace(/</g, '\\u003c');

  const body = `  <main id="main">
    <section class="hero wrap" aria-labelledby="hero-title">
      <div class="hero-copy">
        <span class="eyebrow reveal">${esc(t.hero.eyebrow)}</span>
        <p class="etym reveal"><span lang="grc">ὀβολός</span> ${esc(t.hero.etym)}</p>
        <h1 id="hero-title" class="split">
          <span class="word">${esc(t.hero.titleA)}</span>
          <span class="word">${esc(t.hero.titleB)}<span class="dot">.</span></span>
        </h1>
        <p class="reveal" style="--d: .35s">${esc(t.hero.text)}</p>
        <div class="hero-actions reveal" style="--d: .5s">
          <a class="button" href="#demo">${esc(t.hero.demoCta)}</a>
          <a class="text-link" href="${playUrl}">${esc(t.hero.installCta)}</a>
        </div>
        <div class="release reveal" style="--d: .6s">${esc(t.hero.release)}</div>
      </div>

      <div class="stage-wrap reveal" style="--d: .25s">
        ${coin('hero-coin')}
        <div class="stage tilt" id="demo">
          <div class="stage-meta"><span><i aria-hidden="true"></i> ${esc(d.meta)}</span><span>${esc(d.month)}</span></div>
          <div id="ledger-demo" data-ui>
            <div class="demo-sheet">
              <div class="demo-header"><h2>${esc(d.app.title)}</h2><span>${ex.main}</span></div>
              <div class="demo-summary"><div><span>${esc(d.app.income)}</span><strong>${m(salary)}</strong></div><div><span>${esc(d.app.expenses)}</span><strong>${m(expenses)}</strong></div></div>
              <p>${esc(d.app.upcoming)} · ${esc(d.app.rows.rent)} · ${m(rent)}</p>
              <p>${esc(d.app.done)} · ${esc(d.app.rows.groceries)} · ${m(groceries)}</p>
            </div>
          </div>
          <script type="application/json" id="ledger-demo-strings">${demoStrings}</script>
          <p class="stage-caption">${esc(d.caption)}</p>
        </div>
        <span class="sticker" aria-hidden="true">${esc(d.sticker)}</span>
      </div>
    </section>

    <section class="marquee-band" aria-label="${esc(t.groupsLabel)}">
      <div class="marquee" aria-hidden="true">
        <div class="marquee-track">${groups}</div>
        <div class="marquee-track" aria-hidden="true">${groups}</div>
      </div>
      <p class="sr-only">${esc(t.groupsLabel)}: ${esc(t.groups.join(', '))}.</p>
    </section>

    <section class="features wrap" id="features" aria-labelledby="features-title">
      <div class="section-intro">
        <span class="section-num reveal">${num('Α', t.features.num)}</span>
        <h2 id="features-title" class="reveal">${esc(t.features.title)}</h2>
        <p class="reveal">${esc(t.features.intro)}</p>
      </div>

      <article class="feature">
        <div class="specimen payment-specimen reveal" aria-label="${esc(f1.label)}">
          <div class="specimen-title">${esc(f1.specimen)}</div>
          <div class="specimen-row"><span>${esc(f1.item)}<small>${esc(f1.rows[0])}</small></span><b>${m(ex.rent.before)}</b></div>
          <div class="specimen-row chosen"><span>${esc(f1.item)}<small>${esc(f1.rows[1])}</small></span><b>${m(ex.rent.after)}</b></div>
          <div class="specimen-row"><span>${esc(f1.item)}<small>${esc(f1.rows[2])}</small></span><b>${m(ex.rent.after)}</b></div>
        </div>
        <div class="feature-copy reveal">
          <span class="chip">${esc(f1.chip)}</span>
          <h3>${esc(f1.title)}</h3>
          ${f1.text.map(p => `<p>${esc(p)}</p>`).join('\n          ')}
        </div>
      </article>

      <article class="feature">
        <div class="specimen currency-specimen reveal" aria-label="${esc(fmt(f2.label, Object.fromEntries(ex.spending.map(([code, amount], i) => ['abc'[i], m(amount, code)]))))}">
          <div class="specimen-title">${esc(f2.specimen)}</div>
          ${ex.spending.map(([code, amount]) => `<div class="currency-line"><span>${code}</span><strong>${number(lang, amount, 2)}</strong></div>`).join('\n          ')}
          <div class="specimen-foot">${esc(f2.foot)}</div>
        </div>
        <div class="feature-copy reveal">
          <span class="chip">${esc(f2.chip)}</span>
          <h3>${esc(f2.title)}</h3>
          ${f2.text.map(p => `<p>${esc(p)}</p>`).join('\n          ')}
        </div>
      </article>

      <article class="feature">
        <div class="specimen stats-specimen reveal" aria-label="${esc(fmt(f3.label, { before: m(ex.months.before), after: m(ex.months.after), diff: m(ex.months.diff) }))}">
          <div class="specimen-title">${esc(fmt(f3.specimen, { currency: ex.main }))}</div>
          <div class="chart-row"><span>${esc(t.months.oct)}</span><b>${m(ex.months.before)}</b><i style="--bar:100%"></i></div>
          <div class="chart-row current"><span>${esc(t.months.nov)}</span><b>${m(ex.months.after)}</b><i style="--bar:${(ex.months.after / ex.months.before * 100).toFixed(1)}%"></i></div>
          <div class="specimen-foot">${esc(fmt(f3.foot, { diff: m(ex.months.diff) }))}</div>
        </div>
        <div class="feature-copy reveal">
          <span class="chip">${esc(f3.chip)}</span>
          <h3>${esc(f3.title)}</h3>
          ${f3.text.map(p => `<p>${esc(p)}</p>`).join('\n          ')}
        </div>
      </article>

      <article class="feature">
        <div class="specimen history-specimen reveal" aria-label="${esc(fmt(f4.label, { before: m(ex.rent.before), after: m(ex.rent.after) }))}">
          <div class="specimen-title">${esc(f4.specimen)}</div>
          <ol class="timeline">
            <li><b>${esc(fmt(f4.amount, { amount: m(ex.rent.before) }))}</b><small>${esc(f4.created)}</small></li>
            <li class="edit"><b>${m(ex.rent.before)} → ${m(ex.rent.after)}</b><small>${esc(f4.edited)}</small></li>
            <li><b>${esc(fmt(f4.amount, { amount: m(ex.rent.after) }))}</b><small>${esc(f4.applies)}</small></li>
          </ol>
        </div>
        <div class="feature-copy reveal">
          <span class="chip">${esc(f4.chip)}</span>
          <h3>${esc(f4.title)}</h3>
          ${f4.text.map(p => `<p>${esc(p)}</p>`).join('\n          ')}
        </div>
      </article>
    </section>

    <section class="languages" aria-labelledby="lang-title">
      <div class="wrap languages-inner">
        <div class="reveal">
          <span class="section-num">${num('Β', t.languages.num)}</span>
          <h2 id="lang-title">${esc(t.languages.title)}</h2>
          <p>${esc(t.languages.text)}</p>
        </div>
        <ul class="lang-cloud reveal" aria-label="${esc(t.languages.listLabel)}">
          ${languages.map(code => `<li lang="${code}">${autonyms[code]}</li>`).join('')}
        </ul>
      </div>
    </section>

    <section class="principles" aria-label="${esc(t.principles.label)}">
      <div class="wrap principle-inner">
        ${t.principles.items.map(item => `<span>${coin()} ${esc(item)}</span>`).join('\n        ')}
      </div>
    </section>

    <section class="start" aria-labelledby="start-title">
      <div class="wrap start-inner">
        <div class="reveal">
          <span class="section-num">${num('Γ', t.start.num)}</span>
          <h2 id="start-title">${esc(t.start.title)}</h2>
          <p>${esc(t.start.text)}</p>
        </div>
        <ol class="start-list">
          ${t.start.steps.map(([title, text]) => `<li class="reveal"><strong>${esc(title)}</strong><span>${esc(text)}</span></li>`).join('\n          ')}
        </ol>
      </div>
    </section>

    <section class="faq wrap" id="faq" aria-labelledby="faq-title">
      <div class="reveal">
        <span class="section-num">${num('Δ', t.faq.num)}</span>
        <h2 id="faq-title">${esc(t.faq.title)}</h2>
      </div>
      <div class="faq-list reveal">
        ${t.faq.items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join('\n        ')}
        <details id="feedback">
          <summary>${esc(t.faq.feedback.question)}</summary>
          <p><a href="https://github.com/daaner/idee/issues">${esc(t.faq.feedback.github)}</a><span id="feedback-email-option" hidden> ${esc(t.faq.feedback.email)}</span>.</p>
          <form class="feedback-form" id="feedback-form" hidden data-subject="${esc(t.faq.feedback.subject)}" data-empty="${esc(t.faq.feedback.empty)}">
            <label for="feedback-message">${esc(t.faq.feedback.label)}</label>
            <textarea id="feedback-message" required rows="3" maxlength="1800"></textarea>
            <button class="button" type="submit">${esc(t.faq.feedback.button)}</button>
          </form>
        </details>
      </div>
    </section>

    <section class="install" id="install" aria-labelledby="install-title">
      <div class="wrap install-inner">
        <div class="reveal">
          <span class="section-num light">${num('Ε', t.install.num)}</span>
          <h2 id="install-title">${esc(t.install.titleA)}<br>${esc(t.install.titleB)}<span>.</span></h2>
          <p>${esc(t.install.text)}</p>
          <a class="button light" href="${playUrl}">${esc(t.install.button)}</a>
          <p class="availability">${esc(t.install.availability)}</p>
        </div>
        <div class="install-coin reveal">
          ${coin('big-coin')}
          <ul class="install-facts">
            ${t.install.facts.map(fact => `<li>${esc(fact)}</li>`).join('\n            ')}
          </ul>
        </div>
      </div>
    </section>
  </main>`;

  const after = `
  <nav class="tabbar" aria-label="${esc(t.ui.tabsLabel)}">
    ${['demo', 'features', 'faq', 'install'].map(key => `<a href="#${key}">${tabIcons[key]}${esc(t.ui.tabs[key])}</a>`).join('\n    ')}
  </nav>`;

  return layout(ctx, { title: t.meta.title, description: t.meta.description, ogTitle: t.meta.ogTitle, ogDescription: t.meta.ogDescription, nav, body, after });
}
