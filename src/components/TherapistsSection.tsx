import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, ExternalLink, Play } from 'lucide-react';
import { LINKS, THERAPISTS, THERAPIST_REELS } from '../data/tiloData';
import { Reveal } from './Reveal';

type LocationFilter = 'all' | 'вул. К. Левицького, 110' | 'вул. І. Кокорудза, 6';

export function TherapistsSection() {
  const [filter, setFilter] = useState<LocationFilter>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered =
    filter === 'all'
      ? THERAPISTS
      : THERAPISTS.filter((t) => t.locations.includes(filter));

  return (
    <section id="team" className="py-20 sm:py-28 bg-[#F7F3EB] border-t border-[#D9C8B2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#D9C8B2]">
          <div className="max-w-2xl space-y-4">
            <p className="text-[12px] tracking-[0.12em] text-[#777D61] font-medium">
              Наші майстри
            </p>
            <h2 className="font-display text-[clamp(2.1rem,3.6vw,3.2rem)] leading-[1.08] font-normal text-[#2D221B] text-balance">
              Команда, яка працює за єдиними стандартами
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#49382D]">
              Засновник студії — <strong className="font-medium text-[#2D221B]">Олександр</strong>{' '}
              (фізичний терапевт з 7+ роками досвіду). Уся команда регулярно відвідує внутрішнє
              навчання, розбирає складні кейси клієнтів, відпрацьовує техніки та перевіряє знання.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={LINKS.canvaTeam}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#343B2C] text-[#F7F3EB] text-[13px] font-medium rounded-xs hover:bg-[#262B20] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Познайомитися з майстрами</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={LINKS.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[#49382D]/35 text-[#2D221B] text-[13px] font-medium rounded-xs hover:bg-[#E8DDCD] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Записатися онлайн</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {/* Location Filter */}
        <div className="py-6 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Фільтр майстрів за локацією"
            className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-[#E8DDCD] rounded-xs"
          >
            {(
              [
                { id: 'all', label: 'Усі локації' },
                { id: 'вул. К. Левицького, 110', label: 'К. Левицького, 110' },
                { id: 'вул. І. Кокорудза, 6', label: 'І. Кокорудза, 6' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 text-[13px] font-medium rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#FCF9F4] text-[#2D221B] shadow-xs'
                    : 'text-[#49382D] hover:text-[#2D221B]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <p className="text-[12px] text-[#49382D]/85">
            Портрети та повні презентації — на{' '}
            <a
              href={LINKS.canvaTeam}
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-[#343B2C] hover:text-[#2D221B]"
            >
              офіційній сторінці команди
            </a>
          </p>
        </div>

        {/* Verified Typographic Therapist Cards (no invented photos!) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((therapist, idx) => {
            const isOpen = expandedId === therapist.id;
            return (
              <Reveal key={therapist.id} delayMs={(idx % 3) * 55}>
                <article className="h-full bg-[#FCF9F4] border border-[#D9C8B2] rounded-xs p-6 sm:p-7 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[12px] text-[#777D61] font-medium tabular-nums">
                          {therapist.experience}
                        </p>
                        <h3 className="font-display text-3xl leading-tight text-[#2D221B] mt-0.5">
                          {therapist.name}
                        </h3>
                        <p className="text-[13px] font-medium text-[#343B2C] mt-0.5">
                          {therapist.role}
                        </p>
                      </div>
                    </div>

                    <p className="text-[12px] text-[#49382D]/85 border-t border-[#D9C8B2]/70 pt-3">
                      {therapist.locations.join(' · ')}
                    </p>

                    <p className="text-[14px] leading-[1.65] text-[#49382D]">
                      {therapist.style}
                    </p>

                    {isOpen && (
                      <div className="pt-3 border-t border-[#D9C8B2]/70 space-y-2.5 text-[13px] leading-[1.6] text-[#49382D]">
                        <p>
                          <span className="font-medium text-[#2D221B]">Освіта та курси:</span>{' '}
                          {therapist.education}
                        </p>
                        <p>
                          <span className="font-medium text-[#2D221B]">Техніки:</span>{' '}
                          {therapist.techniques}
                        </p>
                        {therapist.notes && (
                          <p className="text-[#343B2C]">
                            <span className="font-medium">Важливі нюанси:</span>{' '}
                            {therapist.notes}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-[#D9C8B2] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : therapist.id)}
                      className="inline-flex items-center gap-1 text-[13px] font-medium text-[#49382D] hover:text-[#2D221B] cursor-pointer whitespace-nowrap"
                    >
                      <span>{isOpen ? 'Згорнути' : 'Дізнатися більше'}</span>
                      {isOpen ? (
                        <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>

                    <a
                      href={LINKS.booking}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[13px] font-medium text-[#343B2C] hover:text-[#2D221B] whitespace-nowrap"
                    >
                      <span>Записатися</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* 8 Real Instagram Therapist Videos Gallery */}
        <div className="mt-20 pt-14 border-t border-[#D9C8B2]">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-xl">
              <p className="text-[12px] tracking-[0.12em] text-[#777D61] font-medium">
                Відео про команду в Instagram
              </p>
              <h3 className="font-display text-3xl sm:text-4xl text-[#2D221B]">
                Почуйте, як працюють майстри «ТІЛО»
              </h3>
            </div>
            <a
              href={LINKS.canvaTeam}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-[#343B2C] border-b border-[#343B2C]/45 pb-0.5 hover:border-[#343B2C] whitespace-nowrap shrink-0"
            >
              <span>Дізнатися більше про команду</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {THERAPIST_REELS.map((reel, idx) => (
              <Reveal key={reel.id} delayMs={(idx % 4) * 45}>
                <article className="h-full bg-[#E8DDCD]/75 border border-[#D9C8B2] rounded-xs p-5 flex flex-col justify-between gap-6 transition-colors hover:bg-[#E8DDCD]">
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-display text-3xl text-[#777D61] leading-none tabular-nums">
                      {reel.index}
                    </span>
                    <a
                      href={reel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Переглянути відео ${reel.index} в Instagram`}
                      className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#343B2C] text-[#F7F3EB] hover:bg-[#262B20] transition-colors shrink-0"
                    >
                      <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[11px] tracking-[0.06em] text-[#777D61] font-medium">
                      Instagram Reel
                    </p>
                    <h4 className="font-display text-[23px] leading-snug text-[#2D221B]">
                      {reel.title}
                    </h4>
                    <p className="text-[12px] text-[#49382D]/80">{reel.subtitle}</p>
                  </div>

                  <div className="pt-3 border-t border-[#D9C8B2] flex items-center justify-between gap-2 text-[12px] font-medium">
                    <a
                      href={reel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#343B2C] hover:underline whitespace-nowrap"
                    >
                      Переглянути відео
                    </a>
                    <a
                      href={LINKS.booking}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#49382D] hover:text-[#2D221B] whitespace-nowrap"
                    >
                      Записатися
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
