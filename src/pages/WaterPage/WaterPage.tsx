import { useMemo, useState } from "react";
import { FaClock, FaMapMarkerAlt } from "react-icons/fa";
import type { VillageFilterValue, Weekday } from "../../types/portal";
import { OUTAGE_ICONS } from "../../components/OutageBar/outageIcons";
import { IMAGES, USEFUL_CONTACTS, VILLAGE_LABELS } from "../../data/mockPortalData";
import { WEEKDAYS, formatIsoDate, todayIso, weekdayOf } from "../../data/communityData";
import { useCommunity } from "../../store/communityContext";
import { PageHeader } from "../../components/PageHeader/PageHeader";
import { VillageFilter } from "../../components/VillageFilter/VillageFilter";
import { usePageTitle } from "../../utils/usePageTitle";
import { telHref } from "../../utils/phone";
import cs from "../../styles/community.module.css";
import styles from "./WaterPage.module.css";

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
};

export function WaterPage() {
  usePageTitle("Суу кезеги жана өчүрүүлөр");
  const { water, outages } = useCommunity();
  const now = new Date();
  const today = weekdayOf(now);
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const [day, setDay] = useState<Weekday>(today);
  const [village, setVillage] = useState<VillageFilterValue>("all");
  const waterContact = USEFUL_CONTACTS.find((c) => c.kind === "water");

  const upcoming = useMemo(() => {
    const t = todayIso();
    return outages.filter((o) => o.date >= t).sort((a, b) => a.date.localeCompare(b.date));
  }, [outages]);

  const slots = useMemo(
    () =>
      water
        .filter((w) => w.weekday === day && (village === "all" || w.village === village))
        .sort((a, b) => a.from.localeCompare(b.from)),
    [water, day, village]
  );

  return (
    <div>
      <PageHeader
        title="Суу кезеги жана өчүрүүлөр"
        intro="Сугат суусу кайсы көчөгө качан берилерин жана жарык, суу же газ качан өчөрүн ушул жерден карап турасыз."
        image={IMAGES.ditch}
      />

      <div className="wrap">
        <section className={cs.section} aria-labelledby="outages-title">
          <div className={cs.sectionHead}>
            <h2 id="outages-title">Алдыда күтүлгөн өчүрүүлөр</h2>
          </div>
          {upcoming.length === 0 ? (
            <div className={cs.empty}>
              <h3>Азырынча өчүрүү пландалган жок</h3>
              <p>Жаңы маалымат чыкса, ушул жерде жана башкы бетте көрүнөт.</p>
            </div>
          ) : (
            <ul className={styles.outages}>
              {upcoming.map((o) => {
                const Icon = OUTAGE_ICONS[o.kind];
                return (
                  <li key={o.id} className={styles.outage} data-kind={o.kind}>
                    <span className={styles.outageIcon} aria-hidden="true">
                      <Icon />
                    </span>
                    <div className={styles.outageText}>
                      <p className={styles.outageWhen}>
                        {o.date === todayIso() ? "Бүгүн" : formatIsoDate(o.date, true)},{" "}
                        {o.from}–{o.to}
                      </p>
                      <h3 className={styles.outageTitle}>
                        {o.kind} өчөт: {o.title}
                      </h3>
                      <p className={cs.meta}>
                        <span>
                          <FaMapMarkerAlt aria-hidden="true" />
                          {o.area}
                          {o.village ? `, ${VILLAGE_LABELS[o.village]}` : ""}
                        </span>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className={cs.section} aria-labelledby="water-title">
          <div className={cs.sectionHead}>
            <div>
              <h2 id="water-title">Сугат суусунун кезеги</h2>
              <p className={cs.lead}>
                Жадыбал ар жумада кайталанат. Өзгөрсө, суу пайдалануучулар бирикмеси ушул
                жерден жаңыртат.
              </p>
            </div>
          </div>

          <div className={styles.days} role="tablist" aria-label="Жуманын күнү">
            {WEEKDAYS.map((name, i) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={day === i}
                className={day === i ? styles.dayActive : styles.day}
                onClick={() => setDay(i as Weekday)}
              >
                <span className={styles.dayName}>{name}</span>
                {i === today && <span className={styles.todayMark}>бүгүн</span>}
              </button>
            ))}
          </div>

          <div className={styles.filterRow}>
            <VillageFilter value={village} onChange={setVillage} />
          </div>

          {slots.length === 0 ? (
            <div className={cs.empty}>
              <h3>Бул күнү суу берилбейт</h3>
              <p>Башка күндү же башка айылды тандап көрүңүз.</p>
            </div>
          ) : (
            <ol className={styles.slots} key={`${day}-${village}`}>
              {slots.map((s) => {
                const start = toMinutes(s.from);
                const end = toMinutes(s.to);
                const flowing = day === today && nowMin >= start && nowMin < end;
                return (
                  <li key={s.id} className={flowing ? styles.slotLive : styles.slot}>
                    <div className={styles.slotTime}>
                      <FaClock aria-hidden="true" />
                      <span>
                        {s.from}–{s.to}
                      </span>
                    </div>
                    <div className={styles.slotPlace}>
                      <h3>{s.street}</h3>
                      <p>
                        {VILLAGE_LABELS[s.village]}
                        {s.note ? `. ${s.note}` : ""}
                      </p>
                    </div>
                    <div className={styles.dayBar} aria-hidden="true">
                      <span
                        className={styles.dayFill}
                        style={{
                          left: `${(start / 1440) * 100}%`,
                          width: `${(Math.max(end - start, 0) / 1440) * 100}%`,
                        }}
                      />
                      {day === today && (
                        <span className={styles.nowLine} style={{ left: `${(nowMin / 1440) * 100}%` }} />
                      )}
                    </div>
                    {flowing && <span className={styles.liveBadge}>Азыр берилип жатат</span>}
                  </li>
                );
              })}
            </ol>
          )}

          {waterContact && (
            <p className={styles.contactNote}>
              Суу келбей калса же кезек боюнча талаш чыкса: {waterContact.label},{" "}
              <a href={telHref(waterContact.phone)}>{waterContact.phone}</a>
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
