// Example amounts for each locale's currencies.
// Base amounts are in euros and are converted with rough rates, then rounded to tidy numbers.

const perEuro = {
  EUR: 1, USD: 1.1, GBP: 0.85, CHF: 0.95, PLN: 4.3, CZK: 25, HUF: 400, RON: 5,
  RUB: 100, UAH: 45, ALL: 100, TRY: 38,
};

// Keeps three significant digits for large amounts and rounds smaller ones to 5.
function tidy(value) {
  if (value < 100) return Math.round(value);
  if (value < 1000) return Math.round(value / 5) * 5;
  const step = 10 ** (Math.floor(Math.log10(value)) - 2);
  return Math.round(value / step) * step;
}

export function convert(euros, currency) {
  const rate = perEuro[currency];
  if (!rate) throw new Error('No example rate for ' + currency);
  return rate === 1 ? euros : tidy(euros * rate);
}

// Amounts used by the page for the locale's [main, second, third] currencies.
export function examples([main, second, third]) {
  const m = euros => convert(euros, main);
  const before = m(892);
  const after = m(827);
  return {
    main,
    demo: {
      currencies: [main, second],
      rows: {
        [main]: [['rent', m(780), 'bill'], ['groceries', m(47), 'expense'], ['salary', m(2350), 'income']],
        [second]: [['phone', convert(13, second), 'bill'], ['ride', convert(9, second), 'expense'], ['work', convert(145, second), 'income']],
      },
    },
    spending: [[main, after], [second, convert(21, second)], [third, convert(48, third)]],
    months: { before, after, diff: before - after },
    rent: { before: m(740), after: m(780) },
  };
}
