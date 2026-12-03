export default {
  currencies: ['CZK', 'EUR', 'USD'],
  meta: {
    title: 'Obol — vaše peníze měsíc po měsíci',
    description: 'Obol je osobní evidence financí. Příjmy a výdaje po měsících, opakované platby, více měn a karet, historie úprav.',
    ogTitle: 'Obol — vaše peníze měsíc po měsíci',
    ogDescription: 'Osobní přehled příjmů a výdajů: opakované platby, více měn a karet, srovnání měsíců.',
  },
  ui: {
    skip: 'Přejít na obsah',
    home: 'Obol — úvod',
    navLabel: 'Na této stránce',
    nav: { demo: 'Ukázka', features: 'Funkce', faq: 'Otázky', install: 'Stáhnout' },
    tabsLabel: 'Sekce',
    tabs: { demo: 'Ukázka', features: 'Přehled', faq: 'Otázky', install: 'Stáhnout' },
    theme: 'Přepnout motiv',
    language: 'Jazyk',
  },
  hero: {
    eyebrow: 'Osobní finance · Raná verze',
    titleA: 'Peníze',
    titleB: 'měsíc po měsíci',
    text: 'Příjmy, výdaje a nadcházející platby v jednom deníku. Sledujte karty i hotovost, i když platíte v různých měnách.',
    demoCta: 'Vyzkoušet ukázku',
    installCta: 'Stáhnout z Google Play',
    etym: '— malá stříbrná mince starověkých Athén s Athéninou sovou.',
    release: 'Zdarma · Android',
  },
  demo: {
    meta: 'Interaktivní ukázka',
    month: 'Listopad 2026',
    caption: 'Přepněte měnu nebo označte platbu. Všechny záznamy v ukázce jsou smyšlené.',
    sticker: 'Částky v původních měnách',
    app: {
      title: 'Můj měsíc',
      currencyLabel: 'Měna ukázky',
      income: 'Příjmy',
      expenses: 'Výdaje',
      upcoming: 'Nadcházející',
      done: 'Proběhlo',
      allPaid: 'Všechny platby v ukázce jsou zaplacené',
      markPaid: 'Označit jako zaplacené',
      unmarkPaid: 'Zrušit označení platby',
      paidStatus: 'Platba zaplacena',
      pendingStatus: 'Platba čeká',
      card: 'Karta',
      cash: 'Hotovost',
      monthly: 'Měsíčně',
      rows: { rent: 'Nájem', groceries: 'Potraviny', salary: 'Výplata', phone: 'Mobilní tarif', ride: 'Doprava', work: 'Brigáda' },
    },
  },
  groupsLabel: 'Skupiny výdajů',
  groups: ['Potraviny', 'Kavárny a restaurace', 'Doprava', 'Bydlení', 'Energie a služby', 'Telefon a internet', 'Zdraví', 'Oblečení', 'Zábava', 'Předplatná', 'Vzdělávání', 'Dárky', 'Ostatní'],
  months: { oct: 'Říjen', nov: 'Listopad' },
  features: {
    num: 'Funkce',
    title: 'Co Obol ukáže',
    intro: 'Hlavní obrazovka ukazuje, co už přišlo a odešlo a které platby vás ještě čekají. Klepnutím na záznam zobrazíte podrobnosti.',
    items: [
      {
        label: 'Ukázka: nájem se opakuje každý měsíc',
        specimen: 'Opakovaný výdaj',
        item: 'Nájem',
        rows: ['Říjen · Zaplaceno', 'Listopad · Nová částka', 'Prosinec · Naplánováno'],
        chip: 'Opakované platby',
        title: 'Účty, které se opakují',
        text: [
          'Přidejte nájem nebo předplatné jednou a objeví se i v dalších měsících. Po zaplacení ho označte: zmizí z nadcházejících plateb a najdete ho v „Zobrazit zaplacené“.',
          'Změnila se cena? Upravte částku pro jeden měsíc nebo od tohoto měsíce dál. Minulé měsíce si své částky ponechají.',
        ],
      },
      {
        label: 'Ukázka výdajů: {a}, {b} a {c}',
        specimen: 'Výdaje v listopadu',
        foot: 'Původní měny · kurzy se aktualizují jednou denně',
        chip: 'Měny a karty',
        title: 'Koruny, eura a hotovost vedle sebe',
        text: [
          'Zapište nájem v korunách a výlet v eurech. Vyberte kartu nebo hotovost a prohlédněte si výdaje podle měny a způsobu platby.',
          'Chcete jeden součet? Zvolte hlavní měnu. Obol ukáže přibližný součet podle posledního dostupného kurzu a původní částky zachová.',
        ],
      },
      {
        label: 'Ukázka: výdaje v říjnu {before}, v listopadu {after}, tedy o {diff} méně',
        specimen: 'Výdaje po měsících · {currency}',
        foot: 'O {diff} méně než v říjnu',
        chip: 'Statistiky',
        title: 'Měsíc po měsíci',
        text: ['Otevřete souhrn a porovnejte příjmy a výdaje s předchozím měsícem. Rozpis podle karet a hotovosti vám připomene, kam peníze odešly.'],
      },
      {
        label: 'Ukázka historie: nájem změněn z {before} na {after}',
        specimen: 'Historie · Nájem',
        amount: 'Částka {amount}',
        created: '1. říj · Vytvořeno',
        edited: '12. lis · Upraveno ručně',
        applies: 'Platí od listopadu',
        chip: 'Přehlednost',
        title: 'Nic se nemění potichu',
        text: ['Minulé měsíce se nikdy nepřepočítávají samy. Když opravíte starý záznam, historie ukáže, co bylo předtím a co platí teď.'],
      },
    ],
  },
  languages: {
    num: 'Jazyky',
    title: 'Třináct jazyků',
    text: 'Obol je dostupný ve 13 jazycích. Jazyk můžete kdykoli změnit v nastavení. Názvy vašich karet, skupin a záznamů zůstanou tak, jak jste je napsali.',
    listLabel: 'Jazyky rozhraní',
  },
  principles: {
    label: 'Jak Obol funguje',
    items: ['Jeden měsíc po druhém', 'Každá částka má svou měnu', 'Záznamy zůstávají v telefonu'],
  },
  start: {
    num: 'Začátek',
    title: 'Začněte jedním záznamem',
    text: 'Zapište třeba dnešní kávu nebo nájem na příští měsíc.',
    steps: [
      ['Zadejte částku', 'Klepněte na „+“. Částka je první pole, které uvidíte.'],
      ['Doplňte podrobnosti', 'Zadejte název a měnu. Nové měny přidáte v nastavení. Datum, karta a skupina jsou volitelné.'],
      ['Podívejte se na měsíc', 'Zkontrolujte nadcházející platby nebo se podívejte, co už je zaplacené.'],
    ],
  },
  faq: {
    num: 'Otázky',
    title: 'Časté otázky',
    items: [
      ['Potřebuji účet?', 'Ne. Obol funguje bez přihlášení. Vaše záznamy zůstávají ve vašem zařízení.'],
      ['Můžu přenést záznamy do nového telefonu?', 'Ano, pomocí systémové zálohy. V Androidu jsou data Obolu součástí zálohy Google a přenesou se do nového zařízení. V iPhonu jsou součástí zálohy iCloud. V nastavení si také můžete sami uložit soubor se zálohou.'],
      ['Musím připojit banku?', 'Ne. Karta v Obolu je jen název způsobu platby. Záznamy přidáváte ručně a aplikace se nikdy neptá na zůstatky na účtech.'],
      ['Odkud jsou směnné kurzy?', 'Kurzy se jednou denně načítají z ExchangeRate-API. Slouží jen k součtu v hlavní měně. Částky se ukládají v původních měnách.'],
      ['Proč Obol?', 'Obol (ὀβολός) byla malá stříbrná mince starověkého Řecka. Na athénských obolech byla ražena sova bohyně Athény. Malá mince pro každodenní výdaje, stejně jako záznamy v Obolu.'],
    ],
    feedback: {
      question: 'Jak navrhnout zlepšení?',
      github: 'Podělte se o nápad na GitHubu',
      email: 'nebo nám napište přes formulář níže',
      label: 'Vaše zpráva',
      button: 'Otevřít koncept e-mailu',
      subject: 'Zpětná vazba · Obol',
      empty: 'Zadejte zprávu.',
    },
  },
  install: {
    num: 'Stáhnout',
    titleA: 'Vezměte si Obol',
    titleB: 's sebou',
    text: 'Obol je zdarma na Google Play pro Android. Verze pro iPhone přijde později.',
    button: 'Stáhnout z Google Play',
    availability: 'Brzy na Google Play.',
    facts: ['Zdarma', 'Bez reklam', 'Bez účtu', 'Teď Android, iPhone později'],
  },
  footer: {
    idea: 'Máte nápad pro Obol?',
    discuss: 'Probrat na GitHubu',
    privacy: 'Ochrana soukromí',
  },
  privacy: {
    eyebrow: 'Dokument',
    title: 'Zásady ochrany osobních údajů',
    description: 'Zásady ochrany osobních údajů aplikace Obol: jaká data aplikace ukládá, jaké požadavky odesílá a jak data smazat.',
    date: 'Platné od 3. prosince 2026',
    intro: 'Tyto zásady popisují, jak mobilní aplikace Obol zachází s daty. Obol je nyní dostupný pro Android, verze pro iPhone je plánovaná. Obol je aplikace pro osobní evidenci příjmů a výdajů. Funguje bez účtu, bez reklam a bez analytiky.',
    sections: [
      ['Stručně', `<ul>
      <li>Vývojář vaše data neshromažďuje, nepřijímá ani neprodává.</li>
      <li>Všechny záznamy jsou uloženy pouze ve vašem zařízení.</li>
      <li>Obol nemá vlastní server ani uživatelské účty.</li>
    </ul>`],
      ['Jaká data aplikace ukládá', `<p>Aplikace ukládá data, která zadáte: příjmy a výdaje, částky, měny, data, názvy a popisy záznamů, skupiny, názvy karet a způsobů platby, historii úprav záznamů a nastavení. Čísla karet ani údaje o bankovních účtech aplikace nikdy nežádá. Karta v Obolu je jen název způsobu platby.</p>
    <p>Data jsou uložena v úložišti aplikace ve vašem zařízení a nepředávají se vývojáři.</p>`],
      ['Směnné kurzy', `<p>Pokud používáte více měn, aplikace jednou denně stahuje kurzy ze služby ExchangeRate-API (<code>open.er-api.com</code>). Požadavek neobsahuje vaše záznamy ani jiné osobní údaje. Jako u každého požadavku na internet služba získá IP adresu vašeho zařízení. Tato data se řídí <a href="https://www.exchangerate-api.com/terms">podmínkami ExchangeRate-API</a>.</p>`],
      ['Zálohy', `<p>Obol umožňuje operačnímu systému zálohovat svá data:</p>
    <ul>
      <li>v Androidu přes Android Auto Backup do vašeho účtu Google. Cloudová kopie se vytváří pouze se šifrováním v zařízení (Android 9 a novější). Podporován je také přenos do nového zařízení;</li>
      <li>v iPhonu přes zálohu iCloud, pokud je v zařízení zapnutá.</li>
    </ul>
    <p>Tyto zálohy spravuje operační systém a váš účet Google nebo Apple. Vývojář Obolu k nim nemá přístup. Vypnout je můžete v nastavení zařízení.</p>
    <p>Soubor se zálohou můžete také sami exportovat: v Androidu se uloží do složky, kterou zvolíte, v iPhonu ho sdílíte přes systémovou nabídku Sdílet. Kam soubor půjde, rozhodujete vy.</p>`],
      ['Oprávnění', `<p>Přístup k internetu aplikace potřebuje jen ke stažení směnných kurzů. Nežádá o přístup ke kontaktům, fotoaparátu, poloze ani k jiným osobním údajům.</p>`],
      ['Jak smazat data', `<p>Odinstalujte aplikaci nebo vymažte její data v nastavení zařízení. Zálohy smažete v nastavení účtu Google (Disk Google → Zálohy) nebo v nastavení iCloudu.</p>`],
      ['Děti', `<p>Obol není určen dětem mladším 13 let a neshromažďuje o nich žádné údaje.</p>`],
      ['Změny zásad', `<p>Pokud se způsob práce s daty změní, například přibude přihlášení, aktualizujeme tuto stránku a datum nahoře ještě před vydáním takové verze.</p>`],
    ],
    contactTitle: 'Kontakt',
    contact: 'Dotazy k ochraně soukromí můžete položit na <a href="https://github.com/daaner/idee/issues">GitHubu</a>',
    contactEmail: 'nebo e-mailem na',
  },
};
