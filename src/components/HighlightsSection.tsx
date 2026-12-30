import { ExternalLink } from 'lucide-react';
import { INSTAGRAM_HIGHLIGHTS, LINKS } from '../data/tiloData';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

export function HighlightsSection() {
  return (
    <section className="py-20 sm:py-24 bg-[#FCF9F4] border-t border-[#D9C8B2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-xl">
            <p className="text-[12px] tracking-[0.12em] text-[#777D61] font-medium">
              Instagram Highlights
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] font-normal text-[#2D221B]">
              Більше про ТІЛО в Instagram
            </h2>
          </div>
          <a
            href={LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#343B2C] border-b border-[#343B2C]/45 pb-1 hover:border-[#343B2C] whitespace-nowrap shrink-0"
          >
            <span>@tilo.lviv</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </Reveal>

        <div className="flex gap-5 overflow-x-auto no-scrollbar pb-4 -mx-5 px-5 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 sm:overflow-visible">
          {INSTAGRAM_HIGHLIGHTS.map((item, idx) => (
            <Reveal
              key={item.id}
              delayMs={idx * 45}
              className="w-[210px] shrink-0 sm:w-auto flex flex-col"
            >
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col h-full bg-[#F7F3EB] border border-[#D9C8B2] rounded-xs overflow-hidden transition-colors hover:border-[#777D61]"
              >
                <div className="aspect-[4/5] overflow-hidden bg-[#E8DDCD]">
                  <SmartImage
                    src={item.photo.src}
                    fallbackUrl={item.photo.originalUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="font-display text-[22px] leading-tight text-[#2D221B]">
                      {item.title}
                    </h3>
                    <p className="text-[12px] text-[#49382D]/80 mt-1">{item.subtitle}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#343B2C]">
                    <span>Переглянути в Instagram</span>
                    <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
