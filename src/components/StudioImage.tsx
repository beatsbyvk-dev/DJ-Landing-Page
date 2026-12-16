import { useState } from 'react';
import { Disc3 } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle: string;
  aspectClassName: string;
}

export function StudioImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  aspectClassName,
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full ${aspectClassName} rounded bg-gradient-to-br from-light-surface-container-low via-light-surface-container to-light-surface-container-high border border-light-outline-variant/60 flex flex-col items-center justify-center p-6 text-center gap-3`}
      >
        <div className="w-12 h-12 rounded-full bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center text-light-primary">
          <Disc3 className="w-6 h-6" aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-title text-[16px] font-semibold text-light-on-surface">
            {fallbackTitle}
          </span>
          <span className="font-body text-[13px] text-light-on-surface-variant">
            {fallbackSubtitle}
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full ${aspectClassName} object-cover rounded`}
    />
  );
}
