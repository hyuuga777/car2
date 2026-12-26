import { useState } from 'react';
import { CarFront } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  isLogo?: boolean;
}

export function SafeImage({ src, alt, className = '', fallbackLabel, isLogo = false }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (isLogo) {
      return (
        <span className="inline-flex items-center gap-2 font-display text-headline-sm font-bold tracking-tight text-on-surface whitespace-nowrap shrink-0">
          <span className="inline-block w-2.5 h-6 bg-primary rounded-sm" aria-hidden="true" />
          <span>KROCOKAR</span>
        </span>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-card via-surface to-surface-elevated text-on-surface-muted p-4 ${className}`}
      >
        <CarFront className="w-8 h-8 text-primary opacity-80" aria-hidden="true" />
        {fallbackLabel && (
          <span className="font-label text-label-sm uppercase text-center text-on-surface-muted">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
