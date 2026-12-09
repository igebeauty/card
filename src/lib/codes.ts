import { CodeFormat, DetectedFormatInfo, ScanResult } from '../types/wallet';

export function detectCodeFormat(value: string, explicitFormat: CodeFormat = 'auto'): DetectedFormatInfo {
  const clean = String(value || '').trim();
  if (window.ListedGenerator?.detectFormat) {
    return window.ListedGenerator.detectFormat(clean, explicitFormat);
  }
  const isBarcode = explicitFormat !== 'qr' && explicitFormat !== 'auto';
  return {
    format: isBarcode ? 'code128' : 'qr',
    kind: isBarcode ? 'barcode' : 'qr',
    label: isBarcode ? 'Barcode · Code 128' : 'QR Code',
  };
}

export function renderCodeInto(
  container: HTMLElement,
  value: string,
  explicitFormat: CodeFormat = 'auto'
): DetectedFormatInfo | null {
  const clean = String(value || '').trim();
  if (!clean) {
    container.innerHTML = '';
    return null;
  }
  if (window.ListedGenerator?.render) {
    return window.ListedGenerator.render(container, clean, explicitFormat);
  }
  return null;
}

export async function decodeCanvasCode(canvas: HTMLCanvasElement): Promise<ScanResult | null> {
  if (window.ListedScanner?.decodeCanvas) {
    return window.ListedScanner.decodeCanvas(canvas);
  }
  return null;
}

export function maskCardNumber(num: string): string {
  const clean = String(num || '').trim();
  if (!clean) return '';
  if (clean.startsWith('http://') || clean.startsWith('https://')) {
    try {
      const url = new URL(clean);
      return url.hostname.replace(/^www\./, '');
    } catch {
      return clean.slice(0, 22);
    }
  }
  if (clean.length <= 6) return clean;
  return `•••• ${clean.slice(-4)}`;
}

export function downloadSvgFromContainer(container: HTMLElement, filenameBase: string): boolean {
  const svg = container.querySelector('svg');
  if (!svg) return false;
  const serializer = new XMLSerializer();
  const source = serializer.serializeToString(svg);
  const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filenameBase}.svg`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return true;
}

export function downloadPngFromContainer(container: HTMLElement, filenameBase: string): Promise<boolean> {
  return new Promise((resolve) => {
    const svg = container.querySelector('svg');
    if (!svg) {
      resolve(false);
      return;
    }
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const svgBlob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const vb = svg.viewBox.baseVal;
      const w = vb && vb.width ? vb.width : 300;
      const h = vb && vb.height ? vb.height : 120;
      const scale = Math.max(4, Math.ceil(900 / Math.max(w, h)));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        URL.revokeObjectURL(url);
        resolve(false);
        return;
      }
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob((pngBlob) => {
        if (!pngBlob) {
          resolve(false);
          return;
        }
        const pngUrl = URL.createObjectURL(pngBlob);
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = `${filenameBase}.png`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(pngUrl), 1000);
        resolve(true);
      }, 'image/png');
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(false);
    };
    img.src = url;
  });
}
