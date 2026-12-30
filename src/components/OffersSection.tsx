import { ArrowUpRight } from 'lucide-react';
import { LINKS, SPECIAL_OFFERS } from '../data/tiloData';
import { Reveal } from './Reveal';

export function OffersSection() {
  return (
    <section id="offers" className="py-20 sm:py-28 bg-[#343B2C] text-[#F7F3EB]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#F7F3EB]/18">
          <div className="max-w-2xl space-y-3">
            <p className="text-[12px] tracking-[0.12em] text-[#D9C8B2] font-medium">
              Акції та особливі пропозиції
            </p>
            <h2 className="font-display text-[clamp(2.1rem,3.5vw,3.2rem)] leading-[1.08] font-normal text-[#F7F3EB] text-balance">
              Програма турботи для постійних і нових гостей
            </h2>
          </div>
          <a
            href={LINKS.booking}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#F7F3EB] text-[#2D221B] text-[13px] font-medium rounded-xs hover:bg-[#E8DDCD] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Записатися онлайн</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 lg:divide-x divide-[#F7F3EB]/18">
          {SPECIAL_OFFERS.map((offer, idx) => (
            <Reveal
              key={offer.id}
              delayMs={idx * 65}
              className={`py-8 lg:py-10 flex flex-col justify-between gap-6 ${
                idx === 0
                  ? 'lg:pr-7'
                  : idx === 3
                  ? 'lg:pl-7'
                  : 'lg:px-7'
              } ${idx >= 2 ? 'md:border-t md:border-[#F7F3EB]/18 lg:border-t-0' : ''} ${
                idx % 2 === 1 ? 'md:pl-7 lg:pl-7' : 'md:pr-7 lg:pr-7'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[12px] text-[#D9C8B2] font-medium tabular-nums">
                    {offer.index}.
                  </span>
                  <span className="text-[13px] font-medium text-[#D9C8B2] tabular-nums">
                    {offer.badge}
                  </span>
                </div>
                <h3 className="font-display text-[30px] leading-[1.12] font-normal text-[#F7F3EB]">
                  {offer.title}
                </h3>
                <p className="text-[14px] leading-[1.68] text-[#E8DDCD]">
                  {offer.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="pt-8 border-t border-[#F7F3EB]/18 text-[13px] leading-[1.65] text-[#D9C8B2] max-w-3xl">
          Знижки можуть накопичуватися згідно з правилами студії, але не сумуються між собою та не
          поширюються на подарункові сертифікати. Деталі уточнюйте у адміністратора в Instagram Direct.
        </div>
      </div>
    </section>
  );
}
