import { FaHeart, FaMapMarkerAlt, FaPhoneAlt, FaRegHeart } from "react-icons/fa";
import type { MarketItem } from "../../types/portal";
import { VILLAGE_LABELS } from "../../data/mockPortalData";
import styles from "./MarketCard.module.css";

interface MarketCardProps {
  item: MarketItem;
  onOpen: (item: MarketItem) => void;
  onToggleFavorite?: (id: string) => void;
}

export function MarketCard({ item, onOpen, onToggleFavorite }: MarketCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <button
          type="button"
          className={styles.imageBtn}
          onClick={() => onOpen(item)}
          tabIndex={-1}
          aria-hidden="true"
        >
          <img src={item.image} alt="" className={styles.image} loading="lazy" />
        </button>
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
        <h3 className={styles.title}>
          <button type="button" onClick={() => onOpen(item)}>
            {item.title}
          </button>
        </h3>

        <div className={styles.meta}>
          <span className={styles.village}>
            <FaMapMarkerAlt aria-hidden="true" />
            <span>{VILLAGE_LABELS[item.village]}</span>
          </span>
          <span>{item.date}</span>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.moreBtn}
            onClick={() => onOpen(item)}
            aria-label={`Толук маалымат: ${item.title}`}
          >
            Толук маалымат
          </button>
          {item.phone && (
            <a
              className={styles.callBtn}
              href={`tel:${item.phone}`}
              aria-label={`Сатуучуга чалуу: ${item.phone}`}
            >
              <FaPhoneAlt aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
