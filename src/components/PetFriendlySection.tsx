import { ExternalLink } from 'lucide-react';
import { LINKS, PHOTOS } from '../data/tiloData';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

export function PetFriendlySection() {
  return (
    <section className="py-20 sm:py-28 bg-[#F7F3EB] border-t border-[#D9C8B2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <Reveal className="lg:col-span-5 space-y-6">
            <p className="text-[12px] tracking-[0.12em] text-[#777D61] font-medium">
              Турбота про кожного гостя
            </p>
            <h2 className="font-display text-[clamp(2.1rem,3.4vw,3.1rem)] leading-[1.08] font-normal text-[#2D221B] text-balance">
              ТІЛО — pet-friendly студія
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#49382D]">
              Можете прийти на сеанс разом зі своїм домашнім улюбленцем. Ми дбаємо про комфорт вас
              і вашого улюбленця під час візиту.
            </p>
            <p className="text-[14px] leading-[1.65] text-[#49382D]/85">
              Поки ви відпочиваєте на масажі, на пухнастого гостя чекають свіжа водичка, смаколики
              та тепла увага команди.
            </p>
            <div className="pt-2">
              <a
                href={LINKS.highlightPet}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#343B2C] text-[#F7F3EB] text-[13px] font-medium rounded-xs hover:bg-[#262B20] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Більше в Instagram</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="grid grid-cols-12 gap-4 sm:gap-5 items-center">
              <div className="col-span-7 overflow-hidden rounded-xs border border-[#D9C8B2] bg-[#E8DDCD] aspect-[892/672] shadow-[0_14px_36px_rgba(73,56,45,0.08)]">
                <SmartImage
                  src={PHOTOS.petDog.src}
                  fallbackUrl={PHOTOS.petDog.originalUrl}
                  alt={PHOTOS.petDog.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-5 overflow-hidden rounded-xs border border-[#D9C8B2] bg-white shadow-[0_12px_30px_rgba(73,56,45,0.08)]">
                <SmartImage
                  src={PHOTOS.petCare.src}
                  fallbackUrl={PHOTOS.petCare.originalUrl}
                  alt={PHOTOS.petCare.alt}
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
