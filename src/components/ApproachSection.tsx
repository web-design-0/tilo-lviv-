import { ExternalLink } from 'lucide-react';
import { APPROACH_STEPS, LINKS, PHOTOS } from '../data/tiloData';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

export function ApproachSection() {
  return (
    <section id="approach" className="py-20 sm:py-28 bg-[#F7F3EB] border-t border-[#D9C8B2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Editorial copy + archival client card & body schema */}
          <Reveal className="lg:col-span-5 space-y-8 lg:sticky lg:top-24">
            <div className="space-y-4">
              <p className="text-[12px] tracking-[0.12em] text-[#777D61] font-medium">
                Наш підхід
              </p>
              <h2 className="font-display text-[clamp(2.1rem,3.4vw,3.1rem)] leading-[1.08] font-normal text-[#2D221B] text-balance">
                Кожен візит починається з розмови та індивідуальної карти клієнта
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#49382D]">
                Ми не працюємо за універсальним сценарієм. Перед сеансом майстер проводить
                консультацію та оцінювання, фіксує ваші відчуття в карті клієнта й пояснює,
                якими техніками ми досягнемо комфорту.
              </p>
            </div>

            {/* Real Client Card & Body Schema Documents */}
            <div className="space-y-4">
              <figure className="bg-[#FCF9F4] border border-[#D9C8B2] rounded-xs p-3 sm:p-4 shadow-[0_8px_24px_rgba(73,56,45,0.05)]">
                <div className="overflow-hidden rounded-xs bg-white border border-[#D9C8B2]/60">
                  <SmartImage
                    src={PHOTOS.clientCard.src}
                    fallbackUrl={PHOTOS.clientCard.originalUrl}
                    alt={PHOTOS.clientCard.alt}
                    className="w-full h-auto object-contain"
                  />
                </div>
                <figcaption className="mt-2.5 text-[12px] text-[#49382D]/85">
                  Фрагмент індивідуальної карти клієнта ТІЛО
                </figcaption>
              </figure>

              <div className="grid grid-cols-12 gap-4 items-stretch">
                <figure className="col-span-7 bg-[#FCF9F4] border border-[#D9C8B2] rounded-xs p-3 flex flex-col justify-between shadow-[0_8px_24px_rgba(73,56,45,0.05)]">
                  <div className="overflow-hidden rounded-xs bg-white border border-[#D9C8B2]/60 flex-1 flex items-center justify-center p-2">
                    <SmartImage
                      src={PHOTOS.bodySchema.src}
                      fallbackUrl={PHOTOS.bodySchema.originalUrl}
                      alt={PHOTOS.bodySchema.alt}
                      className="max-h-44 w-auto object-contain"
                    />
                  </div>
                  <figcaption className="mt-2 text-[11px] text-[#49382D]/85">
                    Схема тіла для фіксації зон дискомфорту
                  </figcaption>
                </figure>
                <div className="col-span-5 overflow-hidden rounded-xs border border-[#D9C8B2] bg-[#E8DDCD]">
                  <SmartImage
                    src={PHOTOS.sessionCurtain.src}
                    fallbackUrl={PHOTOS.sessionCurtain.originalUrl}
                    alt={PHOTOS.sessionCurtain.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <a
              href={LINKS.highlightApproach}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-[#343B2C] border-b border-[#343B2C]/45 pb-1 hover:border-[#343B2C] transition-colors"
            >
              <span>Дивитися «Підхід до роботи» в Instagram</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </Reveal>

          {/* Right: 8-step numbered editorial protocol */}
          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="border-t border-[#D9C8B2] divide-y divide-[#D9C8B2]">
              {APPROACH_STEPS.map((step) => (
                <article
                  key={step.num}
                  className="py-6 sm:py-7 grid grid-cols-12 gap-4 items-baseline"
                >
                  <span className="col-span-2 sm:col-span-1 text-[13px] font-medium text-[#777D61] tabular-nums">
                    {step.num}.
                  </span>
                  <div className="col-span-10 sm:col-span-11 space-y-1.5">
                    <h3 className="font-display text-[26px] sm:text-[28px] leading-tight text-[#2D221B]">
                      {step.title}
                    </h3>
                    <p className="text-[14px] sm:text-[15px] leading-[1.65] text-[#49382D]">
                      {step.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
