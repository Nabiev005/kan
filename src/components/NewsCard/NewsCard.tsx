import { useState } from "react";
import { FaEye, FaMapMarkerAlt } from "react-icons/fa";
import type { NewsItem } from "../../types/portal";
import { VILLAGE_LABELS, formatNumber } from "../../data/mockPortalData";
import styles from "./NewsCard.module.css";

interface NewsCardProps {
  item: NewsItem;
  layout?: "row" | "tile";
}

const CATEGORY_CLASS: Record<NewsItem["category"], string> = {
  Жаңылыктар: styles.catNews,
  Жарыялар: styles.catNotice,
  "Иш-чаралар": styles.catEvent,
};

export function NewsCard({ item, layout = "tile" }: NewsCardProps) {
  const [expanded, setExpanded] = useState(false);
  const contentId = `${item.id}-content`;

  return (
    <article className={`${styles.card} ${layout === "row" ? styles.row : styles.tile}`}>
      <div className={styles.imageWrap}>
        <img src={item.image} alt="" className={styles.image} loading="lazy" />
      </div>

      <div className={styles.body}>
        <div className={styles.topLine}>
          <span className={`${styles.category} ${CATEGORY_CLASS[item.category]}`}>
            {item.category}
          </span>
          <time className={styles.date}>{item.date}</time>
        </div>

        <h3 className={styles.title}>{item.title}</h3>
        <p className={styles.excerpt}>{item.excerpt}</p>

        {expanded && item.content && (
          <p id={contentId} className={styles.content}>
            {item.content}
          </p>
        )}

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

          {item.content && (
            <button
              type="button"
              className={styles.more}
              aria-expanded={expanded}
              aria-controls={contentId}
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded ? "Жыйноо" : "Толук окуу"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
