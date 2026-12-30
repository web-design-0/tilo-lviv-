import { Check } from 'lucide-react';
import { COMFORT_ITEMS, PHOTOS } from '../data/tiloData';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

export function ComfortSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#E8DDCD] border-t border-[#D9C8B2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Copy & 8 Comfort Promises */}
          <Reveal className="lg:col-span-6 space-y-7">
            <div className="space-y-3">
              <p className="text-[12px] tracking-[0.12em] text-[#343B2C] font-medium">
                Комфорт клієнта
              </p>
              <h2 className="font-display text-[clamp(2.1rem,3.4vw,3.1rem)] leading-[1.08] font-normal text-[#2D221B] text-balance">
                Ми подбали про все, щоб ви могли просто видихнути
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#49382D]">
                Безпечний, зрозумілий і дбайливий сервіс від першого повідомлення до чашки теплого
                чаю після масажу.
              </p>
            </div>

            <ul className="divide-y divide-[#49382D]/15 border-t border-b border-[#49382D]/15">
              {COMFORT_ITEMS.map((item) => (
                <li key={item} className="py-3.5 flex items-start gap-3 text-[14px] sm:text-[15px] text-[#2D221B]">
                  <Check className="w-4 h-4 text-[#343B2C] mt-1 shrink-0 stroke-[2]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Real Tea/Treats Photo + Comfort Graphic */}
          <Reveal delayMs={90} className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 items-center">
              <figure className="col-span-6 space-y-2.5">
                <div className="overflow-hidden rounded-xs border border-[#D9C8B2] bg-[#FCF9F4] aspect-square shadow-[0_12px_32px_rgba(73,56,45,0.08)]">
                  <SmartImage
                    src={PHOTOS.teaTreats.src}
                    fallbackUrl={PHOTOS.teaTreats.originalUrl}
                    alt={PHOTOS.teaTreats.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-[12px] text-[#49382D]">
                  Чай, кава та смаколики після візиту
                </figcaption>
              </figure>

              <figure className="col-span-6 space-y-2.5">
                <div className="overflow-hidden rounded-xs border border-[#D9C8B2] bg-white shadow-[0_12px_32px_rgba(73,56,45,0.08)]">
                  <SmartImage
                    src={PHOTOS.comfortGraphic.src}
                    fallbackUrl={PHOTOS.comfortGraphic.originalUrl}
                    alt={PHOTOS.comfortGraphic.alt}
                    className="w-full h-auto object-contain"
                  />
                </div>
                <figcaption className="text-[12px] text-[#49382D]">
                  Душ, засоби гігієни та турбота
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
