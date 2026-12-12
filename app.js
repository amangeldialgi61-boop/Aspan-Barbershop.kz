function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeJsStr(str) {
  return String(str ?? "")
    .replace(/\\/g, "\\\\")
    .replace(/'/g, "\\'")
    .replace(/"/g, "&quot;")
    .split(String.fromCharCode(10)).join("\\n")
    .split(String.fromCharCode(13)).join("");
}

function setSmartImgSrc(imgEl, primarySrc, remoteFallback) {
  if (!imgEl || !primarySrc) return;
  const altExtSrc = primarySrc.endsWith(".png")
    ? primarySrc.replace(/\.png$/i, ".jpg")
    : primarySrc.replace(/\.jpg$/i, ".png");

  imgEl.onerror = function () {
    if (altExtSrc && altExtSrc !== primarySrc && this.dataset.triedAlt !== "1") {
      this.dataset.triedAlt = "1";
      this.src = altExtSrc;
      return;
    }
    this.onerror = null;
    if (remoteFallback) {
      this.src = remoteFallback;
    }
  };

  delete imgEl.dataset.triedAlt;
  imgEl.src = primarySrc;
}

const interiorSlides = [
  { img: "2026-10-26_17-22-16.png", fallback: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1000&q=85" },
  { img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=85", fallback: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=85" },
  { img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1000&q=85", fallback: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1000&q=85" }
];

function initStaticMedia() {
  const logoFallback = "https://placehold.co/80x80/141312/f97316?text=A";
  ["logoImg", "footerLogoImg", "floatBookLogoImg", "bookingLogoImg", "videoModalLogoImg"].forEach(id => {
    setSmartImgSrc(document.getElementById(id), "aspan-logo.png", logoFallback);
  });
  setSmartImgSrc(
    document.getElementById("servicesPhotoImg"),
    "2026-10-26_17-22-16.png",
    "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=85"
  );
  setSmartImgSrc(
    document.getElementById("slideImg1"),
    interiorSlides[0].img,
    interiorSlides[0].fallback
  );
  const videoEl = document.getElementById("barberVideoPlayer");
  if (videoEl) {
    videoEl.poster = "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=85";
  }
}

const citiesData = {
  almaty: {
    id: "almaty", nameKk: "Алматы", nameRu: "Алматы",
    addressKk: "Алматы қ., Абай даңғылы, 40", addressRu: "г. Алматы, просп. Абая, 40",
    cardAddressKk: "Алматы, Абай<br>даңғылы, 40", cardAddressRu: "Алматы, просп.<br>Абая, 40",
    phone: "+7 702 823 6736",
    mapUrl: "https://yandex.ru/map-widget/v1/?ll=76.928480%2C43.238949&z=16&pt=76.928480,43.238949,pm2orgm",
    aboutTitleKk: "АБАЙ ДАҢҒЫЛЫНДАҒЫ ASPAN BARBER SHOP ТУРАЛЫ",
    aboutTitleRu: "О ASPAN BARBER SHOP НА ПРОСПЕКТЕ АБАЯ",
    aboutDesc1Kk: "Абай даңғылы, 40 мекенжайындағы ASPAN Barber Shop — барбершоп туралы түсінігіңізді түбегейлі өзгертетін ерекше ерлер кеңістігі.",
    aboutDesc1Ru: "ASPAN Barber Shop на проспекте Абая, 40 — мужское пространство, которое меняет представление о барбершопах.",
    aboutDesc2Kk: "160 шаршы метр нағыз стиль аумағы. 8 кәсіби кресло. Ең қатаң іріктеуден өткен шеберлер.",
    aboutDesc2Ru: "160 кв. метров стиля, 8 кресел и мастера, прошедшие строгий отбор.",
    aboutDesc3Kk: "Біз сізді Алматы қаласының ең үздік барбершопында күтеміз!",
    aboutDesc3Ru: "Ждем вас в лучшем барбершопе города Алматы!",
    barbers: [
      { id: 1, name: "Асхат Төлеуов", tierKk: "Аға барбер", tierRu: "Старший барбер", expKk: "Тәжірибесі: 7 жыл", expRu: "Опыт: 7 лет", rating: "5.0 ★", img: "Асхат Төлеуов барбер.png", fallback: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=85", tagsKk: ["Crop & Fade", "Қырыну", "Сақал"], tagsRu: ["Crop & Fade", "Бритьё", "Борода"] },
      { id: 2, name: "Данияр Сәрсенов", tierKk: "Барбер", tierRu: "Барбер", expKk: "Тәжірибесі: 5 жыл", expRu: "Опыт: 5 лет", rating: "4.9 ★", img: "Данияр Сәрсенов барбер.png", fallback: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=85", tagsKk: ["Skin Fade", "Сәндеу", "Камуфляж"], tagsRu: ["Skin Fade", "Укладка", "Камуфляж"] },
      { id: 3, name: "Ерлан Болатұлы", tierKk: "Барбер", tierRu: "Барбер", expKk: "Тәжірибесі: 4 жыл", expRu: "Опыт: 4 года", rating: "4.9 ★", img: "Ерлан Болатұлы барбер.png", fallback: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=85", tagsKk: ["Классика", "Сақал күтімі", "Устара"], tagsRu: ["Классика", "Борода", "Опасная бритва"] },
      { id: 4, name: "Нұрсұлтан Әлімов", tierKk: "Тағылымдамашы", tierRu: "Стажёр", expKk: "Тәжірибесі: 1.5 жыл", expRu: "Опыт: 1.5 года", rating: "4.8 ★", img: "Нұрсұлтан Әлімов барбер.png", fallback: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=85", tagsKk: ["Таза қию", "Балалар", "Балауыз"], tagsRu: ["Стрижка", "Детская", "Воск"] }
    ]
  },
  astana: {
    id: "astana", nameKk: "Астана", nameRu: "Астана",
    addressKk: "Астана қ., Мәңгілік Ел даңғылы, 24", addressRu: "г. Астана, просп. Мангилик Ел, 24",
    cardAddressKk: "Астана, Мәңгілік<br>Ел даңғылы, 24", cardAddressRu: "Астана, просп.<br>Мангилик Ел, 24",
    phone: "+7 702 823 6737",
    mapUrl: "https://yandex.ru/map-widget/v1/?ll=71.430411%2C51.128207&z=15&pt=71.430411,51.128207,pm2orgm",
    aboutTitleKk: "МӘҢГІЛІК ЕЛ ДАҢҒЫЛЫНДАҒЫ ASPAN BARBER SHOP",
    aboutTitleRu: "ASPAN BARBER SHOP НА ПРОСПЕКТЕ МАНГИЛИК ЕЛ",
    aboutDesc1Kk: "Елорда төріндегі ASPAN Barber Shop — іскерлік стиль, мінсіз фейд және сақал күтімінің орталығы.",
    aboutDesc1Ru: "ASPAN Barber Shop в столице — пространство безупречного стиля и чистого фейда.",
    aboutDesc2Kk: "160 шаршы метр нағыз стиль аумағы. 8 кәсіби кресло. Ең қатаң іріктеуден өткен шеберлер.",
    aboutDesc2Ru: "160 кв. метров стиля, 8 кресел и мастера, прошедшие строгий отбор.",
    aboutDesc3Kk: "Біз сізді Астана қаласындағы филиалымызда күтеміз!",
    aboutDesc3Ru: "Ждем вас в нашем филиале в Астане!",
    barbers: [
      { id: 5, name: "Темірлан Қайратов", tierKk: "Аға барбер", tierRu: "Старший барбер", expKk: "Тәжірибесі: 8 жыл", expRu: "Опыт: 8 лет", rating: "5.0 ★", img: "Темірлан Қайратов барбер.png", fallback: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=85", tagsKk: ["Executive Cut", "Сақал", "Ыстық орамал"], tagsRu: ["Executive Cut", "Борода", "Горячее полотенце"] },
      { id: 6, name: "Мақсат Нұрпейісов", tierKk: "Барбер", tierRu: "Барбер", expKk: "Тәжібесі: 4 жыл", expRu: "Опыт: 4 года", rating: "4.9 ★", img: "Мақсат Нұрпейісов барбер.png", fallback: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=85", tagsKk: ["Mid Fade", "Quiff", "Сәндеу"], tagsRu: ["Mid Fade", "Quiff", "Укладка"] },
      { id: 7, name: "Әлішер Жұмабеков", tierKk: "Барбер", tierRu: "Барбер", expKk: "Тәжірибесі: 3.5 жыл", expRu: "Опыт: 3.5 года", rating: "4.9 ★", img: "Әлішер Жұмабеков барбер.png", fallback: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=85", tagsKk: ["Buzz & Fade", "Контур", "Күтім"], tagsRu: ["Buzz & Fade", "Контур", "Уход"] },
      { id: 8, name: "Санжар Оспанов", tierKk: "Тағылымдамашы", tierRu: "Стажёр", expKk: "Тәжірибесі: 1 жыл", expRu: "Опыт: 1 год", rating: "4.8 ★", img: "Санжар Оспанов барбер.png", fallback: "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=600&q=85", tagsKk: ["Классика", "Балалар", "Балауыз"], tagsRu: ["Классика", "Детская", "Воск"] }
    ]
  },
  shymkent: {
    id: "shymkent", nameKk: "Шымкент", nameRu: "Шымкент",
    addressKk: "Шымкент қ., Тәуке хан даңғылы, 88", addressRu: "г. Шымкент, просп. Тауке хана, 88",
    cardAddressKk: "Шымкент, Тәуке<br>хан даңғылы, 88", cardAddressRu: "Шымкент, просп.<br>Тауке хана, 88",
    phone: "+7 702 823 6738",
    mapUrl: "https://yandex.ru/map-widget/v1/?ll=69.590099%2C42.341701&z=15&pt=69.590099,42.341701,pm2orgm",
    aboutTitleKk: "ТӘУКЕ ХАН ДАҢҒЫЛЫНДАҒЫ ASPAN BARBER SHOP",
    aboutTitleRu: "ASPAN BARBER SHOP НА ПРОСПЕКТЕ ТАУКЕ ХАНА",
    aboutDesc1Kk: "Оңтүстік қонақжайлылығы мен заманауи барбер-мәдениеті тоғысқан ASPAN Barber Shop Шымкент филиалы.",
    aboutDesc1Ru: "Филиал ASPAN Barber Shop в Шымкенте — южное гостеприимство и стиль.",
    aboutDesc2Kk: "160 шаршы метр нағыз стиль аумағы. 8 кәсіби кресло. Ең қатаң іріктеуден өткен шеберлер.",
    aboutDesc2Ru: "160 кв. метров стиля, 8 кресел и мастера, прошедшие строгий отбор.",
    aboutDesc3Kk: "Біз сізді Шымкент қаласындағы барбершопта күтеміз!",
    aboutDesc3Ru: "Ждем вас в барбершопе в Шымкенте!",
    barbers: [
      { id: 9, name: "Бағдат Тұрсынбаев", tierKk: "Аға барбер", tierRu: "Старший барбер", expKk: "Тәжірибесі: 6.5 жыл", expRu: "Опыт: 6.5 лет", rating: "5.0 ★", img: "Бағдат Тұрсынбаев барбер.png", fallback: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=600&q=85", tagsKk: ["Қалың сақал", "Sharp Fade", "Қырыну"], tagsRu: ["Борода", "Sharp Fade", "Бритьё"] },
      { id: 10, name: "Бекзат Мұхтаров", tierKk: "Барбер", tierRu: "Барбер", expKk: "Тәжірибесі: 4 жыл", expRu: "Опыт: 4 года", rating: "4.9 ★", img: "Бекзат Мұхтаров барбер.png", fallback: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=600&q=85", tagsKk: ["French Crop", "Контур", "Сәндеу"], tagsRu: ["French Crop", "Контур", "Укладка"] },
      { id: 11, name: "Дәурен Кенжебаев", tierKk: "Барбер", tierRu: "Барбер", expKk: "Тәжірибесі: 3 жыл", expRu: "Опыт: 3 года", rating: "4.8 ★", img: "Дәурен Кенжебаев барбер.png", fallback: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=85", tagsKk: ["Taper Fade", "Камуфляж", "Сәндеу"], tagsRu: ["Taper Fade", "Камуфляж", "Укладка"] },
      { id: 12, name: "Жандос Сәдуақасов", tierKk: "Тағылымдамашы", tierRu: "Стажёр", expKk: "Тәжірибесі: 1.5 жыл", expRu: "Опыт: 1.5 года", rating: "4.8 ★", img: "Жандос Сәдуақасов барбер.png", fallback: "https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?auto=format&fit=crop&w=600&q=85", tagsKk: ["Таза қию", "Балалар", "Балауыз"], tagsRu: ["Стрижка", "Детская", "Воск"] }
    ]
  },
  aktau: {
    id: "aktau", nameKk: "Ақтау", nameRu: "Актау",
    addressKk: "Ақтау қ., 14-шағынаудан, 32", addressRu: "г. Актау, 14-й микрорайон, 32",
    cardAddressKk: "Ақтау, 14-ш/а,<br>32-үй", cardAddressRu: "Актау, 14-й мкр.,<br>д. 32",
    phone: "+7 702 823 6739",
    mapUrl: "https://yandex.ru/map-widget/v1/?ll=51.160113%2C43.635678&z=15&pt=51.160113,43.635678,pm2orgm",
    aboutTitleKk: "КАСПИЙ ЖАҒАСЫНДАҒЫ ASPAN BARBER SHOP АҚТАУ",
    aboutTitleRu: "ASPAN BARBER SHOP АКТАУ У КАСПИЯ",
    aboutDesc1Kk: "Ақтау қаласындағы ASPAN Barber Shop — заманауи лаунж және дәлме-дәл ерлер қиюы.",
    aboutDesc1Ru: "ASPAN Barber Shop в Актау — стильный лаунж и точные стрижки.",
    aboutDesc2Kk: "160 шаршы метр нағыз стиль аумағы. 8 кәсіби кресло. Ең қатаң іріктеуден өткен шеберлер.",
    aboutDesc2Ru: "160 кв. метров стиля, 8 кресел и мастера, прошедшие строгий отбор.",
    aboutDesc3Kk: "Біз сізді Ақтау қаласындағы филиалымызда күтеміз!",
    aboutDesc3Ru: "Ждем вас в нашем филиале в Актау!",
    barbers: [
      { id: 13, name: "Айбек Досанов", tierKk: "Аға барбер", tierRu: "Старший барбер", expKk: "Тәжірибесі: 6 жыл", expRu: "Опыт: 6 лет", rating: "5.0 ★", img: "Айбек Досанов барбер.png", fallback: "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?auto=format&fit=crop&w=600&q=85", tagsKk: ["Zero Fade", "Сақал күтімі", "Стиль"], tagsRu: ["Zero Fade", "Борода", "Стиль"] },
      { id: 14, name: "Расул Құрманов", tierKk: "Барбер", tierRu: "Барбер", expKk: "Тәжірибесі: 4 жыл", expRu: "Опыт: 4 года", rating: "4.9 ★", img: "Расул Құрманов барбер.png", fallback: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=85&sat=-20", tagsKk: ["Modern Cut", "Устара", "Күтім"], tagsRu: ["Modern Cut", "Бритва", "Уход"] },
      { id: 15, name: "Тимур Есенов", tierKk: "Барбер", tierRu: "Барбер", expKk: "Тәжірибесі: 3 жыл", expRu: "Опыт: 3 года", rating: "4.9 ★", img: "Тимур Есенов барбер.png", fallback: "https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=600&q=85", tagsKk: ["Классика", "Текстура", "Камуфляж"], tagsRu: ["Классика", "Текстура", "Камуфляж"] },
      { id: 16, name: "Мирас Әбдіров", tierKk: "Тағылымдамашы", tierRu: "Стажёр", expKk: "Тәжірибесі: 1 жыл", expRu: "Опыт: 1 год", rating: "4.8 ★", img: "Мирас Әбдіров барбер.png", fallback: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=85&contrast=10", tagsKk: ["Таза қию", "Балалар", "Балауыз"], tagsRu: ["Стрижка", "Детская", "Воск"] }
    ]
  },
  karaganda: {
    id: "karaganda", nameKk: "Қарағанды", nameRu: "Караганда",
    addressKk: "Қарағанды қ., Бұқар жырау даңғылы, 50", addressRu: "г. Караганда, просп. Бухар Жырау, 50",
    cardAddressKk: "Қарағанды, Бұқар<br>жырау даңғылы, 50", cardAddressRu: "Караганда, просп.<br>Бухар Жырау, 50",
    phone: "+7 702 823 6740",
    mapUrl: "https://yandex.ru/map-widget/v1/?ll=73.102134%2C49.804673&z=15&pt=73.102134,49.804673,pm2orgm",
    aboutTitleKk: "БҰҚАР ЖЫРАУ ДАҢҒЫЛЫНДАҒЫ ASPAN BARBER SHOP",
    aboutTitleRu: "ASPAN BARBER SHOP НА ПРОСПЕКТЕ БУХАР ЖЫРАУ",
    aboutDesc1Kk: "Қарағандыдағы ASPAN Barber Shop — нағыз ерлер мінезі, сапалы косметика және тәжірибелі шеберлер.",
    aboutDesc1Ru: "ASPAN Barber Shop в Караганде — мужской характер и опытные мастера.",
    aboutDesc2Kk: "160 шаршы метр нағыз стиль аумағы. 8 кәсіби кресло. Ең қатаң іріктеуден өткен шеберлер.",
    aboutDesc2Ru: "160 кв. метров стиля, 8 кресел и мастера, прошедшие строгий отбор.",
    aboutDesc3Kk: "Біз сізді Қарағанды қаласындағы барбершопта күтеміз!",
    aboutDesc3Ru: "Ждем вас в барбершопе в Караганде!",
    barbers: [
      { id: 17, name: "Нұрбол Қасымов", tierKk: "Аға барбер", tierRu: "Старший барбер", expKk: "Тәжірибесі: 7.5 жыл", expRu: "Опыт: 7.5 лет", rating: "5.0 ★", img: "Нұрбол Қасымов барбер.png", fallback: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=85&sat=-15", tagsKk: ["Fade", "Сақал", "Қырыну"], tagsRu: ["Fade", "Борода", "Бритьё"] },
      { id: 18, name: "Әділет Төлегенов", tierKk: "Барбер", tierRu: "Барбер", expKk: "Тәжірибесі: 4.5 жыл", expRu: "Опыт: 4.5 года", rating: "4.9 ★", img: "Әділет Төлегенов барбер.png", fallback: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=85&contrast=10", tagsKk: ["Crop", "Контур", "Сәндеу"], tagsRu: ["Crop", "Контур", "Укладка"] },
      { id: 19, name: "Еркебұлан Сейітов", tierKk: "Барбер", tierRu: "Барбер", expKk: "Тәжірибесі: 3.5 жыл", expRu: "Опыт: 3.5 года", rating: "4.9 ★", img: "Еркебұлан Сейітов барбер.png", fallback: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=85&sat=-10", tagsKk: ["Классика", "Устара", "Күтім"], tagsRu: ["Классика", "Бритва", "Уход"] },
      { id: 20, name: "Серік Омаров", tierKk: "Тағылымдамашы", tierRu: "Стажёр", expKk: "Тәжірибесі: 1.5 жыл", expRu: "Опыт: 1.5 года", rating: "4.8 ★", img: "Серік Омаров барбер.png", fallback: "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=600&q=85&contrast=10", tagsKk: ["Таза қию", "Балалар", "Балауыз"], tagsRu: ["Стрижка", "Детская", "Воск"] }
    ]
  }
};

const servicesData = [
  { nameKk: "Ерлердің шаш қиюы", nameRu: "Мужская стрижка", timeKk: "60 минут", timeRu: "60 минут", trainee: "3 000 ₸", barber: "5 500 ₸", senior: "6 500 ₸" },
  { nameKk: "Сақалды сәндеу", nameRu: "Моделирование бороды", timeKk: "45 минут", timeRu: "45 минут", trainee: "2 500 ₸", barber: "4 000 ₸", senior: "4 500 ₸" },
  { nameKk: "Балалардың шаш қиюы", nameRu: "Детская стрижка", timeKk: "45 минут", timeRu: "45 минут", trainee: "3 000 ₸", barber: "4 500 ₸", senior: "5 500 ₸" },
  { nameKk: "Әке мен баланың шаш қиюы", nameRu: "Стрижка отец + сын", timeKk: "60 минут", timeRu: "60 минут", trainee: "4 500 ₸", barber: "8 500 ₸", senior: "10 000 ₸" },
  { nameKk: "Ерлердің шаш қиюы + сақалды сәндеу", nameRu: "Стрижка + борода", timeKk: "90 минут", timeRu: "90 минут", trainee: "4 000 ₸", barber: "8 000 ₸", senior: "9 000 ₸" },
  { nameKk: "Бетті қыру", nameRu: "Бритьё лица", timeKk: "45 минут", timeRu: "45 минут", trainee: "2 500 ₸", barber: "4 500 ₸", senior: "4 500 ₸" },
  { nameKk: "Балауызбен эпиляция: 1 аймақ", nameRu: "Восковая эпиляция: 1 зона", timeKk: "15 минут", timeRu: "15 минут", trainee: "1 500 ₸", barber: "1 500 ₸", senior: "1 500 ₸" },
  { nameKk: "Ақ шашты камуфляждау", nameRu: "Камуфляж седины", timeKk: "30 минут", timeRu: "30 минут", trainee: "3 000 ₸", barber: "3 500 ₸", senior: "4 000 ₸" },
  { nameKk: "Корольдік қырыну (ыстық орамал)", nameRu: "Королевское бритьё", timeKk: "50 минут", timeRu: "50 минут", trainee: "3 500 ₸", barber: "5 500 ₸", senior: "6 500 ₸" },
  { nameKk: "Шаш пен сақалдың кешенді SPA күтімі", nameRu: "Комплексный SPA-уход", timeKk: "100 минут", timeRu: "100 минут", trainee: "5 500 ₸", barber: "9 500 ₸", senior: "11 000 ₸" }
];

const productsData = [
  {
    id: 1, categoryKk: "Сақал күтімі", categoryRu: "Уход за бородой", holdKk: "Бекіту күші (3/5)", holdRu: "Фиксация (3/5)", stars: "●●●○○",
    titleKk: "ASPAN Сақалды күту және сәндеу бальзамы 150 мл", titleRu: "ASPAN Бальзам для бороды 150 мл",
    usageKk: "Қолдану: Аз мөлшерін саусақ ұшымен алып, сақалға біркелкі жағып, пішін беріңіз.",
    usageRu: "Применение: Разотрите небольшое количество между пальцами и нанесите на бороду.",
    price: 6400, img: "бальзам.png",
    fallback: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=500&q=85"
  },
  {
    id: 2, categoryKk: "Стайлинг", categoryRu: "Стайлинг", holdKk: "Бекіту күші (5/5)", holdRu: "Фиксация (5/5)", stars: "●●●●●",
    titleKk: "ASPAN Қатты бекітетін модельдеуші балшық (Clay) 100 мл", titleRu: "ASPAN Глина для укладки волос (Clay) 100 мл",
    usageKk: "Қолдану: Құрғақ шашқа бұршақ көлеміндей алып, тарақпен немесе қолмен сәндеңіз.",
    usageRu: "Применение: Нанесите на сухие волосы и выполните укладку.",
    price: 7800, img: "глина для волос.png",
    fallback: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=500&q=85"
  },
  {
    id: 3, categoryKk: "Сақал күтімі", categoryRu: "Уход за бородой", holdKk: "Бекіту күші (2/5)", holdRu: "Фиксация (2/5)", stars: "●●○○○",
    titleKk: "ASPAN Сақал мен мұртқа арналған табиғи май 30 мл", titleRu: "ASPAN Масло для бороды и усов 30 мл",
    usageKk: "Қолдану: 3–5 тамшы майды алақанға тамызып, сақал мен теріге массаж жасап сіңіріңіз.",
    usageRu: "Применение: Нанесите 3–5 капель на бороду и кожу массажными движениями.",
    price: 6900, img: "масло для бороды и усов.png",
    fallback: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=85"
  },
  {
    id: 4, categoryKk: "Тазалау", categoryRu: "Очищение", holdKk: "Бекіту күші (1/5)", holdRu: "Фиксация (1/5)", stars: "●○○○○",
    titleKk: "ASPAN Дене мен бетке арналған жұмсақ сабын (Body Soap) 350 мл", titleRu: "ASPAN Гель-мыло для тела и лица 350 мл",
    usageKk: "Қолдану: Душ кезінде көпіртіп, дене мен бетке жағып, жылы сумен шайыңыз.",
    usageRu: "Применение: Вспеньте и смойте тёплой водой.",
    price: 5200, img: "мыло для тела.png",
    fallback: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=500&q=85"
  },
  {
    id: 5, categoryKk: "Стайлинг", categoryRu: "Стайлинг", holdKk: "Бекіту күші (4/5)", holdRu: "Фиксация (4/5)", stars: "●●●●○",
    titleKk: "ASPAN Күнделікті сәндеуге арналған күңгірт паста 100 мл", titleRu: "ASPAN Матовая паста для укладки 100 мл",
    usageKk: "Қолдану: Сәл дымқыл немесе құрғақ шашқа жағып, табиғи текстура мен пішін беріңіз.",
    usageRu: "Применение: Разотрите и нанесите на волосы для естественной текстуры.",
    price: 7500, img: "паста для ежедневной укладки.png",
    fallback: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=500&q=85"
  },
  {
    id: 6, categoryKk: "Тазалау", categoryRu: "Очищение", holdKk: "Бекіту күші (1/5)", holdRu: "Фиксация (1/5)", stars: "●○○○○",
    titleKk: "ASPAN Шаш пен сақалға арналған кәсіби сусабын 300 мл", titleRu: "ASPAN Шампунь для волос и бороды 300 мл",
    usageKk: "Қолдану: Дымқыл шаш пен сақалға жағып, 1–2 минут уқалап, сумен мұқият шайыңыз.",
    usageRu: "Применение: Нанесите на влажные волосы и бороду, помассируйте и смойте.",
    price: 5800, img: "шампунь.png",
    fallback: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=500&q=85"
  }
];

const beforeAfterCases = [
  {
    titleKk: "Skin Fade & Текстуралы Кроп", titleRu: "Skin Fade и текстурный кроп",
    chipKk: "Фейд", chipRu: "Fade",
    service: "Ерлердің шаш қиюы",
    descKk: "Қалың шаш пен сақалды реттеп, таза өту және нақты сызық жасау.",
    descRu: "Аккуратный фейд, текстура сверху и чёткая окантовка.",
    before: "Skin Fade & Текстуралы Кроп до.png",
    after: "Skin Fade & Текстуралы Кроп после.png",
    beforeFallback: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=85",
    afterFallback: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85"
  },
  {
    titleKk: "French Crop & Таза Контур", titleRu: "French Crop и чистый контур",
    chipKk: "Кроп", chipRu: "Crop",
    service: "Ерлердің шаш қиюы",
    descKk: "Өскен шаш пен сақалдан жинақы French Crop және таза контурға өту.",
    descRu: "Переход от отросшей длины к аккуратному French Crop.",
    before: "French Crop & Таза Контур до.png",
    after: "French Crop & Таза Контур после.png",
    beforeFallback: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85",
    afterFallback: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85"
  },
  {
    titleKk: "Сақал Пішіні & Ыстық Орамал", titleRu: "Форма бороды и горячее полотенце",
    chipKk: "Сақал", chipRu: "Борода",
    service: "Сақалды сәндеу",
    descKk: "Сақал пішінін түзеп, ұқыпты укладка жасау.",
    descRu: "Коррекция формы бороды, уход и аккуратная укладка.",
    before: "Сақал Пішіні & Ыстық Орамал до.png",
    after: "Сақал Пішіні & Ыстық Орамал после.png",
    beforeFallback: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85",
    afterFallback: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=85"
  },
  {
    titleKk: "Ұзын Шаш Қою & Текстуралау", titleRu: "Укладка и текстурирование длинных волос",
    chipKk: "Ұзын шаш", chipRu: "Long Hair",
    service: "Шаш пен сақалдың кешенді SPA күтімі",
    descKk: "Ұзын шашты реттеп, көлем мен табиғи текстура беру.",
    descRu: "Лёгкий объём и естественная текстура средней/большой длины.",
    before: "Ұзын Шаш Қою & Текстуралау до.png",
    after: "Ұзын Шаш Қою & Текстуралау после.png",
    beforeFallback: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=85",
    afterFallback: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85"
  }
];

const stylistStepsKk = [
  { q: "Бет пішініңіз қандай?", options: ["Сопақ", "Төртбұрыш", "Дөңгелек", "Үшбұрыш"] },
  { q: "Шашыңыздың қалыңдығы мен құрылымы қандай?", options: ["Қалың & Түзу", "Бұйра / Толқынды", "Жұқа / Жұмсақ", "Қысқа / Өскен"] },
  { q: "Қандай стильге жақынсыз?", options: ["Заманауи Fade / Crop", "Классикалық таза стиль", "Сақал мен контурға басымдық", "Табиғи ұзын текстура"] },
  { q: "Келу мақсатыңыз?", options: ["Күнделікті стиль", "Маңызды кездесу / Іс-шара", "Алғашқы келу (-20%)", "Толық SPA / Күтім"] }
];

const stylistStepsRu = [
  { q: "Какая у вас форма лица?", options: ["Овальная", "Квадратная", "Круглая", "Треугольная"] },
  { q: "Какая густота и структура волос?", options: ["Густые и прямые", "Волнистые / Кудрявые", "Тонкие / Мягкие", "Короткие / Отросшие"] },
  { q: "Какой стиль ближе?", options: ["Современный Fade / Crop", "Классика", "Акцент на бороду и контур", "Естественная длина"] },
  { q: "Цель визита?", options: ["Стиль на каждый день", "Важная встреча / Событие", "Первый визит (-20%)", "Полный SPA / Уход"] }
];

const reelsData = [
  { tag: "Reels / Shorts", titleKk: "8 кәсіби кресло & стиль", titleRu: "8 кресел и атмосфера", descKk: "160 м² ерлер кеңістігі", descRu: "160 м² мужского пространства", img: "2026-10-26_17-22-16.png", fallback: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=700&q=85" },
  { tag: "Reels / Shorts", titleKk: "Кофе, шай & PlayStation аймағы", titleRu: "Кофе, чай и PlayStation", descKk: "Күту кезіндегі толық жайлылық", descRu: "Комфортное ожидание", img: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=700&q=85", fallback: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=700&q=85" },
  { tag: "Reels / Shorts", titleKk: "Корольдік қырыну & ыстық орамал", titleRu: "Королевское бритьё", descKk: "Классикалық устара техникасы", descRu: "Классическая техника", img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=700&q=85", fallback: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=700&q=85" },
  { tag: "Reels / Shorts", titleKk: "Күн сайын 10:00–21:00", titleRu: "Ежедневно 10:00–21:00", descKk: "5 қалада біртұтас стандарт", descRu: "Единый стандарт в 5 городах", img: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=700&q=85", fallback: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=700&q=85" }
];

const combosData = [
  { id: 101, type: "booking", pillKk: "КОМБО ЖИЫНТЫҚ", pillRu: "КОМБО-НАБОР", titleKk: "Шаш қию + Сақалды сәндеу", titleRu: "Стрижка + Борода", descKk: "Толық образ: таза фейд немесе кроп + сақал контуры мен майы (Барбер санаты).", descRu: "Полный образ: стрижка + оформление и уход за бородой (категория Барбер).", price: 8000, priceText: "8 000 ₸", service: "Ерлердің шаш қиюы + сақалды сәндеу" },
  { id: 102, type: "cart", pillKk: "АБОНЕМЕНТ • 4 КЕЛУ (БАРБЕР)", pillRu: "АБОНЕМЕНТ • 4 ВИЗИТА (БАРБЕР)", titleKk: "Тұрақты стиль абонементі", titleRu: "Абонемент постоянного стиля", descKk: "Барбер санатындағы шеберге 4 рет кәсіби шаш қию + 10% кешбэк бонусы.", descRu: "4 стрижки у мастера категории Барбер + кэшбэк 10%.", price: 20000, priceText: "20 000 ₸", service: "Ерлердің шаш қиюы" },
  { id: 103, type: "cart", pillKk: "СЫЙЛЫҚ СЕРТИФИКАТ", pillRu: "ПОДАРОЧНЫЙ СЕРТИФИКАТ", titleKk: "ASPAN Gift Certificate", titleRu: "ASPAN Gift Certificate", descKk: "Әріптеске, досқа немесе жақын жанға арналған стильді сыйлық (кез келген қызметке).", descRu: "Отличный подарок другу, коллеге или близкому человеку на любые услуги.", price: 10000, priceText: "10 000 ₸", service: "Шаш пен сақалдың кешенді SPA күтімі" }
];

const promosData = [
  { smallKk: "АЛҒАШҚЫ КЕЛУГЕ", smallRu: "НА ПЕРВЫЙ ВИЗИТ", titleKk: "20% ЖЕҢІЛДІК", titleRu: "СКИДКА 20%", service: "Ерлердің шаш қиюы", img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=85" },
  { smallKk: "ОТБАСЫЛЫҚ ТОПТАМА", smallRu: "СЕМЕЙНЫЙ ПАКЕТ", titleKk: "ӘКЕ МЕН БАЛА БОНУСЫ", titleRu: "БОНУС ОТЕЦ + СЫН", service: "Әке мен баланың шаш қиюы", img: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=800&q=85" },
  { smallKk: "КҮНДЕЛІКТІ БОНУС", smallRu: "ЕЖЕДНЕВНЫЙ БОНУС", titleKk: "10% КЕШБЭК", titleRu: "КЭШБЭК 10%", service: "Ерлердің шаш қиюы + сақалды сәндеу", img: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=85" }
];

const articlesData = [
  {
    date: "14.11.2026",
    titleKk: "2026 жылдың ең трендтегі ерлер шаш үлгілері",
    titleRu: "Трендовые мужские стрижки 2026 года",
    excerptKk: "Текстуралы кроп, төмен фейд және табиғи сәндеу құпиялары.",
    excerptRu: "Текстурный кроп, аккуратный фейд и естественная укладка.",
    img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85",
    bodyKk: "Биылғы маусымда табиғи текстура мен таза жиектер басты орында. ASPAN шеберлері бет пішіні мен шаш құрылымына қарай жеке стиль таңдайды.",
    bodyRu: "В приоритете естественная текстура и чистая окантовка. Мастера ASPAN подбирают стрижку под форму лица и структуру волос."
  },
  {
    date: "02.11.2026",
    titleKk: "Сақалды үйде қалай дұрыс күту керек?",
    titleRu: "Как правильно ухаживать за бородой дома",
    excerptKk: "Арнайы майлар, тарау техникасы және контурды сақтау кеңестері.",
    excerptRu: "Масла, бальзамы и регулярная коррекция формы.",
    img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85",
    bodyKk: "Сақал жұмсақ әрі ұқыпты көрінуі үшін күнделікті табиғи май қолданып, 2-3 апта сайын барберге контур жасатқан жөн.",
    bodyRu: "Для мягкости и опрятности бороды используйте масло и обновляйте контур каждые 2–3 недели."
  },
  {
    date: "21.10.2026",
    titleKk: "Күңгірт паста мен модельдеуші балшықтың айырмашылығы",
    titleRu: "В чём разница между матовой пастой и глиной",
    excerptKk: "Шашыңызға қай стайлинг өнімі көбірек жарасатынын біліңіз.",
    excerptRu: "Подберите средство под плотность и длину ваших волос.",
    img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85",
    bodyKk: "Күңгірт паста жеңіл әрі табиғи көлем береді, ал модельдеуші балшық қалың шашты күні бойы берік ұстап тұрады.",
    bodyRu: "Паста даёт лёгкую текстуру, а глина (Clay) обеспечивает более сильную фиксацию на густых волосах."
  }
];

const i18nDict = {
  kk: {
    navServices: "Қызметтер", navBarbers: "Шеберлер", navAbout: "Біз туралы",
    navPromos: "Акциялар", navArticles: "Мақалалар", navContacts: "Байланыс",
    footHome: "Басты бет", cartBtn: "Себет",
    heroTitle: "ASPAN BARBER SHOP-ҚА ШАШ ҚИЮҒА 20% ЖЕҢІЛДІКПЕН ЖАЗЫЛЫҢЫЗ*",
    heroCta: "Қазір жазылу",
    heroNote: "* акция тек алғашқы келуге жарамды",
    secServices: "БІЗДІҢ ҚЫЗМЕТТЕР",
    secBarbers: "БІЗДІҢ ШЕБЕРЛЕР",
    secBarbersSub: "Өзіңізге ұнаған барберді таңдап, тікелей онлайн жазылыңыз",
    secCosmetics: "БІЗДІҢ КОСМЕТИКАНЫ БАЙҚАП КӨРІҢІЗ",
    secPromos: "БІЗДІҢ АКЦИЯЛАР",
    secBaTitle: "«ДЕЙІН ЖӘНЕ КЕЙІН» (BEFORE / AFTER)",
    secBaSub: "Жылжымалы сызықты тартып нәтижені көріңіз және ұнаған стильге бірден жазылыңыз",
    secReels: "БАРБЕРШОП АТМОСФЕРАСЫ • REELS / SHORTS",
    secCombos: "КОМБО ЖИЫНТЫҚТАР, АБОНЕМЕНТТЕР ЖӘНЕ СЕРТИФИКАТТАР",
    secArticles: "МАҚАЛАЛАР ЖӘНЕ ЖАҢАЛЫҚТАР",
    secReviews: "КЛИЕНТТЕР ПІКІРІ • 5,0 ★",
    secContacts: "БІЗДІ ҚАЛАЙ ТАБУҒА БОЛАДЫ",
    hdrTrainee: "Тағылымдамашы", hdrBarber: "Барбер", hdrSenior: "Аға барбер",
    infoRatingSub: "2GIS & Яндекс рейтингі", infoWorkTitle: "ЖҰМЫС ІСТЕЙМІЗ",
    signOpenText: "АШЫҚ", signClosedText: "ЖАБЫҚ",
    videoCircleText: "• БАРБЕРШОП ТУРАЛЫ ВИДЕО •",
    floatMapLabel: "картадан<br>көрсету",
    aboutBadgePill: "Бірегей орын",
    inStockText: "Қоймада бар", addToCartText: "Себетке",
    baBookCaseBtn: "Осы стильге жазылу",
    baSliderBtn: "Слайдер", baSideBtn: "Қатар",
    baTagBefore: "Дейін", baTagAfter: "Кейін",
    allArticlesBtn: "Барлық жаңалықтар",
    leaveReviewBtn: "+ Пікір қалдыру",
    seoTitle: "ASPAN BARBER SHOP: ЖОҒАРЫ ДЕҢГЕЙДЕГІ ЕРЛЕР СТИЛІ",
    seoDesc: "ASPAN Barber Shop — мінсіз ерлер образы қалыптасатын орын. Біз кәсіби ерлер шаш қиюын, қырынуды және сақал күтімін ұсынамыз.",
    faq1Title: "ASPAN Barber Shop қандай қызметтер ұсынады?",
    faq1Text: "Ерлердің шаш қиюы, сақалды сәндеу, балалар және әке мен бала қиюы, бетті қыру, балауыз және камуфляждау.",
    faq2Title: "10% Кешбэк және сыйлық промокоды қалай жұмыс істейді?",
    faq2Text: "Жеке кабинетке кіргенде сатып алулардан 10% бонус есептеледі, ал пікір қалдырғанда ASPAN-WAX промокоды беріледі (себетте 15% жеңілдік).",
    moreBtn: "Толығырақ оқу", hideBtn: "Жасыру",
    contactCardTitle: "Біз байланыстамыз",
    qrCardTitle: "QR-код",
    qrCardSub: "Онлайн жазылу және сайтқа жылдам өту",
    backHomeBtn: "← Басты бетке оралу",
    relatedArticlesTitle: "ҚЫЗЫҚТЫ БОЛУЫ МҮМКІН",
    footerRightsText: "Барлық құқықтар қорғалған",
    floatAiBtnLabel: "✨ ИИ", floatBookTitle: "ЖАЗЫЛУ", floatBookSub: "онлайн",
    aiPanelTitle: "✨ ASPAN ИИ-Кеңесші",
    aiWelcome: "Сәлем! Шаш үлгісін, бағаны, мекенжайды немесе косметиканы таңдауға көмектесемін.",
    aiPlaceholder: "Сұрақ жазыңыз...",
    aiChip1: "Шаш үлгісі", aiChip2: "Бағалар", aiChip3: "20% жеңілдік", aiChip4: "Мекенжай & Уақыт",
    cityModalTitle: "Қаланы таңдаңыз", cityModalSub: "Қазақстандағы ASPAN Barber Shop филиалын таңдаңыз",
    authModalTitle: "Жеке кабинет", authModalSub: "Жазылымдар мен сатып алулар тарихы",
    authTabLogin: "Кіру", authTabRegister: "Тіркелу", authTabAdmin: "Админ",
    adminBannerText: "<strong>Админ режимі:</strong> Басқару орталығына кіру",
    lblLoginUser: "Логин немесе телефон", lblLoginPass: "Құпия сөз", loginSubmitBtn: "Кіру",
    lblRegName: "Аты-жөніңіз", lblRegUser: "Логин немесе телефон", lblRegPass: "Құпия сөз", regSubmitBtn: "Тіркелу",
    bookingModalTitle: "Онлайн жазылу", changeCityInBookingBtn: "Қаланы ауыстыру",
    lblBookService: "Қызмет түрі", lblBookMaster: "Шебер", lblBookDate: "Күні",
    lblBookTime: "Уақыт", lblBookName: "Есіміңіз", lblBookPhone: "Телефон", bookSubmitBtn: "Жазылуды растау",
    lblPayCity: "Қала", paySuccessTitle: "Төлем сәтті өтті!", payCloseBtn: "Жабу",
    applyPromoBtn: "Қолдану",
    revModalTitle: "Пікір қалдыру", revModalSub: "Пікір қалдырған соң ASPAN-WAX промокоды беріледі",
    lblRevAuthor: "Аты-жөніңіз", lblRevStars: "Баға", lblRevText: "Пікіріңіз", revSubmitBtn: "Жіберу",
    tgModalSub: "@aspan_barbershop_bot арқылы жазылыңыз — өтінім Жеке кабинет пен Админ-панельге бірден түседі.",
    lblTgService: "Қызмет түрі", lblTgMaster: "Шебер", lblTgDate: "Күні", lblTgTime: "Уақыт",
    lblTgName: "Есіміңіз", lblTgPhone: "Телефон",
    tgBookSubmitBtn: "✈️ Telegram бот арқылы жазылу",
    tgOpenBtn: "Telegram @aspan_barbershop_bot ашу ↗",
    tgWaFallbackBtn: "WhatsApp арқылы жазу ↗",
    cartDrawerTitle: "Себет", cartEmptyText: "Себет әзірге бос.",
    cartTotalLabel: "Барлығы:", cartApplePayBtn: "Apple Pay арқылы төлеу"
  },
  ru: {
    navServices: "Услуги", navBarbers: "Мастера", navAbout: "О нас",
    navPromos: "Акции", navArticles: "Статьи", navContacts: "Контакты",
    footHome: "Главная", cartBtn: "Корзина",
    heroTitle: "ЗАПИШИТЕСЬ В ASPAN BARBER SHOP СО СКИДКОЙ 20% НА СТРИЖКУ*",
    heroCta: "Записаться сейчас",
    heroNote: "* акция действует только на первый визит",
    secServices: "НАШИ УСЛУГИ",
    secBarbers: "НАШИ МАСТЕРА",
    secBarbersSub: "Выберите своего барбера и запишитесь онлайн в пару кликов",
    secCosmetics: "ПОПРОБУЙТЕ НАШУ КОСМЕТИКУ",
    secPromos: "НАШИ АКЦИИ",
    secBaTitle: "«ДО И ПОСЛЕ» (BEFORE / AFTER)",
    secBaSub: "Перетаскивайте ползунок сравнения и запишитесь на понравившийся образ",
    secReels: "АТМОСФЕРА БАРБЕРШОПА • REELS / SHORTS",
    secCombos: "КОМБО-НАБОРЫ, АБОНЕМЕНТЫ И СЕРТИФИКАТЫ",
    secArticles: "СТАТЬИ И НОВОСТИ",
    secReviews: "ОТЗЫВЫ КЛИЕНТОВ • 5,0 ★",
    secContacts: "КАК НАС НАЙТИ",
    hdrTrainee: "Стажёр", hdrBarber: "Барбер", hdrSenior: "Старший барбер",
    infoRatingSub: "Рейтинг 2GIS и Яндекс", infoWorkTitle: "РАБОТАЕМ",
    signOpenText: "ОТКРЫТО", signClosedText: "ЗАКРЫТО",
    videoCircleText: "• ВИДЕО О БАРБЕРШОПЕ •",
    floatMapLabel: "показать<br>на карте",
    aboutBadgePill: "Уникальное место",
    inStockText: "В наличии", addToCartText: "В корзину",
    baBookCaseBtn: "Записаться на этот стиль",
    baSliderBtn: "Слайдер", baSideBtn: "Рядом",
    baTagBefore: "До", baTagAfter: "После",
    allArticlesBtn: "Все новости",
    leaveReviewBtn: "+ Оставить отзыв",
    seoTitle: "ASPAN BARBER SHOP: МУЖСКОЙ СТИЛЬ ВЫСОКОГО УРОВНЯ",
    seoDesc: "ASPAN Barber Shop — пространство мужского стиля, аккуратных стрижек, бритья и ухода за бородой.",
    faq1Title: "Какие услуги предлагает ASPAN Barber Shop?",
    faq1Text: "Мужские стрижки, моделирование бороды, детские и семейные стрижки, бритьё, воск и камуфляж седины.",
    faq2Title: "Как работают кэшбэк 10% и промокод за отзыв?",
    faq2Text: "В личном кабинете начисляется бонус 10% с покупок, а за отзыв выдаётся промокод ASPAN-WAX (скидка 15% в корзине).",
    moreBtn: "Читать подробнее", hideBtn: "Скрыть",
    contactCardTitle: "Мы на связи",
    qrCardTitle: "QR-код",
    qrCardSub: "Онлайн-запись и быстрый переход на сайт",
    backHomeBtn: "← Вернуться на главную",
    relatedArticlesTitle: "МОЖЕТ БЫТЬ ИНТЕРЕСНО",
    footerRightsText: "Все права защищены",
    floatAiBtnLabel: "✨ ИИ", floatBookTitle: "ЗАПИСЬ", floatBookSub: "онлайн",
    aiPanelTitle: "✨ ASPAN ИИ-Советник",
    aiWelcome: "Привет! Помогу подобрать стрижку, узнать цены, адрес филиала или выбрать косметику.",
    aiPlaceholder: "Введите вопрос...",
    aiChip1: "Стрижка", aiChip2: "Цены", aiChip3: "Скидка 20%", aiChip4: "Адрес и часы",
    cityModalTitle: "Выберите город", cityModalSub: "Выберите филиал ASPAN Barber Shop в Казахстане",
    authModalTitle: "Личный кабинет", authModalSub: "История записей и покупок",
    authTabLogin: "Вход", authTabRegister: "Регистрация", authTabAdmin: "Админ",
    adminBannerText: "<strong>Режим администратора:</strong> Вход в панель управления",
    lblLoginUser: "Логин или телефон", lblLoginPass: "Пароль", loginSubmitBtn: "Войти",
    lblRegName: "Имя и фамилия", lblRegUser: "Логин или телефон", lblRegPass: "Пароль", regSubmitBtn: "Зарегистрироваться",
    bookingModalTitle: "Онлайн-запись", changeCityInBookingBtn: "Сменить город",
    lblBookService: "Услуга", lblBookMaster: "Мастер", lblBookDate: "Дата",
    lblBookTime: "Время", lblBookName: "Ваше имя", lblBookPhone: "Телефон", bookSubmitBtn: "Подтвердить запись",
    lblPayCity: "Город", paySuccessTitle: "Оплата прошла!", payCloseBtn: "Закрыть",
    applyPromoBtn: "Применить",
    revModalTitle: "Оставить отзыв", revModalSub: "После отправки доступен промокод ASPAN-WAX",
    lblRevAuthor: "Ваше имя", lblRevStars: "Оценка", lblRevText: "Ваш отзыв", revSubmitBtn: "Отправить",
    tgModalSub: "Запишитесь через @aspan_barbershop_bot — заявка сразу появится в Личном кабинете и Админ-панели.",
    lblTgService: "Услуга", lblTgMaster: "Мастер", lblTgDate: "Дата", lblTgTime: "Время",
    lblTgName: "Ваше имя", lblTgPhone: "Телефон",
    tgBookSubmitBtn: "✈️ Записаться через Telegram бот",
    tgOpenBtn: "Открыть Telegram @aspan_barbershop_bot ↗",
    tgWaFallbackBtn: "Написать в WhatsApp ↗",
    cartDrawerTitle: "Корзина", cartEmptyText: "Корзина пока пуста.",
    cartTotalLabel: "Итого:", cartApplePayBtn: "Оплатить через Apple Pay"
  }
};

const STORAGE_KEY = "aspan_barbershop_state_v7";
const CART_STORAGE_KEY = "aspan_barbershop_cart_v1";

const defaultReviews = [
  { id: 1, author: "Арман Қ.", stars: 5, textKk: "Өте таза, атмосферасы керемет. Фейд пен сақалды мінсіз жасады!", textRu: "Очень чисто и атмосферно. Отличный фейд и оформление бороды!", source: "2GIS" },
  { id: 2, author: "Еркебұлан Т.", stars: 5, textKk: "Қызмет көрсету деңгейі жоғары, кофе мен музыкасы өте жайлы.", textRu: "Высокий уровень сервиса, вкусный кофе и приятная атмосфера.", source: "Яндекс" },
  { id: 3, author: "Нұрлан С.", stars: 5, textKk: "Ұлым екеуміз келдік — өте ризамыз, енді тұрақты клиентпіз!", textRu: "Приходили с сыном — всё понравилось, будем возвращаться!", source: "Google" }
];

let appState = loadAppState();
let currentCityId = appState.selectedCity || "almaty";
let activeBookingCityId = currentCityId;
let currentLang = appState.lang || "kk";
let cart = loadCartState();
let slideIndex = 0;
let stylistStepIdx = 0;
let stylistAnswers = [];
let activeBaIndex = 0;
let activePromoCode = null;
let adminCityFilter = "all";

function loadAppState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (!parsed.reviews) parsed.reviews = defaultReviews;
      if (!parsed.bookings) parsed.bookings = [];
      if (!parsed.orders) parsed.orders = [];
      if (!parsed.users) parsed.users = [];
      return parsed;
    }
  } catch (e) {}
  return {
    selectedCity: "almaty",
    lang: "kk",
    currentUser: null,
    users: [{ username: "client", password: "123", fullName: "Дәулет Серіков", role: "client", bonusBalance: 2450 }],
    bookings: [
      { id: 101, cityId: "almaty", city: "Алматы", address: "Алматы қ., Абай даңғылы, 40", user: "Дәулет Серіков", username: "client", phone: "+7 701 555 44 33", service: "Ерлердің шаш қиюы", master: "Асхат Төлеуов", date: new Date().toISOString().split("T")[0], time: "14:30", status: "Расталды" }
    ],
    orders: [
      { id: 501, cityId: "almaty", city: "Алматы", address: "Алматы қ., Абай даңғылы, 40", user: "Дәулет Серіков", username: "client", items: ["ASPAN Сақалды күту және сәндеу бальзамы 150 мл (1)"], total: 6400, paymentMethod: "Apple Pay", date: "28.11.2026" }
    ],
    reviews: defaultReviews
  };
}

function saveAppState() {
  try {
    appState.selectedCity = currentCityId;
    appState.lang = currentLang;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {}
}

function loadCartState() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return [];
}

function saveCartState() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (e) {}
}

function getCityObj(cityId) {
  return citiesData[cityId || currentCityId] || citiesData.almaty;
}

function updateOpenClosedStatus() {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const openMinutes = 10 * 60;
  const closeMinutes = 21 * 60;

  const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;
  const openEl = document.getElementById("signOpenText");
  const closedEl = document.getElementById("signClosedText");

  if (openEl) openEl.classList.toggle("is-active", isOpen);
  if (closedEl) closedEl.classList.toggle("is-active", !isOpen);
}

function toggleMobileNav() {
  const drawer = document.getElementById("mobileNavDrawer");
  if (drawer) drawer.classList.toggle("open");
}

function closeMobileNav() {
  const drawer = document.getElementById("mobileNavDrawer");
  if (drawer) drawer.classList.remove("open");
}

function showHomeView(e, scrollToTop = false) {
  if (e) e.preventDefault();
  closeMobileNav();
  document.getElementById("homeView").style.display = "block";
  document.getElementById("articlePageView").style.display = "none";
  document.getElementById("cabinetPageView").style.display = "none";
  if (scrollToTop) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function navigateToSection(e, sectionId) {
  if (e) e.preventDefault();
  showHomeView(null, false);
  setTimeout(() => {
    requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }, 40);
}

function initBeforeAfterSection() {
  const tabsEl = document.getElementById("baTabs");
  if (!tabsEl) return;

  tabsEl.innerHTML = "";
  beforeAfterCases.forEach((item, idx) => {
    const title = currentLang === "ru" ? item.titleRu : item.titleKk;
    const chip = currentLang === "ru" ? item.chipRu : item.chipKk;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `ba-tab-btn ${idx === activeBaIndex ? "active" : ""}`;
    btn.innerHTML = `<strong>${escapeHtml(title)}</strong><span class="ba-tab-chip">${escapeHtml(chip)}</span>`;
    btn.addEventListener("click", () => selectBaCase(idx));
    tabsEl.appendChild(btn);
  });

  selectBaCase(activeBaIndex);
}

function selectBaCase(index) {
  activeBaIndex = index;
  const item = beforeAfterCases[index];
  if (!item) return;

  document.getElementById("baCaseTitle").textContent = currentLang === "ru" ? item.titleRu : item.titleKk;
  document.getElementById("baCaseDesc").textContent = currentLang === "ru" ? item.descRu : item.descKk;

  setSmartImgSrc(document.getElementById("baBeforeImg"), item.before, item.beforeFallback);
  setSmartImgSrc(document.getElementById("baAfterImg"), item.after, item.afterFallback);
  setSmartImgSrc(document.getElementById("baSideBeforeImg"), item.before, item.beforeFallback);
  setSmartImgSrc(document.getElementById("baSideAfterImg"), item.after, item.afterFallback);

  const range = document.getElementById("baRangeInput");
  if (range) range.value = 50;
  updateBaSlider(50);

  document.querySelectorAll(".ba-tab-btn").forEach((btn, idx) => {
    btn.classList.toggle("active", idx === index);
  });
}

function bookCurrentBaCase() {
  const item = beforeAfterCases[activeBaIndex] || beforeAfterCases[0];
  openBooking(item.service || "Ерлердің шаш қиюы", "Барбер");
}

function updateBaSlider(val) {
  const pct = Math.max(0, Math.min(100, Number(val)));
  const clipEl = document.getElementById("baAfterClip");
  const dividerEl = document.getElementById("baDivider");
  if (clipEl) clipEl.style.clipPath = `inset(0 0 0 ${pct}%)`;
  if (dividerEl) dividerEl.style.left = `${pct}%`;
}

function setBaMode(mode) {
  const isSlider = mode === "slider";
  document.getElementById("baSliderBtn")?.classList.toggle("active", isSlider);
  document.getElementById("baSideBtn")?.classList.toggle("active", !isSlider);
  document.getElementById("baSliderBox")?.classList.toggle("hidden", !isSlider);
  document.getElementById("baSideBox")?.classList.toggle("active", !isSlider);
}

function getStylistRecommendation() {
  const styleAns = stylistAnswers[2] || "";
  const isRu = currentLang === "ru";

  if (styleAns.includes("Классик")) {
    return {
      service: "Ерлердің шаш қиюы",
      text: isRu
        ? "Рекомендация: <strong>Классический Side Part / Executive Cut</strong> + лёгкая матовая паста для естественного объёма."
        : "Ұсыныс: <strong>Классикалық Side Part / Executive Cut</strong> + табиғи көлем беретін күңгірт паста."
    };
  }
  if (styleAns.includes("Сақал") || styleAns.includes("бород")) {
    return {
      service: "Ерлердің шаш қиюы + сақалды сәндеу",
      text: isRu
        ? "Рекомендация: <strong>Комплекс Стрижка + Моделирование бороды</strong> + масло и бальзам ASPAN."
        : "Ұсыныс: <strong>Шаш қию + Сақалды сәндеу кешені</strong> + ASPAN табиғи майы мен бальзамы."
    };
  }
  if (styleAns.includes("ұзын") || styleAns.includes("Естествен")) {
    return {
      service: "Шаш пен сақалдың кешенді SPA күтімі",
      text: isRu
        ? "Рекомендация: <strong>Текстурная стрижка средней длины + SPA-уход</strong> и шампунь ASPAN."
        : "Ұсыныс: <strong>Орташа ұзындықтағы текстуралы қию + SPA күтім</strong> және ASPAN сусабыны."
    };
  }
  return {
    service: "Ерлердің шаш қиюы",
    text: isRu
      ? "Рекомендация: <strong>Textured Crop / Skin Fade</strong> + моделирующая глина (Clay) сильной фиксации."
      : "Ұсыныс: <strong>Textured Crop / Skin Fade</strong> + қатты бекітетін модельдеуші балшық (Clay)."
  };
}

function renderStylist() {
  const badge = document.getElementById("stylistStepBadge");
  const qEl = document.getElementById("stylistQuestionText");
  const grid = document.getElementById("stylistOptionsGrid");
  const resBox = document.getElementById("stylistResultBox");
  if (!badge || !qEl || !grid || !resBox) return;

  const steps = currentLang === "ru" ? stylistStepsRu : stylistStepsKk;
  if (stylistStepIdx < steps.length) {
    const step = steps[stylistStepIdx];
    badge.textContent = currentLang === "ru"
      ? `ИНТЕРАКТИВНЫЙ СТИЛИСТ • ВОПРОС ${stylistStepIdx + 1}/${steps.length}`
      : `ИНТЕРАКТИВТІ СТИЛИСТ • ${stylistStepIdx + 1}/${steps.length} СҰРАҚ`;
    qEl.textContent = step.q;
    resBox.style.display = "none";

    grid.innerHTML = step.options.map((opt, idx) => `
      <button type="button" class="stylist-opt-btn ${idx === 0 && stylistStepIdx === 0 ? "active" : ""}" onclick="chooseStylistOption('${escapeJsStr(opt)}')">${escapeHtml(opt)}</button>
    `).join("");
  } else {
    const rec = getStylistRecommendation();
    badge.textContent = currentLang === "ru" ? "ИНТЕРАКТИВНЫЙ СТИЛИСТ • РЕЗУЛЬТАТ" : "ИНТЕРАКТИВТІ СТИЛИСТ • НӘТИЖЕ ДАЙЫН";
    qEl.textContent = currentLang === "ru" ? "Рекомендованный стиль и уход" : "Сізге ұсынылатын стиль және күтім";
    grid.innerHTML = "";
    resBox.style.display = "block";
    resBox.innerHTML = `
      <p style="font-size:13.5px;margin-bottom:10px;">${currentLang === "ru" ? "Ваш выбор" : "Таңдауыңыз"}: <strong>${escapeHtml(stylistAnswers.join(" • "))}</strong></p>
      <p style="font-size:13px;color:#d1d5db;margin-bottom:14px;">${rec.text}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button type="button" class="btn-primary" onclick="openBooking('${escapeJsStr(rec.service)}', 'Барбер')">${currentLang === "ru" ? "Записаться на стиль" : "Осы стильге жазылу"}</button>
        <button type="button" class="btn-small-orange" onclick="resetStylist()">${currentLang === "ru" ? "Пройти заново" : "Қайта өту"}</button>
      </div>
    `;
  }
}

function chooseStylistOption(opt) {
  stylistAnswers[stylistStepIdx] = opt;
  stylistStepIdx += 1;
  renderStylist();
}

function resetStylist() {
  stylistStepIdx = 0;
  stylistAnswers = [];
  renderStylist();
}

function renderReels() {
  const grid = document.getElementById("reelsGrid");
  if (!grid) return;
  grid.innerHTML = reelsData.map((r, i) => `
    <div class="reel-card" onclick="openVideoModal()">
      <img id="reelImg_${i}" alt="${escapeHtml(currentLang === "ru" ? r.titleRu : r.titleKk)}" />
      <div class="reel-overlay">
        <span class="reel-tag">${escapeHtml(r.tag)}</span>
        <h3>${escapeHtml(currentLang === "ru" ? r.titleRu : r.titleKk)}</h3>
        <p>${escapeHtml(currentLang === "ru" ? r.descRu : r.descKk)}</p>
      </div>
    </div>
  `).join("");

  reelsData.forEach((r, i) => {
    setSmartImgSrc(
      document.getElementById(`reelImg_${i}`),
      r.img,
      r.fallback || "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=700&q=85"
    );
  });
}

function renderCombos() {
  const grid = document.getElementById("combosGrid");
  if (!grid) return;
  grid.innerHTML = combosData.map(c => {
    const isCartItem = c.type === "cart";
    const btnText = isCartItem
      ? (currentLang === "ru" ? "Добавить в корзину" : "Себетке қосу")
      : (currentLang === "ru" ? "Выбрать и записаться" : "Таңдау және жазылу");
    const actionAttr = isCartItem
      ? `addComboToCart(${c.id})`
      : `openBooking('${escapeJsStr(c.service)}', 'Барбер')`;
    return `
      <div class="combo-card">
        <span class="combo-pill">${escapeHtml(currentLang === "ru" ? c.pillRu : c.pillKk)}</span>
        <h3>${escapeHtml(currentLang === "ru" ? c.titleRu : c.titleKk)}</h3>
        <p>${escapeHtml(currentLang === "ru" ? c.descRu : c.descKk)}</p>
        <div class="combo-price">${escapeHtml(c.priceText)}</div>
        <button type="button" class="btn-primary" style="width:100%;" onclick="${actionAttr}">${btnText}</button>
      </div>
    `;
  }).join("");
}

function addComboToCart(comboId) {
  const combo = combosData.find(c => c.id === comboId);
  if (!combo) return;
  const title = currentLang === "ru" ? combo.titleRu : combo.titleKk;
  const existing = cart.find(item => item.id === combo.id);
  if (existing) existing.qty += 1;
  else {
    cart.push({
      id: combo.id,
      titleKk: combo.titleKk,
      titleRu: combo.titleRu,
      price: combo.price,
      qty: 1
    });
  }
  saveCartState();
  updateCartUI();
  showToast(currentLang === "ru" ? `«${title}» добавлен в корзину` : `«${title}» себетке қосылды`);
}

function openCityModal() {
  const container = document.getElementById("cityListContainer");
  container.innerHTML = Object.values(citiesData).map(c => {
    const isCurrent = c.id === currentCityId;
    const barbersPreview = c.barbers.map(b => b.name.split(" ")[0]).join(", ");
    return `
      <button type="button" class="city-option-btn ${isCurrent ? "active" : ""}" onclick="selectCity('${c.id}')">
        <div>
          <strong style="display:block;font-size:15px;">${escapeHtml(currentLang === "ru" ? c.nameRu : c.nameKk)}</strong>
          <small style="display:block;color:var(--text-muted);font-size:12px;">${escapeHtml(currentLang === "ru" ? c.addressRu : c.addressKk)}</small>
          <small style="display:block;color:var(--accent-hover);font-size:11px;margin-top:2px;">${currentLang === "ru" ? "Мастера" : "Шеберлер"}: ${escapeHtml(barbersPreview)}</small>
        </div>
        <span style="font-weight:800;font-size:13px;">${isCurrent ? (currentLang === "ru" ? "✓ Выбран" : "✓ Таңдалған") : (currentLang === "ru" ? "Выбрать →" : "Таңдау →")}</span>
      </button>
    `;
  }).join("");
  document.getElementById("cityModal").classList.add("active");
}

function selectCity(cityId) {
  if (!citiesData[cityId]) return;
  currentCityId = cityId;
  activeBookingCityId = cityId;
  saveAppState();
  applyCityUI();
  closeModal("cityModal");
  const city = getCityObj();
  showToast((currentLang === "ru" ? "Выбран город: " : "Қала таңдалды: ") + (currentLang === "ru" ? city.nameRu : city.nameKk));
}

function applyCityUI() {
  const city = getCityObj();
  const cityName = currentLang === "ru" ? city.nameRu : city.nameKk;
  const cityAddress = currentLang === "ru" ? city.addressRu : city.addressKk;
  const cardAddr = currentLang === "ru" ? city.cardAddressRu : city.cardAddressKk;

  document.getElementById("currentCityLabel").textContent = cityName;
  document.getElementById("heroCityPill").textContent = currentLang === "ru"
    ? `Лучший ASPAN Barber Shop в городе ${cityName}!`
    : `${cityName} қаласындағы үздік ASPAN Barber Shop!`;
  document.getElementById("heroInfoCityTitle").textContent = cityName.toUpperCase();
  document.getElementById("heroInfoAddress").textContent = cityAddress;

  const telHref = "tel:" + city.phone.replace(/\s+/g, "");
  document.getElementById("headerPhoneLink").textContent = city.phone;
  document.getElementById("headerPhoneLink").href = telHref;
  document.getElementById("contactCardPhone").textContent = city.phone;
  document.getElementById("contactCardPhone").href = telHref;
  const footerPhone = document.getElementById("footerPhoneLink");
  if (footerPhone) {
    footerPhone.textContent = city.phone;
    footerPhone.href = telHref;
  }

  document.getElementById("aboutSectionTitle").textContent = currentLang === "ru" ? city.aboutTitleRu : city.aboutTitleKk;
  document.getElementById("aboutDesc1").textContent = currentLang === "ru" ? city.aboutDesc1Ru : city.aboutDesc1Kk;
  document.getElementById("aboutDesc2").textContent = currentLang === "ru" ? city.aboutDesc2Ru : city.aboutDesc2Kk;
  document.getElementById("aboutDesc3").textContent = currentLang === "ru" ? city.aboutDesc3Ru : city.aboutDesc3Kk;

  document.getElementById("mapAddressPill").textContent = cityAddress;
  document.getElementById("contactCardAddress").innerHTML = cardAddr;
  document.getElementById("branchMapIframe").src = city.mapUrl;
  document.getElementById("footerAddressNote").textContent = `© 2026 ASPAN Barber Shop • ${cityAddress}`;

  const qrEl = document.getElementById("branchQrImg");
  if (qrEl) {
    const targetUrl = "https://t.me/aspan_barbershop_kz_bot";
    qrEl.src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(targetUrl)}`;
  }

  const cartBadge = document.getElementById("cartBranchBadge");
  if (cartBadge) cartBadge.textContent = `Филиал: ${cityName}`;

  renderBarbers();
  populateBookingMastersForCity(city.id);
}

function setSiteLang(lang) {
  currentLang = lang;
  saveAppState();
  const d = i18nDict[lang] || i18nDict.kk;

  document.getElementById("langBtnKk").classList.toggle("active", lang === "kk");
  document.getElementById("langBtnRu").classList.toggle("active", lang === "ru");

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (d[key]) el.textContent = d[key];
  });

  const textIds = [
    "hdrTrainee", "hdrBarber", "hdrSenior", "infoRatingSub", "infoWorkTitle",
    "signOpenText", "signClosedText", "videoCircleText", "aboutBadgePill",
    "baBookCaseBtn", "baSliderBtn", "baSideBtn", "baTagBefore1", "baTagAfter1", "baTagBefore2", "baTagAfter2",
    "allArticlesBtn", "leaveReviewBtn", "seoTitle", "seoDesc",
    "faq1Title", "faq1Text", "faq2Title", "faq2Text",
    "contactCardTitle", "qrCardTitle", "qrCardSub", "backHomeFromArticleBtn", "backHomeFromCabinetBtn",
    "relatedArticlesTitle", "footerRightsText", "floatAiBtnLabel", "floatBookTitle", "floatBookSub",
    "aiPanelTitle", "cityModalTitle", "cityModalSub", "authModalTitle", "authModalSub",
    "authTabLogin", "authTabRegister", "authTabAdmin", "lblLoginUser", "lblLoginPass", "loginSubmitBtn",
    "lblRegName", "lblRegUser", "lblRegPass", "regSubmitBtn", "bookingModalTitle", "changeCityInBookingBtn",
    "lblBookService", "lblBookMaster", "lblBookDate", "lblBookTime", "lblBookName", "lblBookPhone", "bookSubmitBtn",
    "lblPayCity", "paySuccessTitle", "payCloseBtn", "applyPromoBtn", "revModalTitle", "revModalSub",
    "lblRevAuthor", "lblRevStars", "lblRevText", "revSubmitBtn", "tgModalSub",
    "lblTgService", "lblTgMaster", "lblTgDate", "lblTgTime", "lblTgName", "lblTgPhone",
    "tgBookSubmitBtn", "tgOpenBtn", "tgWaFallbackBtn",
    "cartDrawerTitle", "cartTotalLabel", "cartApplePayBtn"
  ];

  textIds.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    if (id.startsWith("baTagBefore")) el.textContent = d.baTagBefore;
    else if (id.startsWith("baTagAfter")) el.textContent = d.baTagAfter;
    else if (id.startsWith("backHomeFrom")) el.textContent = d.backHomeBtn;
    else if (d[id]) el.textContent = d[id];
  });

  const promoInput = document.getElementById("promoCodeInput");
  if (promoInput) {
    promoInput.placeholder = lang === "ru" ? "Промокод (напр: ASPAN-WAX)" : "Промокод (мыс: ASPAN-WAX)";
  }

  const floatMapEl = document.getElementById("floatMapLabel");
  if (floatMapEl) floatMapEl.innerHTML = d.floatMapLabel;

  const adminBanner = document.getElementById("adminModeBanner");
  if (adminBanner) adminBanner.innerHTML = d.adminBannerText;

  const faq1Btn = document.getElementById("faq1Btn");
  const faq2Btn = document.getElementById("faq2Btn");
  if (faq1Btn) faq1Btn.textContent = document.getElementById("faq1")?.classList.contains("expanded") ? d.hideBtn : d.moreBtn;
  if (faq2Btn) faq2Btn.textContent = document.getElementById("faq2")?.classList.contains("expanded") ? d.hideBtn : d.moreBtn;

  const aiBody = document.getElementById("aiChatBody");
  if (aiBody && aiBody.children.length <= 1) {
    aiBody.innerHTML = `<div class="ai-msg-bot">${d.aiWelcome}</div>`;
  }
  const aiInput = document.getElementById("aiInput");
  if (aiInput) aiInput.placeholder = d.aiPlaceholder;

  const aiChips = document.getElementById("aiQuickChips");
  if (aiChips) {
    aiChips.innerHTML = `
      <button type="button" class="ai-chip" onclick="askAiQuick('${escapeJsStr(d.aiChip1)}')">${d.aiChip1}</button>
      <button type="button" class="ai-chip" onclick="askAiQuick('${escapeJsStr(d.aiChip2)}')">${d.aiChip2}</button>
      <button type="button" class="ai-chip" onclick="askAiQuick('${escapeJsStr(d.aiChip3)}')">${d.aiChip3}</button>
      <button type="button" class="ai-chip" onclick="askAiQuick('${escapeJsStr(d.aiChip4)}')">${d.aiChip4}</button>
    `;
  }

  populateBookingServicesSelect();
  applyCityUI();
  renderServices();
  renderProducts();
  renderPromos();
  renderArticles();
  renderReviews();
  renderStylist();
  renderReels();
  renderCombos();
  initBeforeAfterSection();
  updateHeaderAuthUI();
  updateCartUI();
  updateOpenClosedStatus();

  if (document.getElementById("cabinetPageView")?.style.display === "block") {
    openCabinetPage();
  }
}

function populateBookingServicesSelect() {
  const list = [
    { val: "Ерлердің шаш қиюы", kk: "Ерлердің шаш қиюы (60 мин)", ru: "Мужская стрижка (60 мин)" },
    { val: "Сақалды сәндеу", kk: "Сақалды сәндеу (45 мин)", ru: "Моделирование бороды (45 мин)" },
    { val: "Балалардың шаш қиюы", kk: "Балалардың шаш қиюы (45 мин)", ru: "Детская стрижка (45 мин)" },
    { val: "Әке мен баланың шаш қиюы", kk: "Әке мен баланың шаш қиюы (60 мин)", ru: "Стрижка отец + сын (60 мин)" },
    { val: "Ерлердің шаш қиюы + сақалды сәндеу", kk: "Ерлердің шаш қиюы + сақалды сәндеу (90 мин)", ru: "Стрижка + борода (90 мин)" },
    { val: "Бетті қыру", kk: "Бетті қыру (45 мин)", ru: "Бритьё лица (45 мин)" },
    { val: "Балауызбен эпиляция: 1 аймақ", kk: "Балауызбен эпиляция: 1 аймақ (15 мин)", ru: "Восковая эпиляция: 1 зона (15 мин)" },
    { val: "Ақ шашты камуфляждау", kk: "Ақ шашты камуфляждау (30 мин)", ru: "Камуфляж седины (30 мин)" },
    { val: "Корольдік қырыну (ыстық орамал)", kk: "Корольдік қырыну (ыстық орамал) (50 мин)", ru: "Королевское бритьё (50 мин)" },
    { val: "Шаш пен сақалдың кешенді SPA күтімі", kk: "Шаш пен сақалдың кешенді SPA күтімі (100 мин)", ru: "Комплексный SPA-уход (100 мин)" }
  ];
  const html = list.map(item => `<option value="${item.val}">${currentLang === "ru" ? item.ru : item.kk}</option>`).join("");

  ["bookService", "tgBookService"].forEach(id => {
    const sel = document.getElementById(id);
    if (!sel) return;
    const prevVal = sel.value;
    sel.innerHTML = html;
    if (prevVal) sel.value = prevVal;
  });
}

function getServiceLabelByKey(serviceKey) {
  const found = servicesData.find(s => s.nameKk === serviceKey || s.nameRu === serviceKey);
  if (!found) return serviceKey;
  return currentLang === "ru" ? found.nameRu : found.nameKk;
}

function renderServices() {
  const list = document.getElementById("priceList");
  list.innerHTML = servicesData.map(item => `
    <div class="price-row">
      <div>
        <span class="service-name">${escapeHtml(currentLang === "ru" ? item.nameRu : item.nameKk)}</span>
        <span class="service-time">${escapeHtml(currentLang === "ru" ? item.timeRu : item.timeKk)}</span>
      </div>
      <div class="price-cell" onclick="openBooking('${escapeJsStr(item.nameKk)}', 'Тағылымдамашы')">${item.trainee}</div>
      <div class="price-cell" onclick="openBooking('${escapeJsStr(item.nameKk)}', 'Барбер')">${item.barber}</div>
      <div class="price-cell" onclick="openBooking('${escapeJsStr(item.nameKk)}', 'Аға барбер')">${item.senior}</div>
    </div>
  `).join("");
}

function renderBarbers() {
  const grid = document.getElementById("barbersGrid");
  const city = getCityObj();
  const cityLabel = currentLang === "ru" ? city.nameRu : city.nameKk;
  grid.innerHTML = city.barbers.map(b => {
    const tier = currentLang === "ru" ? b.tierRu : b.tierKk;
    const exp = currentLang === "ru" ? b.expRu : b.expKk;
    const tags = currentLang === "ru" ? b.tagsRu : b.tagsKk;
    return `
      <div class="barber-card">
        <div class="barber-photo">
          <img id="barberImg_${b.id}" alt="${escapeHtml(b.name)}" />
          <span class="barber-tier-badge">${escapeHtml(tier)}</span>
          <span class="barber-rating-badge">${escapeHtml(b.rating)}</span>
        </div>
        <div class="barber-body">
          <h3>${escapeHtml(b.name)}</h3>
          <span class="barber-exp">${escapeHtml(cityLabel)} • ${escapeHtml(exp)}</span>
          <div class="barber-tags">${tags.map(t => `<span class="barber-tag">${escapeHtml(t)}</span>`).join("")}</div>
          <button type="button" class="btn-primary" style="width:100%; padding:10px 14px; font-size:13px; margin-top:auto;" onclick="openBooking('Ерлердің шаш қиюы', '${escapeJsStr(b.name)}', '${escapeJsStr(city.id)}')">${currentLang === "ru" ? "Записаться к мастеру" : "Шеберге жазылу"}</button>
        </div>
      </div>
    `;
  }).join("");

  city.barbers.forEach(b => {
    setSmartImgSrc(document.getElementById(`barberImg_${b.id}`), b.img, b.fallback);
  });
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const d = i18nDict[currentLang] || i18nDict.kk;
  grid.innerHTML = productsData.map(p => `
    <div class="product-card">
      <div class="product-img-wrap"><img id="productImg_${p.id}" alt="${escapeHtml(currentLang === "ru" ? p.titleRu : p.titleKk)}" /></div>
      <span class="product-cat-pill">${escapeHtml(currentLang === "ru" ? p.categoryRu : p.categoryKk)}</span>
      <div class="product-title">${escapeHtml(currentLang === "ru" ? p.titleRu : p.titleKk)}</div>
      <div class="product-meta">${escapeHtml(currentLang === "ru" ? p.holdRu : p.holdKk)} ${p.stars}</div>
      <p class="product-usage">${escapeHtml(currentLang === "ru" ? p.usageRu : p.usageKk)}</p>
      <div class="stock-status"><span class="stock-dot"></span> ${d.inStockText}</div>
      <div class="product-footer">
        <span class="product-price">${p.price.toLocaleString("ru-RU")} ₸</span>
        <button type="button" class="btn-cart-add" onclick="addToCart(${p.id})">${d.addToCartText}</button>
      </div>
    </div>
  `).join("");

  productsData.forEach(p => {
    setSmartImgSrc(document.getElementById(`productImg_${p.id}`), p.img, p.fallback);
  });
}

function scrollCosmetics(dir) {
  if (dir > 0) productsData.push(productsData.shift());
  else productsData.unshift(productsData.pop());
  renderProducts();
}

function renderPromos() {
  const grid = document.getElementById("promosGrid");
  grid.innerHTML = promosData.map((pr, idx) => `
    <div class="promo-card" onclick="openBooking('${escapeJsStr(pr.service)}', 'Барбер')">
      <img id="promoImg_${idx}" alt="${escapeHtml(currentLang === "ru" ? pr.titleRu : pr.titleKk)}" />
      <span class="promo-zoom-badge">${currentLang === "ru" ? "Записаться →" : "Жазылу →"}</span>
      <div class="promo-overlay">
        <small>${escapeHtml(currentLang === "ru" ? pr.smallRu : pr.smallKk)}</small>
        <h3>${escapeHtml(currentLang === "ru" ? pr.titleRu : pr.titleKk)}</h3>
      </div>
    </div>
  `).join("");

  promosData.forEach((pr, idx) => {
    setSmartImgSrc(
      document.getElementById(`promoImg_${idx}`),
      pr.img,
      "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=800&q=85"
    );
  });
}

function renderArticles() {
  const grid = document.getElementById("articlesGrid");
  grid.innerHTML = articlesData.map((art, idx) => `
    <div class="article-card" onclick="openArticlePage(${idx})">
      <img id="artImg_${idx}" alt="${escapeHtml(currentLang === "ru" ? art.titleRu : art.titleKk)}" />
      <span class="article-date">${escapeHtml(art.date)}</span>
      <div class="article-content">
        <h3>${escapeHtml(currentLang === "ru" ? art.titleRu : art.titleKk)}</h3>
        <p>${escapeHtml(currentLang === "ru" ? art.excerptRu : art.excerptKk)}</p>
      </div>
    </div>
  `).join("");

  articlesData.forEach((art, idx) => {
    setSmartImgSrc(
      document.getElementById(`artImg_${idx}`),
      art.img,
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85"
    );
  });
}

function openArticlePage(idx) {
  const art = articlesData[idx] || articlesData[0];
  document.getElementById("homeView").style.display = "none";
  document.getElementById("cabinetPageView").style.display = "none";
  document.getElementById("articlePageView").style.display = "block";
  document.getElementById("singleArticleWrapper").style.display = "block";

  setSmartImgSrc(
    document.getElementById("articleHeroImg"),
    art.img,
    "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85"
  );
  document.getElementById("articleHeroDate").textContent = art.date;
  document.getElementById("articleHeroTitle").textContent = currentLang === "ru" ? art.titleRu : art.titleKk;
  const bodyText = currentLang === "ru" ? art.bodyRu : art.bodyKk;
  document.getElementById("articleBodyContent").innerHTML = `<p>${escapeHtml(bodyText)}</p>`;
  renderRelatedArticlesGrid();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openAllArticlesPage() {
  document.getElementById("homeView").style.display = "none";
  document.getElementById("cabinetPageView").style.display = "none";
  document.getElementById("articlePageView").style.display = "block";
  document.getElementById("singleArticleWrapper").style.display = "none";
  renderRelatedArticlesGrid();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderRelatedArticlesGrid() {
  document.getElementById("relatedArticlesGrid").innerHTML = articlesData.map((item, i) => `
    <div class="article-card" onclick="openArticlePage(${i})">
      <img src="${escapeHtml(item.img)}" alt="${escapeHtml(currentLang === "ru" ? item.titleRu : item.titleKk)}" />
      <span class="article-date">${escapeHtml(item.date)}</span>
      <div class="article-content">
        <h3>${escapeHtml(currentLang === "ru" ? item.titleRu : item.titleKk)}</h3>
        <p>${escapeHtml(currentLang === "ru" ? item.excerptRu : item.excerptKk)}</p>
      </div>
    </div>
  `).join("");
}

function renderReviews() {
  const grid = document.getElementById("reviewsGrid");
  grid.innerHTML = appState.reviews.slice(0, 3).map(r => {
    const txt = r.text || (currentLang === "ru" ? r.textRu : r.textKk) || "";
    const starsCount = Math.max(1, Math.min(5, Number(r.stars) || 5));
    return `
      <div class="review-card">
        <div class="review-top">
          <strong>${escapeHtml(r.author)}</strong>
          <span class="review-source">${escapeHtml(r.source || "Клиент")}</span>
        </div>
        <div style="color:#F59E0B; font-size:13px; margin-bottom:8px;">${"★".repeat(starsCount)}</div>
        <p style="font-size:13.5px; color:var(--text-muted);">${escapeHtml(txt)}</p>
      </div>
    `;
  }).join("");
}

function changeSlide(dir) {
  slideIndex = (slideIndex + dir + interiorSlides.length) % interiorSlides.length;
  setSmartImgSrc(document.getElementById("slideImg1"), interiorSlides[slideIndex].img, interiorSlides[slideIndex].fallback);
  document.getElementById("aboutProgress").style.width = `${((slideIndex + 1) / interiorSlides.length) * 100}%`;
}

function toggleFaq(cardId, btn) {
  const d = i18nDict[currentLang] || i18nDict.kk;
  const card = document.getElementById(cardId);
  const isExpanded = card.classList.toggle("expanded");
  btn.textContent = isExpanded ? d.hideBtn : d.moreBtn;
}

function populateBookingMastersForCity(cityId) {
  const city = getCityObj(cityId);
  const cityLabel = currentLang === "ru" ? city.nameRu : city.nameKk;
  const optionsHtml = [
    `<option value="Кез келген шебер">${currentLang === "ru" ? "Любой мастер" : "Кез келген шебер"} (${escapeHtml(cityLabel)})</option>`,
    `<option value="Аға барбер">${currentLang === "ru" ? "Старший барбер" : "Аға барбер"}</option>`,
    `<option value="Барбер">${currentLang === "ru" ? "Барбер" : "Барбер"}</option>`,
    `<option value="Тағылымдамашы">${currentLang === "ru" ? "Стажёр" : "Тағылымдамашы"}</option>`,
    ...city.barbers.map(b => {
      const labelSuffix = `${b.name} (${currentLang === "ru" ? b.tierRu : b.tierKk})`;
      return `<option value="${escapeHtml(labelSuffix)}">${escapeHtml(labelSuffix)}</option>`;
    })
  ].join("");

  ["bookMaster", "tgBookMaster"].forEach(id => {
    const masterSelect = document.getElementById(id);
    if (masterSelect) masterSelect.innerHTML = optionsHtml;
  });
}

function openBooking(serviceName, masterName, explicitCityId) {
  activeBookingCityId = explicitCityId || currentCityId;
  const city = getCityObj(activeBookingCityId);
  const cityLabel = currentLang === "ru" ? city.nameRu : city.nameKk;
  const addrLabel = currentLang === "ru" ? city.addressRu : city.addressKk;

  document.getElementById("bookingBranchCity").textContent = `Филиал: ${cityLabel}`;
  document.getElementById("bookingBranchAddr").textContent = addrLabel;
  document.getElementById("bookingModalSub").textContent = `ASPAN Barber Shop • ${addrLabel}`;

  populateBookingServicesSelect();
  populateBookingMastersForCity(activeBookingCityId);

  const serviceSelect = document.getElementById("bookService");
  for (let i = 0; i < serviceSelect.options.length; i++) {
    if (serviceSelect.options[i].value === serviceName) {
      serviceSelect.selectedIndex = i;
      break;
    }
  }

  const masterSelect = document.getElementById("bookMaster");
  if (masterName) {
    const targetNorm = normalizeMasterName(masterName);
    for (let i = 0; i < masterSelect.options.length; i++) {
      const optVal = masterSelect.options[i].value;
      if (optVal === masterName || normalizeMasterName(optVal) === targetNorm) {
        masterSelect.selectedIndex = i;
        break;
      }
    }
  }

  const todayStr = new Date().toISOString().split("T")[0];
  const dateInput = document.getElementById("bookDate");
  dateInput.min = todayStr;
  if (!dateInput.value || dateInput.value < todayStr) {
    dateInput.value = todayStr;
  }

  if (appState.currentUser && appState.currentUser.role !== "admin") {
    document.getElementById("bookName").value = appState.currentUser.fullName || "";
  }

  renderTimeSlots();
  document.getElementById("bookingModal").classList.add("active");
}

function normalizeMasterName(name) {
  return String(name || "")
    .replace(/\s*\([^)]*\)\s*/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function isSlotBookedForSelection(booking, city, dateVal, selectedMaster) {
  if (!booking || !dateVal) return false;
  const st = String(booking.status || "").toLowerCase();
  if (st.includes("бас тартылды") || st.includes("отмен") || st.includes("жойыл")) {
    return false;
  }
  if (booking.date !== dateVal) return false;

  const sameCity =
    (booking.cityId && booking.cityId === city.id) ||
    booking.city === city.nameKk ||
    booking.city === city.nameRu;
  if (!sameCity) return false;

  if (!selectedMaster || selectedMaster === "Кез келген шебер") {
    return true;
  }

  const normSelected = normalizeMasterName(selectedMaster);
  const normBookingMaster = normalizeMasterName(booking.master);
  return (
    normBookingMaster === normSelected ||
    normBookingMaster.includes(normSelected) ||
    normSelected.includes(normBookingMaster)
  );
}

function renderTimeSlots() {
  const slots = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "19:00", "20:00"];
  const dateEl = document.getElementById("bookDate");
  const masterEl = document.getElementById("bookMaster");
  const grid = document.getElementById("timeSlotsGrid");
  if (!dateEl || !masterEl || !grid) return;

  const dateVal = dateEl.value;
  const selectedMaster = masterEl.value;
  const city = getCityObj(activeBookingCityId);

  const takenTimes = appState.bookings
    .filter(b => isSlotBookedForSelection(b, city, dateVal, selectedMaster))
    .map(b => b.time);

  const timeInput = document.getElementById("bookTime");
  let currentSelected = timeInput ? timeInput.value : "";
  if (!currentSelected || takenTimes.includes(currentSelected)) {
    const firstFree = slots.find(t => !takenTimes.includes(t));
    if (firstFree && timeInput) {
      currentSelected = firstFree;
      timeInput.value = firstFree;
    }
  }

  grid.innerHTML = slots
    .map(t => {
      const isTaken = takenTimes.includes(t);
      const isSel = currentSelected === t && !isTaken;
      const label = isTaken ? `⛔ ${t}` : t;
      return `<button type="button" class="slot-btn ${isSel ? "selected" : ""}" ${isTaken ? "disabled" : ""} onclick="selectTimeSlot('${t}')">${label}</button>`;
    })
    .join("");
}

function selectTimeSlot(t) {
  document.getElementById("bookTime").value = t;
  renderTimeSlots();
}

function submitBooking(e) {
  e.preventDefault();
  const city = getCityObj(activeBookingCityId);
  const service = document.getElementById("bookService").value;
  const master = document.getElementById("bookMaster").value;
  const date = document.getElementById("bookDate").value;
  const time = document.getElementById("bookTime").value;
  const name = document.getElementById("bookName").value.trim();
  const phone = document.getElementById("bookPhone").value.trim();

  appState.bookings.unshift({
    id: Date.now(),
    cityId: city.id,
    city: city.nameKk,
    address: city.addressKk,
    user: name,
    username: appState.currentUser ? appState.currentUser.username : name,
    phone: phone,
    service: service,
    master: master,
    date: date,
    time: time,
    status: "Расталды"
  });
  saveAppState();
  renderTimeSlots();
  closeModal("bookingModal");
  showToast(currentLang === "ru"
    ? `Вы записаны! Филиал: ${city.nameRu}, ${date} (${time})`
    : `Сәтті жазылдыңыз! Филиал: ${city.nameKk}, ${date} (${time})`);
}

function sendBookingToWhatsApp() {
  const city = getCityObj(activeBookingCityId);
  const service = getServiceLabelByKey(document.getElementById("bookService").value);
  const master = document.getElementById("bookMaster").value;
  const date = document.getElementById("bookDate").value;
  const time = document.getElementById("bookTime").value;
  const name = document.getElementById("bookName").value || "Клиент";
  const msg = encodeURIComponent(`ASPAN Barber Shop (${city.nameRu} — ${city.addressRu}):\nИмя: ${name}\nУслуга: ${service}\nМастер: ${master}\nДата/время: ${date} ${time}`);
  window.open(`https://wa.me/77028236736?text=${msg}`, "_blank");
}

function addTelegramBookingRecord({ name, phone, service, master, date, time, cityId }) {
  const city = getCityObj(cityId || currentCityId);
  const activeClient = (appState.currentUser && appState.currentUser.role !== "admin")
    ? appState.currentUser
    : (appState.users.find(u => u.role === "client") || null);

  const clientName = name || (activeClient ? activeClient.fullName : "Дәулет Серіков");
  const clientUsername = activeClient ? activeClient.username : clientName;

  const newBooking = {
    id: Date.now(),
    cityId: city.id,
    city: city.nameKk,
    address: city.addressKk,
    user: clientName,
    username: clientUsername,
    phone: phone || "+7 701 555 44 33",
    service: service || "Ерлердің шаш қиюы",
    master: master || (city.barbers[0] ? city.barbers[0].name : "Барбер"),
    date: date || new Date().toISOString().split("T")[0],
    time: time || "16:00",
    status: "Расталды (TG Бот)"
  };

  appState.bookings.unshift(newBooking);
  saveAppState();
  return newBooking;
}

function submitTelegramBotBooking(e) {
  e.preventDefault();
  const service = document.getElementById("tgBookService").value;
  const master = document.getElementById("tgBookMaster").value;
  const date = document.getElementById("tgBookDate").value;
  const time = document.getElementById("tgBookTime").value;
  const name = document.getElementById("tgBookName").value.trim();
  const phone = document.getElementById("tgBookPhone").value.trim();

  const booking = addTelegramBookingRecord({
    name,
    phone,
    service,
    master,
    date,
    time,
    cityId: currentCityId
  });

  closeModal("telegramModal");
  showToast(currentLang === "ru"
    ? `Запись через Telegram бот сохранена (${booking.date} ${booking.time})`
    : `Telegram бот арқылы жазылым сақталды (${booking.date} ${booking.time})`
  );

  if (appState.currentUser) {
    openCabinetPage();
  }
}

function initTelegramBookingFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const name = params.get("tg_name");
  const service = params.get("tg_service");
  if (!name && !service && params.get("tg_booking") !== "1") return;

  const booking = addTelegramBookingRecord({
    name,
    phone: params.get("tg_phone"),
    service,
    master: params.get("tg_master"),
    date: params.get("tg_date"),
    time: params.get("tg_time"),
    cityId: params.get("tg_city") || currentCityId
  });

  window.history.replaceState({}, document.title, window.location.pathname);
  showToast(currentLang === "ru"
    ? `Запись из Telegram бота добавлена (${booking.date} ${booking.time})`
    : `Telegram боттағы жазылым қосылды (${booking.date} ${booking.time})`
  );
}

function addToCart(productId) {
  const product = productsData.find(p => p.id === productId);
  if (!product) return;
  const title = currentLang === "ru" ? product.titleRu : product.titleKk;
  const existing = cart.find(item => item.id === productId);
  if (existing) existing.qty += 1;
  else cart.push({ ...product, title, qty: 1 });
  saveCartState();
  updateCartUI();
  showToast(currentLang === "ru" ? `«${title}» добавлен в корзину` : `«${title}» себетке қосылды`);
}

function changeCartQty(productId, delta) {
  const idx = cart.findIndex(item => item.id === productId);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCartState();
  updateCartUI();
}

function updateCartUI() {
  const d = i18nDict[currentLang] || i18nDict.kk;
  const city = getCityObj();
  const badge = document.getElementById("cartBranchBadge");
  if (badge) badge.textContent = `Филиал: ${currentLang === "ru" ? city.nameRu : city.nameKk}`;

  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  document.getElementById("cartCount").textContent = totalCount;
  document.getElementById("cartTotal").textContent = `${totalPrice.toLocaleString("ru-RU")} ₸`;

  const container = document.getElementById("cartItemsContainer");
  if (!cart.length) {
    container.innerHTML = `<p style="color:var(--text-muted); text-align:center; padding:48px 0;">${d.cartEmptyText}</p>`;
    return;
  }
  container.innerHTML = cart.map(item => {
    const label = currentLang === "ru" ? item.titleRu : item.titleKk;
    return `
      <div class="cart-item-row">
        <div>
          <strong style="font-size:13px; display:block;">${escapeHtml(label)}</strong>
          <span style="font-size:12px; color:var(--text-muted);">${item.price.toLocaleString("ru-RU")} ₸ × ${item.qty}</span>
        </div>
        <div style="display:flex; align-items:center; gap:6px;">
          <button type="button" style="width:26px;height:26px;border-radius:6px;background:#f3f4f6;color:var(--text);border:1px solid var(--border);font-weight:700;" onclick="changeCartQty(${item.id}, -1)">−</button>
          <span style="font-weight:700; font-size:13px;">${item.qty}</span>
          <button type="button" style="width:26px;height:26px;border-radius:6px;background:#f3f4f6;color:var(--text);border:1px solid var(--border);font-weight:700;" onclick="changeCartQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `;
  }).join("");
}

function openCart() {
  updateCartUI();
  document.getElementById("cartBackdrop").classList.add("active");
}
function closeCart() {
  document.getElementById("cartBackdrop").classList.remove("active");
}

function applyPromoCode() {
  const input = document.getElementById("promoCodeInput");
  if (!input) return;
  const code = input.value.trim().toUpperCase();
  if (code === "ASPAN-WAX" || code === "ASPAN20") {
    activePromoCode = code;
    showToast(currentLang === "ru" ? `Промокод ${code} применён!` : `${code} промокоды қолданылды!`);
    updateApplePaySummary();
  } else {
    activePromoCode = null;
    showToast(currentLang === "ru" ? "Неверный промокод (попробуйте ASPAN-WAX)" : "Промокод қате (ASPAN-WAX енгізіп көріңіз)");
    updateApplePaySummary();
  }
}

function calculateApplePayTotals() {
  const subtotal = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
  let promoDiscount = 0;
  if (activePromoCode === "ASPAN-WAX") promoDiscount = Math.round(subtotal * 0.15);
  else if (activePromoCode === "ASPAN20") promoDiscount = Math.round(subtotal * 0.20);

  const afterPromo = Math.max(0, subtotal - promoDiscount);
  let bonusUsed = 0;
  const useBonusCb = document.getElementById("useBonusCheckbox");
  if (
    useBonusCb &&
    useBonusCb.checked &&
    appState.currentUser &&
    appState.currentUser.role !== "admin"
  ) {
    const avail = appState.currentUser.bonusBalance || 0;
    bonusUsed = Math.min(avail, afterPromo);
  }

  const finalTotal = Math.max(0, afterPromo - bonusUsed);
  const bonusEarned = Math.round(finalTotal * 0.1);
  return { subtotal, promoDiscount, bonusUsed, finalTotal, bonusEarned };
}

function updateApplePaySummary() {
  const city = getCityObj();
  const cityLabel = currentLang === "ru" ? city.nameRu : city.nameKk;
  const { promoDiscount, bonusUsed, finalTotal, bonusEarned } = calculateApplePayTotals();

  document.getElementById("applePayBonusPreview").textContent = `+${bonusEarned.toLocaleString("ru-RU")} ₸`;
  document.getElementById("applePayTotalBtn").textContent = `${finalTotal.toLocaleString("ru-RU")} ₸`;

  const summaryBox = document.getElementById("applePayItemsSummary");
  let rowsHtml = cart.map(item => {
    const label = currentLang === "ru" ? item.titleRu : item.titleKk;
    return `
      <div class="wallet-summary-row">
        <span>${escapeHtml(label)} × ${item.qty}</span>
        <strong>${(item.price * item.qty).toLocaleString("ru-RU")} ₸</strong>
      </div>
    `;
  }).join("");

  if (promoDiscount > 0) {
    rowsHtml += `
      <div class="wallet-summary-row" style="color:#4ade80;">
        <span>Промокод (${escapeHtml(activePromoCode)})</span>
        <strong>−${promoDiscount.toLocaleString("ru-RU")} ₸</strong>
      </div>
    `;
  }
  if (bonusUsed > 0) {
    rowsHtml += `
      <div class="wallet-summary-row" style="color:#fb923c;">
        <span>${currentLang === "ru" ? "Списано бонусов" : "Шегерілген бонус"}</span>
        <strong>−${bonusUsed.toLocaleString("ru-RU")} ₸</strong>
      </div>
    `;
  }

  rowsHtml += `
    <div class="wallet-summary-row total">
      <span>${currentLang === "ru" ? "Город" : "Қала"}: ${escapeHtml(cityLabel)}</span>
      <span>${finalTotal.toLocaleString("ru-RU")} ₸</span>
    </div>
  `;
  summaryBox.innerHTML = rowsHtml;
}

function openApplePayCheckout() {
  if (!cart.length) {
    showToast(currentLang === "ru" ? "Сначала добавьте товар в корзину!" : "Себетке алдымен косметика қосыңыз!");
    return;
  }
  const city = getCityObj();
  const cityLabel = currentLang === "ru" ? city.nameRu : city.nameKk;

  document.getElementById("applePayFormView").style.display = "block";
  document.getElementById("applePaySuccessView").style.display = "none";
  document.getElementById("applePayCityBadge").textContent = `Филиал: ${cityLabel}`;
  document.getElementById("applePayCardCity").textContent = cityLabel;

  const bonusWrap = document.getElementById("useBonusWrap");
  const bonusCb = document.getElementById("useBonusCheckbox");
  const bonusLbl = document.getElementById("useBonusLabel");
  if (appState.currentUser && appState.currentUser.role !== "admin" && (appState.currentUser.bonusBalance || 0) > 0) {
    bonusWrap.style.display = "flex";
    bonusCb.checked = false;
    bonusLbl.textContent = currentLang === "ru"
      ? `Списать бонусы (${appState.currentUser.bonusBalance.toLocaleString("ru-RU")} ₸)`
      : `Бонусты шегеру (${appState.currentUser.bonusBalance.toLocaleString("ru-RU")} ₸)`;
  } else {
    bonusWrap.style.display = "none";
  }

  updateApplePaySummary();
  closeCart();
  document.getElementById("applePayModal").classList.add("active");
}

function confirmApplePayOrder() {
  if (!cart.length) return;
  const city = getCityObj();
  const cityLabel = currentLang === "ru" ? city.nameRu : city.nameKk;
  const { bonusUsed, finalTotal, bonusEarned } = calculateApplePayTotals();

  appState.orders.unshift({
    id: Date.now(),
    cityId: city.id,
    city: city.nameKk,
    address: city.addressKk,
    user: appState.currentUser ? appState.currentUser.fullName : "Қонақ клиент",
    username: appState.currentUser ? appState.currentUser.username : "guest",
    items: cart.map(i => `${currentLang === "ru" ? i.titleRu : i.titleKk} (${i.qty})`),
    total: finalTotal,
    paymentMethod: "Apple Pay",
    date: new Date().toLocaleDateString("ru-RU")
  });

  if (appState.currentUser && appState.currentUser.role !== "admin") {
    const prevBal = appState.currentUser.bonusBalance || 0;
    appState.currentUser.bonusBalance = Math.max(0, prevBal - bonusUsed) + bonusEarned;
    const uIdx = appState.users.findIndex(u => u.username === appState.currentUser.username);
    if (uIdx !== -1) appState.users[uIdx].bonusBalance = appState.currentUser.bonusBalance;
  }

  saveAppState();
  cart = [];
  activePromoCode = null;
  const promoInput = document.getElementById("promoCodeInput");
  if (promoInput) promoInput.value = "";
  saveCartState();
  updateCartUI();

  document.getElementById("applePayFormView").style.display = "none";
  document.getElementById("applePaySuccessView").style.display = "block";
  document.getElementById("applePaySuccessCityText").textContent =
    currentLang === "ru"
      ? `Оплата Apple Pay прошла • Филиал: ${cityLabel}`
      : `Apple Pay төлемі қабылданды • Филиал: ${cityLabel}`;
  showToast(currentLang === "ru" ? `Оплата прошла! +${bonusEarned} ₸ бонус` : `Apple Pay сәтті өтті! +${bonusEarned} ₸ бонус`);
}

function switchAuthMode(mode) {
  document.getElementById("authTabLogin").classList.toggle("active", mode === "login");
  document.getElementById("authTabRegister").classList.toggle("active", mode === "register");
  document.getElementById("authTabAdmin").classList.toggle("active", mode === "admin");

  document.getElementById("loginForm").style.display = mode === "register" ? "none" : "block";
  document.getElementById("registerForm").style.display = mode === "register" ? "block" : "none";
  document.getElementById("adminModeBanner").style.display = mode === "admin" ? "block" : "none";
}

function openCabinetOrAuth() {
  if (appState.currentUser) {
    openCabinetPage();
  } else {
    switchAuthMode("login");
    document.getElementById("authModal").classList.add("active");
  }
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const login = document.getElementById("loginUsername").value.trim();
  const pass = document.getElementById("loginPassword").value.trim();

  if (login === "admin" && pass === "aspan2026") {
    appState.currentUser = { username: "admin", fullName: "ASPAN Бас Әкімші", role: "admin" };
    saveAppState();
    updateHeaderAuthUI();
    closeModal("authModal");
    openCabinetPage();
    return;
  }

  const found = appState.users.find(u => u.username === login && u.password === pass);
  if (!found) {
    showToast(currentLang === "ru" ? "Неверный логин или пароль!" : "Логин немесе құпия сөз қате!");
    return;
  }
  appState.currentUser = found;
  saveAppState();
  updateHeaderAuthUI();
  closeModal("authModal");
  openCabinetPage();
}

function handleRegisterSubmit(e) {
  e.preventDefault();
  const fullName = document.getElementById("regFullName").value.trim();
  const username = document.getElementById("regUsername").value.trim();
  const password = document.getElementById("regPassword").value.trim();

  if (appState.users.some(u => u.username === username)) {
    showToast(currentLang === "ru" ? "Этот логин уже занят!" : "Бұл логин бос емес!");
    return;
  }
  const newUser = { username, password, fullName, role: "client", bonusBalance: 1000 };
  appState.users.push(newUser);
  appState.currentUser = newUser;
  saveAppState();
  updateHeaderAuthUI();
  closeModal("authModal");
  openCabinetPage();
}

function logoutUser() {
  appState.currentUser = null;
  saveAppState();
  updateHeaderAuthUI();
  showHomeView(null, true);
}

function updateHeaderAuthUI() {
  const label = document.getElementById("headerAuthLabel");
  if (!appState.currentUser) {
    label.textContent = currentLang === "ru" ? "Кабинет" : "Жеке кабинет";
  } else if (appState.currentUser.role === "admin") {
    label.textContent = currentLang === "ru" ? "Админ" : "Админ панель";
  } else {
    label.textContent = appState.currentUser.fullName.split(" ")[0];
  }
}

function cancelClientBooking(bookingId) {
  const idx = appState.bookings.findIndex(b => b.id === bookingId);
  if (idx === -1) return;
  appState.bookings[idx].status = currentLang === "ru" ? "Отменено" : "Бас тартылды";
  saveAppState();
  openCabinetPage();
  showToast(currentLang === "ru" ? "Запись отменена" : "Жазылым тоқтатылды");
}

function updateAdminBookingStatus(bookingId, newStatus) {
  const idx = appState.bookings.findIndex(b => b.id === bookingId);
  if (idx === -1) return;
  appState.bookings[idx].status = newStatus;
  saveAppState();
  openCabinetPage();
  showToast(currentLang === "ru" ? "Статус обновлён" : "Мәртебе жаңартылды");
}

function setAdminCityFilter(cityVal) {
  adminCityFilter = cityVal;
  openCabinetPage();
}

function openCabinetPage() {
  if (!appState.currentUser) return;
  document.getElementById("homeView").style.display = "none";
  document.getElementById("articlePageView").style.display = "none";
  document.getElementById("cabinetPageView").style.display = "block";
  const container = document.getElementById("cabinetDynamicContainer");
  const isRu = currentLang === "ru";

  if (appState.currentUser.role === "admin") {
    const filteredBookings = adminCityFilter === "all"
      ? appState.bookings
      : appState.bookings.filter(b => b.cityId === adminCityFilter);
    const filteredOrders = adminCityFilter === "all"
      ? appState.orders
      : appState.orders.filter(o => o.cityId === adminCityFilter);
    const totalRevenue = filteredOrders.reduce((s, o) => s + (o.total || 0), 0);

    const cityFilterOptions = [
      `<option value="all" ${adminCityFilter === "all" ? "selected" : ""}>${isRu ? "Все города" : "Барлық қалалар"}</option>`,
      ...Object.values(citiesData).map(c => `<option value="${c.id}" ${adminCityFilter === c.id ? "selected" : ""}>${isRu ? c.nameRu : c.nameKk}</option>`)
    ].join("");

    const bookingsRows = filteredBookings.length
      ? filteredBookings.map(b => `
        <div class="cabinet-list-row">
          <div>
            <strong>${escapeHtml(b.user)}</strong> • <span style="color:var(--text-muted);">${escapeHtml(b.phone || "")}</span>
            <div style="font-size:12.5px; color:var(--text-muted); margin-top:2px;">
              ${escapeHtml(b.city)} • ${escapeHtml(getServiceLabelByKey(b.service))} • ${escapeHtml(b.master)} • <strong>${escapeHtml(b.date)} (${escapeHtml(b.time)})</strong>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span class="status-pill">${escapeHtml(b.status)}</span>
            <button type="button" class="btn-small-orange" style="padding:5px 10px;" onclick="updateAdminBookingStatus(${b.id}, 'Орындалды')">✓</button>
            <button type="button" class="btn-small-orange" style="padding:5px 10px; background:#dc2626;" onclick="updateAdminBookingStatus(${b.id}, 'Бас тартылды')">✕</button>
          </div>
        </div>
      `).join("")
      : `<p style="color:var(--text-muted); font-size:13px;">${isRu ? "Записей пока нет" : "Жазылымдар әзірге жоқ"}</p>`;

    const ordersRows = filteredOrders.length
      ? filteredOrders.map(o => `
        <div class="cabinet-list-row">
          <div>
            <strong>${escapeHtml(o.user)}</strong> • <span style="color:var(--text-muted);">${escapeHtml(o.city)} • ${escapeHtml(o.date)}</span>
            <div style="font-size:12.5px; color:var(--text-muted); margin-top:2px;">${escapeHtml((o.items || []).join(", "))}</div>
          </div>
          <strong>${(o.total || 0).toLocaleString("ru-RU")} ₸</strong>
        </div>
      `).join("")
      : `<p style="color:var(--text-muted); font-size:13px;">${isRu ? "Заказов пока нет" : "Тапсырыстар әзірге жоқ"}</p>`;

    container.innerHTML = `
      <div class="cabinet-banner">
        <div>
          <h2 style="font-size:24px;font-weight:900;">ASPAN АДМИН-ПАНЕЛЬ</h2>
          <p style="font-size:13px;color:var(--text-muted);">${isRu ? "Записи и заказы по филиалам" : "Филиалдар бойынша жазылымдар мен тапсырыстар"}</p>
        </div>
        <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
          <select class="form-control" style="width:auto;" onchange="setAdminCityFilter(this.value)">${cityFilterOptions}</select>
          <button type="button" class="btn-small-orange" onclick="logoutUser()">${isRu ? "Выйти" : "Шығу"}</button>
        </div>
      </div>
      <div class="cabinet-stats-grid">
        <div class="stat-box"><span style="font-size:12px;color:var(--text-muted);">${isRu ? "Записи" : "Жазылымдар"}</span><strong>${filteredBookings.length}</strong></div>
        <div class="stat-box"><span style="font-size:12px;color:var(--text-muted);">${isRu ? "Заказы" : "Тапсырыстар"}</span><strong>${filteredOrders.length}</strong></div>
        <div class="stat-box"><span style="font-size:12px;color:var(--text-muted);">${isRu ? "Выручка" : "Түсім"}</span><strong>${totalRevenue.toLocaleString("ru-RU")} ₸</strong></div>
      </div>
      <div class="cabinet-section-card">
        <h3 style="font-size:16px;font-weight:800;margin-bottom:12px;">${isRu ? "Онлайн-записи клиентов" : "Клиенттердің онлайн жазылымдары"}</h3>
        ${bookingsRows}
      </div>
      <div class="cabinet-section-card">
        <h3 style="font-size:16px;font-weight:800;margin-bottom:12px;">${isRu ? "Заказы косметики и сертификатов" : "Косметика мен сертификат тапсырыстары"}</h3>
        ${ordersRows}
      </div>
    `;
  } else {
    const u = appState.currentUser;
    const myBookings = appState.bookings.filter(b => b.username === u.username || b.user === u.fullName);
    const myOrders = appState.orders.filter(o => o.username === u.username || o.user === u.fullName);

    const myBookingsHtml = myBookings.length
      ? myBookings.map(b => {
        const isCancelled = b.status === "Бас тартылды" || b.status === "Отменено";
        return `
          <div class="cabinet-list-row">
            <div>
              <strong>${escapeHtml(getServiceLabelByKey(b.service))}</strong>
              <div style="font-size:12.5px; color:var(--text-muted); margin-top:2px;">
                ${escapeHtml(b.city)} • ${escapeHtml(b.master)} • ${escapeHtml(b.date)} (${escapeHtml(b.time)})
              </div>
            </div>
            <div style="display:flex; align-items:center; gap:8px;">
              <span class="status-pill">${escapeHtml(b.status)}</span>
              ${!isCancelled ? `<button type="button" class="btn-small-orange" style="background:#dc2626; padding:5px 10px;" onclick="cancelClientBooking(${b.id})">${isRu ? "Отменить" : "Бас тарту"}</button>` : ""}
            </div>
          </div>
        `;
      }).join("")
      : `<p style="color:var(--text-muted); font-size:13px;">${isRu ? "У вас пока нет записей" : "Сізде әзірге жазылымдар жоқ"}</p>`;

    const myOrdersHtml = myOrders.length
      ? myOrders.map(o => `
        <div class="cabinet-list-row">
          <div>
            <strong>${escapeHtml((o.items || []).join(", "))}</strong>
            <div style="font-size:12.5px; color:var(--text-muted); margin-top:2px;">${escapeHtml(o.city)} • ${escapeHtml(o.date)} • ${escapeHtml(o.paymentMethod || "Apple Pay")}</div>
          </div>
          <strong>${(o.total || 0).toLocaleString("ru-RU")} ₸</strong>
        </div>
      `).join("")
      : `<p style="color:var(--text-muted); font-size:13px;">${isRu ? "Покупок пока нет" : "Сатып алулар әзірге жоқ"}</p>`;

    container.innerHTML = `
      <div class="cabinet-banner">
        <div>
          <h2 style="font-size:24px;font-weight:900;">${escapeHtml(u.fullName)}</h2>
          <p style="font-size:13px;color:var(--text-muted);">${isRu ? "Бонусы" : "Бонустар"}: <strong>${(u.bonusBalance || 0).toLocaleString("ru-RU")} ₸</strong></p>
        </div>
        <button type="button" class="btn-small-orange" onclick="logoutUser()">${isRu ? "Выйти" : "Шығу"}</button>
      </div>
      <div class="cabinet-stats-grid">
        <div class="stat-box"><span style="font-size:12px;color:var(--text-muted);">${isRu ? "Мои записи" : "Менің жазылымдарым"}</span><strong>${myBookings.length}</strong></div>
        <div class="stat-box"><span style="font-size:12px;color:var(--text-muted);">${isRu ? "Мои покупки" : "Сатып алуларым"}</span><strong>${myOrders.length}</strong></div>
        <div class="stat-box"><span style="font-size:12px;color:var(--text-muted);">${isRu ? "Бонус баланс" : "Бонус балансы"}</span><strong>${(u.bonusBalance || 0).toLocaleString("ru-RU")} ₸</strong></div>
      </div>
      <div class="cabinet-section-card">
        <h3 style="font-size:16px;font-weight:800;margin-bottom:12px;">${isRu ? "История записей" : "Жазылымдар тарихы"}</h3>
        ${myBookingsHtml}
      </div>
      <div class="cabinet-section-card">
        <h3 style="font-size:16px;font-weight:800;margin-bottom:12px;">${isRu ? "История покупок" : "Сатып алулар тарихы"}</h3>
        ${myOrdersHtml}
      </div>
    `;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openReviewModal() {
  document.getElementById("reviewModal").classList.add("active");
}

function submitReviewForm(e) {
  e.preventDefault();
  const author = document.getElementById("revAuthor").value.trim();
  const stars = parseInt(document.getElementById("revStars").value, 10) || 5;
  const text = document.getElementById("revText").value.trim();
  appState.reviews.unshift({ id: Date.now(), author, stars, text, source: "Сайт" });
  saveAppState();
  renderReviews();
  closeModal("reviewModal");
  e.target.reset();
  showToast(currentLang === "ru" ? "Спасибо за отзыв! Промокод: ASPAN-WAX" : "Пікіріңізге рақмет! Промокод: ASPAN-WAX");
}

function toggleAiChat() {
  document.getElementById("aiChatPanel").classList.toggle("active");
}
function askAiQuick(topic) {
  document.getElementById("aiInput").value = topic;
  handleAiSubmit(new Event("submit"));
}
function handleAiSubmit(e) {
  e.preventDefault();
  const input = document.getElementById("aiInput");
  const msg = input.value.trim();
  if (!msg) return;
  const body = document.getElementById("aiChatBody");
  body.innerHTML += `<div class="ai-msg-user">${escapeHtml(msg)}</div>`;
  input.value = "";
  const q = msg.toLowerCase();
  const city = getCityObj();
  let reply = currentLang === "ru"
    ? "Мужская стрижка — 5 500 ₸, стрижка + борода — 8 000 ₸. На первый визит скидка 20%!"
    : "Ерлердің шаш қиюы — 5 500 ₸, шаш + сақал — 8 000 ₸. Алғашқы келуге 20% жеңілдік!";
  if (q.includes("мекен") || q.includes("адрес") || q.includes("уақыт") || q.includes("час")) {
    reply = `${currentLang === "ru" ? city.addressRu : city.addressKk}, 10:00–21:00.`;
  } else if (q.includes("шаш") || q.includes("стриж") || q.includes("фейд") || q.includes("fade")) {
    reply = currentLang === "ru"
      ? "Рекомендуем Textured Crop или Skin Fade. Для укладки подойдёт матовая паста (7 500 ₸) или глина Clay (7 800 ₸)."
      : "Textured Crop немесе Skin Fade үлгісін ұсынамыз. Сәндеуге күңгірт паста (7 500 ₸) немесе Clay балшығы (7 800 ₸) өте қолайлы.";
  } else if (q.includes("жеңілдік") || q.includes("скид") || q.includes("промо")) {
    reply = currentLang === "ru"
      ? "На первый визит действует скидка 20%, а за отзыв даётся промокод ASPAN-WAX (-15% в корзине)."
      : "Алғашқы келуге 20% жеңілдік бар, ал пікір қалдырғанда ASPAN-WAX промокоды беріледі (себетте -15%).";
  }
  setTimeout(() => {
    body.innerHTML += `<div class="ai-msg-bot">${reply}</div>`;
    body.scrollTop = body.scrollHeight;
  }, 200);
}

function openTelegramModal() {
  populateBookingServicesSelect();
  populateBookingMastersForCity(currentCityId);

  const todayStr = new Date().toISOString().split("T")[0];
  const tgDate = document.getElementById("tgBookDate");
  if (tgDate) {
    tgDate.min = todayStr;
    if (!tgDate.value || tgDate.value < todayStr) {
      tgDate.value = todayStr;
    }
  }

  const tgName = document.getElementById("tgBookName");
  if (tgName && !tgName.value) {
    tgName.value = (appState.currentUser && appState.currentUser.role !== "admin")
      ? appState.currentUser.fullName
      : "Дәулет Серіков";
  }

  const tgPhone = document.getElementById("tgBookPhone");
  if (tgPhone && !tgPhone.value) {
    tgPhone.value = "+7 701 555 44 33";
  }

  document.getElementById("telegramModal").classList.add("active");
}

function openVideoModal() {
  const modal = document.getElementById("videoModal");
  const video = document.getElementById("barberVideoPlayer");
  modal.classList.add("active");
  if (video) {
    video.currentTime = 0;
    video.play().catch(() => {});
  }
}

function closeVideoModal() {
  const video = document.getElementById("barberVideoPlayer");
  if (video) video.pause();
  closeModal("videoModal");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
}

function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

function updateFloatingWidgetsVisibility() {
  const floatStack = document.getElementById("floatRightStack");
  if (!floatStack) return;

  const isMobile = window.innerWidth <= 767;
  if (!isMobile) {
    floatStack.classList.add("is-visible");
    return;
  }

  const scrolledEnough = window.scrollY > 280;
  floatStack.classList.toggle("is-visible", scrolledEnough);
}

window.addEventListener("scroll", updateFloatingWidgetsVisibility, { passive: true });
window.addEventListener("resize", updateFloatingWidgetsVisibility);

initStaticMedia();
setSiteLang(currentLang);
initTelegramBookingFromUrl();
updateFloatingWidgetsVisibility();
setInterval(updateOpenClosedStatus, 60000);

// === СЕРВЕРМЕН (TELEGRAM БОТПЕН) АВТО-СИНХРОНДАУ ===
const BACKEND_API_URL = "https://aspan-barbershop-kz.onrender.com/api/bookings";

async function syncBookingsFromServer() {
  try {
    const res = await fetch(BACKEND_API_URL);
    if (!res.ok) return;
    const serverBookings = await res.json();
    if (!Array.isArray(serverBookings)) return;

    const existingIds = new Set(appState.bookings.map(b => String(b.id)));
    let changed = false;

    serverBookings.forEach(sb => {
      if (!existingIds.has(String(sb.id))) {
        appState.bookings.unshift(sb);
        changed = true;
      } else {
        const localItem = appState.bookings.find(b => String(b.id) === String(sb.id));
        if (localItem && (localItem.status !== sb.status || localItem.date !== sb.date || localItem.time !== sb.time)) {
          Object.assign(localItem, sb);
          changed = true;
        }
      }
    });

    if (changed) {
      saveAppState();
      if (document.getElementById("bookingModal")?.classList.contains("active")) {
        renderTimeSlots();
      }
      if (document.getElementById("cabinetPageView")?.style.display === "block") {
        openCabinetPage();
      }
    }
  } catch (err) {
    // Сервер өшірулі болса, сайт локалды түрде қалыпты жұмыс істей береді
  }
}

const _origSubmitBooking = submitBooking;
submitBooking = async function (e) {
  _origSubmitBooking(e);
  renderTimeSlots();
  const latest = appState.bookings[0];
  if (latest) {
    try {
      await fetch(BACKEND_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(latest)
      });
    } catch (err) {}
  }
};

const _origUpdateAdminStatus = updateAdminBookingStatus;
updateAdminBookingStatus = async function (bookingId, newStatus) {
  _origUpdateAdminStatus(bookingId, newStatus);
  try {
    await fetch(`${BACKEND_API_URL}/${bookingId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus })
    });
  } catch (err) {}
};

syncBookingsFromServer();
setInterval(syncBookingsFromServer, 5000);
