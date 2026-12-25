import { Link, Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import { USEFUL_CONTACTS, VILLAGES } from "../../data/mockPortalData";
import { LIFE_LINKS, PAGE_PATHS, PATHS } from "../../appRouter/paths";
import { InstallApp, OfflineBanner } from "../../components/InstallApp/InstallApp";
import { Navbar } from "../../components/Navbar/Navbar";
import { Ornament } from "../../components/Ornament/Ornament";

const FOOTER_LINKS = [
  { to: PATHS.home, label: "Башкы бет" },
  { to: PATHS.about, label: "Айыл тууралуу" },
  { to: PATHS.news, label: "Жаңылыктар" },
  { to: PATHS.market, label: "Айыл базар" },
  { to: PATHS.contacts, label: "Байланыштар" },
];

export function SiteLayout() {
  const { pathname } = useLocation();
  const mainContact = USEFUL_CONTACTS[0];

  return (
    <div className="app-shell">
      <OfflineBanner />
      <Navbar />

      <main className="app-main">
        {/* key ар бир бетте жаңыланат, ошондо бет ачылганда анимация кайра ойнойт */}
        <div key={pathname} className="page-enter">
          <Outlet />
        </div>
      </main>

      <footer className="app-footer">
        <Ornament tone="juniper" />
        <div className="wrap app-footer-inner">
          <div>
            <h2>Кан айылы</h2>
            <p>
              {VILLAGES.map((v) => v.name.replace(" айылы", "")).join(", ")}{" "}
              айылдарынын жамааттык порталы. Баткен облусу, Алтын-Бешик аймагы.
            </p>
            <InstallApp />
          </div>
          <div>
            <h3>Бөлүмдөр</h3>
            <ul>
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="app-footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Айыл турмушу</h3>
            <ul>
              {LIFE_LINKS.map((link) => (
                <li key={link.page}>
                  <Link to={PAGE_PATHS[link.page]} className="app-footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {mainContact && (
            <div>
              <h3>{mainContact.label}</h3>
              <ul>
                <li>
                  <a href={`tel:${mainContact.phone.replace(/\s+/g, "")}`}>
                    {mainContact.phone}
                  </a>
                </li>
                {mainContact.hours && <li>{mainContact.hours}</li>}
              </ul>
            </div>
          )}
        </div>
        <div className="wrap app-footer-bottom">
          <span>© 2026 Кан айыл өкмөтү</span>
          <span>Сүрөттөр: time.kg, Wikimedia Commons (CC BY-SA), Unsplash</span>
        </div>
      </footer>

      <ScrollRestoration />
    </div>
  );
}
