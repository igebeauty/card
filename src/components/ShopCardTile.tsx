import { Barcode, GripVertical, QrCode, Star } from 'lucide-react';
import { TranslationTree } from '../i18n/translations';
import { detectCodeFormat, maskCardNumber } from '../lib/codes';
import { ShopCard } from '../types/wallet';
import { ShopLogo } from './ShopLogo';

interface ShopCardTileProps {
  shop: ShopCard;
  t: TranslationTree;
  reorderable: boolean;
  isDragging?: boolean;
  isDragOver?: boolean;
  onOpen: (shop: ShopCard) => void;
  onToggleFavorite: (shopId: string) => void;
  onDragStart?: (shopId: string) => void;
  onDragOver?: (shopId: string) => void;
  onDrop?: (shopId: string) => void;
  onDragEnd?: () => void;
}

export function ShopCardTile({
  shop,
  t,
  reorderable,
  isDragging = false,
  isDragOver = false,
  onOpen,
  onToggleFavorite,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
}: ShopCardTileProps) {
  const hasNumber = Boolean(shop.customerCard.number);
  const formatInfo = hasNumber
    ? detectCodeFormat(shop.customerCard.number, shop.customerCard.format)
    : null;

  return (
    <div
      draggable={reorderable}
      onDragStart={() => reorderable && onDragStart?.(shop.id)}
      onDragOver={(e) => {
        if (!reorderable) return;
        e.preventDefault();
        onDragOver?.(shop.id);
      }}
      onDrop={(e) => {
        if (!reorderable) return;
        e.preventDefault();
        onDrop?.(shop.id);
      }}
      onDragEnd={() => reorderable && onDragEnd?.()}
      className={`group relative flex flex-col rounded-2xl bg-white dark:bg-zinc-900 border transition-all duration-150 overflow-hidden select-none ${
        isDragOver
          ? 'border-blue-600 ring-2 ring-blue-500/30 scale-[1.01]'
          : 'border-zinc-200/90 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-md'
      } ${isDragging ? 'opacity-45 scale-[0.98]' : ''}`}
    >
      {/* Top Brand Color Accent Band */}
      <div
        className="h-2.5 w-full shrink-0"
        style={{ backgroundColor: shop.color || '#2563EB' }}
        aria-hidden="true"
      />

      {/* Favorite & Optional Drag Handle Overlay Controls */}
      <div className="absolute top-3.5 right-1.5 z-10 flex items-center gap-0.5">
        {reorderable && (
          <span
            className="min-h-[40px] min-w-[32px] flex items-center justify-center text-zinc-400 dark:text-zinc-500 cursor-grab active:cursor-grabbing"
            title={t.wallet.sortCustom}
            aria-hidden="true"
          >
            <GripVertical className="w-4 h-4" />
          </span>
        )}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(shop.id);
          }}
          aria-label={t.wallet.favoriteToggle}
          aria-pressed={shop.favorite}
          className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl transition-colors ${
            shop.favorite
              ? 'text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/40'
              : 'text-zinc-300 dark:text-zinc-600 hover:text-zinc-500 dark:hover:text-zinc-400 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/70'
          }`}
        >
          <Star className={`w-4.5 h-4.5 ${shop.favorite ? 'fill-amber-400' : ''}`} />
        </button>
      </div>

      {/* Main Clickable Card Surface */}
      <button
        type="button"
        onClick={() => onOpen(shop)}
        className="flex flex-col flex-1 text-left focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:-outline-offset-2"
      >
        {/* Prominent Shop Logo Block */}
        <div className="px-4 pt-4 pb-3">
          <div className="h-28 sm:h-32 w-full rounded-xl bg-white border border-zinc-100 dark:border-zinc-800/80 flex items-center justify-center p-4 shadow-2xs group-hover:scale-[1.015] transition-transform duration-150">
            <ShopLogo name={shop.name} icon={shop.icon} color={shop.color} size="xl" />
          </div>
        </div>

        {/* Shop Title & Unboxed Card Metadata */}
        <div className="px-4 pb-4 pt-1 flex flex-col gap-1 mt-auto">
          <h3 className="font-display font-bold text-base text-zinc-900 dark:text-zinc-50 truncate pr-2">
            {shop.name}
          </h3>

          <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 min-w-0">
            {hasNumber && formatInfo ? (
              <>
                {formatInfo.kind === 'qr' ? (
                  <QrCode className="w-3.5 h-3.5 shrink-0 text-zinc-400 dark:text-zinc-500" aria-hidden="true" />
                ) : (
                  <Barcode className="w-3.5 h-3.5 shrink-0 text-zinc-400 dark:text-zinc-500" aria-hidden="true" />
                )}
                <span className="truncate">
                  {formatInfo.kind === 'qr' ? 'QR' : formatInfo.format.toUpperCase()}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums truncate text-zinc-600 dark:text-zinc-300">
                  {maskCardNumber(shop.customerCard.number)}
                </span>
              </>
            ) : (
              <span className="truncate text-zinc-400 dark:text-zinc-500">
                {t.wallet.noCardNumber}
              </span>
            )}
          </div>
        </div>
      </button>
    </div>
  );
}
