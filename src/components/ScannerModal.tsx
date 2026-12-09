import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Camera,
  Check,
  Copy,
  Flashlight,
  ImageUp,
  Plus,
  QrCode,
  RefreshCw,
  RotateCcw,
  X,
} from 'lucide-react';
import { TranslationTree } from '../i18n/translations';
import { decodeCanvasCode } from '../lib/codes';
import { ScanResult } from '../types/wallet';
import { CodeDisplay } from './CodeDisplay';

interface ScannerModalProps {
  t: TranslationTree;
  /** If 'pick', returns scanned result directly to caller (e.g. inside Add Shop). If 'standalone', displays result card with save/generator options. */
  mode: 'pick' | 'standalone';
  onClose: () => void;
  onScanComplete: (result: ScanResult) => void;
  onSaveAsShop?: (result: ScanResult) => void;
  onOpenInGenerator?: (result: ScanResult) => void;
  onToast: (msg: string) => void;
}

export function ScannerModal({
  t,
  mode,
  onClose,
  onScanComplete,
  onSaveAsShop,
  onOpenInGenerator,
  onToast,
}: ScannerModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);

  const [status, setStatus] = useState(t.scanner.starting);
  const [statusWarning, setStatusWarning] = useState(false);
  const [cameraUnavailable, setCameraUnavailable] = useState(false);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [deviceIdx, setDeviceIdx] = useState(0);
  const [torchSupported, setTorchSupported] = useState(false);
  const [torchOn, setTorchOn] = useState(false);
  const [detectedResult, setDetectedResult] = useState<ScanResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [isDraggingFile, setIsDraggingFile] = useState(false);

  const stopStream = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => {
        try {
          tr.stop();
        } catch {
          // ignore
        }
      });
      streamRef.current = null;
    }
  }, []);

  const handleSuccess = useCallback(
    (result: ScanResult) => {
      stopStream();
      if (navigator.vibrate) {
        try {
          navigator.vibrate(25);
        } catch {
          // ignore
        }
      }
      if (mode === 'pick') {
        onScanComplete(result);
        onClose();
      } else {
        setDetectedResult(result);
      }
    },
    [mode, onClose, onScanComplete, stopStream]
  );

  const startCamera = useCallback(
    async (explicitDeviceId?: string) => {
      stopStream();
      setDetectedResult(null);
      setTorchSupported(false);
      setTorchOn(false);
      setStatusWarning(false);
      setStatus(t.scanner.starting);

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraUnavailable(true);
        setStatus(t.scanner.noCamera);
        return;
      }

      try {
        const videoConstraint: MediaTrackConstraints = explicitDeviceId
          ? {
              deviceId: { exact: explicitDeviceId },
              width: { ideal: 1920, min: 640 },
              height: { ideal: 1080, min: 480 },
            }
          : {
              facingMode: { ideal: 'environment' },
              width: { ideal: 1920, min: 640 },
              height: { ideal: 1080, min: 480 },
            };

        const stream = await navigator.mediaDevices.getUserMedia({
          video: videoConstraint,
          audio: false,
        });
        streamRef.current = stream;
        setCameraUnavailable(false);
        setStatus(t.scanner.hint);

        const video = videoRef.current;
        if (video) {
          video.srcObject = stream;
          await video.play().catch(() => {});
        }

        const track = stream.getVideoTracks()[0];
        if (track && typeof track.getCapabilities === 'function') {
          const caps = track.getCapabilities() as MediaTrackCapabilities & {
            focusMode?: string[];
            torch?: boolean;
          };
          if (Array.isArray(caps.focusMode) && caps.focusMode.includes('continuous')) {
            track
              .applyConstraints({
                advanced: [{ focusMode: 'continuous' } as MediaTrackConstraintSet],
              })
              .catch(() => {});
          }
          if (caps.torch) {
            setTorchSupported(true);
          }
        }

        if (navigator.mediaDevices.enumerateDevices) {
          const all = await navigator.mediaDevices.enumerateDevices();
          setDevices(all.filter((d) => d.kind === 'videoinput'));
        }

        const offscreen = document.createElement('canvas');
        const offCtx = offscreen.getContext('2d', { willReadFrequently: true });
        let lastDecodeTs = 0;
        let decoding = false;

        const loop = (ts: number) => {
          if (!streamRef.current) return;
          rafRef.current = requestAnimationFrame(loop);

          if (decoding || ts - lastDecodeTs < 90) return;
          const v = videoRef.current;
          if (!v || v.readyState < 2 || !v.videoWidth || !v.videoHeight || !offCtx) return;

          lastDecodeTs = ts;
          decoding = true;

          (async () => {
            const maxDim = 1280;
            const scale = Math.min(1, maxDim / Math.max(v.videoWidth, v.videoHeight));
            const w = Math.max(1, Math.round(v.videoWidth * scale));
            const h = Math.max(1, Math.round(v.videoHeight * scale));
            if (offscreen.width !== w || offscreen.height !== h) {
              offscreen.width = w;
              offscreen.height = h;
            }
            offCtx.drawImage(v, 0, 0, w, h);
            const res = await decodeCanvasCode(offscreen);
            if (res && streamRef.current) {
              handleSuccess(res);
            }
          })()
            .catch(() => {})
            .finally(() => {
              decoding = false;
            });
        };

        rafRef.current = requestAnimationFrame(loop);
      } catch {
        setCameraUnavailable(true);
        setStatus(t.scanner.noCamera);
      }
    },
    [handleSuccess, stopStream, t.scanner.hint, t.scanner.noCamera, t.scanner.starting]
  );

  useEffect(() => {
    startCamera();
    return () => stopStream();
  }, [startCamera, stopStream]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const toggleTorch = async () => {
    const track = streamRef.current?.getVideoTracks()[0];
    if (!track) return;
    const next = !torchOn;
    try {
      await track.applyConstraints({
        advanced: [{ torch: next } as MediaTrackConstraintSet],
      });
      setTorchOn(next);
    } catch {
      setTorchOn(false);
    }
  };

  const switchCamera = () => {
    if (devices.length <= 1) return;
    const nextIdx = (deviceIdx + 1) % devices.length;
    setDeviceIdx(nextIdx);
    startCamera(devices[nextIdx].deviceId);
  };

  const decodeImageFile = (file: File) => {
    const img = new Image();
    const objUrl = URL.createObjectURL(file);
    img.onload = async () => {
      URL.revokeObjectURL(objUrl);
      const maxDim = 1600;
      const scale = Math.min(
        1,
        maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1)
      );
      const w = Math.max(1, Math.round((img.naturalWidth || 1) * scale));
      const h = Math.max(1, Math.round((img.naturalHeight || 1) * scale));
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      if (ctx) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const result = await decodeCanvasCode(c);
        if (result) {
          handleSuccess(result);
          return;
        }
      }
      setStatus(t.scanner.notFound);
      setStatusWarning(true);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objUrl);
      setStatus(t.scanner.notFound);
      setStatusWarning(true);
    };
    img.src = objUrl;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t.scanner.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Camera className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h2 className="font-display font-bold text-base">
              {detectedResult ? t.scanner.resultTitle : t.scanner.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.scanner.close}
            className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {detectedResult ? (
          <div className="p-5 flex flex-col gap-4">
            <CodeDisplay value={detectedResult.value} format={detectedResult.format} compact />

            <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200/80 dark:border-zinc-800 flex flex-col gap-1">
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                {t.scanner.detectedType}: <strong className="text-zinc-800 dark:text-zinc-200">{detectedResult.label}</strong>
              </div>
              <div className="font-mono tabular-nums text-sm font-semibold break-all text-zinc-900 dark:text-zinc-50">
                {detectedResult.value}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {onSaveAsShop && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSaveAsShop(detectedResult);
                  }}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors sm:col-span-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>{t.scanner.saveToWallet}</span>
                </button>
              )}

              {onOpenInGenerator && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenInGenerator(detectedResult);
                  }}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <QrCode className="w-4 h-4" />
                  <span>{t.scanner.openInGenerator}</span>
                </button>
              )}

              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(detectedResult.value);
                    setCopied(true);
                    onToast(t.toasts.copiedValue);
                    setTimeout(() => setCopied(false), 1800);
                  } catch {
                    onToast(t.toasts.copiedValue);
                  }
                }}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{t.scanner.copyValue}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => startCamera(devices[deviceIdx]?.deviceId)}
              className="min-h-[40px] px-4 py-2 rounded-xl text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 inline-flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.scanner.scanAgain}</span>
            </button>
          </div>
        ) : (
          <div className="p-5 flex flex-col gap-4">
            {/* Live Camera / Drop Stage */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingFile(true);
              }}
              onDragLeave={() => setIsDraggingFile(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDraggingFile(false);
                const file = e.dataTransfer.files?.[0];
                if (file) decodeImageFile(file);
              }}
              className={`relative w-full aspect-4/3 rounded-2xl overflow-hidden bg-zinc-950 border transition-colors ${
                isDraggingFile ? 'border-blue-500 ring-2 ring-blue-500/40' : 'border-zinc-800'
              }`}
            >
              <video
                ref={videoRef}
                playsInline
                muted
                autoPlay
                className={`w-full h-full object-cover ${cameraUnavailable ? 'opacity-20' : 'opacity-100'}`}
              />

              {!cameraUnavailable && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="relative w-56 h-44">
                    <span className="absolute top-0 left-0 w-7 h-7 border-t-3 border-l-3 border-white rounded-tl-lg" />
                    <span className="absolute top-0 right-0 w-7 h-7 border-t-3 border-r-3 border-white rounded-tr-lg" />
                    <span className="absolute bottom-0 left-0 w-7 h-7 border-b-3 border-l-3 border-white rounded-bl-lg" />
                    <span className="absolute bottom-0 right-0 w-7 h-7 border-b-3 border-r-3 border-white rounded-br-lg" />
                    <div className="scanner-beam absolute left-2 right-2 h-0.5 bg-blue-400 shadow-[0_0_10px_#60A5FA]" />
                  </div>
                </div>
              )}

              {cameraUnavailable && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center gap-2 text-zinc-300">
                  <ImageUp className="w-9 h-9 text-zinc-400" />
                  <p className="text-xs max-w-xs">{t.scanner.dropHint}</p>
                </div>
              )}
            </div>

            <p
              className={`text-xs text-center ${
                statusWarning ? 'text-amber-600 dark:text-amber-400 font-medium' : 'text-zinc-500 dark:text-zinc-400'
              }`}
            >
              {status}
            </p>

            {/* Controls */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  e.target.value = '';
                  if (file) decodeImageFile(file);
                }}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-semibold inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
              >
                <ImageUp className="w-4 h-4" />
                <span>{t.scanner.uploadBtn}</span>
              </button>

              {devices.length > 1 && (
                <button
                  type="button"
                  onClick={switchCamera}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{t.scanner.switchCamera}</span>
                </button>
              )}

              {torchSupported && (
                <button
                  type="button"
                  onClick={toggleTorch}
                  aria-pressed={torchOn}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                    torchOn
                      ? 'bg-amber-500 text-white'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                  }`}
                >
                  <Flashlight className="w-3.5 h-3.5" />
                  <span>{t.scanner.torch}</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
