import Kan from "../assets/images/kan.png";

import type {
  ContactItem,
  GalleryItem,
  MarketCategory,
  MarketItem,
  NewsItem,
  VillageInfo,
  VillageSlug,
  VillageStats,
} from "../types/portal";

/*
 * Убактылуу сүрөттөр Wikimedia Commons'тон алынды (CC BY-SA).
 * Айылдын өз сүрөттөрү даяр болгондо ушул жерден алмаштырыңыз.
 */
const wm = (path: string) =>
  `https://upload.wikimedia.org/wikipedia/commons/thumb/${path}`;

export const IMAGES = {
  kan: Kan,
  street: wm(
    "5/5e/Central_Street%2C_Sary-Dobo.JPG/960px-Central_Street%2C_Sary-Dobo.JPG"
  ),
  road: wm(
    "a/ab/General_view%2C_Darkhum.JPG/960px-General_view%2C_Darkhum.JPG"
  ),
  office: wm(
    "7/75/Administration_Building%2C_Village_Ak-Suu.JPG/960px-Administration_Building%2C_Village_Ak-Suu.JPG"
  ),
  school: wm(
    "5/57/Maksim_Gorky_Secondary_School%2C_Village_Ak-Suu.JPG/960px-Maksim_Gorky_Secondary_School%2C_Village_Ak-Suu.JPG"
  ),
  adobe: wm(
    "5/51/Milyanfan-adobe-brick-house-8039.jpg/960px-Milyanfan-adobe-brick-house-8039.jpg"
  ),
  apricotGarden: wm(
    "8/80/Apricot_garden%2C_Dyikanbai_Joroyev_Incomplete_Secondary_School.JPG/960px-Apricot_garden%2C_Dyikanbai_Joroyev_Incomplete_Secondary_School.JPG"
  ),
  mountains: wm(
    "e/e2/Turkestan_mountains_near_Ozgurush.jpg/960px-Turkestan_mountains_near_Ozgurush.jpg"
  ),
  ditch: wm("1/18/Street%2C_Iskra.jpg/960px-Street%2C_Iskra.jpg"),
  bazaar: wm(
    "d/dd/%D0%91%D0%B0%D0%BB%D1%8B%D0%BA%D1%87%D1%8B_-_street_market_Balykchy.jpg/960px-%D0%91%D0%B0%D0%BB%D1%8B%D0%BA%D1%87%D1%8B_-_street_market_Balykchy.jpg"
  ),
  hillside: wm(
    "3/30/Stream_bed%2C_Dargaz.JPG/960px-Stream_bed%2C_Dargaz.JPG"
  ),
  cow: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=900&q=80",
  apples:
    "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=900&q=80",
  tractor:
    "https://images.unsplash.com/photo-1594771804886-a933bb2d609b?auto=format&fit=crop&w=900&q=80",
};

const CREDIT_NATAEV = "Сүрөт: Nataev, Wikimedia Commons, CC BY-SA";

export const VILLAGES: VillageInfo[] = [
  {
    slug: "kan",
    name: "Кан айылы",
    areaName: "Алтын-Бешик аймагы, Баткен району",
    description:
      "Баткен өрөөнүндөгү эң чоң айылдардын бири. Мектеби, ФАПы жана айыл өкмөтү ушул жерде жайгашкан.",
  },
  {
    slug: "sary-talaa",
    name: "Сары-Талаа айылы",
    areaName: "Алтын-Бешик аймагы, Баткен району",
    description:
      "Кең жайыттары жана өрүк бактары менен белгилүү. Тургундардын көбү дыйканчылык жана багбанчылык менен алектенет.",
  },
  {
    slug: "tunuk-suu",
    name: "Тунук-Суу айылы",
    areaName: "Алтын-Бешик аймагы, Баткен району",
    description:
      "Тоо этегиндеги кичинекей айыл. Аталышын айылдын четинен аккан таза булактан алган.",
  },
];

export const VILLAGE_LABELS: Record<VillageSlug, string> = {
  kan: "Кан",
  "sary-talaa": "Сары-Талаа",
  "tunuk-suu": "Тунук-Суу",
};

export const LATEST_NEWS: NewsItem[] = [
  {
    id: "news-1",
    title: "Айыл ичиндеги жолго шагыл төшөө башталды",
    date: "21.12.2026",
    category: "Жаңылыктар",
    excerpt:
      "Кандан Сары-Талаага чейинки 4 чакырым жолго шагыл төгүлүп, тегиздөө иштери жүрүп жатат. Иш январдын аягына чейин бүтөт.",
    body: [
      "Кандан Сары-Талаага чейинки 4 чакырым жолго шагыл төгүлүп, тегиздөө иштери жүрүп жатат. Каражат айыл өкмөтүнүн быйылкы бюджетинен жана райондун колдоосу менен бөлүндү.",
      "Иш учурунда жолдун бир тарабы гана ачык болот. Жүк ташыган унааларга саат 9:00дөн 17:00гө чейин башка жол менен жүрүү сунушталат.",
      "Ашар жолу менен жардам берем дегендер айыл өкмөтүнүн жер адисине кайрылсаңыздар болот. Шагыл ташууга трактору барлар өзгөчө керек.",
    ],
    image: IMAGES.road,
    imageCredit: CREDIT_NATAEV,
    village: "sary-talaa",
    views: 856,
    author: "Айыл өкмөтү",
  },
  {
    id: "news-2",
    title: "Тунук-Сууда 26-декабрда ичүүчү суу болбойт",
    date: "20.12.2026",
    category: "Жарыялар",
    excerpt:
      "Түтүк оңдолуп жаткандыктан ишемби күнү саат 9:00дөн 17:00гө чейин суу берилбейт. Алдын ала суу камдап алыңыздар.",
    body: [
      "Суу пайдалануучулар бирикмеси Тунук-Суунун жогорку көчөсүндөгү эски түтүктү алмаштырат. Ушуга байланыштуу 26-декабрда, ишемби күнү, саат 9:00дөн 17:00гө чейин айылга ичүүчү суу берилбейт.",
      "Иш эрте бүтсө, суу эртерээк коё берилет. Суроолор болсо бирикменин телефонуна чалыңыздар: +996 770 456 123.",
    ],
    image: IMAGES.hillside,
    imageCredit: CREDIT_NATAEV,
    village: "tunuk-suu",
    views: 1240,
    author: "Суу пайдалануучулар бирикмеси",
  },
  {
    id: "news-3",
    title: "Мектепте Жаңы жылдык кече 28-декабрда болот",
    date: "19.12.2026",
    category: "Иш-чаралар",
    excerpt:
      "Кан орто мектебинин окуучулары концерт даярдап жатышат. Ата-энелер жана айылдын бардык тургундары чакырылат.",
    body: [
      "Кан орто мектебинин окуучулары 28-декабрда саат 11:00дө мектептин залында Жаңы жылдык концерт коюшат. Программада ырлар, бийлер жана комуз менен чыгармалар бар.",
      "Кечеден кийин башталгыч класстардын балдарына белектер таратылат. Белектерге айылдын ишкерлери жардам беришти, аларга чоң рахмат.",
    ],
    image: IMAGES.school,
    imageCredit: CREDIT_NATAEV,
    village: "kan",
    views: 742,
    author: "Кан орто мектеби",
  },
];

export const MORE_NEWS: NewsItem[] = [
  {
    id: "news-4",
    title: "Быйыл өрүк түшүмү мол болду",
    date: "15.12.2026",
    category: "Жаңылыктар",
    excerpt:
      "Сары-Талаа менен Кандын бактарында өрүк өткөн жылга караганда көп түштү. Кургатылган өрүктүн баасы да жакшы болду.",
    body: [
      "Багбандардын айтымында, быйыл жазында үшүк болбогондуктан өрүк мол түштү. Сары-Талаада айрым үй-бүлөлөр бир тонна кургатылган өрүк даярдашкан.",
      "Кургатылган өрүктүн баасы күзүндө килограммы 180–250 сомдун тегерегинде болду. Айыл өкмөтү келерки жылы чогуу сатуу үчүн кооператив түзүүнү сунуштап жатат. Кызыкдар болгондор айыл өкмөтүнө кайрылсын.",
    ],
    image: IMAGES.apricotGarden,
    imageCredit: CREDIT_NATAEV,
    village: "sary-talaa",
    views: 610,
    author: "Айыл өкмөтү",
  },
  {
    id: "news-5",
    title: "Арыктарды тазалоо боюнча ашар 10-январда",
    date: "13.12.2026",
    category: "Жарыялар",
    excerpt:
      "Жазгы сугатка чейин башкы арыкты жана көчөлөрдөгү ичке арыктарды тазалап алабыз. Ар бир үйдөн бир киши чыгышы керек.",
    body: [
      "Жазгы сугат сезонуна даярдык катары 10-январда, ишемби күнү, саат 8:00дө Кандын борборунда чогулабыз. Ар бир үйдөн бир киши кетмени же күрөгү менен чыксын.",
      "Ашарга чыга албаган үй-бүлөлөр суу пайдалануучулар бирикмесине кайрылып, башка күнгө макулдашып алсаңыздар болот.",
    ],
    image: IMAGES.ditch,
    imageCredit: CREDIT_NATAEV,
    village: "kan",
    views: 534,
    author: "Суу пайдалануучулар бирикмеси",
  },
  {
    id: "news-6",
    title: "Айылдар аралык футбол мелдеши: Сары-Талаа биринчи орунда",
    date: "11.12.2026",
    category: "Иш-чаралар",
    excerpt:
      "Үч айылдын жаштары мектептин аянтчасында беттешти. Финалда Сары-Талаа Канды 3:2 эсебинде утту.",
    body: [
      "Мелдешке Кан, Сары-Талаа жана Тунук-Суудан төрт команда катышты. Оюндар эки күнгө созулуп, мектептин аянтчасына көп күйөрман чогулду.",
      "Финалда Сары-Талаа Канды 3:2 эсебинде утуп, кубокту алды. Мыкты оюнчу деп Тунук-Суунун капитаны табылды. Кийинки мелдеш жазында болот.",
    ],
    image: IMAGES.street,
    imageCredit: CREDIT_NATAEV,
    village: "sary-talaa",
    views: 902,
    author: "Жаштар комитети",
  },
  {
    id: "news-7",
    title: "Айыл өкмөтүндө тургундар менен жыйын болот",
    date: "09.12.2026",
    category: "Жарыялар",
    excerpt:
      "Келерки жылдын бюджети, жол жана суу маселелери талкууланат. Ар бир тургун өз сунушун айта алат.",
    body: [
      "Жыйын 27-декабрда, жекшемби күнү, саат 14:00дө айыл өкмөтүнүн залында өтөт. Күн тартибинде: 2027-жылдын бюджети, жолдорду оңдоо жана Тунук-Сууга суу түтүгүн тартуу.",
      "Сунуштарыңызды жазуу түрүндө алдын ала айыл өкмөтүнүн катчысына тапшырсаңыздар да болот.",
    ],
    image: IMAGES.office,
    imageCredit: CREDIT_NATAEV,
    village: "kan",
    views: 455,
    author: "Айыл өкмөтү",
  },
];

export const ALL_NEWS: NewsItem[] = [...LATEST_NEWS, ...MORE_NEWS];

export const MARKET_ITEMS: MarketItem[] = [
  {
    id: "mkt-1",
    title: "Сүттүү уй сатылат",
    price: "120 000 сом",
    village: "kan",
    date: "20.12.2026",
    category: "Мал-жандык",
    image: IMAGES.cow,
    phone: "+996700112233",
    whatsapp: "https://wa.me/996700112233",
    description:
      "Уй 5 жашта, үчүнчү музоосун туугандан бери күнүнө 14–15 литр сүт берет. Мүнөзү жоош, бала да саай алат. Ветеринардын справкасы бар.",
    details: [
      { label: "Жашы", value: "5 жаш" },
      { label: "Сүтү", value: "күнүнө 14–15 л" },
      { label: "Справка", value: "бар" },
    ],
    seller: "Бакыт",
    isFavorite: false,
  },
  {
    id: "mkt-2",
    title: "Алма, кышка сактоого",
    price: "60 сом/кг",
    village: "sary-talaa",
    date: "19.12.2026",
    category: "Айыл чарба өнүмдөрү",
    image: IMAGES.apples,
    phone: "+996770445566",
    whatsapp: "https://wa.me/996770445566",
    description:
      "Өз бакчабыздан. Жертөлөдө сакталган, бузулбаган. 20 кг дан ашык алсаңыз 55 сомдон берем. Канга чейин жеткирип бере алам.",
    details: [
      { label: "Сорту", value: "Ренет, Голден" },
      { label: "Бар болгону", value: "болжол менен 800 кг" },
      { label: "Жеткирүү", value: "Канга чейин бекер" },
    ],
    seller: "Гүлнара эже",
    isFavorite: true,
  },
  {
    id: "mkt-3",
    title: "МТЗ-82 трактору, соко менен",
    price: "1 450 000 сом",
    village: "tunuk-suu",
    date: "18.12.2026",
    category: "Айыл чарба техникасы",
    image: IMAGES.tractor,
    phone: "+996555778899",
    whatsapp: "https://wa.me/996555778899",
    description:
      "2012-жылкы, кыймылдаткычы былтыр оңдолгон. Соко жана чиркегичи кошо берилет. Документтери толук. Келип көрүп, айдап көрсөңүз болот.",
    details: [
      { label: "Жылы", value: "2012" },
      { label: "Абалы", value: "жакшы, иштеп турат" },
      { label: "Кошо берилет", value: "соко, чиркегич" },
    ],
    seller: "Азамат",
    isFavorite: false,
  },
  {
    id: "mkt-4",
    title: "Жаңы терилген өрүк, чака менен",
    price: "350 сом/чака",
    village: "kan",
    date: "18.12.2026",
    category: "Айыл чарба өнүмдөрү",
    image: IMAGES.bazaar,
    imageCredit: "Сүрөт: Arthoum, Wikimedia Commons, CC BY-SA",
    phone: "+996702334455",
    whatsapp: "https://wa.me/996702334455",
    description:
      "Кургатылган жана тоңдурулган өрүк да бар. Чоң буйрутма болсо алдын ала жазып коюңуз. Баткен базарына да алып барабыз.",
    details: [
      { label: "Түрү", value: "жаңы, кургатылган" },
      { label: "Чаканын көлөмү", value: "10 литр" },
    ],
    seller: "Нурлан",
    isFavorite: false,
  },
  {
    id: "mkt-5",
    title: "Үй жана 8 сотик жер",
    price: "Келишим баада",
    village: "sary-talaa",
    date: "16.12.2026",
    category: "Кыймылсыз мүлк",
    image: IMAGES.hillside,
    imageCredit: CREDIT_NATAEV,
    phone: "+996778990011",
    whatsapp: "https://wa.me/996778990011",
    description:
      "4 бөлмөлүү саман үй, жанында сарай жана короо бар. Жарык жана ичүүчү суу кирген. Жердин документтери даяр, мамлекеттик акты бар.",
    details: [
      { label: "Бөлмө", value: "4" },
      { label: "Жер", value: "8 сотик" },
      { label: "Жарык, суу", value: "бар" },
    ],
    seller: "Эрмек",
    isFavorite: false,
  },
  {
    id: "mkt-6",
    title: "Саман кыш куюп берем, үй тургузам",
    price: "Келишим баада",
    village: "tunuk-suu",
    date: "15.12.2026",
    category: "Жумуш жана кызмат",
    image: IMAGES.adobe,
    imageCredit: "Сүрөт: Vmenkov, Wikimedia Commons, CC BY-SA",
    phone: "+996550223344",
    whatsapp: "https://wa.me/996550223344",
    description:
      "Бригада менен иштейбиз: саман кыш куюу, дубал тургузуу, шыбак жана чатыр жабуу. 15 жылдан бери ушул иште. Мурунку иштерибизди көрсөтө алабыз.",
    details: [
      { label: "Бригада", value: "4 киши" },
      { label: "Тажрыйба", value: "15 жыл" },
    ],
    seller: "Улан уста",
    isFavorite: false,
  },
];

/** Жаңы жарнамага сүрөт жүктөлбөсө, категорияга жараша коюлат */
export const CATEGORY_IMAGES: Record<MarketCategory, string> = {
  "Мал-жандык": IMAGES.cow,
  "Айыл чарба өнүмдөрү": IMAGES.bazaar,
  "Айыл чарба техникасы": IMAGES.tractor,
  "Кыймылсыз мүлк": IMAGES.hillside,
  "Жумуш жана кызмат": IMAGES.adobe,
};

export const USEFUL_CONTACTS: ContactItem[] = [
  {
    id: "cnt-1",
    label: "Айыл өкмөтү",
    phone: "+996 700 123 456",
    whatsapp: "https://wa.me/996700123456",
    kind: "office",
    hours: "Дүйшөмбү–жума, 8:30–17:30",
    village: "all",
  },
  {
    id: "cnt-2",
    label: "Кан орто мектеби",
    phone: "+996 312 987 789",
    whatsapp: "https://wa.me/996312987789",
    kind: "school",
    hours: "Дүйшөмбү–ишемби, 8:00–16:00",
    village: "kan",
  },
  {
    id: "cnt-3",
    label: "ФАП (медпункт)",
    phone: "+996 555 987 654",
    whatsapp: "https://wa.me/996555987654",
    kind: "health",
    hours: "Күн сайын, 8:00–18:00",
    village: "all",
  },
  {
    id: "cnt-4",
    label: "Суу пайдалануучулар бирикмеси",
    phone: "+996 770 456 123",
    whatsapp: "https://wa.me/996770456123",
    kind: "water",
    hours: "Дүйшөмбү–жума, 9:00–17:00",
    village: "tunuk-suu",
  },
  {
    id: "cnt-5",
    label: "Тез жардам",
    phone: "103",
    kind: "emergency",
    hours: "24 саат",
    village: "all",
  },
];

export const VILLAGE_STATS: VillageStats = {
  population: 5600,
  households: 1200,
  elevation: "1 650 м",
  quote: "Ынтымак бар жерде ырыс бар.",
  quoteAuthor: "Кыргыз макалы",
};

export const VILLAGE_HISTORY_TEXT =
  "Кан айылы Баткен облусунун тоолуу өрөөндөрүнүн биринде жайгашкан. Айылдын тарыхы тереңде: улуулардын айтымында, бул жерге эл байыртадан эле жайыт жана суу издеп келип отурукташкан. Бүгүн айылда орто мектеп, бала бакча, ФАП жана айыл өкмөтү иштейт.";

export const VILLAGE_GEOGRAPHY_TEXT =
  "Кан, Сары-Талаа жана Тунук-Суу айылдары тоо этегинде, сугат жерлерге жакын жайгашкан. Жайы ысык, кышы салыштырмалуу жумшак болгондуктан өрүк, алма жана жүзүм жакшы өсөт. Тоодогу жайыттарга жайында мал айдалат.";

export const VILLAGE_GALLERY: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Тоо этегиндеги айыл жана терек токою",
    image: IMAGES.kan,
    imageCredit: "Сүрөт: time.kg",
  },
  {
    id: "gal-2",
    title: "Тоодон аккан суу жана теректер",
    image: IMAGES.mountains,
    imageCredit: CREDIT_NATAEV,
  },
  {
    id: "gal-3",
    title: "Терек тигилген айыл көчөсү",
    image: IMAGES.street,
    imageCredit: CREDIT_NATAEV,
  },
  {
    id: "gal-4",
    title: "Өрүк багы",
    image: IMAGES.apricotGarden,
    imageCredit: CREDIT_NATAEV,
  },
];

export function formatNumber(value: number): string {
  return value.toLocaleString("ky-KG").replace(/\u00a0|,/g, " ");
}

export function todayString(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
}
