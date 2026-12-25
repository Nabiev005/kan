import { useMemo, useState, type FormEvent } from "react";
import type { IconType } from "react-icons";
import {
  FaAppleAlt,
  FaBriefcase,
  FaHome,
  FaHorse,
  FaLayerGroup,
  FaPlus,
  FaSearch,
  FaTimes,
  FaTractor,
} from "react-icons/fa";
import type { MarketCategory, MarketItem, VillageSlug } from "../../types/portal";
import {
  CATEGORY_IMAGES,
  IMAGES,
  VILLAGES,
  todayString,
} from "../../data/mockPortalData";
import { MarketCard } from "../../components/MarketCard/MarketCard";
import { MarketDetail } from "../../components/MarketDetail/MarketDetail";
import { PageHeader } from "../../components/PageHeader/PageHeader";
import { VillageFilter } from "../../components/VillageFilter/VillageFilter";
import { usePortal } from "../../store/portalContext";
import { Reveal } from "../../components/Reveal/Reveal";
import { ImagePicker } from "../../components/ImagePicker/ImagePicker";
import { useOpenParam } from "../../utils/useOpenParam";
import { usePageTitle } from "../../utils/usePageTitle";
import styles from "./MarketPage.module.css";

const CATEGORIES: MarketCategory[] = [
  "Мал-жандык",
  "Айыл чарба өнүмдөрү",
  "Айыл чарба техникасы",
  "Кыймылсыз мүлк",
  "Жумуш жана кызмат",
];

const CATEGORY_ICONS: Record<MarketCategory, IconType> = {
  "Мал-жандык": FaHorse,
  "Айыл чарба өнүмдөрү": FaAppleAlt,
  "Айыл чарба техникасы": FaTractor,
  "Кыймылсыз мүлк": FaHome,
  "Жумуш жана кызмат": FaBriefcase,
};

const PHONE_PATTERN = /^996\d{9}$/;

export function MarketPage() {
  const {
    publicMarket: items,
    addMarketItem,
    toggleFavorite,
    selectedVillage,
    setSelectedVillage: onSelectVillage,
  } = usePortal();
  const [isFormOpen, onFormOpenChange] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<MarketCategory | "all">("all");
  const [justPosted, setJustPosted] = useState(false);
  const [openItemId, setOpenItemId] = useOpenParam();
  const openItem = items.find((i) => i.id === openItemId) ?? null;
  usePageTitle(openItem ? openItem.title : "Айыл базар");

  const [newTitle, setNewTitle] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newVillage, setNewVillage] = useState<VillageSlug>(
    selectedVillage === "all" ? "kan" : selectedVillage
  );
  const [newCategory, setNewCategory] = useState<MarketCategory>("Мал-жандык");
  const [newPhone, setNewPhone] = useState("+996 ");
  const [newDescription, setNewDescription] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [newImage, setNewImage] = useState("");
  const [newSeller, setNewSeller] = useState("");

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesVillage = selectedVillage === "all" || item.village === selectedVillage;
      const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
      const matchesSearch =
        query.length === 0 ||
        item.title.toLowerCase().includes(query) ||
        item.price.toLowerCase().includes(query) ||
        (item.description ?? "").toLowerCase().includes(query);
      return matchesVillage && matchesCategory && matchesSearch;
    });
  }, [items, selectedVillage, selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<MarketCategory | "all", number>();
    const inVillage = items.filter(
      (i) => selectedVillage === "all" || i.village === selectedVillage
    );
    counts.set("all", inVillage.length);
    for (const c of CATEGORIES) {
      counts.set(c, inVillage.filter((i) => i.category === c).length);
    }
    return counts;
  }, [items, selectedVillage]);

  const handleToggleFavorite = toggleFavorite;

  const resetForm = () => {
    setNewTitle("");
    setNewPrice("");
    setNewPhone("+996 ");
    setNewDescription("");
    setNewImage("");
    setNewSeller("");
    setPhoneError("");
  };

  const handleAddAd = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newTitle.trim() || !newPrice.trim()) return;

    const cleanPhone = newPhone.replace(/\D/g, "");
    if (!PHONE_PATTERN.test(cleanPhone)) {
      setPhoneError("Номерди толук жазыңыз: +996 жана 9 сан, мисалы +996 700 123 456");
      return;
    }

    const created: MarketItem = {
      id: `mkt-${Date.now()}`,
      title: newTitle.trim(),
      price: newPrice.trim(),
      village: newVillage,
      date: todayString(),
      category: newCategory,
      image: newImage || CATEGORY_IMAGES[newCategory],
      phone: `+${cleanPhone}`,
      whatsapp: `https://wa.me/${cleanPhone}`,
      seller: newSeller.trim() || undefined,
      description: newDescription.trim() || undefined,
      isFavorite: false,
      status: "pending",
      views: 0,
    };

    addMarketItem(created);
    resetForm();
    onFormOpenChange(false);
    setJustPosted(true);
  };

  const openForm = () => {
    setJustPosted(false);
    if (selectedVillage !== "all") setNewVillage(selectedVillage);
    onFormOpenChange(true);
  };

  return (
    <div>
      <PageHeader
        title="Айыл базар"
        intro="Мал, түшүм, техника, үй-жай жана жумуш. Сатуучуга түз чалып же WhatsApp'ка жазып сүйлөшөсүз."
        image={IMAGES.bazaar}
      >
        <div className={styles.headerActions}>
          <label className={styles.searchBox}>
            <FaSearch aria-hidden="true" />
            <span className="visually-hidden">Базардан издөө</span>
            <input
              type="search"
              placeholder="Эмне издеп жатасыз? Уй, алма, трактор..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </label>
          <button
            type="button"
            className={styles.addBtn}
            aria-expanded={isFormOpen}
            onClick={() => (isFormOpen ? onFormOpenChange(false) : openForm())}
          >
            {isFormOpen ? <FaTimes aria-hidden="true" /> : <FaPlus aria-hidden="true" />}
            <span>{isFormOpen ? "Жабуу" : "Жарнама берүү"}</span>
          </button>
        </div>
      </PageHeader>

      <div className="wrap">
        {justPosted && (
          <div className={styles.success} role="status">
            Жарнамаңыз кабыл алынды. Айыл өкмөтү текшергенден кийин базарга чыгат,
            көбүнчө бир күндүн ичинде.
            <button type="button" onClick={() => setJustPosted(false)} aria-label="Жабуу">
              <FaTimes aria-hidden="true" />
            </button>
          </div>
        )}

        {isFormOpen && (
          <form className={styles.postForm} onSubmit={handleAddAd}>
            <h2 className={styles.formTitle}>Жаңы жарнама</h2>
            <div className={styles.formGrid}>
              <label className={styles.field}>
                <span>Эмне сатасыз?</span>
                <input
                  type="text"
                  placeholder="Мисалы: сүттүү уй"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                />
              </label>
              <label className={styles.field}>
                <span>Баасы</span>
                <input
                  type="text"
                  placeholder="Мисалы: 120 000 сом"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  required
                />
              </label>
              <label className={styles.field}>
                <span>Айыл</span>
                <select
                  value={newVillage}
                  onChange={(e) => setNewVillage(e.target.value as VillageSlug)}
                >
                  {VILLAGES.map((v) => (
                    <option key={v.slug} value={v.slug}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className={styles.field}>
                <span>Категория</span>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as MarketCategory)}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </label>
              <label className={styles.field}>
                <span>Телефон же WhatsApp</span>
                <input
                  type="tel"
                  inputMode="tel"
                  placeholder="+996 700 123 456"
                  value={newPhone}
                  aria-invalid={Boolean(phoneError)}
                  aria-describedby={phoneError ? "phone-error" : undefined}
                  onChange={(e) => {
                    setNewPhone(e.target.value);
                    setPhoneError("");
                  }}
                  required
                />
                {phoneError && (
                  <small id="phone-error" className={styles.error}>
                    {phoneError}
                  </small>
                )}
              </label>
              <label className={styles.field}>
                <span>Атыңыз (милдеттүү эмес)</span>
                <input
                  type="text"
                  placeholder="Мисалы: Бакыт"
                  value={newSeller}
                  onChange={(e) => setNewSeller(e.target.value)}
                />
              </label>
              <label className={`${styles.field} ${styles.fieldWide}`}>
                <span>Кошумча маалымат (милдеттүү эмес)</span>
                <textarea
                  rows={3}
                  placeholder="Абалы, жашы, саны, кайдан алып кетсе болот..."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                />
              </label>
              <div className={styles.fieldFull}>
                <ImagePicker
                  label="Сүрөт (милдеттүү эмес)"
                  value={newImage}
                  onChange={setNewImage}
                  fallbackHint="Сүрөт кошпосоңуз, категориянын жалпы сүрөтү коюлат. Телефондон дароо тартып жүктөсөңүз да болот."
                />
              </div>
            </div>
            <p className={styles.formNote}>
              Жарнама айыл өкмөтү текшергенден кийин чыгат. Ошентип базарды алдамчы
              жарнамалардан коргойбуз.
            </p>
            <div className={styles.formActions}>
              <button type="submit" className={styles.submitBtn}>
                Жарнаманы жөнөтүү
              </button>
              <button
                type="button"
                className={styles.cancelBtn}
                onClick={() => {
                  resetForm();
                  onFormOpenChange(false);
                }}
              >
                Жокко чыгаруу
              </button>
            </div>
          </form>
        )}

        <div className={styles.villageRow}>
          <VillageFilter value={selectedVillage} onChange={onSelectVillage} />
          <span className={styles.count} aria-live="polite">
            {filteredItems.length} жарнама
          </span>
        </div>

        <div className={styles.layout}>
          <aside className={styles.sidebar} aria-labelledby="market-cats">
            <h2 id="market-cats" className={styles.sidebarTitle}>
              Категориялар
            </h2>
            <ul className={styles.categoryList}>
              {(["all", ...CATEGORIES] as const).map((category) => {
                const Icon = category === "all" ? FaLayerGroup : CATEGORY_ICONS[category];
                return (
                  <li key={category}>
                    <button
                      type="button"
                      aria-pressed={selectedCategory === category}
                      className={`${styles.categoryBtn} ${selectedCategory === category ? styles.categoryActive : ""}`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      <Icon aria-hidden="true" />
                      <span>{category === "all" ? "Баары" : category}</span>
                      <span className={styles.catCount}>{categoryCounts.get(category) ?? 0}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          <section className={styles.catalog} aria-label="Жарнамалар">
            {filteredItems.length === 0 ? (
              <div className={styles.emptyBox}>
                <h2>Азырынча мындай жарнама жок</h2>
                <p>Чыпкаларды тазалаңыз же биринчи болуп өз жарнамаңызды бериңиз.</p>
                <div className={styles.emptyActions}>
                  <button
                    type="button"
                    className={styles.resetBtn}
                    onClick={() => {
                      setSelectedCategory("all");
                      onSelectVillage("all");
                      setSearchQuery("");
                    }}
                  >
                    Чыпкаларды тазалоо
                  </button>
                  <button type="button" className={styles.cancelBtn} onClick={openForm}>
                    Жарнама берүү
                  </button>
                </div>
              </div>
            ) : (
              <Reveal
                stagger
                key={`${selectedCategory}-${selectedVillage}`}
                className={styles.grid}
              >
                {filteredItems.map((item) => (
                  <MarketCard
                    key={item.id}
                    item={item}
                    onOpen={(it) => setOpenItemId(it.id)}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </Reveal>
            )}
          </section>
        </div>
      </div>

      {openItem && <MarketDetail item={openItem} onClose={() => setOpenItemId(null)} />}
    </div>
  );
}
