import { useState } from "react";
import type { PortalPage, VillageSlug } from "./types/portal";
import { USEFUL_CONTACTS } from "./data/mockPortalData";
import { Navbar } from "./components/Navbar/Navbar";
import { AboutVillagePage } from "./pages/AboutVillagePage/AboutVillagePage";
import { MarketPage } from "./pages/MarketPage/MarketPage";

export function App() {
  const [activePage, setActivePage] = useState<PortalPage>("about");
  const [selectedVillage, setSelectedVillage] = useState<VillageSlug | "all">(
    "all"
  );

  const handleSelectPage = (page: PortalPage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    switch (activePage) {
      case "market":
        return (
          <MarketPage
            selectedVillage={selectedVillage}
            onSelectVillage={setSelectedVillage}
          />
        );
      case "about":
      case "home":
      case "news":
      default:
        return (
          <AboutVillagePage
            selectedVillage={selectedVillage}
            onSelectVillage={setSelectedVillage}
          />
        );
    }
  };

  return (
    <div className="app-shell">
      <Navbar
        activePage={activePage}
        selectedVillage={selectedVillage}
        onSelectPage={handleSelectPage}
        onSelectVillage={setSelectedVillage}
      />

      <main className="app-main">{renderPage()}</main>

      <footer className="app-footer">
        <div className="app-footer-inner">
          <div>
            <strong>Кан айылы / Smart Village</strong> — Кан, Сары-Талаа жана
            Тунук-Суу айылдары
          </div>
          <div className="app-footer-contacts">
            <span>Байланыш: {USEFUL_CONTACTS[0]?.phone}</span>
            <span>•</span>
            <span>© 2026 Кан айылы</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;