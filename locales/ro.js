export default {
  currencies: ['RON', 'EUR', 'USD'],
  meta: {
    title: 'Obol — banii tăi, lună de lună',
    description: 'Obol este un jurnal personal de finanțe. Venituri și cheltuieli pe luni, plăți recurente, mai multe valute și carduri, istoricul modificărilor.',
    ogTitle: 'Obol — banii tăi, lună de lună',
    ogDescription: 'Evidența personală a veniturilor și cheltuielilor: plăți recurente, mai multe valute și carduri, comparație între luni.',
  },
  ui: {
    skip: 'Salt la conținut',
    home: 'Obol — acasă',
    navLabel: 'Pe această pagină',
    nav: { demo: 'Demo', features: 'Funcții', faq: 'Întrebări', install: 'Descarcă' },
    tabsLabel: 'Secțiuni',
    tabs: { demo: 'Demo', features: 'Prezentare', faq: 'Întrebări', install: 'Descarcă' },
    theme: 'Schimbă tema',
    language: 'Limba',
  },
  hero: {
    eyebrow: 'Finanțe personale · Versiune timpurie',
    titleA: 'Banii',
    titleB: 'lună de lună',
    text: 'Venituri, cheltuieli și plăți viitoare într-un singur jurnal. Urmărește cardurile și numerarul, chiar dacă plătești în valute diferite.',
    demoCta: 'Încearcă demo-ul',
    installCta: 'Descarcă din Google Play',
    etym: '— o mică monedă de argint a Atenei antice, bătută cu bufnița Atenei.',
    release: 'Gratuit · Android',
  },
  demo: {
    meta: 'Exemplu interactiv',
    month: 'Noiembrie 2026',
    caption: 'Schimbă valuta sau marchează o plată. Toate înregistrările din exemplu sunt inventate.',
    sticker: 'Sume în valutele originale',
    app: {
      title: 'Luna mea',
      currencyLabel: 'Valuta exemplului',
      income: 'Venituri',
      expenses: 'Cheltuieli',
      upcoming: 'Urmează',
      done: 'Deja efectuate',
      allPaid: 'Toate plățile din exemplu sunt achitate',
      markPaid: 'Marchează ca plătit',
      unmarkPaid: 'Anulează marcajul de plată',
      paidStatus: 'Plată efectuată',
      pendingStatus: 'Plată în așteptare',
      card: 'Card',
      cash: 'Numerar',
      monthly: 'Lunar',
      rows: { rent: 'Chirie', groceries: 'Alimente', salary: 'Salariu', phone: 'Abonament mobil', ride: 'Transport', work: 'Job secundar' },
    },
  },
  groupsLabel: 'Grupuri de cheltuieli',
  groups: ['Alimente', 'Cafenele și restaurante', 'Transport', 'Locuință', 'Utilități', 'Telefonie și internet', 'Sănătate', 'Îmbrăcăminte', 'Divertisment', 'Abonamente', 'Educație', 'Cadouri', 'Altele'],
  months: { oct: 'Octombrie', nov: 'Noiembrie' },
  features: {
    num: 'Funcții',
    title: 'Ce îți arată Obol',
    intro: 'Ecranul principal arată ce a intrat și a ieșit deja și ce plăți mai urmează. Atinge o înregistrare pentru a vedea detaliile.',
    items: [
      {
        label: 'Exemplu: chiria se repetă în fiecare lună',
        specimen: 'Cheltuială recurentă',
        item: 'Chirie',
        rows: ['Octombrie · Plătit', 'Noiembrie · Sumă nouă', 'Decembrie · Planificat'],
        chip: 'Plăți recurente',
        title: 'Facturi care revin',
        text: [
          'Adaugă chiria sau un abonament o singură dată și apare în lunile următoare. După ce plătești, marchează-l: dispare din plățile viitoare și îl găsești la „Afișează înregistrările plătite”.',
          'S-a schimbat prețul? Modifică suma pentru o singură lună sau din luna aceasta înainte. Lunile trecute își păstrează sumele.',
        ],
      },
      {
        label: 'Exemplu de cheltuieli: {a}, {b} și {c}',
        specimen: 'Cheltuieli în noiembrie',
        foot: 'Valute originale · cursurile se actualizează o dată pe zi',
        chip: 'Valute și carduri',
        title: 'Lei, euro și numerar unul lângă altul',
        text: [
          'Notează chiria în lei și o călătorie în euro. Alege cardul sau numerarul și vezi cheltuielile pe valute și pe metode de plată.',
          'Vrei un total? Alege o valută principală. Obol arată un total aproximativ la ultimul curs disponibil și păstrează sumele originale.',
        ],
      },
      {
        label: 'Exemplu: cheltuieli de {before} în octombrie și {after} în noiembrie, adică cu {diff} mai puțin',
        specimen: 'Cheltuieli pe luni · {currency}',
        foot: 'Cu {diff} mai puțin decât în octombrie',
        chip: 'Statistici',
        title: 'Lună de lună',
        text: ['Deschide rezumatul pentru a compara veniturile și cheltuielile cu luna anterioară. Împărțirea pe carduri și numerar te ajută să-ți amintești unde s-au dus banii.'],
      },
      {
        label: 'Exemplu de istoric: chiria a fost modificată de la {before} la {after}',
        specimen: 'Istoric · Chirie',
        amount: 'Suma {amount}',
        created: '1 oct. · Creat',
        edited: '12 nov. · Modificat manual',
        applies: 'Valabil din noiembrie',
        chip: 'Transparență',
        title: 'Nimic nu se schimbă pe ascuns',
        text: ['Lunile trecute nu sunt niciodată recalculate singure. Dacă corectezi o înregistrare veche, istoricul arată ce a fost înainte și ce este acum.'],
      },
    ],
  },
  languages: {
    num: 'Limbi',
    title: 'Treisprezece limbi',
    text: 'Obol este disponibil în 13 limbi. Poți schimba limba oricând din setări. Numele cardurilor, grupurilor și înregistrărilor tale rămân exact cum le-ai scris.',
    listLabel: 'Limbile interfeței',
  },
  principles: {
    label: 'Cum funcționează Obol',
    items: ['O lună pe rând', 'Fiecare sumă își păstrează valuta', 'Înregistrările rămân pe telefon'],
  },
  start: {
    num: 'Început',
    title: 'Începe cu o singură înregistrare',
    text: 'De exemplu, notează cafeaua de azi sau chiria pentru luna viitoare.',
    steps: [
      ['Introdu suma', 'Atinge „+”. Suma este primul câmp pe care îl vezi.'],
      ['Adaugă detaliile', 'Dă-i un nume și o valută. Valutele noi se adaugă din setări. Data, cardul și grupul sunt opționale.'],
      ['Uită-te la lună', 'Verifică plățile viitoare sau vezi ce este deja plătit.'],
    ],
  },
  faq: {
    num: 'Întrebări',
    title: 'Întrebări frecvente',
    items: [
      ['Am nevoie de un cont?', 'Nu. Obol funcționează fără autentificare. Înregistrările tale rămân pe dispozitiv.'],
      ['Pot muta înregistrările pe un telefon nou?', 'Da, prin backupul sistemului. Pe Android, datele Obol fac parte din backupul Google și se transferă pe noul dispozitiv. Pe iPhone, fac parte din backupul iCloud. Din setări poți salva și singur un fișier de backup.'],
      ['Trebuie să-mi conectez banca?', 'Nu. Un card în Obol este doar numele unei metode de plată. Adaugi înregistrările manual, iar aplicația nu cere niciodată soldurile bancare.'],
      ['De unde vin cursurile de schimb?', 'Cursurile se actualizează o dată pe zi de la ExchangeRate-API. Sunt folosite doar pentru totalul în valuta principală. Sumele sunt păstrate în valutele lor originale.'],
      ['De ce Obol?', 'Obolul (ὀβολός) era o mică monedă de argint din Grecia antică. Pe obolii atenieni era bătută bufnița Atenei. O monedă mică pentru cheltuielile de zi cu zi, la fel ca înregistrările din Obol.'],
    ],
    feedback: {
      question: 'Cum pot propune o îmbunătățire?',
      github: 'Împărtășește ideea pe GitHub',
      email: 'sau scrie-ne prin formularul de mai jos',
      label: 'Mesajul tău',
      button: 'Deschide o ciornă de e-mail',
      subject: 'Feedback Obol',
      empty: 'Te rugăm să scrii un mesaj.',
    },
  },
  install: {
    num: 'Descarcă',
    titleA: 'Ia Obol',
    titleB: 'cu tine',
    text: 'Obol este gratuit în Google Play pentru Android. Versiunea pentru iPhone va veni mai târziu.',
    button: 'Descarcă din Google Play',
    availability: 'În curând în Google Play.',
    facts: ['Gratuit', 'Fără reclame', 'Fără cont', 'Acum Android, iPhone mai târziu'],
  },
  footer: {
    idea: 'Ai o idee pentru Obol?',
    discuss: 'Discută pe GitHub',
    privacy: 'Confidențialitate',
  },
  privacy: {
    eyebrow: 'Document',
    title: 'Politica de confidențialitate',
    description: 'Politica de confidențialitate Obol: ce date păstrează aplicația, ce cereri trimite și cum îți ștergi datele.',
    date: 'În vigoare din 3 decembrie 2026',
    intro: 'Această politică explică modul în care aplicația mobilă Obol gestionează datele. Obol este disponibil acum pentru Android, iar o versiune pentru iPhone este planificată. Obol este o aplicație pentru evidența personală a veniturilor și cheltuielilor. Funcționează fără cont, fără reclame și fără analiză.',
    sections: [
      ['Pe scurt', `<ul>
      <li>Dezvoltatorul nu colectează, nu primește și nu vinde datele tale.</li>
      <li>Toate înregistrările sunt stocate doar pe dispozitivul tău.</li>
      <li>Obol nu are server propriu și nici conturi de utilizator.</li>
    </ul>`],
      ['Ce date păstrează aplicația', `<p>Aplicația păstrează datele pe care le introduci: venituri și cheltuieli, sume, valute, date, nume și descrieri ale înregistrărilor, grupuri, nume de carduri și metode de plată, istoricul modificărilor și setările. Aplicația nu cere niciodată numere de card sau date ale conturilor bancare. Un card în Obol este doar numele unei metode de plată.</p>
    <p>Aceste date rămân în spațiul de stocare al aplicației pe dispozitivul tău și nu sunt trimise dezvoltatorului.</p>`],
      ['Cursuri de schimb', `<p>Dacă folosești mai multe valute, aplicația descarcă o dată pe zi cursurile de la serviciul ExchangeRate-API (<code>open.er-api.com</code>). Cererea nu conține înregistrări sau alte date personale. Ca la orice cerere pe internet, serviciul primește adresa IP a dispozitivului. Aceste date sunt guvernate de <a href="https://www.exchangerate-api.com/terms">condițiile ExchangeRate-API</a>.</p>`],
      ['Copii de rezervă', `<p>Obol permite sistemului de operare să facă copii de rezervă ale datelor sale:</p>
    <ul>
      <li>pe Android, prin Android Auto Backup în contul tău Google. Copia din cloud se creează doar cu criptare pe dispozitiv (Android 9 și versiunile ulterioare). Este acceptat și transferul pe un dispozitiv nou;</li>
      <li>pe iPhone, prin backupul iCloud, dacă este activat pe dispozitiv.</li>
    </ul>
    <p>Aceste copii sunt gestionate de sistemul de operare și de contul tău Google sau Apple. Dezvoltatorul Obol nu are acces la ele. Le poți dezactiva din setările dispozitivului.</p>
    <p>Poți exporta și singur un fișier de backup: pe Android se salvează în dosarul ales de tine, pe iPhone îl partajezi prin meniul Partajare al sistemului. Tu decizi unde ajunge fișierul.</p>`],
      ['Permisiuni', `<p>Aplicația are nevoie de internet doar pentru a descărca cursurile de schimb. Nu cere acces la contacte, cameră, locație sau alte date personale.</p>`],
      ['Cum îți ștergi datele', `<p>Dezinstalează aplicația sau șterge-i datele din setările dispozitivului. Pentru a șterge copiile de rezervă, folosește setările contului Google (Google Drive → Backupuri) sau iCloud.</p>`],
      ['Copii', `<p>Obol nu se adresează copiilor sub 13 ani și nu colectează date despre ei.</p>`],
      ['Modificări ale politicii', `<p>Dacă modul de lucru cu datele se schimbă, de exemplu când adăugăm autentificarea, vom actualiza această pagină și data de sus înainte de lansarea acelei versiuni.</p>`],
    ],
    contactTitle: 'Contact',
    contact: 'Întrebările despre confidențialitate le poți pune pe <a href="https://github.com/daaner/idee/issues">GitHub</a>',
    contactEmail: 'sau prin e-mail la',
  },
};
