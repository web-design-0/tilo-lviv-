import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { LINKS } from '../data/tiloData';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackUrl?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackUrl,
}: SmartImageProps) {
  const [stage, setStage] = useState<'local' | 'remote' | 'failed'>('local');

  if (stage === 'failed') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#E8DDCD] text-[#49382D] p-5 text-center gap-3 ${className}`}
      >
        <span className="font-display text-2xl tracking-[0.18em]">ТІЛО</span>
        <a
          href={LINKS.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#343B2C] border-b border-[#343B2C]/50 pb-0.5 hover:border-[#343B2C]"
        >
          <span>Більше фото в Instagram</span>
          <ExternalLink className="w-3 h-3" aria-hidden="true" />
        </a>
      </div>
    );
  }

  const activeSrc = stage === 'remote' && fallbackUrl ? fallbackUrl : src;

  return (
    <img
      src={activeSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => {
        if (stage === 'local' && fallbackUrl) {
          setStage('remote');
        } else {
          setStage('failed');
        }
      }}
      className={className}
    />
  );
}
