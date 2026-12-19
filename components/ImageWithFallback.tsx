'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Snowflake } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  fallbackLabel?: string;
}

export function ImageWithFallback({
  src,
  alt,
  priority = false,
  sizes = '(max-width: 1024px) 100vw, 50vw',
  className = 'object-cover',
  fallbackLabel = 'Ymir Refrigeraciones',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0f172a] via-[#131c31] to-[#0b1120] p-6 text-center">
        <Snowflake className="h-9 w-9 text-[#38bdf8]" strokeWidth={1.5} />
        <p className="text-sm font-medium text-[#cbd5e1]">{fallbackLabel}</p>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
