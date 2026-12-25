import { useMemo, useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import type { ServiceKind, VillageFilterValue } from "../../types/portal";
import { IMAGES, USEFUL_CONTACTS, VILLAGE_LABELS } from "../../data/mockPortalData";
import { SERVICE_KINDS } from "../../data/communityData";
import { useCommunity } from "../../store/communityContext";
import { PageHeader } from "../../components/PageHeader/PageHeader";
import { VillageFilter } from "../../components/VillageFilter/VillageFilter";
import { usePageTitle } from "../../utils/usePageTitle";
import { telHref, waHref } from "../../utils/phone";
import cs from "../../styles/community.module.css";
import styles from "./ServicesPage.module.css";

export function ServicesPage() {
  usePageTitle("Усталар жана кызматтар");
  const { services } = useCommunity();
  const [kind, setKind] = useState<ServiceKind | "all">("all");
  const [village, setVillage] = useState<VillageFilterValue>("all");
  const office = USEFUL_CONTACTS.find((c) => c.kind === "office");

  const inVillage = useMemo(
    () => services.filter((s) => village === "all" || s.village === village),
    [services, village]
  );

  const groups = useMemo(
    () =>
      SERVICE_KINDS.filter((k) => kind === "all" || k === kind)
        .map((k) => ({ kind: k, people: inVillage.filter((s) => s.kind === k) }))
        .filter((g) => g.people.length > 0),
    [inVillage, kind]
  );

  const kindsWithPeople = SERVICE_KINDS.filter((k) => inVillage.some((s) => s.kind === k));

  return (
    <div>
      <PageHeader
        title="Усталар жана кызматтар"
        intro="Тракторист, ширетүүчү, электрик, такси жана ветеринар. Түз чалып сүйлөшөсүз, ортомчусу жок."
        image={IMAGES.tractor}
      />

      <div className="wrap">
        <div className={styles.filters}>
          <VillageFilter value={village} onChange={setVillage} />
          <div className={cs.chips} role="group" aria-label="Кызматтын түрү">
            <button
              type="button"
              aria-pressed={kind === "all"}
              className={kind === "all" ? cs.chipActive : cs.chip}
              onClick={() => setKind("all")}
            >
              Баары
            </button>
            {kindsWithPeople.map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={kind === k}
                className={kind === k ? cs.chipActive : cs.chip}
                onClick={() => setKind(k)}
              >
                {k}
              </button>
            ))}
          </div>
        </div>

        {groups.length === 0 ? (
          <div className={cs.empty}>
            <h3>Бул айылда мындай уста азырынча жок</h3>
            <p>Башка айылды тандап көрүңүз.</p>
          </div>
        ) : (
          <div className={styles.book} key={`${kind}-${village}`}>
            {groups.map((g) => (
              <section key={g.kind} className={styles.group} aria-labelledby={`svc-${g.kind}`}>
                <h2 id={`svc-${g.kind}`} className={styles.groupTitle}>
                  {g.kind}
                  <span>{g.people.length}</span>
                </h2>
                <ul className={styles.people}>
                  {g.people.map((p) => (
                    <li key={p.id} className={styles.person}>
                      <div className={styles.personText}>
                        <h3>{p.name}</h3>
                        {p.note && <p className={styles.note}>{p.note}</p>}
                        <p className={cs.meta}>
                          <span>
                            <FaMapMarkerAlt aria-hidden="true" />
                            {VILLAGE_LABELS[p.village]}
                          </span>
                          <span>{p.phone}</span>
                        </p>
                      </div>
                      <div className={styles.personActions}>
                        <a className={cs.callBtn} href={telHref(p.phone)} aria-label={`${p.name}: чалуу`}>
                          <FaPhoneAlt aria-hidden="true" />
                          <span>Чалуу</span>
                        </a>
                        <a
                          className={styles.wa}
                          href={waHref(p.phone, "Саламатсызбы! Кан айылынын сайтынан номериңизди таптым.")}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${p.name}: WhatsApp'ка жазуу`}
                        >
                          <FaWhatsapp aria-hidden="true" />
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        {office && (
          <p className={styles.join}>
            Өзүңүз уста болсоңуз же кызмат көрсөтсөңүз, тизмеге кошулуу үчүн айыл өкмөтүнө
            чалыңыз: <a href={telHref(office.phone)}>{office.phone}</a>
          </p>
        )}
      </div>
    </div>
  );
}
