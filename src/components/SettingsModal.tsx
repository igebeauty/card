import { useEffect, useRef, useState } from 'react';
import {
  ClipboardPaste,
  Download,
  Monitor,
  Moon,
  Sun,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { SUPPORTED_LANGUAGES, TranslationTree } from '../i18n/translations';
import { SortMode, WalletLanguage, WalletState, WalletTheme } from '../types/wallet';

interface SettingsModalProps {
  state: WalletState;
  t: TranslationTree;
  onClose: () => void;
  onSetTheme: (theme: WalletTheme) => void;
  onSetLanguage: (lang: WalletLanguage) => void;
  onSetDefaultSort: (sort: SortMode) => void;
  onExportJson: () => void;
  onImportJsonText: (jsonText: string) => void;
  onResetWallet: () => void;
}

export function SettingsModal({
  state,
  t,
  onClose,
  onSetTheme,
  onSetLanguage,
  onSetDefaultSort,
  onExportJson,
  onImportJsonText,
  onResetWallet,
}: SettingsModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [showPasteBox, setShowPasteBox] = useState(false);
  const [pasteText, setPasteText] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t.settings.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md max-h-[88dvh] rounded-3xl bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800 shadow-2xl flex flex-col overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
          <h2 className="font-display font-bold text-lg">{t.settings.title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.settings.close}
            className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto flex flex-col gap-6">
          {/* Theme */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              {t.settings.appearance}
            </span>
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800">
              {(
                [
                  { id: 'light', label: t.settings.themeLight, Icon: Sun },
                  { id: 'dark', label: t.settings.themeDark, Icon: Moon },
                  { id: 'system', label: t.settings.themeSystem, Icon: Monitor },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = state.theme === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSetTheme(id)}
                    className={`min-h-[38px] px-2.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50 shadow-2xs'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Language & Default Sort */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  {t.settings.language}
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                  {t.settings.languageDesc}
                </div>
              </div>
              <select
                value={state.settings.language}
                onChange={(e) => onSetLanguage(e.target.value as WalletLanguage)}
                aria-label={t.settings.language}
                className="h-10 px-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-900 dark:text-zinc-100"
              >
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  {t.settings.defaultSort}
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                  {t.settings.defaultSortDesc}
                </div>
              </div>
              <select
                value={state.settings.defaultSort}
                onChange={(e) => onSetDefaultSort(e.target.value as SortMode)}
                aria-label={t.settings.defaultSort}
                className="h-10 px-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-900 dark:text-zinc-100"
              >
                <option value="recent">{t.wallet.sortRecent}</option>
                <option value="frequent">{t.wallet.sortFrequent}</option>
                <option value="alpha">{t.wallet.sortAlpha}</option>
                <option value="custom">{t.wallet.sortCustom}</option>
              </select>
            </div>
          </div>

          {/* Backup & Restore */}
          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              {t.settings.backupTitle}
            </span>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = '';
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                  onImportJsonText(String(reader.result || ''));
                };
                reader.readAsText(file);
              }}
            />

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onExportJson}
                className="min-h-[42px] px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t.settings.exportJson}</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[42px] px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{t.settings.importJson}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowPasteBox((v) => !v)}
                className="min-h-[42px] px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <ClipboardPaste className="w-3.5 h-3.5" />
                <span>{t.settings.pasteJson}</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="min-h-[42px] px-3 py-2 rounded-xl bg-red-50 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-950/70 text-red-600 dark:text-red-400 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{t.settings.resetData}</span>
              </button>
            </div>

            {showPasteBox && (
              <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex flex-col gap-2">
                <textarea
                  rows={4}
                  value={pasteText}
                  onChange={(e) => setPasteText(e.target.value)}
                  placeholder={t.settings.pasteModalPlaceholder}
                  className="w-full p-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 font-mono text-xs focus:outline-none focus:border-blue-600"
                />
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      if (!pasteText.trim()) return;
                      onImportJsonText(pasteText);
                      setPasteText('');
                      setShowPasteBox(false);
                    }}
                    className="min-h-[38px] px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold"
                  >
                    {t.settings.importBtn}
                  </button>
                </div>
              </div>
            )}

            {confirmReset && (
              <div className="p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 flex flex-col gap-2.5">
                <div className="text-xs font-semibold text-red-900 dark:text-red-200">
                  {t.settings.resetConfirmTitle}
                </div>
                <p className="text-xs text-red-700 dark:text-red-300">
                  {t.settings.resetConfirmMsg}
                </p>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700"
                  >
                    {t.pass.cancel}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onResetWallet();
                      setConfirmReset(false);
                    }}
                    className="min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold bg-red-600 hover:bg-red-700 text-white"
                  >
                    {t.settings.resetConfirmBtn}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="px-5 py-3.5 border-t border-zinc-100 dark:border-zinc-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] px-5 py-2 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            {t.settings.close}
          </button>
        </div>
      </div>
    </div>
  );
}
