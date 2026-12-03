import React, { useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, MotionConfig, motion, useIsPresent, useReducedMotion } from 'motion/react';

const details = { bill: ['card', 'monthly'], expense: ['cash'], income: ['card'] };

function buildExamples(strings) {
  return Object.fromEntries(strings.currencies.map(code => [code, strings.amounts[code].map(([id, amount, kind]) => ({
    id, amount, kind, name: strings.rows[id], detail: details[kind].map(key => strings[key]).join(' · '),
  }))]));
}
const spring = { type: 'spring', duration: 0.38, bounce: 0 };

function Mark({ done }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" width="20" height="20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    {done ? <path d="m5 12 4 4L19 6" /> : <><circle cx="12" cy="12" r="8.5" /><path d="M12 8v4l2 1.5" /></>}
  </svg>;
}

function Entry({ row, format, paid, reduced }) {
  return <motion.li className="demo-row" layoutId={reduced ? undefined : row.id} transition={spring}>
    <span className={row.kind === 'bill' && !paid ? 'entry-mark pending' : 'entry-mark'}><Mark done={row.kind !== 'bill' || paid} /></span>
    <span className="entry-label"><b>{row.name}</b><small>{row.detail}</small></span>
    <strong>{row.kind === 'income' ? '+' : ''}{format.format(row.amount)}</strong>
  </motion.li>;
}

function MonthEntries({ currency, paid, reduced, examples, formats, strings }) {
  const present = useIsPresent();
  const rows = examples[currency];
  const format = formats[currency];
  const bill = rows[0];
  const recorded = paid ? rows : rows.slice(1);
  return <motion.div className="demo-rows" aria-hidden={!present || undefined}
    initial={reduced ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }}
    exit={reduced ? undefined : { opacity: 0, y: -5 }} transition={{ duration: reduced ? 0 : 0.16, ease: 'easeOut' }}>
    <div className="entry-group">
      <h3>{strings.upcoming} <span>{paid ? '0' : '1'}</span></h3>
      <ul>{!paid && <Entry row={bill} format={format} paid={false} reduced={reduced} />}</ul>
      {paid && <p className="demo-empty">{strings.allPaid}</p>}
    </div>
    <div className="entry-group">
      <h3>{strings.done} <span>{recorded.length}</span></h3>
      <ul>{recorded.map(row => <Entry key={row.id} row={row} format={format} paid={paid} reduced={reduced} />)}</ul>
    </div>
  </motion.div>;
}

export default function LedgerDemo({ strings, locale }) {
  const examples = useMemo(() => buildExamples(strings), [strings]);
  const formats = useMemo(() => Object.fromEntries(strings.currencies.map(code => [code,
    new Intl.NumberFormat(locale, { style: 'currency', currency: code, maximumFractionDigits: 0 }),
  ])), [locale, strings]);
  const [currency, setCurrency] = useState(strings.currencies[0]);
  const [payments, setPayments] = useState({});
  const reduced = useReducedMotion();
  const format = formats[currency];
  const rows = examples[currency];
  const paid = Boolean(payments[currency]);
  const expense = rows.filter(row => row.kind !== 'income').reduce((sum, row) => sum + row.amount, 0);
  const income = rows.find(row => row.kind === 'income').amount;

  return <MotionConfig reducedMotion="user">
    <LayoutGroup>
      <div className="demo-sheet">
        <div className="demo-header">
          <h2>{strings.title}</h2>
          <div className="currency-toggle" role="group" aria-label={strings.currencyLabel}>
            {Object.keys(examples).map(code => <button key={code} type="button" aria-pressed={currency === code} onClick={() => setCurrency(code)}>
              {currency === code && <motion.span className="currency-active" layoutId={reduced ? undefined : 'currency-tab'} transition={spring} />}
              <span>{code}</span>
            </button>)}
          </div>
        </div>
        <div className="demo-summary">
          <div><span>{strings.income}</span><strong>{format.format(income)}</strong></div>
          <div><span>{strings.expenses}</span><strong>{format.format(expense)}</strong></div>
        </div>
        <div className="demo-activity">
          {reduced ? <MonthEntries currency={currency} paid={paid} reduced examples={examples} formats={formats} strings={strings} /> :
            <AnimatePresence mode="wait" initial={false}>
              <MonthEntries key={currency} currency={currency} paid={paid} reduced={false} examples={examples} formats={formats} strings={strings} />
            </AnimatePresence>}
        </div>
        <button type="button" className="payment-toggle" onClick={() => setPayments(value => ({ ...value, [currency]: !value[currency] }))}>
          <Mark done={paid} /> {paid ? strings.unmarkPaid : strings.markPaid}
        </button>
        <span className="sr-only" role="status">{currency}. {paid ? strings.paidStatus : strings.pendingStatus}. {strings.expenses}: {format.format(expense)}.</span>
      </div>
    </LayoutGroup>
  </MotionConfig>;
}
