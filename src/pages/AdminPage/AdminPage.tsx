import { useRef, useState, type FormEvent, type RefObject } from "react";
import {
  FaCheck,
  FaExclamationTriangle,
  FaPen,
  FaPlus,
  FaTimes,
  FaTrashAlt,
  FaUndo,
} from "react-icons/fa";
import type {
  MarketCategory,
  MarketItem,
  NewsCategory,
  NewsItem,
  VillageSlug,
} from "../../types/portal";
import {
  CATEGORY_IMAGES,
  IMAGES,
  VILLAGES,
  VILLAGE_LABELS,
  todayString,
} from "../../data/mockPortalData";
import { usePortal } from "../../store/portalContext";
import { ImagePicker } from "../../components/ImagePicker/ImagePicker";
import { useCommunity } from "../../store/communityContext";
import {
  EventsAdmin,
  LostFoundAdmin,
  OutagesAdmin,
  PollsAdmin,
  RequestsAdmin,
  ServicesAdmin,
  WaterAdmin,
} from "./CommunityPanels";
import { ModerationQueue } from "./ModerationQueue";
import { StatsPanel } from "./StatsPanel";
import styles from "./AdminPage.module.css";
import { usePageTitle } from "../../utils/usePageTitle";

type AdminTab =
  | "news"
  | "market"
  | "water"
  | "outages"
  | "events"
  | "lostFound"
  | "services"
  | "requests"
  | "polls"
  | "stats";

const TABS: { id: AdminTab; label: string }[] = [
  { id: "news", label: "Жаңылыктар" },
  { id: "market", label: "Айыл базар" },
  { id: "requests", label: "Арыздар" },
  { id: "water", label: "Суу кезеги" },
  { id: "outages", label: "Өчүрүүлөр" },
  { id: "events", label: "Иш-чаралар" },
  { id: "lostFound", label: "Жоголгон/табылган" },
  { id: "services", label: "Усталар" },
  { id: "polls", label: "Сурамжылоо" },
  { id: "stats", label: "Статистика" },
];

const NEWS_CATEGORIES: NewsCategory[] = ["Жаңылыктар", "Жарыялар", "Иш-чаралар"];

const DEFAULT_IMAGES: Record<NewsCategory, string> = {
  Жаңылыктар: IMAGES.street,
  Жарыялар: IMAGES.office,
  "Иш-чаралар": IMAGES.school,
};

const MARKET_CATEGORIES = Object.keys(CATEGORY_IMAGES) as MarketCategory[];

const PHONE_PATTERN = /^996\d{9}$/;

const EMPTY_AD = {
  title: "",
  price: "",
  category: "Мал-жандык" as MarketCategory,
  village: "kan" as VillageSlug,
  phone: "+996 ",
  seller: "",
  description: "",
  image: "",
};

const EMPTY_FORM = {
  title: "",
  category: "Жаңылыктар" as NewsCategory,
  village: "" as VillageSlug | "",
  excerpt: "",
  body: "",
  image: "",
  author: "Айыл өкмөтү",
};

export function AdminPage() {
  usePageTitle("Башкаруу панели");
  const {
    news,
    market,
    addNews,
    updateNews,
    removeNews,
    addMarketItem,
    updateMarketItem,
    removeMarketItem,
    resetContent,
    storageFull,
  } = usePortal();
  const { requests, resetCommunity } = useCommunity();
  const [tab, setTab] = useState<AdminTab>("news");
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [adOpen, setAdOpen] = useState(false);
  const [ad, setAd] = useState(EMPTY_AD);
  const [phoneError, setPhoneError] = useState("");
  const [flash, setFlash] = useState("");
  const [editingNewsId, setEditingNewsId] = useState<string | null>(null);
  const [editingAdId, setEditingAdId] = useState<string | null>(null);
  const newsFormRef = useRef<HTMLFormElement>(null);
  const adFormRef = useRef<HTMLFormElement>(null);

  const scrollToForm = (ref: RefObject<HTMLFormElement>) =>
    requestAnimationFrame(() =>
      ref.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    );

  const closeNewsForm = () => {
    setForm(EMPTY_FORM);
    setEditingNewsId(null);
    setFormOpen(false);
  };

  const closeAdForm = () => {
    setAd(EMPTY_AD);
    setPhoneError("");
    setEditingAdId(null);
    setAdOpen(false);
  };

  const startEditNews = (n: NewsItem) => {
    setForm({
      title: n.title,
      category: n.category,
      village: n.village ?? "",
      excerpt: n.excerpt,
      body: n.body.join("\n\n"),
      image: n.image,
      author: n.author ?? "",
    });
    setEditingNewsId(n.id);
    setFormOpen(true);
    scrollToForm(newsFormRef);
  };

  const startEditAd = (m: MarketItem) => {
    setAd({
      title: m.title,
      price: m.price,
      category: m.category,
      village: m.village,
      phone: m.phone ?? "+996 ",
      seller: m.seller ?? "",
      description: m.description ?? "",
      image: m.image,
    });
    setPhoneError("");
    setEditingAdId(m.id);
    setAdOpen(true);
    scrollToForm(adFormRef);
  };

  const updateAd = <K extends keyof typeof EMPTY_AD>(key: K, value: (typeof EMPTY_AD)[K]) =>
    setAd((prev) => ({ ...prev, [key]: value }));

  const handleAdSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const title = ad.title.trim();
    const price = ad.price.trim();
    if (!title || !price) return;

    const cleanPhone = ad.phone.replace(/\D/g, "");
    if (!PHONE_PATTERN.test(cleanPhone)) {
      setPhoneError("Номерди толук жазыңыз: +996 жана 9 сан, мисалы +996 700 123 456");
      return;
    }

    const original = market.find((m) => m.id === editingAdId);
    const created: MarketItem = {
      ...original,
      id: original?.id ?? `mkt-${Date.now()}`,
      title,
      price,
      village: ad.village,
      date: original?.date ?? todayString(),
      category: ad.category,
      image: ad.image || CATEGORY_IMAGES[ad.category],
      phone: `+${cleanPhone}`,
      whatsapp: `https://wa.me/${cleanPhone}`,
      seller: ad.seller.trim() || undefined,
      description: ad.description.trim() || undefined,
      isFavorite: original?.isFavorite ?? false,
    };

    if (original) {
      updateMarketItem(created);
      setFlash(`«${title}» өзгөртүлдү.`);
    } else {
      addMarketItem(created);
      setFlash(`«${title}» базарга чыкты.`);
    }
    closeAdForm();
  };

  const announcements = news.filter((n) => n.category === "Жарыялар").length;
  const pendingAds = market.filter((m) => m.status === "pending").length;
  const newRequests = requests.filter((r) => r.status === "Жаңы").length;

  const update = <K extends keyof typeof EMPTY_FORM>(key: K, value: (typeof EMPTY_FORM)[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const title = form.title.trim();
    const bodyText = form.body.trim();
    if (!title || !bodyText) return;

    const body = bodyText
      .split(/\n\s*\n/)
      .map((p) => p.replace(/\s*\n\s*/g, " ").trim())
      .filter(Boolean);

    const original = news.find((n) => n.id === editingNewsId);
    const created: NewsItem = {
      ...original,
      id: original?.id ?? `news-${Date.now()}`,
      title,
      date: original?.date ?? todayString(),
      category: form.category,
      excerpt: form.excerpt.trim() || body[0].slice(0, 160),
      body,
      image: form.image.trim() || DEFAULT_IMAGES[form.category],
      village: form.village || undefined,
      views: original?.views ?? 0,
      author: form.author.trim() || undefined,
    };

    if (original) {
      updateNews(created);
      setFlash(`«${title}» өзгөртүлдү.`);
    } else {
      addNews(created);
      setFlash(`«${title}» сайтка чыкты.`);
    }
    closeNewsForm();
  };

  const confirmDelete = (label: string, onYes: () => void) => {
    if (window.confirm(`«${label}» өчүрүлсүнбү? Аны кайра калыбына келтирүү мүмкүн эмес.`)) {
      onYes();
      setFlash(`«${label}» өчүрүлдү.`);
    }
  };

  const handleReset = () => {
    if (window.confirm("Бардык өзгөртүүлөр жоголуп, баштапкы маалымат кайтып келет. Улантасызбы?")) {
      resetContent();
      resetCommunity();
      setFlash("Баштапкы маалымат кайтарылды.");
    }
  };

  return (
    <div>
      <div className={styles.head}>
        <div>
          <h1 className={styles.title}>Саламатсызбы!</h1>
          <p className={styles.lead}>
            Жаңылык, суу кезеги, өчүрүүлөр жана иш-чараларды ушул жерден жаңыртасыз.
            Тургундардын жарнамаларын жана арыздарын да ушул жерден карайсыз.
          </p>
        </div>
        <button type="button" className={styles.resetBtn} onClick={handleReset}>
          <FaUndo aria-hidden="true" />
          <span>Баштапкы абалга кайтаруу</span>
        </button>
      </div>

      <ul className={styles.summary}>
        <li>
          <strong>{news.length}</strong> жаңылык
        </li>
        <li>
          <strong>{announcements}</strong> жарыя
        </li>
        <li>
          <strong>{market.length}</strong> базар жарнамасы
        </li>
        {pendingAds > 0 && (
          <li className={styles.summaryAlert}>
            <button type="button" onClick={() => setTab("market")}>
              <strong>{pendingAds}</strong> жарнама текшерүүнү күтүп жатат
            </button>
          </li>
        )}
        {newRequests > 0 && (
          <li className={styles.summaryAlert}>
            <button type="button" onClick={() => setTab("requests")}>
              <strong>{newRequests}</strong> жаңы арыз
            </button>
          </li>
        )}
      </ul>

      {storageFull && (
        <div className={styles.warn} role="alert">
          <FaExclamationTriangle aria-hidden="true" />
          <span>
            Браузердин эс тутуму толду, акыркы өзгөртүү сакталбай калышы мүмкүн. Эски
            жаңылыктарды же жарнамаларды өчүрүңүз же сүрөттү шилтеме менен кошуңуз.
          </span>
        </div>
      )}

      {flash && (
        <div className={styles.flash} role="status">
          <FaCheck aria-hidden="true" />
          <span>{flash}</span>
          <button type="button" onClick={() => setFlash("")} aria-label="Жабуу">
            <FaTimes aria-hidden="true" />
          </button>
        </div>
      )}

      <div className={styles.tabs} role="tablist" aria-label="Бөлүмдөр">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={tab === t.id ? styles.tabActive : styles.tab}
            onClick={() => setTab(t.id)}
          >
            {t.label}
            {t.id === "market" && pendingAds > 0 && <span className={styles.tabCount}>{pendingAds}</span>}
            {t.id === "requests" && newRequests > 0 && (
              <span className={styles.tabCount}>{newRequests}</span>
            )}
          </button>
        ))}
      </div>

      {tab === "news" && (
        <section className={styles.panel} key="news">
          <div className={styles.panelHead}>
            <h2>Жаңылыктар</h2>
            <button
              type="button"
              className={styles.addBtn}
              aria-expanded={formOpen}
              onClick={() => (formOpen ? closeNewsForm() : setFormOpen(true))}
            >
              {formOpen ? <FaTimes aria-hidden="true" /> : <FaPlus aria-hidden="true" />}
              <span>{formOpen ? "Жабуу" : "Жаңылык кошуу"}</span>
            </button>
          </div>

          {formOpen && (
            <form className={styles.form} onSubmit={handleSubmit} ref={newsFormRef}>
              <h3 className={`${styles.formTitle} ${styles.wide}`}>
                {editingNewsId ? "Жаңылыкты түзөтүү" : "Жаңы жаңылык"}
              </h3>
              <label className={`${styles.field} ${styles.wide}`}>
                <span>Аталышы</span>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => update("title", e.target.value)}
                  placeholder="Мисалы: Жекшемби күнү ашар болот"
                  required
                />
              </label>
              <label className={styles.field}>
                <span>Түрү</span>
                <select
                  value={form.category}
                  onChange={(e) => update("category", e.target.value as NewsCategory)}
                >
                  {NEWS_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
              <label className={styles.field}>
                <span>Айыл</span>
                <select
                  value={form.village}
                  onChange={(e) => update("village", e.target.value as VillageSlug | "")}
                >
                  <option value="">Бардык айылдар</option>
                  {VILLAGES.map((v) => (
                    <option key={v.slug} value={v.slug}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className={`${styles.field} ${styles.wide}`}>
                <span>Кыскача (тизмеде көрүнөт, милдеттүү эмес)</span>
                <input
                  type="text"
                  value={form.excerpt}
                  onChange={(e) => update("excerpt", e.target.value)}
                  placeholder="Бир-эки сүйлөм"
                />
              </label>
              <label className={`${styles.field} ${styles.wide}`}>
                <span>Толук текст</span>
                <textarea
                  rows={7}
                  value={form.body}
                  onChange={(e) => update("body", e.target.value)}
                  placeholder="Абзацтарды бош сап менен бөлүңүз"
                  required
                />
              </label>
              <div className={styles.wide}>
                <ImagePicker
                  label="Сүрөт"
                  value={form.image}
                  onChange={(v) => update("image", v)}
                  fallbackHint="Сүрөт кошпосоңуз, айылдын жалпы сүрөтү коюлат."
                />
              </div>
              <label className={`${styles.field} ${styles.wide}`}>
                <span>Ким жазды</span>
                <input
                  type="text"
                  value={form.author}
                  onChange={(e) => update("author", e.target.value)}
                />
              </label>
              <div className={`${styles.formActions} ${styles.wide}`}>
                <button type="submit" className={styles.submitBtn}>
                  {editingNewsId ? "Өзгөртүүнү сактоо" : "Сайтка чыгаруу"}
                </button>
                <button type="button" className={styles.cancelBtn} onClick={closeNewsForm}>
                  Жокко чыгаруу
                </button>
              </div>
            </form>
          )}

          {news.length === 0 ? (
            <p className={styles.empty}>Азырынча бир да жаңылык жок.</p>
          ) : (
            <ul className={styles.list}>
              {news.map((n) => (
                <li key={n.id} className={styles.row}>
                  <img src={n.image} alt="" className={styles.thumb} loading="lazy" />
                  <div className={styles.rowText}>
                    <span className={styles.rowTitle}>{n.title}</span>
                    <span className={styles.rowMeta}>
                      {n.category}, {n.date}
                      {n.village ? `, ${VILLAGE_LABELS[n.village]}` : ""}
                    </span>
                  </div>
                  <button
                    type="button"
                    className={styles.editBtn}
                    aria-label={`«${n.title}» түзөтүү`}
                    onClick={() => startEditNews(n)}
                  >
                    <FaPen aria-hidden="true" />
                    <span>Түзөтүү</span>
                  </button>
                  <button
                    type="button"
                    className={styles.deleteBtn}
                    aria-label={`«${n.title}» өчүрүү`}
                    onClick={() =>
                      confirmDelete(n.title, () => {
                        removeNews(n.id);
                        if (editingNewsId === n.id) closeNewsForm();
                      })
                    }
                  >
                    <FaTrashAlt aria-hidden="true" />
                    <span>Өчүрүү</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {tab === "market" && (
        <section className={styles.panel} key="market">
          <div className={styles.panelHead}>
            <h2>Базардагы жарнамалар</h2>
            <button
              type="button"
              className={styles.addBtn}
              aria-expanded={adOpen}
              onClick={() => (adOpen ? closeAdForm() : setAdOpen(true))}
            >
              {adOpen ? <FaTimes aria-hidden="true" /> : <FaPlus aria-hidden="true" />}
              <span>{adOpen ? "Жабуу" : "Жарнама кошуу"}</span>
            </button>
          </div>

          <ModerationQueue onFlash={setFlash} />

          {adOpen && (
            <form className={styles.form} onSubmit={handleAdSubmit} ref={adFormRef}>
              <h3 className={`${styles.formTitle} ${styles.wide}`}>
                {editingAdId ? "Жарнаманы түзөтүү" : "Жаңы жарнама"}
              </h3>
              <label className={`${styles.field} ${styles.wide}`}>
                <span>Эмне сатылат?</span>
                <input
                  type="text"
                  value={ad.title}
                  onChange={(e) => updateAd("title", e.target.value)}
                  placeholder="Мисалы: Сүттүү уй, 5 жашта"
                  required
                />
              </label>
              <label className={styles.field}>
                <span>Баасы</span>
                <input
                  type="text"
                  value={ad.price}
                  onChange={(e) => updateAd("price", e.target.value)}
                  placeholder="Мисалы: 120 000 сом"
                  required
                />
              </label>
              <label className={styles.field}>
                <span>Категория</span>
                <select
                  value={ad.category}
                  onChange={(e) => updateAd("category", e.target.value as MarketCategory)}
                >
                  {MARKET_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
              <label className={styles.field}>
                <span>Айыл</span>
                <select
                  value={ad.village}
                  onChange={(e) => updateAd("village", e.target.value as VillageSlug)}
                >
                  {VILLAGES.map((v) => (
                    <option key={v.slug} value={v.slug}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className={styles.field}>
                <span>Сатуучунун аты (милдеттүү эмес)</span>
                <input
                  type="text"
                  value={ad.seller}
                  onChange={(e) => updateAd("seller", e.target.value)}
                  placeholder="Мисалы: Асан байке"
                />
              </label>
              <label className={`${styles.field} ${styles.wide}`}>
                <span>Телефон же WhatsApp</span>
                <input
                  type="tel"
                  inputMode="tel"
                  value={ad.phone}
                  aria-invalid={Boolean(phoneError)}
                  aria-describedby={phoneError ? "ad-phone-error" : undefined}
                  onChange={(e) => {
                    updateAd("phone", e.target.value);
                    setPhoneError("");
                  }}
                  required
                />
                {phoneError && (
                  <small id="ad-phone-error" className={styles.fieldError}>
                    {phoneError}
                  </small>
                )}
              </label>
              <label className={`${styles.field} ${styles.wide}`}>
                <span>Сүрөттөмө (милдеттүү эмес)</span>
                <textarea
                  rows={4}
                  value={ad.description}
                  onChange={(e) => updateAd("description", e.target.value)}
                  placeholder="Абалы, жашы, саны, кайдан алып кетсе болот..."
                />
              </label>
              <div className={styles.wide}>
                <ImagePicker
                  label="Сүрөт"
                  value={ad.image}
                  onChange={(v) => updateAd("image", v)}
                  fallbackHint="Сүрөт кошпосоңуз, категориянын жалпы сүрөтү коюлат."
                />
              </div>
              <div className={`${styles.formActions} ${styles.wide}`}>
                <button type="submit" className={styles.submitBtn}>
                  {editingAdId ? "Өзгөртүүнү сактоо" : "Базарга чыгаруу"}
                </button>
                <button type="button" className={styles.cancelBtn} onClick={closeAdForm}>
                  Жокко чыгаруу
                </button>
              </div>
            </form>
          )}
          <p className={styles.note}>
            Тургундар берген жарнама адегенде текшерүү кезегине түшөт. Уруксат берсеңиз
            базарга чыгат. Алдамчы же эрежеге туура келбеген жарнаманы четке кагыңыз.
          </p>
          {market.length === 0 ? (
            <p className={styles.empty}>Базарда жарнама жок.</p>
          ) : (
            <ul className={styles.list}>
              {market.filter((m) => m.status !== "pending").map((m) => (
                <li key={m.id} className={styles.row}>
                  <img src={m.image} alt="" className={styles.thumb} loading="lazy" />
                  <div className={styles.rowText}>
                    <span className={styles.rowTitle}>{m.title}</span>
                    <span className={styles.rowMeta}>
                      {m.price}, {VILLAGE_LABELS[m.village]}, {m.date}
                      {m.views ? `, ${m.views} көрүү` : ""}
                      {m.phone ? `, ${m.phone}` : ""}
                    </span>
                  </div>
                  <button
                    type="button"
                    className={styles.editBtn}
                    aria-label={`«${m.title}» түзөтүү`}
                    onClick={() => startEditAd(m)}
                  >
                    <FaPen aria-hidden="true" />
                    <span>Түзөтүү</span>
                  </button>
                  <button
                    type="button"
                    className={styles.deleteBtn}
                    aria-label={`«${m.title}» өчүрүү`}
                    onClick={() =>
                      confirmDelete(m.title, () => {
                        removeMarketItem(m.id);
                        if (editingAdId === m.id) closeAdForm();
                      })
                    }
                  >
                    <FaTrashAlt aria-hidden="true" />
                    <span>Өчүрүү</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <div key={`extra-${tab}`}>
        {tab === "water" && <WaterAdmin onFlash={setFlash} />}
        {tab === "outages" && <OutagesAdmin onFlash={setFlash} />}
        {tab === "events" && <EventsAdmin onFlash={setFlash} />}
        {tab === "lostFound" && <LostFoundAdmin onFlash={setFlash} />}
        {tab === "services" && <ServicesAdmin onFlash={setFlash} />}
        {tab === "requests" && <RequestsAdmin onFlash={setFlash} />}
        {tab === "polls" && <PollsAdmin onFlash={setFlash} />}
        {tab === "stats" && <StatsPanel />}
      </div>
    </div>
  );
}
