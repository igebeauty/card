import { useMemo, useRef, useState } from 'react';
import {
  Barcode,
  Check,
  Copy,
  Download,
  Plus,
  QrCode,
  ScanLine,
} from 'lucide-react';
import { formatMessage, TranslationTree } from '../i18n/translations';
import {
  detectCodeFormat,
  downloadPngFromContainer,
  downloadSvgFromContainer,
} from '../lib/codes';
import { CodeFormat } from '../types/wallet';
import { CodeDisplay } from './CodeDisplay';

interface GeneratorViewProps {
  t: TranslationTree;
  initialValue?: string;
  initialFormat?: CodeFormat;
  onRequestScan: (onPicked: (val: string, fmt: CodeFormat) => void) => void;
  onSaveAsShop: (value: string, format: CodeFormat) => void;
  onToast: (msg: string) => void;
}

const GENERATOR_FORMATS: { value: CodeFormat; labelKey?: 'qrOption' | 'barcodeAutoOption'; rawLabel?: string }[] = [
  { value: 'qr', labelKey: 'qrOption' },
  { value: 'barcode', labelKey: 'barcodeAutoOption' },
  { value: 'ean13', rawLabel: 'EAN-13' },
  { value: 'ean8', rawLabel: 'EAN-8' },
  { value: 'upca', rawLabel: 'UPC-A' },
  { value: 'code128', rawLabel: 'Code 128' },
  { value: 'code39', rawLabel: 'Code 39' },
  { value: 'itf', rawLabel: 'ITF' },
];

export function GeneratorView({
  t,
  initialValue = '',
  initialFormat = 'qr',
  onRequestScan,
  onSaveAsShop,
  onToast,
}: GeneratorViewProps) {
  const [value, setValue] = useState(initialValue);
  const [format, setFormat] = useState<CodeFormat>(initialFormat === 'auto' ? 'qr' : initialFormat);
  const [copied, setCopied] = useState(false);
  const codeRef = useRef<HTMLDivElement | null>(null);

  const cleanValue = value.trim();
  const formatInfo = useMemo(
    () => (cleanValue ? detectCodeFormat(cleanValue, format) : null),
    [cleanValue, format]
  );

  const handleCopy = async () => {
    if (!cleanValue) return;
    try {
      await navigator.clipboard.writeText(cleanValue);
      setCopied(true);
      onToast(t.toasts.copiedValue);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onToast(t.toasts.copiedValue);
    }
  };

  const handleDownloadSvg = () => {
    if (!codeRef.current || !cleanValue) return;
    if (downloadSvgFromContainer(codeRef.current, `code-${formatInfo?.format || 'qr'}`)) {
      onToast(formatMessage(t.toasts.downloadedCode, { format: 'SVG' }));
    }
  };

  const handleDownloadPng = async () => {
    if (!codeRef.current || !cleanValue) return;
    const ok = await downloadPngFromContainer(codeRef.current, `code-${formatInfo?.format || 'qr'}`);
    if (ok) {
      onToast(formatMessage(t.toasts.downloadedCode, { format: 'PNG' }));
    }
  };

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-zinc-900 dark:text-zinc-50">
          {t.generator.title}
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl">
          {t.generator.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Controls */}
        <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="gen-value-input"
              className="text-xs font-semibold text-zinc-700 dark:text-zinc-300"
            >
              {t.generator.valueLabel}
            </label>
            <div className="flex items-stretch gap-2">
              <input
                id="gen-value-input"
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={t.generator.valuePlaceholder}
                className="flex-1 min-w-0 h-11 px-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-700 font-mono text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20"
              />
              <button
                type="button"
                onClick={() =>
                  onRequestScan((scannedVal, scannedFmt) => {
                    setValue(scannedVal);
                    setFormat(scannedFmt);
                  })
                }
                className="min-h-[44px] px-3.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <ScanLine className="w-4 h-4" />
                <span>{t.generator.scanToFill}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {t.generator.formatLabel}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {GENERATOR_FORMATS.map((opt) => {
                const active = format === opt.value;
                const label = opt.labelKey ? t.generator[opt.labelKey] : opt.rawLabel;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setFormat(opt.value)}
                    className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-semibold border inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-zinc-50 dark:bg-zinc-950/60 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {opt.value === 'qr' ? (
                      <QrCode className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <Barcode className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {cleanValue && (
            <button
              type="button"
              onClick={() => onSaveAsShop(cleanValue, formatInfo?.format || format)}
              className="mt-auto min-h-[46px] w-full px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>{t.generator.saveAsShop}</span>
            </button>
          )}
        </div>

        {/* Right Live Output Stage */}
        <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display font-bold text-base text-zinc-900 dark:text-zinc-50">
              {t.generator.previewTitle}
            </h2>
            {formatInfo && (
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {formatMessage(t.generator.activeSymbology, { format: formatInfo.label })}
              </span>
            )}
          </div>

          {cleanValue ? (
            <>
              <div className="flex-1 flex flex-col items-center justify-center gap-4 py-4">
                <CodeDisplay
                  value={cleanValue}
                  format={format}
                  containerRefCallback={(el) => {
                    codeRef.current = el;
                  }}
                />
                <div className="font-mono tabular-nums text-sm font-medium text-zinc-700 dark:text-zinc-300 break-all text-center max-w-md">
                  {cleanValue}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="min-h-[42px] px-3.5 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{t.generator.copyValue}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  className="min-h-[42px] px-3.5 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t.generator.downloadSvg}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t.generator.downloadPng}</span>
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 min-h-[240px] rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 flex flex-col items-center justify-center p-8 text-center gap-3">
              <QrCode className="w-10 h-10 text-zinc-300 dark:text-zinc-700" />
              <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm">
                {t.generator.emptyPreview}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
