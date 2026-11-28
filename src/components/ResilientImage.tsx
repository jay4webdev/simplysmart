import { useEffect, useState } from 'react';

interface ResilientImageProps {
  src: string;
  stitchSrc?: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
  isBackground?: boolean;
}

export function ResilientImage({
  src,
  stitchSrc,
  alt,
  className = '',
  fallbackIcon = 'local_fire_department',
  fallbackLabel = 'Simply Smart Field Operations',
  isBackground = false,
}: ResilientImageProps) {
  const [activeSrc, setActiveSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setActiveSrc(src);
    setHasError(false);

    if (!stitchSrc) return;
    let cancelled = false;
    const probe = new Image();
    probe.onload = () => {
      if (!cancelled && probe.naturalWidth > 0) {
        setActiveSrc(stitchSrc);
      }
    };
    probe.src = stitchSrc;

    return () => {
      cancelled = true;
    };
  }, [src, stitchSrc]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} flex flex-col items-center justify-center bg-gradient-to-br from-light-inverse-surface via-light-primary to-light-tertiary text-light-on-primary p-6 text-center`}
      >
        {!isBackground && (
          <>
            <span className="material-symbols-outlined text-[40px] mb-2 opacity-90" aria-hidden="true">
              {fallbackIcon}
            </span>
            <span className="font-title text-title-md opacity-90">{fallbackLabel}</span>
          </>
        )}
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      referrerPolicy={activeSrc === stitchSrc ? undefined : 'no-referrer'}
      onError={() => {
        if (activeSrc !== src) {
          setActiveSrc(src);
        } else {
          setHasError(true);
        }
      }}
      className={className}
    />
  );
}
