import { Check, ExternalLink } from 'lucide-react';
import { LINKS, PHOTOS } from '../data/tiloData';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

const BOT_FEATURES = [
  'Персональні вправи від майстра',
  'Відеопояснення вправ',
  'Готові комплекси для всього тіла',
  'База щоденного відновлення',
  'Закриті бонуси та пропозиції',
];

export function TiloClubSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#E8DDCD] border-t border-[#D9C8B2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Phone Visuals */}
          <Reveal className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 sm:gap-5 items-center">
              <div className="col-span-7 overflow-hidden rounded-xs border border-[#D9C8B2] bg-[#FCF9F4] shadow-[0_14px_36px_rgba(73,56,45,0.09)]">
                <SmartImage
                  src={PHOTOS.tiloClubPhone.src}
                  fallbackUrl={PHOTOS.tiloClubPhone.originalUrl}
                  alt={PHOTOS.tiloClubPhone.alt}
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="col-span-5 overflow-hidden rounded-xs border border-[#D9C8B2] bg-[#FCF9F4] shadow-[0_12px_30px_rgba(73,56,45,0.08)]">
                <SmartImage
                  src={PHOTOS.telegramBot.src}
                  fallbackUrl={PHOTOS.telegramBot.originalUrl}
                  alt={PHOTOS.telegramBot.alt}
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </Reveal>

          {/* Editorial Content */}
          <Reveal delayMs={80} className="lg:col-span-6 space-y-7">
            <div className="space-y-3">
              <p className="text-[12px] tracking-[0.12em] text-[#343B2C] font-medium">
                Приватний Telegram-бот для гостей
              </p>
              <h2 className="font-display text-[clamp(2.1rem,3.5vw,3.15rem)] leading-[1.08] font-normal text-[#2D221B] text-balance">
                TiloClub — турбота після візиту
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#49382D]">
                Після сеансу турбота не закінчується. У нашому закритому Telegram-боті зібрані
                матеріали, які допомагають підтримувати результат між візитами.
              </p>
            </div>

            <ul className="divide-y divide-[#49382D]/18 border-t border-b border-[#49382D]/18">
              {BOT_FEATURES.map((item) => (
                <li
                  key={item}
                  className="py-3.5 flex items-center gap-3 text-[15px] text-[#2D221B]"
                >
                  <Check className="w-4 h-4 text-[#343B2C] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={LINKS.telegramBot}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#343B2C] text-[#F7F3EB] text-[13px] font-medium rounded-xs hover:bg-[#262B20] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Перейти в TiloClub</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#49382D]/35 text-[#2D221B] text-[13px] font-medium rounded-xs hover:bg-[#FCF9F4] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Написати «БОТ» у Direct</span>
                </a>
              </div>
              <p className="text-[13px] text-[#49382D]">
                Щоб отримати доступ, напишіть слово <strong className="font-semibold text-[#2D221B]">«БОТ»</strong> в Instagram Direct{' '}
                <a
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-[#2D221B]"
                >
                  @tilo.lviv
                </a>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
