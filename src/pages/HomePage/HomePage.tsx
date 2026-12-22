import { useState } from "react";
import type { MarketItem, NewsItem, PortalPage } from "../../types/portal";
import Kan from "../../assets/images/kan.png";
import {
  ALL_NEWS,
  LATEST_NEWS,
  MARKET_ITEMS,
  USEFUL_CONTACTS,
} from "../../data/mockPortalData";
import { HeroBanner } from "../../components/HeroBanner/HeroBanner";
import { CategoryBar } from "../../components/CategoryBar/CategoryBar";
import { NewsCard } from "../../components/NewsCard/NewsCard";
import { UsefulContacts } from "../../components/UsefulContacts/UsefulContacts";
import { MarketCard } from "../../components/MarketCard/MarketCard";
import { NewsDetail } from "../../components/NewsDetail/NewsDetail";
import { MarketDetail } from "../../components/MarketDetail/MarketDetail";
import styles from "./HomePage.module.css";

interface HomePageProps {
  onSelectPage: (page: PortalPage) => void;
}

export function HomePage({ onSelectPage }: HomePageProps) {
  const latestAnnouncement = ALL_NEWS.find((n) => n.category === "Жарыялар");
  const [openNews, setOpenNews] = useState<NewsItem | null>(null);
  const [openItem, setOpenItem] = useState<MarketItem | null>(null);

  return (
    <div>
      <HeroBanner
        image={Kan}
        announcement={latestAnnouncement}
        onAboutClick={() => onSelectPage("about")}
        onMarketClick={() => onSelectPage("market")}
        onAnnouncementClick={() => latestAnnouncement && setOpenNews(latestAnnouncement)}
      />

      <CategoryBar onSelectPage={onSelectPage} />

      <div className={`wrap ${styles.mainGrid}`}>
        <section aria-labelledby="latest-news-title">
          <div className={styles.sectionHead}>
            <h2 id="latest-news-title">Айылда эмне жаңылык?</h2>
            <button
              type="button"
              className={styles.textLink}
              onClick={() => onSelectPage("news")}
            >
              Бардык жаңылыктар
            </button>
          </div>
          <div className={styles.newsList}>
            {LATEST_NEWS.map((item) => (
              <NewsCard key={item.id} item={item} layout="row" onOpen={setOpenNews} />
            ))}
          </div>
        </section>

        <UsefulContacts
          contacts={USEFUL_CONTACTS.slice(0, 3)}
          onAllContactsClick={() => onSelectPage("contacts")}
        />
      </div>

      <section className={`wrap ${styles.market}`} aria-labelledby="market-title">
        <div className={styles.sectionHead}>
          <div>
            <h2 id="market-title">Айыл базардагы жаңы жарнамалар</h2>
            <p className={styles.sectionIntro}>
              Коңшулар сатып жаткан мал, түшүм жана кызматтар.
            </p>
          </div>
          <button
            type="button"
            className={styles.textLink}
            onClick={() => onSelectPage("market")}
          >
            Базарга өтүү
          </button>
        </div>
        <div className={styles.marketGrid}>
          {MARKET_ITEMS.slice(0, 4).map((item) => (
            <MarketCard key={item.id} item={item} onOpen={setOpenItem} />
          ))}
        </div>
      </section>

      {openNews && <NewsDetail item={openNews} onClose={() => setOpenNews(null)} />}
      {openItem && <MarketDetail item={openItem} onClose={() => setOpenItem(null)} />}
    </div>
  );
}
