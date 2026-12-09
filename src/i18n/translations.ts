import { WalletLanguage } from '../types/wallet';

export const SUPPORTED_LANGUAGES: { code: WalletLanguage; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'nl', label: 'Nederlands' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
];

export interface TranslationTree {
  app: {
    name: string;
    myCards: string;
    scanCard: string;
    generator: string;
    addShop: string;
    settings: string;
  };
  wallet: {
    heading: string;
    cardCountSingle: string;
    cardCountPlural: string;
    favoriteCount: string;
    searchPlaceholder: string;
    clearSearch: string;
    filterAll: string;
    filterFavorites: string;
    filterQr: string;
    filterBarcode: string;
    sortRecent: string;
    sortFrequent: string;
    sortAlpha: string;
    sortCustom: string;
    noCardNumber: string;
    tapToOpen: string;
    addAnotherCard: string;
    favoriteToggle: string;
    emptyTitle: string;
    emptyDesc: string;
    emptyCta: string;
    emptyScanCta: string;
    quickAddTitle: string;
    noResultsTitle: string;
    noResultsDesc: string;
    resetFilters: string;
  };
  pass: {
    memberNote: string;
    cardNumber: string;
    copyNumber: string;
    copied: string;
    showAsQr: string;
    showAsBarcode: string;
    formatLabel: string;
    brightMode: string;
    exitBrightMode: string;
    downloadSvg: string;
    editCard: string;
    deleteCard: string;
    deleteConfirmTitle: string;
    deleteConfirmMsg: string;
    confirmDelete: string;
    cancel: string;
    usedTimes: string;
    noCodeYet: string;
    addCodeNow: string;
  };
  shopModal: {
    addTitle: string;
    editTitle: string;
    shopNameLabel: string;
    shopNamePlaceholder: string;
    pickStoreLogo: string;
    searchStores: string;
    cardColorLabel: string;
    cardNumberLabel: string;
    cardNumberPlaceholder: string;
    scanBtn: string;
    codeFormatLabel: string;
    formatQr: string;
    formatBarcode: string;
    barcodeSymbology: string;
    formatAuto: string;
    noteLabel: string;
    notePlaceholder: string;
    previewLabel: string;
    logoMatched: string;
    monogramFallback: string;
    createBtn: string;
    saveBtn: string;
    cancelBtn: string;
  };
  scanner: {
    title: string;
    hint: string;
    uploadBtn: string;
    dropHint: string;
    switchCamera: string;
    torch: string;
    close: string;
    starting: string;
    noCamera: string;
    notFound: string;
    resultTitle: string;
    detectedType: string;
    saveToWallet: string;
    openInGenerator: string;
    copyValue: string;
    scanAgain: string;
  };
  generator: {
    title: string;
    subtitle: string;
    valueLabel: string;
    valuePlaceholder: string;
    scanToFill: string;
    formatLabel: string;
    qrOption: string;
    barcodeAutoOption: string;
    previewTitle: string;
    emptyPreview: string;
    saveAsShop: string;
    downloadSvg: string;
    downloadPng: string;
    copyValue: string;
    activeSymbology: string;
  };
  settings: {
    title: string;
    appearance: string;
    themeLight: string;
    themeDark: string;
    themeSystem: string;
    language: string;
    languageDesc: string;
    defaultSort: string;
    defaultSortDesc: string;
    adLabel: string;
    adPlaceholder: string;
    adHint: string;
    backupTitle: string;
    exportJson: string;
    importJson: string;
    pasteJson: string;
    resetData: string;
    resetConfirmTitle: string;
    resetConfirmMsg: string;
    resetConfirmBtn: string;
    pasteModalTitle: string;
    pasteModalPlaceholder: string;
    importBtn: string;
    close: string;
  };
  footer: {
    share: string;
    follow: string;
    github: string;
    shareCopied: string;
    sponsored: string;
  };
  toasts: {
    addedShop: string;
    updatedShop: string;
    deletedShop: string;
    copiedNumber: string;
    copiedValue: string;
    downloadedCode: string;
    exportedWallet: string;
    importedWallet: string;
    invalidImport: string;
    resetDone: string;
    scanned: string;
  };
}

const en: TranslationTree = {
  app: {
    name: 'CustomerCard',
    myCards: 'My Cards',
    scanCard: 'Scan',
    generator: 'Generator',
    addShop: 'Add Shop',
    settings: 'Settings',
  },
  wallet: {
    heading: 'Loyalty Card Wallet',
    cardCountSingle: '1 card',
    cardCountPlural: '{count} cards',
    favoriteCount: '{count} favorites',
    searchPlaceholder: 'Search shops, card numbers, or notes…',
    clearSearch: 'Clear search',
    filterAll: 'All',
    filterFavorites: 'Favorites',
    filterQr: 'QR Codes',
    filterBarcode: 'Barcodes',
    sortRecent: 'Recently added',
    sortFrequent: 'Most used',
    sortAlpha: 'A–Z',
    sortCustom: 'Custom order',
    noCardNumber: 'No card number yet',
    tapToOpen: 'Tap to show card',
    addAnotherCard: 'Add new shop card',
    favoriteToggle: 'Toggle favorite',
    emptyTitle: 'Your card wallet is ready',
    emptyDesc: 'Add your supermarkets and favorite stores to keep every loyalty card, barcode, and QR code one tap away at checkout.',
    emptyCta: 'Add First Shop',
    emptyScanCta: 'Scan a Card',
    quickAddTitle: 'Quick add a popular store',
    noResultsTitle: 'No matching cards',
    noResultsDesc: 'No saved shops matched your current search or filter.',
    resetFilters: 'Show all cards',
  },
  pass: {
    memberNote: 'Note',
    cardNumber: 'Card number',
    copyNumber: 'Copy number',
    copied: 'Copied',
    showAsQr: 'Show as QR Code',
    showAsBarcode: 'Show as Barcode',
    formatLabel: 'Format',
    brightMode: 'Checkout Brightness',
    exitBrightMode: 'Normal view',
    downloadSvg: 'Save SVG',
    editCard: 'Edit shop',
    deleteCard: 'Delete',
    deleteConfirmTitle: 'Delete {shop} card?',
    deleteConfirmMsg: 'This will remove {shop} and its saved customer card from your wallet.',
    confirmDelete: 'Delete Card',
    cancel: 'Cancel',
    usedTimes: 'Opened {count} times',
    noCodeYet: 'No card number saved for this shop yet.',
    addCodeNow: 'Scan or enter card number',
  },
  shopModal: {
    addTitle: 'Add Customer Card',
    editTitle: 'Edit Shop Card',
    shopNameLabel: 'Shop name',
    shopNamePlaceholder: 'Enter shop name',
    pickStoreLogo: 'Choose from supported stores',
    searchStores: 'Filter stores…',
    cardColorLabel: 'Card color',
    cardNumberLabel: 'Customer card number / QR value',
    cardNumberPlaceholder: 'Enter or scan barcode / QR code',
    scanBtn: 'Scan',
    codeFormatLabel: 'Code type',
    formatQr: 'QR Code',
    formatBarcode: 'Barcode',
    barcodeSymbology: 'Barcode format',
    formatAuto: 'Auto-detect',
    noteLabel: 'Note / member tier (optional)',
    notePlaceholder: 'e.g. Family card, Bonus tier, PIN 1234…',
    previewLabel: 'Live code preview',
    logoMatched: 'Official logo matched',
    monogramFallback: 'Custom store monogram badge',
    createBtn: 'Save to Wallet',
    saveBtn: 'Save Changes',
    cancelBtn: 'Cancel',
  },
  scanner: {
    title: 'Scan QR or Barcode',
    hint: 'Point your camera at a loyalty card barcode or QR code',
    uploadBtn: 'Upload photo / screenshot',
    dropHint: 'Or drag and drop an image file here',
    switchCamera: 'Switch camera',
    torch: 'Flashlight',
    close: 'Close',
    starting: 'Starting camera…',
    noCamera: 'Camera unavailable or permission denied. Upload a photo or screenshot instead.',
    notFound: 'No QR code or barcode was detected in that image.',
    resultTitle: 'Code Detected',
    detectedType: 'Symbology',
    saveToWallet: 'Save as Shop Card',
    openInGenerator: 'Open in Generator',
    copyValue: 'Copy Value',
    scanAgain: 'Scan Another',
  },
  generator: {
    title: 'QR & Barcode Generator',
    subtitle: 'Generate crisp, checkout-ready QR codes and 1D barcodes offline, then save them directly to your wallet or download as SVG/PNG.',
    valueLabel: 'Card number, text, or URL',
    valuePlaceholder: 'e.g. 2620001234567 or https://…',
    scanToFill: 'Scan code',
    formatLabel: 'Output format',
    qrOption: 'QR Code',
    barcodeAutoOption: 'Barcode (Auto)',
    previewTitle: 'Generated Code',
    emptyPreview: 'Enter any number or text on the left to generate a scannable QR code or barcode.',
    saveAsShop: 'Save as Shop Card',
    downloadSvg: 'Download SVG',
    downloadPng: 'Download PNG',
    copyValue: 'Copy Value',
    activeSymbology: 'Rendered as {format}',
  },
  settings: {
    title: 'Settings',
    appearance: 'Appearance',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeSystem: 'System',
    language: 'Language',
    languageDesc: 'Choose interface language',
    defaultSort: 'Default card order',
    defaultSortDesc: 'Order used on the home grid',
    adLabel: 'Advertisement banner URL or HTML',
    adPlaceholder: '/ad/ad.html or <a href="..."><img src="..."></a>',
    adHint: '809×500 (1.618:1) banner loaded from URL or anchor-image HTML',
    backupTitle: 'Backup & Restore',
    exportJson: 'Export cards (JSON)',
    importJson: 'Import JSON file',
    pasteJson: 'Paste JSON',
    resetData: 'Reset wallet data',
    resetConfirmTitle: 'Reset all saved cards?',
    resetConfirmMsg: 'This will permanently delete all shops and customer cards from this browser.',
    resetConfirmBtn: 'Reset Wallet',
    pasteModalTitle: 'Paste Wallet JSON',
    pasteModalPlaceholder: 'Paste exported wallet JSON here…',
    importBtn: 'Import Cards',
    close: 'Done',
  },
  footer: {
    share: 'Share',
    follow: 'Follow',
    github: 'GitHub',
    shareCopied: 'App link copied to clipboard',
    sponsored: 'Advertisement',
  },
  toasts: {
    addedShop: 'Added {name} to wallet',
    updatedShop: 'Updated {name}',
    deletedShop: 'Removed {name}',
    copiedNumber: 'Card number copied',
    copiedValue: 'Value copied to clipboard',
    downloadedCode: 'Downloaded {format}',
    exportedWallet: 'Exported wallet backup',
    importedWallet: 'Imported {count} shop cards',
    invalidImport: 'Could not read wallet JSON data',
    resetDone: 'Wallet reset',
    scanned: 'Detected {type}',
  },
};

const nl: TranslationTree = {
  app: {
    name: 'CustomerCard',
    myCards: 'Mijn Kaarten',
    scanCard: 'Scannen',
    generator: 'Generator',
    addShop: 'Winkel toevoegen',
    settings: 'Instellingen',
  },
  wallet: {
    heading: 'Klantenkaarten',
    cardCountSingle: '1 kaart',
    cardCountPlural: '{count} kaarten',
    favoriteCount: '{count} favorieten',
    searchPlaceholder: 'Zoek winkels, kaartnummers of notities…',
    clearSearch: 'Zoekopdracht wissen',
    filterAll: 'Alles',
    filterFavorites: 'Favorieten',
    filterQr: 'QR-codes',
    filterBarcode: 'Barcodes',
    sortRecent: 'Recent toegevoegd',
    sortFrequent: 'Meest gebruikt',
    sortAlpha: 'A–Z',
    sortCustom: 'Eigen volgorde',
    noCardNumber: 'Nog geen kaartnummer',
    tapToOpen: 'Tik om kaart te tonen',
    addAnotherCard: 'Nieuwe winkelkaart toevoegen',
    favoriteToggle: 'Favoriet wisselen',
    emptyTitle: 'Je kaartenportemonnee is klaar',
    emptyDesc: 'Voeg je favoriete supermarkten en winkels toe zodat elke klantenkaart, barcode en QR-code direct klaarstaat aan de kassa.',
    emptyCta: 'Eerste winkel toevoegen',
    emptyScanCta: 'Kaart scannen',
    quickAddTitle: 'Snel een populaire winkel toevoegen',
    noResultsTitle: 'Geen kaarten gevonden',
    noResultsDesc: 'Geen enkele opgeslagen winkel komt overeen met je zoekopdracht.',
    resetFilters: 'Toon alle kaarten',
  },
  pass: {
    memberNote: 'Notitie',
    cardNumber: 'Kaartnummer',
    copyNumber: 'Nummer kopiëren',
    copied: 'Gekopieerd',
    showAsQr: 'Toon als QR-code',
    showAsBarcode: 'Toon als Barcode',
    formatLabel: 'Formaat',
    brightMode: 'Kassa-helderheid',
    exitBrightMode: 'Normale weergave',
    downloadSvg: 'SVG opslaan',
    editCard: 'Winkel bewerken',
    deleteCard: 'Verwijderen',
    deleteConfirmTitle: '{shop}-kaart verwijderen?',
    deleteConfirmMsg: 'Hiermee verwijder je {shop} en het opgeslagen kaartnummer uit je portemonnee.',
    confirmDelete: 'Kaart verwijderen',
    cancel: 'Annuleren',
    usedTimes: '{count} keer geopend',
    noCodeYet: 'Nog geen kaartnummer opgeslagen voor deze winkel.',
    addCodeNow: 'Scan of typ kaartnummer',
  },
  shopModal: {
    addTitle: 'Klantenkaart toevoegen',
    editTitle: 'Winkelkaart bewerken',
    shopNameLabel: 'Winkelnaam',
    shopNamePlaceholder: 'Voer winkelnaam in',
    pickStoreLogo: 'Kies uit ondersteunde winkels',
    searchStores: 'Winkels filteren…',
    cardColorLabel: 'Kaartkleur',
    cardNumberLabel: 'Klantenkaartnummer / QR-waarde',
    cardNumberPlaceholder: 'Typ of scan barcode / QR-code',
    scanBtn: 'Scannen',
    codeFormatLabel: 'Codetype',
    formatQr: 'QR-code',
    formatBarcode: 'Barcode',
    barcodeSymbology: 'Barcodeformaat',
    formatAuto: 'Automatisch',
    noteLabel: 'Notitie / pasinfo (optioneel)',
    notePlaceholder: 'bijv. Gezinskaart, Bonuskaart…',
    previewLabel: 'Live voorbeeld',
    logoMatched: 'Officieel logo gekoppeld',
    monogramFallback: 'Eigen winkelmonogram',
    createBtn: 'Opslaan in portemonnee',
    saveBtn: 'Wijzigingen opslaan',
    cancelBtn: 'Annuleren',
  },
  scanner: {
    title: 'QR of Barcode scannen',
    hint: 'Richt de camera op de barcode of QR-code van je klantenkaart',
    uploadBtn: 'Foto / screenshot uploaden',
    dropHint: 'Of sleep een afbeelding hierheen',
    switchCamera: 'Camera wisselen',
    torch: 'Zaklamp',
    close: 'Sluiten',
    starting: 'Camera starten…',
    noCamera: 'Geen cameratoegang. Upload in plaats daarvan een foto of screenshot.',
    notFound: 'Geen QR-code of barcode gedetecteerd in die afbeelding.',
    resultTitle: 'Code gedetecteerd',
    detectedType: 'Type',
    saveToWallet: 'Opslaan als winkelkaart',
    openInGenerator: 'Openen in Generator',
    copyValue: 'Kopieer waarde',
    scanAgain: 'Opnieuw scannen',
  },
  generator: {
    title: 'QR & Barcode Generator',
    subtitle: 'Genereer haarscherpe QR-codes en 1D-barcodes offline en sla ze direct op als winkelkaart of download als SVG/PNG.',
    valueLabel: 'Kaartnummer, tekst of URL',
    valuePlaceholder: 'bijv. 2620001234567 of https://…',
    scanToFill: 'Code scannen',
    formatLabel: 'Uitvoerformaat',
    qrOption: 'QR-code',
    barcodeAutoOption: 'Barcode (Auto)',
    previewTitle: 'Gegenereerde code',
    emptyPreview: 'Voer links een nummer of tekst in om een scanbare QR-code of barcode te genereren.',
    saveAsShop: 'Opslaan als winkelkaart',
    downloadSvg: 'Download SVG',
    downloadPng: 'Download PNG',
    copyValue: 'Kopieer waarde',
    activeSymbology: 'Weergegeven als {format}',
  },
  settings: {
    title: 'Instellingen',
    appearance: 'Weergave',
    themeLight: 'Licht',
    themeDark: 'Donker',
    themeSystem: 'Systeem',
    language: 'Taal',
    languageDesc: 'Kies de interfacetaal',
    defaultSort: 'Standaardvolgorde',
    defaultSortDesc: 'Volgorde op het startscherm',
    adLabel: 'Advertentie-URL of HTML',
    adPlaceholder: '/ad/ad.html of <a href="..."><img src="..."></a>',
    adHint: '809×500 (1.618:1) banner geladen via URL of HTML-code',
    backupTitle: 'Back-up & herstel',
    exportJson: 'Kaarten exporteren (JSON)',
    importJson: 'JSON-bestand importeren',
    pasteJson: 'JSON plakken',
    resetData: 'Portemonnee resetten',
    resetConfirmTitle: 'Alle opgeslagen kaarten wissen?',
    resetConfirmMsg: 'Alle winkels en klantenkaarten worden permanent uit deze browser gewist.',
    resetConfirmBtn: 'Alles wissen',
    pasteModalTitle: 'Portemonnee-JSON plakken',
    pasteModalPlaceholder: 'Plak hier je geëxporteerde JSON…',
    importBtn: 'Kaarten importeren',
    close: 'Klaar',
  },
  footer: {
    share: 'Delen',
    follow: 'Volgen',
    github: 'GitHub',
    shareCopied: 'Link gekopieerd',
    sponsored: 'Advertentie',
  },
  toasts: {
    addedShop: '{name} toegevoegd',
    updatedShop: '{name} bijgewerkt',
    deletedShop: '{name} verwijderd',
    copiedNumber: 'Kaartnummer gekopieerd',
    copiedValue: 'Waarde gekopieerd',
    downloadedCode: '{format} gedownload',
    exportedWallet: 'Back-up geëxporteerd',
    importedWallet: '{count} winkelkaarten geïmporteerd',
    invalidImport: 'Ongeldige JSON-gegevens',
    resetDone: 'Portemonnee gereset',
    scanned: '{type} gescand',
  },
};

const es: TranslationTree = {
  app: {
    name: 'CustomerCard',
    myCards: 'Mis Tarjetas',
    scanCard: 'Escanear',
    generator: 'Generador',
    addShop: 'Añadir tienda',
    settings: 'Ajustes',
  },
  wallet: {
    heading: 'Cartera de Fidelización',
    cardCountSingle: '1 tarjeta',
    cardCountPlural: '{count} tarjetas',
    favoriteCount: '{count} favoritas',
    searchPlaceholder: 'Buscar tiendas, números o notas…',
    clearSearch: 'Borrar búsqueda',
    filterAll: 'Todas',
    filterFavorites: 'Favoritas',
    filterQr: 'Códigos QR',
    filterBarcode: 'Códigos de barras',
    sortRecent: 'Recientes',
    sortFrequent: 'Más usadas',
    sortAlpha: 'A–Z',
    sortCustom: 'Personalizado',
    noCardNumber: 'Sin número aún',
    tapToOpen: 'Toca para ver tarjeta',
    addAnotherCard: 'Añadir nueva tarjeta',
    favoriteToggle: 'Marcar favorita',
    emptyTitle: 'Tu cartera de tarjetas está lista',
    emptyDesc: 'Añade tus supermercados y tiendas favoritas para tener cada tarjeta de fidelidad, código de barras y QR a un toque en caja.',
    emptyCta: 'Añadir primera tienda',
    emptyScanCta: 'Escanear tarjeta',
    quickAddTitle: 'Añadir una tienda popular',
    noResultsTitle: 'Sin coincidencias',
    noResultsDesc: 'Ninguna tienda guardada coincide con tu búsqueda o filtro.',
    resetFilters: 'Mostrar todas',
  },
  pass: {
    memberNote: 'Nota',
    cardNumber: 'Número de tarjeta',
    copyNumber: 'Copiar número',
    copied: 'Copiado',
    showAsQr: 'Ver como QR',
    showAsBarcode: 'Ver como código de barras',
    formatLabel: 'Formato',
    brightMode: 'Brillo de caja',
    exitBrightMode: 'Vista normal',
    downloadSvg: 'Guardar SVG',
    editCard: 'Editar tienda',
    deleteCard: 'Eliminar',
    deleteConfirmTitle: '¿Eliminar tarjeta de {shop}?',
    deleteConfirmMsg: 'Esto eliminará {shop} y su tarjeta guardada de tu cartera.',
    confirmDelete: 'Eliminar tarjeta',
    cancel: 'Cancelar',
    usedTimes: 'Abierta {count} veces',
    noCodeYet: 'No hay número de tarjeta guardado para esta tienda.',
    addCodeNow: 'Escanear o escribir número',
  },
  shopModal: {
    addTitle: 'Añadir Tarjeta de Cliente',
    editTitle: 'Editar Tarjeta',
    shopNameLabel: 'Nombre de la tienda',
    shopNamePlaceholder: 'Nombre de la tienda',
    pickStoreLogo: 'Elegir tienda compatible',
    searchStores: 'Filtrar tiendas…',
    cardColorLabel: 'Color de tarjeta',
    cardNumberLabel: 'Número de tarjeta / valor QR',
    cardNumberPlaceholder: 'Escribe o escanea el código',
    scanBtn: 'Escanear',
    codeFormatLabel: 'Tipo de código',
    formatQr: 'Código QR',
    formatBarcode: 'Código de barras',
    barcodeSymbology: 'Formato de barras',
    formatAuto: 'Automático',
    noteLabel: 'Nota (opcional)',
    notePlaceholder: 'ej. Tarjeta familiar, Socio VIP…',
    previewLabel: 'Vista previa',
    logoMatched: 'Logotipo oficial detectado',
    monogramFallback: 'Emblema personalizado',
    createBtn: 'Guardar en Cartera',
    saveBtn: 'Guardar cambios',
    cancelBtn: 'Cancelar',
  },
  scanner: {
    title: 'Escanear QR o Código de barras',
    hint: 'Apunta la cámara al código de barras o QR de tu tarjeta',
    uploadBtn: 'Subir foto o captura',
    dropHint: 'O arrastra una imagen aquí',
    switchCamera: 'Cambiar cámara',
    torch: 'Linterna',
    close: 'Cerrar',
    starting: 'Iniciando cámara…',
    noCamera: 'Cámara no disponible. Sube una foto o captura de pantalla.',
    notFound: 'No se detectó ningún QR o código de barras en la imagen.',
    resultTitle: 'Código detectado',
    detectedType: 'Formato',
    saveToWallet: 'Guardar como tarjeta',
    openInGenerator: 'Abrir en Generador',
    copyValue: 'Copiar valor',
    scanAgain: 'Escanear otro',
  },
  generator: {
    title: 'Generador QR y Códigos de Barras',
    subtitle: 'Genera códigos QR y códigos de barras 1D nítidos sin conexión, guárdalos en tu cartera o descárgalos en SVG/PNG.',
    valueLabel: 'Número de tarjeta, texto o URL',
    valuePlaceholder: 'ej. 2620001234567 o https://…',
    scanToFill: 'Escanear',
    formatLabel: 'Formato de salida',
    qrOption: 'Código QR',
    barcodeAutoOption: 'Código de barras (Auto)',
    previewTitle: 'Código generado',
    emptyPreview: 'Escribe un número o texto a la izquierda para generar tu código escaneable.',
    saveAsShop: 'Guardar como tienda',
    downloadSvg: 'Descargar SVG',
    downloadPng: 'Descargar PNG',
    copyValue: 'Copiar valor',
    activeSymbology: 'Generado como {format}',
  },
  settings: {
    title: 'Ajustes',
    appearance: 'Apariencia',
    themeLight: 'Claro',
    themeDark: 'Oscuro',
    themeSystem: 'Sistema',
    language: 'Idioma',
    languageDesc: 'Elige el idioma de la interfaz',
    defaultSort: 'Orden predeterminado',
    defaultSortDesc: 'Orden inicial de las tarjetas',
    adLabel: 'URL o HTML de anuncio',
    adPlaceholder: '/ad/ad.html o <a href="..."><img src="..."></a>',
    adHint: 'Banner 809×500 (1.618:1) cargado desde URL o código HTML',
    backupTitle: 'Copia de seguridad',
    exportJson: 'Exportar tarjetas (JSON)',
    importJson: 'Importar archivo JSON',
    pasteJson: 'Pegar JSON',
    resetData: 'Restablecer cartera',
    resetConfirmTitle: '¿Borrar todas las tarjetas?',
    resetConfirmMsg: 'Esto eliminará permanentemente todas tus tiendas y tarjetas de este navegador.',
    resetConfirmBtn: 'Restablecer todo',
    pasteModalTitle: 'Pegar JSON de cartera',
    pasteModalPlaceholder: 'Pega aquí los datos JSON exportados…',
    importBtn: 'Importar tarjetas',
    close: 'Listo',
  },
  footer: {
    share: 'Compartir',
    follow: 'Seguir',
    github: 'GitHub',
    shareCopied: 'Enlace copiado',
    sponsored: 'Publicidad',
  },
  toasts: {
    addedShop: '{name} añadida a tu cartera',
    updatedShop: '{name} actualizada',
    deletedShop: '{name} eliminada',
    copiedNumber: 'Número copiado',
    copiedValue: 'Valor copiado',
    downloadedCode: '{format} descargado',
    exportedWallet: 'Copia exportada',
    importedWallet: '{count} tarjetas importadas',
    invalidImport: 'No se pudo leer el JSON',
    resetDone: 'Cartera restablecida',
    scanned: '{type} detectado',
  },
};

const fr: TranslationTree = {
  app: {
    name: 'CustomerCard',
    myCards: 'Mes Cartes',
    scanCard: 'Scanner',
    generator: 'Générateur',
    addShop: 'Ajouter',
    settings: 'Paramètres',
  },
  wallet: {
    heading: 'Portefeuille Fidélité',
    cardCountSingle: '1 carte',
    cardCountPlural: '{count} cartes',
    favoriteCount: '{count} favoris',
    searchPlaceholder: 'Rechercher un magasin, numéro ou note…',
    clearSearch: 'Effacer la recherche',
    filterAll: 'Toutes',
    filterFavorites: 'Favoris',
    filterQr: 'QR Codes',
    filterBarcode: 'Codes-barres',
    sortRecent: 'Ajouts récents',
    sortFrequent: 'Plus utilisées',
    sortAlpha: 'A–Z',
    sortCustom: 'Ordre personnalisé',
    noCardNumber: 'Aucun numéro enregistré',
    tapToOpen: 'Toucher pour afficher',
    addAnotherCard: 'Ajouter une carte magasin',
    favoriteToggle: 'Basculer en favori',
    emptyTitle: 'Votre portefeuille est prêt',
    emptyDesc: 'Ajoutez vos supermarchés et enseignes préférées pour garder chaque carte de fidélité, code-barres et QR code à portée de main.',
    emptyCta: 'Ajouter un magasin',
    emptyScanCta: 'Scanner une carte',
    quickAddTitle: 'Ajout rapide d’une enseigne populaire',
    noResultsTitle: 'Aucune carte trouvée',
    noResultsDesc: 'Aucun magasin enregistré ne correspond à votre recherche.',
    resetFilters: 'Tout afficher',
  },
  pass: {
    memberNote: 'Note',
    cardNumber: 'Numéro de carte',
    copyNumber: 'Copier le numéro',
    copied: 'Copié',
    showAsQr: 'Afficher en QR Code',
    showAsBarcode: 'Afficher en Code-barres',
    formatLabel: 'Format',
    brightMode: 'Mode Caisse',
    exitBrightMode: 'Vue normale',
    downloadSvg: 'Enregistrer SVG',
    editCard: 'Modifier',
    deleteCard: 'Supprimer',
    deleteConfirmTitle: 'Supprimer la carte {shop} ?',
    deleteConfirmMsg: 'Cela supprimera {shop} et sa carte enregistrée de votre portefeuille.',
    confirmDelete: 'Supprimer',
    cancel: 'Annuler',
    usedTimes: 'Ouverte {count} fois',
    noCodeYet: 'Aucun numéro de carte enregistré pour ce magasin.',
    addCodeNow: 'Scanner ou saisir un numéro',
  },
  shopModal: {
    addTitle: 'Ajouter une carte client',
    editTitle: 'Modifier la carte',
    shopNameLabel: 'Nom du magasin',
    shopNamePlaceholder: 'Nom du magasin',
    pickStoreLogo: 'Choisir parmi les enseignes',
    searchStores: 'Filtrer les magasins…',
    cardColorLabel: 'Couleur de la carte',
    cardNumberLabel: 'Numéro de carte / valeur QR',
    cardNumberPlaceholder: 'Saisir ou scanner un code',
    scanBtn: 'Scanner',
    codeFormatLabel: 'Type de code',
    formatQr: 'QR Code',
    formatBarcode: 'Code-barres',
    barcodeSymbology: 'Format de code-barres',
    formatAuto: 'Automatique',
    noteLabel: 'Note (optionnel)',
    notePlaceholder: 'ex. Carte famille, Statut VIP…',
    previewLabel: 'Aperçu en direct',
    logoMatched: 'Logo officiel détecté',
    monogramFallback: 'Badge monogramme personnalisé',
    createBtn: 'Enregistrer',
    saveBtn: 'Enregistrer',
    cancelBtn: 'Annuler',
  },
  scanner: {
    title: 'Scanner QR ou Code-barres',
    hint: 'Pointez la caméra vers le code-barres ou QR code de votre carte',
    uploadBtn: 'Importer une photo',
    dropHint: 'Ou glissez-déposez une image ici',
    switchCamera: 'Changer de caméra',
    torch: 'Lampe',
    close: 'Fermer',
    starting: 'Démarrage de la caméra…',
    noCamera: 'Caméra indisponible. Importez plutôt une photo ou capture d’écran.',
    notFound: 'Aucun QR code ou code-barres détecté sur cette image.',
    resultTitle: 'Code détecté',
    detectedType: 'Symbologie',
    saveToWallet: 'Enregistrer comme carte',
    openInGenerator: 'Ouvrir dans le Générateur',
    copyValue: 'Copier la valeur',
    scanAgain: 'Scanner un autre',
  },
  generator: {
    title: 'Générateur QR & Code-barres',
    subtitle: 'Générez des QR codes et codes-barres 1D nets hors ligne, enregistrez-les en carte magasin ou téléchargez en SVG/PNG.',
    valueLabel: 'Numéro de carte, texte ou URL',
    valuePlaceholder: 'ex. 2620001234567 ou https://…',
    scanToFill: 'Scanner',
    formatLabel: 'Format de sortie',
    qrOption: 'QR Code',
    barcodeAutoOption: 'Code-barres (Auto)',
    previewTitle: 'Code généré',
    emptyPreview: 'Saisissez un numéro ou un texte à gauche pour générer un QR code ou code-barres.',
    saveAsShop: 'Enregistrer en carte',
    downloadSvg: 'Télécharger SVG',
    downloadPng: 'Télécharger PNG',
    copyValue: 'Copier',
    activeSymbology: 'Généré en {format}',
  },
  settings: {
    title: 'Paramètres',
    appearance: 'Apparence',
    themeLight: 'Clair',
    themeDark: 'Sombre',
    themeSystem: 'Système',
    language: 'Langue',
    languageDesc: 'Choisir la langue de l’interface',
    defaultSort: 'Tri par défaut',
    defaultSortDesc: 'Ordre sur l’écran d’accueil',
    adLabel: 'URL ou HTML de bannière',
    adPlaceholder: '/ad/ad.html ou <a href="..."><img src="..."></a>',
    adHint: 'Bannière 809×500 (1.618:1) chargée via URL ou HTML',
    backupTitle: 'Sauvegarde & Restauration',
    exportJson: 'Exporter les cartes (JSON)',
    importJson: 'Importer un fichier JSON',
    pasteJson: 'Coller JSON',
    resetData: 'Réinitialiser',
    resetConfirmTitle: 'Effacer toutes les cartes ?',
    resetConfirmMsg: 'Toutes les enseignes et cartes fidélité seront définitivement supprimées de ce navigateur.',
    resetConfirmBtn: 'Tout effacer',
    pasteModalTitle: 'Coller le JSON',
    pasteModalPlaceholder: 'Collez vos données JSON ici…',
    importBtn: 'Importer',
    close: 'Terminé',
  },
  footer: {
    share: 'Partager',
    follow: 'Suivre',
    github: 'GitHub',
    shareCopied: 'Lien copié',
    sponsored: 'Publicité',
  },
  toasts: {
    addedShop: '{name} ajouté',
    updatedShop: '{name} mis à jour',
    deletedShop: '{name} supprimé',
    copiedNumber: 'Numéro copié',
    copiedValue: 'Valeur copiée',
    downloadedCode: '{format} téléchargé',
    exportedWallet: 'Sauvegarde exportée',
    importedWallet: '{count} cartes importées',
    invalidImport: 'JSON invalide',
    resetDone: 'Portefeuille réinitialisé',
    scanned: '{type} détecté',
  },
};

export const TRANSLATIONS: Record<WalletLanguage, TranslationTree> = {
  en,
  nl,
  es,
  fr,
};

export function formatMessage(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  let out = template;
  for (const [k, v] of Object.entries(vars)) {
    out = out.split(`{${k}}`).join(String(v));
  }
  return out;
}
