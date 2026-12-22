import { useState } from "react";
import type { PortalPage, VillageFilterValue } from "./types/portal";
import { USEFUL_CONTACTS, VILLAGES } from "./data/mockPortalData";
import { Navbar } from "./components/Navbar/Navbar";
import { Ornament } from "./components/Ornament/Ornament";
import { HomePage } from "./pages/HomePage/HomePage";
import { NewsPage } from "./pages/NewsPage/NewsPage";
import { AboutVillagePage } from "./pages/AboutVillagePage/AboutVillagePage";
import { MarketPage } from "./pages/MarketPage/MarketPage";
import { ContactsPage } from "./pages/ContactsPage/ContactsPage";

const FOOTER_LINKS: { page: PortalPage; label: string }[] = [
  { page: "home", label: "Башкы бет" },
  { page: "about", label: "Айыл тууралуу" },
  { page: "news", label: "Жаңылыктар" },
  { page: "market", label: "Айыл базар" },
  { page: "contacts", label: "Байланыштар" },
];

export function App() {
  const [activePage, setActivePage] = useState<PortalPage>("home");
  const [selectedVillage, setSelectedVillage] = useState<VillageFilterValue>("all");
  const [marketFormOpen, setMarketFormOpen] = useState(false);

  const handleSelectPage = (page: PortalPage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePostAd = () => {
    setMarketFormOpen(true);
    handleSelectPage("market");
  };

  const renderPage = () => {
    switch (activePage) {
      case "news":
        return (
          <NewsPage
            selectedVillage={selectedVillage}
            onSelectVillage={setSelectedVillage}
            onSelectPage={handleSelectPage}
          />
        );
      case "about":
        return (
          <AboutVillagePage
            selectedVillage={selectedVillage}
            onSelectVillage={setSelectedVillage}
            onSelectPage={handleSelectPage}
          />
        );
      case "market":
        return (
          <MarketPage
            selectedVillage={selectedVillage}
            onSelectVillage={setSelectedVillage}
            onSelectPage={handleSelectPage}
            isFormOpen={marketFormOpen}
            onFormOpenChange={setMarketFormOpen}
          />
        );
      case "contacts":
        return <ContactsPage onSelectPage={handleSelectPage} />;
      case "home":
      default:
        return <HomePage onSelectPage={handleSelectPage} />;
    }
  };

  const mainContact = USEFUL_CONTACTS[0];

  return (
    <div className="app-shell">
      <Navbar
        activePage={activePage}
        selectedVillage={selectedVillage}
        onSelectPage={handleSelectPage}
        onSelectVillage={setSelectedVillage}
        onPostAd={handlePostAd}
      />

      <main className="app-main">{renderPage()}</main>

      <footer className="app-footer">
        <Ornament tone="juniper" />
        <div className="wrap app-footer-inner">
          <div>
            <h2>Кан айылы</h2>
            <p>
              {VILLAGES.map((v) => v.name.replace(" айылы", "")).join(", ")}{" "}
              айылдарынын жамааттык порталы. Баткен облусу, Алтын-Бешик аймагы.
            </p>
          </div>
          <div>
            <h3>Бөлүмдөр</h3>
            <ul>
              {FOOTER_LINKS.map((link) => (
                <li key={link.page}>
                  <button
                    type="button"
                    className="app-footer-link"
                    onClick={() => handleSelectPage(link.page)}
                  >
                    {link.label}
                  </button>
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
    </div>
  );
}

export default App;
