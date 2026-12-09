import { useEffect, useMemo, useState } from 'react';
import { Barcode, Check, QrCode, ScanLine, X } from 'lucide-react';
import {
  CARD_COLORS,
  pickShopColor,
  resolveShopCatalogMatch,
  resolveShopIconFilename,
  SHOPS_CATALOG,
} from '../data/shopsCatalog';
import { TranslationTree } from '../i18n/translations';
import { detectCodeFormat } from '../lib/codes';
import { CodeFormat, DetectedFormatInfo, ShopCard } from '../types/wallet';

interface AddEditShopModalProps {
  t: TranslationTree;
  editingShop?: ShopCard | null;
  initialName?: string;
  initialCardNumber?: string;
  initialFormat?: CodeFormat;
  onClose: () => void;
  onSave: (payload: {
    id?: string;
    name: string;
    icon: string;
    color: string;
    cardNumber: string;
    format: CodeFormat;
    note: string;
  }) => void;
  onRequestScan: (onPicked: (val: string, fmt: CodeFormat) => void) => void;
}

const BARCODE_FORMATS: { value: CodeFormat; label: string }[] = [
  { value: 'barcode', label: 'Auto' },
  { value: 'code128', label: 'Code 128' },
  { value: 'ean13', label: 'EAN-13' },
  { value: 'ean8', label: 'EAN-8' },
  { value: 'upca', label: 'UPC-A' },
  { value: 'code39', label: 'Code 39' },
  { value: 'itf', label: 'ITF' },
];

export function AddEditShopModal({
  t,
  editingShop,
  initialName = '',
  initialCardNumber = '',
  initialFormat = 'qr',
  onClose,
  onSave,
  onRequestScan,
}: AddEditShopModalProps) {
  const isEditing = Boolean(editingShop);

  const [name, setName] = useState(editingShop ? editingShop.name : initialName);
  const [icon, setIcon] = useState(
    editingShop
      ? editingShop.icon
      : initialName
      ? resolveShopIconFilename(initialName)
      : ''
  );
  const [color, setColor] = useState(
    editingShop
      ? editingShop.color
      : initialName
      ? pickShopColor(initialName)
      : '#2563EB'
  );
  const [colorManuallyPicked, setColorManuallyPicked] = useState(Boolean(editingShop));
  const [cardNumber, setCardNumber] = useState(
    editingShop ? editingShop.customerCard.number : initialCardNumber
  );
  const [format, setFormat] = useState<CodeFormat>(
    editingShop
      ? editingShop.customerCard.format === 'auto'
        ? 'qr'
        : editingShop.customerCard.format
      : initialFormat === 'auto'
      ? 'qr'
      : initialFormat
  );
  const [note, setNote] = useState(editingShop ? editingShop.note : '');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const catalogMatch = useMemo(() => resolveShopCatalogMatch(name), [name]);

  const handleNameChange = (val: string) => {
    setName(val);
    const match = resolveShopCatalogMatch(val);
    if (match) {
      setIcon(match.icon);
      if (!colorManuallyPicked) setColor(match.color);
    } else {
      setIcon(resolveShopIconFilename(val));
      if (!colorManuallyPicked && val.trim()) {
        setColor(pickShopColor(val));
      }
    }
  };

  const filteredStores = useMemo(() => {
    const q = name.trim().toLowerCase();
    if (!q) return SHOPS_CATALOG;
    return SHOPS_CATALOG.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.aliases.some((a) => a.toLowerCase().includes(q))
    );
  }, [name]);

  const formatInfo = useMemo<DetectedFormatInfo>(() => {
    if (!cardNumber.trim()) {
      const isBarcode = format !== 'qr';
      return {
        format: isBarcode ? format : 'qr',
        kind: isBarcode ? 'barcode' : 'qr',
        label: isBarcode ? 'Barcode' : 'QR Code',
      };
    }
    return detectCodeFormat(cardNumber, format);
  }, [cardNumber, format]);

  const isQr = formatInfo.kind === 'qr';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) return;
    onSave({
      id: editingShop?.id,
      name: cleanName.slice(0, 60),
      icon,
      color,
      cardNumber: cardNumber.trim().slice(0, 128),
      format: cardNumber.trim() ? formatInfo.format : 'auto',
      note: note.trim().slice(0, 160),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={isEditing ? t.shopModal.editTitle : t.shopModal.addTitle}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl max-h-[90dvh] rounded-3xl bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 py-3 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between shrink-0">
          <h2 className="font-display font-bold text-base sm:text-lg">
            {isEditing ? t.shopModal.editTitle : t.shopModal.addTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.shopModal.cancelBtn}
            className="min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form id="shop-card-form" onSubmit={handleSubmit} className="px-5 pt-3.5 pb-4 overflow-y-auto flex flex-col gap-3.5">
          {/* Shop Name Input (also filters supported stores below) */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="shop-name-input" className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {t.shopModal.shopNameLabel}
            </label>
            <div className="relative">
              <input
                id="shop-name-input"
                type="text"
                required
                maxLength={60}
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder={t.shopModal.shopNamePlaceholder}
                autoFocus
                className="w-full h-11 pl-3.5 pr-10 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20"
              />
              {name && (
                <button
                  type="button"
                  onClick={() => handleNameChange('')}
                  aria-label={t.wallet.clearSearch}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] rounded-lg flex items-center justify-center text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Card Number + Inline Scan Button (Right under Shop Name) */}
          <div className="flex flex-col gap-2">
            <label htmlFor="shop-card-num" className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {t.shopModal.cardNumberLabel}
            </label>
            <div className="flex items-stretch gap-2">
              <input
                id="shop-card-num"
                type="text"
                maxLength={128}
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                placeholder={t.shopModal.cardNumberPlaceholder}
                className="flex-1 min-w-0 h-11 px-3.5 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-700 font-mono text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20"
              />
              <button
                type="button"
                onClick={() =>
                  onRequestScan((scannedValue, scannedFormat) => {
                    setCardNumber(scannedValue);
                    setFormat(scannedFormat);
                  })
                }
                className="min-h-[44px] px-3 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 hover:opacity-90 active:scale-95 transition-all whitespace-nowrap"
              >
                <ScanLine className="w-4 h-4" />
                <span>{t.shopModal.scanBtn}</span>
              </button>
            </div>

            {/* Code Format Segmented Control */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
              <div className="inline-flex p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800" role="group">
                <button
                  type="button"
                  onClick={() => setFormat('qr')}
                  className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                    isQr
                      ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50 shadow-2xs'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>{t.shopModal.formatQr}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormat('barcode')}
                  className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                    !isQr
                      ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50 shadow-2xs'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  <Barcode className="w-3.5 h-3.5" />
                  <span>{t.shopModal.formatBarcode}</span>
                </button>
              </div>

              {!isQr && (
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value as CodeFormat)}
                  aria-label={t.shopModal.barcodeSymbology}
                  className="h-9 px-2.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-blue-600"
                >
                  {BARCODE_FORMATS.map((f) => (
                    <option key={f.value} value={f.value}>
                      {f.label === 'Auto' ? t.shopModal.formatAuto : f.label}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>

          {/* Supported Store Logo Picker (filtered by Shop Name input) */}
          {filteredStores.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                {t.shopModal.pickStoreLogo}
              </span>

              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-40 overflow-y-auto p-1.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/50 border border-zinc-200/80 dark:border-zinc-800">
                {filteredStores.map((store) => {
                  const selected = catalogMatch?.name === store.name;
                  return (
                    <button
                      key={store.name}
                      type="button"
                      onClick={() => {
                        setName(store.name);
                        setIcon(store.icon);
                        setColor(store.color);
                        setColorManuallyPicked(false);
                      }}
                      className={`flex flex-col items-center gap-1 p-2 rounded-xl border text-center transition-all ${
                        selected
                          ? 'bg-white dark:bg-zinc-800 border-blue-600 ring-2 ring-blue-500/20'
                          : 'bg-white dark:bg-zinc-900 border-zinc-200/70 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                      }`}
                    >
                      <div className="h-8 w-full rounded-lg bg-white flex items-center justify-center p-1">
                        <img
                          src={`./img/${store.icon}`}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <span className="text-[11px] font-medium text-zinc-700 dark:text-zinc-200 truncate w-full">
                        {store.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Card Color Swatches */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {t.shopModal.cardColorLabel}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {CARD_COLORS.map((c) => {
                const active = color.toLowerCase() === c.hex.toLowerCase();
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setColor(c.hex);
                      setColorManuallyPicked(true);
                    }}
                    title={c.name}
                    aria-label={c.name}
                    aria-pressed={active}
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform ${
                      active ? 'scale-110 ring-2 ring-offset-2 ring-zinc-900 dark:ring-white dark:ring-offset-zinc-900' : 'hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  >
                    {active && <Check className="w-3.5 h-3.5 text-white" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Note */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="shop-note-input" className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {t.shopModal.noteLabel}
            </label>
            <input
              id="shop-note-input"
              type="text"
              maxLength={160}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t.shopModal.notePlaceholder}
              className="w-full h-10 px-3.5 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </form>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-end gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
          >
            {t.shopModal.cancelBtn}
          </button>
          <button
            type="submit"
            form="shop-card-form"
            disabled={!name.trim()}
            className="min-h-[44px] px-5 py-2 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-700 disabled:opacity-45 text-white transition-colors"
          >
            {isEditing ? t.shopModal.saveBtn : t.shopModal.createBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
