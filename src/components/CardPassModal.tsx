import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Pencil,
  Star,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import { formatMessage, TranslationTree } from '../i18n/translations';
import { downloadSvgFromContainer } from '../lib/codes';
import { CodeFormat, ShopCard } from '../types/wallet';
import { CodeDisplay } from './CodeDisplay';
import { ShopLogo } from './ShopLogo';

interface CardPassModalProps {
  shop: ShopCard;
  t: TranslationTree;
  onClose: () => void;
  onToggleFavorite: (shopId: string) => void;
  onEdit: (shop: ShopCard) => void;
  onDelete: (shopId: string) => void;
  onToast: (message: string) => void;
}

export function CardPassModal({
  shop,
  t,
  onClose,
  onToggleFavorite,
  onEdit,
  onDelete,
  onToast,
}: CardPassModalProps) {
  const [brightMode, setBrightMode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const codeContainerRef = useRef<HTMLDivElement | null>(null);

  const cardNum = shop.customerCard.number;
  const activeFormat: CodeFormat =
    shop.customerCard.format && shop.customerCard.format !== 'auto'
      ? shop.customerCard.format
      : 'qr';

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleCopy = async () => {
    if (!cardNum) return;
    try {
      await navigator.clipboard.writeText(cardNum);
      setCopied(true);
      onToast(t.toasts.copiedNumber);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onToast(t.toasts.copiedNumber);
    }
  };

  const handleDownloadSvg = () => {
    if (!codeContainerRef.current) return;
    const safeName = shop.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'loyalty-card';
    if (downloadSvgFromContainer(codeContainerRef.current, safeName)) {
      onToast(formatMessage(t.toasts.downloadedCode, { format: 'SVG' }));
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-colors duration-200 ${
        brightMode ? 'bg-white' : 'bg-black/60 backdrop-blur-xs'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={shop.name}
      onClick={(e) => {
        if (e.target === e.currentTarget && !brightMode) onClose();
      }}
    >
      <div
        className={`w-full max-w-md rounded-3xl overflow-hidden transition-all duration-200 ${
          brightMode
            ? 'bg-white text-zinc-900 border border-zinc-200 shadow-none'
            : 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800 shadow-2xl'
        }`}
      >
        {/* Brand Pass Header */}
        <div
          className="px-5 pt-5 pb-4 text-white flex items-center justify-between gap-3"
          style={{ backgroundColor: shop.color || '#2563EB' }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-12 w-16 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0 shadow-xs">
              <ShopLogo name={shop.name} icon={shop.icon} color={shop.color} size="sm" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display font-bold text-lg leading-tight truncate text-white">
                {shop.name}
              </h2>
              <p className="text-xs text-white/85 truncate mt-0.5">
                {shop.note || formatMessage(t.pass.usedTimes, { count: shop.useCount })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFavorite(shop.id)}
              aria-label={t.wallet.favoriteToggle}
              aria-pressed={shop.favorite}
              className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center bg-black/15 hover:bg-black/25 text-white transition-colors"
            >
              <Star className={`w-4.5 h-4.5 ${shop.favorite ? 'fill-amber-300 text-amber-300' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.pass.cancel}
              className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center bg-black/15 hover:bg-black/25 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Pass Body */}
        <div className="p-5 flex flex-col gap-4">
          {cardNum ? (
            <>
              {/* High-Contrast Scannable Code Stage */}
              <CodeDisplay
                value={cardNum}
                format={activeFormat}
                containerRefCallback={(el) => {
                  codeContainerRef.current = el;
                }}
              />

              {/* Card Number + Copy */}
              <div
                className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border ${
                  brightMode
                    ? 'bg-zinc-50 border-zinc-200'
                    : 'bg-zinc-50 dark:bg-zinc-950/60 border-zinc-200/80 dark:border-zinc-800'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    {t.pass.cardNumber}
                  </div>
                  <div className="font-mono tabular-nums font-semibold text-base tracking-wider truncate mt-0.5">
                    {cardNum}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 hover:opacity-90 active:scale-95 transition-all whitespace-nowrap"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? t.pass.copied : t.pass.copyNumber}</span>
                </button>
              </div>

              {/* Checkout Brightness Control */}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setBrightMode((b) => !b)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors whitespace-nowrap ${
                    brightMode
                      ? 'bg-amber-50 border-amber-300 text-amber-900'
                      : 'bg-zinc-50 dark:bg-zinc-800/80 border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>{brightMode ? t.pass.exitBrightMode : t.pass.brightMode}</span>
                </button>
              </div>
            </>
          ) : (
            <div className="py-8 px-4 rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 text-center flex flex-col items-center gap-3">
              <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xs">{t.pass.noCodeYet}</p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEdit(shop);
                }}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
              >
                {t.pass.addCodeNow}
              </button>
            </div>
          )}

          {/* Delete Confirmation or Footer Actions */}
          {confirmDelete ? (
            <div className="p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 flex flex-col gap-3">
              <div>
                <div className="text-sm font-semibold text-red-900 dark:text-red-200">
                  {formatMessage(t.pass.deleteConfirmTitle, { shop: shop.name })}
                </div>
                <p className="text-xs text-red-700 dark:text-red-300 mt-0.5">
                  {formatMessage(t.pass.deleteConfirmMsg, { shop: shop.name })}
                </p>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700"
                >
                  {t.pass.cancel}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onDelete(shop.id);
                    onClose();
                  }}
                  className="min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold bg-red-600 hover:bg-red-700 text-white"
                >
                  {t.pass.confirmDelete}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center gap-1.5">
                {cardNum && (
                  <button
                    type="button"
                    onClick={handleDownloadSvg}
                    className="min-h-[42px] px-3 py-2 rounded-xl text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t.pass.downloadSvg}</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  aria-label={t.pass.deleteCard}
                  className="min-h-[42px] px-3 py-2 rounded-xl text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t.pass.deleteCard}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onEdit(shop);
                  }}
                  className="min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>{t.pass.editCard}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
