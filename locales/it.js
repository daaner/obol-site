export default {
  currencies: ['EUR', 'CHF', 'USD'],
  meta: {
    title: 'Obol — i tuoi soldi, mese per mese',
    description: 'Obol è un diario personale delle finanze. Entrate e uscite per mese, pagamenti ricorrenti, più valute e carte, cronologia delle modifiche.',
    ogTitle: 'Obol — i tuoi soldi, mese per mese',
    ogDescription: 'Monitoraggio personale di entrate e uscite: pagamenti ricorrenti, più valute e carte, confronto tra i mesi.',
  },
  ui: {
    skip: 'Vai al contenuto',
    home: 'Obol — home',
    navLabel: 'In questa pagina',
    nav: { demo: 'Demo', features: 'Funzioni', faq: 'Domande', install: 'Scarica' },
    tabsLabel: 'Sezioni',
    tabs: { demo: 'Demo', features: 'Panoramica', faq: 'Domande', install: 'Scarica' },
    theme: 'Cambia tema',
    language: 'Lingua',
  },
  hero: {
    eyebrow: 'Finanze personali · Versione iniziale',
    titleA: 'I soldi',
    titleB: 'mese per mese',
    text: 'Entrate, uscite e pagamenti in arrivo in un unico diario. Tieni traccia di carte e contanti, anche se paghi in valute diverse.',
    demoCta: 'Prova la demo',
    installCta: 'Scarica da Google Play',
    etym: '— una piccola moneta d’argento dell’antica Atene, coniata con la civetta di Atena.',
    release: 'Gratis · Android',
  },
  demo: {
    meta: 'Esempio interattivo',
    month: 'Novembre 2026',
    caption: 'Cambia valuta o segna un pagamento. Tutti i movimenti dell’esempio sono inventati.',
    sticker: 'Importi nella valuta originale',
    app: {
      title: 'Il mio mese',
      currencyLabel: 'Valuta dell’esempio',
      income: 'Entrate',
      expenses: 'Uscite',
      upcoming: 'In arrivo',
      done: 'Già avvenuto',
      allPaid: 'Tutti i pagamenti dell’esempio sono saldati',
      markPaid: 'Segna come pagato',
      unmarkPaid: 'Togli il segno di pagamento',
      paidStatus: 'Pagamento effettuato',
      pendingStatus: 'Pagamento in attesa',
      card: 'Carta',
      cash: 'Contanti',
      monthly: 'Mensile',
      rows: { rent: 'Affitto', groceries: 'Spesa', salary: 'Stipendio', phone: 'Piano mobile', ride: 'Trasporti', work: 'Lavoretto' },
    },
  },
  groupsLabel: 'Gruppi di spesa',
  groups: ['Alimentari', 'Bar e ristoranti', 'Trasporti', 'Abitazione', 'Utenze', 'Telefono e Internet', 'Salute', 'Abbigliamento', 'Intrattenimento', 'Abbonamenti', 'Istruzione', 'Regali', 'Altro'],
  months: { oct: 'Ottobre', nov: 'Novembre' },
  features: {
    num: 'Funzioni',
    title: 'Cosa mostra Obol',
    intro: 'La schermata principale mostra cosa è già entrato e uscito e quali pagamenti devono ancora arrivare. Tocca un movimento per vederne i dettagli.',
    items: [
      {
        label: 'Esempio: l’affitto si ripete ogni mese',
        specimen: 'Spesa ricorrente',
        item: 'Affitto',
        rows: ['Ottobre · Pagato', 'Novembre · Nuovo importo', 'Dicembre · Programmato'],
        chip: 'Pagamenti ricorrenti',
        title: 'Bollette che ritornano',
        text: [
          'Aggiungi l’affitto o un abbonamento una sola volta e comparirà nei mesi successivi. Quando paghi, segnalo: esce dai pagamenti in arrivo e lo trovi in «Mostra pagati».',
          'Il prezzo è cambiato? Modifica l’importo per un solo mese o da questo mese in poi. I mesi passati mantengono i loro importi.',
        ],
      },
      {
        label: 'Esempio di spese: {a}, {b} e {c}',
        specimen: 'Uscite di novembre',
        foot: 'Valute originali · tassi aggiornati una volta al giorno',
        chip: 'Valute e carte',
        title: 'Euro, franchi e contanti fianco a fianco',
        text: [
          'Registra l’affitto in euro e un viaggio in franchi svizzeri. Scegli carta o contanti e guarda le spese per valuta e metodo di pagamento.',
          'Vuoi un totale? Scegli una valuta principale. Obol mostra un totale approssimativo all’ultimo tasso disponibile e conserva gli importi originali.',
        ],
      },
      {
        label: 'Esempio: uscite di {before} a ottobre e {after} a novembre, {diff} in meno',
        specimen: 'Uscite per mese · {currency}',
        foot: '{diff} in meno rispetto a ottobre',
        chip: 'Statistiche',
        title: 'Mese dopo mese',
        text: ['Apri il riepilogo per confrontare entrate e uscite con il mese precedente. La suddivisione per carta e contanti ti aiuta a ricordare dove sono finiti i soldi.'],
      },
      {
        label: 'Esempio di cronologia: affitto modificato da {before} a {after}',
        specimen: 'Cronologia · Affitto',
        amount: 'Importo {amount}',
        created: '1 ott · Creato',
        edited: '12 nov · Modificato a mano',
        applies: 'Da novembre',
        chip: 'Trasparenza',
        title: 'Niente cambia di nascosto',
        text: ['I mesi passati non vengono mai ricalcolati da soli. Se correggi un vecchio movimento, la cronologia mostra com’era e com’è adesso.'],
      },
    ],
  },
  languages: {
    num: 'Lingue',
    title: 'Tredici lingue',
    text: 'Obol è disponibile in 13 lingue. Puoi cambiare lingua quando vuoi nelle impostazioni. I nomi di carte, gruppi e movimenti restano come li hai scritti.',
    listLabel: 'Lingue dell’interfaccia',
  },
  principles: {
    label: 'Come funziona Obol',
    items: ['Un mese alla volta', 'Ogni importo mantiene la sua valuta', 'I dati restano sul telefono'],
  },
  start: {
    num: 'Inizia',
    title: 'Inizia con un movimento',
    text: 'Ad esempio, registra il caffè di oggi o l’affitto del mese prossimo.',
    steps: [
      ['Inserisci l’importo', 'Tocca «+». L’importo è il primo campo che vedi.'],
      ['Aggiungi i dettagli', 'Indica un nome e una valuta. Le nuove valute si aggiungono nelle impostazioni. Data, carta e gruppo sono facoltativi.'],
      ['Guarda il tuo mese', 'Controlla i pagamenti in arrivo o cosa è già pagato.'],
    ],
  },
  faq: {
    num: 'Domande',
    title: 'Domande frequenti',
    items: [
      ['Serve un account?', 'No. Obol funziona senza accesso. I tuoi movimenti restano sul tuo dispositivo.'],
      ['Posso trasferire i dati su un nuovo telefono?', 'Sì, con il backup di sistema. Su Android i dati di Obol fanno parte del backup Google e passano al nuovo dispositivo. Su iPhone fanno parte del backup iCloud. Nelle impostazioni puoi anche salvare tu stesso un file di backup.'],
      ['Devo collegare la mia banca?', 'No. Una carta in Obol è solo il nome di un metodo di pagamento. Aggiungi i movimenti a mano e l’app non chiede mai i saldi bancari.'],
      ['Da dove arrivano i tassi di cambio?', 'I tassi si aggiornano una volta al giorno da ExchangeRate-API. Servono solo per il totale nella valuta principale. Gli importi restano salvati nella loro valuta originale.'],
      ['Perché Obol?', 'L’obolo (ὀβολός) era una piccola moneta d’argento dell’antica Grecia. Sugli oboli ateniesi era coniata la civetta di Atena. Una piccola moneta per le spese di ogni giorno, proprio come i movimenti in Obol.'],
    ],
    feedback: {
      question: 'Come posso proporre un miglioramento?',
      github: 'Condividi la tua idea su GitHub',
      email: 'oppure scrivici con il modulo qui sotto',
      label: 'Il tuo messaggio',
      button: 'Apri una bozza di email',
      subject: 'Feedback su Obol',
      empty: 'Scrivi un messaggio.',
    },
  },
  install: {
    num: 'Scarica',
    titleA: 'Porta Obol',
    titleB: 'con te',
    text: 'Obol è gratuito su Google Play per Android. La versione per iPhone arriverà più avanti.',
    button: 'Scarica da Google Play',
    availability: 'Presto su Google Play.',
    facts: ['Gratis', 'Senza pubblicità', 'Senza account', 'Ora Android, iPhone in seguito'],
  },
  footer: {
    idea: 'Hai un’idea per Obol?',
    discuss: 'Parliamone su GitHub',
    privacy: 'Privacy',
  },
  privacy: {
    eyebrow: 'Documento',
    title: 'Informativa sulla privacy',
    description: 'Informativa sulla privacy di Obol: quali dati conserva l’app, quali richieste invia e come eliminare i tuoi dati.',
    date: 'In vigore dal 3 dicembre 2026',
    intro: 'Questa informativa spiega come l’app mobile Obol tratta i dati. Obol è disponibile ora per Android ed è prevista una versione per iPhone. Obol è un’app per tenere traccia di entrate e uscite personali. Funziona senza account, senza pubblicità e senza analisi.',
    sections: [
      ['In breve', `<ul>
      <li>Lo sviluppatore non raccoglie, non riceve e non vende i tuoi dati.</li>
      <li>Tutti i movimenti sono salvati solo sul tuo dispositivo.</li>
      <li>Obol non ha un server proprio né account utente.</li>
    </ul>`],
      ['Quali dati conserva l’app', `<p>L’app conserva i dati che inserisci: entrate e uscite, importi, valute, date, nomi e descrizioni dei movimenti, gruppi, nomi di carte e metodi di pagamento, la cronologia delle modifiche e le impostazioni. L’app non chiede mai numeri di carta o dati di conti bancari. Una carta in Obol è solo il nome di un metodo di pagamento.</p>
    <p>Questi dati restano nella memoria dell’app sul tuo dispositivo e non vengono inviati allo sviluppatore.</p>`],
      ['Tassi di cambio', `<p>Se usi più valute, l’app scarica i tassi una volta al giorno dal servizio ExchangeRate-API (<code>open.er-api.com</code>). La richiesta non contiene movimenti né altri dati personali. Come per qualsiasi richiesta su Internet, il servizio riceve l’indirizzo IP del dispositivo. Questi dati sono regolati dalle <a href="https://www.exchangerate-api.com/terms">condizioni di ExchangeRate-API</a>.</p>`],
      ['Backup', `<p>Obol consente al sistema operativo di eseguire il backup dei suoi dati:</p>
    <ul>
      <li>su Android, tramite Android Auto Backup nel tuo account Google. La copia nel cloud viene creata solo con crittografia sul dispositivo (Android 9 e versioni successive). È supportato anche il trasferimento a un nuovo dispositivo;</li>
      <li>su iPhone, tramite il backup iCloud, se è attivo sul dispositivo.</li>
    </ul>
    <p>Questi backup sono gestiti dal sistema operativo e dal tuo account Google o Apple. Lo sviluppatore di Obol non vi ha accesso. Puoi disattivarli nelle impostazioni del dispositivo.</p>
    <p>Puoi anche esportare tu stesso un file di backup: su Android viene salvato nella cartella che scegli, su iPhone lo condividi dal menu Condividi del sistema. Sei tu a decidere dove va il file.</p>`],
      ['Autorizzazioni', `<p>L’app ha bisogno di Internet solo per scaricare i tassi di cambio. Non chiede accesso a contatti, fotocamera, posizione o altri dati personali.</p>`],
      ['Come eliminare i tuoi dati', `<p>Disinstalla l’app o cancellane i dati nelle impostazioni del dispositivo. Per eliminare i backup, usa le impostazioni del tuo account Google (Google Drive → Backup) o di iCloud.</p>`],
      ['Minori', `<p>Obol non è rivolto a minori di 13 anni e non raccoglie dati su di loro.</p>`],
      ['Modifiche all’informativa', `<p>Se cambia il modo in cui trattiamo i dati, ad esempio con l’aggiunta dell’accesso, aggiorneremo questa pagina e la data in alto prima del rilascio di quella versione.</p>`],
    ],
    contactTitle: 'Contatti',
    contact: 'Puoi porre domande sulla privacy su <a href="https://github.com/daaner/idee/issues">GitHub</a>',
    contactEmail: 'oppure via email a',
  },
};
