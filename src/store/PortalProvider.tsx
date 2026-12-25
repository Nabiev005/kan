import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import type { MarketItem, NewsItem, VillageFilterValue } from "../types/portal";
import { ALL_NEWS, MARKET_ITEMS } from "../data/mockPortalData";
import { PortalContext, type PortalState } from "./portalContext";

const NEWS_KEY = "kan.news.v1";
const MARKET_KEY = "kan.market.v1";
const ADMIN_KEY = "kan.admin";

/*
 * Убактылуу кирүү маалыматы. Backend жок болгондуктан текшерүү браузерде
 * жүрөт, ошондуктан бул чыныгы коргоо эмес. Сайт интернетке чыкканда
 * кирүүнү сервер аркылуу текшерүү керек.
 */
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "kan2026";

function readList<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

export function PortalProvider({ children }: { children: ReactNode }) {
  const [news, setNews] = useState<NewsItem[]>(() => readList(NEWS_KEY, ALL_NEWS));
  const [market, setMarket] = useState<MarketItem[]>(() =>
    readList(MARKET_KEY, MARKET_ITEMS)
  );
  const [selectedVillage, setSelectedVillage] = useState<VillageFilterValue>("all");
  const [isAdmin, setIsAdmin] = useState(
    () => sessionStorage.getItem(ADMIN_KEY) === "1"
  );

  const [storageFull, setStorageFull] = useState(false);

  // Сүрөттөр көп болсо сактагыч толуп калышы мүмкүн: анда сайт иштей берет,
  // бирок админге эскертүү чыгат.
  useEffect(() => {
    try {
      localStorage.setItem(NEWS_KEY, JSON.stringify(news));
      localStorage.setItem(MARKET_KEY, JSON.stringify(market));
      setStorageFull(false);
    } catch {
      setStorageFull(true);
    }
  }, [news, market]);

  const login = useCallback((username: string, password: string) => {
    const ok = username.trim() === ADMIN_USERNAME && password === ADMIN_PASSWORD;
    if (ok) {
      sessionStorage.setItem(ADMIN_KEY, "1");
      setIsAdmin(true);
    }
    return ok;
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(ADMIN_KEY);
    setIsAdmin(false);
  }, []);

  const publicMarket = useMemo(
    () => market.filter((m) => m.status !== "pending"),
    [market]
  );

  // Бир сеанста бир нерсени бир гана жолу санайбыз
  const countView = useCallback((kind: "news" | "market", id: string) => {
    const key = `kan.seen.${kind}.${id}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    const bump = <T extends { id: string; views?: number }>(list: T[]) =>
      list.map((x) => (x.id === id ? { ...x, views: (x.views ?? 0) + 1 } : x));
    if (kind === "news") setNews(bump);
    else setMarket(bump);
  }, []);

  const value = useMemo<PortalState>(
    () => ({
      news,
      market,
      publicMarket,
      approveMarketItem: (id) =>
        setMarket((prev) =>
          prev.map((m) => (m.id === id ? { ...m, status: "approved" } : m))
        ),
      countNewsView: (id) => countView("news", id),
      countMarketView: (id) => countView("market", id),
      selectedVillage,
      setSelectedVillage,
      addNews: (item) => setNews((prev) => [item, ...prev]),
      updateNews: (item) =>
        setNews((prev) => prev.map((n) => (n.id === item.id ? item : n))),
      removeNews: (id) => setNews((prev) => prev.filter((n) => n.id !== id)),
      addMarketItem: (item) => setMarket((prev) => [item, ...prev]),
      updateMarketItem: (item) =>
        setMarket((prev) => prev.map((m) => (m.id === item.id ? item : m))),
      removeMarketItem: (id) => setMarket((prev) => prev.filter((m) => m.id !== id)),
      toggleFavorite: (id) =>
        setMarket((prev) =>
          prev.map((m) => (m.id === id ? { ...m, isFavorite: !m.isFavorite } : m))
        ),
      resetContent: () => {
        setNews(ALL_NEWS);
        setMarket(MARKET_ITEMS);
      },
      storageFull,
      isAdmin,
      login,
      logout,
    }),
    [news, market, publicMarket, countView, selectedVillage, storageFull, isAdmin, login, logout]
  );

  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>;
}
