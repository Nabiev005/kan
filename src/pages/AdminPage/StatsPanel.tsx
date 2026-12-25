import { usePortal } from "../../store/portalContext";
import { useCommunity } from "../../store/communityContext";
import { formatNumber } from "../../data/mockPortalData";
import { REQUEST_STATUSES } from "../../data/communityData";
import styles from "./AdminPage.module.css";

interface Bar {
  label: string;
  value: number;
}

function Bars({ title, rows, unit }: { title: string; rows: Bar[]; unit: string }) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  return (
    <section className={styles.statBlock}>
      <h3 className={styles.statTitle}>{title}</h3>
      {rows.length === 0 ? (
        <p className={styles.empty}>Азырынча маалымат жок.</p>
      ) : (
        <ol className={styles.bars}>
          {rows.map((r) => (
            <li key={r.label} className={styles.barRow}>
              <span className={styles.barLabel}>{r.label}</span>
              <span className={styles.barTrack} aria-hidden="true">
                <span className={styles.barFill} style={{ width: `${(r.value / max) * 100}%` }} />
              </span>
              <span className={styles.barValue}>
                {formatNumber(r.value)} {unit}
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

export function StatsPanel() {
  const { news, market } = usePortal();
  const { requests, lostFound, polls } = useCommunity();

  const topNews = [...news]
    .sort((a, b) => (b.views ?? 0) - (a.views ?? 0))
    .slice(0, 5)
    .map((n) => ({ label: n.title, value: n.views ?? 0 }));

  const topAds = [...market]
    .filter((m) => m.status !== "pending")
    .sort((a, b) => (b.views ?? 0) - (a.views ?? 0))
    .slice(0, 5)
    .map((m) => ({ label: m.title, value: m.views ?? 0 }));

  const byCategory = Object.entries(
    market.reduce<Record<string, number>>((acc, m) => {
      acc[m.category] = (acc[m.category] ?? 0) + 1;
      return acc;
    }, {})
  )
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);

  const byStatus = REQUEST_STATUSES.map((s) => ({
    label: s,
    value: requests.filter((r) => r.status === s).length,
  }));

  const totalViews = news.reduce((n, x) => n + (x.views ?? 0), 0);
  const votes = polls.reduce((n, p) => n + p.votes.reduce((a, b) => a + b, 0), 0);
  const openLost = lostFound.filter((l) => !l.resolved).length;

  return (
    <section className={styles.panel}>
      <div className={styles.panelHead}>
        <h2>Статистика</h2>
      </div>
      <p className={styles.note}>
        Көрүүлөр ушул браузерде эсептелет. Бекенд кошулгандан кийин бардык тургундардын
        көрүүлөрү чогуу эсептелет.
      </p>

      <dl className={styles.facts}>
        <div>
          <dt>Жаңылыктар окулду</dt>
          <dd>{formatNumber(totalViews)} жолу</dd>
        </div>
        <div>
          <dt>Базардагы жарнамалар</dt>
          <dd>{market.length}</dd>
        </div>
        <div>
          <dt>Сурамжылоодогу добуштар</dt>
          <dd>{formatNumber(votes)}</dd>
        </div>
        <div>
          <dt>Издөөдөгү жоголгон буюмдар</dt>
          <dd>{openLost}</dd>
        </div>
      </dl>

      <div className={styles.statGrid}>
        <Bars title="Эң көп окулган жаңылыктар" rows={topNews} unit="жолу" />
        <Bars title="Эң көп каралган жарнамалар" rows={topAds} unit="жолу" />
        <Bars title="Жарнамалар категория боюнча" rows={byCategory} unit="даана" />
        <Bars title="Арыздардын абалы" rows={byStatus} unit="арыз" />
      </div>
    </section>
  );
}
