import { FaCheck, FaTimes } from "react-icons/fa";
import { usePortal } from "../../store/portalContext";
import { VILLAGE_LABELS } from "../../data/mockPortalData";
import styles from "./AdminPage.module.css";

/** Тургундар берген, текшерүүнү күтүп жаткан жарнамалар */
export function ModerationQueue({ onFlash }: { onFlash: (message: string) => void }) {
  const { market, approveMarketItem, removeMarketItem } = usePortal();
  const pending = market.filter((m) => m.status === "pending");

  if (pending.length === 0) {
    return (
      <p className={styles.queueEmpty}>
        <FaCheck aria-hidden="true" /> Текшерүүнү күткөн жарнама жок.
      </p>
    );
  }

  return (
    <section className={styles.queue} aria-labelledby="queue-title">
      <h3 id="queue-title" className={styles.queueTitle}>
        Текшерүүнү күтүп жатат: {pending.length}
      </h3>
      <ul className={styles.list}>
        {pending.map((m) => (
          <li key={m.id} className={styles.queueRow}>
            <img src={m.image} alt="" className={styles.queueImg} loading="lazy" />
            <div className={styles.rowText}>
              <span className={styles.rowTitle}>{m.title}</span>
              <span className={styles.rowMeta}>
                {m.price}, {m.category}, {VILLAGE_LABELS[m.village]}, {m.date}
                {m.seller ? `, ${m.seller}` : ""}
                {m.phone ? `, ${m.phone}` : ""}
              </span>
              {m.description && <span className={styles.queueDesc}>{m.description}</span>}
            </div>
            <div className={styles.queueActions}>
              <button
                type="button"
                className={styles.approveBtn}
                onClick={() => {
                  approveMarketItem(m.id);
                  onFlash(`«${m.title}» базарга чыкты.`);
                }}
              >
                <FaCheck aria-hidden="true" />
                <span>Уруксат берүү</span>
              </button>
              <button
                type="button"
                className={styles.deleteBtn}
                onClick={() => {
                  if (!window.confirm(`«${m.title}» четке кагылсынбы? Жарнама өчүрүлөт.`)) return;
                  removeMarketItem(m.id);
                  onFlash(`«${m.title}» четке кагылды.`);
                }}
              >
                <FaTimes aria-hidden="true" />
                <span>Четке кагуу</span>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
