import Kan from "../assets/images/kan.png";

import type {
  ContactItem,
  MarketItem,
  NewsItem,
  VillageInfo,
  VillageSlug,
  VillageStats,
} from "../types/portal";

export const VILLAGES: VillageInfo[] = [
  {
    slug: "kan",
    name: "Кан айылы",
    areaName: "Алтын-Бешик аймагы, Баткен району",
    description:
      "Баткен өрөөнүнүн кооз аймагында жайгашкан, бай тарыхы, эмгекчил эли жана мектеп-социалдык багыттагы демилгелери бар айыл.",
  },
  {
    slug: "sary-talaa",
    name: "Сары-Талаа айылы",
    areaName: "Алтын-Бешик аймагы, Баткен району",
    description:
      "Кең жайыттары, багбанчылыгы жана дыйканчылык өнүккөн Сары-Талаа айылы аймактын чарбалык турмушунда маанилүү орун ээлейт.",
  },
  {
    slug: "tunuk-suu",
    name: "Тунук-Суу айылы",
    areaName: "Алтын-Бешик аймагы, Баткен району",
    description:
      "Таза суусу, тоо этектеги жаратылышы жана ынтымактуу жамааты менен өзгөчөлөнгөн Тунук-Суу айылы.",
  },
];

export const VILLAGE_LABELS: Record<VillageSlug, string> = {
  kan: "Кан айылы",
  "sary-talaa": "Сары-Талаа",
  "tunuk-suu": "Тунук-Суу",
};

export const LATEST_NEWS: NewsItem[] = [
  {
    id: "news-1",
    title: "Кан айылында майрамдык жана коомдук иш-чара өттү",
    date: "21.12.2026",
    category: "Иш-чаралар",
    excerpt:
      "Айыл тургундары жана жаштардын катышуусунда маданий жана спорттук программа өтүп, аймактын ынтымагы дагы бир жолу бекемделди.",
    content:
      "Кан айылында өткөн иш-чарага мектеп окуучулары, мугалимдер, аксакалдар жана Сары-Талаа менен Тунук-Суудан келген коноктор катышты.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80",
    village: "kan",
    views: 1240,
  },
  {
    id: "news-2",
    title: "Айыл ичиндеги жол оңдоо иштери башталды",
    date: "19.12.2026",
    category: "Жаңылыктар",
    excerpt:
      "Кан, Сары-Талаа жана Тунук-Суу багыттарындагы каттамды жеңилдетүү үчүн негизги көчөлөрдү түздөө жана шагыл төшөө иштери жүрүүдө.",
    content:
      "Жол оңдоо иштери этап-этабы менен жүргүзүлүп, айыл тургундарына алдын ала каттам жана кыймыл тартиби тууралуу маалымат берилет.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
    village: "sary-talaa",
    views: 856,
  },
  {
    id: "news-3",
    title: "Жазгы багбанчылык жана сугат сезонуна даярдык жарыясы",
    date: "17.12.2026",
    category: "Жарыялар",
    excerpt:
      "Суу пайдалануучулар бирикмеси жана жамааттык өкүлдөр арыктарды тазалоо жана кезектеги ашар күндөрүнүн графигин жарыялады.",
    content:
      "Бардык тургундарды арык-каналдарды тазалоого жигердүү катышууга чакырабыз. Толук график айылдык кеңештин жарыя тактасында жеткиликтүү.",
    image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80",
    village: "tunuk-suu",
    views: 742,
  },
];

export const MORE_NEWS: NewsItem[] = [
  {
    id: "news-4",
    title: "Быйылкы өрүк түшүмү өткөн жылдан жогору болду",
    date: "15.12.2026",
    category: "Жаңылыктар",
    excerpt:
      "Багбандардын айтымында, Кан жана Сары-Талаа бактарында өрүк менен алманын түшүмү өткөн жылга караганда арбын болду.",
    content:
      "Түшүмдү сактоо жана сатуу боюнча айыл өкмөтү жергиликтүү базар күндөрүн көбөйтүүнү пландап жатат. Сунуштарды айыл өкмөтүнө жеткирсеңиз болот.",
    image:
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=900&q=80",
    village: "sary-talaa",
    views: 610,
  },
  {
    id: "news-5",
    title: "Жаштар арасында футбол боюнча айылдар аралык мелдеш",
    date: "13.12.2026",
    category: "Иш-чаралар",
    excerpt:
      "Кан, Сары-Талаа жана Тунук-Суу командалары мектептин аянтчасында беттешет. Күйөрмандардын баары чакырылат.",
    content:
      "Мелдеш ишемби күнү саат 10:00дө башталат. Катышууну каалаган командалар мектептин дене тарбия мугалимине кайрылышы керек.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80",
    village: "kan",
    views: 534,
  },
  {
    id: "news-6",
    title: "Ичүүчү суу түтүгүн оңдоо: суу убактылуу өчүрүлөт",
    date: "11.12.2026",
    category: "Жарыялар",
    excerpt:
      "Тунук-Суу айылында 14-декабрда саат 9:00дөн 17:00гө чейин ичүүчү суу берилбейт. Алдын ала суу камдап алыңыздар.",
    content:
      "Оңдоо иштерин айылдык суу пайдалануучулар бирикмеси жүргүзөт. Суроолор боюнча байланыштар бөлүмүндөгү номерге чалыңыз.",
    image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80",
    village: "tunuk-suu",
    views: 902,
  },
  {
    id: "news-7",
    title: "Айыл өкмөтүндө тургундар менен ачык жыйын болот",
    date: "09.12.2026",
    category: "Жарыялар",
    excerpt:
      "Келерки жылдын бюджети, жол жана суу маселелери талкууланат. Ар бир тургун өз сунушун айта алат.",
    content:
      "Жыйын айыл өкмөтүнүн залында жекшемби күнү саат 14:00дө өтөт.",
    image:
      "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=900&q=80",
    village: "kan",
    views: 455,
  },
];

export const ALL_NEWS: NewsItem[] = [...LATEST_NEWS, ...MORE_NEWS];

export const MARKET_ITEMS: MarketItem[] = [
  {
    id: "mkt-1",
    title: "Сүттүү уй",
    price: "120 000 сом",
    village: "kan",
    date: "20.12.2026",
    category: "Мал-жандык",
    image:
      "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=800&q=80",
    phone: "+996700112233",
    whatsapp: "https://wa.me/996700112233",
    description: "Жергиликтүү багымдагы, сүтүмдүү жана ден соолугу чың уй.",
    isFavorite: false,
  },
  {
    id: "mkt-2",
    title: "Алма (таза, сапаттуу)",
    price: "80 сом/кг",
    village: "sary-talaa",
    date: "19.12.2026",
    category: "Айыл чарба өнүмдөрү",
    image:
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=800&q=80",
    phone: "+996770445566",
    whatsapp: "https://wa.me/996770445566",
    description: "Сары-Талаа бакчасынан жыйналган, сактоого ыңгайлуу алма.",
    isFavorite: true,
  },
  {
    id: "mkt-3",
    title: "Трактор (айыл чарба иштерине)",
    price: "1 500 000 сом",
    village: "tunuk-suu",
    date: "18.12.2026",
    category: "Айыл чарба техникасы",
    image:
      "https://images.unsplash.com/photo-1594771804886-a933bb2d609b?auto=format&fit=crop&w=800&q=80",
    phone: "+996555778899",
    whatsapp: "https://wa.me/996555778899",
    description: "Жер айдоо, ташуу жана чарбалык жумуштарга даяр абалда.",
    isFavorite: false,
  },
  {
    id: "mkt-4",
    title: "Жаңы союлган кой эти",
    price: "620 сом/кг",
    village: "kan",
    date: "18.12.2026",
    category: "Айыл чарба өнүмдөрү",
    image:
      "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=800&q=80",
    phone: "+996702334455",
    whatsapp: "https://wa.me/996702334455",
    description: "Таза, санитардык талаптарга ылайык даярдалган эт.",
    isFavorite: false,
  },
  {
    id: "mkt-5",
    title: "Үй / жер тилкеси тууралуу сунуш",
    price: "Келишим баада",
    village: "sary-talaa",
    date: "16.12.2026",
    category: "Кыймылсыз мүлк",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80",
    phone: "+996778990011",
    whatsapp: "https://wa.me/996778990011",
    description: "Документтери так, суу жана электр линиясына жакын жайгашкан.",
    isFavorite: false,
  },
  {
    id: "mkt-6",
    title: "Курулуш жана устачылык кызматтары",
    price: "Келишим баада",
    village: "tunuk-suu",
    date: "15.12.2026",
    category: "Жумуш жана кызмат",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
    phone: "+996550223344",
    whatsapp: "https://wa.me/996550223344",
    description: "Дубал тургузуу, шыбак, чатыр жабуу жана оңдоо иштери.",
    isFavorite: false,
  },
];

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
    label: "Мектеп",
    phone: "+996 312 987 789",
    whatsapp: "https://wa.me/996312987789",
    kind: "school",
    hours: "Дүйшөмбү–ишемби, 8:00–16:00",
    village: "kan",
  },
  {
    id: "cnt-3",
    label: "Оорукана / ФАП",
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
  quote: "Кан айылы — кыргыз элинин бермети",
  quoteAuthor: "Аймактык жамаат",
};

export const VILLAGE_HISTORY_TEXT =
  "Кан айылы Баткен облусунун кооз өрөөндөрүнүн биринде жайгашкан. Айылдын тарыхы тереңде, эл эмгекчил, салт-санаасын сактаган эл катары белгилүү. Бүгүнкү күндө айылда заманбап мектеп, бала бакча, медицина борбору жана башка социалдык объектилер бар.";

export const VILLAGE_GEOGRAPHY_TEXT =
  "Кан, Сары-Талаа жана Тунук-Суу айылдары тоо этектерине жана сугат жерлерге жакын жайгашып, багбанчылык, дыйканчылык жана мал чарбачылык үчүн ыңгайлуу табигый шарттарга ээ.";

export const VILLAGE_GALLERY: { id: string; title: string; image: string }[] = [
  {
    id: "gal-1",
    title: "Айыл панорамасы",
    image: Kan,
  },
  {
    id: "gal-2",
    title: "Тоо этеги жана жайыттар",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "gal-3",
    title: "Айылдык көчө жана бактары",
    image:
      "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=900&q=80",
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
