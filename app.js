/* ================= 5 ҚАЛА ЖӘНЕ ӘР ҚАЛАДАҒЫ ӘРТҮРЛІ ШЕБЕРЛЕР (20 ЖЕКЕ .PNG ФОТО) ================= */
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
    aboutDesc3Kk: "Біз сізді Алматы қаласының ең үздік барбершопында күтеміз!",
    aboutDesc3Ru: "Ждем вас в лучшем барбершопе города Алматы!",
    barbers: [
      { id: 1, name: "Асхат Төлеуов", tier: "Аға барбер", exp: "Тәжірибесі: 7 жыл", rating: "5.0 ★", img: "Асхат Төлеуов барбер.png", fallback: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=85", tags: ["Crop & Fade", "Қырыну", "Сақал"] },
      { id: 2, name: "Данияр Сәрсенов", tier: "Барбер", exp: "Тәжірибесі: 5 жыл", rating: "4.9 ★", img: "Данияр Сәрсенов барбер.png", fallback: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=85", tags: ["Skin Fade", "Сәндеу", "Камуфляж"] },
      { id: 3, name: "Ерлан Болатұлы", tier: "Барбер", exp: "Тәжірибесі: 4 жыл", rating: "4.9 ★", img: "Ерлан Болатұлы барбер.png", fallback: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=85", tags: ["Классика", "Сақал күтімі", "Устара"] },
      { id: 4, name: "Нұрсұлтан Әлімов", tier: "Тағылымдамашы", exp: "Тәжірибесі: 1.5 жыл", rating: "4.8 ★", img: "Нұрсұлтан Әлімов барбер.png", fallback: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=85", tags: ["Таза қию", "Балалар", "Балауыз"] }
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
    aboutDesc3Kk: "Біз сізді Астана қаласындағы филиалымызда күтеміз!",
    aboutDesc3Ru: "Ждем вас в нашем филиале в Астане!",
    barbers: [
      { id: 5, name: "Темірлан Қайратов", tier: "Аға барбер", exp: "Тәжірибесі: 8 жыл", rating: "5.0 ★", img: "Темірлан Қайратов барбер.png", fallback: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=85", tags: ["Executive Cut", "Сақал", "Ыстық орамал"] },
      { id: 6, name: "Мақсат Нұрпейісов", tier: "Барбер", exp: "Тәжірибесі: 4 жыл", rating: "4.9 ★", img: "Мақсат Нұрпейісов барбер.png", fallback: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=85", tags: ["Mid Fade", "Quiff", "Сәндеу"] },
      { id: 7, name: "Әлішер Жұмабеков", tier: "Барбер", exp: "Тәжірибесі: 3.5 жыл", rating: "4.9 ★", img: "Әлішер Жұмабеков барбер.png", fallback: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=85", tags: ["Buzz & Fade", "Контур", "Күтім"] },
      { id: 8, name: "Санжар Оспанов", tier: "Тағылымдамашы", exp: "Тәжірибесі: 1 жыл", rating: "4.8 ★", img: "Санжар Оспанов барбер.png", fallback: "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=600&q=85", tags: ["Классика", "Балалар", "Балауыз"] }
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
    aboutDesc3Kk: "Біз сізді Шымкент қаласындағы барбершопта күтеміз!",
    aboutDesc3Ru: "Ждем вас в барбершопе в Шымкенте!",
    barbers: [
      { id: 9, name: "Бағдат Тұрсынбаев", tier: "Аға барбер", exp: "Тәжірибесі: 6.5 жыл", rating: "5.0 ★", img: "Бағдат Тұрсынбаев барбер.png", fallback: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=600&q=85", tags: ["Қалың сақал", "Sharp Fade", "Қырыну"] },
      { id: 10, name: "Бекзат Мұхтаров", tier: "Барбер", exp: "Тәжірибесі: 4 жыл", rating: "4.9 ★", img: "Бекзат Мұхтаров барбер.png", fallback: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=600&q=85", tags: ["French Crop", "Контур", "Сәндеу"] },
      { id: 11, name: "Дәурен Кенжебаев", tier: "Барбер", exp: "Тәжірибесі: 3 жыл", rating: "4.8 ★", img: "Дәурен Кенжебаев барбер.png", fallback: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=85", tags: ["Taper Fade", "Камуфляж", "Уклад"] },
      { id: 12, name: "Жандос Сәдуақасов", tier: "Тағылымдамашы", exp: "Тәжірибесі: 1.5 жыл", rating: "4.8 ★", img: "Жандос Сәдуақасов барбер.png", fallback: "https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?auto=format&fit=crop&w=600&q=85", tags: ["Таза қию", "Балалар", "Балауыз"] }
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
    aboutDesc3Kk: "Біз сізді Ақтау қаласындағы филиалымызда күтеміз!",
    aboutDesc3Ru: "Ждем вас в нашем филиале в Актау!",
    barbers: [
      { id: 13, name: "Айбек Досанов", tier: "Аға барбер", exp: "Тәжірибесі: 6 жыл", rating: "5.0 ★", img: "Айбек Досанов барбер.png", fallback: "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?auto=format&fit=crop&w=600&q=85", tags: ["Zero Fade", "Сақал күтімі", "Стиль"] },
      { id: 14, name: "Расул Құрманов", tier: "Барбер", exp: "Тәжірибесі: 4 жыл", rating: "4.9 ★", img: "Расул Құрманов барбер.png", fallback: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=85&sat=-20", tags: ["Modern Cut", "Устара", "Күтім"] },
      { id: 15, name: "Тимур Есенов", tier: "Барбер", exp: "Тәжірибесі: 3 жыл", rating: "4.9 ★", img: "Тимур Есенов барбер.png", fallback: "https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=600&q=85", tags: ["Классика", "Текстура", "Камуфляж"] },
      { id: 16, name: "Мирас Әбдіров", tier: "Тағылымдамашы", exp: "Тәжірибесі: 1 жыл", rating: "4.8 ★", img: "Мирас Әбдіров барбер.png", fallback: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=85&contrast=10", tags: ["Таза қию", "Балалар", "Балауыз"] }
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
    aboutDesc3Kk: "Біз сізді Қарағанды қаласындағы барбершопта күтеміз!",
    aboutDesc3Ru: "Ждем вас в барбершопе в Караганде!",
    barbers: [
      { id: 17, name: "Нұрбол Қасымов", tier: "Аға барбер", exp: "Тәжірибесі: 7.5 жыл", rating: "5.0 ★", img: "Нұрбол Қасымов барбер.png", fallback: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=85&sat=-15", tags: ["Шахта Fade", "Сақал", "Қырыну"] },
      { id: 18, name: "Әділет Төлегенов", tier: "Барбер", exp: "Тәжірибесі: 4.5 жыл", rating: "4.9 ★", img: "Әділет Төлегенов барбер.png", fallback: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=85&contrast=10", tags: ["Crop", "Контур", "Сәндеу"] },
      { id: 19, name: "Еркебұлан Сейітов", tier: "Барбер", exp: "Тәжірибесі: 3.5 жыл", rating: "4.9 ★", img: "Еркебұлан Сейітов барбер.png", fallback: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=85&sat=-10", tags: ["Классика", "Устара", "Күтім"] },
      { id: 20, name: "Серік Омаров", tier: "Тағылымдамашы", exp: "Тәжірибесі: 1.5 жыл", rating: "4.8 ★", img: "Серік Омаров барбер.png", fallback: "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=600&q=85&contrast=10", tags: ["Таза қию", "Балалар", "Балауыз"] }
    ]
  }
};

const servicesData = [
  { name: "Ерлердің шаш қиюы", time: "60 минут", trainee: "3 000 ₸", barber: "5 500 ₸", senior: "6 500 ₸" },
  { name: "Сақалды сәндеу", time: "45 минут", trainee: "2 500 ₸", barber: "4 000 ₸", senior: "4 500 ₸" },
  { name: "Балалардың шаш қиюы", time: "45 минут", trainee: "3 000 ₸", barber: "4 500 ₸", senior: "5 500 ₸" },
  { name: "Әке мен баланың шаш қиюы", time: "60 минут", trainee: "4 500 ₸", barber: "8 500 ₸", senior: "10 000 ₸" },
  { name: "Ерлердің шаш қиюы + сақалды сәндеу", time: "90 минут", trainee: "4 000 ₸", barber: "8 000 ₸", senior: "9 000 ₸" },
  { name: "Бетті қыру", time: "45 минут", trainee: "2 500 ₸", barber: "4 500 ₸", senior: "4 500 ₸" },
  { name: "Балауызбен эпиляция: 1 аймақ", time: "15 минут", trainee: "1 500 ₸", barber: "1 500 ₸", senior: "1 500 ₸" },
  { name: "Ақ шашты камуфляждау", time: "30 минут", trainee: "3 000 ₸", barber: "3 500 ₸", senior: "4 000 ₸" },
  { name: "Корольдік қырыну (ыстық орамал)", time: "50 минут", trainee: "3 500 ₸", barber: "5 500 ₸", senior: "6 500 ₸" },
  { name: "Шаш пен сақалдың кешенді SPA күтімі", time: "100 минут", trainee: "5 500 ₸", barber: "9 500 ₸", senior: "11 000 ₸" }
];

const productsData = [
  { id: 1, title: "ASPAN Сақалды күту және сәндеу бальзамы 150 мл", price: 6400, img: "бальзам.png", fallback: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=500&q=85" },
  { id: 2, title: "ASPAN Қатты бекітетін модельдеуші балшық (Clay) 100 мл", price: 7800, img: "глина для волос.png", fallback: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=500&q=85" },
  { id: 3, title: "ASPAN Сақал мен мұртқа арналған табиғи май 30 мл", price: 6900, img: "масло для бороды и усов.png", fallback: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=85" },
  { id: 4, title: "ASPAN Дене мен бетке арналған жұмсақ сабын (Body Soap) 350 мл", price: 5200, img: "мыло для тела.png", fallback: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=500&q=85" },
  { id: 5, title: "ASPAN Күнделікті сәндеуге арналған күңгірт паста 100 мл", price: 7500, img: "паста для ежедневной укладки.png", fallback: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=500&q=85" },
  { id: 6, title: "ASPAN Шаш пен сақалға арналған кәсіби сусабын 300 мл", price: 5800, img: "шампунь.png", fallback: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=500&q=85" }
];

const interiorSlides = [
  { img: "2026-10-26_17-22-16.jpg", fallback: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1000&q=85" },
  { img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=85", fallback: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=85" },
  { img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1000&q=85", fallback: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1000&q=85" }
];

const promosData = [
  { small: "АЛҒАШҚЫ КЕЛУГЕ", title: "20% ЖЕҢІЛДІК", service: "Алғашқы келуге 20% жеңілдік", img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=85" },
  { small: "ОТБАСЫЛЫҚ ТОПТАМА", title: "ӘКЕ МЕН БАЛА БОНУСЫ", service: "Әке мен баланың шаш қиюы", img: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=800&q=85" },
  { small: "КҮНДЕЛІКТІ БОНУС", title: "10% КЕШБЭК", service: "Ерлердің шаш қиюы + сақалды сәндеу", img: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=85" }
];

const articlesData = [
  {
    date: "14.11.2026",
    title: "2026 жылдың ең трендтегі ерлер шаш үлгілері",
    excerpt: "Текстуралы кроп, төмен фейд және табиғи сәндеу құпиялары.",
    img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85",
    body: "Биылғы маусымда табиғи текстура мен таза жиектер басты орында. ASPAN шеберлері бет пішіні мен шаш құрылымына қарай жеке стиль таңдайды."
  },
  {
    date: "02.11.2026",
    title: "Сақалды үйде қалай дұрыс күту керек?",
    excerpt: "Арнайы майлар, тарау техникасы және контурды сақтау кеңестері.",
    img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85",
    body: "Сақал жұмсақ әрі ұқыпты көрінуі үшін күнделікті табиғи май қолданып, 2-3 апта сайын барберге контур жасатқан жөн."
  },
  {
    date: "21.10.2026",
    title: "Күңгірт паста мен модельдеуші балшықтың айырмашылығы",
    excerpt: "Шашыңызға қай стайлинг өнімі көбірек жарасатынын біліңіз.",
    img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85",
    body: "Күңгірт паста жеңіл әрі табиғи көлем береді, ал модельдеуші балшық қалың шашты күні бойы берік ұстап тұрады."
  }
];

/* ================= НЕГІЗГІ STATE ЖӘНЕ ЖАД ================= */
const STORAGE_KEY = "aspan_barbershop_state_v5";
const i18nDict = {
  kk: {
    navServices: "Қызметтер", navBarbers: "Шеберлер", navAbout: "Біз туралы",
    navPromos: "Акциялар", navArticles: "Мақалалар", navContacts: "Байланыс",
    cartBtn: "Себет",
    heroTitle: "ASPAN BARBER SHOP-ҚА ШАШ ҚИЮҒА 20% ЖЕҢІЛДІКПЕН ЖАЗЫЛЫҢЫЗ*",
    heroCta: "Қазір жазылу",
    heroNote: "* акция тек алғашқы келуге жарамды",
    secServices: "БІЗДІҢ ҚЫЗМЕТТЕР",
    secBarbers: "БІЗДІҢ ШЕБЕРЛЕР",
    secBarbersSub: "Өзіңізге ұнаған барберді таңдап, тікелей онлайн жазылыңыз",
    secCosmetics: "БІЗДІҢ КОСМЕТИКАНЫ БАЙҚАП КӨРІҢІЗ"
  },
  ru: {
    navServices: "Услуги", navBarbers: "Мастера", navAbout: "О нас",
    navPromos: "Акции", navArticles: "Статьи", navContacts: "Контакты",
    cartBtn: "Корзина",
    heroTitle: "ЗАПИШИТЕСЬ В ASPAN BARBER SHOP СО СКИДКОЙ 20% НА СТРИЖКУ*",
    heroCta: "Записаться сейчас",
    heroNote: "* акция действует только на первый визит",
    secServices: "НАШИ УСЛУГИ",
    secBarbers: "НАШИ МАСТЕРА",
    secBarbersSub: "Выберите своего барбера и запишитесь онлайн в пару кликов",
    secCosmetics: "ПОПРОБУЙТЕ НАШУ КОСМЕТИКУ"
  }
};

const defaultReviews = [
  { id: 1, author: "Арман Қ.", stars: 5, text: "Өте таза, атмосферасы керемет. Фейд пен сақалды мінсіз жасады!", source: "2GIS" },
  { id: 2, author: "Еркебұлан Т.", stars: 5, text: "Қызмет көрсету деңгейі жоғары, кофе мен музыкасы өте жайлы.", source: "Яндекс" },
  { id: 3, author: "Нұрлан С.", stars: 5, text: "Ұлым екеуміз келдік — өте ризамыз, енді тұрақты клиентпіз!", source: "Google" }
];

let appState = loadAppState();
let currentCityId = appState.selectedCity || "almaty";
let activeBookingCityId = currentCityId;
let currentLang = "kk";
let cart = [];
let slideIndex = 0;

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
    currentUser: null,
    users: [
      { username: "client", password: "123", fullName: "Дәулет Серіков", role: "client", bonusBalance: 2450 }
    ],
    bookings: [
      { id: 101, cityId: "almaty", city: "Алматы", address: "Алматы қ., Абай даңғылы, 40", user: "Дәулет Серіков", username: "client", phone: "+7 701 555 44 33", service: "Ерлердің шаш қиюы", master: "Асхат Төлеуов", date: new Date().toISOString().split("T")[0], time: "14:00", status: "Расталды" },
      { id: 102, cityId: "astana", city: "Астана", address: "Астана қ., Мәңгілік Ел даңғылы, 24", user: "Қайрат Н.", username: "kairat", phone: "+7 702 333 22 11", service: "Сақалды сәндеу", master: "Темірлан Қайратов", date: new Date().toISOString().split("T")[0], time: "16:00", status: "Расталды" }
    ],
    orders: [
      { id: 501, cityId: "almaty", city: "Алматы", address: "Алматы қ., Абай даңғылы, 40", user: "Дәулет Серіков", username: "client", items: ["ASPAN Сақалды күту және сәндеу бальзамы 150 мл"], total: 6400, paymentMethod: "Apple Pay", date: "28.11.2026" },
      { id: 502, cityId: "astana", city: "Астана", address: "Астана қ., Мәңгілік Ел даңғылы, 24", user: "Қайрат Н.", username: "kairat", items: ["ASPAN Қатты бекітетін модельдеуші балшық (Clay) 100 мл"], total: 7800, paymentMethod: "Apple Pay", date: "28.11.2026" }
    ],
    reviews: defaultReviews
  };
}

function saveAppState() {
  try {
    appState.selectedCity = currentCityId;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {}
}

function getCityObj(cityId) {
  return citiesData[cityId || currentCityId] || citiesData.almaty;
}

/* ================= ҚАЛАНЫ ТАҢДАУ ЖӘНЕ БАРЛЫҚ БЕТТІ ЖАҢАРТУ ================= */
function openCityModal() {
  const container = document.getElementById("cityListContainer");
  container.innerHTML = Object.values(citiesData).map(c => {
    const isCurrent = c.id === currentCityId;
    const barbersPreview = c.barbers.map(b => b.name.split(" ")[0]).join(", ");
    return `
      <button type="button" class="city-option-btn ${isCurrent ? "active" : ""}" onclick="selectCity('${c.id}')">
        <div>
          <strong style="display:block;font-size:15px;">${currentLang === "ru" ? c.nameRu : c.nameKk}</strong>
          <small style="display:block;color:var(--text-muted);font-size:12px;">${currentLang === "ru" ? c.addressRu : c.addressKk}</small>
          <small style="display:block;color:var(--accent);font-size:11px;margin-top:2px;">Шеберлер: ${barbersPreview}</small>
        </div>
        <span style="font-weight:800;font-size:13px;">${isCurrent ? "✓ Таңдалған" : "Таңдау →"}</span>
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

  document.getElementById("headerPhoneLink").textContent = city.phone;
  document.getElementById("headerPhoneLink").href = "tel:" + city.phone.replace(/\s+/g, "");
  document.getElementById("contactCardPhone").textContent = city.phone;
  document.getElementById("contactCardPhone").href = "tel:" + city.phone.replace(/\s+/g, "");

  document.getElementById("aboutSectionTitle").textContent = currentLang === "ru" ? city.aboutTitleRu : city.aboutTitleKk;
  document.getElementById("aboutDesc1").textContent = currentLang === "ru" ? city.aboutDesc1Ru : city.aboutDesc1Kk;
  document.getElementById("aboutDesc3").textContent = currentLang === "ru" ? city.aboutDesc3Ru : city.aboutDesc3Kk;

  document.getElementById("mapAddressPill").textContent = cityAddress;
  document.getElementById("contactCardAddress").innerHTML = cardAddr;
  document.getElementById("branchMapIframe").src = city.mapUrl;
  document.getElementById("footerAddressNote").textContent = `© 2026 ASPAN Barber Shop • ${cityAddress}`;

  const cartBadge = document.getElementById("cartBranchBadge");
  if (cartBadge) cartBadge.textContent = `Филиал: ${cityName}`;

  renderBarbers();
  populateBookingMastersForCity(city.id);
}

/* ================= ТІЛ АУЫСТЫРУ ================= */
function setSiteLang(lang) {
  currentLang = lang;
  document.getElementById("langBtnKk").classList.toggle("active", lang === "kk");
  document.getElementById("langBtnRu").classList.toggle("active", lang === "ru");
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (i18nDict[lang] && i18nDict[lang][key]) el.textContent = i18nDict[lang][key];
  });
  applyCityUI();
}

/* ================= РЕНДЕР ФУНКЦИЯЛАРЫ ================= */
function renderServices() {
  const list = document.getElementById("priceList");
  list.innerHTML = servicesData.map(item => `
    <div class="price-row">
      <div><span class="service-name">${item.name}</span><span class="service-time">${item.time}</span></div>
      <div class="price-cell" onclick="openBooking('${item.name}', 'Тағылымдамашы')">${item.trainee}</div>
      <div class="price-cell" onclick="openBooking('${item.name}', 'Барбер')">${item.barber}</div>
      <div class="price-cell" onclick="openBooking('${item.name}', 'Аға барбер')">${item.senior}</div>
    </div>
  `).join("");
}

function renderBarbers() {
  const grid = document.getElementById("barbersGrid");
  const city = getCityObj();
  grid.innerHTML = city.barbers.map(b => `
    <div class="barber-card">
      <div class="barber-photo">
        <img src="${b.img}" onerror="this.onerror=null;this.src='${b.fallback}';" alt="${b.name}" />
        <span class="barber-tier-badge">${b.tier}</span>
        <span class="barber-rating-badge">${b.rating}</span>
      </div>
      <div class="barber-body">
        <h3>${b.name}</h3>
        <span class="barber-exp">${city.nameKk} • ${b.exp}</span>
        <div class="barber-tags">${b.tags.map(t => `<span class="barber-tag">${t}</span>`).join("")}</div>
        <button type="button" class="btn-primary" style="width:100%; padding:11px 16px; font-size:13px; margin-top:auto;" onclick="openBooking('Ерлердің шаш қиюы', '${b.name}', '${city.id}')">Шеберге жазылу</button>
      </div>
    </div>
  `).join("");
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  grid.innerHTML = productsData.map(p => `
    <div class="product-card">
      <div class="product-img-wrap"><img src="${p.img}" onerror="this.onerror=null;this.src='${p.fallback}';" alt="${p.title}" /></div>
      <div class="product-title">${p.title}</div>
      <div class="stock-status"><span class="stock-dot"></span> Қоймада бар</div>
      <div class="product-footer">
        <span class="product-price">${p.price.toLocaleString("ru-RU")} ₸</span>
        <button type="button" class="btn-cart-add" onclick="addToCart(${p.id})">Себетке</button>
      </div>
    </div>
  `).join("");
}

function scrollCosmetics(dir) {
  if (dir > 0) productsData.push(productsData.shift());
  else productsData.unshift(productsData.pop());
  renderProducts();
}

function renderPromos() {
  const grid = document.getElementById("promosGrid");
  grid.innerHTML = promosData.map(pr => `
    <div class="promo-card" onclick="openBooking('${pr.service}', 'Барбер')">
      <img src="${pr.img}" alt="${pr.title}" />
      <span class="promo-zoom-badge">Жазылу →</span>
      <div class="promo-overlay">
        <small>${pr.small}</small>
        <h3>${pr.title}</h3>
      </div>
    </div>
  `).join("");
}

function renderArticles() {
  const grid = document.getElementById("articlesGrid");
  grid.innerHTML = articlesData.map((art, idx) => `
    <div class="article-card" onclick="openArticlePage(${idx})">
      <img src="${art.img}" alt="${art.title}" />
      <span class="article-date">${art.date}</span>
      <div class="article-content">
        <h3>${art.title}</h3>
        <p>${art.excerpt}</p>
      </div>
    </div>
  `).join("");
}

function openArticlePage(idx) {
  const art = articlesData[idx] || articlesData[0];
  document.getElementById("homeView").style.display = "none";
  document.getElementById("cabinetPageView").style.display = "none";
  document.getElementById("articlePageView").style.display = "block";
  document.getElementById("articleHeroImg").src = art.img;
  document.getElementById("articleHeroDate").textContent = art.date;
  document.getElementById("articleHeroTitle").textContent = art.title;
  document.getElementById("articleBodyContent").innerHTML = `<p>${art.body}</p><p style="margin-top:14px;">Толығырақ кеңес алу үшін ASPAN Barber Shop шеберлеріне онлайн жазылыңыз.</p>`;
  document.getElementById("relatedArticlesGrid").innerHTML = articlesData.map((item, i) => `
    <div class="article-card" onclick="openArticlePage(${i})">
      <img src="${item.img}" alt="${item.title}" />
      <span class="article-date">${item.date}</span>
      <div class="article-content"><h3>${item.title}</h3><p>${item.excerpt}</p></div>
    </div>
  `).join("");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderReviews() {
  const grid = document.getElementById("reviewsGrid");
  grid.innerHTML = appState.reviews.slice(0, 3).map(r => `
    <div class="review-card">
      <div class="review-top">
        <strong>${r.author}</strong>
        <span class="review-source">${r.source || "Клиент"}</span>
      </div>
      <div style="color:#F59E0B; font-size:13px; margin-bottom:8px;">${"★".repeat(r.stars || 5)}</div>
      <p style="font-size:13.5px; color:#555;">${r.text}</p>
    </div>
  `).join("");
}

function changeSlide(dir) {
  slideIndex = (slideIndex + dir + interiorSlides.length) % interiorSlides.length;
  const img = document.getElementById("slideImg1");
  img.src = interiorSlides[slideIndex].img;
  img.onerror = function() { this.onerror = null; this.src = interiorSlides[slideIndex].fallback; };
  document.getElementById("aboutProgress").style.width = `${((slideIndex + 1) / interiorSlides.length) * 100}%`;
}

function toggleFaq(cardId, btn) {
  const card = document.getElementById(cardId);
  const isExpanded = card.classList.toggle("expanded");
  btn.textContent = isExpanded ? "Жасыру" : "Толығырақ оқу";
}

/* ================= НАҚТЫ ҚАЛАҒА БЕКІТІЛГЕН ОНЛАЙН БРОНДАУ ================= */
function populateBookingMastersForCity(cityId) {
  const city = getCityObj(cityId);
  const masterSelect = document.getElementById("bookMaster");
  if (!masterSelect) return;

  const optionsHtml = [
    `<option value="Кез келген шебер">Кез келген шебер (${city.nameKk})</option>`,
    `<option value="Аға барбер">Аға барбер</option>`,
    `<option value="Барбер">Барбер</option>`,
    `<option value="Тағылымдамашы">Тағылымдамашы</option>`,
    ...city.barbers.map(b => `<option value="${b.name}">${b.name} (${b.tier})</option>`)
  ];
  masterSelect.innerHTML = optionsHtml.join("");
}

function openBooking(serviceName, masterName, explicitCityId) {
  activeBookingCityId = explicitCityId || currentCityId;
  const city = getCityObj(activeBookingCityId);

  document.getElementById("bookingBranchCity").textContent = `Филиал: ${city.nameKk}`;
  document.getElementById("bookingBranchAddr").textContent = city.addressKk;
  document.getElementById("bookingModalSub").textContent = `ASPAN Barber Shop • ${city.addressKk}`;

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
    for (let i = 0; i < masterSelect.options.length; i++) {
      if (masterSelect.options[i].value === masterName) {
        masterSelect.selectedIndex = i;
        break;
      }
    }
  }

  const dateInput = document.getElementById("bookDate");
  if (!dateInput.value) {
    dateInput.value = new Date().toISOString().split("T")[0];
  }

  if (appState.currentUser && appState.currentUser.role !== "admin") {
    document.getElementById("bookName").value = appState.currentUser.fullName || "";
  }

  renderTimeSlots();
  document.getElementById("bookingModal").classList.add("active");
}

function renderTimeSlots() {
  const slots = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "19:00", "20:00"];
  const dateVal = document.getElementById("bookDate").value;
  const city = getCityObj(activeBookingCityId);
  const takenTimes = appState.bookings
    .filter(b => b.date === dateVal && (b.cityId === city.id || b.city === city.nameKk))
    .map(b => b.time);

  const currentSelected = document.getElementById("bookTime").value;
  const grid = document.getElementById("timeSlotsGrid");
  grid.innerHTML = slots.map(t => {
    const isTaken = takenTimes.includes(t);
    const isSel = currentSelected === t && !isTaken;
    return `<button type="button" class="slot-btn ${isSel ? "selected" : ""}" ${isTaken ? "disabled" : ""} onclick="selectTimeSlot('${t}')">${t}</button>`;
  }).join("");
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
    status: "Жаңа жазылым"
  });
  saveAppState();
  closeModal("bookingModal");
  showToast(`Сәтті жазылдыңыз! Филиал: ${city.nameKk}, ${date} (${time})`);
}

function sendBookingToWhatsApp() {
  const city = getCityObj(activeBookingCityId);
  const service = document.getElementById("bookService").value;
  const master = document.getElementById("bookMaster").value;
  const date = document.getElementById("bookDate").value;
  const time = document.getElementById("bookTime").value;
  const name = document.getElementById("bookName").value || "Клиент";
  const msg = encodeURIComponent(`Сәлеметсіз бе! ASPAN Barber Shop (${city.nameKk} — ${city.addressKk}) жазылғым келеді:\nЕсімім: ${name}\nҚызмет: ${service}\nШебер: ${master}\nКүні/уақыты: ${date} ${time}`);
  window.open(`https://wa.me/77028236736?text=${msg}`, "_blank");
}

/* ================= КОСМЕТИКА СЕБЕТІ ЖӘНЕ APPLE PAY ================= */
function addToCart(productId) {
  const product = productsData.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(item => item.id === productId);
  if (existing) existing.qty += 1;
  else cart.push({ ...product, qty: 1 });
  updateCartUI();
  showToast(`«${product.title}» себетке қосылды`);
}

function changeCartQty(productId, delta) {
  const idx = cart.findIndex(item => item.id === productId);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateCartUI();
}

function updateCartUI() {
  const city = getCityObj();
  const badge = document.getElementById("cartBranchBadge");
  if (badge) badge.textContent = `Филиал: ${city.nameKk}`;

  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  document.getElementById("cartCount").textContent = totalCount;
  document.getElementById("cartTotal").textContent = `${totalPrice.toLocaleString("ru-RU")} ₸`;

  const container = document.getElementById("cartItemsContainer");
  if (!cart.length) {
    container.innerHTML = `<p style="color:#888; text-align:center; padding:48px 0;">Себет әзірге бос.</p>`;
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-item-row">
      <div>
        <strong style="font-size:13px; display:block;">${item.title}</strong>
        <span style="font-size:12px; color:#777;">${item.price.toLocaleString("ru-RU")} ₸ × ${item.qty}</span>
      </div>
      <div style="display:flex; align-items:center; gap:6px;">
        <button type="button" style="width:26px;height:26px;border-radius:6px;background:#F3F3F3;font-weight:700;" onclick="changeCartQty(${item.id}, -1)">−</button>
        <span style="font-weight:700; font-size:13px;">${item.qty}</span>
        <button type="button" style="width:26px;height:26px;border-radius:6px;background:#F3F3F3;font-weight:700;" onclick="changeCartQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join("");
}

function openCart() {
  updateCartUI();
  document.getElementById("cartBackdrop").classList.add("active");
}
function closeCart() {
  document.getElementById("cartBackdrop").classList.remove("active");
}

function openApplePayCheckout() {
  if (!cart.length) {
    showToast("Себетке алдымен косметика қосыңыз!");
    return;
  }
  const city = getCityObj();
  const total = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
  const bonus = Math.round(total * 0.1);

  document.getElementById("applePayFormView").style.display = "block";
  document.getElementById("applePaySuccessView").style.display = "none";
  document.getElementById("applePayCityBadge").textContent = `Филиал: ${city.nameKk}`;
  document.getElementById("applePayCardCity").textContent = city.nameKk;
  document.getElementById("applePayBonusPreview").textContent = `+${bonus.toLocaleString("ru-RU")} ₸`;
  document.getElementById("applePayTotalBtn").textContent = `${total.toLocaleString("ru-RU")} ₸`;

  const summaryBox = document.getElementById("applePayItemsSummary");
  summaryBox.innerHTML = cart.map(item => `
    <div class="wallet-summary-row">
      <span>${item.title} × ${item.qty}</span>
      <strong>${(item.price * item.qty).toLocaleString("ru-RU")} ₸</strong>
    </div>
  `).join("") + `
    <div class="wallet-summary-row total">
      <span>Қала: ${city.nameKk}</span>
      <span>${total.toLocaleString("ru-RU")} ₸</span>
    </div>
  `;

  closeCart();
  document.getElementById("applePayModal").classList.add("active");
}

function confirmApplePayOrder() {
  if (!cart.length) return;
  const city = getCityObj();
  const total = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
  const bonus = Math.round(total * 0.1);

  appState.orders.unshift({
    id: Date.now(),
    cityId: city.id,
    city: city.nameKk,
    address: city.addressKk,
    user: appState.currentUser ? appState.currentUser.fullName : "Қонақ клиент",
    username: appState.currentUser ? appState.currentUser.username : "guest",
    items: cart.map(i => `${i.title} (${i.qty} дана)`),
    total: total,
    paymentMethod: "Apple Pay",
    date: new Date().toLocaleDateString("ru-RU")
  });

  if (appState.currentUser && appState.currentUser.role !== "admin") {
    appState.currentUser.bonusBalance = (appState.currentUser.bonusBalance || 0) + bonus;
    const uIdx = appState.users.findIndex(u => u.username === appState.currentUser.username);
    if (uIdx !== -1) appState.users[uIdx].bonusBalance = appState.currentUser.bonusBalance;
  }

  saveAppState();
  cart = [];
  updateCartUI();

  document.getElementById("applePayFormView").style.display = "none";
  document.getElementById("applePaySuccessView").style.display = "block";
  document.getElementById("applePaySuccessCityText").textContent =
    `Apple Pay төлемі қабылданды • Филиал: ${city.nameKk} (${city.addressKk})`;
  showToast(`Apple Pay сәтті өтті (${city.nameKk})! +${bonus} ₸ бонус қосылды`);
}

/* ================= АВТОРИЗАЦИЯ, ЖЕКЕ КАБИНЕТ ЖӘНЕ АДМИН ПАНЕЛЬ ================= */
function switchAuthMode(mode) {
  document.getElementById("authTabLogin").classList.toggle("active", mode === "login");
  document.getElementById("authTabRegister").classList.toggle("active", mode === "register");
  document.getElementById("authTabAdmin").classList.toggle("active", mode === "admin");

  document.getElementById("loginForm").style.display = mode === "register" ? "none" : "block";
  document.getElementById("registerForm").style.display = mode === "register" ? "block" : "none";
  document.getElementById("adminModeBanner").style.display = mode === "admin" ? "block" : "none";

  if (mode === "admin") {
    document.getElementById("loginUsername").placeholder = "Админ логині";
    document.getElementById("loginPassword").placeholder = "Админ құпия сөзі";
    document.getElementById("loginSubmitBtn").textContent = "Админ панеліне кіру";
  } else {
    document.getElementById("loginUsername").placeholder = "Логин немесе телефон";
    document.getElementById("loginPassword").placeholder = "Құпия сөз";
    document.getElementById("loginSubmitBtn").textContent = "Кабинетке кіру";
  }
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
    showToast("Админ панеліне қош келдіңіз!");
    return;
  }

  const found = appState.users.find(u => u.username === login && u.password === pass);
  if (!found) {
    showToast("Логин немесе құпия сөз қате!");
    return;
  }
  appState.currentUser = found;
  saveAppState();
  updateHeaderAuthUI();
  closeModal("authModal");
  openCabinetPage();
  showToast(`Қош келдіңіз, ${found.fullName}!`);
}

function handleRegisterSubmit(e) {
  e.preventDefault();
  const fullName = document.getElementById("regFullName").value.trim();
  const username = document.getElementById("regUsername").value.trim();
  const password = document.getElementById("regPassword").value.trim();

  if (appState.users.some(u => u.username === username)) {
    showToast("Бұл логин бос емес!");
    return;
  }
  const newUser = { username, password, fullName, role: "client", bonusBalance: 1000 };
  appState.users.push(newUser);
  appState.currentUser = newUser;
  saveAppState();
  updateHeaderAuthUI();
  closeModal("authModal");
  openCabinetPage();
  showToast("Тіркелу сәтті! Сыйлыққа 1 000 ₸ бонус берілді.");
}

function logoutUser() {
  appState.currentUser = null;
  saveAppState();
  updateHeaderAuthUI();
  showHomeView();
  showToast("Кабинеттен шықтыңыз");
}

function updateHeaderAuthUI() {
  const label = document.getElementById("headerAuthLabel");
  if (!appState.currentUser) {
    label.textContent = "Жеке кабинет";
  } else if (appState.currentUser.role === "admin") {
    label.textContent = "Админ панель";
  } else {
    label.textContent = appState.currentUser.fullName.split(" ")[0];
  }
}

function openCabinetPage() {
  if (!appState.currentUser) return;
  document.getElementById("homeView").style.display = "none";
  document.getElementById("articlePageView").style.display = "none";
  document.getElementById("cabinetPageView").style.display = "block";

  const container = document.getElementById("cabinetDynamicContainer");

  if (appState.currentUser.role === "admin") {
    const totalRevenue = appState.orders.reduce((s, o) => s + (o.total || 0), 0);
    container.innerHTML = `
      <div class="cabinet-banner">
        <div>
          <h2 style="font-size:24px;font-weight:900;">ASPAN БАСҚАРУ ОРТАЛЫҒЫ (АДМИН)</h2>
          <p style="font-size:13px;color:#CCC;">Барлық 5 қала бойынша жазылымдар, сатылымдар және клиенттер базасы</p>
        </div>
        <button type="button" class="btn-small-orange" onclick="logoutUser()">Шығу</button>
      </div>

      <div class="cabinet-stats-grid">
        <div class="stat-box"><span style="font-size:12px;color:#777;">Жалпы жазылымдар</span><strong>${appState.bookings.length}</strong></div>
        <div class="stat-box"><span style="font-size:12px;color:#777;">Косметика тапсырыстары</span><strong>${appState.orders.length}</strong></div>
        <div class="stat-box"><span style="font-size:12px;color:#777;">Apple Pay түсімі</span><strong>${totalRevenue.toLocaleString("ru-RU")} ₸</strong></div>
        <div class="stat-box"><span style="font-size:12px;color:#777;">Белсенді филиалдар</span><strong>5 қала</strong></div>
      </div>

      <div class="cabinet-card">
        <h3>Онлайн жазылымдар тізімі (Қалалар бойынша)</h3>
        <div class="admin-table-wrap">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Қала / Филиал</th>
                <th>Клиент</th>
                <th>Телефон</th>
                <th>Қызмет</th>
                <th>Шебер</th>
                <th>Күні / Уақыты</th>
                <th>Күйі</th>
              </tr>
            </thead>
            <tbody>
              ${appState.bookings.map(b => `
                <tr>
                  <td><span class="city-tag-pill">${b.city || "Алматы"}</span></td>
                  <td><strong>${b.user}</strong></td>
                  <td>${b.phone}</td>
                  <td>${b.service}</td>
                  <td>${b.master}</td>
                  <td>${b.date} • ${b.time}</td>
                  <td><span style="color:#16A34A;font-weight:700;">${b.status}</span></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="cabinet-card">
        <h3>Косметика тапсырыстары (Қай қаладан сатып алынды)</h3>
        <div class="admin-table-wrap">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Қала / Филиал</th>
                <th>Сатып алушы</th>
                <th>Тауарлар</th>
                <th>Төлем түрі</th>
                <th>Сомасы</th>
                <th>Күні</th>
              </tr>
            </thead>
            <tbody>
              ${appState.orders.map(o => `
                <tr>
                  <td><span class="city-tag-pill">${o.city || "Алматы"}</span></td>
                  <td><strong>${o.user}</strong></td>
                  <td>${(o.items || []).join(", ")}</td>
                  <td> ${o.paymentMethod || "Apple Pay"}</td>
                  <td><strong>${(o.total || 0).toLocaleString("ru-RU")} ₸</strong></td>
                  <td>${o.date}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else {
    const u = appState.currentUser;
    const myBookings = appState.bookings.filter(b => b.username === u.username || b.user === u.fullName);
    const myOrders = appState.orders.filter(o => o.username === u.username || o.user === u.fullName);
    container.innerHTML = `
      <div class="cabinet-banner">
        <div>
          <h2 style="font-size:24px;font-weight:900;">${u.fullName}</h2>
          <p style="font-size:13px;color:#CCC;">Жеке бонус балансы: <strong style="color:#F4B446;">${(u.bonusBalance || 0).toLocaleString("ru-RU")} ₸</strong></p>
        </div>
        <button type="button" class="btn-small-orange" onclick="logoutUser()">Шығу</button>
      </div>

      <div class="cabinet-two-col">
        <div class="cabinet-card">
          <h3>Менің жазылымдарым (${myBookings.length})</h3>
          ${myBookings.length ? myBookings.map(b => `
            <div class="cab-list-item">
              <div>
                <span class="city-tag-pill" style="margin-bottom:4px;">${b.city || "Алматы"}</span>
                <strong style="display:block;">${b.service}</strong>
                <span style="color:#777;font-size:12px;">Шебер: ${b.master} • ${b.date} (${b.time})</span>
              </div>
              <span style="color:#16A34A;font-weight:700;font-size:12px;">${b.status}</span>
            </div>
          `).join("") : `<p style="color:#888;font-size:13px;">Әзірге жазылымдар жоқ.</p>`}
        </div>

        <div class="cabinet-card">
          <h3>Сатып алынған косметика (${myOrders.length})</h3>
          ${myOrders.length ? myOrders.map(o => `
            <div class="cab-list-item">
              <div>
                <span class="city-tag-pill" style="margin-bottom:4px;">${o.city || "Алматы"}</span>
                <strong style="display:block;">${(o.items || []).join(", ")}</strong>
                <span style="color:#777;font-size:12px;"> ${o.paymentMethod || "Apple Pay"} • ${o.date}</span>
              </div>
              <strong>${(o.total || 0).toLocaleString("ru-RU")} ₸</strong>
            </div>
          `).join("") : `<p style="color:#888;font-size:13px;">Әзірге тапсырыстар жоқ.</p>`}
        </div>
      </div>
    `;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showHomeView(e) {
  if (e) e.preventDefault();
  document.getElementById("homeView").style.display = "block";
  document.getElementById("articlePageView").style.display = "none";
  document.getElementById("cabinetPageView").style.display = "none";
}

/* ================= ПІКІРЛЕР, ИИ-КЕҢЕСШІ, ВИДЕО ЖӘНЕ МОДАЛДАР ================= */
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
  showToast("Рақмет! Сыйлық промокоды: ASPAN-WAX");
}

function toggleAiChat() {
  document.getElementById("aiChatPanel").classList.toggle("active");
}

function askAiQuick(q) {
  document.getElementById("aiInput").value = q;
  handleAiSubmit(new Event("submit"));
}

function handleAiSubmit(e) {
  e.preventDefault();
  const input = document.getElementById("aiInput");
  const text = input.value.trim();
  if (!text) return;
  const body = document.getElementById("aiChatBody");
  body.innerHTML += `<div class="ai-msg-user">${text}</div>`;
  input.value = "";

  let reply = "Біздің шеберлер сізге ең жарасымды стильді таңдап береді. Жоғарыдағы «Қазір жазылу» батырмасын басыңыз!";
  const low = text.toLowerCase();
  if (low.includes("баға") || low.includes("қанша")) {
    reply = "Ерлер шаш қиюы: Тағылымдамашы — 3 000 ₸, Барбер — 5 500 ₸, Аға барбер — 6 500 ₸.";
  } else if (low.includes("жеңілдік") || low.includes("20%")) {
    reply = "Алғашқы келушілерге барлық шаш қию қызметіне 20% жеңілдік және 10% кешбэк бар!";
  } else if (low.includes("шаш") || low.includes("үлгі")) {
    reply = "Қазір Текстуралы Кроп (Textured Crop) және Skin Fade үлгілері өте танымал.";
  }
  setTimeout(() => {
    body.innerHTML += `<div class="ai-msg-bot">${reply}</div>`;
    body.scrollTop = body.scrollHeight;
  }, 260);
}

function openTelegramModal() {
  document.getElementById("telegramModal").classList.add("active");
}

function openVideoModal() {
  const modal = document.getElementById("videoModal");
  const player = document.getElementById("barberVideoPlayer");
  modal.classList.add("active");
  if (player) player.play().catch(() => {});
}

function closeVideoModal() {
  const player = document.getElementById("barberVideoPlayer");
  if (player) player.pause();
  closeModal("videoModal");
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove("active");
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
}

window.addEventListener("scroll", () => {
  const stack = document.getElementById("floatRightStack");
  if (stack) stack.classList.toggle("is-visible", window.scrollY > 260);
});

/* ================= БАСТАПҚЫ ІСКЕ ҚОСУ ================= */
renderServices();
renderProducts();
renderPromos();
renderArticles();
renderReviews();
applyCityUI();
updateHeaderAuthUI();