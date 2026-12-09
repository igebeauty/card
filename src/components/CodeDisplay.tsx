import { useEffect, useRef } from 'react';
import { renderCodeInto } from '../lib/codes';
import { CodeFormat, DetectedFormatInfo } from '../types/wallet';

interface CodeDisplayProps {
  value: string;
  format: CodeFormat;
  compact?: boolean;
  onRendered?: (info: DetectedFormatInfo | null) => void;
  containerRefCallback?: (el: HTMLDivElement | null) => void;
}

export function CodeDisplay({
  value,
  format,
  compact = false,
  onRendered,
  containerRefCallback,
}: CodeDisplayProps) {
  const slotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = slotRef.current;
    if (!el) return;
    const info = renderCodeInto(el, value, format);
    if (compact) {
      const frame = el.querySelector('.code-render-frame');
      if (frame) frame.classList.add('code-render-frame-sm');
    }
    if (onRendered) {
      onRendered(info);
    }
  }, [value, format, compact, onRendered]);

  return (
    <div
      ref={(node) => {
        slotRef.current = node;
        if (containerRefCallback) containerRefCallback(node);
      }}
      className={`w-full flex items-center justify-center rounded-2xl bg-white border border-zinc-200/80 shadow-xs ${
        compact ? 'p-3 min-h-[96px]' : 'p-5 min-h-[140px]'
      }`}
    />
  );
}
