import { Link } from "react-router-dom";
import { useCommunity } from "../../store/communityContext";
import { formatIsoDate, isoOffset, todayIso } from "../../data/communityData";
import { VILLAGE_LABELS } from "../../data/mockPortalData";
import { PATHS } from "../../appRouter/paths";
import { OUTAGE_ICONS } from "./outageIcons";
import styles from "./OutageBar.module.css";

/** Жакынкы 7 күндөгү өчүрүүлөр. Жок болсо тилке такыр көрүнбөйт. */
export function OutageBar() {
  const { outages } = useCommunity();
  const from = todayIso();
  const to = isoOffset(7);
  const soon = outages
    .filter((o) => o.date >= from && o.date <= to)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 2);

  if (soon.length === 0) return null;

  return (
    <aside className={styles.bar} aria-label="Эскертүүлөр">
      <div className={`wrap ${styles.inner}`}>
        <ul className={styles.list}>
          {soon.map((o) => {
            const Icon = OUTAGE_ICONS[o.kind];
            const when = o.date === from ? "Бүгүн" : formatIsoDate(o.date);
            return (
              <li key={o.id}>
                <Icon aria-hidden="true" className={styles.icon} />
                <span>
                  <strong>
                    {when}, {o.from}–{o.to}:
                  </strong>{" "}
                  {o.kind.toLowerCase()} өчөт. {o.area}
                  {o.village ? `, ${VILLAGE_LABELS[o.village]}` : ""}
                </span>
              </li>
            );
          })}
        </ul>
        <Link to={PATHS.water} className={styles.more}>
          Толугураак
        </Link>
      </div>
    </aside>
  );
}
