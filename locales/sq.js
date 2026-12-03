export default {
  currencies: ['ALL', 'EUR', 'USD'],
  meta: {
    title: 'Obol — paratë tuaja muaj pas muaji',
    description: 'Obol është një ditar personal financash. Të ardhura dhe shpenzime sipas muajve, pagesa periodike, disa monedha dhe karta, historiku i ndryshimeve.',
    ogTitle: 'Obol — paratë tuaja muaj pas muaji',
    ogDescription: 'Ndjekje personale e të ardhurave dhe shpenzimeve: pagesa periodike, disa monedha dhe karta, krahasim i muajve.',
  },
  ui: {
    skip: 'Kalo te përmbajtja',
    home: 'Obol — kreu',
    navLabel: 'Në këtë faqe',
    nav: { demo: 'Demo', features: 'Veçoritë', faq: 'Pyetje', install: 'Shkarko' },
    tabsLabel: 'Seksionet',
    tabs: { demo: 'Demo', features: 'Përmbledhje', faq: 'Pyetje', install: 'Shkarko' },
    theme: 'Ndrysho temën',
    language: 'Gjuha',
  },
  hero: {
    eyebrow: 'Financa personale · Version i hershëm',
    titleA: 'Paratë',
    titleB: 'muaj pas muaji',
    text: 'Të ardhurat, shpenzimet dhe pagesat e ardhshme në një ditar. Ndiqni kartat dhe paratë në dorë, edhe kur paguani në monedha të ndryshme.',
    demoCta: 'Provo demon',
    installCta: 'Shkarko nga Google Play',
    etym: '— një monedhë e vogël argjendi e Athinës së lashtë, me bufin e Athinës.',
    release: 'Falas · Android',
  },
  demo: {
    meta: 'Shembull interaktiv',
    month: 'Nëntor 2026',
    caption: 'Ndryshoni monedhën ose shënoni një pagesë. Të gjitha regjistrimet në shembull janë të sajuara.',
    sticker: 'Shuma në monedhat origjinale',
    app: {
      title: 'Muaji im',
      currencyLabel: 'Monedha e shembullit',
      income: 'Të ardhurat',
      expenses: 'Shpenzimet',
      upcoming: 'Në pritje',
      done: 'Të kryera',
      allPaid: 'Të gjitha pagesat në shembull janë paguar',
      markPaid: 'Shëno si të paguar',
      unmarkPaid: 'Hiq shënimin e pagesës',
      paidStatus: 'Pagesa u krye',
      pendingStatus: 'Pagesa në pritje',
      card: 'Kartë',
      cash: 'Para në dorë',
      monthly: 'Çdo muaj',
      rows: { rent: 'Qiraja', groceries: 'Ushqime', salary: 'Paga', phone: 'Paketa celulare', ride: 'Transporti', work: 'Punë anësore' },
    },
  },
  groupsLabel: 'Grupet e shpenzimeve',
  groups: ['Ushqime', 'Kafene dhe restorante', 'Transporti', 'Strehimi', 'Shërbime komunale', 'Telefon dhe internet', 'Shëndeti', 'Veshje', 'Argëtim', 'Abonime', 'Arsim', 'Dhurata', 'Të tjera'],
  months: { oct: 'Tetor', nov: 'Nëntor' },
  features: {
    num: 'Veçoritë',
    title: 'Çfarë tregon Obol',
    intro: 'Ekrani kryesor tregon çfarë ka hyrë e dalë tashmë dhe cilat pagesa ju presin ende. Prekni një regjistrim për të parë detajet.',
    items: [
      {
        label: 'Shembull: qiraja përsëritet çdo muaj',
        specimen: 'Shpenzim periodik',
        item: 'Qiraja',
        rows: ['Tetor · Paguar', 'Nëntor · Shumë e re', 'Dhjetor · E planifikuar'],
        chip: 'Pagesa periodike',
        title: 'Faturat që përsëriten',
        text: [
          'Shtoni qiranë ose një abonim një herë dhe do të shfaqet në muajt në vijim. Pasi ta paguani, shënojeni: largohet nga lista e pagesave në pritje dhe mund ta gjeni te „Shfaq të paguarat“.',
          'Ndryshoi çmimi? Ndryshoni shumën për një muaj ose nga ky muaj e tutje. Muajt e kaluar i ruajnë shumat e tyre.',
        ],
      },
      {
        label: 'Shembull shpenzimesh: {a}, {b} dhe {c}',
        specimen: 'Shpenzimet e nëntorit',
        foot: 'Monedhat origjinale · kurset përditësohen një herë në ditë',
        chip: 'Monedha dhe karta',
        title: 'Lekë, euro dhe para në dorë krah për krah',
        text: [
          'Regjistroni qiranë në lekë dhe një udhëtim në euro. Zgjidhni kartën ose paratë në dorë dhe shihni shpenzimet sipas monedhës dhe mënyrës së pagesës.',
          'Doni një total të vetëm? Zgjidhni një monedhë kryesore. Obol tregon një total të përafërt sipas kursit të fundit të disponueshëm dhe ruan shumat origjinale.',
        ],
      },
      {
        label: 'Shembull: shpenzimet në tetor ishin {before}, në nëntor {after}, pra {diff} më pak',
        specimen: 'Shpenzimet sipas muajve · {currency}',
        foot: '{diff} më pak se në tetor',
        chip: 'Statistika',
        title: 'Muaj pas muaji',
        text: ['Hapni përmbledhjen për të krahasuar të ardhurat dhe shpenzimet me muajin e kaluar. Ndarja sipas kartave dhe parave në dorë ju kujton ku shkuan paratë.'],
      },
      {
        label: 'Shembull historiku: qiraja u ndryshua nga {before} në {after}',
        specimen: 'Historiku · Qiraja',
        amount: 'Shuma {amount}',
        created: '1 tet · U krijua',
        edited: '12 nën · U ndryshua me dorë',
        applies: 'Vlen nga nëntori',
        chip: 'Transparencë',
        title: 'Asgjë nuk ndryshon në heshtje',
        text: ['Muajt e kaluar nuk rillogariten kurrë vetë. Nëse korrigjoni një regjistrim të vjetër, historiku tregon çfarë ishte dhe çfarë është tani.'],
      },
    ],
  },
  languages: {
    num: 'Gjuhët',
    title: 'Trembëdhjetë gjuhë',
    text: 'Obol është i disponueshëm në 13 gjuhë. Mund ta ndryshoni gjuhën në cilësime në çdo kohë. Emrat e kartave, grupeve dhe regjistrimeve tuaja mbeten siç i keni shkruar.',
    listLabel: 'Gjuhët e ndërfaqes',
  },
  principles: {
    label: 'Si funksionon Obol',
    items: ['Një muaj në një kohë', 'Çdo shumë ruan monedhën e vet', 'Regjistrimet mbeten në telefon'],
  },
  start: {
    num: 'Fillimi',
    title: 'Filloni me një regjistrim',
    text: 'Për shembull, regjistroni kafenë e sotme ose qiranë e muajit të ardhshëm.',
    steps: [
      ['Vendosni shumën', 'Prekni „+“. Shuma është fusha e parë që shihni.'],
      ['Shtoni detajet', 'Jepni një emër dhe një monedhë. Monedhat e reja shtohen te cilësimet. Data, karta dhe grupi janë opsionale.'],
      ['Shikoni muajin', 'Kontrolloni pagesat në pritje ose shihni çfarë është paguar tashmë.'],
    ],
  },
  faq: {
    num: 'Pyetje',
    title: 'Pyetje të shpeshta',
    items: [
      ['A më duhet një llogari?', 'Jo. Obol funksionon pa hyrje në llogari. Regjistrimet tuaja mbeten në pajisjen tuaj.'],
      ['A mund t’i kaloj regjistrimet në një telefon të ri?', 'Po, me kopjen rezervë të sistemit. Në Android, të dhënat e Obol janë pjesë e kopjes rezervë të Google dhe kalojnë në pajisjen e re. Në iPhone janë pjesë e kopjes rezervë të iCloud. Te cilësimet mund të ruani edhe vetë një skedar kopjeje rezervë.'],
      ['A duhet të lidh bankën?', 'Jo. Karta në Obol është vetëm emri i një mënyre pagese. Regjistrimet i shtoni me dorë dhe aplikacioni nuk kërkon kurrë gjendjen e llogarive bankare.'],
      ['Nga vijnë kurset e këmbimit?', 'Kurset përditësohen një herë në ditë nga ExchangeRate-API. Përdoren vetëm për totalin në monedhën kryesore. Shumat ruhen në monedhat e tyre origjinale.'],
      ['Pse Obol?', 'Oboli (ὀβολός) ishte një monedhë e vogël argjendi e Greqisë së lashtë. Mbi obolët athinas ishte stampuar bufi i Athinës. Një monedhë e vogël për shpenzimet e përditshme, njësoj si regjistrimet në Obol.'],
    ],
    feedback: {
      question: 'Si të sugjeroj një përmirësim?',
      github: 'Ndani idenë tuaj në GitHub',
      email: 'ose na shkruani me formularin më poshtë',
      label: 'Mesazhi juaj',
      button: 'Hap draftin e email-it',
      subject: 'Koment për Obol',
      empty: 'Ju lutemi shkruani një mesazh.',
    },
  },
  install: {
    num: 'Shkarko',
    titleA: 'Merreni Obol',
    titleB: 'me vete',
    text: 'Obol është falas në Google Play për Android. Versioni për iPhone do të vijë më vonë.',
    button: 'Shkarko nga Google Play',
    availability: 'Së shpejti në Google Play.',
    facts: ['Falas', 'Pa reklama', 'Pa llogari', 'Tani Android, iPhone më vonë'],
  },
  footer: {
    idea: 'Keni një ide për Obol?',
    discuss: 'Diskutojeni në GitHub',
    privacy: 'Privatësia',
  },
  privacy: {
    eyebrow: 'Dokument',
    title: 'Politika e privatësisë',
    description: 'Politika e privatësisë së Obol: cilat të dhëna ruan aplikacioni, cilat kërkesa dërgon dhe si t’i fshini të dhënat.',
    date: 'Në fuqi nga 3 dhjetori 2026',
    intro: 'Kjo politikë shpjegon si e trajton të dhënat aplikacioni celular Obol. Aktualisht Obol është i disponueshëm për Android dhe një version për iPhone është planifikuar. Obol është një aplikacion për ndjekjen personale të të ardhurave dhe shpenzimeve. Funksionon pa llogari, pa reklama dhe pa analitikë.',
    sections: [
      ['Shkurt', `<ul>
      <li>Zhvilluesi nuk mbledh, nuk merr dhe nuk shet të dhënat tuaja.</li>
      <li>Të gjitha regjistrimet ruhen vetëm në pajisjen tuaj.</li>
      <li>Obol nuk ka server të vetin dhe as llogari përdoruesish.</li>
    </ul>`],
      ['Cilat të dhëna ruan aplikacioni', `<p>Aplikacioni ruan të dhënat që vendosni: të ardhura dhe shpenzime, shuma, monedha, data, emra dhe përshkrime regjistrimesh, grupe, emra kartash dhe mënyrash pagese, historikun e ndryshimeve dhe cilësimet. Aplikacioni nuk kërkon kurrë numra kartash ose të dhëna llogarish bankare. Karta në Obol është vetëm emri i një mënyre pagese.</p>
    <p>Këto të dhëna ruhen në hapësirën e aplikacionit në pajisjen tuaj dhe nuk i dërgohen zhvilluesit.</p>`],
      ['Kurset e këmbimit', `<p>Nëse përdorni disa monedha, aplikacioni shkarkon kurset një herë në ditë nga shërbimi ExchangeRate-API (<code>open.er-api.com</code>). Kërkesa nuk përmban regjistrime apo të dhëna të tjera personale. Si në çdo kërkesë në internet, shërbimi merr adresën IP të pajisjes. Këto të dhëna rregullohen nga <a href="https://www.exchangerate-api.com/terms">kushtet e ExchangeRate-API</a>.</p>`],
      ['Kopjet rezervë', `<p>Obol i lejon sistemit operativ të bëjë kopje rezervë të të dhënave të tij:</p>
    <ul>
      <li>në Android, përmes Android Auto Backup në llogarinë tuaj Google. Kopja në re krijohet vetëm me enkriptim në pajisje (Android 9 e më i ri). Mbështetet edhe kalimi në një pajisje të re;</li>
      <li>në iPhone, përmes kopjes rezervë iCloud, nëse është aktivizuar në pajisje.</li>
    </ul>
    <p>Këto kopje menaxhohen nga sistemi operativ dhe llogaria juaj Google ose Apple. Zhvilluesi i Obol nuk ka qasje në to. Mund t’i çaktivizoni te cilësimet e pajisjes.</p>
    <p>Mund të eksportoni edhe vetë një skedar kopjeje rezervë: në Android ruhet në dosjen që zgjidhni, në iPhone e ndani përmes menysë Ndaj të sistemit. Ju vendosni ku shkon skedari.</p>`],
      ['Lejet', `<p>Aplikacioni ka nevojë për internet vetëm për të shkarkuar kurset e këmbimit. Nuk kërkon qasje në kontakte, kamerë, vendndodhje apo të dhëna të tjera personale.</p>`],
      ['Si t’i fshini të dhënat', `<p>Çinstaloni aplikacionin ose pastroni të dhënat e tij te cilësimet e pajisjes. Për të fshirë kopjet rezervë, përdorni cilësimet e llogarisë Google (Google Drive → Kopjet rezervë) ose të iCloud.</p>`],
      ['Fëmijët', `<p>Obol nuk u drejtohet fëmijëve nën 13 vjeç dhe nuk mbledh të dhëna për ta.</p>`],
      ['Ndryshimet e politikës', `<p>Nëse ndryshon mënyra si trajtohen të dhënat, për shembull kur të shtohet hyrja në llogari, do ta përditësojmë këtë faqe dhe datën lart para daljes së atij versioni.</p>`],
    ],
    contactTitle: 'Kontakti',
    contact: 'Pyetjet për privatësinë mund t’i bëni në <a href="https://github.com/daaner/idee/issues">GitHub</a>',
    contactEmail: 'ose me email në',
  },
};
