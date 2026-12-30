import { useEffect, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { LINKS, STUDIO_GALLERY, type StudioPhoto } from '../data/tiloData';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

type GalleryFilter = 'all' | 'interior' | 'session';

export function AboutGallery() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightbox, setLightbox] = useState<StudioPhoto | null>(null);

  const items =
    filter === 'all'
      ? STUDIO_GALLERY
      : STUDIO_GALLERY.filter((item) => item.category === filter);

  useEffect(() => {
    if (!lightbox) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox]);

  return (
    <section id="about" className="py-20 sm:py-28 bg-[#FCF9F4]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#D9C8B2]">
          <div className="max-w-2xl space-y-3">
            <p className="text-[12px] tracking-[0.12em] text-[#777D61] font-medium">
              Про студію
            </p>
            <h2 className="font-display text-[clamp(2.1rem,3.6vw,3.2rem)] leading-[1.08] font-normal text-[#2D221B] text-balance">
              Атмосфера наших двох студій у реальних світлинах
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#49382D]">
              У «ТІЛО» немає шаблонних сценаріїв чи зайвого шуму — лише спокійні кабінети,
              натуральні матеріали, уважна діагностика та команда, яка постійно навчається.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <div
              role="tablist"
              aria-label="Фільтр світлин студії"
              className="inline-flex items-center gap-1 p-1 bg-[#E8DDCD] rounded-xs"
            >
              {[
                { id: 'all' as const, label: 'Усі фото' },
                { id: 'interior' as const, label: 'Інтер’єр' },
                { id: 'session' as const, label: 'Сеанси' },
              ].map((tab) => (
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
          </div>
        </Reveal>

        {/* Crisp Framed Photo Grid (kept near natural resolution so photos stay sharp) */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((photo, idx) => (
            <Reveal key={photo.id} delayMs={(idx % 4) * 50}>
              <button
                type="button"
                onClick={() => setLightbox(photo)}
                className="group block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#343B2C]"
              >
                <div className="overflow-hidden rounded-xs border border-[#D9C8B2] bg-[#E8DDCD] aspect-[4/5]">
                  <SmartImage
                    src={photo.src}
                    fallbackUrl={photo.originalUrl}
                    alt={photo.alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-2.5 text-[12px] sm:text-[13px] text-[#49382D] group-hover:text-[#2D221B] transition-colors">
                  {photo.caption}
                </p>
              </button>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href={LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#343B2C] border-b border-[#343B2C]/45 pb-1 hover:border-[#343B2C] transition-colors"
          >
            <span>Більше фото студії в Instagram</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Simple Accessible Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.caption}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-[#2D221B]/85 backdrop-blur-xs p-5 flex items-center justify-center"
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Закрити перегляд"
            className="fixed top-5 right-5 inline-flex items-center justify-center w-11 h-11 rounded-xs bg-[#F7F3EB] text-[#2D221B] hover:bg-[#E8DDCD] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-lg w-full bg-[#F7F3EB] border border-[#D9C8B2] rounded-xs p-3 sm:p-4 space-y-3"
          >
            <div className="overflow-hidden rounded-xs bg-[#E8DDCD] flex items-center justify-center max-h-[72vh]">
              <SmartImage
                src={lightbox.src}
                fallbackUrl={lightbox.originalUrl}
                alt={lightbox.alt}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
            <div className="flex items-center justify-between gap-4 px-1">
              <p className="text-[13px] text-[#2D221B] font-medium">{lightbox.caption}</p>
              <a
                href={lightbox.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] text-[#343B2C] underline whitespace-nowrap shrink-0"
              >
                Оригінал
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
