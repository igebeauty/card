/**
 * CustomerCard — Standalone Static Wallet Application
 * Zero build tools required. Works directly on any static web host or local folder.
 *
 * External advertisement source:
 *   Fetches responsive banner or embed HTML from https://ads.ige.beauty/card/ads.html
 *   and renders nothing if no ad data is returned.
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'listed_wallet_v1';
  var LEGACY_STORAGE_KEY = 'listed_shopping_app_v2';

  var AD_SOURCE_URL = 'https://ads.ige.beauty/card/ads.html';

  var Catalog = global.CustomerCardCatalog || {
    CARD_COLORS: [{ id: 'cobalt', name: 'Cobalt', hex: '#2563EB' }],
    SHOP_GROUPS: ['other'],
    SUPPORTED_COUNTRIES: [{ code: 'GLOBAL', name: 'International', flag: '🌍' }],
    SHOPS_CATALOG: [],
    normalizeShopKey: function (s) { return String(s || '').trim().toLowerCase(); },
    normalizeGroup: function (g) { return String(g || 'other').toLowerCase(); },
    normalizeCountryCode: function (c) { return String(c || '').toUpperCase(); },
    resolveShopCatalogMatch: function () { return null; },
    resolveShopIconFilename: function () { return ''; },
    pickShopColor: function () { return '#2563EB'; },
    resolveShopGroup: function () { return 'other'; },
    detectBrowserCountry: function () { return 'GLOBAL'; },
    detectCountryByIP: function () { return Promise.resolve(''); },
    getQuickAddStores: function () { return []; }
  };

  var I18n = global.CustomerCardI18n || {
    SUPPORTED_LANGUAGES: [{ code: 'en', label: 'English' }],
    TRANSLATIONS: { en: {} },
    detectBrowserLanguage: function () { return 'en'; },
    formatMessage: function (tpl, vars) {
      var out = String(tpl || '');
      if (!vars) return out;
      Object.keys(vars).forEach(function (k) {
        out = out.split('{' + k + '}').join(String(vars[k]));
      });
      return out;
    }
  };

  /* =========================================================================
     1. STATE & PERSISTENCE
     ========================================================================= */
  function createDefaultData() {
    var browserLang = typeof I18n.detectBrowserLanguage === 'function'
      ? I18n.detectBrowserLanguage()
      : 'en';
    return {
      version: 1,
      shops: [],
      sortBy: 'recent',
      theme: 'system',
      language: browserLang,
      country: ''
    };
  }

  function makeId() {
    if (global.crypto && typeof global.crypto.randomUUID === 'function') {
      return global.crypto.randomUUID();
    }
    return 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  }

  function clampColor(color, name) {
    return /^#[0-9a-fA-F]{6}$/.test(String(color || '')) ? color : Catalog.pickShopColor(name);
  }

  function sanitizeShop(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var name = String(raw.name || '').trim().slice(0, 60);
    if (!name) return null;
    var catalogMatch = Catalog.resolveShopCatalogMatch(name);
    var canonicalName = catalogMatch ? catalogMatch.name : name;
    var rawCard = raw.cardNumber ? String(raw.cardNumber).trim().slice(0, 200) : '';
    var rawFmt = raw.cardFormat ? String(raw.cardFormat) : 'auto';
    var validFormats = ['auto', 'qr', 'barcode', 'ean13', 'ean8', 'upca', 'code128', 'code39', 'itf'];
    var cardFormat = validFormats.indexOf(rawFmt) !== -1 ? rawFmt : 'auto';
    var group = raw.group
      ? Catalog.normalizeGroup(raw.group)
      : (catalogMatch ? Catalog.normalizeGroup(catalogMatch.group) : 'other');

    return {
      id: typeof raw.id === 'string' && raw.id ? raw.id : makeId(),
      name: canonicalName,
      color: clampColor(raw.color, canonicalName),
      group: group,
      cardNumber: rawCard,
      cardFormat: cardFormat,
      note: raw.note ? String(raw.note).trim().slice(0, 120) : '',
      favorite: Boolean(raw.favorite),
      createdAt: typeof raw.createdAt === 'number' ? raw.createdAt : Date.now(),
      lastUsedAt: typeof raw.lastUsedAt === 'number' ? raw.lastUsedAt : Date.now(),
      usageCount: typeof raw.usageCount === 'number' ? raw.usageCount : 0
    };
  }

  function sanitizeAppData(raw) {
    if (!raw || typeof raw !== 'object') return createDefaultData();
    var validLangs = (I18n.SUPPORTED_LANGUAGES || []).map(function (l) { return l.code; });
    if (validLangs.length === 0) validLangs = ['en'];
    var validThemes = ['light', 'dark', 'system'];
    var validSorts = ['recent', 'frequent', 'alpha', 'custom'];
    var validCountries = (Catalog.SUPPORTED_COUNTRIES || []).map(function (c) { return c.code; });

    var shops = Array.isArray(raw.shops)
      ? raw.shops.map(sanitizeShop).filter(Boolean)
      : [];

    var normalizedSort = raw.sortBy === 'items' ? 'frequent' : raw.sortBy;
    var rawCountry = typeof raw.country === 'string' ? raw.country.toUpperCase() : '';
    var country = validCountries.indexOf(rawCountry) !== -1
      ? rawCountry
      : (shops.length > 0 ? 'GLOBAL' : '');

    return {
      version: 1,
      shops: shops,
      sortBy: validSorts.indexOf(normalizedSort) !== -1 ? normalizedSort : 'recent',
      theme: validThemes.indexOf(raw.theme) !== -1 ? raw.theme : 'system',
      language: validLangs.indexOf(raw.language) !== -1 ? raw.language : 'en',
      country: country
    };
  }

  function loadAppData() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (raw) return sanitizeAppData(JSON.parse(raw));
      var legacy = global.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacy) {
        var migrated = sanitizeAppData(JSON.parse(legacy));
        saveAppData(migrated);
        return migrated;
      }
    } catch (_) {}
    return createDefaultData();
  }

  function saveAppData(data) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_) {}
  }

  function resolveEffectiveTheme(theme) {
    if (theme === 'light' || theme === 'dark') return theme;
    try {
      if (global.matchMedia && global.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch (_) {}
    return 'light';
  }

  function applyThemeClass(theme) {
    var effective = resolveEffectiveTheme(theme);
    if (document.documentElement) {
      if (effective === 'dark') document.documentElement.classList.add('dark');
      else document.documentElement.classList.remove('dark');
    }
  }

  function applyLanguageMeta(lang) {
    if (!document.documentElement) return;
    document.documentElement.lang = lang || 'en';
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }

  var state = {
    data: loadAppData(),
    searchQuery: '',
    quickAddQuery: '',
    filterMode: 'all', // 'all' | 'favorites'
    dragSourceId: null,
    dragOverId: null,
    adState: null, // null when empty/unavailable, or { mode: 'image'|'embed', ... }
    modal: null, // null | { type: 'pass'|'shop'|'scanner'|'settings'|'country', ... }
    toastTimer: null,
    toastMsg: ''
  };

  function getStrings() {
    return I18n.TRANSLATIONS[state.data.language] || I18n.TRANSLATIONS.en || {};
  }

  function t(key, vars) {
    var parts = key.split('.');
    var cur = getStrings();
    for (var i = 0; i < parts.length; i++) {
      if (cur && typeof cur === 'object' && parts[i] in cur) cur = cur[parts[i]];
      else { cur = null; break; }
    }
    if (typeof cur !== 'string') {
      cur = I18n.TRANSLATIONS.en;
      for (var j = 0; j < parts.length; j++) {
        if (cur && typeof cur === 'object' && parts[j] in cur) cur = cur[parts[j]];
        else { cur = key; break; }
      }
    }
    var msg = typeof cur === 'string' ? cur : key;
    return vars ? I18n.formatMessage(msg, vars) : msg;
  }

  function maskCardNumber(num) {
    var clean = String(num || '').trim();
    if (!clean) return '';
    if (clean.length <= 16) return clean.replace(/(.{4})/g, '$1 ').trim();
    return clean.slice(0, 6) + ' •••• ' + clean.slice(-4);
  }

  function getInitials(name) {
    var words = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
    return String(name || '').trim().slice(0, 2).toUpperCase() || 'CC';
  }

  function getCardFormatKind(cardNumber, cardFormat) {
    if (!cardNumber) return null;
    if (global.ListedGenerator && typeof global.ListedGenerator.detectFormat === 'function') {
      return global.ListedGenerator.detectFormat(cardNumber, cardFormat || 'auto');
    }
    return { format: cardFormat === 'barcode' ? 'code128' : 'qr', kind: cardFormat === 'barcode' ? 'barcode' : 'qr', label: 'QR Code' };
  }

  /* =========================================================================
     2. SAFE DOM & SVG ICON HELPERS
     ========================================================================= */
  function el(tag, props, children) {
    var node = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (key) {
        var val = props[key];
        if (val === undefined || val === null || val === false) return;
        if (key === 'className') node.className = val;
        else if (key === 'textContent') node.textContent = val;
        else if (key === 'style' && typeof val === 'object') {
          Object.keys(val).forEach(function (sk) { node.style[sk] = val[sk]; });
        } else if (key.slice(0, 2) === 'on' && typeof val === 'function') {
          node.addEventListener(key.slice(2).toLowerCase(), val);
        } else if (key in node && key !== 'list' && key !== 'type' && key !== 'role' && key.indexOf('aria-') !== 0 && key.indexOf('data-') !== 0) {
          try { node[key] = val; } catch (_) { node.setAttribute(key, String(val)); }
        } else {
          node.setAttribute(key, val === true ? '' : String(val));
        }
      });
    }
    if (children !== undefined && children !== null) {
      var arr = Array.isArray(children) ? children : [children];
      arr.forEach(function (child) {
        if (child === undefined || child === null || child === false) return;
        if (typeof child === 'string' || typeof child === 'number') {
          node.appendChild(document.createTextNode(String(child)));
        } else {
          node.appendChild(child);
        }
      });
    }
    return node;
  }

  var ICON_PATHS = {
    creditCard: '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    grip: '<circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/>',
    qr: '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
    barcode: '<path d="M3 5v14"/><path d="M8 5v14"/><path d="M12 5v14"/><path d="M17 5v14"/><path d="M21 5v14"/>',
    scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
    clipboardPaste: '<path d="M15 2H9a1 1 0 0 0-1 1v2c0 .6.4 1 1 1h6c.6 0 1-.4 1-1V3c0-.6-.4-1-1-1Z"/><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2M16 4h2a2 2 0 0 1 2 2v2"/><path d="M11 14h10"/><path d="m17 10 4 4-4 4"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    imageUp: '<path d="M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21"/><path d="m14 19.5 3-3 3 3"/><path d="M17 22v-5.5"/><circle cx="9" cy="9" r="2"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    flashlight: '<path d="M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z"/><line x1="6" x2="18" y1="6" y2="6"/><line x1="12" x2="12" y1="12" y2="12"/>'
  };

  function icon(name, size, filled) {
    var s = size || 16;
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', String(s));
    svg.setAttribute('height', String(s));
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', filled ? 'currentColor' : 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2.1');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.flexShrink = '0';
    svg.innerHTML = ICON_PATHS[name] || '';
    return svg;
  }

  function createStoreLogoNode(name, color, sizeClass) {
    var size = sizeClass || 'size-md';
    var filename = Catalog.resolveShopIconFilename(name);
    var makeMono = function () {
      return el('div', {
        className: 'cc-logo-mono ' + size,
        style: { backgroundColor: color || '#2563EB' },
        textContent: getInitials(name)
      });
    };

    if (!filename) return makeMono();

    var wrap = el('div', { className: 'cc-logo-img-wrap ' + size });
    var img = el('img', {
      className: 'cc-logo-img',
      src: './img/' + filename,
      alt: name,
      loading: 'lazy',
      draggable: false
    });
    img.addEventListener('error', function () {
      if (wrap.parentNode) {
        wrap.parentNode.replaceChild(makeMono(), wrap);
      }
    });
    wrap.appendChild(img);
    return wrap;
  }

  /* =========================================================================
     3. TOAST & ACTIONS
     ========================================================================= */
  function showToast(message) {
    state.toastMsg = message;
    if (state.toastTimer) global.clearTimeout(state.toastTimer);
    renderToast();
    state.toastTimer = global.setTimeout(function () {
      state.toastMsg = '';
      renderToast();
    }, 2600);
  }

  function renderToast() {
    var existing = document.getElementById('cc-toast-node');
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
    if (!state.toastMsg) return;
    var node = el('div', {
      id: 'cc-toast-node',
      className: 'cc-toast',
      role: 'status',
      'aria-live': 'polite',
      textContent: state.toastMsg
    });
    document.body.appendChild(node);
  }

  function updateData(updater, skipFullRender) {
    state.data = updater(state.data);
    saveAppData(state.data);
    applyThemeClass(state.data.theme);
    applyLanguageMeta(state.data.language);
    if (!skipFullRender) renderApp();
  }

  function upsertShop(payload, editingId) {
    var catalogMatch = Catalog.resolveShopCatalogMatch(payload.name);
    var canonicalName = catalogMatch ? catalogMatch.name : payload.name.trim();
    var now = Date.now();
    var savedId = editingId || makeId();
    var resolvedGroup = Catalog.normalizeGroup(payload.group || (catalogMatch ? catalogMatch.group : 'other'));

    updateData(function (prev) {
      var nextShops;
      if (editingId) {
        nextShops = prev.shops.map(function (s) {
          if (s.id !== editingId) return s;
          return {
            id: s.id,
            name: canonicalName,
            color: payload.color,
            group: resolvedGroup,
            cardNumber: payload.cardNumber,
            cardFormat: payload.cardFormat,
            note: payload.note,
            favorite: s.favorite,
            createdAt: s.createdAt,
            lastUsedAt: now,
            usageCount: s.usageCount
          };
        });
      } else {
        var created = {
          id: savedId,
          name: canonicalName,
          color: payload.color,
          group: resolvedGroup,
          cardNumber: payload.cardNumber,
          cardFormat: payload.cardFormat,
          note: payload.note,
          favorite: false,
          createdAt: now,
          lastUsedAt: now,
          usageCount: 0
        };
        nextShops = [created].concat(prev.shops);
      }
      return {
        version: prev.version,
        shops: nextShops,
        sortBy: prev.sortBy,
        theme: prev.theme,
        language: prev.language,
        country: prev.country
      };
    });

    showToast(t(editingId ? 'toasts.updatedShop' : 'toasts.addedShop', { name: canonicalName }));
    return savedId;
  }

  function toggleFavorite(id) {
    updateData(function (prev) {
      return {
        version: prev.version,
        shops: prev.shops.map(function (s) {
          return s.id === id ? Object.assign({}, s, { favorite: !s.favorite }) : s;
        }),
        sortBy: prev.sortBy,
        theme: prev.theme,
        language: prev.language,
        country: prev.country
      };
    });
  }

  function recordShopOpen(id) {
    updateData(function (prev) {
      return {
        version: prev.version,
        shops: prev.shops.map(function (s) {
          return s.id === id
            ? Object.assign({}, s, { usageCount: (s.usageCount || 0) + 1, lastUsedAt: Date.now() })
            : s;
        }),
        sortBy: prev.sortBy,
        theme: prev.theme,
        language: prev.language,
        country: prev.country
      };
    }, true);
  }

  function deleteShop(id) {
    var target = state.data.shops.filter(function (s) { return s.id === id; })[0];
    updateData(function (prev) {
      return {
        version: prev.version,
        shops: prev.shops.filter(function (s) { return s.id !== id; }),
        sortBy: prev.sortBy,
        theme: prev.theme,
        language: prev.language,
        country: prev.country
      };
    });
    if (target) showToast(t('toasts.deletedShop', { name: target.name }));
  }

  function reorderShops(fromId, toId) {
    if (!fromId || !toId || fromId === toId) return;
    updateData(function (prev) {
      var next = prev.shops.slice();
      var fromIdx = -1;
      var toIdx = -1;
      for (var i = 0; i < next.length; i++) {
        if (next[i].id === fromId) fromIdx = i;
        if (next[i].id === toId) toIdx = i;
      }
      if (fromIdx === -1 || toIdx === -1) return prev;
      var moved = next.splice(fromIdx, 1)[0];
      next.splice(toIdx, 0, moved);
      return {
        version: prev.version,
        shops: next,
        sortBy: prev.sortBy,
        theme: prev.theme,
        language: prev.language,
        country: prev.country
      };
    });
  }

  function getFilteredAndSortedShops() {
    var query = state.searchQuery.trim().toLowerCase();
    var list = state.data.shops.filter(function (shop) {
      if (state.filterMode === 'favorites' && !shop.favorite) return false;
      if (!query) return true;
      var groupCode = shop.group || 'other';
      var groupLabel = t('groups.' + groupCode).toLowerCase();
      return (
        shop.name.toLowerCase().indexOf(query) !== -1 ||
        groupCode.toLowerCase().indexOf(query) !== -1 ||
        groupLabel.indexOf(query) !== -1 ||
        (shop.cardNumber && shop.cardNumber.toLowerCase().indexOf(query) !== -1) ||
        (shop.note && shop.note.toLowerCase().indexOf(query) !== -1)
      );
    });

    if (state.data.sortBy === 'custom') return list;

    return list.slice().sort(function (a, b) {
      if (a.favorite !== b.favorite) return a.favorite ? -1 : 1;
      if (state.data.sortBy === 'frequent') {
        var diff = (b.usageCount || 0) - (a.usageCount || 0);
        if (diff !== 0) return diff;
        return (b.lastUsedAt || 0) - (a.lastUsedAt || 0);
      }
      if (state.data.sortBy === 'alpha') {
        return a.name.localeCompare(b.name);
      }
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
  }

  /* =========================================================================
     4. RESPONSIVE EXTERNAL ADVERTISEMENT LOADER
     ========================================================================= */
  function isSafeHttpUrl(raw) {
    if (!raw) return false;
    var trimmed = String(raw).trim();
    if (!trimmed) return false;
    try {
      var u = new URL(trimmed, AD_SOURCE_URL);
      return u.protocol === 'http:' || u.protocol === 'https:';
    } catch (_) {
      return false;
    }
  }

  function isSafeAssetUrl(raw) {
    if (!raw) return false;
    var trimmed = String(raw).trim();
    if (!trimmed) return false;
    if (/^data:image\//i.test(trimmed)) return true;
    return isSafeHttpUrl(trimmed);
  }

  function resolveRelativeToAdSource(rawUrl, sourceUrl) {
    if (!rawUrl) return '';
    var trimmed = String(rawUrl).trim();
    if (/^data:/i.test(trimmed)) return trimmed;
    try {
      return new URL(trimmed, sourceUrl).href;
    } catch (_) {
      return trimmed;
    }
  }

  function buildAdEmbedSrcdoc(doc, rawHtml, baseHref, token) {
    var headExtra = '';
    if (doc && doc.head) {
      var headNodes = doc.head.querySelectorAll('style, link[rel="stylesheet"], script');
      for (var i = 0; i < headNodes.length; i++) {
        headExtra += headNodes[i].outerHTML + '\n';
      }
    }
    var bodyContent = (doc && doc.body && doc.body.innerHTML.trim()) ? doc.body.innerHTML : rawHtml;
    var resizeScript =
      '<script>(function(){var T=' + JSON.stringify(token) + ';' +
      'function send(){var b=document.body,d=document.documentElement;' +
      'var h=Math.max(b?b.scrollHeight:0,b?b.offsetHeight:0,d?d.offsetHeight:0);' +
      'try{window.parent.postMessage({type:"cc-ad-resize",token:T,height:h},"*");}catch(_){}}' +
      'window.addEventListener("load",send);' +
      'if(typeof ResizeObserver==="function"&&document.body){try{new ResizeObserver(send).observe(document.body);}catch(_){}}' +
      'setTimeout(send,60);setTimeout(send,350);setTimeout(send,1200);})();<\/script>';

    return '<!doctype html><html><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<base href="' + baseHref.replace(/"/g, '&quot;') + '" target="_blank">' +
      '<style>html,body{margin:0;padding:0;width:100%;background:transparent;overflow-x:hidden;}' +
      'body{display:flex;flex-direction:column;align-items:center;justify-content:center;}' +
      'img,svg,video,canvas,iframe{max-width:100%;height:auto;border:0;}*{box-sizing:border-box;}</style>' +
      headExtra +
      '</head><body>' + bodyContent + resizeScript + '</body></html>';
  }

  function loadAdConfig() {
    if (typeof global.fetch !== 'function') {
      return;
    }
    var sourceUrl = String(AD_SOURCE_URL || '').trim();
    if (!sourceUrl) return;

    global.fetch(sourceUrl, { cache: 'no-store' })
      .then(function (res) {
        if (!res || !res.ok) return '';
        return res.text();
      })
      .then(function (rawHtml) {
        var stripped = String(rawHtml || '').replace(/<!--[\s\S]*?-->/g, '').trim();
        if (!stripped || typeof DOMParser !== 'function') {
          state.adState = null;
          updateAdSectionDom();
          return;
        }

        var doc = new DOMParser().parseFromString(stripped, 'text/html');
        var bodyEl = doc.body;
        if (!bodyEl) {
          state.adState = null;
          updateAdSectionDom();
          return;
        }

        var hasVisualOrCode = bodyEl.querySelectorAll('img, picture, iframe, script, ins, svg, video, canvas, a, object, embed').length > 0;
        var hasText = Boolean(String(bodyEl.textContent || '').trim());
        if (!hasVisualOrCode && !hasText) {
          state.adState = null;
          updateAdSectionDom();
          return;
        }

        var hasComplexMarkup = doc.querySelectorAll('script, iframe, ins, object, embed, video, svg, style, link[rel="stylesheet"]').length > 0;
        var imgs = bodyEl.querySelectorAll('img');
        if (!hasComplexMarkup && imgs.length === 1 && !hasText) {
          var img = imgs[0];
          var anchor = img.closest ? img.closest('a') : bodyEl.querySelector('a');
          var rawImg = img.getAttribute('src') || img.getAttribute('scr') || '';
          var resolvedImg = resolveRelativeToAdSource(rawImg, sourceUrl);
          if (!isSafeAssetUrl(resolvedImg)) {
            state.adState = null;
            updateAdSectionDom();
            return;
          }
          var rawHref = anchor ? (anchor.getAttribute('href') || '') : '';
          var resolvedHref = rawHref ? resolveRelativeToAdSource(rawHref, sourceUrl) : '';
          state.adState = {
            mode: 'image',
            href: isSafeHttpUrl(resolvedHref) ? resolvedHref : '',
            imageSrc: resolvedImg,
            alt: img.getAttribute('alt') || t('footer.sponsored')
          };
          updateAdSectionDom();
          return;
        }

        var token = makeId();
        var baseHref = sourceUrl.slice(0, sourceUrl.lastIndexOf('/') + 1) || sourceUrl;
        state.adState = {
          mode: 'embed',
          token: token,
          srcdoc: buildAdEmbedSrcdoc(doc, stripped, baseHref, token),
          height: 0
        };
        updateAdSectionDom();
      })
      .catch(function () {
        if (state.adState !== null) {
          state.adState = null;
          updateAdSectionDom();
        }
      });
  }

  function buildAdSection() {
    if (!state.adState) return null;

    if (state.adState.mode === 'image') {
      var imgEl = el('img', {
        className: 'cc-ad-img',
        src: state.adState.imageSrc,
        alt: state.adState.alt || t('footer.sponsored'),
        onError: function () {
          state.adState = null;
          updateAdSectionDom();
        }
      });

      var bannerNode = state.adState.href
        ? el('a', {
            className: 'cc-ad-link',
            href: state.adState.href,
            target: '_blank',
            rel: 'noopener noreferrer'
          }, [imgEl])
        : el('div', { className: 'cc-ad-box' }, [imgEl]);

      return el('section', { id: 'cc-ad-section', className: 'cc-ad-section', 'aria-label': t('footer.sponsored') }, [
        bannerNode,
        el('p', {
          style: { margin: '0', fontSize: '10px', color: 'var(--text-muted)' },
          textContent: t('footer.sponsored')
        })
      ]);
    }

    var isMeasuring = !(state.adState.height > 4);
    var frameEl = el('iframe', {
      id: 'cc-ad-frame',
      className: 'cc-ad-frame',
      title: t('footer.sponsored'),
      sandbox: 'allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation',
      srcdoc: state.adState.srcdoc,
      style: isMeasuring ? { height: '1px' } : { height: state.adState.height + 'px' }
    });

    return el('section', {
      id: 'cc-ad-section',
      className: 'cc-ad-section' + (isMeasuring ? ' is-measuring' : ''),
      'aria-label': t('footer.sponsored')
    }, [
      frameEl,
      el('p', {
        style: { margin: '0', fontSize: '10px', color: 'var(--text-muted)' },
        textContent: t('footer.sponsored')
      })
    ]);
  }

  function updateAdSectionDom() {
    var existing = document.getElementById('cc-ad-section');
    var nextNode = buildAdSection();
    if (!nextNode) {
      if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
      return;
    }
    if (existing && existing.parentNode) {
      existing.parentNode.replaceChild(nextNode, existing);
      return;
    }
    var main = document.querySelector('.cc-main');
    if (main) {
      var footer = main.querySelector('.cc-footer');
      if (footer) main.insertBefore(nextNode, footer);
      else main.appendChild(nextNode);
    }
  }

  /* =========================================================================
     5. HOME GRID & POPULAR EMPTY STATE RENDERERS
     ========================================================================= */
  function buildQuickAddGridNode() {
    var popularShops = typeof Catalog.getQuickAddStores === 'function'
      ? Catalog.getQuickAddStores(state.data.country || 'GLOBAL', state.quickAddQuery)
      : Catalog.SHOPS_CATALOG.filter(function (s) { return Boolean(s.popular); });

    var cards = popularShops.map(function (store) {
      return el('button', {
        type: 'button',
        className: 'cc-popular-card',
        onClick: function () {
          openShopModal(null, { name: store.name, color: store.color, group: store.group });
        }
      }, [
        el('div', { className: 'cc-popular-band', style: { backgroundColor: store.color } }),
        el('div', { className: 'cc-popular-body' }, [
          el('div', { className: 'cc-popular-logo-box' }, [
            createStoreLogoNode(store.name, store.color, 'size-md')
          ]),
          el('div', { className: 'cc-popular-footer' }, [
            el('div', { style: { minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' } }, [
              el('span', { className: 'cc-popular-name', textContent: store.name }),
              store.group ? el('span', { className: 'cc-popular-group', textContent: t('groups.' + store.group) }) : null
            ]),
            el('span', { style: { color: 'var(--text-muted)', display: 'flex', flexShrink: '0' } }, [icon('plus', 15)])
          ])
        ])
      ]);
    });

    cards.push(el('button', {
      type: 'button',
      className: 'cc-add-dashed is-compact',
      onClick: function () {
        var prefillName = state.quickAddQuery.trim();
        openShopModal(null, prefillName ? { name: prefillName } : null);
      }
    }, [
      el('div', { className: 'cc-add-dashed-icon' }, [icon('plus', 20)]),
      el('span', { className: 'cc-add-dashed-label', textContent: t('wallet.addAnotherCard') })
    ]));

    var wrap = el('div', { id: 'cc-quick-add-grid-wrap' });
    if (popularShops.length === 0 && state.quickAddQuery.trim()) {
      wrap.appendChild(el('p', {
        style: { margin: '0 0 12px', fontSize: '13px', color: 'var(--text-muted)' },
        textContent: t('wallet.noPopularMatches', { query: state.quickAddQuery.trim() })
      }));
    }
    wrap.appendChild(el('div', { className: 'cc-popular-grid' }, cards));
    return wrap;
  }

  function updateQuickAddGridInPlace() {
    var existing = document.getElementById('cc-quick-add-grid-wrap');
    if (existing && existing.parentNode) {
      existing.parentNode.replaceChild(buildQuickAddGridNode(), existing);
    }
  }

  function buildPopularEmptyState() {
    var clearBtn = el('button', {
      type: 'button',
      className: 'cc-clear-btn',
      style: { display: state.quickAddQuery ? 'flex' : 'none' },
      'aria-label': t('wallet.clearSearch'),
      onClick: function () {
        state.quickAddQuery = '';
        searchInput.value = '';
        clearBtn.style.display = 'none';
        updateQuickAddGridInPlace();
        searchInput.focus();
      }
    }, [icon('x', 16)]);

    var searchInput = el('input', {
      type: 'text',
      className: 'cc-search-input',
      value: state.quickAddQuery,
      placeholder: t('wallet.quickAddSearchPlaceholder'),
      'aria-label': t('wallet.quickAddSearchPlaceholder'),
      onInput: function (e) {
        state.quickAddQuery = e.target.value;
        clearBtn.style.display = state.quickAddQuery ? 'flex' : 'none';
        updateQuickAddGridInPlace();
      }
    });

    return el('div', { className: 'cc-popular-wrap' }, [
      el('div', { className: 'cc-search-wrap cc-quick-search-wrap' }, [
        el('span', { className: 'cc-search-icon' }, [icon('search', 16)]),
        searchInput,
        clearBtn
      ]),
      el('h2', { className: 'cc-section-title font-display', textContent: t('wallet.quickAddTitle') }),
      buildQuickAddGridNode()
    ]);
  }

  function buildCardsGridSection() {
    var container = el('div', { id: 'cc-cards-container' });
    var filtered = getFilteredAndSortedShops();
    var canDragReorder = state.data.sortBy === 'custom' && state.filterMode === 'all' && !state.searchQuery.trim();

    if (filtered.length === 0) {
      container.appendChild(el('div', { className: 'cc-empty-filter' }, [
        el('h3', { className: 'cc-section-title font-display', textContent: t('wallet.noResultsTitle') }),
        el('p', {
          style: { margin: '0', fontSize: '14px', color: 'var(--text-muted)', maxWidth: '340px' },
          textContent: t('wallet.noResultsDesc')
        }),
        el('button', {
          type: 'button',
          className: 'cc-btn-dark',
          textContent: t('wallet.resetFilters'),
          onClick: function () {
            state.searchQuery = '';
            state.filterMode = 'all';
            renderApp();
          }
        })
      ]));
      return container;
    }

    var grid = el('div', { className: 'cc-cards-grid' });

    filtered.forEach(function (shop) {
      var fmtInfo = shop.cardNumber ? getCardFormatKind(shop.cardNumber, shop.cardFormat) : null;
      var tile = el('div', {
        className: 'cc-card-tile' +
          (state.dragSourceId === shop.id ? ' is-dragging' : '') +
          (state.dragOverId === shop.id ? ' is-drag-over' : ''),
        draggable: canDragReorder,
        onDragstart: function (e) {
          if (!canDragReorder) return;
          state.dragSourceId = shop.id;
          if (e.dataTransfer) {
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', shop.id);
          }
          tile.classList.add('is-dragging');
        },
        onDragover: function (e) {
          if (!canDragReorder || !state.dragSourceId || state.dragSourceId === shop.id) return;
          e.preventDefault();
          state.dragOverId = shop.id;
          tile.classList.add('is-drag-over');
        },
        onDragleave: function () {
          if (state.dragOverId === shop.id) state.dragOverId = null;
          tile.classList.remove('is-drag-over');
        },
        onDrop: function (e) {
          if (!canDragReorder) return;
          e.preventDefault();
          var srcId = state.dragSourceId || (e.dataTransfer ? e.dataTransfer.getData('text/plain') : '');
          state.dragSourceId = null;
          state.dragOverId = null;
          if (srcId && srcId !== shop.id) reorderShops(srcId, shop.id);
        },
        onDragend: function () {
          state.dragSourceId = null;
          state.dragOverId = null;
          tile.classList.remove('is-dragging');
        }
      });

      tile.appendChild(el('div', { className: 'cc-card-band', style: { backgroundColor: shop.color } }));

      var overlay = el('div', { className: 'cc-card-overlay-actions' });
      if (canDragReorder) {
        overlay.appendChild(el('span', { className: 'cc-drag-handle', 'aria-hidden': 'true' }, [icon('grip', 16)]));
      }
      overlay.appendChild(el('button', {
        type: 'button',
        className: 'cc-fav-btn' + (shop.favorite ? ' is-fav' : ''),
        'aria-label': t('wallet.favoriteToggle'),
        'aria-pressed': shop.favorite ? 'true' : 'false',
        onClick: function (e) {
          e.stopPropagation();
          toggleFavorite(shop.id);
        }
      }, [icon('star', 16, shop.favorite)]));
      tile.appendChild(overlay);

      var subNode;
      if (shop.cardNumber) {
        subNode = el('div', { className: 'cc-card-sub' }, [
          icon(fmtInfo && fmtInfo.kind === 'qr' ? 'qr' : 'barcode', 14),
          el('span', { className: 'cc-card-sub-num', textContent: maskCardNumber(shop.cardNumber) })
        ]);
      } else {
        subNode = el('div', { className: 'cc-card-sub' }, [
          el('span', { textContent: t('wallet.noCardNumber') })
        ]);
      }

      var groupLabel = t('groups.' + (shop.group || 'other'));
      var surface = el('button', {
        type: 'button',
        className: 'cc-card-surface',
        onClick: function () { openPassModal(shop.id); }
      }, [
        el('div', { className: 'cc-card-logo-pad' }, [
          el('div', { className: 'cc-card-logo-box' }, [
            createStoreLogoNode(shop.name, shop.color, 'size-lg')
          ])
        ]),
        el('div', { className: 'cc-card-meta' }, [
          el('h3', { className: 'cc-card-name', textContent: shop.name }),
          el('span', { className: 'cc-card-group', textContent: groupLabel }),
          subNode
        ])
      ]);
      tile.appendChild(surface);
      grid.appendChild(tile);
    });

    grid.appendChild(el('button', {
      type: 'button',
      className: 'cc-add-dashed',
      onClick: function () { openShopModal(null, null); }
    }, [
      el('div', { className: 'cc-add-dashed-icon' }, [icon('plus', 20)]),
      el('span', { className: 'cc-add-dashed-label', textContent: t('wallet.addAnotherCard') })
    ]));

    container.appendChild(grid);
    return container;
  }

  function updateCardsGridInPlace() {
    var existing = document.getElementById('cc-cards-container');
    if (existing && existing.parentNode) {
      existing.parentNode.replaceChild(buildCardsGridSection(), existing);
    }
  }

  /* =========================================================================
     6. MODALS (PASS / ADD-EDIT SHOP / SCANNER / SETTINGS)
     ========================================================================= */
  var activeKeyHandler = null;
  var activeScannerCleanup = null;

  function closeModal() {
    if (activeScannerCleanup) {
      activeScannerCleanup();
      activeScannerCleanup = null;
    }
    if (activeKeyHandler) {
      document.removeEventListener('keydown', activeKeyHandler);
      activeKeyHandler = null;
    }
    state.modal = null;
    var root = document.getElementById('cc-modal-layer');
    if (root) root.innerHTML = '';
  }

  function openPassModal(shopId) {
    recordShopOpen(shopId);
    var shop = state.data.shops.filter(function (s) { return s.id === shopId; })[0];
    if (!shop) return;

    state.modal = { type: 'pass', shopId: shopId, brightMode: false, confirmDelete: false, copied: false };
    renderPassModal();
  }

  function renderPassModal() {
    var layer = document.getElementById('cc-modal-layer');
    if (!layer || !state.modal || state.modal.type !== 'pass') return;
    var shop = state.data.shops.filter(function (s) { return s.id === state.modal.shopId; })[0];
    if (!shop) { closeModal(); return; }

    layer.innerHTML = '';
    var isBright = state.modal.brightMode;
    var confirmDelete = state.modal.confirmDelete;

    if (activeKeyHandler) document.removeEventListener('keydown', activeKeyHandler);
    activeKeyHandler = function (e) {
      if (e.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', activeKeyHandler);

    var backdrop = el('div', {
      className: 'cc-backdrop' + (isBright ? ' is-bright' : ''),
      role: 'presentation',
      onClick: function (e) { if (e.target === backdrop) closeModal(); }
    });

    var dialog = el('div', {
      className: 'cc-modal' + (isBright ? ' is-bright' : ''),
      role: 'dialog',
      'aria-modal': 'true',
      'aria-label': shop.name
    });

    // Header
    var header = el('div', { className: 'cc-pass-header', style: { backgroundColor: shop.color } }, [
      el('div', { style: { display: 'flex', alignItems: 'center', gap: '12px', minWidth: '0' } }, [
        el('div', { className: 'cc-pass-logo-pill' }, [
          createStoreLogoNode(shop.name, shop.color, 'size-sm')
        ]),
        el('div', { style: { minWidth: '0' } }, [
          el('h2', {
            className: 'font-display',
            style: { margin: '0', fontSize: '20px', fontWeight: '700', lineHeight: '1.2', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
            textContent: shop.name
          }),
          el('p', {
            style: { margin: '4px 0 0', fontSize: '12px', color: 'rgba(255,255,255,0.86)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
            textContent: t('groups.' + (shop.group || 'other')) + ' · ' + (shop.note || t('pass.usedTimes', { count: shop.usageCount || 0 }))
          })
        ])
      ]),
      el('div', { style: { display: 'flex', alignItems: 'center', gap: '4px', flexShrink: '0' } }, [
        el('button', {
          type: 'button',
          className: 'cc-pass-header-btn',
          'aria-label': t('wallet.favoriteToggle'),
          style: shop.favorite ? { color: '#FDE047' } : null,
          onClick: function () {
            toggleFavorite(shop.id);
            renderPassModal();
          }
        }, [icon('star', 18, shop.favorite)]),
        el('button', {
          type: 'button',
          className: 'cc-pass-header-btn',
          'aria-label': t('scanner.close'),
          onClick: closeModal
        }, [icon('x', 18)])
      ])
    ]);
    dialog.appendChild(header);

    // Body
    var body = el('div', { className: 'cc-modal-body' });
    var stageWrap = null;
    var detected = shop.cardNumber ? getCardFormatKind(shop.cardNumber, shop.cardFormat) : null;

    if (shop.cardNumber) {
      stageWrap = el('div');
      var codeStage = el('div', {
        className: 'cc-code-stage',
        role: 'button',
        tabindex: '0',
        title: isBright ? t('pass.exitBrightMode') : t('pass.brightMode'),
        onClick: function () {
          state.modal.brightMode = !state.modal.brightMode;
          renderPassModal();
        },
        onKeydown: function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            state.modal.brightMode = !state.modal.brightMode;
            renderPassModal();
          }
        }
      }, [stageWrap]);

      body.appendChild(codeStage);

      body.appendChild(el('div', {
        style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', fontSize: '12px' }
      }, [
        el('span', {
          style: { fontWeight: '600', color: isBright ? '#52525B' : 'var(--text-muted)' },
          textContent: detected ? detected.label : 'QR Code'
        }),
        el('button', {
          type: 'button',
          className: 'cc-btn-secondary',
          style: { minHeight: '36px', padding: '6px 12px', backgroundColor: isBright ? '#18181B' : undefined, color: isBright ? '#FFFFFF' : undefined },
          onClick: function () {
            state.modal.brightMode = !state.modal.brightMode;
            renderPassModal();
          }
        }, [
          icon(isBright ? 'moon' : 'sun', 14),
          el('span', { textContent: isBright ? t('pass.exitBrightMode') : t('pass.brightMode') })
        ])
      ]));

      body.appendChild(el('div', { className: 'cc-pass-number-box' }, [
        el('div', { style: { minWidth: '0' } }, [
          el('p', {
            style: { margin: '0', fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)' },
            textContent: t('pass.cardNumber')
          }),
          el('p', {
            className: 'font-mono tabular-nums',
            style: { margin: '2px 0 0', fontSize: '14px', fontWeight: '600', wordBreak: 'break-all' },
            textContent: shop.cardNumber
          })
        ]),
        el('button', {
          type: 'button',
          className: 'cc-btn-dark',
          style: { minHeight: '40px' },
          onClick: function () {
            if (global.navigator && global.navigator.clipboard) {
              global.navigator.clipboard.writeText(shop.cardNumber).then(function () {
                state.modal.copied = true;
                showToast(t('toasts.copiedNumber'));
                renderPassModal();
                global.setTimeout(function () {
                  if (state.modal && state.modal.type === 'pass') {
                    state.modal.copied = false;
                    renderPassModal();
                  }
                }, 1500);
              }).catch(function () {});
            }
          }
        }, [
          icon(state.modal.copied ? 'check' : 'copy', 14),
          el('span', { textContent: state.modal.copied ? t('pass.copied') : t('pass.copyNumber') })
        ])
      ]));
    } else {
      body.appendChild(el('div', {
        style: {
          padding: '28px 16px',
          borderRadius: '16px',
          border: '1px dashed var(--border-strong)',
          backgroundColor: 'var(--bg-code-box)',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px'
        }
      }, [
        el('p', { style: { margin: '0', fontSize: '14px', color: 'var(--text-muted)' }, textContent: t('pass.noCodeYet') }),
        el('button', {
          type: 'button',
          className: 'cc-btn-primary',
          onClick: function () { openShopModal(shop, null); }
        }, [
          icon('scan', 15),
          el('span', { textContent: t('pass.addCodeNow') })
        ])
      ]));
    }

    if (confirmDelete) {
      body.appendChild(el('div', { className: 'cc-confirm-box' }, [
        el('div', {}, [
          el('p', { style: { margin: '0', fontSize: '14px', fontWeight: '700', color: 'var(--danger-heading)' }, textContent: t('pass.deleteConfirmTitle', { shop: shop.name }) }),
          el('p', { style: { margin: '4px 0 0', fontSize: '12px', color: 'var(--danger-text)' }, textContent: t('pass.deleteConfirmMsg', { shop: shop.name }) })
        ]),
        el('div', { style: { display: 'flex', justifyContent: 'flex-end', gap: '8px' } }, [
          el('button', {
            type: 'button',
            className: 'cc-btn-secondary',
            textContent: t('pass.cancel'),
            onClick: function () {
              state.modal.confirmDelete = false;
              renderPassModal();
            }
          }),
          el('button', {
            type: 'button',
            className: 'cc-btn-primary',
            style: { backgroundColor: '#DC2626' },
            textContent: t('pass.confirmDelete'),
            onClick: function () {
              deleteShop(shop.id);
              closeModal();
            }
          })
        ])
      ]));
    }

    dialog.appendChild(body);

    // Footer
    var leftFooter = el('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } });
    if (shop.cardNumber) {
      leftFooter.appendChild(el('button', {
        type: 'button',
        className: 'cc-btn-secondary',
        onClick: function () {
          var svg = stageWrap ? stageWrap.querySelector('svg') : null;
          if (!svg) return;
          var serializer = new XMLSerializer();
          var source = serializer.serializeToString(svg);
          if (source.indexOf('xmlns=') === -1) {
            source = source.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
          }
          var blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
          var url = URL.createObjectURL(blob);
          var a = document.createElement('a');
          a.href = url;
          a.download = shop.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-card.svg';
          a.click();
          URL.revokeObjectURL(url);
          showToast(t('toasts.downloadedCode', { format: detected ? detected.label : 'SVG' }));
        }
      }, [icon('download', 14), el('span', { textContent: t('pass.downloadSvg') })]));
    }
    leftFooter.appendChild(el('button', {
      type: 'button',
      className: 'cc-btn-danger-soft',
      onClick: function () {
        state.modal.confirmDelete = true;
        renderPassModal();
      }
    }, [icon('trash', 14), el('span', { textContent: t('pass.deleteCard') })]));

    var footer = el('div', {
      className: 'cc-modal-footer',
      style: { justifyContent: 'space-between', flexWrap: 'wrap' }
    }, [
      leftFooter,
      el('button', {
        type: 'button',
        className: 'cc-btn-dark',
        onClick: function () { openShopModal(shop, null); }
      }, [icon('pencil', 14), el('span', { textContent: t('pass.editCard') })])
    ]);

    dialog.appendChild(footer);
    backdrop.appendChild(dialog);
    layer.appendChild(backdrop);

    if (stageWrap && shop.cardNumber && global.ListedGenerator && typeof global.ListedGenerator.render === 'function') {
      global.ListedGenerator.render(stageWrap, shop.cardNumber, shop.cardFormat || 'auto');
    }
  }

  /* ---- Add / Edit Customer Card Modal ---- */
  function openShopModal(editingShop, preset) {
    var initName = editingShop ? editingShop.name : (preset && preset.name ? preset.name : '');
    var initColor = editingShop
      ? editingShop.color
      : (preset && preset.color ? preset.color : (initName ? Catalog.pickShopColor(initName) : Catalog.CARD_COLORS[0].hex));
    var initGroup = editingShop
      ? Catalog.normalizeGroup(editingShop.group)
      : (preset && preset.group ? Catalog.normalizeGroup(preset.group) : Catalog.resolveShopGroup(initName));

    state.modal = {
      type: 'shop',
      editingId: editingShop ? editingShop.id : null,
      name: initName,
      color: initColor,
      colorManuallyPicked: Boolean(editingShop || (preset && preset.color)),
      group: initGroup,
      groupManuallyPicked: Boolean(editingShop || (preset && preset.group)),
      cardNumber: editingShop ? (editingShop.cardNumber || '') : '',
      cardFormat: editingShop ? (editingShop.cardFormat || 'auto') : 'auto',
      note: editingShop ? (editingShop.note || '') : ''
    };
    renderShopModal();
  }

  function renderShopModal() {
    var layer = document.getElementById('cc-modal-layer');
    if (!layer || !state.modal || state.modal.type !== 'shop') return;
    var m = state.modal;
    var isEditing = Boolean(m.editingId);
    layer.innerHTML = '';

    if (activeKeyHandler) document.removeEventListener('keydown', activeKeyHandler);
    activeKeyHandler = function (e) {
      if (e.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', activeKeyHandler);

    var backdrop = el('div', {
      className: 'cc-backdrop',
      role: 'presentation',
      onClick: function (e) { if (e.target === backdrop) closeModal(); }
    });

    var dialog = el('div', {
      className: 'cc-modal',
      role: 'dialog',
      'aria-modal': 'true',
      'aria-label': t(isEditing ? 'shopModal.editTitle' : 'shopModal.addTitle')
    });

    dialog.appendChild(el('div', { className: 'cc-modal-header' }, [
      el('h2', { className: 'cc-modal-title font-display', textContent: t(isEditing ? 'shopModal.editTitle' : 'shopModal.addTitle') }),
      el('button', { type: 'button', className: 'cc-close-btn', 'aria-label': t('scanner.close'), onClick: closeModal }, [icon('x', 18)])
    ]));

    var form = el('form', {
      style: { display: 'flex', flexDirection: 'column', overflow: 'hidden', flex: '1' },
      onSubmit: function (e) {
        e.preventDefault();
        if (!m.name.trim()) return;
        upsertShop({
          name: m.name.trim(),
          color: m.color,
          group: m.group,
          cardNumber: m.cardNumber.trim(),
          cardFormat: m.cardFormat,
          note: m.note.trim()
        }, m.editingId);
        closeModal();
      }
    });

    var body = el('div', { className: 'cc-modal-body' });

    var saveBtn = el('button', {
      type: 'submit',
      className: 'cc-btn-primary',
      disabled: !m.name.trim(),
      textContent: t(isEditing ? 'shopModal.saveBtn' : 'shopModal.createBtn')
    });

    var groupSelectEl = null;

    // 1. Shop name input (starts directly at top; filters store picker live)
    var nameInput = el('input', {
      type: 'text',
      required: true,
      maxLength: 60,
      className: 'cc-input',
      value: m.name,
      placeholder: t('shopModal.shopNamePlaceholder'),
      onInput: function (e) {
        m.name = e.target.value;
        saveBtn.disabled = !m.name.trim();
        var match = Catalog.resolveShopCatalogMatch(m.name);
        if (match && !m.colorManuallyPicked) {
          m.color = match.color;
          refreshSwatches();
        }
        if (match && !m.groupManuallyPicked) {
          m.group = Catalog.normalizeGroup(match.group);
          if (groupSelectEl) groupSelectEl.value = m.group;
        }
        refreshStorePicker();
      }
    });
    body.appendChild(el('div', { className: 'cc-field' }, [
      el('label', { className: 'cc-label', textContent: t('shopModal.shopNameLabel') }),
      nameInput
    ]));

    // 2. Customer card number / QR value + compact Scan button
    var cardInput = el('input', {
      type: 'text',
      className: 'cc-input font-mono',
      style: { fontSize: '13px', flex: '1', minWidth: '0' },
      value: m.cardNumber,
      placeholder: t('shopModal.cardNumberPlaceholder'),
      onInput: function (e) { m.cardNumber = e.target.value; }
    });
    body.appendChild(el('div', { className: 'cc-field' }, [
      el('label', { className: 'cc-label', textContent: t('shopModal.cardNumberLabel') }),
      el('div', { className: 'cc-input-row' }, [
        cardInput,
        el('button', {
          type: 'button',
          className: 'cc-btn-dark',
          onClick: function () {
            var draft = Object.assign({}, m);
            openScannerModal(function (res) {
              draft.cardNumber = res.value;
              draft.cardFormat = res.format || (res.kind === 'barcode' ? 'barcode' : 'qr');
              state.modal = draft;
              renderShopModal();
            }, function () {
              state.modal = draft;
              renderShopModal();
            });
          }
        }, [icon('scan', 16), el('span', { textContent: t('shopModal.scanBtn') })])
      ])
    ]));

    // 3. QR Code / Barcode format controls (no live preview here)
    var symbologyWrap = el('div', { className: 'cc-field' });
    var qrSegBtn = el('button', { type: 'button', className: 'cc-seg-btn' });
    var barSegBtn = el('button', { type: 'button', className: 'cc-seg-btn' });

    function refreshFormatControls() {
      var isBarcode = m.cardFormat !== 'auto' && m.cardFormat !== 'qr';
      qrSegBtn.className = 'cc-seg-btn' + (!isBarcode ? ' is-active' : '');
      barSegBtn.className = 'cc-seg-btn' + (isBarcode ? ' is-active' : '');
      qrSegBtn.style.flex = '1';
      barSegBtn.style.flex = '1';
      qrSegBtn.style.justifyContent = 'center';
      barSegBtn.style.justifyContent = 'center';

      symbologyWrap.innerHTML = '';
      if (isBarcode) {
        symbologyWrap.style.display = 'flex';
        symbologyWrap.appendChild(el('label', { className: 'cc-label', textContent: t('shopModal.barcodeSymbology') }));
        var selectEl = el('select', {
          className: 'cc-select',
          style: { width: '100%', height: '42px', fontSize: '14px', fontWeight: '500' },
          onChange: function (e) { m.cardFormat = e.target.value; }
        }, [
          el('option', { value: 'barcode', textContent: t('shopModal.formatAuto') }),
          el('option', { value: 'code128', textContent: 'Code 128' }),
          el('option', { value: 'ean13', textContent: 'EAN-13' }),
          el('option', { value: 'ean8', textContent: 'EAN-8' }),
          el('option', { value: 'upca', textContent: 'UPC-A' }),
          el('option', { value: 'code39', textContent: 'Code 39' }),
          el('option', { value: 'itf', textContent: 'ITF' })
        ]);
        selectEl.value = m.cardFormat === 'auto' || m.cardFormat === 'qr' ? 'barcode' : m.cardFormat;
        symbologyWrap.appendChild(selectEl);
      } else {
        symbologyWrap.style.display = 'none';
      }
    }

    qrSegBtn.appendChild(icon('qr', 14));
    qrSegBtn.appendChild(document.createTextNode(t('shopModal.formatQr')));
    qrSegBtn.addEventListener('click', function () {
      m.cardFormat = 'qr';
      refreshFormatControls();
    });

    barSegBtn.appendChild(icon('barcode', 14));
    barSegBtn.appendChild(document.createTextNode(t('shopModal.formatBarcode')));
    barSegBtn.addEventListener('click', function () {
      if (m.cardFormat === 'auto' || m.cardFormat === 'qr') m.cardFormat = 'barcode';
      refreshFormatControls();
    });

    body.appendChild(el('div', { className: 'cc-segmented', style: { width: '100%' } }, [qrSegBtn, barSegBtn]));
    body.appendChild(symbologyWrap);
    refreshFormatControls();

    // 4. Choose from supported stores (filtered live by shop name input)
    var pickerGrid = el('div', { className: 'cc-store-picker' });
    var pickerSection = el('div', { className: 'cc-field' }, [
      el('label', { className: 'cc-label', textContent: t('shopModal.pickStoreLogo') }),
      pickerGrid
    ]);

    function refreshStorePicker() {
      var q = Catalog.normalizeShopKey(m.name);
      var list = q
        ? Catalog.SHOPS_CATALOG.filter(function (entry) {
            return Catalog.normalizeShopKey(entry.name).indexOf(q) !== -1 ||
              entry.aliases.some(function (al) { return Catalog.normalizeShopKey(al).indexOf(q) !== -1; });
          })
        : Catalog.SHOPS_CATALOG;

      if (list.length === 0) {
        pickerSection.style.display = 'none';
        return;
      }
      pickerSection.style.display = 'flex';
      pickerGrid.innerHTML = '';
      var activeMatch = Catalog.resolveShopCatalogMatch(m.name);

      list.forEach(function (entry) {
        var selected = activeMatch && activeMatch.name === entry.name;
        pickerGrid.appendChild(el('button', {
          type: 'button',
          className: 'cc-store-opt' + (selected ? ' is-selected' : ''),
          onClick: function () {
            m.name = entry.name;
            m.color = entry.color;
            m.colorManuallyPicked = false;
            if (!m.groupManuallyPicked) {
              m.group = Catalog.normalizeGroup(entry.group);
              if (groupSelectEl) groupSelectEl.value = m.group;
            }
            nameInput.value = entry.name;
            saveBtn.disabled = false;
            refreshSwatches();
            refreshStorePicker();
          }
        }, [
          el('div', { className: 'cc-store-opt-img-box' }, [
            createStoreLogoNode(entry.name, entry.color, 'size-sm')
          ]),
          el('span', { className: 'cc-store-opt-name', textContent: entry.name })
        ]));
      });
    }
    body.appendChild(pickerSection);
    refreshStorePicker();

    // 5. Store group / category selector (preset from catalog, editable anytime)
    groupSelectEl = el('select', {
      className: 'cc-select',
      style: { width: '100%', height: '42px', fontSize: '14px', fontWeight: '500' },
      onChange: function (e) {
        m.group = Catalog.normalizeGroup(e.target.value);
        m.groupManuallyPicked = true;
      }
    }, (Catalog.SHOP_GROUPS || ['other']).map(function (g) {
      return el('option', { value: g, textContent: t('groups.' + g) });
    }));
    groupSelectEl.value = Catalog.normalizeGroup(m.group);
    body.appendChild(el('div', { className: 'cc-field' }, [
      el('label', { className: 'cc-label', textContent: t('shopModal.groupLabel') }),
      groupSelectEl
    ]));

    // 6. Card color swatches (expanded palette including Yellow)
    var swatchesEl = el('div', { className: 'cc-swatches' });
    function refreshSwatches() {
      swatchesEl.innerHTML = '';
      Catalog.CARD_COLORS.forEach(function (c) {
        var isCurrent = m.color.toLowerCase() === c.hex.toLowerCase();
        swatchesEl.appendChild(el('button', {
          type: 'button',
          className: 'cc-swatch' + (isCurrent ? ' is-active' : ''),
          style: { backgroundColor: c.hex, color: c.id === 'yellow' ? '#18181B' : '#FFFFFF' },
          title: c.name,
          'aria-label': c.name,
          onClick: function () {
            m.color = c.hex;
            m.colorManuallyPicked = true;
            refreshSwatches();
          }
        }, isCurrent ? [icon('check', 14)] : []));
      });
    }
    body.appendChild(el('div', { className: 'cc-field' }, [
      el('label', { className: 'cc-label', textContent: t('shopModal.cardColorLabel') }),
      swatchesEl
    ]));
    refreshSwatches();

    // 7. Optional note
    body.appendChild(el('div', { className: 'cc-field' }, [
      el('label', { className: 'cc-label', textContent: t('shopModal.noteLabel') }),
      el('input', {
        type: 'text',
        maxLength: 120,
        className: 'cc-input',
        value: m.note,
        placeholder: t('shopModal.notePlaceholder'),
        onInput: function (e) { m.note = e.target.value; }
      })
    ]));

    form.appendChild(body);
    form.appendChild(el('div', { className: 'cc-modal-footer' }, [
      el('button', { type: 'button', className: 'cc-btn-secondary', textContent: t('shopModal.cancelBtn'), onClick: closeModal }),
      saveBtn
    ]));

    dialog.appendChild(form);
    backdrop.appendChild(dialog);
    layer.appendChild(backdrop);

    global.setTimeout(function () {
      if (!isEditing) nameInput.focus();
    }, 30);
  }

  /* ---- Scanner Modal ---- */
  function openScannerModal(onScanSuccess, onCancelBack) {
    if (activeScannerCleanup) {
      activeScannerCleanup();
      activeScannerCleanup = null;
    }

    var layer = document.getElementById('cc-modal-layer');
    if (!layer) return;
    state.modal = { type: 'scanner' };
    layer.innerHTML = '';

    var stream = null;
    var rafId = 0;
    var resolved = false;
    var torchOn = false;
    var devices = [];
    var deviceIdx = 0;
    var decoding = false;
    var lastTs = 0;

    function stopMedia() {
      if (rafId) { global.cancelAnimationFrame(rafId); rafId = 0; }
      if (stream) {
        stream.getTracks().forEach(function (track) {
          try { track.stop(); } catch (_) {}
        });
        stream = null;
      }
    }

    function cancelScanner() {
      stopMedia();
      activeScannerCleanup = null;
      if (typeof onCancelBack === 'function') {
        onCancelBack();
      } else {
        closeModal();
      }
    }

    activeScannerCleanup = stopMedia;

    if (activeKeyHandler) document.removeEventListener('keydown', activeKeyHandler);
    activeKeyHandler = function (e) {
      if (e.key === 'Escape') cancelScanner();
    };
    document.addEventListener('keydown', activeKeyHandler);

    var backdrop = el('div', {
      className: 'cc-backdrop',
      role: 'presentation',
      onClick: function (e) { if (e.target === backdrop) cancelScanner(); }
    });

    var dialog = el('div', {
      className: 'cc-modal is-scanner',
      role: 'dialog',
      'aria-modal': 'true',
      'aria-label': t('scanner.title')
    });

    dialog.appendChild(el('div', { className: 'cc-modal-header' }, [
      el('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } }, [
        icon('camera', 18),
        el('h2', { className: 'cc-modal-title font-display', textContent: t('scanner.title') })
      ]),
      el('button', { type: 'button', className: 'cc-close-btn', 'aria-label': t('scanner.close'), onClick: cancelScanner }, [icon('x', 18)])
    ]));

    var body = el('div', { className: 'cc-modal-body' });

    var videoEl = el('video', { className: 'cc-scanner-video', playsinline: true, muted: true, autoplay: true });
    var stageEl = el('div', { className: 'cc-scanner-stage' }, [
      videoEl,
      el('div', { className: 'cc-scanner-reticle-wrap' }, [
        el('div', { className: 'cc-scanner-reticle' }, [
          el('span', { className: 'cc-corner tl' }),
          el('span', { className: 'cc-corner tr' }),
          el('span', { className: 'cc-corner bl' }),
          el('span', { className: 'cc-corner br' }),
          el('div', { className: 'scanner-beam' })
        ])
      ])
    ]);

    var statusEl = el('p', {
      style: { margin: '0', fontSize: '12px', textAlign: 'center', color: 'var(--text-secondary)' },
      textContent: t('scanner.starting')
    });

    var switchBtn = el('button', {
      type: 'button',
      className: 'cc-btn-secondary',
      style: { display: 'none' },
      onClick: function () {
        if (devices.length < 2) return;
        deviceIdx = (deviceIdx + 1) % devices.length;
        startCamera(devices[deviceIdx].deviceId);
      }
    }, [icon('refresh', 14), el('span', { textContent: t('scanner.switchCamera') })]);

    var torchBtn = el('button', {
      type: 'button',
      className: 'cc-btn-secondary',
      style: { display: 'none' },
      onClick: function () {
        if (!stream) return;
        var track = stream.getVideoTracks()[0];
        if (!track || !track.applyConstraints) return;
        torchOn = !torchOn;
        track.applyConstraints({ advanced: [{ torch: torchOn }] }).catch(function () {});
        torchBtn.style.backgroundColor = torchOn ? '#FEF3C7' : '';
        torchBtn.style.color = torchOn ? '#92400E' : '';
      }
    }, [icon('flashlight', 14), el('span', { textContent: t('scanner.torch') })]);

    var fileInput = el('input', {
      type: 'file',
      accept: 'image/*',
      style: { display: 'none' },
      onChange: function (e) {
        var file = e.target.files && e.target.files[0];
        e.target.value = '';
        if (file) decodeFile(file);
      }
    });

    var controls = el('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '8px' } }, [
      el('button', {
        type: 'button',
        className: 'cc-btn-dark',
        onClick: function () { fileInput.click(); }
      }, [icon('imageUp', 14), el('span', { textContent: t('scanner.uploadBtn') })]),
      switchBtn,
      torchBtn,
      fileInput
    ]);

    body.appendChild(stageEl);
    body.appendChild(statusEl);
    body.appendChild(controls);
    body.appendChild(el('p', {
      style: { margin: '0', fontSize: '11px', textAlign: 'center', color: 'var(--text-muted)' },
      textContent: t('scanner.dropHint')
    }));

    dialog.appendChild(body);
    backdrop.appendChild(dialog);
    layer.appendChild(backdrop);

    function handleDetected(res) {
      if (resolved) return;
      resolved = true;
      stopMedia();
      activeScannerCleanup = null;
      if (global.navigator && global.navigator.vibrate) {
        try { global.navigator.vibrate(25); } catch (_) {}
      }
      showToast(t('toasts.scanned', { type: res.label || (res.kind === 'barcode' ? 'Barcode' : 'QR Code') }));
      onScanSuccess(res);
    }

    function decodeFile(file) {
      if (!global.ListedScanner || typeof global.ListedScanner.decodeCanvas !== 'function') return;
      var img = new Image();
      var url = URL.createObjectURL(file);
      img.onload = function () {
        URL.revokeObjectURL(url);
        var maxDim = 1600;
        var scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
        var w = Math.max(1, Math.round((img.naturalWidth || 1) * scale));
        var h = Math.max(1, Math.round((img.naturalHeight || 1) * scale));
        var canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        var ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        global.ListedScanner.decodeCanvas(canvas).then(function (res) {
          if (res) handleDetected(res);
          else {
            statusEl.textContent = t('scanner.notFound');
            statusEl.style.color = '#D97706';
          }
        }).catch(function () {
          statusEl.textContent = t('scanner.notFound');
          statusEl.style.color = '#D97706';
        });
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        statusEl.textContent = t('scanner.notFound');
        statusEl.style.color = '#D97706';
      };
      img.src = url;
    }

    stageEl.addEventListener('dragover', function (e) {
      e.preventDefault();
      stageEl.classList.add('is-dragging');
    });
    stageEl.addEventListener('dragleave', function () {
      stageEl.classList.remove('is-dragging');
    });
    stageEl.addEventListener('drop', function (e) {
      e.preventDefault();
      stageEl.classList.remove('is-dragging');
      var file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) decodeFile(file);
    });

    var offscreen = document.createElement('canvas');
    var offCtx = offscreen.getContext('2d', { willReadFrequently: true });
    var lastBarcodeKey = '';
    var lastBarcodeAt = 0;
    var lastBarcodeHits = 0;

    function tick(ts) {
      if (resolved || !activeScannerCleanup) return;
      rafId = global.requestAnimationFrame(tick);
      if (decoding || ts - lastTs < 95) return;
      if (videoEl.readyState < 2 || !videoEl.videoWidth || !videoEl.videoHeight) return;
      if (!global.ListedScanner || typeof global.ListedScanner.decodeCanvas !== 'function') return;

      lastTs = ts;
      decoding = true;
      var maxDim = 1280;
      var scale = Math.min(1, maxDim / Math.max(videoEl.videoWidth, videoEl.videoHeight));
      var w = Math.max(1, Math.round(videoEl.videoWidth * scale));
      var h = Math.max(1, Math.round(videoEl.videoHeight * scale));
      offscreen.width = w;
      offscreen.height = h;
      if (offCtx) {
        offCtx.drawImage(videoEl, 0, 0, w, h);
        global.ListedScanner.decodeCanvas(offscreen, { liveCamera: true }).then(function (res) {
          decoding = false;
          if (!res || resolved) {
            if (Date.now() - lastBarcodeAt > 1200) {
              lastBarcodeKey = '';
              lastBarcodeHits = 0;
            }
            return;
          }
          if (res.kind === 'qr') {
            handleDetected(res);
            return;
          }
          // Require 2 consecutive matching frames within 1200ms for 1D barcodes on live camera
          var now = Date.now();
          var key = (res.format || '') + ':' + res.value;
          if (key === lastBarcodeKey && now - lastBarcodeAt <= 1200) {
            lastBarcodeHits += 1;
          } else {
            lastBarcodeKey = key;
            lastBarcodeHits = 1;
          }
          lastBarcodeAt = now;
          if (lastBarcodeHits >= 2) {
            handleDetected(res);
          }
        }).catch(function () {
          decoding = false;
        });
      } else {
        decoding = false;
      }
    }

    function startCamera(deviceId) {
      stopMedia();
      if (!global.navigator || !global.navigator.mediaDevices || !global.navigator.mediaDevices.getUserMedia) {
        statusEl.textContent = t('scanner.noCamera');
        statusEl.style.color = '#D97706';
        return;
      }
      var constraints = {
        audio: false,
        video: deviceId
          ? { deviceId: { exact: deviceId }, width: { ideal: 1280 }, height: { ideal: 720 } }
          : { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } }
      };

      global.navigator.mediaDevices.getUserMedia(constraints).then(function (mediaStream) {
        if (resolved || !activeScannerCleanup) {
          mediaStream.getTracks().forEach(function (tr) { try { tr.stop(); } catch (_) {} });
          return;
        }
        stream = mediaStream;
        videoEl.srcObject = mediaStream;
        videoEl.play().catch(function () {});
        statusEl.textContent = t('scanner.hint');
        statusEl.style.color = 'var(--text-secondary)';

        var track = mediaStream.getVideoTracks()[0];
        if (track && typeof track.getCapabilities === 'function') {
          var caps = track.getCapabilities();
          if (caps && caps.torch) torchBtn.style.display = 'inline-flex';
        }
        if (global.navigator.mediaDevices.enumerateDevices) {
          global.navigator.mediaDevices.enumerateDevices().then(function (all) {
            devices = all.filter(function (d) { return d.kind === 'videoinput'; });
            if (devices.length > 1) switchBtn.style.display = 'inline-flex';
          }).catch(function () {});
        }
        rafId = global.requestAnimationFrame(tick);
      }).catch(function () {
        statusEl.textContent = t('scanner.noCamera');
        statusEl.style.color = '#D97706';
      });
    }

    startCamera();
  }

  /* ---- Settings Modal ---- */
  function openSettingsModal() {
    state.modal = { type: 'settings', showPaste: false, confirmReset: false, pasteText: '' };
    renderSettingsModal();
  }

  function renderSettingsModal() {
    var layer = document.getElementById('cc-modal-layer');
    if (!layer || !state.modal || state.modal.type !== 'settings') return;
    var m = state.modal;
    layer.innerHTML = '';

    if (activeKeyHandler) document.removeEventListener('keydown', activeKeyHandler);
    activeKeyHandler = function (e) {
      if (e.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', activeKeyHandler);

    var backdrop = el('div', {
      className: 'cc-backdrop',
      role: 'presentation',
      onClick: function (e) { if (e.target === backdrop) closeModal(); }
    });

    var dialog = el('div', {
      className: 'cc-modal is-wide',
      role: 'dialog',
      'aria-modal': 'true',
      'aria-label': t('settings.title')
    });

    dialog.appendChild(el('div', { className: 'cc-modal-header' }, [
      el('h2', { className: 'cc-modal-title font-display', textContent: t('settings.title') }),
      el('button', { type: 'button', className: 'cc-close-btn', 'aria-label': t('settings.close'), onClick: closeModal }, [icon('x', 18)])
    ]));

    var body = el('div', { className: 'cc-modal-body', style: { gap: '20px' } });

    // Theme
    var themeGrid = el('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px' } });
    [
      { id: 'light', labelKey: 'settings.themeLight', icon: 'sun' },
      { id: 'dark', labelKey: 'settings.themeDark', icon: 'moon' },
      { id: 'system', labelKey: 'settings.themeSystem', icon: 'monitor' }
    ].forEach(function (opt) {
      var active = state.data.theme === opt.id;
      themeGrid.appendChild(el('button', {
        type: 'button',
        className: 'cc-btn-secondary',
        style: active
          ? { border: '1px solid var(--accent-blue)', backgroundColor: 'rgba(37, 99, 235, 0.1)', color: 'var(--accent-blue)' }
          : { border: '1px solid var(--border-color)' },
        onClick: function () {
          updateData(function (prev) {
            return Object.assign({}, prev, { theme: opt.id });
          });
          renderSettingsModal();
        }
      }, [icon(opt.icon, 16), el('span', { textContent: t(opt.labelKey) })]));
    });
    body.appendChild(el('div', { className: 'cc-field' }, [
      el('label', { className: 'cc-label', style: { textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }, textContent: t('settings.appearance') }),
      themeGrid
    ]));

    // Country / Region (controls Quick Add stores)
    var countrySelect = el('select', {
      className: 'cc-select',
      style: { height: '42px', fontSize: '14px', fontWeight: '500', maxWidth: '220px' },
      onChange: function (e) {
        updateData(function (prev) {
          return Object.assign({}, prev, { country: e.target.value });
        });
        renderSettingsModal();
      }
    }, (Catalog.SUPPORTED_COUNTRIES || []).map(function (c) {
      return el('option', { value: c.code, textContent: (c.flag ? c.flag + ' ' : '') + c.name });
    }));
    countrySelect.value = state.data.country || 'GLOBAL';
    body.appendChild(el('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' } }, [
      el('div', {}, [
        el('p', { style: { margin: '0', fontSize: '14px', fontWeight: '600' }, textContent: t('settings.country') }),
        el('p', { style: { margin: '2px 0 0', fontSize: '12px', color: 'var(--text-muted)' }, textContent: t('settings.countryDesc') })
      ]),
      countrySelect
    ]));

    // Language
    var langSelect = el('select', {
      className: 'cc-select',
      style: { height: '42px', fontSize: '14px', fontWeight: '500', maxWidth: '220px' },
      onChange: function (e) {
        updateData(function (prev) {
          return Object.assign({}, prev, { language: e.target.value });
        });
        renderSettingsModal();
      }
    }, I18n.SUPPORTED_LANGUAGES.map(function (l) {
      return el('option', { value: l.code, textContent: l.label });
    }));
    langSelect.value = state.data.language;
    body.appendChild(el('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' } }, [
      el('div', {}, [
        el('p', { style: { margin: '0', fontSize: '14px', fontWeight: '600' }, textContent: t('settings.language') }),
        el('p', { style: { margin: '2px 0 0', fontSize: '12px', color: 'var(--text-muted)' }, textContent: t('settings.languageDesc') })
      ]),
      langSelect
    ]));

    // Default Sort
    var sortSelect = el('select', {
      className: 'cc-select',
      style: { height: '42px', fontSize: '14px', fontWeight: '500' },
      onChange: function (e) {
        updateData(function (prev) {
          return Object.assign({}, prev, { sortBy: e.target.value });
        });
        renderSettingsModal();
      }
    }, [
      el('option', { value: 'recent', textContent: t('wallet.sortRecent') }),
      el('option', { value: 'frequent', textContent: t('wallet.sortFrequent') }),
      el('option', { value: 'alpha', textContent: t('wallet.sortAlpha') }),
      el('option', { value: 'custom', textContent: t('wallet.sortCustom') })
    ]);
    sortSelect.value = state.data.sortBy;
    body.appendChild(el('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' } }, [
      el('div', {}, [
        el('p', { style: { margin: '0', fontSize: '14px', fontWeight: '600' }, textContent: t('settings.defaultSort') }),
        el('p', { style: { margin: '2px 0 0', fontSize: '12px', color: 'var(--text-muted)' }, textContent: t('settings.defaultSortDesc') })
      ]),
      sortSelect
    ]));

    // Backup & Restore
    var fileInput = el('input', {
      type: 'file',
      accept: 'application/json,.json',
      style: { display: 'none' },
      onChange: function (e) {
        var file = e.target.files && e.target.files[0];
        e.target.value = '';
        if (!file) return;
        file.text().then(handleImportString).catch(function () {
          showToast(t('toasts.invalidImport'));
        });
      }
    });

    function handleImportString(text) {
      try {
        var parsed = JSON.parse(text);
        var sanitized = sanitizeAppData(parsed);
        updateData(function () { return sanitized; });
        m.showPaste = false;
        m.pasteText = '';
        showToast(t('toasts.importedWallet', { count: sanitized.shops.length }));
        renderSettingsModal();
      } catch (_) {
        showToast(t('toasts.invalidImport'));
      }
    }

    var backupGroup = el('div', { className: 'cc-field' }, [
      el('label', { className: 'cc-label', style: { textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }, textContent: t('settings.backupTitle') }),
      el('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '8px' } }, [
        el('button', {
          type: 'button',
          className: 'cc-btn-secondary',
          style: { border: '1px solid var(--border-color)' },
          onClick: function () {
            var blob = new Blob([JSON.stringify(state.data, null, 2)], { type: 'application/json' });
            var url = URL.createObjectURL(blob);
            var a = document.createElement('a');
            a.href = url;
            a.download = 'customercard-backup-' + new Date().toISOString().slice(0, 10) + '.json';
            a.click();
            URL.revokeObjectURL(url);
            showToast(t('toasts.exportedWallet'));
          }
        }, [icon('download', 14), el('span', { textContent: t('settings.exportJson') })]),
        el('button', {
          type: 'button',
          className: 'cc-btn-secondary',
          style: { border: '1px solid var(--border-color)' },
          onClick: function () { fileInput.click(); }
        }, [icon('upload', 14), el('span', { textContent: t('settings.importJson') })]),
        el('button', {
          type: 'button',
          className: 'cc-btn-secondary',
          style: { border: '1px solid var(--border-color)' },
          onClick: function () {
            m.showPaste = !m.showPaste;
            renderSettingsModal();
          }
        }, [icon('clipboardPaste', 14), el('span', { textContent: t('settings.pasteJson') })]),
        el('button', {
          type: 'button',
          className: 'cc-btn-danger-soft',
          onClick: function () {
            m.confirmReset = true;
            renderSettingsModal();
          }
        }, [icon('trash', 14), el('span', { textContent: t('settings.resetData') })])
      ]),
      fileInput
    ]);

    if (m.showPaste) {
      var ta = el('textarea', {
        rows: 4,
        className: 'cc-input font-mono',
        style: { height: 'auto', padding: '12px', fontSize: '12px' },
        value: m.pasteText,
        placeholder: t('settings.pasteModalPlaceholder'),
        onInput: function (e) { m.pasteText = e.target.value; }
      });
      backupGroup.appendChild(el('div', { style: { display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' } }, [
        ta,
        el('div', { style: { display: 'flex', justifyContent: 'flex-end', gap: '8px' } }, [
          el('button', {
            type: 'button',
            className: 'cc-btn-secondary',
            textContent: t('pass.cancel'),
            onClick: function () { m.showPaste = false; renderSettingsModal(); }
          }),
          el('button', {
            type: 'button',
            className: 'cc-btn-primary',
            textContent: t('settings.importBtn'),
            onClick: function () { handleImportString(m.pasteText); }
          })
        ])
      ]));
    }

    if (m.confirmReset) {
      backupGroup.appendChild(el('div', { className: 'cc-confirm-box', style: { marginTop: '6px' } }, [
        el('div', {}, [
          el('p', { style: { margin: '0', fontSize: '14px', fontWeight: '700', color: 'var(--danger-heading)' }, textContent: t('settings.resetConfirmTitle') }),
          el('p', { style: { margin: '4px 0 0', fontSize: '12px', color: 'var(--danger-text)' }, textContent: t('settings.resetConfirmMsg') })
        ]),
        el('div', { style: { display: 'flex', justifyContent: 'flex-end', gap: '8px' } }, [
          el('button', {
            type: 'button',
            className: 'cc-btn-secondary',
            textContent: t('pass.cancel'),
            onClick: function () { m.confirmReset = false; renderSettingsModal(); }
          }),
          el('button', {
            type: 'button',
            className: 'cc-btn-primary',
            style: { backgroundColor: '#DC2626' },
            textContent: t('settings.resetConfirmBtn'),
            onClick: function () {
              updateData(function (prev) {
                return Object.assign(createDefaultData(), {
                  theme: prev.theme,
                  language: prev.language,
                  country: prev.country
                });
              });
              m.confirmReset = false;
              showToast(t('toasts.resetDone'));
              renderSettingsModal();
            }
          })
        ])
      ]));
    }

    body.appendChild(backupGroup);
    dialog.appendChild(body);
    dialog.appendChild(el('div', { className: 'cc-modal-footer' }, [
      el('button', { type: 'button', className: 'cc-btn-dark', textContent: t('settings.close'), onClick: closeModal })
    ]));

    backdrop.appendChild(dialog);
    layer.appendChild(backdrop);
  }

  /* ---- First-Use Country & Language Setup Modal ---- */
  function orderItemsWithDefaultFirst(list, keyProp, defaultVal) {
    var items = (list || []).slice();
    if (!defaultVal) return items;
    var first = null;
    var rest = [];
    for (var i = 0; i < items.length; i++) {
      if (!first && items[i][keyProp] === defaultVal) {
        first = items[i];
      } else {
        rest.push(items[i]);
      }
    }
    return first ? [first].concat(rest) : items;
  }

  function openCountryModal() {
    var browserCountry = typeof Catalog.detectBrowserCountry === 'function'
      ? Catalog.detectBrowserCountry()
      : 'GLOBAL';
    var browserLang = typeof I18n.detectBrowserLanguage === 'function'
      ? I18n.detectBrowserLanguage()
      : 'en';
    var initialCountry = state.data.country || browserCountry || 'GLOBAL';
    var initialLang = state.data.language || browserLang || 'en';

    state.modal = {
      type: 'country',
      defaultCountry: initialCountry,
      selected: initialCountry,
      countryManuallyPicked: Boolean(state.data.country),
      defaultLanguage: initialLang,
      selectedLanguage: initialLang
    };
    renderCountryModal();

    if (!state.data.country && typeof Catalog.detectCountryByIP === 'function') {
      Catalog.detectCountryByIP(3000).then(function (ipCountry) {
        if (!ipCountry) return;
        if (!state.modal || state.modal.type !== 'country') return;
        if (state.modal.countryManuallyPicked) return;
        state.modal.defaultCountry = ipCountry;
        state.modal.selected = ipCountry;
        renderCountryModal();
      });
    }
  }

  function commitWelcomeSetup() {
    if (!state.modal || state.modal.type !== 'country') return;
    var m = state.modal;
    updateData(function (prev) {
      return Object.assign({}, prev, {
        country: m.selected || m.defaultCountry || 'GLOBAL',
        language: m.selectedLanguage || m.defaultLanguage || 'en'
      });
    });
    closeModal();
  }

  function renderCountryModal() {
    var layer = document.getElementById('cc-modal-layer');
    if (!layer || !state.modal || state.modal.type !== 'country') return;
    var m = state.modal;
    layer.innerHTML = '';

    if (activeKeyHandler) document.removeEventListener('keydown', activeKeyHandler);
    activeKeyHandler = function (e) {
      if (e.key === 'Escape') {
        commitWelcomeSetup();
      }
    };
    document.addEventListener('keydown', activeKeyHandler);

    var backdrop = el('div', {
      className: 'cc-backdrop',
      role: 'presentation'
    });

    var dialog = el('div', {
      className: 'cc-modal',
      role: 'dialog',
      'aria-modal': 'true',
      'aria-label': t('countryModal.title')
    });

    dialog.appendChild(el('div', { className: 'cc-modal-header' }, [
      el('h2', { className: 'cc-modal-title font-display', textContent: t('countryModal.title') }),
      el('button', {
        type: 'button',
        className: 'cc-close-btn',
        'aria-label': t('scanner.close'),
        onClick: commitWelcomeSetup
      }, [icon('x', 18)])
    ]));

    var body = el('div', { className: 'cc-modal-body', style: { gap: '16px' } });
    body.appendChild(el('p', {
      style: { margin: '0', fontSize: '14px', lineHeight: '1.5', color: 'var(--text-secondary)' },
      textContent: t('countryModal.subtitle')
    }));

    var orderedCountries = orderItemsWithDefaultFirst(
      Catalog.SUPPORTED_COUNTRIES || [],
      'code',
      m.defaultCountry || 'GLOBAL'
    );
    var countrySelect = el('select', {
      id: 'cc-welcome-country',
      className: 'cc-select',
      style: { width: '100%', height: '44px', fontSize: '14px', fontWeight: '500' },
      onChange: function (e) {
        m.selected = e.target.value;
        m.countryManuallyPicked = true;
      }
    }, orderedCountries.map(function (c) {
      return el('option', {
        value: c.code,
        textContent: (c.flag ? c.flag + ' ' : '') + c.name
      });
    }));
    countrySelect.value = m.selected || m.defaultCountry || 'GLOBAL';

    body.appendChild(el('div', { className: 'cc-field' }, [
      el('label', { className: 'cc-label', htmlFor: 'cc-welcome-country', textContent: t('settings.country') }),
      countrySelect
    ]));

    var orderedLanguages = orderItemsWithDefaultFirst(
      I18n.SUPPORTED_LANGUAGES || [],
      'code',
      m.defaultLanguage || 'en'
    );
    var langSelect = el('select', {
      id: 'cc-welcome-language',
      className: 'cc-select',
      style: { width: '100%', height: '44px', fontSize: '14px', fontWeight: '500' },
      onChange: function (e) {
        m.selectedLanguage = e.target.value;
        updateData(function (prev) {
          return Object.assign({}, prev, { language: m.selectedLanguage });
        });
      }
    }, orderedLanguages.map(function (l) {
      return el('option', { value: l.code, textContent: l.label });
    }));
    langSelect.value = m.selectedLanguage || m.defaultLanguage || 'en';

    body.appendChild(el('div', { className: 'cc-field' }, [
      el('label', { className: 'cc-label', htmlFor: 'cc-welcome-language', textContent: t('settings.language') }),
      langSelect
    ]));

    dialog.appendChild(body);
    dialog.appendChild(el('div', { className: 'cc-modal-footer' }, [
      el('button', {
        type: 'button',
        className: 'cc-btn-primary',
        textContent: t('countryModal.confirm'),
        onClick: commitWelcomeSetup
      })
    ]));

    backdrop.appendChild(dialog);
    layer.appendChild(backdrop);
  }

  /* =========================================================================
     7. MAIN SHELL RENDERER
     ========================================================================= */
  function buildHeader() {
    return el('header', { className: 'cc-header' }, [
      el('div', { className: 'cc-header-inner' }, [
        el('span', { className: 'cc-brand-badge', role: 'img', 'aria-label': t('app.name') }, [
          icon('creditCard', 16)
        ]),
        el('div', { className: 'cc-header-actions' }, [
          el('button', {
            type: 'button',
            className: 'cc-btn-primary',
            onClick: function () { openShopModal(null, null); }
          }, [
            icon('plus', 16),
            el('span', { textContent: t('app.addShop') })
          ]),
          el('button', {
            type: 'button',
            className: 'cc-btn-icon',
            'aria-label': t('app.settings'),
            title: t('app.settings'),
            onClick: openSettingsModal
          }, [icon('settings', 18)])
        ])
      ])
    ]);
  }

  function buildActiveControls() {
    var clearBtn = el('button', {
      type: 'button',
      className: 'cc-clear-btn',
      style: { display: state.searchQuery ? 'flex' : 'none' },
      'aria-label': t('wallet.clearSearch'),
      onClick: function () {
        state.searchQuery = '';
        searchInput.value = '';
        clearBtn.style.display = 'none';
        updateCardsGridInPlace();
        searchInput.focus();
      }
    }, [icon('x', 16)]);

    var searchInput = el('input', {
      type: 'text',
      className: 'cc-search-input',
      value: state.searchQuery,
      placeholder: t('wallet.searchPlaceholder'),
      'aria-label': t('wallet.searchPlaceholder'),
      onInput: function (e) {
        state.searchQuery = e.target.value;
        clearBtn.style.display = state.searchQuery ? 'flex' : 'none';
        updateCardsGridInPlace();
      }
    });

    var sortSelect = el('select', {
      className: 'cc-select',
      'aria-label': t('settings.defaultSort'),
      onChange: function (e) {
        updateData(function (prev) {
          return Object.assign({}, prev, { sortBy: e.target.value });
        });
      }
    }, [
      el('option', { value: 'recent', textContent: t('wallet.sortRecent') }),
      el('option', { value: 'frequent', textContent: t('wallet.sortFrequent') }),
      el('option', { value: 'alpha', textContent: t('wallet.sortAlpha') }),
      el('option', { value: 'custom', textContent: t('wallet.sortCustom') })
    ]);
    sortSelect.value = state.data.sortBy;

    return el('div', { className: 'cc-controls' }, [
      el('div', { className: 'cc-search-wrap' }, [
        el('span', { className: 'cc-search-icon' }, [icon('search', 16)]),
        searchInput,
        clearBtn
      ]),
      el('div', { className: 'cc-filter-row' }, [
        el('div', { className: 'cc-segmented' }, [
          el('button', {
            type: 'button',
            className: 'cc-seg-btn' + (state.filterMode === 'all' ? ' is-active' : ''),
            textContent: t('wallet.filterAll'),
            onClick: function () { state.filterMode = 'all'; renderApp(); }
          }),
          el('button', {
            type: 'button',
            className: 'cc-seg-btn' + (state.filterMode === 'favorites' ? ' is-active' : ''),
            onClick: function () { state.filterMode = 'favorites'; renderApp(); }
          }, [
            icon('star', 12, state.filterMode === 'favorites'),
            el('span', { textContent: t('wallet.filterFavorites') })
          ])
        ]),
        sortSelect
      ])
    ]);
  }

  function copyTextFallback(text, onDone) {
    if (global.navigator && global.navigator.clipboard && typeof global.navigator.clipboard.writeText === 'function') {
      global.navigator.clipboard.writeText(text).then(function () {
        if (onDone) onDone();
      }).catch(function () {
        execCommandCopy(text, onDone);
      });
      return;
    }
    execCommandCopy(text, onDone);
  }

  function execCommandCopy(text, onDone) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      if (onDone) onDone();
    } catch (_) {}
  }

  function buildFooter() {
    return el('footer', { className: 'cc-footer' }, [
      el('button', {
        type: 'button',
        className: 'cc-footer-link',
        textContent: t('footer.share'),
        onClick: function () {
          var shareUrl = (global.location && global.location.href && /^https?:/i.test(global.location.href))
            ? global.location.href
            : 'https://github.com/igebeauty/card';
          var shareTitle = t('footer.shareTitle');
          var shareText = t('footer.shareText');
          var combined = shareTitle + '\n' + shareText + '\n' + shareUrl;

          if (global.navigator && typeof global.navigator.share === 'function') {
            try {
              global.navigator.share({
                title: shareTitle,
                text: shareText,
                url: shareUrl
              }).catch(function (err) {
                if (err && err.name === 'AbortError') return;
                copyTextFallback(combined, function () { showToast(t('footer.shareCopied')); });
              });
              return;
            } catch (_) {}
          }
          copyTextFallback(combined, function () { showToast(t('footer.shareCopied')); });
        }
      }),
      el('a', {
        className: 'cc-footer-link',
        href: 'https://ige.beauty',
        target: '_blank',
        rel: 'noopener noreferrer',
        textContent: t('footer.follow')
      }),
      el('a', {
        className: 'cc-footer-link',
        href: 'https://github.com/igebeauty/card',
        target: '_blank',
        rel: 'noopener noreferrer',
        textContent: t('footer.github')
      })
    ]);
  }

  function renderApp() {
    var root = document.getElementById('root');
    if (!root) return;

    applyThemeClass(state.data.theme);
    applyLanguageMeta(state.data.language);

    var mainBody = el('div', { className: 'cc-main-body' });
    if (state.data.shops.length === 0) {
      mainBody.appendChild(buildPopularEmptyState());
    } else {
      mainBody.appendChild(buildActiveControls());
      mainBody.appendChild(buildCardsGridSection());
    }

    var shell = el('div', { className: 'cc-app' }, [
      buildHeader(),
      el('main', { className: 'cc-main' }, [
        mainBody,
        buildAdSection(),
        buildFooter()
      ]),
      el('div', { id: 'cc-modal-layer' })
    ]);

    root.innerHTML = '';
    root.appendChild(shell);

    if (state.modal) {
      if (state.modal.type === 'pass') renderPassModal();
      else if (state.modal.type === 'shop') renderShopModal();
      else if (state.modal.type === 'settings') renderSettingsModal();
      else if (state.modal.type === 'country') renderCountryModal();
    }
    renderToast();
  }

  /* =========================================================================
     8. BOOTSTRAP
     ========================================================================= */
  function handleAdResizeMessage(ev) {
    var data = ev && ev.data;
    if (!data || data.type !== 'cc-ad-resize') return;
    if (!state.adState || state.adState.mode !== 'embed' || data.token !== state.adState.token) return;
    var frameEl = document.getElementById('cc-ad-frame');
    if (frameEl && ev.source && ev.source !== frameEl.contentWindow) return;

    var rawH = Number(data.height);
    if (!isFinite(rawH) || rawH <= 4) {
      state.adState.height = 0;
      var secEmpty = document.getElementById('cc-ad-section');
      if (secEmpty) secEmpty.classList.add('is-measuring');
      return;
    }

    var clamped = Math.min(Math.max(Math.ceil(rawH), 24), 900);
    state.adState.height = clamped;
    var sec = document.getElementById('cc-ad-section');
    if (sec) sec.classList.remove('is-measuring');
    if (frameEl) frameEl.style.height = clamped + 'px';
  }

  function init() {
    applyThemeClass(state.data.theme);
    applyLanguageMeta(state.data.language);
    try {
      var mq = global.matchMedia('(prefers-color-scheme: dark)');
      if (mq && typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', function () {
          if (state.data.theme === 'system') applyThemeClass('system');
        });
      }
    } catch (_) {}

    if (typeof global.addEventListener === 'function') {
      global.addEventListener('message', handleAdResizeMessage);
    }

    renderApp();
    if (!state.data.country && state.data.shops.length === 0) {
      openCountryModal();
    }
    loadAdConfig();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
