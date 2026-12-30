import { ArrowUpRight, Clock, ExternalLink, MapPin } from 'lucide-react';
import { HOLIDAY_BANNER, LINKS, PHOTOS, STUDIO_LOCATIONS } from '../data/tiloData';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

export function ContactsSection() {
  return (
    <section id="contacts" className="py-20 sm:py-28 bg-[#F7F3EB] border-t border-[#D9C8B2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#D9C8B2]">
          <div className="max-w-2xl space-y-3">
            <p className="text-[12px] tracking-[0.12em] text-[#777D61] font-medium">
              Контакти та локації
            </p>
            <h2 className="font-display text-[clamp(2.1rem,3.5vw,3.15rem)] leading-[1.08] font-normal text-[#2D221B] text-balance">
              Дві студії у Львові — щодня 10:00–21:00
            </h2>
          </div>

          <a
            href={LINKS.mapsAll}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#343B2C] border-b border-[#343B2C]/45 pb-1 hover:border-[#343B2C] whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Відкрити Google Maps</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </Reveal>

        {/* Optional Editable Holiday Schedule Banner (disabled until dates are confirmed) */}
        {HOLIDAY_BANNER.enabled && (
          <div className="mt-8 bg-[#E8DDCD] border border-[#D9C8B2] rounded-xs px-5 py-4 text-[14px] text-[#2D221B]">
            <strong className="font-medium">{HOLIDAY_BANNER.title}:</strong>{' '}
            <span>{HOLIDAY_BANNER.message}</span>
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Locations Cards */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            {STUDIO_LOCATIONS.map((location) => (
              <Reveal
                key={location.id}
                className="bg-[#FCF9F4] border border-[#D9C8B2] rounded-xs p-7 sm:p-8 space-y-5"
              >
                <div className="space-y-1">
                  <p className="text-[12px] tracking-[0.08em] text-[#777D61] font-medium">
                    ТІЛО · {location.district}
                  </p>
                  <h3 className="font-display text-3xl text-[#2D221B]">
                    {location.title}
                  </h3>
                </div>

                <div className="space-y-2.5 text-[14px] text-[#49382D] border-t border-[#D9C8B2]/70 pt-4">
                  <p className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#777D61] shrink-0" aria-hidden="true" />
                    <span className="tabular-nums font-medium text-[#2D221B]">
                      {location.hours}
                    </span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#777D61] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{location.note}</span>
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={LINKS.booking}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#343B2C] text-[#F7F3EB] text-[13px] font-medium rounded-xs hover:bg-[#262B20] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Записатися онлайн</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={location.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#49382D]/35 text-[#2D221B] text-[13px] font-medium rounded-xs hover:bg-[#E8DDCD] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Прокласти маршрут</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            ))}

            <div className="bg-[#E8DDCD] border border-[#D9C8B2] rounded-xs px-7 py-5 flex flex-wrap items-center justify-between gap-4 text-[14px]">
              <span className="text-[#49382D]">Запис, сертифікати та запитання у Direct:</span>
              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#2D221B] border-b border-[#2D221B]/45 pb-0.5 hover:border-[#2D221B] whitespace-nowrap"
              >
                <span>instagram.com/tilo.lviv</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Real Building Exterior + Tea Lounge Photos */}
          <Reveal delayMs={80} className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch">
            <figure className="col-span-6 flex flex-col gap-2">
              <div className="flex-1 overflow-hidden rounded-xs border border-[#D9C8B2] bg-[#E8DDCD] aspect-[3/5]">
                <SmartImage
                  src={PHOTOS.buildingExterior.src}
                  fallbackUrl={PHOTOS.buildingExterior.originalUrl}
                  alt={PHOTOS.buildingExterior.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-[12px] text-[#49382D]">
                Локація студії у Львові
              </figcaption>
            </figure>

            <figure className="col-span-6 flex flex-col gap-2">
              <div className="flex-1 overflow-hidden rounded-xs border border-[#D9C8B2] bg-[#E8DDCD] aspect-[3/5]">
                <SmartImage
                  src={PHOTOS.loungeTea.src}
                  fallbackUrl={PHOTOS.loungeTea.originalUrl}
                  alt={PHOTOS.loungeTea.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-[12px] text-[#49382D]">
                Зона відпочинку та чаювання
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
