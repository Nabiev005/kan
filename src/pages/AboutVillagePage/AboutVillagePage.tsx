import { useState } from "react";
import { FaHome, FaMountain, FaUsers } from "react-icons/fa";
import type { PortalPage, VillageFilterValue } from "../../types/portal";
import {
  VILLAGES,
  VILLAGE_GALLERY,
  VILLAGE_GEOGRAPHY_TEXT,
  VILLAGE_HISTORY_TEXT,
  VILLAGE_LABELS,
  VILLAGE_STATS,
  formatNumber,
} from "../../data/mockPortalData";
import { PageHeader } from "../../components/PageHeader/PageHeader";
import { VillageFilter } from "../../components/VillageFilter/VillageFilter";
import styles from "./AboutVillagePage.module.css";

type AboutTab =
  | "history"
  | "geography"
  | "people"
  | "landmarks"
  | "gallery";

interface AboutVillagePageProps {
  selectedVillage: VillageFilterValue;
  onSelectVillage: (village: VillageFilterValue) => void;
  onSelectPage: (page: PortalPage) => void;
}

const TABS: { id: AboutTab; label: string }[] = [
  { id: "history", label: "Тарыхы" },
  { id: "geography", label: "Географиясы" },
  { id: "people", label: "Эли" },
  { id: "landmarks", label: "Көрүнүктүү жерлер" },
  { id: "gallery", label: "Галерея" },
];

export function AboutVillagePage({
  selectedVillage,
  onSelectVillage,
  onSelectPage,
}: AboutVillagePageProps) {
  const [activeTab, setActiveTab] = useState<AboutTab>("history");

  const activeVillageInfo =
    selectedVillage === "all"
      ? VILLAGES[0]
      : VILLAGES.find((v) => v.slug === selectedVillage) ?? VILLAGES[0];

  const headingText =
    selectedVillage === "all"
      ? "Айылдардын тарыхы"
      : `${VILLAGE_LABELS[selectedVillage]}: тарыхы`;

  const renderTabContent = () => {
    switch (activeTab) {
      case "history":
        return (
          <div className={styles.articleCard}>
            <h2 className={styles.articleTitle}>{headingText}</h2>
            <p className={styles.paragraph}>{VILLAGE_HISTORY_TEXT}</p>
            <p className={styles.paragraph}>
              {activeVillageInfo.description} Бул аймак Кан, Сары-Талаа жана
              Тунук-Суу тургундарынын эмгеги, мектеп-билим берүү салттары жана
              бири-бирине болгон колдоосу менен өнүгүп келет.
            </p>
            <div className={styles.photoBox}>
              <img
                src={VILLAGE_GALLERY[0].image}
                alt={VILLAGE_GALLERY[0].title}
                className={styles.photo}
              />
            </div>
          </div>
        );

      case "geography":
        return (
          <div className={styles.articleCard}>
            <h2 className={styles.articleTitle}>Географиясы жана жайгашуусу</h2>
            <p className={styles.paragraph}>{VILLAGE_GEOGRAPHY_TEXT}</p>
            <p className={styles.paragraph}>
              Кан, Сары-Талаа жана Тунук-Суу айылдары бири-бирине жакын
              жайгашып, чарбалык, коомдук жана транспорттук жактан тыгыз
              байланышта.
            </p>
            <div className={styles.photoBox}>
              <img
                src={VILLAGE_GALLERY[1].image}
                alt={VILLAGE_GALLERY[1].title}
                className={styles.photo}
              />
            </div>
          </div>
        );

      case "people":
        return (
          <div className={styles.articleCard}>
            <h2 className={styles.articleTitle}>Эли жана жамаат</h2>
            <p className={styles.paragraph}>
              Аймактын эли эмгекчилдиги, меймандостугу, салт-санаага болгон
              урматы жана жаштарды колдоо демилгелери менен айырмаланат.
            </p>
            <p className={styles.paragraph}>
              Айыл тургундары дыйканчылык, багбанчылык, мал чарбачылык, билим
              берүү жана ишкердик тармактарында жигердүү эмгектенишет.
            </p>
          </div>
        );

      case "landmarks":
        return (
          <div className={styles.articleCard}>
            <h2 className={styles.articleTitle}>
              Көркөм жана маанилүү жерлер
            </h2>
            <p className={styles.paragraph}>
              Айылдын айланасындагы тоо этектери, сугат булактары, мектеп
              аянтчалары жана тургундар сүйүп эс алган жайлар жергиликтүү
              өзгөчөлүктү түзөт.
            </p>
            <div className={styles.photoBox}>
              <img
                src={VILLAGE_GALLERY[2].image}
                alt={VILLAGE_GALLERY[2].title}
                className={styles.photo}
              />
            </div>
          </div>
        );

      case "gallery":
        return (
          <div className={styles.articleCard}>
            <h2 className={styles.articleTitle}>Айыл галереясы</h2>
            <div className={styles.galleryGrid}>
              {VILLAGE_GALLERY.map((item) => (
                <figure key={item.id} className={styles.galleryItem}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className={styles.galleryImg}
                  />
                  <figcaption className={styles.galleryCaption}>
                    {item.title}
                    {item.imageCredit && (
                      <span className={styles.galleryCredit}>{item.imageCredit}</span>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div className={styles.page}>
      <PageHeader
        title={selectedVillage === "all" ? "Айыл тууралуу" : activeVillageInfo.name}
        intro={
          selectedVillage === "all"
            ? "Кан, Сары-Талаа жана Тунук-Суу: тарыхы, жери, эли жана көрүнүктүү жерлери."
            : activeVillageInfo.description
        }
        image={VILLAGE_GALLERY[0].image}
        onGoHome={onSelectPage}
      />

      <div className={styles.container}>
        <div className={styles.topControls}>
          <div className={styles.tabsBar} role="tablist" aria-label="Бөлүмдөр">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`${styles.tabBtn} ${activeTab === tab.id ? styles.tabActive : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <VillageFilter value={selectedVillage} onChange={onSelectVillage} />
        </div>

        <div className={styles.mainGrid}>
          <div className={styles.contentCol}>{renderTabContent()}</div>

          <aside className={styles.sideCol} aria-label="Айылдын көрсөткүчтөрү">
            <div className={styles.statsCard}>
              <h2 className={styles.statsHeading}>Сандар менен</h2>

              <div className={styles.statItem}>
                <span className={styles.statIcon} aria-hidden="true">
                  <FaUsers />
                </span>
                <div>
                  <div className={styles.statValue}>
                    {formatNumber(VILLAGE_STATS.population)}
                  </div>
                  <div className={styles.statLabel}>Эл саны</div>
                </div>
              </div>

              <div className={styles.statItem}>
                <span className={styles.statIcon} aria-hidden="true">
                  <FaHome />
                </span>
                <div>
                  <div className={styles.statValue}>
                    {formatNumber(VILLAGE_STATS.households)}
                  </div>
                  <div className={styles.statLabel}>Түтүн (үй-бүлө)</div>
                </div>
              </div>

              <div className={styles.statItem}>
                <span className={styles.statIcon} aria-hidden="true">
                  <FaMountain />
                </span>
                <div>
                  <div className={styles.statValue}>
                    {VILLAGE_STATS.elevation}
                  </div>
                  <div className={styles.statLabel}>Деңиз деңгээлинен бийиктиги</div>
                </div>
              </div>
            </div>

            <blockquote className={styles.quoteCard}>
              <p className={styles.quoteText}>{VILLAGE_STATS.quote}</p>
              {VILLAGE_STATS.quoteAuthor && (
                <footer className={styles.quoteAuthor}>
                  {VILLAGE_STATS.quoteAuthor}
                </footer>
              )}
            </blockquote>
          </aside>
        </div>
      </div>
    </div>
  );
}