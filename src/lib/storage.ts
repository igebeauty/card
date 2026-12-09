import { pickShopColor, resolveShopIconFilename } from '../data/shopsCatalog';
import { CodeFormat, ShopCard, SortMode, WalletLanguage, WalletState, WalletTheme } from '../types/wallet';

const STORAGE_KEY = 'listed_wallet_v1';
const LEGACY_STORAGE_KEY = 'listed_shopping_app_v2';
const DATA_VERSION = 1;

const VALID_FORMATS: CodeFormat[] = [
  'auto',
  'qr',
  'barcode',
  'ean13',
  'ean8',
  'upca',
  'code128',
  'code39',
  'itf',
];

export function uid(prefix = 'card'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function createDefaultWalletState(): WalletState {
  return {
    version: DATA_VERSION,
    theme: 'system',
    settings: {
      language: 'en',
      defaultSort: 'recent',
      adSource: './ad/ad.html',
    },
    shops: [],
  };
}

function sanitizeCardFormat(fmt: unknown): CodeFormat {
  if (typeof fmt === 'string' && VALID_FORMATS.includes(fmt as CodeFormat)) {
    return fmt as CodeFormat;
  }
  return 'auto';
}

export function sanitizeShopCard(raw: unknown): ShopCard | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  if (typeof obj.name !== 'string') return null;
  const name = obj.name.trim().slice(0, 60);
  if (!name) return null;

  let cardNumber = '';
  let cardFormat: CodeFormat = 'auto';

  const cardObj = obj.customerCard;
  if (typeof cardObj === 'string') {
    cardNumber = cardObj.trim().slice(0, 128);
  } else if (cardObj && typeof cardObj === 'object') {
    const c = cardObj as Record<string, unknown>;
    cardNumber = typeof c.number === 'string' ? c.number.trim().slice(0, 128) : '';
    cardFormat = sanitizeCardFormat(c.format);
  } else if (typeof obj.customerCardNumber === 'string') {
    cardNumber = obj.customerCardNumber.trim().slice(0, 128);
  }

  const icon =
    typeof obj.icon === 'string' && obj.icon.trim()
      ? obj.icon.trim()
      : resolveShopIconFilename(name);

  const color =
    typeof obj.color === 'string' && /^#[0-9a-fA-F]{6}$/.test(obj.color.trim())
      ? obj.color.trim()
      : pickShopColor(name);

  return {
    id: typeof obj.id === 'string' && obj.id ? obj.id : uid('shop'),
    name,
    icon,
    color,
    customerCard: {
      number: cardNumber,
      format: cardNumber ? cardFormat : 'auto',
    },
    note: typeof obj.note === 'string' ? obj.note.trim().slice(0, 160) : '',
    favorite: Boolean(obj.favorite),
    useCount: typeof obj.useCount === 'number' && Number.isFinite(obj.useCount) ? Math.max(0, obj.useCount) : 0,
    lastUsedAt:
      typeof obj.lastUsedAt === 'number' && Number.isFinite(obj.lastUsedAt) ? obj.lastUsedAt : null,
    createdAt:
      typeof obj.createdAt === 'number' && Number.isFinite(obj.createdAt) ? obj.createdAt : Date.now(),
  };
}

export function validateAndNormalizeWallet(raw: unknown): WalletState {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Wallet data must be a JSON object.');
  }
  const obj = raw as Record<string, unknown>;
  if (!Array.isArray(obj.shops)) {
    throw new Error('Missing "shops" list in wallet data.');
  }

  const shops = obj.shops.map(sanitizeShopCard).filter((s): s is ShopCard => s !== null);
  const theme: WalletTheme =
    obj.theme === 'light' || obj.theme === 'dark' || obj.theme === 'system' ? obj.theme : 'system';

  const rawSettings = (obj.settings && typeof obj.settings === 'object'
    ? obj.settings
    : {}) as Record<string, unknown>;

  const lang: WalletLanguage =
    rawSettings.language === 'en' ||
    rawSettings.language === 'nl' ||
    rawSettings.language === 'es' ||
    rawSettings.language === 'fr'
      ? rawSettings.language
      : 'en';

  const sort: SortMode =
    rawSettings.defaultSort === 'recent' ||
    rawSettings.defaultSort === 'frequent' ||
    rawSettings.defaultSort === 'alpha' ||
    rawSettings.defaultSort === 'custom'
      ? rawSettings.defaultSort
      : 'recent';

  const adSource =
    typeof rawSettings.adSource === 'string' && rawSettings.adSource.trim()
      ? rawSettings.adSource.trim().slice(0, 1000)
      : './ad/ad.html';

  return {
    version: DATA_VERSION,
    theme,
    settings: {
      language: lang,
      defaultSort: sort,
      adSource,
    },
    shops,
  };
}

export function loadWalletState(): WalletState {
  try {
    const rawStr = localStorage.getItem(STORAGE_KEY);
    if (rawStr) {
      return validateAndNormalizeWallet(JSON.parse(rawStr));
    }

    // Migrate shops & customer cards from legacy shopping-list storage if present
    const legacyStr = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyStr) {
      const migrated = validateAndNormalizeWallet(JSON.parse(legacyStr));
      saveWalletState(migrated);
      return migrated;
    }
  } catch (err) {
    console.warn('Could not load saved wallet data, starting fresh:', err);
  }
  return createDefaultWalletState();
}

export function saveWalletState(state: WalletState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Failed to save wallet to localStorage:', err);
  }
}
