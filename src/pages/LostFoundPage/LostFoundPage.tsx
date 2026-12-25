import { useMemo, useState, type FormEvent } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaPlus, FaTimes } from "react-icons/fa";
import type { LostFoundItem, LostFoundKind, VillageSlug } from "../../types/portal";
import { IMAGES, VILLAGES, VILLAGE_LABELS } from "../../data/mockPortalData";
import { formatIsoDate, todayIso } from "../../data/communityData";
import { useCommunity } from "../../store/communityContext";
import { PATHS } from "../../appRouter/paths";
import { PageHeader } from "../../components/PageHeader/PageHeader";
import { ImagePicker } from "../../components/ImagePicker/ImagePicker";
import { ShareButton } from "../../components/ShareButton/ShareButton";
import { usePageTitle } from "../../utils/usePageTitle";
import { PHONE_ERROR, normalizePhone, telHref } from "../../utils/phone";
import cs from "../../styles/community.module.css";
import styles from "./LostFoundPage.module.css";

type Filter = LostFoundKind | "all";

const EMPTY = {
  kind: "Жоголду" as LostFoundKind,
  title: "",
  description: "",
  place: "",
  village: "kan" as VillageSlug,
  phone: "+996 ",
  name: "",
  image: "",
};

export function LostFoundPage() {
  usePageTitle("Жоголгон жана табылган");
  const { lostFound, lostFoundOps } = useCommunity();
  const [filter, setFilter] = useState<Filter>("all");
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [phoneError, setPhoneError] = useState("");
  const [posted, setPosted] = useState(false);

  const list = useMemo(
    () =>
      lostFound
        .filter((i) => filter === "all" || i.kind === filter)
        .sort((a, b) => Number(Boolean(a.resolved)) - Number(Boolean(b.resolved))),
    [lostFound, filter]
  );

  const set = <K extends keyof typeof EMPTY>(key: K, value: (typeof EMPTY)[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const phone = normalizePhone(form.phone);
    if (!phone) {
      setPhoneError(PHONE_ERROR);
      return;
    }
    const item: LostFoundItem = {
      id: `lf-${Date.now()}`,
      kind: form.kind,
      title: form.title.trim(),
      description: form.description.trim(),
      place: form.place.trim(),
      village: form.village,
      date: todayIso(),
      phone,
      name: form.name.trim() || undefined,
      image: form.image || undefined,
    };
    lostFoundOps.add(item);
    setForm(EMPTY);
    setFormOpen(false);
    setFilter("all");
    setPosted(true);
  };

  return (
    <div>
      <PageHeader
        title="Жоголгон жана табылган"
        intro="Мал, документ, ачкыч же телефон жоголсо же бирөөнүн буюмун таап алсаңыз, ушул жерге жазыңыз."
        image={IMAGES.hillside}
      >
        <button
          type="button"
          className={cs.primaryBtn}
          aria-expanded={formOpen}
          onClick={() => {
            setPosted(false);
            setFormOpen((v) => !v);
          }}
        >
          {formOpen ? <FaTimes aria-hidden="true" /> : <FaPlus aria-hidden="true" />}
          <span>{formOpen ? "Жабуу" : "Жарыя берүү"}</span>
        </button>
      </PageHeader>

      <div className="wrap">
        {posted && (
          <div className={cs.success} role="status">
            <span>Жарыяңыз чыкты. Аны WhatsApp топторуна да жөнөтүп коюңуз, тезирээк табылат.</span>
            <button type="button" onClick={() => setPosted(false)} aria-label="Жабуу">
              <FaTimes aria-hidden="true" />
            </button>
          </div>
        )}

        {formOpen && (
          <form className={cs.form} onSubmit={submit}>
            <h2 className={cs.formTitle}>Жаңы жарыя</h2>
            <div className={styles.kindSwitch} role="radiogroup" aria-label="Жарыянын түрү">
              {(["Жоголду", "Табылды"] as LostFoundKind[]).map((k) => (
                <label key={k} className={form.kind === k ? styles.kindOn : styles.kindOff} data-kind={k}>
                  <input
                    type="radio"
                    name="lf-kind"
                    value={k}
                    checked={form.kind === k}
                    onChange={() => set("kind", k)}
                  />
                  {k === "Жоголду" ? "Менин нерсем жоголду" : "Мен бир нерсе таптым"}
                </label>
              ))}
            </div>
            <div className={cs.formGrid}>
              <label className={cs.field}>
                <span>Эмне?</span>
                <input
                  required
                  value={form.title}
                  placeholder="Мисалы: кара тору ат, паспорт"
                  onChange={(e) => set("title", e.target.value)}
                />
              </label>
              <label className={cs.field}>
                <span>Кайсы жерде?</span>
                <input
                  required
                  value={form.place}
                  placeholder="Мисалы: мектептин жанында"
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
              <label className={cs.field}>
                <span>Телефон</span>
                <input
                  type="tel"
                  inputMode="tel"
                  required
                  value={form.phone}
                  aria-invalid={Boolean(phoneError)}
                  aria-describedby={phoneError ? "lf-phone-error" : undefined}
                  onChange={(e) => {
                    set("phone", e.target.value);
                    setPhoneError("");
                  }}
                />
                {phoneError && (
                  <small id="lf-phone-error" className={cs.fieldError}>
                    {phoneError}
                  </small>
                )}
              </label>
              <label className={cs.field}>
                <span>Атыңыз (милдеттүү эмес)</span>
                <input value={form.name} onChange={(e) => set("name", e.target.value)} />
              </label>
              <label className={`${cs.field} ${cs.full}`}>
                <span>Белгилери</span>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  placeholder="Түсү, белгиси, качан жоголгону же табылганы"
                  onChange={(e) => set("description", e.target.value)}
                />
              </label>
              <div className={cs.full}>
                <ImagePicker
                  label="Сүрөт (милдеттүү эмес)"
                  value={form.image}
                  onChange={(v) => set("image", v)}
                  fallbackHint="Сүрөт болсо тезирээк таанышат."
                />
              </div>
            </div>
            <div className={cs.formActions}>
              <button type="submit" className={cs.primaryBtn}>
                Жарыяны чыгаруу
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
          <div className={cs.chips} role="group" aria-label="Чыпка">
            {(["all", "Жоголду", "Табылды"] as Filter[]).map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                className={filter === f ? cs.chipActive : cs.chip}
                onClick={() => setFilter(f)}
              >
                {f === "all" ? "Баары" : f}
              </button>
            ))}
          </div>
          <span className={styles.count} aria-live="polite">
            {list.length} жарыя
          </span>
        </div>

        {list.length === 0 ? (
          <div className={cs.empty}>
            <h3>Бул бөлүмдө жарыя жок</h3>
            <p>Бир нерсе жоголсо же таап алсаңыз, биринчи болуп жазыңыз.</p>
          </div>
        ) : (
          <ul className={styles.list} key={filter}>
            {list.map((i) => (
              <li
                key={i.id}
                className={`${styles.card} ${i.resolved ? styles.resolved : ""}`}
                data-kind={i.kind}
              >
                <div className={styles.media}>
                  {i.image ? (
                    <img src={i.image} alt="" loading="lazy" decoding="async" />
                  ) : (
                    <span className={styles.noPhoto} aria-hidden="true">
                      {i.kind === "Жоголду" ? "?" : "!"}
                    </span>
                  )}
                  <span className={styles.tag}>{i.resolved ? "Ээсине кайтты" : i.kind}</span>
                </div>
                <div className={styles.body}>
                  <h3 className={styles.title}>{i.title}</h3>
                  <p className={cs.meta}>
                    <span>
                      <FaMapMarkerAlt aria-hidden="true" />
                      {i.place}, {VILLAGE_LABELS[i.village]}
                    </span>
                    <span>{formatIsoDate(i.date)}</span>
                    {i.name && <span>Жазган: {i.name}</span>}
                  </p>
                  <p className={styles.desc}>{i.description}</p>
                  {!i.resolved && (
                    <div className={styles.actions}>
                      <a className={cs.callBtn} href={telHref(i.phone)}>
                        <FaPhoneAlt aria-hidden="true" />
                        <span>Чалуу</span>
                      </a>
                      <ShareButton
                        compact
                        label={`«${i.title}» WhatsApp'ка жөнөтүү`}
                        text={`${i.kind.toUpperCase()}: ${i.title}\n${i.place}, ${VILLAGE_LABELS[i.village]}\n${i.description}\nТел: ${i.phone}`}
                        path={PATHS.lostFound}
                      />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
