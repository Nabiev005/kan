export type VillageSlug = "kan" | "sary-talaa" | "tunuk-suu";

export type NewsCategory = "Жаңылыктар" | "Жарыялар" | "Иш-чаралар";

export type MarketCategory =
  | "Мал-жандык"
  | "Айыл чарба өнүмдөрү"
  | "Сельхозтехника"
  | "Кыймылсыз мүлк"
  | "Жумуш жана кызмат";

export type PortalPage = "home" | "news" | "about" | "market";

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
  content?: string;
  image: string;
  village?: VillageSlug;
  views?: number;
}

export interface MarketItem {
  id: string;
  title: string;
  price: string;
  village: VillageSlug;
  date: string;
  category: MarketCategory;
  image: string;
  phone?: string;
  whatsapp?: string;
  description?: string;
  isFavorite?: boolean;
}

export interface ContactItem {
  id: string;
  label: string;
  phone: string;
  whatsapp?: string;
  village?: VillageSlug | "all";
}

export interface VillageStats {
  population: number;
  households: number;
  elevation: string;
  quote: string;
  quoteAuthor?: string;
}