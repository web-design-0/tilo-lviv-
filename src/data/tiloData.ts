export const LINKS = {
  booking: 'https://ionline.cc/k5Yzpm4X?m=no_matter&s=branch',
  bookingShort: 'https://ionline.cc/k5Yzpm4X',
  instagram: 'https://www.instagram.com/tilo.lviv/',
  canvaTeam: 'https://xn--80aqckwfh.canva.link',
  telegramBot: 'https://t.me/tilo_club_bot',
  mapsAll: 'https://maps.app.goo.gl/NcjU6eZhPoXaGX2G8',
  mapsLevytskoho: 'https://maps.google.com/?q=вул.+Костя+Левицького+110+Львів',
  mapsKokorudza: 'https://maps.google.com/?q=вул.+Іллі+Кокорудза+6+Львів',
  reviewsVideo:
    'https://www.instagram.com/p/DfUxT8sjMZc/?utm_source=ig_web_copy_link&hvrq=NTc4MTIwNjQ2YQ==',
  studioVideo:
    'https://www.instagram.com/p/Dew0EEKDCoU/?utm_source=ig_web_copy_link&fqnt=NTc4MTIwNjQ2YQ==',
  highlightPrice: 'https://www.instagram.com/stories/highlights/18108813493931975/',
  highlightCases: 'https://www.instagram.com/stories/highlights/17999455457756292/',
  highlightTraining: 'https://www.instagram.com/stories/highlights/17958628215239152/',
  highlightPet: 'https://www.instagram.com/stories/highlights/18092724470476052/',
  highlightPriceAlt: 'https://www.instagram.com/stories/highlights/18133720531605218/',
  highlightApproach: 'https://www.instagram.com/stories/highlights/18092538122171782/',
} as const;

export const HOLIDAY_BANNER = {
  enabled: false,
  title: 'Святковий графік роботи',
  message: 'Графік на святкові дні буде опубліковано після підтвердження дат.',
};

export interface StudioPhoto {
  id: string;
  src: string;
  originalUrl: string;
  alt: string;
  caption: string;
  category: 'interior' | 'session' | 'brand';
  aspect: 'portrait' | 'landscape' | 'square';
}

export const PHOTOS = {
  logo: {
    src: '/src/assets/studio/photo_01.png',
    originalUrl: 'https://i.postimg.cc/hzXQdcq8/Snimok-ekrana-2026-12-30-v-12-53-25.png',
    alt: 'Офіційний логотип студії масажу та відновлення ТІЛО',
  },
  certCard: {
    src: '/src/assets/studio/photo_02.png',
    originalUrl: 'https://i.postimg.cc/Kk13MxyT/Snimok-ekrana-2026-12-30-v-12-55-12.png',
    alt: 'Подарунковий сертифікат ТІЛО у руках майстрині',
  },
  certEnvelope: {
    src: '/src/assets/studio/photo_03.png',
    originalUrl: 'https://i.postimg.cc/FdYkLNQH/Snimok-ekrana-2026-12-30-v-12-56-19.png',
    alt: 'Паперовий подарунковий сертифікат ТІЛО в естетичному конверті зі стрічкою',
  },
  tiloClubPhone: {
    src: '/src/assets/studio/photo_04.png',
    originalUrl: 'https://i.postimg.cc/06WJjrFh/Snimok-ekrana-2026-12-30-v-13-09-44.png',
    alt: 'Смартфон із відкритим Telegram-ботом TiloClub у зоні відпочинку студії',
  },
  comfortGraphic: {
    src: '/src/assets/studio/photo_05.png',
    originalUrl: 'https://i.postimg.cc/McPjHXNs/Snimok-ekrana-2026-12-30-v-13-10-32.png',
    alt: 'Інфографіка сервісу ТІЛО: кава та смаколики, душ, засоби гігієни',
  },
  petDog: {
    src: '/src/assets/studio/photo_06.png',
    originalUrl: 'https://i.postimg.cc/CZPf5dXc/Snimok-ekrana-2026-12-30-v-13-13-17.png',
    alt: 'Домашній улюбленець у кріслі студії ТІЛО — простір pet-friendly',
  },
  petCare: {
    src: '/src/assets/studio/photo_07.png',
    originalUrl: 'https://i.postimg.cc/QBxTjc4y/Snimok-ekrana-2026-12-30-v-13-13-32.png',
    alt: 'Турбота про улюбленців у студії ТІЛО: смаколики, свіжа водичка та увага',
  },
  clientCard: {
    src: '/src/assets/studio/photo_08.png',
    originalUrl: 'https://i.postimg.cc/McKQz1Pc/Snimok-ekrana-2026-12-30-v-13-20-28.png',
    alt: 'Індивідуальна карта клієнта студії ТІЛО',
  },
  bodySchema: {
    src: '/src/assets/studio/photo_09.png',
    originalUrl: 'https://i.postimg.cc/YvxFcd3g/Snimok-ekrana-2026-12-30-v-13-21-43.png',
    alt: 'Анатомічна схема тіла для фіксації зон дискомфорту під час консультації',
  },
  loungeSign: {
    src: '/src/assets/studio/photo_10.png',
    originalUrl: 'https://i.postimg.cc/TKZ34g8h/Snimok-ekrana-2026-12-30-v-13-35-20.png',
    alt: 'Зона очікування студії ТІЛО зі світловим логотипом та столиком для чаю',
  },
  sessionCurtain: {
    src: '/src/assets/studio/photo_11.png',
    originalUrl: 'https://i.postimg.cc/mP0g5Cxk/Snimok-ekrana-2026-12-30-v-13-35-25.png',
    alt: 'Майстер студії ТІЛО проводить відновлювальний сеанс масажу',
  },
  roomTriangle: {
    src: '/src/assets/studio/photo_12.png',
    originalUrl: 'https://i.postimg.cc/k2kgpKr5/Snimok-ekrana-2026-12-30-v-13-35-34.png',
    alt: 'Масажна кімната з трикутним дерев’яним стелажем і теплим світлом',
  },
  buildingExterior: {
    src: '/src/assets/studio/photo_13.png',
    originalUrl: 'https://i.postimg.cc/BjdnVHW6/Snimok-ekrana-2026-12-30-v-13-35-38.png',
    alt: 'Фасад будівлі студії ТІЛО у Львові із зеленим подвір’ям',
  },
  sessionDoorWarm: {
    src: '/src/assets/studio/photo_14.png',
    originalUrl: 'https://i.postimg.cc/5XZ2RLcN/Snimok-ekrana-2026-12-30-v-13-35-45.png',
    alt: 'Атмосферний момент сеансу в теплому освітленні студії ТІЛО',
  },
  sessionDoorMood: {
    src: '/src/assets/studio/photo_15.png',
    originalUrl: 'https://i.postimg.cc/RWjZDKrC/Snimok-ekrana-2026-12-30-v-13-35-49.png',
    alt: 'Індивідуальна робота з тілом у затишному кабінеті студії',
  },
  mirrorSession: {
    src: '/src/assets/studio/photo_16.png',
    originalUrl: 'https://i.postimg.cc/9DvQnZ3c/Snimok-ekrana-2026-12-30-v-13-35-56.png',
    alt: 'Віддзеркалення спокійного простору кабінету під час релакс-сеансу',
  },
  shoulderWork: {
    src: '/src/assets/studio/photo_17.png',
    originalUrl: 'https://i.postimg.cc/LJr8bLdH/Snimok-ekrana-2026-12-30-v-13-36-12.png',
    alt: 'Індивідуальна робота з плечовим поясом та верхньою частиною спини в студії ТІЛО',
  },
  backHands: {
    src: '/src/assets/studio/photo_18.png',
    originalUrl: 'https://i.postimg.cc/gxf2T89d/Snimok-ekrana-2026-12-30-v-13-36-18.png',
    alt: 'Детальна мануальна робота з тригерними зонами спини',
  },
  neckWork: {
    src: '/src/assets/studio/photo_19.png',
    originalUrl: 'https://i.postimg.cc/HrfkhXGd/Snimok-ekrana-2026-12-30-v-13-36-31.png',
    alt: 'Опрацювання шиї та плечей у світлому кабінеті студії ТІЛО',
  },
  loungeWall: {
    src: '/src/assets/studio/photo_20.png',
    originalUrl: 'https://i.postimg.cc/rDvwPx6L/Snimok-ekrana-2026-12-30-v-13-36-42.png',
    alt: 'Зона відпочинку студії з дерев’яними полицями та відгуками гостей',
  },
  legStretch: {
    src: '/src/assets/studio/photo_21.png',
    originalUrl: 'https://i.postimg.cc/xXW14Mrr/Snimok-ekrana-2026-12-30-v-13-36-50.png',
    alt: 'Спортивне відновлення та елементи стрейчингу в студії ТІЛО',
  },
  roomWoodWall: {
    src: '/src/assets/studio/photo_22.png',
    originalUrl: 'https://i.postimg.cc/w1SjGJCC/Snimok-ekrana-2026-12-30-v-13-37-08.png',
    alt: 'Кабінет студії ТІЛО зі стіною з натуральних дерев’яних зрізів',
  },
  loungeTea: {
    src: '/src/assets/studio/photo_23.png',
    originalUrl: 'https://i.postimg.cc/yDw8bcq4/Snimok-ekrana-2026-12-30-v-13-37-18.png',
    alt: 'Лаунж-зона студії ТІЛО зі світловою вивіскою, кріслами та чайним куточком',
  },
  teaTreats: {
    src: '/src/assets/studio/photo_24.png',
    originalUrl: 'https://i.postimg.cc/dh706nfv/Snimok-ekrana-2026-12-30-v-13-37-40.png',
    alt: 'Гарячий чай у френч-пресі та дерев’яна скринька зі смаколиками для гостей',
  },
  telegramBot: {
    src: '/src/assets/studio/photo_25.png',
    originalUrl: 'https://i.postimg.cc/21xWp0wq/Snimok-ekrana-2026-12-30-v-13-23-31.png',
    alt: 'Інтерфейс приватного Telegram-бота TiloClub',
  },
} as const;

export const STUDIO_GALLERY: StudioPhoto[] = [
  {
    id: 'g-1',
    ...PHOTOS.roomTriangle,
    caption: 'Кабінет із теплим світлом',
    category: 'interior',
    aspect: 'portrait',
  },
  {
    id: 'g-2',
    ...PHOTOS.backHands,
    caption: 'Точна робота з тригерами',
    category: 'session',
    aspect: 'portrait',
  },
  {
    id: 'g-3',
    ...PHOTOS.loungeWall,
    caption: 'Затишна зона очікування',
    category: 'interior',
    aspect: 'square',
  },
  {
    id: 'g-4',
    ...PHOTOS.neckWork,
    caption: 'Опрацювання шиї та плечей',
    category: 'session',
    aspect: 'portrait',
  },
  {
    id: 'g-5',
    ...PHOTOS.legStretch,
    caption: 'Стрейчинг та відновлення',
    category: 'session',
    aspect: 'portrait',
  },
  {
    id: 'g-6',
    ...PHOTOS.roomWoodWall,
    caption: 'Натуральне дерево та тиша',
    category: 'interior',
    aspect: 'portrait',
  },
  {
    id: 'g-7',
    ...PHOTOS.sessionDoorWarm,
    caption: 'Приватний простір без поспіху',
    category: 'session',
    aspect: 'portrait',
  },
  {
    id: 'g-8',
    ...PHOTOS.mirrorSession,
    caption: 'Спокій під час релакс-сеансу',
    category: 'interior',
    aspect: 'portrait',
  },
];

export const APPROACH_STEPS = [
  {
    num: '01',
    title: 'Консультація',
    text: 'Спокійна розмова перед початком про ваш спосіб життя, навантаження та очікування від візиту.',
  },
  {
    num: '02',
    title: 'Індивідуальна карта клієнта',
    text: 'Фіксуємо запит, алергії, перенесені травми та попередні звернення для послідовної роботи.',
  },
  {
    num: '03',
    title: 'Схема тіла',
    text: 'Відмічаємо ділянки напруги та дискомфорту на анатомічній схемі спереду, збоку та зі спини.',
  },
  {
    num: '04',
    title: 'Зона дискомфорту',
    text: 'Уточнюємо, де саме виникає обмеження рухливості чи втома та що її підсилює.',
  },
  {
    num: '05',
    title: 'Характер та інтенсивність болю',
    text: 'Оцінюємо гостроту, тривалість та комфортний для вас рівень впливу.',
  },
  {
    num: '06',
    title: 'Пальпація',
    text: 'М’яко досліджуємо тонус м’язів, фасції та локальні перевантажені ділянки.',
  },
  {
    num: '07',
    title: 'Підбір технік',
    text: 'Формуємо персональну комбінацію ручних та інструментальних прийомів під конкретний стан.',
  },
  {
    num: '08',
    title: 'Рекомендації після сеансу',
    text: 'Пояснюємо план відновлення, даємо прості поради та за бажанням підключаємо TiloClub.',
  },
];

export const COMFORT_ITEMS = [
  'Кожен етап пояснюється заздалегідь.',
  'Нічого не робиться без згоди клієнта.',
  'Можна обрати майстра-жінку або майстра-чоловіка.',
  'Pet-friendly — можна прийти з улюбленцем.',
  'Кава та смаколики у зоні очікування.',
  'Душ і засоби гігієни для вашого комфорту.',
  'Підказки щодо локації та паркування перед візитом.',
  'Регулярне внутрішнє навчання команди.',
];

export interface TherapistProfile {
  id: string;
  name: string;
  role: string;
  experience: string;
  locations: string[];
  education: string;
  techniques: string;
  style: string;
  notes?: string;
}

export const THERAPISTS: TherapistProfile[] = [
  {
    id: 'vitaliy',
    name: 'Віталій',
    role: 'Майстер масажу',
    experience: '3,5+ років практики',
    locations: ['вул. К. Левицького, 110'],
    education:
      'Фізична культура і спорт · класичний масаж · кінезіотейпування · курс «Метод сухої голки в роботі масажиста».',
    techniques:
      'М’якотканинний і глибокотканинний масаж, релізні техніки, робота з тригерними точками, стрейчинг, ПІР, спортивний та релакс-масаж.',
    style:
      'Від м’якої до глибокої інтенсивності. Працює зі складними запитами, допомагає з м’язовим напруженням, скутістю та відновленням після навантажень.',
    notes: 'Не працює з вагітними та дітьми.',
  },
  {
    id: 'vlad',
    name: 'Влад',
    role: 'Майстер масажу',
    experience: '4+ років практики',
    locations: ['вул. І. Кокорудза, 6'],
    education:
      'Бакалавр із фізичної терапії · базова школа масажу · семінар «Суха голка у практиці масажиста».',
    techniques:
      'М’якотканинний і глибокотканинний масаж, релізні техніки, робота з тригерними точками, стрейчинг, спортивний та релакс-масаж, ПІР.',
    style:
      'Спокійна робота без поспіху та різких рухів. Інтенсивність — від м’якої до глибокої. Працює зі складними запитами.',
  },
  {
    id: 'ruvym',
    name: 'Рувим',
    role: 'Майстер масажу',
    experience: '3,5+ років практики',
    locations: ['вул. К. Левицького, 110'],
    education:
      'Магістр ветеринарної медицини · класичний масаж · тайський стретчинг-масаж · курс «Метод сухої голки в роботі масажиста».',
    techniques:
      'М’якотканинний і глибокотканинний масаж, релізні техніки, робота з тригерними точками, стрейчинг, спортивний та ПІР.',
    style:
      'Від м’якої до глибокої інтенсивності. Уважний до деталей і реакції тіла на вплив. Працює зі складними запитами.',
    notes: 'Не працює з вагітними та дітьми, не виконує релакс-масаж та масаж обличчя.',
  },
  {
    id: 'tetiana',
    name: 'Тетяна',
    role: 'Майстриня масажу',
    experience: '5+ років практики',
    locations: ['вул. І. Кокорудза, 6', 'вул. К. Левицького, 110'],
    education:
      'Бакалавр «Логопед-реабілітолог» · мануальні та інструментальні техніки · анатомія за Томасом Маєром · майстер-клас із біомеханіки тіла.',
    techniques:
      'М’якотканинний і глибокотканинний масаж, релізні техніки, робота з тригерними точками, стрейчинг, спортивний та релакс-масаж, масаж обличчя.',
    style: 'Техніки та інтенсивність підбираються під запит, оцінку руху та відчуття комфорту клієнта.',
    notes: 'Не використовує суху голку.',
  },
  {
    id: 'maria',
    name: 'Марія',
    role: 'Майстриня масажу',
    experience: '2,5+ років практики',
    locations: ['вул. І. Кокорудза, 6', 'вул. К. Левицького, 110'],
    education:
      'Бакалавр «Біологія та здоров’я людини» · класичний і лімфодренажний масаж · кінезіотейпування · робота з больовим синдромом і тригерними точками.',
    techniques:
      'М’якотканинний і глибокотканинний масаж, релізні техніки, тригерні точки, стрейчинг, спортивний та релакс-масаж.',
    style: 'Від м’якої до глибокої інтенсивності. Пояснює процес та узгоджує всі етапи роботи.',
    notes: 'Працює з дітьми від 7 років.',
  },
  {
    id: 'karina',
    name: 'Каріна',
    role: 'Майстриня масажу',
    experience: '2,5+ років практики',
    locations: ['вул. І. Кокорудза, 6', 'вул. К. Левицького, 110'],
    education:
      'Школа масажу Profmed · базова школа масажу · курс «Метод сухої голки в роботі масажиста».',
    techniques:
      'М’якотканинний і глибокотканинний масаж, релізні техніки, робота з тригерними точками, стрейчинг, спортивний та релакс-масаж.',
    style: 'Делікатна манера роботи. Інтенсивність — від м’якої до глибшої, з увагою до комфорту.',
  },
  {
    id: 'yaroslav',
    name: 'Ярослав',
    role: 'Майстер масажу',
    experience: '2,5+ років практики',
    locations: ['вул. І. Кокорудза, 6', 'вул. К. Левицького, 110'],
    education:
      'Навчається в медичному університеті · базовий курс масажу · інструментальна мобілізація м’яких тканин · курс єгипетського масажу.',
    techniques:
      'М’якотканинний і глибокотканинний масаж, релізні техніки, робота з тригерними точками, стрейчинг, спортивний та релакс-масаж.',
    style: 'Середня та глибока інтенсивність. Плавні рухи, точкова робота з тригерами, зрозумілі пояснення.',
    notes: 'Не використовує суху голку, не працює з вагітними та дітьми.',
  },
];

export const THERAPIST_REELS = [
  {
    id: 'reel-1',
    index: '01',
    title: 'Знайомство з майстром',
    subtitle: 'Відео з команди ТІЛО',
    url: 'https://www.instagram.com/reel/DLp5Gyxtdx_/?utm_source=ig_web_copy_link&gwpx=NTc4MTIwNjQ2YQ==',
  },
  {
    id: 'reel-2',
    index: '02',
    title: 'Підхід та практика',
    subtitle: 'Відео з команди ТІЛО',
    url: 'https://www.instagram.com/reel/DNsKWszWNIJ/?utm_source=ig_web_copy_link&jplx=NTc4MTIwNjQ2YQ==',
  },
  {
    id: 'reel-3',
    index: '03',
    title: 'Спеціаліст студії',
    subtitle: 'Відео з команди ТІЛО',
    url: 'https://www.instagram.com/reel/DOBv_WWDN0d/?utm_source=ig_web_copy_link&cnvx=NTc4MTIwNjQ2YQ==',
  },
  {
    id: 'reel-4',
    index: '04',
    title: 'Як проходить робота',
    subtitle: 'Відео з команди ТІЛО',
    url: 'https://www.instagram.com/reel/DOLiYgTDBMS/?utm_source=ig_web_copy_link&evlk=NTc4MTIwNjQ2YQ==',
  },
  {
    id: 'reel-5',
    index: '05',
    title: 'Майстер у роботі',
    subtitle: 'Відео з команди ТІЛО',
    url: 'https://www.instagram.com/reel/DUqLi7KjKrl/?utm_source=ig_web_copy_link&jplx=NTc4MTIwNjQ2YQ==',
  },
  {
    id: 'reel-6',
    index: '06',
    title: 'Особливості техніки',
    subtitle: 'Відео з команди ТІЛО',
    url: 'https://www.instagram.com/reel/DXezvCyDGbE/?utm_source=ig_web_copy_link&dmpr=NTc4MTIwNjQ2YQ==',
  },
  {
    id: 'reel-7',
    index: '07',
    title: 'Знайомство у студії',
    subtitle: 'Відео з команди ТІЛО',
    url: 'https://www.instagram.com/reel/DZMdkLgM0FJ/?utm_source=ig_web_copy_link&fqnt=NTc4MTIwNjQ2YQ==',
  },
  {
    id: 'reel-8',
    index: '08',
    title: 'Ще одна історія команди',
    subtitle: 'Відео з команди ТІЛО',
    url: 'https://www.instagram.com/reel/DdLZuSYML1E/?utm_source=ig_web_copy_link&dmpr=NTc4MTIwNjQ2YQ==',
  },
];

export const INSTAGRAM_HIGHLIGHTS = [
  {
    id: 'hl-price',
    title: 'Прайс',
    subtitle: 'Актуальні послуги та формати',
    url: LINKS.highlightPrice,
    photo: PHOTOS.roomTriangle,
  },
  {
    id: 'hl-cases',
    title: 'Кейси',
    subtitle: 'Реальні запити клієнтів',
    url: LINKS.highlightCases,
    photo: PHOTOS.backHands,
  },
  {
    id: 'hl-training',
    title: 'Навчання',
    subtitle: 'Внутрішня практика команди',
    url: LINKS.highlightTraining,
    photo: PHOTOS.shoulderWork,
  },
  {
    id: 'hl-pet',
    title: 'Pet-friendly',
    subtitle: 'Візити з улюбленцями',
    url: LINKS.highlightPet,
    photo: PHOTOS.petDog,
  },
  {
    id: 'hl-price-alt',
    title: 'Ще один прайс',
    subtitle: 'Комплекси та доп. опції',
    url: LINKS.highlightPriceAlt,
    photo: PHOTOS.roomWoodWall,
  },
  {
    id: 'hl-approach',
    title: 'Підхід до роботи',
    subtitle: 'Як проходить сеанс',
    url: LINKS.highlightApproach,
    photo: PHOTOS.sessionDoorMood,
  },
];

export const SPECIAL_OFFERS = [
  {
    id: 'military',
    index: '01',
    title: 'Для військових',
    badge: 'Безкоштовно / −20%',
    description:
      'Безкоштовні послуги для військових, які потребують відновлення після бойових дій. Для інших категорій військових діє постійна знижка 20%.',
  },
  {
    id: 'birthday',
    index: '02',
    title: 'День народження',
    badge: '−15%',
    description:
      'Знижка 15% діє протягом 3 днів до та 3 днів після вашого дня народження.',
  },
  {
    id: 'referral',
    index: '03',
    title: 'Приведи друга',
    badge: '−15% / −10%',
    description:
      'Ви отримуєте знижку 15% на наступний візит, а ваш друг — 10%. Пропозиція діє протягом 1 місяця.',
  },
  {
    id: 'stories-bonus',
    index: '04',
    title: 'Бонус за відмітку',
    badge: '+10 хвилин',
    description:
      '+10 хвилин масажу за відмітку студії у Stories після візиту. Бонус можна використати протягом 1 місяця.',
  },
];

export const STUDIO_LOCATIONS = [
  {
    id: 'levytskoho',
    title: 'вул. К. Левицького, 110',
    district: 'Львів',
    hours: 'Щодня 10:00–21:00',
    mapUrl: LINKS.mapsLevytskoho,
    note: 'Точні підказки щодо входу та паркування надсилаємо перед візитом.',
  },
  {
    id: 'kokorudza',
    title: 'вул. І. Кокорудза, 6',
    district: 'Львів',
    hours: 'Щодня 10:00–21:00',
    mapUrl: LINKS.mapsKokorudza,
    note: 'Точні підказки щодо входу та паркування надсилаємо перед візитом.',
  },
];
