import { useEffect } from "react";
import { FaEye, FaMapMarkerAlt } from "react-icons/fa";
import type { NewsItem } from "../../types/portal";
import { VILLAGE_LABELS, formatNumber } from "../../data/mockPortalData";
import { usePortal } from "../../store/portalContext";
import { PATHS } from "../../appRouter/paths";
import { Modal } from "../Modal/Modal";
import { ShareButton } from "../ShareButton/ShareButton";
import styles from "./NewsDetail.module.css";

interface NewsDetailProps {
  item: NewsItem;
  onClose: () => void;
}

export function NewsDetail({ item, onClose }: NewsDetailProps) {
  const { countNewsView } = usePortal();

  useEffect(() => {
    countNewsView(item.id);
  }, [countNewsView, item.id]);

  return (
    <Modal
      title={item.category}
      onClose={onClose}
      footer={
        <div className={styles.footer}>
          <ShareButton
            text={`${item.title}\n\n${item.excerpt}`}
            path={`${PATHS.news}?open=${item.id}`}
          />
          <button type="button" className={styles.close} onClick={onClose}>
            Жабуу
          </button>
        </div>
      }
    >
      <figure className={styles.figure}>
        <img src={item.image} alt="" className={styles.image} decoding="async" />
        {item.imageCredit && (
          <figcaption className={styles.credit}>{item.imageCredit}</figcaption>
        )}
      </figure>

      <article className={styles.article}>
        <p className={styles.meta}>
          <time>{item.date}</time>
          {item.village && (
            <span>
              <FaMapMarkerAlt aria-hidden="true" /> {VILLAGE_LABELS[item.village]}
            </span>
          )}
          {item.views !== undefined && (
            <span>
              <FaEye aria-hidden="true" /> {formatNumber(item.views)} жолу окулду
            </span>
          )}
        </p>

        <h2 className={styles.title}>{item.title}</h2>

        {item.body.map((paragraph, i) => (
          <p key={i} className={styles.paragraph}>
            {paragraph}
          </p>
        ))}

        {item.author && <p className={styles.author}>{item.author}</p>}
      </article>
    </Modal>
  );
}
