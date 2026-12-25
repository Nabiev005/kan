import { Link } from "react-router-dom";
import { FaCalendarAlt, FaTint, FaVoteYea } from "react-icons/fa";
import { useCommunity } from "../../store/communityContext";
import { VILLAGE_LABELS } from "../../data/mockPortalData";
import { formatIsoDate, todayIso, weekdayOf } from "../../data/communityData";
import { LIFE_LINKS, PAGE_PATHS, PATHS } from "../../appRouter/paths";
import styles from "./TodayStrip.module.css";

/** Башкы беттеги "Бүгүн айылда": суу, жакынкы иш-чара, ачык сурамжылоо */
export function TodayStrip() {
  const { water, events, polls, myVotes } = useCommunity();
  const today = todayIso();
  const wd = weekdayOf(new Date());
  const todayWater = water.filter((w) => w.weekday === wd).sort((a, b) => a.from.localeCompare(b.from));
  const nextEvent = events
    .filter((e) => e.date >= today)
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0];
  const openPoll = polls.find((p) => p.closesOn >= today && myVotes[p.id] === undefined) ??
    polls.find((p) => p.closesOn >= today);

  return (
    <section className={`wrap ${styles.wrap}`} aria-labelledby="today-title">
      <h2 id="today-title" className={styles.heading}>
        Бүгүн айылда
      </h2>
      <div className={styles.strip}>
        <Link to={PATHS.water} className={styles.cell}>
          <span className={styles.label}>
            <FaTint aria-hidden="true" /> Сугат суусу
          </span>
          {todayWater.length === 0 ? (
            <span className={styles.value}>Бүгүн суу берилбейт</span>
          ) : (
            <ul className={styles.waterList}>
              {todayWater.slice(0, 3).map((w) => (
                <li key={w.id}>
                  <strong>
                    {w.from}–{w.to}
                  </strong>{" "}
                  {w.street}, {VILLAGE_LABELS[w.village].replace(" айылы", "")}
                </li>
              ))}
              {todayWater.length > 3 && <li className={styles.more}>дагы {todayWater.length - 3} көчө</li>}
            </ul>
          )}
        </Link>

        <Link to={PATHS.events} className={styles.cell}>
          <span className={styles.label}>
            <FaCalendarAlt aria-hidden="true" /> Жакынкы иш-чара
          </span>
          {nextEvent ? (
            <>
              <span className={styles.value}>{nextEvent.title}</span>
              <span className={styles.sub}>
                {nextEvent.date === today ? "Бүгүн" : formatIsoDate(nextEvent.date, true)}, {nextEvent.time},{" "}
                {nextEvent.place}
              </span>
            </>
          ) : (
            <span className={styles.value}>Азырынча пландалган жок</span>
          )}
        </Link>

        <Link to={PATHS.polls} className={styles.cell}>
          <span className={styles.label}>
            <FaVoteYea aria-hidden="true" /> Сурамжылоо
          </span>
          {openPoll ? (
            <>
              <span className={styles.value}>{openPoll.question}</span>
              <span className={styles.sub}>
                {myVotes[openPoll.id] === undefined ? "Добуш бериңиз" : "Жыйынтыгын көрүңүз"}
              </span>
            </>
          ) : (
            <span className={styles.value}>Ачык сурамжылоо жок</span>
          )}
        </Link>
      </div>

      <nav className={styles.links} aria-label="Айыл турмушу">
        {LIFE_LINKS.map((l) => (
          <Link key={l.page} to={PAGE_PATHS[l.page]} className={styles.link}>
            {l.label}
          </Link>
        ))}
      </nav>
    </section>
  );
}
