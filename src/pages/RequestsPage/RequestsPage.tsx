import { useEffect, useMemo, useState, type FormEvent } from "react";
import { FaMapMarkerAlt, FaPlus, FaReply, FaTimes } from "react-icons/fa";
import type { CitizenRequest, RequestStatus, VillageSlug } from "../../types/portal";
import { IMAGES, VILLAGES, VILLAGE_LABELS } from "../../data/mockPortalData";
import { REQUEST_STATUSES, formatIsoDate, todayIso } from "../../data/communityData";
import { useCommunity } from "../../store/communityContext";
import { PageHeader } from "../../components/PageHeader/PageHeader";
import { usePageTitle } from "../../utils/usePageTitle";
import { PHONE_ERROR, normalizePhone } from "../../utils/phone";
import cs from "../../styles/community.module.css";
import styles from "./RequestsPage.module.css";

const MINE_KEY = "kan.myRequests.v1";

const EMPTY = {
  title: "",
  place: "",
  village: "kan" as VillageSlug,
  description: "",
  name: "",
  phone: "",
};

function readMine(): string[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(MINE_KEY) ?? "[]");
    return Array.isArray(parsed) ? (parsed as string[]) : [];
  } catch {
    return [];
  }
}

export function StatusSteps({ status }: { status: RequestStatus }) {
  const current = REQUEST_STATUSES.indexOf(status);
  return (
    <ol className={styles.steps} aria-label={`Абалы: ${status}`}>
      {REQUEST_STATUSES.map((s, i) => (
        <li
          key={s}
          className={i < current ? styles.stepDone : i === current ? styles.stepNow : styles.step}
          aria-current={i === current ? "step" : undefined}
        >
          <span className={styles.stepDot} aria-hidden="true" />
          <span className={styles.stepLabel}>{s}</span>
        </li>
      ))}
    </ol>
  );
}

export function RequestsPage() {
  usePageTitle("Айыл өкмөтүнө арыз");
  const { requests, requestOps } = useCommunity();
  const [filter, setFilter] = useState<RequestStatus | "all">("all");
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [phoneError, setPhoneError] = useState("");
  const [sent, setSent] = useState(false);
  const [mine, setMine] = useState<string[]>(readMine);

  useEffect(() => {
    localStorage.setItem(MINE_KEY, JSON.stringify(mine));
  }, [mine]);

  const list = useMemo(
    () => requests.filter((r) => filter === "all" || r.status === filter),
    [requests, filter]
  );

  const set = <K extends keyof typeof EMPTY>(key: K, value: (typeof EMPTY)[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let phone: string | undefined;
    if (form.phone.replace(/\D/g, "").length > 3) {
      const ok = normalizePhone(form.phone);
      if (!ok) {
        setPhoneError(PHONE_ERROR);
        return;
      }
      phone = ok;
    }
    const item: CitizenRequest = {
      id: `r-${Date.now()}`,
      title: form.title.trim(),
      place: form.place.trim(),
      village: form.village,
      description: form.description.trim(),
      date: todayIso(),
      status: "Жаңы",
      name: form.name.trim() || undefined,
      phone,
    };
    requestOps.add(item);
    setMine((prev) => [item.id, ...prev]);
    setForm(EMPTY);
    setFormOpen(false);
    setFilter("all");
    setSent(true);
  };

  const counts = useMemo(() => {
    const m = new Map<RequestStatus, number>();
    for (const s of REQUEST_STATUSES) m.set(s, requests.filter((r) => r.status === s).length);
    return m;
  }, [requests]);

  return (
    <div>
      <PageHeader
        title="Айыл өкмөтүнө арыз"
        intro="Чырак күйбөй калдыбы, жол бузулдубу, таштанды чыгарылбай жатабы? Жазып калтырыңыз, абалын ушул жерден көрүп турасыз."
        image={IMAGES.office}
      >
        <button
          type="button"
          className={cs.primaryBtn}
          aria-expanded={formOpen}
          onClick={() => {
            setSent(false);
            setFormOpen((v) => !v);
          }}
        >
          {formOpen ? <FaTimes aria-hidden="true" /> : <FaPlus aria-hidden="true" />}
          <span>{formOpen ? "Жабуу" : "Арыз жазуу"}</span>
        </button>
      </PageHeader>

      <div className="wrap">
        {sent && (
          <div className={cs.success} role="status">
            <span>Арызыңыз айыл өкмөтүнө жөнөтүлдү. Абалы өзгөргөндө ушул тизмеден көрөсүз.</span>
            <button type="button" onClick={() => setSent(false)} aria-label="Жабуу">
              <FaTimes aria-hidden="true" />
            </button>
          </div>
        )}

        {formOpen && (
          <form className={cs.form} onSubmit={submit}>
            <h2 className={cs.formTitle}>Жаңы арыз</h2>
            <div className={cs.formGrid}>
              <label className={`${cs.field} ${cs.full}`}>
                <span>Эмне болду?</span>
                <input
                  required
                  value={form.title}
                  placeholder="Мисалы: көчөдө чырак күйбөйт"
                  onChange={(e) => set("title", e.target.value)}
                />
              </label>
              <label className={cs.field}>
                <span>Кайсы жерде?</span>
                <input
                  required
                  value={form.place}
                  placeholder="Көчө же белгилүү жер"
                  onChange={(e) => set("place", e.target.value)}
                />
              </label>
              <label className={cs.field}>
                <span>Айыл</span>
                <select value={form.village} onChange={(e) => set("village", e.target.value as VillageSlug)}>
                  {VILLAGES.map((v) => (
                    <option key={v.slug} value={v.slug}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className={`${cs.field} ${cs.full}`}>
                <span>Кененирээк</span>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  placeholder="Качантан бери, канчалык олуттуу, эмне кылуу керек"
                  onChange={(e) => set("description", e.target.value)}
                />
              </label>
              <label className={cs.field}>
                <span>Атыңыз (милдеттүү эмес)</span>
                <input value={form.name} onChange={(e) => set("name", e.target.value)} />
              </label>
              <label className={cs.field}>
                <span>Телефон (милдеттүү эмес)</span>
                <input
                  type="tel"
                  inputMode="tel"
                  placeholder="+996 700 123 456"
                  value={form.phone}
                  aria-invalid={Boolean(phoneError)}
                  aria-describedby={phoneError ? "rq-phone-error" : undefined}
                  onChange={(e) => {
                    set("phone", e.target.value);
                    setPhoneError("");
                  }}
                />
                {phoneError && (
                  <small id="rq-phone-error" className={cs.fieldError}>
                    {phoneError}
                  </small>
                )}
              </label>
            </div>
            <p className={cs.formNote}>
              Атыңыз жана телефонуңуз башкаларга көрүнбөйт, аларды айыл өкмөтү гана көрөт.
            </p>
            <div className={cs.formActions}>
              <button type="submit" className={cs.primaryBtn}>
                Арызды жөнөтүү
              </button>
              <button
                type="button"
                className={cs.ghostBtn}
                onClick={() => {
                  setForm(EMPTY);
                  setFormOpen(false);
                }}
              >
                Жокко чыгаруу
              </button>
            </div>
          </form>
        )}

        <div className={cs.toolbar}>
          <div className={cs.chips} role="group" aria-label="Абалы боюнча чыпка">
            <button
              type="button"
              aria-pressed={filter === "all"}
              className={filter === "all" ? cs.chipActive : cs.chip}
              onClick={() => setFilter("all")}
            >
              Баары ({requests.length})
            </button>
            {REQUEST_STATUSES.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={filter === s}
                className={filter === s ? cs.chipActive : cs.chip}
                onClick={() => setFilter(s)}
              >
                {s} ({counts.get(s) ?? 0})
              </button>
            ))}
          </div>
        </div>

        {list.length === 0 ? (
          <div className={cs.empty}>
            <h3>Бул абалда арыз жок</h3>
            <p>Башка чыпканы тандаңыз.</p>
          </div>
        ) : (
          <ul className={styles.list} key={filter}>
            {list.map((r) => (
              <li key={r.id} className={styles.item}>
                <div className={styles.itemHead}>
                  <div>
                    {mine.includes(r.id) && <span className={styles.mine}>Сиздин арыз</span>}
                    <h3 className={styles.title}>{r.title}</h3>
                    <p className={cs.meta}>
                      <span>
                        <FaMapMarkerAlt aria-hidden="true" />
                        {r.place}, {VILLAGE_LABELS[r.village]}
                      </span>
                      <span>{formatIsoDate(r.date)}</span>
                    </p>
                  </div>
                  <StatusSteps status={r.status} />
                </div>
                <p className={styles.desc}>{r.description}</p>
                {r.answer && (
                  <p className={styles.answer}>
                    <FaReply aria-hidden="true" />
                    <span>
                      <strong>Айыл өкмөтү:</strong> {r.answer}
                    </span>
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
