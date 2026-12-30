import { useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { LINKS, PHOTOS } from '../data/tiloData';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

type ServiceTabId = 'request' | 'bodywork' | 'relax' | 'founder' | 'complex';

const TABS: { id: ServiceTabId; label: string }[] = [
  { id: 'request', label: 'Масаж за вашим запитом' },
  { id: 'bodywork', label: 'Body Work' },
  { id: 'relax', label: 'Релакс і Баланс' },
  { id: 'founder', label: 'Масаж у засновника' },
  { id: 'complex', label: 'Комплекси візитів' },
];

interface PriceRowProps {
  label: string;
  price: string;
  meta?: string;
}

function PriceRow({ label, price, meta }: PriceRowProps) {
  return (
    <div className="py-4 flex items-baseline justify-between gap-4 border-b border-[#D9C8B2]">
      <div>
        <span className="text-[15px] font-medium text-[#2D221B]">{label}</span>
        {meta && <span className="block text-[12px] text-[#49382D]/80 mt-0.5">{meta}</span>}
      </div>
      <span className="font-display text-[26px] leading-none text-[#2D221B] tabular-nums whitespace-nowrap shrink-0">
        {price}
      </span>
    </div>
  );
}

function BookAction({ label = 'Записатися онлайн' }: { label?: string }) {
  return (
    <a
      href={LINKS.booking}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-6 py-3 bg-[#343B2C] text-[#F7F3EB] text-[13px] font-medium rounded-xs hover:bg-[#262B20] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#343B2C]"
    >
      <span>{label}</span>
      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
    </a>
  );
}

export function ServicesSection() {
  const [activeTab, setActiveTab] = useState<ServiceTabId>('request');

  return (
    <section id="services" className="py-20 sm:py-28 bg-[#FCF9F4] border-t border-[#D9C8B2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-[12px] tracking-[0.12em] text-[#777D61] font-medium">
              Послуги та ціни
            </p>
            <h2 className="font-display text-[clamp(2.1rem,3.6vw,3.2rem)] leading-[1.08] font-normal text-[#2D221B] text-balance">
              Прозорі формати та точна вартість візитів
            </h2>
            <p className="text-[15px] leading-[1.65] text-[#49382D]">
              Перед кожним сеансом — коротка консультація та підбір технік під ваш стан. Усі записи
              здійснюються через офіційну систему онлайн-бронювання.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[13px] shrink-0">
            <a
              href={LINKS.highlightPrice}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#343B2C] border-b border-[#343B2C]/45 pb-0.5 hover:border-[#343B2C] whitespace-nowrap"
            >
              <span>Прайс в Instagram</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={LINKS.highlightPriceAlt}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#49382D] border-b border-[#49382D]/35 pb-0.5 hover:border-[#49382D] whitespace-nowrap"
            >
              <span>Ще один прайс</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {/* 5 Functional Tabs */}
        <div
          role="tablist"
          aria-label="Категорії послуг"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 border-b border-[#D9C8B2]"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 text-[13px] font-medium rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#343B2C] ${
                  active
                    ? 'bg-[#343B2C] text-[#F7F3EB]'
                    : 'bg-[#F7F3EB] text-[#49382D] border border-[#D9C8B2] hover:bg-[#E8DDCD]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Tab Content */}
        <div className="pt-10 lg:pt-12">
          {activeTab === 'request' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-8 space-y-10">
                <div className="space-y-3">
                  <h3 className="font-display text-3xl text-[#2D221B]">
                    Масаж за вашим запитом
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-[#49382D]">
                    Індивідуальне поєднання технік залежно від стану вашого тіла: глибокотканинна
                    робота, м’якотканинні техніки, спортивне відновлення, стрейчинг, робота з
                    тригерними точками, міофасціальний реліз, блейди, вакуумні банки та перкусійний
                    масаж.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div>
                    <p className="text-[12px] tracking-[0.08em] text-[#777D61] font-medium mb-2">
                      Швидкий формат
                    </p>
                    <div className="border-t border-[#D9C8B2]">
                      <PriceRow label="30 хвилин" price="1 000 грн" />
                      <PriceRow label="45 хвилин" price="1 200 грн" />
                    </div>
                  </div>
                  <div>
                    <p className="text-[12px] tracking-[0.08em] text-[#777D61] font-medium mb-2">
                      Основний формат
                    </p>
                    <div className="border-t border-[#D9C8B2]">
                      <PriceRow label="60 хвилин" price="1 400 грн" />
                      <PriceRow label="90 хвилин" price="1 800 грн" />
                      <PriceRow label="120 хвилин" price="2 300 грн" />
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-[12px] tracking-[0.08em] text-[#777D61] font-medium mb-2">
                    Додаткові опції
                  </p>
                  <div className="border-t border-[#D9C8B2]">
                    <PriceRow label="Суха голка" meta="10–15 хв" price="200–400 грн" />
                    <PriceRow label="Мікрострумова терапія" meta="10–15 хв" price="600 грн" />
                    <PriceRow label="Compex-терапія" meta="30 хв" price="600 грн" />
                  </div>
                  <p className="mt-4 text-[13px] leading-[1.6] text-[#49382D]/85">
                    Примітка: у матеріалах студії також згадані окремі послуги за ціною 1 000 грн / 45 хв —
                    уточнити конкретний перелік можна в адміністратора або в онлайн-записі.
                  </p>
                </div>

                <div className="pt-2">
                  <BookAction />
                </div>
              </div>

              <aside className="lg:col-span-4 space-y-4">
                <div className="overflow-hidden rounded-xs border border-[#D9C8B2] bg-[#E8DDCD] aspect-[4/5]">
                  <SmartImage
                    src={PHOTOS.legStretch.src}
                    fallbackUrl={PHOTOS.legStretch.originalUrl}
                    alt={PHOTOS.legStretch.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-[13px] leading-[1.6] text-[#49382D]">
                  Техніки та інтенсивність завжди узгоджуються з вами перед початком та під час роботи.
                </p>
              </aside>
            </div>
          )}

          {activeTab === 'bodywork' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-7 space-y-7">
                <div className="space-y-3">
                  <h3 className="font-display text-3xl text-[#2D221B]">Body Work</h3>
                  <p className="text-[15px] leading-[1.7] text-[#49382D]">
                    Індивідуальна робота при м’язовому напруженні, дискомфорті, обмеженій рухливості
                    та фізичному перевантаженні. Кожна сесія охоплює: консультацію, оцінку стану,
                    пояснення плану, підбір технік, саму роботу та рекомендації для відновлення.
                  </p>
                </div>

                <div className="border-t border-[#D9C8B2]">
                  <PriceRow label="45 хвилин" price="1 200 грн" />
                  <PriceRow label="60 хвилин" price="1 400 грн" />
                </div>

                <div className="bg-[#F7F3EB] border border-[#D9C8B2] rounded-xs p-5 space-y-2 text-[13px] leading-[1.65] text-[#49382D]">
                  <p className="font-medium text-[#2D221B]">Важливо про очікування та безпеку</p>
                  <p>
                    За потреби курс візитів обговорюється індивідуально. Ми не даємо гарантій
                    миттєвого зникнення болю та завжди рекомендуємо звернутися до лікаря при нових,
                    сильних або незрозумілих симптомах — особливо за наявності оніміння.
                  </p>
                </div>

                <BookAction />
              </div>

              <aside className="lg:col-span-5 space-y-4">
                <div className="overflow-hidden rounded-xs border border-[#D9C8B2] bg-[#E8DDCD] aspect-[4/5]">
                  <SmartImage
                    src={PHOTOS.backHands.src}
                    fallbackUrl={PHOTOS.backHands.originalUrl}
                    alt={PHOTOS.backHands.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </aside>
            </div>
          )}

          {activeTab === 'relax' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-3">
                  <h3 className="font-display text-3xl text-[#2D221B]">Релакс і Баланс</h3>
                  <p className="text-[15px] leading-[1.7] text-[#49382D]">
                    Сповільнення, м’який ритм та дбайливе перезавантаження. Формати релаксації
                    включають роботу з тілом і обличчям.
                  </p>
                </div>

                <div className="space-y-8">
                  <div>
                    <p className="text-[12px] tracking-[0.08em] text-[#777D61] font-medium mb-2">
                      Релакс-масаж (тіло та обличчя)
                    </p>
                    <div className="border-t border-[#D9C8B2]">
                      <PriceRow label="60 хвилин" price="1 400 грн" />
                      <PriceRow label="90 хвилин" price="1 800 грн" />
                      <PriceRow label="120 хвилин" price="2 300 грн" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <p className="text-[12px] tracking-[0.08em] text-[#777D61] font-medium mb-2">
                        Аромамасаж
                      </p>
                      <div className="border-t border-[#D9C8B2]">
                        <PriceRow label="60 хвилин" price="1 500 грн" />
                        <PriceRow label="90 хвилин" price="1 900 грн" />
                      </div>
                    </div>
                    <div>
                      <p className="text-[12px] tracking-[0.08em] text-[#777D61] font-medium mb-2">
                        Стоун-масаж
                      </p>
                      <div className="border-t border-[#D9C8B2]">
                        <PriceRow label="90 хвилин" price="2 000 грн" />
                      </div>
                    </div>
                  </div>
                </div>

                <BookAction />
              </div>

              <aside className="lg:col-span-5">
                <div className="overflow-hidden rounded-xs border border-[#D9C8B2] bg-[#E8DDCD] aspect-[4/5]">
                  <SmartImage
                    src={PHOTOS.mirrorSession.src}
                    fallbackUrl={PHOTOS.mirrorSession.originalUrl}
                    alt={PHOTOS.mirrorSession.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </aside>
            </div>
          )}

          {activeTab === 'founder' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-7 space-y-7">
                <div className="space-y-3">
                  <p className="text-[12px] tracking-[0.08em] text-[#777D61] font-medium">
                    Засновник студії · фізичний терапевт · 7+ років досвіду
                  </p>
                  <h3 className="font-display text-3xl text-[#2D221B]">
                    Масаж у засновника — Олександр
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-[#49382D]">
                    Персоналізована робота з тілом, де кожна техніка підбирається під ваші запити,
                    цілі та реакцію організму. Олександр також проводить внутрішнє навчання й
                    супервізію усієї команди «ТІЛО».
                  </p>
                </div>

                <div className="border-t border-[#D9C8B2]">
                  <PriceRow label="45 хвилин" price="1 450 грн" />
                  <PriceRow label="60 хвилин" price="1 700 грн" />
                  <PriceRow label="90 хвилин" price="2 100 грн" />
                  <PriceRow label="120 хвилин" price="2 600 грн" />
                </div>

                <BookAction label="Записатися онлайн" />
              </div>

              <aside className="lg:col-span-5">
                <div className="overflow-hidden rounded-xs border border-[#D9C8B2] bg-[#E8DDCD] aspect-[4/5]">
                  <SmartImage
                    src={PHOTOS.neckWork.src}
                    fallbackUrl={PHOTOS.neckWork.originalUrl}
                    alt={PHOTOS.neckWork.alt}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </aside>
            </div>
          )}

          {activeTab === 'complex' && (
            <div className="space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
                {/* Complex 1 */}
                <article className="bg-[#F7F3EB] border border-[#D9C8B2] rounded-xs p-7 sm:p-9 flex flex-col justify-between gap-8">
                  <div className="space-y-5">
                    <div>
                      <p className="text-[12px] tracking-[0.08em] text-[#777D61] font-medium">
                        Комплекс 1
                      </p>
                      <h3 className="font-display text-3xl text-[#2D221B] mt-1">
                        Одна проблемна зона та додаткові техніки
                      </h3>
                    </div>

                    <div className="border-t border-[#D9C8B2]">
                      <PriceRow
                        label="5 сеансів"
                        meta="Знижка 7% · термін дії 1,5 місяця"
                        price="5 580 грн"
                      />
                      <PriceRow
                        label="10 сеансів"
                        meta="Знижка 10% · термін дії 2,5 місяця"
                        price="10 800 грн"
                      />
                    </div>
                  </div>
                  <div>
                    <BookAction label="Записатися онлайн" />
                  </div>
                </article>

                {/* Complex 2 */}
                <article className="bg-[#F7F3EB] border border-[#D9C8B2] rounded-xs p-7 sm:p-9 flex flex-col justify-between gap-8">
                  <div className="space-y-5">
                    <div>
                      <p className="text-[12px] tracking-[0.08em] text-[#777D61] font-medium">
                        Комплекс 2
                      </p>
                      <h3 className="font-display text-3xl text-[#2D221B] mt-1">
                        Загальний масаж та додаткові техніки
                      </h3>
                    </div>

                    <div className="border-t border-[#D9C8B2]">
                      <PriceRow label="5 × 60 хвилин" price="6 500 грн" />
                      <PriceRow label="5 × 90 хвилин" price="8 370 грн" />
                      <PriceRow label="10 × 60 хвилин" price="12 600 грн" />
                      <PriceRow label="10 × 90 хвилин" price="16 200 грн" />
                    </div>
                  </div>
                  <div>
                    <BookAction label="Записатися онлайн" />
                  </div>
                </article>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
