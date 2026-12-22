import { FaEye, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import type { NewsItem } from "../../types/portal";
import { VILLAGE_LABELS, formatNumber } from "../../data/mockPortalData";
import { Modal } from "../Modal/Modal";
import styles from "./NewsDetail.module.css";

interface NewsDetailProps {
  item: NewsItem;
  onClose: () => void;
}

export function NewsDetail({ item, onClose }: NewsDetailProps) {
  const shareText = encodeURIComponent(`${item.title}\n\n${item.excerpt}`);

  return (
    <Modal
      title={item.category}
      onClose={onClose}
      footer={
        <div className={styles.footer}>
          <a
            className={styles.share}
            href={`https://wa.me/?text=${shareText}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp aria-hidden="true" />
            <span>WhatsApp'ка бөлүшүү</span>
          </a>
          <button type="button" className={styles.close} onClick={onClose}>
            Жабуу
          </button>
        </div>
      }
    >
      <figure className={styles.figure}>
        <img src={item.image} alt="" className={styles.image} />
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
