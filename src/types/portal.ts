export type VillageSlug = "kan" | "sary-talaa" | "tunuk-suu";

export type VillageFilterValue = VillageSlug | "all";

export type NewsCategory = "Жаңылыктар" | "Жарыялар" | "Иш-чаралар";

export type MarketCategory =
  | "Мал-жандык"
  | "Айыл чарба өнүмдөрү"
  | "Айыл чарба техникасы"
  | "Кыймылсыз мүлк"
  | "Жумуш жана кызмат";

export type PortalPage =
  | "home"
  | "news"
  | "about"
  | "market"
  | "contacts"
  | "water"
  | "events"
  | "lostFound"
  | "services"
  | "requests"
  | "polls"
  | "search";

export type ContactKind = "office" | "school" | "health" | "water" | "emergency";

export interface VillageInfo {
  slug: VillageSlug;
  name: string;
  areaName: string;
  description: string;
  /** Айылдын өз тексти. Жок болсо жалпы текст көрсөтүлөт. */
  history?: string[];
  geography?: string[];
  people?: string[];
  /** Маалыматтын булагы, мисалы "Википедия" */
  source?: string;
  stats?: {
    population?: number;
    populationYear?: number;
    elevation?: string;
    /** Мисалы: "34 км" */
    distanceToCity?: string;
  };
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: NewsCategory;
  excerpt: string;
  /** Толук тексттин абзацтары */
  body: string[];
  image: string;
  imageCredit?: string;
  village?: VillageSlug;
  views?: number;
  author?: string;
}

export interface MarketItem {
  id: string;
  title: string;
  price: string;
  village: VillageSlug;
  date: string;
  category: MarketCategory;
  image: string;
  imageCredit?: string;
  phone?: string;
  whatsapp?: string;
  description?: string;
  details?: { label: string; value: string }[];
  seller?: string;
  isFavorite?: boolean;
  /** Тургун берген жарнама админ уруксат бергенге чейин "pending" болот */
  status?: "pending" | "approved";
  views?: number;
}

export interface ContactItem {
  id: string;
  label: string;
  phone: string;
  kind: ContactKind;
  hours?: string;
  whatsapp?: string;
  village?: VillageFilterValue;
}

export interface VillageStats {
  population: number;
  households: number;
  elevation: string;
  quote: string;
  quoteAuthor?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  imageCredit?: string;
}

/* ---------- Айыл турмушу ---------- */

/** 0 = дүйшөмбү ... 6 = жекшемби */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface WaterSlot {
  id: string;
  street: string;
  village: VillageSlug;
  weekday: Weekday;
  from: string;
  to: string;
  note?: string;
}

export type OutageKind = "Жарык" | "Суу" | "Газ" | "Жол";

export interface OutageAlert {
  id: string;
  kind: OutageKind;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  from: string;
  to: string;
  area: string;
  village?: VillageSlug;
}

export type LostFoundKind = "Жоголду" | "Табылды";

export interface LostFoundItem {
  id: string;
  kind: LostFoundKind;
  title: string;
  description: string;
  place: string;
  village: VillageSlug;
  date: string;
  phone: string;
  name?: string;
  image?: string;
  resolved?: boolean;
}

export type EventKind = "Жыйын" | "Ашар" | "Спорт" | "Кабыл алуу" | "Майрам";

export interface VillageEvent {
  id: string;
  kind: EventKind;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  time: string;
  place: string;
  village?: VillageSlug;
  description?: string;
}

export type ServiceKind =
  | "Тракторист"
  | "Ширетүүчү"
  | "Электрик"
  | "Такси"
  | "Ветеринар"
  | "Курулушчу"
  | "Башка";

export interface ServiceProvider {
  id: string;
  kind: ServiceKind;
  name: string;
  phone: string;
  village: VillageSlug;
  note?: string;
}

export type RequestStatus = "Жаңы" | "Каралууда" | "Аткарылды";

export interface CitizenRequest {
  id: string;
  title: string;
  description: string;
  place: string;
  village: VillageSlug;
  date: string;
  status: RequestStatus;
  name?: string;
  phone?: string;
  answer?: string;
}

export interface Poll {
  id: string;
  question: string;
  options: string[];
  votes: number[];
  /** YYYY-MM-DD, ушул күнгө чейин добуш берсе болот */
  closesOn: string;
  village?: VillageSlug;
}
