export default {
  currencies: ['PLN', 'EUR', 'GBP'],
  meta: {
    title: 'Obol — twoje pieniądze miesiąc po miesiącu',
    description: 'Obol to osobisty dziennik finansów. Przychody i wydatki według miesięcy, płatności cykliczne, wiele walut i kart, historia zmian.',
    ogTitle: 'Obol — twoje pieniądze miesiąc po miesiącu',
    ogDescription: 'Osobiste śledzenie przychodów i wydatków: płatności cykliczne, wiele walut i kart, porównanie miesięcy.',
  },
  ui: {
    skip: 'Przejdź do treści',
    home: 'Obol — strona główna',
    navLabel: 'Na tej stronie',
    nav: { demo: 'Demo', features: 'Funkcje', faq: 'Pytania', install: 'Pobierz' },
    tabsLabel: 'Sekcje',
    tabs: { demo: 'Demo', features: 'Przegląd', faq: 'Pytania', install: 'Pobierz' },
    theme: 'Zmień motyw',
    language: 'Język',
  },
  hero: {
    eyebrow: 'Finanse osobiste · Wczesna wersja',
    titleA: 'Pieniądze',
    titleB: 'miesiąc po miesiącu',
    text: 'Przychody, wydatki i nadchodzące płatności w jednym dzienniku. Śledź karty i gotówkę, nawet jeśli płacisz w różnych walutach.',
    demoCta: 'Wypróbuj demo',
    installCta: 'Pobierz z Google Play',
    etym: '— mała srebrna moneta starożytnych Aten z sową Ateny.',
    release: 'Za darmo · Android',
  },
  demo: {
    meta: 'Interaktywny przykład',
    month: 'Listopad 2026',
    caption: 'Zmień walutę albo oznacz płatność. Wszystkie wpisy w przykładzie są zmyślone.',
    sticker: 'Kwoty w oryginalnych walutach',
    app: {
      title: 'Mój miesiąc',
      currencyLabel: 'Waluta przykładu',
      income: 'Przychody',
      expenses: 'Wydatki',
      upcoming: 'Nadchodzące',
      done: 'Zrealizowane',
      allPaid: 'Wszystkie płatności w przykładzie są opłacone',
      markPaid: 'Oznacz jako opłacone',
      unmarkPaid: 'Cofnij oznaczenie płatności',
      paidStatus: 'Płatność opłacona',
      pendingStatus: 'Płatność oczekuje',
      card: 'Karta',
      cash: 'Gotówka',
      monthly: 'Co miesiąc',
      rows: { rent: 'Czynsz', groceries: 'Zakupy spożywcze', salary: 'Pensja', phone: 'Abonament komórkowy', ride: 'Transport', work: 'Dorywcza praca' },
    },
  },
  groupsLabel: 'Grupy wydatków',
  groups: ['Artykuły spożywcze', 'Kawiarnie i restauracje', 'Transport', 'Mieszkanie', 'Media', 'Telefon i internet', 'Zdrowie', 'Odzież', 'Rozrywka', 'Subskrypcje', 'Edukacja', 'Prezenty', 'Inne'],
  months: { oct: 'Październik', nov: 'Listopad' },
  features: {
    num: 'Funkcje',
    title: 'Co pokazuje Obol',
    intro: 'Ekran główny pokazuje, co już wpłynęło i wypłynęło oraz jakie płatności jeszcze przed tobą. Dotknij wpisu, aby zobaczyć szczegóły.',
    items: [
      {
        label: 'Przykład: czynsz powtarza się co miesiąc',
        specimen: 'Wydatek cykliczny',
        item: 'Czynsz',
        rows: ['Październik · Opłacono', 'Listopad · Nowa kwota', 'Grudzień · Zaplanowano'],
        chip: 'Płatności cykliczne',
        title: 'Rachunki, które wracają',
        text: [
          'Dodaj czynsz lub subskrypcję raz, a pojawi się w kolejnych miesiącach. Po zapłacie oznacz go: zniknie z listy nadchodzących płatności i znajdziesz go w „Pokaż opłacone”.',
          'Zmieniła się cena? Zmień kwotę na jeden miesiąc albo od tego miesiąca dalej. Poprzednie miesiące zachowują swoje kwoty.',
        ],
      },
      {
        label: 'Przykładowe wydatki: {a}, {b} i {c}',
        specimen: 'Wydatki w listopadzie',
        foot: 'Oryginalne waluty · kursy aktualizowane raz dziennie',
        chip: 'Waluty i karty',
        title: 'Złote, euro i gotówka obok siebie',
        text: [
          'Zapisz czynsz w złotych, a wyjazd w euro. Wybierz kartę lub gotówkę i zobacz wydatki według waluty i metody płatności.',
          'Potrzebujesz jednej sumy? Wybierz walutę główną. Obol pokaże przybliżoną sumę według ostatniego dostępnego kursu i zachowa oryginalne kwoty.',
        ],
      },
      {
        label: 'Przykład: wydatki w październiku {before}, w listopadzie {after}, czyli o {diff} mniej',
        specimen: 'Wydatki według miesięcy · {currency}',
        foot: 'O {diff} mniej niż w październiku',
        chip: 'Statystyki',
        title: 'Miesiąc do miesiąca',
        text: ['Otwórz podsumowanie, aby porównać przychody i wydatki z poprzednim miesiącem. Podział na karty i gotówkę pomoże przypomnieć sobie, na co poszły pieniądze.'],
      },
      {
        label: 'Przykładowa historia: czynsz zmieniony z {before} na {after}',
        specimen: 'Historia · Czynsz',
        amount: 'Kwota {amount}',
        created: '1 paź · Utworzono',
        edited: '12 lis · Zmieniono ręcznie',
        applies: 'Obowiązuje od listopada',
        chip: 'Przejrzystość',
        title: 'Nic nie zmienia się po cichu',
        text: ['Poprzednie miesiące nigdy nie są przeliczane same. Jeśli poprawisz stary wpis, historia pokaże, co było wcześniej i co jest teraz.'],
      },
    ],
  },
  languages: {
    num: 'Języki',
    title: 'Trzynaście języków',
    text: 'Obol jest dostępny w 13 językach. Język możesz zmienić w ustawieniach w dowolnej chwili. Nazwy twoich kart, grup i wpisów pozostają takie, jak je zapisałeś.',
    listLabel: 'Języki interfejsu',
  },
  principles: {
    label: 'Jak działa Obol',
    items: ['Jeden miesiąc naraz', 'Każda kwota ma swoją walutę', 'Wpisy zostają w telefonie'],
  },
  start: {
    num: 'Start',
    title: 'Zacznij od jednego wpisu',
    text: 'Zapisz na przykład dzisiejszą kawę albo czynsz na przyszły miesiąc.',
    steps: [
      ['Wpisz kwotę', 'Dotknij „+”. Kwota to pierwsze pole, które zobaczysz.'],
      ['Dodaj szczegóły', 'Podaj nazwę i walutę. Nowe waluty dodasz w ustawieniach. Data, karta i grupa są opcjonalne.'],
      ['Zajrzyj do miesiąca', 'Sprawdź nadchodzące płatności albo zobacz, co jest już opłacone.'],
    ],
  },
  faq: {
    num: 'Pytania',
    title: 'Częste pytania',
    items: [
      ['Czy potrzebuję konta?', 'Nie. Obol działa bez logowania. Twoje wpisy zostają na twoim urządzeniu.'],
      ['Czy mogę przenieść wpisy na nowy telefon?', 'Tak, za pomocą systemowej kopii zapasowej. Na Androidzie dane Obol są częścią kopii zapasowej Google i trafiają na nowe urządzenie. Na iPhonie są częścią kopii iCloud. W ustawieniach możesz też samodzielnie zapisać plik kopii zapasowej.'],
      ['Czy muszę łączyć bank?', 'Nie. Karta w Obol to tylko nazwa metody płatności. Wpisy dodajesz ręcznie, a aplikacja nigdy nie pyta o salda kont.'],
      ['Skąd pochodzą kursy walut?', 'Kursy są aktualizowane raz dziennie z ExchangeRate-API. Służą tylko do sumy w walucie głównej. Kwoty są zapisywane w oryginalnych walutach.'],
      ['Dlaczego Obol?', 'Obol (ὀβολός) był małą srebrną monetą starożytnej Grecji. Na ateńskich obolach wybijano sowę Ateny. Mała moneta na codzienne wydatki, tak jak wpisy w Obol.'],
    ],
    feedback: {
      question: 'Jak zaproponować ulepszenie?',
      github: 'Podziel się pomysłem na GitHubie',
      email: 'albo napisz do nas przez formularz poniżej',
      label: 'Twoja wiadomość',
      button: 'Otwórz szkic e-maila',
      subject: 'Opinia o Obol',
      empty: 'Wpisz wiadomość.',
    },
  },
  install: {
    num: 'Pobierz',
    titleA: 'Zabierz Obol',
    titleB: 'ze sobą',
    text: 'Obol jest bezpłatny w Google Play na Androida. Wersja na iPhone’a pojawi się później.',
    button: 'Pobierz z Google Play',
    availability: 'Wkrótce w Google Play.',
    facts: ['Za darmo', 'Bez reklam', 'Bez konta', 'Teraz Android, iPhone później'],
  },
  footer: {
    idea: 'Masz pomysł na Obol?',
    discuss: 'Porozmawiaj na GitHubie',
    privacy: 'Prywatność',
  },
  privacy: {
    eyebrow: 'Dokument',
    title: 'Polityka prywatności',
    description: 'Polityka prywatności Obol: jakie dane przechowuje aplikacja, jakie wysyła zapytania i jak usunąć dane.',
    date: 'Obowiązuje od 3 grudnia 2026 r.',
    intro: 'Ta polityka opisuje, jak aplikacja mobilna Obol postępuje z danymi. Obol jest obecnie dostępny na Androida, wersja na iPhone’a jest planowana. Obol to aplikacja do osobistego śledzenia przychodów i wydatków. Działa bez konta, bez reklam i bez analityki.',
    sections: [
      ['W skrócie', `<ul>
      <li>Twórca aplikacji nie zbiera, nie otrzymuje i nie sprzedaje twoich danych.</li>
      <li>Wszystkie wpisy są przechowywane wyłącznie na twoim urządzeniu.</li>
      <li>Obol nie ma własnego serwera ani kont użytkowników.</li>
    </ul>`],
      ['Jakie dane przechowuje aplikacja', `<p>Aplikacja przechowuje dane, które wprowadzasz: przychody i wydatki, kwoty, waluty, daty, nazwy i opisy wpisów, grupy, nazwy kart i metod płatności, historię zmian wpisów oraz ustawienia. Aplikacja nigdy nie prosi o numery kart ani dane kont bankowych. Karta w Obol to tylko nazwa metody płatności.</p>
    <p>Dane są przechowywane w pamięci aplikacji na twoim urządzeniu i nie są przekazywane twórcy.</p>`],
      ['Kursy walut', `<p>Jeśli używasz kilku walut, aplikacja raz dziennie pobiera kursy z serwisu ExchangeRate-API (<code>open.er-api.com</code>). Zapytanie nie zawiera wpisów ani innych danych osobowych. Jak przy każdym zapytaniu do internetu serwis otrzymuje adres IP urządzenia. Dane te podlegają <a href="https://www.exchangerate-api.com/terms">warunkom ExchangeRate-API</a>.</p>`],
      ['Kopie zapasowe', `<p>Obol pozwala systemowi operacyjnemu tworzyć kopie zapasowe swoich danych:</p>
    <ul>
      <li>na Androidzie przez Android Auto Backup na twoim koncie Google. Kopia w chmurze powstaje tylko z szyfrowaniem na urządzeniu (Android 9 i nowsze). Obsługiwane jest też przeniesienie na nowe urządzenie;</li>
      <li>na iPhonie przez kopię zapasową iCloud, jeśli jest włączona na urządzeniu.</li>
    </ul>
    <p>Tymi kopiami zarządza system operacyjny i twoje konto Google lub Apple. Twórca Obol nie ma do nich dostępu. Możesz je wyłączyć w ustawieniach urządzenia.</p>
    <p>Możesz też samodzielnie wyeksportować plik kopii zapasowej: na Androidzie zapisuje się on w wybranym przez ciebie folderze, na iPhonie udostępniasz go przez systemowe menu Udostępnij. To ty decydujesz, dokąd trafi plik.</p>`],
      ['Uprawnienia', `<p>Aplikacja potrzebuje dostępu do internetu tylko do pobierania kursów walut. Nie prosi o dostęp do kontaktów, aparatu, lokalizacji ani innych danych osobowych.</p>`],
      ['Jak usunąć dane', `<p>Odinstaluj aplikację lub wyczyść jej dane w ustawieniach urządzenia. Aby usunąć kopie zapasowe, użyj ustawień konta Google (Dysk Google → Kopie zapasowe) lub iCloud.</p>`],
      ['Dzieci', `<p>Obol nie jest przeznaczony dla dzieci poniżej 13 roku życia i nie zbiera o nich danych.</p>`],
      ['Zmiany polityki', `<p>Jeśli sposób przetwarzania danych się zmieni, na przykład pojawi się logowanie, zaktualizujemy tę stronę i datę u góry przed wydaniem takiej wersji.</p>`],
    ],
    contactTitle: 'Kontakt',
    contact: 'Pytania dotyczące prywatności możesz zadać na <a href="https://github.com/daaner/idee/issues">GitHubie</a>',
    contactEmail: 'lub e-mailem na adres',
  },
};
