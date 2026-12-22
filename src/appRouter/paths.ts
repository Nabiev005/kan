import type { PortalPage } from "../types/portal";

export const PATHS = {
  home: "/",
  news: "/news",
  about: "/about",
  market: "/market",
  contacts: "/contacts",
  adminLogin: "/admin/login",
  admin: "/admin",
} as const;

export const PAGE_PATHS: Record<PortalPage, string> = {
  home: PATHS.home,
  news: PATHS.news,
  about: PATHS.about,
  market: PATHS.market,
  contacts: PATHS.contacts,
};
