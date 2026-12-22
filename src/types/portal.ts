export type VillageSlug = "kan" | "sary-talaa" | "tunuk-suu";

export type VillageFilterValue = VillageSlug | "all";

export type NewsCategory = "Жаңылыктар" | "Жарыялар" | "Иш-чаралар";

export type MarketCategory =
  | "Мал-жандык"
  | "Айыл чарба өнүмдөрү"
  | "Айыл чарба техникасы"
  | "Кыймылсыз мүлк"
  | "Жумуш жана кызмат";

export type PortalPage = "home" | "news" | "about" | "market" | "contacts";

export type ContactKind = "office" | "school" | "health" | "water" | "emergency";

export interface VillageInfo {
  slug: VillageSlug;
  name: string;
  areaName: string;
  description: string;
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
