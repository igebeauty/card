import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CreditCard,
  Plus,
  Search,
  Settings,
  X,
} from 'lucide-react';
import { AddEditShopModal } from './components/AddEditShopModal';
import { AdBanner } from './components/AdBanner';
import { CardPassModal } from './components/CardPassModal';
import { ScannerModal } from './components/ScannerModal';
import { SettingsModal } from './components/SettingsModal';
import { ShopCardTile } from './components/ShopCardTile';
import { ShopLogo } from './components/ShopLogo';
import { SHOPS_CATALOG } from './data/shopsCatalog';
import { formatMessage, TRANSLATIONS } from './i18n/translations';
import {
  createDefaultWalletState,
  loadWalletState,
  saveWalletState,
  uid,
  validateAndNormalizeWallet,
} from './lib/storage';
import {
  CodeFormat,
  FilterMode,
  ScanResult,
  ShopCard,
  SortMode,
  WalletLanguage,
  WalletState,
  WalletTheme,
} from './types/wallet';

interface AddEditModalState {
  open: boolean;
  editingShop: ShopCard | null;
  initialName: string;
  initialCardNumber: string;
  initialFormat: CodeFormat;
}

export default function App() {
  const [state, setState] = useState<WalletState>(() => loadWalletState());
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [sortMode, setSortMode] = useState<SortMode>(() => loadWalletState().settings.defaultSort);

  const [activePassId, setActivePassId] = useState<string | null>(null);
  const [addEditModal, setAddEditModal] = useState<AddEditModalState>({
    open: false,
    editingShop: null,
    initialName: '',
    initialCardNumber: '',
    initialFormat: 'qr',
  });
  const [scannerOpen, setScannerOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const scanPickCallbackRef = useRef<((val: string, fmt: CodeFormat) => void) | null>(null);

  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  const t = TRANSLATIONS[state.settings.language] || TRANSLATIONS.en;

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  // Persist wallet state
  useEffect(() => {
    saveWalletState(state);
  }, [state]);

  // Sync document language
  useEffect(() => {
    document.documentElement.lang = state.settings.language;
  }, [state.settings.language]);

  // Sync dark mode class on <html>
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const applyTheme = () => {
      const isDark =
        state.theme === 'dark' || (state.theme === 'system' && mq.matches);
      document.documentElement.classList.toggle('dark', isDark);
    };
    applyTheme();
    mq.addEventListener('change', applyTheme);
    return () => mq.removeEventListener('change', applyTheme);
  }, [state.theme]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const activePassShop = useMemo(
    () => state.shops.find((s) => s.id === activePassId) || null,
    [state.shops, activePassId]
  );

  const popularStores = useMemo(
    () => SHOPS_CATALOG.filter((s) => s.popular),
    []
  );

  const filteredAndSortedShops = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = state.shops.filter((shop) => {
      if (filterMode === 'favorites' && !shop.favorite) return false;

      if (q) {
        const hay = `${shop.name} ${shop.customerCard.number} ${shop.note}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortMode === 'custom') {
      return filtered;
    }

    return [...filtered].sort((a, b) => {
      // Keep favorites prioritized at top for recent / frequent / alpha unless filtering favorites only
      if (a.favorite !== b.favorite) {
        return a.favorite ? -1 : 1;
      }
      if (sortMode === 'frequent') {
        if (b.useCount !== a.useCount) return b.useCount - a.useCount;
        return (b.lastUsedAt || b.createdAt) - (a.lastUsedAt || a.createdAt);
      }
      if (sortMode === 'alpha') {
        return a.name.localeCompare(b.name);
      }
      // 'recent'
      return b.createdAt - a.createdAt;
    });
  }, [state.shops, filterMode, searchQuery, sortMode]);

  const canReorder =
    sortMode === 'custom' &&
    filterMode === 'all' &&
    searchQuery.trim() === '' &&
    state.shops.length > 1;

  const openAddModal = useCallback(
    (opts?: { name?: string; cardNumber?: string; format?: CodeFormat }) => {
      setAddEditModal({
        open: true,
        editingShop: null,
        initialName: opts?.name || '',
        initialCardNumber: opts?.cardNumber || '',
        initialFormat: opts?.format || 'qr',
      });
    },
    []
  );

  const openEditModal = useCallback((shop: ShopCard) => {
    setAddEditModal({
      open: true,
      editingShop: shop,
      initialName: shop.name,
      initialCardNumber: shop.customerCard.number,
      initialFormat: shop.customerCard.format,
    });
  }, []);

  const openPickerScanner = useCallback((onPicked: (val: string, fmt: CodeFormat) => void) => {
    scanPickCallbackRef.current = onPicked;
    setScannerOpen(true);
  }, []);

  const handleOpenPass = useCallback((shop: ShopCard) => {
    setState((prev) => ({
      ...prev,
      shops: prev.shops.map((s) =>
        s.id === shop.id
          ? { ...s, useCount: s.useCount + 1, lastUsedAt: Date.now() }
          : s
      ),
    }));
    setActivePassId(shop.id);
  }, []);

  const handleToggleFavorite = useCallback((shopId: string) => {
    setState((prev) => ({
      ...prev,
      shops: prev.shops.map((s) =>
        s.id === shopId ? { ...s, favorite: !s.favorite } : s
      ),
    }));
  }, []);

  const handleSaveShop = useCallback(
    (payload: {
      id?: string;
      name: string;
      icon: string;
      color: string;
      cardNumber: string;
      format: CodeFormat;
      note: string;
    }) => {
      if (payload.id) {
        setState((prev) => ({
          ...prev,
          shops: prev.shops.map((s) =>
            s.id === payload.id
              ? {
                  ...s,
                  name: payload.name,
                  icon: payload.icon,
                  color: payload.color,
                  note: payload.note,
                  customerCard: {
                    number: payload.cardNumber,
                    format: payload.format,
                  },
                }
              : s
          ),
        }));
        showToast(formatMessage(t.toasts.updatedShop, { name: payload.name }));
      } else {
        const now = Date.now();
        const newCard: ShopCard = {
          id: uid('shop'),
          name: payload.name,
          icon: payload.icon,
          color: payload.color,
          note: payload.note,
          favorite: false,
          createdAt: now,
          lastUsedAt: null,
          useCount: 0,
          customerCard: {
            number: payload.cardNumber,
            format: payload.format,
          },
        };
        setState((prev) => ({
          ...prev,
          shops: [newCard, ...prev.shops],
        }));
        showToast(formatMessage(t.toasts.addedShop, { name: payload.name }));
      }
      setAddEditModal((prev) => ({ ...prev, open: false }));
    },
    [showToast, t.toasts.addedShop, t.toasts.updatedShop]
  );

  const handleDeleteShop = useCallback(
    (shopId: string) => {
      const target = state.shops.find((s) => s.id === shopId);
      setState((prev) => ({
        ...prev,
        shops: prev.shops.filter((s) => s.id !== shopId),
      }));
      if (target) {
        showToast(formatMessage(t.toasts.deletedShop, { name: target.name }));
      }
    },
    [showToast, state.shops, t.toasts.deletedShop]
  );

  const handleDropShop = useCallback(
    (targetId: string) => {
      if (!draggedId || draggedId === targetId) return;
      setState((prev) => {
        const list = [...prev.shops];
        const fromIdx = list.findIndex((s) => s.id === draggedId);
        const toIdx = list.findIndex((s) => s.id === targetId);
        if (fromIdx === -1 || toIdx === -1) return prev;
        const [moved] = list.splice(fromIdx, 1);
        list.splice(toIdx, 0, moved);
        return { ...prev, shops: list };
      });
      setDraggedId(null);
      setDragOverId(null);
    },
    [draggedId]
  );

  const handleExportJson = useCallback(() => {
    const json = JSON.stringify(state, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `customercard-wallet-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(t.toasts.exportedWallet);
  }, [showToast, state, t.toasts.exportedWallet]);

  const handleImportJsonText = useCallback(
    (rawText: string) => {
      try {
        const parsed = JSON.parse(rawText);
        const normalized = validateAndNormalizeWallet(parsed);
        if (!normalized) {
          showToast(t.toasts.invalidImport);
          return;
        }
        setState(normalized);
        setSortMode(normalized.settings.defaultSort);
        showToast(
          formatMessage(t.toasts.importedWallet, { count: normalized.shops.length })
        );
      } catch {
        showToast(t.toasts.invalidImport);
      }
    },
    [showToast, t.toasts.importedWallet, t.toasts.invalidImport]
  );

  const handleResetWallet = useCallback(() => {
    const fresh = createDefaultWalletState();
    fresh.theme = state.theme;
    fresh.settings.language = state.settings.language;
    setState(fresh);
    setSearchQuery('');
    setFilterMode('all');
    setActivePassId(null);
    showToast(t.toasts.resetDone);
  }, [showToast, state.settings.language, state.theme, t.toasts.resetDone]);

  const handleShare = useCallback(async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: t.app.name,
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or share failed; fall back to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast(t.footer.shareCopied);
    } catch {
      showToast(t.footer.shareCopied);
    }
  }, [showToast, t.app.name, t.footer.shareCopied]);

  return (
    <div className="min-h-dvh flex flex-col bg-[#F5F5F4] dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100">
      {/* Top Bar — Brand + Add Shop + Settings Gear */}
      <header className="sticky top-0 z-30 h-14 sm:h-16 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-[#F5F5F4]/90 dark:bg-[#09090B]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Brand Icon */}
          <div className="flex items-center whitespace-nowrap shrink-0" aria-label={t.app.name}>
            <span className="w-8 h-8 rounded-xl bg-blue-600 dark:bg-white text-white dark:text-zinc-900 flex items-center justify-center shadow-xs">
              <CreditCard className="w-4.5 h-4.5" />
            </span>
          </div>

          {/* Menu Actions: + Add Shop & Settings Gear */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openAddModal()}
              className="min-h-[40px] px-3.5 sm:px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center gap-1.5 shadow-xs transition-all whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>{t.app.addShop}</span>
            </button>

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label={t.app.settings}
              title={t.app.settings}
              className="min-h-[40px] min-w-[40px] rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center justify-center transition-colors shrink-0"
            >
              <Settings className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-10 flex flex-col">
        <div className="flex-1 flex flex-col gap-6">

          {state.shops.length === 0 ? (
            /* Popular Store Quick-Add Blocks */
            <section className="flex flex-col gap-3.5">
              <h2 className="font-display font-bold text-base text-zinc-800 dark:text-zinc-200">
                {t.wallet.quickAddTitle}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
                {popularStores.map((store) => (
                  <button
                    key={store.name}
                    type="button"
                    onClick={() => openAddModal({ name: store.name })}
                    className="group flex flex-col rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-md overflow-hidden text-left transition-all"
                  >
                    <div
                      className="h-2 w-full"
                      style={{ backgroundColor: store.color }}
                    />
                    <div className="p-3.5 flex flex-col gap-2.5">
                      <div className="h-20 w-full rounded-xl bg-white border border-zinc-100 dark:border-zinc-800/70 flex items-center justify-center p-3 group-hover:scale-[1.02] transition-transform">
                        <ShopLogo
                          name={store.name}
                          icon={store.icon}
                          color={store.color}
                          size="lg"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-bold text-sm text-zinc-900 dark:text-zinc-100 truncate">
                          {store.name}
                        </span>
                        <Plus className="w-4 h-4 text-zinc-400 group-hover:text-blue-600 shrink-0 transition-colors" />
                      </div>
                    </div>
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => openAddModal()}
                  className="min-h-[152px] rounded-2xl border-2 border-dashed border-zinc-300/90 dark:border-zinc-700/80 hover:border-blue-500 dark:hover:border-blue-500 bg-white/50 dark:bg-zinc-900/40 hover:bg-white dark:hover:bg-zinc-900 flex flex-col items-center justify-center gap-2 p-4 text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all"
                >
                  <span className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                    <Plus className="w-5 h-5" />
                  </span>
                  <span className="font-display font-semibold text-xs sm:text-sm text-center">
                    {t.wallet.addAnotherCard}
                  </span>
                </button>
              </div>
            </section>
          ) : (
            /* Active Wallet Controls + Big Shop Logo Grid */
            <>
              <div className="flex flex-col gap-3">
                {/* Search */}
                <div className="relative w-full">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.wallet.searchPlaceholder}
                    aria-label={t.wallet.searchPlaceholder}
                    className="w-full h-11 pl-10 pr-10 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label={t.wallet.clearSearch}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] rounded-lg flex items-center justify-center text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Menu directly under search field: 2 buttons (All / Favorites) + sort filter on the right */}
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div
                    className="inline-flex items-center gap-1 p-1 rounded-xl bg-zinc-200/70 dark:bg-zinc-800/80"
                    role="group"
                  >
                    {(
                      [
                        { id: 'all', label: t.wallet.filterAll },
                        { id: 'favorites', label: t.wallet.filterFavorites },
                      ] as const
                    ).map((tab) => {
                      const active = filterMode === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setFilterMode(tab.id)}
                          className={`min-h-[36px] px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50 shadow-2xs'
                              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <select
                    value={sortMode}
                    onChange={(e) => setSortMode(e.target.value as SortMode)}
                    aria-label={t.settings.defaultSort}
                    className="h-10 px-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-blue-600"
                  >
                    <option value="recent">{t.wallet.sortRecent}</option>
                    <option value="frequent">{t.wallet.sortFrequent}</option>
                    <option value="alpha">{t.wallet.sortAlpha}</option>
                    <option value="custom">{t.wallet.sortCustom}</option>
                  </select>
                </div>
              </div>

              {filteredAndSortedShops.length === 0 ? (
                <div className="rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-10 text-center flex flex-col items-center gap-3">
                  <h2 className="font-display font-bold text-lg text-zinc-900 dark:text-zinc-100">
                    {t.wallet.noResultsTitle}
                  </h2>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm">
                    {t.wallet.noResultsDesc}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setFilterMode('all');
                    }}
                    className="mt-1 min-h-[42px] px-4 py-2 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-semibold hover:opacity-90 transition-opacity"
                  >
                    {t.wallet.resetFilters}
                  </button>
                </div>
              ) : (
                /* Big Home-Screen Loyalty Card Blocks */
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
                  {filteredAndSortedShops.map((shop) => (
                    <ShopCardTile
                      key={shop.id}
                      shop={shop}
                      t={t}
                      reorderable={canReorder}
                      isDragging={draggedId === shop.id}
                      isDragOver={dragOverId === shop.id && draggedId !== shop.id}
                      onOpen={handleOpenPass}
                      onToggleFavorite={handleToggleFavorite}
                      onDragStart={(id) => setDraggedId(id)}
                      onDragOver={(id) => setDragOverId(id)}
                      onDrop={handleDropShop}
                      onDragEnd={() => {
                        setDraggedId(null);
                        setDragOverId(null);
                      }}
                    />
                  ))}

                  {/* Add New Shop Card Tile */}
                  <button
                    type="button"
                    onClick={() => openAddModal()}
                    className="min-h-[214px] sm:min-h-[230px] rounded-2xl border-2 border-dashed border-zinc-300/90 dark:border-zinc-700/80 hover:border-blue-500 dark:hover:border-blue-500 bg-white/50 dark:bg-zinc-900/40 hover:bg-white dark:hover:bg-zinc-900 flex flex-col items-center justify-center gap-2.5 p-5 text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all"
                  >
                    <span className="w-11 h-11 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                      <Plus className="w-5 h-5" />
                    </span>
                    <span className="font-display font-semibold text-sm text-center">
                      {t.wallet.addAnotherCard}
                    </span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Golden Ratio 809×500 Advertisement Block */}
        <AdBanner label={t.footer.sponsored} />

        {/* Footer with 3 links: Share, Follow, GitHub */}
        <footer className="mt-8 pt-5 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-center gap-6 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
          <button
            type="button"
            onClick={handleShare}
            className="min-h-[40px] px-2 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            {t.footer.share}
          </button>
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] px-2 inline-flex items-center hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            {t.footer.follow}
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] px-2 inline-flex items-center hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            {t.footer.github}
          </a>
        </footer>
      </main>

      {/* Checkout Pass Modal */}
      {activePassShop && (
        <CardPassModal
          shop={activePassShop}
          t={t}
          onClose={() => setActivePassId(null)}
          onToggleFavorite={handleToggleFavorite}
          onEdit={openEditModal}
          onDelete={handleDeleteShop}
          onToast={showToast}
        />
      )}

      {/* Add / Edit Shop Modal */}
      {addEditModal.open && (
        <AddEditShopModal
          t={t}
          editingShop={addEditModal.editingShop}
          initialName={addEditModal.initialName}
          initialCardNumber={addEditModal.initialCardNumber}
          initialFormat={addEditModal.initialFormat}
          onClose={() => setAddEditModal((prev) => ({ ...prev, open: false }))}
          onSave={handleSaveShop}
          onRequestScan={openPickerScanner}
        />
      )}

      {/* QR / Barcode Scanner Modal (used by Scan button inside Add/Edit Customer Card) */}
      {scannerOpen && (
        <ScannerModal
          t={t}
          mode="pick"
          onClose={() => {
            scanPickCallbackRef.current = null;
            setScannerOpen(false);
          }}
          onScanComplete={(result: ScanResult) => {
            showToast(formatMessage(t.toasts.scanned, { type: result.label }));
            if (scanPickCallbackRef.current) {
              scanPickCallbackRef.current(result.value, result.format);
              scanPickCallbackRef.current = null;
            }
          }}
          onToast={showToast}
        />
      )}

      {/* Settings Modal */}
      {settingsOpen && (
        <SettingsModal
          state={state}
          t={t}
          onClose={() => setSettingsOpen(false)}
          onSetTheme={(theme: WalletTheme) =>
            setState((prev) => ({ ...prev, theme }))
          }
          onSetLanguage={(language: WalletLanguage) =>
            setState((prev) => ({
              ...prev,
              settings: { ...prev.settings, language },
            }))
          }
          onSetDefaultSort={(defaultSort: SortMode) => {
            setSortMode(defaultSort);
            setState((prev) => ({
              ...prev,
              settings: { ...prev.settings, defaultSort },
            }));
          }}
          onExportJson={handleExportJson}
          onImportJsonText={handleImportJsonText}
          onResetWallet={handleResetWallet}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-semibold shadow-lg pointer-events-none whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
