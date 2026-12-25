import { createContext, useContext } from "react";
import type { MarketItem, NewsItem, VillageFilterValue } from "../types/portal";

export interface PortalState {
  news: NewsItem[];
  /** Бардык жарнамалар, текшерүүдөгүлөр да кошо (админ үчүн) */
  market: MarketItem[];
  /** Сайтта көрүнгөн, уруксат алган жарнамалар */
  publicMarket: MarketItem[];
  approveMarketItem: (id: string) => void;
  /** Жаңылык же жарнама ачылганда көрүү санын бирге көбөйтөт */
  countNewsView: (id: string) => void;
  countMarketView: (id: string) => void;
  selectedVillage: VillageFilterValue;
  setSelectedVillage: (village: VillageFilterValue) => void;
  addNews: (item: NewsItem) => void;
  updateNews: (item: NewsItem) => void;
  removeNews: (id: string) => void;
  addMarketItem: (item: MarketItem) => void;
  updateMarketItem: (item: MarketItem) => void;
  removeMarketItem: (id: string) => void;
  toggleFavorite: (id: string) => void;
  resetContent: () => void;
  /** Браузердин сактагычы толуп калса true */
  storageFull: boolean;
  isAdmin: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

export const PortalContext = createContext<PortalState | null>(null);

export function usePortal(): PortalState {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error("usePortal PortalProvider ичинде гана колдонулат");
  return ctx;
}
