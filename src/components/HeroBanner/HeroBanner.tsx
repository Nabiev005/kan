import { FaBullhorn } from "react-icons/fa";
import type { NewsItem } from "../../types/portal";
import { VILLAGE_LABELS } from "../../data/mockPortalData";
import { Ornament } from "../Ornament/Ornament";
import styles from "./HeroBanner.module.css";

interface HeroBannerProps {
  image: string;
  announcement?: NewsItem;
  onAboutClick: () => void;
  onMarketClick: () => void;
  onAnnouncementClick?: () => void;
}

export function HeroBanner({
  image,
  announcement,
  onAboutClick,
  onMarketClick,
  onAnnouncementClick,
}: HeroBannerProps) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.photo}>
        <div
          className={styles.zoom}
          style={{ backgroundImage: `url(${image})` }}
          aria-hidden="true"
        />
        <div className={`wrap ${styles.inner}`}>
          <div className={styles.copy}>
            <p className={styles.place}>
              Баткен району, Алтын-Бешик айыл аймагы
            </p>
            <h1 id="hero-title" className={styles.title}>
              Кан айылына кош келиңиз
            </h1>
            <p className={styles.subtitle}>
              Айылдын жаңылыктары, жарыялары, базары жана керектүү телефондор
              бир жерде.
            </p>
            <div className={styles.ctaRow}>
              <button
                type="button"
                className={styles.ctaPrimary}
                onClick={onMarketClick}
              >
                Айыл базарды ачуу
              </button>
              <button
                type="button"
                className={styles.ctaGhost}
                onClick={onAboutClick}
              >
                Айыл тууралуу
              </button>
            </div>
          </div>

          {announcement && (
            <button
              type="button"
              className={styles.notice}
              onClick={onAnnouncementClick}
            >
              <span className={styles.noticeHead}>
                <FaBullhorn aria-hidden="true" />
                <span>Акыркы жарыя</span>
              </span>
              <span className={styles.noticeTitle}>{announcement.title}</span>
              <span className={styles.noticeMeta}>
                {announcement.date}
                {announcement.village
                  ? `, ${VILLAGE_LABELS[announcement.village]}`
                  : ""}
              </span>
            </button>
          )}
        </div>
      </div>
      <Ornament tone="juniper" />
    </section>
  );
}
