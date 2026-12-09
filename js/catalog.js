(function (global) {
  'use strict';

  var CARD_COLORS = [
    { id: 'cobalt', name: 'Cobalt', hex: '#2563EB' },
    { id: 'sky', name: 'Ocean', hex: '#0284C7' },
    { id: 'cyan', name: 'Cyan', hex: '#0891B2' },
    { id: 'teal', name: 'Teal', hex: '#0D9488' },
    { id: 'emerald', name: 'Emerald', hex: '#059669' },
    { id: 'lime', name: 'Lime', hex: '#65A30D' },
    { id: 'yellow', name: 'Yellow', hex: '#EAB308' },
    { id: 'amber', name: 'Amber', hex: '#D97706' },
    { id: 'orange', name: 'Tangerine', hex: '#EA580C' },
    { id: 'crimson', name: 'Crimson', hex: '#DC2626' },
    { id: 'rose', name: 'Rose', hex: '#E11D48' },
    { id: 'magenta', name: 'Magenta', hex: '#C026D3' },
    { id: 'violet', name: 'Violet', hex: '#7C3AED' },
    { id: 'indigo', name: 'Indigo', hex: '#4F46E5' },
    { id: 'espresso', name: 'Espresso', hex: '#78350F' },
    { id: 'slate', name: 'Graphite', hex: '#27272A' }
  ];

  var SHOP_GROUPS = [
    'groceries',
    'restaurant',
    'bakery',
    'beauty',
    'pharmacy',
    'fashion',
    'home',
    'electronics',
    'sports',
    'transport',
    'other'
  ];

  var SUPPORTED_COUNTRIES = [
    { code: 'GLOBAL', name: 'International / All regions', flag: '🌍' },
    { code: 'US', name: 'United States', flag: '🇺🇸' },
    { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
    { code: 'BE', name: 'Belgium (België / Belgique)', flag: '🇧🇪' },
    { code: 'NL', name: 'Netherlands (Nederland)', flag: '🇳🇱' },
    { code: 'FR', name: 'France', flag: '🇫🇷' },
    { code: 'DE', name: 'Germany (Deutschland)', flag: '🇩🇪' },
    { code: 'CA', name: 'Canada', flag: '🇨🇦' },
    { code: 'ES', name: 'Spain (España)', flag: '🇪🇸' },
    { code: 'IT', name: 'Italy (Italia)', flag: '🇮🇹' },
    { code: 'CH', name: 'Switzerland (Schweiz / Suisse)', flag: '🇨🇭' },
    { code: 'PL', name: 'Poland (Polska)', flag: '🇵🇱' },
    { code: 'AU', name: 'Australia', flag: '🇦🇺' },
    { code: 'JP', name: 'Japan (日本)', flag: '🇯🇵' }
  ];

  var SHOPS_CATALOG = [
    // Groceries & Supermarkets
    { name: 'Albert Heijn', icon: 'albert-heijn.svg', color: '#00A0E2', group: 'groceries', countries: ['NL', 'BE'], aliases: ['albertheijn', 'ah'], popular: true },
    { name: 'Colruyt', icon: 'colruyt.svg', color: '#E85A1B', group: 'groceries', countries: ['BE'], aliases: ['colruyt', 'colryut'], popular: true },
    { name: 'Delhaize', icon: 'delhaize.svg', color: '#D71920', group: 'groceries', countries: ['BE'], aliases: ['delhaize'], popular: true },
    { name: 'Jumbo', icon: 'jumbo.svg', color: '#EAB308', group: 'groceries', countries: ['NL', 'BE'], aliases: ['jumbo'], popular: true },
    { name: 'Carrefour', icon: 'carrefour.svg', color: '#2056AE', group: 'groceries', countries: ['BE', 'FR', 'ES', 'IT', 'PL'], aliases: ['carrefour'], popular: true },
    { name: 'Lidl', icon: 'lidl.svg', color: '#0050AA', group: 'groceries', countries: ['BE', 'NL', 'FR', 'DE', 'GB', 'US', 'ES', 'IT', 'CH', 'PL', 'GLOBAL'], aliases: ['lidl'], popular: true },
    { name: 'Aldi', icon: 'aldi.svg', color: '#001E78', group: 'groceries', countries: ['BE', 'NL', 'FR', 'DE', 'GB', 'US', 'AU', 'ES', 'IT', 'CH', 'PL'], aliases: ['aldi'], popular: true },
    { name: 'OKay', icon: 'okay.svg', color: '#059669', group: 'groceries', countries: ['BE'], aliases: ['okay', 'o-kay'] },
    { name: 'Bio-Planet', icon: 'bio-planet.svg', color: '#3F7D20', group: 'groceries', countries: ['BE'], aliases: ['bio-planet', 'bio planet', 'bioplanet'] },
    { name: 'Spar', icon: 'spar.svg', color: '#007A3E', group: 'groceries', countries: ['NL', 'BE', 'DE', 'GB', 'IT', 'CH', 'PL', 'AU'], aliases: ['spar'] },
    { name: 'Intermarché', icon: 'intermarche.svg', color: '#C8102E', group: 'groceries', countries: ['FR', 'BE', 'PL'], aliases: ['intermarche', 'intermarché'], popular: true },
    { name: 'Auchan', icon: 'auchan.svg', color: '#E11D48', group: 'groceries', countries: ['FR', 'PL', 'ES', 'IT'], aliases: ['auchan'], popular: true },
    { name: 'E.Leclerc', icon: 'leclerc.svg', color: '#0066B3', group: 'groceries', countries: ['FR', 'PL', 'ES'], aliases: ['leclerc', 'e.leclerc', 'e leclerc'], popular: true },
    { name: 'Cora', icon: 'cora.svg', color: '#0055A4', group: 'groceries', countries: ['BE', 'FR'], aliases: ['cora'] },
    { name: 'REWE', icon: 'rewe.svg', color: '#CC071E', group: 'groceries', countries: ['DE'], aliases: ['rewe', 'rewe bonus'], popular: true },
    { name: 'EDEKA', icon: 'edeka.svg', color: '#EAB308', group: 'groceries', countries: ['DE'], aliases: ['edeka'], popular: true },
    { name: 'Kaufland', icon: 'kaufland.svg', color: '#E10915', group: 'groceries', countries: ['DE', 'PL'], aliases: ['kaufland', 'kaufland card'], popular: true },
    { name: 'Tesco', icon: 'tesco.svg', color: '#00539F', group: 'groceries', countries: ['GB', 'PL'], aliases: ['tesco', 'clubcard'], popular: true },
    { name: "Sainsbury's", icon: 'sainsburys.svg', color: '#F06C00', group: 'groceries', countries: ['GB'], aliases: ['sainsburys', "sainsbury's", 'nectar'], popular: true },
    { name: 'Asda', icon: 'asda.svg', color: '#68A51C', group: 'groceries', countries: ['GB'], aliases: ['asda', 'asda rewards'], popular: true },
    { name: 'Walmart', icon: 'walmart.svg', color: '#0071CE', group: 'groceries', countries: ['US', 'CA'], aliases: ['walmart'], popular: true },
    { name: 'Target', icon: 'target.svg', color: '#CC0000', group: 'groceries', countries: ['US'], aliases: ['target', 'target circle'], popular: true },
    { name: 'Costco', icon: 'costco.svg', color: '#E31837', group: 'groceries', countries: ['US', 'CA', 'GB', 'JP', 'AU', 'ES', 'FR'], aliases: ['costco'], popular: true },
    { name: 'Mercadona', icon: 'mercadona.svg', color: '#00873E', group: 'groceries', countries: ['ES'], aliases: ['mercadona'], popular: true },
    { name: 'Migros', icon: 'migros.svg', color: '#FF6600', group: 'groceries', countries: ['CH'], aliases: ['migros', 'cumulus'], popular: true },
    { name: 'Coop', icon: 'coop-ch.svg', color: '#E63312', group: 'groceries', countries: ['CH'], aliases: ['coop', 'supercard', 'coop ch'], popular: true },
    { name: 'Biedronka', icon: 'biedronka.svg', color: '#DC2626', group: 'groceries', countries: ['PL'], aliases: ['biedronka', 'moja biedronka'], popular: true },
    { name: 'Żabka', icon: 'zabka.svg', color: '#16A34A', group: 'groceries', countries: ['PL'], aliases: ['zabka', 'żabka', 'zappka'], popular: true },
    { name: 'Esselunga', icon: 'esselunga.svg', color: '#004B93', group: 'groceries', countries: ['IT'], aliases: ['esselunga', 'fidaty'], popular: true },
    { name: 'Conad', icon: 'conad.svg', color: '#E30613', group: 'groceries', countries: ['IT'], aliases: ['conad', 'carta insieme'], popular: true },
    { name: 'Woolworths', icon: 'woolworths.svg', color: '#178841', group: 'groceries', countries: ['AU'], aliases: ['woolworths', 'everyday rewards'], popular: true },
    { name: 'Coles', icon: 'coles.svg', color: '#E01A22', group: 'groceries', countries: ['AU'], aliases: ['coles', 'flybuys'], popular: true },
    { name: '7-Eleven', icon: 'seven-eleven.svg', color: '#008061', group: 'groceries', countries: ['JP', 'US', 'CA', 'AU', 'GLOBAL'], aliases: ['7-eleven', '7 eleven', 'seven eleven'], popular: true },
    { name: 'FamilyMart', icon: 'familymart.svg', color: '#008CD6', group: 'groceries', countries: ['JP'], aliases: ['familymart', 'family mart', 'famima'], popular: true },

    // Restaurants, Coffee & Fast Food
    { name: "McDonald's", icon: 'mcdonalds.svg', color: '#DA291C', group: 'restaurant', countries: ['GLOBAL', 'US', 'GB', 'BE', 'NL', 'FR', 'DE', 'ES', 'IT', 'CH', 'PL', 'CA', 'AU', 'JP'], aliases: ['mcdonalds', "mcdonald's", 'mcdo'], popular: true },
    { name: 'Starbucks', icon: 'starbucks.svg', color: '#00704A', group: 'restaurant', countries: ['GLOBAL', 'US', 'CA', 'GB', 'FR', 'DE', 'NL', 'BE', 'ES', 'IT', 'CH', 'PL', 'AU', 'JP'], aliases: ['starbucks', 'starbucks rewards'], popular: true },
    { name: 'Subway', icon: 'subway.svg', color: '#008C15', group: 'restaurant', countries: ['GLOBAL', 'US', 'CA', 'GB', 'DE', 'FR', 'NL', 'BE', 'ES', 'IT', 'CH', 'PL', 'AU', 'JP'], aliases: ['subway', 'subcard'], popular: true },
    { name: 'Burger King', icon: 'burger-king.svg', color: '#D62300', group: 'restaurant', countries: ['GLOBAL', 'US', 'GB', 'DE', 'FR', 'NL', 'BE', 'ES', 'IT', 'CH', 'PL', 'CA', 'AU', 'JP'], aliases: ['burger king', 'burgerking', 'bk'] },
    { name: 'KFC', icon: 'kfc.svg', color: '#E4002B', group: 'restaurant', countries: ['GLOBAL', 'US', 'GB', 'FR', 'DE', 'NL', 'BE', 'ES', 'IT', 'PL', 'AU', 'CA', 'JP'], aliases: ['kfc', 'kentucky fried chicken'] },
    { name: "Domino's", icon: 'dominos.svg', color: '#006491', group: 'restaurant', countries: ['GLOBAL', 'US', 'GB', 'NL', 'BE', 'FR', 'DE', 'AU', 'JP', 'CA', 'ES'], aliases: ['dominos', "domino's", 'dominos pizza'] },
    { name: 'Pizza Hut', icon: 'pizza-hut.svg', color: '#EE3A43', group: 'restaurant', countries: ['GLOBAL', 'US', 'GB', 'BE', 'NL', 'FR', 'DE', 'ES', 'PL', 'CA', 'AU', 'JP'], aliases: ['pizza hut', 'pizzahut'] },
    { name: 'Quick', icon: 'quick.svg', color: '#E2001A', group: 'restaurant', countries: ['BE', 'FR'], aliases: ['quick'] },
    { name: 'EXKi', icon: 'exki.svg', color: '#78BE20', group: 'restaurant', countries: ['BE', 'FR', 'NL', 'IT'], aliases: ['exki'] },
    { name: "Nando's", icon: 'nandos.svg', color: '#E4002B', group: 'restaurant', countries: ['GB', 'AU', 'US', 'CA'], aliases: ['nandos', "nando's"] },
    { name: 'Taco Bell', icon: 'taco-bell.svg', color: '#702082', group: 'restaurant', countries: ['US', 'CA', 'GB', 'ES', 'AU', 'NL'], aliases: ['taco bell', 'tacobell'] },
    { name: 'Chipotle', icon: 'chipotle.svg', color: '#78350F', group: 'restaurant', countries: ['US', 'CA', 'GB', 'FR', 'DE'], aliases: ['chipotle'] },
    { name: 'Costa Coffee', icon: 'costa-coffee.svg', color: '#6D1F37', group: 'restaurant', countries: ['GB', 'PL', 'ES', 'FR', 'BE'], aliases: ['costa', 'costa coffee'], popular: true },
    { name: 'Vapiano', icon: 'vapiano.svg', color: '#8B1E3F', group: 'restaurant', countries: ['DE', 'FR', 'NL', 'GB', 'CH', 'PL', 'AU'], aliases: ['vapiano'] },

    // Bakery & Cafés
    { name: 'Panos', icon: 'panos.svg', color: '#C8102E', group: 'bakery', countries: ['BE'], aliases: ['panos'] },
    { name: "Dunkin'", icon: 'dunkin.svg', color: '#FF671F', group: 'bakery', countries: ['US', 'DE', 'NL', 'GB', 'ES', 'JP', 'GLOBAL'], aliases: ['dunkin', "dunkin'", 'dunkin donuts'] },
    { name: 'Greggs', icon: 'greggs.svg', color: '#00558F', group: 'bakery', countries: ['GB'], aliases: ['greggs'], popular: true },
    { name: 'Tim Hortons', icon: 'tim-hortons.svg', color: '#C8102E', group: 'bakery', countries: ['CA', 'US', 'GB'], aliases: ['tim hortons', 'tims'], popular: true },

    // Beauty & Cosmetics
    { name: 'Sephora', icon: 'sephora.svg', color: '#18181B', group: 'beauty', countries: ['FR', 'US', 'CA', 'DE', 'ES', 'IT', 'PL', 'CH', 'GB', 'AU', 'GLOBAL'], aliases: ['sephora'], popular: true },
    { name: 'Yves Rocher', icon: 'yves-rocher.svg', color: '#4A773C', group: 'beauty', countries: ['FR', 'BE', 'NL', 'DE', 'ES', 'IT', 'CH', 'PL', 'CA', 'GLOBAL'], aliases: ['yves rocher', 'yvesrocher'], popular: true },
    { name: "L'Occitane", icon: 'loccitane.svg', color: '#EAB308', group: 'beauty', countries: ['FR', 'BE', 'NL', 'DE', 'GB', 'US', 'JP', 'CH', 'ES', 'IT', 'AU', 'CA', 'GLOBAL'], aliases: ['loccitane', "l'occitane"] },
    { name: 'Douglas', icon: 'douglas.svg', color: '#0D9488', group: 'beauty', countries: ['DE', 'NL', 'BE', 'FR', 'ES', 'IT', 'CH', 'PL'], aliases: ['douglas'] },
    { name: 'Rituals', icon: 'rituals.svg', color: '#18181B', group: 'beauty', countries: ['NL', 'BE', 'DE', 'FR', 'GB', 'ES', 'IT', 'CH', 'PL', 'US'], aliases: ['rituals'] },
    { name: 'The Body Shop', icon: 'body-shop.svg', color: '#004236', group: 'beauty', countries: ['GB', 'BE', 'NL', 'FR', 'DE', 'US', 'CA', 'AU', 'JP', 'ES', 'IT', 'CH'], aliases: ['the body shop', 'body shop', 'bodyshop'] },

    // Pharmacy & Drugstores
    { name: 'Kruidvat', icon: 'kruidvat.svg', color: '#C8102E', group: 'pharmacy', countries: ['NL', 'BE'], aliases: ['kruidvat'], popular: true },
    { name: 'Etos', icon: 'etos.svg', color: '#18181B', group: 'pharmacy', countries: ['NL'], aliases: ['etos'] },
    { name: 'dm', icon: 'dm.svg', color: '#0284C7', group: 'pharmacy', countries: ['DE', 'IT', 'CH', 'PL'], aliases: ['dm', 'dm-drogerie'], popular: true },
    { name: 'Rossmann', icon: 'rossmann.svg', color: '#DC2626', group: 'pharmacy', countries: ['DE', 'PL', 'ES', 'IT'], aliases: ['rossmann'], popular: true },
    { name: 'Boots', icon: 'boots.svg', color: '#004990', group: 'pharmacy', countries: ['GB'], aliases: ['boots', 'advantage card'], popular: true },
    { name: 'CVS', icon: 'cvs.svg', color: '#CC0000', group: 'pharmacy', countries: ['US'], aliases: ['cvs', 'extracare'], popular: true },
    { name: 'Walgreens', icon: 'walgreens.svg', color: '#E31837', group: 'pharmacy', countries: ['US'], aliases: ['walgreens', 'mywalgreens'], popular: true },
    { name: 'Shoppers Drug Mart', icon: 'shoppers-drug-mart.svg', color: '#E31837', group: 'pharmacy', countries: ['CA'], aliases: ['shoppers', 'shoppers drug mart', 'pc optimum'], popular: true },

    // Fashion & Apparel
    { name: 'H&M', icon: 'hm.svg', color: '#DC2626', group: 'fashion', countries: ['GLOBAL', 'BE', 'NL', 'FR', 'DE', 'GB', 'US', 'CA', 'ES', 'IT', 'CH', 'PL', 'AU', 'JP'], aliases: ['h&m', 'hm'] },
    { name: 'Zara', icon: 'zara.svg', color: '#18181B', group: 'fashion', countries: ['ES', 'FR', 'BE', 'NL', 'DE', 'GB', 'IT', 'PL', 'CH', 'US', 'CA', 'AU', 'JP', 'GLOBAL'], aliases: ['zara'] },
    { name: 'Uniqlo', icon: 'uniqlo.svg', color: '#E60012', group: 'fashion', countries: ['JP', 'US', 'GB', 'FR', 'DE', 'BE', 'NL', 'ES', 'IT', 'CA', 'AU', 'GLOBAL'], aliases: ['uniqlo'], popular: true },
    { name: 'Primark', icon: 'primark.svg', color: '#0284C7', group: 'fashion', countries: ['GB', 'BE', 'NL', 'FR', 'DE', 'ES', 'IT', 'US', 'PL'], aliases: ['primark'] },
    { name: 'C&A', icon: 'ca.svg', color: '#1D4ED8', group: 'fashion', countries: ['BE', 'NL', 'DE', 'FR', 'ES', 'IT', 'CH', 'PL'], aliases: ['c&a', 'ca'] },
    { name: 'Mango', icon: 'mango.svg', color: '#18181B', group: 'fashion', countries: ['ES', 'FR', 'BE', 'NL', 'DE', 'GB', 'IT', 'PL', 'CH', 'US', 'GLOBAL'], aliases: ['mango'] },
    { name: 'Zeeman', icon: 'zeeman.svg', color: '#1D4ED8', group: 'fashion', countries: ['NL', 'BE', 'FR', 'DE', 'ES'], aliases: ['zeeman'] },
    { name: 'El Corte Inglés', icon: 'el-corte-ingles.svg', color: '#007934', group: 'fashion', countries: ['ES'], aliases: ['el corte ingles', 'el corte inglés', 'corte ingles'], popular: true },
    { name: 'Marks & Spencer', icon: 'marks-and-spencer.svg', color: '#18181B', group: 'fashion', countries: ['GB'], aliases: ['marks and spencer', 'marks & spencer', 'm&s'], popular: true },

    // Home, DIY & Variety
    { name: 'IKEA', icon: 'ikea.svg', color: '#0058AB', group: 'home', countries: ['GLOBAL', 'BE', 'NL', 'FR', 'DE', 'GB', 'US', 'CA', 'ES', 'IT', 'CH', 'PL', 'AU', 'JP'], aliases: ['ikea', 'ikea family'], popular: true },
    { name: 'HEMA', icon: 'hema.svg', color: '#E3001B', group: 'home', countries: ['NL', 'BE', 'FR', 'DE'], aliases: ['hema'], popular: true },
    { name: 'Action', icon: 'action.svg', color: '#003C8F', group: 'home', countries: ['BE', 'NL', 'FR', 'DE', 'PL', 'IT', 'ES', 'CH'], aliases: ['action'], popular: true },
    { name: 'Brico', icon: 'brico.svg', color: '#EA580C', group: 'home', countries: ['BE'], aliases: ['brico', 'bricoplanit'] },
    { name: 'Hubo', icon: 'hubo.svg', color: '#D97706', group: 'home', countries: ['BE', 'NL'], aliases: ['hubo', 'hubo.be'] },
    { name: 'Hornbach', icon: 'hornbach.svg', color: '#EA580C', group: 'home', countries: ['DE', 'NL', 'CH'], aliases: ['hornbach'] },
    { name: 'Leroy Merlin', icon: 'leroy-merlin.svg', color: '#16A34A', group: 'home', countries: ['FR', 'ES', 'IT', 'PL'], aliases: ['leroy merlin', 'leroy-merlin'], popular: true },
    { name: 'The Home Depot', icon: 'home-depot.svg', color: '#F96302', group: 'home', countries: ['US', 'CA'], aliases: ['home depot', 'the home depot', 'homedepot'], popular: true },
    { name: 'Bunnings', icon: 'bunnings.svg', color: '#0D5257', group: 'home', countries: ['AU'], aliases: ['bunnings', 'bunnings warehouse'], popular: true },
    { name: 'JYSK', icon: 'jysk.svg', color: '#1D4ED8', group: 'home', countries: ['NL', 'BE', 'DE', 'FR', 'GB', 'PL', 'ES', 'IT', 'CH', 'CA'], aliases: ['jysk'] },
    { name: 'Casa', icon: 'casa.svg', color: '#DC2626', group: 'home', countries: ['BE', 'NL', 'FR', 'ES', 'IT', 'CH'], aliases: ['casa'] },
    { name: 'Blokker', icon: 'blokker.svg', color: '#EA580C', group: 'home', countries: ['NL', 'BE'], aliases: ['blokker'] },
    { name: 'Wibra', icon: 'wibra.svg', color: '#2563EB', group: 'home', countries: ['NL', 'BE', 'FR'], aliases: ['wibra'] },
    { name: 'AVA', icon: 'ava.svg', color: '#E11D48', group: 'home', countries: ['BE'], aliases: ['ava'] },
    { name: 'Aveve', icon: 'aveve.svg', color: '#15803D', group: 'home', countries: ['BE'], aliases: ['aveve'] },
    { name: 'MUJI', icon: 'muji.svg', color: '#7F0019', group: 'home', countries: ['JP', 'US', 'GB', 'FR', 'DE', 'ES', 'IT', 'CH', 'CA', 'AU', 'GLOBAL'], aliases: ['muji', 'muji passport'], popular: true },

    // Electronics
    { name: 'MediaMarkt', icon: 'mediamarkt.svg', color: '#DF0000', group: 'electronics', countries: ['DE', 'NL', 'BE', 'ES', 'IT', 'CH', 'PL'], aliases: ['mediamarkt', 'media markt'], popular: true },
    { name: 'Coolblue', icon: 'coolblue.svg', color: '#0090E3', group: 'electronics', countries: ['NL', 'BE', 'DE'], aliases: ['coolblue'], popular: true },
    { name: 'Fnac', icon: 'fnac.svg', color: '#CA8A04', group: 'electronics', countries: ['FR', 'BE', 'ES', 'CH'], aliases: ['fnac'], popular: true },
    { name: 'Vanden Borre', icon: 'vanden-borre.svg', color: '#0284C7', group: 'electronics', countries: ['BE'], aliases: ['vanden borre', 'vandenborre'] },
    { name: 'Best Buy', icon: 'best-buy.svg', color: '#0046BE', group: 'electronics', countries: ['US', 'CA'], aliases: ['best buy', 'bestbuy'], popular: true },

    // Sports
    { name: 'Decathlon', icon: 'decathlon.svg', color: '#0082C3', group: 'sports', countries: ['BE', 'NL', 'FR', 'DE', 'GB', 'ES', 'IT', 'CH', 'PL', 'CA', 'AU', 'JP', 'GLOBAL'], aliases: ['decathlon'], popular: true },
    { name: 'Nike', icon: 'nike.svg', color: '#18181B', group: 'sports', countries: ['GLOBAL', 'US', 'GB', 'DE', 'FR', 'NL', 'BE', 'ES', 'IT', 'CH', 'PL', 'CA', 'AU', 'JP'], aliases: ['nike'], popular: true },
    { name: 'Adidas', icon: 'adidas.svg', color: '#18181B', group: 'sports', countries: ['GLOBAL', 'US', 'GB', 'DE', 'FR', 'NL', 'BE', 'ES', 'IT', 'JP', 'CA', 'AU'], aliases: ['adidas', 'adiclub'] },

    // Transport & Fuel
    { name: 'NMBS', icon: 'nmbs.svg', color: '#0066B3', group: 'transport', countries: ['BE'], aliases: ['nmbs', 'nmbs.be', 'sncb', 'sncb.be', 'nmbs-sncb'], popular: true },
    { name: 'Shell', icon: 'shell.svg', color: '#DD1D21', group: 'transport', countries: ['GLOBAL', 'NL', 'BE', 'DE', 'GB', 'FR', 'US', 'CA', 'AU', 'PL', 'CH', 'IT', 'ES'], aliases: ['shell', 'shell go+'] },
    { name: 'TotalEnergies', icon: 'totalenergies.svg', color: '#E11D48', group: 'transport', countries: ['FR', 'BE', 'NL', 'DE', 'ES', 'IT', 'PL', 'GLOBAL'], aliases: ['total', 'totalenergies', 'club total'] },

    // Other
    { name: 'LEGO', icon: 'lego.svg', color: '#D01012', group: 'other', countries: ['GLOBAL', 'US', 'GB', 'DE', 'FR', 'NL', 'BE', 'CA', 'AU', 'JP', 'ES', 'IT', 'CH', 'PL'], aliases: ['lego', 'lego insiders'] }
  ];

  function normalizeShopKey(name) {
    return String(name || '')
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  function normalizeGroup(rawGroup) {
    var g = String(rawGroup || '').trim().toLowerCase();
    return SHOP_GROUPS.indexOf(g) !== -1 ? g : 'other';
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

  function resolveShopGroup(shopName) {
    var match = resolveShopCatalogMatch(shopName);
    return match ? normalizeGroup(match.group) : 'other';
  }

  function detectBrowserCountry() {
    var langs = [];
    try {
      if (global.navigator) {
        if (Array.isArray(global.navigator.languages) && global.navigator.languages.length > 0) {
          langs = global.navigator.languages.slice();
        } else if (global.navigator.language) {
          langs = [global.navigator.language];
        }
      }
    } catch (_) {}

    var supportedCodes = SUPPORTED_COUNTRIES.map(function (c) { return c.code; });
    for (var i = 0; i < langs.length; i++) {
      var parts = String(langs[i] || '').split(/[-_]/);
      if (parts.length >= 2) {
        var region = parts[parts.length - 1].toUpperCase();
        if (supportedCodes.indexOf(region) !== -1 && region !== 'GLOBAL') {
          return region;
        }
      }
    }
    for (var j = 0; j < langs.length; j++) {
      var base = String(langs[j] || '').split(/[-_]/)[0].toLowerCase();
      if (base === 'nl') return 'NL';
      if (base === 'fr') return 'FR';
      if (base === 'de') return 'DE';
      if (base === 'es') return 'ES';
      if (base === 'it') return 'IT';
      if (base === 'pl') return 'PL';
      if (base === 'ja') return 'JP';
    }
    return 'GLOBAL';
  }

  function isStoreInCountry(entry, countryCode) {
    if (!countryCode || countryCode === 'GLOBAL') return true;
    return Array.isArray(entry.countries) && (
      entry.countries.indexOf(countryCode) !== -1 ||
      entry.countries.indexOf('GLOBAL') !== -1
    );
  }

  function isStoreSpecificToCountry(entry, countryCode) {
    if (!countryCode || countryCode === 'GLOBAL') return false;
    return Array.isArray(entry.countries) && entry.countries.indexOf(countryCode) !== -1;
  }

  function getQuickAddStores(countryCode, searchQuery) {
    var code = countryCode || 'GLOBAL';
    var q = normalizeShopKey(searchQuery);

    if (q) {
      var matches = SHOPS_CATALOG.filter(function (entry) {
        if (normalizeShopKey(entry.name).indexOf(q) !== -1) return true;
        if (normalizeShopKey(entry.group).indexOf(q) !== -1) return true;
        return entry.aliases.some(function (al) { return normalizeShopKey(al).indexOf(q) !== -1; });
      });

      return matches.sort(function (a, b) {
        var aLocal = isStoreSpecificToCountry(a, code) ? 1 : 0;
        var bLocal = isStoreSpecificToCountry(b, code) ? 1 : 0;
        if (aLocal !== bLocal) return bLocal - aLocal;
        var aPop = a.popular ? 1 : 0;
        var bPop = b.popular ? 1 : 0;
        if (aPop !== bPop) return bPop - aPop;
        return a.name.localeCompare(b.name);
      });
    }

    if (code === 'GLOBAL') {
      return SHOPS_CATALOG.filter(function (entry) {
        return Boolean(entry.popular) && (!Array.isArray(entry.countries) || entry.countries.indexOf('GLOBAL') !== -1);
      }).slice(0, 18);
    }

    var localList = SHOPS_CATALOG.filter(function (entry) {
      return Array.isArray(entry.countries) && entry.countries.indexOf(code) !== -1;
    });

    localList.sort(function (a, b) {
      var aExcl = a.countries.indexOf('GLOBAL') === -1 ? 1 : 0;
      var bExcl = b.countries.indexOf('GLOBAL') === -1 ? 1 : 0;
      if (aExcl !== bExcl) return bExcl - aExcl;
      var aPop = a.popular ? 1 : 0;
      var bPop = b.popular ? 1 : 0;
      if (aPop !== bPop) return bPop - aPop;
      return a.name.localeCompare(b.name);
    });

    if (localList.length >= 16) {
      return localList.slice(0, 18);
    }

    var seen = {};
    localList.forEach(function (s) { seen[s.name] = true; });
    SHOPS_CATALOG.forEach(function (entry) {
      if (localList.length >= 18) return;
      if (!seen[entry.name] && isStoreInCountry(entry, code) && entry.popular) {
        seen[entry.name] = true;
        localList.push(entry);
      }
    });

    return localList;
  }

  function normalizeCountryCode(rawCode) {
    var upper = String(rawCode || '').trim().toUpperCase();
    if (!upper) return '';
    for (var i = 0; i < SUPPORTED_COUNTRIES.length; i++) {
      if (SUPPORTED_COUNTRIES[i].code === upper) return upper;
    }
    return '';
  }

  function fetchCountryCodeFromUrl(url, isJson, timeoutMs) {
    return new Promise(function (resolve) {
      if (typeof global.fetch !== 'function') {
        resolve('');
        return;
      }
      var timer = null;
      var ctrl = typeof global.AbortController === 'function' ? new global.AbortController() : null;
      if (ctrl) {
        timer = global.setTimeout(function () {
          try { ctrl.abort(); } catch (_) {}
        }, timeoutMs || 3000);
      }
      var opts = { cache: 'no-store' };
      if (ctrl) opts.signal = ctrl.signal;

      global.fetch(url, opts)
        .then(function (res) {
          if (!res || !res.ok) return '';
          return isJson ? res.json() : res.text();
        })
        .then(function (payload) {
          if (timer) global.clearTimeout(timer);
          if (!payload) {
            resolve('');
            return;
          }
          var raw = isJson ? (payload.country || payload.country_code || '') : String(payload).trim();
          var cleaned = String(raw || '').trim().toUpperCase();
          if (/^[A-Z]{2}$/.test(cleaned)) {
            resolve(cleaned);
          } else {
            resolve('');
          }
        })
        .catch(function () {
          if (timer) global.clearTimeout(timer);
          resolve('');
        });
    });
  }

  function detectCountryByIP(timeoutMs) {
    var ms = timeoutMs || 3000;
    return fetchCountryCodeFromUrl('https://api.country.is/', true, ms)
      .then(function (iso2) {
        if (iso2) return iso2;
        return fetchCountryCodeFromUrl('https://ipapi.co/country/', false, ms);
      })
      .then(function (iso2) {
        if (!iso2) return '';
        var matched = normalizeCountryCode(iso2);
        return matched || 'GLOBAL';
      })
      .catch(function () {
        return '';
      });
  }

  global.CustomerCardCatalog = {
    CARD_COLORS: CARD_COLORS,
    SHOP_GROUPS: SHOP_GROUPS,
    SUPPORTED_COUNTRIES: SUPPORTED_COUNTRIES,
    SHOPS_CATALOG: SHOPS_CATALOG,
    normalizeShopKey: normalizeShopKey,
    normalizeGroup: normalizeGroup,
    normalizeCountryCode: normalizeCountryCode,
    resolveShopCatalogMatch: resolveShopCatalogMatch,
    resolveShopIconFilename: resolveShopIconFilename,
    pickShopColor: pickShopColor,
    resolveShopGroup: resolveShopGroup,
    detectBrowserCountry: detectBrowserCountry,
    detectCountryByIP: detectCountryByIP,
    getQuickAddStores: getQuickAddStores
  };
})(typeof window !== 'undefined' ? window : globalThis);
