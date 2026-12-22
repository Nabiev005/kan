import { useMemo, useState } from "react";
import type { IconType } from "react-icons";
import {
  FaAppleAlt,
  FaBriefcase,
  FaFolderOpen,
  FaHorse,
  FaHome,
  FaPlus,
  FaSearch,
  FaTimes,
  FaTractor,
} from "react-icons/fa";
import type { MarketCategory, MarketItem, VillageSlug } from "../../types/portal";
import { MARKET_ITEMS, VILLAGES } from "../../data/mockPortalData";
import { MarketCard } from "../../components/MarketCard/MarketCard";
import styles from "./MarketPage.module.css";

interface MarketPageProps {
  selectedVillage: VillageSlug | "all";
  onSelectVillage: (village: VillageSlug | "all") => void;
}

const CATEGORIES: MarketCategory[] = [
  "Мал-жандык",
  "Айыл чарба өнүмдөрү",
  "Сельхозтехника",
  "Кыймылсыз мүлк",
  "Жумуш жана кызмат",
];

const CATEGORY_ICONS: Record<MarketCategory, IconType> = {
  "Мал-жандык": FaHorse,
  "Айыл чарба өнүмдөрү": FaAppleAlt,
  Сельхозтехника: FaTractor,
  "Кыймылсыз мүлк": FaHome,
  "Жумуш жана кызмат": FaBriefcase,
};

const PASTURE_BG =
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80";

export function MarketPage({
  selectedVillage,
  onSelectVillage,
}: MarketPageProps) {
  const [items, setItems] = useState<MarketItem[]>(MARKET_ITEMS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<MarketCategory | "all">(
    "all"
  );
  const [isFormOpen, setIsFormOpen] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newVillage, setNewVillage] = useState<VillageSlug>(
    selectedVillage === "all" ? "kan" : selectedVillage
  );
  const [newCategory, setNewCategory] = useState<MarketCategory>("Мал-жандык");
  const [newPhone, setNewPhone] = useState("+996700000000");

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesVillage =
        selectedVillage === "all" || item.village === selectedVillage;
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        query.length === 0 ||
        item.title.toLowerCase().includes(query) ||
        item.price.toLowerCase().includes(query) ||
        (item.description ?? "").toLowerCase().includes(query);

      return matchesVillage && matchesCategory && matchesSearch;
    });
  }, [items, selectedVillage, selectedCategory, searchQuery]);

  const handleToggleFavorite = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );
  };

  const handleAddAd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newPrice.trim()) return;

    const cleanPhone = newPhone.replace(/[^\d]/g, "") || "996700000000";
    const today = new Date().toLocaleDateString("ru-RU").replace(/\//g, ".");

    const created: MarketItem = {
      id: `mkt-${Date.now()}`,
      title: newTitle.trim(),
      price: newPrice.trim(),
      village: newVillage,
      date: today,
      category: newCategory,
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      phone: `+${cleanPhone}`,
      whatsapp: `https://wa.me/${cleanPhone}`,
      isFavorite: false,
    };

    setItems((prev) => [created, ...prev]);
    setNewTitle("");
    setNewPrice("");
    setIsFormOpen(false);
  };

  return (
    <div className={styles.page}>
      <section
        className={styles.banner}
        style={{ backgroundImage: `url(${PASTURE_BG})` }}
      >
        <div className={styles.bannerOverlay} />
        <div className={styles.bannerInner}>
          <div className={styles.bannerTop}>
            <div>
              <h1 className={styles.bannerTitle}>Айыл Базар</h1>
              <p className={styles.bannerSubtitle}>
                Сатып ал, сат, алмаштыр! — Кан, Сары-Талаа жана Тунук-Суу
              </p>
            </div>

            <button
              type="button"
              className={styles.addBtn}
              onClick={() => setIsFormOpen((prev) => !prev)}
            >
              {isFormOpen ? (
                <>
                  <FaTimes aria-hidden="true" />
                  <span>Жабуу</span>
                </>
              ) : (
                <>
                  <FaPlus aria-hidden="true" />
                  <span>Жарнама берүү</span>
                </>
              )}
            </button>
          </div>

          <form
            className={styles.searchBox}
            onSubmit={(e) => e.preventDefault()}
          >
            <FaSearch className={styles.searchIcon} aria-hidden="true" />
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Издөө... (мисалы: уй, алма, техника)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className={styles.searchBtn}>
              Издөө
            </button>
          </form>
        </div>
      </section>

      <div className={styles.container}>
        {isFormOpen && (
          <form className={styles.postForm} onSubmit={handleAddAd}>
            <h2 className={styles.formTitle}>Жаңы жарнама кошуу</h2>
            <div className={styles.formGrid}>
              <input
                type="text"
                className={styles.input}
                placeholder="Аталышы (мисалы: Сүттүү уй)"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
              />
              <input
                type="text"
                className={styles.input}
                placeholder="Баасы (мисалы: 120 000 сом)"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                required
              />
              <select
                className={styles.select}
                value={newVillage}
                onChange={(e) => setNewVillage(e.target.value as VillageSlug)}
              >
                {VILLAGES.map((v) => (
                  <option key={v.slug} value={v.slug}>
                    {v.name}
                  </option>
                ))}
              </select>
              <select
                className={styles.select}
                value={newCategory}
                onChange={(e) =>
                  setNewCategory(e.target.value as MarketCategory)
                }
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <input
                type="text"
                className={styles.input}
                placeholder="WhatsApp / Телефон (+996...)"
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
              />
              <button type="submit" className={styles.submitBtn}>
                Жарыялоо
              </button>
            </div>
          </form>
        )}

        <div className={styles.villageBar} aria-label="Айыл боюнча чыпкалоо">
          <button
            type="button"
            className={`${styles.villagePill} ${selectedVillage === "all" ? styles.villagePillActive : ""}`}
            onClick={() => onSelectVillage("all")}
          >
            Бардык айылдар
          </button>
          {VILLAGES.map((v) => (
            <button
              key={v.slug}
              type="button"
              className={`${styles.villagePill} ${selectedVillage === v.slug ? styles.villagePillActive : ""}`}
              onClick={() => onSelectVillage(v.slug)}
            >
              {v.name}
            </button>
          ))}
        </div>

        <div className={styles.layout}>
          <aside className={styles.sidebar} aria-label="Категориялар">
            <h2 className={styles.sidebarTitle}>Категориялар</h2>
            <ul className={styles.categoryList}>
              <li>
                <button
                  type="button"
                  className={`${styles.categoryBtn} ${selectedCategory === "all" ? styles.categoryActive : ""}`}
                  onClick={() => setSelectedCategory("all")}
                >
                  <FaFolderOpen aria-hidden="true" />
                  <span>Бардык категориялар</span>
                </button>
              </li>
              {CATEGORIES.map((category) => {
                const CategoryIcon = CATEGORY_ICONS[category];
                return (
                  <li key={category}>
                    <button
                      type="button"
                      className={`${styles.categoryBtn} ${selectedCategory === category ? styles.categoryActive : ""}`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      <CategoryIcon aria-hidden="true" />
                      <span>{category}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          <main className={styles.catalog}>
            {filteredItems.length === 0 ? (
              <div className={styles.emptyBox}>
                <p className={styles.emptyText}>
                  Тандалган фильтр боюнча жарнамалар табылган жок.
                </p>
                <button
                  type="button"
                  className={styles.resetBtn}
                  onClick={() => {
                    setSelectedCategory("all");
                    onSelectVillage("all");
                    setSearchQuery("");
                  }}
                >
                  Чыпканы тазалоо
                </button>
              </div>
            ) : (
              <div className={styles.grid}>
                {filteredItems.map((item) => (
                  <MarketCard
                    key={item.id}
                    item={item}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}