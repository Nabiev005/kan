import { useEffect } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaUser, FaWhatsapp } from "react-icons/fa";
import type { MarketItem } from "../../types/portal";
import { VILLAGE_LABELS } from "../../data/mockPortalData";
import { usePortal } from "../../store/portalContext";
import { PATHS } from "../../appRouter/paths";
import { Modal } from "../Modal/Modal";
import { ShareButton } from "../ShareButton/ShareButton";
import styles from "./MarketDetail.module.css";

interface MarketDetailProps {
  item: MarketItem;
  onClose: () => void;
}

export function MarketDetail({ item, onClose }: MarketDetailProps) {
  const { countMarketView } = usePortal();

  useEffect(() => {
    countMarketView(item.id);
  }, [countMarketView, item.id]);

  const waText = encodeURIComponent(
    `Саламатсызбы! Айыл базардагы "${item.title}" жарнамаңыз боюнча жазып жатам.`
  );
  const waLink = item.whatsapp ? `${item.whatsapp}?text=${waText}` : undefined;

  return (
    <Modal
      title={item.category}
      onClose={onClose}
      footer={
        <div className={styles.footer}>
            {item.phone && (
              <a className={styles.call} href={`tel:${item.phone}`}>
                <FaPhoneAlt aria-hidden="true" />
                <span>Чалуу</span>
              </a>
            )}
            {waLink && (
              <a
                className={styles.wa}
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp aria-hidden="true" />
                <span>Сатуучуга жазуу</span>
              </a>
            )}
            <ShareButton
              compact
              label="Жарнаманы WhatsApp'ка жөнөтүү"
              text={`${item.title}, ${item.price}`}
              path={`${PATHS.market}?open=${item.id}`}
            />
          </div>
      }
    >
      <figure className={styles.figure}>
        <img src={item.image} alt={item.title} className={styles.image} decoding="async" />
        {item.imageCredit && (
          <figcaption className={styles.credit}>{item.imageCredit}</figcaption>
        )}
      </figure>

      <div className={styles.body}>
        <p className={styles.price}>{item.price}</p>
        <h2 className={styles.title}>{item.title}</h2>

        <p className={styles.meta}>
          <span>
            <FaMapMarkerAlt aria-hidden="true" /> {VILLAGE_LABELS[item.village]}
          </span>
          <span>Жарыяланды: {item.date}</span>
        </p>

        {item.details && item.details.length > 0 && (
          <dl className={styles.details}>
            {item.details.map((d) => (
              <div key={d.label} className={styles.detailRow}>
                <dt>{d.label}</dt>
                <dd>{d.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {item.description && (
          <>
            <h3 className={styles.subhead}>Сүрөттөмө</h3>
            <p className={styles.desc}>{item.description}</p>
          </>
        )}

        <div className={styles.seller}>
          <span className={styles.sellerIcon}>
            <FaUser aria-hidden="true" />
          </span>
          <div>
            <p className={styles.sellerName}>{item.seller ?? "Сатуучу"}</p>
            {item.phone && <p className={styles.sellerPhone}>{item.phone}</p>}
          </div>
        </div>

        <p className={styles.tip}>
          Акчаны малды же буюмду өз көзүңүз менен көргөндөн кийин гана бериңиз.
        </p>
      </div>
    </Modal>
  );
}
