import { FaHeart, FaMapMarkerAlt, FaPhoneAlt, FaRegHeart, FaWhatsapp } from "react-icons/fa";
import type { MarketItem } from "../../types/portal";
import { VILLAGE_LABELS } from "../../data/mockPortalData";
import styles from "./MarketCard.module.css";

interface MarketCardProps {
  item: MarketItem;
  onToggleFavorite?: (id: string) => void;
  compact?: boolean;
}

export function MarketCard({ item, onToggleFavorite, compact = false }: MarketCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={item.image} alt={item.title} className={styles.image} loading="lazy" />
        <span className={styles.category}>{item.category}</span>
        {onToggleFavorite && (
          <button
            type="button"
            className={`${styles.favBtn} ${item.isFavorite ? styles.favActive : ""}`}
            aria-label={item.isFavorite ? "Тандалгандардан алып салуу" : "Тандалгандарга кошуу"}
            aria-pressed={Boolean(item.isFavorite)}
            onClick={() => onToggleFavorite(item.id)}
          >
            {item.isFavorite ? <FaHeart aria-hidden="true" /> : <FaRegHeart aria-hidden="true" />}
          </button>
        )}
      </div>

      <div className={styles.body}>
        <p className={styles.price}>{item.price}</p>
        <h3 className={styles.title}>{item.title}</h3>
        {!compact && item.description && <p className={styles.desc}>{item.description}</p>}

        <div className={styles.meta}>
          <span className={styles.village}>
            <FaMapMarkerAlt aria-hidden="true" />
            <span>{VILLAGE_LABELS[item.village]}</span>
          </span>
          <span>{item.date}</span>
        </div>

        {!compact && (item.phone || item.whatsapp) && (
          <div className={styles.contactRow}>
            {item.phone && (
              <a className={styles.callBtn} href={`tel:${item.phone}`}>
                <FaPhoneAlt aria-hidden="true" />
                <span>Чалуу</span>
              </a>
            )}
            {item.whatsapp && (
              <a
                className={styles.waBtn}
                href={item.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
