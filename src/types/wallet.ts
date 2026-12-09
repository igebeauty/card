export type CodeFormat =
  | 'auto'
  | 'qr'
  | 'barcode'
  | 'ean13'
  | 'ean8'
  | 'upca'
  | 'code128'
  | 'code39'
  | 'itf';

export type CodeKind = 'qr' | 'barcode';

export type WalletTheme = 'light' | 'dark' | 'system';

export type WalletLanguage = 'en' | 'nl' | 'es' | 'fr';

export type SortMode = 'recent' | 'frequent' | 'alpha' | 'custom';

export type FilterMode = 'all' | 'favorites';

export type AppView = 'wallet' | 'generator';

export interface CustomerCardData {
  number: string;
  format: CodeFormat;
}

export interface ShopCard {
  id: string;
  name: string;
  icon: string;
  color: string;
  customerCard: CustomerCardData;
  note: string;
  favorite: boolean;
  useCount: number;
  lastUsedAt: number | null;
  createdAt: number;
}

export interface WalletSettings {
  language: WalletLanguage;
  defaultSort: SortMode;
  adSource: string;
}

export interface WalletState {
  version: number;
  theme: WalletTheme;
  settings: WalletSettings;
  shops: ShopCard[];
}

export interface DetectedFormatInfo {
  format: CodeFormat;
  kind: CodeKind;
  label: string;
}

export interface ScanResult {
  value: string;
  format: CodeFormat;
  kind: CodeKind;
  label: string;
}

export interface ShopCatalogEntry {
  name: string;
  icon: string;
  color: string;
  aliases: string[];
  popular?: boolean;
}

declare global {
  interface Window {
    ListedGenerator?: {
      detectFormat: (value: string, explicitFormat?: string) => DetectedFormatInfo;
      formatLabel: (format: string) => string;
      isValidEAN13: (str: string) => boolean;
      isValidEAN8: (str: string) => boolean;
      isValidUPCA: (str: string) => boolean;
      encodeQRMatrix: (text: string) => Int8Array[];
      render: (
        container: HTMLElement,
        value: string,
        explicitFormat?: string
      ) => DetectedFormatInfo | null;
    };
    ListedScanner?: {
      open: (options?: {
        t?: (key: string, vars?: Record<string, string | number>) => string;
        onScan?: (result: ScanResult) => void;
      }) => void;
      close: () => void;
      decodeCanvas: (canvas: HTMLCanvasElement) => Promise<ScanResult | null>;
      decodeImageData: (imageData: ImageData) => Promise<ScanResult | null>;
      classifyFormat: (rawFormat: string) => { format: CodeFormat; kind: CodeKind; label: string } | null;
    };
  }
}
