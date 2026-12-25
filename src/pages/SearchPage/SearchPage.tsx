import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { VILLAGE_LABELS } from "../../data/mockPortalData";
import { WEEKDAYS, formatIsoDate } from "../../data/communityData";
import { usePortal } from "../../store/portalContext";
import { useCommunity } from "../../store/communityContext";
import { PATHS } from "../../appRouter/paths";
import { usePageTitle } from "../../utils/usePageTitle";
import cs from "../../styles/community.module.css";
import styles from "./SearchPage.module.css";

interface Hit {
  id: string;
  to: string;
  title: string;
  sub: string;
}

interface Group {
  label: string;
  hits: Hit[];
}

const SUGGESTIONS = ["уй", "суу", "трактор", "жыйын", "паспорт", "электрик"];

/** Издеген сөздү тексттин ичинен белгилейт */
function highlight(text: string, q: string): ReactNode {
  if (!q) return text;
  const i = text.toLowerCase().indexOf(q);
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <mark>{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

export function SearchPage() {
  usePageTitle("Издөө");
  const [params, setParams] = useSearchParams();
  const q = (params.get("q") ?? "").trim().toLowerCase();
  const [draft, setDraft] = useState(params.get("q") ?? "");
  const { news, publicMarket } = usePortal();
  const { lostFound, events, services, water, requests } = useCommunity();

  const groups = useMemo<Group[]>(() => {
    if (q.length < 2) return [];
    const has = (...parts: (string | undefined)[]) =>
      parts.some((p) => (p ?? "").toLowerCase().includes(q));

    return [
      {
        label: "Жаңылыктар",
        hits: news
          .filter((n) => has(n.title, n.excerpt, n.body.join(" ")))
          .map((n) => ({ id: n.id, to: `${PATHS.news}?open=${n.id}`, title: n.title, sub: `${n.category}, ${n.date}` })),
      },
      {
        label: "Айыл базар",
        hits: publicMarket
          .filter((m) => has(m.title, m.description, m.category))
          .map((m) => ({
            id: m.id,
            to: `${PATHS.market}?open=${m.id}`,
            title: m.title,
            sub: `${m.price}, ${VILLAGE_LABELS[m.village]}`,
          })),
      },
      {
        label: "Жоголгон жана табылган",
        hits: lostFound
          .filter((l) => has(l.title, l.description, l.place))
          .map((l) => ({ id: l.id, to: PATHS.lostFound, title: `${l.kind}: ${l.title}`, sub: `${l.place}, ${formatIsoDate(l.date)}` })),
      },
      {
        label: "Иш-чаралар",
        hits: events
          .filter((e) => has(e.title, e.description, e.place, e.kind))
          .map((e) => ({ id: e.id, to: PATHS.events, title: e.title, sub: `${formatIsoDate(e.date, true)}, ${e.time}` })),
      },
      {
        label: "Усталар жана кызматтар",
        hits: services
          .filter((s) => has(s.name, s.kind, s.note))
          .map((s) => ({ id: s.id, to: PATHS.services, title: `${s.kind}: ${s.name}`, sub: `${s.phone}, ${VILLAGE_LABELS[s.village]}` })),
      },
      {
        label: "Суу кезеги",
        hits: water
          .filter((w) => has(w.street, w.note))
          .map((w) => ({ id: w.id, to: PATHS.water, title: w.street, sub: `${WEEKDAYS[w.weekday]}, ${w.from}–${w.to}` })),
      },
      {
        label: "Арыздар",
        hits: requests
          .filter((r) => has(r.title, r.description, r.place))
          .map((r) => ({ id: r.id, to: PATHS.requests, title: r.title, sub: `${r.status}, ${r.place}` })),
      },
    ].filter((g) => g.hits.length > 0);
  }, [q, news, publicMarket, lostFound, events, services, water, requests]);

  const total = groups.reduce((n, g) => n + g.hits.length, 0);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setParams(draft.trim() ? { q: draft.trim() } : {}, { replace: true });
  };

  const pick = (word: string) => {
    setDraft(word);
    setParams({ q: word }, { replace: true });
  };

  return (
    <div className={`wrap ${styles.page}`}>
      <h1 className={styles.title}>Сайттан издөө</h1>
      <form className={styles.form} onSubmit={submit} role="search">
        <label className={styles.box}>
          <FaSearch aria-hidden="true" />
          <span className="visually-hidden">Эмне издейсиз?</span>
          <input
            type="search"
            autoFocus
            value={draft}
            placeholder="Жаңылык, жарнама, уста, көчө..."
            onChange={(e) => setDraft(e.target.value)}
          />
        </label>
        <button type="submit" className={cs.primaryBtn}>
          Издөө
        </button>
      </form>

      {q.length < 2 ? (
        <div className={styles.suggest}>
          <p>Көп изделгендер:</p>
          <div className={cs.chips}>
            {SUGGESTIONS.map((w) => (
              <button key={w} type="button" className={cs.chip} onClick={() => pick(w)}>
                {w}
              </button>
            ))}
          </div>
        </div>
      ) : total === 0 ? (
        <div className={cs.empty}>
          <h3>«{params.get("q")}» боюнча эч нерсе табылган жок</h3>
          <p>Сөздү кыскартып же башкача жазып көрүңүз, мисалы «уйлар» ордуна «уй».</p>
        </div>
      ) : (
        <>
          <p className={styles.count} aria-live="polite">
            {total} натыйжа табылды
          </p>
          <div className={styles.groups}>
            {groups.map((g) => (
              <section key={g.label} aria-label={g.label} className={styles.group}>
                <h2 className={styles.groupTitle}>
                  {g.label} <span>{g.hits.length}</span>
                </h2>
                <ul className={styles.hits}>
                  {g.hits.slice(0, 8).map((h) => (
                    <li key={h.id}>
                      <Link to={h.to} className={styles.hit}>
                        <span className={styles.hitTitle}>{highlight(h.title, q)}</span>
                        <span className={styles.hitSub}>{h.sub}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
