import { useEffect, useState } from 'react';

interface ShopLogoProps {
  name: string;
  icon?: string;
  color: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg' | 'xl', string> = {
  sm: 'h-7 w-12',
  md: 'h-12 w-24',
  lg: 'h-16 w-32',
  xl: 'h-20 w-40',
};

function getInitials(name: string): string {
  const words = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function ShopLogo({ name, icon, color, size = 'lg', className = '' }: ShopLogoProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [icon, name]);

  const src = icon ? `./img/${icon}` : '';

  if (src && !failed) {
    return (
      <div className={`flex items-center justify-center ${SIZE_CLASSES[size]} ${className}`}>
        <img
          src={src}
          alt={name}
          referrerPolicy="no-referrer"
          loading="eager"
          onError={() => setFailed(true)}
          className="max-h-full max-w-full object-contain select-none"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-center rounded-xl font-display font-bold tracking-tight text-white shadow-xs select-none ${
        size === 'sm'
          ? 'h-8 w-8 text-xs'
          : size === 'md'
          ? 'h-12 w-12 text-base'
          : size === 'lg'
          ? 'h-16 w-16 text-xl'
          : 'h-20 w-20 text-2xl'
      } ${className}`}
      style={{ backgroundColor: color || '#18181B' }}
      aria-hidden="true"
    >
      {getInitials(name)}
    </div>
  );
}
