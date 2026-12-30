import { ExternalLink } from 'lucide-react';
import { LINKS, PHOTOS } from '../data/tiloData';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

export function CertificatesSection() {
  return (
    <section id="certificates" className="py-20 sm:py-28 bg-[#E8DDCD] border-t border-[#D9C8B2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Large Real Certificate Photography */}
          <Reveal className="lg:col-span-6 space-y-4">
            <div className="overflow-hidden rounded-xs border border-[#D9C8B2] bg-[#FCF9F4] aspect-[802/708] shadow-[0_16px_42px_rgba(73,56,45,0.1)]">
              <SmartImage
                src={PHOTOS.certCard.src}
                fallbackUrl={PHOTOS.certCard.originalUrl}
                alt={PHOTOS.certCard.alt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-8 overflow-hidden rounded-xs border border-[#D9C8B2] bg-[#FCF9F4] aspect-[836/706] shadow-[0_10px_28px_rgba(73,56,45,0.08)]">
                <SmartImage
                  src={PHOTOS.certEnvelope.src}
                  fallbackUrl={PHOTOS.certEnvelope.originalUrl}
                  alt={PHOTOS.certEnvelope.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-4 space-y-2 text-[12px] leading-[1.55] text-[#49382D]">
                <p className="font-display text-xl text-[#2D221B] leading-tight">
                  Естетичне пакування
                </p>
                <p>Дизайнерський конверт зі стрічкою — готовий подарунок без зайвих клопотів.</p>
              </div>
            </div>
          </Reveal>

          {/* Editorial Copy & Ordering via Instagram Direct */}
          <Reveal delayMs={80} className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <p className="text-[12px] tracking-[0.12em] text-[#343B2C] font-medium">
                Подарункові сертифікати
              </p>
              <h2 className="font-display text-[clamp(2.2rem,3.6vw,3.3rem)] leading-[1.06] font-normal text-[#2D221B] text-balance">
                Подаруйте турботу про тіло
              </h2>
              <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#49382D]">
                Оберіть подарунковий сертифікат ТІЛО для близької людини. Сертифікат можна
                оформити на будь-яку суму від 500 грн, на конкретну послугу або на комплекс
                візитів.
              </p>
            </div>

            <div className="border-t border-[#49382D]/20 divide-y divide-[#49382D]/20">
              <div className="py-5 space-y-2">
                <h3 className="font-display text-2xl text-[#2D221B]">Види сертифікатів</h3>
                <ul className="text-[14px] leading-[1.7] text-[#49382D] space-y-1">
                  <li>— На будь-яку суму від 500 грн</li>
                  <li>— На конкретну послугу</li>
                  <li>— На комплекс візитів</li>
                </ul>
              </div>

              <div className="py-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <h3 className="font-display text-2xl text-[#2D221B]">Паперовий сертифікат</h3>
                  <p className="text-[14px] leading-[1.6] text-[#49382D]">
                    Естетичне пакування, самовивіз зі студії, доставка таксі по Львову або
                    відправлення Новою поштою.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-2xl text-[#2D221B]">Електронний сертифікат</h3>
                  <p className="text-[14px] leading-[1.6] text-[#49382D]">
                    Надсилаємо у зручний месенджер. Орієнтовний час підготовки — 20 хвилин.
                  </p>
                </div>
              </div>

              <div className="py-5 space-y-1.5">
                <h3 className="font-display text-2xl text-[#2D221B]">Умови використання</h3>
                <p className="text-[14px] leading-[1.65] text-[#49382D]">
                  Термін дії — 2 місяці з дати покупки. Активація за номером сертифіката через
                  Direct, телефон або онлайн-запис.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#343B2C] text-[#F7F3EB] text-[13px] font-medium rounded-xs hover:bg-[#262B20] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Замовити сертифікат</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#49382D]/35 text-[#2D221B] text-[13px] font-medium rounded-xs hover:bg-[#FCF9F4] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Електронний сертифікат</span>
                </a>
                <a
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#49382D]/35 text-[#2D221B] text-[13px] font-medium rounded-xs hover:bg-[#FCF9F4] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Паперовий сертифікат</span>
                </a>
              </div>
              <p className="text-[13px] text-[#49382D]">
                Для замовлення напишіть нам у Direct в Instagram{' '}
                <a
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium underline text-[#2D221B]"
                >
                  @tilo.lviv
                </a>
                — адміністратор допоможе обрати формат та номінал.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
