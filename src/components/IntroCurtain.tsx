import { useEffect, useState } from 'react';
import { PHOTOS } from '../data/tiloData';

interface IntroCurtainProps {
  onComplete: () => void;
}

export function IntroCurtain({ onComplete }: IntroCurtainProps) {
  const [phase, setPhase] = useState<'visible' | 'leaving' | 'gone'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'gone';
    }
    return 'visible';
  });

  useEffect(() => {
    if (phase === 'gone') {
      onComplete();
      return;
    }

    const leaveTimer = window.setTimeout(() => {
      setPhase('leaving');
    }, 1150);

    const removeTimer = window.setTimeout(() => {
      setPhase('gone');
      onComplete();
    }, 1750);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
    };
  }, [phase, onComplete]);

  if (phase === 'gone') {
    return null;
  }

  const handleDismiss = () => {
    setPhase('leaving');
    window.setTimeout(() => {
      setPhase('gone');
      onComplete();
    }, 450);
  };

  return (
    <div
      role="presentation"
      onClick={handleDismiss}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F7F3EB] text-[#49382D] cursor-pointer transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        phase === 'leaving' ? 'opacity-0 -translate-y-6 pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
    >
      <div className="flex flex-col items-center text-center px-6 select-none">
        <div className="w-16 h-16 rounded-full overflow-hidden border border-[#D9C8B2] mb-5 shadow-xs animate-tilo-sub">
          <img
            src={PHOTOS.logo.src}
            alt="ТІЛО"
            className="w-full h-full object-cover scale-[1.12]"
          />
        </div>
        <span className="font-display text-5xl sm:text-7xl font-normal tracking-[0.26em] pl-[0.26em] text-[#2D221B] animate-tilo-brand">
          ТІЛО
        </span>
        <div className="w-24 sm:w-32 h-px bg-[#777D61] my-5 animate-tilo-line" />
        <p className="text-[13px] sm:text-[14px] tracking-[0.16em] text-[#49382D]/85 animate-tilo-sub">
          Місце відновлення
        </p>
      </div>
    </div>
  );
}
