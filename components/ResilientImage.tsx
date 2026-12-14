'use client';

import { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { Headset, Server } from 'lucide-react';

interface ResilientImageProps {
  src: string | StaticImageData;
  alt: string;
  variant: 'logo' | 'infrastructure' | 'specialist';
  className?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}

export default function ResilientImage({
  src,
  alt,
  variant,
  className = '',
  priority = false,
  width = 800,
  height = 500,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (variant === 'logo') {
      return (
        <span className="inline-flex items-center px-2 py-1 font-display font-bold text-lg tracking-tight text-on-badge-light whitespace-nowrap">
          MSS Info
        </span>
      );
    }

    const FallbackIcon = variant === 'infrastructure' ? Server : Headset;
    const fallbackLabel =
      variant === 'infrastructure'
        ? 'Infraestrutura Corporativa MSS Info'
        : 'Central de Suporte Técnico MSS Info';

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-royal-blue/60 via-surface-container to-surface-container-lowest text-secondary p-6 ${className}`}
      >
        <div className="w-12 h-12 rounded-lg bg-surface-container-high border border-outline-variant flex items-center justify-center">
          <FallbackIcon className="w-6 h-6 text-secondary" aria-hidden="true" />
        </div>
        <span className="font-title text-sm font-semibold text-on-surface text-center">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
