(function (global) {
  'use strict';

  var CARD_COLORS = [
    { id: 'cobalt', name: 'Cobalt', hex: '#2563EB' },
    { id: 'sky', name: 'Ocean', hex: '#0284C7' },
    { id: 'emerald', name: 'Emerald', hex: '#059669' },
    { id: 'crimson', name: 'Crimson', hex: '#DC2626' },
    { id: 'amber', name: 'Amber', hex: '#D97706' },
    { id: 'orange', name: 'Tangerine', hex: '#EA580C' },
    { id: 'indigo', name: 'Indigo', hex: '#4F46E5' },
    { id: 'violet', name: 'Violet', hex: '#7C3AED' },
    { id: 'rose', name: 'Rose', hex: '#E11D48' },
    { id: 'slate', name: 'Graphite', hex: '#27272A' },
  ];

  var SHOPS_CATALOG = [
    { name: 'Albert Heijn', icon: 'albert-heijn.svg', color: '#00A0E2', aliases: ['albertheijn', 'ah'], popular: true },
    { name: 'Lidl', icon: 'lidl.svg', color: '#0050AA', aliases: ['lidl'], popular: true },
    { name: 'Aldi', icon: 'aldi.svg', color: '#001E78', aliases: ['aldi'], popular: true },
    { name: 'Carrefour', icon: 'carrefour.svg', color: '#2056AE', aliases: ['carrefour'], popular: true },
    { name: 'Colruyt', icon: 'colruyt.svg', color: '#E85A1B', aliases: ['colruyt', 'colryut'], popular: true },
    { name: 'Delhaize', icon: 'delhaize.svg', color: '#D71920', aliases: ['delhaize'], popular: true },
    { name: 'Jumbo', icon: 'jumbo.svg', color: '#D97706', aliases: ['jumbo'], popular: true },
    { name: 'IKEA', icon: 'ikea.svg', color: '#0058AB', aliases: ['ikea'], popular: true },
    { name: 'Kruidvat', icon: 'kruidvat.svg', color: '#C8102E', aliases: ['kruidvat'], popular: true },
    { name: 'Decathlon', icon: 'decathlon.svg', color: '#0082C3', aliases: ['decathlon'], popular: true },
    { name: 'Action', icon: 'action.svg', color: '#003C8F', aliases: ['action'], popular: true },
    { name: 'MediaMarkt', icon: 'mediamarkt.svg', color: '#DF0000', aliases: ['mediamarkt', 'media markt'], popular: true },
    { name: 'HEMA', icon: 'hema.svg', color: '#E3001B', aliases: ['hema'], popular: true },
    { name: 'Coolblue', icon: 'coolblue.svg', color: '#0090E3', aliases: ['coolblue'], popular: true },
    { name: 'OKay', icon: 'okay.svg', color: '#059669', aliases: ['okay', 'o-kay'] },
    { name: 'Spar', icon: 'spar.svg', color: '#007A3E', aliases: ['spar'] },
    { name: 'Bio-Planet', icon: 'bio-planet.svg', color: '#3F7D20', aliases: ['bio-planet', 'bio planet', 'bioplanet'] },
    { name: 'Intermarché', icon: 'intermarche.svg', color: '#C8102E', aliases: ['intermarche', 'intermarché'] },
    { name: 'Auchan', icon: 'auchan.svg', color: '#E11D48', aliases: ['auchan'] },
    { name: 'E.Leclerc', icon: 'leclerc.svg', color: '#0066B3', aliases: ['leclerc', 'e.leclerc', 'e leclerc'] },
    { name: 'Cora', icon: 'cora.svg', color: '#0055A4', aliases: ['cora'] },
    { name: 'Brico', icon: 'brico.svg', color: '#EA580C', aliases: ['brico', 'bricoplanit'] },
    { name: 'Hubo', icon: 'hubo.svg', color: '#D97706', aliases: ['hubo', 'hubo.be'] },
    { name: 'Hornbach', icon: 'hornbach.svg', color: '#EA580C', aliases: ['hornbach'] },
    { name: 'Leroy Merlin', icon: 'leroy-merlin.svg', color: '#16A34A', aliases: ['leroy merlin', 'leroy-merlin'] },
    { name: 'Fnac', icon: 'fnac.svg', color: '#B45309', aliases: ['fnac'] },
    { name: 'Vanden Borre', icon: 'vanden-borre.svg', color: '#0284C7', aliases: ['vanden borre', 'vandenborre'] },
    { name: 'JYSK', icon: 'jysk.svg', color: '#1D4ED8', aliases: ['jysk'] },
    { name: 'Casa', icon: 'casa.svg', color: '#DC2626', aliases: ['casa'] },
    { name: 'Blokker', icon: 'blokker.svg', color: '#EA580C', aliases: ['blokker'] },
    { name: 'AVA', icon: 'ava.svg', color: '#E11D48', aliases: ['ava'] },
    { name: 'Aveve', icon: 'aveve.svg', color: '#15803D', aliases: ['aveve'] },
    { name: 'Zeeman', icon: 'zeeman.svg', color: '#1D4ED8', aliases: ['zeeman'] },
    { name: 'Wibra', icon: 'wibra.svg', color: '#2563EB', aliases: ['wibra'] },
    { name: 'Etos', icon: 'etos.svg', color: '#18181B', aliases: ['etos'] },
    { name: 'dm', icon: 'dm.svg', color: '#0284C7', aliases: ['dm'] },
    { name: 'Rossmann', icon: 'rossmann.svg', color: '#DC2626', aliases: ['rossmann'] },
    { name: 'Sephora', icon: 'sephora.svg', color: '#18181B', aliases: ['sephora'], popular: true },
    { name: 'Primark', icon: 'primark.svg', color: '#0284C7', aliases: ['primark'] },
    { name: 'H&M', icon: 'hm.svg', color: '#DC2626', aliases: ['h&m', 'hm'] },
    { name: 'C&A', icon: 'ca.svg', color: '#1D4ED8', aliases: ['c&a', 'ca'] },
    { name: 'Zara', icon: 'zara.svg', color: '#18181B', aliases: ['zara'] },
    { name: 'NMBS', icon: 'nmbs.svg', color: '#0066B3', aliases: ['nmbs', 'nmbs.be', 'sncb', 'sncb.be', 'nmbs-sncb'], popular: true },
    { name: 'Yves Rocher', icon: 'yves-rocher.svg', color: '#4A773C', aliases: ['yves rocher', 'yvesrocher'], popular: true },
    { name: 'Subway', icon: 'subway.svg', color: '#008C15', aliases: ['subway', 'subcard'], popular: true },
    { name: "McDonald's", icon: 'mcdonalds.svg', color: '#DA291C', aliases: ['mcdonalds', "mcdonald's", 'mcdo'], popular: true },
    { name: 'Starbucks', icon: 'starbucks.svg', color: '#00704A', aliases: ['starbucks', 'starbucks rewards'], popular: true },
    { name: 'Burger King', icon: 'burger-king.svg', color: '#D62300', aliases: ['burger king', 'burgerking', 'bk'] },
    { name: 'KFC', icon: 'kfc.svg', color: '#E4002B', aliases: ['kfc', 'kentucky fried chicken'] },
    { name: "Domino's", icon: 'dominos.svg', color: '#006491', aliases: ['dominos', "domino's", 'dominos pizza'] },
    { name: 'Pizza Hut', icon: 'pizza-hut.svg', color: '#EE3A43', aliases: ['pizza hut', 'pizzahut'] },
    { name: 'Quick', icon: 'quick.svg', color: '#E2001A', aliases: ['quick'] },
    { name: 'Panos', icon: 'panos.svg', color: '#C8102E', aliases: ['panos'] },
    { name: 'EXKi', icon: 'exki.svg', color: '#78BE20', aliases: ['exki'] },
    { name: "Nando's", icon: 'nandos.svg', color: '#E4002B', aliases: ['nandos', "nando's"] },
    { name: 'Taco Bell', icon: 'taco-bell.svg', color: '#702082', aliases: ['taco bell', 'tacobell'] },
    { name: 'Chipotle', icon: 'chipotle.svg', color: '#441500', aliases: ['chipotle'] },
    { name: "Dunkin'", icon: 'dunkin.svg', color: '#FF671F', aliases: ['dunkin', "dunkin'", 'dunkin donuts'] },
    { name: 'Costa Coffee', icon: 'costa-coffee.svg', color: '#6D1F37', aliases: ['costa', 'costa coffee'] },
    { name: 'Greggs', icon: 'greggs.svg', color: '#00558F', aliases: ['greggs'] },
    { name: 'Vapiano', icon: 'vapiano.svg', color: '#8B1E3F', aliases: ['vapiano'] },
    { name: 'Walmart', icon: 'walmart.svg', color: '#0071CE', aliases: ['walmart'] },
    { name: 'Target', icon: 'target.svg', color: '#CC0000', aliases: ['target', 'target circle'] },
    { name: 'Costco', icon: 'costco.svg', color: '#E31837', aliases: ['costco'] },
    { name: 'Tesco', icon: 'tesco.svg', color: '#00539F', aliases: ['tesco', 'clubcard'] },
    { name: "Sainsbury's", icon: 'sainsburys.svg', color: '#F06C00', aliases: ['sainsburys', "sainsbury's", 'nectar'] },
    { name: 'Boots', icon: 'boots.svg', color: '#004990', aliases: ['boots', 'advantage card'] },
    { name: 'CVS', icon: 'cvs.svg', color: '#CC0000', aliases: ['cvs', 'extracare'] },
    { name: 'Walgreens', icon: 'walgreens.svg', color: '#E31837', aliases: ['walgreens', 'mywalgreens'] },
    { name: 'Nike', icon: 'nike.svg', color: '#18181B', aliases: ['nike'] },
    { name: 'Adidas', icon: 'adidas.svg', color: '#18181B', aliases: ['adidas', 'adiclub'] },
    { name: 'Uniqlo', icon: 'uniqlo.svg', color: '#E60012', aliases: ['uniqlo'] },
    { name: 'Mango', icon: 'mango.svg', color: '#18181B', aliases: ['mango'] },
    { name: "L'Occitane", icon: 'loccitane.svg', color: '#D4A017', aliases: ['loccitane', "l'occitane"] },
    { name: 'Douglas', icon: 'douglas.svg', color: '#009999', aliases: ['douglas'] },
    { name: 'Rituals', icon: 'rituals.svg', color: '#18181B', aliases: ['rituals'] },
    { name: 'The Body Shop', icon: 'body-shop.svg', color: '#004236', aliases: ['the body shop', 'body shop', 'bodyshop'] },
    { name: 'LEGO', icon: 'lego.svg', color: '#D01012', aliases: ['lego', 'lego insiders'] },
    { name: 'Shell', icon: 'shell.svg', color: '#DD1D21', aliases: ['shell', 'shell go+'] },
    { name: 'TotalEnergies', icon: 'totalenergies.svg', color: '#E11D48', aliases: ['total', 'totalenergies', 'club total'] },
  ];

  function normalizeShopKey(name) {
    return String(name || '')
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  function resolveShopCatalogMatch(shopName) {
    var raw = String(shopName || '').trim().toLowerCase();
    var norm = normalizeShopKey(shopName);
    if (!norm) return null;

    for (var i = 0; i < SHOPS_CATALOG.length; i++) {
      var entry = SHOPS_CATALOG[i];
      if (entry.name.toLowerCase() === raw || normalizeShopKey(entry.name) === norm) {
        return entry;
      }
      for (var j = 0; j < entry.aliases.length; j++) {
        var alias = entry.aliases[j];
        if (alias === raw || normalizeShopKey(alias) === norm) {
          return entry;
        }
      }
    }
    return null;
  }

  function resolveShopIconFilename(shopName) {
    var match = resolveShopCatalogMatch(shopName);
    if (match) return match.icon;
    var slug = normalizeShopKey(shopName)
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return slug ? slug + '.svg' : '';
  }

  function pickShopColor(shopName) {
    var match = resolveShopCatalogMatch(shopName);
    if (match) return match.color;
    var hash = 0;
    for (var i = 0; i < shopName.length; i++) {
      hash = shopName.charCodeAt(i) + ((hash << 5) - hash);
    }
    return CARD_COLORS[Math.abs(hash) % CARD_COLORS.length].hex;
  }

  global.CustomerCardCatalog = {
    CARD_COLORS: CARD_COLORS,
    SHOPS_CATALOG: SHOPS_CATALOG,
    normalizeShopKey: normalizeShopKey,
    resolveShopCatalogMatch: resolveShopCatalogMatch,
    resolveShopIconFilename: resolveShopIconFilename,
    pickShopColor: pickShopColor,
  };
})(typeof window !== 'undefined' ? window : globalThis);
