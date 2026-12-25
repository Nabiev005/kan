import type { PortalPage } from "../types/portal";

export const PATHS = {
  home: "/",
  news: "/news",
  about: "/about",
  market: "/market",
  contacts: "/contacts",
  water: "/water",
  events: "/events",
  lostFound: "/lost-found",
  services: "/services",
  requests: "/requests",
  polls: "/polls",
  search: "/search",
  adminLogin: "/admin/login",
  admin: "/admin",
} as const;

export const PAGE_PATHS: Record<PortalPage, string> = {
  home: PATHS.home,
  news: PATHS.news,
  about: PATHS.about,
  market: PATHS.market,
  contacts: PATHS.contacts,
  water: PATHS.water,
  events: PATHS.events,
  lostFound: PATHS.lostFound,
  services: PATHS.services,
  requests: PATHS.requests,
  polls: PATHS.polls,
  search: PATHS.search,
};

/** Навбардагы "Айыл турмушу" менюсу жана башкы беттеги шилтемелер */
export const LIFE_LINKS: { page: PortalPage; label: string; hint: string }[] = [
  { page: "water", label: "Суу кезеги жана өчүрүүлөр", hint: "Сугат жадыбалы, жарык жана суу" },
  { page: "events", label: "Иш-чаралар календары", hint: "Жыйын, ашар, мелдеш" },
  { page: "lostFound", label: "Жоголгон жана табылган", hint: "Мал, документ, буюм" },
  { page: "services", label: "Усталар жана кызматтар", hint: "Тракторист, электрик, такси" },
  { page: "requests", label: "Айыл өкмөтүнө арыз", hint: "Көйгөйдү жазып, абалын көрүңүз" },
  { page: "polls", label: "Сурамжылоо", hint: "Айылдын чечимине добуш бериңиз" },
];
