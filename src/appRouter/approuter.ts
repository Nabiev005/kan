import { createElement } from "react";
import { createBrowserRouter } from "react-router-dom";
import { PATHS } from "./paths";
import { RequireAdmin } from "./RequireAdmin";
import { SiteLayout } from "../layouts/SiteLayout/SiteLayout";
import { AdminLayout } from "../layouts/AdminLayout/AdminLayout";
import { HomePage } from "../pages/HomePage/HomePage";
import { NewsPage } from "../pages/NewsPage/NewsPage";
import { AboutVillagePage } from "../pages/AboutVillagePage/AboutVillagePage";
import { MarketPage } from "../pages/MarketPage/MarketPage";
import { ContactsPage } from "../pages/ContactsPage/ContactsPage";
import { AdminLoginPage } from "../pages/AdminLoginPage/AdminLoginPage";
import { AdminPage } from "../pages/AdminPage/AdminPage";
import { NotFoundPage } from "../pages/NotFoundPage/NotFoundPage";

export const appRouter = createBrowserRouter([
  {
    path: PATHS.home,
    element: createElement(SiteLayout),
    children: [
      { index: true, element: createElement(HomePage) },
      { path: PATHS.news, element: createElement(NewsPage) },
      { path: PATHS.about, element: createElement(AboutVillagePage) },
      { path: PATHS.market, element: createElement(MarketPage) },
      { path: PATHS.contacts, element: createElement(ContactsPage) },
      { path: "*", element: createElement(NotFoundPage) },
    ],
  },
  { path: PATHS.adminLogin, element: createElement(AdminLoginPage) },
  {
    path: PATHS.admin,
    element: createElement(RequireAdmin, null, createElement(AdminLayout)),
    children: [{ index: true, element: createElement(AdminPage) }],
  },
]);
