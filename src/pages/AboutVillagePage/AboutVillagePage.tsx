import { useState } from "react";
import type { IconType } from "react-icons";
import { FaHome, FaMountain, FaRoad, FaUsers } from "react-icons/fa";
import { usePortal } from "../../store/portalContext";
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
import { usePageTitle } from "../../utils/usePageTitle";

type AboutTab =
  | "history"
  | "geography"
  | "people"
  | "landmarks"
  | "gallery";

const TABS: { id: AboutTab; label: string }[] = [
  { id: "history", label: "Тарыхы" },
  { id: "geography", label: "Географиясы" },
  { id: "people", label: "Эли" },
  { id: "landmarks", label: "Көрүнүктүү жерлер" },
  { id: "gallery", label: "Галерея" },
];

const ALL_VILLAGES_HAVE_STATS = VILLAGES.every((v) => v.stats?.population !== undefined);

/** "Бардык айылдар" тандалганда: үч айылдын маалыматтарынын жыйындысы */
function allStatRows(): { Icon: IconType; value: string; label: string }[] {
  if (!ALL_VILLAGES_HAVE_STATS) {
    return [
      { Icon: FaUsers, value: formatNumber(VILLAGE_STATS.population), label: "Эл саны" },
      { Icon: FaHome, value: formatNumber(VILLAGE_STATS.households), label: "Түтүн (үй-бүлө)" },
      { Icon: FaMountain, value: VILLAGE_STATS.elevation, label: "Деңиз деңгээлинен бийиктиги" },
    ];
  }
  const total = VILLAGES.reduce((n, v) => n + (v.stats?.population ?? 0), 0);
  const year = VILLAGES[0].stats?.populationYear;
  const heights = VILLAGES.map((v) => Number((v.stats?.elevation ?? "").replace(/\D/g, ""))).filter(
    (h) => h > 0
  );
  const rows: { Icon: IconType; value: string; label: string }[] = [
    {
      Icon: FaUsers,
      value: formatNumber(total),
      label: `Үч айылдын калкы${year ? ` (${year}-жыл)` : ""}`,
    },
    { Icon: FaHome, value: String(VILLAGES.length), label: "Айыл" },
  ];
  if (heights.length > 0) {
    rows.push({
      Icon: FaMountain,
      value: `${formatNumber(Math.min(...heights))}–${formatNumber(Math.max(...heights))} м`,
      label: "Деңиз деңгээлинен бийиктиги",
    });
  }
  return rows;
}

export function AboutVillagePage() {
  usePageTitle("Айыл тууралуу");
  const { selectedVillage, setSelectedVillage: onSelectVillage } = usePortal();
  const [activeTab, setActiveTab] = useState<AboutTab>("history");

  const activeVillageInfo =
    selectedVillage === "all"
      ? VILLAGES[0]
      : VILLAGES.find((v) => v.slug === selectedVillage) ?? VILLAGES[0];

  // Айыл тандалып, анын өз тексти болсо ошол көрсөтүлөт
  const own = selectedVillage === "all" ? undefined : activeVillageInfo;
  const ownStats = own?.stats;
  const sourceNote = own?.source ? (
    <p className={styles.source}>Булак: {own.source}</p>
  ) : null;
  const paragraphs = (list: string[]) =>
    list.map((text, i) => (
      <p key={i} className={styles.paragraph}>
        {text}
      </p>
    ));

  const statRows: { Icon: IconType; value: string; label: string }[] = ownStats
    ? [
        ownStats.population !== undefined && {
          Icon: FaUsers,
          value: formatNumber(ownStats.population),
          label: `Эл саны${ownStats.populationYear ? ` (${ownStats.populationYear}-жыл)` : ""}`,
        },
        ownStats.elevation && {
          Icon: FaMountain,
          value: ownStats.elevation,
          label: "Деңиз деңгээлинен бийиктиги",
        },
        ownStats.distanceToCity && {
          Icon: FaRoad,
          value: ownStats.distanceToCity,
          label: "Баткен шаарына чейин",
        },
      ].filter((r): r is { Icon: IconType; value: string; label: string } => Boolean(r))
    : allStatRows();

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
            {own?.history ? (
              <>
                {paragraphs(own.history)}
                {sourceNote}
              </>
            ) : (
              <>
                <p className={styles.paragraph}>{VILLAGE_HISTORY_TEXT}</p>
                <p className={styles.paragraph}>
                  {activeVillageInfo.description} Бул аймак Кан, Сары-Талаа жана
                  Тунук-Суу тургундарынын эмгеги, мектеп-билим берүү салттары жана
                  бири-бирине болгон колдоосу менен өнүгүп келет.
                </p>
              </>
            )}
            <div className={styles.photoBox}>
              <img
                src={VILLAGE_GALLERY[0].image}
                alt={VILLAGE_GALLERY[0].title}
                className={styles.photo}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        );

      case "geography":
        return (
          <div className={styles.articleCard}>
            <h2 className={styles.articleTitle}>Географиясы жана жайгашуусу</h2>
            {own?.geography ? (
              <>
                {paragraphs(own.geography)}
                {sourceNote}
              </>
            ) : (
              <>
                <p className={styles.paragraph}>{VILLAGE_GEOGRAPHY_TEXT}</p>
                <p className={styles.paragraph}>
                  Кан, Сары-Талаа жана Тунук-Суу айылдары бири-бирине жакын
                  жайгашып, чарбалык, коомдук жана транспорттук жактан тыгыз
                  байланышта.
                </p>
              </>
            )}
            <div className={styles.photoBox}>
              <img
                src={VILLAGE_GALLERY[1].image}
                alt={VILLAGE_GALLERY[1].title}
                className={styles.photo}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        );

      case "people":
        return (
          <div className={styles.articleCard}>
            <h2 className={styles.articleTitle}>Эли жана жамаат</h2>
            {own?.people ? (
              <>
                {paragraphs(own.people)}
                {sourceNote}
              </>
            ) : (
              <>
                <p className={styles.paragraph}>
                  Аймактын эли эмгекчилдиги, меймандостугу, салт-санаага болгон
                  урматы жана жаштарды колдоо демилгелери менен айырмаланат.
                </p>
                <p className={styles.paragraph}>
                  Айыл тургундары дыйканчылык, багбанчылык, мал чарбачылык, билим
                  берүү жана ишкердик тармактарында жигердүү эмгектенишет.
                </p>
              </>
            )}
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
                loading="lazy"
                decoding="async"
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
                    loading="lazy"
                    decoding="async"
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
          <div className={styles.contentCol}>
            <div key={`${activeTab}-${selectedVillage}`} className={styles.tabPanel}>
              {renderTabContent()}
            </div>
          </div>

          <aside className={styles.sideCol} aria-label="Айылдын көрсөткүчтөрү">
            <div className={styles.statsCard}>
              <h2 className={styles.statsHeading}>Сандар менен</h2>

              {statRows.map(({ Icon, value, label }) => (
                <div key={label} className={styles.statItem}>
                  <span className={styles.statIcon} aria-hidden="true">
                    <Icon />
                  </span>
                  <div>
                    <div className={styles.statValue}>{value}</div>
                    <div className={styles.statLabel}>{label}</div>
                  </div>
                </div>
              ))}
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