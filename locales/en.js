export default {
  currencies: ['EUR', 'USD', 'GBP'],
  meta: {
    title: 'Obol — your money, month by month',
    description: 'Obol is a personal money tracker. Income and expenses by month, recurring payments, multiple currencies and cards, edit history.',
    ogTitle: 'Obol — your money, month by month',
    ogDescription: 'Personal income and expense tracking: recurring payments, multiple currencies and cards, month-to-month comparison.',
  },
  ui: {
    skip: 'Skip to content',
    home: 'Obol — home',
    navLabel: 'On this page',
    nav: { demo: 'Demo', features: 'Features', faq: 'FAQ', install: 'Get it' },
    tabsLabel: 'Sections',
    tabs: { demo: 'Demo', features: 'Overview', faq: 'FAQ', install: 'Get it' },
    theme: 'Toggle theme',
    language: 'Language',
  },
  hero: {
    eyebrow: 'Personal finance · Early version',
    titleA: 'Money',
    titleB: 'month by month',
    text: 'Income, expenses and upcoming payments in one ledger. Track cards and cash, even when you pay in different currencies.',
    demoCta: 'Try the demo',
    installCta: 'Get it on Google Play',
    etym: '— a small silver coin of ancient Athens, struck with the owl of Athena.',
    release: 'Free · Android',
  },
  demo: {
    meta: 'Interactive example',
    month: 'November 2026',
    caption: 'Switch the currency or mark a payment. All entries in this example are made up.',
    sticker: 'Amounts in original currencies',
    app: {
      title: 'My month',
      currencyLabel: 'Example currency',
      income: 'Income',
      expenses: 'Expenses',
      upcoming: 'Upcoming',
      done: 'Done',
      allPaid: 'All payments in this example are paid',
      markPaid: 'Mark as paid',
      unmarkPaid: 'Unmark payment',
      paidStatus: 'Payment made',
      pendingStatus: 'Payment pending',
      card: 'Card',
      cash: 'Cash',
      monthly: 'Monthly',
      rows: { rent: 'Rent', groceries: 'Groceries', salary: 'Salary', phone: 'Mobile plan', ride: 'Transport', work: 'Side job' },
    },
  },
  groupsLabel: 'Expense groups',
  groups: ['Groceries', 'Eating out', 'Transport', 'Housing', 'Utilities', 'Phone and internet', 'Health', 'Clothing', 'Entertainment', 'Subscriptions', 'Education', 'Gifts', 'Other'],
  months: { oct: 'October', nov: 'November' },
  features: {
    num: 'Features',
    title: 'What Obol shows you',
    intro: 'The main screen shows what has already come in and gone out, and which payments are still ahead. Tap an entry to see its details.',
    items: [
      {
        label: 'Example: rent repeats every month',
        specimen: 'Recurring expense',
        item: 'Rent',
        rows: ['October · Paid', 'November · New amount', 'December · Scheduled'],
        chip: 'Recurring payments',
        title: 'Bills that repeat',
        text: [
          'Add rent or a subscription once and it shows up in the following months. Mark it when you pay: it leaves the upcoming list, and you can find it under “Show paid entries”.',
          'Price changed? Update the amount for one month or from this month on. Past months keep their amounts.',
        ],
      },
      {
        label: 'Example expenses: {a}, {b} and {c}',
        specimen: 'November expenses',
        foot: 'Original currencies · rates update once a day',
        chip: 'Currencies and cards',
        title: 'Euros, dollars and cash side by side',
        text: [
          'Record rent in euros and a trip in dollars. Pick a card or cash and see your spending by currency and by payment method.',
          'Want a single total? Choose a main currency. Obol shows an approximate total at the latest available rate and keeps the original amounts.',
        ],
      },
      {
        label: 'Example: expenses were {before} in October and {after} in November, {diff} less',
        specimen: 'Expenses by month · {currency}',
        foot: '{diff} less than in October',
        chip: 'Statistics',
        title: 'Month over month',
        text: ['Open the summary to compare income and expenses with the previous month. A breakdown by card and cash helps you remember where the money went.'],
      },
      {
        label: 'Example history: rent changed from {before} to {after}',
        specimen: 'History · Rent',
        amount: 'Amount {amount}',
        created: 'Oct 1 · Created',
        edited: 'Nov 12 · Edited manually',
        applies: 'From November',
        chip: 'Transparency',
        title: 'Nothing changes quietly',
        text: ['Past months are never recalculated on their own. If you fix an old entry, the history shows what it was and what it became.'],
      },
    ],
  },
  languages: {
    num: 'Languages',
    title: 'Thirteen languages',
    text: 'Obol speaks 13 languages. Switch anytime in the settings. Your card, group and entry names stay exactly as you wrote them.',
    listLabel: 'Interface languages',
  },
  principles: {
    label: 'How Obol works',
    items: ['One month at a time', 'Every amount keeps its currency', 'Your entries stay on your phone'],
  },
  start: {
    num: 'Start',
    title: 'Start with one entry',
    text: 'For example, log today’s coffee or add next month’s rent.',
    steps: [
      ['Enter the amount', 'Tap “+”. The amount is the first field you see.'],
      ['Add the details', 'Give it a name and a currency. Add new currencies in the settings. Date, card and group are optional.'],
      ['Look at your month', 'Check upcoming payments or see what is already paid.'],
    ],
  },
  faq: {
    num: 'FAQ',
    title: 'Questions',
    items: [
      ['Do I need an account?', 'No. Obol works without signing in. Your entries stay on your device.'],
      ['Can I move my entries to a new phone?', 'Yes, with your phone’s system backup. On Android, Obol data is included in your Google backup and moves to a new device. On iPhone, it is part of your iCloud backup. In the settings you can also save a backup file yourself.'],
      ['Do I need to connect my bank?', 'No. A card in Obol is just the name of a payment method. You add entries by hand, and the app never asks for bank balances.'],
      ['Where do exchange rates come from?', 'Rates update once a day from ExchangeRate-API. They are only used for the total in your main currency. Amounts are stored in their original currencies.'],
      ['Why Obol?', 'The obol (ὀβολός) was a small silver coin of ancient Greece. Athenian obols were struck with the owl of Athena. A small coin for everyday spending, just like the entries in Obol.'],
    ],
    feedback: {
      question: 'How can I suggest an improvement?',
      github: 'Share your idea on GitHub',
      email: 'or write to us using the form below',
      label: 'Your message',
      button: 'Open an email draft',
      subject: 'Obol feedback',
      empty: 'Please enter a message.',
    },
  },
  install: {
    num: 'Get it',
    titleA: 'Take Obol',
    titleB: 'with you',
    text: 'Obol is free on Google Play for Android. The iPhone version is coming later.',
    button: 'Get it on Google Play',
    availability: 'Coming soon to Google Play.',
    facts: ['Free', 'No ads', 'No account', 'Android now, iPhone later'],
  },
  footer: {
    idea: 'Have an idea for Obol?',
    discuss: 'Discuss it on GitHub',
    privacy: 'Privacy',
  },
  privacy: {
    eyebrow: 'Document',
    title: 'Privacy Policy',
    description: 'Obol privacy policy: what data the app stores, which requests it makes and how to delete your data.',
    date: 'Effective December 3, 2026',
    intro: 'This policy explains how the Obol mobile app handles data. Obol is currently available for Android; an iPhone version is planned. Obol is a personal income and expense tracker. It works without an account, without ads and without analytics.',
    sections: [
      ['In short', `<ul>
      <li>The developer does not collect, receive or sell your data.</li>
      <li>All entries are stored only on your device.</li>
      <li>Obol has no server and no user accounts.</li>
    </ul>`],
      ['Data the app stores', `<p>The app stores the data you enter: income and expenses, amounts, currencies, dates, entry names and descriptions, groups, names of cards and payment methods, the edit history of entries, and your settings. The app never asks for card numbers or bank account details. A card in Obol is only the name of a payment method.</p>
    <p>This data is kept in the app’s storage on your device and is not sent to the developer.</p>`],
      ['Exchange rates', `<p>If you use more than one currency, the app downloads exchange rates once a day from ExchangeRate-API (<code>open.er-api.com</code>). The request contains no entries or other personal data. As with any internet request, the service receives your device’s IP address. That data is governed by the <a href="https://www.exchangerate-api.com/terms">ExchangeRate-API terms</a>.</p>`],
      ['Backups', `<p>Obol allows the operating system to back up its data:</p>
    <ul>
      <li>on Android, through Android Auto Backup to your Google account. The cloud copy is only created with on-device encryption (Android 9 and later). Transfer to a new device is also supported;</li>
      <li>on iPhone, through iCloud Backup if it is turned on for your device.</li>
    </ul>
    <p>These backups are managed by the operating system and your Google or Apple account. The developer of Obol has no access to them. You can turn them off in your device settings.</p>
    <p>You can also export a backup file yourself: on Android it is saved to a folder you choose, on iPhone you share it through the system Share menu. Where the file goes is up to you.</p>`],
      ['Permissions', `<p>The app needs internet access only to download exchange rates. It does not ask for access to your contacts, camera, location or other personal data.</p>`],
      ['Deleting your data', `<p>Uninstall the app or clear its data in your device settings. To delete backups, use your Google account settings (Google Drive → Backups) or iCloud settings.</p>`],
      ['Children', `<p>Obol is not directed at children under 13 and does not collect data about them.</p>`],
      ['Changes to this policy', `<p>If the way Obol handles data changes, for example when sign-in is added, we will update this page and the date at the top before that version is released.</p>`],
    ],
    contactTitle: 'Contact',
    contact: 'You can ask privacy questions on <a href="https://github.com/daaner/idee/issues">GitHub</a>',
    contactEmail: 'or by email at',
  },
};
