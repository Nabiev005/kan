import { FaHeart, FaMapMarkerAlt, FaRegHeart } from "react-icons/fa";
import type { MarketItem } from "../../types/portal";
import { VILLAGE_LABELS } from "../../data/mockPortalData";
import styles from "./MarketCard.module.css";

interface MarketCardProps {
  item: MarketItem;
  onToggleFavorite?: (id: string) => void;
}

export function MarketCard({ item, onToggleFavorite }: MarketCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={item.image} alt={item.title} className={styles.image} />
        <button
          type="button"
          className={`${styles.favBtn} ${item.isFavorite ? styles.favActive : ""}`}
          aria-label="Сүйүктүүгө кошуу"
          onClick={() => onToggleFavorite?.(item.id)}
        >
          {item.isFavorite ? (
            <FaHeart aria-hidden="true" />
          ) : (
            <FaRegHeart aria-hidden="true" />
          )}
        </button>
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{item.title}</h3>
        <p className={styles.price}>{item.price}</p>

        <div className={styles.meta}>
          <span className={styles.village}>
            <FaMapMarkerAlt className={styles.metaIcon} aria-hidden="true" />
            <span>{VILLAGE_LABELS[item.village]}</span>
          </span>
          <span className={styles.date}>{item.date}</span>
        </div>
      </div>
    </article>
  );
}