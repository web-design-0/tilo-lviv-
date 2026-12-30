import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { HOLIDAY_BANNER, LINKS, PHOTOS } from '../data/tiloData';

const NAV_LINKS = [
  { href: '#about', label: 'Про студію' },
  { href: '#approach', label: 'Наш підхід' },
  { href: '#services', label: 'Послуги та ціни' },
  { href: '#team', label: 'Майстри' },
  { href: '#certificates', label: 'Сертифікати' },
  { href: '#offers', label: 'Акції' },
  { href: '#reviews', label: 'Відгуки' },
  { href: '#contacts', label: 'Контакти' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F7F3EB]/95 backdrop-blur-md border-b border-[#D9C8B2] shadow-[0_2px_18px_rgba(73,56,45,0.05)]'
            : 'bg-[#F7F3EB]/85 backdrop-blur-sm border-b border-[#D9C8B2]/60'
        }`}
      >
        {/* Optional editable holiday schedule banner (disabled until confirmed) */}
        {HOLIDAY_BANNER.enabled && (
          <div className="bg-[#343B2C] text-[#F7F3EB] text-[12px] text-center py-2 px-4">
            <span className="font-medium">{HOLIDAY_BANNER.title}:</span>{' '}
            <span>{HOLIDAY_BANNER.message}</span>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4 lg:gap-6">
          {/* Brand wordmark */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 text-[#2D221B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#343B2C]"
          >
            <span className="w-8 h-8 rounded-full overflow-hidden border border-[#D9C8B2] shrink-0">
              <img
                src={PHOTOS.logo.src}
                alt="ТІЛО"
                className="w-full h-full object-cover scale-[1.12]"
              />
            </span>
            <span className="font-display text-2xl font-medium tracking-[0.2em]">
              ТІЛО
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Основна навігація"
            className="hidden xl:flex items-center gap-5 text-[13px] font-medium text-[#49382D]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#2D221B] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#343B2C] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={LINKS.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 sm:px-5 py-2.5 bg-[#343B2C] text-[#F7F3EB] text-[13px] font-medium rounded-xs hover:bg-[#262B20] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#343B2C]"
            >
              Записатися
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Відкрити меню"
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-xs text-[#2D221B] border border-[#D9C8B2] hover:bg-[#E8DDCD] transition-colors cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Навігація сайтом"
          className="fixed inset-0 z-50 bg-[#F7F3EB] text-[#2D221B] flex flex-col justify-between p-6 overflow-y-auto xl:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#D9C8B2] pb-4">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full overflow-hidden border border-[#D9C8B2]">
                <img
                  src={PHOTOS.logo.src}
                  alt="ТІЛО"
                  className="w-full h-full object-cover scale-[1.12]"
                />
              </span>
              <span className="font-display text-2xl font-medium tracking-[0.2em]">ТІЛО</span>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Закрити меню"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xs border border-[#D9C8B2] text-[#2D221B] hover:bg-[#E8DDCD] cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex flex-col py-6 divide-y divide-[#D9C8B2]/70">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-[28px] py-3 text-[#2D221B] hover:text-[#343B2C] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="space-y-4 pt-4 border-t border-[#D9C8B2]">
            <a
              href={LINKS.booking}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center py-3.5 px-6 bg-[#343B2C] text-[#F7F3EB] text-[14px] font-medium rounded-xs hover:bg-[#262B20] transition-colors"
            >
              Записатися онлайн
            </a>
            <div className="flex items-center justify-between text-[12px] text-[#49382D]/80">
              <span>Львів · Щодня 10:00–21:00</span>
              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#2D221B]"
              >
                @tilo.lviv
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
