import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { LINKS, PHOTOS } from '../data/tiloData';
import { SmartImage } from './SmartImage';

const HERO_STRIP = [
  { label: 'Локації у Львові', value: 'вул. К. Левицького, 110 · вул. І. Кокорудза, 6' },
  { label: 'Графік роботи', value: 'Щодня 10:00–21:00' },
  { label: 'Перед кожним сеансом', value: 'Консультація та діагностика' },
  { label: 'Комфорт', value: 'Pet-friendly · душ · кава та смаколики' },
];

export function Hero() {
  return (
    <section
      id="top"
      className="pt-20 md:pt-[72px] bg-[#F7F3EB] border-b border-[#D9C8B2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 space-y-6 animate-tilo-hero-text">
            <p className="text-[12px] sm:text-[13px] tracking-[0.14em] text-[#777D61] font-medium">
              Студія масажу та відновлення · Львів
            </p>
            <h1 className="font-display text-[clamp(2.65rem,5vw,4.6rem)] leading-[1.03] font-normal text-[#2D221B] text-balance tracking-[-0.01em]">
              ТІЛО — Місце відновлення у Львові
            </h1>
            <p className="text-[16px] sm:text-[18px] leading-[1.68] text-[#49382D] max-w-xl">
              Індивідуальна робота з тілом та причиною болю без шаблонів. Консультація та
              діагностика перед кожним сеансом.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <a
                href={LINKS.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#343B2C] text-[#F7F3EB] text-[14px] font-medium rounded-xs hover:bg-[#262B20] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#343B2C]"
              >
                <span>Записатися онлайн</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#certificates"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#49382D]/35 text-[#2D221B] text-[14px] font-medium rounded-xs hover:bg-[#E8DDCD] hover:border-[#49382D]/60 transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>Обрати сертифікат</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Curated Real Studio Photography Composition (proportioned to native resolution) */}
          <div className="lg:col-span-6 animate-tilo-hero-img">
            <div className="grid grid-cols-12 gap-3 sm:gap-4 items-end">
              {/* Main portrait: real session shoulder work */}
              <div className="col-span-7 overflow-hidden rounded-xs border border-[#D9C8B2] bg-[#E8DDCD] aspect-[3/4] max-h-[500px] shadow-[0_14px_40px_rgba(73,56,45,0.08)]">
                <SmartImage
                  src={PHOTOS.shoulderWork.src}
                  fallbackUrl={PHOTOS.shoulderWork.originalUrl}
                  alt={PHOTOS.shoulderWork.alt}
                  loading="eager"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Stacked secondary real interior portraits */}
              <div className="col-span-5 space-y-3 sm:space-y-4">
                <div className="overflow-hidden rounded-xs border border-[#D9C8B2] bg-[#E8DDCD] aspect-[3/4] max-h-[265px] shadow-[0_10px_28px_rgba(73,56,45,0.07)]">
                  <SmartImage
                    src={PHOTOS.loungeSign.src}
                    fallbackUrl={PHOTOS.loungeSign.originalUrl}
                    alt={PHOTOS.loungeSign.alt}
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-xs border border-[#D9C8B2] bg-[#E8DDCD] aspect-[4/4.3] max-h-[220px] shadow-[0_10px_28px_rgba(73,56,45,0.07)]">
                  <SmartImage
                    src={PHOTOS.roomWoodWall.src}
                    fallbackUrl={PHOTOS.roomWoodWall.originalUrl}
                    alt={PHOTOS.roomWoodWall.alt}
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Calm Full-Width Facts Strip */}
      <div className="bg-[#FCF9F4] border-t border-[#D9C8B2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HERO_STRIP.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-[11px] tracking-[0.06em] text-[#777D61] font-medium">
                {item.label}
              </p>
              <p className="text-[13px] sm:text-[14px] text-[#2D221B] font-medium leading-snug tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
