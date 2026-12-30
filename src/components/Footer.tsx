import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { LINKS, PHOTOS, STUDIO_LOCATIONS } from '../data/tiloData';

export function Footer() {
  return (
    <footer className="bg-[#2D221B] text-[#E8DDCD] border-t border-[#F7F3EB]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#F7F3EB]/12">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-5">
            <a href="#top" className="inline-flex items-center gap-3 text-[#F7F3EB]">
              <span className="w-11 h-11 rounded-full overflow-hidden border border-[#D9C8B2]/40 shrink-0">
                <img
                  src={PHOTOS.logo.src}
                  alt="ТІЛО"
                  className="w-full h-full object-cover scale-[1.12]"
                />
              </span>
              <div>
                <span className="block font-display text-3xl tracking-[0.2em] leading-none">
                  ТІЛО
                </span>
                <span className="block text-[11px] tracking-[0.12em] text-[#D9C8B2] mt-1">
                  Місце відновлення · Львів
                </span>
              </div>
            </a>
            <p className="text-[14px] leading-[1.68] text-[#D9C8B2] max-w-xs">
              Індивідуальна робота з тілом та причиною болю без шаблонів. Консультація та
              діагностика перед кожним сеансом.
            </p>
            <div>
              <a
                href={LINKS.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F7F3EB] text-[#2D221B] text-[13px] font-medium rounded-xs hover:bg-[#E8DDCD] transition-colors whitespace-nowrap"
              >
                <span>Записатися онлайн</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-[12px] tracking-[0.08em] text-[#D9C8B2]/80">Навігація</p>
            <nav className="flex flex-col gap-2.5 text-[14px] text-[#E8DDCD]">
              <a href="#about" className="hover:text-[#F7F3EB] transition-colors w-fit">
                Про студію
              </a>
              <a href="#approach" className="hover:text-[#F7F3EB] transition-colors w-fit">
                Наш підхід
              </a>
              <a href="#services" className="hover:text-[#F7F3EB] transition-colors w-fit">
                Послуги та ціни
              </a>
              <a href="#team" className="hover:text-[#F7F3EB] transition-colors w-fit">
                Майстри
              </a>
              <a href="#certificates" className="hover:text-[#F7F3EB] transition-colors w-fit">
                Сертифікати
              </a>
              <a href="#offers" className="hover:text-[#F7F3EB] transition-colors w-fit">
                Акції
              </a>
              <a href="#reviews" className="hover:text-[#F7F3EB] transition-colors w-fit">
                Відгуки
              </a>
              <a href="#contacts" className="hover:text-[#F7F3EB] transition-colors w-fit">
                Контакти
              </a>
            </nav>
          </div>

          {/* Addresses & Socials */}
          <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-8 text-[14px]">
            <div className="space-y-4">
              <p className="text-[12px] tracking-[0.08em] text-[#D9C8B2]/80">Локації</p>
              {STUDIO_LOCATIONS.map((loc) => (
                <div key={loc.id} className="space-y-1">
                  <p className="text-[#F7F3EB] font-medium">{loc.title}</p>
                  <p className="text-[13px] text-[#D9C8B2] tabular-nums">{loc.hours}</p>
                  <a
                    href={loc.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[12px] text-[#D9C8B2] hover:text-[#F7F3EB] underline"
                  >
                    <span>Маршрут</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <p className="text-[12px] tracking-[0.08em] text-[#D9C8B2]/80">Офіційні ресурси</p>
              <div className="flex flex-col gap-2.5 text-[14px]">
                <a
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F7F3EB] transition-colors w-fit inline-flex items-center gap-1.5"
                >
                  <span>Instagram (@tilo.lviv)</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
                <a
                  href={LINKS.canvaTeam}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F7F3EB] transition-colors w-fit inline-flex items-center gap-1.5"
                >
                  <span>Команда майстрів</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
                <a
                  href={LINKS.telegramBot}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F7F3EB] transition-colors w-fit inline-flex items-center gap-1.5"
                >
                  <span>TiloClub у Telegram</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
                <a
                  href={LINKS.mapsAll}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F7F3EB] transition-colors w-fit inline-flex items-center gap-1.5"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-[#D9C8B2]/80">
          <p>© 2026 ТІЛО — Студія масажу та відновлення у Львові.</p>
          <p>Pet-friendly простір · Щодня 10:00–21:00</p>
        </div>
      </div>
    </footer>
  );
}
