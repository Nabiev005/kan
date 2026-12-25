import { useState } from "react";
import type { MarketItem, NewsItem } from "../../types/portal";
import Kan from "../../assets/images/kan.png";
import { USEFUL_CONTACTS } from "../../data/mockPortalData";
import { usePortal } from "../../store/portalContext";
import { usePageNav } from "../../appRouter/usePageNav";
import { Reveal } from "../../components/Reveal/Reveal";
import { HeroBanner } from "../../components/HeroBanner/HeroBanner";
import { CategoryBar } from "../../components/CategoryBar/CategoryBar";
import { NewsCard } from "../../components/NewsCard/NewsCard";
import { UsefulContacts } from "../../components/UsefulContacts/UsefulContacts";
import { MarketCard } from "../../components/MarketCard/MarketCard";
import { NewsDetail } from "../../components/NewsDetail/NewsDetail";
import { MarketDetail } from "../../components/MarketDetail/MarketDetail";
import { OutageBar } from "../../components/OutageBar/OutageBar";
import { usePageTitle } from "../../utils/usePageTitle";
import { TodayStrip } from "./TodayStrip";
import styles from "./HomePage.module.css";

export function HomePage() {
  const { news, publicMarket: market } = usePortal();
  const onSelectPage = usePageNav();
  const latestAnnouncement = news.find((n) => n.category === "Жарыялар");
  const [openNews, setOpenNews] = useState<NewsItem | null>(null);
  const [openItem, setOpenItem] = useState<MarketItem | null>(null);
  usePageTitle();

  return (
    <div>
      <OutageBar />
      <HeroBanner
        image={Kan}
        announcement={latestAnnouncement}
        onAboutClick={() => onSelectPage("about")}
        onMarketClick={() => onSelectPage("market")}
        onAnnouncementClick={() => latestAnnouncement && setOpenNews(latestAnnouncement)}
      />

      <CategoryBar onSelectPage={onSelectPage} />

      <TodayStrip />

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
          <Reveal stagger className={styles.newsList}>
            {news.slice(0, 3).map((item) => (
              <NewsCard key={item.id} item={item} layout="row" onOpen={setOpenNews} />
            ))}
          </Reveal>
        </section>

        <Reveal>
          <UsefulContacts
            contacts={USEFUL_CONTACTS.slice(0, 3)}
            onAllContactsClick={() => onSelectPage("contacts")}
          />
        </Reveal>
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
        <Reveal stagger className={styles.marketGrid}>
          {market.slice(0, 4).map((item) => (
            <MarketCard key={item.id} item={item} onOpen={setOpenItem} />
          ))}
        </Reveal>
      </section>

      {openNews && <NewsDetail item={openNews} onClose={() => setOpenNews(null)} />}
      {openItem && <MarketDetail item={openItem} onClose={() => setOpenItem(null)} />}
    </div>
  );
}
