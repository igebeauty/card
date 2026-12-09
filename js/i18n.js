(function (global) {
  'use strict';

  var SUPPORTED_LANGUAGES = [
    { code: 'en', label: 'English' },
    { code: 'zh', label: '中文 (Chinese)' },
    { code: 'es', label: 'Español (Spanish)' },
    { code: 'hi', label: 'हिन्दी (Hindi)' },
    { code: 'ar', label: 'العربية (Arabic)' },
    { code: 'fr', label: 'Français (French)' },
    { code: 'pt', label: 'Português (Portuguese)' },
    { code: 'ru', label: 'Русский (Russian)' },
    { code: 'de', label: 'Deutsch (German)' },
    { code: 'ja', label: '日本語 (Japanese)' },
    { code: 'nl', label: 'Nederlands (Dutch)' },
    { code: 'it', label: 'Italiano (Italian)' },
    { code: 'pl', label: 'Polski (Polish)' },
    { code: 'tr', label: 'Türkçe (Turkish)' },
    { code: 'ko', label: '한국어 (Korean)' }
  ];

  var en = {
    app: {
      name: 'CustomerCard',
      addShop: 'Add Shop',
      settings: 'Settings'
    },
    groups: {
      groceries: 'Groceries',
      restaurant: 'Restaurant & Coffee',
      bakery: 'Bakery & Café',
      beauty: 'Beauty',
      pharmacy: 'Pharmacy & Drugstore',
      fashion: 'Fashion',
      home: 'Home & DIY',
      electronics: 'Electronics',
      sports: 'Sports',
      transport: 'Transport & Fuel',
      other: 'Other'
    },
    countryModal: {
      title: 'Country & Language',
      subtitle: 'Choose your country for Quick Add stores and your preferred language. You can change this anytime in Settings.',
      confirm: 'Continue',
      skipAll: 'Show international stores'
    },
    wallet: {
      searchPlaceholder: 'Search shops, groups, card numbers, or notes…',
      quickAddSearchPlaceholder: 'Search popular stores worldwide…',
      clearSearch: 'Clear search',
      filterAll: 'All',
      filterFavorites: 'Favorites',
      sortRecent: 'Recently added',
      sortFrequent: 'Most used',
      sortAlpha: 'A–Z',
      sortCustom: 'Custom order',
      noCardNumber: 'No card number yet',
      addAnotherCard: 'Add new shop card',
      favoriteToggle: 'Toggle favorite',
      quickAddTitle: 'Quick add a popular store',
      noPopularMatches: 'No suggested stores matched "{query}". Add it manually below.',
      noResultsTitle: 'No matching cards',
      noResultsDesc: 'No saved shops matched your current search or filter.',
      resetFilters: 'Show all cards'
    },
    pass: {
      cardNumber: 'Card number',
      copyNumber: 'Copy number',
      copied: 'Copied',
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
      addCodeNow: 'Scan or enter card number'
    },
    shopModal: {
      addTitle: 'Add Customer Card',
      editTitle: 'Edit Shop Card',
      shopNameLabel: 'Shop name',
      shopNamePlaceholder: 'Enter shop name',
      groupLabel: 'Group / Category',
      pickStoreLogo: 'Choose from supported stores',
      cardColorLabel: 'Card color',
      cardNumberLabel: 'Customer card number / QR value',
      cardNumberPlaceholder: 'Enter or scan barcode / QR code',
      scanBtn: 'Scan',
      formatQr: 'QR Code',
      formatBarcode: 'Barcode',
      barcodeSymbology: 'Barcode format',
      formatAuto: 'Auto-detect',
      noteLabel: 'Note / member tier (optional)',
      notePlaceholder: 'e.g. Family card, Bonus tier, PIN 1234…',
      createBtn: 'Save to Wallet',
      saveBtn: 'Save Changes',
      cancelBtn: 'Cancel'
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
      notFound: 'No QR code or barcode was detected in that image.'
    },
    settings: {
      title: 'Settings',
      appearance: 'Appearance',
      themeLight: 'Light',
      themeDark: 'Dark',
      themeSystem: 'System',
      country: 'Country / Region',
      countryDesc: 'Decides which popular stores appear in Quick Add',
      language: 'Language',
      languageDesc: 'Choose interface language',
      defaultSort: 'Default card order',
      defaultSortDesc: 'Order used on the home grid',
      backupTitle: 'Backup & Restore',
      exportJson: 'Save backup',
      importJson: 'Import backup',
      pasteJson: 'Paste JSON',
      resetData: 'Reset wallet data',
      resetConfirmTitle: 'Reset all saved cards?',
      resetConfirmMsg: 'This will permanently delete all shops and customer cards from this browser.',
      resetConfirmBtn: 'Reset Wallet',
      pasteModalPlaceholder: 'Paste exported wallet JSON here…',
      importBtn: 'Import Cards',
      close: 'Done'
    },
    footer: {
      share: 'Share',
      follow: 'Follow',
      github: 'GitHub',
      shareTitle: 'CustomerCard — Private Loyalty Card Wallet',
      shareText: 'Private, offline-first loyalty & customer card holder. Keep your QR codes and barcodes safely on your own device.',
      shareCopied: 'Share details copied to clipboard',
      sponsored: 'Advertisement'
    },
    toasts: {
      addedShop: 'Added {name} to wallet',
      updatedShop: 'Updated {name}',
      deletedShop: 'Removed {name}',
      copiedNumber: 'Card number copied',
      downloadedCode: 'Downloaded {format}',
      exportedWallet: 'Saved wallet backup',
      importedWallet: 'Imported {count} shop cards',
      invalidImport: 'Could not read wallet JSON data',
      resetDone: 'Wallet reset',
      scanned: 'Detected {type}'
    }
  };

  var nl = {
    app: { name: 'CustomerCard', addShop: 'Winkel toevoegen', settings: 'Instellingen' },
    groups: {
      groceries: 'Supermarkt',
      restaurant: 'Restaurant & Koffie',
      bakery: 'Bakkerij & Café',
      beauty: 'Beauty',
      pharmacy: 'Drogist & Apotheek',
      fashion: 'Mode',
      home: 'Huis & Doe-het-zelf',
      electronics: 'Elektronica',
      sports: 'Sport',
      transport: 'Vervoer & Brandstof',
      other: 'Overig'
    },
    countryModal: {
      title: 'Kies je land',
      subtitle: 'Kies je regio zodat Snel toevoegen populaire winkels uit jouw land toont. Je kunt dit altijd aanpassen in Instellingen.',
      confirm: 'Doorgaan',
      skipAll: 'Internationale winkels tonen'
    },
    wallet: {
      searchPlaceholder: 'Zoek winkels, groepen, kaartnummers of notities…',
      quickAddSearchPlaceholder: 'Zoek populaire winkels wereldwijd…',
      clearSearch: 'Zoekopdracht wissen',
      filterAll: 'Alles',
      filterFavorites: 'Favorieten',
      sortRecent: 'Recent toegevoegd',
      sortFrequent: 'Meest gebruikt',
      sortAlpha: 'A–Z',
      sortCustom: 'Eigen volgorde',
      noCardNumber: 'Nog geen kaartnummer',
      addAnotherCard: 'Nieuwe winkelkaart toevoegen',
      favoriteToggle: 'Favoriet wisselen',
      quickAddTitle: 'Snel een populaire winkel toevoegen',
      noPopularMatches: 'Geen winkels gevonden voor "{query}". Voeg hieronder handmatig toe.',
      noResultsTitle: 'Geen kaarten gevonden',
      noResultsDesc: 'Geen enkele opgeslagen winkel komt overeen met je zoekopdracht.',
      resetFilters: 'Toon alle kaarten'
    },
    pass: {
      cardNumber: 'Kaartnummer',
      copyNumber: 'Nummer kopiëren',
      copied: 'Gekopieerd',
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
      addCodeNow: 'Scan of typ kaartnummer'
    },
    shopModal: {
      addTitle: 'Klantenkaart toevoegen',
      editTitle: 'Winkelkaart bewerken',
      shopNameLabel: 'Winkelnaam',
      shopNamePlaceholder: 'Voer winkelnaam in',
      groupLabel: 'Groep / Categorie',
      pickStoreLogo: 'Kies uit ondersteunde winkels',
      cardColorLabel: 'Kaartkleur',
      cardNumberLabel: 'Klantenkaartnummer / QR-waarde',
      cardNumberPlaceholder: 'Typ of scan barcode / QR-code',
      scanBtn: 'Scannen',
      formatQr: 'QR-code',
      formatBarcode: 'Barcode',
      barcodeSymbology: 'Barcodeformaat',
      formatAuto: 'Automatisch',
      noteLabel: 'Notitie / pasinfo (optioneel)',
      notePlaceholder: 'bijv. Gezinskaart, Bonuskaart…',
      createBtn: 'Opslaan in portemonnee',
      saveBtn: 'Wijzigingen opslaan',
      cancelBtn: 'Annuleren'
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
      notFound: 'Geen QR-code of barcode gedetecteerd in die afbeelding.'
    },
    settings: {
      title: 'Instellingen',
      appearance: 'Weergave',
      themeLight: 'Licht',
      themeDark: 'Donker',
      themeSystem: 'Systeem',
      country: 'Land / Regio',
      countryDesc: 'Bepaalt welke winkels bij Snel toevoegen staan',
      language: 'Taal',
      languageDesc: 'Kies de interfacetaal',
      defaultSort: 'Standaardvolgorde',
      defaultSortDesc: 'Volgorde op het startscherm',
      backupTitle: 'Back-up & herstel',
      exportJson: 'Back-up opslaan',
      importJson: 'Back-up importeren',
      pasteJson: 'JSON plakken',
      resetData: 'Portemonnee resetten',
      resetConfirmTitle: 'Alle opgeslagen kaarten wissen?',
      resetConfirmMsg: 'Alle winkels en klantenkaarten worden permanent uit deze browser gewist.',
      resetConfirmBtn: 'Alles wissen',
      pasteModalPlaceholder: 'Plak hier je geëxporteerde JSON…',
      importBtn: 'Kaarten importeren',
      close: 'Klaar'
    },
    footer: {
      share: 'Delen',
      follow: 'Volgen',
      github: 'GitHub',
      shareTitle: 'CustomerCard — Privé Klantenkaart Portemonnee',
      shareText: 'Privé klantenkaart-portemonnee zonder cloud of tracking. Bewaar QR-codes en barcodes veilig op je eigen apparaat.',
      shareCopied: 'Deellink gekopieerd',
      sponsored: 'Advertentie'
    },
    toasts: {
      addedShop: '{name} toegevoegd',
      updatedShop: '{name} bijgewerkt',
      deletedShop: '{name} verwijderd',
      copiedNumber: 'Kaartnummer gekopieerd',
      downloadedCode: '{format} gedownload',
      exportedWallet: 'Back-up opgeslagen',
      importedWallet: '{count} winkelkaarten geïmporteerd',
      invalidImport: 'Ongeldige JSON-gegevens',
      resetDone: 'Portemonnee gereset',
      scanned: '{type} gescand'
    }
  };

  var es = {
    app: { name: 'CustomerCard', addShop: 'Añadir tienda', settings: 'Ajustes' },
    groups: {
      groceries: 'Supermercado',
      restaurant: 'Restaurante y Café',
      bakery: 'Panadería y Café',
      beauty: 'Belleza',
      pharmacy: 'Farmacia y Droguería',
      fashion: 'Moda',
      home: 'Hogar y Bricolaje',
      electronics: 'Electrónica',
      sports: 'Deportes',
      transport: 'Transporte y Combustible',
      other: 'Otros'
    },
    countryModal: {
      title: 'Elige tu país',
      subtitle: 'Elige tu región para mostrar tiendas populares cercanas en Añadir rápido. Puedes cambiarlo en Ajustes.',
      confirm: 'Continuar',
      skipAll: 'Mostrar tiendas internacionales'
    },
    wallet: {
      searchPlaceholder: 'Buscar tiendas, grupos, números o notas…',
      quickAddSearchPlaceholder: 'Buscar tiendas populares…',
      clearSearch: 'Borrar búsqueda',
      filterAll: 'Todas',
      filterFavorites: 'Favoritas',
      sortRecent: 'Recientes',
      sortFrequent: 'Más usadas',
      sortAlpha: 'A–Z',
      sortCustom: 'Personalizado',
      noCardNumber: 'Sin número aún',
      addAnotherCard: 'Añadir nueva tarjeta',
      favoriteToggle: 'Marcar favorita',
      quickAddTitle: 'Añadir una tienda popular',
      noPopularMatches: 'Sin resultados para "{query}". Añádela manualmente abajo.',
      noResultsTitle: 'Sin coincidencias',
      noResultsDesc: 'Ninguna tienda guardada coincide con tu búsqueda o filtro.',
      resetFilters: 'Mostrar todas'
    },
    pass: {
      cardNumber: 'Número de tarjeta',
      copyNumber: 'Copiar número',
      copied: 'Copiado',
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
      addCodeNow: 'Escanear o escribir número'
    },
    shopModal: {
      addTitle: 'Añadir Tarjeta de Cliente',
      editTitle: 'Editar Tarjeta',
      shopNameLabel: 'Nombre de la tienda',
      shopNamePlaceholder: 'Nombre de la tienda',
      groupLabel: 'Grupo / Categoría',
      pickStoreLogo: 'Elegir tienda compatible',
      cardColorLabel: 'Color de tarjeta',
      cardNumberLabel: 'Número de tarjeta / valor QR',
      cardNumberPlaceholder: 'Escribe o escanea el código',
      scanBtn: 'Escanear',
      formatQr: 'Código QR',
      formatBarcode: 'Código de barras',
      barcodeSymbology: 'Formato de barras',
      formatAuto: 'Automático',
      noteLabel: 'Nota (opcional)',
      notePlaceholder: 'ej. Tarjeta familiar, Socio VIP…',
      createBtn: 'Guardar en Cartera',
      saveBtn: 'Guardar cambios',
      cancelBtn: 'Cancelar'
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
      notFound: 'No se detectó ningún QR o código de barras en la imagen.'
    },
    settings: {
      title: 'Ajustes',
      appearance: 'Apariencia',
      themeLight: 'Claro',
      themeDark: 'Oscuro',
      themeSystem: 'Sistema',
      country: 'País / Región',
      countryDesc: 'Define qué tiendas aparecen en Añadir rápido',
      language: 'Idioma',
      languageDesc: 'Elige el idioma de la interfaz',
      defaultSort: 'Orden predeterminado',
      defaultSortDesc: 'Orden inicial de las tarjetas',
      backupTitle: 'Copia de seguridad',
      exportJson: 'Guardar copia',
      importJson: 'Importar copia',
      pasteJson: 'Pegar JSON',
      resetData: 'Restablecer cartera',
      resetConfirmTitle: '¿Borrar todas las tarjetas?',
      resetConfirmMsg: 'Esto eliminará permanentemente todas tus tiendas y tarjetas de este navegador.',
      resetConfirmBtn: 'Restablecer todo',
      pasteModalPlaceholder: 'Pega aquí los datos JSON exportados…',
      importBtn: 'Importar tarjetas',
      close: 'Listo'
    },
    footer: {
      share: 'Compartir',
      follow: 'Seguir',
      github: 'GitHub',
      shareTitle: 'CustomerCard — Cartera Privada de Tarjetas',
      shareText: 'Cartera privada de tarjetas de fidelidad sin conexión. Guarda tus códigos QR y de barras de forma segura en tu dispositivo.',
      shareCopied: 'Enlace copiado',
      sponsored: 'Publicidad'
    },
    toasts: {
      addedShop: '{name} añadida a tu cartera',
      updatedShop: '{name} actualizada',
      deletedShop: '{name} eliminada',
      copiedNumber: 'Número copiado',
      downloadedCode: '{format} descargado',
      exportedWallet: 'Copia guardada',
      importedWallet: '{count} tarjetas importadas',
      invalidImport: 'No se pudo leer el JSON',
      resetDone: 'Cartera restablecida',
      scanned: '{type} detectado'
    }
  };

  var fr = {
    app: { name: 'CustomerCard', addShop: 'Ajouter', settings: 'Paramètres' },
    groups: {
      groceries: 'Supermarché',
      restaurant: 'Restaurant & Café',
      bakery: 'Boulangerie & Café',
      beauty: 'Beauté',
      pharmacy: 'Pharmacie & Droguerie',
      fashion: 'Mode',
      home: 'Maison & Bricolage',
      electronics: 'Électronique',
      sports: 'Sport',
      transport: 'Transport & Carburant',
      other: 'Autre'
    },
    countryModal: {
      title: 'Choisissez votre pays',
      subtitle: 'Sélectionnez votre région pour suggérer les enseignes populaires près de chez vous. Modifiable dans les Paramètres.',
      confirm: 'Continuer',
      skipAll: 'Afficher les enseignes internationales'
    },
    wallet: {
      searchPlaceholder: 'Rechercher magasin, catégorie, numéro ou note…',
      quickAddSearchPlaceholder: 'Rechercher une enseigne populaire…',
      clearSearch: 'Effacer la recherche',
      filterAll: 'Toutes',
      filterFavorites: 'Favoris',
      sortRecent: 'Ajouts récents',
      sortFrequent: 'Plus utilisées',
      sortAlpha: 'A–Z',
      sortCustom: 'Ordre personnalisé',
      noCardNumber: 'Aucun numéro enregistré',
      addAnotherCard: 'Ajouter une carte magasin',
      favoriteToggle: 'Basculer en favori',
      quickAddTitle: 'Ajout rapide d’une enseigne populaire',
      noPopularMatches: 'Aucune enseigne trouvée pour "{query}". Ajoutez-la manuellement ci-dessous.',
      noResultsTitle: 'Aucune carte trouvée',
      noResultsDesc: 'Aucun magasin enregistré ne correspond à votre recherche.',
      resetFilters: 'Tout afficher'
    },
    pass: {
      cardNumber: 'Numéro de carte',
      copyNumber: 'Copier le numéro',
      copied: 'Copié',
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
      addCodeNow: 'Scanner ou saisir un numéro'
    },
    shopModal: {
      addTitle: 'Ajouter une carte client',
      editTitle: 'Modifier la carte',
      shopNameLabel: 'Nom du magasin',
      shopNamePlaceholder: 'Nom du magasin',
      groupLabel: 'Catégorie / Groupe',
      pickStoreLogo: 'Choisir parmi les enseignes',
      cardColorLabel: 'Couleur de la carte',
      cardNumberLabel: 'Numéro de carte / valeur QR',
      cardNumberPlaceholder: 'Saisir ou scanner un code',
      scanBtn: 'Scanner',
      formatQr: 'QR Code',
      formatBarcode: 'Code-barres',
      barcodeSymbology: 'Format de code-barres',
      formatAuto: 'Automatique',
      noteLabel: 'Note (optionnel)',
      notePlaceholder: 'ex. Carte famille, Statut VIP…',
      createBtn: 'Enregistrer',
      saveBtn: 'Enregistrer',
      cancelBtn: 'Annuler'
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
      notFound: 'Aucun QR code ou code-barres détecté sur cette image.'
    },
    settings: {
      title: 'Paramètres',
      appearance: 'Apparence',
      themeLight: 'Clair',
      themeDark: 'Sombre',
      themeSystem: 'Système',
      country: 'Pays / Région',
      countryDesc: 'Détermine les enseignes affichées dans l’ajout rapide',
      language: 'Langue',
      languageDesc: 'Choisir la langue de l’interface',
      defaultSort: 'Tri par défaut',
      defaultSortDesc: 'Ordre sur l’écran d’accueil',
      backupTitle: 'Sauvegarde & Restauration',
      exportJson: 'Enregistrer sauvegarde',
      importJson: 'Importer sauvegarde',
      pasteJson: 'Coller JSON',
      resetData: 'Réinitialiser',
      resetConfirmTitle: 'Effacer toutes les cartes ?',
      resetConfirmMsg: 'Toutes les enseignes et cartes fidélité seront définitivement supprimées de ce navigateur.',
      resetConfirmBtn: 'Tout effacer',
      pasteModalPlaceholder: 'Collez vos données JSON ici…',
      importBtn: 'Importer',
      close: 'Terminé'
    },
    footer: {
      share: 'Partager',
      follow: 'Suivre',
      github: 'GitHub',
      shareTitle: 'CustomerCard — Portefeuille Privé de Cartes Fidélité',
      shareText: 'Portefeuille privé et hors-ligne pour vos cartes de fidélité. Gardez vos QR codes et codes-barres sur votre appareil.',
      shareCopied: 'Lien copié',
      sponsored: 'Publicité'
    },
    toasts: {
      addedShop: '{name} ajouté',
      updatedShop: '{name} mis à jour',
      deletedShop: '{name} supprimé',
      copiedNumber: 'Numéro copié',
      downloadedCode: '{format} téléchargé',
      exportedWallet: 'Sauvegarde enregistrée',
      importedWallet: '{count} cartes importées',
      invalidImport: 'JSON invalide',
      resetDone: 'Portefeuille réinitialisé',
      scanned: '{type} détecté'
    }
  };

  var de = {
    app: { name: 'CustomerCard', addShop: 'Hinzufügen', settings: 'Einstellungen' },
    groups: {
      groceries: 'Supermarkt',
      restaurant: 'Restaurant & Kaffee',
      bakery: 'Bäckerei & Café',
      beauty: 'Kosmetik & Beauty',
      pharmacy: 'Drogerie & Apotheke',
      fashion: 'Mode',
      home: 'Wohnen & Baumarkt',
      electronics: 'Elektronik',
      sports: 'Sport',
      transport: 'Verkehr & Tanken',
      other: 'Sonstiges'
    },
    countryModal: {
      title: 'Land auswählen',
      subtitle: 'Wähle deine Region, damit beliebte Geschäfte in deiner Nähe vorgeschlagen werden.',
      confirm: 'Weiter',
      skipAll: 'Internationale Geschäfte anzeigen'
    },
    wallet: {
      searchPlaceholder: 'Geschäfte, Gruppen, Nummern oder Notizen suchen…',
      quickAddSearchPlaceholder: 'Beliebte Geschäfte suchen…',
      clearSearch: 'Suche löschen',
      filterAll: 'Alle',
      filterFavorites: 'Favoriten',
      sortRecent: 'Zuletzt hinzugefügt',
      sortFrequent: 'Am häufigsten genutzt',
      sortAlpha: 'A–Z',
      sortCustom: 'Eigene Reihenfolge',
      noCardNumber: 'Noch keine Kartennummer',
      addAnotherCard: 'Neue Kundenkarte hinzufügen',
      favoriteToggle: 'Favorit umschalten',
      quickAddTitle: 'Beliebtes Geschäft schnell hinzufügen',
      noPopularMatches: 'Keine Treffer für "{query}". Unten manuell hinzufügen.',
      noResultsTitle: 'Keine Karten gefunden',
      noResultsDesc: 'Keine gespeicherten Karten entsprechen deiner Suche.',
      resetFilters: 'Alle anzeigen'
    },
    pass: {
      cardNumber: 'Kartennummer',
      copyNumber: 'Nummer kopieren',
      copied: 'Kopiert',
      brightMode: 'Kassen-Helligkeit',
      exitBrightMode: 'Normale Ansicht',
      downloadSvg: 'SVG speichern',
      editCard: 'Bearbeiten',
      deleteCard: 'Löschen',
      deleteConfirmTitle: '{shop}-Karte löschen?',
      deleteConfirmMsg: 'Dadurch wird {shop} dauerhaft aus deiner Wallet entfernt.',
      confirmDelete: 'Karte löschen',
      cancel: 'Abbrechen',
      usedTimes: '{count}-mal geöffnet',
      noCodeYet: 'Noch keine Kartennummer gespeichert.',
      addCodeNow: 'Scannen oder eingeben'
    },
    shopModal: {
      addTitle: 'Kundenkarte hinzufügen',
      editTitle: 'Kundenkarte bearbeiten',
      shopNameLabel: 'Geschäftsname',
      shopNamePlaceholder: 'Name des Geschäfts eingeben',
      groupLabel: 'Gruppe / Kategorie',
      pickStoreLogo: 'Aus unterstützten Geschäften wählen',
      cardColorLabel: 'Kartenfarbe',
      cardNumberLabel: 'Kartennummer / QR-Wert',
      cardNumberPlaceholder: 'Nummer eingeben oder scannen',
      scanBtn: 'Scannen',
      formatQr: 'QR-Code',
      formatBarcode: 'Barcode',
      barcodeSymbology: 'Barcode-Format',
      formatAuto: 'Automatisch',
      noteLabel: 'Notiz (optional)',
      notePlaceholder: 'z. B. Familienkarte, Bonusstufe…',
      createBtn: 'Speichern',
      saveBtn: 'Änderungen speichern',
      cancelBtn: 'Abbrechen'
    },
    scanner: {
      title: 'QR-Code oder Barcode scannen',
      hint: 'Kamera auf den Barcode oder QR-Code der Karte richten',
      uploadBtn: 'Foto / Screenshot hochladen',
      dropHint: 'Oder Bilddatei hierher ziehen',
      switchCamera: 'Kamera wechseln',
      torch: 'Taschenlampe',
      close: 'Schließen',
      starting: 'Kamera wird gestartet…',
      noCamera: 'Kamera nicht verfügbar. Lade stattdessen ein Foto hoch.',
      notFound: 'Kein QR-Code oder Barcode erkannt.'
    },
    settings: {
      title: 'Einstellungen',
      appearance: 'Erscheinungsbild',
      themeLight: 'Hell',
      themeDark: 'Dunkel',
      themeSystem: 'System',
      country: 'Land / Region',
      countryDesc: 'Bestimmt die Vorschläge beim Schnell-Hinzufügen',
      language: 'Sprache',
      languageDesc: 'Sprache der Oberfläche wählen',
      defaultSort: 'Standardsortierung',
      defaultSortDesc: 'Reihenfolge auf der Startseite',
      backupTitle: 'Backup & Wiederherstellung',
      exportJson: 'Backup speichern',
      importJson: 'Backup importieren',
      pasteJson: 'JSON einfügen',
      resetData: 'Daten zurücksetzen',
      resetConfirmTitle: 'Alle Karten löschen?',
      resetConfirmMsg: 'Alle gespeicherten Geschäfte und Karten werden dauerhaft gelöscht.',
      resetConfirmBtn: 'Zurücksetzen',
      pasteModalPlaceholder: 'Exportiertes JSON hier einfügen…',
      importBtn: 'Importieren',
      close: 'Fertig'
    },
    footer: {
      share: 'Teilen',
      follow: 'Folgen',
      github: 'GitHub',
      shareTitle: 'CustomerCard — Private Kundenkarten-Wallet',
      shareText: 'Private Offline-Wallet für alle Kundenkarten. QR-Codes und Barcodes sicher lokal auf dem eigenen Gerät speichern.',
      shareCopied: 'Link in die Zwischenablage kopiert',
      sponsored: 'Anzeige'
    },
    toasts: {
      addedShop: '{name} hinzugefügt',
      updatedShop: '{name} aktualisiert',
      deletedShop: '{name} entfernt',
      copiedNumber: 'Kartennummer kopiert',
      downloadedCode: '{format} heruntergeladen',
      exportedWallet: 'Backup gespeichert',
      importedWallet: '{count} Karten importiert',
      invalidImport: 'JSON konnte nicht gelesen werden',
      resetDone: 'Wallet zurückgesetzt',
      scanned: '{type} erkannt'
    }
  };

  var zh = {
    app: { name: 'CustomerCard', addShop: '添加商店', settings: '设置' },
    groups: {
      groceries: '超市生鲜',
      restaurant: '餐饮与咖啡',
      bakery: '烘焙与茶饮',
      beauty: '美妆护肤',
      pharmacy: '药房个护',
      fashion: '服饰鞋包',
      home: '家居百货',
      electronics: '数码电器',
      sports: '运动户外',
      transport: '交通与加油',
      other: '其他'
    },
    countryModal: {
      title: '选择您的国家/地区',
      subtitle: '选择所在地区，以便快速添加为您推荐当地热门商店。您可以随时在设置中更改。',
      confirm: '继续',
      skipAll: '显示全球热门商店'
    },
    wallet: {
      searchPlaceholder: '搜索商店、分组、卡号或备注…',
      quickAddSearchPlaceholder: '搜索热门商店…',
      clearSearch: '清除搜索',
      filterAll: '全部',
      filterFavorites: '收藏',
      sortRecent: '最近添加',
      sortFrequent: '最常使用',
      sortAlpha: 'A–Z',
      sortCustom: '自定义排序',
      noCardNumber: '暂无卡号',
      addAnotherCard: '添加新会员卡',
      favoriteToggle: '切换收藏',
      quickAddTitle: '快速添加热门商店',
      noPopularMatches: '未找到“{query}”，可在下方手动添加。',
      noResultsTitle: '没有匹配的会员卡',
      noResultsDesc: '没有符合当前搜索或筛选条件的商店。',
      resetFilters: '显示全部'
    },
    pass: {
      cardNumber: '会员卡号',
      copyNumber: '复制卡号',
      copied: '已复制',
      brightMode: '收银高亮模式',
      exitBrightMode: '普通视图',
      downloadSvg: '保存 SVG',
      editCard: '编辑商店',
      deleteCard: '删除',
      deleteConfirmTitle: '删除 {shop} 会员卡？',
      deleteConfirmMsg: '这将从您的卡包中移除 {shop} 及保存的卡号。',
      confirmDelete: '确认删除',
      cancel: '取消',
      usedTimes: '已打开 {count} 次',
      noCodeYet: '尚未保存此商店的会员卡号。',
      addCodeNow: '扫码或输入卡号'
    },
    shopModal: {
      addTitle: '添加会员卡',
      editTitle: '编辑会员卡',
      shopNameLabel: '商店名称',
      shopNamePlaceholder: '输入商店名称',
      groupLabel: '分组 / 类别',
      pickStoreLogo: '从支持的商店中选择',
      cardColorLabel: '卡片颜色',
      cardNumberLabel: '会员卡号 / 二维码内容',
      cardNumberPlaceholder: '输入或扫描条形码 / 二维码',
      scanBtn: '扫码',
      formatQr: '二维码',
      formatBarcode: '条形码',
      barcodeSymbology: '条码格式',
      formatAuto: '自动识别',
      noteLabel: '备注 / 等级（可选）',
      notePlaceholder: '例如：家庭卡、VIP 会员…',
      createBtn: '保存到卡包',
      saveBtn: '保存修改',
      cancelBtn: '取消'
    },
    scanner: {
      title: '扫描二维码或条形码',
      hint: '将摄像头对准会员卡的条形码或二维码',
      uploadBtn: '上传照片 / 截图',
      dropHint: '或将图片拖放到此处',
      switchCamera: '切换摄像头',
      torch: '手电筒',
      close: '关闭',
      starting: '正在启动摄像头…',
      noCamera: '无法访问摄像头，请改用上传照片或截图。',
      notFound: '未在该图片中检测到二维码或条形码。'
    },
    settings: {
      title: '设置',
      appearance: '外观主题',
      themeLight: '浅色',
      themeDark: '深色',
      themeSystem: '跟随系统',
      country: '国家 / 地区',
      countryDesc: '决定快速添加中显示的热门商店',
      language: '语言',
      languageDesc: '选择界面语言',
      defaultSort: '默认排序',
      defaultSortDesc: '主页卡片排列顺序',
      backupTitle: '备份与恢复',
      exportJson: '保存备份',
      importJson: '导入备份',
      pasteJson: '粘贴 JSON',
      resetData: '重置卡包数据',
      resetConfirmTitle: '重置所有已存卡片？',
      resetConfirmMsg: '这将永久删除此浏览器中保存的所有商店与会员卡。',
      resetConfirmBtn: '重置卡包',
      pasteModalPlaceholder: '在此粘贴导出的 JSON 数据…',
      importBtn: '导入卡片',
      close: '完成'
    },
    footer: {
      share: '分享',
      follow: '关注',
      github: 'GitHub',
      shareTitle: 'CustomerCard — 私密离线会员卡包',
      shareText: '注重隐私的本地离线会员卡包，将所有二维码和条形码安全保存在您的设备上。',
      shareCopied: '分享信息已复制',
      sponsored: '广告'
    },
    toasts: {
      addedShop: '已添加 {name}',
      updatedShop: '已更新 {name}',
      deletedShop: '已移除 {name}',
      copiedNumber: '卡号已复制',
      downloadedCode: '已下载 {format}',
      exportedWallet: '备份已保存',
      importedWallet: '已导入 {count} 张卡片',
      invalidImport: '无法读取 JSON 备份数据',
      resetDone: '卡包已重置',
      scanned: '已识别 {type}'
    }
  };

  var ru = {
    app: { name: 'CustomerCard', addShop: 'Добавить', settings: 'Настройки' },
    groups: {
      groceries: 'Супермаркеты',
      restaurant: 'Рестораны и кофе',
      bakery: 'Пекарни и кафе',
      beauty: 'Красота',
      pharmacy: 'Аптека и дрогерия',
      fashion: 'Одежда и мода',
      home: 'Дом и ремонт',
      electronics: 'Электроника',
      sports: 'Спорт',
      transport: 'Транспорт и АЗС',
      other: 'Другое'
    },
    countryModal: {
      title: 'Выберите страну',
      subtitle: 'Выберите регион, чтобы видеть популярные магазины в быстром добавлении. Настройку можно изменить позже.',
      confirm: 'Продолжить',
      skipAll: 'Показать международные'
    },
    wallet: {
      searchPlaceholder: 'Поиск магазинов, групп, номеров или заметок…',
      quickAddSearchPlaceholder: 'Поиск популярных магазинов…',
      clearSearch: 'Очистить поиск',
      filterAll: 'Все',
      filterFavorites: 'Избранное',
      sortRecent: 'Недавние',
      sortFrequent: 'Частые',
      sortAlpha: 'А–Я / A–Z',
      sortCustom: 'Свой порядок',
      noCardNumber: 'Номер не указан',
      addAnotherCard: 'Добавить новую карту',
      favoriteToggle: 'В избранное',
      quickAddTitle: 'Быстрое добавление магазина',
      noPopularMatches: 'Магазины по запросу «{query}» не найдены. Добавьте вручную ниже.',
      noResultsTitle: 'Карты не найдены',
      noResultsDesc: 'Нет сохранённых карт по вашему запросу.',
      resetFilters: 'Показать все'
    },
    pass: {
      cardNumber: 'Номер карты',
      copyNumber: 'Копировать',
      copied: 'Скопировано',
      brightMode: 'Яркость на кассе',
      exitBrightMode: 'Обычный вид',
      downloadSvg: 'Сохранить SVG',
      editCard: 'Изменить',
      deleteCard: 'Удалить',
      deleteConfirmTitle: 'Удалить карту {shop}?',
      deleteConfirmMsg: 'Магазин {shop} и его карта будут удалены из кошелька.',
      confirmDelete: 'Удалить карту',
      cancel: 'Отмена',
      usedTimes: 'Открыта {count} раз',
      noCodeYet: 'Номер карты ещё не добавлен.',
      addCodeNow: 'Сканировать или ввести номер'
    },
    shopModal: {
      addTitle: 'Добавить карту клиента',
      editTitle: 'Редактировать карту',
      shopNameLabel: 'Название магазина',
      shopNamePlaceholder: 'Введите название магазина',
      groupLabel: 'Группа / Категория',
      pickStoreLogo: 'Выбрать из списка магазинов',
      cardColorLabel: 'Цвет карты',
      cardNumberLabel: 'Номер карты / значение QR',
      cardNumberPlaceholder: 'Введите или отсканируйте код',
      scanBtn: 'Сканер',
      formatQr: 'QR-код',
      formatBarcode: 'Штрих-код',
      barcodeSymbology: 'Формат штрих-кода',
      formatAuto: 'Авто',
      noteLabel: 'Заметка (необязательно)',
      notePlaceholder: 'Например: Семейная карта, VIP…',
      createBtn: 'Сохранить в кошелёк',
      saveBtn: 'Сохранить',
      cancelBtn: 'Отмена'
    },
    scanner: {
      title: 'Сканировать QR или штрих-код',
      hint: 'Наведите камеру на штрих-код или QR-код карты',
      uploadBtn: 'Загрузить фото / скриншот',
      dropHint: 'Или перетащите изображение сюда',
      switchCamera: 'Сменить камеру',
      torch: 'Фонарик',
      close: 'Закрыть',
      starting: 'Запуск камеры…',
      noCamera: 'Камера недоступна. Загрузите фото или скриншот.',
      notFound: 'На изображении не найден QR-код или штрих-код.'
    },
    settings: {
      title: 'Настройки',
      appearance: 'Оформление',
      themeLight: 'Светлая',
      themeDark: 'Тёмная',
      themeSystem: 'Система',
      country: 'Страна / Регион',
      countryDesc: 'Определяет магазины для быстрого добавления',
      language: 'Язык',
      languageDesc: 'Выберите язык интерфейса',
      defaultSort: 'Сортировка',
      defaultSortDesc: 'Порядок карт на главном экране',
      backupTitle: 'Резервная копия',
      exportJson: 'Сохранить копию',
      importJson: 'Восстановить копию',
      pasteJson: 'Вставить JSON',
      resetData: 'Сбросить кошелёк',
      resetConfirmTitle: 'Удалить все карты?',
      resetConfirmMsg: 'Все сохранённые магазины и карты будут удалены из этого браузера.',
      resetConfirmBtn: 'Сбросить всё',
      pasteModalPlaceholder: 'Вставьте JSON резервной копии…',
      importBtn: 'Импортировать',
      close: 'Готово'
    },
    footer: {
      share: 'Поделиться',
      follow: 'Подписаться',
      github: 'GitHub',
      shareTitle: 'CustomerCard — Приватный кошелёк карт лояльности',
      shareText: 'Приватный офлайн-кошелёк для дисконтных и бонусных карт. Храните QR-коды и штрих-коды безопасно на своём устройстве.',
      shareCopied: 'Ссылка скопирована',
      sponsored: 'Реклама'
    },
    toasts: {
      addedShop: '{name} добавлен',
      updatedShop: '{name} обновлён',
      deletedShop: '{name} удалён',
      copiedNumber: 'Номер скопирован',
      downloadedCode: '{format} скачан',
      exportedWallet: 'Резервная копия сохранена',
      importedWallet: 'Импортировано карт: {count}',
      invalidImport: 'Не удалось прочитать JSON',
      resetDone: 'Кошелёк очищен',
      scanned: 'Распознан {type}'
    }
  };

  var hi = {
    app: { name: 'CustomerCard', addShop: 'जोड़ें', settings: 'सेटिंग्स' },
    groups: {
      groceries: 'किराना व सुपरमार्केट', restaurant: 'रेस्तरां और कॉफी', bakery: 'बेकरी',
      beauty: 'ब्यूटी', pharmacy: 'फार्मेसी', fashion: 'फैशन', home: 'होम व DIY',
      electronics: 'इलेक्ट्रॉनिक्स', sports: 'स्पोर्ट्स', transport: 'परिवहन', other: 'अन्य'
    },
    countryModal: {
      title: 'अपना देश चुनें',
      subtitle: 'त्वरित जोड़ें में आपके क्षेत्र के लोकप्रिय स्टोर देखने के लिए अपना देश चुनें।',
      confirm: 'जारी रखें',
      skipAll: 'अंतर्राष्ट्रीय स्टोर दिखाएँ'
    },
    wallet: {
      searchPlaceholder: 'स्टोर, समूह, कार्ड नंबर खोजें…',
      quickAddSearchPlaceholder: 'लोकप्रिय स्टोर खोजें…',
      filterAll: 'सभी', filterFavorites: 'पसंदीदा',
      sortRecent: 'नवीनतम', sortFrequent: 'सबसे अधिक उपयोग', sortAlpha: 'A–Z', sortCustom: 'कस्टम',
      quickAddTitle: 'लोकप्रिय स्टोर तुरंत जोड़ें', addAnotherCard: 'नया कार्ड जोड़ें'
    },
    shopModal: {
      addTitle: 'कस्टमर कार्ड जोड़ें', editTitle: 'स्टोर कार्ड संपादित करें',
      shopNameLabel: 'स्टोर का नाम', groupLabel: 'श्रेणी / समूह',
      cardColorLabel: 'कार्ड रंग', cardNumberLabel: 'कार्ड नंबर / QR मान', scanBtn: 'स्कैन',
      createBtn: 'वॉलेट में सहेजें', saveBtn: 'सहेजें', cancelBtn: 'रद्द करें'
    },
    settings: {
      title: 'सेटिंग्स', appearance: 'थीम', themeLight: 'लाइट', themeDark: 'डार्क', themeSystem: 'सिस्टम',
      country: 'देश / क्षेत्र', language: 'भाषा', exportJson: 'बैकअप सहेजें', importJson: 'बैकअप आयात करें', close: 'पूर्ण'
    },
    footer: { share: 'शेयर', follow: 'फ़ॉलो', github: 'GitHub', sponsored: 'विज्ञापन' }
  };

  var ar = {
    app: { name: 'CustomerCard', addShop: 'إضافة متجر', settings: 'الإعدادات' },
    groups: {
      groceries: 'بقالة وسوبرماركت', restaurant: 'مطاعم وقهوة', bakery: 'مخبز ومقهى',
      beauty: 'تجميل', pharmacy: 'صيدلية', fashion: 'أزياء', home: 'المنزل',
      electronics: 'إلكترونيات', sports: 'رياضة', transport: 'مواصلات ووقود', other: 'أخرى'
    },
    countryModal: {
      title: 'اختر بلدك',
      subtitle: 'اختر منطقتك لاقتراح المتاجر الشائعة القريبة منك في الإضافة السريعة.',
      confirm: 'متابعة',
      skipAll: 'عرض المتاجر العالمية'
    },
    wallet: {
      searchPlaceholder: 'ابحث عن متجر أو فئة أو رقم بطاقة…',
      quickAddSearchPlaceholder: 'ابحث عن متجر شائع…',
      filterAll: 'الكل', filterFavorites: 'المفضلة',
      sortRecent: 'المضافة حديثاً', sortFrequent: 'الأكثر استخداماً', sortAlpha: 'أ–ي / A–Z', sortCustom: 'ترتيب مخصص',
      quickAddTitle: 'إضافة سريعة لمتجر شائع', addAnotherCard: 'إضافة بطاقة جديدة'
    },
    shopModal: {
      addTitle: 'إضافة بطاقة عميل', editTitle: 'تعديل البطاقة',
      shopNameLabel: 'اسم المتجر', groupLabel: 'الفئة / المجموعة',
      cardColorLabel: 'لون البطاقة', cardNumberLabel: 'رقم البطاقة / رمز QR', scanBtn: 'مسح',
      createBtn: 'حفظ في المحفظة', saveBtn: 'حفظ التغييرات', cancelBtn: 'إلغاء'
    },
    settings: {
      title: 'الإعدادات', appearance: 'المظهر', themeLight: 'فاتح', themeDark: 'داكن', themeSystem: 'النظام',
      country: 'البلد / المنطقة', language: 'اللغة', exportJson: 'حفظ نسخة احتياطية', importJson: 'استيراد نسخة', close: 'تم'
    },
    footer: {
      share: 'مشاركة', follow: 'متابعة', github: 'GitHub',
      shareTitle: 'CustomerCard — محفظة بطاقات الولاء الخاصة',
      shareText: 'محفظة خاصة بدون إنترنت لحفظ بطاقات الولاء ورموز QR والباركود بأمان على جهازك.',
      sponsored: 'إعلان'
    }
  };

  var pt = {
    app: { name: 'CustomerCard', addShop: 'Adicionar', settings: 'Definições' },
    groups: {
      groceries: 'Supermercado', restaurant: 'Restaurante & Café', bakery: 'Padaria',
      beauty: 'Beleza', pharmacy: 'Farmácia', fashion: 'Moda', home: 'Casa & Bricolagem',
      electronics: 'Eletrónica', sports: 'Desporto', transport: 'Transporte', other: 'Outro'
    },
    countryModal: {
      title: 'Escolha o seu país',
      subtitle: 'Selecione a região para sugerir lojas populares perto de si na adição rápida.',
      confirm: 'Continuar',
      skipAll: 'Mostrar lojas internacionais'
    },
    wallet: {
      searchPlaceholder: 'Pesquisar lojas, categorias ou números…',
      quickAddSearchPlaceholder: 'Pesquisar lojas populares…',
      filterAll: 'Todas', filterFavorites: 'Favoritas',
      sortRecent: 'Recentes', sortFrequent: 'Mais usadas', sortAlpha: 'A–Z', sortCustom: 'Personalizado',
      quickAddTitle: 'Adicionar loja popular', addAnotherCard: 'Adicionar novo cartão'
    },
    shopModal: {
      addTitle: 'Adicionar Cartão', editTitle: 'Editar Cartão',
      shopNameLabel: 'Nome da loja', groupLabel: 'Grupo / Categoria',
      cardColorLabel: 'Cor do cartão', cardNumberLabel: 'Número do cartão / QR', scanBtn: 'Ler',
      createBtn: 'Guardar', saveBtn: 'Guardar alterações', cancelBtn: 'Cancelar'
    },
    settings: {
      title: 'Definições', appearance: 'Aparência', themeLight: 'Claro', themeDark: 'Escuro', themeSystem: 'Sistema',
      country: 'País / Região', language: 'Idioma', exportJson: 'Guardar cópia', importJson: 'Importar cópia', close: 'Concluído'
    },
    footer: { share: 'Partilhar', follow: 'Seguir', github: 'GitHub', sponsored: 'Publicidade' }
  };

  var ja = {
    app: { name: 'CustomerCard', addShop: '店舗を追加', settings: '設定' },
    groups: {
      groceries: 'スーパー・コンビニ', restaurant: 'レストラン・カフェ', bakery: 'ベーカリー',
      beauty: 'コスメ・ビューティー', pharmacy: 'ドラッグストア', fashion: 'ファッション', home: 'ホーム・雑貨',
      electronics: '家電・PC', sports: 'スポーツ', transport: '交通・給油', other: 'その他'
    },
    countryModal: {
      title: '国・地域を選択',
      subtitle: 'クイック追加に表示するお近くの人気ショップを設定します。後から設定で変更できます。',
      confirm: '続ける',
      skipAll: 'グローバル店舗を表示'
    },
    wallet: {
      searchPlaceholder: '店舗・カテゴリ・会員番号で検索…',
      quickAddSearchPlaceholder: '人気ショップを検索…',
      filterAll: 'すべて', filterFavorites: 'お気に入り',
      sortRecent: '追加順', sortFrequent: '利用頻度順', sortAlpha: 'A–Z', sortCustom: 'カスタム',
      quickAddTitle: '人気ショップをすぐ追加', addAnotherCard: '新しいカードを追加'
    },
    shopModal: {
      addTitle: '会員カードを追加', editTitle: 'カードを編集',
      shopNameLabel: 'ショップ名', groupLabel: 'グループ / カテゴリ',
      cardColorLabel: 'カードカラー', cardNumberLabel: '会員番号 / QRコード値', scanBtn: 'スキャン',
      createBtn: '保存する', saveBtn: '変更を保存', cancelBtn: 'キャンセル'
    },
    settings: {
      title: '設定', appearance: '外観', themeLight: 'ライト', themeDark: 'ダーク', themeSystem: 'システム',
      country: '国 / 地域', language: '言語', exportJson: 'バックアップを保存', importJson: 'バックアップを復元', close: '完了'
    },
    footer: {
      share: '共有', follow: 'フォロー', github: 'GitHub',
      shareTitle: 'CustomerCard — プライバシー重視のポイントカードウォレット',
      shareText: 'オフライン対応のポイントカードウォレット。QRコードやバーコードを自分の端末に安全に保存できます。',
      sponsored: '広告'
    }
  };

  var it = {
    app: { name: 'CustomerCard', addShop: 'Aggiungi', settings: 'Impostazioni' },
    groups: {
      groceries: 'Supermercato', restaurant: 'Ristorante & Caffè', bakery: 'Pasticceria & Bar',
      beauty: 'Bellezza', pharmacy: 'Farmacia', fashion: 'Moda', home: 'Casa & Fai-da-te',
      electronics: 'Elettronica', sports: 'Sport', transport: 'Trasporti', other: 'Altro'
    },
    countryModal: {
      title: 'Scegli il tuo paese',
      subtitle: 'Seleziona la tua area per mostrare i negozi popolari vicino a te.',
      confirm: 'Continua',
      skipAll: 'Mostra negozi internazionali'
    },
    wallet: {
      searchPlaceholder: 'Cerca negozi, gruppi o codici…',
      quickAddSearchPlaceholder: 'Cerca negozi popolari…',
      filterAll: 'Tutte', filterFavorites: 'Preferite',
      sortRecent: 'Recenti', sortFrequent: 'Più usate', sortAlpha: 'A–Z', sortCustom: 'Personalizzato',
      quickAddTitle: 'Aggiungi rapidamente un negozio', addAnotherCard: 'Aggiungi nuova carta'
    },
    shopModal: {
      addTitle: 'Aggiungi Carta Fedeltà', editTitle: 'Modifica Carta',
      shopNameLabel: 'Nome negozio', groupLabel: 'Gruppo / Categoria',
      cardColorLabel: 'Colore carta', cardNumberLabel: 'Numero carta / valore QR', scanBtn: 'Scansiona',
      createBtn: 'Salva', saveBtn: 'Salva modifiche', cancelBtn: 'Annulla'
    },
    settings: {
      title: 'Impostazioni', appearance: 'Aspetto', themeLight: 'Chiaro', themeDark: 'Scuro', themeSystem: 'Sistema',
      country: 'Paese / Regione', language: 'Lingua', exportJson: 'Salva backup', importJson: 'Importa backup', close: 'Fatto'
    },
    footer: { share: 'Condividi', follow: 'Segui', github: 'GitHub', sponsored: 'Pubblicità' }
  };

  var pl = {
    app: { name: 'CustomerCard', addShop: 'Dodaj sklep', settings: 'Ustawienia' },
    groups: {
      groceries: 'Spożywcze', restaurant: 'Restauracje i kawa', bakery: 'Piekarnia',
      beauty: 'Uroda', pharmacy: 'Apteka i drogeria', fashion: 'Moda', home: 'Dom i ogród',
      electronics: 'Elektronika', sports: 'Sport', transport: 'Transport i paliwo', other: 'Inne'
    },
    countryModal: {
      title: 'Wybierz kraj',
      subtitle: 'Wybierz region, aby widzieć popularne sklepy w szybkim dodawaniu.',
      confirm: 'Kontynuuj',
      skipAll: 'Pokaż sklepy międzynarodowe'
    },
    wallet: {
      searchPlaceholder: 'Szukaj sklepów, grup lub numerów…',
      quickAddSearchPlaceholder: 'Szukaj popularnych sklepów…',
      filterAll: 'Wszystkie', filterFavorites: 'Ulubione',
      sortRecent: 'Ostatnio dodane', sortFrequent: 'Najczęstsze', sortAlpha: 'A–Z', sortCustom: 'Własna kolejność',
      quickAddTitle: 'Szybko dodaj popularny sklep', addAnotherCard: 'Dodaj nową kartę'
    },
    shopModal: {
      addTitle: 'Dodaj kartę klienta', editTitle: 'Edytuj kartę',
      shopNameLabel: 'Nazwa sklepu', groupLabel: 'Grupa / Kategoria',
      cardColorLabel: 'Kolor karty', cardNumberLabel: 'Numer karty / kod QR', scanBtn: 'Skanuj',
      createBtn: 'Zapisz', saveBtn: 'Zapisz zmiany', cancelBtn: 'Anuluj'
    },
    settings: {
      title: 'Ustawienia', appearance: 'Wygląd', themeLight: 'Jasny', themeDark: 'Ciemny', themeSystem: 'System',
      country: 'Kraj / Region', language: 'Język', exportJson: 'Zapisz kopię', importJson: 'Importuj kopię', close: 'Gotowe'
    },
    footer: { share: 'Udostępnij', follow: 'Obserwuj', github: 'GitHub', sponsored: 'Reklama' }
  };

  var tr = {
    app: { name: 'CustomerCard', addShop: 'Mağaza Ekle', settings: 'Ayarlar' },
    groups: {
      groceries: 'Market', restaurant: 'Restoran & Kahve', bakery: 'Fırın & Kafe',
      beauty: 'Güzellik', pharmacy: 'Eczane & Kozmetik', fashion: 'Moda', home: 'Ev & Yapı Market',
      electronics: 'Elektronik', sports: 'Spor', transport: 'Ulaşım & Yakıt', other: 'Diğer'
    },
    countryModal: {
      title: 'Ülkenizi seçin',
      subtitle: 'Hızlı Ekle bölümünde size yakın popüler mağazaları görmek için bölgenizi seçin.',
      confirm: 'Devam et',
      skipAll: 'Uluslararası mağazaları göster'
    },
    wallet: {
      searchPlaceholder: 'Mağaza, grup veya kart numarası ara…',
      quickAddSearchPlaceholder: 'Popüler mağazaları ara…',
      filterAll: 'Tümü', filterFavorites: 'Favoriler',
      sortRecent: 'Son eklenen', sortFrequent: 'En çok kullanılan', sortAlpha: 'A–Z', sortCustom: 'Özel sıralama',
      quickAddTitle: 'Popüler bir mağaza ekle', addAnotherCard: 'Yeni kart ekle'
    },
    shopModal: {
      addTitle: 'Müşteri Kartı Ekle', editTitle: 'Kartı Düzenle',
      shopNameLabel: 'Mağaza adı', groupLabel: 'Grup / Kategori',
      cardColorLabel: 'Kart rengi', cardNumberLabel: 'Kart numarası / QR değeri', scanBtn: 'Tara',
      createBtn: 'Kaydet', saveBtn: 'Değişiklikleri kaydet', cancelBtn: 'İptal'
    },
    settings: {
      title: 'Ayarlar', appearance: 'Görünüm', themeLight: 'Açık', themeDark: 'Koyu', themeSystem: 'Sistem',
      country: 'Ülke / Bölge', language: 'Dil', exportJson: 'Yedeği kaydet', importJson: 'Yedeği içe aktar', close: 'Bitti'
    },
    footer: { share: 'Paylaş', follow: 'Takip et', github: 'GitHub', sponsored: 'Reklam' }
  };

  var ko = {
    app: { name: 'CustomerCard', addShop: '매장 추가', settings: '설정' },
    groups: {
      groceries: '마트·편의점', restaurant: '식당·카페', bakery: '베이커리',
      beauty: '뷰티', pharmacy: '약국·드럭스토어', fashion: '패션', home: '홈·리빙',
      electronics: '전자제품', sports: '스포츠', transport: '교통·주유', other: '기타'
    },
    countryModal: {
      title: '국가 / 지역 선택',
      subtitle: '빠른 추가에서 주변 인기 매장을 추천받으려면 국가를 선택하세요.',
      confirm: '계속',
      skipAll: '글로벌 매장 보기'
    },
    wallet: {
      searchPlaceholder: '매장, 그룹, 카드 번호 검색…',
      quickAddSearchPlaceholder: '인기 매장 검색…',
      filterAll: '전체', filterFavorites: '즐겨찾기',
      sortRecent: '최근 추가순', sortFrequent: '자주 사용순', sortAlpha: 'A–Z', sortCustom: '사용자 지정',
      quickAddTitle: '인기 매장 빠른 추가', addAnotherCard: '새 카드 추가'
    },
    shopModal: {
      addTitle: '멤버십 카드 추가', editTitle: '카드 편집',
      shopNameLabel: '매장 이름', groupLabel: '그룹 / 카테고리',
      cardColorLabel: '카드 색상', cardNumberLabel: '카드 번호 / QR 값', scanBtn: '스캔',
      createBtn: '지갑에 저장', saveBtn: '변경 사항 저장', cancelBtn: '취소'
    },
    settings: {
      title: '설정', appearance: '테마', themeLight: '라이트', themeDark: '다크', themeSystem: '시스템',
      country: '국가 / 지역', language: '언어', exportJson: '백업 저장', importJson: '백업 가져오기', close: '완료'
    },
    footer: { share: '공유', follow: '팔로우', github: 'GitHub', sponsored: '광고' }
  };

  function detectBrowserLanguage() {
    var supported = SUPPORTED_LANGUAGES.map(function (l) { return l.code; });
    var langs = [];
    try {
      if (global.navigator) {
        if (Array.isArray(global.navigator.languages) && global.navigator.languages.length > 0) {
          langs = global.navigator.languages.slice();
        } else if (global.navigator.language) {
          langs = [global.navigator.language];
        } else if (global.navigator.userLanguage) {
          langs = [global.navigator.userLanguage];
        }
      }
    } catch (_) {}

    for (var i = 0; i < langs.length; i++) {
      var raw = String(langs[i] || '').trim().toLowerCase();
      if (!raw) continue;
      if (supported.indexOf(raw) !== -1) return raw;
      var base = raw.split(/[-_]/)[0];
      if (supported.indexOf(base) !== -1) return base;
    }
    return 'en';
  }

  function formatMessage(template, vars) {
    if (!vars) return template;
    var out = String(template || '');
    Object.keys(vars).forEach(function (k) {
      out = out.split('{' + k + '}').join(String(vars[k]));
    });
    return out;
  }

  global.CustomerCardI18n = {
    SUPPORTED_LANGUAGES: SUPPORTED_LANGUAGES,
    TRANSLATIONS: {
      en: en, zh: zh, es: es, hi: hi, ar: ar, fr: fr, pt: pt, ru: ru,
      de: de, ja: ja, nl: nl, it: it, pl: pl, tr: tr, ko: ko
    },
    detectBrowserLanguage: detectBrowserLanguage,
    formatMessage: formatMessage
  };
})(typeof window !== 'undefined' ? window : globalThis);
