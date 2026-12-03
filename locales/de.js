export default {
  currencies: ['EUR', 'CHF', 'USD'],
  meta: {
    title: 'Obol — Ihr Geld Monat für Monat',
    description: 'Obol ist ein persönliches Haushaltsbuch. Einnahmen und Ausgaben nach Monaten, wiederkehrende Zahlungen, mehrere Währungen und Karten, Änderungsverlauf.',
    ogTitle: 'Obol — Ihr Geld Monat für Monat',
    ogDescription: 'Persönliche Übersicht über Einnahmen und Ausgaben: wiederkehrende Zahlungen, mehrere Währungen und Karten, Monatsvergleich.',
  },
  ui: {
    skip: 'Zum Inhalt',
    home: 'Obol — Startseite',
    navLabel: 'Auf dieser Seite',
    nav: { demo: 'Demo', features: 'Funktionen', faq: 'Fragen', install: 'Download' },
    tabsLabel: 'Bereiche',
    tabs: { demo: 'Demo', features: 'Überblick', faq: 'Fragen', install: 'Download' },
    theme: 'Design wechseln',
    language: 'Sprache',
  },
  hero: {
    eyebrow: 'Haushaltsbuch · Frühe Version',
    titleA: 'Geld',
    titleB: 'Monat für Monat',
    text: 'Einnahmen, Ausgaben und anstehende Zahlungen in einem Buch. Behalten Sie Karten und Bargeld im Blick, auch wenn Sie in verschiedenen Währungen zahlen.',
    demoCta: 'Demo ausprobieren',
    installCta: 'Bei Google Play laden',
    etym: '— eine kleine Silbermünze des antiken Athen, geprägt mit der Eule der Athene.',
    release: 'Kostenlos · Android',
  },
  demo: {
    meta: 'Interaktives Beispiel',
    month: 'November 2026',
    caption: 'Wechseln Sie die Währung oder markieren Sie eine Zahlung. Alle Einträge im Beispiel sind erfunden.',
    sticker: 'Beträge in Originalwährung',
    app: {
      title: 'Mein Monat',
      currencyLabel: 'Beispielwährung',
      income: 'Einnahmen',
      expenses: 'Ausgaben',
      upcoming: 'Anstehend',
      done: 'Erledigt',
      allPaid: 'Alle Zahlungen im Beispiel sind bezahlt',
      markPaid: 'Als bezahlt markieren',
      unmarkPaid: 'Markierung aufheben',
      paidStatus: 'Zahlung erledigt',
      pendingStatus: 'Zahlung ausstehend',
      card: 'Karte',
      cash: 'Bargeld',
      monthly: 'Monatlich',
      rows: { rent: 'Miete', groceries: 'Lebensmittel', salary: 'Gehalt', phone: 'Handyvertrag', ride: 'Verkehr', work: 'Nebenjob' },
    },
  },
  groupsLabel: 'Ausgabengruppen',
  groups: ['Lebensmittel', 'Cafés und Restaurants', 'Verkehr', 'Wohnen', 'Nebenkosten', 'Telefon und Internet', 'Gesundheit', 'Kleidung', 'Unterhaltung', 'Abos', 'Bildung', 'Geschenke', 'Sonstiges'],
  months: { oct: 'Oktober', nov: 'November' },
  features: {
    num: 'Funktionen',
    title: 'Was Obol zeigt',
    intro: 'Der Startbildschirm zeigt, was schon eingegangen und ausgegeben ist und welche Zahlungen noch anstehen. Tippen Sie auf einen Eintrag, um Details zu sehen.',
    items: [
      {
        label: 'Beispiel: Die Miete wiederholt sich jeden Monat',
        specimen: 'Wiederkehrende Ausgabe',
        item: 'Miete',
        rows: ['Oktober · Bezahlt', 'November · Neuer Betrag', 'Dezember · Geplant'],
        chip: 'Wiederkehrende Zahlungen',
        title: 'Rechnungen, die wiederkommen',
        text: [
          'Fügen Sie Miete oder ein Abo einmal hinzu, und es erscheint in den folgenden Monaten. Markieren Sie es nach der Zahlung: Es verschwindet aus den anstehenden Zahlungen und ist unter „Bezahlte anzeigen“ zu finden.',
          'Preis geändert? Ändern Sie den Betrag für einen Monat oder ab diesem Monat. Frühere Monate behalten ihre Beträge.',
        ],
      },
      {
        label: 'Beispielausgaben: {a}, {b} und {c}',
        specimen: 'Ausgaben im November',
        foot: 'Originalwährungen · Kurse werden täglich aktualisiert',
        chip: 'Währungen und Karten',
        title: 'Euro, Franken und Bargeld nebeneinander',
        text: [
          'Tragen Sie die Miete in Euro und eine Reise in Franken ein. Wählen Sie Karte oder Bargeld und sehen Sie Ihre Ausgaben nach Währung und Zahlungsart.',
          'Sie möchten eine Gesamtsumme? Wählen Sie eine Hauptwährung. Obol zeigt eine ungefähre Summe zum letzten verfügbaren Kurs und behält die Originalbeträge.',
        ],
      },
      {
        label: 'Beispiel: Ausgaben im Oktober {before}, im November {after}, also {diff} weniger',
        specimen: 'Ausgaben pro Monat · {currency}',
        foot: '{diff} weniger als im Oktober',
        chip: 'Statistik',
        title: 'Monat für Monat',
        text: ['Öffnen Sie die Übersicht, um Einnahmen und Ausgaben mit dem Vormonat zu vergleichen. Die Aufteilung nach Karte und Bargeld zeigt, wohin das Geld gegangen ist.'],
      },
      {
        label: 'Beispielverlauf: Miete von {before} auf {after} geändert',
        specimen: 'Verlauf · Miete',
        amount: 'Betrag {amount}',
        created: '1. Okt. · Erstellt',
        edited: '12. Nov. · Manuell geändert',
        applies: 'Ab November',
        chip: 'Transparenz',
        title: 'Nichts ändert sich heimlich',
        text: ['Frühere Monate werden nie von selbst neu berechnet. Wenn Sie einen alten Eintrag korrigieren, zeigt der Verlauf, was vorher war und was jetzt gilt.'],
      },
    ],
  },
  languages: {
    num: 'Sprachen',
    title: 'Dreizehn Sprachen',
    text: 'Obol gibt es in 13 Sprachen. Die Sprache lässt sich jederzeit in den Einstellungen ändern. Namen von Karten, Gruppen und Einträgen bleiben so, wie Sie sie geschrieben haben.',
    listLabel: 'Sprachen der Oberfläche',
  },
  principles: {
    label: 'So funktioniert Obol',
    items: ['Ein Monat nach dem anderen', 'Jeder Betrag behält seine Währung', 'Ihre Einträge bleiben auf dem Handy'],
  },
  start: {
    num: 'Start',
    title: 'Beginnen Sie mit einem Eintrag',
    text: 'Tragen Sie zum Beispiel den Kaffee von heute oder die Miete für nächsten Monat ein.',
    steps: [
      ['Betrag eingeben', 'Tippen Sie auf „+“. Der Betrag ist das erste Feld.'],
      ['Details ergänzen', 'Geben Sie Name und Währung an. Neue Währungen fügen Sie in den Einstellungen hinzu. Datum, Karte und Gruppe sind optional.'],
      ['Monat ansehen', 'Prüfen Sie anstehende Zahlungen oder sehen Sie, was schon bezahlt ist.'],
    ],
  },
  faq: {
    num: 'Fragen',
    title: 'Häufige Fragen',
    items: [
      ['Brauche ich ein Konto?', 'Nein. Obol funktioniert ohne Anmeldung. Ihre Einträge bleiben auf Ihrem Gerät.'],
      ['Kann ich meine Einträge auf ein neues Handy übertragen?', 'Ja, über die Systemsicherung. Unter Android sind die Daten von Obol Teil Ihrer Google-Sicherung und werden auf ein neues Gerät übertragen. Auf dem iPhone sind sie Teil des iCloud-Backups. In den Einstellungen können Sie außerdem selbst eine Sicherungsdatei speichern.'],
      ['Muss ich meine Bank verbinden?', 'Nein. Eine Karte in Obol ist nur der Name einer Zahlungsart. Sie erfassen Einträge von Hand, und die App fragt nie nach Kontoständen.'],
      ['Woher kommen die Wechselkurse?', 'Die Kurse werden einmal täglich von ExchangeRate-API geladen. Sie dienen nur der Gesamtsumme in Ihrer Hauptwährung. Beträge werden in ihrer Originalwährung gespeichert.'],
      ['Warum Obol?', 'Der Obolos (ὀβολός) war eine kleine Silbermünze im antiken Griechenland. Athenische Obolen zeigten die Eule der Athene. Eine kleine Münze für alltägliche Ausgaben, genau wie die Einträge in Obol.'],
    ],
    feedback: {
      question: 'Wie kann ich eine Verbesserung vorschlagen?',
      github: 'Teilen Sie Ihre Idee auf GitHub',
      email: 'oder schreiben Sie uns über das Formular unten',
      label: 'Ihre Nachricht',
      button: 'E-Mail-Entwurf öffnen',
      subject: 'Feedback zu Obol',
      empty: 'Bitte geben Sie eine Nachricht ein.',
    },
  },
  install: {
    num: 'Download',
    titleA: 'Nehmen Sie Obol',
    titleB: 'mit',
    text: 'Obol ist kostenlos bei Google Play für Android erhältlich. Die iPhone-Version folgt später.',
    button: 'Bei Google Play laden',
    availability: 'Bald bei Google Play.',
    facts: ['Kostenlos', 'Keine Werbung', 'Kein Konto', 'Jetzt Android, iPhone später'],
  },
  footer: {
    idea: 'Eine Idee für Obol?',
    discuss: 'Auf GitHub diskutieren',
    privacy: 'Datenschutz',
  },
  privacy: {
    eyebrow: 'Dokument',
    title: 'Datenschutzerklärung',
    description: 'Datenschutzerklärung von Obol: welche Daten die App speichert, welche Anfragen sie sendet und wie Sie Ihre Daten löschen.',
    date: 'Gültig ab 3. Dezember 2026',
    intro: 'Diese Erklärung beschreibt, wie die mobile App Obol mit Daten umgeht. Obol ist derzeit für Android verfügbar, eine iPhone-Version ist geplant. Obol ist ein persönliches Haushaltsbuch für Einnahmen und Ausgaben. Die App funktioniert ohne Konto, ohne Werbung und ohne Analyse.',
    sections: [
      ['Kurz gesagt', `<ul>
      <li>Der Entwickler erhebt, empfängt und verkauft Ihre Daten nicht.</li>
      <li>Alle Einträge werden nur auf Ihrem Gerät gespeichert.</li>
      <li>Obol hat keinen eigenen Server und keine Benutzerkonten.</li>
    </ul>`],
      ['Welche Daten die App speichert', `<p>Die App speichert die Daten, die Sie eingeben: Einnahmen und Ausgaben, Beträge, Währungen, Daten, Namen und Beschreibungen von Einträgen, Gruppen, Namen von Karten und Zahlungsarten, den Änderungsverlauf der Einträge und Ihre Einstellungen. Kartennummern oder Bankverbindungen fragt die App nie ab. Eine Karte in Obol ist nur der Name einer Zahlungsart.</p>
    <p>Diese Daten liegen im Speicher der App auf Ihrem Gerät und werden nicht an den Entwickler übertragen.</p>`],
      ['Wechselkurse', `<p>Wenn Sie mehrere Währungen nutzen, lädt die App einmal täglich Kurse von ExchangeRate-API (<code>open.er-api.com</code>). Die Anfrage enthält keine Einträge und keine anderen personenbezogenen Daten. Wie bei jeder Internetanfrage erhält der Dienst die IP-Adresse Ihres Geräts. Dafür gelten die <a href="https://www.exchangerate-api.com/terms">Bedingungen von ExchangeRate-API</a>.</p>`],
      ['Sicherungen', `<p>Obol erlaubt dem Betriebssystem, seine Daten zu sichern:</p>
    <ul>
      <li>unter Android über Android Auto Backup in Ihr Google-Konto. Die Cloud-Kopie wird nur mit Verschlüsselung auf dem Gerät erstellt (Android 9 und neuer). Die Übertragung auf ein neues Gerät wird ebenfalls unterstützt;</li>
      <li>auf dem iPhone über das iCloud-Backup, wenn es auf Ihrem Gerät aktiviert ist.</li>
    </ul>
    <p>Diese Sicherungen werden vom Betriebssystem und Ihrem Google- oder Apple-Konto verwaltet. Der Entwickler von Obol hat keinen Zugriff darauf. Sie können sie in den Geräteeinstellungen deaktivieren.</p>
    <p>Sie können auch selbst eine Sicherungsdatei exportieren: Unter Android wird sie in einem von Ihnen gewählten Ordner gespeichert, auf dem iPhone teilen Sie sie über das Teilen-Menü des Systems. Wohin die Datei geht, entscheiden Sie.</p>`],
      ['Berechtigungen', `<p>Die App benötigt Internetzugriff nur zum Laden der Wechselkurse. Sie fragt nicht nach Zugriff auf Kontakte, Kamera, Standort oder andere persönliche Daten.</p>`],
      ['Daten löschen', `<p>Deinstallieren Sie die App oder löschen Sie ihre Daten in den Geräteeinstellungen. Um Sicherungen zu löschen, nutzen Sie die Einstellungen Ihres Google-Kontos (Google Drive → Sicherungen) oder von iCloud.</p>`],
      ['Kinder', `<p>Obol richtet sich nicht an Kinder unter 13 Jahren und erhebt keine Daten über sie.</p>`],
      ['Änderungen dieser Erklärung', `<p>Wenn sich der Umgang mit Daten ändert, etwa wenn eine Anmeldung hinzukommt, aktualisieren wir diese Seite und das Datum oben, bevor diese Version erscheint.</p>`],
    ],
    contactTitle: 'Kontakt',
    contact: 'Fragen zum Datenschutz können Sie auf <a href="https://github.com/daaner/idee/issues">GitHub</a> stellen',
    contactEmail: 'oder per E-Mail an',
  },
};
