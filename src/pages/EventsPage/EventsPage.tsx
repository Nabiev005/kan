import { useMemo, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaClock, FaMapMarkerAlt } from "react-icons/fa";
import type { VillageEvent } from "../../types/portal";
import { IMAGES, VILLAGE_LABELS } from "../../data/mockPortalData";
import {
  EVENT_KINDS,
  MONTHS,
  WEEKDAYS,
  formatIsoDate,
  toIso,
  todayIso,
  weekdayOf,
} from "../../data/communityData";
import { useCommunity } from "../../store/communityContext";
import { PATHS } from "../../appRouter/paths";
import { PageHeader } from "../../components/PageHeader/PageHeader";
import { ShareButton } from "../../components/ShareButton/ShareButton";
import { usePageTitle } from "../../utils/usePageTitle";
import cs from "../../styles/community.module.css";
import styles from "./EventsPage.module.css";

export function EventsPage() {
  usePageTitle("Иш-чаралар календары");
  const { events } = useCommunity();
  const today = todayIso();
  const [cursor, setCursor] = useState(() => {
    const d = new Date();
    return { year: d.getFullYear(), month: d.getMonth() };
  });
  const [selected, setSelected] = useState<string | null>(null);

  const byDate = useMemo(() => {
    const map = new Map<string, VillageEvent[]>();
    for (const e of events) {
      map.set(e.date, [...(map.get(e.date) ?? []), e]);
    }
    return map;
  }, [events]);

  const cells = useMemo(() => {
    const first = new Date(cursor.year, cursor.month, 1);
    const daysInMonth = new Date(cursor.year, cursor.month + 1, 0).getDate();
    const lead = weekdayOf(first);
    const list: (string | null)[] = Array.from({ length: lead }, () => null);
    for (let d = 1; d <= daysInMonth; d++) {
      list.push(toIso(new Date(cursor.year, cursor.month, d)));
    }
    while (list.length % 7 !== 0) list.push(null);
    return list;
  }, [cursor]);

  const shift = (delta: number) => {
    setSelected(null);
    setCursor(({ year, month }) => {
      const d = new Date(year, month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  };

  const agenda = useMemo(() => {
    if (selected) return byDate.get(selected) ?? [];
    return events
      .filter((e) => e.date >= today)
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  }, [selected, byDate, events, today]);

  return (
    <div>
      <PageHeader
        title="Иш-чаралар календары"
        intro="Эл жыйыны, ашар, мелдештер жана айыл өкмөтүнүн кабыл алуу күндөрү бир жерде."
        image={IMAGES.school}
      />

      <div className={`wrap ${styles.layout}`}>
        <section className={styles.calendar} aria-labelledby="cal-title">
          <div className={styles.calHead}>
            <button type="button" className={styles.navBtn} onClick={() => shift(-1)} aria-label="Мурунку ай">
              <FaChevronLeft aria-hidden="true" />
            </button>
            <h2 id="cal-title" className={styles.month}>
              {cursor.year}-жыл, {MONTHS[cursor.month]}
            </h2>
            <button type="button" className={styles.navBtn} onClick={() => shift(1)} aria-label="Кийинки ай">
              <FaChevronRight aria-hidden="true" />
            </button>
          </div>

          <div className={styles.grid}>
            {WEEKDAYS.map((w) => (
              <span key={w} className={styles.weekday} aria-hidden="true">
                {w.slice(0, 2)}
              </span>
            ))}
            {cells.map((iso, i) => {
              if (!iso) return <span key={`blank-${i}`} className={styles.blank} />;
              const dayEvents = byDate.get(iso) ?? [];
              const classes = [
                styles.cell,
                iso === today ? styles.today : "",
                iso === selected ? styles.selected : "",
                dayEvents.length > 0 ? styles.hasEvents : "",
                iso < today ? styles.past : "",
              ].join(" ");
              return (
                <button
                  key={iso}
                  type="button"
                  className={classes}
                  aria-pressed={iso === selected}
                  aria-label={`${formatIsoDate(iso)}${dayEvents.length ? `, ${dayEvents.length} иш-чара` : ""}`}
                  onClick={() => setSelected(iso === selected ? null : iso)}
                >
                  <span>{Number(iso.slice(8))}</span>
                  {dayEvents.length > 0 && (
                    <span className={styles.dots} aria-hidden="true">
                      {dayEvents.slice(0, 3).map((e) => (
                        <i key={e.id} data-kind={e.kind} />
                      ))}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <ul className={styles.legend} aria-label="Белгилер">
            {EVENT_KINDS.map((k) => (
              <li key={k}>
                <i data-kind={k} aria-hidden="true" />
                {k}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="agenda-title">
          <div className={cs.sectionHead}>
            <h2 id="agenda-title">
              {selected ? formatIsoDate(selected, true) : "Алдыдагы иш-чаралар"}
            </h2>
            {selected && (
              <button type="button" className={cs.ghostBtn} onClick={() => setSelected(null)}>
                Баарын көрүү
              </button>
            )}
          </div>

          {agenda.length === 0 ? (
            <div className={cs.empty}>
              <h3>{selected ? "Бул күнгө иш-чара жок" : "Азырынча иш-чара пландалган жок"}</h3>
              <p>Календардан башка күндү тандап көрүңүз.</p>
            </div>
          ) : (
            <ol className={styles.agenda} key={selected ?? "all"}>
              {agenda.map((e) => (
                <li key={e.id} className={styles.event} data-kind={e.kind}>
                  <div className={styles.dateBox} aria-hidden="true">
                    <span className={styles.dateDay}>{Number(e.date.slice(8))}</span>
                    <span className={styles.dateMonth}>{MONTHS[Number(e.date.slice(5, 7)) - 1]}</span>
                  </div>
                  <div className={styles.eventBody}>
                    <span className={styles.kind}>{e.kind}</span>
                    <h3 className={styles.eventTitle}>{e.title}</h3>
                    <p className={cs.meta}>
                      <span>
                        <FaClock aria-hidden="true" />
                        {formatIsoDate(e.date, true)}, {e.time}
                      </span>
                      <span>
                        <FaMapMarkerAlt aria-hidden="true" />
                        {e.place}
                        {e.village ? `, ${VILLAGE_LABELS[e.village]}` : ""}
                      </span>
                    </p>
                    {e.description && <p className={styles.desc}>{e.description}</p>}
                  </div>
                  <ShareButton
                    compact
                    label={`«${e.title}» WhatsApp'ка жөнөтүү`}
                    text={`${e.kind}: ${e.title}\n${formatIsoDate(e.date, true)}, саат ${e.time}\n${e.place}`}
                    path={PATHS.events}
                  />
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>
    </div>
  );
}
