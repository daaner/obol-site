export default {
  currencies: ['EUR', 'CZK', 'HUF'],
  meta: {
    title: 'Obol — vaše peniaze mesiac po mesiaci',
    description: 'Obol je osobná evidencia financií. Príjmy a výdavky po mesiacoch, opakované platby, viac mien a kariet, história úprav.',
    ogTitle: 'Obol — vaše peniaze mesiac po mesiaci',
    ogDescription: 'Osobný prehľad príjmov a výdavkov: opakované platby, viac mien a kariet, porovnanie mesiacov.',
  },
  ui: {
    skip: 'Prejsť na obsah',
    home: 'Obol — úvod',
    navLabel: 'Na tejto stránke',
    nav: { demo: 'Ukážka', features: 'Funkcie', faq: 'Otázky', install: 'Stiahnuť' },
    tabsLabel: 'Sekcie',
    tabs: { demo: 'Ukážka', features: 'Prehľad', faq: 'Otázky', install: 'Stiahnuť' },
    theme: 'Prepnúť motív',
    language: 'Jazyk',
  },
  hero: {
    eyebrow: 'Osobné financie · Raná verzia',
    titleA: 'Peniaze',
    titleB: 'mesiac po mesiaci',
    text: 'Príjmy, výdavky a nadchádzajúce platby v jednom denníku. Sledujte karty aj hotovosť, aj keď platíte v rôznych menách.',
    demoCta: 'Vyskúšať ukážku',
    installCta: 'Stiahnuť z Google Play',
    etym: '— malá strieborná minca starovekých Atén s Aténinou sovou.',
    release: 'Zadarmo · Android',
  },
  demo: {
    meta: 'Interaktívna ukážka',
    month: 'November 2026',
    caption: 'Prepnite menu alebo označte platbu. Všetky záznamy v ukážke sú vymyslené.',
    sticker: 'Sumy v pôvodných menách',
    app: {
      title: 'Môj mesiac',
      currencyLabel: 'Mena ukážky',
      income: 'Príjmy',
      expenses: 'Výdavky',
      upcoming: 'Nadchádzajúce',
      done: 'Prebehlo',
      allPaid: 'Všetky platby v ukážke sú zaplatené',
      markPaid: 'Označiť ako zaplatené',
      unmarkPaid: 'Zrušiť označenie platby',
      paidStatus: 'Platba zaplatená',
      pendingStatus: 'Platba čaká',
      card: 'Karta',
      cash: 'Hotovosť',
      monthly: 'Mesačne',
      rows: { rent: 'Nájom', groceries: 'Potraviny', salary: 'Výplata', phone: 'Mobilný paušál', ride: 'Doprava', work: 'Brigáda' },
    },
  },
  groupsLabel: 'Skupiny výdavkov',
  groups: ['Potraviny', 'Kaviarne a reštaurácie', 'Doprava', 'Bývanie', 'Energie a služby', 'Telefón a internet', 'Zdravie', 'Oblečenie', 'Zábava', 'Predplatné', 'Vzdelávanie', 'Darčeky', 'Ostatné'],
  months: { oct: 'Október', nov: 'November' },
  features: {
    num: 'Funkcie',
    title: 'Čo Obol ukáže',
    intro: 'Hlavná obrazovka ukazuje, čo už prišlo a odišlo a ktoré platby vás ešte čakajú. Ťuknutím na záznam zobrazíte podrobnosti.',
    items: [
      {
        label: 'Ukážka: nájom sa opakuje každý mesiac',
        specimen: 'Opakovaný výdavok',
        item: 'Nájom',
        rows: ['Október · Zaplatené', 'November · Nová suma', 'December · Naplánované'],
        chip: 'Opakované platby',
        title: 'Účty, ktoré sa opakujú',
        text: [
          'Pridajte nájom alebo predplatné raz a objaví sa aj v ďalších mesiacoch. Po zaplatení ho označte: zmizne z nadchádzajúcich platieb a nájdete ho v „Zobraziť zaplatené“.',
          'Zmenila sa cena? Upravte sumu pre jeden mesiac alebo od tohto mesiaca ďalej. Minulé mesiace si svoje sumy ponechajú.',
        ],
      },
      {
        label: 'Ukážka výdavkov: {a}, {b} a {c}',
        specimen: 'Výdavky v novembri',
        foot: 'Pôvodné meny · kurzy sa aktualizujú raz denne',
        chip: 'Meny a karty',
        title: 'Eurá, koruny a hotovosť vedľa seba',
        text: [
          'Zapíšte nájom v eurách a výlet v českých korunách. Vyberte kartu alebo hotovosť a pozrite si výdavky podľa meny a spôsobu platby.',
          'Chcete jeden súčet? Zvoľte hlavnú menu. Obol ukáže približný súčet podľa posledného dostupného kurzu a pôvodné sumy zachová.',
        ],
      },
      {
        label: 'Ukážka: výdavky v októbri {before}, v novembri {after}, teda o {diff} menej',
        specimen: 'Výdavky po mesiacoch · {currency}',
        foot: 'O {diff} menej ako v októbri',
        chip: 'Štatistiky',
        title: 'Mesiac po mesiaci',
        text: ['Otvorte súhrn a porovnajte príjmy a výdavky s predchádzajúcim mesiacom. Rozpis podľa kariet a hotovosti vám pripomenie, kam peniaze odišli.'],
      },
      {
        label: 'Ukážka histórie: nájom zmenený z {before} na {after}',
        specimen: 'História · Nájom',
        amount: 'Suma {amount}',
        created: '1. okt · Vytvorené',
        edited: '12. nov · Upravené ručne',
        applies: 'Platí od novembra',
        chip: 'Prehľadnosť',
        title: 'Nič sa nemení potichu',
        text: ['Minulé mesiace sa nikdy neprepočítavajú samy. Keď opravíte starý záznam, história ukáže, čo bolo predtým a čo platí teraz.'],
      },
    ],
  },
  languages: {
    num: 'Jazyky',
    title: 'Trinásť jazykov',
    text: 'Obol je dostupný v 13 jazykoch. Jazyk môžete kedykoľvek zmeniť v nastaveniach. Názvy vašich kariet, skupín a záznamov zostanú tak, ako ste ich napísali.',
    listLabel: 'Jazyky rozhrania',
  },
  principles: {
    label: 'Ako Obol funguje',
    items: ['Jeden mesiac po druhom', 'Každá suma má svoju menu', 'Záznamy zostávajú v telefóne'],
  },
  start: {
    num: 'Začiatok',
    title: 'Začnite jedným záznamom',
    text: 'Zapíšte napríklad dnešnú kávu alebo nájom na budúci mesiac.',
    steps: [
      ['Zadajte sumu', 'Ťuknite na „+“. Suma je prvé pole, ktoré uvidíte.'],
      ['Doplňte podrobnosti', 'Zadajte názov a menu. Nové meny pridáte v nastaveniach. Dátum, karta a skupina sú voliteľné.'],
      ['Pozrite sa na mesiac', 'Skontrolujte nadchádzajúce platby alebo sa pozrite, čo je už zaplatené.'],
    ],
  },
  faq: {
    num: 'Otázky',
    title: 'Časté otázky',
    items: [
      ['Potrebujem účet?', 'Nie. Obol funguje bez prihlásenia. Vaše záznamy zostávajú vo vašom zariadení.'],
      ['Môžem preniesť záznamy do nového telefónu?', 'Áno, pomocou systémovej zálohy. V Androide sú dáta Obolu súčasťou zálohy Google a prenesú sa do nového zariadenia. V iPhone sú súčasťou zálohy iCloud. V nastaveniach si tiež môžete sami uložiť súbor so zálohou.'],
      ['Musím pripojiť banku?', 'Nie. Karta v Obole je len názov spôsobu platby. Záznamy pridávate ručne a aplikácia sa nikdy nepýta na zostatky na účtoch.'],
      ['Odkiaľ sú výmenné kurzy?', 'Kurzy sa raz denne načítavajú z ExchangeRate-API. Slúžia len na súčet v hlavnej mene. Sumy sa ukladajú v pôvodných menách.'],
      ['Prečo Obol?', 'Obol (ὀβολός) bola malá strieborná minca starovekého Grécka. Na aténskych oboloch bola razená sova bohyne Atény. Malá minca na každodenné výdavky, rovnako ako záznamy v Obole.'],
    ],
    feedback: {
      question: 'Ako navrhnúť zlepšenie?',
      github: 'Podeľte sa o nápad na GitHube',
      email: 'alebo nám napíšte cez formulár nižšie',
      label: 'Vaša správa',
      button: 'Otvoriť koncept e-mailu',
      subject: 'Spätná väzba · Obol',
      empty: 'Zadajte správu.',
    },
  },
  install: {
    num: 'Stiahnuť',
    titleA: 'Vezmite si Obol',
    titleB: 'so sebou',
    text: 'Obol je zadarmo na Google Play pre Android. Verzia pre iPhone príde neskôr.',
    button: 'Stiahnuť z Google Play',
    availability: 'Čoskoro na Google Play.',
    facts: ['Zadarmo', 'Bez reklám', 'Bez účtu', 'Teraz Android, iPhone neskôr'],
  },
  footer: {
    idea: 'Máte nápad pre Obol?',
    discuss: 'Prebrať na GitHube',
    privacy: 'Ochrana súkromia',
  },
  privacy: {
    eyebrow: 'Dokument',
    title: 'Zásady ochrany osobných údajov',
    description: 'Zásady ochrany osobných údajov aplikácie Obol: aké dáta aplikácia ukladá, aké požiadavky odosiela a ako dáta vymazať.',
    date: 'Platné od 3. decembra 2026',
    intro: 'Tieto zásady opisujú, ako mobilná aplikácia Obol zaobchádza s dátami. Obol je teraz dostupný pre Android, verzia pre iPhone je plánovaná. Obol je aplikácia na osobnú evidenciu príjmov a výdavkov. Funguje bez účtu, bez reklám a bez analytiky.',
    sections: [
      ['Stručne', `<ul>
      <li>Vývojár vaše dáta nezhromažďuje, neprijíma ani nepredáva.</li>
      <li>Všetky záznamy sú uložené iba vo vašom zariadení.</li>
      <li>Obol nemá vlastný server ani používateľské účty.</li>
    </ul>`],
      ['Aké dáta aplikácia ukladá', `<p>Aplikácia ukladá dáta, ktoré zadáte: príjmy a výdavky, sumy, meny, dátumy, názvy a popisy záznamov, skupiny, názvy kariet a spôsobov platby, históriu úprav záznamov a nastavenia. Čísla kariet ani údaje o bankových účtoch aplikácia nikdy nežiada. Karta v Obole je len názov spôsobu platby.</p>
    <p>Dáta sú uložené v úložisku aplikácie vo vašom zariadení a neodovzdávajú sa vývojárovi.</p>`],
      ['Výmenné kurzy', `<p>Ak používate viac mien, aplikácia raz denne sťahuje kurzy zo služby ExchangeRate-API (<code>open.er-api.com</code>). Požiadavka neobsahuje vaše záznamy ani iné osobné údaje. Ako pri každej požiadavke na internet služba získa IP adresu vášho zariadenia. Tieto dáta sa riadia <a href="https://www.exchangerate-api.com/terms">podmienkami ExchangeRate-API</a>.</p>`],
      ['Zálohy', `<p>Obol umožňuje operačnému systému zálohovať svoje dáta:</p>
    <ul>
      <li>v Androide cez Android Auto Backup do vášho účtu Google. Cloudová kópia sa vytvára iba so šifrovaním v zariadení (Android 9 a novší). Podporovaný je aj prenos do nového zariadenia;</li>
      <li>v iPhone cez zálohu iCloud, ak je v zariadení zapnutá.</li>
    </ul>
    <p>Tieto zálohy spravuje operačný systém a váš účet Google alebo Apple. Vývojár Obolu k nim nemá prístup. Vypnúť ich môžete v nastaveniach zariadenia.</p>
    <p>Súbor so zálohou môžete aj sami exportovať: v Androide sa uloží do priečinka, ktorý zvolíte, v iPhone ho zdieľate cez systémovú ponuku Zdieľať. Kam súbor pôjde, rozhodujete vy.</p>`],
      ['Povolenia', `<p>Prístup na internet aplikácia potrebuje len na stiahnutie výmenných kurzov. Nežiada o prístup ku kontaktom, fotoaparátu, polohe ani k iným osobným údajom.</p>`],
      ['Ako vymazať dáta', `<p>Odinštalujte aplikáciu alebo vymažte jej dáta v nastaveniach zariadenia. Zálohy vymažete v nastaveniach účtu Google (Disk Google → Zálohy) alebo v nastaveniach iCloudu.</p>`],
      ['Deti', `<p>Obol nie je určený deťom mladším ako 13 rokov a nezhromažďuje o nich žiadne údaje.</p>`],
      ['Zmeny zásad', `<p>Ak sa spôsob práce s dátami zmení, napríklad pribudne prihlásenie, aktualizujeme túto stránku a dátum hore ešte pred vydaním takej verzie.</p>`],
    ],
    contactTitle: 'Kontakt',
    contact: 'Otázky k ochrane súkromia môžete položiť na <a href="https://github.com/daaner/idee/issues">GitHube</a>',
    contactEmail: 'alebo e-mailom na',
  },
};
