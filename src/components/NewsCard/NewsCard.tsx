import { FaEye, FaMapMarkerAlt } from "react-icons/fa";
import type { NewsItem } from "../../types/portal";
import { VILLAGE_LABELS, formatNumber } from "../../data/mockPortalData";
import styles from "./NewsCard.module.css";

interface NewsCardProps {
  item: NewsItem;
  layout?: "row" | "tile";
  onOpen: (item: NewsItem) => void;
}

const CATEGORY_CLASS: Record<NewsItem["category"], string> = {
  Жаңылыктар: styles.catNews,
  Жарыялар: styles.catNotice,
  "Иш-чаралар": styles.catEvent,
};

export function NewsCard({ item, layout = "tile", onOpen }: NewsCardProps) {
  return (
    <article className={`${styles.card} ${layout === "row" ? styles.row : styles.tile}`}>
      <button
        type="button"
        className={styles.imageWrap}
        onClick={() => onOpen(item)}
        tabIndex={-1}
        aria-hidden="true"
      >
        <img src={item.image} alt="" className={styles.image} loading="lazy" />
      </button>

      <div className={styles.body}>
        <div className={styles.topLine}>
          <span className={`${styles.category} ${CATEGORY_CLASS[item.category]}`}>
            {item.category}
          </span>
          <time className={styles.date}>{item.date}</time>
        </div>

        <h3 className={styles.title}>
          <button type="button" onClick={() => onOpen(item)}>
            {item.title}
          </button>
        </h3>
        <p className={styles.excerpt}>{item.excerpt}</p>

        <div className={styles.footer}>
          <span className={styles.meta}>
            {item.village && (
              <span>
                <FaMapMarkerAlt aria-hidden="true" /> {VILLAGE_LABELS[item.village]}
              </span>
            )}
            {item.views !== undefined && (
              <span>
                <FaEye aria-hidden="true" /> {formatNumber(item.views)}
                <span className="visually-hidden"> жолу окулду</span>
              </span>
            )}
          </span>

          <button
            type="button"
            className={styles.more}
            onClick={() => onOpen(item)}
            aria-label={`Толук маалымат: ${item.title}`}
          >
            Толук маалымат
          </button>
        </div>
      </div>
    </article>
  );
}
