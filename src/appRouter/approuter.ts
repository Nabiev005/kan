import { createElement } from "react";
import { createBrowserRouter } from "react-router-dom";
import { PATHS } from "./paths";
import { RequireAdmin } from "./RequireAdmin";
import { SiteLayout } from "../layouts/SiteLayout/SiteLayout";
import { HomePage } from "../pages/HomePage/HomePage";
import { NewsPage } from "../pages/NewsPage/NewsPage";
import { MarketPage } from "../pages/MarketPage/MarketPage";
import { NotFoundPage } from "../pages/NotFoundPage/NotFoundPage";

/*
 * Көп ачылган беттер (башкы, жаңылыктар, базар) дароо жүктөлөт.
 * Калгандары өз кезегинде гана жүктөлөт, ошондо начар интернетте
 * сайт тезирээк ачылат.
 */
export const appRouter = createBrowserRouter([
  {
    path: PATHS.home,
    element: createElement(SiteLayout),
    children: [
      { index: true, element: createElement(HomePage) },
      { path: PATHS.news, element: createElement(NewsPage) },
      { path: PATHS.market, element: createElement(MarketPage) },
      {
        path: PATHS.about,
        lazy: () =>
          import("../pages/AboutVillagePage/AboutVillagePage").then((m) => ({
            Component: m.AboutVillagePage,
          })),
      },
      {
        path: PATHS.contacts,
        lazy: () =>
          import("../pages/ContactsPage/ContactsPage").then((m) => ({ Component: m.ContactsPage })),
      },
      {
        path: PATHS.water,
        lazy: () => import("../pages/WaterPage/WaterPage").then((m) => ({ Component: m.WaterPage })),
      },
      {
        path: PATHS.events,
        lazy: () =>
          import("../pages/EventsPage/EventsPage").then((m) => ({ Component: m.EventsPage })),
      },
      {
        path: PATHS.lostFound,
        lazy: () =>
          import("../pages/LostFoundPage/LostFoundPage").then((m) => ({
            Component: m.LostFoundPage,
          })),
      },
      {
        path: PATHS.services,
        lazy: () =>
          import("../pages/ServicesPage/ServicesPage").then((m) => ({ Component: m.ServicesPage })),
      },
      {
        path: PATHS.requests,
        lazy: () =>
          import("../pages/RequestsPage/RequestsPage").then((m) => ({ Component: m.RequestsPage })),
      },
      {
        path: PATHS.polls,
        lazy: () => import("../pages/PollsPage/PollsPage").then((m) => ({ Component: m.PollsPage })),
      },
      {
        path: PATHS.search,
        lazy: () =>
          import("../pages/SearchPage/SearchPage").then((m) => ({ Component: m.SearchPage })),
      },
      { path: "*", element: createElement(NotFoundPage) },
    ],
  },
  {
    path: PATHS.adminLogin,
    lazy: () =>
      import("../pages/AdminLoginPage/AdminLoginPage").then((m) => ({
        Component: m.AdminLoginPage,
      })),
  },
  {
    path: PATHS.admin,
    lazy: async () => {
      const { AdminLayout } = await import("../layouts/AdminLayout/AdminLayout");
      return { element: createElement(RequireAdmin, null, createElement(AdminLayout)) };
    },
    children: [
      {
        index: true,
        lazy: () =>
          import("../pages/AdminPage/AdminPage").then((m) => ({ Component: m.AdminPage })),
      },
    ],
  },
]);
