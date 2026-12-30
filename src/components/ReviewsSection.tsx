import { ExternalLink, Play } from 'lucide-react';
import { LINKS, PHOTOS } from '../data/tiloData';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 sm:py-28 bg-[#FCF9F4] border-t border-[#D9C8B2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#D9C8B2]">
          <div className="max-w-2xl space-y-3">
            <p className="text-[12px] tracking-[0.12em] text-[#777D61] font-medium">
              Кейси та відгуки
            </p>
            <h2 className="font-display text-[clamp(2.1rem,3.5vw,3.15rem)] leading-[1.08] font-normal text-[#2D221B] text-balance">
              Реальні історії гостей та життя студії
            </h2>
            <p className="text-[15px] leading-[1.65] text-[#49382D]">
              Ми не вигадуємо тексти відгуків — усі реальні відгуки, відеоогляд студії та розібрані
              кейси доступні безпосередньо в нашому Instagram.
            </p>
          </div>
          <a
            href={LINKS.highlightCases}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#343B2C] border-b border-[#343B2C]/45 pb-1 hover:border-[#343B2C] whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Дивитися «Кейси» в Instagram</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Reviews Video Card */}
          <Reveal className="lg:col-span-4 flex">
            <a
              href={LINKS.reviewsVideo}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full bg-[#F7F3EB] border border-[#D9C8B2] rounded-xs overflow-hidden flex flex-col justify-between transition-colors hover:border-[#777D61]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#E8DDCD]">
                <SmartImage
                  src={PHOTOS.sessionDoorMood.src}
                  fallbackUrl={PHOTOS.sessionDoorMood.originalUrl}
                  alt="Перегляд відео з відгуками клієнтів студії ТІЛО"
                  className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#2D221B]/65 via-transparent to-transparent"
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#F7F3EB]/95 text-[#2D221B] shadow-md transition-transform duration-200 group-hover:scale-105">
                    <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </span>
              </div>
              <div className="p-6 space-y-2">
                <p className="text-[11px] tracking-[0.08em] text-[#777D61] font-medium">
                  Відео в Instagram
                </p>
                <h3 className="font-display text-2xl text-[#2D221B]">Відгуки клієнтів</h3>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#343B2C] pt-1">
                  <span>Переглянути відео</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </a>
          </Reveal>

          {/* Studio Video Card */}
          <Reveal delayMs={70} className="lg:col-span-4 flex">
            <a
              href={LINKS.studioVideo}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full bg-[#F7F3EB] border border-[#D9C8B2] rounded-xs overflow-hidden flex flex-col justify-between transition-colors hover:border-[#777D61]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#E8DDCD]">
                <SmartImage
                  src={PHOTOS.sessionDoorWarm.src}
                  fallbackUrl={PHOTOS.sessionDoorWarm.originalUrl}
                  alt="Відео про студію ТІЛО у Львові"
                  className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#2D221B]/65 via-transparent to-transparent"
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#F7F3EB]/95 text-[#2D221B] shadow-md transition-transform duration-200 group-hover:scale-105">
                    <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </span>
              </div>
              <div className="p-6 space-y-2">
                <p className="text-[11px] tracking-[0.08em] text-[#777D61] font-medium">
                  Відео в Instagram
                </p>
                <h3 className="font-display text-2xl text-[#2D221B]">Відео про студію</h3>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#343B2C] pt-1">
                  <span>Переглянути відео</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </a>
          </Reveal>

          {/* Real Case Example Block */}
          <Reveal delayMs={140} className="lg:col-span-4 flex">
            <article className="w-full bg-[#E8DDCD] border border-[#D9C8B2] rounded-xs p-7 sm:p-8 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <p className="text-[12px] tracking-[0.08em] text-[#343B2C] font-medium">
                  Приклад реального запиту
                </p>
                <h3 className="font-display text-3xl leading-[1.15] text-[#2D221B]">
                  Робота із запитом волонтера
                </h3>
                <p className="text-[15px] leading-[1.7] text-[#49382D]">
                  У студії працювали із запитом волонтера, який звернувся через дискомфорт у шиї та
                  попереку після тривалих фізичних навантажень. У таких випадках план сеансів і
                  техніки підбираються індивідуально після консультації — без шаблонних обіцянок чи
                  медичних діагнозів.
                </p>
              </div>

              <div className="pt-5 border-t border-[#49382D]/20 space-y-3">
                <a
                  href={LINKS.highlightCases}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-[#343B2C] border-b border-[#343B2C]/45 pb-0.5 hover:border-[#343B2C]"
                >
                  <span>Усі кейси в Instagram Highlights</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <p className="text-[12px] text-[#49382D]/80">
                  Більше живих відгуків — у нашому профілі{' '}
                  <a
                    href={LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    @tilo.lviv
                  </a>
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
