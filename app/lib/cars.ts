import { tones } from "../components/Placeholder";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */
export type Category = "Электро" | "Гибрид" | "Бензин";
export type Country = "Китай" | "Германия" | "Япония" | "Южная Корея";
export type BodyType =
  | "Кроссовер"
  | "Внедорожник"
  | "Седан"
  | "Минивэн"
  | "Хэтчбек";
export type Status = "В наличии" | "Под заказ" | "В пути";
export type Drivetrain = "Полный" | "Задний" | "Передний";
export type Transmission = "Автомат" | "Робот" | "Вариатор" | "Редуктор";

export type GalleryItem = {
  label: string;
  src?: string;
  tone?: string;
  objectPosition?: string;
};

export type Color = {
  name: string;
  /** swatch colour */
  hex: string;
  /** price delta in roubles */
  price: number;
};

export type SpecOverrides = Partial<{
  powerHp: number;
  acceleration: number;
  rangeKm: number;
  topSpeed: number;
}>;

export type Trim = {
  name: string;
  /** price delta over base in roubles */
  price: number;
  features: string[];
  specOverrides?: SpecOverrides;
};

export type OptionPack = {
  name: string;
  desc: string;
  /** price delta in roubles */
  price: number;
  specOverrides?: SpecOverrides;
};

export type Highlight = { title: string; text: string };

export type Car = {
  slug: string;
  name: string;
  brand: string;
  category: Category;
  country: Country;
  bodyType: BodyType;
  year: number;
  status: Status;

  /** base price, roubles — everything is computed off this */
  basePrice: number;
  /** estimated mileage in km (0 = new) */
  mileage: number;
  delivery: string;

  /** core specs (the “base” trim numbers) */
  powerHp: number;
  acceleration: number; // 0–100 km/h, seconds
  rangeKm?: number; // electric / hybrid range
  fuelType: string; // human label for the powertrain
  battery?: string;
  drivetrain: Drivetrain;
  transmission: Transmission;
  seats: number;
  topSpeed: number;
  consumption?: string;

  /** marketing */
  tagline: string;
  description: string[];
  highlights: Highlight[];

  /** media — `img` present ⇒ real photo; otherwise gradient tone */
  img?: string;
  tone?: string;
  objectPosition?: string;

  /** configuration */
  colors: Color[];
  trims: Trim[];
  options: OptionPack[];

  /** popularity weight for sorting */
  popularity: number;
};

/* ------------------------------------------------------------------ */
/*  Reusable defaults (keep per-car data compact)                      */
/* ------------------------------------------------------------------ */
const COLORS_EV: Color[] = [
  { name: "Жемчужно-белый", hex: "#eceef0", price: 0 },
  { name: "Чёрный обсидиан", hex: "#16171a", price: 60_000 },
  { name: "Серый графит", hex: "#4d5156", price: 60_000 },
  { name: "Синий ультрамарин", hex: "#1f3d77", price: 90_000 },
  { name: "Зелёный изумруд", hex: "#1d4a39", price: 90_000 },
];

const COLORS_ICE: Color[] = [
  { name: "Серебристый металлик", hex: "#c7cace", price: 0 },
  { name: "Чёрный оникс", hex: "#15161a", price: 70_000 },
  { name: "Белый бриллиант", hex: "#eef0f1", price: 70_000 },
  { name: "Тёмно-синий", hex: "#23314f", price: 110_000 },
];

const OPTIONS_COMMON: OptionPack[] = [
  {
    name: "Пакет «Зимний»",
    desc: "Подогрев руля, всех сидений и зоны стеклоочистителей",
    price: 120_000,
  },
  {
    name: "Аудиосистема премиум",
    desc: "16 динамиков, объёмное звучание, сабвуфер",
    price: 180_000,
  },
  {
    name: "Защитный комплекс",
    desc: "Керамическая защита кузова, плёнка, ковры EVA",
    price: 95_000,
  },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */
export function formatPrice(value: number): string {
  return value.toLocaleString("ru-RU").replace(/ /g, " ") + " ₽";
}

export function priceFromLabel(car: Car): string {
  return "от " + formatPrice(car.basePrice);
}

/** Build a 4-shot gallery from whatever media a car has. */
export function buildGallery(car: Car): GalleryItem[] {
  const ANGLES = [
    { label: "Экстерьер", objectPosition: "center 45%" },
    { label: "Профиль", objectPosition: "center 60%" },
    { label: "Интерьер", objectPosition: "center 35%" },
    { label: "Детали", objectPosition: "center 70%" },
  ];
  if (car.img) {
    return ANGLES.map((a) => {
      let src = car.img;
      if (car.slug === "zeekr-x8" && a.label === "Интерьер") {
        src = "/car/zeekr_interior.png";
      } else if (car.slug === "zeekr-x8" && a.label === "Детали") {
        src = "/car/zeekr_details.png";
      }
      return {
        label: `${car.name} · ${a.label}`,
        src,
        objectPosition: a.objectPosition,
      };
    });
  }
  const fallbackTones = [
    car.tone ?? tones.silver,
    tones.silver,
    tones.interior,
    tones.gray,
  ];
  return ANGLES.map((a, i) => ({
    label: `${car.name} · ${a.label}`,
    tone: fallbackTones[i],
  }));
}

/* ------------------------------------------------------------------ */
/*  Catalogue                                                          */
/* ------------------------------------------------------------------ */
export const CARS: Car[] = [
  {
    slug: "zeekr-x8",
    name: "Zeekr X8",
    brand: "Zeekr",
    category: "Электро",
    country: "Китай",
    bodyType: "Кроссовер",
    year: 2025,
    status: "В наличии",
    basePrice: 5_500_000,
    mileage: 0,
    delivery: "Доставка 4–6 недель",
    powerHp: 416,
    acceleration: 4.6,
    rangeKm: 705,
    fuelType: "Электро",
    battery: "100 кВт·ч, 800 В",
    drivetrain: "Полный",
    transmission: "Редуктор",
    seats: 6,
    topSpeed: 205,
    consumption: "16.8 кВт·ч / 100 км",
    img: "/car/zeekr.webp",
    objectPosition: "center 50%",
    tagline: "Флагманский электрокроссовер для всей семьи",
    description: [
      "Zeekr X8 — это полноразмерный электрический кроссовер премиум-класса, созданный для тех, кто не готов выбирать между простором, динамикой и технологиями. Шесть полноценных мест, панорамная крыша и тишина электропривода превращают каждую поездку в путешествие первого класса.",
      "Архитектура на 800 вольт обеспечивает сверхбыструю зарядку, а запас хода свыше 700 км снимает любые вопросы о дальних поездках. Мы привозим автомобиль под ключ: подбор комплектации, выкуп, доставка, таможня и постановка на учёт — всё уже включено в стоимость.",
    ],
    highlights: [
      { title: "705 км", text: "Запаса хода по циклу CLTC" },
      { title: "800 В", text: "Сверхбыстрая зарядка 10–80% за 20 мин" },
      { title: "6 мест", text: "Три ряда с электроприводом" },
    ],
    colors: COLORS_EV,
    trims: [
      {
        name: "Comfort",
        price: 0,
        features: ["Светодиодная оптика", "21\" диски", "Подогрев первого ряда", "Камеры 360°"],
      },
      {
        name: "Premium",
        price: 450_000,
        features: ["Кресла с вентиляцией", "Аудио 16 динамиков", "Адаптивная подвеска", "Проекция на лобовое"],
        specOverrides: { powerHp: 476, acceleration: 4.2 },
      },
      {
        name: "Flagship",
        price: 850_000,
        features: ["Полный пакет ассистентов", "Массаж сидений", "Холодильник", "Пневмоподвеска"],
        specOverrides: { powerHp: 476, acceleration: 4.1, rangeKm: 720 },
      },
    ],
    options: OPTIONS_COMMON,
    popularity: 98,
  },
  {
    slug: "xiaomi-su7",
    name: "Xiaomi SU7",
    brand: "Xiaomi",
    category: "Электро",
    country: "Китай",
    bodyType: "Седан",
    year: 2025,
    status: "В наличии",
    basePrice: 4_800_000,
    mileage: 0,
    delivery: "Доставка 5–7 недель",
    powerHp: 673,
    acceleration: 2.8,
    rangeKm: 700,
    fuelType: "Электро",
    battery: "101 кВт·ч, 800 В",
    drivetrain: "Полный",
    transmission: "Редуктор",
    seats: 5,
    topSpeed: 265,
    consumption: "15.2 кВт·ч / 100 км",
    img: "/car/xiaomi.webp",
    objectPosition: "center 55%",
    tagline: "Электроседан, который спорит со спорткарами",
    description: [
      "Xiaomi SU7 — дебютный электромобиль технологического гиганта, и он сразу задал новую планку. Силуэт гран-турер, разгон до сотни за 2.8 секунды и экосистема, которая связывает автомобиль со всеми устройствами Xiaomi в единое целое.",
      "Это седан для тех, кто живёт технологиями. Огромный сенсорный экран, голосовой ассистент и интеграция со смартфоном — но при этом честная динамика и запас хода 700 км. Привозим под ключ из Китая с полным оформлением.",
    ],
    highlights: [
      { title: "2.8 с", text: "Разгон 0–100 км/ч" },
      { title: "673 л.с.", text: "В версии Max" },
      { title: "HyperOS", text: "Единая экосистема Xiaomi" },
    ],
    colors: COLORS_EV,
    trims: [
      {
        name: "Standard",
        price: 0,
        features: ["Задний привод", "Запас хода 700 км", "Экран 16.1\"", "Адаптивный круиз"],
        specOverrides: { powerHp: 299, acceleration: 5.3, topSpeed: 210 },
      },
      {
        name: "Pro",
        price: 350_000,
        features: ["Увеличенная батарея", "Аудио 25 динамиков", "Автопилот город", "Подсветка салона"],
        specOverrides: { powerHp: 299, acceleration: 5.7, rangeKm: 830, topSpeed: 210 },
      },
      {
        name: "Max",
        price: 700_000,
        features: ["Полный привод", "Карбоновые элементы", "Тормоза Brembo", "Активная аэродинамика"],
      },
    ],
    options: OPTIONS_COMMON,
    popularity: 96,
  },
  {
    slug: "li-auto-l9",
    name: "Li Auto L9",
    brand: "Li Auto",
    category: "Гибрид",
    country: "Китай",
    bodyType: "Внедорожник",
    year: 2025,
    status: "В наличии",
    basePrice: 6_900_000,
    mileage: 0,
    delivery: "Доставка 4–6 недель",
    powerHp: 449,
    acceleration: 5.3,
    rangeKm: 1100,
    fuelType: "Гибрид (бензин + электро)",
    battery: "44.5 кВт·ч + ДВС-генератор",
    drivetrain: "Полный",
    transmission: "Редуктор",
    seats: 6,
    topSpeed: 180,
    consumption: "6.0 л / 100 км",
    img: "/car/li.webp",
    objectPosition: "center 50%",
    tagline: "Гибридный внедорожник бизнес-класса на 6 мест",
    description: [
      "Li Auto L9 решает главную дилемму электромобиля — запас хода. Гибридная установка с бензиновым генератором даёт более 1100 км автономности, при этом в городе автомобиль остаётся полностью электрическим.",
      "Внутри — три ряда сидений, потолочный экран для второго ряда, холодильник и тишина премиального салона. Идеальный семейный флагман для России, где зарядная инфраструктура пока не везде. Доставка и оформление под ключ.",
    ],
    highlights: [
      { title: "1100 км", text: "Суммарный запас хода" },
      { title: "6 мест", text: "Капитанские кресла 2-го ряда" },
      { title: "5 экранов", text: "Включая потолочный кинотеатр" },
    ],
    colors: COLORS_EV,
    trims: [
      {
        name: "Pro",
        price: 0,
        features: ["Пневмоподвеска", "Кресла с вентиляцией", "Потолочный экран", "Аудио 21 динамик"],
      },
      {
        name: "Max",
        price: 550_000,
        features: ["Расширенный автопилот", "Холодильник", "Массаж сидений", "Лазерный лидар"],
        specOverrides: { powerHp: 449, acceleration: 5.0 },
      },
    ],
    options: OPTIONS_COMMON,
    popularity: 94,
  },
  {
    slug: "byd-han",
    name: "BYD Han",
    brand: "BYD",
    category: "Электро",
    country: "Китай",
    bodyType: "Седан",
    year: 2025,
    status: "В наличии",
    basePrice: 3_500_000,
    mileage: 0,
    delivery: "Доставка 4–6 недель",
    powerHp: 517,
    acceleration: 3.9,
    rangeKm: 605,
    fuelType: "Электро",
    battery: "85.4 кВт·ч Blade",
    drivetrain: "Полный",
    transmission: "Редуктор",
    seats: 5,
    topSpeed: 180,
    consumption: "15.9 кВт·ч / 100 км",
    img: "/car/byd.webp",
    objectPosition: "center 55%",
    tagline: "Элегантный электроседан бизнес-класса",
    description: [
      "BYD Han — это бизнес-седан, который доказывает, что премиум может быть доступным. Фирменная батарея Blade считается одной из самых безопасных в индустрии, а дизайн «Dragon Face» делает автомобиль узнаваемым на дороге.",
      "517 лошадиных сил, разгон до сотни менее чем за 4 секунды и спокойный, тихий салон с отделкой кожей наппа. Отличный выбор для ежедневных поездок и статусных встреч. Привозим под ключ с гарантией.",
    ],
    highlights: [
      { title: "Blade", text: "Самая безопасная батарея" },
      { title: "3.9 с", text: "Разгон 0–100 км/ч" },
      { title: "605 км", text: "Запас хода по циклу" },
    ],
    colors: COLORS_EV,
    trims: [
      {
        name: "Comfort",
        price: 0,
        features: ["Задний привод", "Кожа наппа", "Экран 15.6\"", "Камеры 360°"],
        specOverrides: { powerHp: 245, acceleration: 7.9 },
      },
      {
        name: "Performance",
        price: 400_000,
        features: ["Полный привод", "Адаптивная подвеска", "Аудио премиум", "Вентиляция кресел"],
      },
    ],
    options: OPTIONS_COMMON,
    popularity: 90,
  },
  {
    slug: "avatr-11",
    name: "Avatr 11",
    brand: "Avatr",
    category: "Электро",
    country: "Китай",
    bodyType: "Кроссовер",
    year: 2025,
    status: "Под заказ",
    basePrice: 5_400_000,
    mileage: 0,
    delivery: "Доставка 4–6 недель",
    powerHp: 578,
    acceleration: 3.98,
    rangeKm: 555,
    fuelType: "Электро",
    battery: "90.4 кВт·ч, 750 В",
    drivetrain: "Полный",
    transmission: "Редуктор",
    seats: 5,
    topSpeed: 200,
    consumption: "17.5 кВт·ч / 100 км",
    img: "/car/avatr.webp",
    objectPosition: "center 50%",
    tagline: "Технологичный кроссовер с дизайном будущего",
    description: [
      "Avatr 11 — совместное творение Changan, Huawei и CATL. Это автомобиль, в котором инженерия Huawei встречается с футуристичным дизайном: безрамочные двери, минималистичный салон и интерфейс, знакомый каждому пользователю смартфона.",
      "Мощность 578 л.с., полный привод и продвинутая система помощи водителю Huawei ADS. Кроссовер для тех, кто хочет выделяться и быть на острие технологий. Привозим под заказ под ключ.",
    ],
    highlights: [
      { title: "Huawei", text: "Платформа и автопилот ADS" },
      { title: "578 л.с.", text: "Полный привод" },
      { title: "CATL", text: "Батарея последнего поколения" },
    ],
    colors: COLORS_EV,
    trims: [
      {
        name: "Long Range",
        price: 0,
        features: ["Запас хода 600 км", "Безрамочные двери", "Аудио 25 динамиков", "Huawei ADS"],
        specOverrides: { powerHp: 313, acceleration: 6.5, rangeKm: 600 },
      },
      {
        name: "Performance",
        price: 500_000,
        features: ["Два мотора", "Адаптивная подвеска", "HUD дополненной реальности", "Карбон-отделка"],
      },
    ],
    options: OPTIONS_COMMON,
    popularity: 88,
  },
  {
    slug: "tank-500",
    name: "Tank 500",
    brand: "Tank",
    category: "Бензин",
    country: "Китай",
    bodyType: "Внедорожник",
    year: 2025,
    status: "В наличии",
    basePrice: 5_900_000,
    mileage: 0,
    delivery: "Доставка 5–7 недель",
    powerHp: 354,
    acceleration: 7.9,
    fuelType: "Бензин 3.0T V6",
    drivetrain: "Полный",
    transmission: "Автомат",
    seats: 7,
    topSpeed: 195,
    consumption: "12.3 л / 100 км",
    img: "/car/tank.webp",
    objectPosition: "center 50%",
    tagline: "Брутальный рамный внедорожник для бездорожья",
    description: [
      "Tank 500 — это возвращение к настоящим внедорожникам. Рамная конструкция, понижающая передача, блокировки дифференциалов и битурбированный V6 на 354 силы. Там, где электромобиль остановится, Tank только начинает.",
      "При этом внутри — кожаный салон, массаж кресел и большие экраны. Брутальность снаружи, комфорт внутри. Семь мест и солидный дорожный просвет делают его универсальным семейным экспедиционником. Доставка под ключ.",
    ],
    highlights: [
      { title: "3.0T V6", text: "354 л.с. битурбо" },
      { title: "Рама", text: "Блокировки и понижайка" },
      { title: "7 мест", text: "Три ряда сидений" },
    ],
    colors: COLORS_ICE,
    trims: [
      {
        name: "Adventure",
        price: 0,
        features: ["Блокировки дифференциалов", "Понижающий ряд", "Кожаный салон", "Камеры 360°"],
      },
      {
        name: "Premium",
        price: 400_000,
        features: ["Массаж сидений", "Аудио премиум", "Адаптивный свет", "Электропороги"],
      },
    ],
    options: OPTIONS_COMMON,
    popularity: 92,
  },
  {
    slug: "mercedes-benz-gle",
    name: "Mercedes-Benz GLE",
    brand: "Mercedes-Benz",
    category: "Бензин",
    country: "Германия",
    bodyType: "Кроссовер",
    year: 2024,
    status: "Под заказ",
    basePrice: 8_900_000,
    mileage: 0,
    delivery: "Доставка 6–9 недель",
    powerHp: 381,
    acceleration: 5.6,
    fuelType: "Бензин 3.0T I6 + EQ Boost",
    drivetrain: "Полный",
    transmission: "Автомат",
    seats: 5,
    topSpeed: 250,
    consumption: "9.4 л / 100 км",
    tone: tones.silver,
    tagline: "Эталон премиального немецкого кроссовера",
    description: [
      "Mercedes-Benz GLE — это сочетание комфорта S-класса с практичностью внедорожника. Рядная «шестёрка» с мягким гибридом EQ Boost, пневмоподвеска E-Active Body Control и салон, в котором продумана каждая деталь.",
      "Классика, которая не выходит из моды. Привозим под заказ из Европы с полным таможенным оформлением и постановкой на учёт.",
    ],
    highlights: [
      { title: "EQ Boost", text: "Мягкий гибрид 48 В" },
      { title: "Air Body", text: "Пневмоподвеска" },
      { title: "MBUX", text: "Голосовой ассистент" },
    ],
    colors: COLORS_ICE,
    trims: [
      {
        name: "AMG Line",
        price: 0,
        features: ["Пакет AMG Line", "Пневмоподвеска", "Кожа наппа", "Burmester аудио"],
      },
      {
        name: "AMG Line Premium",
        price: 600_000,
        features: ["Массаж и вентиляция", "Панорама", "Ассистенты Driving Package", "22\" диски"],
        specOverrides: { powerHp: 381, acceleration: 5.4 },
      },
    ],
    options: OPTIONS_COMMON,
    popularity: 80,
  },
  {
    slug: "bmw-x5",
    name: "BMW X5",
    brand: "BMW",
    category: "Бензин",
    country: "Германия",
    bodyType: "Кроссовер",
    year: 2024,
    status: "Под заказ",
    basePrice: 8_200_000,
    mileage: 0,
    delivery: "Доставка 6–9 недель",
    powerHp: 340,
    acceleration: 5.4,
    fuelType: "Бензин 3.0T I6",
    drivetrain: "Полный",
    transmission: "Автомат",
    seats: 5,
    topSpeed: 243,
    consumption: "9.0 л / 100 км",
    tone: tones.silver,
    tagline: "Спортивный характер в кузове внедорожника",
    description: [
      "BMW X5 — это про удовольствие от вождения. xDrive, рядная «шестёрка» и точное рулевое управление дарят ощущение, ради которого выбирают BMW, даже за рулём большого кроссовера.",
      "Цифровая панель BMW Curved Display, отделка премиальными материалами и фирменная управляемость. Привозим под заказ с полным оформлением под ключ.",
    ],
    highlights: [
      { title: "xDrive", text: "Интеллектуальный полный привод" },
      { title: "Curved", text: "Изогнутый цифровой кокпит" },
      { title: "5.4 с", text: "Разгон 0–100 км/ч" },
    ],
    colors: COLORS_ICE,
    trims: [
      {
        name: "xLine",
        price: 0,
        features: ["Адаптивная подвеска", "Кожа Vernasca", "Harman Kardon", "Лазерный свет"],
      },
      {
        name: "M Sport",
        price: 550_000,
        features: ["Пакет M Sport", "Спортивные сиденья", "21\" диски", "Спортивный дифференциал"],
        specOverrides: { powerHp: 340, acceleration: 5.3 },
      },
    ],
    options: OPTIONS_COMMON,
    popularity: 82,
  },
  {
    slug: "porsche-macan",
    name: "Porsche Macan",
    brand: "Porsche",
    category: "Бензин",
    country: "Германия",
    bodyType: "Кроссовер",
    year: 2024,
    status: "Под заказ",
    basePrice: 9_500_000,
    mileage: 0,
    delivery: "Доставка 7–10 недель",
    powerHp: 440,
    acceleration: 4.3,
    fuelType: "Бензин 2.9T V6",
    drivetrain: "Полный",
    transmission: "Робот",
    seats: 5,
    topSpeed: 272,
    consumption: "10.7 л / 100 км",
    tone: tones.silver,
    tagline: "Спорткар, прикинувшийся кроссовером",
    description: [
      "Porsche Macan переносит ДНК спортивных автомобилей Porsche в формат компактного кроссовера. Битурбированный V6, преселективная коробка PDK и подвеска, настроенная инженерами из Вайсзаха.",
      "Каждая поездка ощущается как событие. Узнаваемый дизайн, безупречная сборка и культовый шильдик. Привозим под заказ под ключ.",
    ],
    highlights: [
      { title: "440 л.с.", text: "Битурбо V6 в версии GTS" },
      { title: "PDK", text: "Преселективная коробка" },
      { title: "4.3 с", text: "Разгон 0–100 км/ч" },
    ],
    colors: COLORS_ICE,
    trims: [
      {
        name: "Macan S",
        price: 0,
        features: ["Sport Chrono", "Пневмоподвеска", "Кожаный салон", "BOSE аудио"],
      },
      {
        name: "Macan GTS",
        price: 900_000,
        features: ["Спортивный выхлоп", "Керамические тормоза опц.", "Алькантара", "Занижение PASM"],
        specOverrides: { powerHp: 440, acceleration: 4.3, topSpeed: 272 },
      },
    ],
    options: OPTIONS_COMMON,
    popularity: 84,
  },
  {
    slug: "toyota-land-cruiser",
    name: "Toyota Land Cruiser",
    brand: "Toyota",
    category: "Бензин",
    country: "Япония",
    bodyType: "Внедорожник",
    year: 2024,
    status: "В наличии",
    basePrice: 9_900_000,
    mileage: 0,
    delivery: "Доставка 6–8 недель",
    powerHp: 415,
    acceleration: 6.7,
    fuelType: "Бензин 3.5T V6",
    drivetrain: "Полный",
    transmission: "Автомат",
    seats: 7,
    topSpeed: 210,
    consumption: "11.0 л / 100 км",
    tone: tones.olive,
    tagline: "Легендарный внедорожник, которому всё нипочём",
    description: [
      "Toyota Land Cruiser — это синоним надёжности. Десятилетия репутации, рамная конструкция и способность проехать там, где заканчиваются дороги. Автомобиль, который покупают на много лет вперёд.",
      "Современное поколение получило битурбо V6, мультимедиа и комфорт, но сохранило главное — неубиваемость и проходимость. Привозим под ключ из Японии с гарантией.",
    ],
    highlights: [
      { title: "Рама", text: "Внедорожник без компромиссов" },
      { title: "7 мест", text: "Просторный салон" },
      { title: "V6 Twin", text: "Битурбированный мотор" },
    ],
    colors: COLORS_ICE,
    trims: [
      {
        name: "Comfort",
        price: 0,
        features: ["Полный привод", "Блокировки", "Кожаный салон", "Климат 4 зоны"],
      },
      {
        name: "Premium",
        price: 500_000,
        features: ["Вентиляция кресел", "JBL аудио", "Адаптивный свет", "Проекция HUD"],
      },
    ],
    options: OPTIONS_COMMON,
    popularity: 86,
  },
  {
    slug: "lexus-lm",
    name: "Lexus LM",
    brand: "Lexus",
    category: "Гибрид",
    country: "Япония",
    bodyType: "Минивэн",
    year: 2024,
    status: "Под заказ",
    basePrice: 14_500_000,
    mileage: 0,
    delivery: "Доставка 7–10 недель",
    powerHp: 250,
    acceleration: 8.7,
    rangeKm: 900,
    fuelType: "Гибрид (бензин + электро)",
    battery: "Самозаряжающийся гибрид",
    drivetrain: "Полный",
    transmission: "Вариатор",
    seats: 4,
    topSpeed: 190,
    consumption: "6.9 л / 100 км",
    tone: tones.interior,
    tagline: "Личный VIP-салон бизнес-класса на колёсах",
    description: [
      "Lexus LM — это бизнес-джет в формате минивэна. Четыре капитанских кресла, 48-дюймовый экран на перегородке, отделка лучшими материалами и тишина, ради которой инженеры Lexus трудились особенно усердно.",
      "Автомобиль для тех, кто ценит время в дороге как пространство для отдыха или работы. Гибридная установка обеспечивает плавность и экономичность. Привозим под заказ под ключ.",
    ],
    highlights: [
      { title: "4 места", text: "Капитанские VIP-кресла" },
      { title: "48\"", text: "Экран-перегородка" },
      { title: "Тишина", text: "Шумоизоляция уровня лимузина" },
    ],
    colors: COLORS_ICE,
    trims: [
      {
        name: "Executive 4 места",
        price: 0,
        features: ["Капитанские кресла", "Экран 48\"", "Холодильник", "Mark Levinson аудио"],
      },
      {
        name: "VIP",
        price: 1_200_000,
        features: ["Массаж и оттоманка", "Перегородка", "Шторки с электроприводом", "Освежитель воздуха"],
      },
    ],
    options: OPTIONS_COMMON,
    popularity: 78,
  },
  {
    slug: "kia-ev9",
    name: "Kia EV9",
    brand: "Kia",
    category: "Электро",
    country: "Южная Корея",
    bodyType: "Внедорожник",
    year: 2025,
    status: "В наличии",
    basePrice: 6_400_000,
    mileage: 0,
    delivery: "Доставка 6–8 недель",
    powerHp: 384,
    acceleration: 5.3,
    rangeKm: 541,
    fuelType: "Электро",
    battery: "99.8 кВт·ч, 800 В",
    drivetrain: "Полный",
    transmission: "Редуктор",
    seats: 7,
    topSpeed: 200,
    consumption: "20.2 кВт·ч / 100 км",
    img: "/car/kia.png",
    tagline: "Большой электрический внедорожник на 7 мест",
    description: [
      "Kia EV9 — это семейный электрический внедорожник, который выглядит так, будто приехал из будущего. Рубленые формы, светодиодная графика и просторный салон-трансформер на семь человек.",
      "Архитектура 800 В позволяет заряжаться очень быстро, а полный привод и солидный клиренс делают EV9 уверенным на любой дороге. Привозим под ключ с полной гарантией.",
    ],
    highlights: [
      { title: "7 мест", text: "Трансформируемый салон" },
      { title: "800 В", text: "Зарядка 10–80% за 24 мин" },
      { title: "384 л.с.", text: "Полный привод GT-Line" },
    ],
    colors: COLORS_EV,
    trims: [
      {
        name: "Earth",
        price: 0,
        features: ["Полный привод", "Запас хода 541 км", "Подогрев и вентиляция", "Камеры 360°"],
      },
      {
        name: "GT-Line",
        price: 450_000,
        features: ["Спортпакет GT", "Премиум аудио Meridian", "Цифровые зеркала", "Проекция HUD"],
        specOverrides: { powerHp: 384, acceleration: 5.3 },
      },
    ],
    options: OPTIONS_COMMON,
    popularity: 83,
  },
];

/* ------------------------------------------------------------------ */
/*  Data access                                                        */
/* ------------------------------------------------------------------ */
export function getAllCars(): Car[] {
  return CARS;
}

export function getCarBySlug(slug: string): Car | undefined {
  return CARS.find((c) => c.slug === slug);
}

export function getSimilarCars(car: Car, limit = 3): Car[] {
  const scored = CARS.filter((c) => c.slug !== car.slug).map((c) => {
    let score = 0;
    if (c.category === car.category) score += 3;
    if (c.bodyType === car.bodyType) score += 2;
    if (c.country === car.country) score += 1;
    score -= Math.abs(c.basePrice - car.basePrice) / 1_000_000;
    return { c, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.c);
}

/** Filter facets derived from the catalogue. */
export const BRANDS = Array.from(new Set(CARS.map((c) => c.brand)));
export const CATEGORIES: Category[] = ["Электро", "Гибрид", "Бензин"];
export const COUNTRIES: Country[] = ["Китай", "Германия", "Япония", "Южная Корея"];
export const BODY_TYPES: BodyType[] = Array.from(
  new Set(CARS.map((c) => c.bodyType))
) as BodyType[];

export const PRICE_BOUNDS = {
  min: Math.min(...CARS.map((c) => c.basePrice)),
  max: Math.max(...CARS.map((c) => c.basePrice)),
};
