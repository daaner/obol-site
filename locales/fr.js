export default {
  currencies: ['EUR', 'CHF', 'GBP'],
  meta: {
    title: 'Obol — votre argent, mois par mois',
    description: 'Obol est un carnet de comptes personnel. Revenus et dépenses par mois, paiements récurrents, plusieurs devises et cartes, historique des modifications.',
    ogTitle: 'Obol — votre argent, mois par mois',
    ogDescription: 'Suivi personnel des revenus et des dépenses : paiements récurrents, plusieurs devises et cartes, comparaison des mois.',
  },
  ui: {
    skip: 'Aller au contenu',
    home: 'Obol — accueil',
    navLabel: 'Sur cette page',
    nav: { demo: 'Démo', features: 'Fonctions', faq: 'Questions', install: 'Télécharger' },
    tabsLabel: 'Sections',
    tabs: { demo: 'Démo', features: 'Aperçu', faq: 'Questions', install: 'Télécharger' },
    theme: 'Changer de thème',
    language: 'Langue',
  },
  hero: {
    eyebrow: 'Budget personnel · Version préliminaire',
    titleA: 'L’argent',
    titleB: 'mois par mois',
    text: 'Revenus, dépenses et paiements à venir dans un seul carnet. Suivez vos cartes et vos espèces, même si vous payez dans plusieurs devises.',
    demoCta: 'Essayer la démo',
    installCta: 'Disponible sur Google Play',
    etym: '— une petite pièce d’argent de l’Athènes antique, frappée de la chouette d’Athéna.',
    release: 'Gratuit · Android',
  },
  demo: {
    meta: 'Exemple interactif',
    month: 'Novembre 2026',
    caption: 'Changez de devise ou marquez un paiement. Toutes les opérations de l’exemple sont fictives.',
    sticker: 'Montants dans leur devise d’origine',
    app: {
      title: 'Mon mois',
      currencyLabel: 'Devise de l’exemple',
      income: 'Revenus',
      expenses: 'Dépenses',
      upcoming: 'À venir',
      done: 'Déjà passé',
      allPaid: 'Tous les paiements de l’exemple sont réglés',
      markPaid: 'Marquer comme payé',
      unmarkPaid: 'Annuler le paiement',
      paidStatus: 'Paiement effectué',
      pendingStatus: 'Paiement en attente',
      card: 'Carte',
      cash: 'Espèces',
      monthly: 'Mensuel',
      rows: { rent: 'Loyer', groceries: 'Courses', salary: 'Salaire', phone: 'Forfait mobile', ride: 'Transports', work: 'Petit boulot' },
    },
  },
  groupsLabel: 'Catégories de dépenses',
  groups: ['Courses', 'Cafés et restaurants', 'Transports', 'Logement', 'Charges', 'Téléphone et Internet', 'Santé', 'Vêtements', 'Loisirs', 'Abonnements', 'Éducation', 'Cadeaux', 'Autres'],
  months: { oct: 'Octobre', nov: 'Novembre' },
  features: {
    num: 'Fonctions',
    title: 'Ce que montre Obol',
    intro: 'L’écran principal montre ce qui est déjà entré et sorti, et les paiements encore à venir. Touchez une opération pour voir ses détails.',
    items: [
      {
        label: 'Exemple : le loyer revient chaque mois',
        specimen: 'Dépense récurrente',
        item: 'Loyer',
        rows: ['Octobre · Payé', 'Novembre · Nouveau montant', 'Décembre · Prévu'],
        chip: 'Paiements récurrents',
        title: 'Les factures qui reviennent',
        text: [
          'Ajoutez un loyer ou un abonnement une seule fois : il apparaît les mois suivants. Marquez-le une fois payé : il quitte la liste des paiements à venir et reste visible dans « Afficher les opérations payées ».',
          'Le prix a changé ? Modifiez le montant pour un seul mois ou à partir de ce mois. Les mois passés gardent leurs montants.',
        ],
      },
      {
        label: 'Exemple de dépenses : {a}, {b} et {c}',
        specimen: 'Dépenses de novembre',
        foot: 'Devises d’origine · taux mis à jour une fois par jour',
        chip: 'Devises et cartes',
        title: 'Euros, francs et espèces côte à côte',
        text: [
          'Notez le loyer en euros et un voyage en francs suisses. Choisissez une carte ou des espèces et voyez vos dépenses par devise et par moyen de paiement.',
          'Besoin d’un total ? Choisissez une devise principale. Obol affiche un total approximatif au dernier taux disponible et conserve les montants d’origine.',
        ],
      },
      {
        label: 'Exemple : dépenses de {before} en octobre et de {after} en novembre, soit {diff} de moins',
        specimen: 'Dépenses par mois · {currency}',
        foot: '{diff} de moins qu’en octobre',
        chip: 'Statistiques',
        title: 'Mois après mois',
        text: ['Ouvrez le bilan pour comparer revenus et dépenses avec le mois précédent. La répartition par carte et espèces vous aide à retrouver où est passé l’argent.'],
      },
      {
        label: 'Exemple d’historique : loyer modifié de {before} à {after}',
        specimen: 'Historique · Loyer',
        amount: 'Montant {amount}',
        created: '1er oct. · Créé',
        edited: '12 nov. · Modifié à la main',
        applies: 'À partir de novembre',
        chip: 'Transparence',
        title: 'Rien ne change en silence',
        text: ['Les mois passés ne sont jamais recalculés tout seuls. Si vous corrigez une ancienne opération, l’historique montre l’avant et l’après.'],
      },
    ],
  },
  languages: {
    num: 'Langues',
    title: 'Treize langues',
    text: 'Obol existe en 13 langues. Changez de langue à tout moment dans les réglages. Les noms de vos cartes, catégories et opérations restent tels que vous les avez écrits.',
    listLabel: 'Langues de l’interface',
  },
  principles: {
    label: 'Le principe d’Obol',
    items: ['Un mois à la fois', 'Chaque montant garde sa devise', 'Vos données restent sur votre téléphone'],
  },
  start: {
    num: 'Démarrer',
    title: 'Commencez par une opération',
    text: 'Par exemple, notez le café d’aujourd’hui ou ajoutez le loyer du mois prochain.',
    steps: [
      ['Saisissez le montant', 'Touchez « + ». Le montant est le premier champ affiché.'],
      ['Ajoutez les détails', 'Indiquez un nom et une devise. Ajoutez de nouvelles devises dans les réglages. Date, carte et catégorie sont facultatives.'],
      ['Regardez votre mois', 'Consultez les paiements à venir ou ce qui est déjà payé.'],
    ],
  },
  faq: {
    num: 'Questions',
    title: 'Questions fréquentes',
    items: [
      ['Faut-il un compte ?', 'Non. Obol fonctionne sans connexion. Vos données restent sur votre appareil.'],
      ['Puis-je transférer mes données sur un nouveau téléphone ?', 'Oui, avec la sauvegarde du système. Sur Android, les données d’Obol font partie de votre sauvegarde Google et passent sur le nouvel appareil. Sur iPhone, elles font partie de la sauvegarde iCloud. Dans les réglages, vous pouvez aussi enregistrer vous-même un fichier de sauvegarde.'],
      ['Faut-il connecter ma banque ?', 'Non. Une carte dans Obol n’est que le nom d’un moyen de paiement. Vous saisissez les opérations à la main, et l’app ne demande jamais vos soldes bancaires.'],
      ['D’où viennent les taux de change ?', 'Les taux sont mis à jour une fois par jour depuis ExchangeRate-API. Ils servent uniquement au total dans votre devise principale. Les montants restent enregistrés dans leur devise d’origine.'],
      ['Pourquoi Obol ?', 'L’obole (ὀβολός) était une petite pièce d’argent de la Grèce antique. Les oboles athéniennes portaient la chouette d’Athéna. Une petite pièce pour les dépenses du quotidien, comme les opérations dans Obol.'],
    ],
    feedback: {
      question: 'Comment proposer une amélioration ?',
      github: 'Partagez votre idée sur GitHub',
      email: 'ou écrivez-nous avec le formulaire ci-dessous',
      label: 'Votre message',
      button: 'Ouvrir un brouillon d’e-mail',
      subject: 'Avis sur Obol',
      empty: 'Veuillez saisir un message.',
    },
  },
  install: {
    num: 'Télécharger',
    titleA: 'Emportez Obol',
    titleB: 'partout',
    text: 'Obol est gratuit sur Google Play pour Android. La version iPhone arrivera plus tard.',
    button: 'Disponible sur Google Play',
    availability: 'Bientôt sur Google Play.',
    facts: ['Gratuit', 'Sans publicité', 'Sans compte', 'Android maintenant, iPhone plus tard'],
  },
  footer: {
    idea: 'Une idée pour Obol ?',
    discuss: 'En discuter sur GitHub',
    privacy: 'Confidentialité',
  },
  privacy: {
    eyebrow: 'Document',
    title: 'Politique de confidentialité',
    description: 'Politique de confidentialité d’Obol : quelles données l’app conserve, quelles requêtes elle envoie et comment supprimer vos données.',
    date: 'En vigueur depuis le 3 décembre 2026',
    intro: 'Cette politique explique comment l’application mobile Obol traite les données. Obol est actuellement disponible sur Android ; une version iPhone est prévue. Obol est un carnet personnel de revenus et de dépenses. L’app fonctionne sans compte, sans publicité et sans outil d’analyse.',
    sections: [
      ['En bref', `<ul>
      <li>Le développeur ne collecte, ne reçoit et ne vend pas vos données.</li>
      <li>Toutes les opérations sont stockées uniquement sur votre appareil.</li>
      <li>Obol n’a ni serveur ni comptes utilisateur.</li>
    </ul>`],
      ['Données conservées par l’app', `<p>L’app conserve les données que vous saisissez : revenus et dépenses, montants, devises, dates, noms et descriptions des opérations, catégories, noms des cartes et moyens de paiement, historique des modifications et réglages. L’app ne demande jamais de numéro de carte ni de coordonnées bancaires. Une carte dans Obol n’est que le nom d’un moyen de paiement.</p>
    <p>Ces données restent dans le stockage de l’app sur votre appareil et ne sont pas envoyées au développeur.</p>`],
      ['Taux de change', `<p>Si vous utilisez plusieurs devises, l’app télécharge les taux une fois par jour depuis ExchangeRate-API (<code>open.er-api.com</code>). La requête ne contient ni opérations ni autres données personnelles. Comme pour toute requête sur Internet, le service reçoit l’adresse IP de votre appareil. Ces données relèvent des <a href="https://www.exchangerate-api.com/terms">conditions d’ExchangeRate-API</a>.</p>`],
      ['Sauvegardes', `<p>Obol autorise le système d’exploitation à sauvegarder ses données :</p>
    <ul>
      <li>sur Android, via Android Auto Backup dans votre compte Google. La copie dans le cloud n’est créée qu’avec un chiffrement sur l’appareil (Android 9 et versions ultérieures). Le transfert vers un nouvel appareil est aussi pris en charge ;</li>
      <li>sur iPhone, via la sauvegarde iCloud si elle est activée sur votre appareil.</li>
    </ul>
    <p>Ces sauvegardes sont gérées par le système et par votre compte Google ou Apple. Le développeur d’Obol n’y a pas accès. Vous pouvez les désactiver dans les réglages de l’appareil.</p>
    <p>Vous pouvez aussi exporter vous-même un fichier de sauvegarde : sur Android, il est enregistré dans le dossier de votre choix ; sur iPhone, vous le partagez via le menu Partager du système. C’est vous qui décidez où va le fichier.</p>`],
      ['Autorisations', `<p>L’app a besoin d’Internet uniquement pour télécharger les taux de change. Elle ne demande l’accès ni à vos contacts, ni à l’appareil photo, ni à votre position, ni à d’autres données personnelles.</p>`],
      ['Supprimer vos données', `<p>Désinstallez l’app ou effacez ses données dans les réglages de l’appareil. Pour supprimer les sauvegardes, utilisez les paramètres de votre compte Google (Google Drive → Sauvegardes) ou d’iCloud.</p>`],
      ['Enfants', `<p>Obol ne s’adresse pas aux enfants de moins de 13 ans et ne collecte aucune donnée les concernant.</p>`],
      ['Modifications de cette politique', `<p>Si le traitement des données change, par exemple avec l’ajout d’une connexion, nous mettrons à jour cette page et la date en haut avant la sortie de cette version.</p>`],
    ],
    contactTitle: 'Contact',
    contact: 'Vous pouvez poser vos questions sur la confidentialité sur <a href="https://github.com/daaner/idee/issues">GitHub</a>',
    contactEmail: 'ou par e-mail à',
  },
};
