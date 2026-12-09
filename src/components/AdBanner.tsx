import { useEffect, useState } from 'react';

interface AdBannerProps {
  adSource?: string;
  label?: string;
}

interface ParsedAd {
  href: string;
  imgSrc: string;
  alt: string;
}

const DEFAULT_AD: ParsedAd = {
  href: 'https://example.com',
  imgSrc: './ad/banner.svg',
  alt: 'Featured offer — 809×500 golden ratio banner',
};

function isSafeUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') || trimmed.startsWith('./')) return true;
  try {
    const parsed = new URL(trimmed, window.location.origin);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function resolveUrl(rawUrl: string, baseUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  try {
    const resolved = new URL(trimmed, baseUrl);
    if (resolved.protocol !== 'http:' && resolved.protocol !== 'https:') {
      return '';
    }
    return resolved.toString();
  } catch {
    return '';
  }
}

function parseAdHtmlSnippet(html: string, baseUrl: string): ParsedAd | null {
  try {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const img = doc.querySelector('img');
    if (!img) return null;

    const rawSrc = img.getAttribute('src') || img.getAttribute('scr') || '';
    const resolvedImgSrc = resolveUrl(rawSrc, baseUrl);
    if (!resolvedImgSrc) return null;

    const anchor = img.closest('a') || doc.querySelector('a');
    const rawHref = anchor?.getAttribute('href') || '';
    const resolvedHref = rawHref ? resolveUrl(rawHref, baseUrl) : DEFAULT_AD.href;

    return {
      href: resolvedHref || DEFAULT_AD.href,
      imgSrc: resolvedImgSrc,
      alt: (img.getAttribute('alt') || DEFAULT_AD.alt).trim(),
    };
  } catch {
    return null;
  }
}

// Change AD_SOURCE_URL to any external URL (returning <a href="..."><img src="..."></a>)
// or set it directly to an HTML snippet like '<a href="https://example.com"><img src="https://example.com/banner.png"></a>'.
export const AD_SOURCE_URL = './ad/ad.html';

export function AdBanner({ adSource = AD_SOURCE_URL, label = 'Advertisement' }: AdBannerProps) {
  const [ad, setAd] = useState<ParsedAd>(DEFAULT_AD);

  useEffect(() => {
    let cancelled = false;
    const trimmed = (adSource || './ad/ad.html').trim();

    if (!trimmed) {
      setAd(DEFAULT_AD);
      return;
    }

    // Direct HTML snippet (<a href="..."><img src="..."></a>)
    if (trimmed.startsWith('<')) {
      const parsed = parseAdHtmlSnippet(trimmed, window.location.href);
      setAd(parsed || DEFAULT_AD);
      return;
    }

    // Avoid CORS errors when opened locally via file://
    if (window.location.protocol === 'file:') {
      setAd(DEFAULT_AD);
      return;
    }

    // External or local URL pointing to HTML snippet or direct image
    if (!isSafeUrl(trimmed)) {
      setAd(DEFAULT_AD);
      return;
    }

    const resolvedSource = new URL(trimmed, window.location.href).toString();
    if (/\.(svg|png|jpe?g|webp|gif)(\?.*)?$/i.test(resolvedSource)) {
      setAd({
        href: DEFAULT_AD.href,
        imgSrc: resolvedSource,
        alt: DEFAULT_AD.alt,
      });
      return;
    }

    fetch(resolvedSource)
      .then((res) => (res.ok ? res.text() : ''))
      .then((html) => {
        if (cancelled || !html) return;
        const parsed = parseAdHtmlSnippet(html, resolvedSource);
        if (parsed) {
          setAd(parsed);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setAd(DEFAULT_AD);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [adSource]);

  return (
    <section
      aria-label={label}
      className="w-full max-w-[809px] mx-auto mt-10 flex flex-col gap-1.5"
    >
      <a
        href={ad.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full aspect-[809/500] rounded-2xl overflow-hidden border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xs hover:shadow-md transition-shadow focus-visible:outline-2 focus-visible:outline-blue-600"
      >
        <img
          src={ad.imgSrc}
          alt={ad.alt}
          width={809}
          height={500}
          referrerPolicy="no-referrer"
          onError={(e) => {
            const target = e.currentTarget;
            if (!target.src.endsWith('ad/banner.svg')) {
              target.src = './ad/banner.svg';
            }
          }}
          className="w-full h-full object-cover block"
        />
      </a>
    </section>
  );
}
