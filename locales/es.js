export default {
  currencies: ['EUR', 'USD', 'GBP'],
  meta: {
    title: 'Obol — tu dinero, mes a mes',
    description: 'Obol es un diario personal de finanzas. Ingresos y gastos por mes, pagos recurrentes, varias divisas y tarjetas, historial de cambios.',
    ogTitle: 'Obol — tu dinero, mes a mes',
    ogDescription: 'Control personal de ingresos y gastos: pagos recurrentes, varias divisas y tarjetas, comparación entre meses.',
  },
  ui: {
    skip: 'Ir al contenido',
    home: 'Obol — inicio',
    navLabel: 'En esta página',
    nav: { demo: 'Demo', features: 'Funciones', faq: 'Preguntas', install: 'Descargar' },
    tabsLabel: 'Secciones',
    tabs: { demo: 'Demo', features: 'Resumen', faq: 'Preguntas', install: 'Descargar' },
    theme: 'Cambiar tema',
    language: 'Idioma',
  },
  hero: {
    eyebrow: 'Finanzas personales · Versión temprana',
    titleA: 'Tu dinero',
    titleB: 'mes a mes',
    text: 'Ingresos, gastos y pagos pendientes en un solo diario. Controla tarjetas y efectivo, aunque pagues en distintas divisas.',
    demoCta: 'Probar la demo',
    installCta: 'Descargar en Google Play',
    etym: '— una pequeña moneda de plata de la antigua Atenas, acuñada con la lechuza de Atenea.',
    release: 'Gratis · Android',
  },
  demo: {
    meta: 'Ejemplo interactivo',
    month: 'Noviembre de 2026',
    caption: 'Cambia la divisa o marca un pago. Todos los movimientos del ejemplo son inventados.',
    sticker: 'Importes en su divisa original',
    app: {
      title: 'Mi mes',
      currencyLabel: 'Divisa del ejemplo',
      income: 'Ingresos',
      expenses: 'Gastos',
      upcoming: 'Pendiente',
      done: 'Realizado',
      allPaid: 'Todos los pagos del ejemplo están pagados',
      markPaid: 'Marcar como pagado',
      unmarkPaid: 'Quitar marca de pago',
      paidStatus: 'Pago realizado',
      pendingStatus: 'Pago pendiente',
      card: 'Tarjeta',
      cash: 'Efectivo',
      monthly: 'Mensual',
      rows: { rent: 'Alquiler', groceries: 'Supermercado', salary: 'Sueldo', phone: 'Tarifa móvil', ride: 'Transporte', work: 'Trabajo extra' },
    },
  },
  groupsLabel: 'Grupos de gastos',
  groups: ['Supermercado', 'Cafeterías y restaurantes', 'Transporte', 'Vivienda', 'Suministros', 'Telefonía e Internet', 'Salud', 'Ropa', 'Ocio', 'Suscripciones', 'Educación', 'Regalos', 'Otros'],
  months: { oct: 'Octubre', nov: 'Noviembre' },
  features: {
    num: 'Funciones',
    title: 'Lo que muestra Obol',
    intro: 'La pantalla principal muestra lo que ya ha entrado y salido y qué pagos quedan por delante. Toca un movimiento para ver sus detalles.',
    items: [
      {
        label: 'Ejemplo: el alquiler se repite cada mes',
        specimen: 'Gasto recurrente',
        item: 'Alquiler',
        rows: ['Octubre · Pagado', 'Noviembre · Nuevo importe', 'Diciembre · Previsto'],
        chip: 'Pagos recurrentes',
        title: 'Facturas que se repiten',
        text: [
          'Añade el alquiler o una suscripción una vez y aparecerá en los meses siguientes. Cuando pagues, márcalo: sale de la lista de pendientes y lo encontrarás en «Mostrar pagados».',
          '¿Ha cambiado el precio? Cambia el importe para un solo mes o desde este mes en adelante. Los meses anteriores conservan sus importes.',
        ],
      },
      {
        label: 'Ejemplo de gastos: {a}, {b} y {c}',
        specimen: 'Gastos de noviembre',
        foot: 'Divisas originales · los tipos se actualizan una vez al día',
        chip: 'Divisas y tarjetas',
        title: 'Euros, dólares y efectivo juntos',
        text: [
          'Anota el alquiler en euros y un viaje en dólares. Elige tarjeta o efectivo y mira tus gastos por divisa y por forma de pago.',
          '¿Quieres un total? Elige una divisa principal. Obol muestra un total aproximado al último tipo disponible y conserva los importes originales.',
        ],
      },
      {
        label: 'Ejemplo: gastos de {before} en octubre y {after} en noviembre, {diff} menos',
        specimen: 'Gastos por mes · {currency}',
        foot: '{diff} menos que en octubre',
        chip: 'Estadísticas',
        title: 'Mes a mes',
        text: ['Abre el resumen para comparar ingresos y gastos con el mes anterior. El desglose por tarjeta y efectivo te ayuda a recordar adónde fue el dinero.'],
      },
      {
        label: 'Ejemplo de historial: alquiler cambiado de {before} a {after}',
        specimen: 'Historial · Alquiler',
        amount: 'Importe {amount}',
        created: '1 oct · Creado',
        edited: '12 nov · Editado a mano',
        applies: 'Desde noviembre',
        chip: 'Transparencia',
        title: 'Nada cambia en silencio',
        text: ['Los meses pasados nunca se recalculan solos. Si corriges un movimiento antiguo, el historial muestra cómo era y cómo es ahora.'],
      },
    ],
  },
  languages: {
    num: 'Idiomas',
    title: 'Trece idiomas',
    text: 'Obol está disponible en 13 idiomas. Cambia el idioma cuando quieras en los ajustes. Los nombres de tus tarjetas, grupos y movimientos quedan tal como los escribiste.',
    listLabel: 'Idiomas de la interfaz',
  },
  principles: {
    label: 'Cómo funciona Obol',
    items: ['Un mes cada vez', 'Cada importe conserva su divisa', 'Tus datos se quedan en el móvil'],
  },
  start: {
    num: 'Empezar',
    title: 'Empieza con un movimiento',
    text: 'Por ejemplo, anota el café de hoy o el alquiler del mes que viene.',
    steps: [
      ['Introduce el importe', 'Toca «+». El importe es el primer campo que verás.'],
      ['Añade los detalles', 'Indica un nombre y una divisa. Las divisas nuevas se añaden en los ajustes. Fecha, tarjeta y grupo son opcionales.'],
      ['Mira tu mes', 'Revisa los pagos pendientes o lo que ya está pagado.'],
    ],
  },
  faq: {
    num: 'Preguntas',
    title: 'Preguntas frecuentes',
    items: [
      ['¿Necesito una cuenta?', 'No. Obol funciona sin iniciar sesión. Tus movimientos se quedan en tu dispositivo.'],
      ['¿Puedo pasar mis datos a un móvil nuevo?', 'Sí, con la copia de seguridad del sistema. En Android, los datos de Obol forman parte de tu copia de seguridad de Google y pasan al dispositivo nuevo. En iPhone forman parte de la copia de iCloud. En los ajustes también puedes guardar tú mismo un archivo de copia de seguridad.'],
      ['¿Tengo que conectar mi banco?', 'No. Una tarjeta en Obol es solo el nombre de una forma de pago. Añades los movimientos a mano y la aplicación nunca pide saldos bancarios.'],
      ['¿De dónde salen los tipos de cambio?', 'Los tipos se actualizan una vez al día desde ExchangeRate-API. Solo se usan para el total en tu divisa principal. Los importes se guardan en su divisa original.'],
      ['¿Por qué Obol?', 'El óbolo (ὀβολός) era una pequeña moneda de plata de la antigua Grecia. Los óbolos atenienses llevaban la lechuza de Atenea. Una moneda pequeña para los gastos de cada día, igual que los movimientos en Obol.'],
    ],
    feedback: {
      question: '¿Cómo puedo proponer una mejora?',
      github: 'Comparte tu idea en GitHub',
      email: 'o escríbenos con el formulario de abajo',
      label: 'Tu mensaje',
      button: 'Abrir borrador de correo',
      subject: 'Comentarios sobre Obol',
      empty: 'Escribe un mensaje.',
    },
  },
  install: {
    num: 'Descargar',
    titleA: 'Lleva Obol',
    titleB: 'contigo',
    text: 'Obol es gratis en Google Play para Android. La versión para iPhone llegará más adelante.',
    button: 'Descargar en Google Play',
    availability: 'Pronto en Google Play.',
    facts: ['Gratis', 'Sin anuncios', 'Sin cuenta', 'Ahora Android, iPhone después'],
  },
  footer: {
    idea: '¿Tienes una idea para Obol?',
    discuss: 'Coméntala en GitHub',
    privacy: 'Privacidad',
  },
  privacy: {
    eyebrow: 'Documento',
    title: 'Política de privacidad',
    description: 'Política de privacidad de Obol: qué datos guarda la aplicación, qué solicitudes envía y cómo borrar tus datos.',
    date: 'Vigente desde el 3 de diciembre de 2026',
    intro: 'Esta política explica cómo trata los datos la aplicación móvil Obol. Obol está disponible ahora para Android y hay una versión para iPhone prevista. Obol es una aplicación para llevar tus ingresos y gastos personales. Funciona sin cuenta, sin anuncios y sin analítica.',
    sections: [
      ['En resumen', `<ul>
      <li>El desarrollador no recopila, no recibe ni vende tus datos.</li>
      <li>Todos los movimientos se guardan solo en tu dispositivo.</li>
      <li>Obol no tiene servidor propio ni cuentas de usuario.</li>
    </ul>`],
      ['Qué datos guarda la aplicación', `<p>La aplicación guarda los datos que introduces: ingresos y gastos, importes, divisas, fechas, nombres y descripciones de movimientos, grupos, nombres de tarjetas y formas de pago, el historial de cambios y tus ajustes. La aplicación nunca pide números de tarjeta ni datos de cuentas bancarias. Una tarjeta en Obol es solo el nombre de una forma de pago.</p>
    <p>Estos datos se guardan en el almacenamiento de la aplicación en tu dispositivo y no se envían al desarrollador.</p>`],
      ['Tipos de cambio', `<p>Si usas varias divisas, la aplicación descarga los tipos una vez al día desde ExchangeRate-API (<code>open.er-api.com</code>). La solicitud no contiene movimientos ni otros datos personales. Como en cualquier solicitud a Internet, el servicio recibe la dirección IP del dispositivo. Esos datos se rigen por las <a href="https://www.exchangerate-api.com/terms">condiciones de ExchangeRate-API</a>.</p>`],
      ['Copias de seguridad', `<p>Obol permite al sistema operativo hacer copias de seguridad de sus datos:</p>
    <ul>
      <li>en Android, mediante Android Auto Backup en tu cuenta de Google. La copia en la nube solo se crea con cifrado en el dispositivo (Android 9 y posteriores). También se admite la transferencia a un dispositivo nuevo;</li>
      <li>en iPhone, mediante la copia de seguridad de iCloud, si está activada en el dispositivo.</li>
    </ul>
    <p>Estas copias las gestiona el sistema operativo y tu cuenta de Google o Apple. El desarrollador de Obol no tiene acceso a ellas. Puedes desactivarlas en los ajustes del dispositivo.</p>
    <p>También puedes exportar tú mismo un archivo de copia de seguridad: en Android se guarda en la carpeta que elijas y en iPhone lo compartes desde el menú Compartir del sistema. Tú decides adónde va el archivo.</p>`],
      ['Permisos', `<p>La aplicación solo necesita Internet para descargar los tipos de cambio. No pide acceso a tus contactos, cámara, ubicación ni otros datos personales.</p>`],
      ['Cómo borrar tus datos', `<p>Desinstala la aplicación o borra sus datos en los ajustes del dispositivo. Para borrar las copias de seguridad, usa los ajustes de tu cuenta de Google (Google Drive → Copias de seguridad) o de iCloud.</p>`],
      ['Menores', `<p>Obol no está dirigida a menores de 13 años y no recopila datos sobre ellos.</p>`],
      ['Cambios en esta política', `<p>Si cambia la forma de tratar los datos, por ejemplo al añadir el inicio de sesión, actualizaremos esta página y la fecha de arriba antes de publicar esa versión.</p>`],
    ],
    contactTitle: 'Contacto',
    contact: 'Puedes hacer preguntas sobre privacidad en <a href="https://github.com/daaner/idee/issues">GitHub</a>',
    contactEmail: 'o por correo a',
  },
};
